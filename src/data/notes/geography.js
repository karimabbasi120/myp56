import { section, p, list, terms, formulas, example, table, watch, tip, brief, flow, tree, cycle, chart, fig } from './blocks'

export const GEOGRAPHY_NOTES = [
  section('Plate tectonics', [
    brief([
      'The crust is broken into plates that move a few centimetres a year.',
      'Plates meet at four kinds of boundary: destructive, constructive, conservative and collision.',
      'Most earthquakes and volcanoes happen at those boundaries.',
      'Volcanoes need magma to reach the surface, so conservative and collision boundaries rarely have them.',
    ]),
    p('The Earth has a solid inner core, a liquid outer core, a thick mantle and a thin crust. The crust and the very top of the mantle are cracked into about a dozen large plates. Where two plates meet, pressure builds and magma can escape, so that is where most of the action is.'),
    fig('boundaries', 'What happens where plates meet', 'Collision is the fourth type: two continental plates push together, neither sinks, and the crust crumples up into fold mountains.'),
    table(
      ['Boundary', 'What happens', 'Hazards', 'Example'],
      [
        ['Destructive', 'Oceanic plate sinks under a continental plate (subduction)', 'Explosive volcanoes, strong earthquakes, tsunamis', 'Japan, the Andes'],
        ['Constructive', 'Plates move apart and magma rises to fill the gap', 'Gentle volcanoes, small earthquakes', 'Iceland, Mid-Atlantic Ridge'],
        ['Conservative', 'Plates slide past each other and stick, then jolt', 'Strong earthquakes, no volcanoes', 'San Andreas Fault, USA'],
        ['Collision', 'Two continental plates push together', 'Earthquakes and fold mountains, no volcanoes', 'Himalayas'],
      ],
    ),
    list('Why do the plates move?', [
      'Slab pull: a cold, heavy oceanic plate sinks at a destructive boundary and drags the rest of the plate behind it. Many scientists think this is the main force.',
      'Ridge push: new crust at a constructive boundary sits higher, so gravity slides it away from the ridge.',
      'Convection currents: heat from the core makes the mantle move slowly in loops.',
    ]),
    list('Evidence that continents have moved', [
      'Jigsaw fit: the coasts of South America and Africa match.',
      'Fossils: the same land reptile, Mesosaurus, is found in both Brazil and southern Africa.',
      'Rocks: matching rock types and mountain belts line up across oceans.',
      'Sea floor: rock is youngest at mid-ocean ridges and gets older moving away from them.',
    ]),
    terms([
      ['Oceanic crust', 'Thin (about 7 km) but dense, so it sinks.'],
      ['Continental crust', 'Thick (about 35 km on average) but less dense, so it does not sink.'],
      ['Subduction', 'One plate sinking beneath another into the mantle.'],
      ['Hot spot', 'A plume of extra-hot rock that makes volcanoes far from any boundary, like Hawaii.'],
    ]),
    watch('Do not say plates "float on lava". The mantle is mostly solid rock that flows extremely slowly.'),
  ]),

  section('Earthquakes and volcanoes', [
    brief([
      'Friction locks plates together. When they slip, the energy travels out as seismic waves: an earthquake.',
      'The focus is underground. The epicentre is the point on the surface above it.',
      'Composite volcanoes are steep and explosive. Shield volcanoes are wide and gentle.',
      'Undersea earthquakes can lift the sea floor and start a tsunami.',
    ]),
    fig('quake', 'Inside an earthquake', 'Damage is usually worst near the epicentre, where the waves have travelled the shortest distance. A shallow focus does more harm than a deep one.'),
    flow('How an earthquake happens', [
      ['Plates move', 'but friction locks them together at the fault.'],
      ['Stress builds up', 'for years, sometimes centuries.'],
      ['The rock slips', 'all at once when the stress is greater than the friction.'],
      ['Seismic waves spread out', 'from the focus and shake the ground.'],
      ['Aftershocks follow', 'as the crust settles, often bringing down weakened buildings.'],
    ]),
    terms([
      ['Magnitude', 'The energy released, on the moment magnitude scale. One step up means 10 times more shaking and about 32 times more energy.'],
      ['Mercalli scale', 'Measures damage from I to XII, using what people saw and felt.'],
      ['Seismometer', 'The instrument that records ground movement.'],
      ['Primary effects', 'Caused directly: buildings collapse, people are killed or injured.'],
      ['Secondary effects', 'Happen because of the primary ones: fires, landslides, disease, lost jobs.'],
    ]),
    table(
      ['Volcano', 'Shape', 'Lava and eruption', 'Example'],
      [
        ['Composite', 'Tall and steep, layers of ash and lava', 'Thick, sticky lava traps gas, so it explodes', 'Mount Fuji, Japan'],
        ['Shield', 'Low and very wide', 'Thin, runny lava flows easily, so it is gentle', 'Mauna Loa, Hawaii'],
      ],
    ),
    tree('What a volcano can do', 'Volcanic hazards', [
      ['On the ground', ['Lava flows burn land', 'Pyroclastic flows: hot gas and ash, over 100 km/h', 'Lahars: mudflows of ash and water']],
      ['In the air', ['Ash cloud stops flights', 'Ash collapses roofs', 'Toxic gas']],
      ['Good effects', ['Fertile soil', 'Geothermal energy', 'Tourism']],
    ]),
    flow('How a tsunami forms', [
      ['Sea floor jolts upwards', 'in an undersea earthquake.'],
      ['The water above is lifted', 'and spreads out as long, low, fast waves.'],
      ['The waves reach shallow water', 'where they slow down and pile up.'],
      ['The sea may pull back first', 'and then the wave floods inland.'],
    ], 'The Indian Ocean tsunami of 26 December 2004 killed about 230 000 people in 14 countries. There was no warning system in that ocean at the time.'),
    tip('Link the landform to the boundary. "Thick, gas-rich magma forms at destructive boundaries, which is why their volcanoes are steep and explosive."'),
  ]),

  section('Tropical storms', [
    brief([
      'Hurricane, cyclone and typhoon are three names for the same thing.',
      'They need sea above 26.5 °C and the spin of the Earth, so they form near the equator but not on it.',
      'Strong wind, storm surge and heavy rain do the damage. The surge often kills the most people.',
      'They weaken over land because the warm water that powers them is gone.',
    ]),
    fig('storm', 'Cross-section of a tropical storm', 'The strongest winds are in the eyewall, the ring of cloud around the calm eye.'),
    flow('How one forms', [
      ['Warm sea evaporates', 'when it is above 26.5 °C, usually between 5° and 30° from the equator.'],
      ['The moist air rises', 'and leaves low pressure below, which pulls more air in.'],
      ['Water vapour condenses', 'into cloud and releases heat, so the air rises even faster.'],
      ['The Earth\'s spin turns it', 'This is the Coriolis effect. It is too weak at the equator itself.'],
      ['The storm moves west', 'on the trade winds and grows until it reaches land or cool water.'],
    ]),
    table(
      ['Hazard', 'What it does', 'How to reduce the harm'],
      [
        ['Strong winds', 'Over 119 km/h: tears off roofs, brings down power lines', 'Storm shutters, stronger roofs'],
        ['Storm surge', 'Low pressure and wind push the sea onto the land', 'Sea walls, mangroves, evacuation'],
        ['Heavy rain', 'Floods and landslides, often far from the coast', 'Drainage, not building on steep slopes'],
      ],
    ),
    list('Case study: Typhoon Haiyan, Philippines, November 2013', [
      'Primary effects: over 6000 people killed, mostly by a storm surge of about 5 m in Tacloban. Around 4 million people had to leave their homes.',
      'Secondary effects: shortages of food and clean water, looting, and fishing and farming ruined for months.',
      'Immediate response: evacuation of about 800 000 people beforehand, then emergency food, water and field hospitals from other countries.',
      'Long-term response: homes rebuilt away from the shore, more cyclone shelters, mangroves replanted.',
    ]),
    p('Climate change is warming the oceans. Scientists expect the strongest storms to become more intense and to bring more rain, though the total number may not rise.'),
    watch('The eye is calm, but it is not the end. The other side of the storm arrives soon after.'),
  ]),

  section('Living with hazards', [
    brief([
      'A natural event is only a hazard if it threatens people.',
      'Risk depends on the hazard, how vulnerable people are, and how well they can cope.',
      'Poorer places often suffer more deaths. Richer places often suffer more expensive damage.',
      'Reduce the harm with the four Ps: predict, protect, plan, prepare.',
    ]),
    formulas([['Risk = (hazard × vulnerability) ÷ capacity to cope', 'A way of thinking, not a sum. It explains why poorer places often suffer more.']]),
    tree('Reducing the impact: the four Ps', 'Hazard management', [
      ['Predict', ['Volcanoes: gas, tremors, swelling ground', 'Storms: satellites', 'Earthquakes: not possible yet']],
      ['Protect', ['Rubber shock absorbers', 'Cross-bracing', 'Sea walls']],
      ['Plan', ['Hazard maps', 'No building in risky zones', 'Evacuation routes']],
      ['Prepare', ['Drills', 'Emergency kits', 'Phone warnings']],
    ]),
    table(
      ['', 'Haiti, January 2010', 'Chile, February 2010'],
      [
        ['Magnitude', '7.0', '8.8, about 500 times more energy'],
        ['Deaths', 'Estimates vary widely, often given as over 200 000', 'About 500'],
        ['Buildings', 'Weak concrete, few building rules', 'Strict rules for earthquake safety'],
        ['Location', 'Shallow, close to the capital', 'Deeper, off the coast'],
        ['Recovery', 'Relied on foreign aid. Many still in tents a year later', 'Government had savings from copper to pay for rebuilding'],
      ],
    ),
    p('This comparison is the clearest proof that the size of an event does not decide how bad it is. Wealth, preparation, building quality and location matter more.'),
    cycle('The hazard management cycle', ['Response\nrescue, food, shelter', 'Recovery\nrebuild homes, jobs', 'Mitigation\nstronger buildings', 'Preparedness\ndrills, warnings'], 'Hazard\nevent', 'A good answer covers before and after the event, not just the rescue.'),
    list('Why do people stay in dangerous places?', [
      'Economic: fertile volcanic soil, tourism, fishing, jobs in the city.',
      'Social: family, friends and culture are there.',
      'Lack of choice: they cannot afford to move.',
      'Perception: it has not happened in their lifetime, or they trust the defences.',
    ]),
    tip('For "evaluate" questions, compare strategies on cost, how many people they protect and who can afford them. A drill is cheap. A sea wall is not.'),
  ]),

  section('Rivers', [
    brief([
      'Rivers erode, transport and deposit. Fast water erodes. Slow water deposits.',
      'Upper course: V-shaped valleys and waterfalls. Middle: meanders. Lower: floodplains and deltas.',
      'Waterfalls form where hard rock lies over soft rock.',
      'Meanders grow because the outside bend erodes while the inside bend builds up.',
    ]),
    table(
      ['Course', 'Channel', 'Features', 'Main process'],
      [
        ['Upper', 'Narrow, shallow, rocky', 'V-shaped valleys, waterfalls, gorges, interlocking spurs', 'Vertical erosion (downwards)'],
        ['Middle', 'Wider and deeper', 'Meanders, wider valley', 'Lateral erosion (sideways) and some deposition'],
        ['Lower', 'Widest and deepest', 'Ox-bow lakes, floodplains, levées, deltas', 'Deposition'],
      ],
    ),
    tree('What a river does', 'River processes', [
      ['Erosion', ['Hydraulic action: force of the water', 'Abrasion: rocks scrape the bed', 'Attrition: rocks hit each other and get smaller', 'Solution: rock dissolves']],
      ['Transport', ['Traction: boulders roll', 'Saltation: pebbles bounce', 'Suspension: fine mud carried', 'Solution: dissolved minerals']],
      ['Deposition', ['River slows down', 'Heaviest load drops first', 'Mud is carried furthest']],
    ]),
    fig('waterfall', 'How a waterfall moves backwards'),
    flow('Waterfall, step by step', [
      ['Hard rock lies over soft rock', 'and the river runs across both.'],
      ['The soft rock wears away faster', 'by hydraulic action and abrasion, leaving a step.'],
      ['A plunge pool forms', 'as falling water and rocks swirl at the bottom.'],
      ['The hard rock is undercut', 'and hangs over with nothing beneath it.'],
      ['The overhang collapses', 'and the whole process starts again further upstream, leaving a gorge.'],
    ]),
    fig('meander', 'From meander to ox-bow lake', 'In a flood the river has enough energy to cut straight through the narrow neck. Deposition then seals off the old bend.'),
    chart('How a river changes downstream', {
      x: 'distance from source', y: 'size', lines: [
        { p: [[4, 12], [30, 30], [60, 58], [96, 92]], smooth: true, c: 'blue', label: ['discharge, width, depth', 78, 97, 'end'] },
        { p: [[4, 90], [30, 62], [60, 34], [96, 14]], smooth: true, c: 'red', label: ['gradient, size of rocks', 34, 14] },
      ],
    }, 'This pattern is called the Bradshaw model. Water also flows slightly faster downstream, because less of it touches the bed and banks.'),
    terms([
      ['Discharge', 'The volume of water passing a point each second, in cubic metres per second (cumecs).'],
      ['Drainage basin', 'The land drained by a river and its tributaries.'],
      ['Watershed', 'The high ground separating two basins.'],
      ['Confluence', 'Where two rivers join.'],
      ['Tributary', 'A smaller river that joins a larger one.'],
    ]),
    formulas([['Discharge = cross-sectional area × velocity', 'm³/s = m² × m/s']]),
    example('A river is 4 m wide and 0.5 m deep on average. A float covers 10 m in 20 s. Find the discharge.', ['Area = 4 × 0.5 = 2 m²', 'Velocity = 10 ÷ 20 = 0.5 m/s', 'Discharge = 2 × 0.5'], '1 m³/s'),
  ]),

  section('Flooding', [
    brief([
      'A river floods when more water arrives than the channel can hold.',
      'Concrete, steep slopes, wet ground and cut-down trees all make water reach the river faster.',
      'On a hydrograph, a short lag time and a tall peak mean a high flood risk.',
      'Hard engineering controls the river. Soft engineering works with it.',
    ]),
    tree('Why rivers flood', 'Causes of flooding', [
      ['Physical', ['Long or intense rain', 'Snow melting', 'Steep valley sides', 'Rock that water cannot soak into']],
      ['Human', ['Cities: concrete and drains', 'Deforestation: fewer trees to catch rain', 'Building on floodplains', 'Climate change: heavier downpours']],
    ]),
    chart('Reading a storm hydrograph', {
      x: 'time (hours)', y: 'rain and discharge',
      bars: [[8, 14, 22, 'sky'], [14, 20, 46, 'water'], [20, 26, 30, 'water'], [26, 32, 12, 'sky']],
      lines: [{ p: [[2, 12], [16, 14], [28, 34], [44, 82], [52, 84], [68, 46], [84, 24], [98, 16]], smooth: true, c: 'main', label: ['river discharge', 60, 74] }],
      guides: [[17, 46, 17, 98], [49, 85, 49, 98]], notes: [['lag time', 33, 95], ['peak rain', 2, 56, 'start'], ['rising limb', 34, 64, 'end'], ['falling limb', 86, 38]],
    }, 'Lag time is the gap between the heaviest rain and the highest river level. It tells you how long people have to react.'),
    chart('Town and forest after the same storm', {
      x: 'time', y: 'discharge', lines: [
        { p: [[2, 10], [12, 14], [22, 60], [30, 90], [40, 56], [54, 22], [98, 12]], smooth: true, c: 'red', label: ['town', 36, 86] },
        { p: [[2, 10], [20, 13], [40, 28], [58, 44], [74, 36], [98, 20]], smooth: true, c: 'green', label: ['forest', 66, 50] },
      ],
    }, 'In a town, water runs off concrete and through drains, so it reaches the river quickly. In a forest, leaves catch it and soil soaks it up.'),
    table(
      ['Strategy', 'How it works', 'For', 'Against'],
      [
        ['Dam (hard)', 'Stores water and releases it slowly', 'Also gives electricity and drinking water', 'Very expensive, floods valleys, people must move'],
        ['Embankments (hard)', 'Raise the banks so the river holds more', 'Protects towns straight away', 'Worse flooding if they break'],
        ['Straightening (hard)', 'Water leaves the area faster', 'Works well locally', 'Moves the flood downstream'],
        ['Tree planting (soft)', 'Trees catch rain and take up water', 'Cheap, good for wildlife', 'Takes decades'],
        ['Floodplain zoning (soft)', 'Only parks or fields near the river', 'Nothing valuable to damage', 'Hard to use where a city already exists'],
        ['Warnings (soft)', 'Forecasts and phone alerts', 'Saves lives at low cost', 'Does not protect buildings'],
      ],
    ),
    list('Case study: United Arab Emirates, April 2024', [
      'Cause: the heaviest rain in the country for 75 years. Over 250 mm fell in less than 24 hours in part of Al Ain.',
      'Why it was so bad: dry, hard ground and concrete could not absorb it, and drains in a desert city are not built for that much water.',
      'Effects: roads and homes under water, schools moved online, and hundreds of flights cancelled at Dubai airport.',
      'Response: pumping and clean-up at once, then a plan for a much larger drainage system in Dubai.',
    ]),
    watch('The Three Gorges Dam in China protects millions from floods, but over a million people had to move for it. Give both sides if a question asks you to evaluate dams.'),
  ]),

  section('Coasts', [
    brief([
      'Destructive waves take material away. Constructive waves build beaches up.',
      'Headlands erode in order: crack, cave, arch, stack, stump.',
      'Longshore drift moves sand along the beach in a zigzag and builds spits.',
      'Protecting one place can cause more erosion further along.',
    ]),
    table(
      ['Wave', 'Looks like', 'Swash and backwash', 'Effect'],
      [
        ['Destructive', 'Tall, steep, frequent (10 to 14 a minute)', 'Backwash is stronger', 'Erodes the beach'],
        ['Constructive', 'Low, long, less frequent (6 to 8 a minute)', 'Swash is stronger', 'Builds the beach'],
      ],
    ),
    fig('stack', 'How a headland wears away', 'Old Harry Rocks in England is a good example with every stage visible.'),
    flow('Headlands and bays', [
      ['Bands of hard and soft rock', 'meet the sea at right angles.'],
      ['Soft rock erodes faster', 'and forms a bay.'],
      ['Hard rock sticks out', 'as a headland.'],
      ['Waves bend around the headland', 'and attack it, while the sheltered bay collects sand.'],
    ]),
    fig('drift', 'Longshore drift and a spit', 'Swash goes up the beach at the angle of the wind. Backwash comes straight back down because of gravity. Where the coast changes direction, the sand keeps going and builds a spit.'),
    tree('Protecting the coast', 'Coastal management', [
      ['Hard engineering', ['Sea wall: reflects waves, very expensive', 'Groynes: trap sand, starve beaches beyond', 'Rock armour: absorbs waves, looks untidy']],
      ['Soft engineering', ['Beach nourishment: add sand, must repeat', 'Dune planting: cheap, slow', 'Mangroves: natural barrier']],
      ['Managed retreat', ['Let low-value land flood', 'Makes salt marsh', 'People may lose homes or farms']],
    ]),
    list('Case study: Holderness, England', [
      'One of the fastest-eroding coasts in Europe, losing nearly 2 m a year on average.',
      'Why: soft boulder clay cliffs, strong North Sea waves and narrow beaches.',
      'At Mappleton, two rock groynes and rock armour were built in 1991 to save the village and its main road.',
      'The groynes trapped sand at Mappleton, so cliffs to the south eroded faster and farmland was lost.',
    ]),
    p('Closer to home, Palm Jumeirah in Dubai changed how water and sand move along the coast. A curved breakwater protects it, with gaps added so the water inside does not go stagnant.'),
    tip('Holderness is perfect for "who wins and who loses" questions: villagers are protected, but farmers down the coast pay for it.'),
  ]),

  section('Glaciers', [
    brief([
      'A glacier is a slow river of ice that shapes mountains.',
      'It erodes by plucking (pulling rock out) and abrasion (scraping).',
      'It turns V-shaped river valleys into U-shaped ones.',
      'Most glaciers are shrinking, which threatens water supplies.',
    ]),
    fig('glacier', 'What ice does to a valley'),
    terms([
      ['Plucking', 'Meltwater freezes onto rock. As the ice moves, it pulls pieces out.'],
      ['Abrasion', 'Rocks stuck in the ice scrape the ground like sandpaper.'],
      ['Freeze-thaw', 'Water in cracks freezes, expands by about 9% and splits the rock.'],
      ['Accumulation', 'Snow added at the top of the glacier.'],
      ['Ablation', 'Ice lost by melting lower down. If ablation is greater, the glacier retreats.'],
    ]),
    flow('How a corrie forms', [
      ['Snow collects in a hollow', 'on a cold, shaded mountainside.'],
      ['It is squashed into ice', 'under the weight of new snow.'],
      ['The ice rotates and slides', 'plucking the back wall and scraping the bottom deeper.'],
      ['A rock lip is left at the front', 'where there is less erosion.'],
      ['The ice melts', 'and often leaves a round lake called a tarn.'],
    ]),
    tree('Glacial landforms', 'Made by ice', [
      ['Erosion', ['Corrie: armchair-shaped hollow', 'Arête: sharp ridge between two corries', 'Pyramidal peak: three or more corries back to back', 'U-shaped valley, hanging valley']],
      ['Deposition', ['Moraine: ridges of dropped rock', 'Drumlin: smooth egg-shaped hill', 'Erratic: boulder from somewhere else']],
    ]),
    list('Why people care about glaciers', [
      'Water: rivers fed by Himalayan ice and snow supply hundreds of millions of people.',
      'Hazards: meltwater lakes can burst and flood valleys.',
      'Sea level: melting ice on land adds water to the ocean.',
      'Tourism: skiing and trekking bring money but damage paths and habitats. Seasons are getting shorter.',
    ]),
    watch('Melting sea ice does not raise sea level much, because it is already floating. Melting ice on land does.'),
  ]),

  section('Weather and climate', [
    brief([
      'Weather is today. Climate is the average over at least 30 years.',
      'Rising air cools and brings rain. Sinking air warms and stays dry.',
      'That is why there are rainforests at the equator and deserts near 30°.',
      'Rain has three causes: convection, relief and fronts.',
    ]),
    terms([
      ['Weather', 'The state of the atmosphere now: temperature, rain, wind, cloud.'],
      ['Climate', 'Average weather over at least 30 years.'],
      ['Microclimate', 'The climate of a small area that differs from its surroundings.'],
      ['Precipitation', 'Any water that falls: rain, snow, sleet or hail.'],
      ['Air pressure', 'The weight of the air. High pressure means settled weather, low pressure means cloud and rain.'],
    ]),
    fig('cells', 'Global atmospheric circulation', 'Heat always moves from the equator towards the poles. The UAE is at about 24° N, close to the band of sinking, dry air.'),
    fig('relief', 'Relief rainfall and the rain shadow'),
    tree('Three ways to make rain', 'Air rises, cools and condenses', [
      ['Convectional', ['Sun heats the ground', 'Warm air rises quickly', 'Heavy afternoon storms', 'Common in the tropics']],
      ['Relief', ['Air is forced up a mountain', 'Rain on the side facing the wind', 'Dry on the other side']],
      ['Frontal', ['Warm air meets cold air', 'Warm air rides up over it', 'Long, steady rain', 'Common in the UK']],
    ]),
    list('What decides a place\'s climate?', [
      'Latitude: near the equator the Sun is high, so its energy is spread over a smaller area.',
      'Altitude: it gets about 6.5 °C colder for every 1000 m you climb.',
      'Distance from the sea: water heats and cools slowly, so coasts have milder summers and winters.',
      'Winds: wind from the sea is wet, wind from land is dry.',
      'Ocean currents: the North Atlantic Drift keeps western Europe warmer than Canada at the same latitude.',
    ]),
    chart('Climate graph: Dubai', {
      x: 'January to December', y: 'temperature and rainfall',
      bars: [18, 24, 22, 8, 1, 1, 1, 1, 1, 2, 5, 15].map((h, i) => [2 + i * 8, 9 + i * 8, h, 'water']),
      lines: [{ p: [[5.5, 38], [13.5, 41], [21.5, 46], [29.5, 54], [37.5, 63], [45.5, 68], [53.5, 73], [61.5, 73], [69.5, 67], [77.5, 60], [85.5, 50], [93.5, 42]], smooth: true, c: 'red', label: ['temperature: 19 to 36 °C', 50, 82, 'middle'] }],
      notes: [['rainfall: under 100 mm a year', 58, 14]],
    }, 'Lines show temperature, bars show rain. Describe the highest, the lowest, the range and the seasons, with figures.'),
    fig('urbanHeat', 'The urban heat island', 'Concrete stores heat, traffic and air conditioning add more, and there are fewer trees to cool the air. The difference is greatest on calm, clear nights.'),
  ]),

  section('Climate change', [
    brief([
      'Greenhouse gases trap heat. More of them means a warmer planet.',
      'Climate has always changed, but this time it is fast and mostly caused by people.',
      'Mitigation tackles the cause. Adaptation copes with the effects.',
      'The countries that did least to cause it often suffer most.',
    ]),
    fig('greenhouse', 'The greenhouse effect', 'Without any greenhouse effect the Earth would average about −18 °C. The problem is the extra gas that people add.'),
    tree('Why the climate changes', 'Causes', [
      ['Natural', ['Changes in the Earth\'s orbit', 'Volcanic ash blocks sunlight', 'The Sun\'s output varies slightly']],
      ['Human', ['Burning fossil fuels: CO₂', 'Deforestation: less CO₂ absorbed', 'Cattle and rice: methane', 'Landfill: methane']],
    ]),
    chart('Carbon dioxide in the air', {
      x: 'year', y: 'CO₂ (parts per million)',
      lines: [{ p: [[4, 12], [30, 16], [50, 22], [66, 34], [80, 54], [90, 74], [97, 90]], smooth: true, c: 'red', fill: true }],
      notes: [['1800: about 280', 18, 24], ['today: over 420', 74, 92]],
    }, 'Carbon dioxide has risen by about half since the Industrial Revolution. The world is already more than 1 °C warmer.'),
    list('How do we know?', [
      'Ice cores: bubbles of ancient air show past CO₂ levels.',
      'Tree rings: wide rings mean warm, wet years.',
      'Thermometer records since about 1850.',
      'Satellites: shrinking ice and rising seas.',
    ]),
    tree('Effects', 'A warmer world', [
      ['Environmental', ['Sea level rises', 'Coral bleaching', 'Species move or die out']],
      ['Social', ['Heatwaves', 'Water shortages', 'People forced to move']],
      ['Economic', ['Crops fail', 'Damage from storms', 'Cost of sea defences']],
    ]),
    table(
      ['', 'Mitigation', 'Adaptation'],
      [
        ['Means', 'Reduce the cause', 'Live with the effects'],
        ['Examples', 'Solar and wind power, planting trees, carbon capture, less meat', 'Sea walls, drought-resistant crops, early warnings, shaded streets'],
        ['Problem', 'Only works if many countries take part', 'Poorer countries may not be able to afford it'],
      ],
    ),
    p('In the Paris Agreement (2015) countries agreed to keep warming well below 2 °C and to aim for 1.5 °C. At COP28 in Dubai (2023) they agreed for the first time to move away from fossil fuels in energy systems.'),
    list('Climate justice', [
      'Richer countries produced most of the greenhouse gases so far.',
      'Poorer countries, such as Bangladesh, often face the worst floods and have less money to adapt.',
      'So who should pay? This is a strong topic for "different perspectives" questions.',
    ]),
    watch('Do not mix up climate change and the ozone hole. They are different problems with different causes.'),
  ]),

  section('Ecosystems and biomes', [
    brief([
      'An ecosystem is living things plus their environment, all linked together.',
      'Change one part and the rest changes too.',
      'Biomes are huge ecosystems. Climate decides where they are.',
      'In a rainforest most nutrients are in the plants, so the soil is poor once trees are cut.',
    ]),
    table(
      ['Biome', 'Where', 'Climate', 'Adaptations'],
      [
        ['Tropical rainforest', 'Near the equator', 'Hot and wet all year, over 2000 mm of rain', 'Buttress roots hold up tall trees, drip-tip leaves shed water'],
        ['Hot desert', 'About 15° to 30° N and S', 'Very hot days, cold nights, under 250 mm of rain', 'Cacti store water, camels store fat, many animals hunt at night'],
        ['Savanna', 'Between rainforest and desert', 'Hot, with a wet and a dry season', 'Grass regrows fast, baobab trunks store water, herds migrate'],
        ['Tundra', 'Around the Arctic', 'Very cold, short summers', 'Low plants, thick fur, migration'],
      ],
    ),
    fig('rainforest', 'Layers of the rainforest', 'Each layer gets a different amount of light, so different plants and animals live in each.'),
    cycle('Nutrient cycle in the rainforest', ['Leaves fall\nall year', 'Fungi and bacteria\nrot them fast', 'Nutrients enter\nthe top soil', 'Shallow roots\ntake them up'], 'Fast\nand fragile', 'Cut the trees and the cycle stops. Heavy rain washes the last nutrients away within a few years. This is called leaching.'),
    tree('Losing the Amazon', 'Deforestation', [
      ['Causes', ['Cattle ranching: the biggest', 'Soy farming', 'Logging, mining', 'Roads and dams']],
      ['Effects', ['Fewer species', 'More CO₂, less rain', 'Soil washed into rivers', 'Indigenous peoples lose land']],
      ['Solutions', ['Selective logging and replanting', 'National parks', 'Ecotourism', 'Paying countries to protect it']],
    ]),
    list('Living in a hot desert: the UAE', [
      'Challenges: extreme heat, almost no rain, very little fertile soil.',
      'Opportunities: oil and gas, solar power, tourism.',
      'Water: most drinking water comes from desalinating seawater, which uses a lot of energy.',
      'Mangroves on the coast store carbon, shelter young fish and protect the shore.',
    ]),
    terms([
      ['Biotic', 'The living parts: plants, animals, bacteria.'],
      ['Abiotic', 'The non-living parts: climate, soil, water, light.'],
      ['Biodiversity', 'The variety of living things in an area.'],
      ['Desertification', 'Dry land turning to desert, often from overgrazing, cutting trees and drought.'],
    ]),
    tip('When you explain an adaptation, give the feature AND how it helps. "Drip tips let heavy rain run off, so mould does not grow on the leaf."'),
  ]),

  section('Population', [
    brief([
      'Population grows when births are higher than deaths, or when people move in.',
      'The demographic transition model has five stages, from high births and deaths to low ones.',
      'A wide pyramid base means a young population. A narrow base means an ageing one.',
      'Both a very young and a very old population bring problems.',
    ]),
    formulas([
      ['Natural increase = birth rate − death rate', 'Usually per 1000 people per year'],
      ['Dependency ratio = (under 15 + over 64) ÷ (aged 15 to 64) × 100', 'Higher means more pressure on workers'],
      ['Population density = population ÷ area', 'People per km²'],
    ]),
    example('A country has a birth rate of 34 and a death rate of 9 per 1000. Find the natural increase as a percentage.', ['34 − 9 = 25 per 1000', '25 ÷ 1000 × 100'], '2.5% a year'),
    chart('The demographic transition model', {
      x: 'time', y: 'rate per 1000',
      zones: [[0, 20, 'Stage 1'], [20, 40, 'Stage 2'], [40, 60, 'Stage 3'], [60, 80, 'Stage 4'], [80, 100, 'Stage 5']],
      lines: [
        { p: [[0, 82], [10, 85], [20, 83], [38, 81], [50, 54], [62, 27], [80, 22], [98, 12]], smooth: true, c: 'blue', label: ['births', 53, 58] },
        { p: [[0, 77], [10, 74], [20, 76], [30, 46], [42, 25], [60, 20], [80, 20], [98, 24]], smooth: true, c: 'red', label: ['deaths', 21, 24] },
      ],
      notes: [['fast growth', 34, 66]],
    }, 'The gap between the lines is natural increase. It is widest in stages 2 and 3.'),
    table(
      ['Stage', 'What is happening', 'Why'],
      [
        ['1', 'High births, high deaths', 'Disease, little medicine. No whole country is here today'],
        ['2', 'Deaths fall, births stay high', 'Vaccines, clean water and more food'],
        ['3', 'Births fall', 'Contraception, girls in school, life in cities where children cost more'],
        ['4', 'Both low and steady', 'Good healthcare, careers, later marriage'],
        ['5', 'Births fall below deaths', 'Very small families, ageing population, as in Japan'],
      ],
    ),
    fig('pyramids', 'Two population pyramids', 'The UAE looks different from both. It bulges on the male side between about 25 and 50, because so many men come to work.'),
    table(
      ['', 'Youthful population', 'Ageing population'],
      [
        ['Problems', 'Not enough schools, jobs or housing', 'Fewer workers, high cost of pensions and hospitals'],
        ['Benefits', 'A large future workforce', 'Experience, volunteers, help with childcare'],
        ['What governments do', 'Family planning, educate girls', 'Raise retirement age, support parents, welcome migrants'],
      ],
    ),
    list('Case study: China\'s one-child policy', [
      'From about 1980 to 2015 most couples were limited to one child, with fines for having more.',
      'It slowed growth, though birth rates were already falling as people became richer.',
      'It also led to too many men, an ageing population and forced abortions, which were widely condemned.',
      'Couples have been allowed three children since 2021, but births are still low.',
    ]),
    watch('The DTM is a model based on European history. It leaves out migration, and not every country will follow it.'),
  ]),

  section('Migration', [
    brief([
      'Push factors drive people away. Pull factors attract them.',
      'Migrants may choose to move or be forced to.',
      'Refugees cross a border to escape danger and are protected by international law.',
      'Migration affects both the place people leave and the place they go to.',
    ]),
    tree('Types of migration', 'Why did they move?', [
      ['Voluntary', ['Jobs and higher pay', 'University', 'Joining family', 'Retirement']],
      ['Forced', ['War or persecution', 'Natural disaster', 'Projects such as dams']],
      ['By distance', ['Internal: inside one country', 'International: across a border']],
      ['By time', ['Permanent', 'Temporary or seasonal', 'Commuting is not migration']],
    ]),
    table(
      ['', 'Push (away from home)', 'Pull (towards the new place)'],
      [
        ['Economic', 'Unemployment, low wages', 'Jobs, higher pay'],
        ['Social', 'Poor schools and healthcare', 'Good services, family already there'],
        ['Political', 'War, persecution', 'Safety, freedom'],
        ['Environmental', 'Drought, floods', 'Better climate, fewer hazards'],
      ],
    ),
    p('Lee\'s model adds a third idea: obstacles in between. Money, visas, distance, borders and language can stop people moving even when the push and pull are strong.'),
    terms([
      ['Refugee', 'Someone forced to leave their country because of war or persecution.'],
      ['Asylum seeker', 'Someone who has asked for protection as a refugee and is waiting for a decision.'],
      ['Internally displaced person', 'Forced from home but still inside their own country.'],
      ['Economic migrant', 'Someone who moves for work or better pay.'],
      ['Remittances', 'Money migrants send home to their families.'],
      ['Brain drain', 'Skilled people leaving a country that needs them.'],
    ]),
    table(
      ['', 'Good', 'Bad'],
      [
        ['Place they leave', 'Remittances, less pressure on jobs and housing', 'Loses young, skilled workers, families split up'],
        ['Place they go to', 'Fills jobs, pays tax, brings culture and food', 'Pressure on housing and schools, possible tension'],
        ['The migrants', 'Higher income, safety, education', 'Homesickness, discrimination, sometimes unsafe work'],
      ],
    ),
    list('Case study: migration to the UAE', [
      'Around 9 in 10 residents were born abroad, one of the highest shares in the world.',
      'Pull factors: jobs in building, services and finance, no income tax and safety.',
      'Effects on home countries: large remittances to India, Pakistan and the Philippines.',
      'Issues: some workers paid high recruitment fees or worked in extreme heat. Laws now ban outdoor work at midday in summer.',
    ]),
    tip('Do not write as if all migration is a problem. The best answers weigh up effects on both places and on the people themselves.'),
  ]),

  section('Cities and settlement', [
    brief([
      'Settlements began where there was water, safety, flat land and trade.',
      'More than half the world now lives in towns and cities.',
      'Cities grow fastest today in Africa and Asia, often faster than housing can be built.',
      'Sustainable cities cut traffic, waste and energy use.',
    ]),
    terms([
      ['Site', 'The land a settlement is built on.'],
      ['Situation', 'Where it is compared with rivers, roads and other places.'],
      ['Function', 'What a settlement is for: port, market, capital, tourist resort.'],
      ['Urbanisation', 'A growing share of people living in towns and cities.'],
      ['Megacity', 'A city with more than 10 million people.'],
      ['Counter-urbanisation', 'People moving out of cities to smaller places.'],
      ['Land use', 'What land is used for: shops, homes, industry, parks.'],
    ]),
    p('Dubai grew beside its Creek, a natural harbour that was good for pearling and trade. That is a site factor. Its place between Europe, Asia and Africa is a situation factor, and it explains the airport.'),
    fig('burgess', 'The Burgess model', 'Land is most expensive in the centre because it is easiest to reach, so buildings there are tall. Homes get newer and larger further out.'),
    p('Models simplify. Burgess drew his from Chicago in the 1920s. Dubai does not fit: it has several centres (Deira, Downtown, Marina) strung out along the coast and Sheikh Zayed Road.'),
    flow('How an informal settlement grows', [
      ['People leave the countryside', 'for work and schools in the city.'],
      ['Housing cannot keep up', 'or costs far more than they can pay.'],
      ['They build their own homes', 'on land no one else wants: steep slopes, riverbanks, beside railways.'],
      ['Services are missing', 'so water, toilets and electricity are limited.'],
      ['It improves over time', 'if residents get legal rights and the city adds services.'],
    ]),
    list('Case study: Dharavi, Mumbai', [
      'Up to a million people in about 2 km².',
      'Problems: crowding, shared toilets, disease, and few legal rights to the land.',
      'Strengths: strong community, and thousands of small businesses, including recycling and leather.',
      'Debate: knock it down and build towers, or improve it with the residents?',
    ]),
    tree('A sustainable city', 'Sustainable cities', [
      ['Transport', ['Metro and trams', 'Cycle lanes', 'Homes near jobs']],
      ['Energy and water', ['Solar panels', 'Reuse waste water', 'Shaded, cooler buildings']],
      ['People', ['Affordable housing', 'Parks', 'Residents have a say']],
    ], 'Masdar City in Abu Dhabi has narrow shaded streets and solar power. It has been slower and smaller than planned, which makes it a good example to evaluate.'),
    watch('Urbanisation means a rising percentage in cities, not just that a city is getting bigger.'),
  ]),

  section('Development', [
    brief([
      'Development means better quality of life, not only more money.',
      'GDP per person is an average and hides inequality. HDI is better because it combines three things.',
      'The gap between countries has physical, economic, historical and political causes.',
      'Top-down projects are big and run by governments. Bottom-up projects are small and run with local people.',
    ]),
    table(
      ['Indicator', 'What it measures', 'Limitation'],
      [
        ['GDP or GNI per person', 'Average income', 'Hides the gap between rich and poor'],
        ['HDI', 'Life expectancy, education and income, scored 0 to 1', 'Leaves out freedom, safety and happiness'],
        ['Life expectancy', 'Health and living conditions', 'Tells you nothing about income'],
        ['Literacy rate', 'Share of adults who can read and write', 'Says nothing about the quality of schools'],
        ['Infant mortality', 'Babies who die before age one, per 1000 births', 'One part of healthcare only'],
      ],
    ),
    tree('Why some countries are poorer', 'The development gap', [
      ['Physical', ['No coast, so trade costs more', 'Natural hazards', 'Drought, poor soil', 'Diseases such as malaria']],
      ['Economic', ['Debt', 'Relying on one cheap export', 'Unfair trade rules']],
      ['Historical', ['Colonial powers took resources', 'Borders drawn by outsiders', 'Slavery']],
      ['Political', ['War', 'Corruption', 'Unstable government']],
    ]),
    cycle('The poverty cycle', ['Low income', 'Little food, school\nor healthcare', 'Poor health\nand few skills', 'Low productivity\nat work'], 'Hard to\nescape', 'Development tries to break the circle at any point, for example with free school meals or a clinic.'),
    chart('Wealth and life expectancy', {
      x: 'income per person', y: 'life expectancy',
      lines: [{ p: [[4, 18], [12, 44], [24, 62], [42, 75], [66, 84], [96, 89]], smooth: true, c: 'main' }],
      dots: [[6, 26], [10, 34], [15, 54], [21, 52], [28, 70], [36, 68], [48, 80], [60, 78], [74, 88], [88, 84]],
      notes: [['a little more money helps a lot here', 24, 30, 'start'], ['here it makes less difference', 70, 97]],
    }, 'A sketch of the usual pattern. The curve flattens: basics like clean water and vaccines matter most.'),
    table(
      ['', 'Top-down', 'Bottom-up'],
      [
        ['Who decides', 'Government or large companies', 'Local people, often with a charity'],
        ['Example', 'A large dam or motorway', 'A village water pump, small loans'],
        ['For', 'Helps the whole economy, many jobs', 'Cheap, meets real needs, easy to repair'],
        ['Against', 'Expensive, debt, people may be moved', 'Only helps a small area'],
      ],
    ),
    terms([
      ['Microfinance', 'Small loans to people whom banks would turn away. Grameen Bank in Bangladesh is the famous example.'],
      ['Sustainable Development Goals', '17 United Nations goals for 2030, covering poverty, health, education, climate and more.'],
      ['Inequality', 'Differences in wealth and opportunity within a country as well as between countries.'],
    ]),
    tip('Use more than one indicator. "GNI per person is high, but life expectancy is low, which suggests the wealth is not shared."'),
  ]),

  section('Trade, aid and globalisation', [
    brief([
      'Countries that sell raw materials earn less than those that sell finished goods.',
      'Fair trade gives farmers a minimum price.',
      'Transnational companies bring jobs, but profits often leave the country.',
      'Emergency aid saves lives. Long-term aid builds skills.',
    ]),
    flow('Where the money goes in a chocolate bar', [
      ['Farmer', 'grows cocoa in Ghana or Ivory Coast. Earns only a few percent of the final price.'],
      ['Trader', 'buys, ships and stores the beans.'],
      ['Manufacturer', 'turns them into chocolate, usually in a richer country. Value is added here.'],
      ['Shop', 'sells the bar and keeps a large share.'],
    ], 'This is why processing raw materials at home helps a country develop.'),
    terms([
      ['Import', 'Something bought from another country.'],
      ['Export', 'Something sold to another country.'],
      ['Balance of trade', 'Exports minus imports. More exports is a surplus, more imports is a deficit.'],
      ['Tariff', 'A tax on imports. It protects local businesses but raises prices.'],
      ['Quota', 'A limit on how much can be imported.'],
      ['Trade bloc', 'Countries that trade freely with each other, such as the EU or the Gulf Cooperation Council (GCC).'],
      ['Fair trade', 'Farmers get a minimum price, plus extra money for community projects.'],
    ]),
    tree('Why the world is more connected', 'Globalisation', [
      ['Transport', ['Container ships', 'Cheap flights']],
      ['Technology', ['Internet', 'Phones', 'Online payments']],
      ['Business', ['Transnational companies', 'Trade agreements']],
      ['Culture', ['Films, music, food', 'Migration']],
    ]),
    table(
      ['A transnational company in a poorer country', 'Benefits', 'Problems'],
      [
        ['Economic', 'Jobs, taxes, new roads', 'Profits go abroad, may leave if costs rise'],
        ['Social', 'Training and skills', 'Low pay, long hours, sometimes unsafe'],
        ['Environmental', 'May bring cleaner technology', 'Pollution if rules are weak'],
      ],
    ),
    p('In 2013 the Rana Plaza building in Bangladesh collapsed and killed over 1100 people who made clothes for global brands. It led to safety agreements between brands, unions and factories.'),
    table(
      ['Type of aid', 'For', 'Against'],
      [
        ['Emergency (short-term)', 'Saves lives after a disaster', 'Does not fix the underlying problem'],
        ['Development (long-term)', 'Schools, wells, training', 'Slow, and can create dependency'],
        ['Bilateral, sometimes tied', 'Large sums between two governments', 'Tied aid must be spent on the donor\'s goods'],
        ['Multilateral', 'Shared through bodies such as the World Bank', 'Can come with conditions'],
        ['Charity (NGO)', 'Local and targeted', 'Smaller scale'],
      ],
    ),
    tip('"Trade not aid" is a classic debate. A strong answer says aid is needed in a crisis, while fairer trade does more in the long run.'),
  ]),

  section('Jobs, industry and tourism', [
    brief([
      'Jobs fall into four sectors: primary, secondary, tertiary and quaternary.',
      'As a country develops, jobs move from farming to factories to services.',
      'Tourism brings money and jobs, but can harm places and is easily disrupted.',
      'Ecotourism tries to protect nature and help local people.',
    ]),
    tree('Economic sectors', 'All jobs', [
      ['Primary', ['Take raw materials', 'Farming, fishing, mining, oil']],
      ['Secondary', ['Make things', 'Factories, building, refining']],
      ['Tertiary', ['Provide a service', 'Shops, tourism, teaching, health']],
      ['Quaternary', ['Work with knowledge', 'Research, software, design']],
    ]),
    chart('How jobs change as a country develops', {
      x: 'time and income', y: '% of jobs',
      zones: [[0, 33, 'Pre-industrial'], [33, 66, 'Industrial'], [66, 100, 'Post-industrial']],
      lines: [
        { p: [[2, 84], [20, 78], [36, 50], [54, 22], [76, 8], [98, 4]], smooth: true, c: 'green', label: ['primary', 24, 80] },
        { p: [[2, 6], [20, 10], [38, 34], [52, 42], [72, 28], [98, 18]], smooth: true, c: 'orange', label: ['secondary', 76, 33] },
        { p: [[2, 10], [20, 13], [40, 22], [60, 42], [78, 64], [98, 78]], smooth: true, c: 'purple', label: ['tertiary', 74, 72, 'end'] },
      ],
    }, 'This is the Clark-Fisher model. The UAE moved from pearling and fishing to oil, and now to tourism, finance and logistics.'),
    list('Where does industry locate?', [
      'Raw materials: heavy, bulky materials are costly to move, so factories stay close.',
      'Workers: either cheap labour or highly skilled people.',
      'Transport: ports, airports and motorways.',
      'Market: near customers if goods are fragile or go off quickly.',
      'Government: tax breaks and free zones, such as Jebel Ali in Dubai.',
    ]),
    p('In the circular flow of income, households supply labour to firms and earn wages. They spend the wages on what firms sell. Governments take taxes and spend them on services. Banks hold savings and lend them out.'),
    cycle('The multiplier effect', ['New hotel\nopens', 'Local people\nget jobs', 'They spend more\nin local shops', 'Shops grow and\nmore firms arrive'], 'Money\nspreads', 'It works in reverse too. When visitors stop coming, the whole chain shrinks, as in 2020.'),
    table(
      ['Tourism', 'Benefits', 'Problems'],
      [
        ['Economic', 'Jobs, tax, better airports and roads', 'Often seasonal and low paid, profits may leave the country'],
        ['Social', 'Keeps traditions alive, meets new cultures', 'Crowding, higher house prices, loss of culture'],
        ['Environmental', 'Money for parks and conservation', 'Litter, flights, water use, damaged reefs'],
      ],
    ),
    list('Ecotourism', [
      'Small groups, low impact, and visitors learn about the place.',
      'Money goes to local people and to conservation. Costa Rica is the best-known example.',
      'Limits: it earns less overall, and visitors still fly there.',
    ]),
  ]),

  section('Food, water and energy', [
    brief([
      'Demand is rising because there are more people and they are getting richer.',
      'Security means having enough, at a price people can afford, all year.',
      'Resources are not shared evenly across the world.',
      'Solutions increase supply or cut waste. Cutting waste is usually cheaper.',
    ]),
    tree('Three resources, one problem', 'Resource security', [
      ['Food', ['Drought and pests', 'Poverty and war', 'About a third is lost or wasted']],
      ['Water', ['Dry climate', 'Pollution', 'Farming uses about 70%']],
      ['Energy', ['Fossil fuels run out', 'Cause climate change', 'Prices jump with conflict']],
    ]),
    terms([
      ['Water stress', 'When demand is higher than the clean water available.'],
      ['Physical scarcity', 'There is simply not enough water, as in the UAE.'],
      ['Economic scarcity', 'There is water, but people cannot afford to reach or clean it.'],
      ['Undernutrition', 'Not getting enough food or nutrients.'],
      ['Food miles', 'The distance food travels from farm to plate.'],
      ['Energy mix', 'The combination of sources a country uses.'],
    ]),
    p('Only about 3% of the Earth\'s water is fresh, and most of that is ice or deep underground. Less than 1% is easy to use.'),
    table(
      ['Solution', 'How it helps', 'Drawback'],
      [
        ['Desalination', 'Makes fresh water from the sea', 'Uses lots of energy, salty waste harms sea life'],
        ['Drip irrigation', 'Waters roots directly, so little is lost', 'Pipes cost money'],
        ['Reusing grey water', 'Water from sinks used for toilets and gardens', 'Cannot be drunk'],
        ['Vertical farms', 'Crops indoors in stacks, very little water', 'High energy use, suits salad more than wheat'],
        ['GM crops', 'Resist drought or pests', 'Some people worry about safety and big companies'],
        ['Cutting food waste', 'More food from the same land', 'Needs habits and storage to change'],
      ],
    ),
    tree('Where energy comes from', 'Energy sources', [
      ['Non-renewable', ['Coal, oil, gas: reliable but give off CO₂', 'Nuclear: low carbon, but waste and high cost']],
      ['Renewable', ['Solar: free fuel, only in daylight', 'Wind: clean, not constant', 'Hydro: reliable, floods valleys']],
    ]),
    list('Case study: the UAE', [
      'Food: imports most of what it eats, so problems with world trade matter.',
      'Water: depends on desalination, and storage is limited.',
      'Energy: has large oil and gas reserves, but is investing in solar parks and the Barakah nuclear plant, which gives about a quarter of its electricity.',
      'Why change? Sell more oil abroad, meet climate promises, and prepare for when oil runs low.',
    ]),
    tip('Sustainable means it works environmentally, socially and economically. Judge a solution on all three.'),
  ]),

  section('Fieldwork and investigating', [
    brief([
      'Pick a question you can answer with things you can count or measure.',
      'Write a hypothesis and say why, using a theory.',
      'Choose a sampling method and explain why it suits you.',
      'Think about safety, ethics and reliability before you go.',
    ]),
    p('Criterion B means planning a geographical investigation: a question, a hypothesis, methods and sources.'),
    cycle('The enquiry process', ['1. Question\nand hypothesis', '2. Plan methods\nand sampling', '3. Collect data', '4. Present it', '5. Analyse and\nconclude', '6. Evaluate'], 'Fieldwork', 'A good question names a place and links to a theory: "How does land use change with distance from the centre of Dubai Marina?" The evaluation should lead to a better question next time.'),
    table(
      ['Sampling', 'How', 'Good for'],
      [
        ['Random', 'Everyone has an equal chance (random number generator)', 'Avoiding bias'],
        ['Systematic', 'Regular intervals, e.g. every 50 m along a transect', 'Showing change over distance'],
        ['Stratified', 'Each subgroup in proportion', 'Making sure all groups are represented'],
        ['Opportunity', 'Whoever is available', 'Quick, but biased'],
      ],
    ),
    list('Common fieldwork methods', [
      'Pedestrian and traffic counts (same time of day at each site).',
      'Questionnaires and interviews.',
      'Environmental quality surveys using bipolar scores (−3 to +3).',
      'Land-use mapping.',
      'River measurements: width, depth, velocity (time a float over 10 m).',
      'Field sketches and annotated photos.',
    ]),
    terms([
      ['Primary data', 'Collected yourself.'],
      ['Secondary data', 'Collected by others: census, maps, websites, reports.'],
      ['Quantitative', 'Numbers (counts, measurements).'],
      ['Qualitative', 'Descriptions and opinions (sketches, interviews).'],
      ['Pilot study', 'A small trial to test your methods first.'],
      ['GIS', 'Geographic Information Systems: layering data on digital maps.'],
    ]),
    list('Reliability and ethics', [
      'Take several readings at each site and use the mean.',
      'Keep conditions the same (time of day, weather).',
      'Do a risk assessment: traffic, heat (huge in the UAE: plan for water, shade and timing), water.',
      'Get consent for questionnaires, keep them anonymous, and let people say no.',
    ]),
  ]),

  section('Communicating', [
    brief([
      'Match the graph or map to the data.',
      'Title, axis labels, units, key, source. Every time.',
      'Describe with TEA: trend, evidence, anomalies.',
      'Use the features of the text type you are asked for.',
    ]),
    tree('Which graph should I use?', 'What does the data show?', [
      ['Change over time', ['Line graph', 'Climate graph']],
      ['Comparison', ['Bar chart', 'Population pyramid']],
      ['Parts of a whole', ['Pie chart', 'Divided bar']],
      ['A link', ['Scatter graph with a line of best fit']],
      ['Places', ['Choropleth: shading', 'Proportional symbols', 'Flow lines']],
    ]),
    p('Criterion C rewards choosing the right way to present information for the audience and purpose.'),
    table(
      ['Data', 'Best presentation'],
      [
        ['Change over time', 'Line graph'],
        ['Comparing categories', 'Bar chart'],
        ['Parts of a whole', 'Pie chart (few categories only)'],
        ['Relationship between two variables', 'Scatter graph with a line of best fit'],
        ['Temperature and rainfall by month', 'Climate graph'],
        ['Age and sex structure', 'Population pyramid'],
        ['Values for different areas', 'Choropleth map (shading)'],
        ['Movement between places', 'Flow line map'],
        ['Data at specific locations', 'Proportional symbols on a map'],
      ],
    ),
    list('Every graph or map needs', [
      'A title.',
      'Labelled axes with units, or a key.',
      'A source.',
      'For maps: a scale and a north arrow.',
    ]),
    list('Describing data (use TEA)', [
      'Trend: the overall pattern.',
      'Evidence: quote figures from the graph.',
      'Anomalies: anything that does not fit.',
    ]),
    tip('Describe first, then explain. "Pedestrian counts fall from 120 at site 1 to 15 at site 6 [description] because the CBD has more shops and offices that attract people [explanation]."'),
    list('Text types', [
      'Report for planners: headings, evidence, clear recommendations.',
      'Leaflet: short sections, visuals, a call to action.',
      'Article: headline, engaging opening, facts and quotes.',
      'Reference all your sources in a consistent style.',
    ]),
  ]),

  section('Geographical skills', [
    brief([
      'Along first, then up, for grid references.',
      'Contours close together mean steep.',
      'Ask who made a source, why, when and what is missing.',
      'Weigh up different groups before you decide.',
    ]),
    p('Criterion D questions ask you to interpret data, evaluate sources and arguments, and consider different perspectives.'),
    fig('gridref', 'Grid references'),
    fig('contours', 'Contour lines'),
    list('Map skills', [
      'Four-figure grid references: eastings (along) first, then northings (up). "Along the corridor, up the stairs."',
      'Six-figure grid references: split each square into tenths.',
      'Contour lines close together = steep; far apart = gentle.',
      'Scale: 1 : 50 000 means 1 cm on the map is 50 000 cm (500 m) in real life.',
    ]),
    list('Evaluating sources and data', [
      'Who produced it and why? A government, a company and an NGO might present the same issue very differently.',
      'How old is it? Is the sample size big enough?',
      'What is missing?',
      'Correlation is not causation: a third factor might explain both.',
    ]),
    chart('Correlation is not cause', { x: 'number of tourists', y: 'crime reported', lines: [{ p: [[6, 12], [96, 90]], c: 'red' }], dots: [[10, 22], [18, 14], [26, 34], [36, 30], [46, 52], [56, 46], [66, 66], [76, 62], [88, 86]] }, 'Both could be rising because the city itself is growing. Suggest a third factor before you claim one causes the other.'),
    list('Stakeholders and perspectives', [
      'Identify the different groups affected: residents, businesses, government, environmental groups, tourists.',
      'Explain what each wants and why they might disagree.',
      'A balanced answer weighs these up before reaching a judgement.',
    ]),
    tree('Who cares? A new beach resort', 'Stakeholders', [
      ['Residents', ['Jobs', 'Noise and prices']],
      ['Developer', ['Profit', 'Fast approval']],
      ['Environmental group', ['Protect turtles and reef']],
      ['Government', ['Tax and growth', 'Keep voters happy']],
    ]),
    list('Sustainability', [
      'Meeting the needs of today without stopping future generations meeting theirs.',
      'Consider environmental, social and economic sustainability.',
      'Examples: renewable energy, water conservation, sustainable tourism, sustainable cities.',
    ]),
    p('Climate justice: richer countries produced most historical emissions, but poorer countries often suffer most from climate change and have less money to adapt. This is a strong "different perspectives" topic.'),
    watch('Do not just describe what the data shows when the question asks you to evaluate it. Say how reliable and useful it is.'),
  ]),
]
