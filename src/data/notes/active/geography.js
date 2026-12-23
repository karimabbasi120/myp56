import { ask, sort, explore } from '../blocks'

export const GEOGRAPHY_ACTIVE = {
  'Plate tectonics': [
    ['Why do the plates move?', ask('Hawaii is a chain of islands, but only the one at the south-east end has erupting volcanoes. What does that show?', 'The hot spot stays roughly still while the Pacific Plate slides over it to the north-west. Each island formed above the hot spot and was then carried away. The ages of the islands tell us how fast the plate moves.')],
    ['Evidence that continents have moved', sort('Which boundary?', ['Destructive', 'Constructive', 'Conservative', 'Collision'], [
      ['A deep ocean trench beside a line of steep volcanoes', 0, 'One plate is sinking beneath the other.'],
      ['A new island of runny lava in the middle of an ocean', 1, 'Magma fills the gap as plates part.'],
      ['Huge earthquakes, but not one volcano, along a crack in the land', 2, 'Plates slide past, so nothing melts.'],
      ['Sea fossils found near the top of a mountain range', 3, 'Old sea floor was squeezed upwards.'],
    ])],
  ],
  'Earthquakes and volcanoes': [
    ['How an earthquake happens', explore('quake', 'How much bigger is one magnitude?')],
    ['How a tsunami forms', ask('A tsunami can pass under a ship in deep ocean without the crew noticing. Why?', 'In deep water the wave may be under a metre high and over 100 km long, so the ship rises very slowly. Near the coast the front slows down, the water behind catches up, and the height grows.')],
    ['How a tsunami forms', sort('Primary or secondary effect?', ['Primary', 'Secondary'], [
      ['A bridge collapses in the shaking', 0, 'The ground movement did it directly.'],
      ['Gas pipes break and fires spread', 1, 'The fire came from the damage.'],
      ['Cholera spreads in a camp two weeks later', 1, 'Caused by dirty water and crowding.'],
      ['The ground cracks open across a road', 0, 'It happened during the earthquake.'],
      ['Hotels close because tourists stay away', 1, 'An economic knock-on effect.'],
    ])],
  ],
  'Tropical storms': [
    ['How one forms', ask('Will climate change bring more tropical storms?', 'Scientists are more confident about strength than number. Warmer seas give storms more energy and warmer air holds more water, so a larger share are expected to be very strong and wetter. Higher sea levels also make storm surges worse.')],
    [null, ask('Bangladesh is still hit by powerful cyclones, but far fewer people die than in 1970. What changed?', 'Early warnings, thousands of shelters, volunteers who spread the message, and stronger embankments. The hazard is the same. Vulnerability went down, which shows that preparation can matter more than wealth alone.')],
  ],
  'Living with hazards': [
    ['Reducing the impact: the four Ps', sort('Which P is it?', ['Predict', 'Protect', 'Plan', 'Prepare'], [
      ['Fitting rubber shock absorbers under a hospital', 1, 'It makes the building itself safer.'],
      ['Children practise getting under desks', 3, 'A drill trains people before the event.'],
      ['Satellites follow a storm across the ocean', 0, 'It tells you when and where.'],
      ['Banning new homes on the side of a volcano', 2, 'Land-use zoning is a planning decision.'],
      ['Measuring gas coming from a crater', 0, 'More sulfur dioxide can mean rising magma.'],
    ])],
    [null, ask('Chile\'s 2010 earthquake was far stronger than Haiti\'s. Is wealth the only reason fewer people died?', 'No. Chile also had strict building rules that were enforced, regular drills and a government able to respond. Its earthquake was deeper and further from big cities too. A strong answer combines physical and human reasons.')],
  ],
  Rivers: [
    ['How a river changes downstream', ask('Mountain streams look faster than a wide river near the sea. Are they?', 'Usually not. In the upper course the water is shallow and rubs against rocks, so friction uses up most of its energy. Lower down the channel is deep and smooth, so on average the water moves slightly faster, even though it looks calm.')],
    ['How a river changes downstream', sort('Upper or lower course?', ['Upper', 'Lower'], [
      ['Large, sharp boulders', 0, 'They have not been worn down yet.'],
      ['Fine mud spread across a wide, flat plain', 1, 'Left behind by floods.'],
      ['Interlocking spurs', 0, 'The river winds around hard rock instead of cutting through.'],
      ['Natural levées', 1, 'Heavy sediment drops first when the river overflows.'],
      ['Mostly vertical erosion', 0, 'It is high above sea level, so it cuts down.'],
    ])],
  ],
  Flooding: [
    ['Reading a storm hydrograph', explore('hydrograph', 'Control a river')],
    ['Why rivers flood', ask('Desert soil is dry. Why does rain not simply soak in?', 'Sun-baked soil forms a hard crust, and there are few plant roots to open it up. In a cloudburst the rain falls faster than the ground can take it in, so it runs off as a flash flood.')],
    [null, ask('A town builds higher embankments. Why might the next town downstream complain?', 'Water that would have spread over the first town\'s floodplain now stays in the river. It arrives downstream faster and higher, so their flood risk goes up.')],
  ],
  Coasts: [
    ['Protecting the coast', sort('Hard or soft engineering?', ['Hard', 'Soft'], [
      ['Building a concrete sea wall', 0, 'A solid structure that resists the sea.'],
      ['Adding sand to a beach', 1, 'It works with natural processes, but has to be repeated.'],
      ['Planting marram grass on dunes', 1, 'The roots hold the sand together.'],
      ['Wooden groynes across a beach', 0, 'They block longshore drift.'],
      ['Restoring mangroves', 1, 'Living plants take energy out of the waves.'],
    ])],
    ['Longshore drift and a spit', ask('Why does a spit stop growing instead of reaching right across a river mouth?', 'The river\'s current carries sediment away as fast as it arrives, and the water gets deeper. If the current is weak, the spit can cross a whole bay and join the other side. That is called a bar.')],
  ],
  Glaciers: [
    ['How a corrie forms', ask('In the northern hemisphere, corries often face north or north-east. Why?', 'Those slopes get the least sun, so snow survives the summer and builds up year after year. In many places the main wind also blows snow over the ridge and drops it there.')],
    ['Glacial landforms', ask('How can a glacier be moving forwards and shrinking at the same time?', 'The ice always flows downhill. If the front melts faster than new ice arrives, the glacier gets shorter even though every piece of ice in it is still moving down.')],
  ],
  'Weather and climate': [
    ['What decides a place\'s climate?', ask('Dubai is beside the sea and humid. Why does it hardly rain?', 'Humid air only makes rain if it rises and cools. Dubai lies under sinking air at the edge of the Hadley cell. Sinking air warms, so clouds rarely form, however much moisture there is.')],
    ['Three ways to make rain', sort('Which type of rainfall?', ['Convectional', 'Relief', 'Frontal'], [
      ['A thunderstorm at 4 pm in Singapore after a hot day', 0, 'The ground heats the air, which rises fast.'],
      ['Wet slopes on one side of a mountain and dry land on the other', 1, 'The dry side is the rain shadow.'],
      ['A whole day of drizzle as a depression crosses the UK', 2, 'Warm air rides up over cold air.'],
      ['Sea air forced up over the Western Ghats in India', 1, 'It rises, cools and condenses.'],
    ])],
  ],
  'Climate change': [
    [null, sort('Mitigation or adaptation?', ['Mitigation', 'Adaptation'], [
      ['Replacing a coal power station with solar', 0, 'It cuts the cause.'],
      ['Raising homes on stilts', 1, 'It copes with higher water.'],
      ['Growing wheat that survives drought', 1, 'It adjusts to the new climate.'],
      ['A tax on carbon', 0, 'It makes pollution cost more, so people cut it.'],
      ['Replanting mangroves', 0, 'They store carbon. They also shelter coasts, so you could argue for both.'],
    ])],
    ['Effects', ask('Why does warming in the Arctic speed itself up?', 'White ice reflects most sunlight. When it melts, dark sea absorbs the heat instead, which melts more ice. This is positive feedback. Thawing frozen ground also releases methane.')],
    ['Climate justice', ask('China emits more CO₂ than any other country today. Does that make it the most responsible?', 'It depends on how you measure. By yearly total, yes. Per person, some richer countries emit more, including several in the Gulf. Added up over history, the USA has emitted the most. Say which measure you are using and why.')],
  ],
  'Ecosystems and biomes': [
    ['Losing the Amazon', ask('How can cutting trees in one part of the Amazon reduce rain in another?', 'Trees pump water back into the air by transpiration. Winds carry it west, where it falls again, so the same water is recycled several times. Fewer trees means drier air for forests and farms further on.')],
    ['Living in a hot desert: the UAE', sort('Which biome is it adapted to?', ['Rainforest', 'Hot desert', 'Tundra'], [
      ['Leaves with long, pointed tips', 0, 'Heavy rain drips off.'],
      ['A thick waxy skin and spines instead of leaves', 1, 'Both cut water loss.'],
      ['Small, dark leaves close to the ground', 2, 'They avoid the wind and absorb warmth.'],
      ['Wide buttress roots', 0, 'They support tall trees in thin soil.'],
      ['Very large ears', 1, 'They lose heat, like a fennec fox.'],
    ])],
  ],
  Population: [
    ['The demographic transition model', explore('dtm', 'Travel through the model')],
    ['The demographic transition model', ask('Couples in a country start having only two children. Why might its population keep growing for decades?', 'There are already lots of young people who have not had children yet. Even with small families, many parents means many babies. This is population momentum.')],
    [null, ask('Why does educating girls lower birth rates?', 'Women who stay in school tend to marry later, have careers and know more about contraception. Their children are also more likely to survive, so families choose to have fewer.')],
  ],
  Migration: [
    ['Types of migration', sort('Push or pull?', ['Push', 'Pull'], [
      ['A drought ruins the harvest', 0, 'It drives people out.'],
      ['Cousins already live in the city', 1, 'Family makes a place more attractive.'],
      ['The country has free universities', 1, 'It draws students in.'],
      ['The government jails its critics', 0, 'A political reason to leave.'],
      ['Factories at home are closing', 0, 'An economic reason to leave.'],
      ['No income tax', 1, 'A reason many workers choose the UAE.'],
    ])],
    [null, ask('The poorest people in a poor country are often not the ones who emigrate. Why?', 'Moving abroad costs money for travel, visas and agents, and it helps to have skills or family there. As a poor country gets richer, emigration often rises before it falls.')],
  ],
  'Cities and settlement': [
    ['The Burgess model', ask('Burgess drew his model from Chicago in the 1920s. Where does it fail today?', 'It assumes flat land and one centre. Many cities have hills, coasts, several centres and offices beside motorways. In many poorer cities, informal housing is at the edge and the rich live close to the centre. Dubai grew in a long strip along the coast.')],
    ['Case study: Dharavi', ask('Dharavi\'s land is worth a fortune. Why might residents refuse a free flat in a new tower?', 'Many work where they live. A small flat on the tenth floor has no room for a pottery kiln or a recycling workshop, and neighbours who help each other are split up. Losing a home can also mean losing an income.')],
  ],
  Development: [
    ['Wealth and life expectancy', ask('Two countries have the same GDP per person. Can life be very different in them?', 'Yes. In one, wealth may be shared and spent on schools and hospitals. In the other, a small group may own most of it. Prices also differ, so the same income buys more in some places.')],
    ['Why some countries are poorer', sort('Top-down or bottom-up?', ['Top-down', 'Bottom-up'], [
      ['A government builds a dam to power new factories', 0, 'Large, expensive and decided centrally.'],
      ['Villagers choose where to dig a well and learn to repair it', 1, 'Local people stay in control.'],
      ['Small loans help women start businesses', 1, 'Microfinance works person by person.'],
      ['A new motorway paid for by a foreign loan', 0, 'It can boost trade, but adds debt.'],
    ])],
  ],
  'Trade, aid and globalisation': [
    ['Where the money goes in a chocolate bar', ask('Why do cocoa-growing countries not simply make the chocolate themselves?', 'Some do. But factories need reliable power and money to invest. Some markets have also charged higher tariffs on chocolate than on raw beans, chocolate melts in transport, and famous brands already control the shops.')],
    [null, sort('Which kind of aid?', ['Emergency', 'Long-term'], [
      ['Tents and blankets after an earthquake', 0, 'Needed within days.'],
      ['Training nurses', 1, 'It builds skills that last.'],
      ['Clean water flown into a flooded city', 0, 'It keeps people alive now.'],
      ['Building a road between farms and a port', 1, 'It helps the economy grow.'],
    ])],
  ],
  'Jobs, industry and tourism': [
    ['Economic sectors', sort('Which sector?', ['Primary', 'Secondary', 'Tertiary', 'Quaternary'], [
      ['Pumping oil from under the sea', 0, 'Taking a raw material.'],
      ['Turning oil into plastic', 1, 'Making something from it.'],
      ['Selling petrol at a garage', 2, 'Providing a service.'],
      ['Designing software to find new oil fields', 3, 'Working with knowledge.'],
      ['Diving for pearls', 0, 'It was the UAE\'s main industry before oil.'],
    ])],
    ['Ecotourism', ask('A resort brings in a million dollars. Why might the town see only a small part of it?', 'Some leaks away. Foreign owners take the profit, food and furniture may be imported, and tour companies abroad keep a share. Geographers call this leakage. Hiring and buying locally reduces it.')],
  ],
  'Food, water and energy': [
    ['Three resources, one problem', ask('A country has little water. Why might buying wheat from abroad be a way of saving it?', 'Growing a kilogram of wheat takes over a thousand litres. Importing the wheat means using another country\'s water. This is called virtual water, and it is one reason Gulf countries import so much food.')],
    ['Case study: the UAE', sort('More supply or less demand?', ['Increase supply', 'Reduce demand'], [
      ['Building a desalination plant', 0, 'It makes more fresh water.'],
      ['Charging more for heavy water use', 1, 'It encourages people to use less.'],
      ['Fixing leaking pipes', 1, 'Less has to be produced for the same use.'],
      ['Drilling a new well', 0, 'It takes more from the ground, and may not last.'],
      ['Insulating buildings', 1, 'Less energy is needed for cooling.'],
    ])],
  ],
  'Fieldwork and investigating': [
    ['Common fieldwork methods', ask('You ask 50 shoppers on a Tuesday morning about traffic. What is wrong with your sample?', 'Most people with jobs or lessons are missing, and so is anyone who avoids the centre because of the traffic. The answers will lean towards retired people and tourists. Repeat at different times and places.')],
  ],
  Communicating: [
    ['Which graph should I use?', sort('Pick the best way to show it', ['Line graph', 'Scatter graph', 'Choropleth map', 'Flow line map'], [
      ['Population of Dubai from 1960 to 2020', 0, 'Change over time.'],
      ['Income and life expectancy for 40 countries', 1, 'A possible link between two variables.'],
      ['Rainfall in each emirate', 2, 'One value for each area.'],
      ['Where migrants to the UAE come from', 3, 'Movement between places, with thicker lines for more people.'],
    ])],
    [null, ask('Why can a choropleth map mislead you?', 'It makes each area look the same all over and change suddenly at the border. A huge, nearly empty region also catches your eye more than a tiny crowded one. Mention this when you evaluate a map.')],
  ],
  'Geographical skills': [
    ['Contour lines', explore('gridRef', 'Find it on the map')],
    ['Evaluating sources and data', ask('An oil company\'s report says its new pipeline is safe. Is the source useless?', 'No. It has data nobody else can see, and it shows what the company wants people to believe. But it gains if the pipeline is built, so check it against an independent source.')],
  ],
}
