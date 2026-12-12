import { bank } from './make'

// Second geography set: demographics, settlement and urban morphology,
// trade and aid, measurements and trends, plus Criterion B and C skills.
const { q, list } = bank('geography', 'geo3')

/* ---------- Demographics and movement ---------- */
q('A', 'Population', 'The demographic transition model shows how a country\'s birth and death rates change as it…',
  ['develops economically', 'changes its climate', 'gains more land', 'joins the United Nations'],
  'Stage 1: both high. Stage 2: death rate falls. Stage 3: birth rate falls. Stage 4: both low. Some countries are now in stage 5 with a shrinking population.')
q('A', 'Population', 'A population pyramid with a wide base and narrow top suggests…',
  ['high birth rates and a young population', 'an ageing population', 'low birth and death rates', 'mostly immigrants of working age'],
  'Wide bases are typical of less developed countries. Countries like Japan have narrow bases and wider tops.')
q('A', 'Population', 'What is the dependency ratio?',
  ['Young and old people compared to workers', 'The percentage of people born abroad', 'The number of people per square kilometre', 'The ratio of men to women in the population'],
  'A high ratio means fewer workers supporting more dependents, which puts pressure on pensions, healthcare and schools.')
q('A', 'Migration', 'Which is a pull factor for migrants moving to Dubai?',
  ['Well-paid jobs and safety', 'Conflict in their home country', 'Drought and crop failure', 'Lack of schools at home'],
  'Pull factors attract people to a place. Push factors drive them away from home. Over 85% of the UAE\'s population are expatriates.')
q('A', 'Migration', 'What is a refugee?',
  ['A person forced to flee their country', 'Anyone who moves abroad for a better job', 'A person who moves within their own country', 'A tourist who stays for more than one year'],
  'Refugees have protection under international law. People forced to move but who stay inside their country are internally displaced persons (IDPs).')

/* ---------- Settlement and urban morphology ---------- */
q('A', 'Urban morphology', 'In the Burgess model, what is found at the centre of a city?',
  ['The central business district (CBD)', 'Low-density suburbs', 'Heavy industry and farmland', 'Commuter villages'],
  'The CBD has high land values, tall buildings, offices and shops. Rings of housing get newer and less dense moving outwards.')
q('A', 'Urban morphology', 'Why are buildings tallest in the CBD?',
  ['Land there is the most expensive', 'Planning laws ban tall buildings in suburbs', 'The ground is softer in the city centre', 'Fewer people want to live in the centre'],
  'High accessibility makes CBD land valuable. Building upwards gives more floor space on less land.')
q('A', 'Settlement', 'Why did many early settlements grow up next to rivers?',
  ['Water supply, fertile land, transport and trade', 'Rivers stopped all flooding', 'Rivers kept the area cool in winter', 'There were no other places to build'],
  'Site factors include water, defence, shelter and building materials. Dubai grew around its Creek, a natural harbour for trade and pearling.')
q('A', 'Urbanisation', 'Counter-urbanisation is…',
  ['people moving from cities to rural areas', 'people moving from rural areas into cities', 'growth of cities across borders', 'rebuilding inner city areas'],
  'In richer countries, people may leave cities for quieter areas and commute or work remotely. Urbanisation is the opposite.')
q('A', 'Urbanisation', 'Informal settlements (slums) grow quickly in many cities in poorer countries because…',
  ['migrants arrive faster than housing is built', 'governments encourage people to build there', 'land in city centres is given away for free', 'most people prefer living without services'],
  'Rapid rural-urban migration outpaces planning. Upgrading schemes, like those in Rio\'s favelas, aim to add water, power and secure tenure.')

/* ---------- Trade, aid and economy ---------- */
q('A', 'Trade', 'Why is fair trade intended to help farmers in poorer countries?',
  ['It guarantees farmers a minimum price', 'It removes all taxes on imported goods', 'It pays farmers less but buys more crops', 'It bans all exports from rich countries'],
  'Fair trade protects farmers from falling world prices. Critics say only a small share of farmers benefit and products cost more.')
