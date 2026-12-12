// Small helpers so the notes files read like notes, not like data.
// Each section is { title, level?, blocks: [...] } and each block has a type
// the Notes page knows how to draw.

export const section = (title, blocks, extra = {}) => ({ title, blocks, ...extra })

// A plain paragraph.
export const p = (text) => ({ type: 'text', text })

// Bulleted list. Pass an optional heading first.
export const list = (...args) =>
  typeof args[0] === 'string' && Array.isArray(args[1])
    ? { type: 'list', heading: args[0], items: args[1] }
    : { type: 'list', items: args[0] }

// Key words: [[term, meaning], ...]
export const terms = (items) => ({ type: 'terms', items })

// Equations: [[equation, what the letters mean / units], ...]
export const formulas = (items) => ({ type: 'formulas', items })

// Worked example: question, steps, final answer.
export const example = (question, steps, answer) => ({ type: 'example', question, steps, answer })

// A table: header row, then rows.
export const table = (head, rows) => ({ type: 'table', head, rows })

// Things people get wrong.
export const watch = (items) => ({ type: 'watch', items: Array.isArray(items) ? items : [items] })

// Exam advice.
export const tip = (text) => ({ type: 'tip', text })

// Pull every bit of text out of a block, for search.
export function blockText(b) {
  switch (b.type) {
    case 'text':
    case 'tip':
      return b.text
    case 'list':
      return [b.heading ?? '', ...b.items].join(' ')
    case 'watch':
      return b.items.join(' ')
    case 'terms':
    case 'formulas':
      return b.items.flat().join(' ')
    case 'example':
      return [b.question, ...b.steps, b.answer ?? ''].join(' ')
    case 'table':
      return [...b.head, ...b.rows.flat()].join(' ')
    default:
      return ''
  }
}
