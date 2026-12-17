// History and geography mock papers. Unlike the sciences, these have a fixed
// shape: Investigating (B), Communicating (A, C), Sources (D) and an Essay
// (A, C, D) on the same topic as the sources. 80 marks.
//
// Historical sources are out-of-copyright originals, checked against the full
// text. Geography data is from Our World in Data (CC BY). Anything written for
// these papers, rather than quoted, is labelled `written: true`.

/* ---------- Investigating: questions that rotate in the middle ---------- */

// One question per group at most; the chosen set adds up to 12 marks.
// `order` keeps them in the sequence an investigation would follow.
export const INVESTIGATING_POOL = [
  {
    id: 'sub-concept', group: 'sub', order: 1, marks: 2, command: 'Formulate',
    prompt: ({ concept }) => `one sub-question that explores the concept of ${concept}.`,
    markscheme: ({ concept }) => [
      '1 mark: a relevant sub-question that helps to answer the research question',
      `1 mark: the sub-question clearly deals with ${concept}`,
    ],
    reject: ['a question that only repeats the research question'],
  },
  {
    id: 'sub-two', group: 'sub', order: 1, marks: 2, command: 'Formulate',
    prompt: () => 'two sub-questions that would help you to answer your research question.',
    markscheme: () => ['1 mark for each relevant sub-question, up to 2', 'The two must cover different parts of the research question'],
  },
  {
    id: 'context', group: 'type', order: 2, marks: 1, command: 'State',
    prompt: () => 'one MYP global context that fits your research question.',
    markscheme: () => ['1 mark: a correctly named global context, for example Fairness and development, or Globalization and sustainability'],
    reject: ['a key concept, such as change or systems'],
  },
  {
    id: 'related', group: 'type', order: 2, marks: 1, command: 'Identify',
    prompt: () => 'one related concept, other than any named in the statement of inquiry, that your research question explores.',
    markscheme: ({ subject }) => [
      `1 mark: a suitable related concept, for example ${subject === 'history' ? 'causality, significance or perspective' : 'sustainability, scale or processes'}`,
    ],
  },
  {
    id: 'sources-two', group: 'sources', order: 3, marks: 2, command: 'Identify',
    prompt: () => 'one primary source and one secondary source you could use.',
    markscheme: () => [
      '1 mark: a specific primary source, created at the time or collected by you',
      '1 mark: a specific secondary source, created later or by someone else using other evidence',
    ],
    reject: ['"a book" or "the internet" with no detail'],
  },
  {
    id: 'sources-one', group: 'sources', order: 3, marks: 3, command: 'Describe',
    prompt: () => 'one primary source that would help you, and what you could learn from it.',
    markscheme: () => [
      '1 mark: names a specific, realistic primary source',
      '1 mark: says what information it contains',
      '1 mark: links that information to the research question',
    ],
  },
  {
    id: 'methods-three', group: 'methods', order: 4, marks: 3, command: 'List',
    prompt: () => 'three research methods you could use to gather information.',
    markscheme: ({ subject }) => [
      '1 mark for each suitable method, up to 3',
      subject === 'history'
        ? 'For example: interviews, archive research, online research, a review of academic writing, analysing artefacts'
        : 'For example: questionnaires, interviews, field sketches, traffic or pedestrian counts, taking measurements, using census data',
    ],
    reject: ['sources instead of methods. "A textbook" is a source; "reviewing academic writing" is a method'],
  },
  {
    id: 'methods-two', group: 'methods', order: 4, marks: 2, command: 'State',
    prompt: () => 'two research methods that would suit this investigation.',
    markscheme: () => ['1 mark for each suitable method, up to 2', 'One could produce numbers and the other opinions, but this is not required'],
    reject: ['sources instead of methods, such as "a website" or "a newspaper"'],
  },
  {
    id: 'justify-method', group: 'justify', order: 5, marks: 4, command: 'Explain',
    prompt: () => 'why one research method is the most appropriate for your investigation.',
    markscheme: () => [
      '1 mark: names a genuine research method',
      '1 mark: says what information it would collect',
      '1 mark: explains how that information helps to answer the research question',
      '1 mark: explains why it is better than another method',
    ],
    reject: ['an answer about a source rather than a method scores 0'],
  },
  {
    id: 'strength-weakness', group: 'justify', order: 5, marks: 4, command: 'Explain',
    prompt: () => 'one strength and one weakness of using interviews in your investigation.',
    markscheme: () => [
      '2 marks: a strength (1), explained with a link to the investigation (1)',
      '2 marks: a weakness (1), explained with a link to the investigation (1)',
      'For example: follow-up questions give detailed opinions; people may forget, exaggerate or only represent one view',
    ],
  },
  {
    id: 'plan', group: 'plan', order: 6, marks: 4, command: 'Outline',
    prompt: () => 'an action plan for your investigation in four steps.',
    markscheme: () => [
      '1 mark for each relevant step in a logical order, up to 4',
      'Strong plans give timings and cover research, checking sources, organising findings and reaching a conclusion',
    ],
    reject: ['steps that would fit any project, such as "do research", with no detail'],
  },
  {
    id: 'challenge', group: 'challenge', order: 7, marks: 2, command: 'Outline',
    prompt: () => 'one challenge you may face in this investigation and how you would deal with it.',
    markscheme: () => ['1 mark: a realistic challenge', '1 mark: a sensible way to deal with it ("so I would...")'],
  },
  {
    id: 'ethics', group: 'challenge', order: 7, marks: 2, command: 'Outline',
    prompt: () => 'one ethical issue you would need to consider when collecting information from people.',
    markscheme: () => [
      '1 mark: a relevant issue, such as consent, privacy, sensitive memories or fair representation',
      '1 mark: how it affects what you would do',
    ],
  },
  {
    id: 'record', group: 'record', order: 8, marks: 2, command: 'Outline',
    prompt: () => 'how you would record and organise the information you collect.',
    markscheme: () => ['1 mark: a suitable way to record it, such as a table, notes under each sub-question or a spreadsheet', '1 mark: how this helps to answer the research question or to reference sources'],
  },
  {
    id: 'reliable', group: 'record', order: 8, marks: 3, command: 'Explain',
    prompt: () => 'how you would check that the information you collect is reliable.',
    markscheme: () => [
      '1 mark: a checking method, such as comparing it with other sources',
      '1 mark: what you would look for, such as author, date, purpose or sample size',
      '1 mark: why this makes your conclusion stronger',
    ],
  },
]

