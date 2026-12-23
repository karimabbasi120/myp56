/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react'
import { C, T, L, R, O, A, Svg } from '../kit'
import { Score, shuffled } from '../Interactive'
import { Slider, Controls, Choice, Facts, Says, Note, num, useFrames, useGlide } from './parts'

const PLATES = {
  constructive: ['Constructive', 'Plates move apart. Magma rises to fill the gap and sets as new crust, so the youngest rock is always in the middle.', 'Mid-Atlantic Ridge, Iceland. Gentle volcanoes, small earthquakes.'],
  destructive: ['Destructive', 'Denser oceanic crust sinks under continental crust. Water carried down with it helps the mantle above to melt, and that magma feeds explosive volcanoes.', 'Nazca and South American plates, the Andes. Violent volcanoes and earthquakes.'],
  collision: ['Collision', 'Neither continental plate is dense enough to sink, so the crust crumples upwards and downwards.', 'Indian and Eurasian plates, the Himalayas. Big earthquakes, no volcanoes.'],
  conservative: ['Conservative', 'Plates slide past each other and stick. Stress builds until they jerk free.', 'San Andreas Fault, California. Strong, shallow earthquakes, no volcanoes.'],
}
function Plates() {
  const [kind, setKind] = useState('constructive')
  const [t, setT] = useState(0)
  const k = t / 100
  const [, says, where] = PLATES[kind]
  const stuck = t % 25
  const jump = Math.floor(t / 25) * 16
  const quake = t > 0 && stuck < 4
  return (
    <>
      <Svg h={206} label={`${PLATES[kind][0]} plate boundary`}>
        <svg x="10" y="4" width="340" height="198" viewBox="10 4 340 198">
          {kind !== 'conservative' && <><R x={10} y={4} w={340} h={198} f={C.sky} r={0} /><R x={10} y={104} w={340} h={98} f="#f0a45c" r={0} /></>}
          {kind === 'constructive' && (() => {
            const g = k * 110
            return (
              <>
                <R x={10} y={52} w={340} h={54} f={C.water} r={0} />
                <R x={10} y={96} w={170 - g} h={26} f={C.dark} r={0} /><R x={180 + g} y={96} w={170 - g} h={26} f={C.dark} r={0} />
                {[0, 1, 2, 3].map((i) => {
                  const [a, b] = [Math.max(0, g - (i + 1) * 27.5), Math.max(0, g - i * 27.5)]
                  const f = [C.rock, '#c9a27a', '#d98e54', '#e0713a'][i]
                  return b > a && <g key={i}><R x={180 - b} y={96 - (i === 3 ? 4 : 0)} w={b - a} h={26} f={f} r={0} /><R x={180 + a} y={96 - (i === 3 ? 4 : 0)} w={b - a} h={26} f={f} r={0} /></g>
                })}
                <L d="M170 202L176 94L180 86L184 94L190 202Z" f={C.red} c="none" />
                <A d="M150 150L90 150" c={C.paper} w={3} /><A d="M210 150L270 150" c={C.paper} w={3} />
                {t > 25 && <><T x={180 - g + 4} y={88} a="start" s={10.5}>older</T><T x={180} y={76} s={10.5} b>newest rock</T></>}
              </>
            )
          })()}
          {kind === 'destructive' && (() => {
            const h = Math.max(0, k - 0.35) * 62
            return (
              <>
                <R x={10} y={74} w={190} h={34} f={C.water} r={0} />
                <L d={`M-20 107H164Q188 107 ${200 + k * 34} ${128 + k * 52}`} c={C.dark} w={22} />
                <path d="M186 106Q196 84 214 76H352V124H210Z" fill={C.sand} stroke={C.dark} />
                <path d={`M${276 - h * 0.9 - 8} 78L${272} ${74 - h}H280L${276 + h * 0.9 + 8} 78Z`} fill={C.rock} stroke={C.dark} />
                {k > 0.35 && <L d={`M${236 + k * 8} 150Q268 140 276 ${76 - h}`} c={C.red} w={5} />}
                {k > 0.8 && <g opacity=".7"><O x={284} y={24} r={18} ry={10} f={C.grey} /><O x={302} y={18} r={15} ry={9} f={C.grey} /></g>}
                <A d="M40 107L96 107" c={C.paper} w={3} /><T x={72} y={89} s={10.5}>oceanic</T><T x={314} y={106} s={10.5}>continental</T><T x={196} y={66} a="end" s={10.5} b>trench</T><L d="M184 70L182 94" w={1} />
              </>
            )
          })()}
          {kind === 'collision' && (() => {
            const h = k * 64
            const m = k * 40
            return (
              <>
                <path d={`M10 88H${142 - m * 0.4}L${156} ${88 - h * 0.55}L166 ${88 - h * 0.35}L180 ${88 - h}V${126 + h * 0.8}L${130 - m * 0.4} 126H10Z`} fill={C.sand} stroke={C.dark} />
                <path d={`M350 88H${218 + m * 0.4}L206 ${88 - h * 0.6}L194 ${88 - h * 0.4}L180 ${88 - h}V${126 + h * 0.8}L${230 + m * 0.4} 126H350Z`} fill={C.rock} stroke={C.dark} />
                {[0, 1, 2].map((i) => <L key={i} d={`M${20 + m} ${97 + i * 9}H130Q${158} ${97 + i * 9 - h * 0.5} 178 ${100 + i * 9 - h * 0.7}M${340 - m} ${97 + i * 9}H230Q202 ${97 + i * 9 - h * 0.5} 182 ${100 + i * 9 - h * 0.7}`} c={C.dark} w={1.2} o={0.6} />)}
                {k > 0.6 && <path d={`M173 ${88 - h * 0.76}L180 ${88 - h}L186 ${88 - h * 0.76}Z`} fill={C.paper} />}
                <A d="M36 150L100 150" c={C.paper} w={3} /><A d="M324 150L260 150" c={C.paper} w={3} />
                <T x={50} y={80} s={10.5}>continental</T><T x={310} y={80} s={10.5}>continental</T>
              </>
            )
          })()}
          {kind === 'conservative' && (
            <>
              <R x={10} y={4} w={340} h={99} f={C.leaf} r={0} /><R x={10} y={103} w={340} h={99} f={C.sand} r={0} />
              <L d={`M${150 + jump / 2} 4L${150 + jump / 2 + (quake ? 0 : stuck * 0.2)} 103`} c={C.ink} w={9} /><L d={`M${150 - jump / 2 - (quake ? 0 : stuck * 0.2)} 103L${150 - jump / 2} 202`} c={C.ink} w={9} />
              <L d="M10 103H350" c={C.red} w={quake ? 6 : 2.5} />
              {quake && [20, 36, 52].map((r) => <circle key={r} cx="150" cy="103" r={r} fill="none" stroke={C.red} strokeWidth="2.500" opacity={1 - r / 70} />)}
              <A d="M230 60L300 60" w={3.5} /><A d="M300 150L230 150" w={3.5} />
              <T x={26} y={24} a="start" s={11} b>seen from above</T><T x={344} y={97} a="end" s={10.5} b c={C.red}>fault line</T>
              <T x={165 + jump / 2} y={30} a="start" s={10.5}>a road built across it</T>
            </>
          )}
        </svg>
      </Svg>
      <Controls>
        <Slider label="Move the plates" value={t} set={setT} min={0} max={100} show={kind === 'conservative' ? (quake ? 'earthquake!' : 'stress building') : t === 0 ? 'start' : 'millions of years'} />
        <Choice label="Boundary" options={Object.entries(PLATES).map(([id, v]) => [id, v[0]])} value={kind} set={(v) => { setKind(v); setT(0) }} />
      </Controls>
      <Says>{says}</Says>
      <Note>{where}</Note>
    </>
  )
}

