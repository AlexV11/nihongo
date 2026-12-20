// Datos completos de Hiragana, Katakana, Dakuten/Handakuten y Yōon

export const HIRAGANA_BASIC = [
  { char: 'あ', romaji: 'a', row: 'Vocales', tip: 'Como la "a" de casa. Tres trazos curvos.' },
  { char: 'い', romaji: 'i', row: 'Vocales', tip: 'Como la "i" de isla. Dos trazos verticales.' },
  { char: 'う', romaji: 'u', row: 'Vocales', tip: 'Labios relajados, sin proyectar hacia adelante.' },
  { char: 'え', romaji: 'e', row: 'Vocales', tip: 'Como la "e" de eco. Dos trazos.' },
  { char: 'お', romaji: 'o', row: 'Vocales', tip: 'Como la "o" de oso. Lleva un punto arriba a la derecha.' },

  { char: 'か', romaji: 'ka', row: 'K', tip: 'Sonido "k" + a. Tres trazos.' },
  { char: 'き', romaji: 'ki', row: 'K', tip: 'Parece una llave (key). Dos barras horizontales y curva.' },
  { char: 'く', romaji: 'ku', row: 'K', tip: 'Un solo trazo en ángulo, como el pico de un pájaro.' },
  { char: 'け', romaji: 'ke', row: 'K', tip: 'Tres trazos; recuerda no confundirlo con に.' },
  { char: 'こ', romaji: 'ko', row: 'K', tip: 'Dos trazos horizontales paralelos.' },

  { char: 'さ', romaji: 'sa', row: 'S', tip: 'Similar a き pero con una sola barra horizontal.' },
  { char: 'し', romaji: 'shi', row: 'S', tip: 'Suena como "shi" suave (no "si"). Forma de anzuelo.' },
  { char: 'す', romaji: 'su', row: 'S', tip: 'Trazo horizontal y vertical con bucle.' },
  { char: 'せ', romaji: 'se', row: 'S', tip: 'Tres trazos; base de palabras como せんせい.' },
  { char: 'そ', romaji: 'so', row: 'S', tip: 'Un solo trazo continuo en zigzag.' },

  { char: 'た', romaji: 'ta', row: 'T', tip: 'Parece la letra "t" seguida de "co".' },
  { char: 'ち', romaji: 'chi', row: 'T', tip: 'Suena "chi" como en "chico". Parece un 5.' },
  { char: 'つ', romaji: 'tsu', row: 'T', tip: 'Sonido "ts" explosivo (como "pizza").' },
  { char: 'て', romaji: 'te', row: 'T', tip: 'Un solo trazo curvo; también es partícula y forma verbal.' },
  { char: 'と', romaji: 'to', row: 'T', tip: 'Dos trazos; también funciona como partícula ("y" / "con").' },

  { char: 'な', romaji: 'na', row: 'N', tip: 'Cuatro trazos; cuidado con el pequeño bucle final.' },
  { char: 'に', romaji: 'ni', row: 'N', tip: 'Trazo vertical a la izquierda y こ a la derecha.' },
  { char: 'ぬ', romaji: 'nu', row: 'N', tip: 'Dos trazos entrelazados con bucle final.' },
  { char: 'ね', romaji: 'ne', row: 'N', tip: 'Empieza vertical y termina en bucle; distinto de れ y わ.' },
  { char: 'の', romaji: 'no', row: 'N', tip: 'Un solo trazo circular; partícula de posesión.' },

  { char: 'は', romaji: 'ha', row: 'H', tip: 'Se pronuncia "ja" suave; como partícula de tema se lee "wa".' },
  { char: 'ひ', romaji: 'hi', row: 'H', tip: 'Un trazo amplio en U; suena como "ji" suave.' },
  { char: 'ふ', romaji: 'fu', row: 'H', tip: 'Sonido suave entre "f" y "h", sin morder el labio.' },
  { char: 'へ', romaji: 'he', row: 'H', tip: 'Igual en hiragana y katakana; como partícula de dirección se lee "e".' },
  { char: 'ほ', romaji: 'ho', row: 'H', tip: 'Como は pero con dos barras horizontales arriba.' },

  { char: 'ま', romaji: 'ma', row: 'M', tip: 'Dos barras horizontales y bucle inferior.' },
  { char: 'み', romaji: 'mi', row: 'M', tip: 'Dos trazos; parece el número 21.' },
  { char: 'む', romaji: 'mu', row: 'M', tip: 'Tres trazos con bucle y punto.' },
  { char: 'め', romaji: 'me', row: 'M', tip: 'Como ぬ pero sin el bucle final.' },
  { char: 'も', romaji: 'mo', row: 'M', tip: 'Gancho vertical atravesado por dos barras; también es partícula ("también").' },

  { char: 'や', romaji: 'ya', row: 'Y', tip: 'Tres trazos; la fila Y solo tiene ya, yu, yo.' },
  { char: 'ゆ', romaji: 'yu', row: 'Y', tip: 'Dos trazos con curva amplia.' },
  { char: 'よ', romaji: 'yo', row: 'Y', tip: 'Dos trazos; también es partícula final de énfasis.' },

  { char: 'ら', romaji: 'ra', row: 'R', tip: 'La R japonesa es suave, parecida a la "r" de "caro".' },
  { char: 'り', romaji: 'ri', row: 'R', tip: 'Dos trazos verticales paralelos.' },
  { char: 'る', romaji: 'ru', row: 'R', tip: 'Un trazo con bucle final; muy común al final de verbos.' },
  { char: 'れ', romaji: 're', row: 'R', tip: 'Termina hacia arriba a la derecha, sin bucle.' },
  { char: 'ろ', romaji: 'ro', row: 'R', tip: 'Igual que る pero sin bucle al final.' },

  { char: 'わ', romaji: 'wa', row: 'W / N', tip: 'Curva amplia a la derecha sin bucle.' },
  { char: 'を', romaji: 'wo (o)', row: 'W / N', tip: 'Uso exclusivo como partícula de objeto directo; se pronuncia "o".' },
  { char: 'ん', romaji: 'n', row: 'W / N', tip: 'Única consonante suelta; suena "n" o "m" antes de p/b/m.' }
];

