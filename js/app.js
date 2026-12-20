import {
  loadState,
  saveState,
  getDefaultState,
  validateImportedState
} from './db.js';
import {
  isSupabaseConfigured,
  getSessionInfo,
  sendMagicLink,
  signOutSupabase,
  syncWithCloud
} from './supabase-sync.js';
import { speakJapanese, isSpeechSupported } from './speech.js';
import { buildStudyQueue, reviewCard, getSrsStats } from './srs.js';
import {
  CURRICULUM,
  STAGES,
  getLessonByWeek,
  getAllVocab
} from './data/curriculum.js';
import {
  HIRAGANA_BASIC,
  KATAKANA_BASIC,
  DAKUTEN_LIST,
  YOON_LIST
} from './data/kana.js';
import { KANJI_LIST } from './data/kanji.js';
import { GRADED_READINGS } from './data/readings.js';
import { EXTERNAL_RESOURCES } from './data/resources.js';

let state = getDefaultState();
let currentView = 'dashboard';
let activeLessonWeek = 1;
let syncStatusText = 'Guardado local activo';
let cloudUser = null;

// Estado efímero de sub-vistas
let kanaTab = 'hiragana'; // hiragana | katakana | dakuten | yoon | kanji | practice | draw
let srsDirection = 'jp-es'; // jp-es | es-jp
let srsQueue = [];
let srsIndex = 0;
let srsRevealed = false;
let evalSession = null; // { title, type, week, stage, questions, answers, submitted }
let lessonQuizAnswers = {};
let lessonQuizSubmitted = false;

const $main = document.getElementById('main-content');
const $toast = document.getElementById('toast');
const $drawer = document.getElementById('more-drawer');

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(msg) {
  $toast.textContent = msg;
  $toast.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => $toast.classList.add('hidden'), 3200);
}

function applyThemeAndToggles() {
  document.documentElement.setAttribute('data-theme', state.settings.theme || 'light');
  const fBtn = document.getElementById('btn-toggle-furigana');
  if (fBtn) fBtn.textContent = `Furigana: ${state.settings.showFurigana ? 'Sí' : 'No'}`;
  const tBtn = document.getElementById('btn-toggle-theme');
  if (tBtn) tBtn.textContent = state.settings.theme === 'dark' ? 'Tema: Oscuro' : 'Tema: Claro';
  const sPill = document.getElementById('sidebar-sync-status');
  if (sPill) sPill.textContent = syncStatusText;
}

async function persist(eventMeta = null) {
  state = await saveState(state, eventMeta);
  applyThemeAndToggles();
  if (isSupabaseConfigured(state.settings) && navigator.onLine && cloudUser) {
    syncWithCloud(state).then(async (res) => {
      if (res.status === 'synced') {
        state = await saveState(res.state);
        syncStatusText = `Sincronizado (${res.userEmail})`;
        applyThemeAndToggles();
      }
    });
  }
}

function setActiveNav(view) {
  document.querySelectorAll('.nav-item, .bottom-item').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === view);
  });
}

function navigate(view, opts = {}) {
  currentView = view;
  if (opts.week) {
    activeLessonWeek = opts.week;
    lessonQuizAnswers = {};
    lessonQuizSubmitted = false;
  }
  setActiveNav(view);
  $drawer.classList.add('hidden');
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function registerSpeechButtons(root = $main) {
  root.querySelectorAll('[data-speak]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const text = btn.dataset.speak;
      const rate = Number(btn.dataset.rate || '1');
      if (!isSpeechSupported()) {
        showToast('Tu navegador no soporta síntesis de voz.');
        return;
      }
      speakJapanese(text, rate);
    });
  });
}

function getEvalAverage() {
  if (!state.evaluations.length) return null;
  const sum = state.evaluations.reduce((acc, ev) => acc + (ev.score / ev.total) * 100, 0);
  return Math.round(sum / state.evaluations.length);
}

function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}

function getStreakDays() {
  const days = Object.keys(state.studyLog || {}).filter((d) => state.studyLog[d] > 0).sort().reverse();
  return days.length;
}

/* ========================
   1. DASHBOARD
   ======================== */
function renderDashboard() {
  const completedCount = state.completedWeeks.length;
  const pct = Math.round((completedCount / 52) * 100);
  const nextLesson = getLessonByWeek(state.currentWeek);
  const avg = getEvalAverage();
  const srsStats = getSrsStats(getAllVocab(), state.srs);
  const todayMins = state.studyLog[getTodayKey()] || 0;

  $main.innerHTML = `
    <div class="hero-card">
      <div>
        <span class="badge" style="background:rgba(255,255,255,0.18);color:#fff;">Semana ${nextLesson.week} de 52</span>
        <h1 style="margin-top:8px;color:#fff;">¡Bienvenido a tu estudio de hoy!</h1>
        <p class="muted" style="margin:0;">Próxima lección: <strong>${esc(nextLesson.title)}</strong></p>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button class="btn btn-accent" id="cta-continue">Continuar aprendiendo</button>
      </div>
    </div>

    <div class="grid-4" style="margin-bottom:18px;">
      <div class="card">
        <div class="stat-label">Avance del programa</div>
        <div class="stat-value">${pct}%</div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>
      <div class="card">
        <div class="stat-label">Semanas completadas</div>
        <div class="stat-value">${completedCount} / 52</div>
        <div class="muted" style="font-size:0.8rem;">Etapa ${nextLesson.stage} en curso</div>
      </div>
      <div class="card">
        <div class="stat-label">Promedio evaluaciones</div>
        <div class="stat-value">${avg !== null ? avg + '%' : '—'}</div>
        <div class="muted" style="font-size:0.8rem;">${state.evaluations.length} registradas</div>
      </div>
      <div class="card">
        <div class="stat-label">Sesión sugerida hoy</div>
        <div class="stat-value">15–20 min</div>
        <div class="muted" style="font-size:0.8rem;">Hoy registrados: ${todayMins} min</div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <h2>Acceso rápido</h2>
        <p class="muted">Elige una destreza para tu bloque diario de 15–20 minutos:</p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">
          <button class="btn btn-soft" data-nav="kana">Práctica de Kana y Kanji</button>
          <button class="btn btn-soft" data-nav="srs">Repaso SRS (${srsStats.due} pendientes)</button>
          <button class="btn btn-soft" data-nav="reading">Lectura y Escucha</button>
          <button class="btn btn-soft" data-nav="program">Programa 52 semanas</button>
          <button class="btn btn-soft" data-nav="evaluations">Evaluaciones</button>
          <button class="btn btn-soft" data-nav="stats">Estadísticas y Nube</button>
        </div>
      </div>

      <div class="card">
        <h2>Rutina diaria sugerida</h2>
        <ul style="margin:8px 0 0;padding-left:18px;font-size:0.92rem;">
          <li><strong>7 min — Gramática y lectura:</strong> estudia el concepto de la semana ${nextLesson.week}.</li>
          <li><strong>5 min — Vocabulario y kanji:</strong> repasa tarjetas SRS y traza caracteres.</li>
          <li><strong>5 min — Escucha:</strong> reproduce el audio sin mirar texto y verifica.</li>
          <li><strong>3 min — Repaso:</strong> responde la mini evaluación.</li>
        </ul>
      </div>
    </div>
  `;

  document.getElementById('cta-continue').addEventListener('click', () => {
    navigate('lesson', { week: state.currentWeek });
  });
  $main.querySelectorAll('[data-nav]').forEach((b) => {
    b.addEventListener('click', () => navigate(b.dataset.nav));
  });
}

/* ========================
   2. PROGRAMA 52 SEMANAS
   ======================== */
