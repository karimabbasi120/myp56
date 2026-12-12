import { section, p, list, terms, formulas, example, table, watch, tip } from './blocks'
import { scienceSkills } from './scienceSkills'

export const PHYSICS_NOTES = [
  section('Forces and motion', [
    p('Physics marks are often lost on units, not ideas. Write the equation, substitute, then give the answer with its unit.'),
    terms([
      ['Scalar', 'Size only: distance, speed, mass, time, energy.'],
      ['Vector', 'Size and direction: displacement, velocity, acceleration, force, momentum.'],
      ['Displacement', 'Distance in a straight line from start to finish, with a direction.'],
      ['Velocity', 'Speed in a given direction.'],
      ['Inertia', 'An object\'s tendency to keep doing what it is already doing.'],
      ['Resultant force', 'The single force that has the same effect as all the forces acting together.'],
    ]),
    formulas([
      ['Speed = distance ÷ time', 'v = s ÷ t (m/s, m, s)'],
      ['Acceleration = change in velocity ÷ time', 'a = (v − u) ÷ t (m/s²)'],
      ['Force = mass × acceleration', 'F = ma (N, kg, m/s²)'],
      ['Weight = mass × gravitational field strength', 'W = mg, g = 9.8 N/kg on Earth (often 10)'],
      ['Momentum = mass × velocity', 'p = mv (kg m/s)'],
      ['v² = u² + 2as', 'For constant acceleration (Extended / higher)'],
      ['Moment = force × perpendicular distance', 'M = Fd (N m)'],
      ['Pressure = force ÷ area', 'P = F ÷ A (Pa = N/m²)'],
      ['Force = spring constant × extension', 'F = ke (Hooke\'s law)'],
    ]),
    example('A car speeds up from 10 m/s to 25 m/s in 3 s. Find its acceleration.', ['a = (v − u) ÷ t', 'a = (25 − 10) ÷ 3 = 15 ÷ 3'], '5 m/s²'),
    example('A 2 kg trolley at 3 m/s hits and sticks to a stationary 1 kg trolley. How fast do they move?', ['Momentum before = 2 × 3 = 6 kg m/s', 'Momentum after = 6 kg m/s (conserved)', 'v = 6 ÷ (2 + 1)'], '2 m/s'),
    table(
      ['Newton\'s law', 'In words', 'Example'],
      [
        ['First', 'No resultant force: an object stays still or keeps moving at constant velocity', 'A car on cruise control with balanced forces'],
        ['Second', 'Resultant force = mass × acceleration', 'Bigger force, bigger acceleration'],
        ['Third', 'When A pushes B, B pushes A back with an equal and opposite force', 'A rocket pushes gas down; gas pushes rocket up'],
      ],
    ),
    list('Motion graphs', [
      'Distance-time: gradient = speed. Flat line = stationary. Curve = accelerating.',
      'Velocity-time: gradient = acceleration. Area under the line = distance travelled.',
    ]),
    list('Falling and terminal velocity', [
      'At first, weight is much bigger than air resistance, so the object accelerates.',
      'As speed increases, air resistance increases.',
      'When air resistance equals weight, the resultant force is zero and it falls at a constant speed: terminal velocity.',
      'Opening a parachute increases air resistance, so the skydiver slows to a new, lower terminal velocity.',
    ]),
    p('Stopping distance = thinking distance + braking distance. Thinking distance increases with speed, tiredness, alcohol and distractions. Braking distance increases with speed, wet or icy roads and worn tyres or brakes.'),
    watch('Mass (kg) and weight (N) are different. Your mass is the same on the Moon; your weight is about a sixth.'),
  ]),

  section('Energy', [
    p('Energy is never used up. It is transferred from one store to another, and some always ends up spread out as heat in the surroundings.'),
    list('Energy stores', [
      'Kinetic (moving things), gravitational potential (raised objects), elastic (stretched springs), chemical (fuel, food, batteries), thermal (hot objects), nuclear, magnetic and electrostatic.',
      'Energy moves between stores by pathways: mechanical work, electrical work, heating and radiation (light and sound).',
    ]),
    formulas([
      ['Kinetic energy = ½ × mass × speed²', 'Eₖ = ½mv² (J, kg, m/s)'],
      ['Gravitational potential energy = mass × g × height', 'Eₚ = mgh (J, kg, N/kg, m)'],
      ['Work done = force × distance', 'W = Fd (J, N, m)'],
      ['Power = energy ÷ time', 'P = E ÷ t (W = J/s)'],
      ['Efficiency = useful output ÷ total input × 100', 'Can use energy or power'],
      ['Elastic energy = ½ × k × extension²', 'Eₑ = ½ke²'],
    ]),
    example('A 2 kg ball rolls at 3 m/s. Find its kinetic energy.', ['Eₖ = ½ × 2 × 3²', '= ½ × 2 × 9'], '9 J'),
    example('A motor is supplied 500 J and does 400 J of useful work. Find its efficiency.', ['400 ÷ 500 × 100'], '80%'),
    example('A 1.5 kg book is lifted 2 m. Find the gain in GPE (g = 10 N/kg).', ['Eₚ = 1.5 × 10 × 2'], '30 J'),
    p('A falling object turns gravitational potential energy into kinetic energy. Ignoring air resistance, the GPE lost equals the KE gained, so mgh = ½mv².'),
    p('In a Sankey diagram, arrow width shows the amount of energy. The input arrow splits into useful and wasted arrows, which must add up to the input.'),
    list('Reducing wasted energy', [
      'Lubrication reduces friction in machines.',
      'Insulation (loft insulation, cavity walls, double glazing) reduces heat loss from homes.',
      'Materials with low thermal conductivity slow heat transfer.',
    ]),
    table(
      ['Resource', 'Renewable?', 'Advantage', 'Disadvantage'],
      [
        ['Fossil fuels', 'No', 'Reliable, high power', 'CO₂ emissions, will run out'],
        ['Nuclear', 'No', 'No CO₂, reliable', 'Radioactive waste, expensive to build'],
        ['Solar', 'Yes', 'No fuel cost, great in sunny places like the UAE', 'Only works in daylight'],
        ['Wind', 'Yes', 'No emissions while running', 'Not reliable, visual and noise impact'],
        ['Hydroelectric', 'Yes', 'Reliable, can respond quickly to demand', 'Floods valleys, destroys habitats'],
        ['Tidal', 'Yes', 'Predictable', 'Few suitable sites, affects wildlife'],
        ['Geothermal', 'Yes', 'Reliable', 'Only in volcanic areas'],
        ['Biofuel', 'Yes', 'Carbon neutral in theory', 'Uses land that could grow food'],
      ],
    ),
  ]),

  section('Particle model of matter', [
    p('The particle model explains density, changes of state, heating and gas pressure with one idea: everything is made of tiny moving particles.'),
    formulas([
      ['Density = mass ÷ volume', 'ρ = m ÷ V (kg/m³ or g/cm³)'],
      ['Change in thermal energy = mass × specific heat capacity × temperature change', 'ΔE = mcΔθ (J, kg, J/kg°C, °C)'],
      ['Energy for a change of state = mass × specific latent heat', 'E = mL (J, kg, J/kg)'],
      ['p₁V₁ = p₂V₂', 'Boyle\'s law: fixed mass of gas at constant temperature'],
      ['Kelvin = °C + 273', 'Absolute zero is 0 K = −273 °C'],
    ]),
    example('A 200 g block has a volume of 50 cm³. Find its density.', ['ρ = 200 ÷ 50'], '4 g/cm³'),
    example('4200 J warms a 2 kg block by 5 °C. Find its specific heat capacity.', ['c = ΔE ÷ (mΔθ)', 'c = 4200 ÷ (2 × 5)'], '420 J/kg°C'),
    example('A gas at 100 kPa is squashed from 6 m³ to 2 m³ at constant temperature. Find the new pressure.', ['p₁V₁ = p₂V₂', '100 × 6 = p₂ × 2'], '300 kPa'),
    terms([
      ['Internal energy', 'Total kinetic + potential energy of all the particles in a substance.'],
      ['Specific heat capacity', 'Energy needed to raise 1 kg of a substance by 1 °C. Water\'s is high: about 4200 J/kg°C.'],
      ['Specific latent heat', 'Energy needed to change the state of 1 kg without changing temperature.'],
      ['Latent heat of fusion', 'Solid ↔ liquid.'],
      ['Latent heat of vaporisation', 'Liquid ↔ gas.'],
    ]),
    p('On a heating graph, the flat sections are changes of state. The temperature stays the same because the energy is breaking bonds between particles (increasing potential energy) instead of speeding them up.'),
    list('Gas pressure', [
      'Gas particles hit the walls of the container. Each collision pushes on the wall, and that is pressure.',
      'Heat a gas in a sealed container: particles move faster, hit harder and more often, so pressure rises.',
      'Squash a gas into a smaller volume: particles hit the walls more often, so pressure rises.',
      'A balloon in the sun expands because faster particles push the rubber out until pressures balance.',
    ]),
    p('Pressure in liquids increases with depth (p = ρgh), which is why dams are thicker at the bottom.'),
    watch('The particles themselves do not expand when heated. They move faster and further apart.'),
  ]),

  section('Electricity and magnetism', [
    p('Current is the flow of charge. Potential difference is the push. Resistance is what gets in the way.'),
    formulas([
      ['Charge = current × time', 'Q = It (C, A, s)'],
      ['Potential difference = current × resistance', 'V = IR (V, A, Ω)'],
      ['Power = current × potential difference', 'P = IV (W)'],
      ['Power = current² × resistance', 'P = I²R'],
      ['Energy = power × time', 'E = Pt (J or kWh)'],
      ['Energy = charge × potential difference', 'E = QV'],
      ['Cost = energy (kWh) × price per kWh', 'kWh = kW × hours'],
    ]),
    example('A 3 A current flows through a 4 Ω resistor. Find the p.d.', ['V = IR = 3 × 4'], '12 V'),
    example('A 60 W bulb runs on a 12 V supply. Find the current.', ['I = P ÷ V = 60 ÷ 12'], '5 A'),
    example('A 2 kW heater runs for 3 hours at 0.30 per kWh. Find the cost.', ['Energy = 2 × 3 = 6 kWh', 'Cost = 6 × 0.30'], '1.80'),
    table(
      ['', 'Series', 'Parallel'],
      [
        ['Current', 'Same everywhere', 'Splits between branches, adds up to the total'],
        ['Potential difference', 'Shared between components', 'Same across each branch'],
        ['Total resistance', 'R = R₁ + R₂', 'Less than the smallest single resistor'],
        ['If one bulb breaks', 'All go out', 'Others stay on'],
      ],
    ),
    list('Components', [
      'Ammeter in series; voltmeter in parallel.',
      'Fixed resistor: straight line I-V graph through the origin (ohmic, at constant temperature).',
      'Filament lamp: curve, because resistance rises as it heats up.',
      'Diode: lets current flow one way only.',
      'Thermistor: resistance falls as temperature rises. LDR: resistance falls as light increases.',
    ]),
    list('Mains electricity and safety', [
      'Live wire (brown) carries 230 V (UK) or 220 V (UAE). Neutral (blue) completes the circuit. Earth (green and yellow) is a safety wire.',
      'A fuse melts if the current is too high, cutting off the live wire.',
      'Static electricity: rubbing transfers electrons. The object that gains electrons becomes negative.',
    ]),
    list('Magnetism', [
      'Like poles repel, unlike poles attract. Field lines go from north to south.',
      'A current in a wire makes a magnetic field. A coil (solenoid) with an iron core makes an electromagnet.',
      'Motor effect: a current-carrying wire in a magnetic field feels a force (Fleming\'s left-hand rule).',
      'Generators: moving a wire in a magnetic field induces a p.d.',
      'Transformers change the voltage of AC. Step-up transformers raise voltage for the National Grid, cutting current and so heat loss in cables.',
    ]),
    formulas([['Vp ÷ Vs = Np ÷ Ns', 'Transformer equation (p = primary, s = secondary)']]),
  ]),

  section('Waves and light', [
    p('Waves transfer energy without transferring matter.'),
    terms([
      ['Amplitude', 'Maximum displacement from the rest position.'],
      ['Wavelength (λ)', 'Distance from one crest to the next (m).'],
      ['Frequency (f)', 'Number of waves per second (Hz).'],
      ['Period (T)', 'Time for one complete wave (s).'],
      ['Transverse', 'Vibrations at right angles to the direction of travel: light, water waves, all EM waves.'],
      ['Longitudinal', 'Vibrations along the direction of travel, with compressions and rarefactions: sound.'],
    ]),
    formulas([
      ['Wave speed = frequency × wavelength', 'v = fλ (m/s, Hz, m)'],
      ['Period = 1 ÷ frequency', 'T = 1 ÷ f'],
    ]),
    example('A wave has a frequency of 50 Hz and a wavelength of 4 m. Find its speed.', ['v = fλ = 50 × 4'], '200 m/s'),
    table(
      ['EM wave (long λ → short λ)', 'Use', 'Danger'],
      [
        ['Radio', 'Broadcasting, communication', 'Very low'],
        ['Microwaves', 'Satellites, cooking, phones', 'Heating of body tissue'],
        ['Infrared', 'Remote controls, thermal cameras, heaters', 'Burns'],
        ['Visible light', 'Seeing, fibre optics', 'Damage to eyes if very bright'],
        ['Ultraviolet', 'Sun beds, security marking, sterilising', 'Skin cancer, eye damage'],
        ['X-rays', 'Medical imaging, airport scanners', 'Ionising: can damage cells'],
        ['Gamma', 'Killing cancer cells, sterilising equipment', 'Ionising: most dangerous'],
      ],
    ),
    p('All EM waves travel at the same speed in a vacuum: 3 × 10⁸ m/s. Sound is much slower (about 340 m/s in air) and cannot travel through a vacuum.'),
    list('Light', [
      'Reflection: angle of incidence = angle of reflection, measured from the normal.',
      'Refraction: light changes speed and direction when it enters a new material. Going into glass, it slows and bends towards the normal.',
      'Total internal reflection: when light hits the boundary from the denser side at more than the critical angle, it all reflects. Used in optical fibres.',
      'Convex lenses focus light to a point (magnifying glasses, cameras). Concave lenses spread it out.',
    ]),
    p('Ultrasound (above 20 000 Hz) reflects off boundaries between tissues. It is used for scanning unborn babies because it is not ionising.'),
  ]),

  section('Atoms, radiation and space', [
    p('Some nuclei are unstable and give out radiation to become more stable. This is random: you cannot predict when one nucleus will decay, but you can predict how a large sample behaves.'),
    table(
      ['Radiation', 'What it is', 'Stopped by', 'Ionising'],
      [
        ['Alpha (α)', '2 protons + 2 neutrons (a helium nucleus)', 'Paper or skin', 'Strongly'],
        ['Beta (β)', 'A fast electron from the nucleus', 'A few mm of aluminium', 'Moderately'],
        ['Gamma (γ)', 'An EM wave', 'Thick lead or concrete (reduces it)', 'Weakly'],
      ],
    ),
    terms([
      ['Half-life', 'Time for half of the radioactive nuclei in a sample to decay, or for the activity to halve.'],
      ['Activity', 'Number of decays per second, measured in becquerels (Bq).'],
      ['Background radiation', 'Radiation around us all the time: rocks, radon gas, cosmic rays, medical X-rays.'],
      ['Irradiation', 'Being exposed to radiation from outside. Stops when you move away.'],
      ['Contamination', 'Radioactive material getting on or inside you. Continues until removed.'],
    ]),
    example('A sample has an activity of 800 Bq and a half-life of 2 hours. What is the activity after 6 hours?', ['6 hours = 3 half-lives', '800 → 400 → 200 → 100'], '100 Bq'),
    list('Nuclear equations', [
      'Alpha decay: mass number goes down by 4, atomic number by 2.',
      'Beta decay: a neutron turns into a proton. Mass number stays the same, atomic number goes up by 1.',
      'Gamma: no change to the numbers, just energy released.',
    ]),
    table(
      ['', 'Fission', 'Fusion'],
      [
        ['What happens', 'A large nucleus (uranium) splits', 'Small nuclei (hydrogen) join'],
        ['Where', 'Nuclear power stations', 'Stars'],
        ['Problem', 'Radioactive waste', 'Needs huge temperatures; not yet practical on Earth'],
      ],
    ),
    p('Rutherford fired alpha particles at gold foil. Most went straight through, but a few bounced back. This showed atoms are mostly empty space with a tiny, dense, positive nucleus, replacing the "plum pudding" model.'),
    list('Space', [
      'The Solar System: the Sun, eight planets, dwarf planets, moons, asteroids and comets. Gravity keeps planets and satellites in orbit.',
      'Stars form from clouds of dust and gas (nebulae) pulled together by gravity, then shine by nuclear fusion.',
      'A star like the Sun ends as a red giant, then a white dwarf. Much bigger stars explode as supernovae, leaving neutron stars or black holes.',
      'Red-shift: light from distant galaxies is stretched to longer wavelengths, and more distant galaxies are more red-shifted. This shows the universe is expanding and supports the Big Bang theory.',
    ]),
    tip('Uses of radiation come up often: alpha in smoke detectors, beta for checking paper thickness, gamma for tracers, sterilising and radiotherapy.'),
  ]),

  ...scienceSkills({
    hypothesisExample: 'Physics example hypothesis: "If the length of the wire increases, its resistance will increase in direct proportion, because electrons collide with more metal ions as they travel through a longer wire."',
    variablesExample: 'For a resistance experiment: independent = length of wire (20, 40, 60, 80, 100 cm, measured with a metre ruler); dependent = resistance, calculated from V ÷ I using a voltmeter and ammeter; control = the same wire material and thickness, and a low current so the wire does not heat up.',
    dExample: 'Physics example: "Evaluate the use of nuclear power in a country\'s energy mix." Explain fission and how it generates electricity, then weigh reliable low-carbon power against radioactive waste, cost and the risk of accidents, compare with renewables, and finish with a judgement.',
  }),
]
