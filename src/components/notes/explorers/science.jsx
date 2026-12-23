/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react'
import { C, T, L, R, O, A, Svg } from '../kit'
import { Mini } from '../Interactive'
import { Slider, Controls, Choice, Facts, Says, num, useFrames } from './parts'

function Ohm() {
  const [v, setV] = useState(6)
  const [r, setR] = useState(6)
  const i = v / r
  const p = v * i
  const glow = Math.min(1, Math.sqrt(p / 40))
  const [flow, setFlow] = useState(0)
  const button = useFrames((dt) => setFlow((x) => (x + dt * i * 22) % 18))
  return (
    <>
      <Svg h={170} label={`Circuit: ${v} volts, ${r} ohms, ${num(i, 2)} amps`}>
        <L d="M165 30H60V130H150M210 130H300V30H195" w={2} />
        <L d="M172 18V42" w={3} /><L d="M188 10V50" w={2} /><L d="M165 30H172M188 30H195" w={2} />
        <path d="M196 30H300V130H60V30H164" fill="none" stroke={C.red} strokeWidth="7" strokeLinecap="round" strokeDasharray="0 18" strokeDashoffset={-flow} />
        <T x={180} y={64} b s={12}>{`${v} V`}</T>
        <O x={180} y={130} r={18 + glow * 20} f={C.orange} o={0.1 + glow * 0.45} />
        <R x={150} y={120} w={60} h={20} f={C.paper} c={C.ink} r={0} />
        <T x={180} y={134} b s={11}>{`${r} Ω`}</T>
        <T x={48} y={84} a="end" b c={C.red} s={12}>{`${num(i, 2)} A`}</T>
      </Svg>
      {button}
      <Controls>
        <Slider label="Potential difference, V" value={v} set={setV} min={1} max={12} show={`${v} V`} />
        <Slider label="Resistance, R" value={r} set={setR} min={2} max={24} show={`${r} Ω`} />
      </Controls>
      <Facts items={[['Current, V ÷ R', `${num(i, 2)} A`], ['Power, V × I', `${num(p, 1)} W`], ['Charge per minute, I × t', `${num(i * 60)} C`], ['Energy per minute, P × t', `${num(p * 60)} J`]]} />
      <Says>Double the resistance and the current halves. Double the voltage and the current doubles, so the power goes up four times. The red dots show conventional current, from positive to negative.</Says>
    </>
  )
}

function Wave() {
  const [f, setF] = useState(2)
  const [a, setA] = useState(3)
  const lambda = 6 / f
  const [t, setT] = useState(0)
  const button = useFrames((dt) => setT((x) => x + dt * 1.2))
  const X = (m) => 20 + m * 26.6
  const pts = Array.from({ length: 241 }, (_, i) => i / 20).map((m) => `${X(m)} ${80 - a * 12 * Math.sin((2 * Math.PI * (m - t)) / lambda)}`)
  const [x1, x2] = [X(lambda / 4), X(lambda * 1.25)]
  return (
    <>
      <Svg h={172} label={`Wave with frequency ${f} hertz and wavelength ${num(lambda, 2)} metres`}>
        <L d="M20 80H340" c={C.soft} dash="4 4" w={1} />
        <L d={`M${pts.join('L')}`} c={C.main} w={2.6} />
        <L d={`M${x1} 142V12M${x2} 142V12`} c={C.red} w={1} dash="3 3" />
        <A d={`M${x1 + 1} 12L${x2 - 1} 12`} c={C.red} both />
        <T x={x2 + 6} y={16} a="start" b c={C.red} s={11}>{`λ = ${num(lambda, 2)} m`}</T>
        <L d="M20 150H340" w={1} />
        {[0, 3, 6, 9, 12].map((m) => <T key={m} x={X(m)} y={165} s={10} c={C.soft}>{`${m} m`}</T>)}
      </Svg>
      {button}
      <Controls>
        <Slider label="Frequency, f" value={f} set={setF} min={1} max={6} step={0.5} show={`${num(f, 1)} Hz`} />
        <Slider label="Amplitude" value={a} set={setA} min={1} max={5} show={`${a} cm`} />
      </Controls>
      <Facts items={[['Wavelength, λ', `${num(lambda, 2)} m`], ['Speed, f × λ', '6 m/s'], ['Time for one wave, 1 ÷ f', `${num(1 / f, 2)} s`], ['Amplitude', `${a} cm`]]} />
      <Says>The speed is set by the material, so it stays at 6 m/s here. Raising the frequency has to squash the wavelength. Amplitude changes neither. (Slowed down here so that you can see it.)</Says>
    </>
  )
}

