/* eslint-disable react-refresh/only-export-components */
import { useState } from 'react'
import { C, T, L, R, O, A, Svg } from '../kit'
import { Mini } from '../Interactive'
import { Slider, Controls, Choice, Facts, Says, Note, num, useGlide } from './parts'
import { Grid } from './maths'

const raise = (n) => String(n).replace('-', '⁻').replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d])
const lower = (n) => String(n).replace(/\d/g, (d) => '₀₁₂₃₄₅₆₇₈₉'[d])

const SIZES = [
  [-10, 'an atom'], [-9, 'the width of DNA'], [-8, 'a cell membrane'], [-7, 'a virus'], [-6, 'a bacterium'], [-5, 'a white blood cell'],
  [-4, 'a sheet of paper, edge on'], [-3, 'a grain of coarse sand'], [-2, 'a fingernail'], [-1, 'your palm'], [0, 'one big step'], [1, 'a bus'], [2, 'a football pitch'],
  [3, 'the Burj Khalifa'], [4, 'Mount Everest'], [5, 'the length of Qatar'], [6, 'the length of Italy'], [7, 'the Earth'], [8, 'Jupiter'], [9, 'the Sun'],
]
const TINTS = [C.sky, C.sand, C.leaf, C.pink]
function Zoom() {
  const [e, setE] = useState(0)
  const z = useGlide(e, 500)
  const [, thing] = SIZES[e + 10]
  const plain = e >= 0 ? `${num(10 ** e)} m` : `${(10 ** e).toFixed(-e)} m`
  return (
    <>
      <Svg h={236} label={`${thing}, about ten to the power ${e} metres`}>
        <svg x="20" y="4" width="320" height="228" viewBox="20 4 320 228">
          {[...SIZES].reverse().map(([p]) => {
            const r = 74 * 10 ** (p - z)
            if (r < 0.7 || r > 7000) return null
            return <circle key={p} cx="180" cy={214 - r} r={r} fill={TINTS[(p + 12) % 4]} stroke={p === e ? C.main : C.soft} strokeWidth={p === e ? 3 : 1} />
          })}
        </svg>
        <T x={180} y={140} b s={24} c={C.main} halo>{`10${raise(e)} m`}</T>
        <T x={180} y={162} s={13} b halo>{thing}</T>
      </Svg>
      <div className="mt-3"><Slider label="Power of ten" value={e} set={setE} min={-10} max={9} show={`10${raise(e)}`} /></div>
      <Facts items={[['Standard form', `1 × 10${raise(e)} m`], ['Written out', plain]]} />
      <Says>Every step makes things 10 times bigger, so three steps is 1,000 times. The tiny circle at the bottom is the last thing you looked at.</Says>
      <Note>Each size is rounded to the nearest power of ten.</Note>
    </>
  )
}

function Power() {
  const [b, setB] = useState(2)
  const [p, setP] = useState(3)
  const top = b === 10 ? 6 : 8
  const q = Math.min(p, top)
  const value = q >= 0 ? num(b ** q) : `1/${num(b ** -q)}`
  const X = (i) => 34 + ((i + 3) * 300) / (top + 3)
  const place = useGlide(q, 350)
  return (
    <>
      <Svg h={128} label={`log base ${b} of ${value} is ${q}`}>
        <L d="M20 74H344" w={2} />
        {Array.from({ length: top + 4 }, (_, i) => i - 3).map((i) => (
          <g key={i}>
            <L d={`M${X(i)} 68V80`} w={1.6} />
            {i < top && <path d={`M${X(i) + 2} 64Q${(X(i) + X(i + 1)) / 2} 34 ${X(i + 1) - 2} 64`} fill="none" stroke={i >= 0 && i < q ? C.main : C.line} strokeWidth={i >= 0 && i < q ? 3 : 1.5} />}
            {(b !== 10 || i % 2 === 0 || i === q) && <T x={X(i)} y={98} s={i === q ? 13 : 9.5} b={i === q} c={i === q ? C.main : C.soft}>{i >= 0 ? (b === 10 && i > 3 ? `10${raise(i)}` : num(b ** i)) : `1/${num(b ** -i)}`}</T>}
          </g>
        ))}
        <O x={X(place)} y={74} r={7} f={C.red} c={C.paper} w={2} />
        <T x={180} y={22} b s={12}>{`each hop is × ${b}`}</T>
      </Svg>
      <Controls>
        <Slider label="Power (the log)" value={q} set={setP} min={-3} max={top} />
        <Choice label="Base" options={[[2, '2'], [3, '3'], [10, '10']]} value={b} set={setB} />
      </Controls>
      <Facts items={[['As a power', `${b}${raise(q)} = ${value}`], ['As a log', `log${lower(b)} ${q < 0 ? `(${value})` : value} = ${num(q)}`]]} />
      <Says>{q === 0 ? 'No hops from 1. That is why the log of 1 is 0 in every base.' : q < 0 ? 'Numbers between 0 and 1 have negative logs. You can never hop as far as 0, so log 0 does not exist.' : `The log counts the hops: ${q} multiplication${q > 1 ? 's' : ''} by ${b} to get from 1 to ${value}.`}</Says>
    </>
  )
}