function renderProgram() {
  const stageBlocks = STAGES.map((st) => {
    const weeks = CURRICULUM.filter((w) => w.stage === st.id);
    const itemsHtml = weeks.map((w) => {
      const done = state.completedWeeks.includes(w.week);
      const isCurrent = state.currentWeek === w.week;
      const badge = done
        ? '<span class="badge badge-ok">Completada</span>'
        : isCurrent
        ? '<span class="badge badge-primary">En curso</span>'
        : '<span class="badge">Pendiente</span>';

      return `
        <div class="card" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-top:10px;">
          <div style="flex:1;min-width:220px;">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">
              <strong>Semana ${w.week}</strong> ${badge}
            </div>
            <div style="font-weight:600;">${esc(w.title)}</div>
            <div class="muted" style="font-size:0.86rem;">${esc(w.expectedOutcome)}</div>
          </div>
          <div style="display:flex;gap:8px;">
            <button class="btn btn-sm btn-primary" data-open-week="${w.week}">${done ? 'Repetir lección' : 'Abrir lección'}</button>
            <button class="btn btn-sm btn-outline" data-eval-week="${w.week}">Evaluación</button>
          </div>
        </div>
      `;
    }).join('');

    return `
      <section style="margin-bottom:26px;">
        <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px;">
          <h2>${esc(st.name)}</h2>
          <span class="muted">${esc(st.weeksLabel)}</span>
        </div>
        ${itemsHtml}
      </section>
    `;
  }).join('');

  $main.innerHTML = `
    <div class="page-head">
      <div>
        <h1>Programa de 52 semanas</h1>
        <p class="muted">Ruta progresiva hacia una base sólida N5 e inicio de N4. Puedes repetir cualquier lección sin borrar tu historial.</p>
      </div>
    </div>
    ${stageBlocks}
  `;

  $main.querySelectorAll('[data-open-week]').forEach((b) => {
    b.addEventListener('click', () => navigate('lesson', { week: Number(b.dataset.openWeek) }));
  });
  $main.querySelectorAll('[data-eval-week]').forEach((b) => {
    b.addEventListener('click', () => startWeekEvaluation(Number(b.dataset.evalWeek)));
  });
}

/* ========================
   3. LECCIÓN (12 ELEMENTOS)
   ======================== */
