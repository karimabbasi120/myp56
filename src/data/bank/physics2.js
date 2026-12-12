import { bank } from './make'

// Second physics set: fills gaps from real G10 topic lists (particle model,
// energy stores, electrical quantities, momentum conservation).
const { q, list } = bank('physics', 'phy3')

/* ---------- Energy stores and transfers ---------- */
q('A', 'Energy stores', 'A car is moving along a flat road. Which two energy stores does it have most of?',
  ['Kinetic and chemical (in the fuel)', 'Elastic and nuclear', 'Gravitational and magnetic', 'Thermal and elastic'],
  'A moving car has a kinetic store, and its fuel or battery is a chemical store. Energy is transferred out of the chemical store to keep it moving against friction and drag.')
q('A', 'Energy stores', 'Which is an energy pathway rather than an energy store?',
  ['Electrical working (a current in a wire)', 'Gravitational potential energy', 'Chemical energy in food', 'Elastic energy in a spring'],
  'Stores hold energy (kinetic, chemical, elastic, thermal...). Pathways move it between stores: mechanical working, electrical working, heating and radiation.')
q('A', 'Conservation of energy', 'Which statement is the law of conservation of energy?',
  ['Energy cannot be created or destroyed, only transferred', 'Energy is always lost as heat in every process', 'Energy can be created when fuel is burned', 'Energy is used up when a machine does work'],
  'Energy is never "used up". When we say energy is wasted, we mean it is transferred to a store we cannot use, usually as thermal energy of the surroundings.')
q('A', 'Sankey diagrams', 'In a Sankey diagram for a light bulb, the arrow for useful light is narrow and the arrow for heat is wide. This shows that the bulb…',
  ['is inefficient, wasting most energy as heat', 'is efficient, turning most energy into light', 'creates extra energy as it heats up', 'stores most of the energy it receives'],
  'Arrow width is proportional to the amount of energy. A wide wasted-energy arrow means low efficiency. The widths of the outputs always add up to the input.')
q('A', 'Efficiency', 'A kettle is supplied with 2000 J and 1700 J goes into heating the water. What is its efficiency?',
  ['85%', '15%', '1.18%', '117%'],
  'Efficiency = useful energy out ÷ total energy in × 100 = 1700 ÷ 2000 × 100 = 85%.')
q('A', 'Power', 'A lamp transfers 240 J of energy in 4 s. What is its power?',
  ['60 W', '960 W', '0.017 W', '244 W'],
  'Power = energy ÷ time = 240 ÷ 4 = 60 W. One watt is one joule per second.')
q('A', 'Kinetic energy', 'A 2 kg ball rolls at 3 m/s. What is its kinetic energy?',
  ['9 J', '6 J', '18 J', '3 J'],
  'KE = ½mv² = ½ × 2 × 3² = ½ × 2 × 9 = 9 J. Remember to square the speed before multiplying.')
q('A', 'Energy resources', 'Which is a non-renewable energy resource?',
  ['Natural gas', 'Geothermal energy', 'Tidal power', 'Biofuel'],
  'Non-renewable resources (coal, oil, gas, uranium) will run out because they are used faster than they form. Biofuels can be regrown, so they are renewable.')

/* ---------- Particle model of matter ---------- */
q('A', 'Density', 'A metal block has a mass of 200 g and a volume of 50 cm³. What is its density?',
  ['4 g/cm³', '250 g/cm³', '0.25 g/cm³', '10 000 g/cm³'],
  'Density = mass ÷ volume = 200 ÷ 50 = 4 g/cm³.')
q('A', 'Density', 'Why are gases much less dense than solids of the same substance?',
  ['The particles are much further apart', 'The particles themselves are lighter', 'The particles are smaller in a gas', 'Gases contain fewer types of atom'],
  'Changing state does not change the mass of each particle. In a gas the same mass of particles is spread over a much larger volume.')
q('A', 'Particle model', 'Which describes the particles in a liquid?',
  ['Close together but able to move past each other', 'Far apart and moving randomly at high speed', 'Fixed in a regular pattern and vibrating', 'Close together and unable to move at all'],
  'Liquids have particles touching but free to slide over each other, so they flow and take the shape of their container but keep a fixed volume.')
q('A', 'Internal energy', 'What is the internal energy of a substance?',
  ['The total kinetic and potential energy of all its particles', 'The kinetic energy of the substance as a whole', 'The temperature of the substance in kelvin', 'The energy needed to melt the substance'],
  'Heating a substance increases its internal energy. This either raises the temperature (more kinetic energy) or changes the state (more potential energy).')