const coef = (v, x) => (v === 0 ? '' : `${v < 0 ? ' − ' : ' + '}${Math.abs(v) === 1 && x ? '' : num(Math.abs(v), 1)}${x}`)
function Sequence() {
  const [a, setA] = useState(3)
  const [d, setD] = useState(2)
  const [s, setS] = useState(0)
  const terms = Array.from({ length: 7 }, (_, i) => a + i * d + (s * i * (i - 1)) / 2)
  const [q, l, c] = [s / 2, d - (1.5 * s), a - d + s]
  const rule = `${coef(q, 'n²')}${coef(l, 'n')}${coef(c, '')}`.replace(/^ \+ /, '').replace(/^ − /, '−') || '0'
  const [lo, hi] = [Math.min(0, ...terms), Math.max(6, ...terms)]
  const X = (i) => 40 + i * 47
  const Y = (v) => 128 - ((v - lo) / (hi - lo)) * 112
  return (
    <>
      <Svg h={206} label={`Sequence ${terms.join(', ')}`}>
        <L d={`M20 ${Y(0)}H344`} w={1.2} c={C.soft} />
        {terms.map((v, i) => (
          <g key={i}>
            <L d={`M${X(i)} ${Y(0)}V${Y(v)}`} c={C.mid} w={3} /><O x={X(i)} y={Y(v)} r={6} f={C.main} />
            <T x={X(i)} y={160} b s={14}>{num(v)}</T>
            {i < 6 && <T x={X(i) + 23.5} y={180} s={11} c={C.red}>{`${terms[i + 1] - v >= 0 ? '+' : ''}${num(terms[i + 1] - v)}`}</T>}
            {i < 5 && s > 0 && <T x={X(i) + 47} y={198} s={11} c={C.blue}>{`+${s}`}</T>}
          </g>
        ))}
      </Svg>
      <Controls>
        <Slider label="First term" value={a} set={setA} min={-5} max={10} />
        <Slider label="First difference" value={d} set={setD} min={-4} max={6} />
        <Slider label="Difference grows by" value={s} set={setS} min={0} max={4} />
      </Controls>
      <Facts items={[['nth term', rule], ['Type', s ? 'quadratic' : d ? 'linear' : 'constant'], ['20th term', num(a + 19 * d + (s * 19 * 18) / 2)]]} />
      <Says>{s ? `The second differences (blue) are all ${s}. Halve that to get the number in front of n².` : 'The differences (red) are all the same, so the rule is linear. That difference is the number in front of n.'}</Says>
    </>
  )
}

