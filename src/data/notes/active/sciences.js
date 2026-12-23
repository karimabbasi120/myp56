import { ask, sort, explore } from '../blocks'

// Things to do in the science notes. Each entry is [put it after, block].
export const BIOLOGY_ACTIVE = {
  'Cells and transport': [
    ['Examples to quote', ask('Why are cells so small?', 'As a cell grows, its volume rises faster than its surface area. A big cell would need more oxygen than its membrane could let in, and the centre would be too far away for diffusion. That is why large organisms are made of many small cells.')],
    ['Examples to quote', sort('Diffusion, osmosis or active transport?', ['Diffusion', 'Osmosis', 'Active transport'], [
      ['Oxygen moves from an alveolus into the blood', 0, 'Gas particles move from high to low concentration.'],
      ['A root hair takes in nitrate ions from very dilute soil water', 2, 'The ions move from low to high concentration, so it needs energy.'],
      ['A slice of potato gets heavier in pure water', 1, 'Water enters through partially permeable membranes.'],
      ['The smell of perfume spreads across a room', 0, 'No membrane is needed for diffusion.'],
      ['A red blood cell bursts in distilled water', 1, 'Water moves in, and there is no cell wall to resist.'],
      ['The gut absorbs the last of the glucose when the blood already has more', 2, 'It goes against the concentration gradient.'],
    ])],
  ],
  'Nutrition, enzymes and digestion': [
    ['How enzymes work', explore('enzyme', 'Run an enzyme')],
    ['How enzymes work', ask('A fever of 41 °C is dangerous, but 39 °C often is not. Why such a small gap?', 'Human enzymes work best near 37 °C. A few degrees more speeds some reactions up, including parts of the immune response. Higher still, enzymes and other proteins start to lose their shape, and reactions the body depends on begin to fail.')],
    [null, ask('Why does a villus have a wall one cell thick AND its own blood supply?', 'The thin wall makes the diffusion distance short. The blood carries absorbed food away, so there is always less inside the blood than in the gut. That keeps the concentration gradient steep.')],
  ],
  'Transport and gas exchange': [
    ['The heart', ask('What would go wrong if there were a hole between the two ventricles?', 'Oxygenated and deoxygenated blood would mix, so less oxygen would reach the body. The person might be breathless and tired, because muscles could not respire aerobically fast enough.')],
    ['Plants', ask('Water climbs 100 m up a tall tree with no pump. How?', 'Water evaporates from the leaves. Water molecules attract each other, so each one that leaves pulls the next one up behind it. The column is dragged up through the xylem from the roots.')],
    ['Plants', sort('Xylem or phloem?', ['Xylem', 'Phloem'], [
      ['Carries water and mineral ions', 0, 'From the roots upwards.'],
      ['Carries dissolved sugars', 1, 'This is translocation.'],
      ['Made of dead, hollow cells', 0, 'No end walls, so water flows freely.'],
      ['Can move things up or down', 1, 'Sugar goes wherever it is needed.'],
      ['Depends on evaporation from leaves', 0, 'This is the transpiration stream.'],
    ])],
  ],
  'Respiration and photosynthesis': [
    ['Photosynthesis', explore('limiting', 'What is holding the plant back?')],
    ['Photosynthesis', ask('A farmer pays to heat a greenhouse on a dark winter day. Is it money well spent?', 'Probably not. If light is the limiting factor, extra heat will not raise the rate of photosynthesis. Respiration does speed up with temperature, so the plant may even use sugar faster than it makes it.')],
    ['Respiration', ask('Do plants give out carbon dioxide?', 'Yes, all the time, because they respire day and night. In bright light they photosynthesise faster than they respire, so overall they take carbon dioxide in. At night they only give it out.')],
  ],
  'Coordination and control': [
    ['Homeostasis', ask('Why is negative feedback like a thermostat?', 'The change switches on the response that reverses it. High glucose triggers insulin, insulin lowers glucose, and the lower glucose then switches insulin off. The level swings gently around a set point instead of staying perfectly still.')],
    ['Homeostasis', sort('Nerves or hormones?', ['Nerves', 'Hormones'], [
      ['Pulling your hand off a hot pan', 0, 'A reflex has to be instant.'],
      ['Growing taller during puberty', 1, 'A slow change that lasts for years.'],
      ['Lowering blood glucose after lunch', 1, 'Insulin travels in the blood.'],
      ['Blinking when dust hits your eye', 0, 'Fast, short and aimed at one place.'],
      ['Carried by the blood to many organs', 1, 'Only target organs respond.'],
      ['Uses electrical impulses', 0, 'With chemicals crossing the synapses.'],
    ])],
    [null, ask('Why do synapses use a chemical instead of letting the electricity jump across?', 'The chemical is released on one side only and its receptors are on the other, so impulses can travel in only one direction. It also lets one neurone connect with many others.')],
  ],
  'Immunity and disease': [
    [null, ask('You had flu last year. Why can you catch it again, but rarely measles?', 'Memory cells recognise the antigens of a pathogen they have met. The flu virus mutates often, so its antigens change and old memory cells no longer fit. Measles antigens hardly change, so immunity usually lasts for life.')],
    [null, sort('Which line of defence?', ['Stops them getting in', 'Attacks any pathogen', 'Targets one pathogen'], [
      ['Stomach acid', 0, 'It kills most microbes you swallow.'],
      ['A phagocyte engulfs a bacterium', 1, 'Phagocytes are not fussy about what they engulf.'],
      ['Antibodies lock on to an antigen', 2, 'Each antibody fits one shape of antigen.'],
      ['Mucus in the nose', 0, 'It traps microbes before they reach the lungs.'],
      ['Memory cells respond quickly', 2, 'They remember one particular pathogen.'],
    ])],
    [null, ask('Why vaccinate healthy people against a disease that has nearly vanished?', 'If most people are immune, the pathogen struggles to find its next host. This herd immunity protects babies and people who cannot be vaccinated. When fewer people are vaccinated, outbreaks return.')],
  ],
  'Genetics, evolution and reproduction': [
    [null, explore('punnett', 'Breed some pea plants')],
    ['Natural selection', ask('A giraffe stretches for high leaves all its life. Will its calves have longer necks?', 'No. Changes to the body during life do not change the DNA in its eggs or sperm. What matters is that giraffes born with alleles for longer necks survived better and had more young.')],
    ['Natural selection', ask('Meiosis and mutation both cause variation. Which one makes something brand new?', 'Mutation. It creates new alleles. Meiosis and fertilisation shuffle the alleles that already exist into new combinations, which is why brothers and sisters differ.')],
  ],
  'Ecology and human impact': [
    ['Energy and food chains', ask('Grass in a field traps 50 000 kJ. How much reaches a fox that eats rabbits?', 'About 10% passes on at each step: 5000 kJ reaches the rabbits, then about 500 kJ reaches the fox. This is why there are far fewer foxes than rabbits.')],
    ['Cycles', ask('Farmers sometimes grow peas or clover instead of buying fertiliser. Why does that work?', 'Their roots have nodules full of bacteria that turn nitrogen gas from the air into compounds the plant can use. When the plant is ploughed in, those nitrogen compounds go into the soil for the next crop.')],
    ['Cycles', ask('How can fertiliser washed into a lake kill the fish?', 'It makes algae grow and block the light, so plants below die. Bacteria decompose them and use up the oxygen in the water. The fish suffocate. This is called eutrophication.')],
  ],
  Biotechnology: [
    ['Genetic modification (GM)', ask('Why can a bacterium read a human gene at all?', 'All living things use the same genetic code. The same three bases stand for the same amino acid in a bacterium and in you, so the bacterium builds the same protein.')],
    ['Cloning', sort('For or against GM crops?', ['For', 'Against'], [
      ['Rice engineered to contain more vitamin A', 0, 'It could help prevent blindness where diets are poor.'],
      ['Farmers may have to buy new seed every year', 1, 'An economic argument about power and cost.'],
      ['Crops that need less insecticide', 0, 'An environmental and economic benefit.'],
      ['Genes might spread to wild relatives', 1, 'An environmental risk that is hard to reverse.'],
      ['Higher yields on the same land', 0, 'Less forest has to be cleared.'],
      ['A few identical crops could replace many varieties', 1, 'Less variety means one disease could do more damage.'],
    ])],
  ],
}

