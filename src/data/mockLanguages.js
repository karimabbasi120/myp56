// Language acquisition papers (French so far). 96 marks in 1 hour 45 minutes:
//   Listening  criterion A, 32 marks: one recording, facts then analysis
//   Reading    criterion B, 32 marks: two texts, then questions linking a
//              text to the recording
//   Writing    criterion D, 32 marks: one task chosen from two
// Emergent (phases 1 to 2), capable (3 to 4) and proficient (5 to 6) are
// separate papers. Only the criterion totals are fixed by the exam, so the
// mix of question types varies. The listening is a real French-language
// video embedded from YouTube (one with no dubbed audio track, so it plays
// in French for everyone). The reading texts are written for these papers.

export const PHASES = [
  { id: 'emergent', name: 'Emergent', phases: 'Phases 1 to 2' },
  { id: 'capable', name: 'Capable', phases: 'Phases 3 to 4' },
  { id: 'proficient', name: 'Proficient', phases: 'Phases 5 to 6' },
]

export const phaseName = (id) => PHASES.find((p) => p.id === id)?.name ?? 'Capable'

// Question helpers. Answers to choice questions are written first and
// shuffled when the paper is built.
const pick = (prompt, options, marks = 1) => ({ type: 'select', prompt, options, marks })
const short = (prompt, marks, markscheme, reject) => ({ type: 'short', prompt, marks, markscheme, ...(reject && { reject }) })
const trueFalse = (statement, isTrue, quote) => [
  { type: 'select', prompt: `Vrai ou faux ? ${statement}`, options: ['Vrai', 'Faux'], answer: isTrue ? 0 : 1, fixed: true, marks: 1 },
  ...(quote ? [short('Justifiez votre réponse avec des mots du texte.', 1, [`« ${quote} »`])] : []),
]

const WORD_GUIDE = { emergent: 175, capable: 225, proficient: 300 }

const D_BANDS = [
  ['29-32', 'Relevant, detailed and fully developed ideas. Wide range of vocabulary and complex structures, used accurately. Logical organisation. Format, register and tone fully suit the audience and purpose'],
  ['25-28', 'Relevant, well-developed ideas. Good range of vocabulary and structures, with few errors. Well organised, with a suitable format and register'],
  ['21-24', 'Mostly relevant ideas with some development. Varied vocabulary and some complex structures; errors rarely affect meaning. Format mostly appropriate'],
  ['17-20', 'Relevant ideas, some developed. Adequate vocabulary, mostly simple structures, some errors. Some organisation'],
  ['13-16', 'Some relevant ideas with little development. Limited vocabulary; errors sometimes affect meaning. Basic organisation'],
  ['9-12', 'Few relevant ideas. Basic vocabulary and frequent errors. Little awareness of format'],
  ['5-8', 'Very limited ideas and language; meaning often unclear'],
  ['1-4', 'Isolated words or phrases; does not address the task'],
]