function renderLesson() {
  const w = getLessonByWeek(activeLessonWeek);
  const done = state.completedWeeks.includes(w.week);
  const attempts = state.lessonAttempts[w.week] || [];

  const registerLabel = (reg) => {
    if (reg === 'anime') return '<span class="badge badge-accent">Anime / Ficción</span>';
    if (reg === 'informal') return '<span class="badge badge-warn">Informal</span>';
    return '<span class="badge badge-ok">Estándar</span>';
  };

  $main.innerHTML = `
    <div class="page-head">
      <div>
        <span class="badge badge-primary">Etapa ${w.stage} · Semana ${w.week}</span>
        ${done ? '<span class="badge badge-ok">Completada</span>' : ''}
        <h1 style="margin-top:6px;">${esc(w.title)}</h1>
        <p class="muted">Meta: ${esc(w.expectedOutcome)}</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${w.week > 1 ? `<button class="btn btn-sm btn-outline" id="btn-prev-week">← Semana ${w.week - 1}</button>` : ''}
        ${w.week < 52 ? `<button class="btn btn-sm btn-outline" id="btn-next-week">Semana ${w.week + 1} →</button>` : ''}
      </div>
    </div>

    <div class="card lesson-section">
      <h2>1. Objetivos medibles</h2>
      <ul style="margin:8px 0 0;padding-left:20px;">
        ${w.objectives.map((o) => `<li>${esc(o)}</li>`).join('')}
      </ul>
    </div>

    <div class="card lesson-section">
      <h2>2. Explicación didáctica</h2>
      <p>${esc(w.explanation)}</p>
      <div style="padding:12px;border-radius:10px;background:var(--warn-soft);font-size:0.9rem;">
        <strong>Nota de uso y registro:</strong> ${esc(w.grammarNote)}
      </div>
    </div>

    <div class="card lesson-section">
      <h2>3. Ejemplos japoneses</h2>
      ${w.examples.map((ex) => `
        <div class="example-row">
          <div>
            <div class="example-jp">${esc(state.settings.showFurigana ? ex.furigana : ex.jp)}</div>
            ${w.stage === 1 || state.settings.showRomajiInitial ? `<div class="muted" style="font-size:0.82rem;">${esc(ex.romaji)}</div>` : ''}
            <div>${esc(ex.es)} ${registerLabel(ex.register)}</div>
          </div>
          <button class="btn btn-sm btn-soft" data-speak="${esc(ex.jp)}" type="button">Escuchar</button>
        </div>
      `).join('')}
    </div>

    <div class="card lesson-section">
      <h2>4. Vocabulario clave</h2>
      <div class="grid-2">
        ${w.vocab.map((v) => `
          <div style="padding:12px;border:1px solid var(--border);border-radius:10px;display:flex;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <div class="jp" style="font-weight:700;font-size:1.08rem;">${esc(v.jp)} <span class="muted" style="font-weight:400;font-size:0.85rem;">(${esc(v.reading)})</span></div>
              <div>${esc(v.es)}</div>
              <div class="muted" style="font-size:0.8rem;">${esc(v.example)}</div>
            </div>
            <button class="btn btn-sm btn-outline" data-speak="${esc(v.jp)}" type="button">🔊</button>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="card lesson-section">
      <h2>5. Ejercicios interactivos</h2>
      ${w.exercises.map((ex, idx) => {
        if (ex.type === 'choice') {
          return `
            <div style="margin-bottom:16px;" data-ex-idx="${idx}">
              <p><strong>${idx + 1}. ${esc(ex.prompt)}</strong></p>
              ${ex.options.map((opt, oi) => `
                <button class="quiz-option" data-ex-choice="${idx}" data-opt="${oi}" type="button">${esc(opt)}</button>
              `).join('')}
              <div class="muted" id="ex-fb-${idx}" style="font-size:0.88rem;"></div>
            </div>
          `;
        }
        return `
          <div style="margin-bottom:16px;" data-ex-idx="${idx}">
            <p><strong>${idx + 1}. ${esc(ex.prompt)}</strong></p>
            <div style="display:flex;gap:8px;max-width:420px;">
              <input class="input" id="ex-in-${idx}" placeholder="Tu respuesta..." />
              <button class="btn btn-primary" data-ex-check="${idx}" type="button">Comprobar</button>
            </div>
            <div class="muted" id="ex-fb-${idx}" style="font-size:0.88rem;margin-top:6px;"></div>
          </div>
        `;
      }).join('')}
    </div>

    <div class="grid-2 lesson-section">
      <div class="card">
        <h2>6. Actividad de lectura</h2>
        <p class="jp" style="font-size:1.1rem;background:var(--surface-alt);padding:12px;border-radius:10px;">
          ${esc(state.settings.showFurigana ? w.reading.furigana : w.reading.jp)}
        </p>
        <details style="margin-bottom:10px;">
          <summary class="muted" style="cursor:pointer;">Ver traducción</summary>
          <p>${esc(w.reading.es)}</p>
        </details>
        <p><strong>${esc(w.reading.question)}</strong></p>
        ${w.reading.options.map((opt, oi) => `
          <button class="quiz-option" data-read-opt="${oi}" type="button">${esc(opt)}</button>
        `).join('')}
        <div id="read-fb" class="muted" style="font-size:0.88rem;"></div>
      </div>

      <div class="card">
        <h2>7. Actividad de escucha</h2>
        <p class="muted">${esc(w.listening.tip)}</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0;">
          <button class="btn btn-primary" data-speak="${esc(w.listening.jp)}" data-rate="1" type="button">Reproducir normal</button>
          <button class="btn btn-outline" data-speak="${esc(w.listening.jp)}" data-rate="0.75" type="button">Lento (0.75x)</button>
        </div>
        <details>
          <summary class="muted" style="cursor:pointer;">Mostrar transcripción japonesa y guía</summary>
          <p class="jp" style="margin-top:8px;font-weight:600;">${esc(w.listening.jp)}</p>
          <p class="muted" style="font-size:0.86rem;">${esc(w.listening.romaji)} — ${esc(w.listening.es)}</p>
        </details>
      </div>
    </div>

    <div class="card lesson-section">
      <h2>8. Resumen: lo que debes dominar</h2>
      <ul style="margin:8px 0 0;padding-left:20px;">
        ${w.summary.map((s) => `<li>${esc(s)}</li>`).join('')}
      </ul>
    </div>

    <div class="card lesson-section">
      <h2>9. Evaluación breve de la semana ${w.week}</h2>
      ${w.quiz.map((q, qi) => `
        <div style="margin-bottom:14px;">
          <p><strong>${qi + 1}. ${esc(q.prompt)}</strong> <span class="badge">${esc(q.category)}</span></p>
          ${q.options.map((opt, oi) => {
            let cls = 'quiz-option';
            if (lessonQuizAnswers[qi] === oi) cls += ' selected';
            if (lessonQuizSubmitted) {
              if (oi === q.answer) cls += ' correct';
              else if (lessonQuizAnswers[qi] === oi) cls += ' wrong';
            }
            return `<button class="${cls}" data-lq="${qi}" data-lo="${oi}" type="button">${esc(opt)}</button>`;
          }).join('')}
          ${lessonQuizSubmitted ? `<div class="muted" style="font-size:0.86rem;">${esc(q.explanation)}</div>` : ''}
        </div>
      `).join('')}

      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:14px;">
        <button class="btn btn-primary" id="btn-submit-lesson-quiz" type="button">Corregir evaluación</button>
        <button class="btn btn-accent" id="btn-complete-lesson" type="button">
          ${done ? 'Registrar repaso completado' : 'Marcar lección como completada'}
        </button>
        ${attempts.length ? `<span class="muted" style="font-size:0.85rem;">Intentos previos: ${attempts.length}</span>` : ''}
      </div>
    </div>
  `;

  registerSpeechButtons();

  document.getElementById('btn-prev-week')?.addEventListener('click', () => navigate('lesson', { week: w.week - 1 }));
  document.getElementById('btn-next-week')?.addEventListener('click', () => navigate('lesson', { week: w.week + 1 }));

  // Ejercicios elección
  $main.querySelectorAll('[data-ex-choice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.exChoice);
      const opt = Number(btn.dataset.opt);
      const ex = w.exercises[idx];
      const fb = document.getElementById(`ex-fb-${idx}`);
      $main.querySelectorAll(`[data-ex-choice="${idx}"]`).forEach((b) => b.classList.remove('correct', 'wrong'));
      if (opt === ex.answer) {
        btn.classList.add('correct');
        fb.textContent = '✓ Correcto. ' + ex.explanation;
      } else {
        btn.classList.add('wrong');
        fb.textContent = '✕ Revisa: ' + ex.explanation;
      }
    });
  });

  // Ejercicios texto
  $main.querySelectorAll('[data-ex-check]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.exCheck);
      const ex = w.exercises[idx];
      const val = (document.getElementById(`ex-in-${idx}`).value || '').trim().toLowerCase();
      const fb = document.getElementById(`ex-fb-${idx}`);
      if (val === String(ex.answer).toLowerCase()) {
        fb.textContent = '✓ ¡Exacto! ' + ex.explanation;
      } else {
        fb.textContent = `✕ Respuesta esperada: ${ex.answer}. ${ex.explanation}`;
      }
    });
  });

  // Lectura
  $main.querySelectorAll('[data-read-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const opt = Number(btn.dataset.readOpt);
      const fb = document.getElementById('read-fb');
      $main.querySelectorAll('[data-read-opt]').forEach((b) => b.classList.remove('correct', 'wrong'));
      if (opt === w.reading.answer) {
        btn.classList.add('correct');
        fb.textContent = '✓ Comprensión correcta.';
      } else {
        btn.classList.add('wrong');
        fb.textContent = '✕ Inténtalo de nuevo leyendo con calma.';
      }
    });
  });

  // Quiz de lección
  $main.querySelectorAll('[data-lq]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (lessonQuizSubmitted) return;
      lessonQuizAnswers[Number(btn.dataset.lq)] = Number(btn.dataset.lo);
      renderLesson();
    });
  });

  document.getElementById('btn-submit-lesson-quiz').addEventListener('click', async () => {
    lessonQuizSubmitted = true;
    let score = 0;
    const catStats = {};
    w.quiz.forEach((q, qi) => {
      const ok = lessonQuizAnswers[qi] === q.answer;
      if (ok) score++;
      catStats[q.category] = catStats[q.category] || { ok: 0, total: 0 };
      catStats[q.category].total++;
      if (ok) catStats[q.category].ok++;
    });

    const evalRec = {
      id: 'ev-' + Date.now(),
      type: 'leccion',
      title: `Semana ${w.week}: ${w.title}`,
      week: w.week,
      stage: w.stage,
      score,
      total: w.quiz.length,
      categoryStats: catStats,
      date: new Date().toISOString()
    };
    state.evaluations.push(evalRec);
    state.lessonAttempts[w.week] = state.lessonAttempts[w.week] || [];
    state.lessonAttempts[w.week].push({
      date: evalRec.date,
      score,
      total: w.quiz.length,
      completed: state.completedWeeks.includes(w.week)
    });
    await persist({ type: 'quiz', week: w.week, score });
    showToast(`Evaluación guardada: ${score}/${w.quiz.length}`);
    renderLesson();
  });

  document.getElementById('btn-complete-lesson').addEventListener('click', async () => {
    if (!state.completedWeeks.includes(w.week)) {
      state.completedWeeks.push(w.week);
      state.completedWeeks.sort((a, b) => a - b);
    }
    if (w.week === state.currentWeek && w.week < 52) {
      state.currentWeek = w.week + 1;
    }
    const today = getTodayKey();
    state.studyLog[today] = (state.studyLog[today] || 0) + 15;
    await persist({ type: 'complete_week', week: w.week });
    showToast(`¡Semana ${w.week} registrada como completada!`);
    renderLesson();
  });
}

/* ========================
   4. KANA Y KANJI
   ======================== */
let practiceItem = null;
let drawTargetChar = 'あ';

function pickRandomPractice() {
  const pool = [...HIRAGANA_BASIC, ...KATAKANA_BASIC];
  const target = pool[Math.floor(Math.random() * pool.length)];
  const distractors = pool
    .filter((x) => x.romaji !== target.romaji)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);
  const options = [target, ...distractors].sort(() => Math.random() - 0.5);
  practiceItem = { target, options, answered: false };
}

function renderKana() {
  const tabs = [
    { id: 'hiragana', label: 'Hiragana' },
    { id: 'katakana', label: 'Katakana' },
    { id: 'dakuten', label: 'Dakuten / P' },
    { id: 'yoon', label: 'Yōon' },
    { id: 'kanji', label: 'Kanji iniciales' },
    { id: 'practice', label: 'Reconocimiento y Dictado' },
    { id: 'draw', label: 'Escritura guiada' }
  ];

  let body = '';

  if (kanaTab === 'hiragana' || kanaTab === 'katakana') {
    const list = kanaTab === 'hiragana' ? HIRAGANA_BASIC : KATAKANA_BASIC;
    body = `
      <p class="muted">Toca un carácter para escuchar su pronunciación. Pulsa doble clic o el botón inferior para marcarlo como dominado.</p>
      <div class="kana-grid" style="margin-top:12px;">
        ${list.map((k) => {
          const mastered = state.kanaMastered.includes(k.char);
          return `
            <button class="kana-tile ${mastered ? 'mastered' : ''}" data-kana-char="${esc(k.char)}" data-tip="${esc(k.tip)}" type="button">
              <span class="kana-char">${esc(k.char)}</span>
              <span class="kana-romaji">${esc(k.romaji)}</span>
            </button>
          `;
        }).join('')}
      </div>
      <div class="card" id="kana-inspector" style="margin-top:16px;">
        <span class="muted">Selecciona cualquier carácter para ver su nota de estudio y marcar dominio.</span>
      </div>
    `;
  } else if (kanaTab === 'dakuten') {
    body = `
      <div class="kana-grid">
        ${DAKUTEN_LIST.map((d) => `
          <button class="kana-tile" data-speak="${esc(d.hira)}" type="button">
            <span class="kana-char">${esc(d.hira)} / ${esc(d.kata)}</span>
            <span class="kana-romaji">${esc(d.romaji)}</span>
          </button>
        `).join('')}
      </div>
    `;
  } else if (kanaTab === 'yoon') {
    body = `
      <div class="kana-grid">
        ${YOON_LIST.map((y) => `
          <button class="kana-tile" data-speak="${esc(y.hira)}" type="button">
            <span class="kana-char" style="font-size:1.3rem;">${esc(y.hira)}</span>
            <span class="kana-romaji">${esc(y.kata)} · ${esc(y.romaji)}</span>
          </button>
        `).join('')}
      </div>
    `;
  } else if (kanaTab === 'kanji') {
    body = `
      <p class="muted">Kanji iniciales ordenados por frecuencia. Marca los que ya reconozcas en contexto.</p>
      <div class="grid-2" style="margin-top:12px;">
        ${KANJI_LIST.map((kj) => {
          const known = state.kanjiKnown.includes(kj.char);
          return `
            <div class="card" style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
              <div>
                <div style="display:flex;align-items:center;gap:10px;">
                  <span class="jp" style="font-size:2rem;font-weight:700;">${esc(kj.char)}</span>
                  <div>
                    <strong>${esc(kj.meaning)}</strong>
                    <div class="muted" style="font-size:0.8rem;">On: ${esc(kj.on)} · Kun: ${esc(kj.kun)}</div>
                  </div>
                </div>
                <div class="jp muted" style="font-size:0.82rem;margin-top:6px;">${esc(kj.examples)}</div>
              </div>
              <div style="display:flex;flex-direction:column;gap:6px;">
                <button class="btn btn-sm btn-outline" data-speak="${esc(kj.char)}" type="button">🔊</button>
                <button class="btn btn-sm ${known ? 'btn-primary' : 'btn-soft'}" data-toggle-kanji="${esc(kj.char)}" type="button">
                  ${known ? 'Conocido ✓' : 'Marcar'}
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  } else if (kanaTab === 'practice') {
    if (!practiceItem) pickRandomPractice();
    body = `
      <div class="card" style="max-width:520px;margin:0 auto;text-align:center;">
        <h2>Reconocimiento y Dictado</h2>
        <p class="muted">Escucha el audio o observa el carácter y elige su lectura correcta.</p>
        <div class="jp" style="font-size:4rem;font-weight:700;margin:10px 0;">${esc(practiceItem.target.char)}</div>
        <button class="btn btn-soft" data-speak="${esc(practiceItem.target.char)}" type="button" style="margin-bottom:16px;">🔊 Escuchar dictado</button>
        <div class="grid-2">
          ${practiceItem.options.map((o) => `
            <button class="quiz-option" style="text-align:center;font-weight:600;" data-prac-opt="${esc(o.romaji)}" type="button">${esc(o.romaji)}</button>
          `).join('')}
        </div>
        <div id="prac-fb" class="muted" style="margin-top:10px;"></div>
        <button class="btn btn-primary" id="btn-next-prac" type="button" style="margin-top:14px;">Siguiente carácter</button>
      </div>
    `;
  } else if (kanaTab === 'draw') {
    const sampleChars = ['あ', 'い', 'う', 'か', 'き', 'さ', 'し', 'た', 'ア', 'シ', 'ツ', '日', '水', '本'];
    body = `
      <div class="card">
        <h2>Práctica de escritura manual</h2>
        <p class="muted">Selecciona un carácter y trázalo con tu dedo o ratón sobre la guía.</p>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px;">
          ${sampleChars.map((c) => `
            <button class="btn btn-sm ${drawTargetChar === c ? 'btn-primary' : 'btn-outline'} jp" data-draw-char="${esc(c)}" type="button">${esc(c)}</button>
          `).join('')}
        </div>
        <div class="draw-pad-wrap">
          <canvas id="draw-canvas" class="draw-canvas" width="280" height="280"></canvas>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-outline" id="btn-clear-canvas" type="button">Limpiar trazo</button>
            <button class="btn btn-soft" data-speak="${esc(drawTargetChar)}" type="button">🔊 Escuchar "${esc(drawTargetChar)}"</button>
            <button class="btn btn-primary" id="btn-mark-drawn" type="button">Autoevaluar como practicado ✓</button>
          </div>
        </div>
      </div>
    `;
  }

  $main.innerHTML = `
    <div class="page-head">
      <div>
        <h1>Práctica de escritura: Kana y Kanji</h1>
        <p class="muted">Dominados: ${state.kanaMastered.length} kana · ${state.kanjiKnown.length} kanji</p>
      </div>
    </div>
    <div class="tabs">
      ${tabs.map((t) => `<button class="tab-btn ${kanaTab === t.id ? 'active' : ''}" data-ktab="${t.id}" type="button">${esc(t.label)}</button>`).join('')}
    </div>
    ${body}
  `;

  $main.querySelectorAll('[data-ktab]').forEach((b) => {
    b.addEventListener('click', () => {
      kanaTab = b.dataset.ktab;
      renderKana();
    });
  });

  registerSpeechButtons();

  // Inspector Hiragana/Katakana
  $main.querySelectorAll('[data-kana-char]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ch = btn.dataset.kanaChar;
      const tip = btn.dataset.tip;
      const mastered = state.kanaMastered.includes(ch);
      speakJapanese(ch, 1.0);
      const insp = document.getElementById('kana-inspector');
      insp.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <div>
            <span class="jp" style="font-size:2rem;font-weight:700;margin-right:10px;">${esc(ch)}</span>
            <span>${esc(tip)}</span>
          </div>
          <button class="btn btn-sm ${mastered ? 'btn-outline' : 'btn-primary'}" id="btn-master-kana" type="button">
            ${mastered ? 'Quitar de dominados' : 'Marcar como dominado ✓'}
          </button>
        </div>
      `;
      document.getElementById('btn-master-kana').addEventListener('click', async () => {
        if (mastered) {
          state.kanaMastered = state.kanaMastered.filter((x) => x !== ch);
        } else {
          state.kanaMastered.push(ch);
        }
        await persist({ type: 'kana_mastered', char: ch });
        renderKana();
      });
    });
  });

  // Toggle Kanji
  $main.querySelectorAll('[data-toggle-kanji]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const ch = btn.dataset.toggleKanji;
      if (state.kanjiKnown.includes(ch)) {
        state.kanjiKnown = state.kanjiKnown.filter((x) => x !== ch);
      } else {
        state.kanjiKnown.push(ch);
      }
      await persist({ type: 'kanji_known', char: ch });
      renderKana();
    });
  });

  // Práctica reconocimiento
  $main.querySelectorAll('[data-prac-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosen = btn.dataset.pracOpt;
      const fb = document.getElementById('prac-fb');
      if (chosen === practiceItem.target.romaji) {
        btn.classList.add('correct');
        fb.textContent = `✓ ¡Correcto! ${practiceItem.target.char} = ${practiceItem.target.romaji}`;
      } else {
        btn.classList.add('wrong');
        fb.textContent = `✕ Era "${practiceItem.target.romaji}".`;
      }
    });
  });
  document.getElementById('btn-next-prac')?.addEventListener('click', () => {
    pickRandomPractice();
    renderKana();
  });

  // Canvas de escritura
  if (kanaTab === 'draw') {
    $main.querySelectorAll('[data-draw-char]').forEach((btn) => {
      btn.addEventListener('click', () => {
        drawTargetChar = btn.dataset.drawChar;
        renderKana();
      });
    });
    setupCanvas(drawTargetChar);
  }
}

