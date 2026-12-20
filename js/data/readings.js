// Lecturas graduadas y prácticas de escucha por nivel

export const GRADED_READINGS = [
  {
    id: 'read-1',
    level: 'Etapa 2 (Semanas 13–20)',
    title: 'はじまして — Primer encuentro',
    context: 'Conversación estándar en un club universitario.',
    lines: [
      { jp: 'はじめまして。わたしは カルロス です。', furigana: 'はじめまして。わたしは カルロス です。', es: 'Mucho gusto. Soy Carlos.' },
      { jp: 'メキシコ から 来ました。', furigana: 'メキシコ から き（来）ました。', es: 'Vine desde México.' },
      { jp: '日本語 の 学生 です。', furigana: 'にほんご（日本語） の がくせい（学生） です。', es: 'Soy estudiante de japonés.' },
      { jp: 'どうぞ よろしく おねがいします。', furigana: 'どうぞ よろしく おねがいします。', es: 'Mucho gusto / cuento contigo.' }
    ],
    glossary: [
      { term: 'はじめまして', meaning: 'Mucho gusto (primera vez)' },
      { term: 'から', meaning: 'desde' },
      { term: '学生 (がくせい)', meaning: 'estudiante' }
    ],
    question: {
      prompt: '¿De dónde viene Carlos?',
      options: ['De España', 'De México', 'De Japón'],
      answer: 1,
      explanation: 'Dice 「メキシコ から 来ました」 (Vine desde México).'
    }
  },
  {
    id: 'read-2',
    level: 'Etapa 3 (Semanas 21–30)',
    title: '日曜日 の 予定 — Planes del domingo',
    context: 'Diálogo cotidiano sobre rutina y transporte.',
    lines: [
      { jp: 'あした は 日曜日 です。', furigana: 'あした は にちようび（日曜日） です。', es: 'Mañana es domingo.' },
      { jp: 'わたし は 電車 で 東京 に 行きます。', furigana: 'わたし は でんしゃ（電車） で とうきょう（東京） に い（行）きます。', es: 'Voy a Tokio en tren.' },
      { jp: '友達 と 図書館 で 日本語 を 勉強します。', furigana: 'ともだち（友達） と としょかん（図書館） で にほんご（日本語） を べんきょう（勉強）します。', es: 'Estudio japonés con un amigo en la biblioteca.' },
      { jp: 'そのあと、ラーメン を 食べます。', furigana: 'そのあと、ラーメン を た（食）べます。', es: 'Después de eso, comemos ramen.' }
    ],
    glossary: [
      { term: '電車 (でんしゃ)', meaning: 'tren' },
      { term: '図書館 (としょかん)', meaning: 'biblioteca' },
      { term: 'そのあと', meaning: 'después de eso' }
    ],
    question: {
      prompt: '¿Cómo va a ir a Tokio?',
      options: ['En autobús', 'En tren', 'A pie'],
      answer: 1,
      explanation: '「電車で」 indica el medio de transporte: en tren.'
    }
  },
  {
    id: 'read-3',
    level: 'Etapa 3–4 (Semanas 31–45)',
    title: 'ゲーム と マンガ — Registro casual entre amigos',
    context: 'Comparación natural entre habla informal y estándar.',
    lines: [
      { jp: '昨日、新しい マンガ を 読んだ？', furigana: 'きのう（昨日）、あたら（新）しい マンガ を よ（読）んだ？', es: '¿Leíste ayer el manga nuevo? (informal)' },
      { jp: 'うん、すごく おもしろかったよ！', furigana: 'うん、すごく おもしろかったよ！', es: 'Sí, ¡estuvo buenísimo!' },
      { jp: 'でも、漢字 が まだ むずかしい から、辞書 を 使った。', furigana: 'でも、かんじ（漢字） が まだ むずかしい から、じしょ（辞書） を つか（使）った。', es: 'Pero como los kanji todavía son difíciles, usé el diccionario.' }
    ],
    glossary: [
      { term: 'うん', meaning: 'sí (registro informal)' },
      { term: 'すごく', meaning: 'mucho / súper' },
      { term: '辞書 (じしょ)', meaning: 'diccionario' }
    ],
    question: {
      prompt: '¿Por qué usó el diccionario?',
      options: ['Porque olvidó el hiragana', 'Porque los kanji aún son difíciles', 'Porque no tenía internet'],
      answer: 1,
      explanation: '「漢字がまだむずかしいから」 explica la causa.'
    }
  },
  {
    id: 'read-4',
    level: 'Etapa 4 (Semanas 46–52)',
    title: 'セーブ ポイント — Instrucción típica de videojuego',
    context: 'Lectura práctica orientada a videojuegos RPG.',
    lines: [
      { jp: 'ここ で セーブ できます。', furigana: 'ここ で セーブ できます。', es: 'Aquí puedes guardar partida.' },
      { jp: '体力 を 回復 します か？', furigana: 'たいりょく（体力） を かいふく（回復） します か？', es: '¿Quieres recuperar tu energía / HP?' },
      { jp: 'この 先 は 強い 敵 が いる から、気をつけて ください。', furigana: 'この さき（先） は つよ（強）い てき（敵） が いる から、き（気）をつけて ください。', es: 'Más adelante hay enemigos fuertes, así que ten cuidado.' }
    ],
    glossary: [
      { term: '体力 (たいりょく)', meaning: 'energía / HP' },
      { term: '回復 (かいふく)', meaning: 'recuperación / curación' },
      { term: '敵 (てき)', meaning: 'enemigo' }
    ],
    question: {
      prompt: '¿Qué advierte el juego antes de avanzar?',
      options: ['Que se acabó el tiempo', 'Que hay enemigos fuertes más adelante', 'Que falta una llave'],
      answer: 1,
      explanation: '「この先は強い敵がいるから」 significa "porque más adelante hay enemigos fuertes".'
    }
  }
];
