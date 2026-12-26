import katex from 'katex'

export interface TextSegment {
  type: 'text' | 'math'
  value: string
}

/** Wandelt LaTeX in HTML um. Ungültiges LaTeX wird angezeigt statt eine Exception zu werfen. */
export function renderLatex(latex: string, displayMode = false): string {
  return katex.renderToString(latex, { displayMode, throwOnError: false, trust: false })
}

/** Zerlegt „Text mit $x^2$“ in Text- und Formelabschnitte. */
export function splitMathText(text: string): TextSegment[] {
  return text
    .split('$')
    .map((value, index): TextSegment => ({ type: index % 2 ? 'math' : 'text', value }))
    .filter((segment) => segment.value !== '')
}