export const CHEMISTRY_ACTIVE = {
  'Particles and separation': [
    ['Chromatography', ask('Why does ice float, when most solids sink in their own liquid?', 'In ice, water molecules are held in an open pattern with gaps, so they are further apart than in liquid water. Ice is less dense. In most substances the particles are packed more closely in the solid.')],
    ['Chromatography', sort('How would you separate it?', ['Filtration', 'Crystallisation', 'Distillation', 'Chromatography'], [
      ['Sand from water', 0, 'Sand is insoluble, so it stays in the paper.'],
      ['Copper sulfate from its solution', 1, 'Evaporate some water, then let it cool.'],
      ['Pure water from sea water', 2, 'The water boils off and is condensed.'],
      ['The dyes in a black pen', 3, 'Each dye travels a different distance.'],
      ['Ethanol from water', 2, 'Fractional distillation uses their different boiling points.'],
    ])],
  ],
  'Atoms and the periodic table': [
    ['Reading the periodic table', explore('atom', 'Build an atom')],
    ['Group 1 and Group 7 facts', ask('Reactivity goes UP down group 1 but DOWN group 7. Why opposite?', 'Group 1 atoms lose an electron. Further down it is further from the nucleus and more shielded, so it is easier to lose. Group 7 atoms gain one, and being further from the nucleus makes that harder.')],
    [null, ask('Chlorine has a relative atomic mass of 35.5. No atom has half a neutron, so where does it come from?', 'It is an average. About three quarters of chlorine atoms are chlorine-35 and one quarter are chlorine-37: (75 × 35 + 25 × 37) ÷ 100 = 35.5.')],
  ],
  'Bonding and structure': [
    ['Carbon structures', sort('Which type of structure?', ['Ionic', 'Simple molecular', 'Giant covalent', 'Metallic'], [
      ['Melts at 801 °C. Conducts when melted but not when solid', 0, 'The ions are free to move only once it melts. This is sodium chloride.'],
      ['Boils at −162 °C and never conducts', 1, 'Only weak forces between molecules. This is methane.'],
      ['Conducts as a solid and can be bent', 3, 'Delocalised electrons, and layers that slide.'],
      ['Sublimes above 3500 °C and is extremely hard', 2, 'Every atom is held by strong covalent bonds. This is diamond.'],
      ['Dissolves in water and the solution conducts', 0, 'The ions separate in water.'],
    ])],
    ['Carbon structures', ask('Magnesium oxide melts at about 2850 °C but sodium chloride at only 801 °C. Both are ionic. Why the difference?', 'Mg²⁺ and O²⁻ have double charges, while Na⁺ and Cl⁻ have single ones. Bigger charges attract much more strongly, so more energy is needed to pull the ions apart.')],
  ],
  'Formulae and calculations': [
    [null, explore('balance', 'Balance it')],
    [null, ask('Why does 12 g of carbon contain the same number of atoms as 24 g of magnesium?', 'A magnesium atom has twice the mass of a carbon atom. Twice the mass per atom and twice the total mass gives the same number. Both are exactly one mole, about 6 × 10²³ atoms.')],
    [null, ask('You burn 2.4 g of magnesium and the solid left weighs 4.0 g. Did you create matter?', 'No. The extra 1.6 g is oxygen from the air that joined on. Mass is conserved if you count everything, including gases.')],
  ],
  'Reactions, acids and electrolysis': [
    ['Acids and alkalis', explore('ph', 'What one step of pH means')],
    ['Acids and alkalis', ask('Is a weak acid the same as a dilute acid?', 'No. Weak describes how much of the acid splits into ions. Dilute describes how much water has been added. You can have a concentrated weak acid, such as pure ethanoic acid, or a dilute strong one.')],
    ['Electrolysis', sort('Oxidation or reduction?', ['Oxidation', 'Reduction'], [
      ['Magnesium loses two electrons', 0, 'OIL: oxidation is loss.'],
      ['Cu²⁺ ions become copper atoms at the cathode', 1, 'They gain two electrons.'],
      ['Iron rusts', 0, 'Iron gains oxygen and loses electrons.'],
      ['Iron oxide turns into iron in a blast furnace', 1, 'It loses oxygen, and Fe³⁺ gains electrons.'],
      ['Chloride ions become chlorine at the anode', 0, 'Each ion gives up an electron.'],
    ])],
    ['Electrolysis', ask('Zinc blocks are bolted to a ship\'s steel hull. Why does the hull not rust?', 'Zinc is more reactive than iron, so it loses electrons first and corrodes instead. This is sacrificial protection. It works until the zinc is used up, so the blocks are replaced.')],
  ],
  'Rates and energy': [
    [null, explore('rate', 'Speed up a reaction')],
    [null, ask('A 10 °C rise only makes particles move about 2% faster. So why does the rate roughly double?', 'Particles collide only slightly more often. What changes a lot is how many have at least the activation energy, and that share can roughly double. More of the collisions succeed.')],
    [null, ask('Breaking bonds takes in energy. So how can burning a fuel give energy out?', 'New bonds form in carbon dioxide and water, and making them releases more energy than breaking the old ones took in. The difference is given out, so the reaction is exothermic.')],
  ],
  'Organic chemistry': [
    ['Cracking', sort('Alkane or alkene?', ['Alkane', 'Alkene'], [
      ['Turns orange bromine water colourless', 1, 'Bromine adds across the double bond.'],
      ['C₃H₈', 0, 'It fits CₙH₂ₙ₊₂.'],
      ['C₂H₄', 1, 'It fits CₙH₂ₙ. This is ethene.'],
      ['Has only single bonds, so it is saturated', 0, 'There is no room to add more hydrogen.'],
      ['Can join up to make a polymer such as poly(ethene)', 1, 'The double bond opens up and links to the next molecule.'],
    ])],
    [null, ask('Why do longer hydrocarbon chains have higher boiling points?', 'Longer molecules touch along more of their length, so the forces between them are stronger and need more energy to overcome. The covalent bonds inside the molecules do not break when it boils.')],
  ],
  'Earth and atmosphere': [
    ['How the atmosphere changed', ask('If plants make oxygen, why did it take over a billion years for oxygen to build up?', 'At first oxygen reacted as fast as it was made, mostly with iron dissolved in the oceans. That left bands of red iron oxide in rocks. Only when the iron ran low could oxygen collect in the air.')],
    ['Water and resources', ask('An electric car makes no fumes. Does it have no carbon footprint?', 'It still has one. Making the battery and the car releases carbon dioxide, and so may the power station that charges it. A life cycle assessment counts all of this. Over its life the total is usually lower than for a petrol car.')],
  ],
}

