import { bank } from './make'

// Second chemistry set: definitions, formulae, equations and the mole
// calculations that come up in almost every G10 chemistry paper.
const { q, list } = bank('chemistry', 'chem3')

/* ---------- Particles, elements and mixtures ---------- */
q('A', 'Elements and compounds', 'What is a compound?',
  ['Two or more elements chemically bonded together', 'Two or more substances mixed but not bonded', 'A substance made of only one type of atom', 'Any substance that dissolves in water'],
  'Compounds have fixed proportions and can only be separated by chemical reactions. Mixtures are not bonded and can be separated by physical methods.')
q('A', 'Elements and compounds', 'Which of these is a mixture?',
  ['Air', 'Water', 'Carbon dioxide', 'Sodium chloride'],
  'Air contains nitrogen, oxygen, argon and CO₂ mixed together, not bonded. Water, CO₂ and sodium chloride are compounds.')
q('A', 'Purity', 'How can you tell that a sample of water is pure?',
  ['It boils at exactly 100 °C', 'It looks completely clear', 'It has no smell', 'It boils over a range of temperatures'],
  'Pure substances melt and boil at one sharp temperature. Impurities change the boiling point and make it happen over a range.')
q('A', 'Chromatography', 'In paper chromatography, a pure substance gives…',
  ['a single spot', 'several spots at different heights', 'a spot on the start line only', 'a smear up the whole paper'],
  'A pure substance has only one component, so it produces one spot. A mixture separates into several spots.')
q('A', 'Chromatography', 'A spot travels 3 cm and the solvent travels 6 cm. What is the Rf value?',
  ['0.5', '2', '3', '18'],
  'Rf = distance moved by spot ÷ distance moved by solvent = 3 ÷ 6 = 0.5. Rf is always between 0 and 1.')
q('A', 'Electron configuration', 'An element has the electron configuration 2,8,1. Which group and period is it in?',
  ['Group 1, period 3', 'Group 3, period 1', 'Group 1, period 1', 'Group 8, period 2'],
  'The number of shells gives the period (3). The number of outer electrons gives the group (1). This is sodium.')
q('A', 'Group 1', 'Why do Group 1 metals get more reactive down the group?',
  ['The outer electron is further from the nucleus and lost more easily', 'They have more outer electrons lower down', 'The atoms get smaller down the group', 'The nucleus attracts the outer electron more strongly'],
  'More shells means more distance and shielding, so the attraction to the outer electron is weaker. It is lost more easily in reactions.')
q('A', 'Group 7', 'Why do halogens get less reactive down the group?',
  ['Gaining an electron gets harder further from the nucleus', 'They lose their outer electrons more easily lower down', 'They have fewer outer electrons further down the group', 'Their atoms get smaller and smaller down the group'],
  'Halogens react by gaining an electron. Lower down, the outer shell is further from the nucleus and more shielded, so gaining an electron is harder.')
q('A', 'Metals and non-metals', 'Which property is typical of non-metals?',
  ['Poor conductors of heat and electricity', 'Shiny and malleable', 'High melting points and dense', 'Form positive ions'],
  'Non-metals are usually dull, brittle when solid and poor conductors. Graphite is a famous exception because it conducts.')

/* ---------- Formulae and equations ---------- */
q('A', 'Formulae', 'What is the formula of calcium carbonate?',
  ['CaCO₃', 'CaCO₂', 'Ca₂CO₃', 'CaC₂O₃'],
  'Calcium ions are Ca²⁺ and carbonate ions are CO₃²⁻. The charges balance one to one, giving CaCO₃.')
q('A', 'Formulae', 'What is the formula of ammonium sulfate?',
  ['(NH₄)₂SO₄', 'NH₄SO₄', 'NH₄(SO₄)₂', 'NH₃SO₄'],
  'Ammonium is NH₄⁺ and sulfate is SO₄²⁻. Two ammonium ions are needed to balance one sulfate.')
