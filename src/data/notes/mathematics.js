import { section, p, list, terms, formulas, example, table, watch, tip } from './blocks'

export const MATHEMATICS_NOTES = [
  section('Number', [
    p('Most of these are quick marks if you know the rules, and expensive to lose if you rush.'),
    formulas([
      ['aᵐ × aⁿ = aᵐ⁺ⁿ', 'Multiply → add the powers'],
      ['aᵐ ÷ aⁿ = aᵐ⁻ⁿ', 'Divide → subtract'],
      ['(aᵐ)ⁿ = aᵐⁿ', 'Power of a power → multiply'],
      ['a⁰ = 1 and a⁻ⁿ = 1 ÷ aⁿ', '2⁻³ = 1/8'],
      ['a^(1/n) = ⁿ√a and a^(m/n) = (ⁿ√a)ᵐ', '8^(2/3) = (∛8)² = 4'],
      ['√a × √b = √(ab)', 'Surds: √12 = √4 × √3 = 2√3'],
    ]),
    example('Rationalise 6 ÷ √3.', ['Multiply top and bottom by √3', '6√3 ÷ 3'], '2√3'),
    list('Standard form', [
      'A × 10ⁿ where 1 ≤ A < 10.',
      '45 000 = 4.5 × 10⁴. 0.0036 = 3.6 × 10⁻³.',
      'Multiplying: multiply the numbers, add the powers, then fix A if it goes above 10.',
    ]),
    formulas([
      ['Percentage change = change ÷ original × 100', ''],
      ['Multiplier for +x%: 1 + x/100', '+15% → × 1.15; −20% → × 0.8'],
      ['Compound interest: A = P(1 + r/100)ⁿ', 'P = starting amount, r = rate, n = years'],
      ['Depreciation: A = P(1 − r/100)ⁿ', ''],
      ['Reverse percentage: original = new ÷ multiplier', ''],
    ]),
    example('After a 20% discount, a jacket costs 64. What was the original price?', ['Multiplier = 0.8', '64 ÷ 0.8'], '80'),
    example('500 is invested at 4% compound interest for 3 years. Find the total.', ['500 × 1.04³', '= 500 × 1.124864'], '562.43 (2 d.p.)'),
    list('Bounds', [
      'A length of 8 cm to the nearest cm lies between 7.5 cm and 8.5 cm.',
      'Biggest possible answer for a + b: upper + upper. For a − b: upper − lower. For a ÷ b: upper ÷ lower.',
    ]),
    list('Other bits', [
      'Prime factors: 60 = 2² × 3 × 5. HCF uses shared primes; LCM uses the highest power of each.',
      'Recurring decimals to fractions: x = 0.444..., 10x = 4.444..., so 9x = 4 and x = 4/9.',
      'Fractions: dividing = multiplying by the reciprocal. Mixed numbers → improper first.',
    ]),
  ]),

  section('Algebra and graphs', [
    p('Algebra is just arithmetic with letters. Most mistakes are sign errors, so slow down on negatives.'),
    list('Expanding and factorising', [
      '(x + 3)(x − 5) = x² − 5x + 3x − 15 = x² − 2x − 15.',
      'Difference of two squares: x² − 9 = (x + 3)(x − 3).',
      'Factorise x² + bx + c: find two numbers that multiply to c and add to b.',
      'When a ≠ 1, e.g. 2x² + 7x + 3: multiply a × c = 6, find 6 and 1, split: 2x² + 6x + x + 3 = (2x + 1)(x + 3).',
    ]),
    formulas([
      ['Quadratic formula: x = (−b ± √(b² − 4ac)) ÷ 2a', 'For ax² + bx + c = 0'],
      ['Discriminant: b² − 4ac', '> 0: two roots; = 0: one root; < 0: no real roots'],
      ['Completing the square: x² + bx + c = (x + b/2)² − (b/2)² + c', 'Turning point at (−b/2, c − (b/2)²)'],
    ]),
    example('Solve x² − 5x + 6 = 0.', ['Numbers that multiply to 6 and add to −5: −2 and −3', '(x − 2)(x − 3) = 0'], 'x = 2 or x = 3'),
    example('Solve the simultaneous equations 2x + y = 11 and x − y = 1.', ['Add them: 3x = 12, so x = 4', 'Substitute: 4 − y = 1'], 'x = 4, y = 3'),
    list('Inequalities', [
      'Solve like equations, but flip the sign if you multiply or divide by a negative.',
      'Number line: open circle for < or >, filled circle for ≤ or ≥.',
      'Quadratic inequalities: find the roots, sketch the curve. For x² − 9 < 0, the curve is below the axis between −3 and 3, so −3 < x < 3.',
    ]),
    formulas([
      ['Gradient m = (y₂ − y₁) ÷ (x₂ − x₁)', ''],
      ['Straight line: y = mx + c', 'c = y-intercept'],
      ['Midpoint = ((x₁ + x₂) ÷ 2, (y₁ + y₂) ÷ 2)', ''],
      ['Distance = √((x₂ − x₁)² + (y₂ − y₁)²)', 'Pythagoras on a grid'],
      ['Perpendicular lines: m₁ × m₂ = −1', 'Negative reciprocal: 2 → −1/2'],
    ]),
    list('Functions', [
      'f(x) = 3x − 2 means "multiply by 3, subtract 2". f(4) = 10.',
      'Inverse: swap x and y and rearrange. f⁻¹(x) = (x + 2) ÷ 3.',
      'Composite fg(x) means do g first, then f.',
    ]),
    list('Linear programming (Extended)', [
      'Turn each condition into an inequality, e.g. 2x + y ≤ 20.',
      'Graph them and shade the region you do NOT want, leaving the feasible region.',
      'Test the objective (e.g. profit = 5x + 3y) at each corner of the region. The best value is always at a vertex.',
    ]),
    watch('When you rearrange to make x the subject, do the same operation to the whole of both sides.'),
  ]),

  section('Logarithms', [
    p('Extended only. A logarithm answers the question "what power do I need?". log₂ 8 = 3 because 2³ = 8.'),
    formulas([
      ['aˣ = b ⇔ logₐ b = x', 'The base stays the base'],
      ['log a + log b = log (ab)', ''],
      ['log a − log b = log (a ÷ b)', ''],
      ['n log a = log aⁿ', ''],
      ['logₐ a = 1 and logₐ 1 = 0', ''],
      ['Change of base: logₐ b = log b ÷ log a', 'Use log or ln on your calculator'],
      ['ln x = logₑ x, and ln(eˣ) = x', 'e ≈ 2.718'],
    ]),
    example('Solve 5ˣ = 40.', ['Take logs: x log 5 = log 40', 'x = log 40 ÷ log 5 = 1.602 ÷ 0.699'], 'x ≈ 2.29'),
    example('Solve log x + log 4 = 2.', ['log 4x = 2', '4x = 10² = 100'], 'x = 25'),
    example('A population N = 50 × 2ᵗ. When does it reach 800?', ['2ᵗ = 16', 't = log 16 ÷ log 2'], 't = 4'),
    watch(['log (a + b) is NOT log a + log b.', 'You cannot take the log of zero or a negative number.']),
  ], { level: 'extended' }),

  section('Geometry and trigonometry', [
    p('Learn the angle facts by name, because "give a reason" questions need the exact wording.'),
    list('Angle facts', [
      'Angles on a straight line add to 180°; around a point, 360°; in a triangle, 180°; in a quadrilateral, 360°.',
      'Interior angles of a polygon add to (n − 2) × 180°. Exterior angles add to 360°.',
      'Parallel lines: alternate angles are equal, corresponding angles are equal, co-interior angles add to 180°.',
    ]),
    list('Circle theorems', [
      'The angle in a semicircle is 90°.',
      'The angle at the centre is twice the angle at the circumference.',
      'Angles in the same segment are equal.',
      'Opposite angles in a cyclic quadrilateral add to 180°.',
      'A tangent meets a radius at 90°.',
      'Tangents from an external point are equal in length.',
    ]),
    formulas([
      ['Pythagoras: a² + b² = c²', 'c is the hypotenuse (longest side)'],
      ['SOH CAH TOA', 'sin = opp/hyp, cos = adj/hyp, tan = opp/adj'],
      ['Sine rule: a/sin A = b/sin B', 'Use with a pair of opposite side and angle'],
      ['Cosine rule: a² = b² + c² − 2bc cos A', 'Use with SAS, or all three sides'],
      ['Area of triangle = ½ab sin C', ''],
      ['Circle: C = 2πr, A = πr²', ''],
      ['Arc length = (θ/360) × 2πr; sector area = (θ/360) × πr²', ''],
    ]),
    table(
      ['Shape', 'Volume', 'Surface area'],
      [
        ['Cylinder', 'πr²h', '2πr² + 2πrh'],
        ['Cone', '⅓πr²h', 'πr² + πrl (l = slant height)'],
        ['Sphere', '(4/3)πr³', '4πr²'],
        ['Pyramid', '⅓ × base area × height', 'Add the areas of all faces'],
        ['Prism', 'Area of cross-section × length', 'Add the areas of all faces'],
      ],
    ),
    example('Find the volume of a cone with radius 3 cm and height 10 cm.', ['V = ⅓ × π × 3² × 10', '= 30π'], '94.2 cm³ (3 s.f.)'),
    list('Transformations', [
      'Reflection: give the mirror line (e.g. y = x swaps the coordinates).',
      'Rotation: give the angle, direction and centre. 90° clockwise about the origin: (x, y) → (y, −x).',
      'Translation: give a column vector.',
      'Enlargement (dilation): give the scale factor and centre. Negative scale factors put the image on the other side, upside down.',
      'Reflections, rotations and translations give congruent shapes. Enlargements give similar ones.',
    ]),
    list('Congruence and similarity', [
      'Congruent triangle tests: SSS, SAS, ASA, RHS. Not AAA (that only proves similar).',
      'Similar shapes with length scale factor k: areas scale by k², volumes by k³.',
    ]),
    p('Shapes tessellate if the angles meeting at each point add to 360°. Regular triangles, squares and hexagons tessellate on their own; regular pentagons do not.'),
    p('Bearings are measured clockwise from north and always have three figures (e.g. 045°).'),
  ]),

  section('Vectors and networks', [
    p('Extended only. Vectors have size and direction; networks are about connections.'),
    formulas([
      ['Magnitude of (x, y) = √(x² + y²)', ''],
      ['AB = b − a', 'Vector from A to B'],
      ['Dot product: (a₁, a₂) · (b₁, b₂) = a₁b₁ + a₂b₂', 'Gives a number, not a vector'],
      ['a · b = |a||b| cos θ', 'Use to find the angle between vectors'],
    ]),
    list('Vector facts', [
      'Parallel vectors are multiples of each other: (2, 3) and (6, 9).',
      'Perpendicular vectors have a dot product of 0.',
      'To prove points are collinear, show two vectors are parallel and share a point.',
    ]),
    example('Find k so that (2, k) and (3, 6) are perpendicular.', ['2 × 3 + 6k = 0', '6k = −6'], 'k = −1'),
    terms([
      ['Vertex / edge', 'A point / a connection between two points.'],
      ['Degree', 'Number of edges meeting at a vertex. Total degree = 2 × number of edges.'],
      ['Walk', 'Any route.'],
      ['Trail', 'A route with no repeated edges.'],
      ['Path', 'A route with no repeated vertices.'],
      ['Circuit / cycle', 'A closed trail / a closed path.'],
      ['Eulerian', 'Uses every edge exactly once. Possible if there are 0 odd vertices (circuit) or 2 odd vertices (trail).'],
      ['Hamiltonian', 'Visits every vertex exactly once.'],
      ['Weighted network', 'Edges have values like distance, time or cost.'],
    ]),
    tip('The "Bridges of Königsberg" problem is a classic example: four land masses all with an odd degree, so no route crosses every bridge once.'),
  ], { level: 'extended' }),

  section('Sets and probability', [
    p('Probability is always between 0 (impossible) and 1 (certain). The probabilities of all possible outcomes add up to 1.'),
    terms([
      ['A ∩ B', 'Intersection: in A AND B.'],
      ['A ∪ B', 'Union: in A OR B (or both).'],
      ['A′', 'Complement: NOT in A.'],
      ['n(A)', 'Number of elements in A.'],
      ['ξ or U', 'The universal set: everything being considered.'],
      ['Mutually exclusive', 'Cannot happen at the same time.'],
      ['Independent', 'One does not affect the other.'],
    ]),
    formulas([
      ['P(not A) = 1 − P(A)', ''],
      ['Mutually exclusive: P(A or B) = P(A) + P(B)', ''],
      ['Independent: P(A and B) = P(A) × P(B)', ''],
      ['Addition rule: P(A ∪ B) = P(A) + P(B) − P(A ∩ B)', 'Extended'],
      ['Conditional: P(A | B) = P(A ∩ B) ÷ P(B)', 'Extended'],
    ]),
    example('In a class of 30, 18 play football, 12 play tennis and 5 play both. How many play neither?', ['Football or tennis = 18 + 12 − 5 = 25', '30 − 25'], '5'),
    list('Tree diagrams', [
      'Multiply along the branches; add the end results for "or".',
      'With replacement, the probabilities stay the same on the second set of branches.',
      'Without replacement, the denominator goes down by one, and so does the numerator for the colour already taken.',
    ]),
    example('A bag has 3 red and 2 blue balls. Two are taken without replacement. Find P(both red).', ['P(red first) = 3/5', 'P(red second) = 2/4', '3/5 × 2/4 = 6/20'], '3/10'),
    list('Two-way tables and sample spaces', [
      'Two dice give 36 equally likely outcomes. List them in a 6 × 6 grid.',
      'In two-way tables, read the question carefully: "a girl is chosen" means the denominator is the number of girls, not the total.',
    ]),
    p('Relative frequency (experimental probability) = number of times it happened ÷ number of trials. More trials give a better estimate.'),
  ]),

  section('Statistics', [
    p('Statistics questions reward clear comparisons. When comparing two data sets, always comment on an average AND a measure of spread, in context.'),
    table(
      ['Measure', 'How', 'Good for'],
      [
        ['Mean', 'Total ÷ number of values', 'Uses all the data, but affected by outliers'],
        ['Median', 'Middle value when in order', 'Not affected by outliers'],
        ['Mode', 'Most common value', 'Categorical data'],
        ['Range', 'Highest − lowest', 'Quick, but affected by outliers'],
        ['Interquartile range', 'Upper quartile − lower quartile', 'Spread of the middle 50%'],
        ['Standard deviation', 'Average distance from the mean (Extended)', 'Spread using all the data'],
      ],
    ),
    formulas([
      ['Estimated mean from grouped data = Σ(midpoint × frequency) ÷ Σfrequency', 'Only an estimate: you do not know the exact values'],
      ['Frequency density = frequency ÷ class width', 'For histograms with unequal widths'],
    ]),
    list('Graphs', [
      'Cumulative frequency: plot at the upper end of each class. Median at n/2, quartiles at n/4 and 3n/4.',
      'Box plot: minimum, lower quartile, median, upper quartile, maximum.',
      'Histogram: the AREA of each bar shows the frequency.',
      'Scatter graph: shows correlation. Draw the line of best fit through the mean point (x̄, ȳ).',
    ]),
    list('Correlation', [
      'Positive: both increase. Negative: one increases as the other decreases.',
      'Correlation does not mean causation. A third factor might cause both.',
      'Interpolation (inside the data range) is fairly reliable; extrapolation (outside it) is risky.',
      'Correlation coefficient r (Extended): from −1 to 1. Close to ±1 is strong; close to 0 is weak or none.',
    ]),
    list('Sampling', [
      'Simple random: everyone has an equal chance.',
      'Systematic: every nth item after a random start.',
      'Stratified: each group sampled in proportion to its size. Group sample = (group size ÷ population) × sample size.',
      'Larger samples are more reliable, but a big biased sample is still biased. Low response rates can also cause bias.',
    ]),
    example('A school has 600 boys and 400 girls. How many girls in a stratified sample of 50?', ['400 ÷ 1000 × 50'], '20'),
    tip('Example comparison: "Class A had a higher median (65 vs 58), so on average they scored better, but a larger IQR (20 vs 12), so their scores were less consistent."'),
  ]),

  section('Patterns and sequences', [
    p('Criterion B is the investigating task: you find a pattern, describe it as a rule, test it, then justify why it works. Questions get harder as they go, so show working all the way through.'),
    formulas([
      ['Linear (arithmetic) nth term: an + b', 'a = common difference. 5, 8, 11, 14 → 3n + 2'],
      ['Arithmetic: uₙ = u₁ + (n − 1)d', 'Same thing, different notation'],
      ['Geometric: uₙ = u₁ × rⁿ⁻¹', 'r = common ratio. 3, 6, 12, 24 → 3 × 2ⁿ⁻¹'],
      ['Quadratic nth term: an² + bn + c', 'a = half the second difference'],
    ]),
    example('Find the nth term of 2, 7, 14, 23, 34.', ['First differences: 5, 7, 9, 11', 'Second difference: 2, so a = 1 and the sequence starts n²', 'n²: 1, 4, 9, 16, 25. Subtract: 1, 3, 5, 7, 9 = 2n − 1'], 'n² + 2n − 1'),
    list('What gets the top marks', [
      'Organise your results in a table so the pattern is clear.',
      'Describe the pattern in words, then as a general rule in algebra.',
      'Verify the rule with a NEW case you have not used yet. Show the working.',
      'Justify or prove it: explain WHY it works, ideally with algebra, not just that it works.',
    ]),
    p('Verifying is not proving. Testing ten examples shows the rule works for those ten. A proof shows it works for every case. For example, to prove the sum of two odd numbers is even: (2m + 1) + (2n + 1) = 2(m + n + 1), which is a multiple of 2.'),
    watch('A rule that only works for the numbers you were given is not a general rule. Test it on a new value.'),
  ]),

  section('Maths in real life', [
    p('Criterion D is about applying maths to a real situation: choosing a method, making a model, and judging whether the answer makes sense.'),
    formulas([
      ['Speed = distance ÷ time', 'Convert units: 1 m/s = 3.6 km/h'],
      ['Density = mass ÷ volume', ''],
      ['Pressure = force ÷ area', ''],
      ['Direct proportion: y = kx', 'Inverse proportion: y = k ÷ x'],
      ['Exponential growth: y = a × bˣ (b > 1)', 'Decay when 0 < b < 1'],
    ]),
    example('A car travels 150 km in 2 hours 30 minutes. Find its average speed.', ['2 h 30 min = 2.5 hours', '150 ÷ 2.5'], '60 km/h'),
    example('Which is better value: 500 g for 3.20 or 750 g for 4.50?', ['3.20 ÷ 500 = 0.0064 per g', '4.50 ÷ 750 = 0.0060 per g'], '750 g is better value'),
    list('Modelling', [
      'State your assumptions (e.g. "the car travels at constant speed").',
      'Choose a model that fits: linear, quadratic, exponential.',
      'Use it to make predictions.',
      'Evaluate: is the answer realistic? What are the limitations? How could the model be improved?',
    ]),
    list('Units and accuracy', [
      'Area units square: 1 m² = 10 000 cm². Volume units cube: 1 m³ = 1 000 000 cm³.',
      '1 litre = 1000 cm³.',
      'Round to a sensible accuracy for the context: you cannot buy 3.7 tins of paint.',
    ]),
    list('Finance', [
      'Simple interest: same amount every year. Compound interest: interest on the interest.',
      'Exchange rates: if 1 USD = 3.67 AED, then 50 USD = 183.50 AED.',
    ]),
    tip('A reflection paragraph at the end ("my model assumes... in reality... so the answer is probably an overestimate") is often where the top marks are.'),
  ]),
]
