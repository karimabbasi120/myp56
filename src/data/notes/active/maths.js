import { ask, sort, explore } from '../blocks'

export const MATHEMATICS_ACTIVE = {
  Number: [
    [null, ask('Why is anything to the power 0 equal to 1?', 'Divide 2³ by 2³. The index rule gives 2³⁻³ = 2⁰, but any number divided by itself is 1. So 2⁰ must be 1. The same argument works for every number except 0.')],
    [null, ask('A price goes up 20%, then down 20%. Are you back where you started?', 'No. 1.2 × 0.8 = 0.96, so you end 4% lower. The second 20% is taken from a bigger number than the first.')],
    [null, sort('Rational or irrational?', ['Rational', 'Irrational'], [
      ['0.333...', 0, 'It equals 1/3. Every recurring decimal is a fraction.'],
      ['√2', 1, 'It never ends and never repeats.'],
      ['√49', 0, 'It is just 7.'],
      ['π', 1, '22/7 is only an approximation.'],
      ['√2 × √8', 0, '√16 = 4.'],
      ['1 + √3', 1, 'A rational plus an irrational is always irrational.'],
    ])],
  ],
  'Algebra and graphs': [
    ['Straight line: y = 2x + 1', explore('line', 'Match the line')],
    ['Quadratic: y = x² − 5x + 6', explore('quadratic', 'Move the parabola')],
    ['Inequalities', ask('Why does the inequality sign flip when you multiply by −1?', 'Multiplying by −1 reflects the number line. 2 < 5 is true, but −2 is to the right of −5, so −2 > −5. The order reverses, so the sign has to as well.')],
    ['Functions', ask('fg(x) and gf(x): usually the same?', 'Usually not, because order matters. If f doubles and g adds 3, then fg(4) = 2 × 7 = 14 but gf(4) = 8 + 3 = 11. Do the function nearest the x first.')],
  ],
  Logarithms: [
    [null, ask('Why can you not take the log of a negative number?', 'log₂ x asks which power of 2 gives x. Powers of 2 are always positive: 2³ = 8, 2⁰ = 1, 2⁻³ = 1/8. No real power ever gives 0 or a negative.')],
    [null, sort('True or false?', ['True', 'False'], [
      ['log 2 + log 5 = log 7', 1, 'Adding logs multiplies: it is log 10 = 1.'],
      ['log₃ 9 = 2', 0, 'Because 3² = 9.'],
      ['log 8 = 3 log 2', 0, '8 = 2³, so the power comes to the front.'],
      ['log 20 ÷ log 2 = log 10', 1, 'log 20 − log 2 is log 10. Dividing two logs is a change of base.'],
      ['log₅ 1 = 0', 0, '5⁰ = 1.'],
    ])],
  ],
  'Geometry and trigonometry': [
    ['Labelling a right-angled triangle', explore('triangle', 'Stretch a triangle')],
    ['Circle theorems', ask('Why is the angle in a semicircle always 90°?', 'It is a special case of "the angle at the centre is twice the angle at the circumference". The diameter makes 180° at the centre, and half of 180° is 90°.')],
    ['Congruence and similarity', ask('A model car is 1/10 of the real length. Is it 1/10 of the paint and 1/10 of the metal?', 'No. Paint covers area, so it needs 1/10² = 1/100. Solid metal fills volume, so it needs 1/10³ = 1/1000, if it is made in exactly the same way.')],
    ['Which rule for a triangle?', sort('Which rule would you use?', ['Pythagoras', 'SOH CAH TOA', 'Sine rule', 'Cosine rule'], [
      ['Right angle, two sides known, find the third side', 0, 'No angle needed.'],
      ['Right angle, one side and one other angle known', 1, 'Label the sides from the angle first.'],
      ['No right angle, three sides known, find an angle', 3, 'Rearrange it to make cos A the subject.'],
      ['No right angle, two angles and one side known', 2, 'You can make a pair: a side and its opposite angle.'],
      ['No right angle, two sides and the angle between them', 3, 'There is no complete pair, so the sine rule cannot start.'],
    ])],
  ],
  'Vectors and networks': [
    ['Vector facts', ask('What does the vector ½(a + b) from O point to?', 'The midpoint of AB. From O, go to A, then half of the way along AB: a + ½(b − a) = ½a + ½b.')],
    ['The bridges of Königsberg', ask('Why does an odd vertex have to be a start or a finish?', 'Each time you pass through a vertex you use two edges, one in and one out. If the number is odd, one edge is left over, so you must begin or end there. That is why there can be at most two.')],
  ],
  'Sets and probability': [
    [null, explore('dice', 'Does chance even out?')],
    ['Two-way tables and sample spaces', ask('You flip five heads in a row with a fair coin. Is tails now more likely?', 'No. The coin has no memory, so it is still 1/2. In the long run the proportion of heads gets close to 1/2 because later flips swamp the early ones, not because tails catches up.')],
    ['Two-way tables and sample spaces', sort('And or or?', ['Multiply', 'Add'], [
      ['Rolling a 6, then another 6', 0, 'AND: 1/6 × 1/6 = 1/36.'],
      ['Rolling a 5 or a 6 on one dice', 1, 'OR, and they cannot both happen: 1/6 + 1/6 = 1/3.'],
      ['Red from bag A and red from bag B', 0, 'Two independent events that both happen.'],
      ['One of each colour, in either order', 1, 'Multiply along each branch, then add the two routes.'],
    ])],
  ],
  Statistics: [
    ['Reading a box plot', explore('outlier', 'What one odd value does')],
    ['Correlation', ask('Ice cream sales and sunburn rise together. Does ice cream cause sunburn?', 'No. Hot, sunny weather causes both. It is a third factor, or confounding variable. Correlation tells you two things move together, not why.')],
    ['Sampling', ask('In a cumulative frequency graph, why plot at the end of each class and not the middle?', 'If 12 people scored 20 or less, you only know the total has reached 12 by the time you get to 20. At the midpoint, some of them have not been counted yet.')],
  ],
  'Patterns and sequences': [
    [null, ask('Why does a constant second difference mean n²?', 'For n², the differences are 3, 5, 7, 9, which go up by 2 each time. Any an² has second difference 2a, and the bn + c part disappears. So halving the second difference gives a.')],
    [null, sort('Verify or prove?', ['Verifies', 'Proves'], [
      ['Checking the rule gives 42 when n = 6, and counting 42 dots', 0, 'One more case agrees. The next might not.'],
      ['Showing the shape is always a rectangle n by n + 1', 1, 'It explains every case at once.'],
      ['Trying the first 100 values on a spreadsheet', 0, 'Strong evidence, but still not every case.'],
      ['Writing 2m + 2n = 2(m + n), so even + even is even', 1, 'The letters stand for any whole numbers.'],
    ])],
  ],
  'Maths in real life': [
    ['Finance', explore('interest', 'Simple against compound')],
    ['Units and accuracy', ask('You drive 60 km at 30 km/h and return at 60 km/h. Is the average speed 45 km/h?', 'No, it is 40 km/h. The trip is 120 km and takes 2 h + 1 h = 3 h. You spend longer at the slow speed, so it counts for more. Always use total distance ÷ total time.')],
  ],
}
