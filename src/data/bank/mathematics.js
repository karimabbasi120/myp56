import { bank } from './make'

const { q: raw, list } = bank('mathematics', 'math2')

// Standard questions are shown to everyone. Extended-only ones are hidden from
// Standard students.
const BOTH = { levels: ['standard', 'extended'] }
const EXT = { levels: ['extended'] }
const q = (c, t, p, o, e) => raw(c, t, p, o, e, BOTH)
const x = (c, t, p, o, e) => raw(c, t, p, o, e, EXT)

/* ---------- A: Number ---------- */
q('A', 'Fractions', 'Work out 2⅓ ÷ 1¾.',
  ['4/3', '7/4', '49/12', '3/4'],
  'Convert to improper fractions: 7/3 ÷ 7/4 = 7/3 × 4/7 = 4/3.')
q('A', 'Percentages', 'A jacket costs 240 after a 20% discount. What was the original price?',
  ['300', '288', '260', '192'],
  'After a 20% discount you pay 80%. So 0.8 × original = 240, giving 240 ÷ 0.8 = 300. Adding 20% to 240 is a common mistake.')
q('A', 'Percentages', 'A population of 5000 increases by 10% one year and then decreases by 10% the next. What is the population now?',
  ['4950', '5000', '5050', '4500'],
  '5000 × 1.1 = 5500, then 5500 × 0.9 = 4950. Percentage changes are multiplied, not added.')
q('A', 'Reverse percentages', 'After 5% tax is added, a price is 63. What was the price before tax?',
  ['60', '59.85', '66.15', '58'],
  '1.05 × price = 63, so price = 63 ÷ 1.05 = 60.')
q('A', 'Depreciation', 'A car worth 20 000 loses 15% of its value each year. What is it worth after 2 years?',
  ['14 450', '14 000', '17 000', '15 500'],
  '20 000 × 0.85² = 20 000 × 0.7225 = 14 450.')
q('A', 'Standard form', 'Calculate (3 × 10⁴) × (5 × 10⁶) in standard form.',
  ['1.5 × 10¹¹', '15 × 10¹⁰', '1.5 × 10²⁴', '8 × 10¹⁰'],
  '3 × 5 = 15 and 10⁴ × 10⁶ = 10¹⁰. 15 × 10¹⁰ is not standard form, so rewrite as 1.5 × 10¹¹.')
q('A', 'Standard form', 'Write 0.000 407 in standard form.',
  ['4.07 × 10⁻⁴', '4.07 × 10⁴', '40.7 × 10⁻⁵', '4.07 × 10⁻³'],
  'Move the decimal point 4 places to get 4.07. The number is small, so the power is negative.')
q('A', 'Indices', 'Simplify (2x³)⁴.',
  ['16x¹²', '8x⁷', '2x¹²', '16x⁷'],
  'Raise both parts to the power 4: 2⁴ = 16 and (x³)⁴ = x¹².')
q('A', 'Indices', 'Evaluate 27^(2/3).',
  ['9', '18', '3', '81'],
  'The denominator is the root and the numerator is the power: the cube root of 27 is 3, and 3² = 9.')
q('A', 'Indices', 'Evaluate 4⁻².',
  ['1/16', '−16', '−8', '1/8'],
  'A negative power means the reciprocal: 4⁻² = 1/4² = 1/16. It is never negative.')
q('A', 'Prime factors', 'Find the HCF of 72 and 120.',
  ['24', '12', '6', '360'],
  '72 = 2³ × 3² and 120 = 2³ × 3 × 5. The HCF uses the lowest powers of shared primes: 2³ × 3 = 24. The LCM would be 360.')
q('A', 'Bounds', 'A length is 8.4 cm, correct to 1 decimal place. What is its upper bound?',
  ['8.45 cm', '8.5 cm', '8.49 cm', '8.44 cm'],
  'Half of the 0.1 accuracy is 0.05, so the bounds are 8.35 cm and 8.45 cm.')
q('A', 'Surds', 'Simplify √50.',
  ['5√2', '25√2', '2√5', '10√5'],
  '√50 = √(25 × 2) = 5√2. Look for the largest square factor.')
x('A', 'Surds', 'Rationalise the denominator of 6/√3.',
  ['2√3', '6√3', '√3/6', '3√2'],
  'Multiply top and bottom by √3: 6√3/3 = 2√3.')