function setupCanvas(targetChar) {
  const canvas = document.getElementById('draw-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function drawGuide() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Cruz guía
    ctx.save();
    ctx.strokeStyle = 'rgba(128,128,128,0.22)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.moveTo(0, canvas.height / 2);
    ctx.lineTo(canvas.width, canvas.height / 2);
    ctx.stroke();
    ctx.restore();

    // Marca de agua del carácter
    ctx.save();
    ctx.fillStyle = 'rgba(128,128,128,0.16)';
    ctx.font = '700 180px "Noto Sans JP", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(targetChar, canvas.width / 2, canvas.height / 2 + 8);
    ctx.restore();
  }

  drawGuide();

  let drawing = false;
  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches ? e.touches[0] : e;
    return {
      x: (touch.clientX - rect.left) * (canvas.width / rect.width),
      y: (touch.clientY - rect.top) * (canvas.height / rect.height)
    };
  }

  function start(e) {
    e.preventDefault();
    drawing = true;
    const p = getPos(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
  }
  function move(e) {
    if (!drawing) return;
    e.preventDefault();
    const p = getPos(e);
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = state.settings.theme === 'dark' ? '#EFF2F6' : '#1B1E23';
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  }
  function end() { drawing = false; }

  canvas.addEventListener('mousedown', start);
  canvas.addEventListener('mousemove', move);
  window.addEventListener('mouseup', end);
  canvas.addEventListener('touchstart', start, { passive: false });
  canvas.addEventListener('touchmove', move, { passive: false });
  canvas.addEventListener('touchend', end);

  document.getElementById('btn-clear-canvas')?.addEventListener('click', drawGuide);
  document.getElementById('btn-mark-drawn')?.addEventListener('click', async () => {
    if (!state.kanaMastered.includes(targetChar) && !KANJI_LIST.some((k) => k.char === targetChar)) {
      state.kanaMastered.push(targetChar);
    }
    await persist({ type: 'handwriting', char: targetChar });
    showToast(`¡Trazo de "${targetChar}" registrado!`);
  });
}

