import { bank } from './make'

const { q, list } = bank('french', 'fr2')

/* ---------- V: Vocabulary in context ---------- */
// Identity and relationships
q('V', 'Relationships', '"Je m\'entends bien avec ma sœur" means…',
  ['I get on well with my sister', 'I hear my sister well', 'I wait for my sister', 'I argue with my sister'],
  '"S\'entendre avec" means to get on with someone. Compare "se disputer avec" (to argue with).')
q('V', 'Relationships', 'Which word means "stepfather" or "father-in-law"?',
  ['le beau-père', 'le grand-père', 'le parrain', 'le demi-frère'],
  '"Beau-" can mean step- or in-law. "Le parrain" is a godfather and "le demi-frère" is a half-brother or stepbrother.')
q('V', 'Personality', 'Someone who is "têtu" is…',
  ['stubborn', 'shy', 'hard-working', 'funny'],
  'Shy is "timide", hard-working is "travailleur" and funny is "drôle" or "marrant".')
q('V', 'Personality', 'Which adjective means "selfish"?',
  ['égoïste', 'généreux', 'paresseux', 'bavard'],
  'Généreux means generous, paresseux lazy and bavard chatty.')
// School and work
q('V', 'School', '"Le bulletin scolaire" is…',
  ['a school report', 'a school bus', 'a school newsletter', 'a timetable'],
  'A timetable is "l\'emploi du temps". "Le car scolaire" is the school bus.')
q('V', 'School', 'If a student "redouble", they…',
  ['repeat a school year', 'double their grades', 'skip a year', 'change schools'],
  '"Redoubler" means to repeat the year. It is common in the French system.')
q('V', 'School', '"La rentrée" refers to…',
  ['the start of the new school year', 'the school entrance', 'returning home from school', 'a school trip'],
  'In France, la rentrée is in early September and is a big cultural event.')
q('V', 'Work', 'Which phrase means "to apply for a job"?',
  ['poser sa candidature', 'gagner sa vie', 'faire un stage', 'être au chômage'],
  'Gagner sa vie is to earn a living, faire un stage is to do work experience and être au chômage is to be unemployed.')
q('V', 'Work', '"Un petit boulot" is…',
  ['a part-time or casual job', 'a small office', 'a short holiday', 'a child\'s toy'],
  '"Boulot" is informal for "travail". Students often have un petit boulot, such as babysitting.')
q('V', 'Work', '"Le salaire" means…',
  ['wages or salary', 'the living room', 'the salad', 'the meeting'],
  'Do not confuse it with "le salon" (living room).')
// Health and lifestyle
q('V', 'Health', '"J\'ai mal au cœur" usually means…',
  ['I feel sick', 'I have heart disease', 'I am heartbroken', 'I have a sore back'],
  'This idiom means feeling nauseous. "J\'ai le cœur brisé" means I am heartbroken.')
q('V', 'Health', 'Which phrase means "to keep fit"?',
  ['garder la forme', 'perdre du poids', 'se faire mal', 'avoir sommeil'],
  'Perdre du poids is to lose weight, se faire mal is to hurt yourself and avoir sommeil is to be sleepy.')
q('V', 'Health', '"Le tabagisme" refers to…',
  ['smoking (tobacco addiction)', 'a tobacco shop or kiosk', 'a tax on cigarettes', 'passive smoking only'],
  'A tobacco shop is "un tabac". Binge drinking is often "la beuverie" or "le binge drinking".')
q('V', 'Health', '"Une alimentation équilibrée" means…',
  ['a balanced diet', 'a food shop', 'an equal portion', 'a fast-food meal'],
  'You will often see this in texts about healthy living, along with "les matières grasses" (fats).')
// Technology and media
q('V', 'Technology', '"Le harcèlement en ligne" means…',
  ['cyberbullying', 'online shopping', 'a connection problem', 'online gaming'],
  '"Harcèlement" means harassment or bullying. "En ligne" means online.')