export const KATAKANA_BASIC = [
  { char: 'ア', romaji: 'a', row: 'Vocales', tip: 'Dos trazos rectos y angulares.' },
  { char: 'イ', romaji: 'i', row: 'Vocales', tip: 'Dos trazos; parece una T inclinada.' },
  { char: 'ウ', romaji: 'u', row: 'Vocales', tip: 'Tres trazos; base de ヴ para sonido "v" en préstamos.' },
  { char: 'エ', romaji: 'e', row: 'Vocales', tip: 'Tres trazos; forma de I mayúscula.' },
  { char: 'オ', romaji: 'o', row: 'Vocales', tip: 'Tres trazos; distinto de ホ.' },

  { char: 'カ', romaji: 'ka', row: 'K', tip: 'Muy parecido a か pero sin el punto.' },
  { char: 'キ', romaji: 'ki', row: 'K', tip: 'Dos barras y un trazo inclinado.' },
  { char: 'ク', romaji: 'ku', row: 'K', tip: 'Dos trazos; no confundir con ケ o タ.' },
  { char: 'ケ', romaji: 'ke', row: 'K', tip: 'Tres trazos; usado en palabras como ケーキ (pastel).' },
  { char: 'コ', romaji: 'ko', row: 'K', tip: 'Dos trazos en esquina cuadrada.' },

  { char: 'サ', romaji: 'sa', row: 'S', tip: 'Tres trazos; el último desciende hacia la izquierda.' },
  { char: 'シ', romaji: 'shi', row: 'S', tip: 'Puntos horizontales y trazo que sube de abajo hacia arriba.' },
  { char: 'ス', romaji: 'su', row: 'S', tip: 'Dos trazos; frecuente al final de palabras extranjeras.' },
  { char: 'セ', romaji: 'se', row: 'S', tip: 'Dos trazos angulares.' },
  { char: 'ソ', romaji: 'so', row: 'S', tip: 'Un punto y trazo que baja desde arriba; cuidado con ン.' },

  { char: 'タ', romaji: 'ta', row: 'T', tip: 'Tres trazos; lleva un trazo corto cruzando adentro.' },
  { char: 'チ', romaji: 'chi', row: 'T', tip: 'Tres trazos; parece una antena.' },
  { char: 'ツ', romaji: 'tsu', row: 'T', tip: 'Dos puntos verticales y trazo que baja desde arriba.' },
  { char: 'テ', romaji: 'te', row: 'T', tip: 'Tres trazos; común en テレビ (televisión).' },
  { char: 'ト', romaji: 'to', row: 'T', tip: 'Dos trazos sencillos.' },

  { char: 'ナ', romaji: 'na', row: 'N', tip: 'Dos trazos en cruz curva.' },
  { char: 'ニ', romaji: 'ni', row: 'N', tip: 'Dos barras horizontales (la inferior más larga).' },
  { char: 'ヌ', romaji: 'nu', row: 'N', tip: 'Dos trazos que se cruzan.' },
  { char: 'ネ', romaji: 'ne', row: 'N', tip: 'Cuatro trazos; presente en ネコ (gato).' },
  { char: 'ノ', romaji: 'no', row: 'N', tip: 'Un solo trazo diagonal.' },

  { char: 'ハ', romaji: 'ha', row: 'H', tip: 'Dos trazos separados hacia afuera.' },
  { char: 'ヒ', romaji: 'hi', row: 'H', tip: 'Dos trazos; presente en コーヒー (café).' },
  { char: 'フ', romaji: 'fu', row: 'H', tip: 'Un solo trazo en ángulo.' },
  { char: 'ヘ', romaji: 'he', row: 'H', tip: 'Igual al hiragana へ.' },
  { char: 'ホ', romaji: 'ho', row: 'H', tip: 'Cuatro trazos; parece una cruz con dos puntos abajo.' },

  { char: 'マ', romaji: 'ma', row: 'M', tip: 'Dos trazos; presente en マンガ (manga).' },
  { char: 'ミ', romaji: 'mi', row: 'M', tip: 'Tres trazos inclinados paralelos.' },
  { char: 'ム', romaji: 'mu', row: 'M', tip: 'Dos trazos en triángulo abierto.' },
  { char: 'メ', romaji: 'me', row: 'M', tip: 'Dos trazos en X; presente en メモ (nota).' },
  { char: 'モ', romaji: 'mo', row: 'M', tip: 'Tres trazos.' },

  { char: 'ヤ', romaji: 'ya', row: 'Y', tip: 'Dos trazos angulares.' },
  { char: 'ユ', romaji: 'yu', row: 'Y', tip: 'Dos trazos en ángulo recto con base larga.' },
  { char: 'ヨ', romaji: 'yo', row: 'Y', tip: 'Tres barras hacia la izquierda.' },

  { char: 'ラ', romaji: 'ra', row: 'R', tip: 'Dos trazos; presente en ラジオ (radio).' },
  { char: 'リ', romaji: 'ri', row: 'R', tip: 'Dos trazos verticales, el segundo más largo.' },
  { char: 'ル', romaji: 'ru', row: 'R', tip: 'Dos trazos; muy común en préstamos.' },
  { char: 'レ', romaji: 're', row: 'R', tip: 'Un trazo en L curva.' },
  { char: 'ロ', romaji: 'ro', row: 'R', tip: 'Tres trazos formando un cuadrado.' },

  { char: 'ワ', romaji: 'wa', row: 'W / N', tip: 'Dos trazos; distinto de ウ porque no lleva trazo arriba.' },
  { char: 'ヲ', romaji: 'wo', row: 'W / N', tip: 'Poco frecuente en katakana moderno.' },
  { char: 'ン', romaji: 'n', row: 'W / N', tip: 'Un punto y trazo que sube desde abajo a la izquierda.' }
];

