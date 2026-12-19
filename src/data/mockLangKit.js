// Shared pieces for the language acquisition papers.

export const PHASES = [
  { id: 'emergent', name: 'Emergent', phases: 'Phases 1 to 2' },
  { id: 'capable', name: 'Capable', phases: 'Phases 3 to 4' },
  { id: 'proficient', name: 'Proficient', phases: 'Phases 5 to 6' },
]

export const phaseName = (id) => PHASES.find((p) => p.id === id)?.name ?? 'Capable'

const TF = {
  french: { ask: 'Vrai ou faux ?', yes: 'Vrai', no: 'Faux', justify: 'Justifiez votre réponse avec des mots du texte.', quote: (q) => `« ${q} »` },
  spanish: { ask: '¿Verdadero o falso?', yes: 'Verdadero', no: 'Falso', justify: 'Justifica tu respuesta con palabras del texto.', quote: (q) => `«${q}»` },
}

// Question helpers. Answers to choice questions are written first and
// shuffled when the paper is built.
export function kit(lang) {
  const t = TF[lang]
  const pick = (prompt, options, marks = 1) => ({ type: 'select', prompt, options, marks })
  const short = (prompt, marks, markscheme, reject) => ({ type: 'short', prompt, marks, markscheme, ...(reject && { reject }) })
  const trueFalse = (statement, isTrue, quote) => [
    { type: 'select', prompt: `${t.ask} ${statement}`, options: [t.yes, t.no], answer: isTrue ? 0 : 1, fixed: true, marks: 1 },
    ...(quote ? [short(t.justify, 1, [t.quote(quote)])] : []),
  ]
  return { pick, short, trueFalse }
}

export const WORD_GUIDE = { emergent: 175, capable: 225, proficient: 300 }

export const D_BANDS = [
  ['29-32', 'Relevant, detailed and fully developed ideas. Wide range of vocabulary and complex structures, used accurately. Logical organisation. Format, register and tone fully suit the audience and purpose'],
  ['25-28', 'Relevant, well-developed ideas. Good range of vocabulary and structures, with few errors. Well organised, with a suitable format and register'],
  ['21-24', 'Mostly relevant ideas with some development. Varied vocabulary and some complex structures; errors rarely affect meaning. Format mostly appropriate'],
  ['17-20', 'Relevant ideas, some developed. Adequate vocabulary, mostly simple structures, some errors. Some organisation'],
  ['13-16', 'Some relevant ideas with little development. Limited vocabulary; errors sometimes affect meaning. Basic organisation'],
  ['9-12', 'Few relevant ideas. Basic vocabulary and frequent errors. Little awareness of format'],
  ['5-8', 'Very limited ideas and language; meaning often unclear'],
  ['1-4', 'Isolated words or phrases; does not address the task'],
]