q('V', 'Technology', 'Which word means "a download"?',
  ['un téléchargement', 'un télécopieur', 'un écran', 'un mot de passe'],
  'Un écran is a screen and un mot de passe is a password.')
q('V', 'Technology', '"Les réseaux sociaux" are…',
  ['social networks', 'social workers', 'social classes', 'social events'],
  '"Réseau" means network. "Un réseau" also appears in phrases like "le réseau Wi-Fi".')
q('V', 'Media', '"Les actualités" means…',
  ['the news', 'the actual facts', 'activities', 'current affairs magazines only'],
  'This is a false friend: "actuellement" means "currently", not "actually". "Actually" is "en fait".')
// Environment and global issues
q('V', 'Environment', '"Le réchauffement climatique" means…',
  ['global warming', 'climate heating systems', 'a heatwave', 'weather forecast'],
  'A heatwave is "une canicule" and the weather forecast is "la météo".')
q('V', 'Environment', '"Les espèces menacées" are…',
  ['endangered species', 'dangerous spices', 'threatened people', 'protected areas'],
  '"Espèce" means species. "Menacer" means to threaten.')
q('V', 'Global issues', '"Les sans-abri" are…',
  ['homeless people', 'people without umbrellas', 'refugees', 'unemployed people'],
  '"Un abri" is a shelter. Refugees are "les réfugiés".')
q('V', 'Global issues', '"La pauvreté" means…',
  ['poverty', 'poetry', 'power', 'politeness'],
  'Poetry is "la poésie" and politeness is "la politesse".')
q('V', 'Global issues', '"Faire du bénévolat" means…',
  ['to do voluntary work', 'to be lucky', 'to do well at school', 'to go on holiday'],
  'A volunteer is "un(e) bénévole".')
// Travel and culture
q('V', 'Travel', '"Un aller-retour" is…',
  ['a return ticket', 'a one-way ticket', 'a roundabout', 'a delay'],
  'A one-way ticket is "un aller simple". A delay is "un retard".')
q('V', 'Travel', '"Le séjour" means…',
  ['a stay or visit', 'the station', 'the seat', 'a journey'],
  'Le séjour can also mean the living room. Context decides the meaning.')
q('V', 'Culture', '"Une fête" in French can mean…',
  ['a party or a festival', 'only a birthday', 'a type of food', 'a holiday home'],
  '"Faire la fête" means to party. "La fête nationale" (14 July) is France\'s national day.')
// False friends and connectives
q('V', 'False friends', '"Sensible" in French means…',
  ['sensitive', 'sensible', 'sentimental', 'serious'],
  'False friend: "sensible" in English is "raisonnable" or "sage" in French.')
q('V', 'False friends', '"La librairie" is…',
  ['a bookshop', 'a library', 'a laboratory', 'a liberty'],
  'A library is "la bibliothèque". This false friend is a classic exam trap.')
q('V', 'False friends', '"Attendre" means…',
  ['to wait for', 'to attend', 'to listen', 'to attack'],
  'To attend is "assister à". "J\'attends le bus" means "I\'m waiting for the bus".')
q('V', 'False friends', '"Rester" means…',
  ['to stay', 'to rest', 'to arrest', 'to restore'],
  'To rest is "se reposer".')
q('V', 'Connectives', 'Which connective means "however"?',
  ['cependant', 'donc', 'puisque', 'ensuite'],
  'Donc means therefore, puisque means since or because, and ensuite means then or next.')
q('V', 'Connectives', '"Bien que" means "although". What follows it?',
  ['a verb in the subjunctive', 'a verb in the future tense', 'a noun only', 'an infinitive'],
  'Example: "Bien qu\'il soit fatigué, il travaille." Using it correctly shows a high level of grammar.')
q('V', 'Connectives', 'Which phrase means "on the other hand"?',
  ['par contre', 'par exemple', 'en plus', 'tout de suite'],
  'Par exemple means for example, en plus means moreover and tout de suite means immediately.')
