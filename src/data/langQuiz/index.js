// French and Spanish quiz questions, each tagged with the level it suits, so a
// student only sees questions for the level they chose (languagePhase).
import { FR_EMERGENT } from './frEmergent'
import { FR_CAPABLE } from './frCapable'
import { FR_PROFICIENT } from './frProficient'
import { ES_EMERGENT } from './esEmergent'
import { ES_CAPABLE } from './esCapable'
import { ES_PROFICIENT } from './esProficient'

const ids = (prefix, numbers) => numbers.split(' ').map((n) => `${prefix}-${n}`)

// The earlier banks (frV, fr2, spV, es2) were written without a level. Each one
// is placed here; anything not listed is Capable, the level they were aimed at.
const EMERGENT = new Set([
  ...ids('frV', '5 21 23'),
  ...ids('fr2', '2 3 4 5 7 9 11 12 18 24 25 26 28 29 30 35 36 37 38 40 41 46 47 56 58 59 61 62 63 64 69 70 71 74 77 78 81 83 84'),
  ...ids('spV', '5 21 23'),
  ...ids('es2', '2 3 4 5 6 7 8 9 10 11 12 16 18 25 26 28 29 37 39 40 41 42 43 45 51 59 60 61 63 64 71 75 79 80 82 84 85'),
])
const PROFICIENT = new Set([
  ...ids('frV', '13 14 20 25 26'),
  ...ids('fr2', '32 34 51 52 87 88'),
  ...ids('spV', '13 14 15 20 25 26'),
  ...ids('es2', '33 53 54 55 62 90'),
])
// Questions that repeat another one in the same bank.
const REPEATS = new Set([
  ...ids('fr2', '1 14 17 27 72 73 75 76 80 82 89 90'),
  ...ids('es2', '1 13 17 30 70 72 73 74 76 77 78 81 83 87 89 91'),
])

export const levelled = (questions) =>
  questions
    .filter((q) => !REPEATS.has(q.id))
    .map((q) => ({
      ...q,
      phase: EMERGENT.has(q.id) ? 'emergent' : PROFICIENT.has(q.id) ? 'proficient' : 'capable',
    }))

export const LEVEL_QUESTIONS = [
  ...FR_EMERGENT,
  ...FR_CAPABLE,
  ...FR_PROFICIENT,
  ...ES_EMERGENT,
  ...ES_CAPABLE,
  ...ES_PROFICIENT,
]
