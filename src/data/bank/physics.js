import { bank } from './make'

const { q, list } = bank('physics', 'phy2')

/* ---------- A: Motion and forces ---------- */
q('A', 'Speed', 'A cyclist travels 3.6 km in 12 minutes. What is the average speed in m/s?',
  ['5 m/s', '0.3 m/s', '300 m/s', '18 m/s'],
  'Convert first: 3600 m in 720 s. Speed = 3600 ÷ 720 = 5 m/s.')
q('A', 'Velocity', 'A car drives once round a circular track at a constant 20 m/s. Which statement is true?',
  ['Its velocity is changing because its direction is changing', 'Its velocity is constant because its speed is constant', 'It has no acceleration because its speed does not change', 'Its speed is changing because it is moving in a circle'],
  'Velocity is a vector, so it includes direction. Moving in a circle means the direction, and therefore the velocity, keeps changing, so the car is accelerating.')
q('A', 'Acceleration', 'A car goes from 10 m/s to 30 m/s in 5 s. What is its acceleration?',
  ['4 m/s²', '8 m/s²', '2 m/s²', '100 m/s²'],
  'a = (v − u) ÷ t = (30 − 10) ÷ 5 = 4 m/s².')
q('A', 'Motion graphs', 'On a velocity-time graph, what does the area under the line represent?',
  ['Distance travelled', 'Acceleration', 'Speed', 'Force'],
  'Area = velocity × time = distance. The gradient of a velocity-time graph is acceleration.')
q('A', 'Motion graphs', 'On a distance-time graph, a horizontal line means the object is…',
  ['stationary', 'moving at constant speed', 'accelerating', 'decelerating'],
  'Distance is not changing, so the object is not moving. A straight sloping line would mean constant speed.')
q('A', 'Equations of motion', 'A ball is dropped from rest and falls for 2 s. Ignoring air resistance, how fast is it moving? (g = 10 m/s²)',
  ['20 m/s', '5 m/s', '10 m/s', '40 m/s'],
  'v = u + at = 0 + 10 × 2 = 20 m/s.')
q('A', 'Resultant force', 'A box is pushed with 50 N to the right while friction acts with 20 N to the left. What is the resultant force?',
  ['30 N to the right', '70 N to the right', '30 N to the left', '0 N'],
  'Forces in opposite directions subtract: 50 − 20 = 30 N in the direction of the bigger force.')
q('A', 'Newton\'s first law', 'A spacecraft far from any planet switches off its engines. It will…',
  ['continue moving at a constant velocity', 'slow down gradually and then stop', 'speed up as it moves further away', 'drift sideways and then start to spin'],
  'With no resultant force, an object keeps its velocity. It does not need a force to keep moving.')
q('A', 'Newton\'s second law', 'A 1200 kg car accelerates at 2 m/s². What resultant force is acting on it?',
  ['2400 N', '600 N', '1202 N', '0.0017 N'],
  'F = ma = 1200 × 2 = 2400 N.')
q('A', 'Newton\'s third law', 'You push on a wall with 100 N. The wall pushes on you with…',
  ['100 N in the opposite direction', '0 N, because walls cannot push', '200 N', 'less than 100 N'],
  'Newton\'s third law: forces come in equal and opposite pairs acting on different objects.')
q('A', 'Weight', 'An astronaut with a mass of 70 kg stands on the Moon, where g = 1.6 N/kg. Her weight is…',
  ['112 N', '70 N', '700 N', '43.75 N'],
  'W = mg = 70 × 1.6 = 112 N. Her mass stays 70 kg everywhere. Only her weight changes.')
q('A', 'Terminal velocity', 'A skydiver reaches terminal velocity when…',
  ['air resistance equals her weight, so the resultant force is zero', 'her weight becomes zero, so only air resistance acts on her', 'air resistance becomes greater than her weight, so she slows', 'she opens the parachute, so her speed instantly drops to zero'],
  'As speed increases, air resistance increases until it balances weight. With no resultant force, she stops accelerating.')
