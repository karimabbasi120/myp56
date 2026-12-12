// Compact helper for the question banks in this folder.
// q(criterion, topic, prompt, options, explanation, extra)
// The correct option is always written FIRST. Options get shuffled when a quiz
// starts, so the order here never shows up on screen.
export function bank(subject, prefix) {
  let n = 0
  const list = []
  const q = (criterion, topic, prompt, options, explanation, extra = {}) => {
    n += 1
    list.push({
      id: `${prefix}-${n}`,
      subject,
      criterion,
      topic,
      prompt,
      options,
      answer: 0,
      explanation,
      ...extra,
    })
  }
  return { q, list }
}