/* ========================
   5. VOCABULARIO Y SRS
   ======================== */
function refreshSrsQueue() {
  const all = getAllVocab();
  srsQueue = buildStudyQueue(all, state.srs, state.settings.srsNewPerDay || 10);
  srsIndex = 0;
  srsRevealed = false;
}

function renderSrs() {
  const all = getAllVocab();
  const stats = getSrsStats(all, state.srs);
  if (!srsQueue.length && srsIndex === 0) refreshSrsQueue();
  const card = srsQueue[srsIndex];

  $main.innerHTML = `
    <div class="page-head">
      <div>
        <h1>Vocabulario y Repetición Espaciada (SRS)</h1>
        <p class="muted">Límite diario de tarjetas nuevas: ${state.settings.srsNewPerDay}. Estados: nuevo, aprendiendo, difícil, conocido.</p>
      </div>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-sm ${srsDirection === 'jp-es' ? 'btn-primary' : 'btn-outline'}" id="dir-jp-es" type="button">Japonés → Español</button>
        <button class="btn btn-sm ${srsDirection === 'es-jp' ? 'btn-primary' : 'btn-outline'}" id="dir-es-jp" type="button">Español → Japonés</button>
      </div>
    </div>

    <div class="grid-4" style="margin-bottom:18px;">
      <div class="card"><div class="stat-label">Nuevas</div><div class="stat-value">${stats.nuevo}</div></div>
      <div class="card"><div class="stat-label">Aprendiendo</div><div class="stat-value">${stats.aprendiendo}</div></div>
      <div class="card"><div class="stat-label">Difíciles</div><div class="stat-value">${stats.difícil}</div></div>
      <div class="card"><div class="stat-label">Conocidas</div><div class="stat-value">${stats.conocido}</div></div>
    </div>

    ${card ? `
      <div class="card flashcard">
        <span class="badge badge-primary">Semana ${card.week} · ${esc(card.level)} · Estado: ${esc(state.srs[card.id]?.state || 'nuevo')}</span>
        <div class="flashcard-term">${esc(srsDirection === 'jp-es' ? card.jp : card.es)}</div>
        ${srsDirection === 'jp-es' ? `<button class="btn btn-sm btn-soft" data-speak="${esc(card.jp)}" type="button">🔊 Pronunciar</button>` : ''}
        ${srsRevealed ? `
          <div style="border-top:1px solid var(--border);padding-top:14px;width:100%;max-width:460px;">
            <div style="font-size:1.2rem;font-weight:700;">${esc(srsDirection === 'jp-es' ? card.es : card.jp)}</div>
            <div class="muted">${esc(card.reading)}</div>
            <div class="jp muted" style="margin-top:6px;font-size:0.9rem;">Ejemplo: ${esc(card.example)}</div>
            ${srsDirection === 'es-jp' ? `<button class="btn btn-sm btn-soft" data-speak="${esc(card.jp)}" type="button" style="margin-top:8px;">🔊 Escuchar</button>` : ''}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:10px;">
            <button class="btn btn-sm btn-outline" data-rate-srs="again" type="button">Difícil (hoy)</button>
            <button class="btn btn-sm btn-outline" data-rate-srs="hard" type="button">Cuesta</button>
            <button class="btn btn-sm btn-primary" data-rate-srs="good" type="button">Bien</button>
            <button class="btn btn-sm btn-accent" data-rate-srs="easy" type="button">Fácil</button>
          </div>
        ` : `
          <button class="btn btn-primary" id="btn-reveal-srs" type="button" style="margin-top:8px;">Mostrar respuesta</button>
        `}
      </div>
    ` : `
      <div class="card" style="text-align:center;padding:32px;">
        <h2>¡Sesión de tarjetas completada!</h2>
        <p class="muted">No tienes tarjetas pendientes en este momento. Puedes reiniciar una cola de repaso o seguir con la lección.</p>
        <button class="btn btn-primary" id="btn-reload-srs" type="button">Cargar nueva sesión</button>
      </div>
    `}
  `;

  registerSpeechButtons();
  document.getElementById('dir-jp-es').addEventListener('click', () => { srsDirection = 'jp-es'; renderSrs(); });
  document.getElementById('dir-es-jp').addEventListener('click', () => { srsDirection = 'es-jp'; renderSrs(); });
  document.getElementById('btn-reveal-srs')?.addEventListener('click', () => { srsRevealed = true; renderSrs(); });
  document.getElementById('btn-reload-srs')?.addEventListener('click', () => { refreshSrsQueue(); renderSrs(); });

  $main.querySelectorAll('[data-rate-srs]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      state.srs = reviewCard(state.srs, card.id, btn.dataset.rateSrs, state.settings.srsBaseIntervalDays || 1);
      await persist({ type: 'srs_review', vocabId: card.id, rating: btn.dataset.rateSrs });
      srsIndex++;
      srsRevealed = false;
      renderSrs();
    });
  });
}

/* ========================
   6. LECTURA Y ESCUCHA
   ======================== */