export const LANGUAGE_SETS = [
  /* ---------------- Emergent ---------------- */
  {
    id: 'fr-e-nouvelle', subject: 'french', phase: 'emergent', context: 'Identities and relationships',
    video: {
      id: 'ST4sHSkOo0k',
      title: 'Préparer sa rentrée en 6e',
      channel: 'Maître Lucas',
      info: 'Une vidéo de Maître Lucas, un enseignant. Il donne des conseils aux élèves qui vont entrer au collège.',
      facts: [
        pick('Au début, l\'élève dit à Maître Lucas…', ['qu\'il stresse pour la 6e.', 'qu\'il est content d\'aller au collège.', 'qu\'il n\'aime pas les maths.', 'qu\'il a perdu son agenda.']),
        pick('Selon Maître Lucas, on a surtout peur…', ['de ne pas savoir.', 'des professeurs.', 'des devoirs.', 'des grands élèves.']),
        pick('À l\'école primaire, il y a…', ['un seul maître ou une seule maîtresse.', 'un professeur pour chaque matière.', 'trois professeurs.', 'un professeur principal.']),
        short('Nommez deux matières de la vidéo.', 2, ['1 mark each, up to 2: les maths; le français; l\'anglais']),
        short('Qui est le professeur principal ?', 1, ['Ton adulte référent: la personne vers qui tu vas si quelque chose ne va pas.']),
        ...trueFalse('Au collège, on reste dans la même salle toute la journée.', false),
        pick('Qu\'est-ce qui annonce la fin du cours ?', ['une sonnerie', 'le professeur principal', 'un message', 'une horloge']),
        short('Qu\'est-ce que l\'emploi du temps ?', 1, ['Le papier qui dit où aller et à quelle heure.']),
        short('Où est-ce qu\'on note ses devoirs ?', 1, ['Dans son agenda.']),
        ...trueFalse('Au collège, il n\'y a pas de récré.', false),
        pick('Combien de questions faut-il écrire sur une feuille ?', ['deux', 'une', 'trois', 'cinq']),
        pick('Quand faut-il préparer son sac ?', ['le soir avant la rentrée', 'le matin de la rentrée', 'le week-end', 'pendant la récré']),
        pick('Dans son sac, on met…', ['seulement ce dont on a besoin pour le lendemain.', 'tous ses livres.', 'son téléphone.', 'un goûter pour ses amis.']),
      ],
      analysis: [
        pick('C\'est quel type de vidéo ?', ['une vidéo de conseils', 'une publicité', 'un journal télévisé', 'un film']),
        pick('Cette vidéo est pour qui ?', ['les élèves qui entrent en 6e', 'les parents', 'les professeurs', 'les élèves de lycée']),
        short('Maître Lucas dit « tu » à la personne qui regarde. Pourquoi ?', 2, ['1 mark: pour parler directement à chaque élève', '1 mark: le ton est amical et proche, pas formel']),
        short('Maître Lucas dit que l\'emploi du temps sera « ton meilleur ami ». Qu\'est-ce que ça veut dire ?', 2, ['1 mark: l\'emploi du temps est très utile / il aide l\'élève', '1 mark: on va le regarder tout le temps, surtout au début']),
        short('Maître Lucas dit que les élèves de 6e sont « tous dans le même bateau ». Expliquez.', 2, ['1 mark: tous les élèves de 6e découvrent le collège en même temps', '1 mark: personne n\'est seul / ça rapproche les élèves']),
        short('Maître Lucas utilise « D\'abord », « Deuxième changement », « Troisième chose ». Pourquoi ?', 2, ['1 mark: pour organiser ses idées / être clair', '1 mark: pour aider les élèves à suivre et à se souvenir']),
        short('À la fin, Maître Lucas dit « On récapitule ». Pourquoi ?', 2, ['1 mark: il répète les idées importantes', '1 mark: pour que les élèves s\'en souviennent / pour finir de façon claire']),
        pick('Le ton de la vidéo est…', ['rassurant et positif.', 'triste.', 'en colère.', 'strict et sérieux.']),
        short('Donnez deux mots ou phrases de la vidéo qui montrent ce ton.', 2, ['1 mark each, up to 2: « C\'est normal »; « c\'est plutôt une bonne nouvelle »; « on te fait confiance »; « tu connais déjà pas mal de choses »; « Bonne rentrée »']),
        short('À votre avis, cette vidéo aide un élève stressé ? Justifiez avec deux détails de la vidéo.', 3, ['1 mark: a clear opinion', '1 mark each, up to 2: elle explique ce qui change; elle dit que le stress est normal; elle donne trois choses à faire; elle dit que les professeurs sont là pour aider']),
      ],
    },
    textA: {
      title: 'Texte A : Le blog d\'Inès',
      info: 'Inès écrit sur son blog.',
      body: "Ma ville, mon quartier\n\nSalut ! Je m'appelle Inès et j'habite à Lyon, dans le quartier de la Croix-Rousse. J'habite dans un appartement au quatrième étage avec ma mère et ma grand-mère. Il n'y a pas d'ascenseur, alors je monte beaucoup d'escaliers !\n\nMon quartier est très animé. Il y a une boulangerie, une pharmacie et un grand marché le dimanche matin. J'adore le marché, parce qu'il y a des fruits et des fleurs de toutes les couleurs. Ma grand-mère achète toujours des tomates et du fromage.\n\nPour aller au collège, je prends le métro. C'est rapide : dix minutes seulement. Le soir, je fais mes devoirs et ensuite je joue de la guitare.\n\nMon jour préféré, c'est le samedi. Je retrouve ma nouvelle amie Chloé au parc de la Tête d'Or. On parle, on rit et on mange une glace, même en hiver !\n\nLe seul problème de mon quartier ? Les rues sont en pente ! Mais ma grand-mère dit que c'est bon pour la santé.",
      questions: [
        pick('Inès habite avec qui ?', ['sa mère et sa grand-mère', 'ses parents', 'son père et son frère', 'sa tante']),
        ...trueFalse('Il y a un ascenseur dans l\'immeuble d\'Inès.', false, "Il n'y a pas d'ascenseur"),
        pick('Quand est le marché ?', ['le dimanche matin', 'le samedi soir', 'tous les jours', 'le mercredi']),
        short('Pourquoi Inès aime le marché ?', 1, ['Il y a des fruits et des fleurs de toutes les couleurs.']),
        pick('Comment Inès va au collège ?', ['en métro', 'à pied', 'en bus', 'à vélo']),
        short('Qu\'est-ce qu\'Inès fait après ses devoirs ?', 1, ['Elle joue de la guitare.']),
        ...trueFalse('Inès mange une glace seulement en été.', false, 'même en hiver'),
        short('Quel est le problème du quartier ?', 1, ['Les rues sont en pente.']),
        short('Ce texte est un blog. Trouvez deux caractéristiques d\'un blog dans le texte.', 2, ['1 mark each, up to 2: un titre; « Salut ! » pour saluer les lecteurs; Inès parle d\'elle (je); un ton familier; une question aux lecteurs (« Le seul problème de mon quartier ? »)']),
      ],
    },
    textB: {
      title: 'Texte B : Maison des jeunes',
      info: 'Une page d\'information pour les jeunes du quartier.',
      body: "MAISON DES JEUNES DE LA CROIX-ROUSSE\n\nTu as entre 11 et 17 ans ? Tu cherches une activité sympa après les cours ? Viens nous voir !\n\nNOS ACTIVITÉS\n• Lundi, 17 h 30 : théâtre\n• Mercredi, 14 h : football au stade municipal\n• Jeudi, 18 h : atelier cuisine du monde\n• Samedi, 10 h : club de lecture et de jeux de société\n\nNOS PRIX\n• Inscription pour l'année : 20 €\n• Atelier cuisine : 2 € par séance (ingrédients compris)\n• Tu viens d'arriver dans le quartier ? Le premier mois est gratuit !\n\nILS SONT VENUS\n« Ici, je me suis fait des amis en une semaine ! » Yanis, 13 ans\n« L'atelier cuisine, c'est génial : on goûte des plats de tous les pays. » Sarah, 15 ans\n\nINFOS PRATIQUES\nOuvert du lundi au samedi. Inscription sur place.",
      questions: [
        pick('Ce document est pour qui ?', ['les jeunes de 11 à 17 ans', 'les parents', 'les enfants de 6 ans', 'les professeurs']),
        pick('Complétez : Le football, c\'est le ___ à 14 h.', ['mercredi', 'lundi', 'jeudi', 'samedi']),
        pick('Quelle activité est le jeudi ?', ['l\'atelier cuisine du monde', 'le théâtre', 'le football', 'le club de lecture']),
        pick('Combien coûte l\'inscription pour l\'année ?', ['20 €', '2 €', '12 €', 'C\'est gratuit.']),
        ...trueFalse('L\'atelier cuisine est gratuit.', false, '2 € par séance'),
        short('Qui ne paie pas le premier mois ?', 1, ['Les jeunes qui viennent d\'arriver dans le quartier.']),
        short('Selon Yanis, quel est l\'avantage de la Maison des jeunes ?', 1, ['On se fait des amis vite (en une semaine).']),
        short('Trouvez deux éléments de présentation qui rendent le document facile à lire.', 2, ['1 mark each, up to 2: des titres en majuscules; des listes à points; les jours et les heures; les prix; des parties séparées']),
        short('Le document utilise « tu » et des questions au début. Pourquoi ?', 2, ['1 mark: pour parler directement aux jeunes', '1 mark: pour être amical / pour donner envie de venir']),
      ],
    },
    compare: [
      short('Maître Lucas dit qu\'au collège, il y aura toujours des copains (vidéo). Comment la Maison des jeunes (texte B) aide-t-elle aussi à se faire des amis ?', 2, ['1 mark: Yanis s\'est fait des amis en une semaine', '1 mark: des activités en groupe (théâtre, football, cuisine, jeux de société) OR le premier mois est gratuit pour les nouveaux']),
      short('Un élève arrive au collège et dans le quartier de la Croix-Rousse. Donnez-lui un conseil de la vidéo et une activité du texte B. Expliquez pourquoi.', 3, ['1 mark: a piece of advice from the video', '1 mark: an activity from Text B', '1 mark: a reason that links them, e.g. il va rencontrer des élèves et se sentir moins seul']),
      short('Dans le texte A, Inès a une nouvelle amie, Chloé. Quelle idée de la vidéo cela montre ? Justifiez.', 3, ['1 mark: « il y aura toujours des copains » OR « tous dans le même bateau »', '1 mark: Inès et Chloé se retrouvent au parc le samedi', '1 mark: link: on se fait vite des amis, donc il ne faut pas avoir peur']),
    ],
    writing: [
      { task: 'Tu viens d\'arriver dans une nouvelle ville. Écris un courriel à un ami ou une amie de ton ancienne ville.', must: ['ta nouvelle maison', 'ton nouveau collège', 'ce que tu fais le week-end', 'ce qui te manque'] },
      { task: 'Écris un article de blog pour présenter ton quartier à un nouvel élève.', must: ['les endroits importants', 'les activités pour les jeunes', 'ton endroit préféré et pourquoi'] },
    ],
  },

  /* ---------------- Capable ---------------- */
  {
    id: 'fr-c-gaspillage', subject: 'french', phase: 'capable', context: 'Globalization and sustainability',
    video: {
      id: '39infYYbGUs',
      title: 'Gaspillage alimentaire : que font les cantines ?',
      channel: 'France 3 Bretagne',
      info: 'Un reportage de la télévision régionale française, dans la cantine d\'un collège puis dans une école près de Rennes.',
      facts: [
        pick('Combien de collégiens déjeunent dans cette cantine chaque jour ?', ['1 000', '100', '400', '4 000']),
        pick('Après le repas, combien de déchets alimentaires reste-t-il dans le bac ?', ['environ 4 kg', 'environ 25 kg', 'environ 40 kg', 'environ 100 kg']),
        short('Quel est le menu du jour ? Donnez deux éléments.', 2, ['1 mark each, up to 2: du sauté de dinde (de la viande); de la semoule; des brocolis']),
        short('Quelle est la règle pour les élèves qui choisissent leur repas ?', 1, ['Manger tout ce qu\'ils ont pris.']),
        ...trueFalse('Les élèves de 6e et de 3e reçoivent les mêmes portions.', false),
        pick('Qu\'est-ce qui est en libre-service ?', ['les entrées et les desserts', 'le plat principal', 'les boissons', 'le fromage']),
        pick('Combien de tranches de pain un élève peut-il prendre au maximum ?', ['trois', 'une', 'deux', 'cinq']),
        short('À quoi servent les paniers antigaspi ?', 1, ['On y met ce qu\'on ne veut pas manger, et d\'autres personnes le prennent.']),
        pick('Le gaspillage de pain a baissé de…', ['80 à 90 %.', '8 à 9 %.', '25 %.', '50 %.']),
        short('Que va faire le chef avec les brocolis qui restent ? Donnez une possibilité.', 1, ['Un potage de légumes lundi, OR les resservir lundi en garniture.']),
        short('Que deviennent les déchets à la fin ?', 1, ['Ils sont transformés en compost dans une machine, pour les parterres de la ville.']),
        short('Dans l\'école près de Rennes, que fait-on des repas non consommés ?', 1, ['On les met dans un frigo pour d\'autres personnes qui en ont besoin.']),
        pick('Combien de repas sont redistribués chaque jour ?', ['une douzaine', 'une centaine', 'trois', 'cinq cents']),
      ],
      analysis: [
        pick('C\'est quel type de document ?', ['un reportage télévisé', 'un podcast', 'une publicité', 'un film de fiction']),
        pick('Quel est le but principal du reportage ?', ['montrer des solutions contre le gaspillage dans les cantines', 'vendre des produits locaux', 'critiquer les élèves', 'donner une recette de brocolis']),
        short('Au début, le journaliste demande : « comment font-ils ? ». Pourquoi pose-t-il cette question ?', 2, ['1 mark: pour créer de la curiosité / donner envie de continuer à regarder', '1 mark: pour annoncer le sujet: les solutions contre le gaspillage']),
        short('Le reportage commence par un chiffre : 4 kg de déchets pour 1 000 élèves, « c\'est très peu ». Quel est l\'effet de ce début ?', 2, ['1 mark: il surprend / montre tout de suite un bon résultat', '1 mark: un fait précis rend le reportage crédible']),
        short('Un élève dit qu\'il n\'aime pas les brocolis. Pourquoi le reportage montre-t-il cette opinion ?', 2, ['1 mark: c\'est honnête: les élèves n\'aiment pas tout', '1 mark: elle montre que choisir son repas évite de jeter (il ne prend pas ce qu\'il ne mange pas)']),
        short('L\'équipe de cuisine compare la cantine à « un restaurant ». Expliquez cette comparaison.', 2, ['1 mark: les élèves sont accueillis comme des clients', '1 mark: s\'ils sont bien accueillis, ils apprécient plus leur repas et gaspillent moins']),
        short('Le reportage donne la parole à des élèves, au chef et à une habitante. Pourquoi est-ce efficace ?', 3, ['1 mark: on entend plusieurs points de vue', '1 mark: des témoignages réels rendent le reportage crédible', '1 mark: il montre que le gaspillage concerne toute la communauté, pas seulement la cantine']),
        short('Deux élèves expliquent pourquoi il ne faut pas gaspiller. Donnez leurs deux raisons.', 2, ['1 mark: des enfants n\'ont pas la chance d\'avoir à manger', '1 mark: fabriquer la nourriture utilise de l\'énergie; la jeter pollue pour rien']),
        short('À la fin, le reportage dit qu\'en Bretagne, près de la moitié de la nourriture jetée l\'est à la maison. Pourquoi terminer avec cette information ?', 3, ['1 mark: elle élargit le sujet au-delà de la cantine', '1 mark: elle montre que le problème n\'est pas réglé', '1 mark: elle fait réfléchir les spectateurs à leurs propres habitudes']),
      ],
    },
    textA: {
      title: 'Texte A : Un frigo solidaire',
      info: 'Un article d\'un journal régional.',
      body: "Rennes : un frigo solidaire contre le gaspillage\n\nDepuis le mois de mars, un réfrigérateur pas comme les autres se trouve devant la bibliothèque du quartier de Villejean. Son principe est simple : chacun peut y déposer de la nourriture qu'il ne mangera pas, et chacun peut se servir, gratuitement et sans justification.\n\nL'idée vient de Samia Benali, une étudiante en biologie de 22 ans. « Dans ma résidence, je voyais des sacs entiers de courses partir à la poubelle avant les vacances. En même temps, certains de mes amis sautaient des repas parce qu'ils n'avaient pas assez d'argent. Ça n'avait aucun sens », raconte-t-elle.\n\nAvec une association du quartier, elle a obtenu l'accord de la mairie. Une dizaine de bénévoles vérifient le frigo deux fois par jour. Les règles sont strictes : pas de viande crue, pas de plats faits maison, et tous les produits doivent avoir une date de consommation.\n\nAujourd'hui, deux boulangeries et un supermarché voisin participent aussi. Selon l'association, près de 300 kilos de nourriture sont sauvés chaque mois.\n\nTout le monde n'est pas convaincu. Certains habitants craignent des problèmes d'hygiène. « Nous comprenons ces inquiétudes, répond Samia. C'est pour cela que les bénévoles jettent tout produit douteux. Pour l'instant, nous n'avons eu aucun problème. »\n\nProchaine étape : ouvrir un deuxième frigo près de l'université avant l'été.",
      questions: [
        pick('Où se trouve le frigo ?', ['devant la bibliothèque de Villejean', 'dans un supermarché', 'à l\'université', 'à la mairie']),
        ...trueFalse('Il faut payer pour prendre de la nourriture.', false, 'gratuitement'),
        short('Qu\'est-ce qui a choqué Samia ? Donnez deux détails.', 2, ['1 mark: des sacs de courses jetés avant les vacances', '1 mark: des amis qui sautaient des repas par manque d\'argent']),
        short('Qui vérifie le frigo, et combien de fois par jour ?', 2, ['1 mark: une dizaine de bénévoles', '1 mark: deux fois par jour']),
        short('Citez deux règles du frigo.', 2, ['1 mark each, up to 2: pas de viande crue; pas de plats faits maison; tous les produits doivent avoir une date de consommation']),
        ...trueFalse('Des commerces du quartier participent au projet.', true, 'deux boulangeries et un supermarché voisin participent aussi'),
        short('Quelle est la prochaine étape du projet ?', 1, ['Ouvrir un deuxième frigo près de l\'université avant l\'été.']),
      ],
    },
    textB: {
      title: 'Texte B : Stop au gaspillage',
      info: 'Une page web d\'information.',
      cite: 'Written for this practice paper. Figures based on ADEME and the UN Environment Programme.',
      body: "STOP AU GASPILLAGE !\n\nEn France, chaque personne jette environ 30 kg de nourriture par an, dont 7 kg de produits encore emballés.\n\n5 GESTES SIMPLES À LA MAISON\n1. Faites une liste avant d'aller au supermarché, et respectez-la.\n2. Dans le frigo, rangez les produits les plus anciens devant.\n3. Comprenez les dates : « à consommer jusqu'au » est une limite. « À consommer de préférence avant » ne l'est pas : le produit reste bon après cette date.\n4. Cuisinez les restes : le vieux pain devient du pain perdu, les légumes fatigués deviennent une soupe.\n5. Congelez ce que vous ne pouvez pas manger tout de suite.\n\nLE SAVIEZ-VOUS ?\nLe gaspillage alimentaire produit entre 8 et 10 % des gaz à effet de serre dans le monde.\n\nPartagez cette page avec #ZéroGaspi !",
      questions: [
        pick('Combien de nourriture une personne jette-t-elle par an en France ?', ['environ 30 kg', '7 kg', '10 kg', '300 kg']),
        short('Que représentent les 7 kg ?', 1, ['Des produits encore emballés.']),
        short('Que faut-il faire avant d\'aller au supermarché ?', 1, ['Faire une liste (et la respecter).']),
        ...trueFalse('Il faut jeter un produit après la date « à consommer de préférence avant ».', false, 'le produit reste bon après cette date'),
        short('Donnez un exemple pour cuisiner les restes.', 1, ['le vieux pain devient du pain perdu, OR les légumes fatigués deviennent une soupe']),
        pick('Quel est le but de ce document ?', ['donner des conseils pratiques', 'raconter une histoire', 'vendre un frigo', 'critiquer les supermarchés']),
        short('Identifiez deux conventions de ce type de page web et expliquez leur effet.', 3, ['1 mark each for two conventions: titre en majuscules; liste numérotée; encadré « Le saviez-vous ? »; chiffres; hashtag', '1 mark: explains an effect, e.g. clear and quick to read, statistics shock the reader, the hashtag invites sharing']),
        short('Pourquoi le document utilise-t-il l\'impératif (« Faites », « Rangez ») ?', 2, ['1 mark: ce sont des instructions claires et directes', '1 mark: il pousse le lecteur à agir']),
      ],
    },
    compare: [
      short('Le reportage et le texte A parlent tous les deux d\'un frigo. Comparez ces deux frigos.', 3, ['1 mark: reportage: les repas non consommés d\'une école près de Rennes, une douzaine par jour, pour les habitants qui en ont besoin', '1 mark: texte A: devant la bibliothèque de Villejean, tout le monde peut déposer et se servir; environ 300 kg par mois', '1 mark: similitude: les deux évitent le gaspillage et aident les personnes qui ont peu d\'argent']),
      short('Quel geste du texte B ressemble le plus à une solution de la cantine du reportage ? Justifiez.', 3, ['1 mark: a gesture from Text B', '1 mark: a matching solution from the video', '1 mark: explains the link, e.g. « Cuisinez les restes » and the broccoli made into soup on Monday; « Faites une liste » and taking only what you will eat']),
      short('Le texte B dit qu\'une personne jette environ 30 kg de nourriture par an. Le reportage dit que près de la moitié de la nourriture jetée en Bretagne l\'est à la maison. Que montrent ces deux informations ensemble ?', 2, ['1 mark: le gaspillage à la maison est très important', '1 mark: les gestes de chacun à la maison sont nécessaires, pas seulement les efforts des cantines']),
    ],
    writing: [
      { task: 'Votre collège veut réduire le gaspillage à la cantine. Écrivez un article pour le journal du collège.', must: ['présentez le problème', 'proposez au moins deux solutions', 'encouragez les élèves à participer'] },
      { task: 'Vous avez passé une journée comme bénévole dans une association contre le gaspillage. Écrivez une page de votre journal intime.', must: ['ce que vous avez fait', 'ce que vous avez appris', 'ce que vous avez ressenti'] },
    ],
  },

  /* ---------------- Proficient ---------------- */
  {
    id: 'fr-p-ecrans', subject: 'french', phase: 'proficient', context: 'Scientific and technical innovation',
    video: {
      id: 'DTVxQ3dvpXE', end: 269,
      title: 'Cellulaires interdits dans les écoles du Québec',
      channel: 'Radio-Canada Info',
      info: 'Une entrevue à la télévision québécoise, le jour où le gouvernement annonce l\'interdiction des cellulaires à l\'école. Le journaliste interroge Emmanuelle Parent, qui dirige un organisme qui travaille avec les jeunes et les écoles. La vidéo s\'arrête à 4:29.',
      facts: [
        pick('Qu\'est-ce qui sera interdit à partir de septembre ?', ['les cellulaires, les écrans et les écouteurs', 'seulement les cellulaires en classe', 'les ordinateurs de l\'école', 'les jeux vidéo à la maison']),
        short('Depuis janvier 2024, où les cellulaires étaient-ils déjà interdits ? Qu\'est-ce qui change ?', 2, ['1 mark: dans les salles de classe', '1 mark: l\'interdiction s\'étend aux corridors et au terrain de l\'école']),
        pick('Qui est Emmanuelle Parent ?', ['la directrice et cofondatrice d\'un organisme', 'la ministre de l\'Éducation', 'une enseignante de secondaire', 'une élève']),
        short('Selon elle, comment les équipes des écoles réagissent-elles ?', 1, ['Elles sont assez satisfaites en général.']),
        ...trueFalse('Selon Emmanuelle Parent, l\'interdiction garantit que les jeunes iront bien.', false),
        pick('Quel mot préfère-t-elle à « sevrage » ?', ['adaptation', 'dépendance', 'punition', 'autonomie']),
        short('Donnez deux façons dont les jeunes utilisent leur téléphone à l\'école, selon elle.', 2, ['1 mark each, up to 2: consulter leur horaire en ligne; se distraire pendant les pauses; socialiser avec des personnes à l\'extérieur']),
        short('Quel besoin le téléphone remplissait-il ?', 1, ['Socialiser et s\'occuper (either is enough).']),
        short('Citez deux choses qui pourraient remplacer le téléphone.', 2, ['1 mark each, up to 2: des tables de ping-pong; des jeux de cartes; des jeux de société; des comités sociaux']),
        ...trueFalse('Selon elle, l\'interdiction va beaucoup changer les écoles primaires.', false),
        short('Selon les adolescents, à quel moment le téléphone est-il une distraction ? Donnez un exemple.', 1, ['La veille d\'un examen, OR pendant leurs travaux, OR quand ils communiquent avec leurs parents.']),
      ],
      analysis: [
        pick('C\'est quel type de document ?', ['une entrevue dans une émission d\'information', 'un débat entre élèves', 'une publicité', 'un discours politique']),
        short('Le journaliste demande d\'abord sa « réaction à chaud ». Que demande-t-il, et pourquoi commencer ainsi ?', 2, ['1 mark: une réaction immédiate, spontanée', '1 mark: la nouvelle vient d\'être annoncée; c\'est l\'actualité du jour']),
        short('Emmanuelle Parent imagine ce que pensent les jeunes : « on sait ce qui est bon, on vous retire votre autonomie ». Pourquoi rapporte-t-elle ce point de vue ?', 3, ['1 mark: elle donne une voix aux jeunes / montre de l\'empathie', '1 mark: elle reconnaît que la mesure peut paraître paternaliste', '1 mark: son analyse paraît équilibrée, donc plus crédible']),
        short('Elle refuse de parler de « sevrage » et préfère « adaptation ». Analysez ce choix de mot.', 3, ['1 mark: « sevrage » fait penser à une drogue et à la dépendance', '1 mark: « adaptation » est plus neutre et moins négatif', '1 mark: elle ne veut pas présenter les jeunes comme des dépendants']),
        short('Le journaliste parle du « vide » que l\'interdiction va laisser. Expliquez cette image et la réponse d\'Emmanuelle Parent.', 3, ['1 mark: le téléphone occupait du temps et répondait à un besoin', '1 mark: si on l\'enlève sans rien proposer, il reste un manque', '1 mark: elle veut « remplir le vide » avec des activités (ping-pong, jeux, comités)']),
        short('Elle demande : « qu\'est-ce qu\'on fait pour leur donner des opportunités de s\'engager dans leur école autrement qu\'en les punissant ? ». Quel est l\'effet de cette question ?', 3, ['1 mark: une question rhétorique qui fait réfléchir', '1 mark: elle critique une approche seulement punitive', '1 mark: elle propose une vision positive: faire participer les jeunes']),
        short('La position d\'Emmanuelle Parent est-elle pour, contre ou nuancée ? Justifiez avec deux éléments.', 3, ['1 mark: nuancée', '1 mark each, up to 2: l\'interdiction est « un début », pas « une garantie »; le téléphone « n\'est pas que négatif »; « il y aura de la résistance et il faut l\'accueillir »; elle voit des bénéfices et des défis']),
      ],
    },
    textA: {
      title: 'Texte A : Rendons aux élèves le temps de s\'ennuyer',
      info: 'Une tribune publiée dans un magazine sur l\'éducation.',
      body: "Rendons aux élèves le temps de s'ennuyer\npar Hélène Vasseur, professeure de lettres\n\nDepuis la rentrée, les téléphones portables sont interdits dans notre lycée, y compris pendant les récréations. Lorsque la direction a annoncé cette mesure, j'avoue avoir été sceptique. Nos élèves ont seize ou dix-sept ans : ne fallait-il pas leur faire confiance ?\n\nTrois mois plus tard, je dois reconnaître que je me suis trompée.\n\nLe changement le plus frappant s'est produit dans la cour. Là où je voyais autrefois des rangées d'adolescents silencieux, penchés sur leur écran, j'entends à nouveau des conversations, des disputes, des éclats de rire. Un élève m'a confié qu'il avait « redécouvert » des camarades qu'il côtoyait depuis trois ans sans jamais vraiment leur parler.\n\nEn classe aussi, quelque chose a changé. Les élèves semblent plus disponibles. Bien sûr, ils ne sont pas devenus passionnés par la grammaire du jour au lendemain. Mais leur attention ne se fragmente plus au rythme des vibrations.\n\nOn objectera que le téléphone est un outil pédagogique, qu'il permet de chercher une définition ou de vérifier une date. C'est vrai. Mais notre établissement dispose d'ordinateurs, et rien n'empêche un enseignant de les utiliser lorsque c'est utile. L'outil reste disponible ; c'est la distraction permanente qui disparaît.\n\nOn objectera surtout que nous préparons mal nos élèves au monde réel, où les écrans sont partout. Je crois exactement l'inverse. Apprendre à se concentrer, à supporter quelques minutes d'ennui sans chercher une échappatoire, à regarder ses camarades dans les yeux : voilà des compétences que le monde réel réclame, et que les écrans ne nous apprennent pas.\n\nL'ennui n'est pas un ennemi. C'est souvent de lui que naissent les idées.",
      questions: [
        short('Quelle mesure a été prise dans le lycée ?', 1, ['Les téléphones sont interdits, même pendant les récréations.']),
        ...trueFalse('L\'autrice pense aujourd\'hui que sa première réaction était juste.', false, 'je me suis trompée'),
        short('Décrivez le changement dans la cour avec deux détails du texte.', 2, ['1 mark: avant, des adolescents silencieux, penchés sur leur écran', '1 mark: maintenant, des conversations, des disputes, des éclats de rire']),
        short('Comment l\'autrice répond-elle à l\'argument selon lequel le téléphone est un outil pédagogique ?', 2, ['1 mark: le lycée a des ordinateurs que les enseignants peuvent utiliser', '1 mark: l\'outil reste disponible; seule la distraction permanente disparaît']),
        short('Identifiez deux caractéristiques d\'une tribune dans ce texte.', 2, ['1 mark each, up to 2: le nom et la profession de l\'autrice; la première personne (je); des contre-arguments (« On objectera que… »); une opinion claire; une conclusion forte']),
        short('Analysez l\'effet de la dernière phrase : « L\'ennui n\'est pas un ennemi. C\'est souvent de lui que naissent les idées. »', 3, ['1 mark: deux phrases courtes, faciles à retenir', '1 mark: un paradoxe / une personnification de l\'ennui', '1 mark: une conclusion forte qui reprend le titre et donne une vision positive de l\'ennui']),
      ],
    },
    textB: {
      title: 'Texte B : Sept jours sans smartphone',
      info: 'Un article de blog écrit par une lycéenne.',
      body: "Sept jours sans smartphone : mon expérience\nPublié par Léna R., 16 ans\n\nLundi matin, j'ai éteint mon téléphone et je l'ai rangé dans un tiroir. Le défi, lancé par mon professeur d'éducation civique, était simple : une semaine sans smartphone. Je pensais que ce serait facile. J'avais tort.\n\nLe premier jour, j'ai tendu la main vers ma poche une bonne trentaine de fois. Je ne voulais rien faire de précis : c'était un réflexe, comme se gratter le nez. Le soir, je me sentais étrangement nerveuse, persuadée que mes amis parlaient de quelque chose d'important sans moi.\n\nLe troisième jour, quelque chose a basculé. Dans le bus, au lieu de faire défiler des vidéos, j'ai regardé par la fenêtre. Ça paraît ridicule, mais j'ai remarqué une boulangerie devant laquelle je passais tous les matins depuis deux ans sans jamais l'avoir vue.\n\nTout n'a pas été positif. Organiser une sortie avec mes amis est devenu un vrai casse-tête, et j'ai raté l'anniversaire surprise d'une copine, parce que l'invitation avait été envoyée sur un groupe de discussion. Ça, je l'ai mal vécu.\n\nAujourd'hui, j'ai rallumé mon téléphone. Mais j'ai gardé deux habitudes : il dort dans la cuisine, et je ne le sors plus dans les transports. Je ne suis pas devenue une ennemie de la technologie. J'ai simplement compris qu'il y a une différence entre utiliser un outil et être utilisée par lui.\n\nEt vous, vous tiendriez combien de temps ? Dites-le-moi en commentaire !",
      questions: [
        short('Qui a lancé le défi ?', 1, ['Son professeur d\'éducation civique.']),
        ...trueFalse('Avant de commencer, Léna pensait que le défi serait difficile.', false, 'Je pensais que ce serait facile'),
        short('Comment Léna se sentait-elle le premier soir, et pourquoi ?', 2, ['1 mark: nerveuse', '1 mark: elle pensait que ses amis parlaient de quelque chose d\'important sans elle']),
        short('Quelles habitudes Léna a-t-elle gardées ?', 2, ['1 mark: le téléphone dort dans la cuisine', '1 mark: elle ne le sort plus dans les transports']),
        short('Analysez la comparaison « c\'était un réflexe, comme se gratter le nez ».', 2, ['1 mark: c\'est un geste automatique, sans réfléchir', '1 mark: une image banale qui montre que la dépendance est devenue normale, presque invisible']),
        short('Expliquez la différence que Léna fait entre « utiliser un outil » et « être utilisée par lui ».', 2, ['1 mark: utiliser: c\'est elle qui décide', '1 mark: être utilisée: le téléphone contrôle son temps et son attention']),
        short('Pourquoi Léna termine-t-elle par une question aux lecteurs ?', 1, ['C\'est une convention du blog: elle veut que les lecteurs participent / laissent un commentaire.']),
      ],
    },
    compare: [
      short('Emmanuelle Parent dit que le gouvernement veut favoriser la socialisation en face-à-face (vidéo). Que montre le texte A à ce sujet ?', 2, ['1 mark: dans la cour, des conversations, des disputes et des éclats de rire au lieu d\'adolescents silencieux', '1 mark: un élève a « redécouvert » des camarades, donc l\'objectif semble atteint']),
      short('Comparez la position d\'Hélène Vasseur (texte A) et celle d\'Emmanuelle Parent (vidéo) sur l\'interdiction.', 3, ['1 mark: Vasseur soutient clairement l\'interdiction (elle reconnaît s\'être trompée)', '1 mark: Parent est nuancée: c\'est un début, pas une garantie; le téléphone n\'est pas que négatif', '1 mark: a point in common, e.g. both want young people to talk face to face']),
      short('Quels aspects de l\'expérience de Léna (texte B) confirment l\'analyse d\'Emmanuelle Parent ? Donnez trois éléments.', 3, ['1 mark: une période d\'adaptation difficile (la main vers la poche trente fois; nerveuse le premier soir)', '1 mark: le téléphone répondait à un besoin social (sortie difficile à organiser; anniversaire raté)', '1 mark: le téléphone n\'est pas que négatif: Léna l\'a rallumé, mais l\'utilise autrement']),
    ],
    writing: [
      { task: 'Votre lycée envisage d\'interdire les téléphones portables pendant toute la journée. Écrivez une lettre ouverte au directeur ou à la directrice.', must: ['donnez votre opinion avec des arguments', 'répondez à au moins un argument opposé', 'proposez une solution'] },
      { task: 'Vous participez à un concours d\'éloquence sur le thème « Un monde sans écran ? ». Écrivez le discours que vous présenterez devant les élèves de votre établissement.', must: ['ce que la technologie nous apporte', 'ce qu\'elle nous enlève', 'votre conclusion personnelle'] },
    ],
  },
]

