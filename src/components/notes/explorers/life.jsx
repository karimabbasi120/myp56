/* eslint-disable react-refresh/only-export-components */
import { useEffect, useRef, useState } from 'react'
import { C, T, L, R, O, A, Svg } from '../kit'
import { Mini } from '../Interactive'
import { Slider, Controls, Choice, Facts, Says, Note, num, useGlide } from './parts'

const spread = (n, f) => Array.from({ length: n }, (_, i) => f((i * 0.618 + 0.1) % 1, (i * 0.381 * 1.9 + 0.35) % 1, i))

function Osmosis() {
  const [out, setOut] = useState(5)
  const [plant, setPlant] = useState(false)
  const d = out - 5
  const size = useGlide(1 - d * 0.055, 500)
  const burst = !plant && d <= -4
  const arrow = 1.6 + Math.abs(d) * 0.6
  const says = plant
    ? d < 0 ? 'Water moves in. The cell pushes against its wall and becomes turgid (firm). The wall stops it bursting, and this is what holds a plant upright.'
      : d > 0 ? `Water moves out, so the cell goes ${d > 2 ? 'plasmolysed: the membrane pulls away from the wall' : 'flaccid (soft)'}. A whole plant would wilt.`
        : 'Water still crosses in both directions, but at the same rate. There is no net movement.'
    : burst ? 'So much water moves in that the cell bursts. It has no cell wall to hold it.'
      : d < 0 ? 'Water moves in, because there is more water outside than inside. The cell swells.'
        : d > 0 ? 'Water moves out to where there is less of it. The cell shrinks and wrinkles.'
          : 'Water still crosses in both directions, but at the same rate. There is no net movement.'
  return (
    <>
      <Svg h={210} label={`${plant ? 'Plant' : 'Animal'} cell. ${says}`}>
        <R x={10} y={6} w={340} h={198} f={C.sky} r={6} />
        {spread(out * 5, (x, y, i) => {
          const px = 18 + x * 324
          const inside = Math.abs(px - 180) < 98
          return <circle key={i} cx={inside ? (px < 180 ? 22 + x * 60 : 285 + x * 60) : px} cy={16 + y * 178} r="4.500" fill={C.orange} />
        })}
        {plant ? (
          <>
            <rect x="104" y="34" width="152" height="142" rx="8" fill={C.paper} stroke={C.green} strokeWidth="8" />
            <rect x={180 - 70 * Math.min(1.02, size)} y={105 - 65 * Math.min(1.02, size)} width={140 * Math.min(1.02, size)} height={130 * Math.min(1.02, size)} rx={10 + Math.max(0, d) * 6} fill="#dcefc9" stroke={C.red} strokeWidth="2" />
          </>
        ) : (
          <ellipse cx="180" cy="105" rx={64 * size} ry={60 * size} fill="#fbe3d6" stroke={C.red} strokeWidth="3" strokeDasharray={burst ? '16 12' : undefined} />
        )}
        {spread(14, (x, y, i) => {
          const t = i * 2.4
          const r = Math.sqrt((i + 0.5) / 14) * 42 * Math.min(1, size)
          return <circle key={i} cx={180 + r * Math.cos(t)} cy={105 + r * Math.sin(t)} r="4.500" fill={C.orange} />
        })}
        {d !== 0 && [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([x, y]) => {
          const [near, far] = [44, 94]
          const [a, b] = d < 0 ? [far, near] : [near, far]
          return <A key={`${x}${y}`} d={`M${180 + x * a} ${105 + y * a * 0.92}L${180 + x * b} ${105 + y * b * 0.92}`} c={C.blue} w={arrow} />
        })}
      </Svg>
      <Controls>
        <Slider label="Sugar outside the cell" value={out} set={setOut} min={0} max={10} show={d === 0 ? 'same as inside' : d < 0 ? 'less than inside' : 'more than inside'} />
        <Choice label="Cell" options={[[false, 'Animal'], [true, 'Plant']]} value={plant} set={setPlant} />
      </Controls>
      <Says>{says}</Says>
      <Note>Orange dots are sugar. Blue arrows show the net movement of water.</Note>
    </>
  )
}