x('A', 'Recurring decimals', 'Write 0.4̇ (0.444…) as a fraction.',
  ['4/9', '4/10', '2/5', '44/100'],
  'Let x = 0.444… Then 10x = 4.444… Subtract: 9x = 4, so x = 4/9.')

/* ---------- A: Algebra ---------- */
q('A', 'Expanding', 'Expand and simplify (x + 5)(x − 3).',
  ['x² + 2x − 15', 'x² − 15', 'x² + 8x − 15', 'x² − 2x − 15'],
  'x² − 3x + 5x − 15 = x² + 2x − 15.')
q('A', 'Expanding', 'Expand (2x − 3)².',
  ['4x² − 12x + 9', '4x² + 9', '4x² − 9', '2x² − 12x + 9'],
  '(2x − 3)(2x − 3) = 4x² − 6x − 6x + 9. Squaring a bracket is never just squaring each term.')
q('A', 'Factorising', 'Factorise x² − 7x + 12.',
  ['(x − 3)(x − 4)', '(x + 3)(x + 4)', '(x − 2)(x − 6)', '(x − 12)(x + 1)'],
  'Find two numbers that multiply to 12 and add to −7: −3 and −4.')
q('A', 'Factorising', 'Factorise x² − 49.',
  ['(x + 7)(x − 7)', '(x − 7)²', '(x + 7)²', 'x(x − 49)'],
  'This is a difference of two squares: a² − b² = (a + b)(a − b).')
q('A', 'Linear equations', 'Solve 3(x − 4) = x + 6.',
  ['x = 9', 'x = 5', 'x = 1', 'x = 18'],
  '3x − 12 = x + 6, so 2x = 18 and x = 9.')
q('A', 'Linear equations', 'Solve (x + 2)/3 = (x − 1)/2.',
  ['x = 7', 'x = 1', 'x = −7', 'x = 5'],
  'Multiply both sides by 6: 2(x + 2) = 3(x − 1), so 2x + 4 = 3x − 3 and x = 7.')
q('A', 'Rearranging', 'Make r the subject of A = πr².',
  ['r = √(A/π)', 'r = A/π²', 'r = √A/π', 'r = A − π'],
  'Divide by π to get r² = A/π, then take the square root.')
q('A', 'Inequalities', 'Solve 5 − 2x > 11.',
  ['x < −3', 'x > −3', 'x < 3', 'x > 3'],
  '−2x > 6. Dividing by a negative number reverses the inequality sign, so x < −3.')
q('A', 'Quadratics', 'Solve x² + x − 20 = 0.',
  ['x = 4 or x = −5', 'x = −4 or x = 5', 'x = 2 or x = −10', 'x = 20 or x = −1'],
  'Factorise: (x + 5)(x − 4) = 0, so x = −5 or x = 4.')
x('A', 'Quadratic formula', 'Solve 2x² − 3x − 4 = 0, giving answers to 2 decimal places.',
  ['x = 2.35 or x = −0.85', 'x = 1.85 or x = −1.35', 'x = 2.85 or x = −0.35', 'x = 0.85 or x = −2.35'],
  'x = (3 ± √(9 + 32)) ÷ 4 = (3 ± √41) ÷ 4, giving 2.35 and −0.85.')
x('A', 'Completing the square', 'Write x² + 6x + 1 in the form (x + a)² + b.',
  ['(x + 3)² − 8', '(x + 3)² + 1', '(x + 6)² − 35', '(x + 3)² + 10'],
  'Halve 6 to get 3: (x + 3)² = x² + 6x + 9. To get +1, subtract 8.')
x('A', 'Discriminant', 'How many real solutions does x² + 4x + 7 = 0 have?',
  ['None', 'One', 'Two', 'Infinitely many'],
  'b² − 4ac = 16 − 28 = −12. A negative discriminant means no real solutions, so the graph does not cross the x-axis.')
q('A', 'Simultaneous equations', 'Solve: 2x + y = 11 and x − y = 1.',
  ['x = 4, y = 3', 'x = 3, y = 5', 'x = 5, y = 1', 'x = 6, y = −1'],
  'Add the equations to eliminate y: 3x = 12, so x = 4, and then y = 3.')
