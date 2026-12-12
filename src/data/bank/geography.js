import { bank } from './make'

const { q, list } = bank('geography', 'geo2')

/* ---------- A: Tectonics and hazards ---------- */
q('A', 'Plate tectonics', 'What drives the movement of tectonic plates?',
  ['Convection currents in the mantle and slab pull', 'The Earth’s rotation pulling the plates around', 'Ocean tides dragging the crust towards the Moon', 'Heat from the Sun warming and expanding the crust'],
  'Heat from the core creates convection currents in the mantle. Gravity pulling dense oceanic plates down at subduction zones (slab pull) is also important.')
q('A', 'Plate boundaries', 'At a destructive (convergent) boundary between oceanic and continental plates…',
  ['the denser oceanic plate is subducted, forming volcanoes and trenches', 'the continental plate is subducted, as it is thicker and heavier', 'new crust is created as magma rises between the two plates', 'the plates slide past each other, causing earthquakes but no volcanoes'],
  'The oceanic plate sinks and melts. Rising magma forms explosive volcanoes, as in the Andes.')
q('A', 'Plate boundaries', 'Iceland has volcanoes because it lies on…',
  ['a constructive boundary where plates move apart', 'a conservative boundary', 'the middle of a plate far from boundaries', 'a collision zone between continents'],
  'Iceland sits on the Mid-Atlantic Ridge, where magma rises to fill the gap between separating plates. Its eruptions are usually less explosive.')
q('A', 'Plate boundaries', 'Why are there no volcanoes along the San Andreas Fault?',
  ['It is a conservative boundary, where plates slide past and no magma rises', 'It is a constructive boundary, but the magma cools before reaching the surface', 'The crust in California is too thick for magma to break through', 'It is in the middle of a plate, far from where magma is produced'],
  'At conservative boundaries crust is neither created nor destroyed, so there are earthquakes but no volcanoes.')
q('A', 'Volcanoes', 'Why are composite volcanoes more explosive than shield volcanoes?',
  ['Their magma is thick and sticky (high silica), trapping gas', 'Their magma is runny (low silica), so it flows out quickly', 'They form over hotspots, where magma rises faster', 'They are much taller, so the magma falls further'],
  'Viscous, silica-rich magma traps gas until pressure builds and it erupts violently. Shield volcanoes have runny basaltic lava.')
q('A', 'Earthquakes', 'The point on the Earth\'s surface directly above where an earthquake starts is the…',
  ['epicentre', 'focus', 'fault line', 'magnitude'],
  'The focus (hypocentre) is underground where the rock fractures. The epicentre is directly above it.')
q('A', 'Hazard risk', 'Why do earthquakes of similar magnitude often cause more deaths in lower-income countries?',
  ['Buildings are less often earthquake-resistant and emergency services have fewer resources', 'The ground shakes for longer in lower-income countries because the rock is softer', 'Earthquakes of the same magnitude release more energy near the equator', 'People in lower-income countries live closer to plate boundaries than anyone else'],
  'Vulnerability, not just the hazard, decides the impact. Compare Haiti in 2010 (about 220 000 deaths) with Chile in 2010 (about 500 deaths), despite Chile\'s earthquake being stronger.')
q('A', 'Hazard management', 'Which strategy reduces the impact of earthquakes?',
  ['Building with cross-bracing and shock absorbers, and running drills', 'Predicting the exact time and place of each earthquake in advance', 'Pumping water into faults to stop the plates from moving at all', 'Building taller concrete towers so people can shelter above the ground'],
  'Earthquakes cannot be predicted exactly. Preparation, land-use planning and building design save lives.')
q('A', 'Tsunamis', 'How are most tsunamis formed?',
  ['An undersea earthquake suddenly displaces a large volume of water', 'Strong winds blow across the ocean for days and pile up the water', 'An unusually high tide combines with a storm surge near the coast', 'Large icebergs break off glaciers and fall into the ocean'],
  'Vertical movement of the sea floor pushes water up. Waves travel fast across the ocean and grow taller in shallow coastal water.')