function renderReading() {
  $main.innerHTML = `
    <div class="page-head">
      <div>
        <h1>Lectura graduada y Escucha</h1>
        <p class="muted">Textos por nivel con glosario, audio normal/lento y recursos externos gratuitos verificados.</p>
      </div>
    </div>

    ${GRADED_READINGS.map((r, rIdx) => `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <div>
            <span class="badge badge-primary">${esc(r.level)}</span>
            <h2 style="margin-top:6px;">${esc(r.title)}</h2>
            <div class="muted" style="font-size:0.86rem;">${esc(r.context)}</div>
          </div>
          <div style="display:flex;gap:8px;">
            <button class="btn btn-sm btn-primary" data-speak="${esc(r.lines.map((l) => l.jp).join(' '))}" data-rate="1" type="button">🔊 Normal</button>
            <button class="btn btn-sm btn-outline" data-speak="${esc(r.lines.map((l) => l.jp).join(' '))}" data-rate="0.75" type="button">Lento</button>
          </div>
        </div>

        <div style="background:var(--surface-alt);padding:14px;border-radius:10px;margin:12px 0;">
          ${r.lines.map((l) => `
            <div style="margin-bottom:8px;">
              <div class="jp" style="font-size:1.08rem;">${esc(state.settings.showFurigana ? l.furigana : l.jp)}</div>
              <div class="muted" style="font-size:0.84rem;">${esc(l.es)}</div>
            </div>
          `).join('')}
        </div>

        <div style="margin-bottom:12px;">
          <strong>Glosario:</strong>
          ${r.glossary.map((g) => `<span class="badge" style="margin:2px;">${esc(g.term)} = ${esc(g.meaning)}</span>`).join('')}
        </div>

        <div>
          <p><strong>Comprensión: ${esc(r.question.prompt)}</strong></p>
          ${r.question.options.map((o, oi) => `
            <button class="quiz-option" data-gr="${rIdx}" data-go="${oi}" type="button">${esc(o)}</button>
          `).join('')}
          <div id="gr-fb-${rIdx}" class="muted" style="font-size:0.86rem;"></div>
        </div>
      </div>
    `).join('')}

    <div class="card" style="margin-top:20px;">
      <h2>Recursos gratuitos recomendados por etapa</h2>
      <p class="muted">Materiales externos gratuitos para complementar lectura y escucha real (sin alojar contenido protegido).</p>
      <div class="grid-2" style="margin-top:12px;">
        ${EXTERNAL_RESOURCES.map((res) => `
          <div style="padding:12px;border:1px solid var(--border);border-radius:10px;">
            <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;">
              <strong>${esc(res.title)}</strong>
              <span class="badge">${esc(res.weeks)}</span>
            </div>
            <div class="muted" style="font-size:0.82rem;margin:4px 0;">${esc(res.level)} · ${esc(res.skill)}</div>
            <p style="font-size:0.88rem;margin:6px 0;">${esc(res.description)}</p>
            <a href="${esc(res.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-soft" style="text-decoration:none;">Abrir recurso ↗</a>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  registerSpeechButtons();
  $main.querySelectorAll('[data-gr]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const rIdx = Number(btn.dataset.gr);
      const go = Number(btn.dataset.go);
      const q = GRADED_READINGS[rIdx].question;
      const fb = document.getElementById(`gr-fb-${rIdx}`);
      $main.querySelectorAll(`[data-gr="${rIdx}"]`).forEach((b) => b.classList.remove('correct', 'wrong'));
      if (go === q.answer) {
        btn.classList.add('correct');
        fb.textContent = '✓ ' + q.explanation;
      } else {
        btn.classList.add('wrong');
        fb.textContent = '✕ Revisa el texto e inténtalo de nuevo.';
      }
    });
  });
}

/* ========================
   7. EVALUACIONES
   ======================== */
function startWeekEvaluation(weekNum) {
  const w = getLessonByWeek(weekNum);
  evalSession = {
    title: `Evaluación Semana ${w.week}: ${w.title}`,
    type: 'semanal',
    week: w.week,
    stage: w.stage,
    questions: w.quiz.map((q) => ({ ...q, week: w.week })),
    answers: {},
    submitted: false
  };
  navigate('evaluations');
}

function startStageEvaluation(stageId) {
  const st = STAGES.find((s) => s.id === stageId);
  const weeks = CURRICULUM.filter((w) => w.stage === stageId);
  const questions = [];
  weeks.forEach((w) => {
    if (w.quiz && w.quiz.length) questions.push({ ...w.quiz[0], week: w.week });
  });
  evalSession = {
    title: `Evaluación de bloque: ${st.name}`,
    type: 'bloque',
    week: null,
    stage: stageId,
    questions: questions.slice(0, 10),
    answers: {},
    submitted: false
  };
  renderEvaluations();
}

function startCumulativeEvaluation() {
  const limit = Math.max(4, state.currentWeek);
  const pool = [];
  CURRICULUM.filter((w) => w.week <= limit).forEach((w) => {
    w.quiz.forEach((q) => pool.push({ ...q, week: w.week }));
  });
  const picked = pool.sort(() => Math.random() - 0.5).slice(0, 10);
  evalSession = {
    title: `Evaluación acumulativa (Semanas 1–${limit})`,
    type: 'acumulativa',
    week: null,
    stage: null,
    questions: picked,
    answers: {},
    submitted: false
  };
  renderEvaluations();
}