const EROSION = [
  [0, 'A headland', 'Hard rock sticks out into the sea, so waves bend round it and attack from both sides.'],
  [6, 'Crack', 'Hydraulic action forces air and water into a weak joint and widens it.'],
  [22, 'Cave', 'Abrasion joins in: waves throw pebbles at the back of the crack.'],
  [45, 'Arch', 'The cave breaks right through to the other side. Weathering attacks the roof from above.'],
  [62, 'Stack', 'The roof loses its support and falls. A pillar is left standing in the sea.'],
  [84, 'Stump', 'Waves undercut the stack until it topples. High tide covers what is left.'],
]
function Headland() {
  const [t, setT] = useState(0)
  const [, name, says] = EROSION.findLast((e) => t >= e[0])
  const w = t < 6 ? 0 : t < 45 ? 5 + ((t - 6) / 39) * 47 : Math.min(62, 52 + (t - 45) * 0.6)
  const h = t < 45 ? 18 + ((t - 6) / 39) * 48 : 66 + Math.min(16, t - 45)
  const fallen = t >= 62
  const right = 304 - (t > 62 ? (Math.min(t, 84) - 62) * 0.5 : 0)
  return (
    <>
      <Svg h={206} label={`${name}. ${says}`}>
        <svg x="10" y="4" width="340" height="198" viewBox="10 4 340 198">
          <R x={10} y={4} w={340} h={198} f={C.sky} r={0} />
          <path d={`M10 52H${fallen ? 206 : right}${fallen ? 'L200 176' : `L${right + 6} 176`}H10Z`} fill={C.rock} stroke={C.dark} strokeWidth="1.500" />
          {fallen && t < 84 && <path d={`M${268 + (t - 62) * 0.3} 53H${right}L${right + 5} 176H262Z`} fill={C.rock} stroke={C.dark} strokeWidth="1.500" />}
          {t >= 84 && <path d="M266 176L270 150L282 146L294 152L300 176Z" fill={C.rock} stroke={C.dark} strokeWidth="1.500" />}
          <path d={`M10 52H${fallen ? 206 : right}V60H10Z`} fill={C.green} />
          {fallen && t < 84 && <path d={`M${268 + (t - 62) * 0.3} 53H${right}V59H${268 + (t - 62) * 0.3}Z`} fill={C.green} />}
          {[84, 112, 138].map((y) => <L key={y} d={`M10 ${y}H${fallen ? 203 : right + 2}`} c={C.dark} w={1} o={0.35} />)}
          {t >= 6 && !fallen && <path d={`M${234 - w / 2} 172V${172 - h * 0.55}Q${234 - w / 2} ${172 - h} 234 ${172 - h}T${234 + w / 2} ${172 - h * 0.55}V172Z`} fill={t < 45 ? '#4a4034' : C.sky} />}
          {fallen && [[218, 168, 9], [234, 170, 7], [248, 167, 8]].map(([x, y, r]) => <O key={x} x={x} y={y} r={r} ry={r * 0.7} f={C.rock} c={C.dark} w={1} />)}
          <path d="M10 162q14-7 28 0t28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0V202H10Z" fill={C.water} opacity=".88" />
          <T x={340} y={28} a="end" b s={18} c={C.ink}>{name}</T>
        </svg>
      </Svg>
      <div className="mt-3"><Slider label="Let the sea work" value={t} set={setT} min={0} max={100} show={t === 0 ? 'today' : 'thousands of years'} /></div>
      <Says>{says}</Says>
    </>
  )
}

