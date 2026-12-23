import { explore, ladder, sort, spot } from '../blocks'

// Live models, passages to investigate and answers to improve. The passages are
// written for these notes, not taken from real texts or exam papers.
const SCIENCE = {
  'Planning investigations': [
    ['Sort your variables', ladder('Build a hypothesis', 'The question: how does temperature affect how fast sugar dissolves?', [
      ['Hot water will be better.', 'Better at what? Nobody could test this.'],
      ['*If the temperature goes up*, the sugar will *dissolve faster*.', 'Now it names both variables and predicts a direction.'],
      ['If the temperature goes up, the sugar will dissolve faster *because the water particles have more kinetic energy*.', 'It has a scientific reason. This is where the higher marks begin.'],
      ['If the temperature goes up, the sugar will dissolve faster because the water particles have more kinetic energy, *so they collide with the sugar more often and with more energy*.', 'The reason now reaches the result. Nothing is left for the examiner to fill in.'],
    ])],
  ],
  'Impacts of science': [
    ['A plan for the long answer', ladder('Weigh up a technology', 'The question: should a hot, dry country rely on desalination for its water?', [
      ['Desalination is good because it makes water.', 'One side, and very general.'],
      ['Desalination *gives a reliable supply where there is little rain*, but *it uses a lot of energy*.', 'Now there is an advantage and a disadvantage.'],
      ['Desalination gives a reliable supply where there is little rain, but it uses a lot of energy. *If that energy comes from burning gas, it adds to climate change, and the leftover brine can harm sea life.*', 'It follows the disadvantage through to the environment.'],
      ['Desalination gives a reliable supply where there is little rain, but it uses a lot of energy. If that energy comes from burning gas, it adds to climate change, and the leftover brine can harm sea life. *Overall it is justified where there is no other source, as long as it runs on solar power and people also waste less.*', 'A judgement with conditions. "It depends on..." only earns marks when you say what it depends on.'],
    ])],
  ],
  'Data and evaluation': [
    ['How to write a conclusion', ladder('Build a conclusion', 'At 20 °C the sugar took 80 s to dissolve. At 60 °C it took 20 s.', [
      ['My hypothesis was right.', 'It tells us nothing about what happened.'],
      ['*As temperature increased, the time to dissolve decreased.*', 'The trend, in words.'],
      ['As temperature increased, the time to dissolve decreased, *from 80 s at 20 °C to 20 s at 60 °C*.', 'Data from the experiment backs it up.'],
      ['As temperature increased, the time to dissolve decreased, from 80 s at 20 °C to 20 s at 60 °C, *a quarter of the time. This supports the hypothesis: faster particles collide with the sugar more often.*', 'It uses the numbers instead of copying them, then explains with science.'],
    ])],
  ],
}