q('V', 'Opinions', 'Which phrase expresses a strong opinion in a formal way?',
  ['Je suis persuadé(e) que…', 'Je trouve ça cool que…', 'Bof, je ne sais pas si…', 'Ça va, je pense que…'],
  'Phrases like "à mon avis", "il me semble que" and "je suis persuadé(e) que" raise the level of written responses.')
q('V', 'Opinions', '"Ça m\'est égal" means…',
  ['I don\'t mind', 'It\'s equal to me', 'I agree', 'I hate it'],
  'This is a useful way to express indifference.')

/* ---------- G: Grammar ---------- */
q('G', 'Present tense', 'Choose the correct form: "Nous ___ (finir) nos devoirs."',
  ['finissons', 'finons', 'finissez', 'finirons'],
  'Regular -ir verbs add -iss- in the plural: nous finissons, vous finissez, ils finissent.')
q('G', 'Present tense', 'Choose the correct form of "aller": "Ils ___ au cinéma."',
  ['vont', 'allent', 'vais', 'allez'],
  'Aller is irregular: je vais, tu vas, il va, nous allons, vous allez, ils vont.')
q('G', 'Present tense', 'Choose the correct form of "faire": "Vous ___ du sport?"',
  ['faites', 'faisez', 'font', 'fais'],
  'Faire is irregular: vous faites. "Faisez" does not exist.')
q('G', 'Passé composé', 'Which verb uses "être" in the passé composé?',
  ['arriver', 'manger', 'finir', 'prendre'],
  'Verbs of movement like aller, venir, arriver, partir, sortir and naître, plus all reflexive verbs, use être.')
q('G', 'Passé composé', 'Choose the correct sentence: "She went to Paris."',
  ['Elle est allée à Paris.', 'Elle a allé à Paris.', 'Elle est allé à Paris.', 'Elle allée à Paris.'],
  'Aller uses être, and the past participle agrees with the subject: allée (feminine).')
q('G', 'Passé composé', 'What is the past participle of "voir"?',
  ['vu', 'voyé', 'vi', 'voit'],
  'Other common irregular participles: faire → fait, prendre → pris, avoir → eu, être → été.')
q('G', 'Passé composé', 'Choose the correct sentence: "We got up at 7."',
  ['Nous nous sommes levés à 7 heures.', 'Nous avons levé à 7 heures.', 'Nous sommes levé à 7 heures.', 'Nous nous avons levés à 7 heures.'],
  'Reflexive verbs use être, keep the reflexive pronoun and usually agree with the subject.')
q('G', 'Imperfect tense', 'Which tense describes what you used to do regularly in the past?',
  ['the imperfect (l\'imparfait)', 'the passé composé', 'the future', 'the conditional'],
  'Example: "Quand j\'étais petit, je jouais au foot tous les jours." The passé composé is for single completed actions.')
q('G', 'Imperfect tense', 'Choose the correct imperfect form: "Quand j\'___ jeune, j\'habitais à Lyon."',
  ['étais', 'ai été', 'serai', 'suis'],
  'Être in the imperfect: j\'étais, tu étais, il était. It is the only verb with an irregular imperfect stem.')
q('G', 'Imperfect vs passé composé', 'Which sentence uses the tenses correctly?',
  ['Je regardais la télé quand le téléphone a sonné.', 'J\'ai regardé la télé quand le téléphone sonnait.', 'Je regardais la télé quand le téléphone sonnait soudain une fois.', 'J\'ai regardé quand a sonné.'],
  'The imperfect sets the background (was watching), and the passé composé shows the interrupting event (rang).')
q('G', 'Future tense', 'Choose the correct future form: "Demain, je ___ (aller) à la plage."',
  ['irai', 'allerai', 'vais', 'irais'],
  'Aller has an irregular future stem: ir-. "Irais" is the conditional.')
q('G', 'Future tense', 'Which is the near future (futur proche)?',
  ['Je vais manger', 'Je mangerai', 'Je mangerais', 'J\'ai mangé'],
  'Futur proche = aller + infinitive ("I\'m going to eat"). "Je mangerai" is the simple future.')