const EVALUATE_BANDS = [
  ['7-8', 'Detailed strengths and weaknesses, backed up with specific examples from the project, and a clear overall judgement'],
  ['5-6', 'Explains both strengths and weaknesses with some examples. The judgement may be brief'],
  ['3-4', 'Describes some strengths or weaknesses, with limited reference to the project'],
  ['1-2', 'Simple statements about the project with little or no support'],
]

/* ---------- Investigating: statements of inquiry ---------- */

export const INQUIRIES = [
  {
    id: 'h-work', subject: 'history', concept: 'change',
    soi: 'New technologies change how people live and work.',
    project: {
      question: 'How did railways change daily life in Britain between 1830 and 1900?',
      groups: [
        ['Primary sources', [
          'A railway timetable from 1850',
          "A letter from a landowner in 1835, objecting to a line being built across the family's land",
          'A railway company poster from the 1890s, advertising day trips to the seaside',
        ]],
        ['Secondary sources', [
          "A historian's book on transport and everyday life in Victorian Britain",
          'A model railway fan page with no author or references',
          'A short encyclopedia entry on "Trains"',
        ]],
      ],
    },
    look: [
      'Strengths: a focused question with dates; primary sources from the start, middle and end of the period; a specialist book that matches the question',
      'Weaknesses: the landowner had a personal reason to object; the poster was made to sell tickets; the fan page cannot be checked; the encyclopedia entry is too general',
      'Missing: the voices of ordinary passengers or railway workers',
    ],
  },
  {
    id: 'h-identity', subject: 'history', concept: 'identity',
    soi: 'Governments use communication to shape identity and win support.',
    project: {
      question: 'How effective were posters in persuading men to join the British Army between 1914 and 1916?',
      groups: [
        ['Primary sources', [
          'Three government recruitment posters from 1914 and 1915',
          'Monthly army enlistment figures for 1914 to 1916',
          'An interview recorded in 1975 with a man who joined up in 1914',
        ]],
        ['Secondary sources', [
          'A university article on why men volunteered in 1914',
          'A website selling copies of wartime posters',
          'A film about the First World War, made in 2017',
        ]],
      ],
    },
    look: [
      'Strengths: a focused question; posters and enlistment figures can be compared; the university article considers other reasons for joining',
      "Weaknesses: posters show the government's message, not its effect; the 1975 interview relies on memory 60 years later; the shop wants to sell; the film is made to entertain",
      'Missing: evidence to separate the effect of posters from friends, pay or patriotism',
    ],
  },
  {
    id: 'h-exchange', subject: 'history', concept: 'global interactions',
    soi: 'Trade and exchange between peoples transform cultures over time.',
    project: {
      question: 'How did the Silk Roads change life in the Chinese city of Chang\'an during the Tang dynasty?',
      groups: [
        ['Primary sources', [
          'Pottery figures of camels and foreign merchants, found in Tang tombs',
          'A Tang poem describing a busy market',
          'Coins from Persia found near the city',
        ]],
        ['Secondary sources', [
          'A museum catalogue on Tang China, written by specialists',
          'A travel company blog called "Walk the Silk Road!"',
          'A video on world trade from ancient times to today',
        ]],
      ],
    },
    look: [
      'Strengths: a focused place and period; several types of primary source; coins and figures are physical evidence of contact; the catalogue is written by specialists',
      'Weaknesses: tomb figures mostly reflect wealthy families; a poem may exaggerate; the blog is trying to sell holidays; the video covers far too long a period',
      'Missing: written records of trade, and evidence about ordinary people',
    ],
  },
  {
    id: 'h-equality', subject: 'history', concept: 'power',
    soi: 'People challenge systems of power to gain equality.',
    project: {
      question: 'How important was the Salt March of 1930 in the campaign for Indian independence?',
      groups: [
        ['Primary sources', [
          "Gandhi's letter to the Viceroy, written before the march",
          'A report by an American journalist who saw protesters being beaten',
          'A British official\'s telegram about arrests',
        ]],
        ['Secondary sources', [
          'A historian\'s biography of Gandhi',
          'A quotes website with no dates or references',
          'A school textbook with one page on India',
        ]],
      ],
    },
    look: [
      'Strengths: a focused question about importance; Indian, American and British viewpoints; a detailed biography',
      'Weaknesses: the letter gives only Gandhi\'s aims; the official may defend the government; quotations cannot be checked; one textbook page lacks depth',
      'Missing: sources on other causes of independence, such as the Second World War, which are needed to judge importance',
    ],
  },
  {
    id: 'g-transport', subject: 'geography', concept: 'systems',
    soi: 'Growing cities need systems that use resources sustainably.',
    project: {
      question: 'How does traffic affect air quality around our school?',
      groups: [
        ['How they collected data', [
          'Counted vehicles at the school gate from 7:30 to 8:00 on one Monday',
          'Measured air quality at the gate with a phone app',
          'Asked 12 friends whether they thought the air was polluted',
        ]],
        ['Secondary sources', [
          'City government air quality readings for the past five years',
          'A car manufacturer\'s web page about "cleaner driving"',
          'A news article on pollution in another country',
        ]],
      ],
    },
    look: [
      'Strengths: a focused, local question that can be tested; traffic and air quality measured in the same place; government data covers a long period',
      'Weaknesses: one morning is not representative; a phone app may be inaccurate; 12 friends is a small, biased sample; the manufacturer wants to sell cars',
      'Improvement: repeat at different times, days and distances from the road',
    ],
  },
  {
    id: 'g-river', subject: 'geography', concept: 'processes',
    soi: 'Natural processes shape where and how communities live.',
    project: {
      question: 'How does the speed of our local river change as it flows downstream?',
      groups: [
        ['How they collected data', [
          'Timed an orange floating over 10 metres, once at each of three sites',
          'Measured the width and depth of the river at each site',
          'Took photographs and drew a labelled field sketch at each site',
        ]],
        ['Secondary sources', [
          'A topographic map of the river valley',
          'River flow data from the national environment agency',
          'A fishing forum where users discuss the river',
        ]],
      ],
    },
    look: [
      'Strengths: a clear question with a measurable answer; several measurements at each site; official flow data to compare with',
      'Weaknesses: each float was timed only once; three sites are too few to show a pattern; the orange could catch on rocks; the forum is opinion',
      'Improvement: repeat each timing at least three times, take an average and use more evenly spaced sites',
    ],
  },
  {
    id: 'g-tourism', subject: 'geography', concept: 'global interactions',
    soi: 'Global connections change places in unequal ways.',
    project: {
      question: 'Who benefits most from tourism in our coastal town?',
      groups: [
        ['How they collected data', [
          'Interviewed the managers of three large hotels',
          'Gave a questionnaire to 60 tourists on the beach in August',
          'Mapped the shops and restaurants along the seafront',
        ]],
        ['Secondary sources', [
          'Town council figures on jobs by industry',
          'The town tourist board\'s "Why visit us?" brochure',
          'Average house prices over the past 20 years',
        ]],
      ],
    },
    look: [
      'Strengths: interviews, questionnaires and mapping give different types of data; 60 is a reasonable sample; job and house price figures show change over time',
      'Weaknesses: hotel managers benefit from tourism; August is peak season; tourists may not know who benefits; the brochure only shows positives',
      'Missing: the views of residents, hotel staff and small businesses, which the question needs',
    ],
  },
  {
    id: 'g-land', subject: 'geography', concept: 'sustainability',
    soi: 'Decisions about land use change environments and communities.',
    project: {
      question: 'Should the woodland near our town be cleared to build new homes?',
      groups: [
        ['How they collected data', [
          'Counted plant species in five one-metre squares inside the woodland',
          'Interviewed the leader of the "Save Our Woods" campaign',
          'Put an online survey on the campaign\'s social media page (210 replies)',
        ]],
        ['Secondary sources', [
          'The town council\'s report on how many homes are needed',
          'A satellite image of the area',
          'The building company\'s leaflet about the new homes',
        ]],
      ],
    },
    look: [
      'Strengths: combines environmental and human data; fieldwork in the woodland itself; the council report covers the need for homes',
      'Weaknesses: the survey mostly reached campaign supporters, so a large sample is still biased; five squares may miss many species; the leaflet is promotional',
      'Missing: the views of people who need homes, and alternative sites',
    ],
  },
]