q('A', 'Tropical storms', 'Tropical storms form over oceans where sea temperatures are at least…',
  ['26.5 °C', '10 °C', '0 °C', '40 °C'],
  'Warm water provides heat and moisture. The storms weaken over land or cold water because they lose this energy source.')

/* ---------- A: Physical landscapes ---------- */
q('A', 'Rivers', 'Which process erodes a river channel by rocks being thrown against the bed and banks?',
  ['Abrasion', 'Solution', 'Attrition', 'Traction'],
  'Abrasion wears away the bed and banks. Attrition is rocks hitting each other and becoming smaller and rounder. Solution is chemical. Traction is a transport process.')
q('A', 'Rivers', 'Why do meanders migrate across a floodplain over time?',
  ['Erosion on the outer bend and deposition on the inner bend', 'Deposition on the outer bend and erosion on the inner bend', 'Erosion on both banks as the river gets wider downstream', 'Deposition on both banks as the river slows near the sea'],
  'Water is fastest and deepest on the outside of a bend, forming river cliffs. It is slower on the inside, where slip-off slopes form.')
q('A', 'Rivers', 'An oxbow lake forms when…',
  ['a meander neck is cut through in a flood and the old bend is sealed off', 'a glacier melts and leaves water trapped in a hollow it has carved', 'a waterfall collapses and the plunge pool is cut off from the river', 'the sea floods a river valley at high tide and leaves water behind'],
  'Erosion narrows the neck of the meander until the river breaks through. Deposition then seals off the old channel.')
q('A', 'Rivers', 'A waterfall retreats upstream over time because…',
  ['softer rock beneath the hard cap is undercut and the overhang collapses', 'the hard rock on top is worn away faster than the soft rock below', 'deposition builds up the plunge pool until it overflows upstream', 'the river deposits more sediment, which pushes the lip backwards'],
  'Hydraulic action and abrasion erode soft rock, creating a plunge pool and overhang. This leaves a gorge as the waterfall retreats.')
q('A', 'Flooding', 'Which factor increases the risk of river flooding?',
  ['Urbanisation, which replaces soil with impermeable surfaces', 'Afforestation, which increases interception by trees', 'Wetland restoration, which stores water upstream', 'Permeable rock, which lets water soak into the ground'],
  'Concrete and tarmac increase surface run-off and drains carry water to rivers quickly, raising the flood peak.')
q('A', 'Coasts', 'Longshore drift moves sediment along a beach because…',
  ['waves approach at an angle, but backwash returns straight down the beach', 'tides move sand along the beach twice a day as they rise and fall', 'wind blows dry sand along the beach above the high-tide line', 'rivers deposit sediment that waves then spread out evenly along the coast'],
  'Swash carries sediment up the beach at the angle of the prevailing wind. Backwash pulls it straight back down under gravity, creating a zig-zag movement.')
q('A', 'Coasts', 'Which sequence shows the erosion of a headland?',
  ['Crack, cave, arch, stack, stump', 'Stack, arch, cave, crack, stump', 'Cave, stump, crack, arch, stack', 'Arch, crack, stack, cave, stump'],
  'Waves exploit weaknesses to form caves. Caves on both sides meet to form an arch, which collapses to leave a stack that erodes into a stump.')
q('A', 'Coasts', 'A spit forms where…',
  ['longshore drift carries on past a bend in the coast, depositing into the sea', 'waves erode the sides of a headland and leave a ridge of rock behind', 'a river deposits sediment at its mouth faster than the sea can remove it', 'two beaches on either side of a bay are joined by a bar of sediment'],
  'Spurn Head in England is an example. Its end often curves because of changing wind and wave directions.')
q('A', 'Coastal management', 'Which is an example of soft engineering on a coast?',
  ['Beach nourishment (adding sand to the beach)', 'A concrete sea wall with a curved top', 'Rock armour placed at the foot of a cliff', 'Groynes built at right angles to the beach'],
  'Soft engineering works with natural processes and is usually cheaper and less damaging, but it may need repeating.')
