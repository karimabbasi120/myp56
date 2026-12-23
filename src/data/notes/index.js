import { BIOLOGY_NOTES } from './biology'
import { CHEMISTRY_NOTES } from './chemistry'
import { PHYSICS_NOTES } from './physics'
import { MATHEMATICS_NOTES } from './mathematics'
import { HISTORY_NOTES } from './history'
import { GEOGRAPHY_NOTES } from './geography'
import { ENGLISH_NOTES } from './english'
import { FRENCH_NOTES } from './french'
import { SPANISH_NOTES } from './spanish'
import { BIOLOGY_ACTIVE, CHEMISTRY_ACTIVE, PHYSICS_ACTIVE, SCIENCE_SKILLS_ACTIVE } from './active/sciences'
import { MATHEMATICS_ACTIVE } from './active/maths'
import { GEOGRAPHY_ACTIVE } from './active/geography'
import { HISTORY_ACTIVE, ENGLISH_ACTIVE } from './active/humanities'
import { FRENCH_ACTIVE, SPANISH_ACTIVE } from './active/languages'
import { MORE } from './active/more'

// Slots the questions, sorting tasks and live models into the notes. Each one
// names the block it follows by the start of its title or heading, or uses null
// for the end of the topic.
const DOING = new Set(['ask', 'sort', 'explore', 'spot', 'ladder'])
function withActive(notes, active, more) {
  return notes.map((s) => {
    const blocks = [...s.blocks]
    for (const [after, block] of [...(active[s.title] ?? []), ...(more[s.title] ?? [])]) {
      let at = after ? blocks.findIndex((b) => (b.title ?? b.heading ?? '').startsWith(after)) : -1
      if (at < 0) {
        if (after && import.meta.env.DEV) console.error(`No "${after}" in ${s.title}`)
        at = blocks.length - 1
      }
      // Keep the order they were written in when several follow the same block.
      while (after && DOING.has(blocks[at + 1]?.type)) at++
      blocks.splice(at + 1, 0, block)
    }
    return { ...s, blocks }
  })
}

// Section titles match the practice units in ../units.js, so each section can
// link straight to its questions.
export const NOTES = {
  biology: withActive(BIOLOGY_NOTES, { ...BIOLOGY_ACTIVE, ...SCIENCE_SKILLS_ACTIVE }, MORE.biology),
  chemistry: withActive(CHEMISTRY_NOTES, { ...CHEMISTRY_ACTIVE, ...SCIENCE_SKILLS_ACTIVE }, MORE.chemistry),
  physics: withActive(PHYSICS_NOTES, { ...PHYSICS_ACTIVE, ...SCIENCE_SKILLS_ACTIVE }, MORE.physics),
  mathematics: withActive(MATHEMATICS_NOTES, MATHEMATICS_ACTIVE, MORE.mathematics),
  english: withActive(ENGLISH_NOTES, ENGLISH_ACTIVE, MORE.english),
  history: withActive(HISTORY_NOTES, HISTORY_ACTIVE, MORE.history),
  geography: withActive(GEOGRAPHY_NOTES, GEOGRAPHY_ACTIVE, MORE.geography),
  french: withActive(FRENCH_NOTES, FRENCH_ACTIVE, MORE.french),
  spanish: withActive(SPANISH_NOTES, SPANISH_ACTIVE, MORE.spanish),
}

export { blockText } from './blocks'