x('A', 'Algebraic fractions', 'Simplify (x² − 9)/(x² + 3x).',
  ['(x − 3)/x', '(x + 3)/x', '−3/x', '(x − 9)/3x'],
  'Factorise: (x + 3)(x − 3) ÷ x(x + 3). Cancel (x + 3) to get (x − 3)/x.')
x('A', 'Functions', 'If f(x) = 2x + 1 and g(x) = x², find fg(3).',
  ['19', '49', '13', '10'],
  'Apply g first: g(3) = 9. Then f(9) = 2 × 9 + 1 = 19.')
x('A', 'Inverse functions', 'Find the inverse of f(x) = (x − 4)/3.',
  ['f⁻¹(x) = 3x + 4', 'f⁻¹(x) = 3x − 4', 'f⁻¹(x) = (x + 4)/3', 'f⁻¹(x) = 3/(x − 4)'],
  'Write y = (x − 4)/3, swap x and y, and rearrange: x = (y − 4)/3, so y = 3x + 4.')
x('A', 'Logarithms', 'Solve 2ˣ = 32.',
  ['x = 5', 'x = 16', 'x = 6', 'x = 4'],
  '32 = 2⁵, so x = 5. Equivalently, x = log₂ 32.')
q('A', 'Straight lines', 'What is the gradient of the line through (1, 2) and (4, 11)?',
  ['3', '1/3', '9', '−3'],
  'Gradient = change in y ÷ change in x = (11 − 2) ÷ (4 − 1) = 9 ÷ 3 = 3.')
q('A', 'Straight lines', 'Which line is parallel to y = 4x − 2?',
  ['y = 4x + 7', 'y = −4x − 2', 'y = ¼x + 1', 'y = 2x − 4'],
  'Parallel lines have the same gradient. Only y = 4x + 7 has gradient 4.')
x('A', 'Perpendicular lines', 'A line has gradient 2/3. What is the gradient of a line perpendicular to it?',
  ['−3/2', '3/2', '−2/3', '2/3'],
  'Perpendicular gradients multiply to −1, so take the negative reciprocal: −3/2.')

/* ---------- A: Geometry and measure ---------- */
q('A', 'Angles', 'Each interior angle of a regular polygon is 150°. How many sides does it have?',
  ['12', '10', '15', '6'],
  'Exterior angle = 180° − 150° = 30°. Exterior angles sum to 360°, so 360 ÷ 30 = 12 sides.')
q('A', 'Angles', 'In parallel lines cut by a transversal, alternate angles are…',
  ['equal', 'add to 180°', 'add to 90°', 'unrelated'],
  'Alternate angles (Z-shape) are equal. Co-interior angles (C-shape) add to 180°.')
q('A', 'Pythagoras', 'A right-angled triangle has shorter sides of 9 cm and 12 cm. How long is the hypotenuse?',
  ['15 cm', '21 cm', '10.8 cm', '225 cm'],
  'c² = 9² + 12² = 81 + 144 = 225, so c = 15 cm.')
q('A', 'Pythagoras', 'A ladder 5 m long reaches 4.8 m up a wall. How far is its foot from the wall?',
  ['1.4 m', '0.2 m', '6.9 m', '1.96 m'],
  'Shorter side: √(5² − 4.8²) = √(25 − 23.04) = √1.96 = 1.4 m.')
q('A', 'Area', 'Find the area of a trapezium with parallel sides 6 cm and 10 cm and height 4 cm.',
  ['32 cm²', '64 cm²', '240 cm²', '20 cm²'],
  'Area = ½(a + b)h = ½ × 16 × 4 = 32 cm².')
q('A', 'Circles', 'Find the area of a circle with diameter 10 cm, to 1 decimal place.',
  ['78.5 cm²', '314.2 cm²', '31.4 cm²', '15.7 cm²'],
  'Radius = 5 cm. Area = πr² = 25π = 78.5 cm². Using the diameter instead of the radius gives 314.2.')
q('A', 'Arcs and sectors', 'Find the area of a sector with radius 6 cm and angle 60°, in terms of π.',
  ['6π cm²', '36π cm²', '2π cm²', '12π cm²'],
  'Area = (60/360) × π × 6² = (1/6) × 36π = 6π cm².')
q('A', 'Volume', 'What is the volume of a cylinder with radius 3 cm and height 10 cm, in terms of π?',
  ['90π cm³', '30π cm³', '60π cm³', '900π cm³'],
  'V = πr²h = π × 9 × 10 = 90π cm³.')
