/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react'
import { C, T, L, R, O, A, Svg } from '../kit'
import { Mini } from '../Interactive'
import { Slider, Controls, Choice, Facts, Says, Note, num, useFrames, useGlide } from './parts'

// Heating 1 kg of ice from -20 °C, in kilojoules, using real values for water.
const STEPS = [[42, -20, 0], [334, 0, 0], [420, 0, 100], [2260, 100, 100], [40, 100, 120]]
const ENDS = STEPS.map((_, i) => STEPS.slice(0, i + 1).reduce((a, s) => a + s[0], 0))
const HEAT = ENDS.at(-1)
const clamp = (v) => Math.min(1, Math.max(0, v))
function Heating() {
  const [q, setQ] = useState(0)
  const [t, setT] = useState(0)
  const button = useFrames((dt) => setT((x) => x + dt))
  const i = Math.max(0, ENDS.findIndex((e) => q <= e))
  const k = (q - (ENDS[i] - STEPS[i][0])) / STEPS[i][0]
  const temp = STEPS[i][1] + (STEPS[i][2] - STEPS[i][1]) * k
  const melted = clamp((q - ENDS[0]) / STEPS[1][0])
  const boiled = clamp((q - ENDS[2]) / STEPS[3][0])
  const X = (e) => 34 + (e / HEAT) * 186
  const Y = (c) => 142 - c * 1.05
  let e = 0
  const line = `M${X(0)} ${Y(-20)}${STEPS.map(([s, , to]) => `L${X((e += s))} ${Y(to)}`).join('')}`
  const N = 25
  const dots = Array.from({ length: N }, (_, j) => {
    const [liq, gas] = [clamp(melted * N - (N - 1 - j)), clamp(boiled * N - j)]
    const shake = 0.8 + (temp + 20) / 60
    const solid = [258 + (j % 5) * 17 + Math.sin(t * 17 + j * 2) * shake, 88 + Math.floor(j / 5) * 17 + Math.cos(t * 15 + j * 3) * shake]
    const liquid = [294 + Math.sin(t * (0.7 + (j % 5) * 0.13) + j * 2.4) * 44, 130 + Math.cos(t * (0.8 + (j % 4) * 0.17) + j * 1.7) * 27]
    const tri = (v) => Math.abs(((v % 2) + 2) % 2 - 1)
    const vapour = [248 + tri(t * (0.9 + (j % 6) * 0.14) + j * 0.61) * 92, 24 + tri(t * (0.8 + (j % 7) * 0.12) + j * 0.37) * 136]
    const mix = (a, b, w) => [a[0] + (b[0] - a[0]) * w, a[1] + (b[1] - a[1]) * w]
    return mix(mix(solid, liquid, liq), vapour, gas)
  })
  return (
    <>
      <Svg h={192} label={`${num(temp)} degrees after ${num(q)} kilojoules`}>
        <L d="M34 12V168H226" />
        <L d={line} c={C.mid} w={3} />
        <O x={X(q)} y={Y(temp)} r={6} f={C.red} />
        <L d={`M34 ${Y(0)}H226M34 ${Y(100)}H226`} c={C.line} dash="3 4" w={1} />
        <T x={30} y={Y(0) + 4} a="end" s={10.5}>0</T><T x={30} y={Y(100) + 4} a="end" s={10.5}>100</T>
        <T x={38} y={12} a="start" s={10.5} c={C.soft}>temperature, °C</T><T x={226} y={184} a="end" s={10.5} c={C.soft}>energy added</T>
        <R x={240} y={14} w={108} h={154} f={C.paper} c={C.ink} />
        {dots.map(([x, y], j) => <circle key={j} cx={x} cy={y} r="6" fill={C.main} />)}
      </Svg>
      {button}
      <div className="mt-1"><Slider label="Energy added to 1 kg of ice" value={q} set={setQ} min={0} max={HEAT} step={6} show={`${num(q)} kJ`} /></div>
      <Facts items={[['Temperature', `${num(temp)} °C`], ['State', ['solid', 'melting', 'liquid', 'boiling', 'gas'][i]], ['To melt it', '334 kJ'], ['To boil it', '2,260 kJ']]} />
      <Says>
        {i === 1 || i === 3 ? 'Energy is still going in, but the temperature has stopped rising. It is being used to overcome the forces between particles, not to speed them up.'
          : i === 0 ? 'Fixed places, vibrating. Heating makes them vibrate more. Drag slowly: something odd happens at 0 °C.'
            : i === 2 ? 'Still touching, but sliding past each other. Now the energy makes them move faster, so the temperature climbs.'
              : 'Far apart and fast. Look how much of the graph was spent boiling: that is why steam burns are so bad.'}
      </Says>
      <Note>The graph is to scale. The particles are not.</Note>
    </>
  )
}

