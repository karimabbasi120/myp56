import { bank } from './make'

const { q, list } = bank('chemistry', 'chem2')

/* ---------- A: Particles, atoms and the periodic table ---------- */
q('A', 'States of matter', 'When a solid melts, the temperature stays constant even though energy is supplied. This is because the energy is used to…',
  ['overcome the forces between particles', 'make the particles bigger', 'break bonds inside the particles', 'speed up the thermometer'],
  'During a change of state, energy goes into breaking the attractions between particles rather than raising their kinetic energy, so the temperature levels off.')
q('A', 'States of matter', 'A substance melts at −7 °C and boils at 59 °C. What is its state at 25 °C?',
  ['Liquid', 'Solid', 'Gas', 'Plasma'],
  '25 °C is above the melting point and below the boiling point, so the substance is a liquid. (This is bromine.)')
q('A', 'Separation', 'Which method separates salt from salt solution while keeping the salt?',
  ['Evaporation or crystallisation', 'Filtration', 'Chromatography', 'Fractional distillation'],
  'The salt is dissolved, so filtration will not work. Evaporating the water leaves the salt behind.')
q('A', 'Separation', 'Ethanol (boiling point 78 °C) and water can be separated by…',
  ['fractional distillation', 'filtration through paper', 'chromatography on paper', 'evaporation to dryness'],
  'The liquids mix completely but have different boiling points. Fractional distillation collects the ethanol first at about 78 °C.')
q('A', 'Chromatography', 'In paper chromatography, a spot that travels 3.0 cm while the solvent travels 6.0 cm has an Rf value of…',
  ['0.50', '2.0', '3.0', '9.0'],
  'Rf = distance moved by the spot ÷ distance moved by the solvent = 3.0 ÷ 6.0 = 0.50. Rf values are always between 0 and 1.')
q('A', 'Atomic structure', 'An atom of sodium has atomic number 11 and mass number 23. How many neutrons does it have?',
  ['12', '11', '23', '34'],
  'Neutrons = mass number − atomic number = 23 − 11 = 12. The atomic number gives the number of protons.')
q('A', 'Atomic structure', 'Isotopes of the same element have…',
  ['the same number of protons but a different number of neutrons', 'different numbers of protons', 'different numbers of electrons in neutral atoms', 'different chemical properties'],
  'Isotopes have the same atomic number, so they react the same way. Only their mass number differs.')
q('A', 'Atomic structure', 'Chlorine is 75% chlorine-35 and 25% chlorine-37. What is its relative atomic mass?',
  ['35.5', '36.0', '35.0', '37.0'],
  'Ar = (75 × 35 + 25 × 37) ÷ 100 = (2625 + 925) ÷ 100 = 35.5.')
q('A', 'Electron configuration', 'Which electron arrangement belongs to magnesium (atomic number 12)?',
  ['2, 8, 2', '2, 10', '2, 8, 1, 1', '8, 2, 2'],
  'Shells fill 2, then 8, then the rest. Magnesium has 12 electrons, so 2, 8, 2. Two outer electrons put it in group 2.')
q('A', 'Group 1', 'Potassium reacts more vigorously with water than lithium because…',
  ['its outer electron is further from the nucleus, so it is lost more easily', 'it has more outer electrons, so it can lose more of them in a reaction', 'it is less dense, so it floats and reacts with more of the water', 'it has fewer electron shells, so its outer electron is less shielded'],
  'Going down group 1, atoms get bigger and the outer electron is more shielded from the nucleus, so it is lost more easily and reactivity increases.')
q('A', 'Group 7', 'Chlorine water is added to potassium bromide solution. What happens?',
  ['The solution turns orange as chlorine displaces bromine', 'Nothing happens, because bromine is more reactive than chlorine', 'A white precipitate of potassium chloride forms at the bottom', 'Bubbles of chlorine gas are given off as the solution warms up'],
  'Reactivity decreases down group 7, so chlorine is more reactive than bromine and displaces it: Cl2 + 2KBr → 2KCl + Br2.')
