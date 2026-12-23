import { bank } from './make'

// Third geography set: fills out the topics that used to share a unit, so each
// one has enough questions for a quiz of its own.
const { q, list } = bank('geography', 'geo4')

/* ---------- Plate tectonics ---------- */
q('A', 'Plate tectonics', 'Why does oceanic crust sink beneath continental crust?',
  ['It is denser', 'It is thicker', 'It is older than the mantle', 'It moves faster'],
  'Oceanic crust is thin but dense. Continental crust is thicker but less dense, so it stays on top.')
q('A', 'Plate tectonics', 'Which is evidence that South America and Africa were once joined?',
  ['The same land fossils are found in both', 'Both have rainforests today', 'Both lie on the equator', 'Both have rivers that reach the Atlantic'],
  'Mesosaurus fossils are found in both continents. It could not have swum across an ocean, so the land must have been joined.')
q('A', 'Plate tectonics', 'Hawaii has volcanoes but is thousands of kilometres from a plate boundary. Why?',
  ['It sits above a hot spot in the mantle', 'It lies on a conservative boundary', 'Sea water heats the crust there', 'Two continental plates collide below it'],
  'A plume of extra-hot rock melts the plate above it. As the plate moves, it leaves a chain of islands.')
q('A', 'Plate boundaries', 'Why do collision boundaries form fold mountains instead of volcanoes?',
  ['Neither plate sinks, so little magma reaches the surface', 'The plates are moving apart', 'The rock there is too cold and thick to melt or bend at all', 'Oceanic crust melts and cools at once'],
  'Two continental plates have similar densities, so they crumple upwards. The Himalayas are still rising.')
q('A', 'Plate boundaries', 'Rock on the sea floor gets older as you move…',
  ['away from a mid-ocean ridge', 'towards a mid-ocean ridge', 'from north to south', 'from deep water into shallow water'],
  'New crust forms at the ridge and is pushed outwards. This is called sea-floor spreading.')

/* ---------- Earthquakes and volcanoes ---------- */
q('A', 'Earthquakes', 'A magnitude 7 earthquake compared with a magnitude 6 earthquake releases about…',
  ['32 times more energy', 'twice as much energy', '10 times less energy', '100 times more energy'],
  'Each step on the scale means 10 times more shaking and about 32 times more energy.')
q('A', 'Earthquakes', 'Which is a secondary effect of an earthquake?',
  ['Fires from broken gas pipes', 'Buildings collapsing', 'Roads cracking', 'People hurt by falling bricks'],
  'Primary effects come straight from the shaking. Secondary effects are caused by the primary ones.')
q('A', 'Earthquakes', 'Two earthquakes have the same magnitude. Which would you expect to do more damage?',
  ['One with a shallow focus', 'One with a deep focus', 'One far out at sea with a deep focus', 'One in an empty desert'],
  'Seismic waves lose energy as they travel, so a shallow focus shakes the surface harder.')
q('A', 'Volcanoes', 'What is a pyroclastic flow?',
  ['A fast cloud of hot gas, ash and rock', 'A slow river of runny lava', 'A mudflow made by melting snow', 'A crack that opens before an eruption'],
  'Pyroclastic flows can travel faster than 100 km/h at several hundred degrees, so they are often the deadliest part of an eruption.')
q('A', 'Volcanoes', 'Shield volcanoes are wide and gently sloping because their lava is…',
  ['thin and runny, so it flows far', 'thick and sticky, so it piles up', 'full of trapped gas', 'cooled quickly by glaciers'],
  'Runny lava spreads out before it sets. Mauna Loa in Hawaii is an example.')

/* ---------- Tropical storms ---------- */
q('A', 'Tropical storms', 'What is a storm surge?',
  ['Sea level pushed up by wind and low pressure', 'A sudden increase in rainfall near the coast', 'The calm area in the centre', 'A series of lightning strikes'],
  'A surge can flood low coasts several metres deep and often causes most of the deaths.')
q('A', 'Tropical storms', 'Why do tropical storms not form exactly on the equator?',
  ['The spin of the Earth has too little effect there', 'The sea is too cold there', 'There is no wind there', 'The air there holds too little water vapour to form cloud'],
  'The Coriolis effect makes storms rotate. It is zero at the equator and stronger away from it.')
q('A', 'Tropical storms', 'What are conditions like in the eye of a tropical storm?',
  ['Calm, with little cloud', 'The strongest winds', 'The heaviest rain', 'Freezing temperatures and snow'],
  'Air sinks in the eye, so it is calm. The strongest winds are in the eyewall around it.')