const PLUS = { Na: ['Na', 1, 'Sodium'], Ca: ['Ca', 2, 'Calcium'], Al: ['Al', 3, 'Aluminium'] }
const MINUS = { F: ['F', 1, 'fluoride'], O: ['O', 2, 'oxide'] }
const sup = (n, s) => `${n > 1 ? { 2: '²', 3: '³' }[n] : ''}${s}`
const sub = (n) => (n > 1 ? String.fromCharCode(8320 + n) : '')
function Ions() {
  const [m, setM] = useState('Na')
  const [x, setX] = useState('O')
  const [n, setN] = useState([1, 1])
  const [a, b] = [PLUS[m], MINUS[x]]
  const charge = n[0] * a[1] - n[1] * b[1]
  const simple = Math.min(...n) === 1 || (n[0] !== n[1] && !(n[0] % 2 === 0 && n[1] % 2 === 0))
  const change = (i, d) => setN(n.map((v, j) => (j === i ? Math.min(4, Math.max(1, v + d)) : v)))
  const pick = (f) => (v) => { f(v); setN([1, 1]) }
  const row = (count, y, el, color, sign) => Array.from({ length: count }, (_, i) => {
    const cx = 180 - (count - 1) * 34 + i * 68
    return <g key={i} className="pop"><circle cx={cx} cy={y} r="29" fill={color} /><T x={cx} y={y + 6} b s={17} c="#fff">{`${el[0]}${sup(el[1], sign)}`}</T></g>
  })
  const step = 'flex h-10 w-10 items-center justify-center rounded-md border border-slate-300 bg-white text-lg leading-none text-slate-800 transition hover:border-indigo-500 active:translate-y-px'
  return (
    <>
      <Svg h={150} label={`${n[0]} ${a[2]} ions and ${n[1]} ${b[2]} ions. Total charge ${charge}`}>
        {row(n[0], 40, a, C.red, '⁺')}{row(n[1], 110, b, C.blue, '⁻')}
      </Svg>
      <Controls>
        <Choice label="Metal ion" options={Object.keys(PLUS).map((k) => [k, `${k}${sup(PLUS[k][1], '⁺')}`])} value={m} set={pick(setM)} />
        <Choice label="Non-metal ion" options={Object.keys(MINUS).map((k) => [k, `${k}${sup(MINUS[k][1], '⁻')}`])} value={x} set={pick(setX)} />
        {[a, b].map((el, i) => (
          <div key={i} className="flex items-center gap-2 text-[15px] text-slate-700">
            <button type="button" className={step} aria-label={`Fewer ${el[0]} ions`} onClick={() => change(i, -1)}>−</button>
            <button type="button" className={step} aria-label={`More ${el[0]} ions`} onClick={() => change(i, 1)}>+</button>
            <span className="ml-1">{n[i]} {el[0]} {n[i] === 1 ? 'ion' : 'ions'}</span>
          </div>
        ))}
      </Controls>
      <Facts items={[['Positive', `+${n[0] * a[1]}`], ['Negative', `−${n[1] * b[1]}`], ['Total charge', charge > 0 ? `+${charge}` : num(charge)], ['Formula', charge === 0 && simple ? `${a[0]}${sub(n[0])}${b[0]}${sub(n[1])}` : '?']]} />
      <Says>
        {charge !== 0 ? 'Add ions until the charges cancel out. A compound has no overall charge.'
          : simple ? <><strong>{a[2]} {b[2]}.</strong> Each {a[0]} atom gave away {a[1]} electron{a[1] > 1 ? 's' : ''}, and each {b[0]} atom took {b[1]}. In the solid, this ratio repeats millions of times in a giant lattice.</>
            : 'The charges cancel, but a formula uses the simplest ratio. Take some away.'}
      </Says>
    </>
  )
}