q('A', 'Aid', 'What is the difference between short-term and long-term aid?',
  ['Short-term aid is for emergencies; long-term builds development', 'Short-term aid is always given as loans that must be repaid', 'Long-term aid only ever means sending food to a country', 'There is no real difference between the two types of aid'],
  'Emergency aid includes food, shelter and medicine after disasters. Long-term aid includes schools, wells and training.')
q('A', 'Aid', 'Which is a criticism of tied aid?',
  ['It must be spent on the donor\'s goods', 'It is always given as grants with no conditions', 'It can only be used for building schools', 'It is given by charities, not by governments'],
  'Tied aid benefits the donor\'s businesses and may not match what the receiving country needs most.')
q('A', 'Economic sectors', 'Which job is in the tertiary sector?',
  ['A hotel receptionist', 'A fisherman', 'A car factory worker', 'A farmer'],
  'Primary: raw materials. Secondary: manufacturing. Tertiary: services. Quaternary: research and information. Dubai\'s economy is now mostly tertiary.')
q('A', 'Economic agents', 'In the circular flow of income, what do households provide to firms?',
  ['Labour', 'Goods and services', 'Taxes', 'Profit'],
  'Households supply labour and receive wages. They then spend wages on goods and services from firms. Governments and banks add taxes, spending and loans.')

/* ---------- Measurements and trends ---------- */
q('A', 'Development', 'What does the Human Development Index (HDI) combine?',
  ['Life expectancy, education and income', 'GDP, population and area', 'Birth rate, death rate and migration', 'Literacy, trade and military spending'],
  'HDI runs from 0 to 1. It gives a broader view than GDP alone because it includes health and education.')
q('A', 'Development', 'Why is GDP per capita alone a limited measure of development?',
  ['It is an average and hides inequality', 'It is impossible to calculate', 'It includes life expectancy', 'It only measures education'],
  'A country can have high GDP per capita while many people are poor. It also ignores health, education and freedom.')

/* ---------- B: Investigating ---------- */
q('B', 'Fieldwork', 'Which is the best fieldwork question for an urban geography investigation?',
  ['How do pedestrian counts change with distance from Dubai Marina\'s centre?', 'What is Dubai like as a place to live, work and visit as a tourist?', 'A study of cities around the world and how they have grown over time', 'Is Dubai a good city, and would most people want to move there?'],
  'A good question is specific, measurable and possible to collect data for. It links to a geographical theory, like the Burgess model.')
q('B', 'Fieldwork', 'Why might a geographer use a bipolar survey (rating places from −3 to +3)?',
  ['To turn opinions into numbers', 'To measure the exact temperature', 'To count the number of buildings', 'To find the population of an area'],
  'Bipolar surveys make qualitative judgements comparable. They are still subjective, so several people should do them.')
q('B', 'Fieldwork', 'How can fieldwork data be made more reliable?',
  ['Take several samples at each site', 'Use one measurement at each site', 'Only visit the most interesting sites', 'Fill in any missing data with estimates'],
  'Repeating measurements and controlling time of day, weather and method reduces the effect of unusual results.')
q('B', 'Fieldwork', 'Why is a risk assessment needed before fieldwork?',
  ['To plan for hazards like traffic or heat', 'To decide which hypothesis is correct', 'To choose the best graph for the data', 'To make the investigation take longer'],
  'In the UAE, heat is a major hazard. Plan for water, shade, timing and supervision.')

/* ---------- C: Communicating ---------- */
q('C', 'Data presentation', 'Which is best for showing pedestrian counts at sites along a transect?',
  ['Proportional symbols on a map', 'A pie chart for each site', 'A climate graph for the area', 'A population pyramid per site'],
  'Locating data on a map shows the spatial pattern. Pie charts only show parts of a whole.')
q('C', 'Communicating', 'You are asked to write a report for city planners. Which feature matters most?',
  ['Clear headings and recommendations', 'Rhetorical questions and slang', 'A personal diary style throughout', 'Rhyme, imagery and emotive language'],
  'Match the format and audience. Planners want concise evidence and practical recommendations.')


