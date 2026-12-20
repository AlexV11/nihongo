// Integración opcional con Supabase Auth (Magic Link) + PostgreSQL learning_progress
// Usa únicamente URL del proyecto y clave pública (anon/publishable). Nunca service_role.

import { mergeStates } from './db.js';

let client = null;
let lastConfigKey = '';

async function getSupabaseClient(url, anonKey) {
  if (!url || !anonKey) return null;
  const cleanUrl = url.trim().replace(/\/+$/, '');
  const cleanKey = anonKey.trim();
  const cfgKey = `${cleanUrl}|${cleanKey}`;

  if (client && lastConfigKey === cfgKey) return client;

  const { createClient } = await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm');
  client = createClient(cleanUrl, cleanKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  });
  lastConfigKey = cfgKey;
  return client;
}

export function isSupabaseConfigured(settings) {
  return Boolean(settings?.supabaseUrl?.trim() && settings?.supabaseAnonKey?.trim());
}

export async function getSessionInfo(settings) {
  if (!isSupabaseConfigured(settings)) {
    return { configured: false, user: null };
  }
  if (!navigator.onLine) {
    return { configured: true, offline: true, user: null };
  }
  try {
    const sb = await getSupabaseClient(settings.supabaseUrl, settings.supabaseAnonKey);
    const { data, error } = await sb.auth.getSession();
    if (error) return { configured: true, user: null, error: error.message };
    return { configured: true, user: data?.session?.user || null };
  } catch (err) {
    return { configured: true, user: null, error: err.message };
  }
}

export async function sendMagicLink(settings, email) {
  const sb = await getSupabaseClient(settings.supabaseUrl, settings.supabaseAnonKey);
  if (!sb) throw new Error('Configura primero la URL y la clave pública (anon) de Supabase.');
  const redirectTo = window.location.origin + window.location.pathname;
  const { error } = await sb.auth.signInWithOtp({
    email: email.trim(),
    options: { emailRedirectTo: redirectTo }
  });
  if (error) throw error;
}

export async function signOutSupabase(settings) {
  const sb = await getSupabaseClient(settings.supabaseUrl, settings.supabaseAnonKey);
  if (!sb) return;
  await sb.auth.signOut();
}

export async function syncWithCloud(localState) {
  const settings = localState?.settings;
  if (!isSupabaseConfigured(settings)) {
    return { status: 'unconfigured', state: localState };
  }
  if (!navigator.onLine) {
    return { status: 'offline', state: localState };
  }

  try {
    const sb = await getSupabaseClient(settings.supabaseUrl, settings.supabaseAnonKey);
    const { data: sessionData } = await sb.auth.getSession();
    const user = sessionData?.session?.user;
    if (!user) {
      return { status: 'signed_out', state: localState };
    }

    const { data: row, error: fetchErr } = await sb
      .from('learning_progress')
      .select('state, updated_at')
      .eq('user_id', user.id)
      .maybeSingle();

    if (fetchErr) {
      return { status: 'error', error: fetchErr.message, state: localState };
    }

    const merged = row?.state ? mergeStates(localState, row.state) : localState;
    const { error: upsertErr } = await sb
      .from('learning_progress')
      .upsert(
        {
          user_id: user.id,
          state: merged,
          updated_at: new Date().toISOString()
        },
        { onConflict: 'user_id' }
      );

    if (upsertErr) {
      return { status: 'error', error: upsertErr.message, state: merged };
    }

    return {
      status: 'synced',
      userEmail: user.email,
      syncedAt: new Date().toISOString(),
      state: merged
    };
  } catch (err) {
    return { status: 'error', error: err.message || 'Error de conexión', state: localState };
  }
}