q('A', 'Group 0', 'Why are the noble gases unreactive?',
  ['They have a full outer shell of electrons', 'They exist as single atoms instead of molecules', 'They have the same number of protons and neutrons', 'Their outer electrons are very close to the nucleus'],
  'A full outer shell is a stable arrangement, so noble gases do not need to gain, lose or share electrons.')
q('A', 'Periodic table', 'Mendeleev left gaps in his periodic table because…',
  ['he predicted elements that had not yet been discovered', 'he removed elements that did not fit his ordering by mass', 'he grouped elements by colour and left space for new ones', 'he could not decide which group some metals belonged in'],
  'He ordered elements by atomic mass and properties, leaving gaps for undiscovered elements. Germanium was later found with almost exactly the properties he predicted.')

/* ---------- A: Bonding and structure ---------- */
q('A', 'Ionic bonding', 'When magnesium reacts with oxygen to form magnesium oxide, magnesium atoms…',
  ['lose two electrons to form Mg²⁺ ions', 'gain two electrons', 'share electrons with oxygen', 'lose one proton'],
  'Metals lose electrons to form positive ions. Magnesium (2, 8, 2) loses two electrons and oxygen gains two to form O²⁻.')
q('A', 'Ionic bonding', 'What is the formula of aluminium oxide? (Al³⁺, O²⁻)',
  ['Al2O3', 'AlO', 'Al3O2', 'AlO3'],
  'The charges must balance: 2 × (+3) = +6 and 3 × (−2) = −6, so Al2O3.')
q('A', 'Ionic compounds', 'Sodium chloride conducts electricity when molten but not when solid because…',
  ['the ions are free to move when molten', 'electrons are released when it melts', 'solid sodium chloride has no ions', 'molten salt contains metal atoms'],
  'In the solid, ions are fixed in a lattice. When melted or dissolved, the ions can move and carry charge.')
q('A', 'Covalent bonding', 'Which substance has a giant covalent structure?',
  ['Diamond', 'Water', 'Carbon dioxide', 'Methane'],
  'Diamond is a lattice in which every carbon is bonded to four others. Water, CO2 and methane are simple molecules.')
q('A', 'Covalent bonding', 'Why does graphite conduct electricity but diamond does not?',
  ['Each carbon in graphite has one delocalised electron', 'Graphite contains a small amount of metal impurity', 'Diamond has no covalent bonds between its atoms', 'Graphite is made of ions that move between the layers'],
  'In graphite each carbon bonds to three others, leaving one electron free to move between the layers. In diamond all four outer electrons are used in bonds.')
q('A', 'Simple molecules', 'Methane has a low boiling point because…',
  ['the forces between molecules are weak', 'its covalent bonds are weak', 'it is made of ions', 'it has a giant structure'],
  'Boiling a simple molecular substance only breaks the weak intermolecular forces, not the strong covalent bonds inside each molecule.')
q('A', 'Metallic bonding', 'Metals can be bent and shaped because…',
  ['layers of ions can slide over each other', 'they contain no electrons', 'their atoms are held by covalent bonds', 'they are made of molecules'],
  'Metal ions are arranged in layers within a sea of delocalised electrons. The layers can slide without breaking the metallic bonding.')
q('A', 'Alloys', 'Alloys are harder than pure metals because…',
  ['different-sized atoms disrupt the layers, so they cannot slide easily', 'they contain more delocalised electrons, which hold the ions tighter', 'they are held together by ionic bonds instead of metallic bonds', 'their atoms are all the same size, so they pack together more tightly'],
  'The different-sized atoms distort the regular layers, so it takes more force to make them slide.')

/* ---------- A: Quantitative chemistry ---------- */
q('A', 'Relative formula mass', 'What is the relative formula mass (Mr) of calcium carbonate, CaCO3? (Ca = 40, C = 12, O = 16)',
  ['100', '68', '84', '116'],
  'Mr = 40 + 12 + (3 × 16) = 100.')
