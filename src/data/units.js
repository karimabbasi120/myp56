// Groups each question's fine-grained topic into a bigger revision unit, so the
// topic picker shows a handful of sensible choices ("Electricity") instead of
// fifty one-question topics ("Ohm's law", "Series circuits", ...).
//
// Rules are checked in order and the first keyword match wins. Keywords are
// matched case-insensitively against the start of words in the topic.

const SCIENCE_SKILLS = {
  B: 'Planning investigations',
  C: 'Data and evaluation',
  D: 'Impacts of science',
}

const RULES = {
  biology: [
    ['Biotechnology', ['cloning', 'biotechnology', 'genetic engineering', 'genome']],
    ['Immunity and disease', ['pathogen', 'immun', 'disease', 'non-communicable', 'defence', 'antibod', 'vaccination', 'drug trial', 'antibiotic']],
    ['Coordination and control', ['nervous', 'reflex', 'eye', 'hormone', 'homeostasis', 'kidney', 'tropism', 'plant response']],
    ['Respiration and photosynthesis', ['respiration', 'oxygen debt', 'photosynthesis']],
    ['Nutrition, enzymes and digestion', ['digestion', 'enzyme', 'nutrient', 'food test']],
    ['Transport and gas exchange', ['heart', 'blood', 'breathing', 'circulation', 'double circulation', 'gas exchange', 'smoking', 'plant transport', 'transpiration', 'mineral', 'transport']],
    ['Cells and transport', ['cell', 'microscop', 'specialised', 'stem', 'osmosis', 'exchange', 'prokaryote', 'organisation', 'diffusion', 'active transport', 'surface area']],
    ['Genetics, evolution and reproduction', ['dna', 'genetic', 'inherit', 'evolution', 'classification', 'punnett', 'mitosis', 'reproduction', 'natural selection', 'speciation', 'living things']],
    ['Ecology and human impact', ['ecology', 'energy transfer', 'food web', 'food chain', 'carbon', 'nitrogen', 'decomposition', 'symbiosis', 'predator', 'biodiversity', 'competition', 'human impact']],
  ],
  chemistry: [
    ['Particles and separation', ['states', 'separation', 'chromatography', 'elements and compounds', 'purity', 'mixtures']],
    ['Atoms and the periodic table', ['atomic', 'electron', 'group', 'periodic', 'isotope', 'metals and non-metals']],
    ['Bonding and structure', ['bond', 'ionic', 'covalent', 'metallic', 'simple molecule', 'structure', 'alloy']],
    ['Formulae and calculations', ['formula', 'moles', 'percentage', 'reacting', 'concentration', 'equation', 'conservation', 'yield', 'balancing', 'limiting', 'empirical', 'relative']],
    ['Reactions, acids and electrolysis', ['acid', 'neutralisation', 'salt', 'ph', 'reactivity', 'extraction', 'redox', 'electrolysis', 'test', 'flame']],
    ['Rates and energy', ['rate', 'catalyst', 'equilibrium', 'energ']],
    ['Organic chemistry', ['organic', 'crude', 'alkane', 'crack', 'polymer', 'combustion']],
    ['Earth and atmosphere', ['atmosphere', 'pollution', 'emulsion', 'greenhouse', 'climate', 'water', 'resources']],
  ],
  physics: [
    ['Particle model of matter', ['density', 'particle', 'internal', 'latent', 'gas pressure', 'boyle', 'specific heat', 'states']],
    ['Forces and motion', ['speed', 'velocity', 'acceleration', 'motion', 'force', 'newton', 'weight', 'terminal', 'stopping', 'momentum', 'moment', 'hooke', 'pressure', 'equations of motion', 'displacement', 'inertia', 'friction', 'free fall', 'conservation of momentum']],
    ['Waves and light', ['wave', 'sound', 'electromagnetic', 'refraction', 'reflection', 'lens']],
    ['Electricity and magnetism', ['current', 'charge', 'potential difference', 'ohm', 'circuit', 'series', 'parallel', 'component', 'i-v', 'electr', 'mains', 'static', 'magnet', 'motor', 'transformer']],
    ['Energy', ['energy', 'conservation of energy', 'sankey', 'kinetic', 'gravitational', 'efficiency', 'power', 'work', 'heat', 'thermal', 'insulation', 'specific heat']],
    ['Atoms, radiation and space', ['radioact', 'half-life', 'nuclear', 'atomic', 'fission', 'space']],
  ],
  mathematics: [
    ['Number', ['fraction', 'percentage', 'standard form', 'indices', 'prime', 'bound', 'surd', 'recurring', 'depreciation', 'compound interest']],
    ['Algebra and graphs', ['algebra', 'expand', 'factoris', 'equation', 'rearrang', 'inequal', 'non-linear', 'quadratic', 'completing', 'discriminant', 'function', 'straight', 'perpendicular', 'coordinate']],
    ['Logarithms', ['logarithm', 'log laws', 'change of base', 'natural log']],
    ['Geometry and trigonometry', ['angle', 'pythagoras', 'area', 'circle', 'arc', 'volume', 'surface', 'similar', 'trigonometry', 'bearing', 'sine', 'cosine', 'transformation', 'congruen', 'tessellation', 'dilation']],
    ['Vectors and networks', ['vector', 'dot product', 'network']],
    ['Sets and probability', ['sets', 'probability', 'venn', 'tree', 'mutually', 'two-way', 'addition rule', 'independent', 'exhaustive']],
    ['Statistics', ['average', 'grouped', 'cumulative', 'histogram', 'standard deviation', 'spread', 'box plot']],
  ],
  history: [
    ['Historical concepts', ['terminology', 'causation', 'significance', 'change']],
    ['Empires and organisations', ['empire', 'united nations', 'supranational', 'decolonisation', 'independence', 'nationalism']],
    ['Industry, trade and labour', ['industrial', 'abolition', 'labour', 'trade', 'aid', 'globalisation', 'daily life']],
    ['First World War', ['first world', 'causes of wwi', 'versailles', 'treaty', 'league']],
    ['Between the wars', ['russian', 'weimar', 'depression', 'nazi', 'dictatorship', 'appeasement']],
    ['Second World War', ['second world', 'holocaust']],
    ['Cold War and peacekeeping', ['cold war', 'arms race', 'peacekeeping']],
    ['Ideas, people and medicine', ['ideolog', 'significant', 'innovator', 'medicine', 'culture']],
    ['Rights and protest', ['civil rights', 'social protest', 'women', 'apartheid', 'human rights', 'middle east']],
  ],
  geography: [
    ['Living with hazards', ['hazard']],
    ['Tropical storms', ['tropical storm']],
    ['Earthquakes and volcanoes', ['volcano', 'earthquake', 'tsunami']],
    ['Plate tectonics', ['tecton', 'plate']],
    ['Flooding', ['flood', 'hydrograph']],
    ['Rivers', ['river']],
    ['Coasts', ['coast']],
    ['Glaciers', ['glaci']],
    ['Climate change', ['climate change']],
    ['Weather and climate', ['weather', 'climate', 'microclimate', 'rainfall', 'global circulation']],
    ['Ecosystems and biomes', ['ecosystem', 'biome']],
    ['Migration', ['migration']],
    ['Population', ['population']],
    ['Cities and settlement', ['urban', 'settlement']],
    ['Food, water and energy', ['resource', 'food', 'water', 'energy']],
    ['Trade, aid and globalisation', ['globalisation', 'trade', 'aid']],
    ['Jobs, industry and tourism', ['economic', 'tourism', 'industry']],
    ['Development', ['development']],
  ],
  english: [
    ['Purpose, persuasion and context', ['rhetorical', 'persuasion', 'purpose', 'visual', 'context']],
    ['Narrative and structure', ['narrat', 'unreliable', 'character', 'foreshadow', 'structure', 'symbol', 'poetry']],
    ['Language techniques', ['imagery', 'personification', 'word', 'sound', 'oxymoron', 'verb', 'effect', 'irony', 'pathetic', 'tone', 'juxtaposition', 'dramatic']],
  ],
}