const CLIMATES = [
  ['Tropical rainforest', [26, 26, 26, 26, 26, 26, 27, 27, 28, 28, 27, 27], [260, 280, 310, 300, 250, 110, 85, 55, 80, 125, 180, 220], 'Hot all year with a tiny temperature range, and rain in every month.'],
  ['Savanna', [22, 22, 22, 21, 19, 17, 17, 19, 22, 24, 23, 22], [190, 175, 110, 40, 10, 3, 2, 2, 8, 40, 95, 180], 'Warm all year, but look at the rain: one wet season and one long dry season.'],
  ['Hot desert', [14, 17, 21, 27, 33, 35, 36, 36, 33, 28, 21, 16], [12, 8, 25, 28, 5, 0, 0, 0, 0, 1, 12, 15], 'Very little rain in any month, with fierce summers and cooler winters.'],
  ['Mediterranean', [10, 10, 12, 16, 21, 25, 28, 28, 24, 19, 15, 11], [50, 42, 40, 28, 18, 8, 5, 6, 15, 50, 60, 65], 'The dry season is the summer. Winters are mild and wet.'],
  ['Tundra', [-25, -26, -25, -17, -6, 2, 5, 4, 0, -8, -17, -23], [4, 4, 3, 4, 5, 8, 23, 27, 18, 12, 6, 4], 'Below freezing for most of the year, and dry because cold air holds little moisture.'],
]
function ClimateGraph() {
  const [order, setOrder] = useState(() => shuffled([0, 1, 2, 3, 4]))
  const [at, setAt] = useState(0)
  const [pick, setPick] = useState(null)
  const [right, setRight] = useState(0)
  if (at >= order.length) return <div><Score right={right} total={5} again={() => { setOrder(shuffled(order)); setAt(0); setRight(0) }} /></div>
  const [name, temp, rain, why] = CLIMATES[order[at]]
  const X = (i) => 44 + i * 23.5
  const R0 = (v) => 178 - v * 0.48
  const T0 = (v) => 112 - v * 2.3
  function choose(i) {
    if (pick !== null) return
    setPick(i)
    if (i === order[at]) setRight(right + 1)
  }
  return (
    <>
      <Svg h={206} label={`Climate graph. January ${temp[0]} degrees, July ${temp[6]} degrees. Total rain ${num(rain.reduce((a, b) => a + b))} millimetres`}>
        <L d="M36 14V178H324V14" />
        {rain.map((v, i) => <rect key={i} x={X(i) - 6} y={R0(v)} width="19" height={178 - R0(v)} fill={C.water} />)}
        <L d={`M36 ${T0(0)}H324`} c={C.red} w={1} dash="3 4" o={0.6} />
        <L d={`M${temp.map((v, i) => `${X(i) + 3.5} ${T0(v)}`).join('L')}`} c={C.red} w={3} />
        {[...'JFMAMJJASOND'].map((m, i) => <T key={i} x={X(i) + 3.5} y={194} s={11}>{m}</T>)}
        {[-20, 0, 20, 40].map((v) => <T key={v} x={32} y={T0(v) + 4} a="end" s={10} c={C.red}>{num(v)}</T>)}
        {[100, 200, 300].map((v) => <T key={v} x={328} y={R0(v) + 4} a="start" s={10} c={C.blue}>{String(v)}</T>)}
        <T x={40} y={10} a="start" s={10.5} b c={C.red}>°C</T><T x={320} y={10} a="end" s={10.5} b c={C.blue}>mm of rain</T>
      </Svg>
      <p className="mt-3 text-[15px] text-slate-600">{at + 1} of 5. Which climate is this?</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {CLIMATES.map(([n], i) => (
          <button key={n} type="button" onClick={() => choose(i)} aria-disabled={pick !== null}
            className={`rounded-md border px-3 py-2 text-sm font-medium transition active:translate-y-px ${pick === null ? 'border-slate-300 bg-white text-slate-800 hover:border-indigo-500' : i === order[at] ? 'pop border-emerald-500 bg-emerald-50 text-emerald-900' : i === pick ? 'shake border-rose-400 bg-rose-50 text-rose-800' : 'border-slate-200 bg-white text-slate-500'}`}>{n}</button>
        ))}
      </div>
      {pick !== null && (
        <div role="status">
          <p className="rise mt-3 text-[15px] leading-relaxed text-slate-700"><strong className="text-slate-900">{pick === order[at] ? 'Yes.' : `No, ${name.toLowerCase()}.`}</strong> {why}</p>
          <button type="button" className="mt-3 rounded-md border border-indigo-200 bg-white px-3 py-2 text-sm font-medium text-indigo-700 transition hover:border-indigo-500 active:translate-y-px" onClick={() => { setAt(at + 1); setPick(null) }}>{at < 4 ? 'Next graph' : 'See my score'}</button>
        </div>
      )}
      <Note>Rounded, typical figures for each climate.</Note>
    </>
  )
}