q('A', 'Moles', 'How many moles are in 22 g of carbon dioxide? (Mr of CO2 = 44)',
  ['0.5 mol', '2 mol', '22 mol', '968 mol'],
  'Moles = mass ÷ Mr = 22 ÷ 44 = 0.5 mol.')
q('A', 'Percentage composition', 'What is the percentage by mass of oxygen in water, H2O? (H = 1, O = 16)',
  ['89%', '67%', '33%', '11%'],
  'Mr of water = 18. Oxygen = 16 ÷ 18 × 100 = 88.9%, about 89%.')
q('A', 'Reacting masses', '2Mg + O2 → 2MgO. What mass of magnesium oxide is made from 48 g of magnesium? (Mg = 24, O = 16)',
  ['80 g', '40 g', '64 g', '96 g'],
  '48 g of Mg = 2 mol. The ratio Mg : MgO is 2 : 2, so 2 mol of MgO, which is 2 × 40 = 80 g.')
q('A', 'Concentration', 'What is the concentration of a solution made by dissolving 0.25 mol of salt in 500 cm³ of water?',
  ['0.5 mol/dm³', '0.125 mol/dm³', '2 mol/dm³', '125 mol/dm³'],
  '500 cm³ = 0.5 dm³. Concentration = 0.25 ÷ 0.5 = 0.5 mol/dm³.')
q('A', 'Balancing equations', 'Which is the balanced equation for the combustion of methane?',
  ['CH4 + 2O2 → CO2 + 2H2O', 'CH4 + O2 → CO2 + H2O', 'CH4 + 3O2 → CO2 + 2H2O', '2CH4 + O2 → 2CO2 + H2O'],
  'Count atoms on each side: 1 C, 4 H and 4 O. Only the first equation balances.')
q('A', 'Conservation of mass', 'When a metal carbonate is heated in an open tube, the mass decreases. This is because…',
  ['carbon dioxide gas escapes', 'mass is destroyed', 'the metal evaporates', 'oxygen is absorbed'],
  'Mass is always conserved. The loss is the mass of CO2 that left as a gas, for example CaCO3 → CaO + CO2.')
q('A', 'Yield', 'A reaction could make 20 g of product but only 15 g is collected. What is the percentage yield?',
  ['75%', '25%', '133%', '5%'],
  'Percentage yield = actual ÷ theoretical × 100 = 15 ÷ 20 × 100 = 75%.')

/* ---------- A: Reactions ---------- */
q('A', 'Reactivity series', 'Iron is added to copper sulfate solution. Which observation is expected?',
  ['A brown coating forms and the blue colour fades', 'No change, as copper is more reactive', 'The solution turns red', 'Bubbles of hydrogen form'],
  'Iron is more reactive than copper, so it displaces it: Fe + CuSO4 → FeSO4 + Cu. Copper metal is brown, and blue Cu²⁺ ions are used up.')
q('A', 'Extraction', 'Aluminium is extracted by electrolysis rather than by heating with carbon because…',
  ['aluminium is more reactive than carbon', 'carbon is too expensive', 'aluminium has a low melting point', 'electrolysis is cheaper'],
  'Carbon can only reduce metals below it in the reactivity series, such as iron. Aluminium is above carbon, so electrolysis is needed, which uses a lot of energy.')
q('A', 'Redox', 'In the reaction CuO + H2 → Cu + H2O, the copper oxide is…',
  ['reduced, because it loses oxygen', 'oxidised, because it loses oxygen', 'neither oxidised nor reduced', 'acting as a catalyst'],
  'Reduction is the loss of oxygen (or gain of electrons). Hydrogen gains oxygen, so it is oxidised.')
q('A', 'Acids', 'Which ion is present in all acidic solutions?',
  ['H⁺', 'OH⁻', 'Cl⁻', 'Na⁺'],
  'Acids release hydrogen ions in water. Alkalis release hydroxide ions (OH⁻).')
