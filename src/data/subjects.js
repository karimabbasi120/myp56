// The MYP subject groups the app actually assesses. Arts, PHE and Design are
// deliberately excluded - they aren't examined in a way this app can practise.

export const SUBJECT_MODEL = [
  {
    group: 'langlit',
    groupName: 'Language & Literature',
    blurb: 'Your primary language of study.',
    subjects: [{ id: 'english', name: 'English' }],
  },
  {
    group: 'langacq',
    groupName: 'Language Acquisition',
    blurb: 'Your additional modern language. Choose one.',
    // Students study a single acquisition language, so picking one clears
    // the other rather than adding to it.
    exclusive: true,
    // Each phase band sits a different paper.
    levelled: true,
    levelKey: 'languagePhase',
    defaultLevel: 'capable',
    levels: [
      { id: 'emergent', name: 'Emergent', hint: 'Phases 1 to 2' },
      { id: 'capable', name: 'Capable', hint: 'Phases 3 to 4' },
      { id: 'proficient', name: 'Proficient', hint: 'Phases 5 to 6' },
    ],
    subjects: [
      { id: 'french', name: 'French' },
      { id: 'spanish', name: 'Spanish' },
    ],
  },
  {
    group: 'indsoc',
    groupName: 'Individuals & Societies',
    blurb: 'Humanities subjects.',
    subjects: [
      { id: 'history', name: 'History' },
      { id: 'geography', name: 'Geography' },
    ],
  },
  {
    group: 'sciences',
    groupName: 'Sciences',
    blurb: 'Choose any you study.',
    subjects: [
      { id: 'biology', name: 'Biology' },
      { id: 'chemistry', name: 'Chemistry' },
      { id: 'physics', name: 'Physics' },
    ],
  },
  {
    group: 'math',
    groupName: 'Mathematics',
    blurb: 'Pick your level - Extended covers the Standard content plus more.',
    // Mathematics is levelled rather than split into separate subjects.
    levelled: true,
    levelKey: 'mathsLevel',
    defaultLevel: 'standard',
    subjects: [{ id: 'mathematics', name: 'Mathematics' }],
    levels: [
      { id: 'standard', name: 'Standard' },
      { id: 'extended', name: 'Extended' },
    ],
  },
]

// The level a student has set for a subject, as a label: Extended, Capable.
export function levelLabel(id, { mathsLevel, languagePhase } = {}) {
  const g = SUBJECT_MODEL.find((x) => x.levelled && x.subjects.some((s) => s.id === id))
  if (!g) return null
  const chosen = g.levelKey === 'mathsLevel' ? mathsLevel : languagePhase
  return g.levels.find((l) => l.id === (chosen ?? g.defaultLevel))?.name ?? null
}

export const ALL_SUBJECT_IDS = SUBJECT_MODEL.flatMap((g) =>
  g.subjects.map((s) => s.id),
)

export const subjectDisplayName = (id) => {
  for (const g of SUBJECT_MODEL) {
    const s = g.subjects.find((x) => x.id === id)
    if (s) return s.name
  }
  return id
}

export const groupOf = (id) =>
  SUBJECT_MODEL.find((g) => g.subjects.some((s) => s.id === id))?.group ?? null

export const groupNameOf = (id) =>
  SUBJECT_MODEL.find((g) => g.subjects.some((s) => s.id === id))?.groupName ?? ''

// A question is available to the student if it carries no level restriction, or
// if its levels include the level the student is studying. Standard students
// never see Extended-only content; Extended students see everything. French and
// Spanish questions belong to one level each (Emergent, Capable, Proficient).
export function questionMatchesLevel(question, mathsLevel, languagePhase) {
  if (question.phase) return question.phase === (languagePhase ?? 'capable')
  if (question.subject !== 'mathematics') return true
  if (!question.levels) return true
  return question.levels.includes(mathsLevel ?? 'standard')
}