q('A', 'Glaciation', 'A corrie is formed by…',
  ['plucking and abrasion in a hollow where snow builds up into ice', 'a river cutting down into a mountainside over thousands of years', 'freeze-thaw weathering on a ridge where two glaciers meet', 'deposition of moraine at the snout of a retreating glacier'],
  'Ice rotates in the hollow, deepening it. When the ice melts a tarn (small lake) often remains.')
q('A', 'Glaciation', 'Glacial valleys are U-shaped because…',
  ['glaciers erode the whole valley floor and sides', 'rivers cut down deeply after the ice has melted', 'glaciers deposit material evenly across the floor', 'meltwater widens the valley as the ice retreats'],
  'River valleys are V-shaped. A glacier fills and widens the valley, leaving a flat floor and steep sides.')

/* ---------- A: Weather, climate and ecosystems ---------- */
q('A', 'Global circulation', 'Why do tropical rainforests receive heavy rainfall?',
  ['Intense heating at the equator makes air rise, cool and condense', 'Air sinks at the equator, bringing moisture down from above', 'Cold ocean currents cool the air along the coastline', 'High pressure all year draws moist air in from the sea'],
  'Rising air creates a low-pressure belt with convectional rainfall almost every afternoon.')
q('A', 'Global circulation', 'Most of the world\'s hot deserts are found around 30° north and south because…',
  ['air sinks there, creating high pressure and very little rain', 'air rises there, losing its moisture before it arrives', 'they are far from the sea, so winds carry no moisture', 'they are at high altitude, where the air is too thin'],
  'Air that rose at the equator descends around 30°. Sinking air warms and cannot form clouds.')
q('A', 'Rainfall', 'Relief rainfall happens when…',
  ['moist air is forced to rise over mountains, cools and condenses', 'the ground heats up and warm air rises quickly on a hot afternoon', 'warm air is forced to rise over a mass of colder, denser air', 'air sinks over the sea and picks up moisture as it warms up'],
  'The far side of the mountain is in a rain shadow and is much drier.')
q('A', 'Climate', 'Why do coastal areas have a smaller annual temperature range than inland areas at the same latitude?',
  ['The sea heats up and cools down more slowly than land', 'Coastal areas receive more hours of sunshine each year', 'Inland areas are always at a higher altitude than coasts', 'Salt in coastal air traps heat close to the ground'],
  'Water\'s high specific heat capacity moderates temperatures, giving milder winters and cooler summers.')
q('A', 'Climate change', 'Which is natural evidence of past climate change?',
  ['Ice cores containing trapped air bubbles', 'Weather station records from the last 50 years', 'Satellite images of present-day ice sheets', 'Population records showing where people lived'],
  'Air bubbles in ice cores show past CO2 levels and temperatures going back about 800 000 years. Tree rings and pollen records are other sources.')
q('A', 'Climate change', 'Melting sea ice speeds up global warming because…',
  ['dark ocean absorbs more solar radiation than reflective ice', 'melting ice releases carbon dioxide trapped inside it', 'melting ice gives off heat into the air above it', 'the ice no longer blocks warm winds from the south'],
  'This is a positive feedback loop: less ice means less reflection (lower albedo), more warming and even more melting.')
q('A', 'Ecosystems', 'Why are tropical rainforest soils often low in nutrients?',
  ['Heavy rain leaches nutrients, and plants absorb them quickly', 'There is very little leaf fall, so few nutrients reach the soil', 'Decomposition is very slow because of the dense shade', 'The soil is too thin to hold nutrients for long'],
  'Most nutrients are stored in the vegetation, not the soil. When forest is cleared, the soil quickly becomes infertile.')
q('A', 'Ecosystems', 'Cacti survive in hot deserts partly because they have…',
  ['thick waxy stems that store water and spines that reduce water loss', 'large thin leaves that catch as much rain as possible when it falls', 'shallow roots that only grow near rivers and other permanent water', 'dark green stems that absorb heat and keep the plant warm at night'],
  'Spines are modified leaves with a small surface area. Many cacti also have deep or wide-spreading roots.')