const fresh = () => Array(100).fill(0)
function HalfLife() {
  const [atoms, setAtoms] = useState(fresh) // 0 = not decayed, otherwise the half-life in which it went
  const [n, setN] = useState(0)
  const left = atoms.filter((x) => !x).length
  function wait() {
    setAtoms(atoms.map((x) => x || (Math.random() < 0.5 ? n + 1 : 0)))
    setN(n + 1)
  }
  return (
    <>
      <Svg h={150} label={`${left} of 100 nuclei have not decayed`}>
        {atoms.map((x, i) => (
          <circle key={i} cx={32 + (i % 20) * 15.6} cy={22 + Math.floor(i / 20) * 26} r="6" fill={!x ? C.main : x === n ? C.orange : C.sand} />
        ))}
      </Svg>
      <div className="flex flex-wrap gap-2">
        <Mini onClick={wait} disabled={left === 0}>Wait one half-life</Mini>
        <Mini onClick={() => { setAtoms(fresh()); setN(0) }}>Start again</Mini>
      </div>
      <Facts items={[['Half-lives', String(n)], ['Still radioactive', String(left)], ['Average you would expect', num(100 / 2 ** n, 1)], ['If it were carbon-14', `${num(n * 5730)} years`]]} />
      <Says>{n === 0 ? 'Pick one dot and guess when it will decay. Then find out.' : left === 0 ? 'All gone. A real sample has billions of billions of nuclei, so it takes far longer to run out.' : 'Orange dots have just decayed. Nobody can say which will go next, but about half of them always do.'}</Says>
    </>
  )
}

const gasStart = () => Array.from({ length: 16 }, (_, i) => ({ x: ((0.3 + i * 0.7549) % 1) * 140 + 8, y: 30 + ((0.1 + i * 0.5698) % 1) * 96, dx: Math.cos(i * 2.4 + 0.5), dy: Math.sin(i * 2.4 + 0.5) }))
function Gas() {
  const [t, setT] = useState(20)
  const [v, setV] = useState(3)
  const [dots, setDots] = useState(gasStart)
  const p = 100 * ((t + 273) / 293) * (3 / v)
  const w = v * 56
  const speed = Math.sqrt((t + 273) / 293)
  const button = useFrames((dt) => setDots((all) => all.map((q) => {
    let { x, y, dx, dy } = q
    x += dx * speed * 95 * dt
    y += dy * speed * 95 * dt
    if (x < 5) { x = 5; dx = Math.abs(dx) }
    if (x > w - 5) { x = w - 5; dx = -Math.abs(dx) }
    if (y < 26) { y = 26; dy = Math.abs(dy) }
    if (y > 132) { y = 132; dy = -Math.abs(dy) }
    return { x, y, dx, dy }
  })))
  return (
    <>
      <Svg h={162} label={`Gas at ${t} degrees in ${v} litres. Pressure ${num(p)} kilopascals`}>
        <R x={24} y={20} w={w} h={118} f={C.pale} r={0} />
        <L d="M320 20H24V138H320" w={2.5} />
        <R x={24 + w} y={21} w={9} h={116} f={C.dark} r={0} />
        <L d={`M${33 + w} 79H345`} c={C.dark} w={5} />
        {dots.map(({ x, y, dx, dy }, i) => {
          const px = 24 + Math.min(x, w - 5)
          return (
            <g key={i}>
              <L d={`M${px} ${y}l${-dx * speed * 9} ${-dy * speed * 9}`} c={C.mid} w={2} />
              <O x={px} y={y} r={4} f={C.main} />
            </g>
          )
        })}
      </Svg>
      {button}
      <Controls>
        <Slider label="Temperature" value={t} set={setT} min={-50} max={300} step={10} show={`${num(t)} °C`} />
        <Slider label="Volume" value={v} set={setV} min={1} max={5} step={0.5} show={`${num(v, 1)} litres`} />
      </Controls>
      <Facts items={[['Pressure', `${num(p)} kPa`], ['Pressure × volume', num(p * v)], ['Average speed', `${num(speed, 2)} × speed at 20 °C`], ['Number of particles', 'the same']]} />
      <Says>Keep the temperature fixed and halve the volume: the pressure doubles, because particles hit the walls twice as often.</Says>
    </>
  )
}