const CHAIN = ['meth', 'eth', 'prop', 'but', 'pent', 'hex', 'hept', 'oct']
const BOIL = { ane: [-162, -89, -42, -1, 36, 69, 98, 126], ene: [0, -104, -48, -6, 30, 63, 94, 121] }
function Alkane() {
  const [n, setN] = useState(3)
  const [ene, setEne] = useState(false)
  const kind = ene ? 'ene' : 'ane'
  const c = Math.max(n, ene ? 2 : 1)
  const gap = 38
  const x0 = 180 - ((c - 1) * gap) / 2
  const h = ene ? 2 * c : 2 * c + 2
  const name = `${CHAIN[c - 1]}${ene && c > 3 ? '-1-' : ''}${kind}`
  const boil = BOIL[kind][c - 1]
  const H = (x, y, fx, fy) => <g key={`${x},${y}`}><L d={`M${fx} ${fy}L${x} ${y}`} w={2} /><circle cx={x} cy={y} r="8.500" fill={C.paper} stroke={C.ink} strokeWidth="1.300" /><T x={x} y={y + 4} s={11}>H</T></g>
  return (
    <>
      <Svg h={134} label={`${name}, C${c}H${h}`}>
        {Array.from({ length: c }, (_, i) => {
          const x = x0 + i * gap
          const first = i === 0
          return (
            <g key={i}>
              {i < c - 1 && (ene && first ? <L d={`M${x} 62H${x + gap}M${x} 70H${x + gap}`} w={2.4} c={C.red} /> : <L d={`M${x} 66H${x + gap}`} w={2} />)}
              {H(x, 30, x, 66)}
              {!(ene && i === 1) || c === 2 ? H(x, 102, x, 66) : null}
              {first && !ene && H(x - 32, 66, x, 66)}
              {i === c - 1 && !(ene && c === 2) && H(x + 32, 66, x, 66)}
            </g>
          )
        })}
        {Array.from({ length: c }, (_, i) => <g key={i}><circle cx={x0 + i * gap} cy="66" r="12" fill={C.main} /><T x={x0 + i * gap} y={70.5} b s={12.5} c="#fff">C</T></g>)}
      </Svg>
      <Controls>
        <Slider label="Carbon atoms" value={c} set={setN} min={ene ? 2 : 1} max={8} />
        <Choice label="Family" options={[[false, 'Alkane'], [true, 'Alkene']]} value={ene} set={setEne} />
      </Controls>
      <Facts items={[['Name', name], ['Formula', `C${sub(c)}H${String(h).split('').map((d) => String.fromCharCode(8320 + Number(d))).join('')}`], ['Boils at', `${num(boil)} °C`], ['At 25 °C it is', boil < 25 ? 'a gas' : 'a liquid']]} />
      <Says>
        {ene ? <>General formula CₙH₂ₙ. The red double bond makes it <strong>unsaturated</strong>, so it turns orange bromine water colourless and can be made into polymers.</>
          : <>General formula CₙH₂ₙ₊₂. Longer chains attract each other more strongly, so they boil at a higher temperature. That is what separates them in crude oil.</>}
      </Says>
    </>
  )
}