q('A', 'Biomes', 'Which biome has the highest biodiversity?',
  ['Tropical rainforest', 'Tundra', 'Hot desert', 'Taiga (boreal forest)'],
  'Constant warmth and rainfall support huge numbers of species. Rainforests cover about 6% of land but hold over half of land species.')

/* ---------- A: Human geography ---------- */
q('A', 'Population', 'A country in stage 2 of the Demographic Transition Model has…',
  ['a high birth rate and a falling death rate, so population grows rapidly', 'low birth and death rates, so the population stays fairly stable', 'a death rate higher than the birth rate, so the population falls', 'a falling birth rate and a low death rate, so growth slows down'],
  'Better healthcare and food reduce death rates before birth rates fall, so the population grows quickly.')
q('A', 'Population', 'A population pyramid with a wide base and narrow top suggests…',
  ['a high birth rate and low life expectancy', 'a low birth rate and high life expectancy', 'an ageing population with few young people', 'a large number of working-age migrants'],
  'This shape is typical of lower-income countries. A pyramid that is wider near the top suggests an ageing population, like Japan.')
q('A', 'Population', 'Which is a challenge of an ageing population?',
  ['Higher pension and healthcare costs paid by a smaller working population', 'Too many new schools are needed to cope with the rising number of children', 'A shortage of elderly people to look after young children in families', 'Rapid population growth that puts pressure on housing and jobs'],
  'The dependency ratio rises. Responses include raising the retirement age and encouraging immigration.')
q('A', 'Migration', 'Which is an example of a "pull" factor in migration?',
  ['Better job opportunities in the destination country', 'War or conflict in the migrant’s home country', 'Drought and crop failure in the home region', 'A lack of healthcare in the migrant’s home town'],
  'Pull factors attract people to a place. Push factors drive them away from where they live.')
q('A', 'Urbanisation', 'Why do informal settlements (slums) develop in rapidly growing cities?',
  ['Migrants arrive faster than affordable housing and services can be built', 'Governments build them deliberately to house workers near factories', 'Most people prefer living without services because it costs less', 'Cities have too few people to pay for proper housing and services'],
  'Rapid rural-to-urban migration leads people to build homes on unused land, often without water, sanitation or legal rights.')
q('A', 'Urbanisation', 'A megacity is a city with a population of more than…',
  ['10 million', '1 million', '5 million', '100 million'],
  'Examples include Tokyo, Delhi, Lagos and São Paulo. Most new megacities are in lower- and middle-income countries.')
q('A', 'Development', 'Why is GNI per capita alone a limited measure of development?',
  ['It is an average that hides inequality and ignores health and education', 'It is impossible to calculate accurately for any country in the world', 'It measures only the population of a country, not its wealth', 'It changes so quickly that it cannot be compared between years'],
  'The Human Development Index (HDI) combines income with life expectancy and education to give a broader picture.')
q('A', 'Development', 'Which is an example of top-down development?',
  ['A large government-funded dam project', 'A village water pump built by local people', 'A community savings group', 'A local farming cooperative'],
  'Top-down projects are planned by governments or large organisations. Bottom-up projects involve local communities and use appropriate technology.')
q('A', 'Globalisation', 'Why do transnational corporations (TNCs) often locate factories in lower-income countries?',
  ['Lower labour costs and sometimes fewer regulations', 'Higher wages that attract more skilled workers', 'Stricter environmental laws that protect workers', 'Smaller markets with less competition from rivals'],
  'TNCs bring jobs and investment, but critics point to low wages, poor conditions and profits flowing back to richer countries.')
q('A', 'Resources', 'Which is a cause of water insecurity?',
  ['Over-abstraction of groundwater', 'Planting trees', 'Building reservoirs', 'Low population growth'],
  'Taking water faster than it is replaced lowers water tables. Climate change, pollution and population growth add pressure.')
