// A mock in progress, kept on this device so a refresh, a closed tab or a flat
// battery doesn't lose it. One per subject.
//
// localStorage rather than Dexie on purpose: it writes before the page can go
// away. The paper is stored once; the work (answers, marks, time left) is small
// and rewritten as it changes.

const paperKey = (subject) => `mock:${subject}:paper`
const workKey = (subject) => `mock:${subject}:work`

const read = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key))
  } catch {
    return null
  }
}

const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false // storage is full or blocked; the paper still works
  }
}

export function savePaper(paper) {
  clearDraft(paper.subject)
  return write(paperKey(paper.subject), paper)
}

export const saveWork = (subject, work) => write(workKey(subject), work)

export function loadDraft(subject) {
  const paper = read(paperKey(subject))
  const work = read(workKey(subject))
  return paper?.questions && work ? { paper, ...work } : null
}

export function clearDraft(subject) {
  try {
    localStorage.removeItem(paperKey(subject))
    localStorage.removeItem(workKey(subject))
  } catch {
    /* nothing stored */
  }
}

const isAnswered = (v) =>
  typeof v === 'string' ? v.trim() !== '' : v !== undefined && v !== null

// What to say about an unfinished paper: "3 answers, 88 minutes left".
export function draftSummary(draft) {
  const n = Object.values(draft.answers ?? {}).filter(isAnswered).length
  const answers = `${n} answer${n === 1 ? '' : 's'}`
  if (draft.phase === 'review') return `${answers}, ready to mark`
  const mins = Math.ceil(draft.secondsLeft / 60)
  return `${answers}, ${mins} minute${mins === 1 ? '' : 's'} left`
}

// Starting again throws away the unfinished paper, so check first if it has work in it.
export function okToReplace(draft) {
  if (!draft || !Object.values(draft.answers ?? {}).some(isAnswered)) return true
  return window.confirm('Start a new paper? Your unfinished paper and its answers will be deleted.')
}