function Hdi() {
  const [life, setLife] = useState(65)
  const [mean, setMean] = useState(6)
  const [due, setDue] = useState(11)
  const [gni, setGni] = useState(6000)
  const parts = [
    ['Health', Math.min(1, (life - 20) / 65), C.green],
    ['Education', (mean / 15 + due / 18) / 2, C.blue],
    ['Income', Math.min(1, Math.log(gni / 100) / Math.log(750)), C.orange],
  ]
  const hdi = Math.cbrt(parts.reduce((p, x) => p * x[1], 1))
  const level = hdi >= 0.8 ? 'very high' : hdi >= 0.7 ? 'high' : hdi >= 0.55 ? 'medium' : 'low'
  const Y = (v) => 150 - v * 134
  return (
    <>
      <Svg h={174} label={`Human Development Index ${num(hdi, 3)}, ${level}`}>
        {parts.map(([name, v, c], i) => (
          <g key={name}>
            <R x={34 + i * 72} y={16} w={50} h={134} f="#ece7db" r={0} /><R x={34 + i * 72} y={Y(v)} w={50} h={150 - Y(v)} f={c} r={0} />
            <T x={59 + i * 72} y={166} b s={11}>{name}</T><T x={59 + i * 72} y={143} b s={11} c={v > 0.08 ? '#fff' : C.ink}>{num(v, 2)}</T>
          </g>
        ))}
        <L d={`M26 ${Y(hdi)}H252`} w={2} dash="6 4" />
        <T x={302} y={Math.max(30, Y(hdi)) - 2} b s={24} c={C.main}>{hdi.toFixed(3)}</T><T x={302} y={Math.max(30, Y(hdi)) + 15} s={11.5}>{level}</T>
      </Svg>
      <Controls>
        <Slider label="Life expectancy" value={life} set={setLife} min={50} max={85} show={`${life} years`} />
        <Slider label="Income per person" value={gni} set={setGni} min={1000} max={75000} step={1000} show={`$${num(gni)}`} />
        <Slider label="Schooling adults had" value={mean} set={setMean} min={1} max={15} show={`${mean} years`} />
        <Slider label="Schooling a child can expect" value={due} set={setDue} min={4} max={18} show={`${due} years`} />
      </Controls>
      <Says>Make income very high and leave the rest low. A rich country can still have a middling HDI, which is why it tells you more than income alone. Extra money also adds less and less as a country gets richer.</Says>
      <Note>This is the UN's method: each part is scored from 0 to 1, then multiplied and cube rooted.</Note>
    </>
  )
}