export const DAKUTEN_LIST = [
  { hira: 'が', kata: 'ガ', romaji: 'ga', group: 'G (K + ゛)' },
  { hira: 'ぎ', kata: 'ギ', romaji: 'gi', group: 'G (K + ゛)' },
  { hira: 'ぐ', kata: 'グ', romaji: 'gu', group: 'G (K + ゛)' },
  { hira: 'げ', kata: 'ゲ', romaji: 'ge', group: 'G (K + ゛)' },
  { hira: 'ご', kata: 'ゴ', romaji: 'go', group: 'G (K + ゛)' },

  { hira: 'ざ', kata: 'ザ', romaji: 'za', group: 'Z (S + ゛)' },
  { hira: 'じ', kata: 'ジ', romaji: 'ji', group: 'Z (S + ゛)' },
  { hira: 'ず', kata: 'ズ', romaji: 'zu', group: 'Z (S + ゛)' },
  { hira: 'ぜ', kata: 'ゼ', romaji: 'ze', group: 'Z (S + ゛)' },
  { hira: 'ぞ', kata: 'ゾ', romaji: 'zo', group: 'Z (S + ゛)' },

  { hira: 'だ', kata: 'ダ', romaji: 'da', group: 'D (T + ゛)' },
  { hira: 'ぢ', kata: 'ヂ', romaji: 'ji', group: 'D (T + ゛)' },
  { hira: 'づ', kata: 'ヅ', romaji: 'zu', group: 'D (T + ゛)' },
  { hira: 'で', kata: 'デ', romaji: 'de', group: 'D (T + ゛)' },
  { hira: 'ど', kata: 'ド', romaji: 'do', group: 'D (T + ゛)' },

  { hira: 'ば', kata: 'バ', romaji: 'ba', group: 'B (H + ゛)' },
  { hira: 'び', kata: 'ビ', romaji: 'bi', group: 'B (H + ゛)' },
  { hira: 'ぶ', kata: 'ブ', romaji: 'bu', group: 'B (H + ゛)' },
  { hira: 'べ', kata: 'ベ', romaji: 'be', group: 'B (H + ゛)' },
  { hira: 'ぼ', kata: 'ボ', romaji: 'bo', group: 'B (H + ゛)' },

  { hira: 'ぱ', kata: 'パ', romaji: 'pa', group: 'P (H + ゜)' },
  { hira: 'ぴ', kata: 'ピ', romaji: 'pi', group: 'P (H + ゜)' },
  { hira: 'ぷ', kata: 'プ', romaji: 'pu', group: 'P (H + ゜)' },
  { hira: 'ぺ', kata: 'ペ', romaji: 'pe', group: 'P (H + ゜)' },
  { hira: 'ぽ', kata: 'ポ', romaji: 'po', group: 'P (H + ゜)' }
];