q('G', 'Future tense', 'What is the future stem of "avoir"?',
  ['aur-', 'av-', 'avoir-', 'ai-'],
  'Irregular stems: avoir → aur-, être → ser-, faire → fer-, pouvoir → pourr-, voir → verr-.')
q('G', 'Conditional', 'Choose the correct form: "Si j\'avais de l\'argent, je ___ un vélo."',
  ['achèterais', 'achèterai', 'achète', 'ai acheté'],
  'Si + imperfect is followed by the conditional: "If I had money, I would buy a bike."')
q('G', 'Conditional', '"Je voudrais" means…',
  ['I would like', 'I want', 'I wanted', 'I will want'],
  'The conditional of vouloir is a polite way of asking for something.')
q('G', 'Subjunctive', 'Which phrase must be followed by the subjunctive?',
  ['Il faut que', 'Je pense que', 'Il est certain que', 'Parce que'],
  'Il faut que, bien que, pour que and expressions of wish or emotion trigger the subjunctive. "Je pense que" usually takes the indicative.')
q('G', 'Subjunctive', 'Choose the correct form: "Il faut que tu ___ (faire) tes devoirs."',
  ['fasses', 'fais', 'feras', 'faisais'],
  'Faire has an irregular subjunctive: que je fasse, que tu fasses, qu\'il fasse.')
q('G', 'Pronouns', 'Replace the noun with a pronoun: "Je vois Marie." →',
  ['Je la vois.', 'Je lui vois.', 'Je vois la.', 'Je vois elle.'],
  'Direct object pronouns (le, la, les) go before the verb.')
q('G', 'Pronouns', 'Replace the noun with a pronoun: "Je parle à mon frère." →',
  ['Je lui parle.', 'Je le parle.', 'Je parle lui.', 'Je y parle.'],
  'Parler à takes an indirect object, so use lui (to him or her) or leur (to them).')
q('G', 'Pronouns', 'What does "y" replace in "J\'y vais"?',
  ['a place, meaning "there"', 'a person, meaning "him"', 'a quantity, meaning "some"', 'a time, meaning "then"'],
  '"Y" replaces à + place. "En" replaces de + noun, often a quantity: "J\'en ai deux."')
q('G', 'Negatives', 'Which sentence means "I never eat meat"?',
  ['Je ne mange jamais de viande.', 'Je ne mange pas de viande.', 'Je ne mange plus de viande.', 'Je ne mange rien de viande.'],
  'Ne… pas = not, ne… jamais = never, ne… plus = no longer and ne… rien = nothing. After a negative, "du/de la" becomes "de".')
q('G', 'Negatives', 'Where does "ne… pas" go in the passé composé?',
  ['Around the auxiliary: Je n\'ai pas mangé.', 'Around the participle: J\'ai ne mangé pas.', 'At the end: J\'ai mangé ne pas.', 'Before the subject: Ne pas j\'ai mangé.'],
  'The negative wraps around the auxiliary verb (avoir or être).')
q('G', 'Adjectives', 'Which is correct?',
  ['une belle maison blanche', 'une blanche maison belle', 'une maison belle blanche', 'une belle blanche maison'],
  'Most adjectives follow the noun, but common ones (BANGS: beauty, age, number, goodness, size) go before it.')
q('G', 'Adjectives', 'What is the feminine form of "heureux"?',
  ['heureuse', 'heureuxe', 'heureuxse', 'heureuze'],
  'Adjectives ending in -eux become -euse in the feminine: sérieux → sérieuse.')
q('G', 'Comparatives', 'How do you say "better" (the adjective) in French?',
  ['meilleur', 'plus bon', 'mieux', 'bonner'],
  '"Meilleur" is the adjective (un meilleur film). "Mieux" is the adverb (il chante mieux).')