q('A', 'Neutralisation', 'Which word equation is correct?',
  ['acid + metal carbonate → salt + water + carbon dioxide', 'acid + metal → salt + water + carbon dioxide', 'acid + metal oxide → salt + hydrogen + water', 'acid + alkali → salt + water + carbon dioxide'],
  'Acid + metal gives salt + hydrogen. Acid + base gives salt + water. Only carbonates also give carbon dioxide.')
q('A', 'Salts', 'Which salt is made when sulfuric acid reacts with zinc oxide?',
  ['Zinc sulfate', 'Zinc chloride', 'Zinc nitrate', 'Zinc sulfide'],
  'Sulfuric acid makes sulfates, hydrochloric acid makes chlorides and nitric acid makes nitrates.')
q('A', 'pH', 'A solution of pH 3 compared with one of pH 5 has…',
  ['100 times the concentration of H⁺ ions', '2 times the concentration of H⁺ ions', 'half the concentration of H⁺ ions', 'the same concentration of H⁺ ions'],
  'Each pH unit is a factor of 10. Two units lower means 10 × 10 = 100 times more H⁺ ions.')
q('A', 'Strong and weak acids', 'Ethanoic acid is a weak acid. This means it…',
  ['only partly ionises in water', 'is always dilute', 'does not contain hydrogen', 'has a pH above 7'],
  '"Weak" refers to how much the acid ionises, not how concentrated it is. A concentrated weak acid can exist.')
q('A', 'Electrolysis', 'During the electrolysis of molten lead bromide, what forms at the cathode (negative electrode)?',
  ['Lead', 'Bromine', 'Hydrogen', 'Oxygen'],
  'Positive Pb²⁺ ions move to the cathode and gain electrons to form lead. Bromide ions lose electrons at the anode to form bromine.')
q('A', 'Electrolysis', 'When sodium chloride solution is electrolysed, hydrogen forms at the cathode instead of sodium because…',
  ['sodium is more reactive than hydrogen', 'there is no sodium in the solution', 'sodium is a gas', 'hydrogen ions are negative'],
  'In solutions, the less reactive of the metal and hydrogen is discharged. Sodium is very reactive, so hydrogen gas forms.')
q('A', 'Energy changes', 'A reaction gives out heat and the temperature of the surroundings rises. It is…',
  ['exothermic', 'endothermic', 'a reversible reaction at equilibrium', 'a physical change only'],
  'Exothermic reactions release energy to the surroundings. Combustion and neutralisation are examples.')
q('A', 'Bond energies', 'A reaction is endothermic overall when…',
  ['more energy is needed to break bonds than is released making new bonds', 'more energy is released making bonds than breaking them', 'no bonds are broken', 'it happens very fast'],
  'Breaking bonds takes in energy and making bonds releases it. If breaking takes in more, the overall change is endothermic.')
q('A', 'Rates', 'Powdered marble reacts faster with acid than marble chips of the same mass because…',
  ['the powder has a larger surface area, so collisions are more frequent', 'the powder particles move faster, so they collide with more energy', 'the powder contains more calcium carbonate than the same mass of chips', 'the powder lowers the activation energy, acting as its own catalyst'],
  'More exposed surface means more particles available to collide with acid particles per second.')
q('A', 'Catalysts', 'A catalyst speeds up a reaction by…',
  ['providing a route with lower activation energy', 'raising the temperature of the reacting mixture', 'reacting with the products to remove them quickly', 'increasing the number of reactant particles present'],
  'A catalyst is not used up. It provides an alternative pathway, so more collisions have enough energy to react.')
q('A', 'Equilibrium', 'In a closed system at dynamic equilibrium…',
  ['the forward and reverse reactions happen at the same rate', 'both reactions have stopped', 'only the forward reaction occurs', 'the amounts of reactants and products are always equal'],
  'At equilibrium, both reactions continue at equal rates, so amounts stay constant. They do not have to be equal.')

