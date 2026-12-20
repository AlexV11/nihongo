// Semanas 27 a 39 (Etapa 3: Gramática funcional y transición a N4)

export const CURRICULUM_PART3 = [
  {
    week: 27, stage: 3,
    title: 'Forma て: peticiones y secuencia',
    expectedOutcome: 'Pedir y conectar acciones.',
    objectives: ['Pedir favores amablemente con 〜て ください.', 'Conectar acciones en orden cronológico con verbo1〜て、verbo2.', 'Diferenciar una petición cortés de un mandato brusco de anime.'],
    explanation: 'Con la forma て puedes pedir algo cortésmente añadiendo 「ください」 (por favor): 「見て ください」 (mira, por favor). También une acciones secuenciales ("hago A y luego B"): 「朝 起きて、コーヒーを 飲みます」. El tiempo pasado o futuro lo marca solo el verbo final.',
    examples: [
      { jp: 'ここに 名前を 書いて ください。', furigana: 'ここに なまえ（名前）を か（書）いて ください。', romaji: 'koko ni namae o kaite kudasai', es: 'Escribe tu nombre aquí, por favor.', register: 'estándar' },
      { jp: 'うちに 帰って、ごはんを 食べました。', furigana: 'うちに かえ（帰）って、ごはんを た（食）べました。', romaji: 'uchi ni kaette, gohan o tabemashita', es: 'Volví a casa y comí.', register: 'estándar' },
      { jp: 'ちょっと 待って！', furigana: 'ちょっと ま（待）って！', romaji: 'chotto matte', es: '¡Espera un poco! (informal)', register: 'informal' }
    ],
    vocab: [
      { id: 'w27-kudasai', jp: '〜てください', reading: '〜てください', es: 'por favor haz...', example: 'ゆっくり 話して ください。', week: 27, level: 'N5' },
      { id: 'w27-yukkuri', jp: 'ゆっくり', reading: 'ゆっくり', es: 'despacio / con calma', example: 'ゆっくり 読んで ください。', week: 27, level: 'N5' },
      { id: 'w27-osoku', jp: 'おしえます', reading: 'おしえます', es: 'enseñar / indicar', example: '日本語を おしえて ください。', week: 27, level: 'N5' }
    ],
    grammarNote: 'En conversaciones informales o anime se omite 「ください」 y se deja solo la forma て (「見て！」, 「待って！」). No hagas eso con desconocidos.',
    exercises: [
      { type: 'choice', prompt: '¿Cómo pides "por favor escucha" en japonés estándar?', options: ['聞いて ください', '聞く ください', '聞きます ください'], answer: 0, explanation: 'Forma て + ください.' },
      { type: 'choice', prompt: 'En 「朝起きて、学校へ行きました」, ¿qué verbo indica que todo ocurrió en el pasado?', options: ['起きて', '行きました', 'Ambos'], answer: 1, explanation: 'El último verbo define el tiempo de toda la secuencia.' },
      { type: 'input', prompt: 'Completa: ゆっくり はなして （　）。', answer: 'ください', explanation: 'ください.' }
    ],
    reading: { jp: '図書館へ 行って、本を かりて、うちに 帰ります。', furigana: 'としょかん（図書館）へ い（行）って、ほん（本）を かりて、うちに かえ（帰）ります。', es: 'Voy a la biblioteca, tomo prestado un libro y vuelvo a casa.', question: '¿Cuál es la segunda acción?', options: ['Ir a la biblioteca', 'Tomar prestado un libro', 'Volver a casa'], answer: 1 },
    listening: { jp: 'すみません、もう一度 ゆっくり 話して ください。', romaji: 'sumimasen, mou ichido yukkuri hanashite kudasai.', es: 'Disculpe, hable despacio una vez más por favor.', tip: 'Frase de supervivencia real en Japón.' },
    summary: ['Pides favores con 〜てください.', 'Encadenas acciones en secuencia con 〜て.', 'Distingues peticiones estándar de informales.'],
    quiz: [
      { prompt: '¿Qué significa 「もう一度 言って ください」?', category: 'Lectura', options: ['Dilo otra vez por favor', 'Escucha otra vez', 'No digas nada'], answer: 0, explanation: '言って (いって) = decir.' },
      { prompt: '¿Qué forma verbal va antes de 「ください」?', category: 'Gramática', options: ['Forma ます', 'Forma て', 'Forma diccionario'], answer: 1, explanation: 'Siempre forma て.' },
      { prompt: '¿Qué significa 「ゆっくり」?', category: 'Vocabulario', options: ['rápido', 'despacio', 'fuerte'], answer: 1, explanation: 'ゆっくり = despacio.' }
    ]
  },
  {
    week: 28, stage: 3,
    title: 'Forma ている',
    expectedOutcome: 'Hablar de acciones en curso y estados.',
    objectives: ['Formar 〜ています (estándar) y 〜てる (informal).', 'Expresar acciones en progreso ahora mismo ("estoy leyendo").', 'Expresar estados resultantes o hábitos ("vivo en...", "estoy casado").'],
    explanation: 'Forma て + います (〜ています) tiene dos usos clave: 1) Acción en curso ahora mismo ("está lloviendo", "estoy estudiando"). 2) Estado resultante o situación continua ("estoy casado", "vivo en Tokio", "tengo un coche"). En habla informal/anime suele contraerse a 〜てる (読んでる).',
    examples: [
      { jp: 'いま 日本語を 勉強して います。', furigana: 'いま にほんご（日本語）を べんきょう（勉強）して います。', romaji: 'ima nihongo o benkyou shite imasu', es: 'Ahora estoy estudiando japonés.', register: 'estándar' },
      { jp: 'わたしは マドリードに 住んで います。', furigana: 'わたしは マドリードに す（住）んで います。', romaji: 'watashi wa madoriido ni sunde imasu', es: 'Vivo en Madrid.', register: 'estándar' },
      { jp: '何 してる の？', furigana: 'なに（何） してる の？', romaji: 'nani shiteru no', es: '¿Qué estás haciendo? (informal)', register: 'informal' }
    ],
    vocab: [
      { id: 'w28-sundeimasu', jp: '住んでいます', reading: 'すんでいます', es: 'vivir (residir)', example: '東京に 住んでいます。', week: 28, level: 'N5' },
      { id: 'w28-shitteimasu', jp: '知っています', reading: 'しっています', es: 'saber / conocer', example: 'その人を 知っていますか。', week: 28, level: 'N5' },
      { id: 'w28-motteimasu', jp: '持っています', reading: 'もっています', es: 'tener / llevar consigo', example: 'かさを 持っています。', week: 28, level: 'N5' }
    ],
    grammarNote: 'Ojo: la negación de 「知っています」 (sé/conozco) es 「知りません」 (no sé), NO しっていません.',
    exercises: [
      { type: 'choice', prompt: '¿Cómo se dice "estoy leyendo un libro"?', options: ['本を 読みます', '本を 読んで います', '本を 読みました'], answer: 1, explanation: '読んで います = acción en progreso.' },
      { type: 'choice', prompt: '¿Qué significa 「しってる？」 en un diálogo de anime?', options: ['¿Sabes?', '¿Vas?', '¿Comiste?'], answer: 0, explanation: 'しってる es contracción informal de 知っています.' },
      { type: 'input', prompt: 'Escribe la negación de 「知っています」 (no sé):', answer: '知りません', explanation: 'Excepción clave: 知りません.' }
    ],
    reading: { jp: 'あめが ふっていますから、かさを 持っています。', furigana: 'あめが ふっていますから、かさを も（持）っています。', es: 'Como está lloviendo, llevo paraguas.', question: '¿Qué está pasando ahora?', options: ['Está nevando', 'Está lloviendo', 'Hace sol'], answer: 1 },
    listening: { jp: 'いま 何を して いますか。— マンガを 読んで います。', romaji: 'ima nani o shite imasu ka. — manga o yonde imasu.', es: '¿Qué estás haciendo ahora? — Estoy leyendo manga.', tip: 'Escucha cómo ています fluye casi unido.' },
    summary: ['Usas 〜ています para acciones en curso y estados.', 'Reconoces la contracción informal 〜てる.', 'Recuerdas 知っています / 知りません.'],
    quiz: [
      { prompt: '¿Cuál frase significa "Vivo en Tokio"?', category: 'Gramática', options: ['東京に 住みます', '東京に 住んでいます', '東京で 住みました'], answer: 1, explanation: 'Residir es un estado continuo → 住んでいます.' },
      { prompt: '¿Qué significa 「持っています」?', category: 'Vocabulario', options: ['esperar', 'tener / llevar', 'mirar'], answer: 1, explanation: '持っています = tener.' },
      { prompt: '¿Cuál es la forma informal de 「食べています」?', category: 'Gramática', options: ['食べてる', '食べます', '食べた'], answer: 0, explanation: '〜ている se contrae a 〜てる.' }
    ]
  },
  {
    week: 29, stage: 3,
    title: 'Adjetivos en pasado y conexión',
    expectedOutcome: 'Conectar descripciones.',
    objectives: ['Conjugar adjetivos い y な en pasado afirmativo y negativo.', 'Conectar adjetivos い con 〜くて y adjetivos な con 〜で.', 'Describir experiencias pasadas ("la película estuvo divertida").'],
    explanation: 'Para hablar en pasado con adjetivos: en los い, cambia la い final por かった (おもしろかった = estuvo divertido) o くなかった (no estuvo). En los な, usa でした / じゃ ありませんでした. Para unir dos adjetivos en una misma frase: adjetivo い → 〜くて (やすくて おいしい), adjetivo な → 〜で (しずかで きれい).',
    examples: [
      { jp: 'きのうの 映画は おもしろかった です。', furigana: 'きのうの えいが（映画）は おもしろかった です。', romaji: 'kinou no eiga wa omoshirokatta desu', es: 'La película de ayer estuvo interesante.', register: 'estándar' },
      { jp: 'この 店は 安くて おいしい です。', furigana: 'この みせ（店）は やす（安）くて おいしい です。', romaji: 'kono mise wa yasukute oishii desu', es: 'Esta tienda es barata y deliciosa.', register: 'estándar' },
      { jp: 'しずかで きれいな 公園です。', furigana: 'しずかで きれいな こうえん（公園）です。', romaji: 'shizuka de kirei na kouen desu', es: 'Es un parque tranquilo y bonito.', register: 'estándar' }
    ],
    vocab: [
      { id: 'w29-omoshiroi', jp: 'おもしろい', reading: 'おもしろい', es: 'interesante / divertido', example: 'おもしろい アニメ。', week: 29, level: 'N5' },
      { id: 'w29-oishii', jp: 'おいしい', reading: 'おいしい', es: 'delicioso', example: 'ラーメンが おいしいです。', week: 29, level: 'N5' },
      { id: 'w29-yasui', jp: '安い', reading: 'やすい', es: 'barato', example: '安くて いいです。', week: 29, level: 'N5' }
    ],
    grammarNote: 'Excepción importante: 「いい」 (bueno) cambia su raíz a 「よ」 al conjugar: よかった (estuvo bien), よくない (no está bien), よくて.',
    exercises: [
      { type: 'choice', prompt: '¿Cómo se dice "estuvo delicioso" (おいしい)?', options: ['おいしいでした', 'おいしかった です', 'おいしくて です'], answer: 1, explanation: 'Adjetivo い en pasado = 〜かったです.' },
      { type: 'choice', prompt: 'Une 「大きい」 + 「新しい」:', options: ['大きいで 新しい', '大きくて 新しい', '大きい 新しい'], answer: 1, explanation: 'Adjetivos い se conectan con 〜くて.' },
      { type: 'input', prompt: 'Escribe el pasado de 「いい」 (estuvo bien) sin です:', answer: 'よかった', explanation: 'いい → よかった.' }
    ],
    reading: { jp: 'きのうの パーティーは にぎやかで たのしかったです。', furigana: 'きのうの パーティーは にぎやかで たのしかったです。', es: 'La fiesta de ayer estuvo animada y divertida.', question: '¿Cómo estuvo la fiesta?', options: ['Aburrida', 'Animada y divertida', 'Tranquila y cara'], answer: 1 },
    listening: { jp: '安くて おいしいです。たのしかったです。', romaji: 'yasukute oishii desu. tanoshikatta desu.', es: 'Barato y rico. Fue divertido.', tip: 'Escucha el ritmo de 〜くて y 〜かった.' },
    summary: ['Conjugas adjetivos い y な en pasado.', 'Conectas descripciones con 〜くて y 〜で.', 'Recuerdas la raíz irregular よかった de いい.'],
    quiz: [
      { prompt: '¿Cuál es la forma conectiva de 「しずか」 (adj. な)?', category: 'Gramática', options: ['しずかくて', 'しずかで', 'しずかな'], answer: 1, explanation: 'Adjetivos な conectan con 〜で.' },
      { prompt: '¿Qué significa 「高かった」?', category: 'Lectura', options: ['Es caro', 'Era/estuvo caro', 'No era caro'], answer: 1, explanation: '〜かった indica pasado.' },
      { prompt: '¿Cuál es el pasado de 「いいです」?', category: 'Gramática', options: ['いいでした', 'よかったです', 'いくないです'], answer: 1, explanation: 'いい → よかったです.' }
    ]
  },
  {
    week: 30, stage: 3,
    title: 'Comparaciones y preferencias',
    expectedOutcome: 'Comparar y expresar gustos.',
    objectives: ['Comparar dos elementos con A は B より [adjetivo].', 'Preguntar "¿Cuál prefieres?" con A と B と どちらが〜.', 'Expresar superlativo ("el más...") con 〜の 中で 〜が いちばん〜.'],
    explanation: 'Para comparar: 「A は B より 大きい です」 (A es más grande que B). 「より」 significa "que (comparado con)". Si preguntas entre dos opciones, usa 「どちらが」 (o 「どっちが」 en habla casual). Para el superlativo entre 3 o más: 「いちばん」 (el número uno / el más).',
    examples: [
      { jp: '電車は バスより はやい です。', furigana: 'でんしゃ（電車）は バスより はやい です。', romaji: 'densha wa basu yori hayai desu', es: 'El tren es más rápido que el autobús.', register: 'estándar' },
      { jp: 'アニメと マンガと どちらが すきですか。', furigana: 'アニメと マンガと どちらが すきですか。', romaji: 'anime to manga to dochira ga suki desu ka', es: '¿Qué te gusta más, el anime o el manga?', register: 'estándar' },
      { jp: '日本の 食べ物で ラーメンが いちばん すきです。', furigana: 'にほん（日本）の た（食）べもので ラーメンが いちばん すきです。', romaji: 'nihon no tabemono de raamen ga ichiban suki desu', es: 'De la comida japonesa, el ramen es lo que más me gusta.', register: 'estándar' }
    ],
    vocab: [
      { id: 'w30-suki', jp: '好き', reading: 'すき', es: 'gustar (adj. な)', example: '音楽が 好きです。', week: 30, level: 'N5' },
      { id: 'w30-ichiban', jp: '一番', reading: 'いちばん', es: 'el más / número uno', example: 'これが 一番 いいです。', week: 30, level: 'N5' },
      { id: 'w30-dochira', jp: 'どちら', reading: 'どちら', es: 'cuál (de dos)', example: 'どちらが いいですか。', week: 30, level: 'N5' }
    ],
    grammarNote: '「好き」 (gustar) y 「きらい」 (disgustar) son adjetivos な, no verbos. Por eso lo que te gusta lleva 「が」.',
    exercises: [
      { type: 'choice', prompt: 'Completa: 犬は 猫（　） 大きいです。', options: ['から', 'より', 'まで'], answer: 1, explanation: 'より = comparado con / más que.' },
      { type: 'choice', prompt: '¿Qué partícula va antes de 「好きです」?', options: ['を', 'が', 'に'], answer: 1, explanation: 'Con 好き se usa が.' },
      { type: 'input', prompt: 'Escribe en hiragana "el más / número uno" (ichiban):', answer: 'いちばん', explanation: '一番 = いちばん.' }
    ],
    reading: { jp: '夏と 冬と どちらが 好きですか。— 冬の ほうが 好きです。', furigana: 'なつ（夏）と ふゆ（冬）と どちらが す（好）きですか。— ふゆ（冬）の ほうが す（好）きです。', es: '¿Qué te gusta más, el verano o el invierno? — Prefiero el invierno.', question: '¿Qué estación prefiere?', options: ['Verano', 'Invierno', 'Primavera'], answer: 1 },
    listening: { jp: 'どちらが 好きですか。— ラーメンの ほうが 好きです。', romaji: 'dochira ga suki desu ka. — raamen no hou ga suki desu.', es: '¿Cuál prefieres? — Prefiero el ramen.', tip: '「〜の ほうが」 marca la opción elegida.' },
    summary: ['Comparas con A は B より〜.', 'Preguntas entre dos con どちらが.', 'Expresas superlativos con いちばん.'],
    quiz: [
      { prompt: '¿Qué significa 「A の ほうが いい」?', category: 'Gramática', options: ['A es mejor', 'A es peor', 'A es igual'], answer: 0, explanation: '〜の ほうが = la opción A es más...' },
      { prompt: '¿Qué palabra se usa entre dos opciones?', category: 'Vocabulario', options: ['どれ', 'どちら', 'だれ'], answer: 1, explanation: 'どちら = cuál de los dos.' },
      { prompt: '¿Cómo se dice "Me gusta la música"?', category: 'Gramática', options: ['音楽を 好きです', '音楽が 好きです', '音楽に 好きです'], answer: 1, explanation: '音楽が 好きです.' }
    ]
  },
  {
    week: 31, stage: 3,
    title: 'Forma diccionario y grupos verbales',
    expectedOutcome: 'Reconocer formas informales.',
    objectives: ['Identificar la forma diccionario (forma básica/informal) de los verbos.', 'Buscar verbos en diccionarios reales.', 'Pasar de forma ます a forma diccionario en los 3 grupos.'],
    explanation: 'La forma diccionario es la forma neutra/informal presente que aparece en diccionarios, manga y anime. Grupo 2: quitas ます y añades る (食べます → 食べる). Irregulares: します → する, 来ます → 来る (くる). Grupo 1: cambias la vocal -i antes de ます por -u (書きます → 書く, 飲みます → 飲む, 行きます → 行く).',
    examples: [
      { jp: '食べる (Grupo 2)', furigana: 'た（食）べる', romaji: 'taberu', es: 'comer (informal/diccionario)', register: 'informal' },
      { jp: '飲む (Grupo 1)', furigana: 'の（飲）む', romaji: 'nomu', es: 'beber (informal/diccionario)', register: 'informal' },
      { jp: 'あした 東京へ 行く。', furigana: 'あした とうきょう（東京）へ い（行）く。', romaji: 'ashita toukyou e iku', es: 'Mañana voy a Tokio. (informal)', register: 'informal' }
    ],
    vocab: [
      { id: 'w31-taberu', jp: '食べる', reading: 'たべる', es: 'comer (forma dicc.)', example: 'ラーメンを 食べる。', week: 31, level: 'N5' },
      { id: 'w31-miru', jp: '見る', reading: 'みる', es: 'ver (forma dicc.)', example: 'アニメを 見る。', week: 31, level: 'N5' },
      { id: 'w31-suru', jp: 'する', reading: 'する', es: 'hacer (forma dicc.)', example: '勉強 する。', week: 31, level: 'N5' },
      { id: 'w31-kuru', jp: '来る', reading: 'くる', es: 'venir (forma dicc.)', example: '友達が 来る。', week: 31, level: 'N5' }
    ],
    grammarNote: 'En japonés, la forma diccionario es indispensable para construir cláusulas subordinadas, opiniones (と思う) y planes (つもり).',
    exercises: [
      { type: 'choice', prompt: '¿Cuál es la forma diccionario de 「書きます」?', options: ['書ける', '書く', '書る'], answer: 1, explanation: 'き (ki) cambia a く (ku).' },
      { type: 'choice', prompt: '¿Cuál es la forma diccionario de 「見ます」?', options: ['見る', '見く', '見す'], answer: 0, explanation: '見ます es Grupo 2 → 見る.' },
      { type: 'input', prompt: 'Escribe la forma diccionario de 「します」:', answer: 'する', explanation: 'Irregular: します → する.' }
    ],
    reading: { jp: 'きょう 友達と ゲームを する。そのあと マンガを 読む。', furigana: 'きょう ともだち（友達）と ゲームを する。そのあと マンガを よ（読）む。', es: 'Hoy juego videojuegos con un amigo. Después leo manga.', question: '¿En qué registro está escrito?', options: ['Formal', 'Informal / neutro', 'Muy honorífico'], answer: 1 },
    listening: { jp: '食べる、飲む、行く、見る、する、来る。', romaji: 'taberu, nomu, iku, miru, suru, kuru.', es: 'Formas diccionario básicas.', tip: 'Escucha siempre la vocal -u final.' },
    summary: ['Conviertes de ます a forma diccionario.', 'Reconoces verbos en diccionarios y manga.', 'Dominas los irregulares する y 来る.'],
    quiz: [
      { prompt: '¿Cuál es la forma diccionario de 「待ちます」?', category: 'Gramática', options: ['待く', '待つ', '待る'], answer: 1, explanation: 'ち (chi) → つ (tsu): 待つ.' },
      { prompt: '¿Cómo se lee 「来る」 en forma diccionario?', category: 'Lectura', options: ['きる', 'くる', 'こる'], answer: 1, explanation: '来る = くる.' },
      { prompt: '¿A qué grupo pertenece 「食べる」?', category: 'Gramática', options: ['Grupo 1', 'Grupo 2', 'Grupo 3'], answer: 1, explanation: 'Termina en -eru → Grupo 2.' }
    ]
  },
  {
    week: 32, stage: 3,
    title: 'Forma ない',
    expectedOutcome: 'Expresar negación informal.',
    objectives: ['Formar la negación informal 〜ない.', 'Distinguir la excepción ある → ない y 買う → 買わない.', 'Usar 〜ないで ください ("por favor no hagas...").'],
    explanation: 'La forma 〜ない es la negación informal. Grupo 2: quitas る y pones ない (食べる → 食べない). Irregulares: する → しない, 来る → 来ない (こない). Grupo 1: cambias la vocal -u por -a + ない (飲む → 飲まない, 行く → 行かない). Atención: si termina en う, cambia a わ (買う → 買わない).',
    examples: [
      { jp: 'きょうは 行かない。', furigana: 'きょうは い（行）かない。', romaji: 'kyou wa ikanai', es: 'Hoy no voy. (informal)', register: 'informal' },
      { jp: 'ここで 写真を とらないで ください。', furigana: 'ここで しゃしん（写真）を とらないで ください。', romaji: 'koko de shashin o toranaide kudasai', es: 'Por favor no tome fotos aquí.', register: 'estándar' },
      { jp: 'お肉は 食べない。', furigana: 'おにく（肉）は た（食）べない。', romaji: 'oniku wa tabenai', es: 'No como carne.', register: 'informal' }
    ],
    vocab: [
      { id: 'w32-shashin', jp: '写真', reading: 'しゃしん', es: 'fotografía', example: '写真を とります。', week: 32, level: 'N5' },
      { id: 'w32-wasurenai', jp: '忘れないで', reading: 'わすれないで', es: 'no olvides', example: 'かぎを 忘れないで ください。', week: 32, level: 'N5' },
      { id: 'w32-shiranai', jp: '知らない', reading: 'しらない', es: 'no sé (informal)', example: 'そんなこと 知らないよ。', week: 32, level: 'N5' }
    ],
    grammarNote: 'En anime escucharás 「知らねぇ」 o 「行かねぇ」: es una deformación ruda de 「〜ない」. Úsala solo para entender ficción.',
    exercises: [
      { type: 'choice', prompt: '¿Cuál es la forma ない de 「買う」 (comprar)?', options: ['買あない', '買わない', '買ない'], answer: 1, explanation: 'Los verbos en う cambian a わ + ない.' },
      { type: 'choice', prompt: '¿Cómo pides "por favor no entres"?', options: ['入らないで ください', '入るないで ください', '入りません ください'], answer: 0, explanation: 'Forma ない + で ください.' },
      { type: 'input', prompt: 'Escribe la forma ない de 「ある」 (haber):', answer: 'ない', explanation: 'ある → ない.' }
    ],
    reading: { jp: 'あぶないですから、ここには 入らないで ください。', furigana: 'あぶないですから、ここには はい（入）らないで ください。', es: 'Como es peligroso, por favor no entre aquí.', question: '¿Qué pide el aviso?', options: ['Entrar rápido', 'No entrar', 'Tomar una foto'], answer: 1 },
    listening: { jp: '食べない、飲まない、行かない、しない、来ない。', romaji: 'tabenai, nomanai, ikanai, shinai, konai.', es: 'Negaciones informales.', tip: 'Fíjate en 来ない (konai).' },
    summary: ['Formas la negación informal 〜ない.', 'Recuerdas わ + ない y ある → ない.', 'Usas 〜ないで ください para prohibiciones amables.'],
    quiz: [
      { prompt: '¿Cuál es la forma ない de 「来る」?', category: 'Gramática', options: ['くない', 'こない', 'きない'], answer: 1, explanation: 'Irregular: くる → こない.' },
      { prompt: '¿Qué significa 「忘れないで」?', category: 'Vocabulario', options: ['No corras', 'No olvides', 'No compres'], answer: 1, explanation: '忘れる = olvidar.' },
      { prompt: '¿Qué significa 「〜ねぇ」 en anime?', category: 'Gramática', options: ['Variante ruda de 〜ない', 'Pregunta formal', 'Pasado'], answer: 0, explanation: 'Es habla ruda/coloquial de 〜ない.' }
    ]
  },
  {
    week: 33, stage: 3,
    title: 'Forma た',
    expectedOutcome: 'Contar experiencias pasadas informalmente.',
    objectives: ['Formar el pasado informal 〜た usando la misma regla que 〜て.', 'Expresar experiencias de vida con 〜た ことが あります.', 'Listar acciones representativas con 〜たり 〜たり する.'],
    explanation: '¡Buena noticia! Si ya sabes la forma て, ya sabes la forma た: solo cambia て por た y で por だ (食べて → 食べた, 飲んで → 飲んだ, 行って → 行った). Además, 「〜た ことが あります」 expresa "alguna vez he hecho X".',
    examples: [
      { jp: 'きのう 寿司を 食べた。', furigana: 'きのう すし（寿司）を た（食）べた。', romaji: 'kinou sushi o tabeta', es: 'Ayer comí sushi. (informal)', register: 'informal' },
      { jp: '日本へ 行った ことが あります。', furigana: 'にほん（日本）へ い（行）った ことが あります。', romaji: 'nihon e itta koto ga arimasu', es: 'Alguna vez he ido a Japón.', register: 'estándar' },
      { jp: '日曜日は マンガを 読んだり、ゲームを したり します。', furigana: 'にちようび（日曜日）は マンガを よ（読）んだり、ゲームを したり します。', romaji: 'nichiyoubi wa manga o yondari, geemu o shitari shimasu', es: 'Los domingos leo manga, juego videojuegos y cosas así.', register: 'estándar' }
    ],
    vocab: [
      { id: 'w33-kotogaaru', jp: '〜たことがある', reading: '〜たことがある', es: 'haber hecho alguna vez', example: 'ふじさんに 登った ことがあります。', week: 33, level: 'N5' },
      { id: 'w33-ichido', jp: '一度', reading: 'いちど', es: 'una vez', example: '一度 行って みたいです。', week: 33, level: 'N5' },
      { id: 'w33-zenzen', jp: 'ぜんぜん', reading: 'ぜんぜん', es: 'en absoluto (con negación)', example: 'ぜんぜん 食べなかった。', week: 33, level: 'N5' }
    ],
    grammarNote: 'En 「〜たり 〜たり します」, el último verbo siempre es します (o しました para pasado).',
    exercises: [
      { type: 'choice', prompt: '¿Cuál es la forma た de 「飲む」?', options: ['飲んた', '飲んだ', '飲いた'], answer: 1, explanation: '飲んで → 飲んだ.' },
      { type: 'choice', prompt: '¿Qué expresa 「見た ことが あります」?', options: ['Quiero ver', 'He visto alguna vez', 'Estoy viendo'], answer: 1, explanation: '〜た ことがあります = experiencia previa.' },
      { type: 'input', prompt: 'Escribe la forma た de 「行く」:', answer: '行った', explanation: '行って → 行った.' }
    ],
    reading: { jp: 'わたしは 日本へ 行った ことが ありません。でも、日本語の マンガを 読んだ ことが あります。', furigana: 'わたしは にほん（日本）へ い（行）った ことが ありません。でも、にほんご（日本語）の マンガを よ（読）んだ ことが あります。', es: 'Nunca he ido a Japón. Pero sí he leído manga en japonés.', question: '¿Qué experiencia sí ha tenido?', options: ['Ir a Japón', 'Leer manga en japonés', 'Vivir en Tokio'], answer: 1 },
    listening: { jp: '食べた、飲んだ、行った、見た、した。', romaji: 'tabeta, nonda, itta, mita, shita.', es: 'Pasados informales.', tip: 'Escucha la sonoridad de だ en 飲んだ.' },
    summary: ['Formas 〜た a partir de 〜て.', 'Expresas experiencias con 〜た ことがあります.', 'Usas 〜たり 〜たり します para actividades.'],
    quiz: [
      { prompt: '¿Cuál es el pasado informal de 「書く」?', category: 'Gramática', options: ['書いた', '書った', '書んだ'], answer: 0, explanation: '書いて → 書いた.' },
      { prompt: '¿Cómo se niega "nunca he ido"?', category: 'Gramática', options: ['行った ことが ありません', '行かない ことが あります', '行かなかった です'], answer: 0, explanation: 'Se niega あります → ありません.' },
      { prompt: '¿Qué significa 「ぜんぜん」 con un verbo negativo?', category: 'Vocabulario', options: ['a veces', 'para nada / en absoluto', 'siempre'], answer: 1, explanation: 'ぜんぜん + negación = en absoluto.' }
    ]
  },
  {
    week: 34, stage: 3,
    title: 'Deseos y planes: たい/つもり',
    expectedOutcome: 'Hablar de deseos e intenciones.',
    objectives: ['Expresar deseos propios con [raíz ます] + たいです.', 'Expresar intenciones o planes con [forma diccionario/ない] + つもりです.', 'Conjugar 〜たい como un adjetivo い.'],
    explanation: 'Para decir "quiero hacer X", quita ます y añade 「たいです」: 食べたいです (quiero comer). Como termina en い, se conjuga igual que un adjetivo い (食べたくない = no quiero comer, 食べたかった = quería comer). Para planes firmes, usa 「つもりです」 después de la forma diccionario o ない.',
    examples: [
      { jp: '日本へ 行きたい です。', furigana: 'にほん（日本）へ い（行）きたい です。', romaji: 'nihon e ikitai desu', es: 'Quiero ir a Japón.', register: 'estándar' },
      { jp: '来週、新しい ゲームを 買う つもりです。', furigana: 'らいしゅう（来週）、あたら（新）しい ゲームを か（買）う つもりです。', romaji: 'raishuu, atarashii geemu o kau tsumori desu', es: 'Tengo planeado comprar un videojuego nuevo la próxima semana.', register: 'estándar' },
      { jp: 'きょうは 何も したくない。', furigana: 'きょうは なに（何）も したくない。', romaji: 'kyou wa nanimo shitakunai', es: 'Hoy no quiero hacer nada.', register: 'informal' }
    ],
    vocab: [
      { id: 'w34-hoshii', jp: 'ほしい', reading: 'ほしい', es: 'querer (un objeto)', example: '新しい パソコンが ほしいです。', week: 34, level: 'N5' },
      { id: 'w34-tsumori', jp: 'つもり', reading: 'つもり', es: 'intención / plan', example: '毎日 勉強する つもりです。', week: 34, level: 'N4' },
      { id: 'w34-raishuu', jp: '来週', reading: 'らいしゅう', es: 'la próxima semana', example: '来週 テストが あります。', week: 34, level: 'N5' }
    ],
    grammarNote: '「〜たい」 solo expresa tus propios deseos (o preguntas directas). Para deseos de terceras personas se usa 「〜たがっています」.',
    exercises: [
      { type: 'choice', prompt: '¿Cómo se dice "quiero ver anime"?', options: ['アニメを 見るたいです', 'アニメを 見たいです', 'アニメが ほしいです'], answer: 1, explanation: 'Raíz de 見ます (見) + たいです.' },
      { type: 'choice', prompt: 'Completa: 大学で 日本語を （　） つもりです。', options: ['勉強します', '勉強する', '勉強して'], answer: 1, explanation: 'Antes de つもり va forma diccionario.' },
      { type: 'input', prompt: 'Escribe "no quiero ir" (informal) de 行く:', answer: '行きたくない', explanation: '行きたい → 行きたくない.' }
    ],
    reading: { jp: '来年、日本へ 行きたいです。だから、毎日 漢字を 勉強する つもりです。', furigana: 'らいねん（来年）、にほん（日本）へ い（行）きたいです。だから、まいにち かんじ（漢字）を べんきょう（勉強）する つもりです。', es: 'El año que viene quiero ir a Japón. Por eso, tengo intención de estudiar kanji todos los días.', question: '¿Cuál es su plan diario?', options: ['Ver anime', 'Estudiar kanji', 'Trabajar más'], answer: 1 },
    listening: { jp: '日本へ 行きたいです。日本語を 話す つもりです。', romaji: 'nihon e ikitai desu. nihongo o hanasu tsumori desu.', es: 'Quiero ir a Japón. Pienso hablar japonés.', tip: 'Distingue 〜たい (deseo) de 〜つもり (plan).' },
    summary: ['Expresas deseos con 〜たい.', 'Expresas intenciones con 〜つもり.', 'Usas ほしい para objetos deseados.'],
    quiz: [
      { prompt: '¿Qué usas para decir "quiero una cámara"?', category: 'Gramática', options: ['カメラを ほしいです', 'カメラが ほしいです', 'カメラを したいです'], answer: 1, explanation: 'Con ほしい se usa が.' },
      { prompt: '¿Cómo niegas 「見たい」?', category: 'Gramática', options: ['見ないたい', '見たくない', '見たいじゃない'], answer: 1, explanation: 'Se conjuga como adjetivo い.' },
      { prompt: '¿Qué significa 「来週」?', category: 'Vocabulario', options: ['la semana pasada', 'esta semana', 'la próxima semana'], answer: 2, explanation: '来週 (らいしゅう) = próxima semana.' }
    ]
  },
  {
    week: 35, stage: 3,
    title: 'Dar y recibir: あげる/くれる/もらう',
    expectedOutcome: 'Describir favores y perspectivas.',
    objectives: ['Distinguir あげる (yo/alguien da hacia afuera) de くれる (alguien me da a mí/mi grupo).', 'Usar もらう (recibir de alguien con に/から).', 'Entender 〜て あげる / 〜て くれる / 〜て もらう para favores.'],
    explanation: 'En japonés la dirección del regalo o favor importa muchísimo: 「あげる」 = dar hacia afuera (yo te doy, él le da a otro). 「くれる」 = dar hacia mí o mi círculo cercano (tú me das, mi amigo me ayuda). 「もらう」 = recibir (sujeto = quien recibe).',
    examples: [
      { jp: 'わたしは 友達に 本を あげました。', furigana: 'わたしは ともだち（友達）に ほん（本）を あげました。', romaji: 'watashi wa tomodachi ni hon o agemashita', es: 'Le di un libro a mi amigo.', register: 'estándar' },
      { jp: '友達が わたしに 本を くれました。', furigana: 'ともだち（友達）が わたしに ほん（本）を くれました。', romaji: 'tomodachi ga watashi ni hon o kuremashita', es: 'Mi amigo me dio un libro.', register: 'estándar' },
      { jp: '先生に 日本語を おしえて もらいました。', furigana: 'せんせい（先生）に にほんご（日本語）を おしえて もらいました。', romaji: 'sensei ni nihongo o oshiete moraimashita', es: 'El profesor me enseñó japonés (recibí la enseñanza).', register: 'estándar' }
    ],
    vocab: [
      { id: 'w35-ageru', jp: 'あげる', reading: 'あげる', es: 'dar (hacia afuera)', example: 'プレゼントを あげます。', week: 35, level: 'N5' },
      { id: 'w35-kureru', jp: 'くれる', reading: 'くれる', es: 'dar (a mí / mi grupo)', example: '母が くれました。', week: 35, level: 'N5' },
      { id: 'w35-morau', jp: 'もらう', reading: 'もらう', es: 'recibir', example: '友達に もらいました。', week: 35, level: 'N5' }
    ],
    grammarNote: 'Nunca digas 「友達が わたしに あげました」; cuando tú eres el receptor, debes usar 「くれました」.',
    exercises: [
      { type: 'choice', prompt: 'Completa: さとうさんが わたしに コーヒーを （　）。', options: ['あげました', 'くれました', 'もらいました'], answer: 1, explanation: 'Alguien me da a mí → くれました.' },
      { type: 'choice', prompt: 'Completa: わたしは 兄に 時計を （　）。(Yo recibí)', options: ['もらいました', 'くれました', 'あげました'], answer: 0, explanation: 'Yo soy el sujeto receptor → もらいました.' },
      { type: 'input', prompt: 'Escribe el verbo para "dar a alguien más" en forma diccionario:', answer: 'あげる', explanation: 'あげる.' }
    ],
    reading: { jp: '誕生日に 友達が マンガを くれました。うれしかったです。', furigana: 'たんじょうび（誕生日）に ともだち（友達）が マンガを くれました。うれしかったです。', es: 'En mi cumpleaños un amigo me regaló un manga. Estuve feliz.', question: '¿Quién recibió el manga?', options: ['El amigo', 'El hablante', 'El profesor'], answer: 1 },
    listening: { jp: 'おしえて くれて ありがとう。', romaji: 'oshiete kurete arigatou.', es: 'Gracias por enseñarme.', tip: 'Expresión súper natural al agradecer un favor.' },
    summary: ['Distingues あげる, くれる y もらう.', 'Aplicas la perspectiva de dirección en favores.', 'Agradeces favores con 〜てくれてありがとう.'],
    quiz: [
      { prompt: '¿Qué verbo usas cuando alguien te ayuda a ti?', category: 'Gramática', options: ['〜て あげる', '〜て くれる', '〜て いく'], answer: 1, explanation: 'Favor hacia mí = 〜て くれる.' },
      { prompt: '¿Qué significa 「もらう」?', category: 'Vocabulario', options: ['dar', 'recibir', 'prestar'], answer: 1, explanation: 'もらう = recibir.' },
      { prompt: 'En 「わたしは 友達に もらった」, ¿quién tiene el objeto ahora?', category: 'Lectura', options: ['El amigo', 'Yo', 'Nadie'], answer: 1, explanation: 'わたし recibió el objeto.' }
    ]
  },
  {
    week: 36, stage: 3,
    title: 'Potencial',
    expectedOutcome: 'Expresar capacidad y posibilidad.',
    objectives: ['Formar el potencial ("poder hacer"): Grupo 1 (u→eru), Grupo 2 (〜られる), Irregulares (できる, 来られる).', 'Usar la partícula が con la forma potencial.', 'Reconocer el fenómeno ら抜き (食べれる) en habla casual.'],
    explanation: 'Para decir que puedes hacer algo: Grupo 1 cambia la vocal -u por -eru (書く → 書ける = poder escribir, 読む → 読める = poder leer). Grupo 2 cambia る por られる (食べる → 食べられる). Irregulares: する → できる, 来る → 来られる (こられる). En japonés moderno casual es muy común escuchar 「食べれる」 o 「見れる」 (omitiendo ら).',
    examples: [
      { jp: 'ひらがなが 読めます。', furigana: 'ひらがなが よ（読）めます。', romaji: 'hiragana ga yomemasu', es: 'Puedo leer hiragana.', register: 'estándar' },
      { jp: '日本語が 少し 話せます。', furigana: 'にほんご（日本語）が すこ（少）し はな（話）せます。', romaji: 'nihongo ga sukoshi hanasemasu', es: 'Puedo hablar un poco de japonés.', register: 'estándar' },
      { jp: 'ここで セーブ できます。', furigana: 'ここで セーブ できます。', romaji: 'koko de seebu dekimasu', es: 'Aquí puedes guardar partida.', register: 'estándar' }
    ],
    vocab: [
      { id: 'w36-dekiru', jp: 'できる', reading: 'できる', es: 'poder hacer / ser capaz', example: '料理が できます。', week: 36, level: 'N5' },
      { id: 'w36-yomeru', jp: '読める', reading: 'よめる', es: 'poder leer', example: '漢字が 読めます。', week: 36, level: 'N4' },
      { id: 'w36-hanaseru', jp: '話せる', reading: 'はなせる', es: 'poder hablar', example: '英語が 話せます。', week: 36, level: 'N4' }
    ],
    grammarNote: 'Con verbos en potencial, el objeto suele marcarse con 「が」 en vez de 「を」.',
    exercises: [
      { type: 'choice', prompt: '¿Cuál es el potencial de 「書く」 (escribir)?', options: ['書ける', '書かれる', '書きる'], answer: 0, explanation: 'Grupo 1: う → える (書く → 書ける).' },
      { type: 'choice', prompt: '¿Cuál es el potencial estándar de 「する」?', options: ['しれる', 'できる', 'される'], answer: 1, explanation: 'する → できる.' },
      { type: 'input', prompt: 'Escribe "puedo leer" en forma diccionario (yomeru):', answer: '読める', explanation: '読む → 読める.' }
    ],
    reading: { jp: '一年前は何も 読めませんでした。でも、今は 少し マンガが 読めます。', furigana: 'いちねんまえ（一年前）は なに（何）も よ（読）めませんでした。でも、いま（今）は すこ（少）し マンガが よ（読）めます。', es: 'Hace un año no podía leer nada. Pero ahora puedo leer un poco de manga.', question: '¿Qué puede hacer ahora?', options: ['Hablar fluido', 'Leer un poco de manga', 'Escribir novelas'], answer: 1 },
    listening: { jp: '日本語が 話せますか。— はい、少し 話せます。', romaji: 'nihongo ga hanasemasu ka. — hai, sukoshi hanasemasu.', es: '¿Puedes hablar japonés? — Sí, un poco.', tip: 'Fíjate en la partícula が.' },
    summary: ['Formas el potencial en los 3 grupos.', 'Usas が para marcar lo que puedes hacer.', 'Identificas できる y la variante casual sin ら.'],
    quiz: [
      { prompt: '¿Qué significa 「泳げます」?', category: 'Vocabulario', options: ['Quiero nadar', 'Puedo nadar', 'Nadé'], answer: 1, explanation: '泳ぐ → 泳げる (poder nadar).' },
      { prompt: '¿Qué partícula es más natural en 「漢字（　）書けます」?', category: 'Gramática', options: ['を', 'が', 'に'], answer: 1, explanation: 'Con potencial se prefiere が.' },
      { prompt: '¿Qué es 「見れる」 frente a 「見られる」?', category: 'Gramática', options: ['Un error grave', 'Variante coloquial muy común (ら抜き)', 'Tiempo pasado'], answer: 1, explanation: 'En conversación casual se suele omitir ら.' }
    ]
  },
  {
    week: 37, stage: 3,
    title: 'Condicionales と, ば y たら',
    expectedOutcome: 'Expresar condiciones según contexto.',
    objectives: ['Usar 〜と para consecuencias automáticas o naturales ("si giras aquí, está la estación").', 'Usar 〜たら (forma た + ら) como condicional versátil para eventos concretos.', 'Reconocer 〜ば para condiciones generales o hipotéticas.'],
    explanation: 'El japonés tiene varios "si" condicionales. 「〜と」 (forma dicc. + と) indica un resultado inevitable o automático (máquinas, direcciones, leyes naturales). 「〜たら」 (forma た + ら) es el más versátil: sirve para "cuando pase X" o "si pasa X". 「〜ば」 expresa condiciones generales ("si estudias, entiendes").',
    examples: [
      { jp: 'この ボタンを おすと、ドアが あきます。', furigana: 'この ボタンを おすと、ドアが あきます。', romaji: 'kono botan o osu to, doa ga akimasu', es: 'Si presionas este botón, se abre la puerta.', register: 'estándar' },
      { jp: 'あした 雨が 降ったら、家に います。', furigana: 'あした あめ（雨）が ふ（降）ったら、いえ（家）に います。', romaji: 'ashita ame ga futtara, ie ni imasu', es: 'Si mañana llueve, me quedo en casa.', register: 'estándar' },
      { jp: '時間が あれば、アニメを 見ます。', furigana: 'じかん（時間）が あれば、アニメを み（見）ます。', romaji: 'jikan ga areba, anime o mimasu', es: 'Si tengo tiempo, veo anime.', register: 'estándar' }
    ],
    vocab: [
      { id: 'w37-moshimo', jp: 'もし', reading: 'もし', es: 'si (hipotético, refuerzo)', example: 'もし 時間があったら、来てください。', week: 37, level: 'N4' },
      { id: 'w37-osu', jp: '押す', reading: 'おす', es: 'presionar / empujar', example: 'ボタンを 押すと 始まります。', week: 37, level: 'N4' },
      { id: 'w37-wakaru', jp: '分かる', reading: 'わかる', es: 'entender', example: '聞けば 分かります。', week: 37, level: 'N5' }
    ],
    grammarNote: 'Con 「〜と」 NO puedes poner una petición o deseo en la segunda parte; usa 「〜たら」 para "si llegas, llámame".',
    exercises: [
      { type: 'choice', prompt: '¿Cuál condicional es más natural para "si tienes tiempo, ven por favor"?', options: ['あると', 'あったら', 'あれば'], answer: 1, explanation: 'Con peticiones al final se usa 〜たら.' },
      { type: 'choice', prompt: 'Para instrucciones de botones o mapas, ¿cuál se usa mucho?', options: ['〜と', '〜たり', '〜たい'], answer: 0, explanation: '〜と expresa consecuencia automática.' },
      { type: 'input', prompt: 'Forma 〜たら de 「食べる」:', answer: '食べたら', explanation: '食べた + ら = 食べたら.' }
    ],
    reading: { jp: '駅を 出たら、右へ まがって ください。まっすぐ 行くと、本屋が あります。', furigana: 'えき（駅）を で（出）たら、みぎ（右）へ まがって ください。まっすぐ い（行）くと、ほんや（本屋）が あります。', es: 'Cuando salgas de la estación, gira a la derecha. Si vas recto, hay una librería.', question: '¿Qué hay si vas recto?', options: ['Un café', 'Una librería', 'Un hospital'], answer: 1 },
    listening: { jp: 'ボタンを押すと、始まります。', romaji: 'botan o osu to, hajimarimasu.', es: 'Si presionas el botón, empieza.', tip: 'Muy común en menús de videojuegos.' },
    summary: ['Usas 〜と para resultados automáticos.', 'Usas 〜たら como condicional multiuso.', 'Reconoces 〜ば en hipótesis generales.'],
    quiz: [
      { prompt: '¿Cómo se forma 〜たら?', category: 'Gramática', options: ['Forma ます + ら', 'Forma た + ら', 'Forma ない + ら'], answer: 1, explanation: 'Forma た + ら.' },
      { prompt: '¿Qué significa 「押す」?', category: 'Vocabulario', options: ['tirar', 'presionar / empujar', 'cerrar'], answer: 1, explanation: '押す (おす) = presionar.' },
      { prompt: '¿Cuál es correcto con 「ください」 al final?', category: 'Gramática', options: ['着くと 電話して ください', '着いたら 電話して ください', '着けば 電話して ください'], answer: 1, explanation: '〜たら admite peticiones después.' }
    ]
  },
  {
    week: 38, stage: 3,
    title: 'Oraciones subordinadas',
    expectedOutcome: 'Modificar sustantivos con cláusulas.',
    objectives: ['Colocar frases enteras delante de un sustantivo para describirlo.', 'Usar forma diccionario, ない o た (nunca ます/です) antes del sustantivo.', 'Comprender frases largas de manga o novelas identificando el sustantivo núcleo.'],
    explanation: 'En español decimos "el libro que leí ayer" (sustantivo + "que" + verbo). En japonés NO existe "que": toda la descripción va ANTES del sustantivo en forma informal: 「きのう 読んだ 本」 (el ayer-leído libro). Esta estructura es clave para leer textos reales.',
    examples: [
      { jp: 'これは きのう 買った マンガ です。', furigana: 'これは きのう か（買）った マンガ です。', romaji: 'kore wa kinou katta manga desu', es: 'Este es el manga que compré ayer.', register: 'estándar' },
      { jp: '日本語を 勉強して いる 友達', furigana: 'にほんご（日本語）を べんきょう（勉強）して いる ともだち（友達）', romaji: 'nihongo o benkyou shite iru tomodachi', es: 'Un amigo que está estudiando japonés', register: 'estándar' },
      { jp: 'メガネを かけている 人', furigana: 'メガネを かけている ひと（人）', romaji: 'megane o kakete iru hito', es: 'La persona que lleva gafas', register: 'estándar' }
    ],
    vocab: [
      { id: 'w38-megane', jp: 'メガネ', reading: 'めがね', es: 'gafas / lentes', example: 'メガネを かけています。', week: 38, level: 'N5' },
      { id: 'w38-tsukuru', jp: '作る', reading: 'つくる', es: 'hacer / preparar / fabricar', example: '母が 作った 料理。', week: 38, level: 'N5' },
      { id: 'w38-shiru', jp: '知る', reading: 'しる', es: 'saber / conocer', example: 'わたしが 知っている 店。', week: 38, level: 'N5' }
    ],
    grammarNote: 'Dentro de una cláusula subordinada que modifica a un sustantivo, el sujeto lleva 「が」 o 「の」, nunca 「は」.',
    exercises: [
      { type: 'choice', prompt: '¿Cómo se dice "la comida que hizo mi madre"?', options: ['料理を 母が 作った', '母が 作った 料理', '母が 作りました 料理'], answer: 1, explanation: 'Cláusula en forma informal (作った) + sustantivo (料理).' },
      { type: 'choice', prompt: '¿Qué forma NO puede ir justo antes de un sustantivo?', options: ['Forma た', 'Forma ます', 'Forma diccionario'], answer: 1, explanation: 'Antes de un sustantivo se usa forma informal.' },
      { type: 'input', prompt: 'Ordena: "el libro que leo hoy" → きょう （　） 本 (usa 読む):', answer: '読む', explanation: 'きょう 読む 本.' }
    ],
    reading: { jp: 'あそこで コーヒーを 飲んでいる 人は わたしの 先生です。', furigana: 'あそこで コーヒーを の（飲）んでいる ひと（人）は わたしの せんせい（先生）です。', es: 'La persona que está bebiendo café allá es mi profesor.', question: '¿Qué está haciendo el profesor?', options: ['Leyendo un libro', 'Bebiendo café', 'Hablando por teléfono'], answer: 1 },
    listening: { jp: 'きのう 買った 本を 読んで います。', romaji: 'kinou katta hon o yonde imasu.', es: 'Estoy leyendo el libro que compré ayer.', tip: 'Identifica el núcleo 「本」 después de 「買った」.' },
    summary: ['Modificas sustantivos con cláusulas delante.', 'Usas forma informal dentro de la cláusula.', 'Lees oraciones compuestas con mayor claridad.'],
    quiz: [
      { prompt: '¿Qué significa 「わたしが 住んでいる まち」?', category: 'Lectura', options: ['La ciudad donde vivo', 'Mi ciudad favorita', 'La ciudad a la que iré'], answer: 0, explanation: '住んでいる = vivo (estado).' },
      { prompt: '¿Cuál es correcta?', category: 'Gramática', options: ['日本へ 行きました 人', '日本へ 行った 人', '日本へ 行きます 人'], answer: 1, explanation: 'Siempre forma informal antes del sustantivo.' },
      { prompt: '¿Qué significa 「作る」?', category: 'Vocabulario', options: ['romper', 'hacer / preparar', 'vender'], answer: 1, explanation: '作る (つくる) = hacer/preparar.' }
    ]
  },
  {
    week: 39, stage: 3,
    title: 'Conectores y causa',
    expectedOutcome: 'Explicar razones, contrastes y secuencias.',
    objectives: ['Explicar causas con 〜から (subjetivo/directo) y 〜ので (suave/objetivo).', 'Expresar contraste con 〜が y 〜けど.', 'Usar conectores de discurso (だから, でも, しかし, それから).'],
    explanation: 'Para conectar ideas: 「〜から」 indica razón ("porque..."). 「〜ので」 también indica causa, pero suena más suave y cortés. Para contraste ("pero"): 「〜が」 (formal/escrito) y 「〜けど」 (conversacional). Al inicio de frase: 「だから」 (por eso), 「でも」 (pero), 「それから」 (además/luego).',
    examples: [
      { jp: '雨が 降っているから、出かけません。', furigana: 'あめ（雨）が ふ（降）っているから、で（出）かけません。', romaji: 'ame ga futte iru kara, dekakemasen', es: 'Como está lloviendo, no salgo.', register: 'estándar' },
      { jp: '日本語は むずかしいですが、おもしろいです。', furigana: 'にほんご（日本語）は むずかしいですが、おもしろいです。', romaji: 'nihongo wa muzukashii desu ga, omoshiroi desu', es: 'El japonés es difícil, pero interesante.', register: 'estándar' },
      { jp: 'ちょっと 用事が あるので、お先に 失礼します。', furigana: 'ちょっと ようじ（用事）が あるので、おさき（先）に しつれい（失礼）します。', romaji: 'chotto youji ga aru node, osaki ni shitsurei shimasu', es: 'Como tengo un asunto, me retiro primero.', register: 'estándar' }
    ],
    vocab: [
      { id: 'w39-dakara', jp: 'だから', reading: 'だから', es: 'por eso / así que', example: '時間が ない。だから 急ぐ。', week: 39, level: 'N5' },
      { id: 'w39-demo', jp: 'でも', reading: 'でも', es: 'pero (inicio de frase)', example: '高いです。でも 買います。', week: 39, level: 'N5' },
      { id: 'w39-sorekara', jp: 'それから', reading: 'それから', es: 'después / además', example: '勉強しました。それから 寝ました。', week: 39, level: 'N5' }
    ],
    grammarNote: 'Antes de 「ので」, un sustantivo o adjetivo な lleva 「な」: 「雨なので」 (como llueve), 「すきなので」.',
    exercises: [
      { type: 'choice', prompt: '¿Cuál conector suena más suave al dar una excusa en el trabajo?', options: ['〜から', '〜ので', '〜だから'], answer: 1, explanation: '〜ので suaviza la explicación.' },
      { type: 'choice', prompt: 'Completa: 漢字は むずかしい（　）、楽しいです。', options: ['から', 'けど', 'ので'], answer: 1, explanation: 'けど expresa contraste ("pero").' },
      { type: 'input', prompt: 'Escribe "por eso" (dakara) en hiragana:', answer: 'だから', explanation: 'だから.' }
    ],
    reading: { jp: 'きょうは テストが あります。だから、きのう たくさん 勉強しました。でも、少し ねむいです。', furigana: 'きょうは テストが あります。だから、きのう たくさん べんきょう（勉強）しました。でも、すこ（少）し ねむいです。', es: 'Hoy hay examen. Por eso ayer estudié mucho. Pero tengo un poco de sueño.', question: '¿Por qué estudió mucho ayer?', options: ['Porque quería dormir', 'Porque hoy hay examen', 'Porque no tenía nada que hacer'], answer: 1 },
    listening: { jp: 'むずかしいですが、おもしろいです。', romaji: 'muzukashii desu ga, omoshiroi desu.', es: 'Es difícil, pero interesante.', tip: 'が une ambas ideas sin cortar bruscamente.' },
    summary: ['Explicas razones con 〜から y 〜ので.', 'Expresas contrastes con 〜が y 〜けど.', 'Usas だから, でも y それから.'],
    quiz: [
      { prompt: '¿Qué va antes de 「ので」 con un sustantivo?', category: 'Gramática', options: ['だ', 'な', 'の'], answer: 1, explanation: 'Sustantivo + な + ので (日曜なので).' },
      { prompt: '¿Qué significa 「それから」?', category: 'Vocabulario', options: ['por eso', 'después / además', 'sin embargo'], answer: 1, explanation: 'それから = después / y además.' },
      { prompt: '¿Qué expresa 「〜けど」?', category: 'Gramática', options: ['Causa', 'Contraste', 'Condición'], answer: 1, explanation: 'Equivale a "pero" en conversación.' }
    ]
  }
];
