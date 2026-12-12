import { bank } from './make'

// Second maths set, following a G10 Standard + Extended topic list:
// coordinate geometry, inequalities, sets, probability, statistics,
// logarithms, 3D shapes, transformations, networks and vectors.
const { q: raw, list } = bank('mathematics', 'math3')
const BOTH = { levels: ['standard', 'extended'] }
const EXT = { levels: ['extended'] }
const q = (c, t, p, o, e) => raw(c, t, p, o, e, BOTH)
const x = (c, t, p, o, e) => raw(c, t, p, o, e, EXT)

/* ---------- Coordinate geometry ---------- */
q('A', 'Coordinate geometry', 'What is the distance between (1, 2) and (7, 10)?',
  ['10', '14', '8', '100'],
  'd = √((7 − 1)² + (10 − 2)²) = √(36 + 64) = √100 = 10.')
q('A', 'Coordinate geometry', 'What is the midpoint of (−2, 5) and (6, −1)?',
  ['(2, 2)', '(4, 4)', '(2, 3)', '(8, −6)'],
  'Average the x values and the y values: ((−2 + 6) ÷ 2, (5 + (−1)) ÷ 2) = (2, 2).')
q('A', 'Coordinate geometry', 'What is the gradient of the line through (2, 3) and (6, 11)?',
  ['2', '½', '8', '−2'],
  'Gradient = change in y ÷ change in x = (11 − 3) ÷ (6 − 2) = 8 ÷ 4 = 2.')
q('A', 'Inequalities', 'Solve 3x − 4 > 11.',
  ['x > 5', 'x < 5', 'x > 7/3', 'x > 15'],
  'Add 4: 3x > 15. Divide by 3: x > 5. On a number line, use an open circle at 5 with an arrow to the right.')
q('A', 'Inequalities', 'Solve −2x ≤ 8.',
  ['x ≥ −4', 'x ≤ −4', 'x ≥ 4', 'x ≤ 4'],
  'Dividing by a negative number flips the inequality sign: x ≥ −4.')
q('A', 'Inequalities', 'On a number line, which shows x ≥ 3?',
  ['A filled circle at 3 with an arrow to the right', 'An open circle at 3 with an arrow to the right', 'A filled circle at 3 with an arrow to the left', 'An open circle at 3 with an arrow to the left'],
  'A filled (closed) circle means the number is included (≥ or ≤). An open circle means it is not (> or <).')
x('A', 'Perpendicular lines', 'A line has equation y = 4x − 1. What is the gradient of a line perpendicular to it?',
  ['−¼', '4', '−4', '¼'],
  'Perpendicular gradients multiply to −1, so take the negative reciprocal of 4: −¼.')
x('A', 'Non-linear inequalities', 'Solve x² − 9 < 0.',
  ['−3 < x < 3', 'x < −3 or x > 3', 'x < 3', 'x > −3'],
  'x² − 9 = 0 at x = ±3. The parabola is below the x-axis between the roots, so −3 < x < 3.')
x('A', 'Non-linear inequalities', 'Solve x² − 5x + 6 ≥ 0.',
  ['x ≤ 2 or x ≥ 3', '2 ≤ x ≤ 3', 'x ≥ 2', 'x ≤ 3'],
  'Factorise: (x − 2)(x − 3) ≥ 0. The U-shaped graph is above the axis outside the roots, so x ≤ 2 or x ≥ 3.')
x('D', 'Linear programming', 'In linear programming, the best solution (maximum or minimum) is usually found…',
  ['at a vertex of the feasible region', 'at the centre of the feasible region', 'anywhere outside the feasible region', 'where the line crosses the y-axis'],
  'The feasible region is the area satisfying all constraints. Check the objective function at each corner point to find the optimum.')
x('D', 'Linear programming', 'A baker makes x cakes and y pies. Each cake needs 2 eggs and each pie 1 egg. She has 20 eggs. Which inequality shows this?',
  ['2x + y ≤ 20', 'x + 2y ≤ 20', '2x + y ≥ 20', 'x + y ≤ 20'],
  'Eggs used = 2 per cake + 1 per pie = 2x + y. She cannot use more than 20, so 2x + y ≤ 20.')

/* ---------- Sets and probability ---------- */
q('A', 'Sets', 'A = {1, 2, 3, 4} and B = {3, 4, 5}. What is A ∩ B?',
  ['{3, 4}', '{1, 2, 3, 4, 5}', '{1, 2}', '{5}'],
  '∩ means intersection: elements in both sets. ∪ means union: elements in either set.')