// French typography: a thin space before : ; ! ? and inside « ».
const typeset = (s) => s.replace(/ ([:;!?»])/g, '\u202f$1').replace(/« /g, '«\u202f')
const fr = (x) =>
  typeof x === 'string' ? typeset(x) : Array.isArray(x) ? x.map(fr) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, k === 'src' || k === 'id' ? v : fr(v)])) : x

export function buildLanguagePaper({ subject, level, recent, shuffle }) {
  const phase = PHASES.some((p) => p.id === level) ? level : 'capable'
  const sets = shuffle(LANGUAGE_SETS.filter((s) => s.subject === subject && s.phase === phase))
  const set = sets.find((s) => !recent.has(s.id)) ?? sets[0]
  if (!set) return null

  // Choice answers are written first; shuffle them and remember where the
  // right one landed.
  const ready = (criterion) => (q) => {
    if (q.type !== 'select' || q.fixed) return { ...q, criterion }
    const options = shuffle(q.options)
    return { ...q, criterion, options, answer: options.indexOf(q.options[0]) }
  }
  const { video } = set
  const youtube = { id: video.id, start: video.start, end: video.end, title: video.title, channel: video.channel, info: video.info }
  const say = 'Regardez la vidéo autant de fois que nécessaire. Répondez en français.'
  const W = WORD_GUIDE[phase]

  const questions = [
    { title: 'Listening: understanding the video', minutes: 15, intro: say, youtube, parts: video.facts.map(ready('A')) },
    { title: 'Listening: how the speakers communicate', minutes: 20, intro: 'Ces questions portent sur la même vidéo.', youtube, parts: video.analysis.map(ready('A')) },
    { title: 'Reading: Text A', minutes: 12, intro: 'Lisez le texte, puis répondez en français.', passage: { written: true, ...set.textA }, parts: set.textA.questions.map(ready('B')) },
    { title: 'Reading: Text B', minutes: 12, intro: 'Lisez le texte, puis répondez en français.', passage: { written: true, ...set.textB }, parts: set.textB.questions.map(ready('B')) },
    { title: 'Reading: comparing texts', minutes: 11, intro: 'Ces questions portent sur un texte écrit et sur la vidéo.', parts: set.compare.map(ready('B')) },
    {
      title: 'Writing', minutes: 35, intro: `Contexte mondial : ${set.context}.`,
      parts: [{
        type: 'extended', criterion: 'D', marks: 32, split: { D: 32 }, wordGuide: W, command: '',
        prompt: `Choisissez UNE tâche. Écrivez environ ${W} mots.\n\n${set.writing.map((w, i) => `Tâche ${i + 1} : ${w.task}\nParlez de : ${w.must.join(' ; ')}.`).join('\n\n')}\n\nAu début de votre réponse, écrivez le numéro de la tâche.`,
        markscheme: ['Mark against the expectations for your phase, not a native speaker', 'Covers every point listed for the task', 'Format, register and tone suit the text type and reader', 'Quality matters more than length: cut filler'],
        bands: { D: D_BANDS },
      }],
    },
  ]

  return {
    blockIds: [set.id],
    level: phase,
    questions: fr(questions).map((q, i) => ({
      ...q,
      id: `q${i + 1}`,
      parts: q.parts.map((p, j) => ({ ...p, id: `${i + 1}.${j + 1}` })),
    })),
  }
}