export const MORE = {
  biology: {
    ...SCIENCE,
    'Ecology and human impact': [['Energy in a food chain', explore('foodChain', 'How far does energy get?')]],
    'Cells and transport': [['Osmosis', explore('osmosis', 'Put a cell in sugar water')]],
    'Transport and gas exchange': [['The heart', explore('blood', 'Follow the blood')]],
    'Coordination and control': [['A reflex arc', explore('reaction', 'Test your reaction time')]],
    'Immunity and disease': [['Why vaccines work', explore('immune', 'Sixty days inside the body')]],
    'Genetics, evolution and reproduction': [['Natural selection', explore('superbug', 'Breed a superbug')]],
  },
  chemistry: {
    ...SCIENCE,
    'Earth and atmosphere': [['How the atmosphere changed', sort('What did it do to the air?', ['Added carbon dioxide', 'Removed carbon dioxide'], [
      ['Early volcanoes erupted', 0, 'They released carbon dioxide and water vapour.'],
      ['The oceans formed', 1, 'Carbon dioxide dissolved in the water.'],
      ['Algae and plants spread', 1, 'Photosynthesis takes in carbon dioxide and gives out oxygen.'],
      ['Shells sank and became limestone', 1, 'The carbon was locked away in rock.'],
      ['We burn coal and oil', 0, 'It returns carbon that was buried for millions of years.'],
      ['Forests are cleared and burned', 0, 'Burning releases carbon, and fewer trees are left to absorb it.'],
    ])]],
    'Particles and separation': [['How the particles are arranged', explore('heating', 'Heat some ice')]],
    'Bonding and structure': [['Three types of bond', explore('ions', 'Build an ionic compound')]],
    'Organic chemistry': [['Fractional distillation', explore('alkane', 'Grow a hydrocarbon')]],
  },
  physics: {
    ...SCIENCE,
    'Forces and motion': [
      ['Forces on a car', explore('resultant', 'Push a car')],
      ['Velocity-time graph', explore('journey', 'Plan a journey')],
      ['Balancing a seesaw', explore('seesaw', 'Balance it yourself')],
    ],
    'Particle model of matter': [['Heating ice', explore('heating', 'Heat some ice')]],
    'Electricity and magnetism': [['Step-up transformer', explore('transformer', 'Wind a transformer')]],
    'Waves and light': [['Reflection and refraction', explore('refract', 'Bend some light')]],
  },
  mathematics: {
    Number: [['Standard form', explore('zoom', 'From an atom to the Sun')]],
    Logarithms: [['A log is a power', explore('power', 'Count the hops')]],
    'Geometry and trigonometry': [
      ['Circle theorems', explore('circleAngles', 'Move a point round a circle')],
      ['Transformations', explore('transform', 'Transform a shape')],
    ],
    'Vectors and networks': [['Adding vectors', explore('vectors', 'Add two vectors')]],
    'Sets and probability': [['Venn diagram', explore('venn', 'Light up a Venn diagram')]],
    'Patterns and sequences': [['See the rule', explore('sequence', 'Design a sequence')]],
  },
  english: {
    'Language techniques': [
      ['From quotation to analysis', spot('Bring the house to life', 'Tap the three phrases that use personification.', [
        'By autumn the house had stopped pretending. ', ['Its shutters sulked', 1, 'Sulking is something people do. The house seems resentful at being left.'], ' against the wall, ', ['the gutters were full of leaves', 0, 'A plain description. It is a detail of neglect, but nothing human.'], ', and at night ', ['the pipes muttered to each other', 1, 'Muttering suggests secrets, so the house seems to be talking about whoever is inside.'], '. The garden was ', ['as wild as a stray cat', 0, 'A simile. It compares the garden to an animal, not a person.'], '. Only the front door still ', ['held its breath', 1, 'It turns silence into waiting, which builds tension.'], ' when a car went past.',
      ])],
    ],
    'Narrative and structure': [
      ['Structural features', spot('Where does the tension come from?', 'Tap the four choices that build tension.', [
        'Mina counted the stairs. ', ['Eleven, as always.', 0, 'This is the calm before it. We need it, so that the next line can break it.'], ' ', ['Twelve.', 1, 'One word, alone. The pattern breaks and so does our sense of safety.'], ' She stood still. ', ['The hall was painted green.', 0, 'A neutral detail that slows the pace but threatens nothing.'], ' ', ['Behind her, something else stopped too.', 1, '"Something" holds back what it is, so the reader has to imagine it.'], ' She thought of ', ['the key, still in the outside of the door', 1, 'A detail with a consequence. We work out the danger just as she does.'], '. ', ['Then the light went out.', 1, 'A short sentence at the end of the paragraph, leaving us in the dark with her.'],
      ])],
    ],
    'Purpose, persuasion and context': [
      ['Ethos, pathos, logos', spot('Take a speech apart', 'Tap the three phrases that work on our emotions (pathos).', [
        'Friends, ', ['I have taught in this town for 19 years', 0, 'Ethos. Experience gives the speaker the right to be heard.'], '. Last winter I met ', ['a boy doing his homework under a street lamp', 1, 'One child and one image. It is far harder to forget than a number.'], ', because the library shuts at four. ', ['Closing it early saves less than one per cent of the budget', 0, 'Logos. A figure, used as a reason.'], '. ', ['Would you tell him it was worth it?', 1, 'A rhetorical question aimed at our conscience. Nobody wants to answer yes.'], ' ', ['A library is a promise we made to every child here', 1, '"Promise" makes closing it feel like a betrayal.'], '.',
      ])],
    ],
    'Organising writing': [
      ['Analytical paragraph', ladder('Grow an analysis', 'The quotation: the corridor "swallowed" the last of the children.', [
        ['The writer uses personification to describe the corridor.', 'It names a technique and stops. Very few marks.'],
        ['The writer uses personification *when the corridor "swallowed" the children*.', 'Now there is evidence, and it fits inside the sentence.'],
        ['The corridor "swallowed" the children, *which makes the school seem like a living creature*.', 'The technique is explained instead of labelled.'],
        ['The corridor "swallowed" the children, which makes the school seem like a living creature *that feeds on them. The verb suggests they are helpless and may not come out the same.*', 'It zooms in on one word and says what it suggests.'],
        ['The corridor "swallowed" the children, which makes the school seem like a living creature that feeds on them. The verb suggests they are helpless and may not come out the same, *so the reader begins to share the narrator\'s dread of Monday mornings.*', 'It ends with the effect on the reader and links back to the narrator. This is a full answer.'],
      ])],
    ],
    'Grammar and style': [
      ['Sentence variety', spot('Be the proofreader', 'There are four mistakes here. Tap them.', [
        'The committee ', ['has made its decision', 0, 'Correct. "Its" shows belonging, and a committee can be singular.'], '. ', ['Less students', 1, 'It should be "fewer students". Use "fewer" for things you can count.'], ' will take the bus next year, ', ['and the route will be shorter', 0, 'Correct. Two linked ideas, joined by "and".'], '. We ', ['should of been asked', 1, 'It should be "should have". It only sounds like "of" when you say it quickly.'], ' ', ['first, nobody was', 1, 'A comma splice: two full sentences joined by a comma. Use a semicolon or "but".'], '. The head teacher, ', ['who we trusted', 0, 'Fine in most writing. "Whom we trusted" is the more formal version.'], ', has not replied to ', ['any of the students letters', 1, 'It needs an apostrophe: "the students\' letters". After the s, because there are many students.'], '.',
      ])],
    ],
    'Creative writing': [
      ['Techniques that lift', ladder('Turn a flat line into a scene', 'Each version changes one thing.', [
        ['The old man was lonely.', 'Telling. The reader has nothing to do.'],
        ['The old man *laid the table for two*.', 'Showing. We work out the loneliness, so we feel it.'],
        ['The old man laid the table for two, *then put one plate back*.', 'A small action adds a story: someone used to be there.'],
        ['The old man laid the table for two, then put one plate back, *quietly, as if someone might hear*.', 'The last detail hints that he is embarrassed, or still pretending. Stop here. Another adjective would weaken it.'],
      ])],
    ],
  },
  history: {
    'Industry, trade and labour': [
      ['Effects on daily life', spot('Read like a historian', 'An invented factory inspector\'s report from the 1830s. Tap the three details that are evidence of working conditions.', [
        ['The mill stands beside the river', 0, 'Useful for why it was built there (water power), but not for conditions.'], '. I found ', ['children of nine who had been at work since five in the morning', 1, 'It gives ages and hours, which can be checked against other reports and against the law.'], '. ', ['The owner is a gentleman of excellent character', 0, 'The inspector\'s opinion. It may tell us more about how inspectors saw owners.'], '. ', ['The machines had no guards', 1, 'A direct observation about safety.'], ', and ', ['two of the girls had lost fingers', 1, 'It shows the result of the missing guards. Ask whether this mill was typical.'], '.',
      ])],
    ],
    'Between the wars': [
      ['Germany', ladder('Explain, do not list', 'Why did support for the Nazis grow after 1929?', [
        ['There was a depression and people voted for Hitler.', 'Two facts side by side. The link between them is missing.'],
        ['*The Depression left about six million Germans unemployed by early 1932*, and people voted for Hitler.', 'Precise knowledge, but still no explanation.'],
        ['The Depression left about six million Germans unemployed by early 1932. *This made people lose faith in the Weimar parties, which seemed unable to act*, so more voted for Hitler.', 'It explains how one thing led to the other.'],
        ['The Depression left about six million Germans unemployed by early 1932. This made people lose faith in the Weimar parties, which seemed unable to act, so more voted for Hitler. *However, votes alone did not make him Chancellor: conservative politicians chose him in January 1933, believing they could control him.*', 'It adds a second cause and weighs it against the first. That is a judgement.'],
      ])],
    ],
    Communicating: [
      ['Writing a good history essay', ladder('Reach a judgement', 'The question: was the Montgomery bus boycott a turning point?', [
        ['Yes, it was very important.', 'A claim with nothing behind it.'],
        ['Yes, *because segregation on Montgomery\'s buses ended in 1956*.', 'A reason, with a date.'],
        ['*It was a turning point to some extent.* Segregation on Montgomery\'s buses ended in 1956, *and it showed that large, peaceful protest could work*.', '"To some extent" sets up a balanced answer, and it now covers wider effects.'],
        ['It was a turning point to some extent. Segregation on Montgomery\'s buses ended in 1956, and it showed that large, peaceful protest could work. *However, it took a Supreme Court ruling as well, and most of the South stayed segregated until the 1960s. So it changed the method of protest more than it changed the law.*', 'It gives the other side, then decides. The last sentence is the judgement.'],
      ])],
    ],
    'Working with sources': [
      ['Evaluating a source', explore('source', 'Useful for what?')],
      ['Types of source', spot('Hear the bias', 'An invented speech by a minister in 1916. Tap the four phrases chosen to persuade.', [
        'Our ', ['brave lads', 1, '"Lads" is affectionate and "brave" leaves no room for fear. It makes criticism feel like disloyalty.'], ' crossed the river ', ['on Tuesday morning', 0, 'A neutral fact that could be checked.'], '. The enemy, ', ['cowardly as ever', 1, 'An insult, not information.'], ', withdrew ', ['about two miles', 0, 'A measurement. It could still be exaggerated, so check it.'], '. Losses were ', ['regrettable but light', 1, 'It gives no number. Vagueness is often where the limitation of a source lies.'], '. ', ['Every honest citizen', 1, 'It suggests that anyone who disagrees is dishonest.'], ' will want to buy war bonds.',
      ])],
    ],
  },
  geography: {
    'Tropical storms': [['Cross-section', explore('storm', 'Feed a storm')]],
    Glaciers: [['Glacial landforms', sort('Made by wearing away or by dropping?', ['Erosion', 'Deposition'], [
      ['U-shaped valley', 0, 'Ice fills the whole valley and scrapes its floor and sides.'],
      ['Terminal moraine', 1, 'Rock dropped at the furthest point the ice reached.'],
      ['Corrie', 0, 'A hollow deepened by rotating ice.'],
      ['Drumlin', 1, 'A smooth hill of material shaped under moving ice.'],
      ['Arête', 0, 'The sharp ridge left between two corries.'],
      ['Erratic', 1, 'A boulder carried from somewhere else and left behind.'],
    ])]],
    'Cities and settlement': [['The Burgess model', sort('Where in the city?', ['Centre (CBD)', 'Inner city', 'Outer suburbs'], [
      ['Head offices and the busiest shops', 0, 'They pay the highest rents to be easiest to reach.'],
      ['Old factories turned into flats', 1, 'Industry left, and the buildings were reused.'],
      ['Detached houses with gardens', 2, 'Land is cheaper, so homes take up more of it.'],
      ['Rows of small, tightly packed older homes', 1, 'Built for factory workers who walked to work.'],
      ['A retail park with a huge car park', 2, 'It needs cheap space and a main road.'],
      ['Many tall buildings and few residents', 0, 'Expensive land means building upwards.'],
    ])]],
    'Fieldwork and investigating': [['Common fieldwork', sort('Which kind of sampling?', ['Random', 'Systematic', 'Stratified'], [
      ['Measuring pebbles every 10 metres along a beach', 1, 'A regular interval.'],
      ['Using a random number generator to choose grid squares', 0, 'Every square has an equal chance.'],
      ['Asking 6 teenagers and 4 adults because the town is 60% teenagers', 2, 'The sample matches the groups in the population.'],
      ['Stopping every fifth person', 1, 'A fixed pattern.'],
      ['Drawing street names out of a hat', 0, 'Chance decides, so there is no bias in the choice.'],
    ])]],    'Plate tectonics': [['What happens where', explore('plates', 'Move the plates')]],
    Coasts: [['How a headland', explore('headland', 'Wear away a headland')]],
    'Weather and climate': [['Climate graph', explore('climateGraph', 'Name that climate')]],
    Development: [['Wealth and life', explore('hdi', 'Build a country\'s HDI')]],
    Communicating: [
      ['Describing data', ladder('Describe a graph', 'A graph of a city\'s population: 1 million in 1980, 1.2 million in 2000, 3 million in 2020.', [
        ['The population goes up.', 'True, but it could describe a thousand graphs.'],
        ['The population goes up *from 1 million in 1980 to 3 million in 2020*.', 'Evidence, with units and dates.'],
        ['The population *tripled*, from 1 million in 1980 to 3 million in 2020.', 'It uses the figures instead of just copying them.'],
        ['The population tripled, from 1 million in 1980 to 3 million in 2020. *Most of the growth came after 2000: it rose by only 0.2 million in the first 20 years, then by 1.8 million in the next 20.*', 'It notices that the rate changed. Pointing out where a pattern changes is what lifts a description.'],
      ])],
    ],
  },
  french: {
    'Past tenses': [
      ['Both past tenses', spot('Une soirée ratée', 'Tap the four verbs in the passé composé (finished events).', [
        'Samedi soir, ', ['il faisait froid', 0, 'Imperfect. It sets the scene.'], ' et ', ['nous attendions', 0, 'Imperfect. The waiting was going on in the background.'], ' le bus. Soudain, ', ['mon téléphone a sonné', 1, '"Soudain" signals one event that interrupts: a sonné.'], '. ', ['C\'était', 0, 'Imperfect of être, describing who it was.'], ' ma sœur : ', ['elle avait', 0, 'Imperfect of avoir. A state, not an event.'], ' peur. ', ['Je suis rentré', 1, 'Rentrer takes être, so watch the agreement: a girl would write "rentrée".'], ' tout de suite et ', ['j\'ai trouvé', 1, 'One finished action.'], ' le chat dans la machine à laver. ', ['On a beaucoup ri', 1, 'Passé composé of rire. "Beaucoup" goes between the two parts.'], '.',
      ])],
    ],
    'Connectives and opinions': [
      ['Build a better sentence', ladder('Stretch it: le collège', 'Each step adds one thing the examiner is looking for.', [
        ['J\'aime mon collège.', 'I like my school. Correct, but basic.'],
        ['J\'aime mon collège *parce que les profs sont patients*.', 'A reason.'],
        ['J\'aime mon collège parce que les profs sont patients, *même si les journées sont trop longues*.', 'A contrast. "Même si" (even if) takes the indicative.'],
        ['J\'aime mon collège parce que les profs sont patients, même si les journées sont trop longues. *Avant, je détestais les maths, mais maintenant je les trouve utiles.*', 'A past tense, a contrast with now, and a pronoun: les.'],
        ['J\'aime mon collège parce que les profs sont patients, même si les journées sont trop longues. Avant, je détestais les maths, mais maintenant je les trouve utiles. *Si j\'étais directeur, les cours commenceraient à dix heures.*', 'If I were headteacher, lessons would start at ten. Imperfect after si, then the conditional.'],
      ])],
    ],
    'People and relationships': [
      [null, spot('Qui s\'entend bien ?', 'Tap the three phrases that show a good relationship.', [
        ['Je peux tout dire à ma tante', 1, 'I can tell my aunt anything. That is trust, without the word "confiance".'], '. Avec mon père, ', ['on se dispute pour un rien', 0, 'We argue over nothing. "Pour un rien" is worth learning.'], ', mais ', ['il est toujours là quand j\'ai besoin de lui', 1, 'He is always there when I need him. The "mais" turns the sentence round.'], '. Mon frère ', ['ne range jamais ses affaires', 0, 'He never tidies his things. A complaint.'], ', pourtant ', ['on se marre bien ensemble', 1, 'We have a good laugh together. "Se marrer" is informal, so keep it out of a formal letter.'], '.',
      ])],
    ],
    'School and work': [
      [null, ladder('Stretch it: un petit boulot', 'Start with one simple sentence and build.', [
        ['Je travaille dans un café.', 'I work in a café.'],
        ['Je travaille dans un café *le samedi depuis six mois*.', 'How often and for how long. "Depuis" goes with the present tense.'],
        ['Je travaille dans un café le samedi depuis six mois *pour gagner un peu d\'argent*.', 'A purpose: pour + infinitive.'],
        ['Je travaille dans un café le samedi depuis six mois pour gagner un peu d\'argent. *C\'est fatigant, mais cela m\'a appris à parler aux clients.*', 'An opinion, then what it taught you.'],
        ['Je travaille dans un café le samedi depuis six mois pour gagner un peu d\'argent. C\'est fatigant, mais cela m\'a appris à parler aux clients. *Plus tard, j\'aimerais ouvrir mon propre restaurant.*', 'A future wish in the conditional. Three time frames in three sentences.'],
      ])],
    ],
    'Health and lifestyle': [
      [null, spot('De bonnes habitudes ?', 'Tap the three things that are now in the past.', [
        ['Je ne fume plus', 1, 'Ne... plus means "no longer". They used to smoke.'], ' et ', ['je fais du sport deux fois par semaine', 0, 'Present tense: a habit now.'], '. ', ['Avant, je me couchais à deux heures du matin', 1, '"Avant" and the imperfect show an old habit.'], ', donc ', ['j\'étais toujours crevé', 1, 'I was always worn out. "Crevé" is informal.'], '. ', ['J\'essaie de', 0, 'Present: I am trying to.'], ' manger moins de sucre, mais ', ['c\'est loin d\'être facile', 0, 'It is far from easy. An opinion about now.'], '.',
      ])],
    ],
    'Technology and media': [
      [null, spot('Pour ou contre les écrans ?', 'Tap the three arguments against.', [
        ['Les réseaux sociaux nous permettent de rester en contact', 0, 'An advantage: they allow us to stay in touch.'], ', mais ', ['on y perd un temps fou', 1, 'We waste a huge amount of time on them. "Y" stands for "sur les réseaux".'], '. ', ['Il est plus facile d\'apprendre une langue en ligne', 0, 'An advantage.'], ', cependant ', ['de fausses informations circulent sans contrôle', 1, 'False information spreads unchecked.'], '. À mon avis, ', ['on ne sait plus s\'ennuyer', 1, 'We no longer know how to be bored. A subtle criticism that is easy to miss.'], '.',
      ])],
    ],
    'Global issues and environment': [
      [null, ladder('Stretch it: la planète', 'From a slogan to an argument.', [
        ['Il faut protéger la planète.', 'We must protect the planet. True, but everyone writes it.'],
        ['Il faut protéger la planète *en utilisant moins de plastique*.', 'How: en + present participle ("by using").'],
        ['Il faut protéger la planète en utilisant moins de plastique, *car il met des siècles à se décomposer*.', 'A reason: it takes centuries to break down.'],
        ['Il faut protéger la planète en utilisant moins de plastique, car il met des siècles à se décomposer. *Bien que ce soit difficile, chacun peut faire un effort.*', '"Bien que" takes the subjunctive: soit.'],
      ])],
    ],
    'Travel and culture': [
      [null, spot('Des vacances mitigées', 'Tap the three things that went wrong.', [
        ['Notre vol a été retardé de six heures', 1, 'Our flight was delayed by six hours.'], ', mais ', ['l\'hôtel donnait sur la mer', 0, 'It overlooked the sea. "Donner sur" has nothing to do with giving here.'], '. ', ['La climatisation ne marchait pas', 1, 'The air conditioning was not working. "Marcher" also means "to work" for machines.'], ' et ', ['j\'ai attrapé un coup de soleil', 1, 'I got sunburnt.'], '. Malgré tout, ', ['j\'y retournerais volontiers', 0, 'I would happily go back. "Malgré tout" (in spite of everything) warns you the opinion is about to turn.'], '.',
      ])],
    ],
    'False friends': [
      [null, spot('Mind the trap', 'Tap the four words that do not mean what they look like in English.', [
        ['Actuellement', 1, 'It means "currently". "Actually" is "en fait".'], ', ma sœur est à ', ['l\'université', 0, 'A true friend: university.'], '. Elle passe ses journées à la ', ['librairie', 1, 'A bookshop. A library is "une bibliothèque".'], ', parce qu\'elle doit ', ['passer un examen', 1, 'To sit an exam. To pass it is "réussir".'], ' ', ['important', 0, 'A true friend: important.'], ' en juin. Elle est très ', ['sensible', 1, 'Sensitive. "Sensible" in English is "raisonnable".'], ', alors je lui envoie des messages gentils.',
      ])],
    ],
  },
  spanish: {
    'Past tenses': [
      ['Both past tenses', spot('Una noche fatal', 'Tap the four verbs in the preterite (finished events).', [
        'El sábado por la noche ', ['hacía frío', 0, 'Imperfect. It sets the scene.'], ' y ', ['esperábamos', 0, 'Imperfect. The waiting was going on in the background.'], ' el autobús. De repente, ', ['sonó mi móvil', 1, '"De repente" signals one event that interrupts: sonó.'], '. ', ['Era', 0, 'Imperfect of ser, describing who it was.'], ' mi hermana y ', ['tenía miedo', 0, 'Imperfect. A state, not an event.'], '. ', ['Volví a casa', 1, 'One finished action.'], ' enseguida y ', ['encontré', 1, 'One finished action.'], ' al gato en la lavadora. ', ['Nos reímos mucho', 1, 'Preterite of reírse. It looks like the present, so the story tells you which it is.'], '.',
      ])],
    ],
    'Connectives and opinions': [
      ['Build a better sentence', ladder('Stretch it: el instituto', 'Each step adds one thing the examiner is looking for.', [
        ['Me gusta mi instituto.', 'I like my school. Correct, but basic.'],
        ['Me gusta mi instituto *porque los profesores son pacientes*.', 'A reason.'],
        ['Me gusta mi instituto porque los profesores son pacientes, *aunque las clases son demasiado largas*.', 'A contrast. "Aunque" takes the indicative when you state a fact.'],
        ['Me gusta mi instituto porque los profesores son pacientes, aunque las clases son demasiado largas. *Antes odiaba las matemáticas, pero ahora me parecen útiles.*', 'A past habit, a contrast with now, and a gustar-type verb.'],
        ['Me gusta mi instituto porque los profesores son pacientes, aunque las clases son demasiado largas. Antes odiaba las matemáticas, pero ahora me parecen útiles. *Si fuera director, las clases empezarían a las diez.*', 'If I were headteacher, lessons would start at ten. Imperfect subjunctive after si, then the conditional.'],
      ])],
    ],
    'People and relationships': [
      [null, spot('¿Quién se lleva bien?', 'Tap the three phrases that show a good relationship.', [
        ['A mi tía se lo cuento todo', 1, 'I tell my aunt everything. That is trust, without the word "confianza".'], '. Con mi padre ', ['discuto por cualquier tontería', 0, 'I argue over any silly thing.'], ', pero ', ['siempre está ahí cuando lo necesito', 1, 'He is always there when I need him. The "pero" turns the sentence round.'], '. Mi hermano ', ['nunca recoge sus cosas', 0, 'He never picks up his things. A complaint.'], '; sin embargo, ', ['nos reímos mucho juntos', 1, 'We laugh a lot together.'], '.',
      ])],
    ],
    'School and work': [
      [null, ladder('Stretch it: un trabajo a tiempo parcial', 'Start with one simple sentence and build.', [
        ['Trabajo en una cafetería.', 'I work in a café.'],
        ['Trabajo en una cafetería *los sábados desde hace seis meses*.', 'How often and for how long. "Desde hace" goes with the present tense.'],
        ['Trabajo en una cafetería los sábados desde hace seis meses *para ganar un poco de dinero*.', 'A purpose: para + infinitive.'],
        ['Trabajo en una cafetería los sábados desde hace seis meses para ganar un poco de dinero. *Es agotador, pero me ha enseñado a tratar con los clientes.*', 'An opinion, then what it taught you.'],
        ['Trabajo en una cafetería los sábados desde hace seis meses para ganar un poco de dinero. Es agotador, pero me ha enseñado a tratar con los clientes. *En el futuro me gustaría abrir mi propio restaurante.*', 'A future wish in the conditional. Three time frames in three sentences.'],
      ])],
    ],
    'Health and lifestyle': [
      [null, spot('¿Buenos hábitos?', 'Tap the three things that are now in the past.', [
        ['Ya no fumo', 1, '"Ya no" means "no longer". They used to smoke.'], ' y ', ['hago deporte dos veces por semana', 0, 'Present tense: a habit now.'], '. ', ['Antes me acostaba a las dos de la mañana', 1, '"Antes" and the imperfect show an old habit.'], ', así que ', ['siempre estaba hecho polvo', 1, 'I was always worn out. Informal: literally "made dust".'], '. ', ['Intento', 0, 'Present: I try to.'], ' comer menos azúcar, pero ', ['no es nada fácil', 0, 'It is not at all easy. An opinion about now.'], '.',
      ])],
    ],
    'Technology and media': [
      [null, spot('¿A favor o en contra de las pantallas?', 'Tap the three arguments against.', [
        ['Las redes sociales nos permiten mantener el contacto', 0, 'An advantage: they allow us to stay in touch.'], ', pero ', ['perdemos muchísimo tiempo en ellas', 1, 'We waste a huge amount of time on them.'], '. ', ['Es más fácil aprender un idioma en línea', 0, 'An advantage.'], '; sin embargo, ', ['circulan noticias falsas sin ningún control', 1, 'Fake news spreads unchecked. The verb comes first, which is normal in Spanish.'], '. En mi opinión, ', ['ya no sabemos aburrirnos', 1, 'We no longer know how to be bored. A subtle criticism that is easy to miss.'], '.',
      ])],
    ],
    'Global issues and environment': [
      [null, ladder('Stretch it: el planeta', 'From a slogan to an argument.', [
        ['Hay que proteger el planeta.', 'We must protect the planet. True, but everyone writes it.'],
        ['Hay que proteger el planeta *usando menos plástico*.', 'How: the gerund ("by using").'],
        ['Hay que proteger el planeta usando menos plástico, *ya que tarda siglos en descomponerse*.', 'A reason: it takes centuries to break down.'],
        ['Hay que proteger el planeta usando menos plástico, ya que tarda siglos en descomponerse. *Aunque sea difícil, todos podemos hacer un esfuerzo.*', '"Aunque" with the subjunctive (sea) means "even if it is hard".'],
      ])],
    ],
    'Travel and culture': [
      [null, spot('Unas vacaciones regulares', 'Tap the three things that went wrong.', [
        ['Nuestro vuelo se retrasó seis horas', 1, 'Our flight was delayed by six hours.'], ', pero ', ['el hotel daba al mar', 0, 'It overlooked the sea. "Dar a" has nothing to do with giving here.'], '. ', ['El aire acondicionado no funcionaba', 1, 'The air conditioning was not working.'], ' y ', ['me quemé con el sol', 1, 'I got sunburnt.'], '. A pesar de todo, ', ['volvería sin dudarlo', 0, 'I would go back without a second thought. "A pesar de todo" (in spite of everything) warns you the opinion is about to turn.'], '.',
      ])],
    ],
    'False friends': [
      [null, spot('Mind the trap', 'Tap the four words that do not mean what they look like in English.', [
        ['Actualmente', 1, 'It means "currently". "Actually" is "en realidad".'], ' mi hermana está en ', ['la universidad', 0, 'A true friend: university.'], '. Tiene un examen ', ['importante', 0, 'A true friend: important.'], ' y está un poco ', ['constipada', 1, 'She has a cold. It has nothing to do with digestion.'], '. Ayer fue a la ', ['librería', 1, 'A bookshop. A library is "una biblioteca".'], ' y compró una novela de mucho ', ['éxito', 1, 'Success. An exit is "una salida".'], '.',
      ])],
    ],
  },
}