q('A', 'Stopping distance', 'Why does a driver who has drunk alcohol have a longer stopping distance?',
  ['Their thinking distance increases because their reaction time increases', 'Their braking distance increases because the brakes work less well', 'Their thinking distance decreases but their braking distance increases', 'The car’s kinetic energy increases because the driver presses harder'],
  'Stopping distance = thinking distance + braking distance. Alcohol, drugs and tiredness increase reaction time.')
q('A', 'Momentum', 'What is the momentum of a 0.5 kg ball moving at 8 m/s?',
  ['4 kg m/s', '16 kg m/s', '8.5 kg m/s', '0.0625 kg m/s'],
  'p = mv = 0.5 × 8 = 4 kg m/s.')
q('A', 'Momentum', 'Air bags reduce injury in a crash because they…',
  ['increase the time taken to stop, so the force is smaller', 'reduce the change in momentum, so the force is smaller', 'make the passenger stop faster, so the impact is shorter', 'absorb all of the kinetic energy, so no force is felt'],
  'Force = change in momentum ÷ time. The change in momentum is the same, but spreading it over a longer time reduces the force.')
q('A', 'Moments', 'A 300 N child sits 2 m from the pivot of a seesaw. How far from the pivot must a 400 N child sit to balance it?',
  ['1.5 m', '2.7 m', '1.3 m', '6 m'],
  'Clockwise moment = anticlockwise moment: 300 × 2 = 400 × d, so d = 600 ÷ 400 = 1.5 m.')
q('A', 'Hooke\'s law', 'A spring stretches 4 cm with a 2 N load. If it obeys Hooke\'s law, how far will it stretch with 5 N?',
  ['10 cm', '8 cm', '20 cm', '2.5 cm'],
  'Extension is proportional to force: 2 cm per newton, so 5 N gives 10 cm (as long as the limit of proportionality is not passed).')
q('A', 'Pressure', 'A 600 N person stands on an area of 0.03 m². What pressure do they exert?',
  ['20 000 Pa', '18 Pa', '200 Pa', '0.00005 Pa'],
  'Pressure = force ÷ area = 600 ÷ 0.03 = 20 000 Pa. Snowshoes work by increasing area to reduce pressure.')
q('A', 'Pressure in fluids', 'Why is a dam built thicker at the bottom than at the top?',
  ['Water pressure increases with depth', 'Water is heavier at the top', 'Pressure is the same at all depths', 'To save concrete'],
  'Pressure in a liquid = density × g × depth, so it is greatest at the bottom.')

/* ---------- A: Energy ---------- */
q('A', 'Kinetic energy', 'If the speed of a car doubles, its kinetic energy…',
  ['becomes four times bigger', 'doubles', 'halves', 'stays the same'],
  'KE = ½mv². Speed is squared, so doubling v multiplies KE by 4. This is why braking distance rises so sharply with speed.')
q('A', 'Gravitational potential energy', 'A 2 kg book is lifted 1.5 m onto a shelf. How much GPE does it gain? (g = 10 N/kg)',
  ['30 J', '3 J', '15 J', '300 J'],
  'GPE = mgh = 2 × 10 × 1.5 = 30 J.')
q('A', 'Energy transfers', 'A ball is dropped from a height. Ignoring air resistance, just before it hits the ground…',
  ['all its GPE has been transferred to KE', 'it still has maximum GPE and no KE', 'half its energy is GPE and half is KE', 'all its KE has been transferred to GPE'],
  'Energy is conserved. Lost GPE becomes KE. With air resistance, some energy is transferred to the surroundings as heat.')
q('A', 'Efficiency', 'A motor uses 500 J of electrical energy and does 350 J of useful work. Its efficiency is…',
  ['70%', '30%', '143%', '150%'],
  'Efficiency = useful output ÷ total input × 100 = 350 ÷ 500 × 100 = 70%. Efficiency can never be above 100%.')
q('A', 'Power', 'A 60 kg student runs up stairs 5 m high in 6 s. What is their power? (g = 10 N/kg)',
  ['500 W', '3000 W', '50 W', '1800 W'],
  'Work = mgh = 60 × 10 × 5 = 3000 J. Power = 3000 ÷ 6 = 500 W.')