x('A', 'Volume', 'Find the volume of a cone with radius 6 cm and height 10 cm, in terms of π.',
  ['120π cm³', '360π cm³', '60π cm³', '40π cm³'],
  'V = ⅓πr²h = ⅓ × π × 36 × 10 = 120π cm³. A cone is one third of the cylinder with the same base and height.')
x('A', 'Surface area', 'What is the surface area of a sphere with radius 3 cm, in terms of π?',
  ['36π cm²', '12π cm²', '27π cm²', '9π cm²'],
  'Surface area = 4πr² = 4π × 9 = 36π cm².')
q('A', 'Similarity', 'Two similar shapes have a length ratio of 1 : 3. What is the ratio of their areas?',
  ['1 : 9', '1 : 3', '1 : 6', '1 : 27'],
  'Area scale factor = (length scale factor)², so 3² = 9. Volume would scale by 3³ = 27.')
q('A', 'Trigonometry', 'In a right-angled triangle, the side opposite angle θ is 7 cm and the hypotenuse is 14 cm. What is θ?',
  ['30°', '60°', '45°', '26.6°'],
  'sin θ = opposite ÷ hypotenuse = 7 ÷ 14 = 0.5, so θ = 30°.')
q('A', 'Trigonometry', 'A ramp rises 1.2 m over a horizontal distance of 5 m. What is the angle of the ramp to 1 decimal place?',
  ['13.5°', '13.9°', '76.5°', '14.0°'],
  'tan θ = 1.2 ÷ 5 = 0.24, so θ = tan⁻¹(0.24) = 13.5°.')
q('A', 'Bearings', 'The bearing of B from A is 070°. What is the bearing of A from B?',
  ['250°', '110°', '290°', '070°'],
  'The back bearing is the bearing ± 180°: 70° + 180° = 250°.')
x('A', 'Sine rule', 'In triangle ABC, a = 8 cm, angle A = 30° and angle B = 45°. Find b to 3 significant figures.',
  ['11.3 cm', '5.66 cm', '16.0 cm', '9.80 cm'],
  'b/sin B = a/sin A, so b = 8 × sin 45° ÷ sin 30° = 8 × 0.7071 ÷ 0.5 = 11.3 cm.')
x('A', 'Cosine rule', 'Find side c when a = 5, b = 7 and angle C = 60°.',
  ['√39', '√74', '√109', '6'],
  'c² = a² + b² − 2ab cos C = 25 + 49 − 70 × 0.5 = 39, so c = √39 ≈ 6.24.')
x('A', 'Area of a triangle', 'Find the area of a triangle with sides 8 cm and 10 cm and an included angle of 30°.',
  ['20 cm²', '40 cm²', '34.6 cm²', '80 cm²'],
  'Area = ½ab sin C = ½ × 8 × 10 × 0.5 = 20 cm².')
x('A', 'Vectors', 'If a = (3, −1) and b = (−2, 4), what is 2a + b?',
  ['(4, 2)', '(1, 3)', '(4, −6)', '(8, 2)'],
  '2a = (6, −2). Adding b gives (6 − 2, −2 + 4) = (4, 2).')
q('A', 'Transformations', 'Point (3, 5) is reflected in the line y = x. Where does it go?',
  ['(5, 3)', '(−3, 5)', '(3, −5)', '(−5, −3)'],
  'Reflecting in y = x swaps the coordinates.')
q('A', 'Circle theorems', 'An angle at the centre of a circle is 110°. What is the angle at the circumference subtended by the same arc?',
  ['55°', '110°', '220°', '70°'],
  'The angle at the centre is twice the angle at the circumference.')
q('A', 'Circle theorems', 'Opposite angles in a cyclic quadrilateral…',
  ['add up to 180°', 'are equal', 'add up to 360°', 'add up to 90°'],
  'A cyclic quadrilateral has all four vertices on the circle. Its opposite angles are supplementary.')

/* ---------- A: Statistics and probability ---------- */
q('A', 'Averages', 'The mean of five numbers is 12. Four of them are 10, 15, 9 and 14. What is the fifth?',
  ['12', '10', '60', '48'],
  'The total must be 5 × 12 = 60. The four given add to 48, so the fifth is 60 − 48 = 12.')