/* ---------- Communicating: a text for a given audience ---------- */

const COMMUNICATE_BANDS = {
  A: [
    ['5-6', 'Detailed, accurate knowledge with specific examples, names and dates, all linked to the question'],
    ['3-4', 'Some accurate knowledge and at least one example, but parts are general'],
    ['1-2', 'Limited or vague knowledge'],
  ],
  C: [
    ['10-12', 'Convincing as this type of text, with language and tone well suited to the audience. Clearly structured and covers every bullet point'],
    ['7-9', 'Mostly suits the text type and audience. Organised, and covers most of the bullet points'],
    ['4-6', 'Some features of the text type, but reads more like an essay or misses bullet points'],
    ['1-3', 'Little awareness of the text type or audience. Hard to follow'],
  ],
}

export const TEXT_TASKS = [
  {
    id: 'h-speech-leader', subject: 'history', context: 'Identities and relationships',
    contextQuestion: 'Who are we, and how do our beliefs and relationships shape us?',
    setup: 'Choose a significant individual from your MYP history studies. A city council is deciding whose statue should stand in its main square.',
    task: "Write a speech to the council, explaining how your chosen individual changed other people's lives.",
    must: ['who the individual was and the time they lived in', 'specific actions they took', 'the effects on other people, including any criticism', 'a closing appeal to the council'],
    hints: ['Suitable choices include Nelson Mandela, Emmeline Pankhurst, Mahatma Gandhi, Florence Nightingale or Simón Bolívar', 'Speech features: addresses the council directly, uses persuasive techniques, has a clear opening and close', 'Links to identities and relationships, such as how the person changed how a group saw itself'],
  },
  {
    id: 'h-article-tech', subject: 'history', context: 'Scientific and technical innovation',
    contextQuestion: 'How do people use their understanding of science and technology?',
    setup: 'Choose an invention or technological development from your MYP history studies.',
    task: 'Write an article for a history magazine read by 12 to 14 year olds, explaining why this development mattered.',
    must: ['what life was like before it', 'how and why it was developed', 'specific examples of its effects', 'a conclusion about its importance'],
    hints: ['Suitable choices include the steam engine, the printing press, the telegraph, the railway or the atomic bomb', 'Article features: headline, short opening that hooks the reader, subheadings, vocabulary a 12 year old would understand', 'Covers negative effects as well as positive ones'],
  },
  {
    id: 'h-podcast-conflict', subject: 'history', context: 'Orientation in space and time',
    contextQuestion: 'What are the turning points in human history?',
    setup: 'Choose a conflict from your MYP history studies that was a turning point.',
    task: 'Write the script for a podcast episode for adults who know little about the conflict, explaining why it was a turning point.',
    must: ['the context and causes of the conflict', 'at least two specific events', 'what changed as a result', 'a conclusion to end the episode'],
    hints: ['Suitable choices include the First World War, the Second World War, the French Revolution or the Vietnam War', 'Script features: a spoken voice, signposting such as "after the break", explanations of any specialist terms', 'Shows what was different before and after, rather than only telling the story'],
  },
  {
    id: 'h-letter-protest', subject: 'history', context: 'Fairness and development',
    contextQuestion: 'How do rights, responsibilities and power affect communities?',
    setup: 'Choose a protest movement from your MYP history studies. Imagine you are a supporter living at the time.',
    task: 'Write a letter to a friend who has doubts, explaining why they should join the movement.',
    must: ['the unfairness that led to the movement', 'specific events or people', 'what the movement has achieved or hopes to achieve', 'a reply to one of your friend\'s doubts'],
    hints: ['Suitable choices include the suffragettes, the US civil rights movement, the anti-apartheid movement or Indian independence', 'Letter features: greeting and sign-off, a personal and persuasive tone, references to the friendship', 'Only includes what someone at the time could have known'],
  },
  {
    id: 'h-exhibit-culture', subject: 'history', context: 'Personal and cultural expression',
    contextQuestion: 'How do people express ideas, beliefs and values?',
    setup: 'Choose a period from your MYP history studies in which art, writing, music or fashion changed.',
    task: 'Write the introduction and three object labels for a display in your school library, showing how events of the time caused these changes.',
    must: ['an introduction giving the context and causes', 'three objects, each with its own explanation', 'links between the objects and wider events', 'a final comment for visitors to think about'],
    hints: ['Suitable choices include the Renaissance, the Roaring Twenties, the 1960s or the Meiji period in Japan', 'Display features: short sections with titles, objects described clearly, language that suits a school audience', 'Every object is tied to a cause, not just described'],
  },
  {
    id: 'g-speech-city', subject: 'geography', context: 'Globalization and sustainability',
    contextQuestion: 'How are the human-made and natural worlds connected?',
    setup: 'Choose a city from your MYP geography studies that is facing problems as it grows.',
    task: "Write a speech to the city's mayor, recommending how the city can become more sustainable.",
    must: ['why the city is growing', 'specific problems caused by growth', 'at least two realistic solutions', 'a closing appeal to the mayor'],
    hints: ['Suitable choices include Lagos, Mumbai, Rio de Janeiro, Jakarta or your own city', 'Speech features: addresses the mayor directly, persuasive language, a clear opening and close', 'Solutions match the problems, with examples from places where they have worked'],
  },
  {
    id: 'g-report-hazard', subject: 'geography', context: 'Scientific and technical innovation',
    contextQuestion: 'How do people use their understanding of science and technology?',
    setup: 'Choose an earthquake, volcanic eruption, tropical storm or flood from your MYP geography studies.',
    task: 'Write a report for a disaster charity, explaining what happened and how technology could reduce the damage next time.',
    must: ['the causes of the hazard', 'specific effects on people and the environment', 'how well people responded', 'recommendations for the future'],
    hints: ['Suitable choices include the 2010 Haiti earthquake, the 2011 Tohoku earthquake and tsunami or Typhoon Haiyan in 2013', 'Report features: title, numbered or titled sections, formal tone, clear recommendations', 'Recommendations are realistic for a place with that level of income'],
  },
  {
    id: 'g-blog-tourism', subject: 'geography', context: 'Fairness and development',
    contextQuestion: 'How do rights, responsibilities and resources affect communities?',
    setup: 'Choose a tourist destination from your MYP geography studies.',
    task: 'Write a blog post for young travellers, explaining how tourism affects the people who live there and how to visit responsibly.',
    must: ['where the place is and why people visit', 'specific benefits and problems for local people', 'who gains the most and the least', 'advice for visitors'],
    hints: ['Suitable choices include Bali, the Maldives, Machu Picchu, Venice or Kenya\'s national parks', 'Blog features: engaging title, first person, friendly tone, subheadings or short paragraphs', 'Compares groups, such as hotel owners and local workers, to address fairness'],
  },
  {
    id: 'g-script-migration', subject: 'geography', context: 'Orientation in space and time',
    contextQuestion: 'Why do people move, and what happens when they do?',
    setup: 'Choose an example of migration from your MYP geography studies.',
    task: 'Write the script for a five-minute documentary for secondary school students, explaining why people moved and what happened next.',
    must: ['push and pull factors', 'specific facts about the people and places', 'effects on the place they left and the place they went', 'a conclusion to end the documentary'],
    hints: ['Suitable choices include Syrian refugees, Mexico to the USA, rural to urban migration in China or workers moving to the Gulf', 'Script features: narrator\'s voice, descriptions of what is on screen, clear sections', 'Covers positive and negative effects on both places'],
  },
  {
    id: 'g-letter-ecosystem', subject: 'geography', context: 'Globalization and sustainability',
    contextQuestion: 'How do our decisions affect the environment?',
    setup: 'Choose an ecosystem from your MYP geography studies that is under threat.',
    task: 'Write a letter to a company whose activities are damaging it, asking them to change.',
    must: ['where the ecosystem is and why it matters', 'specific threats and their causes', 'effects on people as well as nature', 'what the company should do instead'],
    hints: ['Suitable choices include the Amazon rainforest, the Great Barrier Reef, mangroves or the Arctic', 'Formal letter features: greeting and sign-off, polite but firm tone, a clear request', 'Suggests an alternative that the company could realistically afford'],
  },
]