export const YOON_LIST = [
  { hira: 'きゃ', kata: 'キャ', romaji: 'kya' },
  { hira: 'きゅ', kata: 'キュ', romaji: 'kyu' },
  { hira: 'きょ', kata: 'キョ', romaji: 'kyo' },
  { hira: 'しゃ', kata: 'シャ', romaji: 'sha' },
  { hira: 'しゅ', kata: 'シュ', romaji: 'shu' },
  { hira: 'しょ', kata: 'ショ', romaji: 'sho' },
  { hira: 'ちゃ', kata: 'チャ', romaji: 'cha' },
  { hira: 'ちゅ', kata: 'チュ', romaji: 'chu' },
  { hira: 'ちょ', kata: 'チョ', romaji: 'cho' },
  { hira: 'にゃ', kata: 'ニャ', romaji: 'nya' },
  { hira: 'にゅ', kata: 'ニュ', romaji: 'nyu' },
  { hira: 'にょ', kata: 'ニョ', romaji: 'nyo' },
  { hira: 'ひゃ', kata: 'ヒャ', romaji: 'hya' },
  { hira: 'ひゅ', kata: 'ヒュ', romaji: 'hyu' },
  { hira: 'ひょ', kata: 'ヒョ', romaji: 'hyo' },
  { hira: 'みゃ', kata: 'ミャ', romaji: 'mya' },
  { hira: 'みゅ', kata: 'ミュ', romaji: 'myu' },
  { hira: 'みょ', kata: 'ミョ', romaji: 'myo' },
  { hira: 'りゃ', kata: 'リャ', romaji: 'rya' },
  { hira: 'りゅ', kata: 'リュ', romaji: 'ryu' },
  { hira: 'りょ', kata: 'リョ', romaji: 'ryo' },
  { hira: 'ぎゃ', kata: 'ギャ', romaji: 'gya' },
  { hira: 'ぎゅ', kata: 'ギュ', romaji: 'gyu' },
  { hira: 'ぎょ', kata: 'ギョ', romaji: 'gyo' },
  { hira: 'じゃ', kata: 'ジャ', romaji: 'ja' },
  { hira: 'じゅ', kata: 'ジュ', romaji: 'ju' },
  { hira: 'じょ', kata: 'ジョ', romaji: 'jo' },
  { hira: 'びゃ', kata: 'ビャ', romaji: 'bya' },
  { hira: 'びゅ', kata: 'ビュ', romaji: 'byu' },
  { hira: 'びょ', kata: 'ビョ', romaji: 'byo' },
  { hira: 'ぴゃ', kata: 'ピャ', romaji: 'pya' },
  { hira: 'ぴゅ', kata: 'ピュ', romaji: 'pyu' },
  { hira: 'ぴょ', kata: 'ピョ', romaji: 'pyo' }
];