const LANGUAGE_RULES = [
  ['People and relationships', ['relationship', 'personality']],
  ['School and work', ['school', 'work']],
  ['Health and lifestyle', ['health']],
  ['Technology and media', ['technology', 'media']],
  ['Global issues and environment', ['environment', 'global']],
  ['Travel and culture', ['travel', 'culture']],
  ['Connectives and opinions', ['connective', 'opinion', 'register', 'future plans']],
  ['False friends', ['false']],
  ['Reading', ['reading']],
  ['Past tenses', ['passé', 'imperfect', 'preterite', 'perfect']],
  ['Present and future', ['present', 'future', 'stem', 'reflexive', 'depuis', 'desde']],
  ['Conditional and subjunctive', ['conditional', 'subjunctive']],
  ['Pronouns, adjectives and more', ['pronoun', 'adjective', 'comparative', 'article', 'negative', 'preposition', 'infinitive', 'ser and estar', 'por and para', 'gustar', 'passive']],
]
RULES.french = LANGUAGE_RULES
RULES.spanish = LANGUAGE_RULES

const SCIENCES = new Set(['biology', 'chemistry', 'physics'])
const SKILL_UNITS = {
  mathematics: { B: 'Patterns and sequences', D: 'Maths in real life' },
  history: { B: 'Investigating', C: 'Communicating', D: 'Working with sources' },
  geography: { B: 'Fieldwork and investigating', C: 'Communicating', D: 'Geographical skills' },
  english: { B: 'Organising writing', D: 'Grammar and style' },
}

function matches(topic, keyword) {
  const t = topic.toLowerCase()
  return t.startsWith(keyword) || t.includes(' ' + keyword)
}

export function unitOf(q) {
  if (SCIENCES.has(q.subject) && SCIENCE_SKILLS[q.criterion]) {
    return SCIENCE_SKILLS[q.criterion]
  }
  const skill = SKILL_UNITS[q.subject]?.[q.criterion]
  if (skill) return skill
  for (const [unit, keys] of RULES[q.subject] ?? []) {
    if (keys.some((k) => matches(q.topic, k))) return unit
  }
  return 'Other'
}
