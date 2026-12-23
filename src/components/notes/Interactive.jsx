import { useState } from 'react'
import { questionsFor } from '../../data/quizzes'
import { Frame } from './kit'
import { anchor } from './anchor'

export function shuffled(list) {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// The one small button every "test yourself" switch uses.
export const Mini = ({ className = '', ...props }) => (
  <button
    type="button"
    className={`rounded-md border border-indigo-200 bg-white px-3 py-2 text-sm font-medium text-indigo-700 transition hover:border-indigo-500 hover:bg-indigo-50 active:translate-y-px disabled:opacity-50 ${className}`}
    {...props}
  />
)

// One mark per question: green for right, red for wrong, tall for the one you are on.
function Marks({ total, results, at }) {
  return (
    <div className="flex items-center gap-1.5" role="img" aria-label={`${results.filter(Boolean).length} right so far, ${results.length} of ${total} done`}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={`h-2 w-6 rounded-sm transition-colors ${i < results.length ? (results[i] ? 'bg-emerald-600' : 'bg-rose-400') : i === at ? 'bg-slate-400' : 'bg-slate-200'}`} />
      ))}
    </div>
  )
}

// The end of a game. A full score gets the highlighter.
export function Score({ right, total, again, label = 'Go again' }) {
  return (
    <div className="rise flex flex-wrap items-center justify-between gap-4 pb-1" role="status">
      <p className="font-serif text-2xl font-semibold text-slate-900">
        <span className={right === total ? 'hl hl-draw' : ''}>{right} out of {total}</span>
      </p>
      <Mini onClick={again}>{label}</Mini>
    </div>
  )
}

const answer = 'rounded-lg border px-3.5 py-3 text-[15px] leading-snug transition active:translate-y-px'
const state = (done, correct, mine) =>
  !done ? 'border-slate-300 bg-white text-slate-800 hover:border-indigo-500 hover:bg-indigo-50'
    : correct ? 'pop border-emerald-500 bg-emerald-50 text-emerald-900'
      : mine ? 'shake border-rose-400 bg-rose-50 text-rose-800' : 'border-slate-200 bg-white text-slate-500'

// Text that is covered until you tap it. It keeps its space, so nothing jumps.
export function Cover({ on, children }) {
  const [open, setOpen] = useState(false)
  if (!on || open || !children) return children
  return (
    <button type="button" onClick={() => setOpen(true)} aria-label="Show answer" className="block w-full rounded bg-indigo-100 text-left transition-colors hover:bg-indigo-200">
      <span className="invisible" aria-hidden>{children}</span>
    </button>
  )
}

// A question to think about before you tap. The answer adds the "why".
export function Ask({ b }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="grid grid-cols-[auto_1fr] gap-x-4 rounded-xl bg-indigo-50 px-5 py-4">
      <span className="font-serif text-5xl font-semibold leading-[0.8] text-indigo-300" aria-hidden>?</span>
      <div>
        <p className="font-serif text-lg font-semibold leading-snug text-slate-900">{b.question}</p>
        {open ? (
          <p className="rise mt-2 text-base leading-relaxed text-slate-700" role="status">{b.answer}</p>
        ) : (
          <Mini className="mt-3" onClick={() => setOpen(true)}>Think, then tap for the answer</Mini>
        )}
      </div>
    </div>
  )
}

export function Example({ b }) {
  const [seen, setSeen] = useState(0)
  const total = b.steps.length + 1
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-[15px]">
      <div className="font-semibold text-indigo-700">Worked example</div>
      <p className="mt-0.5 text-slate-900">{b.question}</p>
      <div role="status">
        {seen > 0 && (
          <ol className="mt-1.5 list-decimal space-y-0.5 pl-5 text-slate-700">
            {b.steps.slice(0, seen).map((s, i) => <li key={i} className="rise">{s}</li>)}
          </ol>
        )}
        {seen >= total && <p className="mt-2 font-semibold text-slate-900"><span className="hl hl-draw">Answer: {b.answer}</span></p>}
      </div>
      {seen < total && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Mini onClick={() => setSeen(seen + 1)}>
            {seen === 0 ? 'Try it, then show the first step' : seen < b.steps.length ? 'Next step' : 'Show the answer'}
          </Mini>
          <button type="button" onClick={() => setSeen(total)} className="px-1.5 py-1.5 text-sm text-slate-600 underline underline-offset-2 hover:text-slate-900">Show all</button>
        </div>
      )}
    </div>
  )
}