function renderEvaluations() {
  if (evalSession) {
    const score = evalSession.submitted
      ? evalSession.questions.reduce((a, q, i) => a + (evalSession.answers[i] === q.answer ? 1 : 0), 0)
      : 0;

    $main.innerHTML = `
      <div class="page-head">
        <div>
          <h1>${esc(evalSession.title)}</h1>
          <p class="muted">${evalSession.questions.length} preguntas de comprensión y uso.</p>
        </div>
        <button class="btn btn-outline" id="btn-cancel-eval" type="button">Volver</button>
      </div>

      <div class="card">
        ${evalSession.questions.map((q, qi) => `
          <div style="margin-bottom:18px;">
            <p><strong>${qi + 1}. ${esc(q.prompt)}</strong> <span class="badge">${esc(q.category)}</span> <span class="badge">Sem. ${q.week}</span></p>
            ${q.options.map((opt, oi) => {
              let cls = 'quiz-option';
              if (evalSession.answers[qi] === oi) cls += ' selected';
              if (evalSession.submitted) {
                if (oi === q.answer) cls += ' correct';
                else if (evalSession.answers[qi] === oi) cls += ' wrong';
              }
              return `<button class="${cls}" data-evq="${qi}" data-evo="${oi}" type="button">${esc(opt)}</button>`;
            }).join('')}
            ${evalSession.submitted ? `<div class="muted" style="font-size:0.86rem;">${esc(q.explanation)}</div>` : ''}
          </div>
        `).join('')}

        ${evalSession.submitted ? `
          <div style="padding:14px;border-radius:10px;background:var(--primary-soft);margin-bottom:12px;">
            <strong>Resultado: ${score} / ${evalSession.questions.length} (${Math.round((score / evalSession.questions.length) * 100)}%)</strong>
          </div>
        ` : `
          <button class="btn btn-primary" id="btn-submit-eval" type="button">Finalizar y calificar</button>
        `}
      </div>
    `;

    document.getElementById('btn-cancel-eval').addEventListener('click', () => { evalSession = null; renderEvaluations(); });
    $main.querySelectorAll('[data-evq]').forEach((b) => {
      b.addEventListener('click', () => {
        if (evalSession.submitted) return;
        evalSession.answers[Number(b.dataset.evq)] = Number(b.dataset.evo);
        renderEvaluations();
      });
    });
    document.getElementById('btn-submit-eval')?.addEventListener('click', async () => {
      evalSession.submitted = true;
      let sc = 0;
      const catStats = {};
      evalSession.questions.forEach((q, i) => {
        const ok = evalSession.answers[i] === q.answer;
        if (ok) sc++;
        catStats[q.category] = catStats[q.category] || { ok: 0, total: 0 };
        catStats[q.category].total++;
        if (ok) catStats[q.category].ok++;
      });
      state.evaluations.push({
        id: 'ev-' + Date.now(),
        type: evalSession.type,
        title: evalSession.title,
        week: evalSession.week,
        stage: evalSession.stage,
        score: sc,
        total: evalSession.questions.length,
        categoryStats: catStats,
        date: new Date().toISOString()
      });
      await persist({ type: 'evaluation', evalType: evalSession.type, score: sc });
      showToast(`Evaluación guardada: ${sc}/${evalSession.questions.length}`);
      renderEvaluations();
    });
    return;
  }

  $main.innerHTML = `
    <div class="page-head">
      <div>
        <h1>Evaluaciones</h1>
        <p class="muted">Evaluaciones por etapa, acumulativas y por semana. Esta ruta no equivale a un examen oficial JLPT.</p>
      </div>
    </div>

    <div class="grid-2" style="margin-bottom:18px;">
      <div class="card">
        <h2>Evaluación acumulativa</h2>
        <p class="muted">Mezcla preguntas de todas las semanas que has alcanzado (Semanas 1–${Math.max(4, state.currentWeek)}).</p>
        <button class="btn btn-primary" id="btn-start-cumul" type="button">Iniciar acumulativa (10 preguntas)</button>
      </div>
      <div class="card">
        <h2>Evaluaciones por etapa</h2>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;">
          ${STAGES.map((st) => `
            <button class="btn btn-sm btn-soft" data-stage-eval="${st.id}" type="button">Etapa ${st.id} (${st.weeksLabel})</button>
          `).join('')}
        </div>
      </div>
    </div>

    <div class="card">
      <h2>Historial de evaluaciones</h2>
      ${state.evaluations.length ? `
        <div style="display:flex;flex-direction:column;gap:8px;margin-top:10px;">
          ${state.evaluations.slice().reverse().map((ev) => `
            <div style="padding:10px 12px;border:1px solid var(--border);border-radius:10px;display:flex;justify-content:space-between;align-items:center;gap:10px;">
              <div>
                <strong>${esc(ev.title)}</strong>
                <div class="muted" style="font-size:0.8rem;">${new Date(ev.date).toLocaleString()}</div>
              </div>
              <span class="badge ${ev.score / ev.total >= 0.7 ? 'badge-ok' : 'badge-warn'}">${ev.score}/${ev.total} (${Math.round((ev.score / ev.total) * 100)}%)</span>
            </div>
          `).join('')}
        </div>
      ` : '<p class="muted">Aún no has completado evaluaciones.</p>'}
    </div>
  `;

  document.getElementById('btn-start-cumul').addEventListener('click', startCumulativeEvaluation);
  $main.querySelectorAll('[data-stage-eval]').forEach((b) => {
    b.addEventListener('click', () => startStageEvaluation(Number(b.dataset.stageEval)));
  });
}

/* ========================
   8. ESTADÍSTICAS, EXPORTAR Y SUPABASE
   ======================== */
