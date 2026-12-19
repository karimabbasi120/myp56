// Language acquisition papers (French and Spanish). 96 marks in 1 hour 45 minutes:
//   Listening  criterion A, 32 marks: one video, facts (14) then analysis (18)
//   Reading    criterion B, 32 marks: two texts (12 each), then questions
//              linking a text to the video (8)
//   Writing    criterion D, 32 marks: one task chosen from two
// Emergent (phases 1 to 2), capable (3 to 4) and proficient (5 to 6) are
// separate papers. Only the criterion totals are fixed by the exam, so the
// mix of question types varies. The listening is a real video embedded from
// YouTube, chosen because it has a single audio track (no English dub) and
// is shown without subtitles. The reading texts are written for these papers.
import { PHASES, WORD_GUIDE, D_BANDS } from './mockLangKit'
import { FRENCH_SETS } from './mockFrench'
import { SPANISH_SETS } from './mockSpanish'

export { PHASES, phaseName } from './mockLangKit'

export const LANGUAGE_SETS = [...FRENCH_SETS, ...SPANISH_SETS]

const UI = {
  french: {
    hl: 'fr',
    watch: 'Regardez la vidéo autant de fois que nécessaire. Répondez en français.',
    same: 'Ces questions portent sur la même vidéo.',
    read: 'Lisez le texte, puis répondez en français.',
    link: 'Ces questions portent sur un texte écrit et sur la vidéo.',
    context: (c) => `Contexte mondial : ${c}.`,
    choose: (w) => `Choisissez UNE tâche. Écrivez environ ${w} mots.`,
    task: (i, w) => `Tâche ${i} : ${w.task}\nParlez de : ${w.must.join(' ; ')}.`,
    number: 'Au début de votre réponse, écrivez le numéro de la tâche.',
  },
  spanish: {
    hl: 'es',
    watch: 'Mira el vídeo tantas veces como necesites. Responde en español.',
    same: 'Estas preguntas son sobre el mismo vídeo.',
    read: 'Lee el texto y responde en español.',
    link: 'Estas preguntas son sobre un texto escrito y sobre el vídeo.',
    context: (c) => `Contexto global: ${c}.`,
    choose: (w) => `Elige UNA tarea. Escribe unas ${w} palabras.`,
    task: (i, w) => `Tarea ${i}: ${w.task}\nHabla de: ${w.must.join('; ')}.`,
    number: 'Al principio de tu respuesta, escribe el número de la tarea.',
  },
}

// French typography: a thin space before : ; ! ? and inside « ».
const typeset = (s) => s.replace(/ ([:;!?»])/g, '\u202f$1').replace(/« /g, '«\u202f')
const fr = (x) =>
  typeof x === 'string' ? typeset(x) : Array.isArray(x) ? x.map(fr) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, k === 'src' || k === 'id' ? v : fr(v)])) : x

export function buildLanguagePaper({ subject, level, recent, shuffle }) {
  const ui = UI[subject]
  if (!ui) return null
  const phase = PHASES.some((p) => p.id === level) ? level : 'capable'
  const sets = shuffle(LANGUAGE_SETS.filter((s) => s.subject === subject && s.phase === phase))
  const set = sets.find((s) => !recent.has(s.id)) ?? sets[0]
  if (!set) return null

  // Choice answers are written first; shuffle them and remember where the
  // right one landed.
  const ready = (criterion) => (q) => {
    if (q.type !== 'select' || q.fixed) return { ...q, criterion }
    const options = shuffle(q.options)
    return { ...q, criterion, options, answer: options.indexOf(q.options[0]) }
  }
  const { video } = set
  const youtube = { id: video.id, start: video.start, end: video.end, lang: ui.hl, title: video.title, channel: video.channel, info: video.info }
  const W = WORD_GUIDE[phase]

  const questions = [
    { title: 'Listening: understanding the video', minutes: 15, intro: ui.watch, youtube, parts: video.facts.map(ready('A')) },
    { title: 'Listening: how the speakers communicate', minutes: 20, intro: ui.same, youtube, parts: video.analysis.map(ready('A')) },
    { title: 'Reading: Text A', minutes: 12, intro: ui.read, passage: { written: true, ...set.textA }, parts: set.textA.questions.map(ready('B')) },
    { title: 'Reading: Text B', minutes: 12, intro: ui.read, passage: { written: true, ...set.textB }, parts: set.textB.questions.map(ready('B')) },
    { title: 'Reading: comparing texts', minutes: 11, intro: ui.link, parts: set.compare.map(ready('B')) },
    {
      title: 'Writing', minutes: 35, intro: ui.context(set.context),
      parts: [{
        type: 'extended', criterion: 'D', marks: 32, split: { D: 32 }, wordGuide: W, command: '',
        prompt: `${ui.choose(W)}\n\n${set.writing.map((w, i) => ui.task(i + 1, w)).join('\n\n')}\n\n${ui.number}`,
        markscheme: ['Mark against the expectations for your phase, not a native speaker', 'Covers every point listed for the task', 'Format, register and tone suit the text type and reader', 'Quality matters more than length: cut filler'],
        bands: { D: D_BANDS },
      }],
    },
  ]

  return {
    blockIds: [set.id],
    level: phase,
    questions: (subject === 'french' ? fr(questions) : questions).map((q, i) => ({
      ...q,
      id: `q${i + 1}`,
      parts: q.parts.map((p, j) => ({ ...p, id: `${i + 1}.${j + 1}` })),
    })),
  }
}