q('A', 'Food', 'Which strategy could increase food security sustainably?',
  ['Drip irrigation that delivers water directly to roots', 'Clearing rainforest to create new farmland each year', 'Adding more fertiliser to the same fields every year', 'Growing a single high-yield crop on all available land'],
  'Drip irrigation reduces water waste. Sustainable approaches maintain yields without damaging resources for the future.')
q('A', 'Energy', 'Why might a country invest in renewable energy even if fossil fuels are cheaper?',
  ['To reduce emissions and rely less on imported fuel', 'Because renewables need no investment once they are built', 'Because fossil fuels will run out within the next ten years', 'Because renewables are always cheaper in every country'],
  'Energy security and climate commitments are major reasons, alongside falling costs of solar and wind power.')
q('A', 'Tourism', 'Ecotourism aims to…',
  ['benefit local communities and protect the environment while attracting visitors', 'attract as many tourists as possible to bring money into the local economy', 'build large resorts so that visitors stay away from fragile natural areas', 'replace farming with tourism jobs that pay more to local people'],
  'Ecotourism limits visitor numbers and keeps profits local, as in parts of Costa Rica.')

/* ---------- D: Thinking critically ---------- */
q('D', 'Data interpretation', 'A climate graph shows high temperatures all year and a dry season from May to October. Which biome is it most likely to be?',
  ['Tropical savanna', 'Tropical rainforest', 'Tundra', 'Temperate deciduous forest'],
  'Savannas have warm temperatures throughout the year with a distinct wet and dry season. Rainforests are wet all year.')
q('D', 'Correlation', 'A scatter graph shows that as GDP per capita increases, birth rate decreases. Which is the most valid conclusion?',
  ['There is a negative correlation, but other factors such as education may explain it', 'Higher GDP directly causes birth rates to fall, as the graph shows a clear trend', 'There is a positive correlation, so richer countries have higher birth rates', 'There is no relationship, because some countries do not fit the pattern'],
  'Correlation does not prove causation. Women\'s education and access to contraception are linked to both.')
q('D', 'Data presentation', 'Which method is best for showing population density across different regions on a map?',
  ['A choropleth map', 'A line graph', 'A pie chart', 'A climate graph'],
  'Choropleth maps shade areas according to values. A limitation is that they suggest density is uniform within each region.')
q('D', 'Data presentation', 'Which graph is best for showing the flow of migrants between countries?',
  ['A flow line map', 'A scatter graph', 'A pie chart', 'A climate graph'],
  'Flow lines show direction, and their width can show the volume of movement.')
q('D', 'Sources', 'A report on a new mine is published by the mining company. What is the main limitation of this source?',
  ['The company may stress the benefits and play down environmental harm', 'It contains numerical data, which is harder to interpret than opinions', 'It was published recently, so the mine has not been running long enough', 'It is written by experts in mining, so it is too technical to be useful'],
  'Always consider who created a source and why. Compare it with reports from independent organisations or local communities.')
q('D', 'Stakeholders', 'A city plans to build a new airport runway. Which group is most likely to oppose it?',
  ['Residents living under the flight path', 'Airlines that would use the new runway', 'Hotels and tourism businesses in the city', 'Construction firms bidding to build it'],
  'Different stakeholders have different priorities. Residents may face noise and pollution, while businesses may gain.')
q('D', 'Perspectives', 'Why might a farmer and a conservationist disagree about clearing forest in the Amazon?',
  ['The farmer may need the land to earn a living, while the conservationist values biodiversity', 'They both want to clear the forest, but disagree about who should own the land afterwards', 'Neither cares about the forest, but they disagree about how the timber should be sold', 'They agree on everything except the size of the area that should be cleared each year'],
  'A good answer recognises both perspectives and their reasons, rather than dismissing one side.')
q('D', 'Evaluating models', 'What is a limitation of the Demographic Transition Model?',
  ['It is based on European experience and may not fit all countries today', 'It shows birth rates but does not include death rates or natural increase', 'It has five stages, which is too many to compare countries easily', 'It only applies to countries with populations of more than 10 million'],
  'Some countries move through the stages faster or are affected by factors such as HIV/AIDS or migration that the model does not include.')