function Ramp() {
  const [m, setM] = useState(2)
  const [h, setH] = useState(10)
  const total = m * 9.8 * 10
  const gpe = m * 9.8 * h
  const ke = total - gpe
  const bar = (e) => (e / 490) * 130
  const x = 40 + (10 - h) * 17
  const [time, setTime] = useState(null)
  const button = useFrames((dt) => {
    const next = Math.min(1, time + dt / 1.6)
    setH(10 * (1 - next * next))
    setTime(next < 1 ? next : null)
  }, time !== null)
  return (
    <>
      <Svg h={176} label={`Ball at ${num(h, 1)} metres. Potential energy ${num(gpe)} joules, kinetic energy ${num(ke)} joules`}>
        <L d="M40 22L210 152H40Z" f={C.sand} c={C.dark} />
        <O x={x + 5} y={22 + (10 - h) * 13 - 7} r={5 + m} f={C.main} />
        <R x={250} y={152 - bar(gpe)} w={34} h={bar(gpe)} f={C.blue} r={0} />
        <R x={300} y={152 - bar(ke)} w={34} h={bar(ke)} f={C.red} r={0} />
        <L d="M240 152H346" />
        <T x={267} y={168} b c={C.blue} s={11}>GPE</T><T x={317} y={168} b c={C.red} s={11}>KE</T>
      </Svg>
      <div className="mt-3"><Mini onClick={() => { setH(10); setTime(0) }}>Let it go from the top</Mini>{button}</div>
      <Controls>
        <Slider label="Height above the ground" value={h} set={(v) => { setTime(null); setH(v) }} min={0} max={10} step={0.1} show={`${num(h, 1)} m`} />
        <Slider label="Mass" value={m} set={setM} min={1} max={5} show={`${m} kg`} />
      </Controls>
      <Facts items={[['GPE, mgh', `${num(gpe)} J`], ['KE, ½mv²', `${num(ke)} J`], ['Total', `${num(total)} J`], ['Speed', `${num(Math.sqrt(2 * 9.8 * (10 - h)), 1)} m/s`]]} />
      <Says>Slide the ball down, then change the mass. The energies change but the speed does not, because m cancels in mgh = ½mv². This ignores friction and rolling.</Says>
    </>
  )
}

