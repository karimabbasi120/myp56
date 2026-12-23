import { section, p, list, formulas, table, watch, tip, brief, flow, tree } from './blocks'

export const FRENCH_NOTES = [
  section('The exam', [
    brief([
      'Four skills: listening, reading, speaking and writing.',
      'Use three tenses, opinions and reasons in everything you write.',
      'Watch for negatives and changes of mind.',
      'Match tu or vous to the person.',
    ]),
    p('Language acquisition is assessed in all four skills. Three are in the on-screen exam and speaking is done in school.'),
    table(
      ['Criterion', 'Skill', 'Marks', 'Where'],
      [
        ['A', 'Listening (spoken and visual texts)', '24', 'On-screen exam'],
        ['B', 'Reading (written and visual texts)', '24', 'On-screen exam'],
        ['C', 'Speaking', '24', 'In school, moderated by the IB'],
        ['D', 'Writing', '24', 'On-screen exam'],
      ],
    ),
    p('You sit the exam at one of three levels: emergent, capable or proficient. Tasks are based on topics linked to the six global contexts, like identity, the environment and technology.'),
    list('Quick wins in writing', [
      'Use at least three tenses: past, present and future (or conditional).',
      'Give opinions AND reasons: "J\'adore... parce que...".',
      'Use connectives to make longer sentences.',
      'Match the register: tu for friends, vous for formal writing.',
      'Check agreements (adjectives, past participles with être).',
    ]),
    tip('In reading and listening, the answer is often hidden by a negative ("ne... jamais") or a change of mind ("mais maintenant..."). Read the whole sentence.'),
  ]),

  section('Present and future', [
    brief([
      'Remove -er, -ir or -re and add the ending.',
      'Learn être, avoir, aller and faire by heart.',
      'Near future: je vais manger. Simple future: je mangerai.',
      'Depuis + present means "have been doing".',
    ]),
    tree('Which tense do I need?', 'When does it happen?', [
      ['Before now', ['Finished: passé composé', 'Description or habit: imperfect']],
      ['Now', ['Present', 'Je mange']],
      ['Later', ['Going to: aller + infinitive', 'Will: simple future']],
      ['Only if', ['Would: conditional']],
    ]),
    table(
      ['', '-er (parler)', '-ir (finir)', '-re (vendre)'],
      [
        ['je', 'parle', 'finis', 'vends'],
        ['tu', 'parles', 'finis', 'vends'],
        ['il/elle/on', 'parle', 'finit', 'vend'],
        ['nous', 'parlons', 'finissons', 'vendons'],
        ['vous', 'parlez', 'finissez', 'vendez'],
        ['ils/elles', 'parlent', 'finissent', 'vendent'],
      ],
    ),
    table(
      ['', 'être', 'avoir', 'aller', 'faire'],
      [
        ['je', 'suis', 'ai', 'vais', 'fais'],
        ['tu', 'es', 'as', 'vas', 'fais'],
        ['il/elle', 'est', 'a', 'va', 'fait'],
        ['nous', 'sommes', 'avons', 'allons', 'faisons'],
        ['vous', 'êtes', 'avez', 'allez', 'faites'],
        ['ils/elles', 'sont', 'ont', 'vont', 'font'],
      ],
    ),
    formulas([
      ['Near future: aller + infinitive', 'Je vais voyager. (I am going to travel.)'],
      ['Simple future: infinitive + -ai, -as, -a, -ons, -ez, -ont', 'Je voyagerai. (I will travel.)'],
    ]),
    list('Irregular future stems', [
      'être → ser-, avoir → aur-, aller → ir-, faire → fer-',
      'pouvoir → pourr-, vouloir → voudr-, venir → viendr-, voir → verr-, devoir → devr-',
    ]),
    p('Depuis + present tense = "have been doing": J\'apprends le français depuis trois ans (I have been learning French for three years).'),
    p('Reflexive verbs use a pronoun: je me lève, tu te lèves, il se lève, nous nous levons, vous vous levez, ils se lèvent.'),
  ]),

  section('Past tenses', [
    brief([
      'Passé composé: one finished action.',
      'Imperfect: how things were, or used to be.',
      'Most verbs take avoir. Movement and reflexive verbs take être.',
      'With être, the participle agrees with the person.',
    ]),
    p('French uses two main past tenses. The passé composé is for completed actions; the imperfect is for descriptions and habits.'),
    formulas([
      ['Passé composé: avoir/être (present) + past participle', 'J\'ai mangé. Je suis allé(e).'],
      ['Past participles: -er → -é, -ir → -i, -re → -u', 'parlé, fini, vendu'],
      ['Imperfect: nous form, remove -ons, add -ais, -ais, -ait, -ions, -iez, -aient', 'nous jouons → je jouais'],
    ]),
    tree('Verbs with être', 'Je suis...', [
      ['Coming and going', ['allé(e), venu(e)', 'arrivé(e), parti(e)', 'entré(e), sorti(e)']],
      ['Up and down', ['monté(e)', 'descendu(e)', 'tombé(e)']],
      ['Life', ['né(e)', 'mort(e)', 'devenu(e)']],
      ['Staying and returning', ['resté(e)', 'retourné(e)', 'revenu(e)']],
    ]),
    list('Verbs that take être (MRS VANDERTRAMP)', [
      'Movement verbs: aller, venir, arriver, partir, entrer, sortir, monter, descendre, naître, mourir, rester, tomber, retourner, devenir, revenir.',
      'All reflexive verbs: je me suis levé(e).',
      'With être, the past participle agrees with the subject: elle est allée, ils sont partis, elles sont parties.',
    ]),
    p('Common irregular past participles: avoir → eu, être → été, faire → fait, prendre → pris, voir → vu, boire → bu, lire → lu, mettre → mis, pouvoir → pu, devoir → dû.'),
    table(
      ['Passé composé', 'Imperfect'],
      [
        ['A single, completed action', 'A description (weather, feelings, what something was like)'],
        ['Hier, je suis allé au cinéma.', 'Il faisait beau et j\'étais content.'],
        ['Interrupting action: "when the phone rang"', 'Ongoing background action: "I was watching TV"'],
        ['', 'Habits: "Quand j\'étais petit, je jouais au foot."'],
      ],
    ),
    flow('Both past tenses in one sentence', [
      ['Set the scene', 'Je regardais la télé (imperfect: it was going on)'],
      ['Something happens', 'quand le téléphone a sonné (passé composé: it happened once).'],
    ]),
    p('The only irregular imperfect stem is être → ét-: j\'étais.'),
    tip('"Je regardais la télé quand mon frère est arrivé" uses both tenses in one sentence. That kind of sentence impresses examiners.'),
  ]),

  section('Conditional and subjunctive', [
    brief([
      'Conditional means would: je voudrais, ce serait.',
      'It is the future stem with imperfect endings.',
      'Il faut que, bien que and pour que need the subjunctive.',
      'One correct subjunctive can lift your writing.',
    ]),
    tree('If sentences', 'Si...', [
      ['Likely', ['Si + present, future', 'S\'il pleut, je resterai chez moi']],
      ['Imagined', ['Si + imperfect, conditional', 'Si j\'étais riche, je voyagerais']],
    ]),
    formulas([
      ['Conditional: future stem + imperfect endings', 'Je voudrais, j\'aimerais, ce serait, il faudrait'],
      ['Si + imperfect, conditional', 'Si j\'étais riche, je voyagerais autour du monde.'],
      ['Si + present, future', 'S\'il fait beau, j\'irai à la plage.'],
    ]),
    list('Useful conditional phrases', [
      'Je voudrais / j\'aimerais (I would like)',
      'Ce serait génial (it would be great)',
      'Il faudrait protéger l\'environnement (we should protect the environment)',
      'On pourrait recycler plus (we could recycle more)',
    ]),
    p('The subjunctive is used after expressions of wish, necessity, emotion and doubt. Form: take the ils form of the present, remove -ent, add -e, -es, -e, -ions, -iez, -ent.'),
    list('Triggers for the subjunctive', [
      'Il faut que... (it is necessary that)',
      'Je veux que... (I want... to)',
      'Bien que... (although)',
      'Avant que... (before)',
      'Pour que... (so that)',
      'Je suis content(e) que...',
    ]),
    table(
      ['Infinitive', 'Subjunctive (je)'],
      [
        ['être', 'que je sois'],
        ['avoir', 'que j\'aie'],
        ['faire', 'que je fasse'],
        ['aller', 'que j\'aille'],
        ['pouvoir', 'que je puisse'],
        ['venir', 'que je vienne'],
      ],
    ),
    tip('One well-used subjunctive in your writing, like "Il faut que nous fassions quelque chose", can lift you into a higher band.'),
  ]),

  section('Pronouns, adjectives and more', [
    brief([
      'Adjectives agree with the noun, and most come after it.',
      'Pronouns go before the verb: je le vois.',
      'Negatives wrap around the verb.',
      'En, au, aux or à depends on the place.',
    ]),
    list('Adjectives', [
      'Agree with the noun: petit / petite / petits / petites.',
      'Most go after the noun: une voiture rouge.',
      'BANGS adjectives go before: Beauty, Age, Number, Goodness, Size (belle, jeune, premier, bon, grand).',
      'Irregular: beau → belle, vieux → vieille, nouveau → nouvelle, blanc → blanche.',
    ]),
    list('Comparatives and superlatives', [
      'plus... que (more than), moins... que (less than), aussi... que (as... as).',
      'le/la/les plus... (the most): la ville la plus belle.',
      'Irregular: bon → meilleur (better), le meilleur (the best).',
    ]),
    table(
      ['Type', 'Pronouns', 'Example'],
      [
        ['Direct object', 'me, te, le, la, nous, vous, les', 'Je le vois. (I see him.)'],
        ['Indirect object', 'me, te, lui, nous, vous, leur', 'Je lui parle. (I talk to him/her.)'],
        ['Place', 'y', 'J\'y vais. (I go there.)'],
        ['Of it / some', 'en', 'J\'en ai deux. (I have two of them.)'],
        ['Relative', 'qui, que, où, dont', 'Le livre que je lis...'],
      ],
    ),
    list('Negatives (wrap around the verb)', [
      'ne... pas (not), ne... jamais (never), ne... plus (no longer), ne... rien (nothing), ne... personne (nobody).',
      'In the passé composé, wrap around avoir/être: je n\'ai jamais vu...',
      'After a negative, un/une/des becomes de: je n\'ai pas de frères.',
    ]),
    tree('Which word for "to" or "in"?', 'Where?', [
      ['Feminine country', ['en', 'en France']],
      ['Masculine country', ['au', 'au Maroc']],
      ['Plural country', ['aux', 'aux Émirats arabes unis']],
      ['City', ['à', 'à Paris']],
    ]),
    list('Prepositions with places', [
      'en + feminine countries: en France. au + masculine: au Japon. aux + plural: aux États-Unis.',
      'à + towns: à Paris, à Dubaï.',
    ]),
  ]),

  section('Connectives and opinions', [
    brief([
      'Opinion + reason + contrast makes a strong sentence.',
      'Swap mais for cependant to sound more formal.',
      'Learn one opening and one ending for a formal letter.',
    ]),
    flow('Build a better sentence', [
      ['Opinion', 'À mon avis, le sport est important'],
      ['Reason', 'parce que c\'est bon pour la santé;'],
      ['Contrast', 'cependant, je n\'ai pas toujours le temps'],
      ['Result', 'donc je m\'entraîne le week-end.'],
    ]),
    table(
      ['Use', 'French'],
      [
        ['Giving opinions', 'à mon avis, je pense que, je trouve que, selon moi, il me semble que'],
        ['Reasons', 'parce que, car, puisque, comme'],
        ['Adding', 'aussi, de plus, en plus, en outre'],
        ['Contrasting', 'mais, cependant, pourtant, par contre, d\'un côté... de l\'autre'],
        ['Results', 'donc, alors, c\'est pourquoi, par conséquent'],
        ['Time', 'd\'abord, ensuite, puis, après, enfin, finalement'],
        ['Concluding', 'en conclusion, pour conclure, bref'],
      ],
    ),
    list('Opinion adjectives', [
      'Positive: génial, passionnant, intéressant, utile, amusant, enrichissant.',
      'Negative: ennuyeux, nul, inutile, difficile, fatigant, dangereux.',
    ]),
    list('Formal and informal', [
      'Formal letter opening: Madame, Monsieur,',
      'Formal closing: Je vous prie d\'agréer, Madame, Monsieur, l\'expression de mes salutations distinguées.',
      'Informal: Salut! / Cher Paul, ... Bisous / À bientôt.',
    ]),
    tip('Build sentences with opinion + reason + contrast: "À mon avis, les réseaux sociaux sont utiles car on peut rester en contact, mais ils peuvent aussi être dangereux."'),
  ]),

  section('People and relationships', [
    brief([
      'Je m\'entends bien avec... : I get on well with...',
      'Je me dispute avec... : I argue with...',
      'Always say why: parce qu\'il est têtu.',
    ]),
    table(
      ['French', 'English'],
      [
        ['s\'entendre bien avec', 'to get on well with'],
        ['se disputer avec', 'to argue with'],
        ['le beau-père / la belle-mère', 'stepfather, father-in-law / stepmother, mother-in-law'],
        ['un(e) ami(e) proche', 'a close friend'],
        ['faire confiance à', 'to trust'],
        ['travailleur / paresseux', 'hard-working / lazy'],
        ['têtu / égoïste', 'stubborn / selfish'],
        ['bavard / timide', 'chatty / shy'],
        ['le mariage / se marier', 'marriage / to get married'],
      ],
    ),
    p('Sample: "Je m\'entends bien avec ma mère parce qu\'elle est patiente, mais je me dispute souvent avec mon frère car il est têtu."'),
  ]),

  section('School and work', [
    brief([
      'Ma matière préférée est... car...',
      'Plus tard, j\'aimerais devenir...',
      'J\'ai fait un stage dans... gives you an easy past tense.',
    ]),
    table(
      ['French', 'English'],
      [
        ['le bulletin scolaire', 'school report'],
        ['redoubler', 'to repeat a year'],
        ['l\'emploi du temps', 'timetable'],
        ['la matière', 'school subject'],
        ['les devoirs', 'homework'],
        ['un stage', 'work experience / internship'],
        ['un emploi / un métier', 'a job / a profession'],
        ['gagner de l\'argent', 'to earn money'],
        ['poser sa candidature', 'to apply for a job'],
        ['les études supérieures', 'higher education'],
      ],
    ),
    p('Future plans: "L\'année prochaine, je vais continuer mes études. Plus tard, j\'aimerais devenir médecin parce que je voudrais aider les autres."'),
  ]),

  section('Health and lifestyle', [
    brief([
      'J\'ai mal à la tête: I have a headache.',
      'Il faut manger équilibré: one must eat well.',
      'Je devrais dormir plus: I should sleep more.',
    ]),
    table(
      ['French', 'English'],
      [
        ['avoir mal à la tête / au ventre', 'to have a headache / stomach ache'],
        ['garder la forme', 'to keep in shape'],
        ['une alimentation équilibrée', 'a balanced diet'],
        ['le tabagisme', 'smoking'],
        ['la malbouffe', 'junk food'],
        ['le sommeil', 'sleep'],
        ['le stress', 'stress'],
        ['tomber malade', 'to fall ill'],
      ],
    ),
    p('Sample: "Pour rester en bonne santé, il faut manger équilibré et dormir huit heures par nuit. Je devrais faire plus de sport."'),
  ]),

  section('Technology and media', [
    brief([
      'Je passe trop de temps sur mon portable.',
      'Un avantage, c\'est que... Un inconvénient, c\'est que...',
      'Give one good side and one risk in every answer.',
    ]),
    table(
      ['French', 'English'],
      [
        ['télécharger', 'to download'],
        ['les réseaux sociaux', 'social networks'],
        ['le harcèlement en ligne', 'cyberbullying'],
        ['un portable', 'a mobile phone'],
        ['un écran', 'a screen'],
        ['en ligne', 'online'],
        ['les fausses informations', 'fake news'],
        ['la vie privée', 'privacy'],
      ],
    ),
    p('Sample: "Les réseaux sociaux nous permettent de rester en contact, mais il y a des risques comme le harcèlement en ligne."'),
  ]),

  section('Global issues and environment', [
    brief([
      'Il faut que nous protégions la planète.',
      'On devrait recycler plus: we should recycle more.',
      'Name a problem, a cause and a solution.',
    ]),
    tree('Talking about the environment', 'L\'environnement', [
      ['Les problèmes', ['le réchauffement climatique', 'la pollution', 'les déchets']],
      ['Les causes', ['les voitures', 'les usines', 'le plastique']],
      ['Les solutions', ['recycler', 'prendre le bus', 'économiser l\'eau']],
    ]),
    table(
      ['French', 'English'],
      [
        ['le réchauffement climatique', 'global warming'],
        ['la pollution', 'pollution'],
        ['recycler', 'to recycle'],
        ['les déchets', 'waste'],
        ['économiser l\'énergie / l\'eau', 'to save energy / water'],
        ['les énergies renouvelables', 'renewable energy'],
        ['la pauvreté', 'poverty'],
        ['les sans-abri', 'homeless people'],
        ['le bénévolat', 'volunteering'],
      ],
    ),
    p('Sample: "Il faut que nous recyclions plus et que nous utilisions les transports en commun pour protéger la planète."'),
  ]),

  section('Travel and culture', [
    brief([
      'L\'année dernière, je suis allé(e) à...',
      'C\'était génial parce que...',
      'L\'été prochain, je voudrais visiter...',
    ]),
    table(
      ['French', 'English'],
      [
        ['un aller-retour / un aller simple', 'a return / one-way ticket'],
        ['le séjour', 'the stay'],
        ['l\'hébergement', 'accommodation'],
        ['une auberge de jeunesse', 'youth hostel'],
        ['les bagages', 'luggage'],
        ['le vol a été retardé / annulé', 'the flight was delayed / cancelled'],
        ['une fête', 'a party, festival'],
        ['les traditions', 'traditions'],
      ],
    ),
    p('Francophone world: French is spoken in France, Belgium, Switzerland, Canada (Québec), and many African countries such as Senegal and Morocco. Knowing a festival or tradition from one of these is useful for writing tasks.'),
  ]),

  section('False friends', [
    brief([
      'Some French words look English but mean something else.',
      'Rester is to stay. Une librairie sells books.',
      'If a sentence sounds odd, suspect a false friend.',
    ]),
    table(
      ['French', 'Means', 'Not'],
      [
        ['actuellement', 'currently', 'actually (en fait)'],
        ['une librairie', 'a bookshop', 'a library (une bibliothèque)'],
        ['sensible', 'sensitive', 'sensible (raisonnable)'],
        ['assister à', 'to attend', 'to assist (aider)'],
        ['le collège', 'secondary school (age 11 to 15)', 'college/university'],
        ['rester', 'to stay', 'to rest (se reposer)'],
        ['une journée', 'a day', 'a journey (un voyage)'],
        ['le car', 'coach', 'car (la voiture)'],
        ['passer un examen', 'to sit an exam', 'to pass (réussir)'],
      ],
    ),
    watch('These are favourite traps in the reading paper. If an English-looking word makes the sentence strange, check whether it is a false friend.'),
  ]),
]
