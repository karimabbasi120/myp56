import { useState } from 'react'
import { Link } from 'react-router-dom'
import { QUESTIONS, QUIZ_SUBJECTS } from '../data/quizzes'
import { NOTES } from '../data/notes'
import { subjectDisplayName } from '../data/subjects'
import { COMMAND_TERMS } from '../data/commandTerms'
import { PAPER_TARGETS } from '../data/mockGenerator'
import { PRACTICE_CRITERIA } from '../data/practiceCriteria'

// One short question per subject, taken from the real bank.
const SAMPLE_IDS = {
  biology: 'bio3-34',
  chemistry: 'chem2-16',
  physics: 'phy3-22',
  mathematics: 'math3-14',
  english: 'eng2-20',
  history: 'his3-47',
  geography: 'geo2-60',
  french: 'frV-9',
  spanish: 'spV-15',
}

// In the bank these mostly have the right answer first, so move it to a
// fixed, different slot per subject.
const SAMPLES = QUIZ_SUBJECTS.flatMap((s, i) => {
  const q = QUESTIONS.find((x) => x.id === SAMPLE_IDS[s.id])
  if (!q) return []
  const shift = (i % 3) + 1
  const options = q.options.map((_, j) => q.options[(j + shift) % q.options.length])
  return [{ ...q, name: subjectDisplayName(s.id), options, correct: options.indexOf(q.options[q.answer]) }]
})

const questionCount = Math.floor(QUESTIONS.length / 100) * 100

// The previews below are cut from the real pages, not mocked up.
const FORMULAS = NOTES.physics[0].blocks.find((b) => b.type === 'formulas').items.slice(0, 4)
const EVALUATE = COMMAND_TERMS.find((t) => t.id === 'evaluate')
const PAPER = PAPER_TARGETS.biology

// What a first-time visitor sees at "/". Also lives at /about, so it can be
// shared or revisited after setup. `onBrowse` skips the subject picker.
export default function Landing({ onBrowse }) {
  const [chosen, setChosen] = useState(null) // only set once a subject is tapped
  const firstVisit = Boolean(onBrowse)

  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 pb-4 pt-[max(1.25rem,env(safe-area-inset-top))] lg:px-10">
        <p className="font-serif text-2xl font-semibold tracking-tight text-slate-900">
          MYP <span className="hl">56</span>
        </p>
        {firstVisit ? (
          <button onClick={onBrowse} className="py-2 text-sm text-slate-600 hover:text-slate-900">
            Browse everything
          </button>
        ) : (
          <Link to="/" className="py-2 text-sm text-slate-600 hover:text-slate-900">
            Back to home
          </Link>
        )}
      </header>

      <main>
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-10 lg:pb-16 lg:pt-6">
        <div>
          <h1 className="font-serif text-[2.6rem] font-semibold leading-[1.06] tracking-tight text-slate-900 sm:text-6xl">
            MYP revision from a student who got <span className="hl hl-draw whitespace-nowrap">56/56</span>.
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-600">
            For MYP 4 and 5. Choose your subjects and the site sets itself up around them.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              to={firstVisit ? '/onboarding' : '/'}
              state={firstVisit && chosen ? { subject: chosen } : undefined}
              className="rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white transition-colors hover:bg-indigo-700"
            >
              {firstVisit ? 'Choose my subjects' : 'Go to my home page'}
            </Link>
            <span className="text-sm text-slate-500">Free. No account.</span>
          </div>
        </div>

        <Sample subject={chosen ?? 'biology'} setSubject={setChosen} />
      </div>

      <Why56 />
      <Inside />
      <ForTeachers />
      </main>

      <footer className="border-t border-slate-200">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-baseline justify-between gap-x-10 gap-y-2 px-5 pb-[max(1.75rem,env(safe-area-inset-bottom))] pt-7 text-sm text-slate-500 lg:px-10">
          <p>Your progress stays on your device.</p>
          <p>An independent student project, not affiliated with the IB.</p>
        </div>
      </footer>
    </div>
  )
}

// Where the name comes from: eight grades, each out of 7.
function Why56() {
  return (
    <section className="bg-indigo-800 text-white">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 lg:px-10 lg:py-20">
        <div className="flex items-baseline justify-between font-serif text-[2.1rem] font-semibold leading-none tabular-nums sm:text-6xl lg:text-8xl" aria-hidden>
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className="text-indigo-300">7</span>
          ))}
          <span className="pl-2 text-highlight">56</span>
        </div>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-indigo-100">
          Eight grades, seven points each. That&apos;s full marks in the MYP, and it&apos;s where the
          name comes from.
        </p>
      </div>
    </section>
  )
}