q('A', 'Sets', 'A = {1, 2, 3, 4} and B = {3, 4, 5}. What is n(A ∪ B)?',
  ['5', '7', '2', '4'],
  'A ∪ B = {1, 2, 3, 4, 5}, which has 5 elements. n( ) means the number of elements.')
q('A', 'Sets', 'In a class of 30, 18 play football, 12 play tennis and 5 play both. How many play neither?',
  ['5', '0', '7', '10'],
  'Football or tennis = 18 + 12 − 5 = 25 (subtract the overlap so it is not counted twice). Neither = 30 − 25 = 5.')
q('A', 'Sets', 'What does A′ mean?',
  ['Everything not in A', 'Everything in A and B', 'The number of elements in A', 'Everything in A, counted twice'],
  'A′ is the complement of A. On a Venn diagram, shade everything outside circle A.')
q('A', 'Probability', 'Two fair coins are flipped. What is the probability of getting exactly one head?',
  ['½', '¼', '¾', '⅓'],
  'The sample space is HH, HT, TH, TT. Two of the four outcomes have exactly one head: 2/4 = ½.')
q('A', 'Probability', 'Two dice are rolled. What is the probability that the total is 7?',
  ['1/6', '7/36', '1/12', '1/11'],
  'In the 6 × 6 sample space, 6 pairs make 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). 6/36 = 1/6.')
q('A', 'Tree diagrams', 'A bag has 3 red and 2 blue balls. One is taken and replaced, then another is taken. What is P(both red)?',
  ['9/25', '6/20', '3/5', '6/25'],
  'With replacement, the probabilities stay the same: 3/5 × 3/5 = 9/25. Multiply along the branches.')
q('A', 'Tree diagrams', 'A bag has 3 red and 2 blue balls. Two are taken without replacement. What is P(both red)?',
  ['3/10', '9/25', '6/25', '1/2'],
  'First red: 3/5. Then 2 red are left out of 4: 2/4. 3/5 × 2/4 = 6/20 = 3/10.')
q('A', 'Mutually exclusive events', 'Events A and B are mutually exclusive. P(A) = 0.3 and P(B) = 0.45. What is P(A or B)?',
  ['0.75', '0.135', '0.15', '0.25'],
  'Mutually exclusive events cannot happen together, so P(A or B) = P(A) + P(B) = 0.75.')
q('A', 'Two-way tables', 'Of 40 students, 15 are girls who walk to school and 25 are girls in total. A girl is chosen at random. What is P(she walks)?',
  ['3/5', '3/8', '15/40', '5/8'],
  'The question restricts you to girls, so the denominator is 25: 15/25 = 3/5.')
x('A', 'Addition rule', 'P(A) = 0.5, P(B) = 0.4 and P(A ∩ B) = 0.2. What is P(A ∪ B)?',
  ['0.7', '0.9', '0.2', '1.1'],
  'P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = 0.5 + 0.4 − 0.2 = 0.7.')
x('A', 'Independent events', 'P(A) = 0.6 and P(B) = 0.5. If A and B are independent, what is P(A ∩ B)?',
  ['0.3', '1.1', '0.1', '0.5'],
  'For independent events, P(A ∩ B) = P(A) × P(B) = 0.6 × 0.5 = 0.3.')
x('A', 'Conditional probability', 'P(A ∩ B) = 0.12 and P(B) = 0.4. What is P(A | B)?',
  ['0.3', '0.048', '0.52', '0.28'],
  'P(A | B) = P(A ∩ B) ÷ P(B) = 0.12 ÷ 0.4 = 0.3.')
x('A', 'Exhaustive events', 'Events A, B and C are mutually exclusive and exhaustive. P(A) = 0.2 and P(B) = 0.5. What is P(C)?',
  ['0.3', '0.7', '0.1', '1'],
  'Exhaustive means one of them must happen, so the probabilities add to 1: P(C) = 1 − 0.2 − 0.5 = 0.3.')

/* ---------- Statistics ---------- */
q('D', 'Sampling', 'A school has 600 boys and 400 girls. In a stratified sample of 50, how many girls should be chosen?',
  ['20', '25', '30', '40'],
  'Girls are 400/1000 = 40% of the school, so 40% of 50 = 20 girls.')
q('D', 'Sampling', 'Choosing every 10th name on a register after a random start is…',
  ['systematic sampling', 'simple random sampling', 'stratified sampling', 'convenience sampling'],
  'Systematic sampling uses a regular interval. Simple random gives everyone an equal chance independently. Stratified samples each group in proportion.')
