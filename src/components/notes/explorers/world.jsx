/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react'
import { C, T, L, O, Svg } from '../kit'
import { Cover, Mini, shuffled } from '../Interactive'
import { Slider, Controls, Choice, Facts, Says, num } from './parts'

function Hydrograph() {
  const [rain, setRain] = useState(50)
  const [city, setCity] = useState(10)
  const [slope, setSlope] = useState(20)
  const lag = 15 - city * 0.08 - slope * 0.035
  const peak = 10 + rain * (0.3 + city * 0.005 + slope * 0.002)
  const bank = 62
  const X = (h) => 40 + h * 7.5
  const Y = (q) => 185 - q * 1.6
  const top = 4 + lag
  const flow = (h) => {
    const s = h < 3 ? 0 : h <= top ? ((h - 3) / (top - 3)) ** 2 * (3 - (2 * (h - 3)) / (top - 3)) : Math.exp(-(h - top) / (lag * 0.75))
    return 10 + (peak - 10) * s
  }
  return (
    <>
      <Svg h={215} label={`River peaks at ${num(peak)} cubic metres per second, ${num(lag)} hours after the rain`}>
        <L d="M40 12V185H345" />
        {[0.4, 1, 0.5].map((r, i) => <rect key={i} x={X(2 + i * 1.4)} y={185 - rain * r * 0.55} width="9.5" height={rain * r * 0.55} fill={C.water} />)}
        <L d={`M40 ${Y(bank)}H345`} c={C.red} dash="6 5" />
        <T x={345} y={Y(bank) - 5} a="end" s={10.5} c={C.red}>top of the banks</T>
        <L d={`M${Array.from({ length: 81 }, (_, i) => i / 2).map((h) => `${X(h)} ${Y(flow(h))}`).join('L')}`} c={C.main} w={3} />
        <T x={345} y={202} a="end" c={C.soft}>time (40 hours)</T>
        <text transform="translate(26 100) rotate(-90)" textAnchor="middle" fontSize="11" fill={C.soft}>discharge</text>
      </Svg>
      <Controls>
        <Slider label="Rain" value={rain} set={setRain} min={10} max={100} step={5} show={`${rain} mm`} />
        <Slider label="Land covered by concrete" value={city} set={setCity} min={0} max={100} step={5} show={`${city}%`} />
        <Slider label="Steepness of the valley" value={slope} set={setSlope} min={0} max={100} step={5} show={slope < 30 ? 'gentle' : slope < 70 ? 'medium' : 'steep'} />
      </Controls>
      <Facts items={[['Lag time', `${num(lag, 1)} hours`], ['Peak discharge', `${num(peak)} m³/s`], ['Banks hold', `${bank} m³/s`], ['Result', peak > bank ? 'Flood' : 'No flood']]} />
      <Says>Try to cause a flood without touching the rain. Then try to stop one. This is an invented river, but real ones respond in the same direction.</Says>
    </>
  )
}

