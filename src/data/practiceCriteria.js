// Which MYP criteria are meaningfully testable in short-answer practice, per
// subject. Criteria that are process- or performance-based (e.g. Maths C
// Communicating, Language Acquisition Speaking) can't be quizzed with recall
// questions - those live in the Mock section or not at all.

export const PRACTICE_CRITERIA = {
  biology: [
    { id: 'A', name: 'Knowing & understanding', blurb: 'Recall and apply scientific knowledge.' },
    { id: 'B', name: 'Inquiring & designing', blurb: 'Variables, hypotheses and method design.' },
    { id: 'C', name: 'Processing & evaluating', blurb: 'Data, graphs, conclusions and evaluation.' },
    { id: 'D', name: 'Reflecting on impacts', blurb: 'Science in society and the environment.' },
  ],
  chemistry: [
    { id: 'A', name: 'Knowing & understanding', blurb: 'Recall and apply scientific knowledge.' },
    { id: 'B', name: 'Inquiring & designing', blurb: 'Variables, hypotheses and method design.' },
    { id: 'C', name: 'Processing & evaluating', blurb: 'Data, graphs, conclusions and evaluation.' },
    { id: 'D', name: 'Reflecting on impacts', blurb: 'Science in society and the environment.' },
  ],
  physics: [
    { id: 'A', name: 'Knowing & understanding', blurb: 'Recall and apply scientific knowledge.' },
    { id: 'B', name: 'Inquiring & designing', blurb: 'Variables, hypotheses and method design.' },
    { id: 'C', name: 'Processing & evaluating', blurb: 'Data, graphs, conclusions and evaluation.' },
    { id: 'D', name: 'Reflecting on impacts', blurb: 'Science in society and the environment.' },
  ],
  mathematics: [
    { id: 'A', name: 'Knowing & understanding', blurb: 'Apply the right maths to solve problems.' },
    { id: 'B', name: 'Investigating patterns', blurb: 'Find rules, generalise and justify.' },
    // No criterion C - Communicating is about presentation of working, which
    // can't be assessed by short-answer questions.
    { id: 'D', name: 'Applying in real life', blurb: 'Model real situations and judge the answer.' },
  ],
  english: [
    { id: 'A', name: 'Analysing', blurb: 'Techniques, effect, purpose and audience.' },
    { id: 'B', name: 'Organizing', blurb: 'Structure, cohesion and conventions.' },
    // C (Producing text) is creative writing - mock/extended tasks only.
    { id: 'D', name: 'Using language', blurb: 'Register, syntax, accuracy and precision.' },
  ],
  history: [
    { id: 'A', name: 'Knowing & understanding', blurb: 'Terminology, events and causation.' },
    { id: 'B', name: 'Investigating', blurb: 'Research questions, sources and action plans.' },
    { id: 'C', name: 'Communicating', blurb: 'Text types, structure and referencing.' },
    { id: 'D', name: 'Thinking critically', blurb: 'Sources, perspectives and interpretations.' },
  ],
  geography: [
    { id: 'A', name: 'Knowing & understanding', blurb: 'Terminology, processes and examples.' },
    { id: 'B', name: 'Investigating', blurb: 'Fieldwork questions, methods and reliability.' },
    { id: 'C', name: 'Communicating', blurb: 'Presenting data and writing for an audience.' },
    { id: 'D', name: 'Thinking critically', blurb: 'Data, sources and evaluating arguments.' },
  ],
  // Language acquisition isn't split by MYP criterion here (listening and
  // speaking can't be practised this way). Instead: vocabulary and grammar.
  french: [
    { id: 'V', name: 'Vocabulary', blurb: 'Core words, phrases and meaning in context.' },
    { id: 'G', name: 'Grammar', blurb: 'Tenses, pronouns, agreement and the structures examiners reward.' },
  ],
  spanish: [
    { id: 'V', name: 'Vocabulary', blurb: 'Core words, phrases and meaning in context.' },
    { id: 'G', name: 'Grammar', blurb: 'Tenses, pronouns, agreement and the structures examiners reward.' },
  ],
}

export const criteriaFor = (subjectId) => PRACTICE_CRITERIA[subjectId] ?? []

export const criterionName = (subjectId, criterionId) =>
  criteriaFor(subjectId).find((c) => c.id === criterionId)?.name ?? criterionId

// Language acquisition subjects (practised as vocabulary + grammar).
export const isVocabSubject = (subjectId) =>
  subjectId === 'french' || subjectId === 'spanish'
