import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { db, getSetting, setSetting } from '../db'
import { VAR_CATEGORIES } from '../data/mockBlocks'
import { generatePaper, PAPER_TARGETS, duration } from '../data/mockGenerator'
import { subjectDisplayName, levelLabel } from '../data/subjects'
import { phaseName } from '../data/mockLanguages'
import { savePaper, saveWork, loadDraft, clearDraft, draftSummary, okToReplace } from '../mockDraft'
import { mockAvailability, onScreenClassChange } from '../platform'
import {
  PageHeader,
  Card,
  Chip,
  Button,
  EmptyState,
  inputClass,
  PaperSplit,
} from '../components/ui'

// Total marks in a generated paper.
const paperTotalMarks = (paper) =>
  paper.questions.reduce(
    (sum, q) => sum + q.parts.reduce((s, p) => s + p.marks, 0),
    0,
  )

// Generated papers have no stored title, so build one from the subject.
const paperTitle = (paper) =>
  `${subjectDisplayName(paper.subject)}${
    paper.level ? ` (${paper.subject === 'mathematics' ? (paper.level === 'extended' ? 'Extended' : 'Standard') : phaseName(paper.level)})` : ''
  } - On-screen examination`

export default function Mocks() {
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const { id: from } = useParams() // set when started from a subject's page
  const asked = from ?? params.get('subject')
  const [availability, setAvailability] = useState(mockAvailability())
  const [phase, setPhase] = useState('pick')
  const [paper, setPaper] = useState(null)
  const [answers, setAnswers] = useState({})
  const [marks, setMarks] = useState({})
  const [subjects, setSubjects] = useState([])
  const [mathsLevel, setMathsLevel] = useState('standard')
  const [languagePhase, setLanguagePhase] = useState('capable')

  const started = useRef(false)
  const secondsLeft = useRef(0)
  const keep = useRef(false) // false once the result is saved or discarded

  useEffect(() => onScreenClassChange(setAvailability), [])

  useEffect(() => {
    Promise.all([
      getSetting('mySubjects', []),
      getSetting('mathsLevel', 'standard'),
      getSetting('languagePhase', 'capable'),
    ]).then(([s, l, ph]) => {
      setSubjects(Array.isArray(s) ? s : [])
      setMathsLevel(l ?? 'standard')
      setLanguagePhase(ph ?? 'capable')
      // On a subject's own mock page, go straight into a paper: a new one if
      // that was asked for, otherwise the one in progress. "new" then leaves
      // the address, so a refresh comes back to the same paper.
      if (!from || started.current || mockAvailability() === 'device') return
      started.current = true
      const draft = params.has('new') ? null : loadDraft(from)
      if (draft) return resume(draft)
      if (!params.has('new')) return leave()
      start(from, l ?? 'standard', ph ?? 'capable')
      setParams({}, { replace: true })
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Save after every change. The clock saves itself each second, below.
  const saveNow = () => {
    if (!paper || !keep.current) return
    saveWork(paper.subject, { answers, marks, phase, secondsLeft: secondsLeft.current })
  }
  useEffect(saveNow)

  const leave = () => navigate(from ? `/subject/${from}?tab=mocks` : '/mocks', { replace: true })
  const forget = () => {
    keep.current = false
    clearDraft(paper.subject)
  }

  function resume(draft) {
    secondsLeft.current = draft.secondsLeft
    keep.current = true
    setPaper(draft.paper)
    setAnswers(draft.answers ?? {})
    setMarks(draft.marks ?? {})
    setPhase(draft.phase)
  }

  // Subjects a paper can be generated for. If the student has not chosen
  // subjects yet, offer every subject that has a block pool.
  const available = useMemo(() => {
    const withPapers = Object.keys(PAPER_TARGETS)
    if (withPapers.includes(asked)) return [asked]
    return subjects.length
      ? withPapers.filter((s) => subjects.includes(s))
      : withPapers
  }, [subjects, asked])

  if (availability !== 'ok') {
    // On a Mac or iPad the window can simply be too narrow, which is fixable.
    // Telling that user to "open this on a Mac" would make no sense.
    const windowTooSmall = availability === 'window'
    return (
      <div>
        <PageHeader
          title="Mock exams"
          subtitle="Full papers laid out like the on-screen exam."
        />
        <Card>
          <h2 className="font-semibold text-slate-900">
            {windowTooSmall
              ? 'Make this window a little wider'
              : 'Open this on an iPad or Mac'}
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Mock papers are long, on-screen examinations with extended typed
            responses, just like the real MYP eAssessment.{' '}
            {windowTooSmall
              ? 'Widen the window and the papers will appear.'
              : 'They need a larger screen to work properly, so they are available on iPad and Mac.'}
          </p>
          {!windowTooSmall && (
            <p className="mt-2 text-sm text-slate-500">
              On a phone, the quizzes on each subject's page work well.
            </p>
          )}
        </Card>
      </div>
    )
  }

  // Build a brand new paper for this subject, avoiding blocks seen recently.
  async function start(subject, level = mathsLevel, phase = languagePhase) {
    const history = await getSetting('recentBlocks', {})
    const recentIds = history?.[subject] ?? []
    const p = generatePaper({ subject, mathsLevel: level, languagePhase: phase, recentIds })
    if (!p) return // pool cannot satisfy the spec

    // Remember these blocks so the next paper for this subject differs.
    const nextHistory = {
      ...history,
      [subject]: [...p.blockIds, ...recentIds].slice(0, PAPER_TARGETS[subject].build ? 9 : 12),
    }
    await setSetting('recentBlocks', nextHistory)

    savePaper(p)
    resume({ paper: p, phase: 'sitting', secondsLeft: p.timeMinutes * 60 })
  }

  if (phase === 'sitting' && paper) {
    return (
      <Sitting
        paper={paper}
        answers={answers}
        setAnswers={setAnswers}
        startAt={secondsLeft.current}
        onTick={(s) => {
          secondsLeft.current = s
          saveNow()
        }}
        onFinish={() => setPhase('review')}
        onQuit={leave}
      />
    )
  }

  if (phase === 'review' && paper) {
    return (
      <Review
        paper={paper}
        answers={answers}
        marks={marks}
        setMarks={setMarks}
        onSaved={forget}
        onDone={() => {
          forget()
          leave()
        }}
      />
    )
  }

  if (from) return null // the paper is about to appear

  return (
    <div>
      <PageHeader
        title="Mock exams"
        subtitle="Full papers laid out like the on-screen exam, with mark values and criteria on every question. Mark yourself against the markscheme at the end."
      />
      {available.length === 0 ? (
        <EmptyState
          title="No papers for your subjects yet"
          hint="Mock papers cover English, French, Spanish, maths, the sciences, history and geography so far. More subjects are coming."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {available.map((subject) => {
            const spec = PAPER_TARGETS[subject]
            const draft = loadDraft(subject)
            return (
              <section key={subject} className="flex flex-col rounded-xl border border-slate-200 bg-white p-5">
                <h2 className="font-serif text-2xl font-semibold text-slate-900">
                  {subjectDisplayName(subject)}
                </h2>
                <p className="mt-0.5 text-sm text-slate-600">
                  {levelLabel(subject, { mathsLevel, languagePhase }) && `${levelLabel(subject, { mathsLevel, languagePhase })}, `}
                  {spec.total} marks, {duration(spec.minutes)}
                </p>
                <PaperSplit perCriterion={spec.perCriterion} className="mt-5" />
                {draft && <p className="mt-5 text-sm text-slate-700">Unfinished paper: {draftSummary(draft)}</p>}
                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  {draft && <Button onClick={() => navigate(`/subject/${subject}/mock`)}>Continue</Button>}
                  <Button
                    variant={draft ? 'secondary' : 'primary'}
                    onClick={() => okToReplace(draft) && navigate(`/subject/${subject}/mock?new`)}
                  >
                    Start a new paper
                  </Button>
                </div>
              </section>
            )
          })}
        </div>
      )}
      <p className="mt-4 text-xs text-slate-400">
        Each paper is put together from a pool of questions, so no two attempts are the same. These
        are practice papers in the style of the on-screen exam, not IB past papers.
      </p>
    </div>
  )
}

/* ---------------- Sitting the paper ---------------- */

function Sitting({ paper, answers, setAnswers, startAt, onTick, onFinish, onQuit }) {
  const [secondsLeft, setSecondsLeft] = useState(startAt)

  useEffect(() => {
    const t = setInterval(() => setSecondsLeft((s) => (s > 0 ? s - 1 : 0)), 1000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    onTick(secondsLeft)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft])

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const ss = String(secondsLeft % 60).padStart(2, '0')
  const low = secondsLeft < 300

  const set = (id, value) => setAnswers((a) => ({ ...a, [id]: value }))

  return (
    <div>
      {/* Exam header. Kept inside the content column (no negative margins) so
          it can never push the page wider than the screen. */}
      <div className="sticky top-0 z-10 mb-5 rounded-xl border border-slate-200 bg-white/95 px-4 py-3 shadow-sm backdrop-blur">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h1 className="truncate text-sm font-semibold text-slate-900">
              {paperTitle(paper)}
            </h1>
            <p className="text-xs text-slate-500">
              {paperTotalMarks(paper)} marks, {paper.timeMinutes} minutes. Answers save as you type.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <span
              className={`font-mono text-lg tabular-nums ${low ? 'text-rose-600' : 'text-slate-700'}`}
            >
              {mm}:{ss}
            </span>
            <Button variant="secondary" onClick={onQuit}>
              Save and exit
            </Button>
            <Button onClick={onFinish}>Finish</Button>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {paper.questions.map((q, qi) => (
          <Card key={q.id}>
            <div className="mb-3 flex items-baseline justify-between gap-3">
              <h2 className="font-semibold text-slate-900">
                {q.title ?? `Question ${qi + 1}`}
              </h2>
              <span className="text-xs text-slate-500">
                {q.parts.reduce((s, p) => s + p.marks, 0)} marks
                {q.minutes && `, about ${q.minutes} minutes`}
              </span>
            </div>
            {q.stimulus && (
              <p className="mb-4 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
                {q.stimulus}
              </p>
            )}
            <QuestionContext q={q} />
            <div className="space-y-5">
              {q.parts.map((part) => (
                <PartInput
                  key={part.id}
                  part={part}
                  value={answers[part.id]}
                  onChange={(v) => set(part.id, v)}
                />
              ))}
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-6 flex justify-end">
        <Button onClick={onFinish}>Finish & mark</Button>
      </div>
    </div>
  )
}

function PartHeader({ part }) {
  return (
    <div className="mb-1.5 flex flex-wrap items-baseline gap-2">
      <span className="text-sm font-semibold text-slate-900">{part.id}</span>
      <span className="text-xs text-slate-500">
        ({part.marks} mark{part.marks === 1 ? '' : 's'})
      </span>
      {part.split ? (
        Object.entries(part.split).map(([c, n]) => (
          <Chip key={c} color="indigo">Criterion {c}: {n}</Chip>
        ))
      ) : (
        <Chip color="indigo">Criterion {part.criterion}</Chip>
      )}
    </div>
  )
}

function Prompt({ part }) {
  return (
    <>
      <p className="mb-2 whitespace-pre-line text-sm text-slate-800">
        {part.command && <strong className="text-indigo-700">{part.command} </strong>}
        {part.prompt}
      </p>
      {part.must && (
        <div className="mb-3 text-sm text-slate-800">
          <p>You must include:</p>
          <ul className="mt-1 list-disc space-y-0.5 pl-5">
            {part.must.map((m) => <li key={m}>{m}</li>)}
          </ul>
        </div>
      )}
      {part.project && (
        <div className="mb-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-800">
          <p className="font-serif text-base font-semibold">{part.project.question}</p>
          {part.project.groups.map(([title, items]) => (
            <div key={title} className="mt-3">
              <p className="font-medium">{title}</p>
              <ol className="mt-1 list-decimal space-y-0.5 pl-5">
                {items.map((i) => <li key={i}>{i}</li>)}
              </ol>
            </div>
          ))}
        </div>
      )}
    </>
  )
}

// A YouTube video played the way the exam plays its listening: no subtitles.
// YouTube's own controls are hidden (they carry the subtitles button), its
// keyboard shortcuts are off (C turns subtitles on) and the captions module
// is unloaded whenever playback starts. Our own controls replace them.
let youtubeApi
const loadYouTubeApi = () =>
  (youtubeApi ??= new Promise((resolve) => {
    if (window.YT?.Player) return resolve(window.YT)
    const previous = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => {
      previous?.()
      resolve(window.YT)
    }
    const s = document.createElement('script')
    s.src = 'https://www.youtube.com/iframe_api'
    document.head.appendChild(s)
  }))

const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

function ExamVideo({ id, start = 0, end, lang = 'fr', title }) {
  const host = useRef(null)
  const player = useRef(null)
  const [ready, setReady] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(start)
  const [stop, setStop] = useState(end ?? 0)

  useEffect(() => {
    let alive = true
    const noCaptions = (p) => {
      try {
        p.unloadModule('captions')
        p.unloadModule('cc')
      } catch {
        /* the module may not be loaded yet */
      }
    }
    loadYouTubeApi().then((YT) => {
      if (!alive || !host.current) return
      player.current = new YT.Player(host.current, {
        host: 'https://www.youtube-nocookie.com',
        videoId: id,
        playerVars: {
          controls: 0, disablekb: 1, fs: 0, rel: 0, iv_load_policy: 3, cc_load_policy: 0,
          playsinline: 1, hl: lang, start, ...(end && { end }),
        },
        events: {
          onReady: (e) => {
            if (!alive) return
            noCaptions(e.target)
            setStop(end ?? e.target.getDuration())
            setReady(true)
          },
          onStateChange: (e) => {
            if (!alive) return
            setPlaying(e.data === YT.PlayerState.PLAYING)
            if (e.data === YT.PlayerState.PLAYING || e.data === YT.PlayerState.BUFFERING) noCaptions(e.target)
          },
          onApiChange: (e) => noCaptions(e.target),
        },
      })
    })
    const tick = setInterval(() => {
      const p = player.current
      if (p?.getCurrentTime) setTime(p.getCurrentTime())
    }, 250)
    return () => {
      alive = false
      clearInterval(tick)
      player.current?.destroy?.()
      player.current = null
    }
  }, [id, start, end, lang])

  const p = player.current
  const seek = (s) => {
    const to = Math.max(start, Math.min(stop, s))
    p?.seekTo(to, true)
    setTime(to)
  }
  const toggle = () => {
    if (!p) return
    if (playing) return p.pauseVideo()
    if (time >= stop - 0.5) p.seekTo(start, true)
    p.playVideo()
  }
  const length = Math.max(1, stop - start)

  return (
    <div>
      <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-black">
        <div ref={host} title={title} className="absolute inset-0 h-full w-full [&>iframe]:h-full [&>iframe]:w-full" />
        {/* Clicks on the picture play and pause, and never reach YouTube's own menus. */}
        <button type="button" aria-label={playing ? 'Pause' : 'Play'} onClick={toggle} className="absolute inset-0 cursor-pointer" />
      </div>
      <div className="mt-2 flex items-center gap-3">
        <button
          type="button"
          onClick={toggle}
          disabled={!ready}
          className="w-20 rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-medium text-white disabled:opacity-40"
        >
          {playing ? 'Pause' : 'Play'}
        </button>
        <button
          type="button"
          onClick={() => seek(time - 10)}
          disabled={!ready}
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-800 disabled:opacity-40"
        >
          Back 10 s
        </button>
        <input
          type="range"
          aria-label="Position in the video"
          min={0}
          max={length}
          step={1}
          value={Math.min(length, Math.max(0, time - start))}
          onChange={(e) => seek(start + Number(e.target.value))}
          disabled={!ready}
          className="flex-1 accent-slate-900"
        />
        <span className="w-24 text-right text-sm tabular-nums text-slate-700">
          {clock(Math.max(0, time - start))} / {clock(length)}
        </span>
      </div>
    </div>
  )
}

// What a section is based on: statement of inquiry, sources, film, images,
// a passage or a YouTube video.
function QuestionContext({ q }) {
  if (!q.intro) return null
  return (
    <div className="mb-5">
      <p className="text-sm text-slate-700">{q.intro}</p>
      {q.soi && <p className="mt-2 font-serif text-lg font-semibold text-slate-900">{q.soi}</p>}
      {q.sources && (
        <div className="mt-4 grid items-start gap-4 xl:grid-cols-2">
          {q.sources.map((s) => (
            <figure key={s.label} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-900">{s.label}</p>
              {s.text && (
                <blockquote className="mt-2 whitespace-pre-line font-serif text-[15px] leading-relaxed text-slate-900">
                  {s.text}
                </blockquote>
              )}
              {s.table && (
                <table className="mt-2 w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-300">
                      {s.table.head.map((h) => (
                        <th key={h} className="py-1.5 text-right font-medium first:text-left">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {s.table.rows.map((r) => (
                      <tr key={r[0]} className="border-b border-slate-200 last:border-0">
                        {r.map((c, i) => (
                          <td key={i} className="py-1.5 text-right tabular-nums first:text-left">{c}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              <figcaption className="mt-3 text-xs text-slate-600">
                {s.cite}
                {s.written && ' Written for this practice paper.'}
              </figcaption>
            </figure>
          ))}
        </div>
      )}
      {q.video && (
        <figure className="mt-4">
          <p className="font-serif text-base font-semibold text-slate-900">{q.video.title}</p>
          <p className="mb-3 mt-1 text-sm text-slate-700">{q.video.info}</p>
          <video src={q.video.src} controls playsInline preload="metadata" className="max-h-[60vh] w-full rounded-lg bg-black" />
          <figcaption className="mt-2 text-xs text-slate-600">{q.video.cite}</figcaption>
        </figure>
      )}
      {q.youtube && (
        <figure className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <p className="font-serif text-base font-semibold text-slate-900">{q.youtube.title}</p>
          <p className="mb-3 mt-1 text-sm text-slate-700">{q.youtube.info}</p>
          <ExamVideo key={q.youtube.id} {...q.youtube} />
          <figcaption className="mt-2 text-xs text-slate-600">{q.youtube.channel}, on YouTube. No subtitles, as in the real exam.</figcaption>
        </figure>
      )}
      {q.passage && (
        <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-5">
          <p className="font-serif text-base font-semibold text-slate-900">{q.passage.title}</p>
          <p className="mt-1 text-sm text-slate-700">{q.passage.info}</p>
          <blockquote className="mt-4 max-w-[68ch] whitespace-pre-line font-serif text-[16px] leading-relaxed text-slate-900">
            {q.passage.body}
          </blockquote>
          {(q.passage.cite || q.passage.written) && (
            <p className="mt-3 text-xs text-slate-600">{q.passage.cite ?? 'Written for this practice paper.'}</p>
          )}
        </div>
      )}
      {q.images && (
        <div className="mt-4 grid items-start gap-4 sm:grid-cols-2">
          {q.images.map((i) => (
            <figure key={i.src}>
              <p className="mb-1.5 text-sm font-semibold text-slate-900">{i.label}</p>
              <img src={i.src} alt={i.alt} className="max-h-[28rem] w-full rounded-lg bg-slate-100 object-contain" />
              <figcaption className="mt-2 text-xs text-slate-600">{i.cite}</figcaption>
            </figure>
          ))}
        </div>
      )}
      {q.glossary && <p className="mt-2 text-xs text-slate-600">{q.glossary}</p>}
    </div>
  )
}

function PartInput({ part, value, onChange }) {
  return (
    <div>
      <PartHeader part={part} />
      <Prompt part={part} />

      {part.type === 'select' && (
        <select
          value={value ?? ''}
          onChange={(e) => onChange(Number(e.target.value))}
          className={`${inputClass} sm:max-w-lg`}
          aria-label={`Answer for ${part.id}`}
        >
          <option value="">Select…</option>
          {part.options.map((o, i) => (
            <option key={o} value={i}>
              {String.fromCharCode(65 + i)}. {o}
            </option>
          ))}
        </select>
      )}

      {(part.type === 'short' || part.type === 'calculate') && (
        <textarea
          rows={part.type === 'calculate' ? 4 : 3}
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder={
            part.type === 'calculate'
              ? 'Show your working and give the final answer with units…'
              : 'Type your answer…'
          }
          className={inputClass}
          aria-label={`Answer for ${part.id}`}
        />
      )}

      {part.type === 'extended' && (
        <>
          <textarea
            rows={part.split ? 18 : 8}
            value={value ?? ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Write your response…"
            className={inputClass}
            aria-label={`Answer for ${part.id}`}
          />
          <p className="mt-1 text-xs text-slate-400">
            Guide: about {part.wordGuide} words ·{' '}
            {(value ?? '').trim() ? (value ?? '').trim().split(/\s+/).length : 0}{' '}
            written
          </p>
        </>
      )}

      {part.type === 'varTable' && (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[26rem] text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-xs text-slate-500">
                <th className="py-2 pr-3 font-medium">Variable</th>
                {VAR_CATEGORIES.map((c) => (
                  <th
                    key={c.id}
                    className="px-2 py-2 text-center font-medium"
                    title={c.name}
                  >
                    {c.short}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {part.rows.map((row, ri) => (
                <tr key={row.label} className="border-b border-slate-100">
                  <td className="py-2 pr-3 text-slate-700">{row.label}</td>
                  {VAR_CATEGORIES.map((c) => (
                    <td key={c.id} className="px-2 py-2 text-center">
                      <input
                        type="radio"
                        name={`${part.id}-${ri}`}
                        checked={(value?.[ri] ?? '') === c.id}
                        onChange={() => {
                          const next = { ...(value ?? {}) }
                          next[ri] = c.id
                          onChange(next)
                        }}
                        className="h-4 w-4 accent-indigo-600"
                        aria-label={`${row.label} is ${c.name}`}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

/* ---------------- Review & self-marking ---------------- */

// Auto-markable parts are scored for the student; written parts are self-marked.
function autoScore(part, value) {
  if (part.type === 'select') {
    return value === part.answer ? part.marks : 0
  }
  if (part.type === 'varTable') {
    const correct = part.rows.filter(
      (r, i) => (value?.[i] ?? '') === r.correct,
    ).length
    // Award proportionally, rounded down, capped at the part's marks.
    return Math.min(part.marks, Math.round((correct / part.rows.length) * part.marks))
  }
  return null // self-marked
}

// Essays and text types are marked once per criterion, so their marks are
// stored as '4.1:A', '4.1:C' and so on.
const markSlots = (part) =>
  part.split
    ? Object.entries(part.split).map(([c, max]) => ({ key: `${part.id}:${c}`, criterion: c, max }))
    : [{ key: part.id, criterion: part.criterion, max: part.marks }]

function Review({ paper, answers, marks, setMarks, onSaved, onDone }) {
  const total = paperTotalMarks(paper)
  const [saved, setSaved] = useState(false)

  const parts = paper.questions.flatMap((q) => q.parts)
  const byCriterion = {}
  for (const part of parts) {
    const auto = autoScore(part, answers[part.id])
    for (const slot of markSlots(part)) {
      const c = (byCriterion[slot.criterion] ??= { got: 0, max: 0 })
      c.got += auto ?? marks[slot.key] ?? 0
      c.max += slot.max
    }
  }
  const scored = Object.values(byCriterion).reduce((n, c) => n + c.got, 0)
  const pct = total ? Math.round((scored / total) * 100) : 0

  async function save() {
    await db.mockAttempts.add({
      paperId: paper.id,
      subject: paper.subject,
      level: paper.level ?? null,
      score: scored,
      total,
      date: new Date().toISOString(),
    })
    onSaved()
    setSaved(true)
  }

  return (
    <div>
      <PageHeader
        title="Mark your paper"
        subtitle="Multiple-choice and number answers are already marked. For written answers, compare yours with the markscheme and give yourself the marks you honestly earned."
      />

      <Card className="mb-5">
        <div className="flex items-baseline gap-3">
          <span className="text-3xl font-semibold text-slate-900">
            {scored}
          </span>
          <span className="text-slate-500">/ {total} marks</span>
          <span className="ml-auto text-lg font-medium text-indigo-700">
            {pct}%
          </span>
        </div>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-slate-600">
          {Object.keys(byCriterion).sort().map((c) => (
            <span key={c}>
              Criterion {c}{' '}
              <span className="font-medium tabular-nums text-slate-900">
                {byCriterion[c].got}/{byCriterion[c].max}
              </span>
            </span>
          ))}
        </div>
      </Card>

      <div className="space-y-6">
        {paper.questions.map((q, qi) => (
          <Card key={q.id}>
            <h2 className="mb-3 font-semibold text-slate-900">
              {q.title ?? `Question ${qi + 1}`}
            </h2>
            <QuestionContext q={q} />
            <div className="space-y-6">
              {q.parts.map((part) => {
                const auto = autoScore(part, answers[part.id])
                return (
                  <div key={part.id}>
                    <PartHeader part={part} />
                    <Prompt part={part} />

                    <div className="mt-2 rounded-lg border border-slate-200 p-3">
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                        Your answer
                      </p>
                      <p className="mt-1 whitespace-pre-wrap text-sm text-slate-700">
                        {renderAnswer(part, answers[part.id])}
                      </p>
                    </div>

                    {/* Markscheme / explanation */}
                    <div className="mt-2 rounded-lg bg-emerald-50 p-3">
                      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                        {part.markscheme ? 'Markscheme' : 'Correct answer'}
                      </p>
                      {part.markscheme ? (
                        <ul className="mt-1 space-y-1">
                          {part.markscheme.map((m) => (
                            <li key={m} className="text-sm text-emerald-900">
                              • {m}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-1 text-sm text-emerald-900">
                          {part.type === 'select'
                            ? part.options[part.answer]
                            : part.rows
                                ?.map((r) => `${r.label} → ${r.correct}`)
                                .join(' · ')}
                        </p>
                      )}
                      {part.bands &&
                        Object.entries(part.bands).map(([c, bands]) => (
                          <div key={c} className="mt-3">
                            <p className="text-sm font-semibold text-emerald-900">Criterion {c}</p>
                            <dl className="mt-1 space-y-1 text-sm text-emerald-900">
                              {bands.map(([range, text]) => (
                                <div key={range} className="flex gap-3">
                                  <dt className="w-11 shrink-0 font-medium tabular-nums">{range}</dt>
                                  <dd>{text}</dd>
                                </div>
                              ))}
                            </dl>
                          </div>
                        ))}
                      {/* Real markschemes list what else earns the mark and
                          what is explicitly not credited. */}
                      {part.accept && (
                        <p className="mt-2 text-sm text-emerald-900">
                          <span className="font-semibold">ACCEPT: </span>
                          {part.accept.join('; ')}
                        </p>
                      )}
                      {part.reject && (
                        <p className="mt-1 text-sm text-rose-700">
                          <span className="font-semibold">DO NOT ACCEPT: </span>
                          {part.reject.join('; ')}
                        </p>
                      )}
                      {part.altMethod && (
                        <div className="mt-2">
                          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                            Alternative method
                          </p>
                          <ul className="mt-1 space-y-1">
                            {part.altMethod.map((m) => (
                              <li key={m} className="text-sm text-emerald-900">
                                • {m}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {part.explanation && (
                        <p className="mt-2 text-sm text-emerald-900">
                          {part.explanation}
                        </p>
                      )}
                      {part.answerNote && (
                        <p className="mt-2 text-sm font-medium text-emerald-900">
                          Answer: {part.answerNote}
                        </p>
                      )}
                    </div>

                    {/* Scoring */}
                    <div className="mt-2 flex items-center gap-2">
                      {auto !== null ? (
                        <span className="text-sm font-medium text-slate-700">
                          Auto-marked: {auto} / {part.marks}
                        </span>
                      ) : (
                        <div className="space-y-2">
                          {markSlots(part).map((slot) => (
                            <div key={slot.key} className="flex flex-wrap items-center gap-2">
                              <span className="text-sm text-slate-600">
                                {part.split ? `Criterion ${slot.criterion}:` : 'Award yourself:'}
                              </span>
                              {Array.from({ length: slot.max + 1 }, (_, i) => i).map((n) => (
                                <button
                                  key={n}
                                  onClick={() => setMarks((m) => ({ ...m, [slot.key]: n }))}
                                  aria-pressed={marks[slot.key] === n}
                                  className={`h-8 w-8 rounded-lg border text-sm font-medium transition-colors ${
                                    marks[slot.key] === n
                                      ? 'border-indigo-600 bg-indigo-50 text-indigo-800'
                                      : 'border-slate-200 text-slate-600 hover:border-slate-400 hover:text-slate-900'
                                  }`}
                                >
                                  {n}
                                </button>
                              ))}
                              <span className="text-sm text-slate-500">/ {slot.max}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-3">
        {saved ? (
          <>
            <span className="text-sm font-medium text-emerald-700">
              Result saved ✓
            </span>
            <Button variant="secondary" onClick={onDone}>
              Back to papers
            </Button>
          </>
        ) : (
          <>
            <Button onClick={save}>Save result</Button>
            <Button variant="secondary" onClick={onDone}>
              Discard
            </Button>
          </>
        )}
      </div>
    </div>
  )
}

function renderAnswer(part, value) {
  if (value === undefined || value === '' || value === null)
    return '(not answered)'
  if (part.type === 'select') return part.options[value] ?? '(not answered)'
  if (part.type === 'varTable') {
    return part.rows
      .map((r, i) => `${r.label} → ${value?.[i] ?? 'not answered'}`)
      .join('\n')
  }
  return value
}
