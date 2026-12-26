import type { Question } from '@/types/learning'

/** Antwort als [Rechenschritte, Erklärung]. Die richtige Antwort markiert `correct` (ab 0). */
type OptionTuple = [steps: string[], explanation?: string]
type QuestionDraft = Omit<Question, 'options'> & { options: OptionTuple[]; correct: number }

function build({ options, correct, ...question }: QuestionDraft): Question {
  const labels = question.kind === 'find_error' ? '1234' : 'ABCD'
  return {
    ...question,
    options: options.map(([steps, explanation], index) => ({
      label: labels.charAt(index),
      isCorrect: index === correct,
      steps,
      explanation,
    })),
  }
}

const FIND_ERROR = 'Wo passiert der erste Fehler? Tippe auf die Zeile.'
const FOLLOW_UP = 'Das ist nur ein Folgefehler. Der erste Fehler steckt weiter oben.'

/** Weitere Dummy-Aufgaben, damit jedes Thema mindestens drei Aufgaben pro Typ hat. */
export const extraQuestions: Question[] = [
  // Integrale
  build({
    slug: 'integral-improper-001',
    topic: 'integrals',
    kind: 'single_correct_path',
    title: 'Uneigentliches Integral',
    prompt: 'Berechne das uneigentliche Integral:',
    promptLatex: '\\int_1^\\infty \\frac{1}{x^2}\\,dx',
    hint: 'Ersetze $\\infty$ durch $b$ und bilde am Ende den Grenzwert.',
    correct: 2,
    options: [
      [
        ['F(x) = \\frac{1}{x}', 'I = \\lim_{b\\to\\infty} \\left(\\frac{1}{b} - 1\\right) = -1'],
        'Bei der Stammfunktion fehlt das Minus: $F(x) = -\\tfrac{1}{x}$.',
      ],
      [
        [
          'F(x) = -\\frac{2}{x^3}',
          'I = \\lim_{b\\to\\infty} \\left(2 - \\frac{2}{b^3}\\right) = 2',
        ],
        'Hier wurde abgeleitet statt integriert.',
      ],
      [['F(x) = -\\frac{1}{x}', 'I = \\lim_{b\\to\\infty} \\left(1 - \\frac{1}{b}\\right) = 1']],
      [
        ['b \\to \\infty \\;\\Rightarrow\\; I = \\infty'],
        'Auch über einem unendlich langen Intervall kann die Fläche endlich sein.',
      ],
    ],
  }),
  build({
    slug: 'integral-sine-001',
    topic: 'integrals',
    kind: 'quick_choice',
    title: 'Integral berechnen',
    prompt: 'Welchen Wert hat das Integral?',
    promptLatex: '\\int_0^\\pi \\sin(x)\\,dx',
    hint: 'Eine Stammfunktion von $\\sin(x)$ ist $-\\cos(x)$.',
    correct: 1,
    options: [
      [['0'], 'Auf $[0, \\pi]$ ist $\\sin(x)$ nie negativ, es hebt sich also nichts auf.'],
      [['2']],
      [['-2'], 'Das Minus in der Stammfunktion $-\\cos(x)$ fehlt.'],
      [['1'], 'Das ist nur die halbe Fläche, von 0 bis $\\tfrac{\\pi}{2}$.'],
    ],
  }),
  build({
    slug: 'integral-bounds-001',
    topic: 'integrals',
    kind: 'find_error',
    title: 'Grenzen einsetzen',
    prompt: FIND_ERROR,
    promptLatex: '\\int_0^2 (3x^2 + 1)\\,dx',
    hint: 'Setze beide Grenzen selbst in $F$ ein.',
    correct: 3,
    options: [
      [['F(x) = x^3 + x'], 'Die Stammfunktion stimmt.'],
      [['I = F(2) - F(0)'], 'Obere minus untere Grenze ist richtig.'],
      [['F(2) = 8 + 2 = 10'], 'Richtig eingesetzt.'],
      [['I = 10 - 1 = 9'], 'Es ist $F(0) = 0$, also gilt $I = 10$.'],
    ],
  }),
  build({
    slug: 'integral-substitution-002',
    topic: 'integrals',
    kind: 'find_error',
    title: 'Substitution prüfen',
    prompt: FIND_ERROR,
    promptLatex: '\\int x\\cos(x^2)\\,dx',
    hint: 'Stelle $du = 2x\\,dx$ nach $x\\,dx$ um.',
    correct: 2,
    options: [
      [['u = x^2'], 'Eine gute Wahl, denn $x$ steht als Faktor daneben.'],
      [['du = 2x\\,dx'], 'Richtig abgeleitet.'],
      [['x\\,dx = 2\\,du'], 'Umgestellt ergibt das $x\\,dx = \\tfrac{1}{2}\\,du$.'],
      [['I = 2\\sin(x^2) + C'], FOLLOW_UP],
    ],
  }),

  // Reihen
  build({
    slug: 'series-radius-001',
    topic: 'series',
    kind: 'single_correct_path',
    title: 'Konvergenzradius',
    prompt: 'Bestimme den Konvergenzradius von',
    promptLatex: '\\sum_{n=1}^{\\infty} \\frac{x^n}{n\\,3^n}',
    hint: 'Der Radius ist der Grenzwert von $\\left|\\tfrac{a_n}{a_{n+1}}\\right|$.',
    correct: 1,
    options: [
      [
        [
          '\\left|\\frac{a_{n+1}}{a_n}\\right| = \\frac{n}{3(n+1)} \\to \\frac{1}{3}',
          'r = \\frac{1}{3}',
        ],
        'Bei diesem Quotienten muss am Ende noch der Kehrwert gebildet werden.',
      ],
      [['\\left|\\frac{a_n}{a_{n+1}}\\right| = \\frac{3(n+1)}{n} \\to 3', 'r = 3']],
      [
        ['\\left|\\frac{a_n}{a_{n+1}}\\right| = \\frac{n+1}{n} \\to 1', 'r = 1'],
        'Der Faktor $3^n$ im Nenner wurde vergessen.',
      ],
      [
        ['\\left|\\frac{a_n}{a_{n+1}}\\right| = \\frac{3(n+1)}{n} \\to \\infty', 'r = \\infty'],
        'Der Bruch $\\tfrac{n+1}{n}$ geht gegen 1, nicht gegen unendlich.',
      ],
    ],
  }),
  build({
    slug: 'series-geometric-002',
    topic: 'series',
    kind: 'single_correct_path',
    title: 'Reihe ab k = 1',
    prompt: 'Berechne den Wert der Reihe:',
    promptLatex: '\\sum_{k=1}^{\\infty} \\left(\\frac{1}{2}\\right)^k',
    hint: 'Die bekannte Formel beginnt bei $k = 0$.',
    correct: 3,
    options: [
      [['S = \\frac{1}{1-\\frac{1}{2}} = 2'], 'Der Summand für $k = 0$ gehört hier nicht dazu.'],
      [['S = \\frac{1}{1+\\frac{1}{2}} = \\frac{2}{3}'], 'Im Nenner steht $1 - q$, nicht $1 + q$.'],
      [
        ['S = \\frac{1}{1-\\frac{1}{2}} + 1 = 3'],
        'Der Summand für $k = 0$ muss abgezogen werden, nicht addiert.',
      ],
      [['S = \\frac{1}{1-\\frac{1}{2}} - 1 = 1']],
    ],
  }),
  build({
    slug: 'series-sine-001',
    topic: 'series',
    kind: 'quick_choice',
    title: 'Taylor von Sinus',
    prompt: 'Welches ist das Taylorpolynom 3. Grades um 0 von',
    promptLatex: 'f(x) = \\sin(x)',
    hint: 'Der Sinus ist ungerade, also gibt es nur ungerade Potenzen.',
    correct: 0,
    options: [
      [['x - \\frac{x^3}{6}']],
      [['x - \\frac{x^3}{3}'], 'Geteilt wird durch $3! = 6$, nicht durch 3.'],
      [['1 - \\frac{x^2}{2}'], 'Das gehört zum Kosinus.'],
      [['x + \\frac{x^3}{6}'], "Es ist $f'''(0) = -1$, deshalb steht dort ein Minus."],
    ],
  }),
  build({
    slug: 'series-convergence-001',
    topic: 'series',
    kind: 'quick_choice',
    title: 'Konvergenz erkennen',
    prompt: 'Welche dieser Reihen konvergiert?',
    hint: '$\\sum \\tfrac{1}{n^p}$ konvergiert genau für $p > 1$.',
    correct: 2,
    options: [
      [['\\sum_{n=1}^{\\infty} \\frac{1}{n}'], 'Die harmonische Reihe divergiert.'],
      [
        ['\\sum_{n=1}^{\\infty} \\frac{1}{\\sqrt{n}}'],
        'Hier ist $p = \\tfrac{1}{2}$, also kleiner als 1.',
      ],
      [['\\sum_{n=1}^{\\infty} \\frac{1}{n^2}']],
      [['\\sum_{n=1}^{\\infty} \\frac{n}{n+1}'], 'Die Summanden gehen gegen 1 statt gegen 0.'],
    ],
  }),
  build({
    slug: 'series-harmonic-001',
    topic: 'series',
    kind: 'find_error',
    title: 'Nullfolge reicht nicht',
    prompt: FIND_ERROR,
    promptLatex: '\\sum_{n=1}^{\\infty} \\frac{1}{n}',
    hint: 'Ist eine Nullfolge notwendig oder hinreichend für Konvergenz?',
    correct: 2,
    options: [
      [['a_n = \\frac{1}{n}'], 'Die Summanden sind richtig abgelesen.'],
      [['\\lim_{n\\to\\infty} \\frac{1}{n} = 0'], 'Der Grenzwert stimmt.'],
      [
        ['a_n \\to 0 \\;\\Rightarrow\\; \\text{Reihe konvergiert}'],
        'Eine Nullfolge ist notwendig, aber nicht hinreichend. Diese Reihe divergiert.',
      ],
      [['\\text{Der Reihenwert ist endlich.}'], FOLLOW_UP],
    ],
  }),
  build({
    slug: 'series-cosine-001',
    topic: 'series',
    kind: 'find_error',
    title: 'Taylor von Kosinus',
    prompt: 'Gesucht ist das Taylorpolynom 2. Grades um 0. Wo passiert der erste Fehler?',
    promptLatex: 'f(x) = \\cos(x)',
    hint: 'Leite zweimal ab und achte auf das Vorzeichen.',
    correct: 2,
    options: [
      [['f(0) = \\cos(0) = 1'], 'Der Funktionswert stimmt.'],
      [["f'(0) = -\\sin(0) = 0"], 'Die erste Ableitung stimmt.'],
      [["f''(0) = \\cos(0) = 1"], "Es ist $f''(x) = -\\cos(x)$, also $f''(0) = -1$."],
      [['T_2(x) = 1 + \\frac{x^2}{2}'], FOLLOW_UP],
    ],
  }),

  // Differentialgleichungen
  build({
    slug: 'ode-direct-001',
    topic: 'odes',
    kind: 'single_correct_path',
    title: 'Direkt integrieren',
    prompt: 'Löse das Anfangswertproblem:',
    promptLatex: "y' = 3x^2,\\quad y(0) = 1",
    hint: 'Rechts kommt kein $y$ vor.',
    correct: 1,
    options: [
      [
        ['y = 6x + C', 'y(0) = C = 1 \\;\\Rightarrow\\; y = 6x + 1'],
        'Die rechte Seite wurde abgeleitet statt integriert.',
      ],
      [['y = x^3 + C', 'y(0) = C = 1 \\;\\Rightarrow\\; y = x^3 + 1']],
      [['y = \\int 3x^2\\,dx = x^3'], 'Ohne Konstante ist $y(0) = 0$ und nicht 1.'],
      [
        ['y = C e^{x^3}', 'y(0) = C = 1 \\;\\Rightarrow\\; y = e^{x^3}'],
        "Das löst $y' = 3x^2\\,y$. Hier steht rechts aber kein $y$.",
      ],
    ],
  }),
  build({
    slug: 'ode-characteristic-001',
    topic: 'odes',
    kind: 'single_correct_path',
    title: 'Charakteristisches Polynom',
    prompt: 'Bestimme die allgemeine Lösung:',
    promptLatex: "y'' - 3y' + 2y = 0",
    hint: 'Setze $y = e^{\\lambda x}$ ein.',
    correct: 3,
    options: [
      [
        ['\\lambda_1 = -1,\\; \\lambda_2 = -2', 'y = c_1 e^{-x} + c_2 e^{-2x}'],
        'Die Vorzeichen sind vertauscht: $(\\lambda - 1)(\\lambda - 2) = 0$.',
      ],
      [
        ['\\lambda_1 = 1,\\; \\lambda_2 = 2', 'y = c_1 e^{x} \\cdot c_2 e^{2x}'],
        'Die beiden Lösungen werden addiert, nicht multipliziert.',
      ],
      [
        ['\\lambda = 1', 'y = (c_1 + c_2 x)\\,e^{x}'],
        'Die zweite Nullstelle $\\lambda = 2$ fehlt. Es gibt keine doppelte Nullstelle.',
      ],
      [['\\lambda_1 = 1,\\; \\lambda_2 = 2', 'y = c_1 e^{x} + c_2 e^{2x}']],
    ],
  }),
  build({
    slug: 'ode-decay-001',
    topic: 'odes',
    kind: 'quick_choice',
    title: 'Lineare DGL',
    prompt: 'Welche allgemeine Lösung hat die Gleichung?',
    promptLatex: "y' + y = 0",
    hint: "Umgestellt steht dort $y' = -y$.",
    correct: 2,
    options: [
      [['C e^{x}'], "Das löst $y' = y$. Das Vorzeichen passt nicht."],
      [['e^{-x} + C'], 'Die Konstante ist ein Faktor, kein Summand.'],
      [['C e^{-x}']],
      [['-C x'], 'Die Ableitung wäre konstant, $y$ selbst aber nicht.'],
    ],
  }),
  build({
    slug: 'ode-order-001',
    topic: 'odes',
    kind: 'quick_choice',
    title: 'Ordnung bestimmen',
    prompt: 'Welche Ordnung hat die Differentialgleichung?',
    promptLatex: "y''' + (y')^2 = x",
    hint: 'Es zählt die höchste Ableitung.',
    correct: 0,
    options: [
      [['3']],
      [['2'], 'Der Exponent 2 ist eine Potenz und hat mit der Ordnung nichts zu tun.'],
      [['1'], "Es kommt auch $y'''$ vor, und die höchste Ableitung zählt."],
      [['4'], 'Die Ordnungen der einzelnen Ableitungen werden nicht addiert.'],
    ],
  }),
  build({
    slug: 'ode-error-002',
    topic: 'odes',
    kind: 'find_error',
    title: 'Nullstellen prüfen',
    prompt: FIND_ERROR,
    promptLatex: "y'' + y' - 6y = 0",
    hint: 'Wann wird die Klammer $\\lambda + 3$ null?',
    correct: 2,
    options: [
      [['\\lambda^2 + \\lambda - 6 = 0'], 'Das charakteristische Polynom stimmt.'],
      [['(\\lambda + 3)(\\lambda - 2) = 0'], 'Richtig faktorisiert.'],
      [
        ['\\lambda_1 = 3,\\; \\lambda_2 = -2'],
        'Die Nullstellen sind $\\lambda_1 = -3$ und $\\lambda_2 = 2$.',
      ],
      [['y = c_1 e^{3x} + c_2 e^{-2x}'], FOLLOW_UP],
    ],
  }),
  build({
    slug: 'ode-error-003',
    topic: 'odes',
    kind: 'find_error',
    title: 'Anfangswert einsetzen',
    prompt: FIND_ERROR,
    promptLatex: "y' = 4y,\\quad y(0) = 5",
    hint: 'Was ergibt $e^{4x}$ an der Stelle 0?',
    correct: 3,
    options: [
      [['\\int \\frac{1}{y}\\,dy = \\int 4\\,dx'], 'Die Variablen sind sauber getrennt.'],
      [['\\ln|y| = 4x + c'], 'Beide Seiten sind richtig integriert.'],
      [['y = C e^{4x}'], 'Die Konstante steht richtig als Faktor.'],
      [
        ['y(0) = C e^4 = 5 \\;\\Rightarrow\\; C = 5e^{-4}'],
        'Es ist $e^{4 \\cdot 0} = 1$, also gilt $C = 5$.',
      ],
    ],
  }),

  // Eigenwerte
  build({
    slug: 'eigen-triangular-001',
    topic: 'eigenvalues',
    kind: 'single_correct_path',
    title: 'Dreiecksmatrix',
    prompt: 'Bestimme die Eigenwerte von',
    promptLatex: 'A = \\begin{pmatrix} 3 & 5 \\\\ 0 & -1 \\end{pmatrix}',
    hint: 'Unter der Diagonale steht eine Null.',
    correct: 0,
    options: [
      [['(3-\\lambda)(-1-\\lambda) = 0', '\\lambda_1 = 3,\\; \\lambda_2 = -1']],
      [
        ['(3-\\lambda)(-1-\\lambda) = 0', '\\lambda_1 = 3,\\; \\lambda_2 = 1'],
        'Aus $-1 - \\lambda = 0$ folgt $\\lambda = -1$.',
      ],
      [
        ['(3-\\lambda)(-1-\\lambda) - 5 = 0', '\\lambda_1 = 4,\\; \\lambda_2 = -2'],
        'Die Nebendiagonale liefert $5 \\cdot 0 = 0$, nicht 5.',
      ],
      [['\\lambda = 3 + (-1) = 2'], 'Das ist die Spur, also die Summe der beiden Eigenwerte.'],
    ],
  }),
  build({
    slug: 'eigen-inverse-001',
    topic: 'eigenvalues',
    kind: 'single_correct_path',
    title: 'Inverse Matrix',
    prompt: 'Bestimme die Inverse von',
    promptLatex: 'A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 1 \\end{pmatrix}',
    hint: 'Diagonale tauschen, Nebendiagonale negieren, durch $\\det A$ teilen.',
    correct: 2,
    options: [
      [
        ['\\det A = 1', 'A^{-1} = \\begin{pmatrix} 1 & 1 \\\\ 1 & 2 \\end{pmatrix}'],
        'Die Nebendiagonale muss das Vorzeichen wechseln.',
      ],
      [
        ['\\det A = 3', 'A^{-1} = \\frac{1}{3}\\begin{pmatrix} 1 & -1 \\\\ -1 & 2 \\end{pmatrix}'],
        'Die Determinante ist $2 \\cdot 1 - 1 \\cdot 1 = 1$.',
      ],
      [['\\det A = 1', 'A^{-1} = \\begin{pmatrix} 1 & -1 \\\\ -1 & 2 \\end{pmatrix}']],
      [
        ['\\det A = 1', 'A^{-1} = \\begin{pmatrix} 2 & -1 \\\\ -1 & 1 \\end{pmatrix}'],
        'Die Einträge der Hauptdiagonale müssen noch getauscht werden.',
      ],
    ],
  }),
  build({
    slug: 'eigen-product-001',
    topic: 'eigenvalues',
    kind: 'quick_choice',
    title: 'Eigenwerte und Determinante',
    prompt: 'Eine $2 \\times 2$-Matrix hat die Eigenwerte 2 und 5. Wie groß ist ihre Determinante?',
    hint: 'Denk an eine Diagonalmatrix mit diesen Eigenwerten.',
    correct: 1,
    options: [
      [['7'], 'Die Summe der Eigenwerte ist die Spur.'],
      [['10']],
      [['3'], 'Die Differenz der Eigenwerte spielt hier keine Rolle.'],
      [['\\frac{1}{10}'], 'Das ist die Determinante der inversen Matrix.'],
    ],
  }),
  build({
    slug: 'eigen-multiply-001',
    topic: 'eigenvalues',
    kind: 'quick_choice',
    title: 'Eigenwert ablesen',
    prompt: 'Zu welchem Eigenwert von $A$ gehört der Eigenvektor $v$?',
    promptLatex:
      'A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 1 \\end{pmatrix},\\; v = \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}',
    hint: 'Berechne $A v$ und vergleiche mit $v$.',
    correct: 3,
    options: [
      [['1'], 'Das ist nur der Eintrag auf der Diagonale.'],
      [['2'], 'Das ist nur der Eintrag auf der Nebendiagonale.'],
      [['-1'], 'Dieser Eigenwert gehört zum Eigenvektor $(1, -1)^T$.'],
      [['3']],
    ],
  }),
  build({
    slug: 'eigen-error-002',
    topic: 'eigenvalues',
    kind: 'find_error',
    title: 'Determinante prüfen',
    prompt: FIND_ERROR,
    promptLatex: '\\det \\begin{pmatrix} 4 & 2 \\\\ 3 & 1 \\end{pmatrix}',
    hint: 'Rechne die letzte Differenz noch einmal nach.',
    correct: 3,
    options: [
      [['\\det A = ad - bc'], 'Die Formel stimmt.'],
      [['\\det A = 4 \\cdot 1 - 2 \\cdot 3'], 'Richtig eingesetzt.'],
      [['\\det A = 4 - 6'], 'Beide Produkte stimmen.'],
      [['\\det A = 2'], 'Das Vorzeichen fehlt: $4 - 6 = -2$.'],
    ],
  }),
  build({
    slug: 'eigen-error-003',
    topic: 'eigenvalues',
    kind: 'find_error',
    title: 'Polynom faktorisieren',
    prompt: FIND_ERROR,
    promptLatex: 'A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}',
    hint: 'Multipliziere die Klammern zur Probe wieder aus.',
    correct: 2,
    options: [
      [['(4-\\lambda)(3-\\lambda) - 2 = 0'], 'Die Determinante ist richtig aufgestellt.'],
      [['\\lambda^2 - 7\\lambda + 10 = 0'], 'Richtig ausmultipliziert.'],
      [['(\\lambda - 2)(\\lambda + 5) = 0'], 'Richtig ist $(\\lambda - 2)(\\lambda - 5) = 0$.'],
      [['\\lambda_1 = 2,\\; \\lambda_2 = -5'], FOLLOW_UP],
    ],
  }),
]