/* ---------- A: Organic and Earth chemistry ---------- */
q('A', 'Crude oil', 'Fractions from crude oil with longer carbon chains…',
  ['have higher boiling points and are more viscous', 'have lower boiling points and are more runny', 'are easier to ignite and burn more cleanly', 'evaporate more easily and are less viscous'],
  'Longer molecules have stronger intermolecular forces, so they boil at higher temperatures, flow less easily and are harder to ignite.')
q('A', 'Alkanes and alkenes', 'Bromine water is added to an unknown hydrocarbon and it turns from orange to colourless. The hydrocarbon is…',
  ['an alkene', 'an alkane', 'a noble gas', 'an alcohol'],
  'Alkenes have a C=C double bond, which reacts with bromine. Alkanes are saturated and leave bromine water orange.')
q('A', 'Cracking', 'Why are long-chain alkanes cracked?',
  ['To make shorter, more useful fuels and alkenes for plastics', 'To join short molecules into longer ones for use as lubricants', 'To remove sulfur impurities so that the fuels burn more cleanly', 'To separate crude oil into fractions with different boiling points'],
  'There is more demand for short-chain fuels like petrol than supply. Cracking also produces alkenes used to make polymers.')
q('A', 'Polymers', 'Poly(ethene) is made from ethene by…',
  ['addition polymerisation, joining many monomers', 'fractional distillation of crude oil fractions', 'cracking long chains into many short molecules', 'condensation, releasing water between monomers'],
  'The double bond in each ethene monomer opens up, letting thousands of monomers join into a long chain.')
q('A', 'Combustion', 'Incomplete combustion of a fuel in a faulty boiler is dangerous because it produces…',
  ['carbon monoxide, a toxic gas', 'carbon dioxide, a toxic gas', 'sulfur dioxide, an acidic gas', 'nitrogen, a poisonous gas'],
  'With too little oxygen, carbon monoxide forms. It binds to haemoglobin and stops blood carrying oxygen. It has no colour or smell.')
q('A', 'Tests for gases', 'A lighted splint gives a squeaky pop. The gas is…',
  ['hydrogen', 'oxygen', 'carbon dioxide', 'chlorine'],
  'Hydrogen pops. Oxygen relights a glowing splint, carbon dioxide turns limewater cloudy and chlorine bleaches damp litmus paper.')
q('A', 'Tests for ions', 'A metal compound gives a lilac flame. Which metal ion is present?',
  ['Potassium', 'Sodium', 'Copper', 'Calcium'],
  'Flame colours: potassium lilac, sodium yellow, copper blue-green, calcium orange-red, lithium crimson.')

/* ---------- B: Inquiring and designing ---------- */
q('B', 'Variables', 'A student investigates how acid concentration affects the time for magnesium ribbon to dissolve. Which must be controlled?',
  ['The length of magnesium ribbon and the volume of acid', 'The concentration of the acid and the length of ribbon', 'The time taken and the temperature of the acid', 'The volume of gas produced and the size of the flask'],
  'Concentration is the independent variable and time is the dependent variable. Mass of magnesium, acid volume and temperature must stay the same.')
q('B', 'Method', 'To measure the rate of a reaction that produces a gas, the most accurate method is to…',
  ['collect the gas in a gas syringe and record the volume at regular intervals', 'count the bubbles produced each minute and estimate the volume from that', 'measure the temperature rise every minute as the gas is produced', 'weigh the flask only at the start and end and work out the total gas lost'],
  'A gas syringe gives volume readings over time, which lets you draw a rate graph.')
q('B', 'Method', 'In the "disappearing cross" experiment with sodium thiosulfate and acid, the dependent variable is…',
  ['the time until the cross can no longer be seen', 'the temperature of the solution at the start', 'the concentration of the sodium thiosulfate used', 'the volume of sulfur precipitate that forms'],
  'The sulfur precipitate makes the solution cloudy. You time how long until the cross under the flask disappears.')