const FLAG = [[1, 1], [3, 1], [3, 2], [2, 2], [2, 4], [1, 4]]
const FLIPS = { x: [(x, y) => [x, -y], 'x-axis', '(x, y) goes to (x, −y)'], y: [(x, y) => [-x, y], 'y-axis', '(x, y) goes to (−x, y)'], yx: [(x, y) => [y, x], 'y = x', '(x, y) goes to (y, x)'] }
const TURNS = { 90: [(x, y) => [-y, x], '90° anticlockwise', '(x, y) goes to (−y, x)'], 180: [(x, y) => [-x, -y], '180°', '(x, y) goes to (−x, −y)'], 270: [(x, y) => [y, -x], '90° clockwise', '(x, y) goes to (y, −x)'] }
function Transform() {
  const [mode, setMode] = useState('reflect')
  const [flip, setFlip] = useState('y')
  const [turn, setTurn] = useState('90')
  const [k, setK] = useState(2)
  const [mx, setMx] = useState(-5)
  const [my, setMy] = useState(-6)
  const [f, rule] = {
    translate: [(x, y) => [x + mx, y + my], `Every point moves by the vector (${num(mx)}, ${num(my)}). Same size, same way round.`],
    reflect: [FLIPS[flip][0], `${FLIPS[flip][2]}. The image is congruent but flipped over.`],
    rotate: [TURNS[turn][0], `${TURNS[turn][2]}. To describe it fully, give the angle, the direction and the centre.`],
    enlarge: [(x, y) => [x * k, y * k], k < 0 ? `A negative scale factor sends the shape through the centre and turns it upside down.${k === -1 ? ' With −1, that is the same as a rotation of 180°.' : ''}` : k < 1 ? 'A scale factor below 1 makes it smaller, but it is still called an enlargement.' : `Sides are ${num(k)} times as long and the area is ${num(k * k)} times as big. The shapes are similar, not congruent.`],
  }[mode]
  const path = (X, Y, g) => `M${FLAG.map(([x, y]) => g(x, y)).map(([x, y]) => `${X(x)} ${Y(y)}`).join('L')}Z`
  return (
    <>
      <Svg h={330} label={`Shape and its image after: ${mode}`}>
        <Grid x={8} y={8} h={330}>
          {(X, Y) => (
            <>
              {mode === 'reflect' && <L d={{ x: `M0 ${Y(0)}H320`, y: `M${X(0)} 0V320`, yx: `M${X(-8)} ${Y(-8)}L${X(8)} ${Y(8)}` }[flip]} c={C.blue} w={3} dash="7 6" />}
              {mode === 'enlarge' && FLAG.filter((_, i) => i !== 3).map(([x, y]) => <L key={`${x}${y}`} d={`M${X(Math.min(0, x * k))} ${Y(Math.min(0, y * k))}L${X(Math.max(x, x * k))} ${Y(Math.max(y, y * k))}`} c={C.line} w={1} dash="3 3" />)}
              {(mode === 'rotate' || mode === 'enlarge') && <O x={X(0)} y={Y(0)} r={5} f={C.blue} />}
              <L d={path(X, Y, (x, y) => [x, y])} f={C.mid} c={C.main} w={2} />
              <L d={path(X, Y, f)} f="rgb(207 74 60 / .3)" c={C.red} w={2.5} />
              {[[1, 4], f(1, 4)].map(([x, y], i) => <g key={i}><O x={X(x)} y={Y(y)} r={4} f={i ? C.red : C.main} /><T x={X(x) - 6} y={Y(y) - 6} a="end" b s={12} c={i ? C.red : C.main} halo>{i ? 'A′' : 'A'}</T></g>)}
            </>
          )}
        </Grid>
      </Svg>
      <div className="mt-4 grid gap-4">
        <Choice label="Transformation" options={[['translate', 'Translate'], ['reflect', 'Reflect'], ['rotate', 'Rotate'], ['enlarge', 'Enlarge']]} value={mode} set={setMode} />
        {mode === 'translate' && <div className="grid gap-x-8 gap-y-3 sm:grid-cols-2"><Slider label="Across" value={mx} set={setMx} min={-8} max={5} /><Slider label="Up" value={my} set={setMy} min={-9} max={3} /></div>}
        {mode === 'reflect' && <Choice label="Mirror line" options={Object.entries(FLIPS).map(([id, v]) => [id, v[1]])} value={flip} set={setFlip} />}
        {mode === 'rotate' && <Choice label="Turn about (0, 0)" options={Object.entries(TURNS).map(([id, v]) => [id, v[1]])} value={turn} set={setTurn} />}
        {mode === 'enlarge' && <Choice label="Scale factor, from (0, 0)" options={[[2, '2'], [0.5, '½'], [-1, '−1'], [-2, '−2']]} value={k} set={setK} />}
      </div>
      <Says>A (1, 4) goes to A′ ({f(1, 4).map((v) => num(v, 1)).join(', ')}). {rule}</Says>
    </>
  )
}