const ASKING = ['What was it like to be there?', 'What did the government want people to think?', 'How many were killed or wounded?']
const SOURCES = [
  ['A soldier\'s diary, 1916', [[3, 'He was there and wrote it for himself, so he had little reason to pretend. But he is one man in one place.'], [1, 'Only by accident, if he mentions what he was told before he joined up.'], [1, 'He could see his own section of trench and heard rumours about the rest.']]],
  ['A recruitment poster, 1914', [[0, 'It hides the reality on purpose. The designer may never have seen the front.'], [3, 'Its bias is exactly what makes it useful. It shows the message the government chose, and what it thought would work.'], [0, 'It would never mention them.']]],
  ['Official casualty records', [[1, 'Numbers cannot tell you about fear, noise or mud.'], [1, 'What was published, delayed or left out can be a clue.'], [3, 'Collected across the whole army. Still check who was counted, and how "missing" was recorded.']]],
  ['A historian\'s book, 2014', [[2, 'It brings many diaries and letters together, but second-hand and chosen by the author.'], [2, 'The historian can compare private government papers with the public message.'], [3, 'It can compare records from several countries and explain why the totals disagree.']]],
]
function Source() {
  const [q, setQ] = useState(0)
  const [s, setS] = useState(1)
  const [n, why] = SOURCES[s][1][q]
  return (
    <>
      <div className="grid gap-4">
        <Choice label="You are asking" options={ASKING.map((x, i) => [i, x])} value={q} set={setQ} />
        <Choice label="Your source" options={SOURCES.map((x, i) => [i, x[0]])} value={s} set={setS} />
      </div>
      <div className="mt-4 rounded-lg bg-indigo-50 px-4 py-4" aria-live="polite">
        <div className="flex items-center gap-3">
          <span className="flex gap-1" aria-hidden>{[1, 2, 3].map((i) => <span key={i} className={`h-3 w-10 rounded-sm transition-colors ${i <= n ? 'bg-indigo-600' : 'bg-indigo-200'}`} />)}</span>
          <strong className="font-serif text-lg font-semibold text-slate-900">{['No direct use', 'A little useful', 'Useful', 'Very useful'][n]}</strong>
        </div>
        <p className="mt-2 text-[15px] leading-relaxed text-slate-700">{why}</p>
      </div>
      <Says>Keep the source the same and change the question. A source is never just "useful" or "biased". It is useful for something.</Says>
    </>
  )
}