q('B', 'Apparatus', 'Which piece of apparatus measures 25.0 cm³ of solution most accurately for a titration?',
  ['A volumetric pipette', 'A beaker', 'A 100 cm³ measuring cylinder', 'A conical flask'],
  'A volumetric pipette is calibrated to deliver one exact volume. Beakers and flasks are only rough guides.')
q('B', 'Titration', 'Why is the burette filled and read at eye level, at the bottom of the meniscus?',
  ['To avoid parallax error and read the volume accurately', 'To make sure the burette is vertical before titrating', 'To check for air bubbles trapped below the tap', 'To stop the indicator changing colour too early'],
  'Reading from above or below makes the level seem higher or lower than it really is.')
q('B', 'Safety', 'Why should goggles be worn when heating copper carbonate in a boiling tube?',
  ['Hot solid could spit out of the tube', 'Copper carbonate is radioactive', 'The tube will freeze', 'It produces bright light'],
  'Heating solids can make them spit. Point the tube away from people and wear eye protection.')
q('B', 'Safety', 'When diluting concentrated acid, you should…',
  ['add acid slowly to water', 'add water quickly to acid', 'heat the acid first', 'mix them in a sealed bottle'],
  'Adding water to concentrated acid can release heat so fast that the mixture boils and spits. Adding acid to water spreads the heat out.')
q('B', 'Hypothesis', 'Which hypothesis is the most testable?',
  ['If the acid gets hotter, it will react faster with marble chips, because particles collide more often and with more energy', 'If the acid gets hotter, it will react more slowly with marble chips, because heat breaks the bonds in the acid particles', 'If the marble chips get bigger, the acid will react faster, because there is more calcium carbonate for the acid to react with', 'The acid will react with the marble chips, because acids react with carbonates to form a salt, water and carbon dioxide'],
  'A testable hypothesis names the independent and dependent variables, predicts the direction of change and explains why.')
q('B', 'Fair test', 'Why should the same mass of catalyst be used in each trial when comparing catalysts?',
  ['So that any difference in rate is due to the type of catalyst only', 'So that each catalyst is used up at the same rate during the reaction', 'So that the total volume of gas produced is larger for every catalyst', 'So that the reaction mixture reaches the same final temperature each time'],
  'Changing more than one variable at a time makes it impossible to know which one caused the effect.')
q('B', 'Range and interval', 'A student wants to test the effect of temperature on rate. Which set of temperatures is best?',
  ['20, 30, 40, 50, 60 °C', '20, 21, 22 °C', '20 °C and 90 °C only', '20, 60, 61, 62 °C'],
  'Five evenly spaced values across a sensible range give a clear trend. Very high temperatures may be unsafe.')
q('B', 'Making salts', 'To make pure dry copper sulfate crystals from copper oxide and sulfuric acid, which step comes straight after adding excess copper oxide?',
  ['Filter to remove the unreacted copper oxide', 'Evaporate all the water immediately', 'Add more acid', 'Heat the copper oxide alone'],
  'Excess base makes sure all the acid reacts. Filter off the leftover solid, then warm the solution and leave it to crystallise.')

/* ---------- C: Processing and evaluating ---------- */
q('C', 'Rate graphs', 'On a graph of volume of gas against time, the curve gets less steep and then levels off. This shows that…',
  ['the rate falls as reactants are used up, then the reaction stops', 'the rate rises as the mixture warms up, then the gas escapes', 'the catalyst is used up, so the reaction slows and then stops', 'the gas syringe is full, so no more gas can be measured'],
  'The gradient is the rate. As reactant concentration falls, collisions become less frequent. A flat line means one reactant has run out.')
q('C', 'Rate calculations', '60 cm³ of gas is produced in the first 20 s. What is the mean rate of reaction?',
  ['3 cm³/s', '1200 cm³/s', '0.33 cm³/s', '80 cm³/s'],
  'Mean rate = volume ÷ time = 60 ÷ 20 = 3 cm³/s.')