q('D', 'Sampling', 'Why does a larger sample usually give a more reliable estimate?',
  ['Unusual values have less effect on the result', 'It removes all bias from the survey', 'It makes the data easier to collect', 'It always gives the exact population value'],
  'Random variation evens out in bigger samples. But a large biased sample is still biased, so how you choose matters too.')
q('D', 'Correlation', 'As temperature rises, ice cream sales rise. This is…',
  ['positive correlation', 'negative correlation', 'no correlation', 'proof that heat causes all sales'],
  'Both variables increase together. Correlation shows a relationship, not necessarily cause and effect.')
q('D', 'Correlation', 'Ice cream sales and drowning numbers are positively correlated. Why does this not mean ice cream causes drowning?',
  ['A third factor, hot weather, increases both', 'The correlation must be negative', 'Ice cream sales are too small to count', 'Drowning numbers cannot be measured'],
  'Hot weather means more people buy ice cream and more people swim. Watch out for a hidden third variable like this.')
q('D', 'Line of best fit', 'A line of best fit should pass through which point?',
  ['The mean point (x̄, ȳ)', 'The origin (0, 0)', 'The highest data point', 'The first data point'],
  'The line should go through the mean of the x values and the mean of the y values, with roughly equal points on each side.')
q('D', 'Line of best fit', 'Using a line of best fit to predict far outside the range of the data is called extrapolation. Why is it risky?',
  ['The trend may not continue beyond the data', 'It is always less accurate than guessing', 'The line has to pass through zero', 'It needs a calculator to work out'],
  'Interpolation (inside the data range) is fairly reliable. Outside the range, the relationship might change.')
x('D', 'Correlation coefficient', 'A correlation coefficient of r = −0.92 means…',
  ['strong negative linear correlation', 'weak negative correlation', 'strong positive correlation', 'no correlation'],
  'r goes from −1 to 1. Values near −1 or 1 mean strong linear correlation, and the sign gives the direction. Values near 0 mean little linear relationship.')
x('A', 'Standard deviation', 'Two classes have the same mean test score. Class A has a standard deviation of 4 and class B of 12. What does this tell you?',
  ['Class B\'s scores are more spread out', 'Class B did better overall', 'Class A has more students', 'Class A\'s scores are more spread out'],
  'Standard deviation measures spread around the mean. A larger value means the data is more varied.')

/* ---------- Logarithms (Extended) ---------- */
x('A', 'Logarithms', 'Write 2⁵ = 32 in logarithmic form.',
  ['log₂ 32 = 5', 'log₅ 32 = 2', 'log₃₂ 2 = 5', 'log₂ 5 = 32'],
  'aˣ = b is the same as logₐ b = x. The base stays the base.')
x('A', 'Logarithms', 'Evaluate log₃ 81.',
  ['4', '27', '3', '9'],
  '3⁴ = 81, so log₃ 81 = 4.')
x('A', 'Log laws', 'Simplify log 5 + log 4.',
  ['log 20', 'log 9', 'log 1.25', '(log 5)(log 4)'],
  'log a + log b = log (ab), so log 5 + log 4 = log 20.')
x('A', 'Log laws', 'Simplify 3 log 2.',
  ['log 8', 'log 6', 'log 5', 'log 23'],
  'n log a = log aⁿ, so 3 log 2 = log 2³ = log 8.')
x('A', 'Logarithms', 'Solve 5ˣ = 40, giving x to 3 s.f.',
  ['2.29', '8.00', '1.60', '0.436'],
  'Take logs of both sides: x = log 40 ÷ log 5 = 1.602 ÷ 0.699 = 2.29.')
x('A', 'Change of base', 'Which is equal to log₄ 10?',
  ['log 10 ÷ log 4', 'log 4 ÷ log 10', 'log 10 − log 4', 'log 40'],
  'Change of base: logₐ b = log b ÷ log a, using any base you like (usually 10 or e).')
x('A', 'Natural logarithms', 'Solve eˣ = 7.',
  ['x = ln 7', 'x = log 7', 'x = 7 ÷ e', 'x = e⁷'],
  'ln is log base e, so it undoes eˣ: x = ln 7 ≈ 1.95.')

/* ---------- 3D shapes ---------- */
q('A', 'Volume', 'What is the volume of a cone with radius 3 cm and height 10 cm? (to 3 s.f.)',
  ['94.2 cm³', '283 cm³', '31.4 cm³', '188 cm³'],
  'V = ⅓πr²h = ⅓ × π × 9 × 10 = 30π ≈ 94.2 cm³. A cone is one third of the matching cylinder.')