q('D', 'Fieldwork', 'Students measure river velocity using a float. Why should they repeat it three times at each site?',
  ['To reduce the effect of anomalies and calculate a reliable mean', 'To make sure the float reaches the same speed each time', 'To check whether the river is getting faster during the day', 'To find the maximum velocity, which is the most useful value'],
  'Repeats improve reliability. A float can be caught in an eddy or blown by wind.')
q('D', 'Fieldwork', 'Why might a questionnaire about a new shopping centre given only on weekday mornings be biased?',
  ['It would miss people who work on weekdays, such as many working-age adults', 'It would ask too many people, so the results would take too long to analyse', 'People are more likely to answer honestly in the morning than the afternoon', 'Shopping centres are busiest on weekday mornings, so the sample would be too big'],
  'Sampling at different times and places gives a more representative picture.')
q('D', 'Argument', 'Which is the best way to answer "Evaluate the success of a coastal management scheme"?',
  ['Weigh up costs and benefits for different groups, then reach a judgement', 'Describe what the scheme involved and when it was built, in detail', 'List the materials used and explain how each one protects the coast', 'Explain why the scheme was needed and say whether you like it'],
  '"Evaluate" requires weighing strengths and limitations and reaching a supported conclusion.')
q('D', 'Sustainability', 'Which development is the most sustainable?',
  ['A housing project with solar panels, public transport links and green spaces', 'A motorway through a nature reserve that cuts journey times for commuters', 'A new coal power station that provides cheap and reliable electricity', 'A large housing estate on a floodplain close to the city centre'],
  'Sustainable development meets present needs without compromising future generations, balancing social, economic and environmental needs.')
q('D', 'Interpreting maps', 'On an OS map, contour lines that are very close together show…',
  ['steep ground', 'flat ground', 'a river', 'a road'],
  'Contours join points of equal height. Close lines mean height changes quickly over a short distance.')
q('D', 'Interpreting maps', 'A six-figure grid reference is more useful than a four-figure one because it…',
  ['locates a point to within 100 m instead of a whole 1 km square', 'shows the height of the land as well as the location', 'shows the direction of north from the chosen point', 'locates a point to within 10 m instead of 100 m'],
  'Four-figure references identify a 1 km square. Six-figure references divide that square into tenths.')
q('D', 'Climate justice', 'Why do some argue that high-income countries should pay more to tackle climate change?',
  ['They emitted most historical CO2, while poorer countries often suffer the worst impacts', 'They have smaller populations, so the cost per person would be lower for them', 'Climate change only affects high-income countries, so they should pay to fix it', 'Poorer countries emit the most CO2 today, so richer countries must make up for it'],
  'Climate justice considers responsibility and ability to pay. Others argue that fast-growing emitters like China must also act.')
q('D', 'Mitigation and adaptation', 'Which is an example of adaptation to climate change rather than mitigation?',
  ['Building higher flood defences', 'Switching to renewable energy', 'Planting forests to absorb CO2', 'Reducing car use'],
  'Mitigation reduces the causes, such as emissions. Adaptation reduces the impacts of changes that are already happening.')
q('D', 'Urban sustainability', 'Dubai and other hot cities use green roofs and shaded walkways. What problem does this help address?',
  ['The urban heat island effect', 'Earthquakes', 'Coastal erosion', 'Population decline'],
  'Concrete and tarmac absorb heat, making cities warmer than surrounding areas. Vegetation and shade help cool them.')
q('D', 'Data interpretation', 'A hydrograph shows a short lag time and a high peak discharge. Which drainage basin is most likely?',
  ['A small, steep basin with impermeable rock and urban areas', 'A large, flat basin covered mainly by forest', 'A basin with deep, sandy soils and gentle slopes', 'A basin with many lakes and wetlands upstream'],
  'Steep slopes, impermeable surfaces and little vegetation send water to the river quickly.')

export const GEOGRAPHY_BANK = list