q('A', 'Formulae', 'What is the formula of magnesium chloride?',
  ['MgCl₂', 'MgCl', 'Mg₂Cl', 'MgCl₃'],
  'Mg forms Mg²⁺ and chlorine forms Cl⁻, so two chloride ions balance one magnesium ion.')
q('A', 'Balancing equations', 'Which is the correctly balanced equation?',
  ['4Al + 3O₂ → 2Al₂O₃', '2Al + O₂ → Al₂O₃', 'Al + 3O₂ → 2Al₂O₃', '3Al + 2O₂ → Al₂O₃'],
  'Check each side: 4 Al and 6 O on the left, 4 Al (2 × 2) and 6 O (2 × 3) on the right.')
q('A', 'Balancing equations', 'Balance: __H₂ + __O₂ → __H₂O',
  ['2, 1, 2', '1, 1, 1', '2, 2, 2', '1, 2, 1'],
  '2H₂ + O₂ → 2H₂O gives 4 hydrogen and 2 oxygen atoms on each side.')
q('A', 'Word equations', 'What are the products when sodium reacts with water?',
  ['Sodium hydroxide and hydrogen', 'Sodium oxide and oxygen', 'Sodium hydroxide and oxygen', 'Sodium chloride and water'],
  '2Na + 2H₂O → 2NaOH + H₂. The solution is alkaline and the hydrogen can make the sodium fizz around the surface.')
q('A', 'Word equations', 'What are the products when magnesium reacts with hydrochloric acid?',
  ['Magnesium chloride and hydrogen', 'Magnesium oxide and water', 'Magnesium chloride and water', 'Magnesium hydroxide and chlorine'],
  'Metal + acid → salt + hydrogen. Mg + 2HCl → MgCl₂ + H₂.')
q('A', 'Combustion', 'Methane burns completely in oxygen. What are the products?',
  ['Carbon dioxide and water', 'Carbon monoxide and water', 'Carbon and hydrogen', 'Carbon dioxide and hydrogen'],
  'CH₄ + 2O₂ → CO₂ + 2H₂O. With too little oxygen, incomplete combustion makes carbon monoxide and soot instead.')
q('A', 'Polymers', 'Which is a natural polymer?',
  ['Starch', 'Poly(ethene)', 'Nylon', 'PVC'],
  'Starch, cellulose, proteins and DNA are natural polymers. Poly(ethene), nylon and PVC are synthetic.')
q('A', 'Polymers', 'Poly(ethene) is made by joining many ethene molecules. These small molecules are called…',
  ['monomers', 'isotopes', 'alkanes', 'catalysts'],
  'Monomers are the small repeating units. Ethene can join up because it has a C=C double bond, which opens up during addition polymerisation.')

/* ---------- Moles and quantitative chemistry ---------- */
q('A', 'Relative formula mass', 'What is the Mr of CaCO₃? (Ca = 40, C = 12, O = 16)',
  ['100', '68', '84', '116'],
  '40 + 12 + (3 × 16) = 40 + 12 + 48 = 100.')
q('A', 'Relative formula mass', 'What is the Mr of C₂H₆? (C = 12, H = 1)',
  ['30', '18', '14', '26'],
  '(2 × 12) + (6 × 1) = 24 + 6 = 30.')
q('A', 'Moles', 'How many moles are in 44 g of CO₂? (Mr = 44)',
  ['1 mol', '44 mol', '0.5 mol', '2 mol'],
  'Moles = mass ÷ Mr = 44 ÷ 44 = 1 mol.')
q('A', 'Moles', 'How many moles are in 80 g of NaOH? (Mr = 40)',
  ['2 mol', '0.5 mol', '40 mol', '120 mol'],
  'Moles = 80 ÷ 40 = 2 mol.')
q('A', 'Moles', 'What is the mass of 1.5 moles of CaCO₃? (Mr = 100)',
  ['150 g', '66.7 g', '101.5 g', '15 g'],
  'Mass = moles × Mr = 1.5 × 100 = 150 g.')