q('A', 'Tropical storms', 'Hurricanes, typhoons and cyclones differ mainly in…',
  ['where in the world they form', 'how strong they are', 'whether they bring rain or only wind', 'the direction of the tides'],
  'They are the same type of storm with different regional names.')
q('A', 'Tropical storms', 'How do mangroves reduce the harm from a tropical storm?',
  ['Their roots slow the waves and the surge', 'They stop strong winds from forming over the sea', 'They cool the sea below 26.5 °C', 'They warn people that a storm is coming'],
  'Mangroves are a natural barrier. Many countries replant them as a cheap form of protection.')

/* ---------- Living with hazards ---------- */
q('A', 'Hazard management', 'An app that sends earthquake alerts to phones is an example of…',
  ['preparation', 'prediction of the exact day', 'hard engineering', 'long-term aid'],
  'Earthquakes cannot be predicted, but an alert can give a few seconds of warning once one has started.')
q('A', 'Hazard management', 'Which response happens first after a disaster?',
  ['Search and rescue', 'Rebuilding schools', 'Changing building laws', 'Restarting tourism'],
  'Immediate responses save lives. Long-term responses rebuild and reduce future risk.')
q('A', 'Hazard risk', 'A strong earthquake in an area where nobody lives is…',
  ['a natural event but not a hazard', 'a hazard and a disaster', 'impossible', 'always a high risk, wherever it is'],
  'It becomes a hazard only when it threatens people or property.')

/* ---------- Rivers ---------- */
q('A', 'Rivers', 'In which order does a river drop its load as it slows down?',
  ['Boulders, then sand, then mud', 'Mud, then sand, then boulders', 'Everything at the same time', 'Sand, then boulders, then mud'],
  'Heavy material needs the most energy to move, so it is dropped first.')
q('A', 'Rivers', 'How is discharge calculated?',
  ['Cross-sectional area × velocity', 'Width ÷ depth', 'Velocity ÷ depth', 'Length of the river × its gradient'],
  'Discharge is measured in cubic metres per second (cumecs).')
q('A', 'Rivers', 'What is attrition?',
  ['Rocks hitting each other and getting smaller', 'Water forcing air into cracks in the river bank', 'Rocks dissolving in water', 'Rocks scraping the river bed'],
  'Attrition makes the load smaller and rounder downstream. Scraping the bed is abrasion.')

/* ---------- Flooding ---------- */
q('A', 'Flooding', 'What is lag time on a storm hydrograph?',
  ['The gap between peak rainfall and peak discharge', 'The total length of the storm', 'The time between two floods', 'The time the water takes to flow from the source to the sea'],
  'A short lag time means water is reaching the river quickly, so the flood risk is higher.')
q('A', 'Flooding', 'Which change in a drainage basin would make the lag time longer?',
  ['Planting trees on the slopes', 'Building car parks', 'Adding more storm drains', 'Clearing a forest for farming'],
  'Trees catch rain on their leaves and take up water, so less of it reaches the river quickly.')
q('A', 'Flooding', 'Why can straightening a river cause problems elsewhere?',
  ['Water reaches places downstream faster', 'The river dries up near its source', 'Rainfall increases in towns further away', 'The river starts to flow uphill'],
  'The flood is moved, not removed. Towns downstream may flood more often.')
q('A', 'Flooding', 'Floodplain zoning means…',
  ['only allowing low-value land uses near the river', 'building higher walls around every house', 'moving the river to a new valley', 'draining lakes and reservoirs before the wet season'],
  'Parks and playing fields can flood with little damage. Homes are built on higher ground.')
q('A', 'Flooding', 'Why did very heavy rain in Dubai in April 2024 cause such bad floods?',
  ['Hard ground and drains not built for so much water', 'A dam burst above the city', 'Melting snow filled the rivers', 'High tides covered the desert and blocked the roads'],
  'Dry ground and concrete let little water soak in, and a desert city has less drainage than a rainy one.')

/* ---------- Coasts ---------- */
q('A', 'Coasts', 'Which statement describes a destructive wave?',
  ['Its backwash is stronger than its swash', 'Its swash is stronger than its backwash', 'It is low and arrives slowly', 'It builds up the beach'],
  'Strong backwash drags sand away. Constructive waves do the opposite.')
q('A', 'Coastal management', 'Which is the best argument for managed retreat?',
  ['It is cheap and creates new salt marsh', 'It protects every home and business on the coast', 'It stops all erosion for good', 'It makes more land for building'],
  'Low-value land is allowed to flood. The salt marsh then absorbs wave energy, but some people lose land.')
q('A', 'Coastal management', 'Why must beach nourishment be repeated every few years?',
  ['Waves carry the new sand away', 'The new sand turns into hard rock', 'Tourists remove the sand', 'It makes the waves stronger'],
  'It looks natural and helps tourism, but it does not stop longshore drift.')

