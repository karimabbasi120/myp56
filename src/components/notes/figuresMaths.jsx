import { C, T, A, L, R } from './kit'

const plane = (x, y, n, g) => <g>{Array.from({ length: n + 1 }, (_, i) => <path key={i} d={`M${x + i * g} ${y}V${y + n * g}M${x} ${y + i * g}H${x + n * g}`} stroke="#e3dccb" />)}</g>
const at = (cx, cy, r, deg) => [cx + r * Math.cos((deg * Math.PI) / 180), cy - r * Math.sin((deg * Math.PI) / 180)]
const poly = (...p) => `M${p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`
const node = (x, y, t) => <g key={t}><circle cx={x} cy={y} r="14" fill={C.main} /><T x={x} y={y + 5} c="#fff" b s={13}>{t}</T></g>

export const MATHS = {
  bounds: [92, <>
    <A d="M20 50L345 50" w={1.6} />{[[60, '7'], [180, '8'], [300, '9']].map(([x, t]) => <g key={t}><L d={`M${x} 43V57`} /><T x={x} y={74} b s={13}>{t} cm</T></g>)}<L d="M120 50H240" c={C.main} w={7} /><circle cx="120" cy="50" r="6" fill={C.main} /><circle cx="240" cy="50" r="6" fill={C.paper} stroke={C.main} strokeWidth="2.500" /><T x={120} y={34} b c={C.main}>7.5 included</T><T x={240} y={34} b c={C.main}>8.5 not included</T><T x={180} y={14} s={11}>everything here rounds to 8 cm</T>
  </>],
  expand: [150, <>
    <R x={70} y={36} w={100} h={60} f={C.tint} r={0} /><R x={172} y={36} w={60} h={60} f={C.sky} r={0} /><R x={70} y={98} w={100} h={36} f="#f6e3b8" r={0} /><R x={172} y={98} w={60} h={36} f="#f3d5cf" r={0} />
    <T x={120} y={28} b s={14}>x</T><T x={202} y={28} b s={14}>3</T><T x={54} y={71} b s={14}>x</T><T x={54} y={121} b s={14}>2</T><T x={120} y={71} s={14}>x²</T><T x={202} y={71} s={14}>3x</T><T x={120} y={121} s={14}>2x</T><T x={202} y={121} s={14}>6</T>
    <T x={250} y={60} a="start" b s={12}>(x + 2)(x + 3)</T><T x={250} y={80} a="start" s={11}>= x² + 3x + 2x + 6</T><T x={250} y={100} a="start" b s={12} c={C.main}>= x² + 5x + 6</T>
  </>],
  angles: [194, <>
    <L d="M12 60H172M12 120H172" w={2} /><L d="M50 150L130 28" w={2} /><path d="M30 55l6 5-6 5M30 115l6 5-6 5" fill="none" stroke={C.ink} />
    {[[127, 56, 'a', C.red], [88, 116, 'a', C.red], [94, 74, 'b', C.blue], ].map(([x, y, t, c], i) => <T key={i} x={x} y={y} b s={13} c={c}>{t}</T>)}
    <T x={92} y={174} s={10.5}>corresponding (a and a): equal</T><T x={92} y={188} s={10.5}>alternate (b and the lower a): equal</T>
    <path d={poly([210, 120], [340, 120], [290, 40])} fill={C.pale} stroke={C.ink} strokeWidth="2" /><T x={234} y={114} b c={C.red}>a</T><T x={320} y={114} b c={C.blue}>b</T><T x={288} y={62} b c={C.green}>c</T><T x={275} y={146} b>a + b + c = 180°</T><T x={275} y={174} s={10.5}>every triangle, any shape</T>
  </>],
  solids: [132, <>
    <g fill={C.tint} stroke={C.main} strokeWidth="1.800"><path d="M18 30V84A30 9 0 0 0 78 84V30" /><ellipse cx="48" cy="30" rx="30" ry="9" /><path d="M106 86L136 22 166 86A30 9 0 0 1 106 86Z" /><circle cx="224" cy="56" r="34" /><path d="M190 56A34 10 0 0 0 258 56" fill="none" /><path d="M282 84L314 24 350 76 324 92Z" /><path d="M314 24L324 92" /></g>
    {[['Cylinder', 'πr²h', 48], ['Cone', '⅓πr²h', 136], ['Sphere', '4⁄3 πr³', 224], ['Pyramid', '⅓ × base × h', 314]].map(([t, f, x]) => <g key={t}><T x={x} y={112} b>{t}</T><T x={x} y={127} s={11} c={C.main}>{f}</T></g>)}
  </>],
  circleTheorems: [260, <>
    {(() => {
      const c = (x, y) => <circle cx={x} cy={y} r="46" fill={C.pale} stroke={C.ink} strokeWidth="1.800" />
      const l = (...p) => <path d={`M${p.map((q) => q.join(' ')).join('L')}`} fill="none" stroke={C.main} strokeWidth="2" strokeLinejoin="round" />
      const p = (x, y, d) => at(x, y, 46, d)
      return <>
        {c(90, 54)}{l(p(90, 54, 180), p(90, 54, 0), p(90, 54, 60), p(90, 54, 180))}<circle cx="90" cy="54" r="2.500" fill={C.ink} /><T x={106} y={34} b c={C.red}>90°</T><T x={90} y={116} s={10.5}>angle in a semicircle</T>
        {c(270, 54)}{l([270, 54], p(270, 54, 220), p(270, 54, 90), p(270, 54, 320), [270, 54])}<circle cx="270" cy="54" r="2.500" fill={C.ink} /><T x={270} y={30} b c={C.red}>x</T><T x={270} y={74} b c={C.red}>2x</T><T x={270} y={116} s={10.5}>centre is twice the edge</T>
        {c(90, 188)}{l(p(90, 188, 120), p(90, 188, 40), p(90, 188, 320), p(90, 188, 210), p(90, 188, 120))}<T x={74} y={164} b c={C.red}>a</T><T x={116} y={210} b c={C.blue}>b</T><T x={90} y={250} s={10.5}>opposite: a + b = 180°</T>
        {c(270, 188)}{l([270, 188], [270, 234])}<L d="M210 234H330" w={2} /><path d="M270 226h8v8" fill="none" stroke={C.red} strokeWidth="1.600" /><circle cx="270" cy="188" r="2.500" fill={C.ink} /><T x={284} y={222} b c={C.red} a="start">90°</T><T x={270} y={250} s={10.5}>tangent meets radius at 90°</T>
      </>
    })()}
  </>],
  trig: [180, <>
    <path d="M30 140H190V36Z" fill={C.pale} stroke={C.ink} strokeWidth="2" /><path d="M178 140v-12h12" fill="none" stroke={C.ink} strokeWidth="1.500" /><path d="M64 140A34 34 0 0 0 58.500 121.500" fill="none" stroke={C.red} strokeWidth="2" /><T x={74} y={132} b c={C.red} s={14}>θ</T>
    <T x={110} y={158} b c={C.green}>adjacent</T><T x={196} y={92} a="start" b c={C.blue}>opposite</T><T x={92} y={80} b c={C.purple} a="end">hypotenuse</T>
    {[['sin θ = opp ÷ hyp', 36], ['cos θ = adj ÷ hyp', 56]].map(([t, y]) => <T key={t} x={256} y={y} b a="start" s={11}>{t}</T>)}<T x={256} y={76} b a="start" s={11}>tan θ = opp ÷ adj</T><T x={256} y={104} a="start" s={11}>a² + b² = c²</T><T x={180} y={176} s={10.5} c={C.soft}>Label the sides from the angle first, then choose the ratio.</T>
  </>],
  transform: [216, <>
    {plane(20, 6, 10, 18)}{plane(20, 6, 10, 18)}<L d="M110 6V186M20 96H200" w={1.8} />
    <path d={poly([128, 78], [164, 78], [128, 24])} fill={C.main} opacity=".85" /><path d={poly([92, 78], [56, 78], [92, 24])} fill={C.red} opacity=".75" /><path d={poly([128, 114], [128, 150], [182, 114])} fill={C.blue} opacity=".75" /><path d={poly([38, 168], [74, 168], [38, 114])} fill={C.green} opacity=".75" />
    {[[C.main, 'Start shape'], [C.red, 'Reflection in the y-axis'], [C.blue, 'Rotation 90° clockwise\nabout the origin'], [C.green, 'Translation by (−5, −5)']].map(([c, t], i) => <g key={t}><R x={214} y={20 + i * 38} w={13} h={13} f={c} r={2} /><T x={233} y={31 + i * 38} a="start" s={10.5}>{t}</T></g>)}
    <T x={180} y={206} s={10.5} c={C.soft}>Size stays the same in all three. Only enlargement changes it.</T>
  </>],
  similar: [130, <>
    <R x={24} y={62} w={36} h={36} f={C.main} r={0} /><T x={42} y={114} b>1 × 1</T><T x={42} y={54} s={10.5}>area 1</T><A d="M74 78L110 78" c={C.red} w={2.4} /><T x={92} y={68} b c={C.red}>× 2</T>
    <R x={126} y={26} w={72} h={72} f={C.mid} r={0} /><L d="M162 26V98M126 62H198" c={C.paper} w={2} /><T x={162} y={114} b>2 × 2</T><T x={162} y={18} s={10.5}>area 4</T><T x={220} y={44} a="start" b>Lengths × k</T><T x={220} y={64} a="start" b>Areas × k²</T><T x={220} y={84} a="start" b>Volumes × k³</T><T x={220} y={104} a="start" s={10.5}>k = 2: ×2, ×4, ×8</T>
  </>],
  vectors: [172, <>
    {plane(20, 6, 8, 18)}<A d="M38 132L110 114" c={C.blue} w={3} /><A d="M110 114L146 42" c={C.red} w={3} /><A d="M38 132L146 42" c={C.main} w={3} /><T x={76} y={138} b c={C.blue}>a = (4, 1)</T><T x={136} y={88} a="start" b c={C.red}>b = (2, 4)</T><T x={76} y={74} b c={C.main}>a + b</T><T x={210} y={44} a="start" b>Add the parts:</T><T x={210} y={62} a="start">(4 + 2, 1 + 4) = (6, 5)</T><T x={210} y={92} a="start" b>Length of a + b:</T><T x={210} y={110} a="start">√(6² + 5²) = 7.81</T><T x={92} y={168} s={10.5} c={C.soft}>join them nose to tail</T>
  </>],
  konigsberg: [186, <>
    <L d="M56 40Q100 60 56 96M56 40Q30 68 56 96M56 96Q30 124 56 152M56 96Q100 130 56 152M56 40L166 96M56 152L166 96M56 96H166" w={2.4} c={C.mid} />{node(56, 40, 'A')}{node(56, 96, 'B')}{node(56, 152, 'C')}{node(166, 96, 'D')}
    <T x={204} y={44} a="start" b>7 bridges, 4 pieces of land</T><T x={204} y={64} a="start" s={11}>A: 3, C: 3, D: 3, B: 5</T><T x={204} y={82} a="start" s={11}>All four have an odd degree.</T><T x={204} y={112} a="start" b c={C.main}>So no route crosses every</T><T x={204} y={127} a="start" b c={C.main}>bridge exactly once.</T><T x={204} y={152} a="start" s={10.5}>You need 0 or 2 odd points.</T>
  </>],
  venn: [168, <>
    <R x={10} y={8} w={210} h={146} f={C.paper} c={C.ink} /><circle cx="88" cy="82" r="50" fill={C.blue} opacity=".3" stroke={C.blue} /><circle cx="142" cy="82" r="50" fill={C.red} opacity=".3" stroke={C.red} /><T x={62} y={30} b c={C.blue}>Football</T><T x={170} y={30} b c={C.red}>Tennis</T><T x={64} y={88} b s={16}>13</T><T x={115} y={88} b s={16}>5</T><T x={166} y={88} b s={16}>7</T><T x={204} y={146} b s={14}>5</T>
    <T x={234} y={40} a="start" b>Start in the middle: 5</T><T x={234} y={60} a="start" s={11}>18 − 5 = 13 football only</T><T x={234} y={78} a="start" s={11}>12 − 5 = 7 tennis only</T><T x={234} y={96} a="start" s={11}>30 − 25 = 5 neither</T><T x={234} y={122} a="start" s={11}>∩ means both (5)</T><T x={234} y={138} a="start" s={11}>∪ means either (25)</T>
  </>],
  probTree: [206, <>
    {[['M20 100L110 54', '3/5', 58, 68], ['M20 100L110 146', '2/5', 58, 142]].map(([d, t, x, y]) => <g key={d}><L d={d} w={2} /><T x={x} y={y} b c={C.main} halo>{t}</T></g>)}{[['M134 54L214 30', '2/4', 172, 34], ['M134 54L214 78', '2/4', 172, 80], ['M134 146L214 122', '3/4', 172, 126], ['M134 146L214 170', '1/4', 172, 172]].map(([d, t, x, y]) => <g key={d}><L d={d} w={2} /><T x={x} y={y} b c={C.main} halo>{t}</T></g>)}
    {[[122, 54, 'R', C.red], [122, 146, 'B', C.blue], [226, 30, 'R', C.red], [226, 78, 'B', C.blue], [226, 122, 'R', C.red], [226, 170, 'B', C.blue]].map(([x, y, t, c]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r="12" fill={c} /><T x={x} y={y + 5} c="#fff" b s={12}>{t}</T></g>)}
    {[['3/5 × 2/4 = 6/20', 34], ['3/5 × 2/4 = 6/20', 82], ['2/5 × 3/4 = 6/20', 126], ['2/5 × 1/4 = 2/20', 174]].map(([t, y]) => <T key={y} x={246} y={y} a="start" s={11}>{t}</T>)}<T x={122} y={12} b>1st ball</T><T x={226} y={12} b>2nd ball</T><T x={180} y={200} s={10.5} c={C.soft}>Multiply along the branches. The four results add up to 1.</T>
  </>],
  boxplot: [128, <>
    <A d="M20 96L345 96" w={1.4} />{[0, 10, 20, 30, 40, 50, 60].map((n) => <g key={n}><L d={`M${30 + n * 5} 92V100`} /><T x={30 + n * 5} y={113} s={10.5}>{n}</T></g>)}
    <L d="M55 56H130M230 56H305M55 44V68M305 44V68" w={2} /><R x={130} y={38} w={100} h={36} f={C.tint} c={C.main} r={0} sw={2} /><L d="M190 38V74" c={C.red} w={3} />{[['min', 55, 34], ['LQ', 130, 30], ['median', 190, 30], ['UQ', 230, 30], ['max', 305, 34]].map(([t, x, y]) => <T key={t} x={x} y={y} b s={10.5}>{t}</T>)}<T x={180} y={12} s={10.5} c={C.soft}>the box is the middle 50% (the interquartile range)</T>
  </>],
  dotPattern: [124, <>
    {[1, 2, 3, 4].map((n) => { const x0 = [22, 82, 160, 256][n - 1]; return <g key={n}>{Array.from({ length: n * (n + 1) }, (_, i) => <circle key={i} cx={x0 + (i % (n + 1)) * 18} cy={86 - Math.floor(i / (n + 1)) * 18} r="6.500" fill={i % (n + 1) === n ? C.red : C.main} />)}<T x={x0 + n * 9} y={108} b>n = {n}</T><T x={x0 + n * 9} y={121} s={10.5} c={C.soft}>{n * (n + 1)}</T></g> })}
    <T x={8} y={14} a="start" b>n rows of (n + 1) dots, so the rule is n(n + 1)</T>
  </>],
}