const LOADS = [[300, 2], [450, 2], [500, 1.5], [400, 3]]
function Seesaw() {
  const [at, setAt] = useState(0)
  const [w, setW] = useState(300)
  const [d, setD] = useState(1)
  const [w1, d1] = LOADS[at]
  const [left, right] = [w1 * d1, w * d]
  const even = left === right
  const tilt = useGlide(even ? 0 : Math.max(-11, Math.min(11, (right - left) / 60 + Math.sign(right - left) * 3)), 450)
  const k = 46
  const box = (f) => 24 + f / 22
  return (
    <>
      <Svg h={186} label={`Left moment ${left}, right moment ${right} newton metres`}>
        <L d="M180 124L154 172H206Z" f={C.sand} c={C.dark} w={2} />
        <L d="M20 172H340" w={1.5} />
        <g transform={`rotate(${tilt} 180 122)`}>
          <R x={34} y={116} w={292} h={9} f={C.dark} r={3} />
          {[1, 2, 3].flatMap((m) => [-m, m]).map((m) => <T key={m} x={180 + m * k} y={138} s={10} c={C.soft}>{`${Math.abs(m)} m`}</T>)}
          <R x={180 - d1 * k - box(w1) / 2} y={116 - box(w1)} w={box(w1)} h={box(w1)} f={C.blue} />
          <T x={180 - d1 * k} y={120 - box(w1) / 2} b c="#fff" s={11}>{`${w1} N`}</T>
          <R x={180 + d * k - box(w) / 2} y={116 - box(w)} w={box(w)} h={box(w)} f={C.red} />
          <T x={180 + d * k} y={120 - box(w) / 2} b c="#fff" s={11}>{`${w} N`}</T>
        </g>
        <O x={180} y={121} r={4} f={C.ink} />
      </Svg>
      <Controls>
        <Slider label="Red weight" value={w} set={setW} min={100} max={600} step={50} show={`${w} N`} />
        <Slider label="Distance from the pivot" value={d} set={setD} min={0.5} max={3} step={0.5} show={`${num(d, 1)} m`} />
      </Controls>
      <Facts items={[['Blue moment', `${w1} × ${num(d1, 1)}`], ['', `= ${num(left)} N m`], ['Red moment', `${w} × ${num(d, 1)}`], [' ', `= ${num(right)} N m`]]} />
      <Says>{even ? <><strong>Balanced.</strong> The anticlockwise and clockwise moments are equal. There is more than one way to do it.</> : `The ${right > left ? 'red' : 'blue'} side has the bigger moment, so it goes down. Make the two equal.`}</Says>
      {even && <Mini className="mt-3" onClick={() => { setAt((at + 1) % LOADS.length); setW(300); setD(1) }}>Another one</Mini>}
    </>
  )
}

const GLASS = [[1.33, 'Water'], [1.5, 'Glass'], [2.42, 'Diamond']]
function Refract() {
  const [i, setI] = useState(40)
  const [n, setN] = useState(1.5)
  const [out, setOut] = useState(false)
  const rad = (d) => (d * Math.PI) / 180
  const s = out ? n * Math.sin(rad(i)) : Math.sin(rad(i)) / n
  const r = s < 1 ? (Math.asin(s) * 180) / Math.PI : null
  const crit = (Math.asin(1 / n) * 180) / Math.PI
  const at = (deg, len, sx, sy) => [180 + sx * len * Math.sin(rad(deg)), 112 + sy * len * Math.cos(rad(deg))]
  const [x1, y1] = at(i, 104, -1, -1)
  const [mx, my] = at(i, 52, -1, -1)
  const [x2, y2] = r === null ? at(i, 104, 1, -1) : at(r, 104, 1, 1)
  const [x3, y3] = at(i, 80, 1, -1)
  const medium = GLASS.find((g) => g[0] === n)[1].toLowerCase()
  return (
    <>
      <Svg h={226} label={r === null ? 'Total internal reflection' : `Ray bends from ${i} to ${num(r)} degrees`}>
        <R x={20} y={out ? 4 : 112} w={320} h={108} f={C.sky} r={0} />
        <L d="M20 112H340" w={2} /><L d="M180 6V218" dash="5 5" w={1.2} c={C.soft} />
        <T x={30} y={out ? 20 : 212} a="start" s={12} b>{medium}</T><T x={30} y={out ? 212 : 20} a="start" s={12} b>air</T>
        <T x={184} y={16} a="start" s={10.5} c={C.soft}>normal</T>
        {r !== null && i > 0 && <L d={`M180 112L${x3} ${y3}`} c={C.red} w={2} o={0.25} />}
        <L d={`M${x1} ${y1}L180 112`} c={C.red} w={3.5} /><A d={`M${x1} ${y1}L${mx} ${my}`} c={C.red} w={3} />
        <A d={`M180 112L${x2} ${y2}`} c={C.red} w={3.5} />
      </Svg>
      <Controls>
        <Slider label="Angle of incidence" value={i} set={setI} min={0} max={85} show={`${i}°`} />
        <Choice label="Direction" options={[[false, 'Going in'], [true, 'Coming out']]} value={out} set={setOut} />
        <Choice label="Material" options={GLASS} value={n} set={setN} />
      </Controls>
      <Facts items={[['Angle in', `${i}°`], ['Angle out', r === null ? 'none' : `${num(r)}°`], ['Refractive index', String(n)], ['Critical angle', `${num(crit)}°`]]} />
      <Says>
        {i === 0 ? 'Straight down the normal, so it slows down or speeds up but does not bend.'
          : r === null ? <><strong>Total internal reflection.</strong> Past the critical angle no light escapes. Optical fibres and the sparkle of a diamond both depend on this.</>
            : out ? `Leaving ${medium}, light speeds up and bends away from the normal. Keep raising the angle.`
              : `Entering ${medium}, light slows down and bends towards the normal. A higher refractive index bends it more.`}
      </Says>
      <Note>Angles are always measured from the normal, not from the surface.</Note>
    </>
  )
}