q('G', 'Comparatives', '"Paris est ___ grande ___ Lyon." Which words make "Paris is bigger than Lyon"?',
  ['plus… que', 'plus… de', 'aussi… comme', 'moins… plus'],
  'Plus… que = more… than, moins… que = less… than and aussi… que = as… as.')
q('G', 'Articles', 'Which is correct for "I like chocolate"?',
  ['J\'aime le chocolat.', 'J\'aime du chocolat.', 'J\'aime chocolat.', 'J\'aime de chocolat.'],
  'After verbs of liking and disliking, French uses the definite article (le, la, les) for things in general.')
q('G', 'Articles', 'Which is correct for "I eat some bread"?',
  ['Je mange du pain.', 'Je mange le pain.', 'Je mange de pain.', 'Je mange pain.'],
  'The partitive article (du, de la, des) means "some". It is often left out in English but required in French.')
q('G', 'Prepositions', 'Which is correct: "I live in France"?',
  ['J\'habite en France.', 'J\'habite à France.', 'J\'habite au France.', 'J\'habite dans France.'],
  'Use "en" with feminine countries, "au" with masculine countries (au Canada) and "à" with cities (à Paris).')
q('G', 'Depuis', '"J\'apprends le français depuis trois ans" means…',
  ['I have been learning French for three years', 'I learned French three years ago', 'I will learn French for three years', 'I learned French for three years'],
  'Depuis + present tense describes something that started in the past and is still going on.')
q('G', 'Infinitives', 'Which sentence uses "avant de" correctly?',
  ['Avant de sortir, je fais mes devoirs.', 'Avant de je sors, je fais mes devoirs.', 'Avant sortir, je fais mes devoirs.', 'Avant de sortant, je fais mes devoirs.'],
  '"Avant de" is followed by an infinitive. Complex structures like this impress examiners.')
q('G', 'Relative pronouns', 'Choose the correct relative pronoun: "Le livre ___ je lis est intéressant."',
  ['que', 'qui', 'dont', 'où'],
  '"Que" refers to the object (I read the book). "Qui" would be the subject of the next verb.')
q('G', 'Relative pronouns', 'Choose the correct relative pronoun: "C\'est la ville ___ je suis né."',
  ['où', 'que', 'qui', 'dont'],
  '"Où" is used for places and times: the town where I was born.')


/* ---------- Top-up ---------- */
q('V', 'Relationships', '"Se disputer avec quelqu\'un" means…',
  ['to argue with someone', 'to get on well with someone', 'to meet someone new', 'to look after someone'],
  'Je me dispute souvent avec mon frère. The opposite is "s\'entendre bien avec".')
q('V', 'Personality', 'Which adjective means "hard-working"?',
  ['travailleur', 'paresseux', 'bavard', 'timide'],
  'Paresseux = lazy, bavard = chatty, timide = shy. Feminine: travailleuse.')
q('V', 'Technology', '"Télécharger" means…',
  ['to download', 'to telephone', 'to charge a battery', 'to delete'],
  'Je télécharge de la musique. "Supprimer" = to delete, "recharger" = to recharge.')
q('V', 'Technology', '"Les réseaux sociaux" are…',
  ['social networks', 'social workers', 'school timetables', 'road networks'],
  'Useful for opinions: Les réseaux sociaux peuvent être dangereux car on ne sait pas qui est en ligne.')
q('V', 'Technology', '"Le harcèlement en ligne" means…',
  ['online bullying', 'online shopping', 'an online game', 'an online lesson'],
  'Cyberbullying is a common topic in the writing task. "Harceler" = to harass or bully.')
q('V', 'Health', '"Avoir mal à la tête" means…',
  ['to have a headache', 'to be bad at sport', 'to be tired', 'to have a cold'],
  'Avoir mal à + body part: j\'ai mal au ventre (stomach ache), j\'ai mal aux dents (toothache).')
q('V', 'Health', 'Which phrase means "to keep in shape"?',
  ['garder la forme', 'perdre du poids', 'prendre un repas', 'tomber malade'],
  'Perdre du poids = to lose weight, tomber malade = to fall ill.')