q('A', 'Averages', 'Which average is best for house prices in an area with a few very expensive mansions?',
  ['The median, as it is not affected by extreme values', 'The mean, as it uses every value in the data', 'The mode, as it shows the most common price', 'The range, as it shows how spread out prices are'],
  'A few very high values pull the mean up. The median shows a more typical price.')
q('A', 'Grouped data', 'Why is the mean from a grouped frequency table only an estimate?',
  ['The exact values in each group are unknown, so midpoints are used', 'The frequencies are rounded to the nearest whole number', 'The class widths are not all the same size in every table', 'The groups overlap, so some values are counted twice'],
  'Using midpoints assumes values are spread evenly within each class.')
q('A', 'Probability', 'A bag has 4 red and 6 blue counters. Two are taken without replacement. What is P(both red)?',
  ['2/15', '4/25', '1/5', '12/90'],
  'P = 4/10 × 3/9 = 12/90 = 2/15. After one red is removed, there are 3 red out of 9.')
q('A', 'Probability', 'The probability that it rains tomorrow is 0.35. What is the probability it does not rain?',
  ['0.65', '0.35', '0.5', '1.35'],
  'Probabilities of all outcomes add up to 1: 1 − 0.35 = 0.65.')
q('A', 'Probability', 'Two fair dice are rolled. What is the probability that the total is 7?',
  ['1/6', '1/12', '7/36', '1/36'],
  'There are 36 equally likely outcomes, and 6 give a total of 7 (1+6, 2+5, 3+4, 4+3, 5+2, 6+1). 6/36 = 1/6.')
q('A', 'Venn diagrams', 'In a class of 30, 18 play football, 12 play tennis and 5 play both. How many play neither?',
  ['5', '0', '7', '10'],
  'Football or tennis = 18 + 12 − 5 = 25. Neither = 30 − 25 = 5.')
x('A', 'Conditional probability', 'Of 50 students, 20 study French. Of those, 8 also study Spanish. A student is chosen from the French group. What is P(Spanish)?',
  ['2/5', '4/25', '8/50', '8/30'],
  'Given French, the sample space is the 20 French students, so P = 8/20 = 2/5.')
x('A', 'Cumulative frequency', 'On a cumulative frequency graph for 80 students, the median is read at a cumulative frequency of…',
  ['40', '20', '60', '80'],
  'The median is half the total: 80 ÷ 2 = 40. The quartiles are read at 20 and 60.')
x('A', 'Histograms', 'In a histogram with unequal class widths, the height of each bar represents…',
  ['frequency density (frequency ÷ class width)', 'frequency (the number in each class)', 'cumulative frequency (the running total)', 'class width (the size of each interval)'],
  'The area of each bar shows the frequency, so the height must be frequency ÷ class width.')

/* ---------- B: Investigating patterns ---------- */
q('B', 'Sequences', 'Find the nth term of 5, 8, 11, 14, …',
  ['3n + 2', 'n + 3', '3n + 5', '5n + 3'],
  'The difference is 3, so start with 3n. When n = 1, 3n = 3, but the term is 5, so add 2.')
q('B', 'Sequences', 'Is 100 a term in the sequence with nth term 4n − 1?',
  ['No, because 4n = 101 gives a non-integer n', 'Yes, it is the 25th term', 'Yes, it is the 26th term', 'No, the sequence is decreasing'],
  'Set 4n − 1 = 100, so n = 25.25. The position must be a whole number, so 100 is not in the sequence.')
q('B', 'Sequences', 'Find the nth term of 20, 17, 14, 11, …',
  ['23 − 3n', '3n + 17', '20 − 3n', '−3n + 20'],
  'The difference is −3, so start with −3n. When n = 1 we need 20, so add 23: 23 − 3n.')
q('B', 'Quadratic sequences', 'What is the next term in 2, 6, 12, 20, 30, …?',
  ['42', '40', '36', '44'],
  'The differences are 4, 6, 8, 10, so the next difference is 12: 30 + 12 = 42. The nth term is n(n + 1).')
q('B', 'Quadratic sequences', 'A sequence has second differences of 2. What is the coefficient of n² in its nth term?',
  ['1', '2', '4', '0.5'],
  'The coefficient of n² is half the second difference: 2 ÷ 2 = 1.')
