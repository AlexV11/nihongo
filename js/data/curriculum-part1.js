// Etapa 1 (Semanas 1-8) y comienzo de Etapa 2 (Semanas 9-13)

export const CURRICULUM_PART1 = [
  {
    week: 1, stage: 1,
    title: 'Hiragana: vocales y fila K',
    expectedOutcome: 'Reconocer vocales y primeras sílabas.',
    objectives: ['Identificar las 5 vocales あ・い・う・え・お sin dudar.', 'Leer y distinguir la fila K: か・き・く・け・こ.', 'Pronunciar う con labios relajados, sin redondear en exceso.'],
    explanation: 'El japonés usa 5 vocales puras y estables: a, i, u, e, o. A diferencia del español, la う (u) se pronuncia con los labios relajados. La fila K combina el sonido /k/ con cada vocal. El hiragana se usa para palabras nativas, partículas y terminaciones gramaticales.',
    examples: [
      { jp: 'あい', furigana: 'あい', romaji: 'ai', es: 'amor', register: 'estándar' },
      { jp: 'いえ', furigana: 'いえ', romaji: 'ie', es: 'casa', register: 'estándar' },
      { jp: 'あか', furigana: 'あか', romaji: 'aka', es: 'rojo', register: 'estándar' },
      { jp: 'こえ', furigana: 'こえ', romaji: 'koe', es: 'voz', register: 'estándar' }
    ],
    vocab: [
      { id: 'w1-ai', jp: 'あい', reading: 'あい', es: 'amor', example: 'あいが あります。', week: 1, level: 'Inicial' },
      { id: 'w1-ie', jp: 'いえ', reading: 'いえ', es: 'casa', example: 'おおきい いえ。', week: 1, level: 'Inicial' },
      { id: 'w1-aka', jp: 'あか', reading: 'あか', es: 'rojo', example: 'あかい くるま。', week: 1, level: 'Inicial' },
      { id: 'w1-koe', jp: 'こえ', reading: 'こえ', es: 'voz', example: 'いい こえですね。', week: 1, level: 'Inicial' },
      { id: 'w1-ike', jp: 'いけ', reading: 'いけ', es: 'estanque', example: 'こうえんの いけ。', week: 1, level: 'Inicial' }
    ],
    grammarNote: 'En esta primera etapa usamos romaji solo como puente visual. Intenta leer directamente el hiragana desde el día 1.',
    exercises: [
      { type: 'choice', prompt: '¿Cómo se lee el hiragana 「う」?', options: ['a', 'u', 'o'], answer: 1, explanation: '「う」 corresponde a la vocal "u".' },
      { type: 'choice', prompt: '¿Qué palabra significa "casa"?', options: ['いえ', 'あい', 'こえ'], answer: 0, explanation: '「いえ」 (ie) significa casa.' },
      { type: 'input', prompt: 'Escribe en romaji la lectura de 「かお」 (cara):', answer: 'kao', explanation: 'か (ka) + お (o) = kao.' }
    ],
    reading: { jp: 'あかい いえ。いい こえ。', furigana: 'あかい いえ。いい こえ。', es: 'Casa roja. Buena voz.', question: '¿Qué sílabas de la fila K aparecen?', options: ['か y こ', 'き y く', 'け y こ'], answer: 0 },
    listening: { jp: 'あ、い、う、え、お。か、き、く、け、こ。', romaji: 'a, i, u, e, o. ka, ki, ku, ke, ko.', es: 'Vocales y fila K', tip: 'Escucha la diferencia entre き (ki) y け (ke).' },
    summary: ['Dominas las 5 vocales あ・い・う・え・お.', 'Lees la fila K: か・き・く・け・こ.', 'Formas palabras reales como あい, いえ, こえ.'],
    quiz: [
      { prompt: '¿Cuál es el hiragana de "ki"?', category: 'Kana', options: ['さ', 'き', 'く'], answer: 1, explanation: 'き es "ki"; さ es "sa" y く es "ku".' },
      { prompt: '¿Qué significa 「こえ」?', category: 'Vocabulario', options: ['voz', 'casa', 'rojo'], answer: 0, explanation: 'こえ (koe) significa voz.' },
      { prompt: '¿Cómo se lee 「いく」?', category: 'Lectura', options: ['iku', 'ika', 'eku'], answer: 0, explanation: 'い (i) + く (ku) = iku (ir).' }
    ]
  },
  {
    week: 2, stage: 1,
    title: 'Hiragana: filas S y T',
    expectedOutcome: 'Completar nuevas filas y distinguir sonidos similares.',
    objectives: ['Leer さ・し・す・せ・そ y た・ち・つ・て・と.', 'Distinguir し (shi), ち (chi) y つ (tsu).', 'Reconocer la pausa consonántica con っ pequeño (sokuon) de forma introductoria.'],
    explanation: 'Las filas S y T presentan tres sonidos especiales respecto al español: し suena "shi" suave (no "si"), ち suena "chi" (no "ti"), y つ suena "tsu" (como en "pizza", nunca "tu").',
    examples: [
      { jp: 'すし', furigana: 'すし', romaji: 'sushi', es: 'sushi', register: 'estándar' },
      { jp: 'つき', furigana: 'つき', romaji: 'tsuki', es: 'luna', register: 'estándar' },
      { jp: 'くつ', furigana: 'くつ', romaji: 'kutsu', es: 'zapatos', register: 'estándar' },
      { jp: 'あした', furigana: 'あした', romaji: 'ashita', es: 'mañana', register: 'estándar' }
    ],
    vocab: [
      { id: 'w2-sushi', jp: 'すし', reading: 'すし', es: 'sushi', example: 'すしを たべます。', week: 2, level: 'Inicial' },
      { id: 'w2-tsuki', jp: 'つき', reading: 'つき', es: 'luna', example: 'つきが きれいです。', week: 2, level: 'Inicial' },
      { id: 'w2-kutsu', jp: 'くつ', reading: 'くつ', es: 'zapatos', example: 'あたらしい くつ。', week: 2, level: 'Inicial' },
      { id: 'w2-ashita', jp: 'あした', reading: 'あした', es: 'mañana', example: 'あした いきます。', week: 2, level: 'Inicial' }
    ],
    grammarNote: 'No confundas さ (sa, una barra) con き (ki, dos barras). En japonés no existe "si" ni "ti" nativos en estas filas.',
    exercises: [
      { type: 'choice', prompt: '¿Cuál es la lectura correcta de 「つき」?', options: ['tuki', 'tsuki', 'chiki'], answer: 1, explanation: 'つ siempre se lee "tsu".' },
      { type: 'choice', prompt: '¿Qué carácter representa "shi"?', options: ['し', 'つ', 'ち'], answer: 0, explanation: 'し es "shi"; ち es "chi" y つ es "tsu".' },
      { type: 'input', prompt: 'Escribe en romaji 「ちかてつ」 (metro):', answer: 'chikatetsu', explanation: 'ち(chi) + か(ka) + て(te) + つ(tsu).' }
    ],
    reading: { jp: 'あした すしを たべます。', furigana: 'あした すしを たべます。', es: 'Mañana como sushi.', question: '¿Cuándo come sushi?', options: ['Hoy', 'Mañana', 'Ayer'], answer: 1 },
    listening: { jp: 'すし、つき、くつ、あした。', romaji: 'sushi, tsuki, kutsu, ashita.', es: 'Sushi, luna, zapatos, mañana.', tip: 'Fíjate en el sonido explosivo de つ.' },
    summary: ['Lees las filas S y T completas.', 'Pronuncias correctamente し, ち y つ.', 'Reconoces palabras clave como あした y つき.'],
    quiz: [
      { prompt: '¿Cómo se lee 「て」?', category: 'Kana', options: ['te', 'to', 'ta'], answer: 0, explanation: 'て corresponde a "te".' },
      { prompt: '¿Qué significa 「くつ」?', category: 'Vocabulario', options: ['calcetines', 'zapatos', 'camisa'], answer: 1, explanation: 'くつ significa zapatos.' },
      { prompt: '¿Cuál es el hiragana de "chi"?', category: 'Kana', options: ['し', 'ち', 'さ'], answer: 1, explanation: 'ち se pronuncia "chi".' }
    ]
  },
  {
    week: 3, stage: 1,
    title: 'Hiragana: filas N, H y M',
    expectedOutcome: 'Leer palabras sencillas.',
    objectives: ['Dominar な・に・ぬ・ね・の, は・ひ・ふ・へ・ほ y ま・み・む・め・も.', 'Pronunciar ふ (fu) sin morder el labio inferior.', 'Reconocer は como partícula leída "wa".'],
    explanation: 'Estas tres filas amplían muchísimo tu vocabulario. Nota especial: ふ suena suave, como soplar una vela entre "f" y "h". Además, は se lee "ha" dentro de palabras, pero cuando actúa como partícula de tema se pronuncia "wa".',
    examples: [
      { jp: 'ねこ', furigana: 'ねこ', romaji: 'neko', es: 'gato', register: 'estándar' },
      { jp: 'はな', furigana: 'はな', romaji: 'hana', es: 'flor / nariz', register: 'estándar' },
      { jp: 'みみ', furigana: 'みみ', romaji: 'mimi', es: 'oreja', register: 'estándar' },
      { jp: 'ふね', furigana: 'ふね', romaji: 'fune', es: 'barco', register: 'estándar' }
    ],
    vocab: [
      { id: 'w3-neko', jp: 'ねこ', reading: 'ねこ', es: 'gato', example: 'ねこが います。', week: 3, level: 'Inicial' },
      { id: 'w3-hana', jp: 'はな', reading: 'はな', es: 'flor / nariz', example: 'きれいな はな。', week: 3, level: 'Inicial' },
      { id: 'w3-mimi', jp: 'みみ', reading: 'みみ', es: 'oreja', example: 'うさぎの みみ。', week: 3, level: 'Inicial' },
      { id: 'w3-fune', jp: 'ふね', reading: 'ふね', es: 'barco', example: 'ふねで いきます。', week: 3, level: 'Inicial' },
      { id: 'w3-nomu', jp: 'のむ', reading: 'のむ', es: 'beber', example: 'おちゃを のみます。', week: 3, level: 'Inicial' }
    ],
    grammarNote: 'Visualmente, ぬ y め son casi iguales, pero ぬ lleva un bucle final y め no.',
    exercises: [
      { type: 'choice', prompt: '¿Cuál de estos hiragana es 「ね」?', options: ['ね', 'ぬ', 'め'], answer: 0, explanation: 'ね tiene trazo vertical a la izquierda y bucle.' },
      { type: 'choice', prompt: '¿Cómo se lee 「ふね」?', options: ['hune', 'fune', 'mune'], answer: 1, explanation: 'ふ se transcribe "fu" y ね es "ne".' },
      { type: 'input', prompt: 'Escribe en romaji 「なまえ」 (nombre):', answer: 'namae', explanation: 'な(na) + ま(ma) + え(e).' }
    ],
    reading: { jp: 'ねこは いえに います。', furigana: 'ねこは いえに います。', es: 'El gato está en la casa.', question: '¿Cómo se pronuncia aquí la partícula は?', options: ['ha', 'wa', 'pa'], answer: 1 },
    listening: { jp: 'ねこ、はな、みみ、ふね。', romaji: 'neko, hana, mimi, fune.', es: 'Gato, flor, oreja, barco.', tip: 'Escucha la suavidad de ふ.' },
    summary: ['Lees las filas N, H y M.', 'Distingues ぬ de め.', 'Sabes que は como partícula suena "wa".'],
    quiz: [
      { prompt: '¿Qué palabra significa "gato"?', category: 'Vocabulario', options: ['いぬ', 'ねこ', 'ふね'], answer: 1, explanation: 'ねこ (neko) es gato.' },
      { prompt: '¿Cómo se lee 「め」?', category: 'Kana', options: ['me', 'nu', 'ma'], answer: 0, explanation: 'め se lee "me" (ojo).' },
      { prompt: '¿Qué partícula aparece en 「ねこは」?', category: 'Gramática', options: ['は (wa)', 'へ (e)', 'を (o)'], answer: 0, explanation: 'は marca el tema de la oración.' }
    ]
  },
  {
    week: 4, stage: 1,
    title: 'Hiragana: Y, R, W y ん',
    expectedOutcome: 'Completar el silabario básico.',
    objectives: ['Leer や・ゆ・よ, ら・り・る・れ・ろ y わ・を・ん.', 'Pronunciar la R japonesa suave (entre r y l suaves).', 'Entender el uso exclusivo de を como partícula y de ん como consonante final.'],
    explanation: '¡Con esta semana completas los 46 hiragana básicos! La fila Y solo tiene 3 sonidos (ya, yu, yo). La fila R tiene un toque único de lengua (como la "r" suave en "caro"). を se reserva para marcar objeto directo y se pronuncia "o". ん cierra sílabas.',
    examples: [
      { jp: 'やま', furigana: 'やま', romaji: 'yama', es: 'montaña', register: 'estándar' },
      { jp: 'ゆき', furigana: 'ゆき', romaji: 'yuki', es: 'nieve', register: 'estándar' },
      { jp: 'そら', furigana: 'そら', romaji: 'sora', es: 'cielo', register: 'estándar' },
      { jp: 'ほん', furigana: 'ほん', romaji: 'hon', es: 'libro', register: 'estándar' }
    ],
    vocab: [
      { id: 'w4-yama', jp: 'やま', reading: 'やま', es: 'montaña', example: 'たかい やま。', week: 4, level: 'Inicial' },
      { id: 'w4-yuki', jp: 'ゆき', reading: 'ゆき', es: 'nieve', example: 'ゆきが ふります。', week: 4, level: 'Inicial' },
      { id: 'w4-sora', jp: 'そら', reading: 'そら', es: 'cielo', example: 'あおい そら。', week: 4, level: 'Inicial' },
      { id: 'w4-hon', jp: 'ほん', reading: 'ほん', es: 'libro', example: 'ほんを よみます。', week: 4, level: 'Inicial' }
    ],
    grammarNote: 'Distingue る (ru, con bucle), ろ (ro, sin bucle) y れ (re, termina hacia arriba).',
    exercises: [
      { type: 'choice', prompt: '¿Cuál es "ro"?', options: ['る', 'ろ', 'れ'], answer: 1, explanation: 'ろ no tiene el bucle cerrado de る.' },
      { type: 'choice', prompt: '¿Cómo se pronuncia la partícula 「を」?', options: ['wo', 'o', 'n'], answer: 1, explanation: 'En japonés moderno la partícula を suena "o".' },
      { type: 'input', prompt: 'Escribe en romaji 「さくら」 (flor de cerezo):', answer: 'sakura', explanation: 'さ(sa) + く(ku) + ら(ra).' }
    ],
    reading: { jp: 'あおい そらと しろい ゆき。', furigana: 'あおい そらと しろい ゆき。', es: 'Cielo azul y nieve blanca.', question: '¿Qué significa 「そら」?', options: ['mar', 'cielo', 'montaña'], answer: 1 },
    listening: { jp: 'やま、ゆき、そら、ほん。', romaji: 'yama, yuki, sora, hon.', es: 'Montaña, nieve, cielo, libro.', tip: 'Nota la duración rítmica de ん en ほん (ho-n).' },
    summary: ['Completaste los 46 hiragana básicos.', 'Distingues る, ろ y れ.', 'Sabes el rol de を y ん.'],
    quiz: [
      { prompt: '¿Cuántos caracteres tiene la fila Y?', category: 'Kana', options: ['5', '3', '4'], answer: 1, explanation: 'Solo や, ゆ, よ.' },
      { prompt: '¿Qué significa 「ほん」?', category: 'Vocabulario', options: ['libro', 'casa', 'flor'], answer: 0, explanation: 'ほん significa libro.' },
      { prompt: '¿Cómo se lee 「わ」?', category: 'Kana', options: ['wa', 'ra', 'ya'], answer: 0, explanation: 'わ corresponde a "wa".' }
    ]
  },
  {
    week: 5, stage: 1,
    title: 'Dakuten y handakuten',
    expectedOutcome: 'Distinguir sonidos sonoros y el sonido P.',
    objectives: ['Leer las series G, Z, D, B con dakuten (゛).', 'Leer la serie P con handakuten (゜).', 'Distinguir pares sordos/sonoros como か/が o は/ば/ぱ.'],
    explanation: 'Al añadir dos comillas (dakuten ゛) a K, S, T y H se vuelven sonoras: G, Z, D y B. Al añadir un circulito (handakuten ゜) a la fila H, se convierte en P (pa, pi, pu, pe, po).',
    examples: [
      { jp: 'がくせい', furigana: 'がくせい', romaji: 'gakusei', es: 'estudiante', register: 'estándar' },
      { jp: 'かぞく', furigana: 'かぞく', romaji: 'kazoku', es: 'familia', register: 'estándar' },
      { jp: 'ともだち', furigana: 'ともだち', romaji: 'tomodachi', es: 'amigo', register: 'estándar' },
      { jp: 'えんぴつ', furigana: 'えんぴつ', romaji: 'enpitsu', es: 'lápiz', register: 'estándar' }
    ],
    vocab: [
      { id: 'w5-gakusei', jp: 'がくせい', reading: 'がくせい', es: 'estudiante', example: 'わたしは がくせいです。', week: 5, level: 'Inicial' },
      { id: 'w5-kazoku', jp: 'かぞく', reading: 'かぞく', es: 'familia', example: 'かぞくが すきです。', week: 5, level: 'Inicial' },
      { id: 'w5-tomodachi', jp: 'ともだち', reading: 'ともだち', es: 'amigo', example: 'ともだちと あそびます。', week: 5, level: 'Inicial' },
      { id: 'w5-enpitsu', jp: 'えんぴつ', reading: 'えんぴつ', es: 'lápiz', example: 'えんぴつで かきます。', week: 5, level: 'Inicial' }
    ],
    grammarNote: 'し + ゛ = じ (ji). En la vida diaria じ es mucho más común que ぢ, aunque ambos suenan igual.',
    exercises: [
      { type: 'choice', prompt: '¿Cómo se lee 「ぱ」?', options: ['ba', 'pa', 'ha'], answer: 1, explanation: 'El círculo ゜ (handakuten) convierte la fila H en P.' },
      { type: 'choice', prompt: '¿Qué sonido tiene 「ざ」?', options: ['sa', 'za', 'da'], answer: 1, explanation: 'さ + ゛ = ざ (za).' },
      { type: 'input', prompt: 'Escribe en romaji 「かばん」 (bolso/mochila):', answer: 'kaban', explanation: 'か(ka) + ば(ba) + ん(n).' }
    ],
    reading: { jp: 'ともだちと がっこうへ いきます。', furigana: 'ともだちと がっこうへ いきます。', es: 'Voy a la escuela con un amigo.', question: '¿Con quién va a la escuela?', options: ['Con su familia', 'Con un amigo', 'Solo'], answer: 1 },
    listening: { jp: 'がくせい、かぞく、ともだち、えんぴつ。', romaji: 'gakusei, kazoku, tomodachi, enpitsu.', es: 'Estudiante, familia, amigo, lápiz.', tip: 'Distingue bien la vibración de が frente a か.' },
    summary: ['Dominas dakuten (G, Z, D, B).', 'Dominas handakuten (P).', 'Lees palabras reales con consonantes sonoras.'],
    quiz: [
      { prompt: '¿Qué sílaba resulta de ふ + ゜?', category: 'Kana', options: ['ぶ', 'ぷ', 'ぐ'], answer: 1, explanation: 'ふ + ゜ = ぷ (pu).' },
      { prompt: '¿Qué significa 「かぞく」?', category: 'Vocabulario', options: ['amigo', 'familia', 'escuela'], answer: 1, explanation: 'かぞく significa familia.' },
      { prompt: '¿Cómo se lee 「で」?', category: 'Kana', options: ['de', 'te', 'ze'], answer: 0, explanation: 'て + ゛ = で (de).' }
    ]
  },
  {
    week: 6, stage: 1,
    title: 'Combinaciones yōon',
    expectedOutcome: 'Leer きゃ, しゅ, ちょ y similares.',
    objectives: ['Leer combinaciones con や・ゆ・よ pequeños.', 'Diferenciar きや (ki-ya, dos sílabas) de きゃ (kya, una sílaba).', 'Identificar vocales largas como う después de o (きょう).'],
    explanation: 'Cuando や, ゆ o よ aparecen en tamaño pequeño después de una sílaba en -i (como き, し, ち, に, ひ, み, り, ぎ, じ, び, ぴ), se fusionan en un solo sonido: きゃ (kya), しゅ (shu), ちょ (cho).',
    examples: [
      { jp: 'きょう', furigana: 'きょう', romaji: 'kyou', es: 'hoy', register: 'estándar' },
      { jp: 'しゅくだい', furigana: 'しゅくだい', romaji: 'shukudai', es: 'tarea escolar', register: 'estándar' },
      { jp: 'おちゃ', furigana: 'おちゃ', romaji: 'ocha', es: 'té verde', register: 'estándar' },
      { jp: 'でんしゃ', furigana: 'でんしゃ', romaji: 'densha', es: 'tren', register: 'estándar' }
    ],
    vocab: [
      { id: 'w6-kyou', jp: 'きょう', reading: 'きょう', es: 'hoy', example: 'きょうは いい てんきです。', week: 6, level: 'Inicial' },
      { id: 'w6-shukudai', jp: 'しゅくだい', reading: 'しゅくだい', es: 'tarea', example: 'しゅくだいを します。', week: 6, level: 'Inicial' },
      { id: 'w6-ocha', jp: 'おちゃ', reading: 'おちゃ', es: 'té', example: 'おちゃを のみます。', week: 6, level: 'Inicial' },
      { id: 'w6-densha', jp: 'でんしゃ', reading: 'でんしゃ', es: 'tren', example: 'でんしゃで いきます。', week: 6, level: 'Inicial' }
    ],
    grammarNote: '¡Cuidado con el tamaño! びよういん (biyouin, salón de belleza) vs びょういん (byouin, hospital).',
    exercises: [
      { type: 'choice', prompt: '¿Cómo se lee 「しゃ」?', options: ['shiya', 'sha', 'sa'], answer: 1, explanation: 'し + ゃ pequeño = sha.' },
      { type: 'choice', prompt: '¿Cuál palabra significa "hospital"?', options: ['びよういん', 'びょういん', 'でんしゃ'], answer: 1, explanation: 'びょういん (byouin) tiene よ pequeño.' },
      { type: 'input', prompt: 'Escribe en romaji 「おちゃ」 (té):', answer: 'ocha', explanation: 'お(o) + ちゃ(cha).' }
    ],
    reading: { jp: 'きょう でんしゃで いきます。', furigana: 'きょう でんしゃで いきます。', es: 'Hoy voy en tren.', question: '¿En qué medio de transporte va hoy?', options: ['Barco', 'Tren', 'Autobús'], answer: 1 },
    listening: { jp: 'きょう、しゅくだい、おちゃ、でんしゃ。', romaji: 'kyou, shukudai, ocha, densha.', es: 'Hoy, tarea, té, tren.', tip: 'Fíjate que きょう se alarga como "kyoo".' },
    summary: ['Lees combinaciones yōon.', 'Distingues や/ゆ/よ grandes de pequeños.', 'Reconoces vocales largas comunes.'],
    quiz: [
      { prompt: '¿Cómo se lee 「りょこう」?', category: 'Lectura', options: ['riyokou', 'ryokou', 'rokou'], answer: 1, explanation: 'り + ょ = ryo.' },
      { prompt: '¿Qué significa 「しゅくだい」?', category: 'Vocabulario', options: ['tarea', 'tren', 'hospital'], answer: 0, explanation: 'しゅくだい significa tarea.' },
      { prompt: '¿Cuál es "ju"?', category: 'Kana', options: ['じゃ', 'じゅ', 'じょ'], answer: 1, explanation: 'じ + ゅ = ju.' }
    ]
  },
  {
    week: 7, stage: 1,
    title: 'Lectura y dictado de hiragana',
    expectedOutcome: 'Leer y escribir sin romaji.',
    objectives: ['Leer frases cortas completas sin apoyo de romaji.', 'Reconocer consonantes dobles con っ pequeño (きって, がっこう).', 'Practicar dictado auditivo seleccionando la escritura correcta.'],
    explanation: 'El pequeño っ (sokuon) duplica la consonante siguiente creando una breve pausa rítmica (un pulso): きって (ki-t-te, sello) vs きて (ki-te, ven). Desde esta semana, apaga el romaji siempre que puedas.',
    examples: [
      { jp: 'がっこう', furigana: 'がっこう', romaji: 'gakkou', es: 'escuela', register: 'estándar' },
      { jp: 'きって', furigana: 'きって', romaji: 'kitte', es: 'sello postal', register: 'estándar' },
      { jp: 'ざっし', furigana: 'ざっし', romaji: 'zasshi', es: 'revista', register: 'estándar' },
      { jp: 'ちょっと', furigana: 'ちょっと', romaji: 'chotto', es: 'un poco', register: 'estándar' }
    ],
    vocab: [
      { id: 'w7-gakkou', jp: 'がっこう', reading: 'がっこう', es: 'escuela', example: 'がっこうは おおきいです。', week: 7, level: 'Inicial' },
      { id: 'w7-kitte', jp: 'きって', reading: 'きって', es: 'sello postal', example: 'きってを かいます。', week: 7, level: 'Inicial' },
      { id: 'w7-zasshi', jp: 'ざっし', reading: 'ざっし', es: 'revista', example: 'ざっしを よみます。', week: 7, level: 'Inicial' },
      { id: 'w7-chotto', jp: 'ちょっと', reading: 'ちょっと', es: 'un poco', example: 'ちょっと まって ください。', week: 7, level: 'Inicial' }
    ],
    grammarNote: '「ちょっと」 en la vida real también sirve para rechazar amablemente una invitación ("es que...").',
    exercises: [
      { type: 'choice', prompt: '¿Qué función tiene 「っ」 en 「きって」?', options: ['Alarga la vocal', 'Duplica la consonante siguiente (pausa)', 'Suena como "tsu"'], answer: 1, explanation: 'っ pequeño crea una pausa rítmica antes de て.' },
      { type: 'choice', prompt: '¿Cuál significa "revista"?', options: ['ざっし', 'きって', 'がっこう'], answer: 0, explanation: 'ざっし (zasshi) = revista.' },
      { type: 'input', prompt: 'Escribe en romaji 「がっこう」:', answer: 'gakkou', explanation: 'が + っ + こ + う = gakkou.' }
    ],
    reading: { jp: 'がっこうで ざっしを よみました。', furigana: 'がっこうで ざっしを よみました。', es: 'Leí una revista en la escuela.', question: '¿Dónde leyó la revista?', options: ['En casa', 'En la escuela', 'En el tren'], answer: 1 },
    listening: { jp: 'がっこう、きって、ざっし、ちょっと。', romaji: 'gakkou, kitte, zasshi, chotto.', es: 'Escuela, sello, revista, un poco.', tip: 'Siente el pequeño silencio antes de la segunda consonante.' },
    summary: ['Lees sin depender del romaji.', 'Distingues っ pequeño de つ grande.', 'Reconoces pausas consonánticas al escuchar.'],
    quiz: [
      { prompt: '¿Cuál palabra lleva pausa consonántica?', category: 'Lectura', options: ['ねこ', 'きって', 'はな'], answer: 1, explanation: 'きって lleva っ.' },
      { prompt: '¿Qué significa 「ちょっと」?', category: 'Vocabulario', options: ['mucho', 'un poco', 'siempre'], answer: 1, explanation: 'ちょっと significa un poco.' },
      { prompt: '¿Cómo se lee 「ざっし」?', category: 'Lectura', options: ['zashi', 'zasshi', 'zatsushi'], answer: 1, explanation: 'っ duplica la s: zasshi.' }
    ]
  },
  {
    week: 8, stage: 1,
    title: 'Repaso y evaluación de hiragana',
    expectedOutcome: 'Demostrar dominio funcional de hiragana.',
    objectives: ['Consolidar los 46 básicos, dakuten, handakuten, yōon y っ.', 'Leer oraciones completas en hiragana con fluidez inicial.', 'Superar la evaluación integral de la Etapa 1.'],
    explanation: 'Cierre de la Etapa 1. Aquí integras todo el hiragana en frases reales. Si aún dudas en caracteres parecidos (ぬ/め, わ/れ/ね, さ/き, る/ろ), repásalos en la pestaña Kana antes de avanzar al Katakana.',
    examples: [
      { jp: 'おはようございます', furigana: 'おはようございます', romaji: 'ohayou gozaimasu', es: 'Buenos días (estándar)', register: 'estándar' },
      { jp: 'にほんごを べんきょうします', furigana: 'にほんごを べんきょうします', romaji: 'nihongo o benkyou shimasu', es: 'Estudio japonés', register: 'estándar' },
      { jp: 'ありがとう', furigana: 'ありがとう', romaji: 'arigatou', es: 'Gracias (informal)', register: 'informal' }
    ],
    vocab: [
      { id: 'w8-ohayou', jp: 'おはようございます', reading: 'おはようございます', es: 'buenos días', example: 'せんせい、おはようございます。', week: 8, level: 'Inicial' },
      { id: 'w8-nihongo', jp: 'にほんご', reading: 'にほんご', es: 'idioma japonés', example: 'にほんごが すきです。', week: 8, level: 'Inicial' },
      { id: 'w8-benkyou', jp: 'べんきょう', reading: 'べんきょう', es: 'estudio', example: 'まいにち べんきょうします。', week: 8, level: 'Inicial' }
    ],
    grammarNote: '「ありがとう」 es cercano/informal; con desconocidos o profesores usa 「ありがとうございます」.',
    exercises: [
      { type: 'choice', prompt: '¿Cuál es la forma correcta de escribir "idioma japonés"?', options: ['にほんこ', 'にほんご', 'にほんで'], answer: 1, explanation: 'に + ほ + ん + ご (con dakuten).' },
      { type: 'choice', prompt: 'Elige el carácter que corresponde a "re":', options: ['ね', 'わ', 'れ'], answer: 2, explanation: 'れ termina subiendo hacia la derecha.' },
      { type: 'input', prompt: 'Escribe en romaji 「ありがとう」:', answer: 'arigatou', explanation: 'あ・り・が・と・う.' }
    ],
    reading: { jp: 'きょうは がっこうで にほんごを べんきょうします。', furigana: 'きょうは がっこうで にほんごを べんきょうします。', es: 'Hoy estudio japonés en la escuela.', question: '¿Qué estudia hoy?', options: ['Inglés', 'Japonés', 'Historia'], answer: 1 },
    listening: { jp: 'おはようございます。にほんごを べんきょうします。', romaji: 'ohayou gozaimasu. nihongo o benkyou shimasu.', es: 'Buenos días. Estudio japonés.', tip: 'Intenta seguir el audio sin mirar el texto.' },
    summary: ['Dominas el hiragana básico y derivado.', 'Lees palabras con yōon y っ.', 'Estás listo para iniciar Katakana.'],
    quiz: [
      { prompt: '¿Qué significa 「にほんご」?', category: 'Vocabulario', options: ['Japón', 'idioma japonés', 'persona japonesa'], answer: 1, explanation: 'にほん = Japón; にほんご = idioma japonés.' },
      { prompt: '¿Cuál pareja es correcta?', category: 'Kana', options: ['ぬ = me', 'め = me', 'ね = nu'], answer: 1, explanation: 'め es "me" y ぬ es "nu".' },
      { prompt: '¿Cómo se dice "buenos días" de forma estándar?', category: 'Vocabulario', options: ['おはようございます', 'おやすみ', 'さようなら'], answer: 0, explanation: 'おはようございます es el saludo matutino estándar.' }
    ]
  },
  {
    week: 9, stage: 2,
    title: 'Katakana: vocales y filas K–T',
    expectedOutcome: 'Reconocer los primeros katakana.',
    objectives: ['Leer ア・イ・ウ・エ・オ y las filas K, S, T en katakana.', 'Distinguir シ (shi) de ツ (tsu) desde el inicio.', 'Entender para qué se usa el katakana (préstamos, nombres extranjeros, onomatopeyas).'],
    explanation: 'El katakana representa exactamente los mismos sonidos que el hiragana, pero con trazos más rectos y angulares. Se usa para palabras de origen extranjero, nombres no japoneses, énfasis y onomatopeyas en manga.',
    examples: [
      { jp: 'アイス', furigana: 'アイス', romaji: 'aisu', es: 'helado', register: 'estándar' },
      { jp: 'テスト', furigana: 'テスト', romaji: 'tesuto', es: 'examen / test', register: 'estándar' },
      { jp: 'タクシー', furigana: 'タクシー', romaji: 'takushii', es: 'taxi', register: 'estándar' },
      { jp: 'チーズ', furigana: 'チーズ', romaji: 'chiizu', es: 'queso', register: 'estándar' }
    ],
    vocab: [
      { id: 'w9-aisu', jp: 'アイス', reading: 'あいす', es: 'helado', example: 'アイスを たべます。', week: 9, level: 'Inicial' },
      { id: 'w9-tesuto', jp: 'テスト', reading: 'てすと', es: 'examen', example: 'あした テストが あります。', week: 9, level: 'Inicial' },
      { id: 'w9-takushii', jp: 'タクシー', reading: 'たくしー', es: 'taxi', example: 'タクシーで いきます。', week: 9, level: 'Inicial' }
    ],
    grammarNote: 'Truco visual: en シ (shi) los puntos son horizontales y el trazo sube; en ツ (tsu) los puntos son verticales y el trazo baja.',
    exercises: [
      { type: 'choice', prompt: '¿Cuál es el katakana de "shi"?', options: ['ツ', 'シ', 'ソ'], answer: 1, explanation: 'シ (shi) tiene puntos alineados verticalmente a la izquierda.' },
      { type: 'choice', prompt: '¿Qué significa 「テスト」?', options: ['texto', 'examen', 'teclado'], answer: 1, explanation: 'テスト viene del inglés "test" (examen).' },
      { type: 'input', prompt: 'Escribe en romaji 「アイス」:', answer: 'aisu', explanation: 'ア(a) + イ(i) + ス(su).' }
    ],
    reading: { jp: 'あした テストが あります。', furigana: 'あした テストが あります。', es: 'Mañana hay examen.', question: '¿Qué hay mañana?', options: ['Fiesta', 'Examen', 'Viaje'], answer: 1 },
    listening: { jp: 'アイス、テスト、タクシー。', romaji: 'aisu, tesuto, takushii.', es: 'Helado, examen, taxi.', tip: 'El guion largo ー alarga la vocal anterior.' },
    summary: ['Lees vocales y filas K, S, T en katakana.', 'Distingues シ de ツ.', 'Entiendes el uso del guion ー.'],
    quiz: [
      { prompt: '¿Para qué sirve 「ー」 en katakana?', category: 'Lectura', options: ['Pausa consonántica', 'Alarga la vocal anterior', 'Indica pregunta'], answer: 1, explanation: 'El chōonpu (ー) duplica la duración de la vocal previa.' },
      { prompt: '¿Cuál katakana es "ku"?', category: 'Kana', options: ['ク', 'ケ', 'タ'], answer: 0, explanation: 'ク es "ku".' },
      { prompt: '¿Cómo se lee 「ス」?', category: 'Kana', options: ['su', 'se', 'so'], answer: 0, explanation: 'ス es "su".' }
    ]
  },
  {
    week: 10, stage: 2,
    title: 'Katakana: filas N–W y ン',
    expectedOutcome: 'Completar el silabario.',
    objectives: ['Leer las filas N, H, M, Y, R, W y ン en katakana.', 'Distinguir ソ (so) de ン (n).', 'Leer palabras cotidianas en katakana.'],
    explanation: 'Completamos los 46 caracteres básicos del katakana. Atención máxima a ソ (so, trazo desde arriba) frente a ン (n, trazo que sube desde abajo).',
    examples: [
      { jp: 'ラーメン', furigana: 'ラーメン', romaji: 'raamen', es: 'ramen', register: 'estándar' },
      { jp: 'カメラ', furigana: 'カメラ', romaji: 'kamera', es: 'cámara', register: 'estándar' },
      { jp: 'アニメ', furigana: 'アニメ', romaji: 'anime', es: 'anime', register: 'estándar' },
      { jp: 'ホテル', furigana: 'ホテル', romaji: 'hoteru', es: 'hotel', register: 'estándar' }
    ],
    vocab: [
      { id: 'w10-ramen', jp: 'ラーメン', reading: 'らーめん', es: 'ramen', example: 'ラーメンが すきです。', week: 10, level: 'Inicial' },
      { id: 'w10-kamera', jp: 'カメラ', reading: 'かめら', es: 'cámara', example: 'あたらしい カメラ。', week: 10, level: 'Inicial' },
      { id: 'w10-anime', jp: 'アニメ', reading: 'あにめ', es: 'anime', example: 'アニメを みます。', week: 10, level: 'Inicial' },
      { id: 'w10-hoteru', jp: 'ホテル', reading: 'ほてる', es: 'hotel', example: 'ホテルに とまります。', week: 10, level: 'Inicial' }
    ],
    grammarNote: 'ヘ (he) es prácticamente idéntico en hiragana y katakana.',
    exercises: [
      { type: 'choice', prompt: '¿Cuál carácter es 「ン」 (n)?', options: ['ソ', 'ン', 'ノ'], answer: 1, explanation: 'ン lleva un punto y un trazo que sube desde abajo.' },
      { type: 'choice', prompt: '¿Qué dice 「アニメ」?', options: ['anime', 'animal', 'ánimo'], answer: 0, explanation: 'ア(a) + ニ(ni) + メ(me).' },
      { type: 'input', prompt: 'Escribe en romaji 「カメラ」:', answer: 'kamera', explanation: 'カ(ka) + メ(me) + ラ(ra).' }
    ],
    reading: { jp: 'きょう アニメを みます。そのあと ラーメンを たべます。', furigana: 'きょう アニメを みます。そのあと ラーメンを たべます。', es: 'Hoy veo anime. Después como ramen.', question: '¿Qué hace después de ver anime?', options: ['Va al hotel', 'Come ramen', 'Compra una cámara'], answer: 1 },
    listening: { jp: 'ラーメン、カメラ、アニメ、ホテル。', romaji: 'raamen, kamera, anime, hoteru.', es: 'Ramen, cámara, anime, hotel.', tip: 'Escucha cómo el inglés "hotel" se adapta a sílabas japonesas: ho-te-ru.' },
    summary: ['Completaste todo el katakana básico.', 'Distingues ソ de ン.', 'Lees préstamos frecuentes.'],
    quiz: [
      { prompt: '¿Cómo se lee 「メ」?', category: 'Kana', options: ['me', 'na', 'nu'], answer: 0, explanation: 'メ es "me".' },
      { prompt: '¿Qué significa 「ホテル」?', category: 'Vocabulario', options: ['hospital', 'hotel', 'helado'], answer: 1, explanation: 'ホテル = hotel.' },
      { prompt: '¿Cuál es "ro" en katakana?', category: 'Kana', options: ['ロ', 'ル', 'レ'], answer: 0, explanation: 'ロ es un cuadrado y suena "ro".' }
    ]
  },
  {
    week: 11, stage: 2,
    title: 'Marcas y combinaciones de katakana',
    expectedOutcome: 'Leer combinaciones y sonidos extendidos.',
    objectives: ['Leer dakuten, handakuten y yōon en katakana.', 'Reconocer combinaciones extendidas para sonidos extranjeros: ティ (ti), ファ (fa), フォ (fo), ヴァ (va).', 'Leer nombres de videojuegos y manga en katakana.'],
    explanation: 'Además de dakuten y yōon normales (ゲーム, ジュース), el katakana usa vocales pequeñas (ァ・ィ・ゥ・ェ・ォ) para representar sonidos que no existían en japonés clásico, como ファ (fa), フィ (fi), ティ (ti) o チェ (che).',
    examples: [
      { jp: 'ゲーム', furigana: 'ゲーム', romaji: 'geemu', es: 'videojuego / juego', register: 'estándar' },
      { jp: 'ジュース', furigana: 'ジュース', romaji: 'juusu', es: 'jugo / zumo', register: 'estándar' },
      { jp: 'パーティー', furigana: 'パーティー', romaji: 'paatii', es: 'fiesta / grupo (RPG)', register: 'estándar' },
      { jp: 'ファイル', furigana: 'ファイル', romaji: 'fairu', es: 'archivo', register: 'estándar' }
    ],
    vocab: [
      { id: 'w11-geemu', jp: 'ゲーム', reading: 'げーむ', es: 'videojuego', example: 'ゲームが すきです。', week: 11, level: 'Inicial' },
      { id: 'w11-juusu', jp: 'ジュース', reading: 'じゅーす', es: 'jugo', example: 'ジュースを のみます。', week: 11, level: 'Inicial' },
      { id: 'w11-paatii', jp: 'パーティー', reading: 'ぱーてぃー', es: 'fiesta / equipo', example: 'パーティーに いきます。', week: 11, level: 'Inicial' },
      { id: 'w11-manga', jp: 'マンガ', reading: 'まんが', es: 'manga', example: 'マンガを よみます。', week: 11, level: 'Inicial' }
    ],
    grammarNote: 'En videojuegos, 「パーティー」 suele significar tu grupo de personajes, no solo una fiesta.',
    exercises: [
      { type: 'choice', prompt: '¿Cómo se lee 「ティ」?', options: ['chi', 'ti', 'te'], answer: 1, explanation: 'テ + ィ pequeño forma el sonido "ti".' },
      { type: 'choice', prompt: '¿Qué significa 「ゲーム」?', options: ['goma', 'videojuego', 'gemelo'], answer: 1, explanation: 'ゲ(ge) + ー + ム(mu) = game.' },
      { type: 'input', prompt: 'Escribe en romaji 「マンガ」:', answer: 'manga', explanation: 'マ(ma) + ン(n) + ガ(ga).' }
    ],
    reading: { jp: 'きょう ともだちと ゲームを します。', furigana: 'きょう ともだちと ゲームを します。', es: 'Hoy juego videojuegos con un amigo.', question: '¿Qué va a hacer hoy?', options: ['Leer manga', 'Jugar videojuegos', 'Ir al cine'], answer: 1 },
    listening: { jp: 'ゲーム、ジュース、パーティー、マンガ。', romaji: 'geemu, juusu, paatii, manga.', es: 'Videojuego, jugo, fiesta, manga.', tip: 'Nota las combinaciones con vocales pequeñas.' },
    summary: ['Lees dakuten y yōon en katakana.', 'Identificas sonidos extendidos como ティ y ファ.', 'Reconoces vocabulario de manga y videojuegos.'],
    quiz: [
      { prompt: '¿Cuál combinación suena "fa"?', category: 'Kana', options: ['ファ', 'ハァ', 'パ'], answer: 0, explanation: 'フ + ァ = fa.' },
      { prompt: '¿Qué significa 「ジュース」?', category: 'Vocabulario', options: ['agua', 'jugo', 'café'], answer: 1, explanation: 'ジュース viene de "juice".' },
      { prompt: '¿Cómo se lee 「ビ」?', category: 'Kana', options: ['pi', 'bi', 'hi'], answer: 1, explanation: 'ヒ + ゛ = ビ (bi).' }
    ]
  },
  {
    week: 12, stage: 2,
    title: 'Palabras en katakana y evaluación',
    expectedOutcome: 'Leer préstamos y nombres comunes.',
    objectives: ['Leer préstamos largos con fluidez.', 'Leer nombres propios hispanos o extranjeros adaptados al katakana.', 'Evaluar el dominio conjunto de hiragana + katakana.'],
    explanation: 'En textos reales, hiragana y katakana aparecen mezclados en la misma frase. Esta semana consolidas la lectura fluida de préstamos cotidianos y menús digitales.',
    examples: [
      { jp: 'コーヒー', furigana: 'コーヒー', romaji: 'koohii', es: 'café', register: 'estándar' },
      { jp: 'スマートフォン', furigana: 'スマートフォン', romaji: 'sumaatofon', es: 'smartphone', register: 'estándar' },
      { jp: 'セーブ', furigana: 'セーブ', romaji: 'seebu', es: 'guardar (partida)', register: 'estándar' },
      { jp: 'スタート', furigana: 'スタート', romaji: 'sutaato', es: 'inicio / start', register: 'estándar' }
    ],
    vocab: [
      { id: 'w12-koohii', jp: 'コーヒー', reading: 'こーひー', es: 'café', example: 'コーヒーを のみます。', week: 12, level: 'Inicial' },
      { id: 'w12-seebu', jp: 'セーブ', reading: 'せーぶ', es: 'guardar partida', example: 'ここで セーブします。', week: 12, level: 'Inicial' },
      { id: 'w12-sutaato', jp: 'スタート', reading: 'すたーと', es: 'inicio / comenzar', example: 'ゲーム スタート！', week: 12, level: 'Inicial' }
    ],
    grammarNote: 'En menús de juegos verás constantemente スタート (start), セーブ (save), ロード (load) y オプション (options).',
    exercises: [
      { type: 'choice', prompt: '¿Qué significa 「コーヒー」?', options: ['té', 'café', 'coca'], answer: 1, explanation: 'コ(ko)ーヒ(hi)ー = coffee.' },
      { type: 'choice', prompt: '¿Qué opción de videojuego es 「セーブ」?', options: ['Salir', 'Guardar', 'Pausar'], answer: 1, explanation: 'セーブ = save (guardar).' },
      { type: 'input', prompt: 'Escribe en romaji 「スタート」:', answer: 'sutaato', explanation: 'ス(su) + タ(ta) + ー(a) + ト(to).' }
    ],
    reading: { jp: 'コーヒーを のんで、ゲームを スタートします。', furigana: 'コーヒーを のんで、ゲームを スタートします。', es: 'Tomo café y empiezo el juego.', question: '¿Qué bebe antes de jugar?', options: ['Jugo', 'Café', 'Té'], answer: 1 },
    listening: { jp: 'コーヒー、セーブ、スタート。', romaji: 'koohii, seebu, sutaato.', es: 'Café, guardar, empezar.', tip: 'Aplica lo aprendido de vocales largas.' },
    summary: ['Lees katakana y hiragana mezclados.', 'Reconoces términos comunes de menús y vida diaria.', 'Cierre sólido de ambos silabarios.'],
    quiz: [
      { prompt: '¿Qué significa 「ロード」 en un videojuego?', category: 'Vocabulario', options: ['Cargar', 'Borrar', 'Saltar'], answer: 0, explanation: 'ロード = load.' },
      { prompt: '¿Cuál palabra está bien escrita para "café"?', category: 'Lectura', options: ['コーヒ', 'コーヒー', 'コヒー'], answer: 1, explanation: 'Ambas vocales son largas: コーヒー.' },
      { prompt: '¿Cómo se lee 「ッ」 en katakana?', category: 'Kana', options: ['Igual que っ en hiragana', 'Como vocal larga', 'Como "n"'], answer: 0, explanation: 'ッ duplica la consonante siguiente.' }
    ]
  },
  {
    week: 13, stage: 2,
    title: 'Pronunciación y saludos',
    expectedOutcome: 'Usar saludos según el contexto.',
    objectives: ['Usar saludos diarios según la hora del día.', 'Diferenciar saludos formales (estándar) de saludos casuales o de anime.', 'Aplicar expresiones básicas de cortesía.'],
    explanation: 'Los saludos en japonés cambian según la hora y la relación con la otra persona. En el anime escucharás mucho 「おはよう」 o 「じゃね」, que son informales; en situaciones estándar o con desconocidos debes añadir 「ございます」 o usar formas completas.',
    examples: [
      { jp: 'おはようございます', furigana: 'おはようございます', romaji: 'ohayou gozaimasu', es: 'Buenos días (estándar)', register: 'estándar' },
      { jp: 'こんにちは', furigana: 'こんにちは', romaji: 'konnichiwa', es: 'Buenas tardes / Hola', register: 'estándar' },
      { jp: 'こんばんは', furigana: 'こんばんは', romaji: 'konbanwa', es: 'Buenas noches (al llegar)', register: 'estándar' },
      { jp: 'よっ！ / じゃあね', furigana: 'よっ！ / じゃあね', romaji: 'yo! / jaa ne', es: '¡Ey! / Nos vemos (casual/anime)', register: 'anime' }
    ],
    vocab: [
      { id: 'w13-konnichiwa', jp: 'こんにちは', reading: 'こんにちは', es: 'hola / buenas tardes', example: 'たなかさん、こんにちは。', week: 13, level: 'N5' },
      { id: 'w13-konbanwa', jp: 'こんばんは', reading: 'こんばんは', es: 'buenas noches (saludo)', example: 'みなさん、こんばんは。', week: 13, level: 'N5' },
      { id: 'w13-oyasumi', jp: 'おやすみなさい', reading: 'おやすみなさい', es: 'buenas noches (al dormir)', example: 'また あした。おやすみなさい。', week: 13, level: 'N5' },
      { id: 'w13-sumimasen', jp: 'すみません', reading: 'すみません', es: 'disculpe / perdón / gracias', example: 'すみません、いま なんじですか。', week: 13, level: 'N5' }
    ],
    grammarNote: 'En こんにちは y こんばんは la última sílaba se escribe は pero se pronuncia "wa". Evita usar 「よっ！」 con profesores o desconocidos.',
    exercises: [
      { type: 'choice', prompt: '¿Qué saludo usas al irte a dormir?', options: ['こんばんは', 'おやすみなさい', 'こんにちは'], answer: 1, explanation: 'こんばんは es al encontrarse por la noche; おやすみなさい al despedirse para dormir.' },
      { type: 'choice', prompt: '¿Cuál expresión es adecuada para hablar con un profesor?', options: ['よっ！', 'おはようございます', 'バイバイ'], answer: 1, explanation: 'おはようございます es estándar y cortés.' },
      { type: 'input', prompt: 'Escribe en hiragana "disculpe" (sumimasen):', answer: 'すみません', explanation: 'すみません sirve para pedir permiso, disculparse o llamar la atención.' }
    ],
    reading: { jp: 'せんせい、おはようございます。すみません、しゅくだいは これですか。', furigana: 'せんせい、おはようございます。すみません、しゅくだいは これですか。', es: 'Profesor, buenos días. Disculpe, ¿la tarea es esta?', question: '¿A quién saluda?', options: ['A un amigo', 'Al profesor', 'A su madre'], answer: 1 },
    listening: { jp: 'おはようございます。こんにちは。こんばんは。おやすみなさい。', romaji: 'ohayou gozaimasu. konnichiwa. konbanwa. oyasuminasai.', es: 'Saludos del día.', tip: 'Fíjate en la entonación descendente al final de です/ます.' },
    summary: ['Usas los saludos según la hora.', 'Distingues registros estándar vs casual/anime.', 'Empleas すみません en contextos reales.'],
    quiz: [
      { prompt: '¿Qué significa 「すみません」?', category: 'Vocabulario', options: ['Buenos días', 'Disculpe / perdón', 'Hasta mañana'], answer: 1, explanation: 'すみません equivale a disculpe o perdón.' },
      { prompt: '¿Cómo se pronuncia el final de 「こんにちは」?', category: 'Lectura', options: ['ha', 'wa', 'pa'], answer: 1, explanation: 'Se escribe は pero se lee "wa".' },
      { prompt: '¿Qué saludo es demasiado informal para una entrevista?', category: 'Gramática', options: ['こんにちは', 'じゃあね', 'おはようございます'], answer: 1, explanation: 'じゃあね es despedida casual entre amigos.' }
    ]
  }
];