function Stopping() {
  const [kmh, setKmh] = useState(50)
  const [wet, setWet] = useState(false)
  const [slow, setSlow] = useState(false)
  const v = kmh / 3.6
  const think = v * (slow ? 1.3 : 0.67)
  const brake = (v * v) / (2 * 6.6) * (wet ? 2 : 1)
  const k = 320 / 215
  return (
    <>
      <Svg h={92} label={`Thinking distance ${num(think)} metres, braking distance ${num(brake)} metres`}>
        <R x={20} y={24} w={think * k} h={26} f={C.sun} r={0} />
        <R x={20 + think * k} y={24} w={brake * k} h={26} f={C.red} r={0} />
        <L d="M20 60H340" w={1} />
        {[0, 50, 100, 150, 200].map((d) => <T key={d} x={20 + d * k} y={76} s={10} c={C.soft}>{`${d} m`}</T>)}
        <T x={20} y={16} a="start" s={11}>yellow: thinking, red: braking</T>
      </Svg>
      <div className="mt-2"><Slider label="Speed" value={kmh} set={setKmh} min={20} max={120} step={10} show={`${kmh} km/h`} /></div>
      <Controls>
        <Choice label="Road" options={[[false, 'Dry'], [true, 'Wet']]} value={wet} set={setWet} />
        <Choice label="Driver" options={[[false, 'Alert'], [true, 'Tired or on a phone']]} value={slow} set={setSlow} />
      </Controls>
      <Facts items={[['Thinking', `${num(think)} m`], ['Braking', `${num(brake)} m`], ['Stopping', `${num(think + brake)} m`], ['Car lengths (4 m)', num((think + brake) / 4)]]} />
      <Says>Double the speed and thinking distance doubles, but braking distance goes up four times, because kinetic energy depends on v². These are typical estimates for a car.</Says>
    </>
  )
}

const ELEMENTS = [
  ['Hydrogen', 'H', 1, 'shares its electron, or loses it to form H⁺'], ['Helium', 'He', 4, 0], ['Lithium', 'Li', 7, 'loses 1 electron to form Li⁺'], ['Beryllium', 'Be', 9, 'loses 2 electrons'],
  ['Boron', 'B', 11, 'usually shares its 3 outer electrons'], ['Carbon', 'C', 12, 'shares 4 electrons in covalent bonds'], ['Nitrogen', 'N', 14, 'shares 3 electrons, or gains 3 to form N³⁻'], ['Oxygen', 'O', 16, 'shares 2 electrons, or gains 2 to form O²⁻'],
  ['Fluorine', 'F', 19, 'shares 1 electron, or gains 1 to form F⁻'], ['Neon', 'Ne', 20, 0], ['Sodium', 'Na', 23, 'loses 1 electron to form Na⁺'], ['Magnesium', 'Mg', 24, 'loses 2 electrons to form Mg²⁺'],
  ['Aluminium', 'Al', 27, 'loses 3 electrons to form Al³⁺'], ['Silicon', 'Si', 28, 'shares 4 electrons in covalent bonds'], ['Phosphorus', 'P', 31, 'shares electrons, or gains 3 to form P³⁻'], ['Sulfur', 'S', 32, 'shares electrons, or gains 2 to form S²⁻'],
  ['Chlorine', 'Cl', 35, 'shares 1 electron, or gains 1 to form Cl⁻'], ['Argon', 'Ar', 40, 0], ['Potassium', 'K', 39, 'loses 1 electron to form K⁺'], ['Calcium', 'Ca', 40, 'loses 2 electrons to form Ca²⁺'],
]
function Atom() {
  const [z, setZ] = useState(11)
  const [name, sym, mass, does] = ELEMENTS[z - 1]
  const shells = [Math.min(z, 2), Math.min(Math.max(z - 2, 0), 8), Math.min(Math.max(z - 10, 0), 8), Math.max(z - 18, 0)].filter(Boolean)
  const outer = shells.at(-1)
  return (
    <>
      <Svg h={222} label={`${name}: electrons arranged ${shells.join(', ')}`}>
        <O x={180} y={111} r={19} f={C.red} />
        <T x={180} y={116} b c="#fff" s={14}>{sym}</T>
        {shells.map((n, s) => {
          const r = 38 + s * 22
          return (
            <g key={s}>
              <circle cx="180" cy="111" r={r} fill="none" stroke={C.line} strokeWidth="1.5" />
              {Array.from({ length: n }, (_, i) => {
                const t = -Math.PI / 2 + (i * 2 * Math.PI) / n
                return <circle key={i} cx={180 + r * Math.cos(t)} cy={111 + r * Math.sin(t)} r="5" fill={s === shells.length - 1 ? C.main : C.mid} />
              })}
            </g>
          )
        })}
      </Svg>
      <div className="mt-3"><Slider label="Protons (atomic number)" value={z} set={setZ} min={1} max={20} show={`${z}: ${name}`} /></div>
      <Facts items={[['Electrons', shells.join(', ')], ['Outer electrons', String(outer)], ['Period (shells)', String(shells.length)], ['Neutrons', `${mass - z} in ${sym}-${mass}`]]} />
      <Says>{does ? `${name} usually ${does}.` : `${name} has a full outer shell, so it hardly reacts at all.`}</Says>
    </>
  )
}