const KNOTS = {
  births: [41, 41, 38, 16, 11, 8],
  deaths: [39, 38, 14, 10, 10, 12],
  bands: [[10, 7, 5, 3, 1], [10, 7.2, 5, 3, 1.1], [10, 8, 5.5, 3.5, 1.6], [7.6, 8.2, 7.2, 5, 3], [6.2, 6.6, 7.2, 6.6, 4.8], [4.4, 5.4, 6.6, 7.4, 7.2]],
}
function Dtm() {
  const [t, setT] = useState(30)
  const i = Math.min(4, Math.floor(t / 20))
  const k = t / 20 - i
  const mix = (a, b) => a + (b - a) * k
  const b = mix(KNOTS.births[i], KNOTS.births[i + 1])
  const d = mix(KNOTS.deaths[i], KNOTS.deaths[i + 1])
  const X = (v) => 30 + v * 1.65
  const Y = (v) => 170 - v * 3.3
  const path = (list) => `M${list.map((v, j) => `${X(j * 20)} ${Y(v)}`).join('L')}`
  const says = [
    'Both are high, so they almost cancel out. Disease and hunger keep the population steady.',
    'Deaths fall first, because clean water and vaccines work quickly. Families stay large, so growth takes off.',
    'Births fall as children survive, girls stay in school and people move to cities. Growth slows down.',
    'Both are low. The population is large but steady.',
    'Fewer babies than deaths. Without migration the population shrinks and gets older.',
  ]
  return (
    <>
      <Svg h={200} label={`Stage ${i + 1}: births ${num(b)}, deaths ${num(d)} per 1000`}>
        <L d="M30 14V170H198" />
        <L d={path(KNOTS.births)} c={C.blue} w={2.6} /><L d={path(KNOTS.deaths)} c={C.red} w={2.6} />
        <L d={`M${X(t)} 14V170`} dash="4 4" w={1.2} />
        <O x={X(t)} y={Y(b)} r={5} f={C.blue} /><O x={X(t)} y={Y(d)} r={5} f={C.red} />
        <T x={112} y={24} a="start" b c={C.blue} s={11}>births</T><T x={112} y={38} a="start" b c={C.red} s={11}>deaths</T>
        <T x={114} y={188} c={C.soft} s={10.5}>time</T>
        {['0 to 14', '15 to 29', '30 to 44', '45 to 59', '60 plus'].map((age, j) => {
          const w = mix(KNOTS.bands[i][j], KNOTS.bands[i + 1][j]) * 4.6
          return (
            <g key={age}>
              <rect x={286 - w} y={140 - j * 27} width={w * 2} height="24" fill={C.mid} />
              <T x={286} y={156 - j * 27} s={10}>{age}</T>
            </g>
          )
        })}
        <T x={286} y={188} c={C.soft} s={10.5}>age structure</T>
      </Svg>
      <div className="mt-3"><Slider label="Move through time" value={t} set={setT} min={0} max={100} show={`Stage ${i + 1}`} /></div>
      <Facts items={[['Births per 1000', num(b)], ['Deaths per 1000', num(d)], ['Natural increase', `${num(b - d)} per 1000`], ['As a percentage', `${num((b - d) / 10, 1)}% a year`]]} />
      <Says>{says[i]}</Says>
      <p className="mt-1.5 text-sm text-slate-600">Typical values for each stage, not one real country.</p>
    </>
  )
}

function Quake() {
  const [a, setA] = useState(5)
  const [b, setB] = useState(7)
  const [lo, hi] = [Math.min(a, b), Math.max(a, b)]
  const d = hi - lo
  const r = 78 / Math.sqrt(10 ** (1.5 * d))
  const nice = (v) => (v < 10 ? num(v, 1) : v < 1000 ? num(v) : num(Number(v.toPrecision(2))))
  return (
    <>
      <Svg h={184} label={`Energy of a magnitude ${lo} earthquake compared with magnitude ${hi}`}>
        <O x={235} y={88} r={78} f={C.orange} o={0.75} />
        <O x={85} y={88} r={Math.max(0.8, r)} f={C.red} />
        <T x={85} y={180} b s={12}>{num(lo, 1)}</T><T x={235} y={180} b s={12}>{num(hi, 1)}</T>
      </Svg>
      <Controls>
        <Slider label="Earthquake A" value={a} set={setA} min={4} max={9} step={0.1} show={num(a, 1)} />
        <Slider label="Earthquake B" value={b} set={setB} min={4} max={9} step={0.1} show={num(b, 1)} />
      </Controls>
      <Says>{d === 0 ? 'The same size.' : <>The bigger one shakes the ground about <strong>{nice(10 ** d)} times</strong> more and releases about <strong>{nice(10 ** (1.5 * d))} times</strong> more energy. The area of each circle shows its energy.</>}</Says>
    </>
  )
}