q('C', 'Titration results', 'Titres of 24.10, 23.50, 23.55 and 23.45 cm³ are recorded. Which values should be used to find the mean titre?',
  ['23.50, 23.55 and 23.45', 'All four', '24.10 only', '24.10 and 23.50'],
  'The first is usually a rough titration. Use concordant results (within 0.10 cm³ of each other). The mean is 23.50 cm³.')
q('C', 'Errors', 'Some gas escaped before the bung was put on the flask. What effect would this have on the results?',
  ['The measured volume would be too low (a systematic error)', 'The measured volume would be too high (a systematic error)', 'The readings would be more spread out (a random error)', 'The rate would be higher at the start (a zero error)'],
  'Gas lost at the start makes every reading too low by a similar amount, so it is a systematic error.')
q('C', 'Evaluation', 'Two students time the same reaction with a stopwatch and get different times. What is the most likely cause?',
  ['Different reaction times when starting and stopping the watch', 'The stopwatch only measures to the nearest 0.01 seconds', 'The temperature of the room changed between the two readings', 'The reaction went faster the second time it was observed'],
  'Human reaction time causes random error. Using a data logger or light sensor would reduce it.')
q('C', 'Graphs', 'Temperature change is plotted against volume of alkali added to acid. The temperature rises, peaks, then falls. The peak shows…',
  ['the point where neutralisation is complete', 'the start of the reaction', 'that the reaction is endothermic', 'that no more acid was present at the start'],
  'Neutralisation is exothermic. After all the acid has reacted, extra alkali at room temperature cools the mixture.')
q('C', 'Conclusions', 'Doubling the concentration of acid halves the time taken for the reaction. What does this suggest?',
  ['The rate is directly proportional to concentration', 'Concentration has no effect', 'Rate is inversely proportional to concentration', 'The reaction is endothermic'],
  'Rate is about 1 ÷ time. If time halves, the rate doubles, so rate is proportional to concentration.')
q('C', 'Precision', 'A balance reads to 0.01 g. Which value is recorded to the correct precision?',
  ['2.40 g', '2.4 g', '2 g', '2.400 g'],
  'Record all the digits the instrument shows, including a final zero. 2.40 g shows the reading is precise to 0.01 g.')
q('C', 'Data analysis', 'Calculate the energy change: 50 g of water rises by 6 °C. (Q = mcΔT, c = 4.2 J/g°C)',
  ['1260 J', '300 J', '210 J', '25.2 J'],
  'Q = 50 × 4.2 × 6 = 1260 J. This is the energy released to the water by the reaction.')
q('C', 'Evaluation', 'In a calorimetry experiment, the measured energy released is much lower than the textbook value. The main reason is…',
  ['heat lost to the surroundings', 'the thermometer was too accurate', 'too much fuel was burned', 'the water was pure'],
  'Heat escapes to the air and the container. Insulating the beaker and using a lid would reduce this.')
q('C', 'Chromatography', 'A food dye gives three spots, one of which matches a known banned dye. What can you conclude?',
  ['The dye is a mixture and probably contains the banned dye', 'The dye is pure, as all three spots came from one sample', 'The banned dye is not present, as it would show one spot', 'The dye contains three banned dyes, as there are three spots'],
  'Three spots shows a mixture. A spot with the same Rf value as a known dye, in the same solvent, suggests that dye is present.')

/* ---------- D: Reflecting on the impacts of science ---------- */
q('D', 'Climate change', 'Which statement explains how carbon dioxide causes global warming?',
  ['It absorbs infrared radiation from the Earth and re-emits some back', 'It makes the ozone layer thinner, so more sunlight reaches the surface', 'It reflects incoming sunlight back towards the ground below the clouds', 'It reacts with water vapour to form acid rain, which warms the oceans'],
  'Greenhouse gases trap outgoing infrared radiation, so the Earth loses heat more slowly. Ozone depletion is a different issue.')
q('D', 'Acid rain', 'Burning coal containing sulfur causes acid rain because…',
  ['sulfur dioxide dissolves in rainwater to form acids', 'carbon dioxide reacts with sulfur to form an alkali', 'coal contains nitric acid that is released when it burns', 'sulfur particles make rain clouds form more quickly'],
  'Sulfur burns to form SO2, which dissolves in water to form sulfuric acids. This damages buildings, forests and lakes.')