/* ---------- Top-up: fieldwork and investigating ---------- */
q('B', 'Fieldwork', 'What is a hypothesis in a geography investigation?',
  ['A statement your data can test', 'A list of the equipment you need', 'The title of your final report', 'A summary of all your results'],
  'A good hypothesis can be proved or disproved with data you can collect. It often comes from a theory or model.')
q('B', 'Fieldwork', 'Which sampling method places sites at equal distances along a line?',
  ['Systematic sampling', 'Random sampling', 'Stratified sampling', 'Opportunity sampling'],
  'Systematic sampling along a transect is easy to repeat. Random sampling avoids bias, and stratified makes sure every subgroup is included.')
q('B', 'Fieldwork', 'Why might a geographer use stratified sampling in a questionnaire?',
  ['To make sure each age group is represented in proportion', 'To ask only the people who walk past first', 'To ask the same person many times', 'To avoid asking anyone at all'],
  'If 30% of residents are over 60, about 30% of your sample should be too. This makes the results more representative.')
q('B', 'Fieldwork', 'What is the difference between primary and secondary data?',
  ['Who collected the data', 'Primary data is always more accurate', 'Secondary data only comes from books', 'There is no difference between them'],
  'Primary: your own counts, surveys and measurements. Secondary: census data, maps and reports. Good investigations use both.')
q('B', 'Fieldwork', 'How would you measure river velocity on a fieldtrip?',
  ['Time a float over a measured distance', 'Measure the width of the river', 'Count the number of stones', 'Ask local people how fast it flows'],
  'Velocity = distance ÷ time. Repeat several times and use the mean, as wind and eddies affect the float.')
q('B', 'Fieldwork', 'Which is qualitative data?',
  ['Field sketches and interviews', 'Pedestrian counts at each site', 'River depth measurements', 'Air temperature readings'],
  'Qualitative data describes qualities and opinions. Quantitative data is numerical. Both are useful.')
q('B', 'Fieldwork', 'Why might the time of day affect a traffic survey?',
  ['Rush hours give much higher counts', 'Cars move faster in the morning', 'Traffic is the same all day', 'Surveys can only be done at night'],
  'To compare sites fairly, survey them at the same time, or note the time and explain it in your evaluation.')
q('B', 'Fieldwork', 'Which is an ethical issue when doing questionnaires in a town?',
  ['Respecting people\'s privacy', 'Choosing the right type of graph', 'Measuring distances accurately', 'Using a large enough sample size'],
  'Explain the purpose, let people say no and keep answers anonymous.')
q('B', 'Fieldwork', 'What is a pilot study?',
  ['A small trial run of your methods', 'The final write-up of the investigation', 'A study carried out from an aircraft', 'A list of the secondary sources used'],
  'A pilot study shows whether questions are clear and methods work, so you can fix problems early.')
q('B', 'Fieldwork', 'How can GIS help a geographical investigation?',
  ['It layers data on maps to show patterns', 'It replaces the need for collecting data', 'It only shows short-term weather forecasts', 'It is used to write the final conclusion'],
  'Geographic Information Systems combine maps with data, like crime rates or flood zones, to compare patterns.')
q('B', 'Fieldwork', 'A student only surveys shoppers on a Saturday afternoon. Why is this a weakness?',
  ['The sample may be unrepresentative', 'There are no shoppers on Saturdays', 'The results will be far too accurate', 'It makes the survey take too long'],
  'Weekday and weekend shoppers may differ. Surveying on several days makes the sample more representative.')

/* ---------- Top-up: communicating ---------- */
q('C', 'Data presentation', 'Which graph is best for showing how temperature and rainfall change through the year?',
  ['A climate graph', 'A pie chart', 'A scatter graph', 'A population pyramid'],
  'Climate graphs show rainfall as bars and temperature as a line on the same axes, month by month.')
q('C', 'Data presentation', 'Which graph should you use to check for a relationship between two variables?',
  ['A scatter graph', 'A pie chart', 'A bar chart', 'A pictogram'],
  'Add a line of best fit to show the trend. Remember that correlation does not prove one causes the other.')
q('C', 'Data presentation', 'What does a choropleth map use to show data?',
  ['Shading areas by value', 'Lines joining equal values', 'Arrows showing movement', 'One dot for each person'],
  'Darker shades usually mean higher values. Isolines join points of equal value, and flow lines show movement.')