function Journey() {
  const [t1, setT1] = useState(8)
  const [v, setV] = useState(20)
  const [t2, setT2] = useState(15)
  const [t, setT] = useState(null)
  const end = t1 + t2 + 5
  const now = t ?? end
  const speed = (s) => (s < t1 ? (v * s) / t1 : s < t1 + t2 ? v : Math.max(0, v * (1 - (s - t1 - t2) / 5)))
  const gone = (s) => {
    const [a, b, c] = [Math.min(s, t1), Math.min(Math.max(s - t1, 0), t2), Math.min(Math.max(s - t1 - t2, 0), 5)]
    return (v * a * a) / (2 * t1) + v * b + v * c - (v * c * c) / 10
  }
  const button = useFrames((dt) => setT((x) => (x === null ? null : x + dt * 7 >= end ? null : x + dt * 7)), t !== null)
  const all = gone(end)
  const X = (s) => 40 + s * 5.6
  const Y = (s) => 156 - s * 4.4
  const pts = [[0, 0], [t1, v], [t1 + t2, v], [end, 0]].filter(([s]) => s < now).concat([[now, speed(now)]])
  const car = 34 + (gone(now) / all) * 268
  return (
    <>
      <Svg h={222} label={`Velocity-time graph. Distance ${num(all)} metres`}>
        <L d={`M${pts.map(([s, u]) => `${X(s)} ${Y(u)}`).join('L')}L${X(now)} 156L${X(0)} 156Z`} f={C.main} c="none" o={0.16} />
        <L d="M40 14V156H344" />
        <L d={`M${X(0)} ${Y(0)}L${X(t1)} ${Y(v)}L${X(t1 + t2)} ${Y(v)}L${X(end)} ${Y(0)}`} c={C.main} w={3} />
        <O x={X(now)} y={Y(speed(now))} r={6} f={C.red} />
        {[0, 10, 20, 30].map((s) => <T key={s} x={34} y={Y(s) + 4} a="end" s={10} c={C.soft}>{String(s)}</T>)}
        <T x={46} y={14} a="start" s={10.5} c={C.soft}>velocity, m/s</T><T x={344} y={171} a="end" s={10.5} c={C.soft}>time</T>
        <L d="M24 208H340" w={2} />
        <g transform={`translate(${car} 206)`}><path d="M-15 0V-8H-8L-3 -15H8L12 -8H17V0Z" fill={C.red} /><circle cx="-8" cy="0" r="4" fill={C.ink} /><circle cx="10" cy="0" r="4" fill={C.ink} /></g>
      </Svg>
      <div className="mt-3"><Mini onClick={() => setT(0)}>Drive it</Mini>{button}</div>
      <Controls>
        <Slider label="Time spent speeding up" value={t1} set={setT1} min={2} max={18} show={`${t1} s`} />
        <Slider label="Top speed" value={v} set={setV} min={5} max={30} show={`${v} m/s`} />
        <Slider label="Time at that speed" value={t2} set={setT2} min={0} max={30} show={`${t2} s`} />
      </Controls>
      <Facts items={[['Acceleration, v ÷ t', `${num(v / t1, 2)} m/s²`], ['Braking', `${num(-v / 5, 1)} m/s²`], ['Distance (area)', `${num(all)} m`], ['Total time', `${end} s`]]} />
      <Says>The gradient is the acceleration. The shaded area is the distance. A flat line here means steady speed, not stopped.</Says>
    </>
  )
}