q('A', 'Moles', 'What is the mass of 0.5 moles of water? (Mr = 18)',
  ['9 g', '36 g', '18.5 g', '0.028 g'],
  'Mass = 0.5 × 18 = 9 g.')
q('A', 'Concentration', '2 moles of NaCl are dissolved to make 500 cm³ of solution. What is the concentration?',
  ['4 mol/dm³', '1 mol/dm³', '0.004 mol/dm³', '1000 mol/dm³'],
  'Convert the volume first: 500 cm³ = 0.5 dm³. Concentration = 2 ÷ 0.5 = 4 mol/dm³.')
q('A', 'Reacting masses', 'Mg + 2HCl → MgCl₂ + H₂. What mass of Mg reacts with 0.1 mol of HCl? (Mg = 24)',
  ['1.2 g', '2.4 g', '4.8 g', '0.24 g'],
  'The ratio is 1 Mg : 2 HCl, so 0.1 mol HCl needs 0.05 mol Mg. Mass = 0.05 × 24 = 1.2 g.')
q('A', 'Limiting reactant', 'What is a limiting reactant?',
  ['The reactant that is used up first and stops the reaction', 'The reactant that is present in the largest amount', 'A catalyst that slows down the reaction', 'The product formed in the smallest amount'],
  'Once the limiting reactant runs out, no more product can form. The amount of product depends on it, and the other reactant is left in excess.')
q('A', 'Empirical formula', 'A compound contains 12 g of carbon and 32 g of oxygen. What is its empirical formula? (C = 12, O = 16)',
  ['CO₂', 'CO', 'C₂O', 'C₁₂O₃₂'],
  'Moles: C = 12 ÷ 12 = 1, O = 32 ÷ 16 = 2. The simplest ratio is 1 : 2, so CO₂.')
q('A', 'Percentage composition', 'What percentage of the mass of water is hydrogen? (H = 1, O = 16)',
  ['11.1%', '66.7%', '5.6%', '33.3%'],
  'Mr of H₂O = 18. Hydrogen contributes 2. 2 ÷ 18 × 100 = 11.1%.')

/* ---------- Tests and analysis ---------- */
q('A', 'Flame tests', 'A compound gives a crimson (bright red) flame. Which ion is present?',
  ['Lithium', 'Sodium', 'Potassium', 'Copper'],
  'Lithium: crimson. Sodium: yellow. Potassium: lilac. Calcium: orange-red. Copper: green.')
q('A', 'Flame tests', 'Why must the wire loop be cleaned before a flame test?',
  ['Other ions could change the colour', 'A dirty loop will melt in the flame', 'Clean loops make the flame much hotter', 'It stops the compound catching fire'],
  'Contamination, especially sodium, can mask the real colour. Dip the loop in acid and heat it until it gives no colour.')
q('A', 'Tests for gases', 'Which test identifies carbon dioxide?',
  ['It turns limewater cloudy', 'It relights a glowing splint', 'It gives a squeaky pop with a lit splint', 'It bleaches damp litmus paper'],
  'Limewater turns milky with CO₂. Oxygen relights a glowing splint, hydrogen pops and chlorine bleaches litmus.')

/* ---------- Earth and atmosphere ---------- */
q('A', 'Atmosphere', 'The Earth\'s early atmosphere was mostly…',
  ['carbon dioxide, with little or no oxygen', 'oxygen and nitrogen in today\'s proportions', 'pure nitrogen', 'mostly oxygen with some argon'],
  'Volcanoes released CO₂, water vapour and nitrogen. Oxygen built up later from photosynthesis by algae and plants.')
q('A', 'Pollution', 'Which pollutant from car engines causes acid rain?',
  ['Nitrogen oxides', 'Carbon monoxide', 'Water vapour', 'Soot particles'],
  'High engine temperatures make nitrogen and oxygen react. Nitrogen oxides (and sulfur dioxide) dissolve in rain to form acids. Carbon monoxide is toxic.')