q('B', 'Geometric sequences', 'What is the next term in 3, 6, 12, 24, …?',
  ['48', '30', '36', '27'],
  'Each term is multiplied by 2. This is a geometric sequence with nth term 3 × 2ⁿ⁻¹.')
q('B', 'Patterns', 'Pattern 1 uses 4 matchsticks, pattern 2 uses 7 and pattern 3 uses 10. How many matchsticks are in pattern 50?',
  ['151', '150', '154', '200'],
  'The nth term is 3n + 1, so pattern 50 uses 3 × 50 + 1 = 151.')
q('B', 'Generalisation', 'A student finds that 1 + 3 = 4, 1 + 3 + 5 = 9 and 1 + 3 + 5 + 7 = 16. What is the general rule for the sum of the first n odd numbers?',
  ['n²', '2n − 1', 'n² + 1', '2n'],
  'The sums are square numbers: 1, 4, 9, 16. So the sum of the first n odd numbers is n².')
q('B', 'Justification', 'Which is the best way to prove that the sum of two odd numbers is always even?',
  ['Write them as 2a + 1 and 2b + 1. Their sum is 2(a + b + 1), a multiple of 2', 'Show that 3 + 5 = 8, 7 + 9 = 16 and 11 + 13 = 24 are all even numbers', 'Write them as a and b. Their sum is a + b, which is even when both are odd', 'Write them as 2a and 2b. Their sum is 2(a + b), which is a multiple of 2'],
  'Examples cannot prove a rule for all numbers. Algebra shows it is true in every case.')
q('B', 'Proof', 'Which expression always gives an even number for any integer n?',
  ['n(n + 1)', 'n² + 1', '2n + 1', 'n + 3'],
  'n(n + 1) is the product of two consecutive integers, and one of them must be even.')
q('B', 'Verification', 'A student\'s rule for a pattern is T = 2n + 3. Pattern 4 should have 11 tiles but the student counts 12. What should they do?',
  ['Recheck the pattern and test the rule on more cases before changing it', 'Ignore pattern 4, since the rule works for patterns 1, 2 and 3', 'Assume the rule is proven, since it worked for the first three', 'Change the rule to T = 3n, since 3 × 4 = 12 matches the count'],
  'In criterion B, you verify your rule by testing it against further cases. If it fails, refine it and explain why.')
x('B', 'Fibonacci-type sequences', 'In a Fibonacci-type sequence each term is the sum of the two before. The first two terms are a and b. What is the 5th term?',
  ['2a + 3b', 'a + 2b', '3a + 5b', '5a + 8b'],
  'Terms: a, b, a + b, a + 2b, 2a + 3b.')
x('B', 'Number patterns', 'Triangular numbers are 1, 3, 6, 10, 15, … What is the nth triangular number?',
  ['n(n + 1)/2', 'n²', '2n − 1', 'n(n − 1)'],
  'Adding the numbers 1 to n gives n(n + 1)/2. Check: n = 4 gives 4 × 5 ÷ 2 = 10.')
q('B', 'Investigation', 'A student counts the diagonals in polygons: 4 sides give 2, 5 sides give 5 and 6 sides give 9. Which formula fits?',
  ['n(n − 3)/2', 'n − 2', '2n − 6', 'n² − 14'],
  'Each vertex joins to n − 3 others by a diagonal, and each diagonal is counted twice. Check: n = 6 gives 6 × 3 ÷ 2 = 9.')

/* ---------- D: Applying mathematics in real-life contexts ---------- */
q('D', 'Finance', 'You invest 2000 at 4% compound interest per year. How much do you have after 3 years, to the nearest whole number?',
  ['2250', '2240', '2080', '2160'],
  '2000 × 1.04³ = 2249.73, which rounds to 2250. Simple interest would give 2240.')
q('D', 'Best value', 'Which is the best value: 500 g for 3.20, 750 g for 4.50 or 1 kg for 6.20?',
  ['750 g for 4.50', '500 g for 3.20', '1 kg for 6.20', 'They are all the same'],
  'Price per 100 g: 0.64, 0.60 and 0.62. The 750 g pack is cheapest per gram.')
q('D', 'Speed', 'A plane flies 1500 km at an average speed of 600 km/h. How long does the flight take?',
  ['2 h 30 min', '2 h 50 min', '0.4 h', '9 h'],
  'Time = distance ÷ speed = 1500 ÷ 600 = 2.5 hours, which is 2 hours 30 minutes, not 2 hours 50 minutes.')