const two = (n) => String(n).padStart(2, '0')
const rnd = (n) => Math.floor(Math.random() * n)
const newSquare = () => {
  const e = rnd(4)
  let n = rnd(4)
  while (n === e) n = rnd(4)
  return [e, n]
}
function newPoint() {
  const [e, n] = newSquare()
  const te = 1 + rnd(4)
  const tn = 6 + rnd(3)
  const E = 21 + e
  const N = 21 + n
  return { e, n, te, tn, answer: `${E}${te} ${N}${tn}`, options: shuffled([`${E}${te} ${N}${tn}`, `${N}${tn} ${E}${te}`, `${E}${tn} ${N}${te}`, `${E + 1}${te} ${N + 1}${tn}`]) }
}
function GridRef() {
  const [six, setSix] = useState(false)
  const [square, setSquare] = useState(newSquare)
  const [point, setPoint] = useState(newPoint)
  const [pick, setPick] = useState(null)
  const X = (v) => 60 + v * 60
  const Y = (v) => 262 - v * 60
  const wanted = `${two(21 + square[0])}${two(21 + square[1])}`
  const got = !six && pick ? `${21 + pick[0]}${21 + pick[1]}` : pick
  const right = got !== null && got === (six ? point.answer : wanted)
  const next = () => { setPick(null); setSquare(newSquare()); setPoint(newPoint()) }
  return (
    <>
      <Choice label="Level" options={[[false, 'Four figures'], [true, 'Six figures']]} value={six} set={(v) => { setSix(v); setPick(null) }} />
      <p className="my-3 text-base font-medium text-slate-900">{six ? 'What is the reference of the red dot?' : `Tap the square ${wanted}.`}</p>
      <Svg h={292} role="group" label="Map grid with eastings 21 to 25 and northings 21 to 25">
        <rect x="60" y="22" width="240" height="240" fill="#e6efd6" />
        <L d="M60 210Q130 190 160 130T300 60" c={C.water} w={7} />
        {[0, 1, 2, 3].flatMap((e) => [0, 1, 2, 3].map((n) => {
          const on = !six && pick && pick[0] === e && pick[1] === n
          return (
            <rect key={`${e}${n}`} x={X(e)} y={Y(n + 1)} width="60" height="60" stroke={C.soft} strokeWidth="1"
              fill={on ? (right ? C.green : C.red) : 'transparent'} fillOpacity={on ? 0.5 : 1}
              {...(!six && {
                role: 'button', tabIndex: 0, className: 'cursor-pointer', 'aria-label': `Square ${e + 1} across, ${n + 1} up`,
                onClick: () => setPick([e, n]),
                onKeyDown: (ev) => (ev.key === 'Enter' || ev.key === ' ') && (ev.preventDefault(), setPick([e, n])),
              })} />
          )
        }))}
        {[0, 1, 2, 3, 4].map((v) => <g key={v}><T x={X(v)} y={280} b s={12}>{String(21 + v)}</T><T x={46} y={Y(v) + 4} b s={12}>{String(21 + v)}</T></g>)}
        {six && <O x={X(point.e + point.te / 10)} y={Y(point.n + point.tn / 10)} r={5} f={C.red} c={C.paper} />}
      </Svg>
      {six && (
        <div className="mt-3 grid grid-cols-2 gap-2">
          {point.options.map((o) => (
            <button key={o} type="button" onClick={() => setPick(o)}
              className={`rounded-lg border px-3 py-2.5 text-base font-medium tabular-nums ${pick === o ? (right ? 'border-emerald-500 bg-emerald-50' : 'border-rose-400 bg-rose-50') : 'border-slate-300 bg-white hover:border-indigo-500'}`}>{o}</button>
          ))}
        </div>
      )}
      <Says>
        {got === null ? 'Along first, then up. Read the lines on the left and bottom edges of the square.'
          : right ? 'Correct.'
            : six ? 'Not that one. Read along the bottom first, then up the side, and judge the tenths.' : `That is ${got}. Go along to ${wanted.slice(0, 2)}, then up to ${wanted.slice(2)}.`}
      </Says>
      {right && <Mini className="mt-3" onClick={next}>Another one</Mini>}
    </>
  )
}