q('A', 'Pollution', 'Why is carbon monoxide dangerous?',
  ['It stops blood carrying oxygen', 'It causes acid rain directly', 'It destroys the ozone layer', 'It has a strong smell that causes sickness'],
  'CO is colourless and odourless, so it is hard to detect. It forms from incomplete combustion, which is why boilers need servicing.')
q('A', 'Emulsions', 'Why are emulsifiers added to mayonnaise?',
  ['To stop the oil and water separating', 'To make it taste sweeter', 'To kill bacteria in the egg', 'To make the oil dissolve in water'],
  'Emulsifier molecules have a water-loving head and an oil-loving tail. They sit at the boundary and keep oil droplets spread through the water.')

/* ---------- B: Inquiring and designing ---------- */
q('B', 'Chromatography', 'Why is the start line on chromatography paper drawn in pencil, not pen?',
  ['Pen ink would dissolve and separate too', 'Pencil is easier to see', 'Pen ink stops the solvent moving', 'Pencil makes the spots darker'],
  'Graphite is insoluble in the solvent, so it stays put. Ink would move up the paper and confuse the results.')
q('B', 'Chromatography', 'Why must the start line be above the level of the solvent?',
  ['So the samples do not wash into the solvent', 'So the solvent moves up the paper faster', 'So the paper does not get wet at any point', 'So the Rf values all come out bigger'],
  'If the spots are below the solvent, they wash off into the beaker instead of travelling up the paper.')
q('B', 'Variables', 'A student measures how temperature affects the rate of reaction between magnesium and acid. Which must be controlled?',
  ['Mass of magnesium and acid concentration', 'Temperature of the acid used each time', 'Time taken for the reaction to finish', 'Volume of hydrogen gas that is produced'],
  'Temperature is the independent variable. Time or gas volume is the dependent variable. Mass, surface area, concentration and volume of acid must stay the same.')

/* ---------- C: Processing and evaluating ---------- */
q('C', 'Conservation of mass', 'Calcium carbonate is heated in an open crucible and loses mass. The best explanation is that…',
  ['carbon dioxide gas escaped into the air', 'atoms were destroyed during heating', 'the crucible absorbed some of the mass', 'mass is not conserved in this reaction'],
  'CaCO₃ → CaO + CO₂. Mass is always conserved, but the gas leaves an open container. In a sealed system the mass would stay the same.')
q('C', 'Errors', 'Why might the actual yield of a reaction be lower than the theoretical yield?',
  ['Some product is lost during transfer', 'Atoms are created during the reaction', 'The limiting reactant was in excess', 'Catalysts reduce the amount of product'],
  'Reasons include product left on apparatus, incomplete reactions, side reactions and reversible reactions.')
q('C', 'Data analysis', 'Three titres are 24.10, 24.15 and 23.40 cm³. Which should be used to find the mean?',
  ['24.10 and 24.15 only, because they are concordant', 'All three values', '23.40 only, because it is the lowest', '24.15 only, because it is the highest'],
  'Only concordant results (within 0.10 cm³ of each other) are averaged. 23.40 is an anomaly. Mean = 24.125, so 24.13 cm³.')

/* ---------- D: Impacts ---------- */
q('D', 'Climate change', 'Which is a way of reducing greenhouse gas emissions?',
  ['Using wind power instead of coal', 'Burning more natural gas in homes', 'Clearing forests to make farmland', 'Driving cars with larger engines'],
  'Renewables release almost no CO₂ while running. Also relevant: efficiency, public transport and carbon capture. In Criterion D, weigh cost and reliability too.')
q('D', 'Emulsions', 'Which is a concern sometimes raised about synthetic emulsifiers in processed food?',
  ['Possible effects on gut health still being researched', 'They make food go off much faster', 'They are always made from animal products', 'They contain large amounts of sugar'],
  'Some studies suggest certain emulsifiers may affect gut bacteria, but evidence is still developing. A good Criterion D answer says how strong the evidence is.')


