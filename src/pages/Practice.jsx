import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, getSetting, setSetting } from '../db'
import {
  QUIZ_SUBJECTS,
  questionsFor,
  topicsFor,
  countBySubject,
} from '../data/quizzes'
import { subjectDisplayName, levelLabel } from '../data/subjects'
import { PRACTICE_CRITERIA } from '../data/practiceCriteria'
import { PageHeader, Button, formatDate } from '../components/ui'

const LENGTH_OPTIONS = [5, 10, 0] // 0 = all available

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Pre-shuffle each question's options once, remembering where the answer went.
function prepare(questions, length) {
  const picked = shuffle(questions).slice(0, length > 0 ? length : questions.length)
  return picked.map((q) => {
    const order = shuffle(q.options.map((_, i) => i))
    return {
      ...q,
      shuffled: order.map((i) => q.options[i]),
      answerIndex: order.indexOf(q.answer),
    }
  })
}

export default function Practice() {
  const [phase, setPhase] = useState('setup') // setup | active | results
  const [selected, setSelected] = useState([])
  const [criterion, setCriterion] = useState(null) // null = all criteria
  const [topic, setTopic] = useState(null) // null = all topics
  const [length, setLength] = useState(10)
  const [quiz, setQuiz] = useState([])
  const [results, setResults] = useState(null)
  const [isRetry, setIsRetry] = useState(false)
  const [mySubjects, setMySubjects] = useState([])
  const [mathsLevel, setMathsLevel] = useState('standard')
  const [languagePhase, setLanguagePhase] = useState('capable')
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const { id: from } = useParams() // set when started from a subject's page

  const counts = useMemo(() => countBySubject(mathsLevel, languagePhase), [mathsLevel, languagePhase])
  const attempts = useLiveQuery(
    () => db.quizAttempts.orderBy('date').reverse().limit(5).toArray(),
    [],
  )

  // Load the student's chosen subjects, level and last practice selection.
  useEffect(() => {
    Promise.all([
      getSetting('quizSubjects', []),
      getSetting('mySubjects', []),
      getSetting('mathsLevel', 'standard'),
      getSetting('languagePhase', 'capable'),
    ]).then(([last, mine, lvl, ph]) => {
      setMySubjects(Array.isArray(mine) ? mine : [])
      setMathsLevel(lvl ?? 'standard')
      setLanguagePhase(ph ?? 'capable')
      // A quiz on a subject's own page starts straight away. An older link
      // (?subject=biology&topic=Biotechnology) only fills in the choices.
      const linkSubject = from ?? params.get('subject')
      if (linkSubject && QUIZ_SUBJECTS.some((s) => s.id === linkSubject)) {
        setSelected([linkSubject])
        const linkTopic = params.get('topic')
        const linkCriterion = params.get('criterion')
        setTopic(linkTopic)
        setCriterion(linkCriterion)
        const matching = questionsFor({
          subjects: [linkSubject],
          criterion: linkCriterion,
          topic: linkTopic,
          mathsLevel: lvl ?? 'standard',
          languagePhase: ph ?? 'capable',
        })
        if (from && matching.length) {
          setQuiz(prepare(matching, 10))
          setPhase('active')
        }
        if (!from) setParams({}, { replace: true })
        return
      }
      // Otherwise last time's choice, minus any subject since dropped, or
      // everything the student takes so "Start" works straight away.
      const own = Array.isArray(mine) ? mine : []
      const previous = (Array.isArray(last) ? last : []).filter(
        (id) => !own.length || own.includes(id),
      )
      setSelected(previous.length ? previous : own)
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function toggleSubject(id) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id],
    )
    setCriterion(null) // criteria differ per subject, so reset the filter
    setTopic(null)
  }

  function chooseCriterion(id) {
    setCriterion(id)
    setTopic(null)
  }

  // Topic drill-down only makes sense for a single subject.
  const topicOptions = useMemo(
    () =>
      selected.length === 1
        ? topicsFor({ subjects: selected, criterion, mathsLevel, languagePhase })
        : [],
    [selected, criterion, mathsLevel, languagePhase],
  )

  // Criteria offered are the union of those for the selected subjects.
  const criteriaOptions = useMemo(() => {
    const seen = new Map()
    for (const s of selected) {
      for (const c of PRACTICE_CRITERIA[s] ?? []) {
        if (!seen.has(c.id)) seen.set(c.id, c)
      }
    }
    return [...seen.values()].sort((a, b) => a.id.localeCompare(b.id))
  }, [selected])

  const available = questionsFor({
    subjects: selected,
    criterion,
    topic,
    mathsLevel,
    languagePhase,
  }).length

  function startQuiz() {
    setSetting('quizSubjects', selected)
    setQuiz(
      prepare(questionsFor({ subjects: selected, criterion, topic, mathsLevel, languagePhase }), length),
    )
    setIsRetry(false)
    setPhase('active')
  }

  async function finishQuiz(answers) {
    const correct = answers.filter((a) => a.correct).length
    const attempt = {
      subjects: selected,
      topic,
      total: quiz.length,
      correct,
      date: new Date().toISOString(),
      wrong: answers
        .filter((a) => !a.correct)
        .map((a) => a.questionId),
    }
    // Going back over missed questions isn't a new score.
    if (!isRetry) await db.quizAttempts.add(attempt)
    setResults({ answers, correct, total: quiz.length })
    setPhase('results')
  }

  function retry(questions) {
    setQuiz(prepare(questions, 0))
    setIsRetry(true)
    setResults(null)
    setPhase('active')
  }

  function reset() {
    if (from) {
      navigate(`/subject/${from}?tab=quizzes`)
      return
    }
    setPhase('setup')
    setQuiz([])
    setResults(null)
  }

  return (
    <div>
      {/* Once a quiz starts, the question is the page. */}
      {phase === 'setup' && (
        <PageHeader title="Mixed practice" subtitle="Combine subjects or narrow it down. Every answer comes with the reason it's right." />
      )}

      {phase === 'setup' && (
        <Setup
          counts={counts}
          selected={selected}
          toggleSubject={toggleSubject}
          length={length}
          setLength={setLength}
          available={available}
          onStart={startQuiz}
          attempts={attempts}
          mySubjects={mySubjects}
          criteriaOptions={criteriaOptions}
          criterion={criterion}
          setCriterion={chooseCriterion}
          topicOptions={topicOptions}
          topic={topic}
          setTopic={setTopic}
          mathsLevel={mathsLevel}
          languagePhase={languagePhase}
        />
      )}

      {phase === 'active' && <Runner quiz={quiz} onFinish={finishQuiz} onQuit={reset} />}

      {phase === 'results' && (
        <Results
          results={results}
          quiz={quiz}
          onRestart={reset}
          onRetry={retry}
          doneLabel={from ? `Back to ${subjectDisplayName(from)}` : 'New quiz'}
        />
      )}
    </div>
  )
}

/* ---------- Setup ---------- */

function Setup({
  counts,
  selected,
  toggleSubject,
  length,
  setLength,
  available,
  onStart,
  attempts,
  mySubjects,
  criteriaOptions,
  criterion,
  setCriterion,
  topicOptions,
  topic,
  setTopic,
  mathsLevel,
  languagePhase,
}) {
  // Show only the subjects the student actually takes, once they've chosen.
  const pool = mySubjects.length
    ? QUIZ_SUBJECTS.filter((s) => mySubjects.includes(s.id))
    : QUIZ_SUBJECTS

  const one = selected.length === 1
  const amount = length > 0 ? Math.min(length, available) : available

  return (
    <div>
      <div className="rounded-xl border border-slate-200 bg-white">
        <Row label="Subject" hint={one ? null : 'Pick just one to choose a topic.'}>
          {pool.map((s) => (
            <Choice key={s.id} on={selected.includes(s.id)} onClick={() => toggleSubject(s.id)} count={counts[s.id]}>
              {subjectDisplayName(s.id)}
              {levelLabel(s.id, { mathsLevel, languagePhase }) && ` ${levelLabel(s.id, { mathsLevel, languagePhase })}`}
            </Choice>
          ))}
        </Row>

        {criteriaOptions.length > 0 && (
          <Row label="Criterion" hint={criteriaOptions.find((c) => c.id === criterion)?.blurb}>
            <Choice on={criterion === null} onClick={() => setCriterion(null)}>All</Choice>
            {criteriaOptions.map((c) => (
              <Choice key={c.id} on={criterion === c.id} onClick={() => setCriterion(c.id)}>
                {c.id === 'V' || c.id === 'G' ? c.name : `${c.id}: ${c.name}`}
              </Choice>
            ))}
          </Row>
        )}

        {topicOptions.length > 1 && (
          <Row label="Topic">
            <Choice on={topic === null} onClick={() => setTopic(null)}>All</Choice>
            {topicOptions.map((x) => (
              <Choice key={x.name} on={topic === x.name} onClick={() => setTopic(x.name)} count={x.count}>
                {x.name}
              </Choice>
            ))}
          </Row>
        )}

        <Row label="Length">
          {LENGTH_OPTIONS.map((n) => (
            <Choice key={n} on={length === n} onClick={() => setLength(n)}>
              {n === 0 ? 'All of them' : `${n} questions`}
            </Choice>
          ))}
        </Row>

        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <p className="text-sm text-slate-600">
            {selected.length === 0
              ? 'Choose a subject to begin.'
              : available === 0
                ? 'No questions match that yet.'
                : `${amount} of ${available} matching question${available === 1 ? '' : 's'}`}
          </p>
          <Button onClick={onStart} disabled={available === 0} className="px-6 py-2.5">
            Start
          </Button>
        </div>
      </div>

      {attempts && attempts.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-2 text-sm font-medium text-slate-500">Recent quizzes</h2>
          <ul className="divide-y divide-slate-200 border-y border-slate-200">
            {attempts.map((a) => (
              <li key={a.id} className="flex items-baseline gap-4 py-3">
                <span className="w-16 shrink-0 font-serif text-xl font-semibold tabular-nums text-slate-900">
                  {a.correct}/{a.total}
                </span>
                <span className="min-w-0 flex-1 text-[15px] text-slate-700">
                  {a.subjects.map(subjectDisplayName).join(', ')}
                </span>
                <span className="shrink-0 text-sm text-slate-500">{formatDate(a.date)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

function Row({ label, hint, children }) {
  return (
    <div className="border-b border-slate-200 px-5 py-4 sm:grid sm:grid-cols-[6.5rem_1fr] sm:gap-4">
      <h2 className="mb-2 text-sm font-semibold text-slate-900 sm:mb-0 sm:pt-1.5">{label}</h2>
      <div>
        <div className="flex flex-wrap gap-1.5">{children}</div>
        {hint && <p className="mt-2 text-sm text-slate-500">{hint}</p>}
      </div>
    </div>
  )
}

function Choice({ on, count, children, ...props }) {
  return (
    <button
      aria-pressed={on}
      className={`rounded-lg border px-3 py-1.5 text-left text-sm transition-colors ${
        on
          ? 'border-slate-900 bg-slate-900 font-medium text-white'
          : 'border-slate-200 text-slate-700 hover:border-slate-400 hover:text-slate-900'
      }`}
      {...props}
    >
      {children}
      {count !== undefined && (
        <span className={`ml-2 text-xs tabular-nums ${on ? 'text-slate-300' : 'text-slate-500'}`}>{count}</span>
      )}
    </button>
  )
}

/* ---------- Runner ---------- */

// One segment per question, so a student sees how the whole quiz went.
function Track({ answers, total }) {
  return (
    <div className="flex gap-0.5" aria-hidden>
      {Array.from({ length: total }, (_, i) => {
        const a = answers[i]
        const tone = !a ? 'bg-slate-200' : a.correct ? 'bg-indigo-600' : 'bg-rose-400'
        return <span key={i} className={`h-1.5 min-w-0 flex-1 transition-colors ${tone}`} />
      })}
    </div>
  )
}

function Runner({ quiz, onFinish, onQuit }) {
  const [index, setIndex] = useState(0)
  const [chosen, setChosen] = useState(null)
  const [answers, setAnswers] = useState([])

  const q = quiz[index]
  const answered = chosen !== null
  const isLast = index === quiz.length - 1

  function choose(i) {
    if (answered || i >= q.shuffled.length) return
    setChosen(i)
    setAnswers((prev) => [
      ...prev,
      { questionId: q.id, correct: i === q.answerIndex, chosen: i },
    ])
  }

  function next() {
    if (isLast) {
      onFinish(answers)
      return
    }
    setIndex((n) => n + 1)
    setChosen(null)
    window.scrollTo(0, 0)
  }

  // Keyboard: A to D (or 1 to 4) answers, Enter moves on.
  useEffect(() => {
    function onKey(e) {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return
      if (e.key === 'Enter') {
        if (!answered || e.target.closest?.('[data-quit]')) return
        e.preventDefault()
        next()
        return
      }
      const i = 'abcd'.indexOf(e.key.toLowerCase())
      const n = '1234'.indexOf(e.key)
      if (e.key.length === 1 && (i >= 0 || n >= 0)) choose(i >= 0 ? i : n)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const right = chosen === q.answerIndex

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-2 flex items-baseline justify-between text-sm text-slate-500">
        <span className="tabular-nums">
          {index + 1} of {quiz.length}
        </span>
        <button data-quit onClick={onQuit} className="hover:text-slate-900">
          Quit
        </button>
      </div>
      <Track answers={answers} total={quiz.length} />

      <div key={q.id} className="rise">
        <p className="mt-8 text-sm text-slate-500">
          {subjectDisplayName(q.subject)}, {q.topic}
        </p>
        <h1 className="mt-1.5 whitespace-pre-line font-serif text-2xl font-semibold leading-snug text-slate-900 sm:text-[1.7rem]">
          {q.prompt}
        </h1>

        <div className="mt-6 space-y-2.5">
          {q.shuffled.map((opt, i) => {
            const isAnswer = i === q.answerIndex
            const isChosen = i === chosen
            let box = 'border-slate-200 bg-white text-slate-800 hover:border-slate-500'
            let letter = 'text-slate-500'
            if (answered) {
              if (isAnswer) {
                box = 'border-indigo-600 bg-indigo-50 font-medium text-indigo-900'
                letter = 'text-indigo-700'
              } else if (isChosen) {
                box = 'border-rose-400 bg-rose-50 text-rose-900'
                letter = 'text-rose-700'
              } else box = 'border-slate-200 text-slate-500'
            }
            return (
              <button
                key={i}
                onClick={() => choose(i)}
                disabled={answered}
                className={`flex w-full items-baseline gap-3.5 rounded-lg border px-4 py-3.5 text-left text-base transition-colors disabled:cursor-default ${box}`}
              >
                <span className={`font-mono text-sm ${letter}`}>{String.fromCharCode(65 + i)}</span>
                <span className="min-w-0 flex-1">{opt}</span>
                {answered && (isAnswer || isChosen) && (
                  <span className="shrink-0 text-sm">{isAnswer ? 'Correct' : 'Your answer'}</span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      <div aria-live="polite">
        {answered && (
          <div className={`rise mt-5 border-l-2 pl-4 ${right ? 'border-indigo-600' : 'border-rose-400'}`}>
            <p className="font-semibold text-slate-900">
              {right ? 'Correct.' : `Not quite. It's ${String.fromCharCode(65 + q.answerIndex)}.`}
            </p>
            <p className="mt-1 text-[15px] leading-relaxed text-slate-700">{q.explanation}</p>
          </div>
        )}
      </div>

      {/* Pinned above the tab bar on phones, so "Next" is always in reach. */}
      <div className="sticky bottom-0 -mx-4 mt-4 flex items-center justify-between gap-4 bg-slate-50 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:static sm:mx-0 sm:px-0">
        <span className="hidden text-sm text-slate-500 sm:inline">
          {answered ? 'Press Enter to carry on' : 'Press A to D to answer'}
        </span>
        <Button onClick={next} disabled={!answered} className="w-full px-6 py-3 sm:ml-auto sm:w-auto sm:py-2.5">
          {isLast ? 'See my score' : 'Next'}
        </Button>
      </div>
    </div>
  )
}

/* ---------- Results ---------- */

function Results({ results, quiz, onRestart, onRetry, doneLabel }) {
  const { answers, correct, total } = results
  const pct = Math.round((correct / total) * 100)
  const wrong = answers
    .map((a) => ({ ...a, q: quiz.find((x) => x.id === a.questionId) }))
    .filter((a) => !a.correct)

  const message =
    wrong.length === 0
      ? 'Every one right. Try a harder topic, or a full mock.'
      : pct >= 80
        ? 'You know this well. Just tidy up what you missed.'
        : pct >= 50
          ? 'A solid base. Read the ones you missed, then go again.'
          : 'Worth reading the notes on this first, then coming back.'

  return (
    <div className="rise mx-auto max-w-2xl">
      <h1 className="font-serif text-7xl font-semibold tracking-tight text-slate-900">
        <span className="hl hl-draw">{correct}</span>
        <span className="text-slate-400">/{total}</span>
      </h1>
      <p className="mt-3 text-lg text-slate-600">{message}</p>
      <div className="mt-6">
        <Track answers={answers} total={total} />
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {wrong.length > 0 && (
          <Button onClick={() => onRetry(wrong.map((a) => a.q))} className="px-5 py-2.5">
            Retry the {wrong.length} I missed
          </Button>
        )}
        <Button variant={wrong.length ? 'secondary' : 'primary'} onClick={onRestart} className="px-5 py-2.5">
          {doneLabel}
        </Button>
      </div>

      {wrong.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-2 text-sm font-medium text-slate-500">What you missed</h2>
          <ol className="divide-y divide-slate-200 border-y border-slate-200">
            {wrong.map((a) => (
              <li key={a.questionId} className="py-5">
                <p className="text-sm text-slate-500">
                  {subjectDisplayName(a.q.subject)}, {a.q.topic}
                </p>
                <p className="mt-1 font-serif text-lg font-semibold leading-snug whitespace-pre-line text-slate-900">{a.q.prompt}</p>
                <p className="mt-2 text-[15px] text-rose-700">You said: {a.q.shuffled[a.chosen]}</p>
                <p className="text-[15px] font-medium text-indigo-700">Answer: {a.q.shuffled[a.q.answerIndex]}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-700">{a.q.explanation}</p>
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  )
}