function Rate() {
  const [t, setT] = useState(20)
  const [powder, setPowder] = useState(false)
  const [cat, setCat] = useState(false)
  const k0 = 0.012
  const k = k0 * 2 ** ((t - 20) / 10) * (powder ? 2.5 : 1) * (cat ? 3 : 1)
  const curve = (r) => `M${Array.from({ length: 121 }, (_, s) => `${40 + s * 2.5} ${180 - 150 * (1 - Math.exp(-r * s * 2))}`).join('L')}`
  return (
    <>
      <Svg h={208} label="Volume of gas against time, compared with the starting conditions">
        <L d="M40 14V180H345" />
        <L d="M40 30H340" c={C.soft} dash="4 4" w={1} />
        <L d={curve(k0)} c={C.soft} w={2} dash="6 5" />
        <L d={curve(k)} c={C.main} w={3} />
        <T x={340} y={24} a="end" s={10.5} c={C.soft}>all the gas it can make</T>
        <T x={340} y={197} a="end" c={C.soft}>time (240 s)</T>
        <text transform="translate(26 100) rotate(-90)" textAnchor="middle" fontSize="11" fill={C.soft}>gas made</text>
      </Svg>
      <div className="mt-3"><Slider label="Temperature" value={t} set={setT} min={20} max={60} step={5} show={`${t} °C`} /></div>
      <Controls>
        <Choice label="Solid" options={[[false, 'Lumps'], [true, 'Powder']]} value={powder} set={setPowder} />
        <Choice label="Catalyst" options={[[false, 'No'], [true, 'Yes']]} value={cat} set={setCat} />
      </Controls>
      <Says>{k === k0 ? 'The dashed line is the slow version. Change something and compare.' : `Starts about ${num(k / k0, 1)} times faster. The line is steeper but ends at the same height, because the amount of reactant has not changed.`}</Says>
      <p className="mt-1.5 text-sm text-slate-600">A simplified model. It uses the rule of thumb that rate roughly doubles for every 10 °C.</p>
    </>
  )
}

const PH = [['#d7261e', 'battery acid'], ['#e2411f', 'stomach acid'], ['#ec6a24', 'lemon juice'], ['#f18f2a', 'vinegar'], ['#f4b432', 'tomato juice'], ['#f2d03c', 'black coffee'], ['#c6cf3f', 'milk, roughly'], ['#6fb24a', 'pure water'], ['#3f9f6b', 'sea water'], ['#2e8f8f', 'baking soda in water'], ['#2f74b5', 'indigestion remedy'], ['#3a5bb0', 'ammonia solution'], ['#4b47a6', 'limewater'], ['#5a3a99', 'bleach'], ['#5b2a86', 'drain cleaner']]
function Ph() {
  const [ph, setPh] = useState(3)
  const x = 10 ** Math.abs(7 - ph)
  return (
    <>
      <Svg h={112} label={`pH ${ph}, for example ${PH[ph][1]}`}>
        {PH.map(([c], i) => <rect key={c} x={15 + i * 22} y={i === ph ? 20 : 34} width="22" height={i === ph ? 48 : 34} fill={c} />)}
        {PH.map((_, i) => <T key={i} x={26 + i * 22} y={84} s={11} b={i === ph}>{String(i)}</T>)}
        <T x={15} y={102} a="start" s={11} c={C.soft}>acidic</T><T x={180} y={102} s={11} c={C.soft}>neutral</T><T x={345} y={102} a="end" s={11} c={C.soft}>alkaline</T>
      </Svg>
      <div className="mt-3"><Slider label="pH" value={ph} set={setPh} min={0} max={14} show={`${ph}: ${PH[ph][1]}`} /></div>
      <Says>{ph === 7 ? 'Neutral: H⁺ and OH⁻ ions are balanced.' : `${num(x)} times ${ph < 7 ? 'more' : 'fewer'} H⁺ ions than pure water in the same volume. Each step on the scale is a factor of 10.`}</Says>
    </>
  )
}