q('C', 'Data presentation', 'Which map best shows migration between countries?',
  ['A flow line map', 'A choropleth map', 'A simple dot map', 'A contour map'],
  'Flow line width shows the number of migrants, and arrows show direction.')
q('C', 'Data presentation', 'When is a pie chart a good choice?',
  ['To show how a whole is split into parts', 'To show change over time', 'To show a relationship between variables', 'To show data at many map locations'],
  'Pie charts work for things like land use percentages. Avoid them with too many small slices.')
q('C', 'Communicating', 'What should every map or graph in a report include?',
  ['A title, a key and the source', 'Only the data, with nothing else', 'As many colours as possible', 'A personal opinion on the topic'],
  'Clear labels and sources make your presentation accurate and honest. Maps also need a scale and a north arrow.')
q('C', 'Communicating', 'You are writing a leaflet persuading residents to cut water use. Which feature fits best?',
  ['Short sections and a call to action', 'A long academic essay with footnotes', 'A diary of your week at home', 'Lots of tables with no explanation'],
  'Match the text type: leaflets are short, visual and persuasive.')
q('C', 'Communicating', 'Why should you describe a pattern before explaining it?',
  ['You need to show what the data shows before why', 'Explanations are never needed', 'Descriptions must be left until the end', 'Examiners only reward explanation'],
  'Describe the trend with figures, such as "pedestrian counts fall from 120 to 15", then explain using geographical reasons.')
q('C', 'Communicating', 'Which is the best way to describe a trend on a graph?',
  ['Give the trend and quote figures', 'Say that "it goes up and down"', 'Copy every value from the table', 'Give your opinion on the topic'],
  'Use data: "Population rose from 1.2 million in 2000 to 3.5 million in 2020". Mention any anomalies.')
q('C', 'Communicating', 'What should the conclusion of a fieldwork report do?',
  ['Answer the hypothesis using evidence', 'Introduce a brand new topic', 'List all the equipment again', 'Repeat the introduction word for word'],
  'Say whether the hypothesis was supported, referring to your data and the theory.')
q('C', 'Referencing', 'Why should you cite the source of census data in your report?',
  ['To credit the source', 'Census data needs no source', 'It makes the data more accurate', 'To make the report longer'],
  'Citing sources is part of academic honesty and lets readers judge how reliable the data is.')
q('C', 'Communicating', 'What is an annotated photograph?',
  ['A photo with explained labels', 'A photo with no caption at all', 'A drawing made from memory', 'A photo taken of a graph'],
  'Annotations go beyond labels: they explain why a feature matters, such as signs of erosion or urban regeneration.')

/* ---------- Top-up: hazards and climate ---------- */
q('A', 'Hazards', 'Why do people continue to live near active volcanoes?',
  ['Fertile soils, tourism and geothermal energy', 'Volcanoes never erupt again', 'Land is always free there', 'Volcanoes protect them from earthquakes'],
  'Many also have strong family ties or cannot afford to move. Monitoring helps warn people before eruptions.')
q('A', 'Hazards', 'Why do earthquakes usually cause more deaths in poorer countries?',
  ['Weaker buildings and emergency services', 'Earthquakes are always stronger there', 'Richer countries never have earthquakes', 'They are further from plate boundaries'],
  'Compare Haiti in 2010 (over 200 000 deaths) with Chile in 2010 (a stronger quake, about 500 deaths).')
q('A', 'Weather', 'Why does the UAE get very little rain?',
  ['Sinking air in a high pressure belt', 'It is too close to the equator', 'The sea is too warm to evaporate', 'Mountains block all the winds'],
  'Sinking air in the subtropical high pressure belt warms and dries, which is why many of the world\'s hot deserts are near 25° north and south.')
q('A', 'Climate', 'What is a microclimate?',
  ['The climate of a small local area', 'The climate of a whole continent', 'Weather that lasts only an hour', 'The climate on another planet'],
  'Cities, valleys and coasts all create microclimates. Urban heat islands are a common example.')

export const GEOGRAPHY_BANK_2 = list