// Regular verbs only, built the way the rules in the notes describe.
const FR_FUT = ['ai', 'as', 'a', 'ons', 'ez', 'ont']
const FR_IMP = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient']
const ES_IA = ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían']
const ES_FUT = ['é', 'ás', 'á', 'emos', 'éis', 'án']
const VERBS = {
  french: {
    people: [['je', 'I'], ['tu', 'you'], ['il/elle', 'he/she'], ['nous', 'we'], ['vous', 'you (plural or formal)'], ['ils/elles', 'they']],
    verbs: {
      parler: { en: ['speak', 'speaks', 'speaking', 'spoke'], stem: 'parl', present: ['e', 'es', 'e', 'ons', 'ez', 'ent'], imp: 'parl', fut: 'parler', part: 'parlé' },
      finir: { en: ['finish', 'finishes', 'finishing', 'finished'], stem: 'fin', present: ['is', 'is', 'it', 'issons', 'issez', 'issent'], imp: 'finiss', fut: 'finir', part: 'fini' },
      vendre: { en: ['sell', 'sells', 'selling', 'sold'], stem: 'vend', present: ['s', 's', '', 'ons', 'ez', 'ent'], imp: 'vend', fut: 'vendr', part: 'vendu' },
    },
    tenses: [['present', 'Present'], ['past', 'Passé composé'], ['imp', 'Imperfect'], ['fut', 'Future'], ['cond', 'Conditional']],
    build: (v, t, p) => ({
      present: [v.stem, v.present[p]], past: [`${['ai', 'as', 'a', 'avons', 'avez', 'ont'][p]} `, v.part], imp: [v.imp, FR_IMP[p]], fut: [v.fut, FR_FUT[p]], cond: [v.fut, FR_IMP[p]],
    })[t],
    who: (t, p) => (t === 'past' && p === 0 ? "j'" : `${['je', 'tu', 'il/elle', 'nous', 'vous', 'ils/elles'][p]} `),
    rule: { present: 'Take off -er, -ir or -re and add the present ending.', past: 'Present of avoir + past participle.', imp: 'Take the nous form, remove -ons, add the imperfect ending.', fut: 'Infinitive (drop the last e of -re verbs) + future ending.', cond: 'Future stem + imperfect ending.' },
  },
  spanish: {
    people: [['yo', 'I'], ['tú', 'you'], ['él/ella', 'he/she'], ['nosotros', 'we'], ['vosotros', 'you (plural)'], ['ellos', 'they']],
    verbs: {
      hablar: { en: ['speak', 'speaks', 'speaking', 'spoke'], stem: 'habl', present: ['o', 'as', 'a', 'amos', 'áis', 'an'], past: ['é', 'aste', 'ó', 'amos', 'asteis', 'aron'], imp: ['aba', 'abas', 'aba', 'ábamos', 'abais', 'aban'], fut: 'hablar' },
      comer: { en: ['eat', 'eats', 'eating', 'ate'], stem: 'com', present: ['o', 'es', 'e', 'emos', 'éis', 'en'], past: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'], imp: ES_IA, fut: 'comer' },
      vivir: { en: ['live', 'lives', 'living', 'lived'], stem: 'viv', present: ['o', 'es', 'e', 'imos', 'ís', 'en'], past: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'], imp: ES_IA, fut: 'vivir' },
    },
    tenses: [['present', 'Present'], ['past', 'Preterite'], ['imp', 'Imperfect'], ['fut', 'Future'], ['cond', 'Conditional']],
    build: (v, t, p) => ({ present: [v.stem, v.present[p]], past: [v.stem, v.past[p]], imp: [v.stem, v.imp[p]], fut: [v.fut, ES_FUT[p]], cond: [v.fut, ES_IA[p]] })[t],
    who: (t, p) => `${['yo', 'tú', 'él/ella', 'nosotros', 'vosotros', 'ellos'][p]} `,
    rule: { present: 'Take off -ar, -er or -ir and add the present ending.', past: 'Take off -ar, -er or -ir and add the preterite ending.', imp: 'Take off -ar, -er or -ir and add the imperfect ending.', fut: 'Whole infinitive + future ending.', cond: 'Whole infinitive + -ía ending.' },
  },
}
function verbs(lang) {
  const { people, verbs: list, tenses, build, who, rule } = VERBS[lang]
  return function Verbs() {
    const [verb, setVerb] = useState(Object.keys(list)[0])
    const [tense, setTense] = useState('present')
    const [p, setP] = useState(0)
    const [test, setTest] = useState(false)
    const v = list[verb]
    const [stem, ending] = build(v, tense, p)
    const me = people[p][1]
    const english = {
      present: `${me} ${p === 2 ? v.en[1] : v.en[0]}`, past: `${me} ${v.en[3]}`,
      imp: `${me} ${p === 0 || p === 2 ? 'was' : 'were'} ${v.en[2]}, or used to ${v.en[0]}`, fut: `${me} will ${v.en[0]}`, cond: `${me} would ${v.en[0]}`,
    }[tense]
    const surprise = () => {
      const any = (a) => a[rnd(a.length)]
      setVerb(any(Object.keys(list))); setTense(any(tenses)[0]); setP(rnd(6)); setTest(true)
    }
    return (
      <>
        <p className="text-base text-slate-700">{english}</p>
        <div className="mt-1 min-h-9 text-2xl font-semibold text-slate-900">
          <Cover key={`${verb}${tense}${p}${test}`} on={test}><span>{who(tense, p)}{stem}<span className="text-indigo-600">{ending}</span></span></Cover>
        </div>
        <Says>{rule[tense]}</Says>
        <div className="mt-4 grid gap-4">
          <Choice label="Verb" options={Object.keys(list).map((x) => [x, x])} value={verb} set={setVerb} />
          <Choice label="Tense" options={tenses} value={tense} set={setTense} />
          <Choice label="Person" options={people.map(([x], i) => [i, x])} value={p} set={setP} />
        </div>
        <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-200 pt-4">
          <Mini onClick={surprise}>Test me with a random one</Mini>
          {test && <Mini onClick={() => setTest(false)}>Stop covering answers</Mini>}
        </div>
      </>
    )
  }
}

export const WORLD = { hydrograph: Hydrograph, dtm: Dtm, quake: Quake, gridRef: GridRef, frenchVerbs: verbs('french'), spanishVerbs: verbs('spanish') }