q('A', 'Latent heat', 'Specific latent heat of vaporisation is the energy needed to…',
  ['change 1 kg of liquid into gas without changing its temperature', 'raise the temperature of 1 kg of liquid by 1 °C', 'change 1 kg of solid into liquid at its melting point', 'boil 1 kg of water starting from room temperature'],
  'Latent heat of fusion is for solid to liquid. Latent heat of vaporisation is for liquid to gas. Both happen at constant temperature.')
q('A', 'Specific heat capacity', 'A 2 kg block warms by 5 °C when 4200 J is supplied. What is its specific heat capacity?',
  ['420 J/kg°C', '42 000 J/kg°C', '2100 J/kg°C', '840 J/kg°C'],
  'c = E ÷ (m × Δθ) = 4200 ÷ (2 × 5) = 420 J/kg°C.')
q('A', 'Gas pressure', 'A sealed container of gas is heated. Why does the pressure increase?',
  ['Faster particles hit the walls harder and more often', 'The particles get bigger and take up more space', 'More particles are created as the gas heats up', 'The particles stick to the walls of the container'],
  'Higher temperature means more kinetic energy. Faster particles collide with the walls more often and with more force, so pressure rises.')
q('A', 'Boyle\'s law', 'A gas at 100 kPa is compressed from 6 m³ to 2 m³ at constant temperature. What is the new pressure?',
  ['300 kPa', '33 kPa', '600 kPa', '200 kPa'],
  'Boyle\'s law: p₁V₁ = p₂V₂, so 100 × 6 = p₂ × 2, giving p₂ = 300 kPa. Pressure and volume are inversely proportional.')
q('A', 'Gas pressure', 'Why does a sealed balloon get bigger when it is warmed?',
  ['Faster particles push the rubber outwards until pressures balance', 'The rubber shrinks when heated, pulling the air', 'Warm air contains more particles than cold air', 'The particles expand individually as they heat up'],
  'The individual particles do not expand. They move faster, push harder on the inside of the balloon, and it stretches until the pressure inside matches outside.')

/* ---------- Mechanics ---------- */
q('A', 'Displacement', 'A runner completes one full lap of a 400 m track. What is her displacement?',
  ['0 m', '400 m', '200 m', '800 m'],
  'Displacement is distance in a straight line from start to finish, with a direction. She ends where she started, so it is zero, even though she ran 400 m.')
q('A', 'Speed', 'A bus travels 120 km in 2.5 hours. What is its average speed?',
  ['48 km/h', '300 km/h', '30 km/h', '0.021 km/h'],
  'Average speed = total distance ÷ total time = 120 ÷ 2.5 = 48 km/h.')
q('A', 'Inertia', 'When a bus brakes suddenly, standing passengers lurch forwards. This is because of…',
  ['their inertia, as they tend to keep moving', 'a forward force from the bus floor', 'gravity pulling them towards the front', 'air resistance pushing them forwards'],
  'Inertia is the tendency of an object to keep its current motion. No forward force acts. The bus slows down and the passengers keep moving until friction stops them.')
q('A', 'Newton\'s second law', 'A force of 15 N acts on a 3 kg object. What is its acceleration?',
  ['5 m/s²', '45 m/s²', '0.2 m/s²', '18 m/s²'],
  'a = F ÷ m = 15 ÷ 3 = 5 m/s².')
q('A', 'Conservation of momentum', 'A 2 kg trolley moving at 3 m/s hits and sticks to a stationary 1 kg trolley. How fast do they move together?',
  ['2 m/s', '3 m/s', '1.5 m/s', '6 m/s'],
  'Momentum before = 2 × 3 = 6 kg m/s. After, the total mass is 3 kg, so v = 6 ÷ 3 = 2 m/s. Total momentum is conserved in a collision.')
q('A', 'Friction', 'Which is a useful effect of friction?',
  ['It lets tyres grip the road when braking', 'It heats up moving parts in an engine', 'It wears down the soles of shoes', 'It slows down a cyclist on a flat road'],
  'Friction is needed for walking, gripping and braking. The other options are disadvantages, which is why lubricants and streamlining are used.')
q('A', 'Weight', 'What is the weight of a 6 kg object on Earth? (g = 9.8 N/kg)',
  ['58.8 N', '6 N', '0.61 N', '15.8 N'],
  'W = mg = 6 × 9.8 = 58.8 N. Mass is measured in kg and weight in newtons.')
q('A', 'Free fall', 'A skydiver jumps from a plane. Just after leaving the plane, she…',
  ['accelerates, because her weight is greater than air resistance', 'falls at constant speed, because forces are balanced', 'slows down, because air resistance is greater', 'has no forces acting on her at all'],
  'At first she is slow, so air resistance is small and there is a large downward resultant force. As she speeds up, air resistance grows until it equals her weight.')