q('A', 'Volume', 'What is the volume of a sphere with radius 6 cm? (in terms of π)',
  ['288π cm³', '144π cm³', '216π cm³', '48π cm³'],
  'V = (4/3)πr³ = (4/3) × π × 216 = 288π cm³.')
q('A', 'Surface area', 'What is the surface area of a sphere with radius 5 cm? (in terms of π)',
  ['100π cm²', '25π cm²', '500π/3 cm²', '20π cm²'],
  'Surface area of a sphere = 4πr² = 4 × π × 25 = 100π cm².')
q('A', 'Volume', 'A square-based pyramid has base 6 cm by 6 cm and height 10 cm. What is its volume?',
  ['120 cm³', '360 cm³', '180 cm³', '60 cm³'],
  'V = ⅓ × base area × height = ⅓ × 36 × 10 = 120 cm³.')
q('A', 'Surface area', 'What is the curved surface area of a cylinder with radius 4 cm and height 5 cm? (in terms of π)',
  ['40π cm²', '80π cm²', '20π cm²', '72π cm²'],
  'Unroll the curved surface into a rectangle: 2πr × h = 2 × π × 4 × 5 = 40π. Adding the two circles gives a total of 72π.')

/* ---------- Transformations ---------- */
q('A', 'Congruence', 'Which condition does NOT prove two triangles congruent?',
  ['AAA (three equal angles)', 'SSS (three equal sides)', 'SAS (two sides and the included angle)', 'RHS (right angle, hypotenuse, side)'],
  'Three equal angles only proves the triangles are similar: they could be different sizes. SSS, SAS, ASA and RHS all prove congruence.')
q('A', 'Transformations', 'Which transformation does NOT always produce a congruent image?',
  ['Enlargement', 'Reflection', 'Rotation', 'Translation'],
  'Reflections, rotations and translations keep size and shape. An enlargement changes the size, so the image is similar but not congruent (unless the scale factor is ±1).')
q('A', 'Transformations', 'The point (3, 5) is reflected in the line y = x. Where does it go?',
  ['(5, 3)', '(−3, 5)', '(3, −5)', '(−5, −3)'],
  'Reflecting in y = x swaps the coordinates.')
q('A', 'Transformations', 'The point (2, 4) is rotated 90° clockwise about the origin. Where does it go?',
  ['(4, −2)', '(−4, 2)', '(−2, −4)', '(4, 2)'],
  'A 90° clockwise rotation about the origin maps (x, y) to (y, −x).')
q('A', 'Tessellations', 'Why do regular hexagons tessellate?',
  ['Three 120° angles make 360°', 'They have six lines of symmetry', 'All their sides are the same length', 'Their interior angles add up to 720°'],
  'Shapes tessellate when angles meeting at a point add up to 360°. Regular pentagons (108°) do not tessellate.')
x('A', 'Dilations', 'A triangle is enlarged with scale factor −2 about the origin. The point (1, 3) maps to…',
  ['(−2, −6)', '(2, 6)', '(−1, −3)', '(−2, 6)'],
  'Multiply each coordinate by −2. A negative scale factor puts the image on the other side of the centre, upside down.')
x('A', 'Dilations', 'A shape is enlarged by scale factor ½. What happens to its area?',
  ['It is multiplied by ¼', 'It is halved', 'It stays the same', 'It is doubled'],
  'Lengths are multiplied by k, so areas are multiplied by k². (½)² = ¼.')

/* ---------- Networks (Extended) ---------- */
x('A', 'Networks', 'A network can be traversed (drawn without lifting the pen, using every edge once) if it has…',
  ['zero or two vertices of odd degree', 'only vertices of odd degree', 'exactly four vertices', 'more edges than vertices'],
  'With zero odd vertices you get an Eulerian circuit (start and end at the same place). With two, you get a trail starting at one odd vertex and ending at the other.')
x('A', 'Networks', 'What is a Hamiltonian cycle?',
  ['A cycle visiting every vertex exactly once', 'A route that uses every edge exactly once', 'The shortest path between two vertices', 'A route that repeats every vertex twice'],
  'Hamiltonian = every vertex once. Eulerian = every edge once. The travelling salesperson problem looks for the shortest Hamiltonian cycle.')
x('A', 'Networks', 'The degree of a vertex is…',
  ['the number of edges that meet at it', 'the angle between its edges', 'the weight of its longest edge', 'how far it is from the start'],
  'The total degree of all vertices is always twice the number of edges, because each edge has two ends.')
