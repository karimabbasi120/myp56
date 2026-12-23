// Subject-specific practice questions for the MYP.
// Each question: subject id, topic, prompt, options[], answer (index into
// options), and an explanation shown after answering. Options are shuffled at
// runtime, so the answer index here is just the position in this list.

import { SUBJECT_GROUPS } from './subjectGroups'
import { SCIENCE_QUESTIONS } from './questionsSciences'
import { OTHER_QUESTIONS } from './questionsOther'
import { LANGUAGE_QUESTIONS } from './questionsLanguages'
import { EXPANSION_QUESTIONS } from './questionsExpansion'
import { BIOLOGY_BANK } from './bank/biology'
import { CHEMISTRY_BANK } from './bank/chemistry'
import { PHYSICS_BANK } from './bank/physics'
import { MATHEMATICS_BANK } from './bank/mathematics'
import { HISTORY_BANK } from './bank/history'
import { GEOGRAPHY_BANK } from './bank/geography'
import { ENGLISH_BANK } from './bank/english'
import { FRENCH_BANK } from './bank/french'
import { SPANISH_BANK } from './bank/spanish'
import { BIOLOGY_BANK_2 } from './bank/biology2'
import { CHEMISTRY_BANK_2 } from './bank/chemistry2'
import { PHYSICS_BANK_2 } from './bank/physics2'
import { MATHEMATICS_BANK_2 } from './bank/mathematics2'
import { HISTORY_BANK_2 } from './bank/history2'
import { GEOGRAPHY_BANK_2 } from './bank/geography2'
import { GEOGRAPHY_BANK_3 } from './bank/geography3'
import { levelled, LEVEL_QUESTIONS } from './langQuiz'
import { questionMatchesLevel } from './subjects'
import { unitOf } from './units'

// Specific subjects a student can pick, each mapped to a subject group.
export const QUIZ_SUBJECTS = [
  { id: 'biology', name: 'Biology', group: 'sciences' },
  { id: 'chemistry', name: 'Chemistry', group: 'sciences' },
  { id: 'physics', name: 'Physics', group: 'sciences' },
  { id: 'mathematics', name: 'Mathematics', group: 'math' },
  { id: 'history', name: 'History', group: 'indsoc' },
  { id: 'geography', name: 'Geography', group: 'indsoc' },
  { id: 'english', name: 'English (Lang & Lit)', group: 'langlit' },
  { id: 'french', name: 'French', group: 'langacq' },
  { id: 'spanish', name: 'Spanish', group: 'langacq' },
]

export const subjectName = (id) =>
  QUIZ_SUBJECTS.find((s) => s.id === id)?.name ?? id

export const subjectGroupName = (subjectId) => {
  const g = QUIZ_SUBJECTS.find((s) => s.id === subjectId)?.group
  return SUBJECT_GROUPS.find((sg) => sg.id === g)?.name ?? ''
}


// Every question is criterion-tagged and written to the MYP Year 4-5 standard.
// The earlier untagged sets were retired in favour of questionsExpansion.js
// because they were pitched at roughly grade 5-8: single-fact recall such as
// "what is the SI unit of force" and one-step arithmetic such as "what is 2 cubed".
export const QUESTIONS = [
  ...SCIENCE_QUESTIONS,
  ...OTHER_QUESTIONS,
  ...levelled([...LANGUAGE_QUESTIONS, ...FRENCH_BANK, ...SPANISH_BANK]),
  ...LEVEL_QUESTIONS,
  ...EXPANSION_QUESTIONS,
  ...BIOLOGY_BANK,
  ...CHEMISTRY_BANK,
  ...PHYSICS_BANK,
  ...MATHEMATICS_BANK,
  ...HISTORY_BANK,
  ...GEOGRAPHY_BANK,
  ...ENGLISH_BANK,
  ...BIOLOGY_BANK_2,
  ...CHEMISTRY_BANK_2,
  ...PHYSICS_BANK_2,
  ...MATHEMATICS_BANK_2,
  ...HISTORY_BANK_2,
  ...GEOGRAPHY_BANK_2, ...GEOGRAPHY_BANK_3,
]

// Filter by subject, optionally by criterion, and always respect the student's
// level in Mathematics and in French or Spanish.
export function questionsFor({
  subjects = [],
  criterion = null,
  topic = null,
  mathsLevel = 'standard',
  languagePhase = 'capable',
} = {}) {
  return QUESTIONS.filter((q) => {
    if (!subjects.includes(q.subject)) return false
    if (criterion && q.criterion !== criterion) return false
    if (topic && unitOf(q) !== topic) return false
    return questionMatchesLevel(q, mathsLevel, languagePhase)
  })
}

export function questionsForSubjects(subjectIds, mathsLevel = 'standard', languagePhase = 'capable') {
  return questionsFor({ subjects: subjectIds, mathsLevel, languagePhase })
}

export function countBySubject(mathsLevel = 'standard', languagePhase = 'capable') {
  const counts = {}
  for (const q of QUESTIONS) {
    if (!questionMatchesLevel(q, mathsLevel, languagePhase)) continue
    counts[q.subject] = (counts[q.subject] ?? 0) + 1
  }
  return counts
}

// How many questions exist for one subject + criterion pair.
export function countByCriterion(subjectId, mathsLevel = 'standard', languagePhase = 'capable') {
  const counts = {}
  for (const q of QUESTIONS) {
    if (q.subject !== subjectId) continue
    if (!questionMatchesLevel(q, mathsLevel, languagePhase)) continue
    counts[q.criterion] = (counts[q.criterion] ?? 0) + 1
  }
  return counts
}

// Revision units available for the current subject/criterion choice, biggest
// first, so students can drill one area (e.g. just "Electricity").
export function topicsFor({ subjects = [], criterion = null, mathsLevel = 'standard', languagePhase = 'capable' } = {}) {
  const counts = new Map()
  for (const q of questionsFor({ subjects, criterion, mathsLevel, languagePhase })) {
    const unit = unitOf(q)
    counts.set(unit, (counts.get(unit) ?? 0) + 1)
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([name, count]) => ({ name, count }))
}
