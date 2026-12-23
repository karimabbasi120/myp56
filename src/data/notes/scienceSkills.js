import { section, p, list, terms, formulas, example, table, watch, tip, brief, flow, tree, chart } from './blocks'

// Criteria B, C and D work the same way in biology, chemistry and physics.
// Each science passes in its own example so the notes don't feel copy-pasted.
export function scienceSkills({ hypothesisExample, variablesExample, dExample }) {
  return [
    section('Planning investigations', [
      brief([
        'Change one thing, measure one thing, keep the rest the same.',
        'Hypothesis = prediction + scientific reason.',
        'At least five values, three repeats each.',
        'Name the equipment, the amounts and the safety risks.',
      ]),
      p('Criterion B is worth a quarter of your grade and half of the "investigation skills" task in the eAssessment, along with Criterion C. Most marks are lost by being vague. Every part of your plan should be specific enough that someone else could follow it and get the same results.'),
      list('What a full plan needs', [
        'A focused research question that names both variables, e.g. "How does X affect Y?"',
        'A hypothesis with a prediction AND a scientific reason (the "because" part is where the marks are).',
        'Independent, dependent and control variables, with how each is changed, measured or kept the same.',
        'A list of equipment with sizes (a 50 cm³ measuring cylinder, not just "a cylinder").',
        'A numbered, step-by-step method.',
        'At least five values of the independent variable, each repeated three times.',
        'Safety: the hazard, the risk, and what you will do about it.',
      ]),
      terms([
        ['Independent variable', 'The one thing you deliberately change.'],
        ['Dependent variable', 'What you measure to see the effect.'],
        ['Control variables', 'Everything else that could affect the result, kept the same.'],
        ['Fair test', 'Only the independent variable changes, so any difference in results is caused by it.'],
        ['Range', 'The lowest and highest values of the independent variable you test.'],
        ['Interval', 'The gap between the values you test (e.g. every 10 °C).'],
        ['Control experiment', 'A version with no independent variable (e.g. boiled enzyme) to show the effect is real.'],
      ]),
      tree('Sort your variables', 'Variables', [
        ['Independent', ['What I change', 'Goes on the x-axis']],
        ['Dependent', ['What I measure', 'Goes on the y-axis']],
        ['Control', ['What I keep the same', 'Say HOW for each one']],
      ]),
      p(hypothesisExample),
      p(variablesExample),
      table(
        ['Weak', 'Strong'],
        [
          ['"Keep it fair."', '"Keep the volume of acid at 25 cm³, measured with a measuring cylinder."'],
          ['"Do it a few times."', '"Repeat each temperature three times and calculate a mean."'],
          ['"Measure the time."', '"Time how long it takes for the cross to disappear, using a stopwatch, to the nearest 0.1 s."'],
          ['"Be careful."', '"Wear goggles, as 1 mol/dm³ acid is an irritant to eyes."'],
        ],
      ),
      watch([
        'Naming a control variable without saying HOW you keep it the same.',
        'A hypothesis with no scientific explanation, or one that just says "it will change".',
        'Only testing three values. You need five or more to see a pattern on a graph.',
      ]),
      tip('If a question gives you an equipment list, use only that equipment. Examiners check.'),
    ]),

    section('Data and evaluation', [
      brief([
        'Independent variable on x, dependent on y, with units.',
        'Quote numbers when you describe a trend.',
        'Repeats reduce random error but not systematic error.',
        'Weakness, effect, improvement: say all three.',
      ]),
      p('Criterion C is about what you do with the numbers: presenting them, spotting patterns, explaining them with science, and judging how good the method was. The eAssessment almost always gives you a table and asks you to graph it, so get the graph rules automatic.'),
      list('Graph checklist', [
        'Independent variable on the x-axis, dependent on the y-axis.',
        'Both axes labelled with the quantity AND unit, e.g. "Temperature (°C)".',
        'Even scales that use more than half the grid.',
        'Points plotted accurately with small crosses.',
        'A line or smooth curve of best fit, not dot-to-dot.',
        'Bar chart if the independent variable is categoric (types of drug, metals). Line graph if it is continuous (temperature, time).',
      ]),
      chart('What a good graph looks like', { x: 'temperature (°C)', y: 'rate (cm³ per minute)', lines: [{ p: [[6, 10], [96, 88]], c: 'main' }], dots: [[14, 18], [28, 28], [42, 43], [56, 34], [70, 66], [84, 77]], notes: [['anomaly: ignore it when you draw the line', 63, 22]] }, 'Points spread evenly on both sides of one smooth line. Never join them dot to dot.'),
      formulas([
        ['Mean = sum of values ÷ number of values', 'Leave out anomalies first.'],
        ['% change = (new − original) ÷ original × 100', 'Always divide by the starting value.'],
        ['Rate = 1 ÷ time', 'Use when you timed how long something took.'],
        ['Range of repeats = highest − lowest', 'A smaller range means more precise data.'],
      ]),
      example('A value goes from 110 to 30. What is the percentage change?', ['Change = 30 − 110 = −80', '−80 ÷ 110 × 100 = −72.7%'], 'A decrease of 72.7% (about 73%).'),
      terms([
        ['Anomaly', 'A result that does not fit the pattern. Circle it, leave it out of the mean, and suggest why it happened.'],
        ['Accurate', 'Close to the true value.'],
        ['Precise', 'Repeats are close to each other (small spread).'],
        ['Reliable / repeatable', 'You get similar results if you do it again.'],
        ['Valid', 'The method actually tests what it says it tests, with all control variables controlled.'],
        ['Random error', 'Unpredictable scatter, e.g. reaction time with a stopwatch. Reduced by repeats.'],
        ['Systematic error', 'Every reading is off by the same amount, e.g. a balance not zeroed. Repeats do not fix it.'],
      ]),
      list('How to write a conclusion', [
        'Describe the trend: "As X increased, Y decreased."',
        'Quote numbers from your data: "from 82 bubbles per minute at 10 cm to 2 at 70 cm".',
        'Explain it using science, not just restating it.',
        'Say whether the hypothesis was supported, partly supported or not supported, and why.',
      ]),
      list('How to evaluate', [
        'Name a specific weakness ("the lamp also heated the water"), explain its effect on the results, and give a specific improvement ("put a beaker of water between lamp and plant as a heat shield").',
        'Comment on whether the data was reliable (were the repeats close?) and valid (were variables controlled?).',
        'Suggest an extension: a new independent variable or a wider range.',
      ]),
      watch([
        '"Human error" on its own gets no marks. Say what the error was.',
        '"Use more accurate equipment" is too vague. Name the equipment.',
        'Correlation does not prove cause. Mention other variables that could explain it.',
      ]),
    ]),

    section('Impacts of science', [
      brief([
        'Explain the science first, then its effects.',
        'Give both sides, using different factors.',
        'End with a clear judgement and a reason.',
        'Reference any source you use.',
      ]),
      p('Criterion D is the "applying science" task: a long written answer about how a scientific idea affects people and the world. It is marked for the science you explain, how well you weigh up both sides, and whether you reach a justified conclusion. You also need to reference your sources if you used any.'),
      list('A structure that works', [
        'Explain the science clearly first. Examiners want the actual biology, chemistry or physics, not general knowledge.',
        'Give advantages and disadvantages across different factors.',
        'Use specific facts and figures where you can.',
        'Finish with your own judgement, linked back to the evidence.',
      ]),
      flow('A plan for the long answer', [
        ['Science', 'explain how it works, using correct terms.'],
        ['Benefits', 'at least two, from different factors.'],
        ['Problems', 'at least two, linked to who is affected.'],
        ['Judgement', 'which side is stronger, and why.'],
      ]),
      table(
        ['Factor', 'Questions to ask'],
        [
          ['Social', 'Who benefits? Who is put at risk? Does it change how people live?'],
          ['Economic', 'What does it cost? Who pays? Does it create or remove jobs?'],
          ['Environmental', 'Pollution, habitats, resources used, waste produced.'],
          ['Ethical', 'Is it right? Consent, fairness, animal welfare.'],
          ['Political', 'Laws, government funding, international agreements.'],
          ['Cultural', 'Beliefs or traditions that affect whether people accept it.'],
        ],
      ),
      p(dExample),
      watch([
        'Writing a one-sided answer. Even if you strongly agree, show the other side and then explain why you disagree.',
        'Forgetting the conclusion. The top band needs a judgement that follows from your discussion.',
        'Writing opinions with no science behind them.',
      ]),
      tip('Words like "however", "on the other hand" and "this suggests that" make your weighing up obvious to the examiner.'),
    ]),
  ]
}