export const PHYSICS_ACTIVE = {
  'Forces and motion': [
    ['Falling and terminal velocity', explore('stopping', 'How far to stop?')],
    ['Falling and terminal velocity', ask('A book rests on a table. Are its weight and the push from the table a Newton\'s third law pair?', 'No. Both act on the book, so they are balanced forces (first law). A third law pair acts on two different objects: the book pushes down on the table and the table pushes up on the book.')],
    [null, ask('Why do airbags save lives if your momentum change is the same either way?', 'Force = change in momentum ÷ time. The airbag makes you stop over a longer time, so the force on your head and chest is much smaller.')],
  ],
  Energy: [
    ['Energy stores', explore('ramp', 'From height to speed')],
    [null, ask('A heater wastes almost no energy. Why can it still be a poor way to heat a home?', 'It turns nearly all the electricity into heat, but the power station may have wasted more than half of its fuel. A heat pump moves heat in from outside, so it can deliver about three times the electrical energy it uses.')],
    [null, sort('Which energy store is filling up?', ['Kinetic', 'Gravitational', 'Elastic', 'Thermal'], [
      ['A lift goes up at a steady speed', 1, 'Height changes, but speed does not.'],
      ['An archer pulls back a bow', 2, 'The bow is bent and stores energy.'],
      ['A car\'s brake pads after a hard stop', 3, 'The car\'s kinetic energy became heat.'],
      ['A ball just after it leaves the racket', 0, 'It is moving faster.'],
      ['A skydiver at terminal velocity: the surrounding air', 3, 'Speed is constant, so the lost height heats the air.'],
    ])],
  ],
  'Particle model of matter': [
    ['Gas pressure', explore('gas', 'Squash it or heat it')],
    ['Gas pressure', ask('Why does sweating cool you even when the sweat is as warm as your skin?', 'The fastest particles escape first, which lowers the average energy of those left. It takes a lot of energy to evaporate water (latent heat), and that energy comes from your skin.')],
    ['Gas pressure', ask('Steam at 100 °C burns worse than water at 100 °C. Why?', 'Steam first condenses on your skin and releases its latent heat, about 2 260 000 J for each kilogram. Then the hot water it turned into cools down as well.')],
  ],
  'Electricity and magnetism': [
    ['Components', explore('ohm', 'Volts, ohms and amps')],
    ['Components', sort('Series or parallel?', ['Series', 'Parallel'], [
      ['The current is the same everywhere', 0, 'There is only one path.'],
      ['Each branch gets the full voltage of the supply', 1, 'That is why every socket at home gives the same voltage.'],
      ['If one lamp breaks, the others stay on', 1, 'Current still has another path.'],
      ['Adding another resistor lowers the total resistance', 1, 'It gives the current an extra route.'],
      ['Adding another resistor makes every lamp dimmer', 0, 'Total resistance goes up and the voltage is shared.'],
    ])],
    ['Magnetism', ask('Why does the National Grid use 400 000 V, when homes need only 230 V?', 'For the same power, a higher voltage means a smaller current (P = VI). Heat lost in the cables is I²R, so cutting the current to a tenth cuts the loss to a hundredth.')],
  ],
  'Waves and light': [
    [null, explore('wave', 'Make a wave')],
    ['Light', ask('A pool looks shallower than it is. Why?', 'Light from the bottom bends away from the normal as it leaves the water. Your brain assumes light travels in straight lines, so it traces the rays back to a point higher than the real bottom.')],
    ['Light', ask('Why can you hear someone round a corner but not see them?', 'Waves spread out most through gaps similar in size to their wavelength. This is diffraction. Sound has wavelengths of centimetres to metres, about the size of a doorway. Light waves are around a million times shorter, so they hardly spread.')],
  ],
  'Atoms, radiation and space': [
    ['Nuclear equations', explore('halfLife', 'Watch a sample decay')],
    ['Nuclear equations', ask('Alpha is stopped by paper. So why can it be the most dangerous kind if you breathe it in?', 'It is the most ionising. Inside the lungs there is no paper or dead skin to stop it, and it gives all its energy to a tiny area of living cells, which damages DNA. Outside the body, gamma is the bigger risk.')],
    ['Space', ask('A satellite is falling all the time. Why does it never hit the Earth?', 'It also moves sideways very fast. As it falls, the Earth\'s surface curves away beneath it by the same amount. Gravity changes its direction, not its speed, so it keeps going round.')],
  ],
}