q('V', 'Health', '"Le tabagisme" refers to…',
  ['smoking (tobacco addiction)', 'drinking alcohol', 'eating sweets', 'doing drugs'],
  'La drogue = drugs, l\'alcool = alcohol. Les jeunes fument moins qu\'avant.')
q('V', 'Travel', '"L\'hébergement" means…',
  ['accommodation', 'luggage', 'the timetable', 'the airport'],
  'Types of hébergement: un hôtel, une auberge de jeunesse (youth hostel), un camping.')
q('V', 'Travel', '"Les bagages" are…',
  ['luggage', 'tickets', 'passengers', 'souvenirs'],
  'Le billet = ticket, le passager = passenger, le souvenir = souvenir.')
q('V', 'Travel', '"Le vol a été retardé" means…',
  ['the flight was delayed', 'the flight was cancelled', 'the bag was stolen', 'the flight was full'],
  'Retardé = delayed, annulé = cancelled. "Voler" can mean both "to fly" and "to steal".')
q('V', 'Culture', '"Une fête" means…',
  ['a party or festival', 'a holiday at school', 'a feast day only in winter', 'a family meal'],
  'La fête nationale (14 juillet) is France\'s national day. Bonne fête!')
q('G', 'Present tense', 'Choose the correct form: "Nous ___ (aller) au cinéma."',
  ['allons', 'allez', 'vont', 'vais'],
  'Aller is irregular: je vais, tu vas, il va, nous allons, vous allez, ils vont.')
q('G', 'Future tense', 'Which sentence uses the near future (futur proche)?',
  ['Je vais voyager en Italie.', 'Je voyagerai en Italie.', 'J\'ai voyagé en Italie.', 'Je voyageais en Italie.'],
  'Futur proche = aller + infinitive. "Je voyagerai" is the simple future.')
q('G', 'Passé composé', 'Which verb takes "être" in the passé composé?',
  ['partir', 'manger', 'finir', 'prendre'],
  'Verbs of movement like aller, venir, partir, arriver, and all reflexive verbs, use être: je suis parti(e).')
q('G', 'Passé composé', 'Choose the correct form: "Elle ___ en France l\'année dernière."',
  ['est allée', 'a allé', 'est allé', 'a allée'],
  'Aller takes être, and the past participle agrees with the subject: elle est allée.')
q('G', 'Conditional', 'Which is the conditional of "pouvoir" with "je"?',
  ['je pourrais', 'je pourrai', 'je pouvais', 'je peux'],
  'Conditional = future stem + imperfect endings. Pourrai (no s) is the future.')
q('G', 'Conditional', '"Si j\'étais riche, je ___ le monde."',
  ['voyagerais autour du', 'voyagerai autour du', 'voyage autour du', 'ai voyagé autour du'],
  'Si + imperfect, then conditional. This structure earns credit in writing tasks.')
q('G', 'Conditional', '"Il faudrait" means…',
  ['it would be necessary', 'it was necessary', 'it will be necessary', 'it is necessary'],
  'Il faut = it is necessary. Il faudrait protéger l\'environnement is a strong phrase for opinions.')
q('G', 'Subjunctive', 'Choose the correct form: "Je veux que tu ___ (venir) avec moi."',
  ['viennes', 'viens', 'viendras', 'venir'],
  'Vouloir que + subjunctive. The subjunctive of venir: que je vienne, que tu viennes.')
q('G', 'Subjunctive', 'Which phrase is followed by the subjunctive?',
  ['bien que', 'parce que', 'pendant que', 'après que'],
  'Bien que (although) always takes the subjunctive: bien qu\'il soit fatigué.')
q('G', 'Imperfect tense', 'When is the imperfect usually used?',
  ['For descriptions and habits in the past', 'For single actions that were completed', 'For plans and predictions about the future', 'For giving orders and instructions'],
  'Quand j\'étais petit, je jouais au foot tous les jours. Single completed actions use the passé composé.')

export const FRENCH_BANK = list