q('A', 'Work done', 'How much work is done pushing a trolley 12 m with a force of 25 N?',
  ['300 J', '2.08 J', '37 J', '0.48 J'],
  'Work = force × distance (in the direction of the force) = 25 × 12 = 300 J.')
q('A', 'Specific heat capacity', 'Water has a high specific heat capacity. This means it…',
  ['needs a lot of energy to raise its temperature', 'heats up quickly when only a little energy is added', 'boils at a lower temperature than most liquids', 'conducts heat quickly from one place to another'],
  'It takes 4200 J to raise 1 kg of water by 1 °C. This is why the sea warms and cools slowly.')
q('A', 'Thermal energy', 'How much energy is needed to heat 2 kg of water from 20 °C to 70 °C? (c = 4200 J/kg°C)',
  ['420 000 J', '8400 J', '210 000 J', '588 000 J'],
  'E = mcΔθ = 2 × 4200 × 50 = 420 000 J.')
q('A', 'Heat transfer', 'Why is a vacuum flask good at keeping drinks hot?',
  ['The vacuum stops conduction and convection, and silvered walls reduce radiation', 'The vacuum absorbs heat from the air and passes it back into the drink', 'The glass walls are good conductors, so heat is spread evenly around the drink', 'The silvered walls stop conduction, and the vacuum reflects infrared radiation'],
  'Conduction and convection need particles, so a vacuum stops both. Shiny surfaces reflect infrared radiation.')
q('A', 'Insulation', 'Loft insulation reduces heat loss mainly because it…',
  ['traps air, which is a poor conductor', 'reflects all heat back into the house', 'speeds up convection currents in the loft', 'absorbs heat and stores it until night'],
  'Air is a good insulator when it is trapped and cannot form convection currents.')

/* ---------- A: Electricity ---------- */
q('A', 'Current', 'A charge of 30 C passes a point in 10 s. What is the current?',
  ['3 A', '300 A', '0.33 A', '40 A'],
  'Current = charge ÷ time = 30 ÷ 10 = 3 A.')
q('A', 'Ohm\'s law', 'A 12 V battery is connected to a 4 Ω resistor. What current flows?',
  ['3 A', '48 A', '0.33 A', '16 A'],
  'I = V ÷ R = 12 ÷ 4 = 3 A.')
q('A', 'Series circuits', 'Two resistors of 3 Ω and 6 Ω are connected in series. What is the total resistance?',
  ['9 Ω', '2 Ω', '18 Ω', '3 Ω'],
  'In series, resistances add: 3 + 6 = 9 Ω.')
q('A', 'Parallel circuits', 'Adding another bulb in parallel to a circuit makes the total current from the battery…',
  ['increase, because the total resistance falls', 'decrease, because the total resistance rises', 'stay the same, because the voltage is unchanged', 'halve, because it is shared between two bulbs'],
  'Each parallel branch is another path for current. The total resistance falls, so the total current rises.')
q('A', 'Series circuits', 'In a series circuit with two identical bulbs on a 6 V supply, the voltage across each bulb is…',
  ['3 V', '6 V', '12 V', '0 V'],
  'In series, the supply voltage is shared between the components. Identical bulbs share it equally.')
q('A', 'Components', 'The resistance of a light-dependent resistor (LDR)…',
  ['decreases as light intensity increases', 'increases as light intensity increases', 'depends only on temperature', 'never changes'],
  'LDRs are used in automatic lights: in the dark their resistance is high. A thermistor\'s resistance falls as temperature rises.')
q('A', 'I-V graphs', 'Why does the I-V graph of a filament lamp curve?',
  ['As the filament heats up, its resistance increases', 'The filament is an ohmic conductor at all currents', 'Current can only flow one way through a filament', 'As the filament heats up, its resistance decreases'],
  'Higher current heats the filament. The metal ions vibrate more, making it harder for electrons to pass, so resistance rises.')