function Storm() {
  const [sea, setSea] = useState(28)
  const [far, setFar] = useState(15)
  const [land, setLand] = useState(false)
  const spins = far >= 5
  const fuel = land ? 0.18 : Math.max(0, Math.min(1, (sea - 25) / 6))
  const target = !spins ? 0.08 : fuel
  const power = useGlide(target, 1200)
  const [turn, setTurn] = useState(0)
  const button = useFrames((dt) => setTurn((x) => (x + dt * (15 + power * 130)) % 360))
  const wind = Math.round((30 + target * 250) / 5) * 5
  const storm = wind >= 119
  const size = 0.5 + power * 0.5
  const arm = Array.from({ length: 40 }, (_, i) => { const a = i * 0.13; const r = 12 + i * 2.15; return `${r * Math.cos(a)} ${r * Math.sin(a)}` }).join('L')
  return (
    <>
      <Svg h={206} label={`Storm seen from above, winds about ${wind} kilometres per hour`}>
        <svg x="10" y="4" width="340" height="198" viewBox="10 4 340 198">
          <R x={10} y={4} w={340} h={198} f={land ? C.leaf : sea >= 27 ? '#3f93bd' : C.water} r={0} />
          <g transform={`translate(180 103) scale(${size}) rotate(${-turn})`} opacity={0.35 + power * 0.6}>
            <circle r="52" fill="#fff" opacity=".55" />
            {[0, 72, 144, 216, 288].map((a) => <path key={a} d={`M${arm}`} transform={`rotate(${a})`} fill="none" stroke="#fff" strokeWidth={17} strokeLinecap="round" opacity=".8" />)}
            {power > 0.3 && <circle r={11} fill={land ? C.leaf : '#3f93bd'} />}
          </g>
        </svg>
      </Svg>
      {button}
      <Controls>
        <Slider label="Sea temperature" value={sea} set={setSea} min={22} max={31} step={0.5} show={`${num(sea, 1)} °C`} />
        <Slider label="Distance from the Equator" value={far} set={setFar} min={0} max={25} show={`${far}° north`} />
        <Choice label="Where is it?" options={[[false, 'Over the sea'], [true, 'Over land']]} value={land} set={setLand} />
      </Controls>
      <Facts items={[['Wind speed, roughly', `${wind} km/h`], ['It is', storm ? 'a tropical storm at full strength' : 'too weak']]} />
      <Says>
        {!spins ? 'Too close to the Equator. The Coriolis effect is too weak there to make the air spin.'
          : land ? 'Over land it loses its supply of warm, wet air, so it dies within a few days. The rain can still cause floods far inland.'
            : sea < 26.5 ? 'The sea is too cool. A storm needs water above about 26.5 °C to keep evaporating enough moisture.'
              : 'Warm water evaporates, rises and condenses. That releases heat, which pulls in more air. The storm is feeding itself.'}
      </Says>
      <Note>A simplified model. Winds higher up also have to be steady. Storms south of the Equator spin the other way.</Note>
    </>
  )
}

export const PLACES = { storm: Storm, plates: Plates, headland: Headland, climateGraph: ClimateGraph, hdi: Hdi, source: Source }