// The loop as corner points, and how far along it each stop is.
const LOOP = [[180, 226], [66, 226], [66, 104], [152, 104], [152, 148], [112, 148], [112, 26], [180, 26], [294, 26], [294, 104], [208, 104], [208, 148], [248, 148], [248, 226], [180, 226]]
const LENGTHS = LOOP.slice(1).map(([x, y], i) => Math.hypot(x - LOOP[i][0], y - LOOP[i][1]))
const TOTAL = LENGTHS.reduce((a, b) => a + b, 0)
const along = (d) => {
  let left = ((d % TOTAL) + TOTAL) % TOTAL
  for (let i = 0; i < LENGTHS.length; i++) {
    if (left <= LENGTHS[i]) {
      const k = left / LENGTHS[i]
      return [LOOP[i][0] + (LOOP[i + 1][0] - LOOP[i][0]) * k, LOOP[i][1] + (LOOP[i + 1][1] - LOOP[i][1]) * k]
    }
    left -= LENGTHS[i]
  }
  return LOOP[0]
}
const upTo = (corner) => LENGTHS.slice(0, corner).reduce((a, b) => a + b, 0)
const STOPS = [
  ['The body', 0, 'Cells take oxygen and glucose out of the blood and put carbon dioxide in.'],
  ['Vena cava', upTo(1) + 70, 'The main vein back to the heart. The pressure is low now, so veins have valves to stop blood slipping backwards.'],
  ['Right atrium', upTo(3), 'Collects blood that is low in oxygen, then squeezes it down through a valve.'],
  ['Right ventricle', upTo(4), 'Its wall is thinner than the one on the left, because the lungs are close by.'],
  ['Pulmonary artery', upTo(5) + 74, 'The odd one out. It is an artery, because it leaves the heart, but it carries blood low in oxygen.'],
  ['The lungs', upTo(7), 'Carbon dioxide leaves the blood and oxygen enters it, by diffusion in the alveoli.'],
  ['Pulmonary vein', upTo(8) + 40, 'The other odd one out: a vein full of oxygen.'],
  ['Left atrium', upTo(10), 'Collects blood that is rich in oxygen.'],
  ['Left ventricle', upTo(11), 'The thickest wall in the heart. It has to push blood round the whole body.'],
  ['Aorta', upTo(12) + 50, 'The biggest artery, carrying blood at high pressure. Next stop: the body again.'],
]
function Blood() {
  const [n, setN] = useState(0)
  const at = n % STOPS.length
  const place = useGlide(Math.floor(n / STOPS.length) * TOTAL + STOPS[at][1], 900)
  const [x, y] = along(place)
  const rich = (((place % TOTAL) + TOTAL) % TOTAL) >= upTo(7) - 1
  const line = (from, to) => `M${LOOP.slice(from, to + 1).map((p) => p.join(' ')).join('L')}`
  return (
    <>
      <Svg h={252} label={`Blood is now at: ${STOPS[at][0]}`}>
        <R x={128} y={78} w={104} h={96} f="#f6d9d6" c={C.line} r={14} />
        <L d="M180 82V170" w={5} c={C.pink} />
        <L d={line(0, 4)} c={C.blue} w={9} o={0.45} /><L d={line(4, 7)} c={C.paper} w={14} /><L d={line(4, 7)} c={C.blue} w={9} o={0.45} />
        <L d={line(7, 14)} c={C.red} w={9} o={0.45} />
        <R x={134} y={10} w={92} h={32} f={C.pink} /><T x={158} y={31} b s={13}>lungs</T>
        <R x={134} y={210} w={92} h={32} f={C.sand} /><T x={158} y={231} b s={13}>body</T>
        <T x={180} y={70} s={11} b halo>heart</T>
        <O x={x} y={y} r={11} f={rich ? C.red : C.blue} c={C.paper} w={3} />
      </Svg>
      <Says><strong>{STOPS[at][0]}.</strong> {STOPS[at][2]}</Says>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <Mini onClick={() => setN(n + 1)}>Where does it go next?</Mini>
        <span className="text-sm text-slate-600">{n < STOPS.length ? 'Say the answer before you tap.' : 'One full loop passes through the heart twice. That is a double circulation.'}</span>
      </div>
    </>
  )
}