/* ---------- Top-up: Earth and atmosphere ---------- */
q('A', 'Atmosphere', 'Roughly what percentage of today\'s atmosphere is nitrogen?',
  ['78%', '21%', '50%', '1%'],
  'Dry air is about 78% nitrogen, 21% oxygen, 0.9% argon and about 0.04% carbon dioxide.')
q('A', 'Atmosphere', 'How did oxygen build up in the Earth\'s atmosphere?',
  ['Algae and plants released it by photosynthesis', 'Volcanoes released large amounts of it', 'It formed when the oceans evaporated', 'It was carried to Earth by meteorites'],
  'Early algae, then plants, took in CO₂ and gave out O₂ over billions of years. Much CO₂ was also locked away in sedimentary rocks and fossil fuels.')
q('A', 'Atmosphere', 'How did the amount of carbon dioxide in the early atmosphere decrease?',
  ['Photosynthesis, dissolving in oceans and forming rocks', 'It was broken down by sunlight into carbon', 'It escaped into space over time', 'Volcanoes absorbed it back into the Earth'],
  'CO₂ dissolved in the oceans, was used by plants and algae, and became locked up in limestone, coal, oil and gas.')
q('A', 'Greenhouse effect', 'How do greenhouse gases warm the Earth?',
  ['They absorb infrared radiation given off by the Earth', 'They reflect sunlight back towards the ground', 'They make the Sun give out more energy', 'They create heat by reacting with oxygen'],
  'Sunlight warms the surface, which gives off infrared. Gases like CO₂, methane and water vapour absorb and re-emit it, keeping heat in.')
q('A', 'Greenhouse effect', 'Which human activity releases large amounts of methane?',
  ['Cattle farming and rice paddies', 'Burning hydrogen fuel', 'Building wind turbines', 'Planting forests'],
  'Methane comes from cattle digestion, rice fields and landfill. It is a much stronger greenhouse gas than CO₂ per molecule.')
q('A', 'Climate change', 'Which is a likely effect of global warming?',
  ['Rising sea levels', 'A thicker ozone layer over the poles', 'Colder summers across most of the world', 'Less extreme weather everywhere'],
  'Other effects include more extreme weather, changing rainfall patterns and species moving or dying out.')
q('A', 'Pollution', 'Why does burning coal often produce sulfur dioxide?',
  ['Coal contains sulfur impurities', 'Sulfur is made from nitrogen in the air', 'Oxygen turns into sulfur when heated', 'Coal is made almost entirely of sulfur'],
  'Sulfur in fuels burns to make SO₂, which causes acid rain and breathing problems. Power stations remove it with scrubbers.')
q('A', 'Pollution', 'What harm do soot particles (particulates) cause?',
  ['They damage lungs and cause global dimming', 'They destroy the ozone layer', 'They turn rain acidic', 'They poison the blood like carbon monoxide'],
  'Particulates from incomplete combustion, especially in diesel engines, get deep into the lungs and reflect sunlight away.')
q('A', 'Water', 'How is drinking water made safe in many countries?',
  ['Filtering, then sterilising with chlorine, ozone or UV', 'Boiling all of it at the treatment plant', 'Adding salt to kill bacteria', 'Leaving it in the sun for a week'],
  'Filtration removes solids and sterilisation kills microbes. In the UAE, most drinking water comes from desalinating seawater.')
q('A', 'Water', 'What is desalination?',
  ['Removing dissolved salts from seawater', 'Adding chlorine to kill bacteria', 'Filtering mud out of river water', 'Collecting rainwater in tanks'],
  'Distillation or reverse osmosis is used. It needs a lot of energy, so it is used mainly where fresh water is scarce, like the Gulf.')
q('A', 'Resources', 'Why is recycling aluminium better than extracting new aluminium?',
  ['It uses far less energy than electrolysis of ore', 'Recycled aluminium is a different element', 'Aluminium ore is never found in nature', 'Extraction produces no waste at all'],
  'Recycling saves about 95% of the energy, cuts mining and reduces landfill.')