/* ---------- Thinking critically: sources and an essay on one topic ---------- */

const ESSAY_BANDS = {
  A: [
    ['7-8', 'Detailed, accurate knowledge throughout, with well-chosen examples'],
    ['5-6', 'Good knowledge with relevant examples, some lacking detail'],
    ['3-4', 'Some relevant knowledge, but often general'],
    ['1-2', 'Limited knowledge'],
  ],
  C: [
    ['7-8', 'Clear introduction, separate paragraphs that each make a point, and a conclusion. Precise subject vocabulary'],
    ['5-6', 'Organised and easy to follow, with some subject vocabulary'],
    ['3-4', 'Some structure, but points are mixed together'],
    ['1-2', 'Little structure'],
  ],
  D: [
    ['7-8', 'Weighs up both sides and reaches a judgement that follows from the argument'],
    ['5-6', 'Explains both sides and reaches a judgement, though one side may be thin'],
    ['3-4', 'Mostly one-sided, or both sides are described without being weighed up'],
    ['1-2', 'Simple opinions with little support'],
  ],
}

export const THEMES = [
  {
    id: 'h-industry', subject: 'history', topic: 'industrialisation',
    sources: [
      {
        label: 'Source A',
        cite: 'Andrew Ure, a Scottish chemist who supported the factory system, in his book "The Philosophy of Manufactures", 1835.',
        text: '[Steam-engines] create a vast demand for fuel; and, while they lend their powerful arms to drain the pits and to raise the coals, they call into employment multitudes of miners, engineers, shipbuilders, and sailors, and cause the construction of canals and railways. [...] Steam-engines moreover, by the cheapness and steadiness of their action, fabricate cheap goods, and procure in their exchange a liberal supply of the necessaries and comforts of life produced in foreign lands.',
      },
      {
        label: 'Source B',
        cite: 'Matthew Crabtree, aged 22, answering questions about his childhood for a British parliamentary committee on factory work, 1832.',
        text: 'At what age did you first go to work in one? Eight. [...]\nWhen trade was brisk what were your hours? From 5 in the morning to 9 in the evening. [...]\nWhat was the consequence if you had been too late? I was most commonly beaten.\nSeverely? Very severely, I thought.',
      },
    ],
    analyse: ['Message: steam power benefits everyone by creating work and cheap goods', '"call into employment multitudes of miners, engineers, shipbuilders, and sailors": industry creates many kinds of job', '"cheap goods" and "comforts of life": ordinary people can buy more and live better', '"powerful arms": describes machines as helpful, and says nothing about working conditions'],
    compare: ['Similarity: both show that industry gave large numbers of people work', 'Difference: A focuses on benefits such as jobs and cheap goods; B on harm, such as beatings and 16-hour days', 'Difference: A describes industry as a whole; B describes one person\'s experience', 'Uses short quotations from both sources'],
    value: ['Origin: spoken in 1832 by someone who worked in a factory from the age of eight, so it is first-hand', 'Purpose: to give Parliament evidence about conditions, so it includes details such as hours and punishments', 'Links this to studying industrialisation'],
    limitation: ['Origin: he is remembering events from about ten years earlier, and speaks for only one mill', 'Purpose: the committee wanted to limit working hours, so the questions and witnesses may focus on the worst cases', 'Links this to studying industrialisation'],
    essay: 'To what extent did industrialisation improve people\'s lives?',
    consider: 'Consider positive and negative effects on at least one society you have studied.',
    points: ['For: cheaper goods, new jobs, railways, rising wages later in the 1800s, and in time public health laws', 'Against: child labour, long hours, dangerous machines, overcrowded housing, cholera, and workers losing skilled trades', 'Judgement might depend on who you were (owner or worker) or when (the 1830s or the 1890s)'],
  },
  {
    id: 'h-peace', subject: 'history', topic: 'international organisations',
    sources: [
      {
        label: 'Source A',
        cite: 'US President Woodrow Wilson, in a speech to the public in Pueblo, Colorado, 25 September 1919. He was touring the country to win support for joining the League of Nations.',
        text: 'If it is not an absolute insurance against war, do you want no insurance at all? Do you want nothing? Do you want not only no probability that war will not recur, but the probability that it will recur? The arrangements of justice do not stand of themselves, my fellow citizens. The arrangements of this treaty are just, but they need the support of the combined power of the great nations of the world.',
      },
      {
        label: 'Source B',
        cite: 'US Senator Henry Cabot Lodge, in a speech against the League of Nations, 1919. Lodge led the opposition to the League in the Senate.',
        text: 'The United States is the world\'s best hope, but if you fetter her in the interest through quarrels of other nations, if you tangle her in the intrigues of Europe, you will destroy her powerful good, and endanger her very existence. Leave her to march freely through the centuries to come, as in the years that have gone.',
      },
    ],
    glossary: '"Fetter" means to chain or restrict. "Intrigues" are secret plans.',
    analyse: ['Message: the League is not perfect, but without it another war is likely', '"do you want no insurance at all?": compares the League to insurance, so some protection is better than none', '"do not stand of themselves": peace has to be actively protected', '"combined power of the great nations": countries, including the USA, must work together'],
    compare: ['Similarity: both believe the USA has an important part to play in the world', 'Difference: A says the USA should work with other nations; B says it should stay free of them', 'Difference: A sees the danger as another war; B sees the danger as being dragged into European quarrels', 'Uses short quotations from both sources'],
    value: ['Origin: Lodge led the Senate opposition, so it shows the views of people with real power over the decision', 'Purpose: to persuade Americans to reject the League, so it sets out the main arguments against joining', 'Links this to studying international organisations'],
    limitation: ['Origin: a political opponent of Wilson, so it gives only one side', 'Purpose: meant to persuade, so it uses emotional language such as "destroy" and "endanger her very existence" and leaves out possible benefits', 'Links this to studying international organisations'],
    essay: 'To what extent have international organisations been successful in keeping peace?',
    consider: 'Consider the successes and failures of at least one organisation you have studied.',
    points: ['Success: the League settled the Aaland Islands dispute in 1921; the UN has run peacekeeping missions and kept rivals talking', 'Failure: the League did not stop Japan in Manchuria (1931) or Italy in Abyssinia (1935); the UN did not prevent genocide in Rwanda (1994)', 'Judgement might compare organisations, or explain that success depends on powerful members cooperating'],
  },
  {
    id: 'h-rights', subject: 'history', topic: 'rights and protest',
    sources: [
      {
        label: 'Source A',
        cite: 'Emmeline Pankhurst, leader of the British suffragettes, in a speech to raise support and money in Hartford, USA, 13 November 1913.',
        text: 'You have two babies very hungry and wanting to be fed. One baby is a patient baby, and waits indefinitely until its mother is ready to feed it. The other baby is an impatient baby and cries lustily, screams and kicks and makes everybody unpleasant until it is fed. Well, we know perfectly well which baby is attended to first. That is the whole history of politics.',
      },
      {
        label: 'Source B',
        cite: 'Booker T. Washington, an African American educator who was born into slavery, speaking to a mostly white audience in Atlanta, USA, 18 September 1895.',
        text: 'It is important and right that all privileges of the law be ours, but it is vastly more important that we be prepared for the exercise of these privileges. The opportunity to earn a dollar in a factory just now is worth infinitely more than the opportunity to spend a dollar in an opera-house.',
      },
    ],
    analyse: ['Message: groups that make noise win change, while patient groups are ignored', '"waits indefinitely": women who asked politely had been waiting for decades', '"screams and kicks": justifies the disruptive methods of the suffragettes', '"the whole history of politics": claims this is true of all successful movements'],
    compare: ['Similarity: both believe their group deserves rights that it does not yet have', 'Difference: A supports making demands now; B says work and preparation should come first', 'Difference: A uses a story to defend disruption; B uses money and jobs to argue for gradual progress', 'Uses short quotations from both sources'],
    value: ['Origin: a leading African American figure of the time, speaking 30 years after the end of the Civil War', 'Purpose: to win white support for Black education and jobs, so it shows the cautious approach some leaders chose', 'Links this to studying protest and rights'],
    limitation: ['Origin: one leader\'s view; others, such as W. E. B. Du Bois, strongly disagreed', 'Purpose: he needed to keep a mostly white Southern audience on his side, so he may have held back stronger views', 'Links this to studying protest and rights'],
    essay: 'To what extent is protest the most effective way to win rights?',
    consider: 'Consider protest and at least one other reason for change, using one or more movements you have studied.',
    points: ['For protest: the Montgomery bus boycott (1955 to 1956), the March on Washington (1963) or the Salt March (1930) put pressure on those in power', 'Other factors: court cases such as Brown v. Board of Education (1954), women\'s work in the First World War, individual leaders, economic pressure', 'Judgement might argue that protest works best alongside legal or political action'],
  },
  {
    id: 'h-empire', subject: 'history', topic: 'empires',
    sources: [
      {
        label: 'Source A',
        cite: 'Joseph Chamberlain, the British government minister in charge of the colonies, in a speech at a dinner of the Royal Colonial Institute in London, 31 March 1897.',
        text: 'We feel now that our rule over these territories can only be justified if we show that it adds to the happiness and prosperity of the people, and I maintain that our rule does, and has, brought security and peace and comparative prosperity to countries that never knew these blessings before. In carrying out this work of civilisation we are fulfilling what I believe to be our national mission.',
      },
      {
        label: 'Source B',
        cite: 'Dadabhai Naoroji, an Indian scholar and political leader living in Britain, describing British rule in India to a British audience, 1871.',
        text: 'To sum up the whole, the British rule has been: morally, a great blessing; politically, peace and order on one hand, blunders on the other; materially, impoverishment, relieved as far as the railway and other loans go. The natives call the British system "Sakar ki Churi," the knife of sugar. That is to say, there is no oppression, it is all smooth and sweet, but it is the knife, notwithstanding.',
      },
    ],
    glossary: '"Impoverishment" means being made poorer.',
    analyse: ['Message: the British Empire is good for the people it rules', '"security and peace and comparative prosperity": lists what he says Britain has brought', '"never knew these blessings before": suggests these places were worse off without Britain, which looks down on them', '"national mission": presents empire as a duty rather than a way to gain wealth and power'],
    compare: ['Similarity: both say British rule brought peace', 'Difference: A says it brought prosperity; B says it made India poorer', 'Difference: A presents empire as a mission; B calls it a "knife of sugar", pleasant on the surface but harmful', 'Uses short quotations from both sources'],
    value: ['Origin: an Indian leader with direct knowledge of British rule, so it gives a view from the colonised side', 'Purpose: to show a British audience both the benefits and the damage, so it covers more than one side', 'Links this to studying empires'],
    limitation: ['Origin: an educated man living in Britain in 1871, so he may not represent poorer Indians or later views', 'Purpose: he wanted to persuade the British to reform, so he may have softened his criticism', 'Links this to studying empires'],
    essay: 'To what extent did empires benefit the people they ruled?',
    consider: 'Consider positive and negative effects of at least one empire you have studied.',
    points: ['Benefits claimed: railways, legal systems, trade, security, the spread of ideas and technology', 'Harm: wealth taken out, loss of land and self-rule, forced labour, famine, damage to local cultures and industries', 'Judgement might ask who the benefits were really for, such as railways built to move goods and troops'],
  },
  {
    id: 'g-urban', subject: 'geography', topic: 'urbanisation',
    sources: [
      {
        label: 'Source A',
        cite: 'Percentage of the population living in urban areas. Data: United Nations Population Division (2025), processed by Our World in Data.',
        table: { head: ['', '1960', '1980', '2000', '2020'], rows: [['Brazil', '45', '67', '81', '87'], ['China', '20', '19', '36', '64'], ['Nigeria', '14', '27', '43', '60']] },
      },
      {
        label: 'Source B', written: true,
        cite: 'Extract from a leaflet given to residents of a fast-growing city by a company that has been paid to build new housing.',
        text: 'The old settlement is crowded, unsafe and has no future. Our modern towers will give every family running water, electricity and a front door to be proud of. Yes, some people will need to move further from the centre while we build. But progress means change, and everyone will benefit in the end.',
      },
    ],
    analyse: ['Pattern: the urban share rose in all three countries between 1960 and 2020', 'Brazil was already the most urban, and its growth slowed: up 22 points from 1960 to 1980, but only 6 from 2000 to 2020', 'China barely changed until 1980, then rose quickly from 19% to 64%', 'Nigeria rose steadily, from 14% to 60%. Full marks need figures from the table'],
    compare: ['Similarity: both show that cities are growing and need more homes', 'Difference: A gives national figures over 60 years; B describes one city at one time', 'Difference: A is numbers without opinions; B gives an opinion about what growth should look like', 'Uses details from both sources'],
    value: ['Origin: from a company directly involved in rebuilding the city, so it shows the plans and priorities of a key group', 'Purpose: to win over residents, so it reveals what the company thinks people want, such as water and electricity', 'Links this to studying urbanisation'],
    limitation: ['Origin: the company is paid to build, so it gains if residents agree', 'Purpose: to persuade, so it plays down problems ("some people will need to move") and leaves out costs or residents\' views', 'Links this to studying urbanisation'],
    essay: 'To what extent does urbanisation improve people\'s lives?',
    consider: 'Consider positive and negative effects in at least one place you have studied.',
    points: ['For: jobs, higher wages, better access to schools, hospitals and services', 'Against: informal housing, traffic, air pollution, pressure on water and waste systems, inequality', 'Judgement might depend on how fast the city grows and how well it is planned'],
  },
  {
    id: 'g-population', subject: 'geography', topic: 'population change',
    sources: [
      {
        label: 'Source A',
        cite: 'Average number of births per woman. Data: UN, World Population Prospects (2024), processed by Our World in Data.',
        table: { head: ['', '1960', '1980', '2000', '2020'], rows: [['Bangladesh', '6.7', '6.3', '3.3', '2.2'], ['Brazil', '6.1', '4.0', '2.2', '1.7'], ['Nigeria', '6.4', '6.8', '6.1', '4.7']] },
      },
      {
        label: 'Source B', written: true,
        cite: 'Extract from a speech by a government minister, in a country where the birth rate has fallen below two children per woman.',
        text: 'Our schools are emptying and our hospitals are filling up. Who will pay for pensions when there are fewer workers every year? I say to young couples: your country needs you. From January, every family that has a third child will receive free childcare. It is the best investment this nation can make.',
      },
    ],
    analyse: ['Pattern: births per woman fell in all three countries between 1960 and 2020', 'Brazil fell first, from 6.1 to 4.0 by 1980, and was the lowest by 2020 at 1.7', 'Bangladesh fell fastest between 1980 and 2000, from 6.3 to 3.3', 'Nigeria rose slightly to 6.8 in 1980 and was still 4.7 in 2020. Full marks need figures from the table'],
    compare: ['Similarity: both show that birth rates have fallen', 'Difference: A shows countries where families were very large until recently; B is about a country worried that families are too small', 'Difference: A gives data without reasons; B gives possible effects, such as fewer workers to pay for pensions', 'Uses details from both sources'],
    value: ['Origin: from a government minister, so it shows how a government explains its own policy', 'Purpose: to persuade couples to have more children, so it shows which problems the government is most worried about', 'Links this to studying population change'],
    limitation: ['Origin: a politician who wants the policy to look good, so it gives one side', 'Purpose: to persuade, so it gives no data, and leaves out the cost and other options such as migration', 'Links this to studying population change'],
    essay: 'To what extent should governments try to control population change?',
    consider: 'Consider arguments for and against, using at least one country you have studied.',
    points: ['For: can ease pressure on food, housing and services, or support an ageing population with more workers', 'Against: can harm human rights, as with China\'s one-child policy (about 1980 to 2015), and can cause ageing or gender imbalance', 'Judgement might argue that education and healthcare work better than strict rules, as in Kerala or Bangladesh'],
  },
  {
    id: 'g-development', subject: 'geography', topic: 'development',
    sources: [
      {
        label: 'Source A',
        cite: 'Life expectancy at birth, in years. Data: UN World Population Prospects (2024) and other sources, processed by Our World in Data.',
        table: { head: ['', '1960', '1980', '2000', '2020'], rows: [['Japan', '68', '76', '81', '85'], ['Bangladesh', '44', '52', '62', '71'], ['Nigeria', '37', '46', '47', '53']] },
      },
      {
        label: 'Source B', written: true,
        cite: 'Extract from a fundraising email sent to supporters by an international aid charity.',
        text: 'Last year, your gifts built 40 village wells. Amina used to walk three hours a day to collect water. Now she is at school. But thousands of children are still waiting. Just a few coins a day could change a life. Please give today, before the dry season begins.',
      },
    ],
    analyse: ['Pattern: people were living longer in all three countries in 2020 than in 1960', 'Japan was highest throughout, but rose more slowly (from 68 to 85)', 'Bangladesh made the largest gain, 27 years, narrowing the gap with Japan', 'Nigeria rose by only 1 year between 1980 and 2000, and was still 32 years behind Japan in 2020. Full marks need figures from the table'],
    compare: ['Similarity: both suggest that lives can improve over time', 'Difference: A measures whole countries over 60 years; B describes one child and one charity over one year', 'Difference: A does not explain the causes; B claims that clean water and aid make the difference', 'Uses details from both sources'],
    value: ['Origin: from a charity working in the area, so it can give examples of real projects such as wells', 'Purpose: to raise money, so it shows how charities describe development to the public', 'Links this to studying development'],
    limitation: ['Origin: from the charity itself, so its success has not been checked by anyone else', 'Purpose: to raise money, so it uses one emotional story, and leaves out costs, or whether the wells still work', 'Links this to studying development'],
    essay: 'To what extent is international aid the best way to reduce the development gap?',
    consider: 'Consider aid and at least one other way of reducing the gap, using places you have studied.',
    points: ['For aid: emergency relief, vaccination programmes, clean water and education', 'Other ways: fair trade, debt relief, investment, tourism, better government', 'Against aid: can create dependence, be lost to corruption or come with conditions', 'Judgement might depend on the type of aid, or on short-term and long-term needs'],
  },
  {
    id: 'g-climate', subject: 'geography', topic: 'climate change',
    sources: [
      {
        label: 'Source A',
        cite: 'Carbon dioxide emissions per person, in tonnes per year. Data: Global Carbon Budget, processed by Our World in Data.',
        table: { head: ['', '1960', '1980', '2000', '2020'], rows: [['United Kingdom', '11.1', '10.3', '9.6', '4.8'], ['China', '1.2', '1.5', '2.9', '7.6'], ['Bangladesh', '0.04', '0.08', '0.2', '0.6']] },
      },
      {
        label: 'Source B', written: true,
        cite: 'Extract from a speech by a youth representative from a low-lying island nation, at an international climate conference.',
        text: 'My grandmother\'s garden is under the sea. We did not build the factories. We did not fill the skies with smoke. Yet we are the ones packing our bags. You talk about targets for 2050. I will be lucky if my village is still on the map. Do not send us your sympathy. Send us your action.',
      },
    ],
    analyse: ['Pattern: emissions per person fell in the United Kingdom, but rose in China and Bangladesh', 'The UK more than halved, from 11.1 to 4.8 tonnes, mostly after 2000', 'China rose slowly until 2000, then from 2.9 to 7.6, overtaking the UK', 'Bangladesh stayed far lower, at 0.6 tonnes in 2020. Full marks need figures from the table'],
    compare: ['Similarity: both show that some countries are far more responsible for emissions than others', 'Difference: A shows the causes (emissions); B shows the effects (rising seas and people leaving)', 'Difference: A uses data without opinion; B uses personal experience and emotion to demand action', 'Uses details from both sources'],
    value: ['Origin: a young person from an island nation that is directly affected, so it gives a view that is often missing', 'Purpose: to push leaders to act, so it shows what affected communities want', 'Links this to studying climate change'],
    limitation: ['Origin: one person from one place, so it may not represent other islands or countries', 'Purpose: to persuade, so it uses emotional language and gives no data on how far the sea has risen', 'Links this to studying climate change'],
    essay: 'To what extent should richer countries take the most responsibility for tackling climate change?',
    consider: 'Consider different viewpoints, using at least two countries you have studied.',
    points: ['For: they have produced the most emissions over time, and have the money and technology to act', 'Against: emissions are now rising fastest in some newly industrialised countries, and the problem cannot be solved without them', 'Judgement might argue for shared but unequal responsibility, as in the Paris Agreement (2015)'],
  },
]