function CircleAngles() {
  const [th, setTh] = useState(110)
  const [pos, setPos] = useState(35)
  const pt = (deg, r = 100) => [180 + r * Math.sin((deg * Math.PI) / 180), 118 + r * Math.cos((deg * Math.PI) / 180)]
  const [a, b] = [pt(-th / 2), pt(th / 2)]
  const pDeg = th / 2 + ((360 - th) * (12 + pos * 0.76)) / 100
  const p = pt(pDeg)
  const wedge = (v, q, w, r) => {
    const u = [q, w].map(([x, y]) => { const l = Math.hypot(x - v[0], y - v[1]); return [v[0] + ((x - v[0]) * r) / l, v[1] + ((y - v[1]) * r) / l] })
    const cross = (u[0][0] - v[0]) * (u[1][1] - v[1]) - (u[0][1] - v[1]) * (u[1][0] - v[0])
    return `M${v}L${u[0]}A${r} ${r} 0 0 ${cross > 0 ? 1 : 0} ${u[1]}Z`
  }
  const s = (v) => v.join(' ')
  const towards = (from, len) => { const [x, y] = [180 - from[0], 118 - from[1]]; const l = Math.hypot(x, y); return [from[0] + (x * len) / l, from[1] + (y * len) / l] }
  const [tx, ty] = towards(p, 40)
  return (
    <>
      <Svg h={240} label={`Angle at the centre ${th} degrees, at the edge ${num(th / 2, 1)} degrees`}>
        <circle cx="180" cy="118" r="100" fill={C.paper} stroke={C.ink} strokeWidth="2" />
        <path d={wedge([180, 118], a, b, 22)} fill={C.blue} opacity=".35" /><path d={wedge(p, a, b, 26)} fill={C.red} opacity=".35" />
        <L d={`M${s(a)}L180 118L${s(b)}`} c={C.blue} w={2.6} /><L d={`M${s(a)}L${s(p)}L${s(b)}`} c={C.red} w={2.6} />
        {[a, b, p, [180, 118]].map((v, i) => <O key={i} x={v[0]} y={v[1]} r={5} f={i === 2 ? C.red : C.ink} />)}
        <T x={180} y={155} b s={14} c={C.blue} halo>{`${th}°`}</T><T x={tx} y={ty + 5} b s={14} c={C.red} halo>{`${num(th / 2, 1)}°`}</T>
        <T x={a[0] - 10} y={a[1] + 10} b s={12}>A</T><T x={b[0] + 10} y={b[1] + 10} b s={12}>B</T>
        <T x={180 + (p[0] - 180) * 1.14} y={118 + (p[1] - 118) * 1.12 + 4} b s={12} c={C.red}>P</T>
      </Svg>
      <Controls>
        <Slider label="Move P round the circle" value={pos} set={setPos} min={0} max={100} show="" />
        <Slider label="Angle at the centre" value={th} set={setTh} min={50} max={180} step={2} show={`${th}°`} />
      </Controls>
      <Says>{th === 180 ? <><strong>AB is now a diameter,</strong> so the angle at P is 90° wherever you put it. That is the angle in a semicircle.</> : 'Move P: its angle never changes. Angles in the same segment are equal, and each is half the angle at the centre. Try making the centre angle 180°.'}</Says>
    </>
  )
}