function renderStats() {
  const srsStats = getSrsStats(getAllVocab(), state.srs);
  const catTotals = {};
  state.evaluations.forEach((ev) => {
    Object.entries(ev.categoryStats || {}).forEach(([cat, st]) => {
      catTotals[cat] = catTotals[cat] || { ok: 0, total: 0 };
      catTotals[cat].ok += st.ok;
      catTotals[cat].total += st.total;
    });
  });

  const weakCategories = Object.entries(catTotals)
    .filter(([, st]) => st.total > 0 && st.ok / st.total < 0.75)
    .map(([cat]) => cat);

  const totalMins = Object.values(state.studyLog || {}).reduce((a, b) => a + b, 0);

  $main.innerHTML = `
    <div class="page-head">
      <div>
        <h1>Progreso, Estadísticas y Ajustes</h1>
        <p class="muted">Seguimiento sin presión, exportación JSON y sincronización opcional con Supabase.</p>
      </div>
    </div>

    <div class="grid-4" style="margin-bottom:18px;">
      <div class="card"><div class="stat-label">Semanas completadas</div><div class="stat-value">${state.completedWeeks.length} / 52</div></div>
      <div class="card"><div class="stat-label">Vocabulario conocido</div><div class="stat-value">${srsStats.conocido}</div></div>
      <div class="card"><div class="stat-label">Kanji reconocidos</div><div class="stat-value">${state.kanjiKnown.length} / ${KANJI_LIST.length}</div></div>
      <div class="card"><div class="stat-label">Tiempo registrado</div><div class="stat-value">${totalMins} min</div><div class="muted" style="font-size:0.78rem;">Días activos: ${getStreakDays()}</div></div>
    </div>

    <div class="grid-2" style="margin-bottom:18px;">
      <div class="card">
        <h2>Precisión por categoría</h2>
        ${Object.keys(catTotals).length ? Object.entries(catTotals).map(([cat, st]) => {
          const pct = Math.round((st.ok / st.total) * 100);
          return `
            <div style="margin-bottom:10px;">
              <div style="display:flex;justify-content:space-between;font-size:0.9rem;">
                <span>${esc(cat)}</span><span>${pct}% (${st.ok}/${st.total})</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
            </div>
          `;
        }).join('') : '<p class="muted">Completa al menos una evaluación para ver tu precisión por categoría.</p>'}
        ${weakCategories.length ? `<div style="margin-top:10px;padding:10px;border-radius:8px;background:var(--warn-soft);font-size:0.88rem;"><strong>Recomendación de repaso:</strong> refuerza ${esc(weakCategories.join(', '))}.</div>` : ''}
      </div>

      <div class="card">
        <h2>Registrar tiempo de estudio (opcional)</h2>
        <p class="muted">Si deseas llevar registro manual de tu sesión diaria, suma minutos hoy:</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
          <button class="btn btn-sm btn-soft" data-add-mins="10" type="button">+10 min</button>
          <button class="btn btn-sm btn-soft" data-add-mins="15" type="button">+15 min</button>
          <button class="btn btn-sm btn-soft" data-add-mins="20" type="button">+20 min</button>
        </div>
        <h3 style="margin-top:18px;">Preferencias de estudio</h3>
        <div style="display:flex;gap:10px;align-items:center;margin-top:8px;">
          <label for="srs-new-limit" style="font-size:0.9rem;">Tarjetas nuevas por sesión:</label>
          <input id="srs-new-limit" type="number" min="3" max="30" class="input" style="width:90px;" value="${state.settings.srsNewPerDay}" />
          <button class="btn btn-sm btn-primary" id="btn-save-srs-limit" type="button">Guardar</button>
        </div>
      </div>
    </div>

    <div class="card" style="margin-bottom:18px;">
      <h2>Sincronización en la nube (Supabase)</h2>
      <p class="muted">
        Estado actual: <strong>${esc(syncStatusText)}</strong>.
        Usa únicamente la URL del proyecto y la clave pública (<code>anon</code> / <code>publishable</code>). Nunca introduzcas <code>service_role</code>.
      </p>
      <div class="grid-2" style="margin-top:10px;">
        <div>
          <label class="stat-label" for="sb-url">Supabase Project URL</label>
          <input id="sb-url" class="input" placeholder="https://tuproyecto.supabase.co" value="${esc(state.settings.supabaseUrl)}" />
        </div>
        <div>
          <label class="stat-label" for="sb-key">Supabase Anon / Publishable Key</label>
          <input id="sb-key" class="input" placeholder="eyJhbGciOi..." value="${esc(state.settings.supabaseAnonKey)}" />
        </div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
        <button class="btn btn-primary" id="btn-save-sb" type="button">Guardar configuración Supabase</button>
        <button class="btn btn-outline" id="btn-copy-sql" type="button">Copiar SQL de tabla y RLS</button>
      </div>

      <div style="border-top:1px solid var(--border);margin-top:16px;padding-top:14px;">
        ${cloudUser ? `
          <p>Conectado como <strong>${esc(cloudUser.email)}</strong></p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-accent" id="btn-sync-now" type="button">Sincronizar ahora</button>
            <button class="btn btn-outline" id="btn-sb-logout" type="button">Cerrar sesión</button>
          </div>
        ` : `
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;max-width:520px;">
            <input id="sb-email" type="email" class="input" style="flex:1;min-width:200px;" placeholder="tu@correo.com (enlace mágico)" />
            <button class="btn btn-soft" id="btn-sb-login" type="button">Enviar enlace mágico</button>
          </div>
        `}
      </div>
    </div>

    <div class="card">
      <h2>Respaldo local (Exportar / Importar / Reiniciar)</h2>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px;">
        <button class="btn btn-primary" id="btn-export" type="button">Exportar progreso (.json)</button>
        <label class="btn btn-outline" style="cursor:pointer;">
          Importar progreso (.json)
          <input id="file-import" type="file" accept="application/json" class="hidden" />
        </label>
        <button class="btn btn-outline" id="btn-reset-all" type="button" style="color:var(--accent);border-color:var(--accent);">Reiniciar progreso</button>
      </div>
    </div>
  `;

  $main.querySelectorAll('[data-add-mins]').forEach((b) => {
    b.addEventListener('click', async () => {
      const mins = Number(b.dataset.addMins);
      const today = getTodayKey();
      state.studyLog[today] = (state.studyLog[today] || 0) + mins;
      await persist({ type: 'study_log', mins });
      showToast(`+${mins} minutos registrados hoy.`);
      renderStats();
    });
  });

  document.getElementById('btn-save-srs-limit').addEventListener('click', async () => {
    const val = Math.max(3, Math.min(30, Number(document.getElementById('srs-new-limit').value) || 10));
    state.settings.srsNewPerDay = val;
    await persist({ type: 'settings' });
    refreshSrsQueue();
    showToast('Límite diario SRS actualizado.');
  });

  document.getElementById('btn-save-sb').addEventListener('click', async () => {
    state.settings.supabaseUrl = document.getElementById('sb-url').value.trim();
    state.settings.supabaseAnonKey = document.getElementById('sb-key').value.trim();
    await persist({ type: 'supabase_config' });
    const info = await getSessionInfo(state.settings);
    cloudUser = info.user || null;
    syncStatusText = cloudUser
      ? `Conectado (${cloudUser.email})`
      : isSupabaseConfigured(state.settings)
      ? 'Supabase configurado (sin sesión)'
      : 'Guardado local activo';
    applyThemeAndToggles();
    showToast('Configuración de Supabase guardada.');
    renderStats();
  });

  document.getElementById('btn-copy-sql').addEventListener('click', async () => {
    const sql = `create table if not exists public.learning_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.learning_progress enable row level security;
create policy "read own progress" on public.learning_progress for select to authenticated using (auth.uid() = user_id);
create policy "insert own progress" on public.learning_progress for insert to authenticated with check (auth.uid() = user_id);
create policy "update own progress" on public.learning_progress for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);`;
    await navigator.clipboard?.writeText(sql);
    showToast('SQL copiado al portapapeles.');
  });

  document.getElementById('btn-sb-login')?.addEventListener('click', async () => {
    const email = document.getElementById('sb-email').value.trim();
    if (!email) { showToast('Escribe un correo válido.'); return; }
    try {
      await sendMagicLink(state.settings, email);
      showToast('Enlace mágico enviado. Revisa tu correo en este dispositivo.');
    } catch (err) {
      showToast('Error: ' + err.message);
    }
  });

  document.getElementById('btn-sync-now')?.addEventListener('click', async () => {
    const res = await syncWithCloud(state);
    if (res.status === 'synced') {
      state = await saveState(res.state);
      syncStatusText = `Sincronizado (${res.userEmail})`;
      showToast('Progreso sincronizado con la nube.');
      renderStats();
    } else {
      showToast('No se pudo sincronizar: ' + (res.error || res.status));
    }
  });

  document.getElementById('btn-sb-logout')?.addEventListener('click', async () => {
    await signOutSupabase(state.settings);
    cloudUser = null;
    syncStatusText = 'Supabase configurado (sin sesión)';
    applyThemeAndToggles();
    renderStats();
  });

  document.getElementById('btn-export').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nihongo-academy-respaldo-${getTodayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Archivo de respaldo descargado.');
  });

  document.getElementById('file-import').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const check = validateImportedState(parsed);
      if (!check.valid) {
        showToast('Archivo inválido: ' + check.error);
        return;
      }
      if (!confirm('¿Deseas reemplazar tu progreso actual con el del archivo importado?')) return;
      state = await saveState(check.state, { type: 'import' });
      activeLessonWeek = state.currentWeek;
      applyThemeAndToggles();
      showToast('Progreso restaurado correctamente.');
      renderStats();
    } catch {
      showToast('No se pudo leer el archivo JSON.');
    }
  });

  document.getElementById('btn-reset-all').addEventListener('click', async () => {
    if (!confirm('¿Seguro que deseas borrar todo tu progreso local? Esta acción no se puede deshacer.')) return;
    const keepSb = {
      supabaseUrl: state.settings.supabaseUrl,
      supabaseAnonKey: state.settings.supabaseAnonKey
    };
    const fresh = getDefaultState();
    fresh.settings = { ...fresh.settings, ...keepSb };
    state = await saveState(fresh);
    activeLessonWeek = 1;
    refreshSrsQueue();
    showToast('Progreso reiniciado.');
    renderStats();
  });
}

function render() {
  switch (currentView) {
    case 'dashboard': renderDashboard(); break;
    case 'program': renderProgram(); break;
    case 'lesson': renderLesson(); break;
    case 'kana': renderKana(); break;
    case 'srs': renderSrs(); break;
    case 'reading': renderReading(); break;
    case 'evaluations': renderEvaluations(); break;
    case 'stats': renderStats(); break;
    default: renderDashboard();
  }
}

async function init() {
  state = await loadState();
  activeLessonWeek = state.currentWeek || 1;
  applyThemeAndToggles();

  // Navegación
  document.querySelectorAll('[data-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const v = btn.dataset.view;
      if (v === 'more') {
        $drawer.classList.remove('hidden');
        return;
      }
      navigate(v);
    });
  });

  document.getElementById('btn-close-drawer').addEventListener('click', () => $drawer.classList.add('hidden'));
  $drawer.addEventListener('click', (e) => { if (e.target === $drawer) $drawer.classList.add('hidden'); });

  const toggleTheme = async () => {
    state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark';
    await persist();
  };
  const toggleFurigana = async () => {
    state.settings.showFurigana = !state.settings.showFurigana;
    await persist();
    render();
  };

  document.getElementById('btn-toggle-theme').addEventListener('click', toggleTheme);
  document.getElementById('btn-mobile-theme').addEventListener('click', toggleTheme);
  document.getElementById('btn-toggle-furigana').addEventListener('click', toggleFurigana);
  document.getElementById('btn-mobile-furigana').addEventListener('click', toggleFurigana);

  // Registrar Service Worker PWA
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // Verificar sesión Supabase si está configurado
  if (isSupabaseConfigured(state.settings)) {
    const info = await getSessionInfo(state.settings);
    cloudUser = info.user || null;
    if (cloudUser) {
      const res = await syncWithCloud(state);
      if (res.status === 'synced') {
        state = await saveState(res.state);
        syncStatusText = `Sincronizado (${res.userEmail})`;
      }
    } else if (info.offline) {
      syncStatusText = 'Sin conexión (guardado local)';
    } else {
      syncStatusText = 'Supabase listo (sin sesión)';
    }
    applyThemeAndToggles();
  }

  render();
}

init();
