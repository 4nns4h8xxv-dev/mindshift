const LEVELS = [
  {
    id: 1,
    title: "Wachsendes Muster",
    type: "input",
    prompt: "Welche Zahl folgt als Nächstes?",
    content: { kind: "sequence", text: "2, 6, 12, 20, 30, ?" },
    answer: "42",
    acceptedAnswers: ["42"],
    hint: "Achte darauf, aus welchen zwei benachbarten Faktoren jede Zahl entstehen könnte.",
    explanation: "Die Zahlen entstehen durch n · (n + 1): 1·2=2, 2·3=6, 3·4=12, 4·5=20, 5·6=30, 6·7=42."
  },
  {
    id: 2,
    title: "Der nächste Buchstabe",
    type: "input",
    prompt: "Welcher Buchstabe setzt die Reihe fort?",
    content: { kind: "sequence", text: "A, C, F, J, O, ?" },
    answer: "U",
    acceptedAnswers: ["U"],
    hint: "Zähle die Abstände im Alphabet. Sie bleiben nicht gleich.",
    explanation: "Die Abstände wachsen: A→C = +2, C→F = +3, F→J = +4, J→O = +5, O→U = +6."
  },
  {
    id: 3,
    title: "Fehlende Zeile",
    type: "matrixChoice",
    prompt: "Welche Zeile setzt das Muster fort?",
    content: {
      kind: "matrix",
      size: 3,
      cells: ["▲", "●", "■", "●", "■", "▲", "?", "?", "?"]
    },
    options: [
      { label: "A: ■ ▲ ●", value: "■▲●" },
      { label: "B: ■ ● ▲", value: "■●▲" },
      { label: "C: ▲ ■ ●", value: "▲■●" },
      { label: "D: ● ▲ ■", value: "●▲■" }
    ],
    answer: "■▲●",
    acceptedAnswers: ["■▲●"],
    hint: "Vergleiche ganze Zeilen, nicht einzelne Felder.",
    explanation: "Jede Zeile ist eine zyklische Verschiebung der vorherigen Zeile nach links. Nach „▲ ● ■“ folgt „● ■ ▲“, danach „■ ▲ ●“."
  },
  {
    id: 4,
    title: "Das Bindeglied",
    type: "choice",
    prompt: "Welches Wort passt in die Lücke?",
    content: { kind: "sequence", text: "HAUS → ? → ESEL → LAMPE" },
    options: [
      { label: "A: SONNE", value: "SONNE" },
      { label: "B: APFEL", value: "APFEL" },
      { label: "C: TIGER", value: "TIGER" },
      { label: "D: WOLKE", value: "WOLKE" }
    ],
    answer: "SONNE",
    acceptedAnswers: ["SONNE"],
    hint: "Das Wort muss gleichzeitig nach links und nach rechts passen.",
    explanation: "HAUS endet mit S. SONNE beginnt mit S und endet mit E. ESEL beginnt mit E. Dadurch passt SONNE als Bindeglied."
  },
  {
    id: 5,
    title: "Diagonale Spuren",
    type: "matrixChoice",
    prompt: "Welche letzte Zeile ergänzt das Raster?",
    content: {
      kind: "matrix",
      size: 4,
      cells: ["●", "△", "△", "■", "△", "●", "■", "△", "△", "■", "●", "△", "?", "?", "?", "?"]
    },
    options: [
      { label: "A: ■ △ △ ●", value: "■△△●" },
      { label: "B: ■ △ ● △", value: "■△●△" },
      { label: "C: △ ■ △ ●", value: "△■△●" },
      { label: "D: ■ ● △ △", value: "■●△△" }
    ],
    answer: "■△△●",
    acceptedAnswers: ["■△△●"],
    hint: "Zwei besondere Symbole laufen auf getrennten Wegen durch das Raster.",
    explanation: "Das Symbol ● wandert diagonal von links oben nach rechts unten. Das Symbol ■ wandert diagonal von rechts oben nach links unten. Alle übrigen Felder sind △. Deshalb muss die letzte Zeile „■ △ △ ●“ lauten."
  },
  {
    id: 6,
    title: "Nicht lesen, zählen",
    type: "input",
    prompt: "Welche Zahl gehört zu PAPRIKA?",
    content: { kind: "mapping", lines: ["BANANE = 3", "KAKTUS = 2", "TOMATE = 3", "PAPRIKA = ?"] },
    answer: "3",
    acceptedAnswers: ["3"],
    hint: "Der Wert kommt aus den Buchstaben, aber nicht aus ihrer Position.",
    explanation: "Gezählt werden die Vokale im Wort. BANANE hat A, A, E = 3. KAKTUS hat A, U = 2. TOMATE hat O, A, E = 3. PAPRIKA hat A, I, A = 3."
  },
  {
    id: 7,
    title: "Die andere Ordnung",
    type: "sort",
    prompt: "Bringe die Begriffe in die richtige Reihenfolge.",
    content: { kind: "sortCards", items: ["Mensch", "Spinne", "Schlange", "Hund"] },
    answer: "Schlange|Mensch|Hund|Spinne",
    acceptedAnswers: ["Schlange|Mensch|Hund|Spinne"],
    hint: "Denke nicht an Alphabet oder Wortlänge. Es geht um eine reale Eigenschaft.",
    explanation: "Schlange = 0 Beine, Mensch = 2 Beine, Hund = 4 Beine, Spinne = 8 Beine."
  },
  {
    id: 8,
    title: "Zwei Muster gleichzeitig",
    type: "input",
    prompt: "Welche Kombination folgt?",
    content: { kind: "sequence", text: "A1, C2, F4, J7, O11, ?" },
    answer: "U16",
    acceptedAnswers: ["U16"],
    hint: "Buchstaben und Zahlen verändern sich unabhängig voneinander.",
    explanation: "Die Buchstabenabstände wachsen um +2, +3, +4, +5, +6. Die Zahlen steigen um +1, +2, +3, +4, +5. Daher folgt U16."
  },
  {
    id: 9,
    title: "Veränderte Reihe",
    type: "matrixChoice",
    prompt: "Welche Reihenfolge passt rechts daneben?",
    content: { kind: "arrowTransform", source: ["↑", "→", "↓", "←"], targetLength: 4 },
    options: [
      { label: "A: ← ↓ → ↑", value: "←↓→↑" },
      { label: "B: → ↓ ← ↑", value: "→↓←↑" },
      { label: "C: ↑ ← ↓ →", value: "↑←↓→" },
      { label: "D: ↑ → ↓ ←", value: "↑→↓←" }
    ],
    answer: "→↓←↑",
    acceptedAnswers: ["→↓←↑"],
    hint: "Die rechte Seite entsteht aus der linken, aber nicht durch einfaches Weiterzählen.",
    explanation: "Die rechte Reihe entsteht durch eine horizontale Spiegelung der linken Reihe. Beim Spiegeln wird die Reihenfolge umgedreht. Zusätzlich kehren Links- und Rechtspfeile ihre Richtung um. Aus „↑ → ↓ ←“ wird dadurch „→ ↓ ← ↑“."
  },
  {
    id: 10,
    title: "Sag, was du siehst",
    type: "input",
    prompt: "Welche Folge kommt als Nächstes?",
    content: { kind: "sequence", text: "2, 12, 1112, 3112, 132112, ?" },
    answer: "1113122112",
    acceptedAnswers: ["1113122112"],
    hint: "Der nächste Ausdruck beschreibt immer den vorherigen.",
    explanation: "132112 besteht aus einer 1, einer 3, einer 2, zwei 1 und einer 2. Daraus wird 1113122112."
  },
  {
    id: 11,
    title: "Verdoppelt und mehr",
    type: "input",
    prompt: "Welche Zahl folgt?",
    content: { kind: "sequence", text: "4, 9, 19, 39, 79, ?" },
    answer: "159",
    acceptedAnswers: ["159"],
    hint: "Betrachte, wie jede Zahl aus der direkt vorherigen entsteht.",
    explanation: "Jede Zahl wird verdoppelt und dann um 1 erhöht: 4·2+1=9, 9·2+1=19, 19·2+1=39, 39·2+1=79, 79·2+1=159."
  },
  {
    id: 12,
    title: "Rückwärts zählen",
    type: "input",
    prompt: "Welcher Buchstabe folgt?",
    content: { kind: "sequence", text: "Z, X, U, Q, L, ?" },
    answer: "F",
    acceptedAnswers: ["F"],
    hint: "Die Reihe läuft rückwärts, und die Sprünge werden größer.",
    explanation: "Die Abstände rückwärts wachsen: Z→X = -2, X→U = -3, U→Q = -4, Q→L = -5, L→F = -6."
  },
  {
    id: 13,
    title: "Ausgleich im Raster",
    type: "matrixChoice",
    prompt: "Welches Symbol gehört in das freie Feld?",
    content: {
      kind: "matrix",
      size: 3,
      cells: ["▲", "▲", "●", "■", "●", "■", "●", "?", "▲"]
    },
    options: [
      { label: "A: ▲", value: "▲" },
      { label: "B: ●", value: "●" },
      { label: "C: ■", value: "■" },
      { label: "D: ◆", value: "◆" }
    ],
    answer: "■",
    acceptedAnswers: ["■"],
    hint: "Zähle, wie oft jedes der drei verwendeten Symbole insgesamt vorkommt.",
    explanation: "Im fertigen 3x3-Raster sollen ▲, ● und ■ jeweils genau dreimal vorkommen. ▲ und ● sind bereits dreimal da, ■ erst zweimal. Also fehlt ■."
  },
  {
    id: 14,
    title: "Zweite Wortbrücke",
    type: "choice",
    prompt: "Welches Mittelwort verbindet beide Seiten?",
    content: { kind: "sequence", text: "WALD → ? → ENTE → EIMER" },
    options: [
      { label: "A: DACH", value: "DACH" },
      { label: "B: DOSE", value: "DOSE" },
      { label: "C: ERDE", value: "ERDE" },
      { label: "D: KANTE", value: "KANTE" }
    ],
    answer: "DOSE",
    acceptedAnswers: ["DOSE"],
    hint: "Das fehlende Wort muss mit dem Ende von WALD beginnen und passend zu ENTE enden.",
    explanation: "WALD endet mit D. DOSE beginnt mit D und endet mit E. ENTE beginnt mit E. Daher passt DOSE."
  },
  {
    id: 15,
    title: "Verschiedene Buchstaben",
    type: "input",
    prompt: "Welche Zahl gehört zu PAPIER?",
    content: { kind: "mapping", lines: ["MAMA = 2", "RITTER = 4", "BANANE = 4", "KAKTUS = 5", "PAPIER = ?"] },
    answer: "5",
    acceptedAnswers: ["5"],
    hint: "Doppelte Buchstaben werden nicht mehrfach gezählt.",
    explanation: "Gezählt werden verschiedene Buchstaben. PAPIER enthält P, A, I, E, R. Das sind 5 verschiedene Buchstaben."
  },
  {
    id: 16,
    title: "Jahreslauf",
    type: "input",
    prompt: "Ordne die Monate in ihrer Reihenfolge im Jahr.",
    content: { kind: "sequence", text: "März, Januar, Dezember, Juli" },
    answer: "Januar, März, Juli, Dezember",
    acceptedAnswers: ["Januar März Juli Dezember", "Januar, März, Juli, Dezember", "Januar; März; Juli; Dezember", "Januar Maerz Juli Dezember"],
    hint: "Es geht um eine reale Reihenfolge, nicht um Wortlängen oder Alphabet.",
    explanation: "Im Kalender kommt Januar zuerst, danach März, danach Juli und zuletzt Dezember."
  },
  {
    id: 17,
    title: "Doppelte Treppe",
    type: "input",
    prompt: "Welche Kombination folgt?",
    content: { kind: "sequence", text: "B2, D6, G12, K20, P30, ?" },
    answer: "V42",
    acceptedAnswers: ["V42"],
    hint: "Auch hier laufen Buchstaben und Zahlen getrennt. Beide Sprünge wachsen.",
    explanation: "Die Buchstaben springen +2, +3, +4, +5, +6: B, D, G, K, P, V. Die Zahlen sind n · (n + 1): 2, 6, 12, 20, 30, 42."
  },
  {
    id: 18,
    title: "Richtung drehen",
    type: "matrixChoice",
    prompt: "Welche Zielreihe passt zum zweiten Beispiel?",
    content: {
      kind: "arrowExample",
      exampleFrom: ["↑", "→", "↓", "←"],
      exampleTo: ["→", "↓", "←", "↑"],
      taskFrom: ["←", "↑", "→", "↓"],
      targetLength: 4
    },
    options: [
      { label: "A: ↑ → ↓ ←", value: "↑→↓←" },
      { label: "B: ↓ ← ↑ →", value: "↓←↑→" },
      { label: "C: → ↓ ← ↑", value: "→↓←↑" },
      { label: "D: ← ↑ → ↓", value: "←↑→↓" }
    ],
    answer: "↑→↓←",
    acceptedAnswers: ["↑→↓←"],
    hint: "Die Positionen bleiben gleich. Nur jede Richtung wird auf dieselbe Weise verändert.",
    explanation: "Jeder Pfeil wird um einen Schritt im Uhrzeigersinn gedreht: ← wird ↑, ↑ wird →, → wird ↓, ↓ wird ←. Aus „← ↑ → ↓“ wird „↑ → ↓ ←“."
  },
  {
    id: 19,
    title: "Beschreibung von Eins",
    type: "input",
    prompt: "Welche Folge kommt als Nächstes?",
    content: { kind: "sequence", text: "1, 11, 21, 1211, 111221, ?" },
    answer: "312211",
    acceptedAnswers: ["312211"],
    hint: "Sprich laut aus, was im vorherigen Ausdruck steht.",
    explanation: "111221 besteht aus drei 1, zwei 2 und einer 1. Daraus wird 312211."
  },
  {
    id: 20,
    title: "Finale Verbindung",
    type: "input",
    prompt: "Welche Kombination folgt?",
    content: { kind: "sequence", text: "A2, C6, F12, J20, O30, ?" },
    answer: "U42",
    acceptedAnswers: ["U42"],
    hint: "Hier treffen zwei Muster aufeinander, die du früher im Pfad schon gesehen hast.",
    explanation: "Die Buchstaben folgen den wachsenden Abständen +2, +3, +4, +5, +6: A, C, F, J, O, U. Die Zahlen entstehen durch n · (n + 1): 2, 6, 12, 20, 30, 42. Also folgt U42."
  }
];
