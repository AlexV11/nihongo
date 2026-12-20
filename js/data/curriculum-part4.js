// Semanas 40 a 52 (Cierre Etapa 3 y Etapa 4: Comprensión, lectura y uso auténtico)

export const CURRICULUM_PART4 = [
  {
    week: 40, stage: 3,
    title: 'Registro informal y conversación',
    expectedOutcome: 'Reconocer habla casual y omisiones.',
    objectives: ['Identificar omisiones comunes de partículas (は, を, が) en diálogo natural.', 'Distinguir contracciones coloquiales (〜てる, 〜ちゃう, じゃない).', 'Diferenciar japonés cotidiano de expresiones dramáticas/rudas de anime.'],
    explanation: 'En anime y conversación real entre amigos se omiten muchas partículas y se acortan terminaciones: 「ご飯食べた？」 (en vez de ご飯を食べましたか). También aparecen partículas finales de tono: 「よ」 (te informo), 「ね」 (¿verdad?), 「かな」 (me pregunto). ¡Recuerda! Expresiones como 「てめぇ」 o 「ぶっ殺す」 son ficción/agresividad, nunca japonés cotidiano.',
    examples: [
      { jp: 'あした ひま？', furigana: 'あした ひま？', romaji: 'ashita hima', es: '¿Estás libre mañana? (informal)', register: 'informal' },
      { jp: '宿題 忘れちゃった！', furigana: 'しゅくだい（宿題） わす（忘）れちゃった！', romaji: 'shukudai wasurechatta', es: '¡Ups, olvidé la tarea! (〜てしまった → 〜ちゃった)', register: 'informal' },
      { jp: 'おまえ、本気か？', furigana: 'おまえ、ほんき（本気）か？', romaji: 'omae, honki ka', es: '¿Hablas en serio? (rudo/anime shonen)', register: 'anime' }
    ],
    vocab: [
      { id: 'w40-hima', jp: 'ひま', reading: 'ひま', es: 'tiempo libre (adj. な)', example: '今日 ひま？', week: 40, level: 'N5' },
      { id: 'w40-honki', jp: '本気', reading: 'ほんき', es: 'en serio / con todo', example: '本気で やってみる。', week: 40, level: 'N4' },
      { id: 'w40-yappari', jp: 'やっぱり', reading: 'やっぱり', es: 'como pensaba / al final', example: 'やっぱり そうだね。', week: 40, level: 'N4' }
    ],
    grammarNote: 'En conversación informal, las preguntas NO llevan 「か」 (que suena brusco o masculino): simplemente sube la entonación al final.',
    exercises: [
      { type: 'choice', prompt: '¿De qué forma estándar proviene 「食べちゃった」?', options: ['食べて しまいました', '食べて います', '食べたい です'], answer: 0, explanation: '〜てしまう se contrae a 〜ちゃう (pasado 〜ちゃった).' },
      { type: 'choice', prompt: '¿Cuál frase es apropiada para un compañero de trabajo que apenas conoces?', options: ['おまえ、ひまか？', 'あした お時間 ありますか。', 'おい、なにしてんだよ'], answer: 1, explanation: 'お時間ありますか es cortés y estándar.' },
      { type: 'input', prompt: 'Escribe la partícula final que busca confirmación ("¿verdad?"):', answer: 'ね', explanation: 'ね.' }
    ],
    reading: { jp: 'ねえ、昨日の アニメ 見た？ — うん、見たよ！すごく おもしろかったね。', furigana: 'ねえ、きのう（昨日）の アニメ み（見）た？ — うん、み（見）たよ！すごく おもしろかったね。', es: 'Oye, ¿viste el anime de ayer? — ¡Sí, lo vi! Estuvo buenísimo, ¿verdad?', question: '¿Cómo responde en registro informal que sí?', options: ['はい', 'うん', 'ええ'], answer: 1 },
    listening: { jp: 'うん、見たよ！すごく おもしろかったね。', romaji: 'un, mita yo! sugoku omoshirokatta ne.', es: '¡Sí, lo vi! Estuvo genial.', tip: 'Nota el tono ascendente de pregunta sin か.' },
    summary: ['Reconoces omisiones de partículas en habla casual.', 'Entiendes contracciones como 〜ちゃった y 〜てる.', 'Separas lenguaje de anime shonen del uso real.'],
    quiz: [
      { prompt: '¿Qué significa 「うん」 en diálogo informal?', category: 'Vocabulario', options: ['No', 'Sí', 'Tal vez'], answer: 1, explanation: 'うん = sí casual; ううん = no casual.' },
      { prompt: '¿Qué matiz aporta 「〜ちゃった」?', category: 'Gramática', options: ['Acción accidental o lamentada', 'Futuro lejano', 'Cortesía máxima'], answer: 0, explanation: 'Viene de 〜てしまう.' },
      { prompt: '¿Por qué no debes usar 「おまえ」 con desconocidos?', category: 'Gramática', options: ['Es arcaico', 'Resulta rudo o confrontativo', 'Solo es femenino'], answer: 1, explanation: 'Es muy rudo fuera de ficción o intimidad extrema.' }
    ]
  },
  {
    week: 41, stage: 4,
    title: 'Kanji iniciales y lectura graduada',
    expectedOutcome: 'Reconocer kanji frecuentes en contexto.',
    objectives: ['Distinguir lectura On’yomi (compuestos) y Kun’yomi (palabras sueltas).', 'Reconocer los kanji de los días de la semana y elementos (日・月・火・水・木・金・土).', 'Leer textos breves con kanji frecuentes y furigana de apoyo.'],
    explanation: 'Los kanji representan significado. Casi todos tienen dos tipos de lectura: Kun’yomi (japonesa nativa, usada cuando el kanji va solo o con hiragana: 水 みず) y On’yomi (adaptación china, usada en compuestos de 2+ kanji: 水曜日 すいようび). Aprende siempre los kanji dentro de palabras reales.',
    examples: [
      { jp: '水 (みず) / 水曜日 (すいようび)', furigana: 'みず（水） / すいようび（水曜日）', romaji: 'mizu / suiyoubi', es: 'agua / miércoles', register: 'estándar' },
      { jp: '日本語の 本を 読みます。', furigana: 'にほんご（日本語）の ほん（本）を よ（読）みます。', romaji: 'nihongo no hon o yomimasu', es: 'Leo un libro de japonés.', register: 'estándar' },
      { jp: '毎日 少し ずつ 覚えます。', furigana: 'まいにち（毎日） すこ（少）し ずつ おぼ（覚）えます。', romaji: 'mainichi sukoshi zutsu oboemasu', es: 'Memorizo poco a poco cada día.', register: 'estándar' }
    ],
    vocab: [
      { id: 'w41-mainichi', jp: '毎日', reading: 'まいにち', es: 'todos los días', example: '毎日 練習します。', week: 41, level: 'N5' },
      { id: 'w41-mizu', jp: '水', reading: 'みず', es: 'agua', example: '冷たい 水。', week: 41, level: 'N5' },
      { id: 'w41-okane', jp: 'お金', reading: 'おかね', es: 'dinero', example: 'お金が ありません。', week: 41, level: 'N5' }
    ],
    grammarNote: 'Visita la pestaña "Kana y Kanji" para practicar el reconocimiento de los 40 kanji esenciales.',
    exercises: [
      { type: 'choice', prompt: '¿Qué lectura suele usarse en compuestos de dos o más kanji?', options: ['Kun’yomi', 'On’yomi', 'Romaji'], answer: 1, explanation: 'On’yomi predomina en compuestos.' },
      { type: 'choice', prompt: '¿Qué día es 「火曜日」?', options: ['Lunes', 'Martes', 'Miércoles'], answer: 1, explanation: '火 (fuego) = martes.' },
      { type: 'input', prompt: 'Escribe la lectura en hiragana de 「毎日」:', answer: 'まいにち', explanation: '毎(まい) + 日(にち).' }
    ],
    reading: { jp: '月曜日と 水曜日に 日本語の クラスが あります。金曜日には テストが あります。', furigana: 'げつようび（月曜日）と すいようび（水曜日）に にほんご（日本語）の クラスが あります。きんようび（金曜日）には テストが あります。', es: 'Los lunes y miércoles hay clase de japonés. El viernes hay examen.', question: '¿Qué día es el examen?', options: ['Lunes', 'Miércoles', 'Viernes'], answer: 2 },
    listening: { jp: '月、火、水、木、金、土、日。', romaji: 'getsu, ka, sui, moku, kin, do, nichi.', es: 'Raíces de los días de la semana.', tip: 'Aprende la secuencia completa.' },
    summary: ['Distingues On’yomi y Kun’yomi.', 'Reconoces días de la semana y kanji básicos.', 'Lees frases cortas con kanji en contexto.'],
    quiz: [
      { prompt: '¿Qué significa 「木曜日」?', category: 'Kanji', options: ['Jueves', 'Viernes', 'Sábado'], answer: 0, explanation: '木 (árbol) = jueves.' },
      { prompt: '¿Cómo se lee 「水」 cuando va solo?', category: 'Kanji', options: ['すい', 'みず', 'ひ'], answer: 1, explanation: 'Kun’yomi: みず.' },
      { prompt: '¿Qué significa 「お金」?', category: 'Vocabulario', options: ['tiempo', 'dinero', 'libro'], answer: 1, explanation: 'お金 (おかね) = dinero.' }
    ]
  },
  {
    week: 42, stage: 4,
    title: 'Pasiva',
    expectedOutcome: 'Comprender construcciones pasivas.',
    objectives: ['Formar la voz pasiva: Grupo 1 (u→areru), Grupo 2 (〜られる), Irregulares (される, 来られる).', 'Entender la pasiva directa ("el libro fue leído") y la pasiva de afectación ("me llovió encima").', 'Reconocer la diferencia contextual frente al potencial en Grupo 2.'],
    explanation: 'La pasiva indica que el sujeto recibe la acción: 「先生に ほめられました」 (fui elogiado por el profesor). El agente lleva 「に」. En Grupo 1 cambia -u a -areru (読む → 読まれる). En Grupo 2 es 〜られる (igual que potencial, se distingue por el contexto y partículas). Irregulares: する → される, 来る → 来られる.',
    examples: [
      { jp: 'わたしは 先生に ほめられました。', furigana: 'わたしは せんせい（先生）に ほめられました。', romaji: 'watashi wa sensei ni homeraremashita', es: 'El profesor me elogió (fui elogiado por el profesor).', register: 'estándar' },
      { jp: 'この マンガは 世界中で 読まれています。', furigana: 'この マンガは せかいじゅう（世界中）で よ（読）まれています。', romaji: 'kono manga wa sekaijuu de yomarete imasu', es: 'Este manga es leído en todo el mundo.', register: 'estándar' },
      { jp: '雨に 降られました。', furigana: 'あめ（雨）に ふ（降）られました。', romaji: 'ame ni furaremashita', es: 'Me cayó la lluvia encima (me afectó).', register: 'estándar' }
    ],
    vocab: [
      { id: 'w42-homeru', jp: 'ほめる', reading: 'ほめる', es: 'elogiar / felicitar', example: '先生に ほめられた。', week: 42, level: 'N4' },
      { id: 'w42-shikaru', jp: 'しかる', reading: 'しかる', es: 'regañar', example: '母に しかられた。', week: 42, level: 'N4' },
      { id: 'w42-sekaijuu', jp: '世界中', reading: 'せかいじゅう', es: 'en todo el mundo', example: '世界中で 人気です。', week: 42, level: 'N4' }
    ],
    grammarNote: 'En anime de acción escucharás mucho 「やられた！」 (¡me dieron / me derrotaron!) — es pasiva de やる.',
    exercises: [
      { type: 'choice', prompt: '¿Qué partícula marca quién realiza la acción en pasiva?', options: ['を', 'に', 'で'], answer: 1, explanation: 'に marca al agente.' },
      { type: 'choice', prompt: '¿Qué significa 「やられた！」 en un anime?', options: ['¡Lo logré!', '¡Me dieron / fui derrotado!', '¡Vamos!'], answer: 1, explanation: 'Pasiva de やる.' },
      { type: 'input', prompt: 'Pasiva de 「する」 (forma diccionario):', answer: 'される', explanation: 'する → される.' }
    ],
    reading: { jp: '昨日、弟に わたしの ケーキを 食べられました。', furigana: 'きのう（昨日）、おとうと（弟）に わたしの ケーキを た（食）べられました。', es: 'Ayer mi hermano menor se comió mi pastel (y me afectó).', question: '¿Quién se comió el pastel?', options: ['El hablante', 'El hermano menor', 'Un amigo'], answer: 1 },
    listening: { jp: '先生に ほめられました。世界中で 読まれています。', romaji: 'sensei ni homeraremashita. sekaijuu de yomarete imasu.', es: 'Fui elogiado. Es leído mundialmente.', tip: 'Reconoce la terminación -areru / -rareru.' },
    summary: ['Comprendes la voz pasiva estándar.', 'Entiendes la pasiva de afectación.', 'Reconoces 「やられた」 en anime y juegos.'],
    quiz: [
      { prompt: '¿Cuál es la pasiva de 「書く」?', category: 'Gramática', options: ['書ける', '書かれる', '書かせる'], answer: 1, explanation: 'u → areru: 書かれる.' },
      { prompt: '¿Qué significa 「しかられた」?', category: 'Vocabulario', options: ['Fui elogiado', 'Fui regañado', 'Fui invitado'], answer: 1, explanation: 'しかる = regañar.' },
      { prompt: 'En 「犬に かまれた」, ¿qué pasó?', category: 'Lectura', options: ['Mordí al perro', 'Me mordió un perro', 'Alimenté al perro'], answer: 1, explanation: 'El perro (に) realizó la acción sobre mí.' }
    ]
  },
  {
    week: 43, stage: 4,
    title: 'Causativa',
    expectedOutcome: 'Comprender hacer/dejar hacer.',
    objectives: ['Formar la causativa: Grupo 1 (u→aseru), Grupo 2 (〜させる), Irregulares (させる, 来させる).', 'Distinguir el sentido de "obligar/hacer hacer" vs "dejar/permitir hacer".', 'Entender 〜させて ください ("permíteme hacer...").'],
    explanation: 'La causativa expresa que alguien hace o deja que otra persona realice una acción. Grupo 1: u → aseru (行く → 行かせる). Grupo 2: 〜させる (食べる → 食べさせる). Irregulares: する → させる, 来る → 来させる (こさせる). Muy útil en frases corteses como 「考えさせて ください」 (déjeme pensarlo).',
    examples: [
      { jp: '先生は 学生に 漢字を 書かせました。', furigana: 'せんせい（先生）は がくせい（学生）に かんじ（漢字）を か（書）かせました。', romaji: 'sensei wa gakusei ni kanji o kakasemashita', es: 'El profesor hizo que los estudiantes escribieran kanji.', register: 'estándar' },
      { jp: '少し 考えさせて ください。', furigana: 'すこ（少）し かんが（考）えさせて ください。', romaji: 'sukoshi kangaesasete kudasai', es: 'Por favor, déjeme pensarlo un poco.', register: 'estándar' },
      { jp: '行かせて くれ！', furigana: 'い（行）かせて くれ！', romaji: 'ikasete kure', es: '¡Déjame ir! (anime/dramático)', register: 'anime' }
    ],
    vocab: [
      { id: 'w43-kangaeru', jp: '考える', reading: 'かんがえる', es: 'pensar / considerar', example: 'よく 考えて みます。', week: 43, level: 'N4' },
      { id: 'w43-tetsudau', jp: '手伝う', reading: 'てつだう', es: 'ayudar', example: '手伝わせて ください。', week: 43, level: 'N4' },
      { id: 'w43-yasumu', jp: '休む', reading: 'やすむ', es: 'descansar / faltar', example: '少し 休ませて ください。', week: 43, level: 'N5' }
    ],
    grammarNote: '「〜させて ください」 es una de las fórmulas más educadas para pedir permiso de hacer algo tú mismo.',
    exercises: [
      { type: 'choice', prompt: '¿Qué significa 「休ませて ください」?', options: ['Descansa por favor', 'Déjame descansar por favor', 'No descanses'], answer: 1, explanation: 'Causativa + てください = permíteme...' },
      { type: 'choice', prompt: '¿Cuál es la causativa de 「する」?', options: ['される', 'させる', 'できる'], answer: 1, explanation: 'する → させる.' },
      { type: 'input', prompt: 'Causativa de 「読む」 (forma diccionario):', answer: '読ませる', explanation: '読む → 読ませる.' }
    ],
    reading: { jp: 'あした テストが あるので、母は わたしに テレビを 見させませんでした。', furigana: 'あした テストが あるので、はは（母）は わたしに テレビを み（見）させませんでした。', es: 'Como mañana hay examen, mi madre no me dejó ver la televisión.', question: '¿Por qué no vio televisión?', options: ['Se dañó la TV', 'Su madre no le dejó por el examen', 'No había luz'], answer: 1 },
    listening: { jp: '少し 考えさせて ください。', romaji: 'sukoshi kangaesasete kudasai.', es: 'Déjeme pensarlo un poco.', tip: 'Distingue させる (causativa) de される (pasiva).' },
    summary: ['Formas la causativa en los 3 grupos.', 'Distingues "hacer hacer" de "permitir".', 'Usas 〜させて ください para pedir permiso.'],
    quiz: [
      { prompt: '¿Qué significa 「行かせて くれ」?', category: 'Lectura', options: ['¡Vete ya!', '¡Déjame ir!', '¡No vayas!'], answer: 1, explanation: 'Causativa + くれ = déjame ir.' },
      { prompt: '¿Cuál es la causativa de 「食べる」?', category: 'Gramática', options: ['食べられる', '食べさせる', '食べれる'], answer: 1, explanation: 'Grupo 2: 〜させる.' },
      { prompt: '¿Qué significa 「手伝う」?', category: 'Vocabulario', options: ['ayudar', 'descansar', 'olvidar'], answer: 0, explanation: '手伝う (てつだう) = ayudar.' }
    ]
  },
  {
    week: 44, stage: 4,
    title: 'Obligación y permiso',
    expectedOutcome: 'Expresar reglas, necesidad y permiso.',
    objectives: ['Pedir o dar permiso con 〜ても いいです.', 'Expresar prohibición con 〜ては いけません.', 'Expresar obligación con 〜なければ なりません ("tener que...").'],
    explanation: 'Reglas claras: 1) Permiso: forma て + も いいです ("está bien si..." = puedes). 2) Prohibición: forma て + は いけません ("no debes"). 3) Obligación: forma ない sin い + ければ なりません ("debo / tengo que..."). En habla casual se acorta a 〜なきゃ.',
    examples: [
      { jp: 'ここに 座っても いいですか。', furigana: 'ここに すわ（座）っても いいですか。', romaji: 'koko ni suwattemo ii desu ka', es: '¿Puedo sentarme aquí?', register: 'estándar' },
      { jp: 'ここで タバコを 吸っては いけません。', furigana: 'ここで タバコを す（吸）っては いけません。', romaji: 'koko de tabako o sutte wa ikemasen', es: 'No se debe fumar aquí.', register: 'estándar' },
      { jp: '毎日 薬を 飲まなければ なりません。', furigana: 'まいにち くすり（薬）を の（飲）まなければ なりません。', romaji: 'mainichi kusuri o nomanakereba narimasen', es: 'Tengo que tomar la medicina todos los días.', register: 'estándar' }
    ],
    vocab: [
      { id: 'w44-suwaru', jp: '座る', reading: 'すわる', es: 'sentarse', example: 'いすに 座っても いいですか。', week: 44, level: 'N5' },
      { id: 'w44-kusuri', jp: '薬', reading: 'くすり', es: 'medicina', example: '薬を 飲みます。', week: 44, level: 'N5' },
      { id: 'w44-kaeru', jp: '帰る', reading: 'かえる', es: 'volver a casa', example: 'もう 帰らなければ なりません。', week: 44, level: 'N5' }
    ],
    grammarNote: 'En anime escucharás mucho 「もう 行かなきゃ！」 ("¡tengo que irme ya!"): es la abreviación de 行かなければなりません.',
    exercises: [
      { type: 'choice', prompt: '¿Cómo preguntas "¿Puedo usar esto?"', options: ['これを 使っても いいですか', 'これを 使っては いけませんか', 'これを 使わなければ なりませんか'], answer: 0, explanation: '〜ても いいですか pide permiso.' },
      { type: 'choice', prompt: '¿Qué significa 「入ってはいけません」?', options: ['Puedes entrar', 'Prohibido entrar / No debes entrar', 'Tienes que entrar'], answer: 1, explanation: '〜ては いけません indica prohibición.' },
      { type: 'input', prompt: 'Completa "tengo que ir" (sin なりません): 行か（　）', answer: 'なければ', explanation: '行かない → 行かなければ.' }
    ],
    reading: { jp: '美術館の 中で 写真を とっては いけません。でも、メモを 書くことは いいです。', furigana: 'びじゅつかん（美術館）の なか（中）で しゃしん（写真）を とっては いけません。でも、メモを か（書）くことは いいです。', es: 'Dentro del museo no se deben tomar fotos. Pero escribir notas sí está permitido.', question: '¿Qué está prohibido en el museo?', options: ['Escribir notas', 'Tomar fotos', 'Caminar'], answer: 1 },
    listening: { jp: 'もう 帰らなければ なりません。', romaji: 'mou kaeranakereba narimasen.', es: 'Ya tengo que volver a casa.', tip: 'Practica la fluidez de 〜なければなりません.' },
    summary: ['Pides permiso con 〜ても いいですか.', 'Prohíbes con 〜ては いけません.', 'Expresas obligación con 〜なければなりません y 〜なきゃ.'],
    quiz: [
      { prompt: '¿Qué significa 「もう 寝なきゃ」 en habla casual?', category: 'Lectura', options: ['Ya quiero dormir', 'Ya tengo que dormir', 'No puedo dormir'], answer: 1, explanation: '〜なきゃ = contracción de 〜なければならない.' },
      { prompt: '¿Cuál frase da permiso?', category: 'Gramática', options: ['使っても いいです', '使っては いけません', '使わなければ なりません'], answer: 0, explanation: '〜ても いいです.' },
      { prompt: '¿Qué significa 「薬」?', category: 'Vocabulario', options: ['agua', 'medicina', 'comida'], answer: 1, explanation: '薬 (くすり) = medicina.' }
    ]
  },
  {
    week: 45, stage: 4,
    title: 'Opiniones y citas',
    expectedOutcome: 'Expresar pensamientos y discurso citado.',
    objectives: ['Expresar opiniones con [forma informal] + と 思います.', 'Citar lo que alguien dijo con [forma informal] + と 言いました.', 'Usar 〜でしょう / 〜だろう para suposiciones.'],
    explanation: 'La partícula 「と」 cierra un pensamiento o cita antes de 「思います」 (creo que...) o 「言いました」 (dijo que...). Todo lo que va antes de と debe estar en forma informal (だ con sustantivos/adjetivos な, o verbos/adjetivos い en forma neutra).',
    examples: [
      { jp: 'あしたは 雨が 降ると 思います。', furigana: 'あしたは あめ（雨）が ふ（降）ると おも（思）います。', romaji: 'ashita wa ame ga furu to omoimasu', es: 'Creo que mañana lloverá.', register: 'estándar' },
      { jp: '日本語は おもしろいと 思います。', furigana: 'にほんご（日本語）は おもしろいと おも（思）います。', romaji: 'nihongo wa omoshiroi to omoimasu', es: 'Creo que el japonés es interesante.', register: 'estándar' },
      { jp: '先生は テストが あると 言いました。', furigana: 'せんせい（先生）は テストが あると い（言）いました。', romaji: 'sensei wa test ga aru to iimashita', es: 'El profesor dijo que habrá examen.', register: 'estándar' }
    ],
    vocab: [
      { id: 'w45-omou', jp: '思う', reading: 'おもう', es: 'pensar / opinar', example: 'そう 思います。', week: 45, level: 'N5' },
      { id: 'w45-iu', jp: '言う', reading: 'いう', es: 'decir', example: '彼は 来ると 言った。', week: 45, level: 'N5' },
      { id: 'w45-tabun', jp: 'たぶん', reading: 'たぶん', es: 'probablemente / tal vez', example: 'たぶん 大丈夫だと 思います。', week: 45, level: 'N5' }
    ],
    grammarNote: 'Con sustantivos y adjetivos な antes de と, recuerda poner 「だ」: 「便利だと 思います」 (creo que es conveniente).',
    exercises: [
      { type: 'choice', prompt: 'Completa: この ゲームは （　）と 思います。', options: ['おもしろいです', 'おもしろい', 'おもしろいだ'], answer: 1, explanation: 'Adjetivo い va directo sin だ ni です.' },
      { type: 'choice', prompt: 'Completa: 明日は （　）と 思います。', options: ['休み', '休みだ', '休みです'], answer: 1, explanation: 'Sustantivo + だ + と 思います.' },
      { type: 'input', prompt: 'Escribe el verbo "pensar/opinar" en forma diccionario (omou):', answer: '思う', explanation: '思う.' }
    ],
    reading: { jp: '田中さんは 「来週、京都へ 行く」と 言いました。とても 楽しそうだと 思います。', furigana: 'たなか（田中）さんは 「らいしゅう（来週）、きょうと（京都）へ い（行）く」と い（言）いました。とても たの（楽）しそうだと おも（思）います。', es: 'Tanaka dijo: "La próxima semana voy a Kioto". Creo que parece muy divertido.', question: '¿Adónde dijo Tanaka que irá?', options: ['A Tokio', 'A Kioto', 'A Osaka'], answer: 1 },
    listening: { jp: 'たぶん 大丈夫だと 思います。', romaji: 'tabun daijoubu da to omoimasu.', es: 'Creo que probablemente estará bien.', tip: 'Escucha el ritmo natural de だとおもいます.' },
    summary: ['Expresas opiniones con 〜と思います.', 'Citas discursos con 〜と言いました.', 'Usas forma informal antes de と.'],
    quiz: [
      { prompt: '¿Qué significa 「そう 思います」?', category: 'Vocabulario', options: ['No lo creo', 'Eso creo / Estoy de acuerdo', 'Eso dije'], answer: 1, explanation: 'そう = así.' },
      { prompt: '¿Cuál es correcta?', category: 'Gramática', options: ['いいと 思います', 'いいだと 思います', 'いいですと 思います'], answer: 0, explanation: 'Adjetivo い no lleva だ.' },
      { prompt: '¿Qué verbo introduce una cita?', category: 'Vocabulario', options: ['思う', '言う', '聞く'], answer: 1, explanation: '言う (いう) = decir.' }
    ]
  },
  {
    week: 46, stage: 4,
    title: 'Lenguaje narrativo y secuencias',
    expectedOutcome: 'Seguir una historia breve.',
    objectives: ['Identificar conectores narrativos (ある日, すると, ところが, ついに).', 'Reconocer la diferencia entre estilo neutro/escrito (だ/である) y hablado.', 'Seguir el hilo temporal de una historia corta.'],
    explanation: 'En cuentos, novelas ligeras y resúmenes de anime aparecen marcadores narrativos clásicos: 「ある日」 (un día), 「すると」 (entonces / acto seguido), 「ところが」 (sin embargo), 「ついに」 (finalmente). En narración escrita predomina el tiempo pasado informal (〜た) incluso cuando el diálogo interno usa です/ます.',
    examples: [
      { jp: 'ある日、森の中で 不思議な 光を 見つけた。', furigana: 'あるひ（日）、もり（森）の なか（中）で ふしぎ（不思議）な ひかり（光）を み（見）つけた。', romaji: 'aru hi, mori no naka de fushigi na hikari o mitsuketa', es: 'Un día, encontró una luz misteriosa en el bosque.', register: 'estándar' },
      { jp: 'ドアを 開けた。すると、誰も いなかった。', furigana: 'ドアを あ（開）けた。すると、だれ（誰）も いなかった。', romaji: 'doa o aketa. suruto, daremo inakatta', es: 'Abrió la puerta. Entonces, no había nadie.', register: 'estándar' }
    ],
    vocab: [
      { id: 'w46-aruhi', jp: 'ある日', reading: 'あるひ', es: 'un día / cierto día', example: 'ある日、手紙が 届いた。', week: 46, level: 'N4' },
      { id: 'w46-suruto', jp: 'すると', reading: 'すると', es: 'entonces / acto seguido', example: '名前を 呼んだ。すると 振り向いた。', week: 46, level: 'N4' },
      { id: 'w46-tsukeru', jp: '見つける', reading: 'みつける', es: 'encontrar', example: 'かぎを 見つけた。', week: 46, level: 'N4' }
    ],
    grammarNote: 'En narración literaria, 「〜ている」 suele aparecer como 「〜ていた」 (estaba haciendo / había estado).',
    exercises: [
      { type: 'choice', prompt: '¿Qué significa 「ある日」 al inicio de un cuento?', options: ['Todos los días', 'Cierto día / Un día', 'Al día siguiente'], answer: 1, explanation: 'ある日 = un día cualquiera.' },
      { type: 'choice', prompt: '¿Qué conector introduce la consecuencia inmediata tras una acción?', options: ['すると', 'しかし', 'だから'], answer: 0, explanation: 'すると = acto seguido / entonces.' },
      { type: 'input', prompt: 'Escribe "encontrar" en forma diccionario (mitsukeru):', answer: '見つける', explanation: '見つける.' }
    ],
    reading: { jp: 'ある日、少年は 古い 本を 見つけた。ページを 開くと、光が 出た。', furigana: 'あるひ（日）、しょうねん（少年）は ふる（古）い ほん（本）を み（見）つけた。ページを ひら（開）くと、ひかり（光）が で（出）た。', es: 'Un día, un chico encontró un libro antiguo. Al abrir la página, salió una luz.', question: '¿Qué pasó al abrir la página?', options: ['Se rompió el libro', 'Salió una luz', 'Apareció un gato'], answer: 1 },
    listening: { jp: 'ある日、森の中で 不思議な 光を 見つけた。', romaji: 'aru hi, mori no naka de fushigi na hikari o mitsuketa.', es: 'Un día encontró una luz misteriosa en el bosque.', tip: 'Fíjate en el tono pausado de narración.' },
    summary: ['Reconoces marcadores narrativos clave.', 'Lees pasajes breves en pasado neutro.', 'Sigues secuencias de causa-efecto en historias.'],
    quiz: [
      { prompt: '¿Qué significa 「誰も いなかった」?', category: 'Lectura', options: ['Había mucha gente', 'No había nadie', 'Estaban todos'], answer: 1, explanation: '誰も + negación = nadie.' },
      { prompt: '¿Qué significa 「不思議な」?', category: 'Vocabulario', options: ['peligroso', 'misterioso / extraño', 'aburrido'], answer: 1, explanation: '不思議 (ふしぎ) = misterioso.' },
      { prompt: '¿Cuál es un conector de sorpresa o giro?', category: 'Gramática', options: ['すると', 'ところが', 'そして'], answer: 1, explanation: 'ところが = sin embargo / para sorpresa.' }
    ]
  },
  {
    week: 47, stage: 4,
    title: 'Lectura guiada de manga',
    expectedOutcome: 'Leer diálogos cortos con apoyo.',
    objectives: ['Leer globos de diálogo con escritura vertical o informal.', 'Identificar onomatopeyas básicas (ドキドキ, ワクワク, シーン).', 'Reconocer cortes emocionales y partículas finales en manga.'],
    explanation: 'El manga combina japonés hablado real con efectos visuales: las onomatopeyas en katakana o hiragana expresan sonidos o estados de ánimo (ドキドキ = latir el corazón por nervios/emoción, ワクワク = entusiasmo, シーン = silencio absoluto). Además, los personajes usan pronombres distintos (わたし, ぼく, おれ, あたし) para reflejar personalidad.',
    examples: [
      { jp: 'まじで！？ 信じられない！', furigana: 'まじで！？ しん（信）じられない！', romaji: 'majide!? shinjirarenai', es: '¿¡En serio!? ¡No lo puedo creer! (coloquial)', register: 'informal' },
      { jp: '胸が ドキドキ する…', furigana: 'むね（胸）が ドキドキ する…', romaji: 'mune ga dokidoki suru', es: 'El corazón me late a mil...', register: 'informal' },
      { jp: 'よし、行くぞ！', furigana: 'よし、い（行）くぞ！', romaji: 'yoshi, iku zo', es: '¡Bien, allá vamos! (anime shonen)', register: 'anime' }
    ],
    vocab: [
      { id: 'w47-majide', jp: 'まじで', reading: 'まじで', es: '¿en serio? (muy coloquial)', example: 'まじで 言ってるの？', week: 47, level: 'Coloquial' },
      { id: 'w47-dokidoki', jp: 'ドキドキ', reading: 'どきどき', es: 'latido rápido (emoción/nervios)', example: 'テストの前で ドキドキする。', week: 47, level: 'N4' },
      { id: 'w47-wakuwaku', jp: 'ワクワク', reading: 'わくわく', es: 'emoción / ilusión', example: '旅行が ワクワクする。', week: 47, level: 'N4' }
    ],
    grammarNote: 'La partícula final 「ぞ」 o 「ぜ」 en 「行くぞ！」 es típica de protagonistas de manga shonen. Evítala en conversaciones formales.',
    exercises: [
      { type: 'choice', prompt: '¿Qué expresa la onomatopeya 「ワクワク」?', options: ['Tristeza', 'Ilusión / entusiasmo', 'Sueño'], answer: 1, explanation: 'ワクワク = emoción positiva.' },
      { type: 'choice', prompt: '¿Cuál es una alternativa estándar a 「まじで？」?', options: ['本当ですか', 'おまえか', 'やばいぞ'], answer: 0, explanation: '本当ですか (ほんとうですか) es estándar.' },
      { type: 'input', prompt: 'Escribe la onomatopeya del latido del corazón (dokidoki) en katakana:', answer: 'ドキドキ', explanation: 'ドキドキ.' }
    ],
    reading: { jp: '「あした 大事な 試合だ！」「ドキドキするね。でも、きっと 勝てるよ！」', furigana: '「あした だいじ（大事）な しあい（試合）だ！」「ドキドキするね。でも、きっと か（勝）てるよ！」', es: '"¡Mañana es el partido importante!" "Da nervios, ¿verdad? ¡Pero seguro podemos ganar!"', question: '¿Qué ánimo muestra el segundo personaje?', options: ['Pesimista', 'Alentador / positivo', 'Enojado'], answer: 1 },
    listening: { jp: 'まじで！？信じられない！よし、行くぞ！', romaji: 'majide!? shinjirarenai! yoshi, iku zo!', es: '¡¿En serio?! ¡No lo puedo creer! ¡Bien, vamos!', tip: 'Distingue el registro informal de la ficción.' },
    summary: ['Lees diálogos breves de manga.', 'Identificas onomatopeyas frecuentes.', 'Distingues matices de personalidad sin imitarlos fuera de contexto.'],
    quiz: [
      { prompt: '¿Qué significa 「勝てる」?', category: 'Lectura', options: ['Perder', 'Poder ganar', 'Jugar'], answer: 1, explanation: '勝つ (ganar) en potencial → 勝てる.' },
      { prompt: '¿Qué significa 「シーン」 en una viñeta sin texto?', category: 'Vocabulario', options: ['Explosión', 'Silencio total', 'Lluvia'], answer: 1, explanation: 'シーン representa silencio absoluto.' },
      { prompt: '¿Qué nivel tiene 「まじで」?', category: 'Gramática', options: ['Honorífico', 'Muy coloquial / juvenil', 'Escrito formal'], answer: 1, explanation: 'Uso coloquial entre amigos.' }
    ]
  },
  {
    week: 48, stage: 4,
    title: 'Diálogos de videojuegos',
    expectedOutcome: 'Comprensión de instrucciones y diálogos frecuentes.',
    objectives: ['Leer menús e instrucciones comunes de RPG y aventura.', 'Comprender mensajes de estado, misiones y objetos.', 'Reconocer katakana técnico de interfaz.'],
    explanation: 'Jugar videojuegos en japonés es una de las mejores prácticas activas porque tú controlas el ritmo de lectura. Los RPG combinan kanji básicos con muchísimo katakana (ステータス = estado, アイテム = objeto, クエスト = misión, 回復 = curación).',
    examples: [
      { jp: 'セーブ しますか？ — はい / いいえ', furigana: 'セーブ しますか？ — はい / いいえ', romaji: 'seebu shimasu ka — hai / iie', es: '¿Deseas guardar partida? — Sí / No', register: 'estándar' },
      { jp: '新しい スキルを おぼえた！', furigana: 'あたら（新）しい スキルを おぼえた！', romaji: 'atarashii sukiru o oboeta', es: '¡Aprendiste una nueva habilidad!', register: 'informal' },
      { jp: 'この 扉は かぎが かかっている。', furigana: 'この とびら（扉）は かぎが かかっている。', romaji: 'kono tobira wa kagi ga kakatte iru', es: 'Esta puerta está cerrada con llave.', register: 'estándar' }
    ],
    vocab: [
      { id: 'w48-buki', jp: '武器', reading: 'ぶき', es: 'arma', example: '新しい 武器を 手に入れた。', week: 48, level: 'N4' },
      { id: 'w48-mahou', jp: '魔法', reading: 'まほう', es: 'magia', example: '回復の 魔法を 使う。', week: 48, level: 'N4' },
      { id: 'w48-bouken', jp: '冒険', reading: 'ぼうけん', es: 'aventura', example: '冒険の 始まり。', week: 48, level: 'N4' }
    ],
    grammarNote: '「〜を 手に入れた」 (conseguir/obtener) y 「〜を 装備する」 (equipar) aparecen en casi todos los juegos.',
    exercises: [
      { type: 'choice', prompt: '¿Qué significa 「武器を 装備する」?', options: ['Vender un arma', 'Equipar un arma', 'Romper un arma'], answer: 1, explanation: '武器 = arma; 装備する = equipar.' },
      { type: 'choice', prompt: '¿Qué opción eliges para ver tus objetos?', options: ['アイテム', 'セーブ', 'オプション'], answer: 0, explanation: 'アイテム = items / objetos.' },
      { type: 'input', prompt: 'Escribe "aventura" en hiragana (bouken):', answer: 'ぼうけん', explanation: '冒険 = ぼうけん.' }
    ],
    reading: { jp: '町の人：「北の 森に 強い モンスターが いるよ。気をつけてね！」', furigana: 'まち（町）の ひと（人）：「きた（北）の もり（森）に つよ（強）い モンスターが いるよ。き（気）をつけてね！」', es: 'Aldeano: "En el bosque del norte hay monstruos fuertes. ¡Ten cuidado!"', question: '¿Dónde están los monstruos?', options: ['En el sur', 'En el bosque del norte', 'Dentro de la ciudad'], answer: 1 },
    listening: { jp: '新しい スキルを おぼえた！気をつけてね。', romaji: 'atarashii sukiru o oboeta! ki o tsukete ne.', es: '¡Aprendiste una nueva habilidad! Ten cuidado.', tip: 'Asocia palabras repetidas en menús.' },
    summary: ['Comprendes menús e instrucciones de juegos.', 'Reconoces vocabulario RPG (武器, 魔法, 冒険).', 'Usas videojuegos como lectura interactiva.'],
    quiz: [
      { prompt: '¿Qué significa 「魔法」?', category: 'Vocabulario', options: ['espada', 'magia', 'escudo'], answer: 1, explanation: '魔法 (まほう) = magia.' },
      { prompt: '¿Qué significa 「気をつけて」?', category: 'Lectura', options: ['¡Ataca!', '¡Ten cuidado!', '¡Corre!'], answer: 1, explanation: '気をつける = tener cuidado.' },
      { prompt: '¿Qué significa 「アイテム」?', category: 'Vocabulario', options: ['habilidad', 'objeto / ítem', 'enemigo'], answer: 1, explanation: 'アイテム = item.' }
    ]
  },
  {
    week: 49, stage: 4,
    title: 'Escucha de escenas breves',
    expectedOutcome: 'Captar la idea general sin subtítulos.',
    objectives: ['Aplicar la estrategia de escucha en 3 pasos: global sin texto, detección de palabras conocidas, verificación con transcripción.', 'Tolerar la ambigüedad sin traducir palabra por palabra.', 'Identificar intención, tono y quién realiza la acción.'],
    explanation: 'Para dejar de depender de subtítulos, no intentes entender el 100 % en la primera pasada. Paso 1: escucha el clip completo captando quién habla y qué pasa. Paso 2: identifica verbos finales (pasado, negación, pregunta, petición). Paso 3: verifica con la transcripción japonesa (no en español).',
    examples: [
      { jp: 'ちょっと 待って！一人で 行ったら 危ないよ！', furigana: 'ちょっと ま（待）って！ひとり（一人）で い（行）ったら あぶ（危）ないよ！', romaji: 'chotto matte! hitori de ittara abunai yo', es: '¡Espera un poco! ¡Si vas solo es peligroso!', register: 'informal' },
      { jp: '大丈夫、すぐ 戻るから。', furigana: 'だいじょうぶ（大丈夫）、すぐ もど（戻）るから。', romaji: 'daijoubu, sugu modoru kara', es: 'Tranquilo, vuelvo enseguida.', register: 'informal' }
    ],
    vocab: [
      { id: 'w49-abunai', jp: '危ない', reading: 'あぶない', es: 'peligroso', example: 'ここは 危ないです。', week: 49, level: 'N5' },
      { id: 'w49-modoru', jp: '戻る', reading: 'もどる', es: 'regresar / volver', example: 'すぐ 戻ります。', week: 49, level: 'N4' },
      { id: 'w49-sugu', jp: 'すぐ', reading: 'すぐ', es: 'enseguida / pronto', example: 'すぐ 終わります。', week: 49, level: 'N5' }
    ],
    grammarNote: '「〜から」 al final de una oración suelta funciona como explicación afectiva o tranquilizadora ("porque volveré pronto").',
    exercises: [
      { type: 'choice', prompt: 'En la estrategia de escucha, ¿qué debes hacer primero?', options: ['Leer la traducción al español', 'Escuchar el clip completo buscando la idea general', 'Memorizar cada palabra'], answer: 1, explanation: 'Primero escucha global sin apoyo.' },
      { type: 'choice', prompt: '¿Qué significa 「すぐ 戻るから」?', options: ['No voy a volver', 'Vuelvo enseguida', 'Ya regresé'], answer: 1, explanation: 'すぐ (pronto) + 戻る (volver).' },
      { type: 'input', prompt: 'Escribe "peligroso" en hiragana (abunai):', answer: 'あぶない', explanation: '危ない = あぶない.' }
    ],
    reading: { jp: '「時間がない！急ごう！」「うん、分かった！」', furigana: '「じかん（時間）がない！いそ（急）ごう！」「うん、わ（分）かった！」', es: '"¡No hay tiempo! ¡Apurémonos!" "¡Sí, entendido!"', question: '¿Qué propone el primer hablante?', options: ['Descansar', 'Apurarse', 'Comer'], answer: 1 },
    listening: { jp: 'ちょっと 待って！一人で 行ったら 危ないよ！— 大丈夫、すぐ 戻るから。', romaji: 'chotto matte! hitori de ittara abunai yo! — daijoubu, sugu modoru kara.', es: '¡Espera! ¡Ir solo es peligroso! — Tranquilo, vuelvo enseguida.', tip: 'Usa el botón lento (0.75x) solo después de intentar a velocidad normal.' },
    summary: ['Aplicas escucha en 3 pasos.', 'Detectas el verbo final para captar la intención.', 'Entiendes escenas breves cotidianas y de anime.'],
    quiz: [
      { prompt: '¿Qué significa 「急ごう」?', category: 'Vocabulario', options: ['Esperemos', 'Apurémonos', 'Volvamos'], answer: 1, explanation: 'Forma volitiva de 急ぐ (apurarse).' },
      { prompt: '¿Cuál es el paso correcto tras escuchar sin subtítulos?', category: 'Lectura', options: ['Verificar con transcripción japonesa', 'Abandonar si no entendiste todo', 'Leer solo romaji'], answer: 0, explanation: 'Verificar en japonés refuerza oído + lectura.' },
      { prompt: '¿Qué significa 「大丈夫」?', category: 'Vocabulario', options: ['Peligroso', 'Está bien / sin problema', 'Difícil'], answer: 1, explanation: '大丈夫 (だいじょうぶ) = está bien.' }
    ]
  },
  {
    week: 50, stage: 4,
    title: 'Lectura auténtica sencilla',
    expectedOutcome: 'Leer textos reales breves con diccionario.',
    objectives: ['Leer avisos, reseñas cortas o publicaciones reales sencillas.', 'Identificar el sujeto principal aunque esté omitido.', 'Usar un diccionario japonés-español/inglés de forma selectiva sin traducir cada partícula.'],
    explanation: 'Al enfrentarte a textos reales (carteles, sinopsis cortas, comentarios), busca primero el tema (は) y el verbo principal al final de cada oración. Ignora palabras desconocidas si ya entiendes el sentido general, y busca solo las palabras clave que se repiten.',
    examples: [
      { jp: '本日、都合により お休みします。', furigana: 'ほんじつ（本日）、つごう（都合）により おやす（休）みします。', romaji: 'honjitsu, tsugou ni yori oyasumi shimasu', es: 'Hoy cerramos por motivos personales/operativos. (letrero típico)', register: 'estándar' },
      { jp: 'この マンガ、一巻から おもしろくて 一気に 読んじゃった！', furigana: 'この マンガ、いっかん（一巻）から おもしろくて いっき（一気）に よ（読）んじゃった！', romaji: 'kono manga, ikkan kara omoshirokute ikki ni yonjatta', es: '¡Este manga estuvo tan bueno desde el tomo 1 que me lo leí de un tirón!', register: 'informal' }
    ],
    vocab: [
      { id: 'w50-honjitsu', jp: '本日', reading: 'ほんじつ', es: 'el día de hoy (formal/carteles)', example: '本日 定休日。', week: 50, level: 'N4' },
      { id: 'w50-ikki', jp: '一気に', reading: 'いっきに', es: 'de una sola vez / de un tirón', example: '一気に 見た。', week: 50, level: 'N4' },
      { id: 'w50-kansou', jp: '感想', reading: 'かんそう', es: 'impresión / opinión / reseña', example: '映画の 感想を 書く。', week: 50, level: 'N4' }
    ],
    grammarNote: '「読んじゃった」 es la contracción de 「読んでしまった」 (cuando el verbo termina en ん/だ, 〜てしまう pasa a 〜じゃう).',
    exercises: [
      { type: 'choice', prompt: 'Si ves un cartel que dice 「本日 お休み」 en una tienda, ¿qué significa?', options: ['Hoy está abierto 24h', 'Hoy está cerrado', 'Hoy hay descuento'], answer: 1, explanation: 'お休み en tiendas indica cerrado.' },
      { type: 'choice', prompt: '¿Qué significa 「一気に 読んだ」?', options: ['Lo leí lento', 'Lo leí de un tirón', 'No lo leí'], answer: 1, explanation: '一気に = de una vez.' },
      { type: 'input', prompt: 'Escribe "impresión / reseña" en hiragana (kansou):', answer: 'かんそう', explanation: '感想 = かんそう.' }
    ],
    reading: { jp: '週末に ずっと 見たかった アニメを 一気に 見ました。音楽も キャラクターも 最高でした！', furigana: 'しゅうまつ（週末）に ずっと み（見）たかった アニメを いっき（一気）に み（見）ました。おんがく（音楽）も キャラクターも さいこう（最高）でした！', es: 'El fin de semana vi de un tirón el anime que llevaba tiempo queriendo ver. ¡Tanto la música como los personajes estuvieron geniales!', question: '¿Qué le pareció el anime?', options: ['Aburrido', 'Genial / lo máximo', 'Demasiado largo'], answer: 1 },
    listening: { jp: '音楽も キャラクターも 最高でした！', romaji: 'ongaku mo kyarakutaa mo saikou deshita!', es: '¡Tanto la música como los personajes fueron lo máximo!', tip: 'A... も B... も = tanto A como B.' },
    summary: ['Lees letreros y reseñas auténticas breves.', 'Descompones oraciones buscando tema y verbo final.', 'Disfrutas material real apoyándote en glosario selectivo.'],
    quiz: [
      { prompt: '¿Qué significa 「最高」?', category: 'Vocabulario', options: ['lo peor', 'lo máximo / genial', 'normal'], answer: 1, explanation: '最高 (さいこう) = lo mejor.' },
      { prompt: '¿De dónde viene 「読んじゃった」?', category: 'Gramática', options: ['読んでしまった', '読みたい', '読まれた'], answer: 0, explanation: 'Contracción coloquial de 読んでしまった.' },
      { prompt: '¿Qué significa 「本日」 en un letrero?', category: 'Lectura', options: ['Mañana', 'Hoy', 'Ayer'], answer: 1, explanation: '本日 (ほんじつ) = hoy (formal).' }
    ]
  },
  {
    week: 51, stage: 4,
    title: 'Repaso integral',
    expectedOutcome: 'Consolidar puntos débiles de lectura, escucha y gramática.',
    objectives: ['Integrar partículas (は, が, を, に, で, へ, と, から, まで) sin confusión.', 'Repasar las formas verbales clave: ます, て, た, ない, diccionario, potencial, pasiva y causativa.', 'Identificar tus temas con menor precisión en Estadísticas para reforzarlos.'],
    explanation: 'Antes de la evaluación final de la semana 52, esta semana consolida todo el mapa del primer año: partículas en contexto, conjugación verbal de los 3 grupos y diferenciación de registros (estándar vs informal/anime). Usa la sección de Estadísticas para revisar los temas que requieran repaso.',
    examples: [
      { jp: '毎日 15分 勉強したから、ひらがなも カタカナも 読めるように なりました。', furigana: 'まいにち じゅうごふん（15分） べんきょう（勉強）したから、ひらがなも カタカナも よ（読）めるように なりました。', romaji: 'mainichi juugofun benkyou shita kara, hiragana mo katakana mo yomeru you ni narimashita', es: 'Como estudié 15 minutos diarios, llegué a poder leer tanto hiragana como katakana.', register: 'estándar' }
    ],
    vocab: [
      { id: 'w51-renshuu', jp: '練習', reading: 'れんしゅう', es: 'práctica', example: '毎日 練習する。', week: 51, level: 'N5' },
      { id: 'w51-fukushuu', jp: '復習', reading: 'ふくしゅう', es: 'repaso', example: 'テストの前に 復習します。', week: 51, level: 'N4' },
      { id: 'w51-tashika', jp: 'たしかに', reading: 'たしかに', es: 'ciertamente / es verdad', example: 'たしかに そうですね。', week: 51, level: 'N4' }
    ],
    grammarNote: '「〜ように なる」 (llegar a poder / cambiar de estado) es una joya de N4 para hablar de tu propio progreso.',
    exercises: [
      { type: 'choice', prompt: 'Completa: 図書館（　） 友達（　） 日本語を 勉強しました。', options: ['に / を', 'で / と', 'へ / が'], answer: 1, explanation: 'で (lugar de acción) + と (compañía).' },
      { type: 'choice', prompt: '¿Cuál es el pasado negativo estándar de 「行く」?', options: ['行きません', '行きませんでした', '行かなかった'], answer: 1, explanation: '行きませんでした.' },
      { type: 'input', prompt: 'Escribe "repaso" en hiragana (fukushuu):', answer: 'ふくしゅう', explanation: '復習 = ふくしゅう.' }
    ],
    reading: { jp: '一年間、毎日 少しずつ 練習しました。まだ 分からない 言葉も ありますが、簡単な マンガなら 読めます。', furigana: 'いちねんかん（一年間）、まいにち すこ（少）しずつ れんしゅう（練習）しました。まだ わ（分）からない ことば（言葉）も ありますが、かんたん（簡単）な マンガなら よ（読）めます。', es: 'Durante un año practiqué poco a poco cada día. Todavía hay palabras que no entiendo, pero si es un manga sencillo puedo leerlo.', question: '¿Qué puede leer ya?', options: ['Periódicos avanzados', 'Manga sencillo', 'Nada todavía'], answer: 1 },
    listening: { jp: '毎日 練習したから、読めるように なりました。', romaji: 'mainichi renshuu shita kara, yomeru you ni narimashita.', es: 'Como practiqué cada día, llegué a poder leer.', tip: 'Escucha sin mirar el texto y verifica después.' },
    summary: ['Repasaste partículas, verbos y registros.', 'Detectaste tus áreas de mejora.', 'Estás listo para la evaluación final.'],
    quiz: [
      { prompt: '¿Qué significa 「復習」?', category: 'Vocabulario', options: ['Examen', 'Repaso', 'Tarea'], answer: 1, explanation: '復習 (ふくしゅう) = repaso.' },
      { prompt: '¿Qué partícula marca dónde existe un objeto (あります)?', category: 'Gramática', options: ['で', 'に', 'を'], answer: 1, explanation: 'Existencia estática = に.' },
      { prompt: '¿Qué significa 「〜ように なりました」?', category: 'Gramática', options: ['Llegó a ser / logró poder', 'Tuvo que hacer', 'Dejó de hacer'], answer: 0, explanation: 'Indica cambio gradual hacia una nueva capacidad.' }
    ]
  },
  {
    week: 52, stage: 4,
    title: 'Evaluación final',
    expectedOutcome: 'Medir la base N5 e identificar el inicio de N4.',
    objectives: ['Evaluar comprensión de lectura, escucha, gramática, vocabulario y kana/kanji.', 'Comprobar tu base sólida equivalente aproximada a N5 e inicio de N4.', 'Planificar tu continuidad con material auténtico (manga, Tadoku, Comprehensible Japanese).'],
    explanation: '¡Felicidades por llegar a la semana 52! Esta ruta de estudio construye una base sólida de nivel inicial (aproximadamente N5 e inicio de N4). Recuerda que esta evaluación mide tu progreso en la academia (no es un examen oficial JLPT) y que entender anime sin subtítulos es un proceso continuo que seguirá creciendo con exposición diaria.',
    examples: [
      { jp: 'これからも 楽しく 日本語を 続けて いきましょう！', furigana: 'これからも たの（楽）しく にほんご（日本語）を つづ（続）けて いきましょう！', romaji: 'kore kara mo tanoshiku nihongo o tsuzukete ikimashou', es: '¡Sigamos disfrutando y continuando con el japonés de aquí en adelante!', register: 'estándar' }
    ],
    vocab: [
      { id: 'w52-tsuzukeru', jp: '続ける', reading: 'つづける', es: 'continuar', example: '勉強を 続けます。', week: 52, level: 'N4' },
      { id: 'w52-mokuhyou', jp: '目標', reading: 'もくひょう', es: 'meta / objetivo', example: '次の 目標は N4 です。', week: 52, level: 'N4' },
      { id: 'w52-omedetou', jp: 'おめでとうございます', reading: 'おめでとうございます', es: '¡felicidades!', example: '卒業 おめでとうございます。', week: 52, level: 'N5' }
    ],
    grammarNote: 'Después de la semana 52, usa las pestañas de Lectura, Escucha y SRS para mantener vivo el idioma mientras consumes manga, videojuegos y videos en japonés.',
    exercises: [
      { type: 'choice', prompt: 'Completa: 昨日 買った 本を （　） います。', options: ['読んで', '読み', '読んだ'], answer: 0, explanation: '読んで います (estoy leyendo).' },
      { type: 'choice', prompt: '¿Cuál frase expresa "El profesor me dio un consejo"?', options: ['先生に アドバイスを あげました', '先生が アドバイスを くれました', '先生が アドバイスを もらいました'], answer: 1, explanation: 'Alguien hacia mí → くれました.' },
      { type: 'input', prompt: 'Escribe "continuar" en forma diccionario (tsuzukeru):', answer: '続ける', explanation: '続ける.' }
    ],
    reading: { jp: '一年前、ひらがなも 読めなかった わたしが、今は 簡単な 日本語の 記事や マンガを 読めるように なりました。', furigana: 'いちねんまえ（一年前）、ひらがなも よ（読）めなかった わたしが、いま（今）は かんたん（簡単）な にほんご（日本語）の きじ（記事）や マンガを よ（読）めるように なりました。', es: 'Yo, que hace un año no podía leer ni hiragana, ahora he llegado a poder leer artículos sencillos y manga en japonés.', question: '¿Qué logro describe el texto?', options: ['Aprobar un examen oficial', 'Pasar de no leer hiragana a leer manga y artículos sencillos', 'Mudarse a Japón'], answer: 1 },
    listening: { jp: '一年間 おつかれさまでした。これからも 楽しく 続けて いきましょう！', romaji: 'ichinenkan otsukaresama deshita. kore kara mo tanoshiku tsuzukete ikimashou!', es: 'Buen trabajo durante este año. ¡Sigamos disfrutando!', tip: '¡Celebra tu constancia!' },
    summary: ['Completaste las 52 semanas del itinerario.', 'Tienes una base sólida de lectura, gramática y escucha inicial.', 'Puedes continuar con lectura graduada y material auténtico.'],
    quiz: [
      { prompt: '¿Qué significa 「目標」?', category: 'Vocabulario', options: ['recuerdo', 'meta / objetivo', 'dificultad'], answer: 1, explanation: '目標 (もくひょう) = meta.' },
      { prompt: '¿Cuál oración usa correctamente la cláusula subordinada?', category: 'Gramática', options: ['昨日 見ました 映画', '昨日 見た 映画', '昨日 見て 映画'], answer: 1, explanation: 'Forma informal (見た) antes del sustantivo.' },
      { prompt: '¿Cuál es el orden de cortesía correcto para pedir permiso?', category: 'Gramática', options: ['使っても いいですか', '使っては いけませんか', '使うと 思いますか'], answer: 0, explanation: '〜ても いいですか.' },
      { prompt: '¿Qué significa 「先生に ほめられました」?', category: 'Gramática', options: ['Elogié al profesor', 'Fui elogiado por el profesor', 'El profesor se fue'], answer: 1, explanation: 'Voz pasiva con agente に.' },
      { prompt: '¿Qué palabra significa "continuar"?', category: 'Vocabulario', options: ['始める', '続ける', '終わる'], answer: 1, explanation: '続ける (つづける) = continuar.' }
    ]
  }
];