// Rebuild a sequence by tapping its parts in order. `items` are in the right order.
export function OrderGame({ items, onDone }) {
  const [pool, setPool] = useState(() => {
    const order = items.map((_, i) => i)
    let s = shuffled(order)
    while (s.every((x, i) => x === i)) s = shuffled(order)
    return s
  })
  const [placed, setPlaced] = useState(0)
  const [wrong, setWrong] = useState(null)
  const [slips, setSlips] = useState(0)

  function pick(i) {
    // Two steps can read the same, so compare the words and not the position.
    if (items[i] === items[placed]) {
      setPool(pool.filter((x) => x !== i))
      setPlaced(placed + 1)
      setWrong(null)
    } else {
      setWrong(i)
      setSlips(slips + 1)
    }
  }

  return (
    <div>
      <ol className="space-y-1.5">
        {items.slice(0, placed).map((t, i) => (
          <li key={i} className="pop flex gap-3 text-[15px] leading-snug text-slate-900">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-semibold text-white">{i + 1}</span>
            <span className="pt-0.5">{t}</span>
          </li>
        ))}
      </ol>
      <p className="my-3 text-[15px] text-slate-600" role="status">
        {placed === items.length
          ? slips ? `Done, with ${slips} wrong ${slips === 1 ? 'tap' : 'taps'}.` : <span className="hl hl-draw font-medium text-slate-900">Perfect. No wrong taps.</span>
          : wrong !== null ? 'Not that one yet. What has to happen before it?' : placed ? 'What comes next?' : 'Tap what comes first.'}
      </p>
      <div className="grid gap-2">
        {pool.map((i) => (
          <button key={wrong === i ? `${i}-${slips}` : i} type="button" onClick={() => pick(i)}
            className={`${answer} text-left ${state(wrong === i, false, true)}`}>
            {items[i]}
          </button>
        ))}
      </div>
      <Mini className="mt-3" onClick={onDone}>Back to the notes</Mini>
    </div>
  )
}

// Wraps a sequence so it can be read or rebuilt.
export function Orderable({ b, items, children }) {
  const [playing, setPlaying] = useState(false)
  if (items.length < 4) return <Frame title={b.title} caption={b.caption}>{children}</Frame>
  return (
    <Frame title={b.title} caption={playing ? null : b.caption} action={!playing && <Mini onClick={() => setPlaying(true)}>Put it in order</Mini>}>
      {playing ? <OrderGame items={items} onDone={() => setPlaying(false)} /> : children}
    </Frame>
  )
}

// Which group does each one belong to?
export function Sort({ b }) {
  const [order, setOrder] = useState(() => shuffled(b.items))
  const [results, setResults] = useState([])
  const [at, setAt] = useState(0)
  const [chosen, setChosen] = useState(null)
  const item = order[at]

  function choose(g) {
    if (chosen !== null) return
    setChosen(g)
    setResults([...results, g === item[1]])
  }
  function again() {
    setOrder(shuffled(b.items)); setAt(0); setChosen(null); setResults([])
  }

  return (
    <Frame live={anchor(b.title)} title={b.title} action={<Marks total={order.length} results={results} at={at} />}>
      {!item ? <Score right={results.filter(Boolean).length} total={order.length} again={again} /> : (
        <div>
          <p key={at} className="rise rounded-lg bg-indigo-50 px-4 py-5 text-center font-serif text-xl font-semibold leading-snug text-slate-900">{item[0]}</p>
          <div className={`mt-3 grid gap-2 ${b.groups.length === 3 ? 'sm:grid-cols-3' : b.groups.length === 4 ? 'grid-cols-2' : 'sm:grid-cols-2'}`}>
            {b.groups.map((g, i) => (
              <button key={g} type="button" onClick={() => choose(i)} aria-disabled={chosen !== null}
                className={`${answer} font-medium ${state(chosen !== null, i === item[1], i === chosen)}`}>
                {g}
              </button>
            ))}
          </div>
          {chosen !== null && (
            <div className="rise mt-3 flex flex-wrap items-center justify-between gap-3" role="status">
              <p className="min-w-0 flex-1 basis-64 text-[15px] leading-relaxed text-slate-700">
                <strong className="font-semibold text-slate-900">{chosen === item[1] ? 'Yes.' : `No, ${b.groups[item[1]]}.`}</strong> {item[2]}
              </p>
              <Mini onClick={() => { setAt(at + 1); setChosen(null) }}>{at + 1 < order.length ? 'Next one' : 'See my score'}</Mini>
            </div>
          )}
        </div>
      )}
    </Frame>
  )
}

