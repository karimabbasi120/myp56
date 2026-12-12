// Criterion-tagged science practice questions at MYP Year 4 to 5 level.
// criterion: A = Knowing & understanding, B = Inquiring & designing,
// C = Processing & evaluating, D = Reflecting on the impacts of science.

export const SCIENCE_QUESTIONS = [
  /* ============ BIOLOGY - A: Knowing & understanding ============ */
  {
    id: 'bioA-1', subject: 'biology', criterion: 'A', topic: 'Cells',
    prompt: 'Which feature of an alveolus most increases the rate of gas exchange?',
    options: [
      'Its thick muscular wall that squeezes air in and out',
      'Its large surface area and one-cell-thick wall',
      'Its large store of haemoglobin, which carries oxygen',
      'Its ability to contract and push gases across',
    ],
    answer: 1,
    explanation:
      'Rate of diffusion increases with surface area and decreases with distance. Alveoli are numerous (large area) and one cell thick (short diffusion path), with a rich blood supply maintaining the concentration gradient.',
  },
  {
    id: 'bioA-2', subject: 'biology', criterion: 'A', topic: 'Enzymes',
    prompt: 'Above its optimum temperature, enzyme activity falls sharply because…',
    options: [
      'the enzyme is used up faster at higher temperatures',
      'the active site changes shape, so the substrate no longer fits',
      'the substrate molecules move too fast to be caught',
      'the enzyme is broken down into separate amino acids',
    ],
    answer: 1,
    explanation:
      'High temperature breaks the bonds holding the enzyme’s tertiary structure, denaturing it. The active site changes shape permanently, so the substrate can no longer bind.',
  },
  {
    id: 'bioA-3', subject: 'biology', criterion: 'A', topic: 'Transport',
    prompt: 'A plant cell placed in a concentrated sugar solution becomes plasmolysed. This is because water…',
    options: [
      'entered the cell by osmosis, so the vacuole swelled up',
      'left the cell by osmosis, so the membrane pulled away from the wall',
      'was actively transported out of the vacuole by the cell',
      'moved into the cell wall, so the membrane was pushed in',
    ],
    answer: 1,
    explanation:
      'The external solution has a lower water potential, so water leaves the cell by osmosis. The protoplast shrinks and pulls away from the cell wall - plasmolysis.',
  },
  {
    id: 'bioA-4', subject: 'biology', criterion: 'A', topic: 'Homeostasis',
    prompt: 'Which sequence correctly describes negative feedback control of blood glucose after a meal?',
    options: [
      'Glucose rises → glucagon released → glucose rises further',
      'Glucose rises → insulin released → cells take up glucose → glucose falls',
      'Glucose falls → insulin released → glucose falls further',
      'Glucose rises → insulin released → liver releases more glucose',
    ],
    answer: 1,
    explanation:
      'Negative feedback reverses the change. Rising glucose triggers insulin from the pancreas; cells absorb glucose and the liver stores it as glycogen, returning levels to normal.',
  },
  {
    id: 'bioA-5', subject: 'biology', criterion: 'A', topic: 'Genetics',
    prompt: 'Two heterozygous parents (Bb) have a child. What is the probability the child is homozygous recessive?',
    options: ['0%', '25%', '50%', '75%'],
    answer: 1,
    explanation:
      'The Punnett square gives BB : Bb : Bb : bb. Only bb is homozygous recessive - 1 in 4, or 25%.',
  },
  {
    id: 'bioA-6', subject: 'biology', criterion: 'A', topic: 'Evolution',
    prompt: 'Bacteria become resistant to an antibiotic because…',
    options: [
      'individual bacteria adapt during their lifetime to survive the drug',
      'random mutation produces resistant individuals that survive and reproduce',
      'the antibiotic damages DNA in a way that makes bacteria stronger',
      'the whole population slowly changes together as it is exposed',
    ],
    answer: 1,
    explanation:
      'Resistance arises from random mutation, not intent. The antibiotic acts as a selection pressure: resistant bacteria survive, reproduce and pass on the allele - natural selection.',
  },
  {
    id: 'bioA-7', subject: 'biology', criterion: 'A', topic: 'Ecology',
    prompt: 'Only about 10% of energy is transferred between trophic levels. This mainly explains why…',
    options: [
      'food chains rarely have more than 4 or 5 levels',
      'producers must be smaller than consumers',
      'decomposers get most of the energy in a chain',
      'top predators need less food than herbivores',
    ],
    answer: 0,
    explanation:
      'Energy is lost as heat from respiration, in movement and in undigested waste. After a few levels too little energy remains to support another population.',
  },
  {
    id: 'bioA-8', subject: 'biology', criterion: 'A', topic: 'Cell division',
    prompt: 'Which statement correctly distinguishes meiosis from mitosis?',
    options: [
      'Meiosis makes identical diploid cells; mitosis makes gametes',
      'Meiosis halves chromosome number and produces genetic variation',
      'Meiosis occurs in all body cells for growth',
      'Meiosis produces two genetically identical cells',
    ],
    answer: 1,
    explanation:
      'Meiosis produces four haploid, genetically varied gametes (via crossing over and independent assortment). Mitosis produces two genetically identical diploid cells.',
  },

  /* ============ BIOLOGY - B: Inquiring & designing ============ */
  {
    id: 'bioB-1', subject: 'biology', criterion: 'B', topic: 'Variables',
    prompt: 'A student investigates how light intensity affects photosynthesis by counting oxygen bubbles from pondweed. What is the dependent variable?',
    options: [
      'The distance between the lamp and the pondweed',
      'The number of bubbles produced per minute',
      'The temperature of the water around the pondweed',
      'The length of the piece of pondweed used',
    ],
    answer: 1,
    explanation:
      'The dependent variable is what you measure as a result of the change. Light intensity is the independent variable; temperature and species must be controlled.',
  },
  {
    id: 'bioB-2', subject: 'biology', criterion: 'B', topic: 'Hypothesis',
    prompt: 'Which is the strongest MYP-style hypothesis?',
    options: [
      'As temperature rises the rate will keep increasing, because hotter particles always react faster than cooler ones.',
      'Temperature will change the rate of reaction, because enzymes are affected by many different conditions.',
      'As temperature rises to about 37 °C the rate will increase because particles collide more often, then fall as the enzyme denatures.',
      'The rate will be highest at 0 °C, because enzymes are proteins and proteins are damaged by heat.',
    ],
    answer: 2,
    explanation:
      'A strong hypothesis is a directional, testable prediction supported by correct scientific reasoning - not just a statement that something will change.',
  },
  {
    id: 'bioB-3', subject: 'biology', criterion: 'B', topic: 'Controlled variables',
    prompt: 'In the pondweed investigation, why must the same piece of pondweed be used throughout?',
    options: [
      'So that the pondweed has time to get used to the light',
      'So differences in size and health of the plant do not affect results',
      'Because a new piece would produce no oxygen at first',
      'So that the same amount of water is used every time',
    ],
    answer: 1,
    explanation:
      'Different specimens vary in size and health, which would affect oxygen output independently of light - a confounding variable that reduces validity.',
  },
  {
    id: 'bioB-4', subject: 'biology', criterion: 'B', topic: 'Method',
    prompt: 'Repeating each measurement three times and taking a mean primarily improves the…',
    options: [
      'accuracy of the equipment',
      'reliability of the data',
      'range of the independent variable',
      'safety of the method',
    ],
    answer: 1,
    explanation:
      'Repeats reduce the effect of random error and let you spot anomalies, improving reliability. Accuracy depends on how close a reading is to the true value.',
  },
  {
    id: 'bioB-5', subject: 'biology', criterion: 'B', topic: 'Method',
    prompt: 'A student tests only two light intensities. The main weakness of this design is that…',
    options: [
      'the dependent variable cannot be measured accurately',
      'there are too few data points to identify a reliable trend',
      'the results cannot be repeated with only two values',
      'the control variables do not need to be kept the same',
    ],
    answer: 1,
    explanation:
      'A valid investigation needs a sufficient range and number of values (usually five or more) to establish a trend rather than a coincidence.',
  },

  /* ============ BIOLOGY - C: Processing & evaluating ============ */
  {
    id: 'bioC-1', subject: 'biology', criterion: 'C', topic: 'Data analysis',
    prompt: 'Readings are 24, 26, 25 and 48 bubbles/min. What is the best way to handle the 48?',
    options: [
      'Include it in the mean, because every reading must be used',
      'Treat it as an anomaly, leave it out of the mean and suggest a cause',
      'Repeat the whole experiment, because all the data are now invalid',
      'Replace it with 25, the average of the other three readings',
    ],
    answer: 1,
    explanation:
      'Anomalies should be identified, excluded from the mean, and explained (e.g. a trapped bubble released at once). Altering data is never acceptable.',
  },
  {
    id: 'bioC-2', subject: 'biology', criterion: 'C', topic: 'Graphs',
    prompt: 'A photosynthesis rate graph rises then flattens at high light intensity. The best conclusion is that…',
    options: [
      'the plant has used up all of its chlorophyll by this point',
      'another factor such as CO₂ concentration or temperature has become limiting',
      'light is no longer needed once the rate becomes this high',
      'the plant has started respiring faster than it photosynthesises',
    ],
    answer: 1,
    explanation:
      'The plateau shows light is no longer the limiting factor - something else (CO₂, temperature) now limits the rate. Recognising limiting factors is key to evaluating the data.',
  },
  {
    id: 'bioC-3', subject: 'biology', criterion: 'C', topic: 'Conclusions',
    prompt: 'Which conclusion is best supported by data showing rate rising with temperature up to 40 °C then falling?',
    options: [
      'Enzymes always work faster as the temperature goes higher',
      'The optimum is about 40 °C, and the fall after it fits denaturation',
      'The enzyme was used up at 40 °C, so the rate dropped after',
      'Temperature only affects the rate below 40 °C and not above',
    ],
    answer: 1,
    explanation:
      'A strong conclusion describes the trend, quotes supporting data and explains it scientifically - without overstating beyond what was tested.',
  },
  {
    id: 'bioC-4', subject: 'biology', criterion: 'C', topic: 'Evaluation',
    prompt: 'Which is a valid improvement rather than just a limitation?',
    options: [
      'The temperature changed during the experiment',
      'Use a water bath to keep the temperature constant',
      'It was hard to keep the temperature exactly the same',
      'Temperature was a variable we did not control well',
    ],
    answer: 1,
    explanation:
      'An improvement names a specific methodological change that addresses a weakness. Vague comments about difficulty or time score no marks.',
  },
  {
    id: 'bioC-5', subject: 'biology', criterion: 'C', topic: 'Data analysis',
    prompt: 'Which graph type is appropriate for continuous data such as temperature against reaction rate?',
    options: [
      'Bar chart with gaps between the bars',
      'Pie chart showing each temperature',
      'Line graph with a line of best fit',
      'Scatter graph with the points joined dot to dot',
    ],
    answer: 2,
    explanation:
      'Continuous independent variables use a line graph with a line of best fit. Bar charts are for categoric (discrete) variables.',
  },

  /* ============ BIOLOGY - D: Reflecting on impacts ============ */
  {
    id: 'bioD-1', subject: 'biology', criterion: 'D', topic: 'Science & society',
    prompt: 'Which is an ethical implication of genetic screening of embryos?',
    options: [
      'It needs specialist laboratory equipment and staff',
      'It raises questions about who decides which traits are acceptable',
      'It can take several days to get the results back',
      'It costs more than many families are able to pay',
    ],
    answer: 1,
    explanation:
      'Ethical implications concern rights and moral judgements - here, disability rights and the risk of selecting for non-medical traits. Practical details are not ethical issues.',
  },
  {
    id: 'bioD-2', subject: 'biology', criterion: 'D', topic: 'Environment',
    prompt: 'Deforestation reduces biodiversity mainly because…',
    options: [
      'fewer trees means the remaining animals have more space each',
      'habitats and food sources are destroyed, so many species decline',
      'it makes the soil warmer, which kills most insects living there',
      'the noise of the machinery drives every animal out of the area',
    ],
    answer: 1,
    explanation:
      'Habitat loss removes niches and food webs collapse; specialists with narrow requirements are lost first, alongside reduced carbon storage.',
  },
  {
    id: 'bioD-3', subject: 'biology', criterion: 'D', topic: 'Health',
    prompt: 'Which is the strongest social argument for widespread vaccination?',
    options: [
      'Vaccines are cheap, so governments save money compared with other treatments',
      'High uptake gives herd immunity, protecting people who cannot be vaccinated',
      'Vaccination means doctors no longer need to treat those diseases at all',
      'Each vaccinated person is fully protected, whatever anyone else decides',
    ],
    answer: 1,
    explanation:
      'Herd immunity is a societal benefit: when enough people are immune, transmission falls, protecting the immunocompromised and very young.',
  },
  {
    id: 'bioD-4', subject: 'biology', criterion: 'D', topic: 'Referencing',
    prompt: 'When using a scientific source in your report, you should…',
    options: [
      'copy the key sentences exactly, as long as they are accurate',
      'cite it in a consistent style and comment on its reliability',
      'only use it if it agrees with what you already expected to find',
      'list the website name at the end without referring to it in the text',
    ],
    answer: 1,
    explanation:
      'Criterion D requires documented sources in a consistent style. Evaluating reliability (peer-reviewed vs opinion) strengthens your reflection.',
  },

  /* ============ CHEMISTRY - A ============ */
  {
    id: 'chemA-1', subject: 'chemistry', criterion: 'A', topic: 'Bonding',
    prompt: 'Sodium chloride has a high melting point because…',
    options: [
      'its molecules are heavy, so they need a lot of energy to move',
      'strong electrostatic forces act throughout a giant ionic lattice',
      'it contains strong covalent double bonds between its atoms',
      'it has delocalised electrons holding the metal ions together',
    ],
    answer: 1,
    explanation:
      'Ionic compounds form giant lattices; large amounts of energy are needed to overcome the strong electrostatic attraction between oppositely charged ions.',
  },
  {
    id: 'chemA-2', subject: 'chemistry', criterion: 'A', topic: 'Periodic table',
    prompt: 'Reactivity increases down Group 1 because…',
    options: [
      'the atoms get smaller, so the outer electron is held more tightly',
      'the outer electron is further from the nucleus and more easily lost',
      'there are fewer protons, so the nucleus attracts electrons less',
      'the atoms gain electrons more easily as more shells are added',
    ],
    answer: 1,
    explanation:
      'Down the group, atomic radius and shielding increase, so the outer electron is held less strongly and is lost more readily - increasing reactivity.',
  },
  {
    id: 'chemA-3', subject: 'chemistry', criterion: 'A', topic: 'Rates',
    prompt: 'Using collision theory, increasing concentration speeds a reaction because…',
    options: [
      'particles move faster, so they hit each other with more energy',
      'there are more particles per unit volume, so collisions are more frequent',
      'the activation energy is lowered, so more collisions succeed',
      'the particles become hotter as they are packed closer together',
    ],
    answer: 1,
    explanation:
      'Higher concentration means more frequent collisions. Temperature increases collision energy and frequency; a catalyst lowers activation energy.',
  },
  {
    id: 'chemA-4', subject: 'chemistry', criterion: 'A', topic: 'Redox',
    prompt: 'In the reaction Zn + CuSO₄ → ZnSO₄ + Cu, zinc is…',
    options: [
      'reduced, because it gains electrons',
      'oxidised, because it loses electrons',
      'unchanged',
      'acting as a catalyst',
    ],
    answer: 1,
    explanation:
      'Zn → Zn²⁺ + 2e⁻: zinc loses electrons, so it is oxidised (OIL RIG). Copper ions gain electrons and are reduced.',
  },
  {
    id: 'chemA-5', subject: 'chemistry', criterion: 'A', topic: 'Equations',
    prompt: 'Balance: __CH₄ + __O₂ → __CO₂ + __H₂O. The coefficient of O₂ is…',
    options: ['1', '2', '3', '4'],
    answer: 1,
    explanation:
      'CH₄ + 2O₂ → CO₂ + 2H₂O. Carbon balances at 1, hydrogen needs 2 H₂O (4 H), giving 4 O on the right, so 2 O₂ on the left.',
  },
  {
    id: 'chemA-6', subject: 'chemistry', criterion: 'A', topic: 'Acids',
    prompt: 'A solution of pH 3 is how many times more acidic than one of pH 5?',
    options: ['2 times', '10 times', '100 times', '1000 times'],
    answer: 2,
    explanation:
      'The pH scale is logarithmic: each unit is a ten-fold change in H⁺ concentration. Two units = 10 × 10 = 100 times more acidic.',
  },

  /* ============ CHEMISTRY - B ============ */
  {
    id: 'chemB-1', subject: 'chemistry', criterion: 'B', topic: 'Variables',
    prompt: 'To investigate how surface area affects reaction rate with marble chips, which must be controlled?',
    options: [
      'The size of the marble chips used in each trial',
      'The concentration and volume of acid, and the temperature',
      'The volume of gas collected at the end of each trial',
      'The time taken for the reaction to finish',
    ],
    answer: 1,
    explanation:
      'Chip size is the independent variable and gas volume the dependent variable. Acid concentration, volume, mass of marble and temperature must be kept constant.',
  },
  {
    id: 'chemB-2', subject: 'chemistry', criterion: 'B', topic: 'Safety',
    prompt: 'A risk assessment for heating dilute hydrochloric acid should include…',
    options: [
      'the name, formula and concentration of the acid being heated',
      'the hazard, the risk it poses and a control measure such as goggles',
      'the method, the equipment list and the expected results',
      'the temperature the acid is heated to and how long it is heated',
    ],
    answer: 1,
    explanation:
      'A proper risk assessment names each hazard, the associated risk, and a specific control measure - not just “be careful”.',
  },
  {
    id: 'chemB-3', subject: 'chemistry', criterion: 'B', topic: 'Method',
    prompt: 'Which apparatus gives the most precise measurement of 25.0 cm³ of solution?',
    options: ['A 250 cm³ beaker', 'A 100 cm³ measuring cylinder', 'A 25 cm³ pipette', 'A test tube'],
    answer: 2,
    explanation:
      'Precision depends on the smallest scale division and tolerance. A pipette designed for that volume is far more precise than a beaker or large cylinder.',
  },
  {
    id: 'chemB-4', subject: 'chemistry', criterion: 'B', topic: 'Hypothesis',
    prompt: 'Which hypothesis best shows scientific reasoning?',
    options: [
      'Smaller chips will react faster, because they are lighter and dissolve more easily in acid.',
      'Smaller chips will react faster, because more surface area means more collisions per second.',
      'Larger chips will react faster, because they contain more calcium carbonate to react.',
      'Chip size will not matter, because the same mass of marble is used each time.',
    ],
    answer: 1,
    explanation:
      'Criterion B rewards a prediction plus correct scientific explanation. Here that means linking surface area to collision frequency.',
  },

  /* ============ CHEMISTRY - C ============ */
  {
    id: 'chemC-1', subject: 'chemistry', criterion: 'C', topic: 'Data analysis',
    prompt: 'On a graph of gas volume against time, the gradient becomes zero. This shows that…',
    options: [
      'the reaction has stopped because a reactant is used up',
      'all of the gas has escaped from the apparatus',
      'the temperature of the reaction has doubled',
      'the reaction has reached its fastest rate',
    ],
    answer: 0,
    explanation:
      'A zero gradient means no more gas is produced - the limiting reactant is exhausted. The steepest gradient (at the start) shows the fastest rate.',
  },
  {
    id: 'chemC-2', subject: 'chemistry', criterion: 'C', topic: 'Calculations',
    prompt: 'A student calculates a percentage yield of 112%. This indicates…',
    options: [
      'an excellent reaction with almost no product lost',
      'an error, as the product was probably impure or still wet',
      'that extra mass was created during the reaction',
      'that a catalyst was added and increased the yield',
    ],
    answer: 1,
    explanation:
      'Yield cannot exceed 100% (conservation of mass). Values above it indicate impurities or residual solvent - an evaluation point.',
  },
  {
    id: 'chemC-3', subject: 'chemistry', criterion: 'C', topic: 'Evaluation',
    prompt: 'Which best evaluates the validity of an experiment?',
    options: [
      'The results were repeated three times and gave similar values',
      'Heat loss was not controlled, so the energy change measured is too low',
      'The graph was neat and the line of best fit went through the origin',
      'A stopwatch was used, which measures time to 0.01 seconds',
    ],
    answer: 1,
    explanation:
      'Validity concerns whether the method actually measures what it claims. Identifying an uncontrolled variable and its direction of effect is strong evaluation.',
  },
  {
    id: 'chemC-4', subject: 'chemistry', criterion: 'C', topic: 'Precision',
    prompt: 'A balance reads 2.4 g but the true mass is 5.0 g, and it repeats 2.4 g every time. The readings are…',
    options: [
      'accurate but not precise (a random error)',
      'precise but not accurate (a systematic error)',
      'both accurate and precise (no error)',
      'neither precise nor accurate (a zero error)',
    ],
    answer: 1,
    explanation:
      'Consistent repeats = precise. Consistently wrong = inaccurate, indicating a systematic error such as an unzeroed balance.',
  },

  /* ============ CHEMISTRY - D ============ */
  {
    id: 'chemD-1', subject: 'chemistry', criterion: 'D', topic: 'Environment',
    prompt: 'Which is an environmental implication of extracting aluminium by electrolysis?',
    options: [
      'It produces a metal that cannot be recycled easily',
      'It uses huge amounts of electricity, often producing CO₂',
      'It releases chlorine gas at the anode into the air',
      'It uses carbon to reduce the ore, which is expensive',
    ],
    answer: 1,
    explanation:
      'Electrolysis of aluminium is highly energy-intensive; where electricity comes from fossil fuels this drives significant emissions - a key reason recycling is favoured.',
  },
  {
    id: 'chemD-2', subject: 'chemistry', criterion: 'D', topic: 'Sustainability',
    prompt: 'The strongest argument for recycling metals rather than extracting new ore is that it…',
    options: [
      'is always free, so councils can collect metals at no cost',
      'conserves finite ore reserves and uses far less energy',
      'produces no waste at all at any stage of the process',
      'makes the metal stronger each time it is melted down',
    ],
    answer: 1,
    explanation:
      'Recycling conserves finite resources and typically uses a fraction of the energy of primary extraction. Claiming zero waste would be an overstatement.',
  },
  {
    id: 'chemD-3', subject: 'chemistry', criterion: 'D', topic: 'Climate',
    prompt: 'Which statement about combustion and climate change is scientifically accurate?',
    options: [
      'Burning hydrocarbons releases CO₂, which absorbs infrared radiation',
      'Burning hydrocarbons removes CO₂ and releases oxygen into the air',
      'CO₂ from combustion reflects sunlight, so it cools the planet down',
      'Only petrol cars release CO₂, while gas boilers release only water',
    ],
    answer: 0,
    explanation:
      'Complete combustion of hydrocarbons produces CO₂ and water. CO₂ absorbs and re-emits infrared, enhancing the greenhouse effect.',
  },

  /* ============ PHYSICS - A ============ */
  {
    id: 'physA-1', subject: 'physics', criterion: 'A', topic: 'Forces',
    prompt: 'A 6 kg object accelerates at 3 m/s². What resultant force acts on it?',
    options: ['2 N', '9 N', '18 N', '0.5 N'],
    answer: 2,
    explanation:
      'F = ma = 6 × 3 = 18 N. Always state units and check you have used the resultant (net) force.',
  },
  {
    id: 'physA-2', subject: 'physics', criterion: 'A', topic: 'Energy',
    prompt: 'A 2 kg ball is lifted 5 m (g = 10 N/kg). Its gain in gravitational potential energy is…',
    options: ['10 J', '25 J', '100 J', '1000 J'],
    answer: 2,
    explanation:
      'GPE = mgh = 2 × 10 × 5 = 100 J.',
  },
  {
    id: 'physA-3', subject: 'physics', criterion: 'A', topic: 'Electricity',
    prompt: 'A 12 V supply drives 0.5 A through a resistor. Its resistance is…',
    options: ['6 Ω', '12 Ω', '24 Ω', '0.04 Ω'],
    answer: 2,
    explanation:
      'V = IR, so R = V ÷ I = 12 ÷ 0.5 = 24 Ω.',
  },
  {
    id: 'physA-4', subject: 'physics', criterion: 'A', topic: 'Waves',
    prompt: 'A wave has frequency 50 Hz and wavelength 4 m. Its speed is…',
    options: ['12.5 m/s', '54 m/s', '200 m/s', '0.08 m/s'],
    answer: 2,
    explanation:
      'v = fλ = 50 × 4 = 200 m/s.',
  },
  {
    id: 'physA-5', subject: 'physics', criterion: 'A', topic: 'Motion',
    prompt: 'On a velocity-time graph, the area under the line represents…',
    options: ['acceleration', 'distance travelled', 'force', 'momentum'],
    answer: 1,
    explanation:
      'Gradient of a velocity-time graph gives acceleration; the area beneath it gives displacement/distance travelled.',
  },
  {
    id: 'physA-6', subject: 'physics', criterion: 'A', topic: 'Radioactivity',
    prompt: 'A sample has a half-life of 5 days and an activity of 800 Bq. What is its activity after 15 days?',
    options: ['400 Bq', '200 Bq', '100 Bq', '0 Bq'],
    answer: 2,
    explanation:
      '15 days = 3 half-lives. 800 → 400 → 200 → 100 Bq.',
  },

  /* ============ PHYSICS - B ============ */
  {
    id: 'physB-1', subject: 'physics', criterion: 'B', topic: 'Variables',
    prompt: 'Investigating how the length of a pendulum affects its period, the independent variable is…',
    options: ['the period', 'the length of the string', 'the mass of the bob', 'gravity'],
    answer: 1,
    explanation:
      'You deliberately change length (independent) and measure the period (dependent). Bob mass and release angle must be controlled.',
  },
  {
    id: 'physB-2', subject: 'physics', criterion: 'B', topic: 'Method',
    prompt: 'Timing 20 oscillations and dividing by 20, rather than timing one, mainly reduces…',
    options: [
      'the systematic error caused by the ruler',
      'the effect of human reaction time on the result',
      'the effect of the bob’s mass on the period',
      'the slowing effect of air resistance',
    ],
    answer: 1,
    explanation:
      'Reaction time is a fixed uncertainty per timing. Spreading it across many oscillations reduces its proportional effect on each period.',
  },
  {
    id: 'physB-3', subject: 'physics', criterion: 'B', topic: 'Method',
    prompt: 'Which change would most improve the validity of a circuit investigation into resistance and temperature?',
    options: [
      'Using a brighter bulb so the current can be seen more clearly',
      'Letting the component reach a steady temperature before each reading',
      'Taking fewer readings so the component heats up less overall',
      'Using a shorter piece of wire for some readings and a longer one for others',
    ],
    answer: 1,
    explanation:
      'If the component hasn’t stabilised, the recorded temperature doesn’t match the resistance measured - invalidating the relationship being tested.',
  },

  /* ============ PHYSICS - C ============ */
  {
    id: 'physC-1', subject: 'physics', criterion: 'C', topic: 'Graphs',
    prompt: 'A graph of extension against force for a spring is a straight line through the origin until point P, after which it curves. Point P is…',
    options: [
      'the elastic limit, after which the spring returns to its original length',
      'the limit of proportionality, after which Hooke’s law no longer holds',
      'an anomalous result, so the points after P should be ignored',
      'the point where the spring stops stretching any further at all',
    ],
    answer: 1,
    explanation:
      'Up to the limit of proportionality, extension ∝ force (Hooke’s law). Beyond it the spring deforms and the relationship is no longer linear.',
  },
  {
    id: 'physC-2', subject: 'physics', criterion: 'C', topic: 'Data analysis',
    prompt: 'A line of best fit should…',
    options: [
      'join every point exactly, from one to the next',
      'follow the trend, with points balanced on either side',
      'always pass through the origin, whatever the data',
      'go through the first and last points only',
    ],
    answer: 1,
    explanation:
      'A best-fit line shows the overall trend with roughly equal scatter above and below. Anomalies are circled and excluded, not joined.',
  },
  {
    id: 'physC-3', subject: 'physics', criterion: 'C', topic: 'Uncertainty',
    prompt: 'A ruler with 1 mm divisions is used to measure 150 mm. The reading is best recorded as…',
    options: ['150 mm exactly', '150 ± 0.5 mm', '150 ± 50 mm', '1.5 m'],
    answer: 1,
    explanation:
      'Uncertainty is usually taken as half the smallest scale division - here ±0.5 mm. Quoting uncertainty is expected in strong Criterion C work.',
  },
  {
    id: 'physC-4', subject: 'physics', criterion: 'C', topic: 'Conclusions',
    prompt: 'Data shows current doubling when voltage doubles (at constant temperature). The best conclusion is…',
    options: [
      'resistance doubles when voltage doubles',
      'current is directly proportional to voltage',
      'current and voltage are not related',
      'current is inversely proportional to voltage',
    ],
    answer: 1,
    explanation:
      'A doubling-for-doubling relationship through the origin indicates direct proportionality - V = IR with constant R (Ohm’s law).',
  },

  /* ============ PHYSICS - D ============ */
  {
    id: 'physD-1', subject: 'physics', criterion: 'D', topic: 'Energy resources',
    prompt: 'Which is a genuine limitation of wind power?',
    options: [
      'It produces carbon dioxide while generating electricity',
      'Its output depends on the weather, so it is not constant',
      'It uses up a fuel that will eventually run out',
      'It cannot be built at sea, so it needs a lot of land',
    ],
    answer: 1,
    explanation:
      'Wind generates no CO₂ in operation and the resource is renewable, but intermittency means backup supply or storage is needed - a key evaluation point.',
  },
  {
    id: 'physD-2', subject: 'physics', criterion: 'D', topic: 'Radiation',
    prompt: 'Which is a valid social/ethical consideration in using nuclear power?',
    options: [
      'Reactors produce large amounts of carbon dioxide while they are running',
      'Long-lived radioactive waste must be stored safely for future generations',
      'Uranium is a renewable fuel, so supplies will never run out',
      'Nuclear power stations can only be built in very hot countries',
    ],
    answer: 1,
    explanation:
      'Intergenerational responsibility for waste storage, plus accident risk and proliferation, are the ethical dimensions - distinct from technical description.',
  },
  {
    id: 'physD-3', subject: 'physics', criterion: 'D', topic: 'Technology',
    prompt: 'Medical imaging with X-rays involves a trade-off because X-rays…',
    options: [
      'are a form of visible light that can damage the eyes if too bright',
      'are ionising, so the dose is kept low and weighed against the benefit',
      'cannot pass through skin, so they are only used for surface injuries',
      'are completely harmless, so the trade-off is only about cost',
    ],
    answer: 1,
    explanation:
      'X-rays are ionising radiation with a real risk of cell damage; practice balances diagnostic benefit against minimising dose (shielding, limited exposure).',
  },
]
