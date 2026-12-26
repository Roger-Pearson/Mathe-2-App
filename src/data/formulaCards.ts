import type { FormulaCardData } from '@/types/learning'

export function createFormulaCards(): FormulaCardData[] {
  return [
    {
      id: 'fundamental-theorem',
      topic: 'integrals',
      title: 'Hauptsatz',
      latex: '\\int_a^b f(x)\\,dx = F(b) - F(a)',
      usage: 'Immer, wenn du eine Stammfunktion $F$ kennst.',
      collected: true,
    },
    {
      id: 'substitution',
      topic: 'integrals',
      title: 'Substitution',
      latex: "\\int_a^b f(g(x))\\,g'(x)\\,dx = \\int_{g(a)}^{g(b)} f(u)\\,du",
      usage: 'Wenn neben einer verketteten Funktion ihre innere Ableitung steht.',
      collected: false,
    },
    {
      id: 'integration-by-parts',
      topic: 'integrals',
      title: 'Partielle Integration',
      latex: "\\int u\\,v'\\,dx = u\\,v - \\int u'\\,v\\,dx",
      usage: 'Bei Produkten, von denen ein Faktor beim Ableiten einfacher wird.',
      collected: false,
    },
    {
      id: 'geometric-series',
      topic: 'series',
      title: 'Geometrische Reihe',
      latex: '\\sum_{k=0}^{\\infty} q^k = \\frac{1}{1-q}',
      usage: 'Nur für $|q| < 1$, sonst divergiert die Reihe.',
      collected: true,
    },
    {
      id: 'taylor',
      topic: 'series',
      title: 'Taylorreihe',
      latex: '\\sum_{n=0}^{\\infty} \\frac{f^{(n)}(a)}{n!}(x-a)^n',
      usage: 'Um eine Funktion nahe bei $a$ durch ein Polynom zu ersetzen.',
      collected: false,
    },
    {
      id: 'separation',
      topic: 'odes',
      title: 'Trennung der Variablen',
      latex: '\\int \\frac{dy}{g(y)} = \\int f(x)\\,dx',
      usage: "Wenn sich die Gleichung als $y' = f(x)\\,g(y)$ schreiben lässt.",
      collected: false,
    },
    {
      id: 'eigenvalue-equation',
      topic: 'eigenvalues',
      title: 'Eigenwerte',
      latex: '\\det(A - \\lambda E) = 0',
      usage: 'Die Lösungen $\\lambda$ sind genau die Eigenwerte von $A$.',
      collected: false,
    },
    {
      id: 'determinant',
      topic: 'eigenvalues',
      title: 'Determinante 2×2',
      latex: '\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc',
      usage: 'Ist sie 0, dann ist die Matrix nicht invertierbar.',
      collected: false,
    },
  ]
}
