import { section, p, list, terms, formulas, example, table, watch, brief, flow, tree, timeline, chart, fig } from './blocks'
import { scienceSkills } from './scienceSkills'

export const CHEMISTRY_NOTES = [
  section('Particles and separation', [
    brief([
      'Solids, liquids and gases differ in spacing, movement and energy.',
      'Compounds are bonded. Mixtures are not, so they can be separated.',
      'Choose a method by asking what dissolves and what boils.',
      'Rf = distance moved by spot ÷ distance moved by solvent.',
    ]),
    fig('states', 'How the particles are arranged'),
    p('Everything is made of particles. How they are arranged and how much energy they have decides whether something is a solid, liquid or gas.'),
    table(
      ['', 'Solid', 'Liquid', 'Gas'],
      [
        ['Arrangement', 'Regular, packed tightly', 'Random, close together', 'Random, far apart'],
        ['Movement', 'Vibrate in place', 'Slide past each other', 'Move fast in all directions'],
        ['Shape / volume', 'Fixed shape and volume', 'Takes container shape, fixed volume', 'Fills the container'],
      ],
    ),
    p('Changes of state: melting, boiling (or evaporating), condensing, freezing, and sublimation (solid straight to gas, like dry ice). During a change of state, energy breaks or forms forces between particles, so the temperature stays the same until it finishes.'),
    terms([
      ['Element', 'Made of only one type of atom. Found on the periodic table.'],
      ['Compound', 'Two or more elements chemically bonded in fixed proportions (e.g. H₂O).'],
      ['Mixture', 'Two or more substances together but not bonded. Can be separated physically.'],
      ['Pure substance', 'Only one element or compound. Melts and boils at one exact temperature.'],
      ['Solution', 'A solute dissolved in a solvent (salt in water).'],
      ['Soluble / insoluble', 'Dissolves / does not dissolve.'],
    ]),
    tree('Which method should I use?', 'What is in the mixture?', [
      ['Solid that does not dissolve', ['Filtration', 'Sand and water']],
      ['Dissolved solid', ['Want the solid: crystallisation', 'Want the water: simple distillation']],
      ['Liquids mixed together', ['Fractional distillation', 'Ethanol and water, crude oil']],
      ['Several dissolved colours', ['Chromatography', 'Inks, food colouring']],
    ]),
    fig('distil', 'Simple distillation'),
    table(
      ['Method', 'Separates', 'Example'],
      [
        ['Filtration', 'An insoluble solid from a liquid', 'Sand from water'],
        ['Crystallisation', 'A dissolved solid from a solution (keeps the solid)', 'Salt from salt water'],
        ['Simple distillation', 'A liquid from a solution (keeps the liquid)', 'Pure water from seawater'],
        ['Fractional distillation', 'Liquids with different boiling points', 'Crude oil, ethanol from water'],
        ['Chromatography', 'Dissolved substances, e.g. dyes', 'Inks, food colourings'],
      ],
    ),
    fig('chromatography', 'Reading a chromatogram'),
    list('Chromatography', [
      'Draw the start line in pencil (ink would run), above the solvent level.',
      'Each substance travels a different distance depending on how soluble it is and how strongly it sticks to the paper.',
      'A pure substance gives one spot. A mixture gives several.',
    ]),
    formulas([['Rf = distance moved by spot ÷ distance moved by solvent', 'Always between 0 and 1. Same substance, same solvent → same Rf.']]),
    example('A spot moves 4.2 cm and the solvent moves 7.0 cm. Find Rf.', ['Rf = 4.2 ÷ 7.0'], '0.6'),
  ]),

  section('Atoms and the periodic table', [
    brief([
      'Protons positive, neutrons neutral, electrons negative.',
      'Atomic number = protons. Mass number = protons + neutrons.',
      'Shells fill 2, 8, 8.',
      'Group number = electrons in the outer shell, and that decides how it reacts.',
    ]),
    p('Atoms have a tiny nucleus of protons and neutrons, surrounded by electrons in shells.'),
    table(
      ['Particle', 'Relative mass', 'Charge', 'Where'],
      [
        ['Proton', '1', '+1', 'Nucleus'],
        ['Neutron', '1', '0', 'Nucleus'],
        ['Electron', 'Almost 0 (1/1840)', '−1', 'Shells'],
      ],
    ),
    fig('atom', 'Inside a sodium atom'),
    list('Reading the periodic table', [
      'Atomic number = number of protons (and electrons in a neutral atom).',
      'Mass number = protons + neutrons. So neutrons = mass number − atomic number.',
      'Electron shells fill 2, then 8, then 8. Sodium (11) is 2,8,1.',
      'Group number = number of outer electrons. Period number = number of shells.',
      'Isotopes: same element, same protons, different numbers of neutrons (carbon-12 and carbon-14).',
    ]),
    example('How many protons, neutrons and electrons does ²³Na (atomic number 11) have?', ['Protons = 11', 'Neutrons = 23 − 11 = 12', 'Electrons = 11 (neutral atom)'], '11 p, 12 n, 11 e'),
    table(
      ['Group', 'Name', 'Trend down the group', 'Why'],
      [
        ['1', 'Alkali metals', 'More reactive', 'Outer electron further from nucleus, lost more easily'],
        ['7', 'Halogens', 'Less reactive', 'Harder to attract an extra electron into a shell further out'],
        ['0', 'Noble gases', 'Unreactive', 'Full outer shell'],
      ],
    ),
    tree('Three groups to know', 'Periodic table', [
      ['Group 1', ['Alkali metals', '1 outer electron, easily lost', 'More reactive going down']],
      ['Group 7', ['Halogens', '7 outer electrons, needs 1 more', 'Less reactive going down']],
      ['Group 0', ['Noble gases', 'Full outer shell', 'Do not react']],
    ]),
    list('Group 1 and Group 7 facts', [
      'Alkali metals react with water to make a metal hydroxide (alkaline) and hydrogen: 2Na + 2H₂O → 2NaOH + H₂.',
      'Halogens exist as pairs (Cl₂). Fluorine and chlorine are gases, bromine a liquid, iodine a solid.',
      'A more reactive halogen displaces a less reactive one: chlorine + potassium bromide → potassium chloride + bromine.',
    ]),
    table(
      ['Metals', 'Non-metals'],
      [
        ['Shiny, malleable, ductile', 'Dull and brittle when solid'],
        ['Good conductors of heat and electricity', 'Poor conductors (graphite is an exception)'],
        ['Usually high melting points', 'Usually low melting points'],
        ['Form positive ions', 'Form negative ions (or share electrons)'],
      ],
    ),
    timeline('How the model of the atom changed', [
      ['1803', 'Dalton: tiny solid balls that cannot be split'],
      ['1897', 'Thomson finds the electron. Later he describes the plum pudding model'],
      ['1911', 'Rutherford: a tiny positive nucleus, mostly empty space'],
      ['1913', 'Bohr: electrons travel in shells'],
      ['1932', 'Chadwick finds the neutron'],
    ]),
    p('The model of the atom changed over time: Dalton\'s solid spheres, Thomson\'s "plum pudding", Rutherford\'s nucleus (from the gold foil experiment), Bohr\'s electron shells, and Chadwick\'s discovery of the neutron.'),
  ]),

  section('Bonding and structure', [
    brief([
      'Ionic: metal gives electrons to a non-metal.',
      'Covalent: non-metals share electrons.',
      'Metallic: positive ions in a sea of free electrons.',
      'Structure explains melting point and whether it conducts.',
    ]),
    p('Atoms bond to get a full outer shell. The type of bond explains almost every physical property you will be asked about.'),
    fig('bonds', 'Three types of bond'),
    table(
      ['Bond', 'Between', 'How'],
      [
        ['Ionic', 'Metal + non-metal', 'Metal gives electrons to non-metal, forming oppositely charged ions'],
        ['Covalent', 'Non-metal + non-metal', 'Atoms share pairs of electrons'],
        ['Metallic', 'Metal atoms', 'Positive ions in a "sea" of delocalised electrons'],
      ],
    ),
    example('Explain the bonding in sodium chloride.', ['Sodium (2,8,1) loses one electron to become Na⁺ (2,8)', 'Chlorine (2,8,7) gains that electron to become Cl⁻ (2,8,8)', 'The oppositely charged ions attract strongly in a giant lattice'], 'Ionic bonding'),
    tree('What kind of structure is it?', 'Structure', [
      ['Giant ionic', ['Salt', 'High melting point', 'Conducts when melted or dissolved']],
      ['Simple molecular', ['Water, CO₂', 'Low melting point', 'Does not conduct']],
      ['Giant covalent', ['Diamond, silica', 'Very high melting point', 'Does not conduct (graphite does)']],
      ['Metallic', ['Copper, iron', 'High melting point', 'Conducts']],
    ]),
    table(
      ['Structure', 'Example', 'Melting point', 'Conducts?'],
      [
        ['Giant ionic', 'NaCl', 'High', 'Only when molten or dissolved (ions free to move)'],
        ['Simple molecular', 'H₂O, CO₂, CH₄', 'Low (weak forces between molecules)', 'No'],
        ['Giant covalent', 'Diamond, graphite, silicon dioxide', 'Very high', 'No (except graphite)'],
        ['Metallic', 'Copper, iron', 'Usually high', 'Yes (delocalised electrons)'],
      ],
    ),
    fig('carbon', 'Diamond and graphite'),
    list('Carbon structures', [
      'Diamond: each carbon makes 4 covalent bonds. Very hard, used in cutting tools. Does not conduct.',
      'Graphite: each carbon makes 3 bonds, in layers that slide. Soft and slippery. Conducts because each carbon has one free electron.',
      'Graphene is one layer of graphite. Fullerenes are hollow carbon cages and tubes.',
    ]),
    list('Alloys', [
      'A mixture of a metal with other elements, e.g. steel (iron + carbon), brass (copper + zinc).',
      'Different-sized atoms disrupt the layers so they cannot slide easily. Alloys are harder than pure metals.',
    ]),
    watch('When a simple molecular substance melts, the weak forces BETWEEN molecules break, not the covalent bonds inside them.'),
  ]),

  section('Formulae and calculations', [
    brief([
      'Balance the charges to write a formula.',
      'Balance equations with big numbers in front only.',
      'Moles = mass ÷ Mr. Concentration = moles ÷ volume in dm³.',
      'Mass is conserved: same total before and after.',
    ]),
    p('This is the maths side of chemistry. Learn the three formula triangles and practise until they are automatic.'),
    table(
      ['Ion', 'Formula', 'Ion', 'Formula'],
      [
        ['Sodium', 'Na⁺', 'Chloride', 'Cl⁻'],
        ['Magnesium', 'Mg²⁺', 'Oxide', 'O²⁻'],
        ['Aluminium', 'Al³⁺', 'Hydroxide', 'OH⁻'],
        ['Ammonium', 'NH₄⁺', 'Carbonate', 'CO₃²⁻'],
        ['Calcium', 'Ca²⁺', 'Sulfate', 'SO₄²⁻'],
        ['Hydrogen', 'H⁺', 'Nitrate', 'NO₃⁻'],
      ],
    ),
    p('To write a formula, balance the charges. Calcium (2+) and chloride (1−) → CaCl₂. Ammonium (1+) and sulfate (2−) → (NH₄)₂SO₄.'),
    list('Balancing equations', [
      'Only change the big numbers in front, never the small numbers in formulas.',
      'Count each type of atom on both sides.',
      'Example: 2Na + Cl₂ → 2NaCl. 2H₂ + O₂ → 2H₂O. 4Al + 3O₂ → 2Al₂O₃.',
      'State symbols: (s) solid, (l) liquid, (g) gas, (aq) dissolved in water.',
    ]),
    formulas([
      ['Mr = sum of the relative atomic masses (Ar) in the formula', 'CaCO₃ = 40 + 12 + (3 × 16) = 100'],
      ['Moles = mass ÷ Mr', 'n = m ÷ Mr. Mass in grams.'],
      ['Concentration (mol/dm³) = moles ÷ volume (dm³)', 'cm³ ÷ 1000 = dm³'],
      ['% by mass of an element = (Ar × number of atoms) ÷ Mr × 100', ''],
      ['% yield = actual yield ÷ theoretical yield × 100', ''],
    ]),
    flow('How to do any reacting mass question', [
      ['Write the balanced equation', 'and circle the two substances you care about.'],
      ['Turn what you know into moles', 'moles = mass ÷ Mr.'],
      ['Use the ratio', 'from the big numbers in the equation.'],
      ['Turn back into mass', 'mass = moles × Mr.'],
    ]),
    example('What mass of magnesium reacts with 0.1 mol of HCl? Mg + 2HCl → MgCl₂ + H₂ (Mg = 24)', ['Ratio Mg : HCl = 1 : 2', 'Moles of Mg = 0.1 ÷ 2 = 0.05 mol', 'Mass = 0.05 × 24'], '1.2 g'),
    example('A compound has 12 g of carbon and 32 g of oxygen. Find the empirical formula.', ['Moles C = 12 ÷ 12 = 1', 'Moles O = 32 ÷ 16 = 2', 'Simplest ratio 1 : 2'], 'CO₂'),
    example('2 mol of NaCl is dissolved to make 500 cm³ of solution. Find the concentration.', ['500 cm³ = 0.5 dm³', '2 ÷ 0.5'], '4 mol/dm³'),
    terms([
      ['Conservation of mass', 'Total mass of reactants = total mass of products. If mass seems to change, a gas has escaped or been absorbed.'],
      ['Limiting reactant', 'The reactant that runs out first. It decides how much product forms.'],
      ['Empirical formula', 'The simplest whole-number ratio of atoms in a compound.'],
    ]),
    watch('Always convert cm³ to dm³ before working out concentration.'),
  ]),

  section('Reactions, acids and electrolysis', [
    brief([
      'Acid + metal gives salt + hydrogen. Acid + base gives salt + water.',
      'Acids release H⁺. Alkalis release OH⁻. pH 7 is neutral.',
      'A more reactive metal pushes out a less reactive one.',
      'OIL RIG: oxidation is loss, reduction is gain (of electrons).',
    ]),
    p('Most reactions you need to know fall into a few families. If you learn the general word equations, you can work out almost any specific one.'),
    tree('What do acids do?', 'Acid +', [
      ['metal', ['salt + hydrogen', 'Test: squeaky pop']],
      ['metal oxide or hydroxide', ['salt + water', 'Called neutralisation']],
      ['metal carbonate', ['salt + water + carbon dioxide', 'Test: limewater goes cloudy']],
    ], 'Hydrochloric acid makes chlorides, sulfuric acid makes sulfates, nitric acid makes nitrates.'),
    formulas([
      ['Acid + metal → salt + hydrogen', 'Mg + 2HCl → MgCl₂ + H₂'],
      ['Acid + base (metal oxide/hydroxide) → salt + water', 'HCl + NaOH → NaCl + H₂O (neutralisation)'],
      ['Acid + metal carbonate → salt + water + carbon dioxide', 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂'],
      ['H⁺(aq) + OH⁻(aq) → H₂O(l)', 'The ionic equation for every neutralisation'],
    ]),
    fig('ph', 'The pH scale', 'Each step down is 10 times more acidic.'),
    list('Acids and alkalis', [
      'Acids release H⁺ ions in water. Alkalis release OH⁻ ions.',
      'pH scale: 0 to 6 acidic, 7 neutral, 8 to 14 alkaline. Universal indicator goes red → green → purple.',
      'Strong acids (HCl, H₂SO₄, HNO₃) ionise completely. Weak acids (ethanoic, citric) only partly.',
      'Salt names: hydrochloric acid → chlorides, sulfuric → sulfates, nitric → nitrates.',
    ]),
    flow('Reactivity series', [
      ['Potassium, sodium, calcium', 'react with cold water. Extracted by electrolysis.'],
      ['Magnesium, aluminium', 'react with acid. Extracted by electrolysis.'],
      ['Carbon goes here', 'it can pull oxygen away from any metal below it.'],
      ['Zinc, iron', 'react slowly with acid. Extracted by heating with carbon.'],
      ['Copper, silver, gold', 'do not react with dilute acid. Silver and gold can be found pure.'],
    ], 'Most reactive at the top.'),
    p('Reactivity series (most to least): potassium, sodium, calcium, magnesium, aluminium, (carbon), zinc, iron, (hydrogen), copper, silver, gold. A more reactive metal displaces a less reactive one from its compounds. Metals below carbon are extracted by heating with carbon; those above it need electrolysis.'),
    terms([
      ['Oxidation', 'Gain of oxygen, or loss of electrons.'],
      ['Reduction', 'Loss of oxygen, or gain of electrons.'],
      ['Redox', 'Both happen at the same time. Remember OIL RIG: Oxidation Is Loss, Reduction Is Gain (of electrons).'],
    ]),
    fig('electrolysis', 'Electrolysis'),
    list('Electrolysis', [
      'Passing electricity through a molten or dissolved ionic compound splits it up.',
      'Positive ions (metals, hydrogen) go to the negative electrode (cathode).',
      'Negative ions (non-metals) go to the positive electrode (anode).',
      'Aluminium is extracted from molten aluminium oxide by electrolysis. It needs lots of energy, which is why recycling aluminium saves so much.',
      'In solutions, hydrogen forms at the cathode if the metal is more reactive than hydrogen.',
    ]),
    table(
      ['Test', 'For', 'Positive result'],
      [
        ['Lighted splint', 'Hydrogen', 'Squeaky pop'],
        ['Glowing splint', 'Oxygen', 'Relights'],
        ['Limewater', 'Carbon dioxide', 'Turns milky'],
        ['Damp litmus paper', 'Chlorine', 'Bleached white'],
        ['Flame test', 'Li⁺ / Na⁺ / K⁺ / Ca²⁺ / Cu²⁺', 'Crimson / yellow / lilac / orange-red / green'],
      ],
    ),
  ]),

  section('Rates and energy', [
    brief([
      'Reactions need collisions with enough energy.',
      'Heat, concentration, surface area and catalysts all speed them up.',
      'Exothermic gives out heat. Endothermic takes it in.',
      'Breaking bonds takes energy in. Making bonds gives it out.',
    ]),
    fig('collision', 'Why concentration matters'),
    p('Particles have to collide with enough energy to react. Anything that makes those successful collisions happen more often speeds up the reaction.'),
    table(
      ['Factor', 'Effect', 'Why'],
      [
        ['Temperature ↑', 'Faster', 'Particles move faster: more collisions, and more have enough energy'],
        ['Concentration or pressure ↑', 'Faster', 'More particles in the same space, so more collisions'],
        ['Surface area ↑ (powder)', 'Faster', 'More particles exposed to collide'],
        ['Catalyst', 'Faster', 'Gives a route with lower activation energy. Not used up.'],
      ],
    ),
    formulas([
      ['Mean rate = amount of product formed ÷ time', 'e.g. cm³/s or g/s'],
      ['Rate ∝ 1 ÷ time', 'For "time for the cross to disappear" experiments'],
    ]),
    chart('Amount of product over time', { x: 'time', y: 'product', lines: [{ p: [[0, 0], [8, 44], [18, 70], [30, 79], [44, 80], [98, 80]], smooth: true, c: 'red', label: ['faster', 16, 90] }, { p: [[0, 0], [16, 32], [36, 58], [58, 74], [78, 80], [98, 80]], smooth: true, c: 'blue', label: ['slower', 42, 50] }] }, 'Both end at the same height because they started with the same amounts.'),
    p('On a graph of product against time, the line is steepest at the start (most reactant), then levels off when a reactant runs out. A faster reaction has a steeper line but, with the same amounts, ends at the same height.'),
    list('Energy changes', [
      'Exothermic: gives out heat, temperature rises. Combustion, neutralisation, respiration, hand warmers.',
      'Endothermic: takes in heat, temperature falls. Thermal decomposition, photosynthesis, cold packs.',
      'Breaking bonds takes in energy. Making bonds gives out energy.',
      'If more energy is released making bonds than used breaking them, the reaction is exothermic.',
    ]),
    chart('Exothermic reaction', { x: 'progress of reaction', y: 'energy', lines: [{ p: [[0, 60], [18, 60], [32, 72], [46, 90], [60, 60], [74, 24], [98, 22]], smooth: true, c: 'red' }], notes: [['reactants', 11, 67], ['products', 88, 14], ['activation energy', 46, 97], ['energy given out', 84, 44]] }),
    chart('Endothermic reaction', { x: 'progress of reaction', y: 'energy', lines: [{ p: [[0, 24], [18, 24], [34, 54], [48, 90], [62, 78], [76, 62], [98, 60]], smooth: true, c: 'blue' }], notes: [['reactants', 11, 15], ['products', 88, 52], ['activation energy', 48, 97], ['energy taken in', 80, 36]] }, 'A catalyst gives a route with a lower peak. It does not change where the line starts or ends.'),
    formulas([['Energy change = energy to break bonds − energy released making bonds', 'Negative answer = exothermic']]),
    p('Reversible reactions (⇌) can go both ways. In a closed system they reach dynamic equilibrium, where both directions happen at the same rate.'),
  ]),

  section('Organic chemistry', [
    brief([
      'Crude oil is a mix of hydrocarbons, split by boiling point.',
      'Alkanes have single bonds. Alkenes have a double bond and turn bromine water colourless.',
      'Cracking turns long chains into short, useful ones.',
      'Many small monomers join to make a polymer.',
    ]),
    p('Organic chemistry is the chemistry of carbon compounds, mainly hydrocarbons from crude oil.'),
    list('Crude oil', [
      'A mixture of hydrocarbons formed from ancient sea creatures over millions of years. Non-renewable.',
      'Separated by fractional distillation: heated, vapour rises up a column, fractions condense at different heights.',
      'Short chains: low boiling point, runny, very flammable (petrol, LPG). Long chains: high boiling point, thick (bitumen).',
    ]),
    fig('column', 'Fractional distillation of crude oil'),
    table(
      ['', 'Alkanes', 'Alkenes'],
      [
        ['General formula', 'CₙH₂ₙ₊₂', 'CₙH₂ₙ'],
        ['Bonds', 'Single C-C only (saturated)', 'One C=C double bond (unsaturated)'],
        ['Examples', 'Methane CH₄, ethane C₂H₆, propane C₃H₈', 'Ethene C₂H₄, propene C₃H₆'],
        ['Bromine water', 'Stays orange', 'Turns colourless'],
      ],
    ),
    formulas([
      ['Complete combustion: hydrocarbon + oxygen → carbon dioxide + water', 'CH₄ + 2O₂ → CO₂ + 2H₂O'],
      ['Incomplete combustion (not enough oxygen)', 'Makes carbon monoxide (toxic) and soot'],
    ]),
    list('Cracking', [
      'Breaks long-chain alkanes into shorter alkanes and alkenes, using heat and a catalyst.',
      'Useful because there is more demand for petrol than long chains, and alkenes are used to make polymers.',
    ]),
    list('Polymers', [
      'Many small monomers join to make a long polymer. Ethene → poly(ethene).',
      'Natural polymers: starch, cellulose, proteins, DNA. Synthetic: poly(ethene), PVC, nylon.',
      'Most plastics are not biodegradable, so they build up in landfill and oceans. Options: recycling, reusing, and biodegradable plastics.',
    ]),
    fig('polymer', 'Addition polymerisation'),
    tree('What happens to old plastic?', 'Plastic waste', [
      ['Landfill', ['Cheap', 'Lasts for hundreds of years']],
      ['Burn it', ['Gives energy', 'Gives off CO₂ and toxic gas']],
      ['Recycle', ['Saves oil', 'Must be sorted first']],
      ['Biodegradable', ['Breaks down', 'Needs the right conditions']],
    ]),
    p('Ethanol can be made by fermentation (sugar + yeast, renewable but slow) or by reacting ethene with steam (fast but uses crude oil).'),
  ]),

  section('Earth and atmosphere', [
    brief([
      'Air is about 78% nitrogen and 21% oxygen.',
      'Early air was mostly carbon dioxide. Plants and algae added the oxygen.',
      'Greenhouse gases trap heat that the Earth gives off.',
      'Drinking water is filtered, then sterilised.',
    ]),
    fig('air', 'What is in the air?'),
    p('The atmosphere has changed completely over 4.6 billion years, and humans are changing it again.'),
    flow('How the atmosphere changed', [
      ['Volcanoes', 'gave off carbon dioxide, water vapour and some nitrogen.'],
      ['The Earth cooled', 'and water vapour condensed into oceans.'],
      ['Oceans dissolved carbon dioxide', 'and some became rock.'],
      ['Algae and plants', 'used carbon dioxide and made oxygen.'],
      ['Animals evolved', 'once there was enough oxygen to breathe.'],
    ]),
    list('How the atmosphere changed', [
      'Early atmosphere: mostly carbon dioxide and water vapour from volcanoes, with little or no oxygen.',
      'Water vapour condensed to form the oceans, and CO₂ dissolved in them.',
      'Algae and then plants photosynthesised, removing CO₂ and releasing oxygen.',
      'Carbon got locked up in limestone rocks and fossil fuels.',
      'Today: about 78% nitrogen, 21% oxygen, 0.9% argon, 0.04% carbon dioxide.',
    ]),
    list('Greenhouse effect and climate change', [
      'The Sun\'s energy warms the Earth, which gives off infrared radiation.',
      'Greenhouse gases (CO₂, methane, water vapour) absorb infrared and keep heat in.',
      'Burning fossil fuels, deforestation, cattle farming and landfill increase these gases.',
      'Effects: rising sea levels, more extreme weather, changes to rainfall, habitats and food production.',
    ]),
    fig('greenhouse', 'The greenhouse effect'),
    table(
      ['Pollutant', 'Source', 'Effect'],
      [
        ['Carbon monoxide', 'Incomplete combustion', 'Toxic: stops blood carrying oxygen'],
        ['Sulfur dioxide', 'Burning fuels with sulfur', 'Acid rain, breathing problems'],
        ['Nitrogen oxides', 'Hot car engines', 'Acid rain, breathing problems'],
        ['Particulates (soot)', 'Diesel engines, incomplete combustion', 'Lung damage, global dimming'],
      ],
    ),
    flow('Making tap water safe', [
      ['Screen', 'large objects are caught in a grid.'],
      ['Settle', 'mud sinks to the bottom.'],
      ['Filter', 'sand and gravel remove small bits.'],
      ['Sterilise', 'chlorine, ozone or UV light kills microbes.'],
    ]),
    list('Water and resources', [
      'Drinking water: filter to remove solids, then sterilise with chlorine, ozone or UV.',
      'Desalination removes salt from seawater by distillation or reverse osmosis. It needs a lot of energy, but it is how most UAE drinking water is made.',
      'Recycling metals saves energy and ore. Recycling aluminium uses about 5% of the energy of extracting it new.',
      'A life cycle assessment looks at the environmental impact of a product from raw materials to disposal.',
    ]),
    list('Emulsions', [
      'An emulsion is a mixture of two liquids that do not normally mix, like oil and water (mayonnaise, milk, lotions).',
      'Emulsifiers have a water-loving head and an oil-loving tail, so they stop the liquids separating.',
    ]),
  ]),

  ...scienceSkills({
    hypothesisExample: 'Chemistry example hypothesis: "If the concentration of hydrochloric acid increases, the rate of reaction with magnesium will increase, because there are more acid particles in the same volume, so collisions with magnesium happen more often."',
    variablesExample: 'For the thiosulfate "disappearing cross" experiment: independent = temperature (20, 30, 40, 50, 60 °C, using a water bath); dependent = time for the cross to disappear (convert to rate = 1/time); control = volume and concentration of both solutions, the same cross and the same observer.',
    dExample: 'Chemistry example: "Evaluate two ways of reducing greenhouse gas emissions." Explain the greenhouse effect with infrared absorption, then compare, for example, renewable energy and carbon capture on cost, reliability, scale and environmental impact, and finish with which is more realistic and why.',
  }),
]