// [formula, atoms in it], reactants then products.
const EQUATIONS = [
  { left: [['H₂', { H: 2 }], ['O₂', { O: 2 }]], right: [['H₂O', { H: 2, O: 1 }]], name: 'Burning hydrogen' },
  { left: [['N₂', { N: 2 }], ['H₂', { H: 2 }]], right: [['NH₃', { N: 1, H: 3 }]], name: 'Making ammonia' },
  { left: [['CH₄', { C: 1, H: 4 }], ['O₂', { O: 2 }]], right: [['CO₂', { C: 1, O: 2 }], ['H₂O', { H: 2, O: 1 }]], name: 'Burning methane' },
  { left: [['Al', { Al: 1 }], ['Cl₂', { Cl: 2 }]], right: [['AlCl₃', { Al: 1, Cl: 3 }]], name: 'Aluminium and chlorine' },
  { left: [['Fe', { Fe: 1 }], ['O₂', { O: 2 }]], right: [['Fe₂O₃', { Fe: 2, O: 3 }]], name: 'Iron and oxygen' },
]
const gcd = (a, b) => (b ? gcd(b, a % b) : a)
function Balance() {
  const [at, setAt] = useState(0)
  const eq = EQUATIONS[at]
  const parts = [...eq.left, ...eq.right]
  const [n, setN] = useState(parts.map(() => 1))
  const count = (from, to) => parts.slice(from, to).reduce((sum, [, atoms], i) => {
    for (const [el, k] of Object.entries(atoms)) sum[el] = (sum[el] ?? 0) + k * n[from + i]
    return sum
  }, {})
  const L1 = count(0, eq.left.length)
  const R1 = count(eq.left.length, parts.length)
  const balanced = Object.keys(L1).every((e) => L1[e] === R1[e])
  const simplest = n.reduce(gcd) === 1
  function go(i) {
    setAt(i)
    setN([...EQUATIONS[i].left, ...EQUATIONS[i].right].map(() => 1))
  }
  const change = (i, d) => setN(n.map((x, j) => (j === i ? Math.min(9, Math.max(1, x + d)) : x)))
  const step = 'flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 bg-white text-lg leading-none text-slate-800 hover:border-indigo-500'
  return (
    <>
      <p className="text-sm text-slate-600">{eq.name}</p>
      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-4">
        {parts.map(([f], i) => (
          <div key={f} className="flex items-center gap-3">
            {i > 0 && <span className="text-xl text-slate-500">{i === eq.left.length ? '→' : '+'}</span>}
            <div className="text-center">
              <div className="text-xl font-semibold tabular-nums text-slate-900"><span className="text-indigo-700">{n[i] > 1 ? n[i] : ''}</span>{f}</div>
              <div className="mt-1.5 flex gap-1">
                <button type="button" className={step} aria-label={`Fewer ${f}`} onClick={() => change(i, -1)}>−</button>
                <button type="button" className={step} aria-label={`More ${f}`} onClick={() => change(i, 1)}>+</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <table className="mt-4 text-left text-[15px] tabular-nums">
        <thead><tr className="text-sm text-slate-600"><th className="pr-8 font-normal">Atoms</th><th className="pr-8 font-normal">Left</th><th className="font-normal">Right</th></tr></thead>
        <tbody>
          {Object.keys(L1).map((e) => (
            <tr key={e} className={L1[e] === R1[e] ? 'text-emerald-800' : 'text-rose-700'}>
              <td className="pr-8 font-semibold">{e}</td><td className="pr-8">{L1[e]}</td><td>{R1[e]}{L1[e] === R1[e] ? ', equal' : ''}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Says>{balanced ? (simplest ? 'Balanced. You only changed the big numbers in front, never the small ones inside a formula.' : 'Balanced, but every number can be divided. Find the simplest version.') : 'Change the big numbers until every row matches.'}</Says>
      {balanced && simplest && <Mini className="mt-3" onClick={() => go((at + 1) % EQUATIONS.length)}>{at + 1 < EQUATIONS.length ? 'A harder one' : 'Back to the first'}</Mini>}
    </>
  )
}

function Enzyme() {
  const [t, setT] = useState(25)
  const [ph, setPh] = useState(7)
  const [best, setBest] = useState(7)
  const heat = (x) => (x <= 37 ? 2 ** ((x - 37) / 10) : Math.max(0, 1 - ((x - 37) / 23) ** 2))
  const acid = Math.exp(-(((ph - best) / 1.9) ** 2))
  const X = (x) => 40 + x * 3.75
  const Y = (r) => 176 - r * 150
  const rate = heat(t) * acid
  return (
    <>
      <Svg h={206} label={`Enzyme rate ${num(rate * 100)} percent of its best`}>
        <L d="M40 14V176H345" />
        <L d={`M${Array.from({ length: 81 }, (_, x) => `${X(x)} ${Y(heat(x))}`).join('L')}`} c={C.line} w={2} dash="5 5" />
        <L d={`M${Array.from({ length: 81 }, (_, x) => `${X(x)} ${Y(heat(x) * acid)}`).join('L')}`} c={C.main} w={3} />
        <O x={X(t)} y={Y(rate)} r={6} f={C.red} />
        {[0, 20, 40, 60, 80].map((x) => <T key={x} x={X(x)} y={192} s={10} c={C.soft}>{`${x} °C`}</T>)}
        <text transform="translate(26 95) rotate(-90)" textAnchor="middle" fontSize="11" fill={C.soft}>rate</text>
      </Svg>
      <Controls>
        <Slider label="Temperature" value={t} set={setT} min={0} max={80} show={`${t} °C`} />
        <Slider label="pH" value={ph} set={setPh} min={1} max={14} step={0.5} show={num(ph, 1)} />
        <Choice label="Enzyme" options={[[7, 'Amylase (mouth)'], [2, 'Pepsin (stomach)']]} value={best} set={setBest} />
      </Controls>
      <Says>
        <strong>{num(rate * 100)}% of its best rate.</strong>{' '}
        {t >= 60 ? 'Fully denatured. Cooling it down will not bring it back.'
          : t > 42 ? 'Too hot. More and more active sites are losing their shape.'
            : acid < 0.35 ? 'Wrong pH. The active site has changed shape, so the substrate does not fit well.'
              : t < 32 ? 'Below its best, but not denatured. Molecules move more slowly, so there are fewer successful collisions.'
                : 'Close to its best: warm enough for lots of collisions, and the active site keeps its shape.'}
      </Says>
      <p className="mt-1.5 text-sm text-slate-600">A sketch of the usual pattern, not data from an experiment.</p>
    </>
  )
}

function Punnett() {
  const [p1, setP1] = useState('Tt')
  const [p2, setP2] = useState('Tt')
  const kids = [...p1].flatMap((a) => [...p2].map((b) => [a, b].sort().join('')))
  const tall = kids.filter((k) => k.includes('T')).length
  const opts = [['TT', 'TT'], ['Tt', 'Tt'], ['tt', 'tt']]
  return (
    <>
      <Svg h={186} label={`Offspring: ${kids.join(', ')}`}>
        {[...p2].map((a, i) => <T key={i} x={150 + i * 80} y={24} b s={16} c={C.blue}>{a}</T>)}
        {[...p1].map((a, i) => <T key={i} x={88} y={72 + i * 72} b s={16} c={C.red}>{a}</T>)}
        {kids.map((k, i) => {
          const [x, y] = [112 + (i % 2) * 80, 34 + Math.floor(i / 2) * 72]
          return (
            <g key={i}>
              <R x={x} y={y} w={76} h={68} f={k.includes('T') ? C.leaf : C.sand} />
              <T x={x + 38} y={y + 33} b s={17}>{k}</T>
              <T x={x + 38} y={y + 52} s={11}>{k.includes('T') ? 'tall' : 'short'}</T>
            </g>
          )
        })}
      </Svg>
      <Controls>
        <Choice label="Parent 1 (red)" options={opts} value={p1} set={setP1} />
        <Choice label="Parent 2 (blue)" options={opts} value={p2} set={setP2} />
      </Controls>
      <Says>
        <strong>{tall === 4 ? 'All tall.' : tall === 0 ? 'All short.' : tall === 3 ? '3 tall to 1 short, a 25% chance of short.' : '1 to 1, a 50% chance of each.'}</strong>{' '}
        {tall === 3 ? 'Two tall parents can have a short plant, because each carries a hidden t.' : 'Pea plants: T (tall) is dominant, t (short) is recessive.'} These are chances for each seed, not a promise about four seeds.
      </Says>
    </>
  )
}

function Limiting() {
  const [light, setLight] = useState(30)
  const [co2, setCo2] = useState(0.04)
  const [t, setT] = useState(20)
  const f = [
    ['Light', Math.min(1, light / 70)],
    ['CO₂', Math.min(1, co2 / 0.1)],
    ['Temperature', t <= 30 ? Math.max(0.04, t / 30) : t <= 35 ? 1 : Math.max(0, 1 - (t - 35) / 12)],
  ]
  const rate = Math.min(...f.map((x) => x[1]))
  const low = f.filter((x) => x[1] - rate < 0.005).map((x) => x[0])
  return (
    <>
      <Svg h={176} label={`Rate ${num(rate * 100)} percent, limited by ${low.join(' and ')}`}>
        {f.map(([name, v], i) => (
          <g key={name}>
            <R x={50 + i * 95} y={22} w={64} h={124} f="#f3eee2" r={0} />
            <R x={50 + i * 95} y={146 - v * 124} w={64} h={v * 124} f={low.includes(name) && rate < 1 ? C.red : C.leaf} r={0} />
            <T x={82 + i * 95} y={163} s={11.5} b>{name}</T>
          </g>
        ))}
        <L d={`M36 ${146 - rate * 124}H326`} w={2} dash="6 4" />
        <T x={326} y={14} a="end" s={10.5} c={C.soft}>dashed line: rate of photosynthesis</T>
      </Svg>
      <Controls>
        <Slider label="Light intensity" value={light} set={setLight} min={0} max={100} show={`${light}%`} />
        <Slider label="Carbon dioxide" value={co2} set={setCo2} min={0} max={0.15} step={0.01} show={`${num(co2, 2)}%`} />
        <Slider label="Temperature" value={t} set={setT} min={0} max={47} show={`${t} °C`} />
      </Controls>
      <Says>{rate >= 1 ? 'Nothing is limiting it now. This is as fast as the plant can go.' : <><strong>Limited by {low.join(' and ').toLowerCase().replace('co₂', 'CO₂')}.</strong> Raising anything else makes no difference until you fix this.</>}</Says>
      <p className="mt-1.5 text-sm text-slate-600">Simplified: the exact numbers depend on the plant. Normal air is about 0.04% CO₂.</p>
    </>
  )
}

export const SCIENCE = { ohm: Ohm, wave: Wave, halfLife: HalfLife, gas: Gas, ramp: Ramp, stopping: Stopping, atom: Atom, rate: Rate, ph: Ph, balance: Balance, enzyme: Enzyme, punnett: Punnett, limiting: Limiting }
