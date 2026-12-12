import { section, p, list, terms, formulas, table, watch, tip } from './blocks'

export const GEOGRAPHY_NOTES = [
  section('Hazards', [
    p('Earthquakes and volcanoes mostly happen at plate boundaries. Tropical storms form over warm oceans. The same hazard can have very different effects depending on how developed a country is.'),
    table(
      ['Boundary', 'What happens', 'Hazards', 'Example'],
      [
        ['Destructive (convergent)', 'Oceanic plate sinks under continental (subduction)', 'Explosive volcanoes, strong earthquakes, tsunamis', 'Japan, Andes'],
        ['Constructive (divergent)', 'Plates move apart, magma rises', 'Gentle volcanoes, small earthquakes', 'Iceland, Mid-Atlantic Ridge'],
        ['Conservative (transform)', 'Plates slide past each other', 'Earthquakes, no volcanoes', 'San Andreas Fault'],
        ['Collision', 'Two continental plates meet', 'Fold mountains, earthquakes', 'Himalayas'],
      ],
    ),
    terms([
      ['Focus', 'The point underground where an earthquake starts.'],
      ['Epicentre', 'The point on the surface directly above the focus.'],
      ['Magnitude', 'The energy released, measured on the moment magnitude (Richter) scale. Each step is about 10 times bigger.'],
      ['Tsunami', 'Huge waves caused when an undersea earthquake moves the sea floor.'],
      ['Primary effects', 'Caused directly by the hazard: buildings collapse, deaths.'],
      ['Secondary effects', 'Happen as a result: fires, disease, loss of income.'],
    ]),
    formulas([['Risk = (hazard × vulnerability) ÷ capacity to cope', 'Why poorer places often suffer more']]),
    list('Reducing the impact: the four Ps', [
      'Predicting: monitoring volcanoes (gas, tremors, ground swelling). Earthquakes cannot be predicted accurately.',
      'Protecting: earthquake-proof buildings (deep foundations, rubber shock absorbers, cross-bracing), sea walls.',
      'Planning: land-use zoning, evacuation routes, hazard maps.',
      'Preparing: drills, emergency kits, warning systems.',
    ]),
    p('Compare Haiti 2010 (magnitude 7.0, over 200 000 deaths) with Chile 2010 (magnitude 8.8, about 500 deaths). Chile had building codes, emergency services and money to respond; Haiti did not.'),
    list('Tropical storms', [
      'Form over oceans warmer than 26.5 °C, between 5° and 30° from the equator.',
      'Warm, moist air rises, condenses and releases heat, powering the storm. The Earth\'s spin makes it rotate.',
      'Hazards: strong winds, storm surges, heavy rain and flooding, landslides.',
    ]),
    p('People stay near volcanoes for fertile soil, tourism, geothermal energy and family ties, or because they cannot afford to move.'),
  ]),

  section('Rivers, coasts and glaciers', [
    p('Water and ice shape the land through erosion, transportation and deposition.'),
    list('Erosion processes (rivers and coasts)', [
      'Hydraulic action: the force of water.',
      'Abrasion: rocks carried by the water wear away the bed, banks or cliff.',
      'Attrition: rocks knock into each other and become smaller and rounder.',
      'Solution: some rocks, like limestone, dissolve.',
    ]),
    p('Transportation: traction (rolling), saltation (bouncing), suspension (carried in the water) and solution (dissolved).'),
    table(
      ['Course', 'Features', 'Main process'],
      [
        ['Upper', 'V-shaped valleys, waterfalls, gorges, interlocking spurs', 'Vertical erosion'],
        ['Middle', 'Meanders, wider valley', 'Lateral erosion and some deposition'],
        ['Lower', 'Ox-bow lakes, floodplains, levées, deltas', 'Deposition'],
      ],
    ),
    list('Flooding', [
      'Causes: heavy or long rainfall, saturated or frozen ground, steep slopes, deforestation, urbanisation (concrete stops water soaking in).',
      'A storm hydrograph shows discharge after rain. Lag time is the gap between peak rainfall and peak discharge. Urban areas have shorter lag times and higher peaks.',
      'Hard engineering: dams, embankments, flood walls, channel straightening. Effective but expensive.',
      'Soft engineering: planting trees, floodplain zoning, river restoration, warnings. Cheaper and more natural.',
    ]),
    list('Coasts', [
      'Destructive waves: tall, frequent, strong backwash, erode beaches.',
      'Constructive waves: low, strong swash, build up beaches.',
      'Erosion landforms: headlands and bays, caves → arches → stacks → stumps, wave-cut platforms.',
      'Longshore drift moves sediment along the coast in a zigzag. Deposition creates beaches, spits and bars.',
      'Management: sea walls, groynes, rock armour (hard); beach nourishment, managed retreat (soft).',
    ]),
    list('Glaciers', [
      'Erosion by plucking and abrasion creates corries, arêtes, pyramidal peaks and U-shaped valleys.',
      'Deposition creates moraines and drumlins.',
      'Glaciers are retreating worldwide because of climate change, threatening water supplies.',
    ]),
  ]),

  section('Weather, climate and ecosystems', [
    terms([
      ['Weather', 'Day-to-day conditions of the atmosphere.'],
      ['Climate', 'Average weather over at least 30 years.'],
      ['Microclimate', 'The climate of a small area that differs from its surroundings, e.g. a city.'],
      ['Urban heat island', 'Cities are warmer than the countryside around them because of concrete, traffic and fewer plants.'],
    ]),
    list('Global atmospheric circulation', [
      'At the equator, hot air rises: low pressure, clouds and heavy rain (rainforests).',
      'At about 30° north and south, air sinks: high pressure, dry and clear (hot deserts, including the UAE).',
      'Three cells in each hemisphere (Hadley, Ferrel, Polar) move heat from the equator towards the poles.',
    ]),
    list('Three types of rainfall', [
      'Convectional: the ground heats up, warm air rises, cools and condenses. Common in the tropics.',
      'Relief: air forced up over mountains. Rain on one side, a dry rain shadow on the other.',
      'Frontal: warm air rises over cold air where air masses meet.',
    ]),
    list('Climate change', [
      'Natural causes: changes in the Earth\'s orbit, volcanic eruptions, solar output.',
      'Human causes: burning fossil fuels, deforestation, farming (methane), landfill.',
      'Effects: rising sea levels, more extreme weather, droughts, melting ice, species migration.',
      'Mitigation reduces the causes (renewables, reforestation, carbon capture). Adaptation copes with the effects (sea walls, drought-resistant crops).',
    ]),
    table(
      ['Biome', 'Climate', 'Adaptations'],
      [
        ['Tropical rainforest', 'Hot and wet all year', 'Buttress roots, drip-tip leaves; layered canopy'],
        ['Hot desert', 'Very hot days, cold nights, under 250 mm rain a year', 'Cacti store water; camels; nocturnal animals'],
        ['Tundra', 'Very cold, short summers', 'Small plants, thick fur, migration'],
        ['Savanna', 'Hot, with wet and dry seasons', 'Drought-resistant grasses, baobab trees'],
      ],
    ),
    p('An ecosystem is a community of living things interacting with their non-living environment. Changing one part, such as cutting trees, affects everything else through food webs and nutrient cycles.'),
  ]),

  section('Population and settlement', [
    p('Population geography looks at how many people there are, where they live and why they move.'),
    formulas([
      ['Natural increase = birth rate − death rate', 'Usually per 1000 people per year'],
      ['Dependency ratio = (under 15 + over 64) ÷ (15 to 64) × 100', 'Higher = more pressure on workers'],
      ['Population density = population ÷ area', 'People per km²'],
    ]),
    list('The demographic transition model', [
      'Stage 1: high birth and death rates, low growth.',
      'Stage 2: death rate falls (better healthcare, food, water), so the population grows fast.',
      'Stage 3: birth rate falls (contraception, education for women, urbanisation).',
      'Stage 4: both low, stable population.',
      'Stage 5: birth rate falls below death rate, population shrinks and ages (e.g. Japan).',
    ]),
    p('Population pyramids: a wide base means a young, fast-growing population. A narrow base and wide top means an ageing population.'),
    list('Migration', [
      'Push factors drive people away: war, poverty, unemployment, natural disasters.',
      'Pull factors attract them: jobs, safety, education, family.',
      'Voluntary vs forced migration. Refugees flee danger and are protected by international law.',
      'The UAE has one of the highest proportions of migrants in the world: over 85% of residents are expatriates.',
    ]),
    list('Settlement and cities', [
      'Site factors: water supply, defence, flat land, trade routes. Dubai grew around the Creek, a natural harbour.',
      'Urbanisation: more people living in towns. Fastest in poorer countries today.',
      'The Burgess model: CBD in the middle, then rings of factories and older housing, then newer suburbs further out.',
      'CBDs have the tallest buildings because land is most expensive there.',
      'Informal settlements grow when migrants arrive faster than housing can be built.',
      'Counter-urbanisation: people moving from cities out to the countryside.',
    ]),
    p('Sustainable cities use public transport, green spaces, renewable energy, recycling and affordable housing. Masdar City in Abu Dhabi is a well-known attempt.'),
  ]),

  section('Development, trade and aid', [
    p('Development means improving people\'s quality of life. It is about more than money.'),
    table(
      ['Indicator', 'What it measures', 'Limitation'],
      [
        ['GDP per capita', 'Average wealth per person', 'An average, so it hides inequality'],
        ['HDI', 'Life expectancy + education + income (0 to 1)', 'Still misses freedom and happiness'],
        ['Life expectancy', 'Health', 'One factor only'],
        ['Literacy rate', 'Education', 'Says nothing about quality'],
        ['Infant mortality', 'Healthcare', 'One factor only'],
      ],
    ),
    list('Why the development gap exists', [
      'Physical: landlocked countries, natural hazards, poor climate for farming, disease.',
      'Economic: debt, relying on a few low-value exports, unfair trade.',
      'Historical: colonialism took resources and drew artificial borders.',
      'Political: conflict and corruption.',
    ]),
    list('Trade', [
      'Countries exporting raw materials earn less than those exporting manufactured goods.',
      'Fair trade guarantees farmers a minimum price and extra money for community projects.',
      'Transnational corporations (TNCs) bring jobs and investment but may pay low wages and send profits abroad.',
    ]),
    table(
      ['Type of aid', 'Good', 'Bad'],
      [
        ['Short-term (emergency)', 'Saves lives after disasters', 'Does not fix underlying problems'],
        ['Long-term (development)', 'Builds schools, wells, skills', 'Takes time; can create dependency'],
        ['Tied aid', 'Helps donor and receiver', 'Must be spent on donor\'s goods'],
        ['NGO / charity', 'Often local and targeted', 'Smaller scale'],
      ],
    ),
    list('Economic sectors', [
      'Primary: raw materials (farming, fishing, mining).',
      'Secondary: manufacturing.',
      'Tertiary: services (retail, tourism, healthcare).',
      'Quaternary: research and information technology.',
      'As countries develop, jobs move from primary to tertiary. The UAE has moved from pearling and oil towards tourism, finance and logistics.',
    ]),
    p('In the circular flow of income, households supply labour to firms and get wages; they spend the wages on goods from firms. Governments take taxes and spend them; banks hold savings and lend them out.'),
  ]),

  section('Fieldwork and investigating', [
    p('Criterion B means planning a geographical investigation: a question, a hypothesis, methods and sources.'),
    list('The enquiry process', [
      'Ask a question that links to a theory, e.g. "How does land use change with distance from Dubai Marina\'s centre?"',
      'Write a testable hypothesis.',
      'Choose methods and sampling.',
      'Collect primary data and find secondary data.',
      'Present, analyse, conclude and evaluate.',
    ]),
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
    p('Criterion D questions ask you to interpret data, evaluate sources and arguments, and consider different perspectives.'),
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
    list('Stakeholders and perspectives', [
      'Identify the different groups affected: residents, businesses, government, environmental groups, tourists.',
      'Explain what each wants and why they might disagree.',
      'A balanced answer weighs these up before reaching a judgement.',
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