/* ---------- Top-up: rates and energy ---------- */
q('A', 'Rates', 'Why does increasing temperature speed up a reaction?',
  ['Particles collide more often and with more energy', 'Particles become larger and easier to hit', 'The activation energy disappears completely', 'More reactant particles are created by heating'],
  'Collision theory: reactions happen when particles collide with at least the activation energy. Heating makes collisions more frequent and more energetic.')
q('A', 'Rates', 'Why does powdered marble react faster with acid than a single lump of the same mass?',
  ['The powder has a larger surface area', 'The powder contains more calcium carbonate', 'The lump has a higher temperature', 'Powder has a lower activation energy'],
  'More surface area exposes more particles to the acid, so there are more collisions per second.')
q('A', 'Rates', 'Why does increasing concentration increase the rate?',
  ['Particles are more crowded, so collide more', 'Each particle is given more energy', 'The particles get bigger and slower', 'It lowers the temperature of the mixture'],
  'More crowded particles collide more often. For gases, increasing pressure has the same effect.')
q('A', 'Catalysts', 'How does a catalyst speed up a reaction?',
  ['It provides a route with lower activation energy', 'It gives the particles more energy', 'It increases the concentration', 'It is used up and makes more product'],
  'Catalysts are not used up, so a small amount can be reused. Enzymes are biological catalysts.')
q('A', 'Energetics', 'What happens in an exothermic reaction?',
  ['Energy is released and the surroundings get warmer', 'Energy is absorbed and the surroundings cool', 'No energy change takes place at all', 'Mass is lost as heat energy'],
  'Combustion, neutralisation and respiration are exothermic. Thermal decomposition and photosynthesis are endothermic.')
q('A', 'Energetics', 'Which is an everyday use of an endothermic reaction?',
  ['Instant cold packs for sports injuries', 'Hand warmers', 'Self-heating cans of coffee', 'Burning gas in a cooker'],
  'Cold packs dissolve a salt like ammonium nitrate, which takes in heat. Hand warmers and self-heating cans use exothermic reactions.')
q('A', 'Energetics', 'On a reaction profile, what is the activation energy?',
  ['The minimum energy needed to react', 'The total energy released overall', 'The energy stored in the products only', 'The energy lost when new bonds form'],
  'It is the "hill" between reactants and the peak. Breaking bonds needs energy; making bonds releases it.')

/* ---------- Top-up: organic chemistry ---------- */
q('A', 'Crude oil', 'How is crude oil separated into fractions?',
  ['Fractional distillation', 'Filtration', 'Electrolysis', 'Chromatography'],
  'Crude oil is heated and the vapour rises up a column. Fractions condense at different heights depending on their boiling points.')
q('A', 'Crude oil', 'Compared with petrol, bitumen molecules are…',
  ['longer, with higher boiling points', 'shorter, with lower boiling points', 'more flammable and runnier', 'the same size but a different colour'],
  'Longer hydrocarbon chains have stronger forces between molecules, so they boil at higher temperatures and are thicker and less flammable.')
q('A', 'Alkanes and alkenes', 'What is the general formula of the alkanes?',
  ['CₙH₂ₙ₊₂', 'CₙH₂ₙ', 'CₙH₂ₙ₋₂', 'CₙHₙ'],
  'Methane CH₄, ethane C₂H₆, propane C₃H₈. Alkenes have the formula CₙH₂ₙ because of their C=C double bond.')
q('A', 'Alkanes and alkenes', 'How can you test for an alkene?',
  ['Bromine water turns colourless', 'It turns limewater cloudy', 'It relights a glowing splint', 'It turns blue litmus paper red'],
  'The bromine adds across the C=C double bond. Alkanes are saturated, so bromine water stays orange.')