q('A', 'Electrical power', 'A kettle draws 10 A from a 230 V supply. What is its power?',
  ['2300 W', '23 W', '240 W', '0.043 W'],
  'P = IV = 10 × 230 = 2300 W.')
q('A', 'Energy cost', 'A 2 kW heater is used for 3 hours. Electricity costs 0.30 per kWh. What is the cost?',
  ['1.80', '0.60', '6.00', '0.18'],
  'Energy = 2 kW × 3 h = 6 kWh. Cost = 6 × 0.30 = 1.80. Power must be in kW and time in hours to get kWh.')
q('A', 'Mains safety', 'Why is a fuse placed in the live wire?',
  ['So the appliance is cut off from the high voltage when the fuse melts', 'Because the live wire carries less current than the neutral wire', 'So the current can increase safely without overheating the cable', 'Because the neutral wire is at a high voltage and the live is not'],
  'If the fuse were in the neutral wire, the appliance would still be connected to 230 V after it melted.')
q('A', 'Static electricity', 'Rubbing a balloon on hair makes the balloon negatively charged because…',
  ['electrons move from the hair to the balloon', 'protons move from the balloon to the hair', 'the balloon creates new electrons', 'positive charges move to the hair'],
  'Only electrons move in static charging. Protons are fixed in the nucleus.')

/* ---------- A: Waves ---------- */
q('A', 'Wave equation', 'A wave has a frequency of 50 Hz and a wavelength of 4 m. What is its speed?',
  ['200 m/s', '12.5 m/s', '54 m/s', '0.08 m/s'],
  'v = fλ = 50 × 4 = 200 m/s.')
q('A', 'Types of wave', 'Sound waves are longitudinal. This means the vibrations are…',
  ['parallel to the direction the wave travels', 'at right angles to the direction of travel', 'only up and down', 'not needed'],
  'In longitudinal waves, particles vibrate back and forth along the direction of travel, forming compressions and rarefactions.')
q('A', 'Sound', 'Why can sound not travel through space?',
  ['Sound needs particles to vibrate, and space is a vacuum', 'Space is so cold that sound waves freeze and stop', 'Sound travels too slowly to cross such large distances', 'Sound is an electromagnetic wave that is absorbed by gas'],
  'Sound is a mechanical wave. Light and other electromagnetic waves can travel through a vacuum.')
q('A', 'Electromagnetic spectrum', 'Which list is in order of increasing frequency?',
  ['Radio, microwaves, infrared, visible, ultraviolet, X-rays, gamma', 'Gamma, X-rays, ultraviolet, visible, infrared, microwaves, radio', 'Visible, radio, gamma, X-rays', 'Microwaves, radio, visible, gamma'],
  'Frequency increases and wavelength decreases from radio to gamma. Higher frequency waves carry more energy.')
q('A', 'Electromagnetic spectrum', 'Which electromagnetic wave is most likely to cause skin cancer through sunburn?',
  ['Ultraviolet', 'Radio', 'Microwaves', 'Infrared'],
  'UV is ionising at its higher frequencies and can damage DNA in skin cells. Sunscreen absorbs UV.')
q('A', 'Refraction', 'Light bends when it passes from air into glass because…',
  ['it slows down in the glass', 'it speeds up in the glass', 'its frequency changes', 'glass absorbs it'],
  'A change in speed at an angle causes refraction. Light bends towards the normal when it slows down.')
q('A', 'Reflection', 'A ray hits a mirror at an angle of incidence of 35°. What is the angle of reflection?',
  ['35°', '55°', '70°', '145°'],
  'The angle of incidence equals the angle of reflection. Both are measured from the normal.')
q('A', 'Total internal reflection', 'Optical fibres carry light by total internal reflection. This happens when light…',
  ['goes from a denser to a less dense material above the critical angle', 'goes from air into glass at an angle smaller than the critical angle', 'hits the inside surface at exactly 0° to the normal every time', 'is absorbed by the fibre and then re-emitted at the far end'],
  'If the angle of incidence is greater than the critical angle, all the light is reflected back inside.')