function Resultant() {
  const [push, setPush] = useState(3000)
  const [drag, setDrag] = useState(1000)
  const [m, setM] = useState(1000)
  const f = push - drag
  const [p, d] = [useGlide(push, 250) / 44, useGlide(drag, 250) / 44]
  return (
    <>
      <Svg h={132} label={`Resultant force ${f} newtons on ${m} kilograms`}>
        <L d="M10 104H350" w={2} />
        <path d={`M132 98V78H150L162 58H196L212 78H230V98Z`} fill={C.main} /><circle cx="154" cy="98" r="9" fill={C.ink} /><circle cx="208" cy="98" r="9" fill={C.ink} />
        <T x={181} y={91} b c="#fff" s={11}>{`${num(m)} kg`}</T>
        {push > 0 && <A d={`M234 84L${238 + p} 84`} c={C.blue} w={5} />}
        {drag > 0 && <A d={`M128 84L${124 - d} 84`} c={C.red} w={5} />}
        <T x={236} y={66} a="start" b c={C.blue} s={12}>{`${num(push)} N`}</T><T x={126} y={66} a="end" b c={C.red} s={12}>{`${num(drag)} N`}</T>
        {f !== 0 && <A d={f > 0 ? 'M150 26L212 26' : 'M212 26L150 26'} w={3} />}
        <T x={181} y={44} s={11} b>{f === 0 ? 'balanced' : `resultant ${num(Math.abs(f))} N`}</T>
      </Svg>
      <Controls>
        <Slider label="Driving force" value={push} set={setPush} min={0} max={4000} step={200} show={`${num(push)} N`} />
        <Slider label="Friction and air resistance" value={drag} set={setDrag} min={0} max={4000} step={200} show={`${num(drag)} N`} />
        <Slider label="Mass" value={m} set={setM} min={500} max={2000} step={100} show={`${num(m)} kg`} />
      </Controls>
      <Facts items={[['Resultant force', `${num(f)} N`], ['Acceleration, F ÷ m', `${num(f / m, 2)} m/s²`]]} />
      <Says>{f === 0 ? 'Balanced forces do not mean stopped. If the car is already moving, it carries on at the same speed.' : f > 0 ? 'The car speeds up. As it gets faster, air resistance grows, until the forces balance at its top speed.' : 'The resultant points backwards. A moving car slows down. It does not start going backwards straight away.'}</Says>
    </>
  )
}

function Transformer() {
  const [np, setNp] = useState(400)
  const [ns, setNs] = useState(1200)
  const vs = (230 * ns) / np
  const coil = (x, n, c) => {
    const turns = Math.round(n / 100)
    return Array.from({ length: turns }, (_, i) => <L key={i} d={`M${x - 20} ${40 + ((i + 0.5) * 92) / turns}H${x + 20}`} c={c} w={Math.min(5, 60 / turns)} />)
  }
  return (
    <>
      <Svg h={176} label={`${np} turns in, ${ns} turns out: ${num(vs)} volts`}>
        <path d="M96 20H264V152H96ZM124 46V126H236V46Z" fill={C.grey} fillRule="evenodd" />
        {coil(110, np, C.blue)}{coil(250, ns, C.red)}
        <T x={78} y={84} a="end" b c={C.blue} s={14}>230 V</T><T x={78} y={100} a="end" s={11}>in</T>
        <T x={282} y={84} a="start" b c={C.red} s={14}>{`${num(vs)} V`}</T><T x={282} y={100} a="start" s={11}>out</T>
        <T x={180} y={90} s={11}>{'changing\nmagnetic field'}</T>
      </Svg>
      <Controls>
        <Slider label="Primary turns" value={np} set={setNp} min={200} max={2000} step={100} />
        <Slider label="Secondary turns" value={ns} set={setNs} min={200} max={2000} step={100} />
      </Controls>
      <Facts items={[['Turns ratio', `× ${num(ns / np, 2)}`], ['Voltage out', `${num(vs)} V`], ['Current for 460 W in', '2 A'], ['Current out', `${num(460 / vs, 2)} A`]]} />
      <Says>{ns > np ? 'Step-up: more voltage, less current. The National Grid does this because a smaller current wastes less energy heating the cables.' : ns < np ? 'Step-down: less voltage, more current. The charger for your phone does this.' : 'Same number of turns, so the voltage does not change.'}</Says>
      <Note>Assumes no energy is wasted. It only works with alternating current, because the magnetic field has to keep changing.</Note>
    </>
  )
}

export const MATTER = { heating: Heating, ions: Ions, alkane: Alkane, seesaw: Seesaw, refract: Refract, journey: Journey, resultant: Resultant, transformer: Transformer }