q('A', 'Polymers', 'Why are many plastics a problem in the environment?',
  ['Most are not biodegradable', 'They dissolve quickly in rainwater', 'They react with oxygen to form acids', 'They are made from renewable plants'],
  'Most plastics are not broken down by microbes. They build up in landfill and oceans and break into microplastics.')
q('A', 'Organic chemistry', 'Ethanol can be made by fermentation. What is needed?',
  ['Sugar, yeast and no oxygen at about 30 °C', 'Ethene, steam and a catalyst at 300 °C', 'Crude oil and a high pressure', 'Methane and chlorine in sunlight'],
  'Fermentation uses renewable sugar but is slow. Hydrating ethene with steam is fast but uses crude oil.')
q('A', 'Crude oil', 'Why is cracking useful?',
  ['It turns long chains into shorter, more useful ones', 'It joins short molecules into long ones', 'It removes sulfur from crude oil', 'It separates crude oil into fractions'],
  'There is more demand for petrol than for long-chain fractions. Cracking also makes alkenes for making plastics.')

/* ---------- Top-up: particles, bonding and atoms ---------- */
q('A', 'States of matter', 'What is sublimation?',
  ['A solid turning straight into a gas', 'A gas turning into a liquid', 'A liquid turning into a solid', 'A liquid evaporating below its boiling point'],
  'Dry ice (solid CO₂) sublimes at room temperature. The reverse, gas straight to solid, is called deposition.')
q('A', 'Separation', 'Which method separates salt from salt water while keeping the salt?',
  ['Crystallisation (evaporation)', 'Filtration', 'Chromatography', 'Fractional distillation'],
  'Heat the solution to evaporate some water, then leave it to cool so crystals form. To keep the water instead, use simple distillation.')
q('A', 'Separation', 'Which method separates sand from water?',
  ['Filtration', 'Distillation', 'Crystallisation', 'Chromatography'],
  'Sand is insoluble, so it stays on the filter paper as the residue. The water passes through as the filtrate.')
q('A', 'Separation', 'Simple distillation works because…',
  ['the liquid boils off and is condensed', 'the solid dissolves in the condenser', 'the liquid is filtered through the glass', 'the particles are separated by their size'],
  'Distillation is used to get pure water from seawater. Fractional distillation separates liquids with different boiling points.')
q('A', 'Mixtures', 'Which describes a solution?',
  ['A solute dissolved in a solvent', 'An insoluble solid in a liquid', 'Two liquids that do not mix', 'A pure compound with no water'],
  'In salt water, salt is the solute and water is the solvent. Liquids that do not mix, like oil and water, are immiscible.')
q('A', 'Bonding', 'Why do ionic compounds have high melting points?',
  ['Strong forces between oppositely charged ions', 'Weak forces between small separate molecules', 'Free electrons moving between all the atoms', 'They contain atoms that are very heavy'],
  'A lot of energy is needed to break the many strong electrostatic forces in the giant lattice.')
q('A', 'Bonding', 'Why do ionic compounds conduct electricity only when melted or dissolved?',
  ['The ions must be free to move', 'Electrons are only released in water', 'Solid ionic compounds have no ions', 'Heating creates new charged particles'],
  'In a solid, ions are fixed in place. When molten or dissolved, they can move and carry charge.')
q('A', 'Bonding', 'Why is diamond so hard?',
  ['Each carbon has four strong covalent bonds', 'Its layers of atoms can slide over each other', 'It has free electrons moving between its atoms', 'Its molecules are held together by weak forces'],
  'Graphite has three bonds per carbon in layers, which slide, making it soft and slippery. Its free electrons let it conduct.')
q('A', 'Atomic structure', 'What are isotopes?',
  ['Atoms with different numbers of neutrons', 'Atoms with different numbers of protons', 'Ions of one element with different charges', 'Molecules made of two different elements'],
  'Carbon-12 and carbon-14 both have 6 protons but 6 and 8 neutrons. They react in the same way chemically.')

export const CHEMISTRY_BANK_2 = list