// Two columns of words to pair up, five at a time.
export function MatchGame({ pairs, onDone }) {
  const deal = () => {
    const five = shuffled(pairs).slice(0, 5)
    return { left: five, right: shuffled(five) }
  }
  const [{ left, right }, setCards] = useState(deal)
  const [pick, setPick] = useState(null)
  const [done, setDone] = useState([])
  const [miss, setMiss] = useState(null)
  const [slips, setSlips] = useState(0)

  function tapRight(p) {
    if (!pick || done.includes(p[0])) return
    if (p[1] === pick[1]) {
      setDone([...done, pick[0]]); setMiss(null); setPick(null)
    } else {
      setMiss(p[1]); setSlips(slips + 1)
    }
  }
  const matched = 'border-transparent bg-emerald-50 text-emerald-900'
  const cell = 'flex min-h-14 w-full items-center rounded-lg border px-3 py-2 text-left text-[15px] leading-snug transition active:translate-y-px'

  return (
    <div>
      <p className="mb-3 text-[15px] text-slate-600" role="status">
        {done.length === left.length
          ? slips ? `All matched, with ${slips} wrong ${slips === 1 ? 'try' : 'tries'}.` : <span className="hl hl-draw font-medium text-slate-900">All matched first time.</span>
          : miss ? 'Not a pair. Try again.' : pick ? 'Now tap what it goes with.' : 'Tap one on the left.'}
      </p>
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        <div className="space-y-2">
          {left.map((p) => (
            <button key={p[0]} type="button" aria-pressed={pick === p} aria-disabled={done.includes(p[0])}
              onClick={() => { if (!done.includes(p[0])) { setPick(p); setMiss(null) } }}
              className={`${cell} font-medium ${done.includes(p[0]) ? `pop ${matched}` : pick === p ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300 bg-white text-slate-900 hover:border-indigo-500'}`}>
              {p[0]}
            </button>
          ))}
        </div>
        <div className="space-y-2">
          {right.map((p) => (
            <button key={miss === p[1] ? `${p[0]}-${slips}` : p[0]} type="button" onClick={() => tapRight(p)} aria-disabled={!pick || done.includes(p[0])}
              className={`${cell} ${done.includes(p[0]) ? `pop ${matched}` : miss === p[1] ? 'shake border-rose-400 bg-rose-50 text-rose-800' : 'border-slate-300 bg-white text-slate-700 hover:border-indigo-500'}`}>
              {p[1]}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {done.length === left.length && <Mini onClick={() => { setCards(deal()); setDone([]); setSlips(0); setMiss(null) }}>{pairs.length > 5 ? 'Five more' : 'Go again'}</Mini>}
        <Mini onClick={onDone}>Back to the list</Mini>
      </div>
    </div>
  )
}

// Find the phrases in a short passage that do a certain job. `parts` mixes plain
// text with [phrase, 1 or 0, why]; the zeros are there to catch you out.
export function Spot({ b }) {
  const [tapped, setTapped] = useState([])
  const wanted = b.parts.filter((x) => x[1] === 1 && Array.isArray(x)).length
  const found = tapped.filter((i) => b.parts[i][1]).length
  const last = b.parts[tapped.at(-1)]
  return (
    <Frame live={anchor(b.title)} title={b.title} action={<span className="text-sm font-medium tabular-nums text-slate-600">{found} of {wanted} found</span>}>
      <p className="mb-3 text-[15px] text-slate-600">{b.task}</p>
      <p className="rounded-lg bg-indigo-50 px-4 py-4 font-serif text-lg leading-loose text-slate-900 sm:px-6">
        {b.parts.map((x, i) => {
          if (!Array.isArray(x)) return <span key={i}>{x}</span>
          const on = tapped.includes(i)
          const tap = () => setTapped((was) => [...was.filter((j) => j !== i), i])
          // A real button cannot wrap over two lines, so this is a span that acts like one.
          return (
            <span key={i} role="button" tabIndex={0} aria-pressed={on} onClick={tap}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), tap())}
              className={`cursor-pointer rounded-sm box-decoration-clone px-0.5 underline decoration-dotted decoration-1 underline-offset-4 transition-colors ${
                !on ? 'decoration-slate-400 hover:bg-indigo-100' : x[1] ? 'bg-highlight decoration-transparent' : 'bg-rose-100 text-rose-800 decoration-transparent'}`}>
              {x[0]}
            </span>
          )
        })}
      </p>
      <div className="mt-3 min-h-12 text-[15px] leading-relaxed text-slate-700" role="status">
        {last ? <p key={tapped.at(-1)} className="rise"><strong className="font-semibold text-slate-900">{last[1] ? 'Yes.' : 'No.'}</strong> {last[2]}</p> : 'Tap an underlined phrase.'}
        {found === wanted && <p className="mt-1"><span className="hl hl-draw font-medium text-slate-900">That is all of them.</span></p>}
      </div>
      {tapped.length > 0 && <Mini className="mt-2" onClick={() => setTapped([])}>Start again</Mini>}
    </Frame>
  )
}