/* ---------- Glaciers ---------- */
q('A', 'Glaciation', 'What is plucking?',
  ['Ice freezing onto rock and pulling pieces away', 'Rocks stuck in the ice scraping the valley floor', 'Meltwater dropping sand', 'Snow being squashed into ice'],
  'Plucking leaves jagged rock. Abrasion leaves it smooth, sometimes with scratches called striations.')
q('A', 'Glaciation', 'A sharp ridge between two corries is called…',
  ['an arête', 'a drumlin', 'a moraine', 'a tarn'],
  'If three or more corries form back to back, they leave a pyramidal peak such as the Matterhorn.')
q('A', 'Glaciation', 'What are ridges of rock dropped by a glacier called?',
  ['Moraines', 'Corries', 'Spits', 'Gorges'],
  'Terminal moraine marks the furthest point the ice reached.')
q('A', 'Glaciation', 'A glacier retreats when…',
  ['it melts faster than new snow is added', 'the ice slides backwards up the valley', 'more snow falls than melts', 'the valley floor rises'],
  'The ice still flows downhill. The front moves back because melting is winning.')
q('A', 'Glaciation', 'Why are shrinking Himalayan glaciers a worry for people far away?',
  ['Many large rivers are fed by the melting ice', 'They make earthquakes more likely', 'They create cold winds that damage crops in cities', 'They cover farmland with snow'],
  'Rivers such as the Indus and Ganges depend partly on snow and ice, especially in the dry season.')

/* ---------- Weather and climate ---------- */
q('A', 'Rainfall', 'Which type of rainfall is caused by the Sun heating the ground?',
  ['Convectional', 'Relief', 'Frontal', 'Acid'],
  'Warm air rises quickly, cools and condenses, often giving heavy afternoon storms in the tropics.')

/* ---------- Climate change ---------- */
q('A', 'Climate change', 'Building sea walls to cope with rising seas is an example of…',
  ['adaptation', 'mitigation', 'pollution', 'natural variation'],
  'Adaptation deals with the effects. Mitigation reduces the cause.')
q('A', 'Climate change', 'Which is an example of mitigation?',
  ['Replacing coal power with wind farms', 'Growing crops that survive drought', 'Moving homes away from the coast', 'Opening cool rooms for people in a heatwave'],
  'Mitigation cuts greenhouse gases or removes them from the air.')
q('A', 'Climate change', 'How do ice cores help scientists study past climate?',
  ['Trapped air bubbles show old CO₂ levels', 'They show where volcanoes are about to erupt', 'They measure sea level each day', 'They contain ancient thermometers'],
  'Each layer is one year of snow. The bubbles are samples of the air at that time.')
q('A', 'Climate change', 'Which human activity is a major source of methane?',
  ['Cattle farming', 'Flying planes', 'Making cement', 'Driving petrol cars'],
  'Cattle, rice fields and landfill all release methane, which traps more heat than CO₂ for the same mass.')
q('A', 'Climate change', 'What did countries agree to in the Paris Agreement of 2015?',
  ['Keep warming well below 2 °C', 'Stop using all fossil fuels by 2020', 'Ban air travel within Europe', 'Close every nuclear power station'],
  'They also agreed to aim for 1.5 °C. Each country sets its own targets, which is a common criticism.')

/* ---------- Ecosystems and biomes ---------- */
q('A', 'Ecosystems', 'Which is an abiotic part of an ecosystem?',
  ['Sunlight', 'Fungi', 'Grass', 'Insects'],
  'Abiotic means non-living: light, water, temperature, soil minerals.')
q('A', 'Ecosystems', 'How do drip-tip leaves help rainforest plants?',
  ['Heavy rain runs off, so mould does not grow', 'They store water for dry months', 'They stop animals from climbing up to eat the leaves', 'They catch more insects'],
  'Always give the feature and how it helps.')
q('A', 'Ecosystems', 'What is the largest cause of deforestation in the Amazon?',
  ['Cattle ranching', 'Ecotourism', 'Building cities', 'Collecting medicines'],
  'Most cleared land becomes pasture for cattle. Soy, logging and mining also matter.')
q('A', 'Biomes', 'Savanna is usually found…',
  ['between rainforest and hot desert', 'around the North Pole', 'only on islands', 'on the slopes of the highest mountains'],
  'It has a wet and a dry season, so there is enough rain for grass and scattered trees.')

/* ---------- Migration ---------- */
q('A', 'Migration', 'What are remittances?',
  ['Money that migrants send home', 'Taxes on people who move abroad', 'Fees paid for a visa', 'Loans given to refugees'],
  'For some countries, remittances bring in more money than aid.')