x('A', 'Networks', 'In a network, a path differs from a walk because a path…',
  ['does not repeat any vertex', 'must use every edge', 'must return to the start', 'can repeat edges and vertices'],
  'Walk: anything goes. Trail: no repeated edges. Path: no repeated vertices. Circuits and cycles are closed versions of trails and paths.')

/* ---------- Vectors (Extended) ---------- */
x('A', 'Vectors', 'What is the magnitude of the vector (6, −8)?',
  ['10', '14', '2', '−2'],
  '|v| = √(6² + (−8)²) = √(36 + 64) = √100 = 10.')
x('A', 'Vectors', 'a = (2, 3) and b = (−1, 4). What is a + 2b?',
  ['(0, 11)', '(1, 7)', '(3, 10)', '(0, 14)'],
  '2b = (−2, 8). a + 2b = (2 − 2, 3 + 8) = (0, 11).')
x('A', 'Dot product', 'What is the dot product of (3, 2) and (4, −1)?',
  ['10', '14', '(12, −2)', '5'],
  'a · b = (3 × 4) + (2 × −1) = 12 − 2 = 10. The dot product is a number, not a vector.')
x('A', 'Dot product', 'For which value of k are (2, k) and (3, 6) perpendicular?',
  ['−1', '1', '−4', '9'],
  'Perpendicular vectors have a dot product of 0: 2 × 3 + k × 6 = 0, so 6k = −6 and k = −1.')

/* ---------- B: Patterns and proof ---------- */
q('B', 'Proof', 'Which proves that the sum of two odd numbers is always even?',
  ['(2m + 1) + (2n + 1) = 2(m + n + 1)', '3 + 5 = 8, and 8 is even', '1 + 1 = 2, 3 + 3 = 6, 5 + 5 = 10', 'Odd numbers end in 1, 3, 5, 7 or 9'],
  'Examples cannot prove a general rule. Writing any odd numbers as 2m + 1 and 2n + 1 shows the sum is 2 × (a whole number), so it is always even.')
q('B', 'Proof', 'What is the difference between verifying and proving a rule?',
  ['Verifying uses examples; proving covers all cases', 'They mean exactly the same thing in maths', 'Proving uses examples; verifying uses algebra', 'Verifying is only ever used in geometry work'],
  'In Criterion B, you verify your rule with a new example, then justify or prove it generally, often with algebra.')


/* ---------- Top-up: statistics ---------- */
q('A', 'Averages', 'Find the median of 7, 3, 9, 4, 12, 5.',
  ['6', '6.7', '5', '7'],
  'Order first: 3, 4, 5, 7, 9, 12. With six values, the median is halfway between the 3rd and 4th: (5 + 7) ÷ 2 = 6.')
q('A', 'Averages', 'The mean of five numbers is 8. Four of them are 6, 7, 9 and 10. What is the fifth?',
  ['8', '7', '40', '32'],
  'Total = 5 × 8 = 40. The four known numbers add to 32, so the fifth is 40 − 32 = 8.')
q('A', 'Averages', 'Which average is best for data with one very large outlier?',
  ['The median', 'The mean', 'The range', 'The total'],
  'The mean is pulled towards outliers. The median is the middle value, so it is not affected much by one extreme value.')
q('A', 'Grouped data', 'In grouped data, how do you estimate the mean?',
  ['Use midpoint × frequency, then divide by total', 'Add the class widths and divide by the classes', 'Find the class with the highest frequency', 'Add all the frequencies and divide by two'],
  'You do not know the exact values, so the midpoint of each class stands in for every value in it. That is why it is only an estimate.')
q('A', 'Spread', 'What is the interquartile range?',
  ['Upper quartile minus lower quartile', 'Largest value minus smallest value', 'The middle value of the data', 'The mean of the two quartiles'],
  'The IQR measures the spread of the middle 50% of the data, so it is not affected by outliers like the range is.')
q('A', 'Cumulative frequency', 'On a cumulative frequency graph for 80 students, where do you read off the median?',
  ['At a cumulative frequency of 40', 'At a cumulative frequency of 80', 'At the highest point of the curve', 'At a cumulative frequency of 20'],
  'The median is half way through the data: 80 ÷ 2 = 40. The quartiles are at 20 and 60.')
q('A', 'Box plots', 'What five values does a box plot show?',
  ['Minimum, quartiles, median and maximum', 'Mean, median, mode, range and total', 'The five most common values in the data', 'Five values chosen at random from the data'],
  'Box plots are useful for comparing two sets of data. Compare the medians (average) and the IQRs (spread).')