q('A', 'Lenses', 'A converging (convex) lens is used in a magnifying glass. The object must be placed…',
  ['closer to the lens than the focal point', 'exactly at the focal point of the lens', 'between one and two focal lengths away', 'more than two focal lengths from the lens'],
  'Closer than the focal length, a convex lens forms a magnified, upright, virtual image.')

/* ---------- A: Atoms, radiation and space ---------- */
q('A', 'Radioactivity', 'Which type of radiation is stopped by a sheet of paper?',
  ['Alpha', 'Beta', 'Gamma', 'X-rays'],
  'Alpha particles are large and highly ionising, so they are stopped by paper or a few cm of air. Beta needs aluminium and gamma needs thick lead.')
q('A', 'Half-life', 'A sample has a half-life of 3 days. What fraction remains after 9 days?',
  ['1/8', '1/3', '1/9', '1/6'],
  '9 days is 3 half-lives: 1 → 1/2 → 1/4 → 1/8.')
q('A', 'Nuclear decay', 'When a nucleus emits an alpha particle, its mass number…',
  ['decreases by 4 and its atomic number decreases by 2', 'stays the same and its atomic number increases by 1', 'decreases by 2 and its atomic number decreases by 4', 'decreases by 4 and its atomic number stays the same'],
  'An alpha particle is 2 protons and 2 neutrons, which is a helium nucleus.')
q('A', 'Atomic model', 'In Rutherford\'s gold foil experiment, most alpha particles passed straight through. This showed that atoms…',
  ['are mostly empty space', 'are solid spheres', 'contain electrons', 'have no charge'],
  'Most passed through, so atoms are mostly empty. A few bounced back, showing a tiny, dense, positive nucleus. This replaced the plum pudding model.')
q('A', 'Fission and fusion', 'Which process powers the Sun?',
  ['Nuclear fusion of hydrogen into helium', 'Nuclear fission of uranium', 'Burning of gases', 'Radioactive alpha decay'],
  'At very high temperatures and pressures, hydrogen nuclei fuse into helium, releasing huge amounts of energy.')
q('A', 'Magnetism', 'Which material would be attracted to a magnet?',
  ['Iron', 'Copper', 'Aluminium', 'Brass'],
  'Iron, nickel and cobalt (and steel) are magnetic. Copper and aluminium are metals but are not magnetic.')
q('A', 'Electromagnetism', 'How can the strength of an electromagnet be increased?',
  ['Increase the current or add more turns of wire', 'Use a copper core instead of an iron core', 'Reduce the current and use a thicker wire', 'Use fewer turns spread over a longer core'],
  'More current, more turns and an iron core all make the magnetic field stronger.')
q('A', 'Motor effect', 'In an electric motor, a coil rotates because…',
  ['a current-carrying wire in a magnetic field feels a force', 'the permanent magnets heat the coil, making it expand', 'the coil is made of iron, so the magnets attract it', 'static charge builds up on the coil and repels it'],
  'This is the motor effect. Forces on opposite sides of the coil act in opposite directions, creating a turning effect.')
q('A', 'Transformers', 'A step-up transformer is used at power stations to…',
  ['increase voltage and reduce current, so less energy is wasted in cables', 'increase current and reduce voltage, so more power reaches homes', 'increase both voltage and current, so cables carry more energy', 'reduce voltage for homes, so that appliances can be used safely'],
  'Power loss in cables depends on current². Higher voltage means lower current for the same power, so less heating.')
q('A', 'Space', 'What keeps the Moon in orbit around the Earth?',
  ['The gravitational force between the Earth and the Moon', 'The magnetic force between the Earth’s core and the Moon', 'The push of sunlight on the side of the Moon facing the Sun', 'The Moon’s own speed, which needs no force to keep it curving'],
  'Gravity provides the force towards the centre of the orbit. The Moon is constantly falling towards Earth while moving sideways.')
q('A', 'Space', 'Red-shift in light from distant galaxies provides evidence that…',
  ['the universe is expanding', 'galaxies are moving towards us', 'stars are cooling', 'the universe is shrinking'],
  'Light from galaxies moving away is stretched to longer wavelengths. More distant galaxies show more red-shift, supporting the Big Bang theory.')