// One answer, improved a step at a time. Text between *stars* is what changed.
export function Ladder({ b }) {
  const [at, setAt] = useState(0)
  const [text, why] = b.steps[at]
  return (
    <Frame live={anchor(b.title)} title={b.title} action={
      <div className="flex gap-1.5">
        {b.steps.map((_, i) => (
          <button key={i} type="button" onClick={() => setAt(i)} aria-label={`Version ${i + 1}`} aria-pressed={i === at}
            className={`h-9 w-9 rounded-md border text-sm font-semibold transition ${i === at ? 'border-indigo-600 bg-indigo-600 text-white' : i < at ? 'border-indigo-200 bg-indigo-100 text-indigo-800' : 'border-slate-300 bg-white text-slate-600 hover:border-indigo-500'}`}>
            {i + 1}
          </button>
        ))}
      </div>
    }>
      {b.task && <p className="mb-3 text-[15px] text-slate-600">{b.task}</p>}
      <div aria-live="polite">
        <p key={at} className="rise rounded-lg bg-indigo-50 px-4 py-4 font-serif text-lg leading-relaxed text-slate-900 sm:px-6">
          {text.split('*').map((t, i) => (i % 2 ? <mark key={i} className="bg-highlight text-slate-900">{t}</mark> : t))}
        </p>
        <p className="mt-3 text-[15px] leading-relaxed text-slate-700">{why}</p>
      </div>
      <Mini className="mt-3" onClick={() => setAt(at + 1 < b.steps.length ? at + 1 : 0)}>{at + 1 < b.steps.length ? 'Improve it' : 'Back to the first version'}</Mini>
    </Frame>
  )
}

// Do two questions ask nearly the same thing? Compares their longer words.
const words = (q) => new Set(q.prompt.toLowerCase().match(/[\p{L}\d]{4,}/gu) ?? [])
function alike(a, b) {
  const [x, y] = [words(a), words(b)]
  const shared = [...x].filter((w) => y.has(w)).length
  return shared > 1 && shared / Math.min(x.size, y.size) >= 0.5
}

function pickThree(questions) {
  const picked = []
  for (const q of shuffled(questions)) {
    if (picked.length < 3 && !picked.some((p) => alike(p, q))) picked.push(q)
  }
  return picked
}

// Three questions at the end of a topic, answered on the page.
export function QuickCheck({ subject, topic, mathsLevel, languagePhase }) {
  const deal = () =>
    pickThree(questionsFor({ subjects: [subject], topic, mathsLevel, languagePhase }))
      .map((q) => ({ q, order: shuffled(q.options.map((_, i) => i)) }))
  const [cards, setCards] = useState(deal)
  const [picked, setPicked] = useState({})
  if (cards.length < 3) return null
  const done = Object.keys(picked).length === cards.length
  const right = cards.filter((c, i) => picked[i] === c.q.answer).length

  return (
    <section className="mt-10 border-t border-slate-200 pt-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-serif text-2xl font-semibold text-slate-900">Did it stick?</h2>
        <Marks total={3} results={cards.map((c, i) => [picked[i], c.q.answer]).filter(([p]) => p !== undefined).map(([p, a]) => p === a)} />
      </div>
      <ol className="mt-5 space-y-7">
        {cards.map(({ q, order }, n) => {
          const chosen = picked[n]
          const answered = chosen !== undefined
          return (
            <li key={q.id ?? q.prompt}>
              <p className="whitespace-pre-line text-base font-medium leading-relaxed text-slate-900">{n + 1}. {q.prompt}</p>
              <div className="mt-2.5 grid gap-2">
                {order.map((i) => (
                  <button key={i} type="button" aria-disabled={answered} onClick={() => !answered && setPicked({ ...picked, [n]: i })}
                    className={`${answer} text-left ${state(answered, i === q.answer, i === chosen)}`}>
                    {q.options[i]}
                  </button>
                ))}
              </div>
              {answered && (
                <p className="rise mt-2.5 text-[15px] leading-relaxed text-slate-700" role="status">
                  <strong className="font-semibold text-slate-900">{chosen === q.answer ? 'Correct.' : 'Not quite.'}</strong> {q.explanation}
                </p>
              )}
            </li>
          )
        })}
      </ol>
      {done && <div className="mt-6"><Score right={right} total={3} label="Three more" again={() => { setCards(deal()); setPicked({}) }} /></div>}
    </section>
  )
}