/* ---------- Putting a paper together ---------- */

const sum = (list) => list.reduce((n, x) => n + x.marks, 0)

// Rotating questions: shuffle, then find a set with one per group that adds
// up to exactly 12 marks, using four to six questions.
function pickMiddle(shuffle) {
  const pool = shuffle(INVESTIGATING_POOL)
  let found = null
  const search = (from, chosen) => {
    if (found) return
    const total = sum(chosen)
    if (total === 12 && chosen.length >= 4) { found = chosen; return }
    if (total >= 12 || chosen.length >= 6) return
    for (let i = from; i < pool.length && !found; i++) {
      if (chosen.some((c) => c.group === pool[i].group)) continue
      search(i + 1, [...chosen, pool[i]])
    }
  }
  search(0, [])
  return found.sort((a, b) => a.order - b.order)
}

export function buildHumanitiesPaper({ subject, recent, shuffle }) {
  // Something unseen if there is any, otherwise anything.
  const pick = (list) => {
    const all = shuffle(list.filter((x) => x.subject === subject))
    return all.find((x) => !recent.has(x.id)) ?? all[0]
  }
  const inquiry = pick(INQUIRIES)
  const text = pick(TEXT_TASKS)
  const theme = pick(THEMES)
  const ctx = { subject, concept: inquiry.concept }
  const compare = shuffle([true, false])[0]
  const student = `for an MYP student studying ${theme.topic}`

  const B = (part) => ({ type: 'short', criterion: 'B', ...part })
  const D = (part) => ({ type: 'short', criterion: 'D', ...part })

  const questions = [
    {
      title: 'Investigating', minutes: 39,
      intro: 'Your teacher has asked you to plan an investigation based on this statement of inquiry:',
      soi: inquiry.soi,
      parts: [
        B({
          marks: 2, command: 'Formulate', prompt: 'a clear and focused research question.',
          markscheme: ['1 mark: a question that is relevant to the statement of inquiry', '1 mark: it is focused, for example on a named place, group, event or period'],
          reject: ['a question that could be answered with one fact or "yes" or "no"'],
        }),
        B({
          marks: 4, command: 'Justify', prompt: 'the relevance of your research question to the statement of inquiry.',
          markscheme: ['1 mark: links the question to the statement of inquiry', '1 mark: refers to the key words or concepts in it', '1 mark: explains what the investigation would show about them', '1 mark: supports this with a specific example'],
          reject: ['answering the research question instead of justifying it'],
        }),
        ...pickMiddle(shuffle).map((q) =>
          B({ marks: q.marks, command: q.command, prompt: q.prompt(ctx), markscheme: q.markscheme(ctx), reject: q.reject }),
        ),
        B({
          type: 'extended', marks: 8, wordGuide: 250, command: 'Evaluate', project: inquiry.project,
          prompt: 'this project, which a classmate has planned on the same statement of inquiry.',
          markscheme: inquiry.look, bands: { B: EVALUATE_BANDS },
        }),
      ],
    },
    {
      title: 'Communicating', minutes: 27,
      intro: `Global context: ${text.context}. ${text.contextQuestion}`,
      parts: [{
        type: 'extended', marks: 18, split: { A: 6, C: 12 }, wordGuide: 500, command: '',
        prompt: `${text.setup}\n\n${text.task}`, must: text.must,
        markscheme: text.hints, bands: COMMUNICATE_BANDS,
      }],
    },
    {
      title: 'Thinking critically: sources', minutes: 18,
      intro: `Read the sources on ${theme.topic}, then answer the questions.`,
      sources: theme.sources, glossary: theme.glossary,
      parts: [
        compare
          ? D({ marks: 6, command: 'Compare and contrast', prompt: `what Source A and Source B show about ${theme.topic}.`, markscheme: ['Up to 2 marks for each developed point, up to 6', ...theme.compare], reject: ['describing each source separately without comparing them (maximum 3 marks)'] })
          : D({ marks: 6, command: 'Analyse', prompt: theme.sources[0].table ? 'the patterns shown in Source A.' : 'the message of Source A.', markscheme: ['Up to 2 marks for each point supported by evidence from the source, up to 6', ...theme.analyse] }),
        D({ marks: 3, command: 'Describe', prompt: `one value of Source B ${student}, with reference to its origin and/or purpose.`, markscheme: ['1 mark: identifies the origin or purpose', '1 mark: describes a value that comes from it', '1 mark: links it to the topic', ...theme.value] }),
        D({ marks: 3, command: 'Describe', prompt: `one limitation of Source B ${student}, with reference to its origin and/or purpose.`, markscheme: ['1 mark: identifies the origin or purpose', '1 mark: describes a limitation that comes from it', '1 mark: links it to the topic', ...theme.limitation], reject: ['"it is biased" with no explanation'] }),
      ],
    },
    {
      title: 'Thinking critically: essay', minutes: 36,
      parts: [{
        type: 'extended', marks: 24, split: { A: 8, C: 8, D: 8 }, wordGuide: 700, command: '',
        prompt: `${theme.essay}\n\n${theme.consider}`,
        markscheme: theme.points, bands: ESSAY_BANDS,
      }],
    },
  ]

  return {
    blockIds: [inquiry.id, text.id, theme.id],
    questions: questions.map((q, i) => ({
      ...q,
      id: `q${i + 1}`,
      parts: q.parts.map((p, j) => ({ ...p, id: `${i + 1}.${j + 1}` })),
    })),
  }
}