/* ---------- B: Inquiring and designing ---------- */
q('B', 'Variables', 'A student investigates how the length of a wire affects its resistance. Which variable must be controlled?',
  ['The thickness and material of the wire', 'The length of the wire and its resistance', 'The current and the resistance of the wire', 'The length of the wire and the supply voltage'],
  'Length is the independent variable and resistance is the dependent variable. Thickness, material and temperature all affect resistance, so must stay the same.')
q('B', 'Method', 'Why should the current be kept low and switched off between readings when measuring resistance of a wire?',
  ['To stop the wire heating up, which would change its resistance', 'To save the battery, so the voltage stays the same throughout', 'To make the ammeter readings larger and easier to read', 'To let the wire cool so that it shrinks back to its original length'],
  'Temperature is a control variable. Heating raises resistance and would affect the results.')
q('B', 'Method', 'To find the speed of a trolley down a ramp, the best method is to use…',
  ['light gates connected to a data logger', 'a ruler only', 'a stopwatch started by eye', 'a thermometer'],
  'Light gates remove human reaction time, giving much more precise timings than a hand-held stopwatch.')
q('B', 'Hypothesis', 'A student predicts that a pendulum\'s time period depends on its length. Which hypothesis is best?',
  ['If the pendulum is made longer, its period will increase, because the bob travels a longer arc', 'If the bob is made heavier, the period will increase, because gravity pulls harder on a heavier bob', 'If the pendulum is made longer, its period will decrease, because the bob has more room to speed up', 'If the bob is released from higher, the period will decrease, because it gains more speed as it falls'],
  'A good hypothesis predicts a direction of change and gives a reason. (In fact, period depends on length but not on mass.)')
q('B', 'Measurement', 'To time one swing of a pendulum accurately, the student should…',
  ['time 10 swings and divide by 10', 'time one swing several times', 'guess the time', 'count swings for 1 second'],
  'Timing many swings makes the reaction-time error a smaller fraction of the total time.')
q('B', 'Apparatus', 'Which instrument is connected in parallel with a component?',
  ['Voltmeter', 'Ammeter', 'Fuse', 'Switch'],
  'Voltmeters measure the potential difference across a component, so they go in parallel. Ammeters go in series.')
q('B', 'Variables', 'A student investigates how the height of a drop affects the bounce height of a ball. The independent variable is…',
  ['the drop height', 'the bounce height', 'the type of ball', 'the floor surface'],
  'The independent variable is the one you change on purpose. Ball type and surface should be controlled.')
q('B', 'Safety', 'When investigating the stretching of a spring with masses, which safety precaution is most important?',
  ['Wear eye protection and keep feet clear in case the spring snaps or masses fall', 'Wear gloves so that your hands do not slip when you add masses to the hanger', 'Use the heaviest masses first so that the spring stretches to its full length', 'Stand on a stool to read the ruler, so you are level with the bottom of the spring'],
  'Springs can snap back and masses can fall. Goggles and keeping feet clear reduce these risks.')
q('B', 'Fair test', 'When comparing how well different materials insulate a beaker of hot water, which must be the same?',
  ['Starting temperature, volume of water and thickness of insulation', 'The type of material and the starting temperature of the water', 'The final temperature and the time the water takes to cool', 'The colour of the insulation and the type of material used'],
  'Only the material should change. Everything else that could affect cooling must stay the same.')
q('B', 'Range', 'A student plans to measure the current through a resistor at voltages of 1, 2, 3, 4, 5 and 6 V. Why is this a good plan?',
  ['It gives evenly spaced readings over a wide range to show the pattern', 'It uses the fewest readings possible, so the resistor does not get hot', 'It avoids the need for repeats, because each voltage is used once', 'It makes sure the current is the same for every voltage that is used'],
  'Six evenly spaced values let you plot a reliable graph and see whether current is proportional to voltage.')