/* ---------- Electricity ---------- */
q('A', 'Current', 'What is electric current?',
  ['The rate of flow of charge', 'The energy carried by each charge', 'The opposition to the flow of charge', 'The total charge stored in a cell'],
  'Current is how much charge passes a point each second: I = Q ÷ t. In metal wires the moving charges are electrons.')
q('A', 'Potential difference', 'What does a potential difference of 6 V across a bulb mean?',
  ['6 J of energy is transferred for each coulomb of charge', '6 C of charge passes through each second', 'The bulb has a resistance of 6 Ω', 'The bulb transfers 6 J of energy each second'],
  'Potential difference is energy per unit charge: V = E ÷ Q. One volt is one joule per coulomb.')
q('A', 'Potential difference', 'A battery transfers 36 J of energy to 3 C of charge. What is its potential difference?',
  ['12 V', '108 V', '0.083 V', '39 V'],
  'V = E ÷ Q = 36 ÷ 3 = 12 V.')
q('A', 'Electrical power', 'A 60 W bulb runs on a 12 V supply. What current does it draw?',
  ['5 A', '720 A', '0.2 A', '48 A'],
  'P = IV, so I = P ÷ V = 60 ÷ 12 = 5 A.')
q('A', 'Electrical power', 'Which equation for electrical power is correct?',
  ['P = I²R', 'P = V ÷ I', 'P = I ÷ R', 'P = V²R'],
  'The two main equations are P = IV and P = I²R (found by substituting V = IR). P = V²/R also works, but P = V²R does not.')
q('A', 'Parallel circuits', 'How does the potential difference behave across branches in a parallel circuit?',
  ['It is the same across each branch', 'It is shared equally between branches', 'It is largest across the first branch', 'It is zero across every branch'],
  'In parallel, each branch is connected directly across the supply, so each gets the full voltage. It is current that splits between branches.')
q('A', 'Series circuits', 'How does current behave in a series circuit?',
  ['It is the same at every point', 'It is shared between the components', 'It is largest next to the battery', 'It decreases after each component'],
  'There is only one path, so the same current flows through every component. Potential difference is what gets shared in series.')
q('A', 'Charge', 'A current of 2 A flows for 30 s. How much charge passes?',
  ['60 C', '15 C', '0.067 C', '32 C'],
  'Q = It = 2 × 30 = 60 C.')

/* ---------- Waves ---------- */
q('A', 'Waves', 'Which property of a wave is the maximum displacement from its rest position?',
  ['Amplitude', 'Wavelength', 'Frequency', 'Period'],
  'Amplitude is height from the middle line to a crest. Wavelength is crest to crest, frequency is waves per second and period is the time for one wave.')
q('A', 'Waves', 'A wave has a period of 0.02 s. What is its frequency?',
  ['50 Hz', '0.02 Hz', '2 Hz', '500 Hz'],
  'f = 1 ÷ T = 1 ÷ 0.02 = 50 Hz.')
q('A', 'Sound', 'Ultrasound is used to scan unborn babies instead of X-rays because it…',
  ['is not ionising, so it does not damage cells', 'travels faster than X-rays in the body', 'has a longer wavelength than radio waves', 'is absorbed completely by bones'],
  'Ultrasound is high-frequency sound. It reflects off boundaries between tissues to build an image, without the cell damage risk of ionising radiation.')

/* ---------- C: Processing and evaluating ---------- */
q('C', 'Data analysis', 'A student finds the density of a stone three times: 2.61, 2.65 and 2.63 g/cm³. What is the mean?',
  ['2.63 g/cm³', '2.61 g/cm³', '2.65 g/cm³', '7.89 g/cm³'],
  'Mean = (2.61 + 2.65 + 2.63) ÷ 3 = 7.89 ÷ 3 = 2.63 g/cm³.')
q('C', 'Graphs', 'A graph of pressure against 1/volume for a gas is a straight line through the origin. What does this show?',
  ['Pressure is inversely proportional to volume', 'Pressure is directly proportional to volume', 'Pressure does not depend on volume', 'Volume increases as pressure increases'],
  'If p is proportional to 1/V, then p is inversely proportional to V. Plotting 1/V turns the curve into a straight line, which is easier to check.')


/* ---------- Top-up: atoms, radiation and space ---------- */
q('A', 'Radioactivity', 'Which type of radiation is stopped by a sheet of paper?',
  ['Alpha', 'Beta', 'Gamma', 'X-rays'],
  'Alpha is stopped by paper or skin, beta by a few mm of aluminium, and gamma is only reduced by thick lead or concrete.')
q('A', 'Radioactivity', 'Which radiation is the most ionising?',
  ['Alpha', 'Beta', 'Gamma', 'Radio waves'],
  'Alpha particles are big and charged, so they strongly ionise atoms they pass. That makes them very dangerous inside the body but easy to block outside it.')