const first = (t) => (t < 7 ? 0 : 27 * ((t - 7) / 7) * Math.exp(1 - (t - 7) / 7))
const second = (t) => {
  const x = (t - 41) / 4
  return x < 0 ? 0 : x < 1 ? 92 * x * Math.exp(1 - x) : 92 * Math.exp(-(x - 1) * 0.12)
}
const bump = (t, mid, wide, high) => high * Math.exp(-(((t - mid) / wide) ** 2))
function Immune() {
  const [day, setDay] = useState(0)
  const [vaccine, setVaccine] = useState(false)
  const X = (t) => 36 + t * 5
  const Y = (v) => 176 - v * 1.55
  const germs = (t) => (vaccine ? 0 : bump(t, 11, 4, 62)) + bump(t, 42, 1.4, 11)
  const bodies = (t) => first(t) + second(t)
  const path = (f) => `M${Array.from({ length: day * 2 + 1 }, (_, i) => `${X(i / 2)} ${Y(f(i / 2))}`).join('L')}`
  const says = day < 2 ? 'Drag through the days and watch what the body does.'
    : day < 8 ? (vaccine ? 'The vaccine puts in harmless antigens. No illness, but white blood cells have started looking for a match.' : 'The pathogen is multiplying. White blood cells are still looking for an antibody that fits.')
      : day < 18 ? (vaccine ? 'The right antibody is found and copied, slowly, with nothing to fight.' : 'You feel ill while the antibodies build up. This first response is slow.')
        : day < 40 ? 'Antibody levels fall, but memory cells stay behind.'
          : day < 43 ? 'The real pathogen arrives. This time memory cells recognise it at once.'
            : 'Many more antibodies, much sooner. The pathogen is destroyed before you feel ill. That is immunity.'
  return (
    <>
      <Svg h={204} label={`Day ${day}. ${says}`}>
        <L d="M36 12V176H342" />
        <L d={`M${X(2)} 176V26`} dash="3 4" w={1} c={C.soft} /><T x={X(2) + 4} y={22} a="start" s={10.5} c={C.soft}>{vaccine ? 'vaccine' : 'first infection'}</T>
        <L d={`M${X(40)} 176V26`} dash="3 4" w={1} c={C.soft} /><T x={X(40) - 4} y={22} a="end" s={10.5} c={C.soft}>same pathogen again</T>
        <L d={path(germs)} c={C.red} w={2.6} /><L d={path(bodies)} c={C.main} w={3} />
        <O x={X(day)} y={Y(bodies(day))} r={5} f={C.main} />
        <T x={44} y={44} a="start" b c={C.main} s={11.5}>antibodies</T><T x={44} y={60} a="start" b c={C.red} s={11.5}>pathogens</T>
        <T x={342} y={194} a="end" c={C.soft}>60 days</T>
      </Svg>
      <Controls>
        <Slider label="Day" value={day} set={setDay} min={0} max={60} />
        <Choice label="First contact" options={[[false, 'The disease'], [true, 'A vaccine']]} value={vaccine} set={setVaccine} />
      </Controls>
      <Says>{says}</Says>
      <Note>The shape is typical. Real timings depend on the disease.</Note>
    </>
  )
}

const colony = () => Array.from({ length: 100 }, (_, i) => (i % 37 === 11 ? 'r' : 'n'))
function Superbug() {
  const [bugs, setBugs] = useState(colony)
  const [courses, setCourses] = useState(0)
  const alive = bugs.filter(Boolean)
  const tough = alive.filter((b) => b === 'r').length
  const full = alive.length === bugs.length
  function treat() {
    setBugs(bugs.map((b) => (b === 'n' && Math.random() > 0.12 ? null : b)))
    setCourses(courses + 1)
  }
  const grow = () => setBugs(bugs.map((b) => b ?? alive[Math.floor(Math.random() * alive.length)]))
  const share = Math.round((tough / alive.length) * 100)
  return (
    <>
      <Svg h={150} label={`${alive.length} bacteria, ${share} percent resistant`}>
        {bugs.map((b, i) => (
          <rect key={i} x={24 + (i % 20) * 15.8} y={18 + Math.floor(i / 20) * 24} width="12" height="17" rx="6" transform={`rotate(${((i * 47) % 60) - 30} ${30 + (i % 20) * 15.8} ${26 + Math.floor(i / 20) * 24})`}
            fill={b === 'r' ? C.red : b === 'n' ? C.mid : '#ece7db'} />
        ))}
      </Svg>
      <div className="flex flex-wrap gap-2 pt-3">
        <Mini onClick={treat} disabled={!full}>Give an antibiotic</Mini>
        <Mini onClick={grow} disabled={full}>Let the survivors multiply</Mini>
        <Mini onClick={() => { setBugs(colony()); setCourses(0) }}>Start again</Mini>
      </div>
      <Facts items={[['Alive', String(alive.length)], ['Resistant (red)', String(tough)], ['Share resistant', `${share}%`], ['Treatments', String(courses)]]} />
      <Says>
        {courses === 0 ? 'A few bacteria already have a mutation that makes them resistant. Predict what one treatment will do to the colony.'
          : !full ? 'Most ordinary bacteria died. The antibiotic did not make any of them resistant. It removed their competition.'
            : share > 90 ? 'Now the antibiotic does almost nothing. This is natural selection, and it is why antibiotics should only be used when they are needed.'
              : 'The survivors passed on their genes, so a bigger share is now resistant. Treat them again.'}
      </Says>
    </>
  )
}

