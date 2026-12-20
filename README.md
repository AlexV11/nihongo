# Nihongo Academy

Aplicación web progresiva (PWA) para aprender japonés desde cero en 52 semanas (español → japonés estándar + lectura y escucha).

## Estado del proyecto (MVP)

- **Implementado:** Interfaz responsive (teléfono y tablet Android), modo claro/oscuro, navegación tipo app, programa completo de 52 semanas con contenido didáctico específico por tema, práctica completa de Hiragana/Katakana/Dakuten/Yōon/Kanji iniciales, escritura manual guiada en lienzo, sistema SRS de vocabulario, lecturas graduadas, evaluaciones semanales/por bloque/acumulativas, guardado automático en IndexedDB y exportación/importación JSON.
- **Preparado (requiere configuración):** Sincronización en la nube con Supabase Auth (Magic Link) + PostgreSQL (`supabase-schema.sql`), publicación HTTPS e instalación como PWA desde Chrome Android.

## Publicación rápida (HTTPS)

Puedes publicar esta carpeta directamente sin paso de compilación en:
- **GitHub Pages**
- **Netlify** (arrastrar la carpeta o conectar repositorio)
- **Cloudflare Pages**

## Configurar Supabase (opcional para sincronizar entre teléfono y tablet)

1. Crea un proyecto gratuito en Supabase.
2. Abre **SQL Editor** y ejecuta el contenido de `supabase-schema.sql`.
3. En la app, entra a **Progreso y Ajustes**, pega tu **Project URL** y tu clave pública **anon / publishable** (nunca `service_role`).
4. Inicia sesión con enlace mágico desde ambos dispositivos.