// Shared by biology, chemistry and physics.
export const SCIENCE_SKILLS_ACTIVE = {
  'Planning investigations': [
    ['Sort your variables', sort('How does temperature affect how fast sugar dissolves?', ['Independent', 'Dependent', 'Control'], [
      ['Temperature of the water', 0, 'It is the thing you change on purpose.'],
      ['Time for the sugar to disappear', 1, 'It is what you measure.'],
      ['Volume of water', 2, 'More water would dissolve it faster, so keep it the same.'],
      ['Size of the sugar grains', 2, 'Smaller grains have more surface area.'],
      ['How much you stir', 2, 'Stirring speeds up dissolving. Say how you keep it the same.'],
    ])],
    [null, ask('Why five values and not three?', 'Two or three points can look like a straight line even when the real pattern is a curve. Five or more show the shape, and let you notice when one point does not fit.')],
  ],
  'Data and evaluation': [
    ['How to evaluate', sort('Random or systematic error?', ['Random', 'Systematic'], [
      ['The balance reads 0.3 g with nothing on it', 1, 'Every reading is too high by 0.3 g. Repeats will not help.'],
      ['You react slightly late with the stopwatch, by a different amount each time', 0, 'It varies, so a mean reduces it.'],
      ['A draught sometimes cools the beaker', 0, 'It is unpredictable.'],
      ['You always read the scale from above', 1, 'Every reading is shifted the same way.'],
    ])],
    ['How to evaluate', ask('Your repeats are 12.1, 12.2 and 12.1, but the true value is 15. What does that tell you?', 'The results are precise (close together) but not accurate. That points to a systematic error, so check the equipment or method. Doing more repeats would not fix it.')],
  ],
  'Impacts of science': [
    [null, ask('Is "it is expensive" a good point?', 'Not yet. Say who pays, compared with what, and why it matters: "It costs poorer countries a large share of their health budget, so fewer people would benefit." A point earns marks when it leads somewhere.')],
  ],
}