q('D', 'Density', 'A gold bar has a mass of 1930 g and a volume of 100 cm³. What is its density?',
  ['19.3 g/cm³', '193 000 g/cm³', '0.0518 g/cm³', '1830 g/cm³'],
  'Density = mass ÷ volume = 1930 ÷ 100 = 19.3 g/cm³.')
q('D', 'Exchange rates', '1 USD = 3.67 AED. How many USD would you get for 550 AED, to 2 decimal places?',
  ['149.86 USD', '2018.50 USD', '153.67 USD', '546.33 USD'],
  'You are converting AED to USD, so divide: 550 ÷ 3.67 = 149.86.')
q('D', 'Scale', 'On a map with scale 1 : 25 000, two towns are 8 cm apart. What is the real distance?',
  ['2 km', '20 km', '200 m', '0.2 km'],
  '8 × 25 000 = 200 000 cm = 2000 m = 2 km.')
q('D', 'Modelling', 'A phone plan costs 20 per month plus 0.10 per minute. Which equation models the monthly cost C for m minutes?',
  ['C = 20 + 0.10m', 'C = 0.10 + 20m', 'C = 20m', 'C = 20.10m'],
  'The fixed charge is the constant term and the cost per minute is the gradient.')
q('D', 'Modelling', 'A ball\'s height is modelled by h = 20t − 5t². When does it hit the ground (after being thrown)?',
  ['t = 4 s', 't = 2 s', 't = 20 s', 't = 5 s'],
  'Set h = 0: 5t(4 − t) = 0, so t = 0 (when it is thrown) or t = 4 s.')
q('D', 'Modelling', 'The ball model h = 20t − 5t² gives a maximum height of 20 m. What is one limitation of this model?',
  ['It ignores air resistance', 'It uses algebra', 'It gives a whole number', 'Balls do not go up'],
  'In criterion D, you judge whether the answer makes sense in real life and discuss what the model leaves out.')
q('D', 'Measurement', 'A room is 4.5 m by 3.2 m. Flooring is sold in packs covering 2.4 m². How many packs are needed?',
  ['6', '5', '7', '14.4'],
  'Area = 14.4 m². 14.4 ÷ 2.4 = 6 packs exactly. In real life, you might buy one extra pack for cutting waste.')
q('D', 'Proportion', 'A recipe for 4 people uses 300 g of flour. How much flour is needed for 10 people?',
  ['750 g', '1200 g', '600 g', '3000 g'],
  '300 ÷ 4 = 75 g per person. 75 × 10 = 750 g.')
q('D', 'Inverse proportion', '6 workers take 10 days to build a wall. How long would 4 workers take at the same rate?',
  ['15 days', '6.7 days', '12 days', '8 days'],
  'Total work = 6 × 10 = 60 worker-days. 60 ÷ 4 = 15 days. Fewer workers means more time.')
q('D', 'Statistics in context', 'A survey of 50 gym members finds that 80% exercise daily. Why might this not represent the whole town?',
  ['The sample is biased towards people who already like exercise', 'The sample is too large to give a reliable percentage', 'The sample is too small, since 50 is less than 100', '80% is too high, so some members must have lied'],
  'A biased sample does not represent the population. Random sampling across the town would be fairer.')
q('D', 'Rates', 'A tap fills a 120-litre tank at 8 litres per minute. How long does it take to fill?',
  ['15 minutes', '960 minutes', '12 minutes', '0.07 minutes'],
  'Time = volume ÷ rate = 120 ÷ 8 = 15 minutes.')
x('D', 'Exponential growth', 'A bacteria population doubles every 3 hours, starting at 500. Which model gives the population after t hours?',
  ['P = 500 × 2^(t/3)', 'P = 500 + 2t', 'P = 500 × 3ᵗ', 'P = 2 × 500^(t/3)'],
  'Each 3 hours multiplies by 2, so the number of doublings is t/3.')
x('D', 'Optimisation', 'A farmer has 40 m of fencing to make a rectangular pen. What dimensions give the largest area?',
  ['10 m by 10 m', '15 m by 5 m', '18 m by 2 m', '20 m by 20 m'],
  'Area = x(20 − x), which is greatest when x = 10. A square gives the largest area for a fixed perimeter.')

export const MATHEMATICS_BANK = list
