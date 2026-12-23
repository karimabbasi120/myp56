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

// The "In 60 seconds" box at the top of a topic.
export const brief = (items) => ({ type: 'summary', items })

// Pictures. The first three are built from words; a chart from points on a
// 0 to 100 grid; and fig() shows a drawing from components/notes/figures.
export const flow = (title, items, caption) => ({ type: 'flow', title, items, caption })
export const tree = (title, root, items, caption) => ({ type: 'tree', title, root, items, caption })
export const timeline = (title, items, caption) => ({ type: 'timeline', title, items, caption })
export const cycle = (title, items, centre, caption) => ({ type: 'cycle', title, items, centre, caption })
export const chart = (title, graph, caption) => ({ type: 'chart', title, caption, ...graph })
export const fig = (name, title, caption) => ({ type: 'figure', name, title, caption })

// Things to do. ask() is a question with its answer behind a tap, sort() puts
// items into groups ([text, group number, why]), and explore() is a live model
// from components/notes/explorers.
export const ask = (question, answer) => ({ type: 'ask', question, answer })
export const sort = (title, groups, items) => ({ type: 'sort', title, groups, items })
// spot() is a passage with phrases to tap: parts are plain text or
// [phrase, 1 if it fits or 0 if not, why]. ladder() improves one answer step by
// step: [[version with the *new part* starred, what changed], ...].
export const spot = (title, task, parts) => ({ type: 'spot', title, task, parts })
export const ladder = (title, task, steps) => ({ type: 'ladder', title, task, steps })
export const explore = (name, title, caption) => ({ type: 'explore', name, title, caption })

// Pull every bit of text out of a block, for search.
export function blockText(b) {
  switch (b.type) {
    case 'text':
    case 'tip':
      return b.text
    case 'list':
      return [b.heading ?? '', ...b.items].join(' ')
    case 'watch':
    case 'summary':
      return b.items.join(' ')
    case 'flow':
    case 'timeline':
    case 'cycle':
      return [b.title, ...b.items.flat(), b.caption ?? ''].join(' ').replaceAll('\n', ' ')
    case 'tree':
      return [b.title, b.root, ...b.items.flat(2), b.caption ?? ''].join(' ')
    case 'ask':
      return `${b.question} ${b.answer}`
    case 'sort':
      return [b.title, ...b.items.map((i) => i[0])].join(' ')
    case 'spot':
      return [b.title, ...b.parts.map((x) => (Array.isArray(x) ? x[0] : x))].join(' ')
    case 'ladder':
      return [b.title, ...b.steps.flat()].join(' ').replaceAll('*', '')
    case 'chart':
    case 'explore':
    case 'figure':
      return [b.title, b.caption ?? ''].join(' ')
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