q('D', 'Plastics', 'Which is the strongest argument for reducing single-use plastics?',
  ['Most are not biodegradable and stay in the environment for centuries', 'Most are made from plants, so producing them uses up farmland', 'Plastic is more expensive to make than glass, paper or metal', 'Most plastics dissolve slowly in water and poison drinking supplies'],
  'Polymers like poly(ethene) are not broken down by decomposers, so they build up in oceans and harm wildlife.')
q('D', 'Life cycle assessment', 'A company claims paper bags are better for the environment than plastic ones. A life cycle assessment would also consider…',
  ['the energy and water used to make, transport and dispose of each bag', 'only how much each bag costs to produce and to sell in shops', 'only how strong each bag is and how many times it can be reused', 'only how each bag looks and whether customers prefer to use it'],
  'LCAs look at raw materials, manufacture, use and disposal. Paper bags need more energy and water to make, though they biodegrade.')
q('D', 'Fuels', 'Hydrogen is described as a "clean" fuel. What is a fair criticism of this?',
  ['Most hydrogen is currently made from fossil fuels, which releases CO2', 'Burning hydrogen produces carbon monoxide as well as water vapour', 'Hydrogen does not burn easily, so it needs a fossil fuel to ignite it', 'Burning hydrogen produces smoke particles that pollute the air in cities'],
  'Burning hydrogen only makes water, but how it is made matters. Hydrogen made by electrolysis using renewable electricity is much cleaner.')
q('D', 'Water', 'Why is chlorine added to drinking water, despite being toxic in large amounts?',
  ['In small amounts it kills harmful microorganisms', 'In small amounts it improves the taste of water', 'In small amounts it removes dissolved salts', 'In small amounts it makes hard water softer'],
  'The dose is low enough to be safe for humans but kills bacteria. This is a risk and benefit decision that has saved millions of lives.')
q('D', 'Resources', 'Why is recycling aluminium cans so worthwhile?',
  ['It uses about 5% of the energy needed to extract new aluminium', 'Aluminium is a renewable resource, so recycling keeps it renewable', 'Aluminium rusts quickly in landfill and releases toxic compounds', 'New aluminium can only be made by recycling old aluminium cans'],
  'Extracting aluminium by electrolysis uses huge amounts of electricity. Recycling saves energy, ore and landfill space.')
q('D', 'Fertilisers', 'Fertilisers increase crop yields but can harm rivers. Which balanced approach would a scientist recommend?',
  ['Apply only the amount needed and avoid spreading before heavy rain', 'Ban all fertilisers and accept that crop yields will fall sharply', 'Use as much fertiliser as possible, since excess is washed away', 'Spread fertiliser just before rain, so that it soaks in quickly'],
  'Precise application keeps yields high while reducing run-off and eutrophication.')
q('D', 'Ozone', 'CFCs were banned by the Montreal Protocol because they…',
  ['break down ozone in the upper atmosphere, letting more UV reach the surface', 'dissolve in rainwater to form acid rain that damages forests and lakes', 'are poisonous to breathe in, even in the small amounts released by fridges', 'absorb sunlight in the upper atmosphere, making the ozone layer too thick'],
  'Chlorine from CFCs destroys ozone. The ban is a good example of international action based on science. The ozone layer is slowly recovering.')
q('D', 'Nanoparticles', 'Silver nanoparticles are used in socks to kill bacteria. Why are some scientists concerned?',
  ['Their effects on health and the environment are not yet fully understood', 'They make the socks heavier and less comfortable to wear for long periods', 'They are too large to wash out, so they build up inside the fabric', 'Silver reacts with sweat to produce a gas that is harmful to breathe in'],
  'Nanoparticles have a huge surface area and may behave differently from bulk materials. Long-term risks need more research.')

export const CHEMISTRY_BANK = list