q('A', 'Histograms', 'On a histogram with unequal class widths, what does the height of each bar show?',
  ['Frequency density', 'Frequency', 'Cumulative frequency', 'Class width'],
  'Frequency density = frequency ÷ class width. The area of each bar then represents the frequency.')
x('A', 'Standard deviation', 'Every value in a data set is increased by 5. What happens to the standard deviation?',
  ['It stays the same', 'It increases by 5', 'It is multiplied by 5', 'It decreases by 5'],
  'Adding a constant shifts every value, but they stay the same distance apart. The mean goes up by 5 but the spread does not change.')

/* ---------- Top-up: logarithms ---------- */
x('A', 'Logarithms', 'What is log₁₀ 1000?',
  ['3', '100', '10', '30'],
  '10³ = 1000, so log 1000 = 3.')
x('A', 'Logarithms', 'What is logₐ 1 for any valid base a?',
  ['0', '1', 'a', 'It cannot be found'],
  'a⁰ = 1 for any a, so logₐ 1 = 0. Similarly, logₐ a = 1.')
x('A', 'Log laws', 'Simplify log 48 − log 6.',
  ['log 8', 'log 42', 'log 288', 'log 54'],
  'log a − log b = log (a ÷ b), so log 48 − log 6 = log 8.')
x('A', 'Log laws', 'Solve log₂ x = 5.',
  ['x = 32', 'x = 10', 'x = 25', 'x = 2.5'],
  'Rewrite as a power: x = 2⁵ = 32.')
x('A', 'Logarithms', 'Solve log x + log 4 = 2.',
  ['x = 25', 'x = 50', 'x = 96', 'x = 0.5'],
  'log 4x = 2, so 4x = 10² = 100, and x = 25.')
x('D', 'Exponential growth', 'A bacteria population doubles every hour. Which equation gives the number after t hours, starting from 50?',
  ['N = 50 × 2ᵗ', 'N = 50 + 2t', 'N = 2 × 50ᵗ', 'N = 50t²'],
  'Repeated multiplication by 2 gives an exponential model. To find when N reaches a value, you use logarithms.')
x('D', 'Exponential growth', 'Using N = 50 × 2ᵗ, how long until the population reaches 800?',
  ['4 hours', '16 hours', '8 hours', '3 hours'],
  '800 ÷ 50 = 16 = 2⁴, so t = 4. For values that are not neat powers, take logs: t = log 16 ÷ log 2.')

/* ---------- Top-up: vectors and networks ---------- */
x('A', 'Vectors', 'A is (1, 2) and B is (4, 6). What is the vector AB?',
  ['(3, 4)', '(5, 8)', '(−3, −4)', '(4, 12)'],
  'AB = B − A = (4 − 1, 6 − 2) = (3, 4). Its length is √(9 + 16) = 5.')
x('A', 'Vectors', 'Two vectors are parallel if…',
  ['one is a multiple of the other', 'their dot product is zero', 'they start at the same point', 'they have the same magnitude'],
  '(2, 3) and (6, 9) are parallel because (6, 9) = 3 × (2, 3). A dot product of zero means perpendicular.')
x('A', 'Dot product', 'What is the angle between two vectors if their dot product is 0?',
  ['90°', '0°', '180°', '45°'],
  'a · b = |a||b| cos θ. If it equals 0 (and neither vector is zero), cos θ = 0, so θ = 90°.')
x('A', 'Networks', 'In a weighted network, what do the weights usually represent?',
  ['Distances, times or costs', 'The number of vertices', 'The degree of each vertex', 'Whether the network is Eulerian'],
  'Weights let you find the shortest or cheapest route. Unweighted networks only show whether connections exist.')
x('A', 'Networks', 'A network has vertices of degree 2, 4, 3, 3 and 2. Is it traversable?',
  ['Yes: it has exactly two odd vertices', 'No: it has an odd vertex', 'Yes: every vertex is even', 'No: it has five vertices'],
  'Two odd vertices means an Eulerian trail exists, starting at one odd vertex and ending at the other. It cannot be a closed circuit.')
x('A', 'Networks', 'A network has 7 edges. What is the total degree of all its vertices?',
  ['14', '7', '21', '3.5'],
  'Every edge has two ends, each adding 1 to a vertex\'s degree. So the total degree is always 2 × edges.')

export const MATHEMATICS_BANK_2 = list