/* ---------- C: Processing and evaluating ---------- */
q('C', 'Graphs', 'A graph of voltage against current for a resistor is a straight line through the origin. This shows…',
  ['voltage is directly proportional to current, so resistance is constant', 'voltage is directly proportional to current, so resistance is increasing', 'voltage is inversely proportional to current, so resistance is falling', 'voltage and current are related, but resistance cannot be found from it'],
  'A straight line through (0, 0) means direct proportionality. The gradient gives the resistance.')
q('C', 'Gradient', 'On a distance-time graph, a line rises 120 m in 40 s. What is the speed?',
  ['3 m/s', '4800 m/s', '0.33 m/s', '160 m/s'],
  'Speed = gradient = 120 ÷ 40 = 3 m/s.')
q('C', 'Uncertainty', 'A ruler is marked in millimetres. What is a sensible uncertainty in a single length reading?',
  ['±0.5 mm', '±1 cm', '±0.01 mm', '±5 cm'],
  'The uncertainty is usually half the smallest division. Measuring from both ends can double it.')
q('C', 'Errors', 'An ammeter reads 0.02 A when no current is flowing. This is…',
  ['a zero error, which is a type of systematic error', 'a random error, which repeating the reading will fix', 'an anomaly, which should be left out of the results', 'a parallax error, caused by reading the scale at an angle'],
  'A zero error shifts every reading by the same amount. Subtract it from each reading, or reset the meter.')
q('C', 'Data analysis', 'Readings of a pendulum\'s period are 1.42, 1.45, 1.40 and 1.43 s. What is the mean?',
  ['1.43 s', '1.40 s', '1.45 s', '5.70 s'],
  'Sum = 5.70. Mean = 5.70 ÷ 4 = 1.425, which rounds to 1.43 s.')
q('C', 'Conclusions', 'Doubling the mass on a spring doubles its extension, until the spring reaches a large load where the line curves. What conclusion is best?',
  ['Extension is proportional to force up to the limit of proportionality', 'Extension is always proportional to force, whatever load is added', 'Extension is proportional to force only after the spring has curved', 'Extension depends on the spring’s mass, not on the force applied'],
  'Hooke\'s law only applies up to a limit. After that, the spring may be permanently deformed.')
q('C', 'Evaluation', 'A student timed a falling ball by hand and got very scattered results. Which change would most improve the data?',
  ['Use light gates or a video recording to measure the time', 'Drop the ball from a lower height so it falls more slowly', 'Take fewer readings so that each one is done more carefully', 'Use a stopwatch that displays the time to more decimal places'],
  'Hand timing over short times is dominated by reaction time. Electronic timing is far more precise.')
q('C', 'Efficiency calculations', 'A bouncing ball dropped from 2.0 m rebounds to 1.5 m. What percentage of its GPE is kept?',
  ['75%', '25%', '133%', '50%'],
  'GPE is proportional to height, so 1.5 ÷ 2.0 × 100 = 75%. The other 25% is transferred to heat and sound.')
q('C', 'Graphs', 'Why should a line of best fit be drawn instead of joining the points dot to dot?',
  ['It shows the overall trend and averages out random error', 'It always passes through every point, so no data are lost', 'It removes systematic errors, such as zero errors, from the data', 'It makes anomalies disappear, so they do not need to be identified'],
  'Real data contain random errors. A line or smooth curve of best fit shows the underlying relationship.')
q('C', 'Data analysis', 'A cooling curve shows the temperature of a liquid stays at 54 °C for several minutes. What does this suggest?',
  ['The substance is freezing at 54 °C', 'The thermometer is broken', 'The substance has stopped losing heat', 'It is boiling at 54 °C'],
  'During a change of state, energy is released without a temperature change. The flat section shows the freezing point.')

/* ---------- D: Reflecting on the impacts of science ---------- */
q('D', 'Energy resources', 'Which is a disadvantage of wind turbines compared with gas power stations?',
  ['Their output depends on the weather, so they are not always available', 'They release carbon dioxide while running, adding to climate change', 'They use up a fuel that will eventually run out, so they are not renewable', 'They release sulfur dioxide, which causes acid rain near the turbines'],
  'Wind is renewable and low-carbon, but unreliable. Energy storage or backup supply is needed when the wind drops.')