function Inside() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-16 lg:px-10 lg:py-24">
      <h2 className="max-w-xl font-serif text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl">
        {questionCount.toLocaleString()}+ questions, and everything around them.
      </h2>
      <div className="mt-10 grid gap-x-8 gap-y-12 lg:grid-cols-3">
        <Preview
          title="Notes"
          text={`Formulas, worked examples and common mistakes for ${Object.keys(NOTES).length} subjects.`}
        >
          <p className="text-sm text-slate-500">{NOTES.physics[0].title}</p>
          <ul className="mt-2 divide-y divide-slate-200">
            {FORMULAS.map(([f, note]) => (
              <li key={f} className="py-2">
                <p className="text-[15px] font-medium leading-snug text-slate-900">{f}</p>
                <p className="text-[13px] text-slate-500">{note}</p>
              </li>
            ))}
          </ul>
        </Preview>

        <Preview
          title="Mock papers"
          text="Full papers for maths and the sciences, with a timer and a markscheme."
        >
          <p className="text-sm text-slate-500">On-screen examination</p>
          <p className="mt-1 font-serif text-3xl font-semibold text-slate-900">Biology</p>
          <p className="mt-1 text-[15px] text-slate-700">
            {PAPER.total} marks, {PAPER.minutes / 60} hours
          </p>
          <ul className="mt-5 divide-y divide-slate-200 border-t border-slate-200">
            {Object.entries(PAPER.perCriterion).map(([c, marks]) => (
              <li key={c} className="flex items-baseline gap-3 py-2 text-[15px]">
                <span className="w-4 font-semibold text-slate-900">{c}</span>
                <span className="min-w-0 flex-1 text-slate-700">
                  {PRACTICE_CRITERIA.biology.find((x) => x.id === c)?.name}
                </span>
                <span className="text-[13px] tabular-nums text-slate-500">{marks}</span>
              </li>
            ))}
          </ul>
        </Preview>

        <Preview
          title="Command terms"
          text="What examiners mean by each word, and how a top answer handles it."
        >
          <p className="font-serif text-3xl font-semibold text-slate-900">
            <span className="hl">{EVALUATE.term}</span>
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-700">{EVALUATE.definition}</p>
          <p className="mt-4 text-sm font-semibold text-slate-900">In a top answer</p>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">{EVALUATE.highLevel}</p>
        </Preview>
      </div>
    </section>
  )
}

function Preview({ title, text, children }) {
  return (
    <div className="flex flex-col">
      <div className="flex-1 rounded-xl border border-slate-200 bg-white p-5">{children}</div>
      <h3 className="mt-4 font-serif text-xl font-semibold text-slate-900">{title}</h3>
      <p className="mt-1 text-[15px] leading-relaxed text-slate-600">{text}</p>
    </div>
  )
}

function ForTeachers() {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText('https://myp56.org')
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // No clipboard access: the address is printed beside the button anyway.
    }
  }

  return (
    <section className="border-t border-slate-200">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-10 gap-y-5 px-5 py-12 lg:px-10">
        <div className="max-w-xl">
          <h2 className="font-serif text-2xl font-semibold text-slate-900">Teaching MYP 4 or 5?</h2>
          <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">
            Share it with your class. It runs in the browser on any school laptop, and there&apos;s
            nothing to sign up for.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-mono text-sm text-slate-700">myp56.org</span>
          <button
            onClick={copy}
            className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-slate-500"
          >
            <span aria-live="polite">{copied ? 'Link copied' : 'Copy link'}</span>
          </button>
        </div>
      </div>
    </section>
  )
}

function Sample({ subject, setSubject }) {
  const [picked, setPicked] = useState(null)
  const q = SAMPLES.find((s) => s.subject === subject)

  function choose(id) {
    setSubject(id)
    setPicked(null)
  }

  return (
    <section aria-label="Sample question" className="min-w-0">
      <h2 className="text-sm font-medium text-slate-700">Try one. What are you revising?</h2>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {SAMPLES.map((s) => (
          <button
            key={s.subject}
            onClick={() => choose(s.subject)}
            aria-pressed={s.subject === subject}
            className={`rounded-lg border px-2.5 py-1.5 text-sm transition-colors ${
              s.subject === subject
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-200 text-slate-600 hover:border-slate-400 hover:text-slate-900'
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>

      {/* Fixed minimum height so switching subject doesn't jolt the page. */}
      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-5 lg:min-h-[23.5rem]">
        <p className="text-xs text-slate-500">{q.topic}</p>
        <p className="mt-1.5 font-serif text-lg font-semibold leading-snug text-slate-900">{q.prompt}</p>
        <div className="mt-4 space-y-2">
          {q.options.map((o, i) => {
            const right = picked !== null && i === q.correct
            const wrong = picked === i && i !== q.correct
            return (
              <button
                key={o}
                onClick={() => setPicked(i)}
                disabled={picked !== null}
                className={`block w-full rounded-lg border px-3.5 py-2.5 text-left text-[15px] transition-colors ${
                  right
                    ? 'border-slate-900 bg-slate-900 font-medium text-white'
                    : wrong
                      ? 'border-rose-400 bg-rose-50 text-rose-800'
                      : picked !== null
                        ? 'border-slate-200 text-slate-500'
                        : 'border-slate-200 text-slate-800 hover:border-slate-400'
                }`}
              >
                {o}
              </button>
            )
          })}
        </div>
        <div aria-live="polite">
          {picked !== null && (
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              <span className="font-semibold text-slate-900">
                {picked === q.correct ? 'Correct. ' : 'Not quite. '}
              </span>
              {q.explanation}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
