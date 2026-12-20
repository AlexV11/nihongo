// Semanas 14 a 26 (Etapa 2 y transición a Etapa 3)

export const CURRICULUM_PART2 = [
  {
    week: 14, stage: 2,
    title: 'Presentarse: A は B です',
    expectedOutcome: 'Presentarse con frases sencillas.',
    objectives: ['Construir oraciones con la estructura A は B です.', 'Usar correctamente la partícula は (tema).', 'Presentar tu nombre, nacionalidad y ocupación.'],
    explanation: 'La estructura básica de identificación es 「A は B です」 (A es B). La partícula は (leída "wa") marca de quién estamos hablando, y です cierra la oración con cortesía estándar. En japonés suele omitirse わたしは cuando ya está claro que hablas de ti.',
    examples: [
      { jp: 'わたしは カルロス です。', furigana: 'わたしは カルロス です。', romaji: 'watashi wa karurosu desu', es: 'Soy Carlos.', register: 'estándar' },
      { jp: 'わたしは 学生 です。', furigana: 'わたしは がくせい（学生） です。', romaji: 'watashi wa gakusei desu', es: 'Soy estudiante.', register: 'estándar' },
      { jp: 'おれは ルフィ だ！', furigana: 'おれは ルフィ だ！', romaji: 'ore wa rufi da', es: '¡Yo soy Luffy! (rudo/anime)', register: 'anime' }
    ],
    vocab: [
      { id: 'w14-watashi', jp: 'わたし', reading: 'わたし', es: 'yo (estándar)', example: 'わたしは メキシコじんです。', week: 14, level: 'N5' },
      { id: 'w14-sensei', jp: '先生', reading: 'せんせい', es: 'profesor / maestro', example: 'たなかさんは 先生です。', week: 14, level: 'N5' },
      { id: 'w14-nihonjin', jp: '日本人', reading: 'にほんじん', es: 'persona japonesa', example: 'さとうさんは 日本人です。', week: 14, level: 'N5' },
      { id: 'w14-yoroshiku', jp: 'よろしくお願いします', reading: 'よろしくおねがいします', es: 'mucho gusto / cuento contigo', example: 'はじめまして。よろしくお願いします。', week: 14, level: 'N5' }
    ],
    grammarNote: 'En anime verás mucho 「おれ」 (yo masculino rudo) y 「だ」 en lugar de 「です」. En la vida real con desconocidos usa 「わたし」 y 「です」.',
    exercises: [
      { type: 'choice', prompt: 'Completa: わたし（　） がくせい です。', options: ['を', 'は', 'の'], answer: 1, explanation: 'は marca el tema ("en cuanto a mí").' },
      { type: 'choice', prompt: '¿Qué sufijo indica nacionalidad?', options: ['〜ご', '〜じん', '〜さん'], answer: 1, explanation: '〜じん (人) indica nacionalidad: 日本人 (japonés).' },
      { type: 'input', prompt: 'Completa la cópula estándar al final: わたしは 学生 （　）。', answer: 'です', explanation: 'です cierra la oración afirmativa estándar.' }
    ],
    reading: { jp: 'はじめまして。わたしは アナ です。スペインじん です。よろしくお願いします。', furigana: 'はじめまして。わたしは アナ です。スペインじん です。よろしくおねがいします。', es: 'Mucho gusto. Soy Ana. Soy española. Encantada.', question: '¿Cuál es la nacionalidad de Ana?', options: ['Mexicana', 'Española', 'Japonesa'], answer: 1 },
    listening: { jp: 'はじめまして。わたしは 学生 です。よろしくお願いします。', romaji: 'hajimemashite. watashi wa gakusei desu. yoroshiku onegaishimasu.', es: 'Mucho gusto. Soy estudiante.', tip: 'La "u" final de です suele sonar muy suave o casi muda ("des").' },
    summary: ['Construyes frases con A は B です.', 'Distingues わたし/です de おれ/だ.', 'Puedes presentarte con cortesía.'],
    quiz: [
      { prompt: '¿Qué significa 「先生」?', category: 'Vocabulario', options: ['estudiante', 'profesor', 'amigo'], answer: 1, explanation: '先生 (せんせい) = profesor.' },
      { prompt: '¿Cuál frase es estándar y cortés?', category: 'Gramática', options: ['おれは がくせい だ', 'わたしは がくせい です', 'ぼくは がくせい だ'], answer: 1, explanation: 'わたし + です es el estándar.' },
      { prompt: '¿Qué marca la partícula は?', category: 'Gramática', options: ['El tema de la oración', 'El lugar', 'El objeto directo'], answer: 0, explanation: 'は marca el tópico o tema.' }
    ]
  },
  {
    week: 15, stage: 2,
    title: 'Partícula の y posesión',
    expectedOutcome: 'Expresar pertenencia y relación.',
    objectives: ['Conectar dos sustantivos con A の B.', 'Entender que el orden es inverso al español (dueño primero, objeto después).', 'Usar の para origen, pertenencia y descripción.'],
    explanation: 'La partícula の conecta dos sustantivos: 「A の B」 significa "B de A". Por ejemplo, 「わたしの ほん」 es "mi libro" (literalmente: libro de mí). El elemento principal siempre va al final.',
    examples: [
      { jp: 'わたしの 本 です。', furigana: 'わたしの ほん（本） です。', romaji: 'watashi no hon desu', es: 'Es mi libro.', register: 'estándar' },
      { jp: '日本語の 先生', furigana: 'にほんご（日本語）の せんせい（先生）', romaji: 'nihongo no sensei', es: 'Profesor de japonés', register: 'estándar' },
      { jp: 'ともだちの ゲーム', furigana: 'ともだちの ゲーム', romaji: 'tomodachi no geemu', es: 'El videojuego de mi amigo', register: 'estándar' }
    ],
    vocab: [
      { id: 'w15-kaban', jp: 'かばん', reading: 'かばん', es: 'bolso / mochila', example: 'わたしの かばんです。', week: 15, level: 'N5' },
      { id: 'w15-kagi', jp: 'かぎ', reading: 'かぎ', es: 'llave', example: 'いえの かぎ。', week: 15, level: 'N5' },
      { id: 'w15-daigaku', jp: '大学', reading: 'だいがく', es: 'universidad', example: 'とうきょうの 大学。', week: 15, level: 'N5' }
    ],
    grammarNote: 'Nunca pongas の entre un adjetivo い y un sustantivo. Solo conecta sustantivos.',
    exercises: [
      { type: 'choice', prompt: '¿Cómo se dice "la llave de la casa"?', options: ['かぎの いえ', 'いえの かぎ', 'いえは かぎ'], answer: 1, explanation: 'Dueño/contexto primero (いえ) + の + objeto (かぎ).' },
      { type: 'choice', prompt: '¿Qué significa 「わたしの ともだち」?', options: ['Mi amigo', 'Yo soy amigo', 'El amigo es mío'], answer: 0, explanation: 'わたし + の + ともだち = mi amigo.' },
      { type: 'input', prompt: 'Traduce al japonés: "libro de japonés" (usa にほんご y ほん):', answer: 'にほんごのほん', explanation: 'にほんご の ほん.' }
    ],
    reading: { jp: 'これは 先生の かばん です。わたしの かばんじゃ ありません。', furigana: 'これは せんせい（先生）の かばん です。わたしの かばんじゃ ありません。', es: 'Esta es la mochila del profesor. No es mi mochila.', question: '¿De quién es la mochila?', options: ['Mía', 'Del profesor', 'De un amigo'], answer: 1 },
    listening: { jp: 'わたしの ほん。日本語の 先生。', romaji: 'watashi no hon. nihongo no sensei.', es: 'Mi libro. Profesor de japonés.', tip: 'の une ambas palabras sin pausa brusca.' },
    summary: ['Conectas sustantivos con A の B.', 'Pones el sustantivo principal al final.', 'Expresas posesión y categoría.'],
    quiz: [
      { prompt: '¿Qué significa 「ともだちの いえ」?', category: 'Lectura', options: ['La casa de mi amigo', 'El amigo de la casa', 'Mi casa'], answer: 0, explanation: 'ともだち (amigo) + の + いえ (casa).' },
      { prompt: '¿Qué partícula expresa posesión?', category: 'Gramática', options: ['は', 'の', 'も'], answer: 1, explanation: 'の conecta sustantivos en relación de posesión.' },
      { prompt: '¿Qué significa 「大学」?', category: 'Vocabulario', options: ['escuela primaria', 'universidad', 'biblioteca'], answer: 1, explanation: '大学 (だいがく) = universidad.' }
    ]
  },
  {
    week: 16, stage: 2,
    title: 'Partículas は, も y preguntas',
    expectedOutcome: 'Construir preguntas y respuestas.',
    objectives: ['Formar preguntas sí/no añadiendo か al final.', 'Usar la partícula も ("también") en lugar de は.', 'Negar sustantivos con じゃ ありません / では ありません.'],
    explanation: 'En japonés no necesitas signos de interrogación ni cambiar el orden para preguntar: basta añadir 「か」 al final de una oración con です. Para decir "también", sustituyes は por 「も」. Para negar, usas 「じゃ ありません」 (conversación) o 「では ありません」 (formal).',
    examples: [
      { jp: 'あなたは 学生 ですか。', furigana: 'あなたは がくせい（学生） ですか。', romaji: 'anata wa gakusei desu ka', es: '¿Eres estudiante?', register: 'estándar' },
      { jp: 'はい、そうです。わたしも 学生 です。', furigana: 'はい、そうです。わたしも がくせい（学生） です。', romaji: 'hai, sou desu. watashi mo gakusei desu', es: 'Sí, así es. Yo también soy estudiante.', register: 'estándar' },
      { jp: 'いいえ、学生じゃ ありません。', furigana: 'いいえ、がくせい（学生）じゃ ありません。', romaji: 'iie, gakusei ja arimasen', es: 'No, no soy estudiante.', register: 'estándar' }
    ],
    vocab: [
      { id: 'w16-hai', jp: 'はい', reading: 'はい', es: 'sí', example: 'はい、そうです。', week: 16, level: 'N5' },
      { id: 'w16-iie', jp: 'いいえ', reading: 'いいえ', es: 'no', example: 'いいえ、ちがいます。', week: 16, level: 'N5' },
      { id: 'w16-kaishain', jp: '会社員', reading: 'かいしゃいん', es: 'empleado de empresa', example: 'わたしは 会社員です。', week: 16, level: 'N5' }
    ],
    grammarNote: 'Evita abusar de 「あなた」 (tú/usted); en japonés es más natural llamar a la persona por su nombre + さん.',
    exercises: [
      { type: 'choice', prompt: '¿Qué partícula convierte una frase en pregunta?', options: ['も', 'か', 'の'], answer: 1, explanation: 'か al final marca interrogación.' },
      { type: 'choice', prompt: 'Cómo dices "Yo también soy empleado":', options: ['わたしはも 会社員です', 'わたしも 会社員です', 'わたしを 会社員です'], answer: 1, explanation: 'も reemplaza a は, nunca van juntas.' },
      { type: 'input', prompt: 'Completa la negación: わたしは 先生 （　） ありません。', answer: 'じゃ', explanation: 'じゃ ありません (o では ありません).' }
    ],
    reading: { jp: 'たなかさんは 会社員ですか。— いいえ、会社員じゃ ありません。先生です。', furigana: 'たなかさんは かいしゃいん（会社員）ですか。— いいえ、かいしゃいん（会社員）じゃ ありません。せんせい（先生）です。', es: '¿Tanaka es empleado? — No, no es empleado. Es profesor.', question: '¿A qué se dedica Tanaka?', options: ['Es estudiante', 'Es empleado', 'Es profesor'], answer: 2 },
    listening: { jp: 'あなたは 学生ですか。— はい、そうです。', romaji: 'anata wa gakusei desu ka. — hai, sou desu.', es: '¿Eres estudiante? — Sí.', tip: 'La entonación sube ligeramente en か.' },
    summary: ['Haces preguntas con 〜ですか.', 'Usas も en lugar de は.', 'Niegas con じゃ ありません.'],
    quiz: [
      { prompt: '¿Qué significa 「はい、そうです」?', category: 'Vocabulario', options: ['No, gracias', 'Sí, así es', 'Mucho gusto'], answer: 1, explanation: 'そうです = así es.' },
      { prompt: '¿Es correcto decir 「わたしはも」?', category: 'Gramática', options: ['Sí', 'No, も sustituye a は', 'Solo en pasado'], answer: 1, explanation: 'も reemplaza directamente a は.' },
      { prompt: '¿Qué significa 「会社員」?', category: 'Vocabulario', options: ['empleado de empresa', 'médico', 'profesor'], answer: 0, explanation: '会社員 (かいしゃいん).' }
    ]
  },
  {
    week: 17, stage: 2,
    title: 'Números, edad y horas',
    expectedOutcome: 'Dar datos y expresar horarios.',
    objectives: ['Contar del 1 al 100 en japonés.', 'Decir la edad con 〜さい y la hora con 〜じ / 〜ふん.', 'Memorizar las lecturas irregulares de horas (よじ, しちじ, くじ).'],
    explanation: 'Los números del 1 al 10 son la base para todo: 1 いち, 2 に, 3 さん, 4 よん/し, 5 ご, 6 ろく, 7 なな/しち, 8 はち, 9 きゅう/く, 10 じゅう. Para horas se añade じ (時): ¡ojo con las 4 (よじ), las 7 (しちじ) y las 9 (くじ)!',
    examples: [
      { jp: 'いま 三時 です。', furigana: 'いま さんじ（三時） です。', romaji: 'ima san-ji desu', es: 'Ahora son las tres.', register: 'estándar' },
      { jp: 'わたしは 二十歳 です。', furigana: 'わたしは はたち（二十歳） です。', romaji: 'watashi wa hatachi desu', es: 'Tengo 20 años.', register: 'estándar' },
      { jp: '七時 半 に おきます。', furigana: 'しちじ（七時） はん（半） に おきます。', romaji: 'shichi-ji han ni okimasu', es: 'Me levanto a las 7:30.', register: 'estándar' }
    ],
    vocab: [
      { id: 'w17-ima', jp: '今', reading: 'いま', es: 'ahora', example: '今 何時ですか。', week: 17, level: 'N5' },
      { id: 'w17-nanji', jp: '何時', reading: 'なんじ', es: 'qué hora', example: '今 何時ですか。', week: 17, level: 'N5' },
      { id: 'w17-han', jp: '半', reading: 'はん', es: 'y media', example: '一時半です。', week: 17, level: 'N5' }
    ],
    grammarNote: '20 años tiene lectura especial: はたち (no にじゅうさい).',
    exercises: [
      { type: 'choice', prompt: '¿Cómo se leen las 4:00?', options: ['よんじ', 'よじ', 'しじ'], answer: 1, explanation: 'Las 4:00 siempre se leen よじ.' },
      { type: 'choice', prompt: '¿Cómo se leen las 9:00?', options: ['きゅうじ', 'くじ', 'ここのじ'], answer: 1, explanation: 'Las 9:00 se leen くじ.' },
      { type: 'input', prompt: 'Escribe en hiragana "ahora" (ima):', answer: 'いま', explanation: '今 se lee いま.' }
    ],
    reading: { jp: 'いま 九時 半 です。', furigana: 'いま くじ（九時） はん（半） です。', es: 'Ahora son las nueve y media.', question: '¿Qué hora es?', options: ['9:00', '9:30', '4:30'], answer: 1 },
    listening: { jp: '一時、二時、三時、四時、五時。', romaji: 'ichi-ji, ni-ji, san-ji, yo-ji, go-ji.', es: 'De la 1 a las 5.', tip: 'Repite よじ y くじ en voz alta para fijarlos.' },
    summary: ['Cuentas del 1 al 100.', 'Dices la hora y media hora (半).', 'Recuerdas las excepciones よじ, しちじ y くじ.'],
    quiz: [
      { prompt: '¿Cómo se dice "20 años"?', category: 'Vocabulario', options: ['にじゅうさい', 'はたち', 'にさい'], answer: 1, explanation: 'はたち es la lectura tradicional obligatoria.' },
      { prompt: '¿Qué significa 「何時ですか」?', category: 'Lectura', options: ['¿Qué día es?', '¿Qué hora es?', '¿Cuántos años tienes?'], answer: 1, explanation: '何時 (なんじ) = qué hora.' },
      { prompt: '¿Cuál hora es irregular?', category: 'Gramática', options: ['さんじ (3:00)', 'しちじ (7:00)', 'ろくじ (6:00)'], answer: 1, explanation: '7:00 usa しちじ.' }
    ]
  },
  {
    week: 18, stage: 2,
    title: 'Demostrativos これ/それ/あれ',
    expectedOutcome: 'Identificar objetos y ubicaciones.',
    objectives: ['Distinguir これ (esto), それ (eso) y あれ (aquello).', 'Usar この/その/あの seguidos de un sustantivo.', 'Indicar lugares con ここ/そこ/あそこ.'],
    explanation: 'El sistema こ-そ-あ-ど organiza el espacio según quién está cerca: こ (cerca del hablante), そ (cerca del oyente), あ (lejos de ambos) y ど (pregunta). これ/それ/あれ van solos; この/その/あの siempre acompañan a un sustantivo.',
    examples: [
      { jp: 'これは 本 です。', furigana: 'これは ほん（本） です。', romaji: 'kore wa hon desu', es: 'Esto es un libro.', register: 'estándar' },
      { jp: 'この 本は おもしろい です。', furigana: 'この ほん（本）は おもしろい です。', romaji: 'kono hon wa omoshiroi desu', es: 'Este libro es interesante.', register: 'estándar' },
      { jp: 'トイレは あそこ です。', furigana: 'トイレは あそこ です。', romaji: 'toire wa asoko desu', es: 'El baño está allá.', register: 'estándar' }
    ],
    vocab: [
      { id: 'w18-kore', jp: 'これ', reading: 'これ', es: 'esto', example: 'これは 何ですか。', week: 18, level: 'N5' },
      { id: 'w18-sore', jp: 'それ', reading: 'それ', es: 'eso', example: 'それは わたしの かぎです。', week: 18, level: 'N5' },
      { id: 'w18-are', jp: 'あれ', reading: 'あれ', es: 'aquello', example: 'あれは ふじさんです。', week: 18, level: 'N5' },
      { id: 'w18-doko', jp: 'どこ', reading: 'どこ', es: 'dónde', example: 'えきは どこですか。', week: 18, level: 'N5' }
    ],
    grammarNote: 'Error típico: decir 「これ 本」. Cuando va un sustantivo después, es obligatorio usar 「この 本」.',
    exercises: [
      { type: 'choice', prompt: 'Completa: （　） マンガは わたしのです。', options: ['これ', 'この', 'ここ'], answer: 1, explanation: 'Delante de un sustantivo (マンガ) se usa この.' },
      { type: 'choice', prompt: '¿Qué palabra significa "¿dónde?"?', options: ['どれ', 'どこ', 'だれ'], answer: 1, explanation: 'どこ = dónde.' },
      { type: 'input', prompt: 'Traduce "esto" (cerca de mí):', answer: 'これ', explanation: 'これ.' }
    ],
    reading: { jp: 'すみません、図書館は どこですか。— あそこです。', furigana: 'すみません、としょかん（図書館）は どこですか。— あそこです。', es: 'Disculpe, ¿dónde está la biblioteca? — Está allá.', question: '¿Dónde está la biblioteca?', options: ['Aquí', 'Ahí contigo', 'Allá (lejos de ambos)'], answer: 2 },
    listening: { jp: 'これ、それ、あれ、どれ。ここ、そこ、あそこ、どこ。', romaji: 'kore, sore, are, dore. koko, soko, asoko, doko.', es: 'Serie ko-so-a-do.', tip: 'Aprende el patrón こ-そ-あ-ど de memoria.' },
    summary: ['Distingues これ/それ/あれ de この/その/あの.', 'Preguntas por lugares con どこ.', 'Ubicas objetos respecto a hablante y oyente.'],
    quiz: [
      { prompt: '¿Cuál es correcto?', category: 'Gramática', options: ['これ かばん', 'この かばん', 'ここ かばん'], answer: 1, explanation: 'この + sustantivo.' },
      { prompt: '¿Qué significa 「それ」?', category: 'Vocabulario', options: ['esto', 'eso (cerca de ti)', 'aquello'], answer: 1, explanation: 'そ indica cercanía al oyente.' },
      { prompt: '¿Qué pregunta 「どれですか」?', category: 'Vocabulario', options: ['¿Dónde es?', '¿Cuál es?', '¿Quién es?'], answer: 1, explanation: 'どれ = cuál.' }
    ]
  },
  {
    week: 19, stage: 2,
    title: 'Adjetivos い y な',
    expectedOutcome: 'Describir personas y objetos.',
    objectives: ['Distinguir los dos grupos de adjetivos: い y な.', 'Usar な al colocar un adjetivo な delante de un sustantivo.', 'Negar ambos tipos de adjetivos en presente estándar.'],
    explanation: 'En japonés hay dos tipos de adjetivos: los adjetivos-い (terminan en い, como おおきい, たかい) y los adjetivos-な (como きれい, しずか, げんき). Delante de un sustantivo, los adjetivos-な necesitan な (きれいな まち). Su negación también cambia: 〜くないです (い) vs 〜じゃ ありません (な).',
    examples: [
      { jp: 'この 部屋は ひろい です。', furigana: 'この へや（部屋）は ひろい です。', romaji: 'kono heya wa hiroi desu', es: 'Esta habitación es amplia.', register: 'estándar' },
      { jp: 'しずかな まち です。', furigana: 'しずかな まち です。', romaji: 'shizuka na machi desu', es: 'Es una ciudad tranquila.', register: 'estándar' },
      { jp: 'あまり おもしろくない です。', furigana: 'あまり おもしろくない です。', romaji: 'amari omoshirokunai desu', es: 'No es muy interesante.', register: 'estándar' }
    ],
    vocab: [
      { id: 'w19-ookii', jp: '大きい', reading: 'おおきい', es: 'grande', example: '大きい いぬ。', week: 19, level: 'N5' },
      { id: 'w19-chiisai', jp: '小さい', reading: 'ちいさい', es: 'pequeño', example: '小さい ねこ。', week: 19, level: 'N5' },
      { id: 'w19-atarashii', jp: '新しい', reading: 'あたらしい', es: 'nuevo', example: '新しい ゲーム。', week: 19, level: 'N5' },
      { id: 'w19-kirei', jp: 'きれい', reading: 'きれい', es: 'bonito / limpio (adj. な)', example: 'きれいな そら。', week: 19, level: 'N5' }
    ],
    grammarNote: '¡Trampa clásica! 「きれい」 (bonito/limpio) y 「ゆうめい」 (famoso) terminan en い, pero son adjetivos な: 「きれいな はな」.',
    exercises: [
      { type: 'choice', prompt: '¿Cómo se dice "una flor bonita"?', options: ['きれい はな', 'きれいな はな', 'きれいくない はな'], answer: 1, explanation: 'きれい es adjetivo な, así que lleva な antes de はな.' },
      { type: 'choice', prompt: '¿Cómo se niega 「おおきい」 (grande)?', options: ['おおきいじゃ ありません', 'おおきくない です', 'おおきない です'], answer: 1, explanation: 'Se quita la い final y se añade くない です.' },
      { type: 'input', prompt: 'Escribe la negación de 「たかい」 (caro/alto) sin です:', answer: 'たかくない', explanation: 'たかい → たかくない.' }
    ],
    reading: { jp: 'わたしの まちは 小さいですが、とても きれいです。', furigana: 'わたしの まちは ちい（小）さいですが、とても きれいです。', es: 'Mi ciudad es pequeña, pero muy bonita.', question: '¿Cómo es la ciudad?', options: ['Grande y ruidosa', 'Pequeña y bonita', 'Nueva y cara'], answer: 1 },
    listening: { jp: '大きい、小さい、新しい、きれい。', romaji: 'ookii, chiisai, atarashii, kirei.', es: 'Grande, pequeño, nuevo, bonito.', tip: 'Pronuncia la doble い al final de おおきい.' },
    summary: ['Distingues adjetivos い y な.', 'Usas な delante de sustantivos.', 'Niegas con くない y じゃありません.'],
    quiz: [
      { prompt: '¿Qué tipo de adjetivo es 「きれい」?', category: 'Gramática', options: ['Adjetivo い', 'Adjetivo な', 'Verbo'], answer: 1, explanation: 'Aunque termina en い, funciona como adjetivo な.' },
      { prompt: '¿Qué significa 「新しい」?', category: 'Vocabulario', options: ['viejo', 'nuevo', 'caro'], answer: 1, explanation: '新しい (あたらしい) = nuevo.' },
      { prompt: '¿Cómo niegas 「しずか」 (tranquilo)?', category: 'Gramática', options: ['しずかくない', 'しずかじゃ ありません', 'しずかない'], answer: 1, explanation: 'Los adjetivos な niegan como sustantivos.' }
    ]
  },
  {
    week: 20, stage: 2,
    title: 'Verbos en ます',
    expectedOutcome: 'Hablar de rutinas y acciones.',
    objectives: ['Usar la forma presente/futuro afirmativa en 〜ます.', 'Comprender que 〜ます cubre tanto presente habitual como futuro.', 'Memorizar verbos básicos de rutina (comer, beber, ir, ver, leer).'],
    explanation: 'La forma 〜ます es la forma verbal estándar y cortés. Sirve tanto para hábitos ("como todos los días") como para futuro ("mañana iré"). El verbo siempre va al final de la oración.',
    examples: [
      { jp: 'まいにち 日本語を 勉強します。', furigana: 'まいにち にほんご（日本語）を べんきょう（勉強）します。', romaji: 'mainichi nihongo o benkyou shimasu', es: 'Estudio japonés todos los días.', register: 'estándar' },
      { jp: 'あした 東京へ 行きます。', furigana: 'あした とうきょう（東京）へ い（行）きます。', romaji: 'ashita toukyou e ikimasu', es: 'Mañana voy a Tokio.', register: 'estándar' },
      { jp: '水を 飲みます。', furigana: 'みず（水）を の（飲）みます。', romaji: 'mizu o nomimasu', es: 'Bebo agua.', register: 'estándar' }
    ],
    vocab: [
      { id: 'w20-tabemasu', jp: '食べます', reading: 'たべます', es: 'comer', example: 'ごはんを 食べます。', week: 20, level: 'N5' },
      { id: 'w20-nomimasu', jp: '飲みます', reading: 'のみます', es: 'beber', example: 'おちゃを 飲みます。', week: 20, level: 'N5' },
      { id: 'w20-ikimasu', jp: '行きます', reading: 'いきます', es: 'ir', example: '学校へ 行きます。', week: 20, level: 'N5' },
      { id: 'w20-mimasu', jp: '見ます', reading: 'みます', es: 'ver / mirar', example: 'アニメを 見ます。', week: 20, level: 'N5' }
    ],
    grammarNote: 'En japonés el verbo siempre cierra la frase (Sujeto - Objeto - Verbo).',
    exercises: [
      { type: 'choice', prompt: '¿Dónde va el verbo en una oración japonesa?', options: ['Al principio', 'Después del sujeto', 'Al final'], answer: 2, explanation: 'El orden básico es SOV (Sujeto-Objeto-Verbo).' },
      { type: 'choice', prompt: '¿Qué significa 「見ます」?', options: ['comer', 'ver / mirar', 'escribir'], answer: 1, explanation: '見ます (みます) = ver/mirar.' },
      { type: 'input', prompt: 'Escribe la lectura en hiragana de 「食べます」:', answer: 'たべます', explanation: 'たべます.' }
    ],
    reading: { jp: 'まいにち 六時に おきます。コーヒーを 飲みます。そのあと 勉強します。', furigana: 'まいにち ろくじ（六時）に おきます。コーヒーを の（飲）みます。そのあと べんきょう（勉強）します。', es: 'Todos los días me levanto a las 6. Tomo café. Después estudio.', question: '¿A qué hora se levanta?', options: ['A las 5', 'A las 6', 'A las 7'], answer: 1 },
    listening: { jp: '食べます、飲みます、行きます、見ます。', romaji: 'tabemasu, nomimasu, ikimasu, mimasu.', es: 'Comer, beber, ir, ver.', tip: 'La u final de ます suena muy suave.' },
    summary: ['Usas la forma estándar 〜ます.', 'Expresas rutinas y planes futuros.', 'Colocas el verbo al final de la frase.'],
    quiz: [
      { prompt: '¿Qué significa 「行きます」?', category: 'Vocabulario', options: ['venir', 'ir', 'volver'], answer: 1, explanation: '行きます (いきます) = ir.' },
      { prompt: '¿Qué tiempo cubre 「食べます」?', category: 'Gramática', options: ['Solo pasado', 'Presente habitual y futuro', 'Solo imperativo'], answer: 1, explanation: '〜ます es no-pasado (presente habitual y futuro).' },
      { prompt: '¿Cómo se lee 「飲みます」?', category: 'Lectura', options: ['よみます', 'のみます', 'みます'], answer: 1, explanation: '飲みます = のみます (beber).' }
    ]
  },
  {
    week: 21, stage: 3,
    title: 'Partículas を, に y へ',
    expectedOutcome: 'Expresar objetos directos y destinos.',
    objectives: ['Usar を para el objeto directo de la acción.', 'Usar に para tiempo puntual y destino.', 'Usar へ para dirección del movimiento.'],
    explanation: 'Las partículas definen la función de cada palabra. 「を」 marca qué recibe la acción (libro, sushi, anime). 「に」 indica destino ("a Tokio") o tiempo exacto ("a las 7"). 「へ」 (leída "e") enfatiza la dirección hacia un lugar.',
    examples: [
      { jp: 'マンガを 読みます。', furigana: 'マンガを よ（読）みます。', romaji: 'manga o yomimasu', es: 'Leo manga.', register: 'estándar' },
      { jp: '七時に 起きます。', furigana: 'しちじ（七時）に おきます。', romaji: 'shichiji ni okimasu', es: 'Me levanto a las 7.', register: 'estándar' },
      { jp: '日本へ 行きます。', furigana: 'にほん（日本）へ い（行）きます。', romaji: 'nihon e ikimasu', es: 'Voy hacia Japón.', register: 'estándar' }
    ],
    vocab: [
      { id: 'w21-yomimasu', jp: '読みます', reading: 'よみます', es: 'leer', example: '本を 読みます。', week: 21, level: 'N5' },
      { id: 'w21-okimasu', jp: '起きます', reading: 'おきます', es: 'levantarse', example: '六時に 起きます。', week: 21, level: 'N5' },
      { id: 'w21-kaerimasu', jp: '帰ります', reading: 'かえります', es: 'volver a casa', example: 'いえへ 帰ります。', week: 21, level: 'N5' }
    ],
    grammarNote: 'Palabras relativas como きょう (hoy) o あした (mañana) NO llevan に.',
    exercises: [
      { type: 'choice', prompt: 'Completa: ジュース（　） 飲みます。', options: ['に', 'を', 'へ'], answer: 1, explanation: 'を marca el objeto directo.' },
      { type: 'choice', prompt: 'Completa: 8時（　） ねます。', options: ['を', 'に', 'は'], answer: 1, explanation: 'に marca horas puntuales.' },
      { type: 'input', prompt: '¿Cómo se pronuncia la partícula 「へ」?', answer: 'e', explanation: 'Se escribe へ pero se pronuncia "e".' }
    ],
    reading: { jp: 'あした 友達と 映画を 見ます。九時に うちへ 帰ります。', furigana: 'あした ともだち（友達）と えいが（映画）を み（見）ます。くじ（九時）に うちへ かえ（帰）ります。', es: 'Mañana veo una película con un amigo. A las 9 vuelvo a casa.', question: '¿A qué hora vuelve a casa?', options: ['A las 8', 'A las 9', 'A las 10'], answer: 1 },
    listening: { jp: 'マンガを 読みます。七時に 起きます。', romaji: 'manga o yomimasu. shichiji ni okimasu.', es: 'Leo manga. Me levanto a las 7.', tip: 'Distingue を (o) de に (ni).' },
    summary: ['Marcas objeto directo con を.', 'Marcas hora exacta y destino con に.', 'Usas へ para dirección.'],
    quiz: [
      { prompt: '¿Cuál frase es correcta?', category: 'Gramática', options: ['あしたに 行きます', 'あした 行きます', 'あしたを 行きます'], answer: 1, explanation: 'あした no lleva に.' },
      { prompt: '¿Qué significa 「帰ります」?', category: 'Vocabulario', options: ['salir', 'volver a casa', 'dormir'], answer: 1, explanation: '帰ります (かえります) = regresar.' },
      { prompt: '¿Qué partícula va después de 「パン」 en "como pan"?', category: 'Gramática', options: ['に', 'を', 'へ'], answer: 1, explanation: 'パンを 食べます.' }
    ]
  },
  {
    week: 22, stage: 3,
    title: 'Partículas で, と, から y まで',
    expectedOutcome: 'Explicar lugar, compañía, origen y límite.',
    objectives: ['Usar で para el lugar donde ocurre una acción y para medios/herramientas.', 'Usar と para "con" (compañía) y "y" (entre sustantivos).', 'Usar から ("desde") y まで ("hasta").'],
    explanation: '「で」 indica dónde ocurre una acción activa ("estudio en la biblioteca") o con qué medio ("voy en tren", "escribo con lápiz"). 「と」 conecta sustantivos o indica compañía. 「から〜まで」 marca inicio y fin en tiempo o espacio.',
    examples: [
      { jp: '図書館で 勉強します。', furigana: 'としょかん（図書館）で べんきょう（勉強）します。', romaji: 'toshokan de benkyou shimasu', es: 'Estudio en la biblioteca.', register: 'estándar' },
      { jp: '友達と 日本へ 行きます。', furigana: 'ともだち（友達）と にほん（日本）へ い（行）きます。', romaji: 'tomodachi to nihon e ikimasu', es: 'Voy a Japón con un amigo.', register: 'estándar' },
      { jp: '九時から 五時まで 働きます。', furigana: 'くじ（九時）から ごじ（五時）まで はたら（働）きます。', romaji: 'kuji kara goji made hatarakimasu', es: 'Trabajo de 9 a 5.', register: 'estándar' }
    ],
    vocab: [
      { id: 'w22-toshokan', jp: '図書館', reading: 'としょかん', es: 'biblioteca', example: '図書館で 本を 読みます。', week: 22, level: 'N5' },
      { id: 'w22-hatarakimasu', jp: '働きます', reading: 'はたらきます', es: 'trabajar', example: 'かいしゃで 働きます。', week: 22, level: 'N5' },
      { id: 'w22-densha', jp: '電車', reading: 'でんしゃ', es: 'tren', example: '電車で 行きます。', week: 22, level: 'N5' }
    ],
    grammarNote: 'No confundas に (existencia estática o destino) con で (lugar donde se realiza una acción).',
    exercises: [
      { type: 'choice', prompt: 'Completa: 電車（　） 学校へ 行きます。', options: ['に', 'で', 'を'], answer: 1, explanation: 'で indica el medio de transporte.' },
      { type: 'choice', prompt: '¿Qué significa 「から」?', options: ['hasta', 'desde', 'con'], answer: 1, explanation: 'から = desde; まで = hasta.' },
      { type: 'input', prompt: 'Completa: ともだち（　） 話します (hablo con mi amigo):', answer: 'と', explanation: 'と marca compañía.' }
    ],
    reading: { jp: '月曜日から 金曜日まで 働きます。土曜日に 図書館で 日本語を 勉強します。', furigana: 'げつようび（月曜日）から きんようび（金曜日）まで はたら（働）きます。どようび（土曜日）に としょかん（図書館）で にほんご（日本語）を べんきょう（勉強）します。', es: 'Trabajo de lunes a viernes. El sábado estudio japonés en la biblioteca.', question: '¿Dónde estudia el sábado?', options: ['En casa', 'En la biblioteca', 'En el trabajo'], answer: 1 },
    listening: { jp: '九時から 五時まで 働きます。', romaji: 'kuji kara goji made hatarakimasu.', es: 'Trabajo de 9 a 5.', tip: 'Escucha cómo から y まで delimitan el horario.' },
    summary: ['Usas で para lugar de acción y medio.', 'Usas と para compañía.', 'Combinas から y まで para rangos.'],
    quiz: [
      { prompt: '¿Qué partícula va en "como en el restaurante"?', category: 'Gramática', options: ['に', 'で', 'へ'], answer: 1, explanation: 'Comer es una acción → レストランで 食べます.' },
      { prompt: '¿Qué significa 「まで」?', category: 'Vocabulario', options: ['desde', 'hasta', 'entre'], answer: 1, explanation: 'まで = hasta.' },
      { prompt: '¿Cómo dices "con lápiz"?', category: 'Gramática', options: ['えんぴつを', 'えんぴつで', 'えんぴつに'], answer: 1, explanation: 'で indica herramienta o instrumento.' }
    ]
  },
  {
    week: 23, stage: 3,
    title: 'Pasado y negación formal',
    expectedOutcome: 'Hablar de acciones pasadas y negadas.',
    objectives: ['Conjugar verbos en las 4 formas de ます: 〜ます, 〜ません, 〜ました, 〜ませんでした.', 'Hablar de lo que hiciste ayer o la semana pasada.', 'Negar acciones en presente y pasado.'],
    explanation: 'La conjugación formal en japonés es totalmente regular una vez tienes la raíz de ます: Presente afirmativo 〜ます, Presente negativo 〜ません, Pasado afirmativo 〜ました, Pasado negativo 〜ませんでした.',
    examples: [
      { jp: 'きのう 映画を 見ました。', furigana: 'きのう えいが（映画）を み（見）ました。', romaji: 'kinou eiga o mimashita', es: 'Ayer vi una película.', register: 'estándar' },
      { jp: '朝ごはんを 食べませんでした。', furigana: 'あさ（朝）ごはんを た（食）べませんでした。', romaji: 'asagohan o tabemasen deshita', es: 'No desayuné.', register: 'estándar' },
      { jp: 'きょうは 勉強しません。', furigana: 'きょうは べんきょう（勉強）しません。', romaji: 'kyou wa benkyou shimasen', es: 'Hoy no estudio.', register: 'estándar' }
    ],
    vocab: [
      { id: 'w23-kinou', jp: '昨日', reading: 'きのう', es: 'ayer', example: '昨日 どこへ 行きましたか。', week: 23, level: 'N5' },
      { id: 'w23-eiga', jp: '映画', reading: 'えいが', es: 'película', example: '映画を 見ました。', week: 23, level: 'N5' },
      { id: 'w23-kaimasu', jp: '買います', reading: 'かいます', es: 'comprar', example: '本を 買いました。', week: 23, level: 'N5' }
    ],
    grammarNote: 'La negación pasada siempre se forma añadiendo 「でした」 después de 「ません」.',
    exercises: [
      { type: 'choice', prompt: '¿Cómo se dice "no comí" en estilo estándar?', options: ['食べません', '食べました', '食べませんでした'], answer: 2, explanation: 'Pasado negativo = 〜ませんでした.' },
      { type: 'choice', prompt: '¿Qué significa 「買いました」?', options: ['Compro', 'Compré', 'No compré'], answer: 1, explanation: '〜ました indica pasado afirmativo.' },
      { type: 'input', prompt: 'Convierte 「行きます」 a pasado afirmativo:', answer: '行きました', explanation: 'Cambia ます por ました.' }
    ],
    reading: { jp: '昨日、新しい マンガを 買いました。でも、まだ 読みませんでした。', furigana: 'きのう（昨日）、あたら（新）しい マンガを か（買）いました。でも、まだ よ（読）みませんでした。', es: 'Ayer compré un manga nuevo. Pero todavía no lo leí.', question: '¿Ya leyó el manga?', options: ['Sí, anoche', 'Todavía no', 'Lo perdió'], answer: 1 },
    listening: { jp: '見ます、見ません、見ました、見ませんでした。', romaji: 'mimasu, mimasen, mimashita, mimasen deshita.', es: 'Las 4 formas de ます.', tip: 'Practica las 4 formas con cada verbo nuevo.' },
    summary: ['Dominas 〜ます, 〜ません, 〜ました y 〜ませんでした.', 'Hablas de acciones pasadas.', 'Niegas en presente y pasado.'],
    quiz: [
      { prompt: '¿Cuál es el pasado negativo de 「飲みます」?', category: 'Gramática', options: ['飲みません', '飲みませんでした', '飲みました'], answer: 1, explanation: '飲みませんでした.' },
      { prompt: '¿Qué significa 「昨日」?', category: 'Vocabulario', options: ['hoy', 'mañana', 'ayer'], answer: 2, explanation: '昨日 (きのう) = ayer.' },
      { prompt: '¿Qué partícula acompaña a 「買いました」 para el objeto?', category: 'Gramática', options: ['を', 'に', 'で'], answer: 0, explanation: 'Objeto directo = を.' }
    ]
  },
  {
    week: 24, stage: 3,
    title: 'Existencia: あります/います',
    expectedOutcome: 'Decir dónde están personas y cosas.',
    objectives: ['Diferenciar あります (objetos/plantas/eventos) de います (personas/animales).', 'Usar palabras de ubicación (うえ, した, なか, まえ, うしろ).', 'Formular frases de existencia con に y が.'],
    explanation: 'En japonés hay dos verbos para "haber / estar": 「あります」 para seres inanimados (libros, mesas, tiempo) e 「います」 para seres animados que se mueven por sí mismos (personas, gatos, perros). El lugar donde están lleva la partícula 「に」 y lo que existe lleva 「が」.',
    examples: [
      { jp: 'つくえの 上に 本が あります。', furigana: 'つくえの うえ（上）に ほん（本）が あります。', romaji: 'tsukue no ue ni hon ga arimasu', es: 'Hay un libro sobre el escritorio.', register: 'estándar' },
      { jp: 'へやに ねこが います。', furigana: 'へやに ねこが います。', romaji: 'heya ni neko ga imasu', es: 'Hay un gato en la habitación.', register: 'estándar' },
      { jp: '先生は どこに いますか。', furigana: 'せんせい（先生）は どこに いますか。', romaji: 'sensei wa doko ni imasu ka', es: '¿Dónde está el profesor?', register: 'estándar' }
    ],
    vocab: [
      { id: 'w24-ue', jp: '上', reading: 'うえ', es: 'encima / arriba', example: 'テーブルの 上。', week: 24, level: 'N5' },
      { id: 'w24-shita', jp: '下', reading: 'した', es: 'debajo / abajo', example: 'いすの 下。', week: 24, level: 'N5' },
      { id: 'w24-naka', jp: '中', reading: 'なか', es: 'dentro', example: 'かばんの 中。', week: 24, level: 'N5' },
      { id: 'w24-mae', jp: '前', reading: 'まえ', es: 'delante / antes', example: 'えきの 前。', week: 24, level: 'N5' }
    ],
    grammarNote: 'Las plantas (árboles, flores) usan あります, aunque estén vivas.',
    exercises: [
      { type: 'choice', prompt: 'Completa: いぬが （　）。', options: ['あります', 'います', 'です'], answer: 1, explanation: 'いぬ (perro) es un ser animado → います.' },
      { type: 'choice', prompt: 'Completa: かばんの中に スマホが （　）。', options: ['あります', 'います', 'します'], answer: 0, explanation: 'スマホ (teléfono) es inanimado → あります.' },
      { type: 'input', prompt: 'Escribe "dentro" en hiragana:', answer: 'なか', explanation: '中 (なか).' }
    ],
    reading: { jp: 'つくえの 上に パソコンと ノートが あります。いすの 下に ねこが います。', furigana: 'つくえの うえ（上）に パソコンと ノートが あります。いすの した（下）に ねこが います。', es: 'Sobre el escritorio hay una computadora y un cuaderno. Debajo de la silla hay un gato.', question: '¿Dónde está el gato?', options: ['Sobre el escritorio', 'Debajo de la silla', 'Dentro de la mochila'], answer: 1 },
    listening: { jp: 'へやに ねこが います。つくえの 上に 本が あります。', romaji: 'heya ni neko ga imasu. tsukue no ue ni hon ga arimasu.', es: 'Hay un gato en el cuarto. Hay un libro en el escritorio.', tip: 'Asocia います con vida y movimiento.' },
    summary: ['Distingues あります de います.', 'Usas posiciones (上, 下, 中, 前).', 'Construyes [Lugar] に [Cosa] が あります/います.'],
    quiz: [
      { prompt: '¿Qué verbo usas para un amigo?', category: 'Gramática', options: ['あります', 'います', 'なります'], answer: 1, explanation: 'Personas → います.' },
      { prompt: '¿Qué significa 「いすの 下」?', category: 'Lectura', options: ['Encima de la silla', 'Debajo de la silla', 'Detrás de la silla'], answer: 1, explanation: '下 (した) = debajo.' },
      { prompt: '¿Qué partícula marca el lugar con あります?', category: 'Gramática', options: ['で', 'に', 'を'], answer: 1, explanation: 'Existencia estática siempre usa に.' }
    ]
  },
  {
    week: 25, stage: 3,
    title: 'Contadores básicos',
    expectedOutcome: 'Contar objetos y personas.',
    objectives: ['Usar el contador general つ (ひとつ, ふたつ, みっつ...).', 'Contar personas con 人 (ひとり, ふたり, さんにん...).', 'Usar contadores frecuentes como まい (objetos planos) y ほん (objetos alargados).'],
    explanation: 'En japonés no se dice "dos libros" sino "libro dos-[contador]". El contador general 「〜つ」 sirve para casi cualquier objeto pequeño hasta 10 (ひとつ, ふたつ, みっつ, よっつ, いつつ, むっつ, ななつ, やっつ, ここのつ, とお). Para personas: 1 ひとり, 2 ふたり, 3 さんにん.',
    examples: [
      { jp: 'りんごを 三つ ください。', furigana: 'りんごを みっつ（三つ） ください。', romaji: 'ringo o mittsu kudasai', es: 'Deme tres manzanas, por favor.', register: 'estándar' },
      { jp: '家族は 四人 です。', furigana: 'かぞく（家族）は よにん（四人） です。', romaji: 'kazoku wa yonin desu', es: 'Somos cuatro en mi familia.', register: 'estándar' },
      { jp: 'きっぷを 二枚 買いました。', furigana: 'きっぷを にまい（二枚） か（買）いました。', romaji: 'kippu o nimai kaimashita', es: 'Compré dos boletos.', register: 'estándar' }
    ],
    vocab: [
      { id: 'w25-hitotsu', jp: '一つ', reading: 'ひとつ', es: 'uno (objeto)', example: 'コーヒーを 一つ ください。', week: 25, level: 'N5' },
      { id: 'w25-hitori', jp: '一人', reading: 'ひとり', es: 'una persona / solo', example: '一人で 行きます。', week: 25, level: 'N5' },
      { id: 'w25-futari', jp: '二人', reading: 'ふたり', es: 'dos personas', example: '二人で 食べます。', week: 25, level: 'N5' }
    ],
    grammarNote: 'Los contadores van después de la partícula を o が y justo antes del verbo, sin partícula extra.',
    exercises: [
      { type: 'choice', prompt: '¿Cómo se dice "una persona"?', options: ['いちにん', 'ひとり', 'ひとつ'], answer: 1, explanation: '1 persona = ひとり; 2 personas = ふたり.' },
      { type: 'choice', prompt: '¿Qué contador se usa para hojas, boletos o camisas?', options: ['〜枚 (まい)', '〜本 (ほん)', '〜匹 (ひき)'], answer: 0, explanation: '枚 (まい) cuenta objetos planos.' },
      { type: 'input', prompt: 'Escribe en hiragana "tres (objetos)" (mittsu):', answer: 'みっつ', explanation: '三つ = みっつ.' }
    ],
    reading: { jp: 'きょう 友達と 二人で カフェへ 行きました。コーヒーを 二つ 飲みました。', furigana: 'きょう ともだち（友達）と ふたり（二人）で カフェへ い（行）きました。コーヒーを ふた（二）つ の（飲）みました。', es: 'Hoy fui a una cafetería con un amigo (entre dos). Tomamos dos cafés.', question: '¿Cuántas personas fueron al café?', options: ['Una', 'Dos', 'Tres'], answer: 1 },
    listening: { jp: 'ひとつ、ふたつ、みっつ、よっつ、いつつ。', romaji: 'hitotsu, futatsu, mittsu, yottsu, itsutsu.', es: 'Del 1 al 5 en contador general.', tip: 'Nota las pausas con っ en みっつ y よっつ.' },
    summary: ['Cuentas objetos generales con 〜つ.', 'Cuentas personas con ひとり, ふたり, 〜にん.', 'Conoces まい para objetos planos.'],
    quiz: [
      { prompt: '¿Cómo se dice "cuatro personas"?', category: 'Vocabulario', options: ['しにん', 'よにん', 'よんにん'], answer: 1, explanation: '4 personas = よにん.' },
      { prompt: '¿Qué significa 「一人で」?', category: 'Lectura', options: ['Con un amigo', 'Solo / por cuenta propia', 'Dos veces'], answer: 1, explanation: '一人で = solo.' },
      { prompt: '¿Qué contador sirve para una manzana si no sabes el específico?', category: 'Gramática', options: ['〜つ', '〜まい', '〜にん'], answer: 0, explanation: '〜つ es el comodín general hasta 10.' }
    ]
  },
  {
    week: 26, stage: 3,
    title: 'Forma て: construcción',
    expectedOutcome: 'Formar la forma て de verbos.',
    objectives: ['Distinguir los 3 grupos verbales (Grupo 1 Godan, Grupo 2 Ichidan, Grupo 3 Irregulares).', 'Transformar verbos de 〜ます a forma 〜て.', 'Memorizar la canción/regla de transformación del Grupo 1.'],
    explanation: 'La forma て es la llave maestra del japonés: sirve para pedir favores, conectar acciones, expresar presente continuo y más. Grupo 2 (る-verbos como 食べます, 見ます): quitas ます y pones て → 食べて, 見て. Irregulares: します → して, 来ます → きて. Grupo 1: depende de la sílaba antes de ます (い/ち/り → って; み/び/に → んで; き → いて; ぎ → いで; し → して; excepción 行きます → 行って).',
    examples: [
      { jp: '食べて (Grupo 2)', furigana: 'た（食）べて', romaji: 'tabete', es: 'comiendo / come (forma て)', register: 'estándar' },
      { jp: '飲んで (Grupo 1: み→んで)', furigana: 'の（飲）んで', romaji: 'nonde', es: 'bebiendo (forma て)', register: 'estándar' },
      { jp: '書いて (Grupo 1: き→いて)', furigana: 'か（書）いて', romaji: 'kaite', es: 'escribiendo (forma て)', register: 'estándar' },
      { jp: '行って (Excepción)', furigana: 'い（行）って', romaji: 'itte', es: 'yendo (forma て)', register: 'estándar' }
    ],
    vocab: [
      { id: 'w26-kakimasu', jp: '書きます', reading: 'かきます', es: 'escribir', example: 'てがみを 書きます。', week: 26, level: 'N5' },
      { id: 'w26-kikimasu', jp: '聞きます', reading: 'ききます', es: 'escuchar / preguntar', example: 'おんがくを 聞きます。', week: 26, level: 'N5' },
      { id: 'w26-machimasu', jp: '待ちます', reading: 'まちます', es: 'esperar', example: 'ここで 待ちます。', week: 26, level: 'N5' }
    ],
    grammarNote: '¡No olvides la excepción! 行きます (いきます) termina en き, pero su forma て es 行って (いって), no いいて.',
    exercises: [
      { type: 'choice', prompt: '¿Cuál es la forma て de 「書きます」?', options: ['書って', '書いて', '書んで'], answer: 1, explanation: 'き → いて (書いて).' },
      { type: 'choice', prompt: '¿Cuál es la forma て de 「飲みます」?', options: ['飲んで', '飲って', '飲いて'], answer: 0, explanation: 'み → んで (飲んで).' },
      { type: 'input', prompt: 'Escribe la forma て de 「食べます」:', answer: '食べて', explanation: 'Grupo 2: quitas ます y añades て.' }
    ],
    reading: { jp: '食べて、飲んで、書いて、聞いて。', furigana: 'た（食）べて、の（飲）んで、か（書）いて、き（聞）いて。', es: 'Comer, beber, escribir, escuchar (en forma て).', question: '¿Cuál de estos verbos es Grupo 2?', options: ['飲んで', '書いて', '食べて'], answer: 2 },
    listening: { jp: 'いって、まって、のんで、かいて、たべて。', romaji: 'itte, matte, nonde, kaite, tabete.', es: 'Patrones de forma て.', tip: 'Escucha el ritmo de って vs んで.' },
    summary: ['Clasificas verbos en Grupo 1, 2 y 3.', 'Formas la forma て correctamente.', 'Recuerdas la excepción 行って.'],
    quiz: [
      { prompt: '¿Cuál es la forma て de 「待ちます」?', category: 'Gramática', options: ['待って', '待いて', '待んで'], answer: 0, explanation: 'ち → って (待って).' },
      { prompt: '¿Cuál es la forma て de 「します」?', category: 'Gramática', options: ['しって', 'して', 'しんで'], answer: 1, explanation: 'Irregular: します → して.' },
      { prompt: '¿Qué significa 「聞きます」?', category: 'Vocabulario', options: ['escribir', 'escuchar / preguntar', 'esperar'], answer: 1, explanation: '聞きます (ききます) = escuchar / preguntar.' }
    ]
  }
];