q('D', 'Nuclear power', 'Which is the strongest argument for nuclear power in the fight against climate change?',
  ['It generates large amounts of electricity without releasing CO2 while running', 'It produces no waste, so there is nothing to store after it has been used', 'It is a renewable resource, so the supply of uranium will never run out', 'It is cheap and quick to build, so new stations can be added each year'],
  'Nuclear is low-carbon and reliable, but it produces long-lived radioactive waste and is expensive to build. A good answer weighs both.')
q('D', 'Medical physics', 'X-rays are used to image bones even though they are ionising. Why is this justified?',
  ['The benefit of diagnosis outweighs the small risk from a low dose', 'X-rays are completely safe in the small doses used in hospitals', 'Bones absorb all of the radiation, so the rest of the body is safe', 'X-rays used in hospitals are not ionising, so they cause no harm'],
  'This is a risk and benefit judgement. Doses are kept as low as possible, and radiographers stand behind shielding.')
q('D', 'Mobile phones', 'Some people worry about microwave radiation from phones. What does current scientific evidence mainly show?',
  ['No consistent evidence of harm, as microwaves are non-ionising', 'Clear evidence that phones cause cancer in regular users', 'Clear evidence of harm, as microwaves are a form of ionising radiation', 'No evidence either way, because no studies have been carried out'],
  'Microwaves do not have enough energy to ionise atoms. Good scientific communication reports uncertainty honestly.')
q('D', 'Car safety', 'Crumple zones in cars are a good example of physics improving safety because they…',
  ['increase the collision time, reducing the force on passengers', 'make the car heavier, so it slows down more gently', 'reduce the change in momentum, so less force is needed', 'stop the car more quickly, so the impact is shorter'],
  'Crumple zones absorb energy and extend the time of the collision, so F = Δp ÷ t is smaller.')
q('D', 'Electric vehicles', 'An electric car produces no exhaust gases. Why might it still contribute to CO2 emissions?',
  ['Its electricity may come from fossil fuels, and making batteries uses energy', 'Its electric motor burns a small amount of petrol to start it moving', 'Its battery releases CO2 every time it is charged from the mains', 'Its tyres release CO2 as they wear down on the road surface'],
  'The overall impact depends on how the electricity is generated and on the manufacturing of the car.')
q('D', 'Space exploration', 'Which is a valid argument against spending large amounts on space exploration?',
  ['The money could be spent on urgent problems such as healthcare on Earth', 'Space research has never produced any useful technology for people', 'Satellites are no longer needed now that we have the internet', 'Space travel is impossible beyond the Moon, so there is nothing to gain'],
  'Criterion D asks you to weigh views. Space research has brought benefits like satellites and new materials, but there are opportunity costs.')
q('D', 'Radioactive waste', 'Why is storing high-level nuclear waste such a long-term problem?',
  ['Some isotopes stay dangerously radioactive for thousands of years', 'It becomes safe after a few weeks but takes up a lot of space', 'It is not radioactive, but it is chemically toxic to living things', 'It can be diluted with water and released into the sea safely'],
  'Long half-lives mean the waste must be kept isolated for many generations, which raises technical and ethical questions.')
q('D', 'Light pollution', 'Astronomers support limits on street lighting because…',
  ['scattered light makes it harder to observe faint stars', 'streetlights heat the air and make stars twinkle more', 'light from streetlights travels faster than starlight', 'stars give off less light when there is light nearby'],
  'Light pollution also affects wildlife and wastes energy. Shielded, downward-facing lights reduce the problem.')
q('D', 'Solar power', 'A school is deciding whether to install solar panels. Which factor would most affect the decision?',
  ['The cost compared with the savings over the panels’ lifetime, and how sunny it is', 'The colour of the school roof, since dark roofs absorb more sunlight', 'The number of students, since more students use more electricity each day', 'Whether the panels are magnetic, since magnetic panels produce more current'],
  'Payback time depends on cost, energy generated and electricity prices. A good evaluation uses numbers.')

export const PHYSICS_BANK = list
