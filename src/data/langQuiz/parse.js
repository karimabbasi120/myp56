// Level-specific quiz questions for French and Spanish are written one per line:
//   prompt | right answer | wrong | wrong | wrong | explanation
// under a heading that sets the skill (V vocabulary, G grammar) and topic:
//   # V Travel
// In reading questions, " // " starts a new line.
export function parse(subject, phase, text) {
  const prefix = `${subject.slice(0, 2)}-${phase[0]}`
  const list = []
  let criterion
  let topic
  for (const raw of text.split('\n')) {
    const line = raw.trim()
    if (!line) continue
    if (line.startsWith('# ')) {
      criterion = line[2]
      topic = line.slice(4)
      continue
    }
    const [prompt, ...rest] = line.split(' | ').map((s) => s.trim())
    list.push({
      id: `${prefix}-${list.length + 1}`,
      subject,
      phase,
      criterion,
      topic,
      prompt: prompt.replaceAll(' // ', '\n'),
      options: rest.slice(0, 4),
      answer: 0,
      explanation: rest[4],
    })
  }
  return list
}
