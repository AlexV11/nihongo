// Persistencia local inmediata con IndexedDB + registro de eventos para sincronización

const DB_NAME = 'NihongoAcademyDB';
const DB_VERSION = 1;
const STORE_STATE = 'app_state';
const STATE_KEY = 'primary';

function generateId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return 'id-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 9);
}

export function getDefaultState() {
  return {
    version: 1,
    deviceId: generateId(),
    updatedAt: new Date().toISOString(),
    currentWeek: 1,
    completedWeeks: [], // Array de números de semana [1, 2, ...]
    lessonAttempts: {}, // { [week]: [{ date, score, total, completed }] }
    evaluations: [], // [{ id, type, title, week, stage, score, total, categoryStats, date }]
    srs: {}, // { [vocabId]: { state, intervalDays, ease, reps, lapses, nextReview, lastReview } }
    kanjiKnown: [], // Array de caracteres kanji marcados como reconocidos
    kanaMastered: [], // Array de kana dominados
    studyLog: {}, // { 'YYYY-MM-DD': minutes }
    events: [], // Historial de eventos con id único para evitar duplicados al sincronizar
    settings: {
      theme: 'light', // 'light' | 'dark'
      showFurigana: true,
      showRomajiInitial: true,
      srsNewPerDay: 10,
      srsBaseIntervalDays: 1,
      supabaseUrl: '',
      supabaseAnonKey: ''
    }
  };
}

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_STATE)) {
        db.createObjectStore(STORE_STATE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function loadState() {
  try {
    const db = await openDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_STATE, 'readonly');
      const store = tx.objectStore(STORE_STATE);
      const req = store.get(STATE_KEY);
      req.onsuccess = () => {
        const saved = req.result;
        if (!saved) {
          resolve(getDefaultState());
          return;
        }
        const base = getDefaultState();
        resolve({
          ...base,
          ...saved,
          settings: { ...base.settings, ...(saved.settings || {}) }
        });
      };
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.error('Error abriendo IndexedDB, usando estado en memoria:', err);
    return getDefaultState();
  }
}

export async function saveState(state, eventMeta = null) {
  const next = {
    ...state,
    updatedAt: new Date().toISOString()
  };

  if (eventMeta) {
    const evt = {
      id: generateId(),
      deviceId: next.deviceId,
      at: next.updatedAt,
      ...eventMeta
    };
    next.events = [...(next.events || []).slice(-199), evt];
  }

  try {
    const db = await openDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_STATE, 'readwrite');
      const store = tx.objectStore(STORE_STATE);
      const req = store.put(next, STATE_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.error('Error guardando en IndexedDB:', err);
  }
  return next;
}

export function validateImportedState(raw) {
  if (!raw || typeof raw !== 'object') {
    return { valid: false, error: 'El archivo no contiene un objeto JSON válido.' };
  }
  if (typeof raw.version !== 'number' || !Array.isArray(raw.completedWeeks)) {
    return { valid: false, error: 'Faltan campos esenciales del progreso de Nihongo Academy.' };
  }
  if (raw.currentWeek && (typeof raw.currentWeek !== 'number' || raw.currentWeek < 1 || raw.currentWeek > 52)) {
    return { valid: false, error: 'El número de semana actual es inválido.' };
  }
  const base = getDefaultState();
  const merged = {
    ...base,
    ...raw,
    settings: {
      ...base.settings,
      ...(raw.settings || {})
    }
  };
  return { valid: true, state: merged };
}

export function mergeStates(localState, remoteState) {
  if (!remoteState) return localState;
  if (!localState) return remoteState;

  const localTime = new Date(localState.updatedAt || 0).getTime();
  const remoteTime = new Date(remoteState.updatedAt || 0).getTime();
  const newer = remoteTime > localTime ? remoteState : localState;

  // Unir colecciones sin duplicar
  const completedWeeks = Array.from(
    new Set([...(localState.completedWeeks || []), ...(remoteState.completedWeeks || [])])
  ).sort((a, b) => a - b);

  const kanjiKnown = Array.from(
    new Set([...(localState.kanjiKnown || []), ...(remoteState.kanjiKnown || [])])
  );

  const kanaMastered = Array.from(
    new Set([...(localState.kanaMastered || []), ...(remoteState.kanaMastered || [])])
  );

  // Unir evaluaciones por id único
  const evalMap = new Map();
  [...(localState.evaluations || []), ...(remoteState.evaluations || [])].forEach((ev) => {
    if (ev && ev.id) evalMap.set(ev.id, ev);
  });
  const evaluations = Array.from(evalMap.values()).sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  // Unir eventos por id único
  const evtMap = new Map();
  [...(localState.events || []), ...(remoteState.events || [])].forEach((ev) => {
    if (ev && ev.id) evtMap.set(ev.id, ev);
  });
  const events = Array.from(evtMap.values()).slice(-200);

  // Unir SRS conservando la revisión más reciente por tarjeta
  const srs = { ...(localState.srs || {}) };
  Object.entries(remoteState.srs || {}).forEach(([id, card]) => {
    const existing = srs[id];
    if (!existing || new Date(card.lastReview || 0) > new Date(existing.lastReview || 0)) {
      srs[id] = card;
    }
  });

  // Unir registro de estudio diario tomando el máximo por día
  const studyLog = { ...(localState.studyLog || {}) };
  Object.entries(remoteState.studyLog || {}).forEach(([day, mins]) => {
    studyLog[day] = Math.max(studyLog[day] || 0, mins || 0);
  });

  // Unir intentos de lección
  const lessonAttempts = { ...(localState.lessonAttempts || {}) };
  Object.entries(remoteState.lessonAttempts || {}).forEach(([wk, list]) => {
    const combined = [...(lessonAttempts[wk] || []), ...(list || [])];
    const seen = new Set();
    lessonAttempts[wk] = combined.filter((item) => {
      const k = `${item.date}|${item.score}|${item.total}`;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
  });

  return {
    ...newer,
    deviceId: localState.deviceId,
    completedWeeks,
    kanjiKnown,
    kanaMastered,
    evaluations,
    events,
    srs,
    studyLog,
    lessonAttempts,
    currentWeek: Math.max(localState.currentWeek || 1, remoteState.currentWeek || 1),
    settings: {
      ...(newer.settings || {}),
      supabaseUrl: localState.settings?.supabaseUrl || remoteState.settings?.supabaseUrl || '',
      supabaseAnonKey: localState.settings?.supabaseAnonKey || remoteState.settings?.supabaseAnonKey || ''
    }
  };
}