q('A', 'Atomic model', 'What did Rutherford\'s gold foil experiment show?',
  ['Atoms have a tiny, dense, positive nucleus', 'Atoms are solid balls of positive charge', 'Electrons are found inside the nucleus', 'Atoms cannot be split into smaller parts'],
  'Most alpha particles went straight through, but a few bounced back. This replaced the plum pudding model.')
q('A', 'Half-life', 'A sample has a half-life of 2 hours and a starting activity of 800 Bq. What is its activity after 6 hours?',
  ['100 Bq', '200 Bq', '400 Bq', '0 Bq'],
  'Six hours is three half-lives: 800 → 400 → 200 → 100 Bq.')
q('A', 'Radioactivity', 'What is the difference between contamination and irradiation?',
  ['Contamination means radioactive material gets on or in you', 'Irradiation means the source stays inside your body', 'They both mean the same thing', 'Contamination only affects metal objects'],
  'Irradiation is exposure to radiation from outside. It stops when you move away. Contamination continues until the material is removed.')
q('A', 'Space', 'What force keeps planets in orbit around the Sun?',
  ['Gravity', 'Magnetism', 'Friction', 'Air resistance'],
  'Gravity provides the force towards the centre, constantly changing the planet\'s direction. Its speed stays roughly constant.')
q('A', 'Space', 'What is the main source of energy in a star like the Sun?',
  ['Nuclear fusion of hydrogen into helium', 'Nuclear fission of uranium', 'Burning of fossil fuels', 'Chemical reactions with oxygen'],
  'Fusion joins light nuclei and releases enormous energy. Fission splits heavy nuclei and is used in power stations.')
q('A', 'Space', 'What does red-shift in light from distant galaxies suggest?',
  ['The universe is expanding', 'Galaxies are getting hotter', 'The universe is shrinking', 'Galaxies are moving towards us'],
  'Light from receding galaxies is stretched to longer wavelengths. More distant galaxies are more red-shifted, which supports the Big Bang theory.')

/* ---------- Top-up: particle model ---------- */
q('A', 'Particle model', 'Why can gases be compressed but solids cannot?',
  ['Gas particles have large spaces between them', 'Gas particles are much smaller', 'Solid particles move more quickly', 'Gases have fewer particles in total'],
  'Pushing gas particles closer together is easy because there is lots of space. In solids the particles are already touching.')
q('A', 'Latent heat', 'Why does temperature stay constant while ice melts?',
  ['Energy is used to break bonds between particles', 'The heater stops supplying energy', 'The particles slow down as it melts', 'Energy is lost to the surroundings'],
  'During a change of state, energy goes into potential energy (breaking bonds), not kinetic energy, so the temperature does not rise.')
q('A', 'Density', 'An object has a mass of 600 kg and a volume of 0.5 m³. Will it float in water (density 1000 kg/m³)?',
  ['No: its density is 1200 kg/m³', 'Yes: its density is 300 kg/m³', 'Yes: its density is 1200 kg/m³', 'No: its density is 300 kg/m³'],
  'Density = 600 ÷ 0.5 = 1200 kg/m³. That is more than water, so it sinks.')
q('A', 'Specific heat capacity', 'Why does the sea warm up more slowly than sand on a sunny day?',
  ['Water has a much higher specific heat capacity', 'Sand reflects more sunlight than water', 'Water has a lower density than sand', 'The sun shines less strongly on the sea'],
  'Water needs about 4200 J to warm 1 kg by 1 °C, roughly five times more than sand. This is why coastal places have milder temperatures.')
q('A', 'Gas pressure', 'What is absolute zero?',
  ['−273 °C, where particles have the least possible energy', '0 °C, the melting point of ice', '−100 °C, where all gases become liquids', 'The temperature in deep space, about 3 °C'],
  'At absolute zero (0 K) particles have minimum kinetic energy. To convert, K = °C + 273.')

/* ---------- Top-up: waves ---------- */
q('A', 'Waves', 'What is the difference between transverse and longitudinal waves?',
  ['The direction of vibration compared with travel', 'Transverse waves need a medium but longitudinal do not', 'Longitudinal waves always travel faster than transverse', 'Transverse waves can only ever travel through water'],
  'Light and water waves are transverse. Sound is longitudinal, with compressions and rarefactions.')
q('A', 'Electromagnetic spectrum', 'Which electromagnetic wave is used to send signals to satellites?',
  ['Microwaves', 'Gamma rays', 'Ultraviolet', 'Visible light'],
  'Microwaves pass through the atmosphere easily. Radio waves are also used for broadcasting and long-range communication.')

export const PHYSICS_BANK_2 = list