q('A', 'Migration', 'Someone forced from home who stays inside their own country is…',
  ['an internally displaced person', 'a refugee', 'an asylum seeker', 'an economic migrant'],
  'A refugee has crossed an international border.')
q('A', 'Migration', 'What is meant by brain drain?',
  ['Skilled people leaving a country', 'Students failing their exams', 'Older people retiring early', 'Workers moving to the countryside'],
  'A country loses the doctors or engineers it paid to train, though they may send money back.')
q('A', 'Migration', 'In Lee\'s model of migration, which is an obstacle between two places?',
  ['The cost of a visa', 'A better school', 'A war at home', 'Higher wages'],
  'Obstacles such as cost, distance and border rules can stop people moving even if push and pull factors are strong.')
q('A', 'Migration', 'Which is a benefit for the country that receives migrants?',
  ['They fill jobs and pay taxes', 'It loses young workers', 'It receives fewer goods', 'Its population gets older on average'],
  'Many migrants are of working age, which can help a country with an ageing population.')

/* ---------- Trade, aid and globalisation ---------- */
q('A', 'Trade', 'A country imports goods worth more than it exports. It has…',
  ['a trade deficit', 'a trade surplus', 'a trade bloc', 'a tariff'],
  'More exports than imports would be a surplus.')
q('A', 'Trade', 'Why might a government put a tariff on imported steel?',
  ['To protect its own steel makers', 'To make steel cheaper for builders', 'To increase the amount imported', 'To help foreign companies'],
  'A tariff makes imports dearer, so people buy local products. The downside is higher prices.')
q('A', 'Trade', 'Why do countries that export only cocoa beans often stay poor?',
  ['Most value is added when it is made into chocolate', 'Cocoa cannot be sold abroad', 'Cocoa prices never change', 'Rich countries refuse to buy raw materials from them'],
  'Raw materials sell for little and prices go up and down. Processing them at home earns more.')
q('A', 'Globalisation', 'Which invention made it much cheaper to move goods around the world?',
  ['The shipping container', 'The satellite phone', 'The electric car', 'The solar panel'],
  'Containers move from ship to truck without being unpacked, which cut time and cost.')

/* ---------- Jobs, industry and tourism ---------- */
q('A', 'Economic sectors', 'Designing software belongs to which sector?',
  ['Quaternary', 'Primary', 'Secondary', 'None of them'],
  'Quaternary jobs are based on knowledge and research.')
q('A', 'Economic sectors', 'As a country develops, the share of people working in farming usually…',
  ['falls', 'rises', 'stays the same', 'doubles'],
  'Machines replace farm workers, and people move into factories and then services.')
q('A', 'Economic sectors', 'What is the multiplier effect?',
  ['New jobs lead to more spending and more jobs', 'Prices rise every year', 'A company opens offices in many different countries', 'Workers do several jobs at once'],
  'Workers spend their wages locally, so other businesses grow too. It can also work in reverse.')
q('A', 'Tourism', 'Which is an environmental cost of tourism?',
  ['Coral reefs damaged by divers and boats', 'More jobs in hotels', 'New airports and roads paid for by visitors', 'Traditional dances kept alive'],
  'Tourism can also pay for conservation, so good answers give both sides.')
q('A', 'Tourism', 'Why is it risky for a country to rely mainly on tourism?',
  ['Visitors can stop coming very suddenly', 'Tourists never spend money', 'Hotels are not allowed to employ local people', 'It uses up all the farmland'],
  'War, disease or a natural disaster can end tourism overnight, as in 2020.')

/* ---------- Food, water and energy ---------- */
q('A', 'Water', 'What is a drawback of desalination?',
  ['It uses a lot of energy', 'It only works far from the sea', 'The water cannot be drunk', 'It lowers the sea level'],
  'It also produces very salty waste water, which can harm sea life if it is not spread out.')
q('A', 'Water', 'Economic water scarcity means that…',
  ['water exists but people cannot afford to use it', 'there is no water in the area at all', 'water is too cheap to sell', 'all of the water is used by farms and industry'],
  'Physical scarcity is when there is not enough water, as in much of the Middle East.')
q('A', 'Water', 'Which activity uses the most fresh water worldwide?',
  ['Farming', 'Washing at home', 'Making electricity', 'Drinking'],
  'About 70% goes to farming. Drip irrigation is one way to waste less.')
q('A', 'Energy', 'Which is a disadvantage of solar power?',
  ['It gives no electricity at night', 'It produces a lot of carbon dioxide', 'It needs uranium', 'It floods river valleys'],
  'Batteries and other sources are needed for the hours without sunlight.')

export const GEOGRAPHY_BANK_3 = list