function Reaction() {
  const [phase, setPhase] = useState('ready')
  const [times, setTimes] = useState([])
  const start = useRef(0)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  function tap(e) {
    if (phase === 'wait') {
      clearTimeout(timer.current)
      setPhase('early')
    } else if (phase === 'go') {
      setTimes([...times, (e.timeStamp - start.current) / 1000].slice(-5))
      setPhase('done')
    } else {
      setPhase('wait')
      timer.current = setTimeout(() => {
        setPhase('go')
        start.current = performance.now()
        requestAnimationFrame((t) => { start.current = t })
      }, 1500 + Math.random() * 2500)
    }
  }
  const last = times.at(-1)
  const mean = times.length ? times.reduce((a, b) => a + b, 0) / times.length : 0
  const text = { ready: 'Tap to start', wait: 'Wait for the colour...', go: 'Tap!', early: 'Too early. Tap to try again', done: `${num((last ?? 0) * 1000)} ms. Tap for another go` }[phase]
  return (
    <>
      <div>
        <button type="button" onPointerDown={tap} onKeyDown={(e) => !e.repeat && (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), tap(e))}
          className={`flex h-44 w-full touch-manipulation select-none items-center justify-center rounded-lg px-4 text-center font-serif text-2xl font-semibold ${phase === 'go' ? 'bg-highlight text-slate-900' : phase === 'wait' ? 'bg-slate-800 text-white' : 'bg-indigo-600 text-white'}`}>
          <span role="status">{text}</span>
        </button>
      </div>
      {times.length > 0 && <Facts items={[['Last', `${num(last, 3)} s`], [`Mean of ${times.length}`, `${num(mean, 3)} s`], ['Ruler would fall', `${num(0.5 * 9.81 * mean * mean * 100)} cm`], ['Goes', `${times.length} of 5`]]} />}
      <Says>
        {times.length < 2 ? 'Light hits a receptor in your eye, neurones carry the message to your brain and on to your hand, and a muscle contracts. Time it.'
          : 'This is a voluntary action, so your brain is involved. A reflex skips the thinking part, which makes it faster. Repeating and taking a mean makes your result more reliable.'}
      </Says>
      <Note>Most people get between 0.2 and 0.35 seconds. Your screen adds a little.</Note>
    </>
  )
}

const LINKS = [['Plants', C.green], ['Caterpillars', C.leaf], ['Small birds', C.sun], ['Snakes', C.orange], ['Hawks', C.red]]
function FoodChain() {
  const [n, setN] = useState(4)
  const [pass, setPass] = useState(10)
  const energy = LINKS.map((_, i) => 100000 * (pass / 100) ** i)
  return (
    <>
      <Svg h={192} label={`${LINKS[n - 1][0]} receive ${num(energy[n - 1])} kilojoules`}>
        {LINKS.slice(0, n).map(([name, c], i) => {
          const w = Math.max(1.5, 200 * Math.sqrt(energy[i] / 100000))
          const y = 156 - i * 35
          return (
            <g key={name}>
              <R x={112 - w / 2} y={y} w={w} h={31} f={c} r={3} />
              <T x={224} y={y + 13} a="start" b s={12}>{name}</T><T x={224} y={y + 27} a="start" s={11.5}>{`${num(energy[i], energy[i] < 10 ? 1 : 0)} kJ`}</T>
            </g>
          )
        })}
      </Svg>
      <Controls>
        <Slider label="Links in the chain" value={n} set={setN} min={1} max={5} />
        <Slider label="Energy passed on each time" value={pass} set={setPass} min={5} max={20} show={`${pass}%`} />
      </Controls>
      <Says>{n < 3 ? 'Most of the energy never gets passed on. It is used in respiration, lost as heat, or left in parts that are not eaten.' : `Only ${num((pass / 100) ** (n - 1) * 100, 3)}% of the plants' energy reaches the ${LINKS[n - 1][0].toLowerCase()}. That is why food chains are short, top predators are rare, and eating plants feeds more people than eating meat.`}</Says>
      <Note>About 10% is typical. Each bar's area gives a feel for the amount and is not exactly to scale.</Note>
    </>
  )
}

export const LIFE = { foodChain: FoodChain, osmosis: Osmosis, blood: Blood, immune: Immune, superbug: Superbug, reaction: Reaction }