function Vectors() {
  const [ax, setAx] = useState(3)
  const [ay, setAy] = useState(1)
  const [bx, setBx] = useState(1)
  const [by, setBy] = useState(3)
  const [x, y] = [ax + bx, ay + by]
  const m = x * x + y * y
  return (
    <>
      <Svg h={294} label={`a plus b is ${x}, ${y}`}>
        <Grid x={9} y={8} h={294}>
          {(X, Y) => {
            const arrow = (p, q, c, dash) => (p[0] !== q[0] || p[1] !== q[1]) && <A d={`M${X(p[0])} ${Y(p[1])}L${X(q[0])} ${Y(q[1])}`} c={c} w={dash ? 1.8 : 3.4} dash={dash} />
            return (
              <>
                {arrow([0, 0], [bx, by], C.red, '5 4')}{arrow([bx, by], [x, y], C.blue, '5 4')}
                {arrow([0, 0], [ax, ay], C.blue)}{arrow([ax, ay], [x, y], C.red)}{arrow([0, 0], [x, y], C.main)}
                <T x={X(ax / 2) + 8} y={Y(ay / 2) + 14} b s={14} c={C.blue} halo>a</T><T x={X(ax + bx / 2) + 10} y={Y(ay + by / 2) + 4} b s={14} c={C.red} halo>b</T>
              </>
            )
          }}
        </Grid>
      </Svg>
      <Controls>
        <Slider label="a, across" value={ax} set={setAx} min={-4} max={4} /><Slider label="a, up" value={ay} set={setAy} min={-4} max={4} />
        <Slider label="b, across" value={bx} set={setBx} min={-4} max={4} /><Slider label="b, up" value={by} set={setBy} min={-4} max={4} />
      </Controls>
      <Facts items={[['a + b', `(${num(x)}, ${num(y)})`], ['Length of a + b', Number.isInteger(Math.sqrt(m)) ? String(Math.sqrt(m)) : `√${m} = ${num(Math.sqrt(m), 2)}`]]} />
      <Says>{m === 0 ? 'b is exactly −a, so you end up where you started.' : ax * by === ay * bx ? 'a and b are parallel: one is a multiple of the other.' : 'Go along a, then b, or b, then a (dashed). You finish in the same place, so a + b = b + a.'}</Says>
    </>
  )
}

const [IN_A, IN_B] = [(n) => n % 2 === 0, (n) => n % 3 === 0]
const PLACE = { 2: [98, 78], 4: [82, 104], 8: [98, 130], 10: [122, 104], 6: [180, 88], 12: [180, 122], 3: [252, 88], 9: [252, 122], 1: [32, 34], 5: [328, 34], 7: [32, 182], 11: [328, 182] }
const OPS = [
  ['A ∩ B', (a, b) => a && b, 'Intersection: in A and in B. Even and a multiple of 3.'],
  ['A ∪ B', (a, b) => a || b, 'Union: in A or B or both. The overlap counts once.'],
  ['A′', (a) => !a, 'Complement: everything that is not in A. Remember the numbers outside both circles.'],
  ['A ∩ B′', (a, b) => a && !b, 'In A but not in B: even numbers that are not multiples of 3.'],
  ['(A ∪ B)′', (a, b) => !(a || b), 'In neither circle.'],
]
function Venn() {
  const [op, setOp] = useState(0)
  const [, test, says] = OPS[op]
  const picked = Array.from({ length: 12 }, (_, i) => i + 1).filter((n) => test(IN_A(n), IN_B(n)))
  const on = 'var(--color-highlight)'
  const fill = (a, b) => (test(a, b) ? on : C.paper)
  return (
    <>
      <Svg h={210} label={`${OPS[op][0]} contains ${picked.join(', ')}`}>
        <R x={10} y={8} w={340} h={194} f={fill(false, false)} c={C.ink} />
        <circle cx="136" cy="105" r="74" fill={fill(true, false)} /><circle cx="224" cy="105" r="74" fill={fill(false, true)} />
        <path d="M180 45.500A74 74 0 0 1 180 164.500A74 74 0 0 1 180 45.500Z" fill={fill(true, true)} />
        <circle cx="136" cy="105" r="74" fill="none" stroke={C.blue} strokeWidth="2.500" /><circle cx="224" cy="105" r="74" fill="none" stroke={C.red} strokeWidth="2.500" />
        {Object.entries(PLACE).map(([n, [x, y]]) => <T key={n} x={x} y={y + 5} s={14} b={picked.includes(Number(n))}>{n}</T>)}
        <T x={92} y={28} b s={12} c={C.blue} halo>A: even</T><T x={268} y={28} b s={12} c={C.red} halo>B: multiples of 3</T>
      </Svg>
      <div className="mt-4"><Choice label="Show" options={OPS.map((o, i) => [i, o[0]])} value={op} set={setOp} /></div>
      <Facts items={[['Members', picked.join(', ')], ['Probability', `${picked.length}/12`]]} />
      <Says>{says}</Says>
      <Mini className="mt-3" onClick={() => setOp((op + 1) % OPS.length)}>Next one</Mini>
    </>
  )
}

export const SHAPES = { zoom: Zoom, power: Power, sequence: Sequence, transform: Transform, circleAngles: CircleAngles, vectors: Vectors, venn: Venn }
