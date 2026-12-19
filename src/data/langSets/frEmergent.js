import { kit } from '../mockLangKit'

const { pick, short, trueFalse } = kit('french')

export default [
  {
    id: 'fr-e-repas', subject: 'french', phase: 'emergent', context: 'Personal and cultural expression',
    video: {
      id: 'gcXpylmhLbg',
      title: 'France, pays de la gastronomie ?',
      channel: 'Décryptage FLE niveau A2',
      info: "Une vidéo sur les repas des Français pendant la semaine.",
      facts: [
        pick("Le petit déjeuner français est…", ["léger et rapide.", "très copieux.", "pris au restaurant.", "servi à midi."]),
        short("Nommez deux boissons du petit déjeuner.", 2, ["1 mark each, up to 2: le café; le café au lait; le chocolat chaud"]),
        short("Avec quoi est-ce qu'on mange les tartines ?", 1, ["Du beurre OR de la confiture."]),
        ...trueFalse("On mange des croissants tous les matins.", false),
        pick("Aujourd'hui, la plupart des élèves déjeunent…", ["à la cantine.", "à la maison.", "au restaurant.", "dans un parc."]),
        short("Comment est le repas de la cantine ? Donnez deux adjectifs.", 2, ["1 mark each, up to 2: complet; bon marché; simple"]),
        short("Qu'est-ce que les employés mangent à midi ? Donnez deux exemples.", 2, ["1 mark each, up to 2: un sandwich; un kebab; une quiche"]),
        short("Quand est-ce que les enfants prennent le goûter ?", 1, ["Après l'école / quand ils rentrent de l'école, avant le dîner."]),
        pick("Le dîner est vers…", ["20 h.", "18 h.", "16 h.", "22 h."]),
        short("D'où vient souvent le plat principal ? Donnez une réponse.", 1, ["Du supermarché, OR d'un traiteur, OR c'est un produit surgelé."]),
        pick("Les bons repas sont pour…", ["les jours de fête ou de repos.", "tous les soirs.", "le lundi midi.", "la cantine."]),
      ],
      analysis: [
        pick("C'est quel type de vidéo ?", ["une vidéo pour découvrir la culture française", "une publicité pour un restaurant", "une recette de cuisine", "un film"]),
        pick("Cette vidéo est surtout pour…", ["des personnes qui apprennent le français.", "des chefs de cuisine.", "des médecins.", "des bébés."]),
        short("La vidéo commence par « La gastronomie française est renommée partout dans le monde ». Pourquoi commencer avec cette idée ?", 2, ["1 mark: c'est une idée que tout le monde connaît", "1 mark: pour montrer ensuite que la réalité est différente / plus simple"]),
        short("Ensuite, la vidéo dit « mais dans la vie quotidienne… ». Pourquoi le mot « mais » est-il important ?", 2, ["1 mark: il oppose deux idées", "1 mark: les grands repas célèbres et les repas simples de tous les jours"]),
        short("La vidéo suit l'ordre de la journée. Pourquoi ?", 2, ["1 mark: c'est clair / facile à suivre", "1 mark: du petit déjeuner au dîner, comme une vraie journée"]),
        short("La vidéo compare « autrefois » et « aujourd'hui ». Qu'est-ce qui a changé, et pourquoi faire cette comparaison ?", 2, ["1 mark: avant, on déjeunait à la maison; maintenant, on mange à la cantine ou un sandwich", "1 mark: pour montrer que la vie et les habitudes changent"]),
        short("Pourquoi est-ce que les Français ne cuisinent pas tous les jours ?", 1, ["Il faut du temps pour cela."]),
        short("Trouvez deux mots de la vidéo qui montrent que les repas de la semaine sont rapides ou simples.", 2, ["1 mark each, up to 2: simple; léger; rapidement; un sandwich; surgelé"]),
        short("Le dîner « réunit la famille ». Qu'est-ce que cela montre ?", 2, ["1 mark: le dîner est un moment important", "1 mark: on est ensemble / on partage et on parle"]),
        short("Le titre est une question : « France, pays de la gastronomie ? ». Quelle est la réponse de la vidéo ? Justifiez avec deux détails.", 3, ["1 mark: oui et non / la réponse est nuancée", "1 mark each, up to 2: la cuisine française est célèbre; les repas de la semaine sont simples; le plat est souvent acheté ou surgelé; les bons repas sont pour les fêtes"]),
      ],
    },
    textA: {
      title: "Texte A : Une journée à Toulouse",
      info: "Tom, un élève canadien, écrit sur son blog.",
      body: `Une journée à Toulouse

Bonjour à tous ! Je m'appelle Tom, j'ai 13 ans et j'habite à Montréal. Cette semaine, je suis à Toulouse, chez ma correspondante, Camille. Voici une journée typique !

Le matin, on se lève à 7 h. Camille boit un chocolat chaud et mange des tartines avec du beurre. Moi, je préfère les céréales, mais il n'y en a pas !

À midi, on mange à la cantine du collège. Aujourd'hui, il y a du poulet, des haricots verts et un yaourt. C'est bon et pas cher : 3,50 €.

À 16 h 30, on rentre à la maison et on prend le goûter : du pain avec un morceau de chocolat. C'est bizarre, mais j'adore !

Le dîner est à 20 h. C'est très tard pour moi ! On mange tous ensemble à table, sans télévision. Il y a une soupe, du poisson, du fromage et une tarte aux pommes. Le père de Camille dit que le fromage, c'est obligatoire !

Le week-end, on va au marché et on cuisine une grande paella avec les grands-parents.

À bientôt !
Tom`,
      questions: [
        pick("Où habite Tom ?", ["à Montréal", "à Toulouse", "à Paris", "à Genève"]),
        short("Qu'est-ce que Camille mange le matin ?", 1, ["Des tartines avec du beurre."]),
        ...trueFalse("Tom mange des céréales chez Camille.", false, "il n'y en a pas"),
        pick("Combien coûte le repas à la cantine ?", ["3,50 €", "3 €", "5,30 €", "C'est gratuit."]),
        short("Qu'est-ce que Tom mange au goûter ?", 1, ["Du pain avec un morceau de chocolat."]),
        short("Pourquoi est-ce que l'heure du dîner est difficile pour Tom ?", 1, ["20 h, c'est très tard pour lui."]),
        ...trueFalse("La famille regarde la télévision pendant le dîner.", false, "sans télévision"),
        short("Qu'est-ce que la famille fait le week-end ? Donnez une activité.", 1, ["Elle va au marché, OR elle cuisine une paella avec les grands-parents."]),
        short("Ce texte est un blog. Trouvez deux caractéristiques d'un blog.", 2, ["1 mark each, up to 2: un titre; une salutation aux lecteurs (« Bonjour à tous ! »); la première personne (je); un ton familier; une formule de fin (« À bientôt ! »)"]),
      ],
    },
    textB: {
      title: "Texte B : Le menu de la semaine",
      info: "Une affiche à l'entrée d'une cantine.",
      body: `COLLÈGE JEAN-MOULIN : MENU DE LA SEMAINE

LUNDI
salade de tomates* • poulet rôti et haricots verts • yaourt*

MARDI
soupe de légumes • pâtes à la bolognaise • pomme*

MERCREDI
pas de cantine (cours le matin seulement)

JEUDI : MENU VÉGÉTARIEN
carottes râpées • omelette et pommes de terre • compote

VENDREDI : MENU DU MONDE (MAROC)
couscous aux légumes • orange à la cannelle

* = produit local

RAPPELS
• Prix du repas : 3,50 €
• Le pain est en libre-service : prends seulement ce que tu vas manger !
• Tu as une allergie ? Parle avec l'infirmière du collège.

Bon appétit !`,
      questions: [
        pick("Le lundi, le plat principal, c'est…", ["du poulet rôti avec des haricots verts.", "des pâtes à la bolognaise.", "une omelette.", "du couscous."]),
        pick("Pourquoi est-ce qu'il n'y a pas de cantine le mercredi ?", ["Il y a cours le matin seulement.", "La cantine est cassée.", "C'est un jour de fête.", "Les élèves vont au restaurant."]),
        short("Quel jour est végétarien ?", 1, ["Jeudi."]),
        short("Le menu du vendredi vient de quel pays ?", 1, ["Du Maroc."]),
        short("Nommez deux produits locaux.", 2, ["1 mark each, up to 2: les tomates (la salade de tomates); le yaourt; la pomme"]),
        ...trueFalse("On peut prendre beaucoup de pain et le jeter après.", false, "prends seulement ce que tu vas manger"),
        short("Un élève a une allergie. Qu'est-ce qu'il doit faire ?", 1, ["Parler avec l'infirmière du collège."]),
        short("Trouvez deux éléments de présentation qui rendent le menu facile à lire.", 2, ["1 mark each, up to 2: les jours en majuscules; une partie par jour; des listes à points; un symbole (*) pour les produits locaux; des titres"]),
        short("Pourquoi est-ce que le menu utilise « tu » ?", 1, ["Pour parler directement aux élèves OR pour avoir un ton amical."]),
      ],
    },
    compare: [
      short("La vidéo dit que le repas de la cantine est complet, bon marché et simple. Est-ce vrai dans le texte B ? Donnez deux détails.", 3, ["1 mark: oui", "1 mark each, up to 2: une entrée, un plat et un dessert (complet); 3,50 € (bon marché); des plats simples comme des pâtes ou du poulet"]),
      short("La vidéo parle du goûter. Qu'est-ce que Tom (texte A) pense de son goûter ?", 2, ["1 mark: du pain avec du chocolat, c'est bizarre", "1 mark: mais il adore"]),
      short("Comparez le dîner de la vidéo avec le dîner chez Camille (texte A). Donnez trois ressemblances.", 3, ["1 mark each, up to 3: c'est vers 20 h; toute la famille mange ensemble; il y a une entrée (la soupe), du poisson, du fromage et un dessert"]),
    ],
    writing: [
      { task: "Ton correspondant français va venir chez toi. Écris-lui un courriel pour présenter les repas dans ta famille.", must: ["le petit déjeuner", "le déjeuner à l'école", "le dîner en famille", "ton plat préféré"] },
      { task: "Écris un article pour le blog de ton collège : « Les repas dans mon pays ».", must: ["ce qu'on mange", "les heures des repas", "une différence avec la France"] },
    ],
  },

  {
    id: 'fr-e-animal', subject: 'french', phase: 'emergent', context: 'Identities and relationships',
    video: {
      id: 'A7iajnUhP54',
      title: 'Adopter un animal de compagnie',
      channel: 'Maître Lucas',
      info: "Une vidéo de Maître Lucas, un enseignant. Il parle avec un enfant qui veut un animal.",
      facts: [
        pick("Au début, l'enfant n'est pas content parce que…", ["son papa ne veut plus de chat.", "son chat est malade.", "il a perdu son chien.", "il n'aime pas les animaux."]),
        pick("Un chien ou un chat peut vivre…", ["entre 10 et 15 ans.", "2 ou 3 ans.", "entre 30 et 40 ans.", "un an."]),
        short("Complétez : un animal, « ce n'est pas juste une ___ que tu peux ranger ».", 1, ["peluche"]),
        short("Donnez deux choses à faire pour bien s'occuper d'un chien ou d'un chat.", 2, ["1 mark each, up to 2: sortir / promener le chien; nourrir l'animal; changer la litière; aller chez le vétérinaire"]),
        short("Un animal coûte de l'argent. Donnez deux exemples.", 2, ["1 mark each, up to 2: la nourriture; les jouets; le vétérinaire"]),
        ...trueFalse("Toute la famille doit être d'accord.", true),
        pick("Un chat aime…", ["grimper et se cacher.", "nager.", "courir dans une roue.", "rester dans une cage."]),
        short("De quoi a besoin un hamster ? Donnez deux choses.", 2, ["1 mark each, up to 2: une cage propre; de la nourriture adaptée; une roue"]),
        ...trueFalse("Un animal n'a pas d'émotions.", false),
        pick("Quel animal est peut-être plus facile pour commencer ?", ["un hamster ou un poisson", "un chien", "un chat", "un cheval"]),
        short("Où est-ce qu'on peut adopter un animal ?", 1, ["Dans un refuge."]),
      ],
      analysis: [
        pick("C'est quel type de vidéo ?", ["une vidéo de conseils pour les enfants", "une publicité pour un refuge", "un film", "un journal télévisé"]),
        short("La vidéo commence avec un petit dialogue entre un enfant et Maître Lucas. Pourquoi ?", 2, ["1 mark: c'est une situation que les enfants connaissent", "1 mark: pour présenter le sujet / donner envie de regarder"]),
        short("Maître Lucas pose beaucoup de questions, par exemple « Est-ce que tu peux t'en occuper aussi longtemps ? ». Pourquoi ?", 2, ["1 mark: pour parler directement à l'enfant", "1 mark: pour le faire réfléchir avant de prendre une décision"]),
        short("Maître Lucas compare l'animal à une peluche. Expliquez.", 2, ["1 mark: une peluche est un objet, on peut la ranger et l'oublier", "1 mark: un animal est vivant et il a besoin de toi tous les jours"]),
        short("Pourquoi est-ce qu'il utilise les mots « D'abord » et « Ensuite » ?", 1, ["Pour organiser ses idées OR pour être clair."]),
        pick("Quel est le message principal de la vidéo ?", ["Il faut bien réfléchir avant de prendre un animal.", "Il ne faut jamais avoir d'animal.", "Les chats sont mieux que les chiens.", "Les animaux coûtent trop cher."]),
        short("Maître Lucas parle aussi de choses positives. Donnez deux exemples.", 2, ["1 mark each, up to 2: c'est une source de bonheur; il peut devenir ton meilleur ami; tu apprends à être patient / responsable / organisé; tu donnes une meilleure vie à un animal"]),
        short("Pourquoi est-ce qu'il parle des choses positives ET des choses difficiles ?", 2, ["1 mark: pour être honnête / montrer les deux côtés", "1 mark: pour que l'enfant fasse un bon choix"]),
        short("Il dit que « même les petits animaux ont besoin de soins et d'amour ». Pourquoi est-ce important ?", 2, ["1 mark: on peut penser que les petits animaux sont faciles", "1 mark: mais ils demandent aussi de l'attention"]),
        short("Maître Lucas dit : « un animal, c'est un ami pour la vie ». Quel est l'effet de cette phrase ?", 2, ["1 mark: elle est belle / facile à retenir", "1 mark: elle rappelle qu'on s'engage pour longtemps"]),
        short("La vidéo propose aussi une carte mentale sur un site. Pourquoi ?", 1, ["Pour aider l'enfant à réfléchir / à se souvenir des conseils."]),
      ],
    },
    textA: {
      title: "Texte A : Ma vie avec Biscotte",
      info: "Noé écrit dans le journal de son collège.",
      body: `Ma vie avec Biscotte

Bonjour ! Je m'appelle Noé et j'ai 12 ans. Il y a six mois, ma famille a adopté une chienne au refuge de notre ville. Elle s'appelle Biscotte, elle a quatre ans et elle est marron et blanche.

Au début, Biscotte avait peur de tout : du bruit, de la voiture et même de mon petit frère ! Elle restait sous la table. Maintenant, elle est très joyeuse et elle dort dans ma chambre, sur son coussin.

Chez nous, tout le monde aide. Ma mère donne à manger à Biscotte le matin. Moi, je la promène après l'école, même quand il pleut. Mon père l'emmène chez le vétérinaire.

Avoir un chien, c'est du travail. Le samedi, je ne peux pas dormir tard, parce que Biscotte veut sortir à 7 h ! Mais je suis plus responsable et j'ai beaucoup de nouveaux amis au parc : les autres propriétaires de chiens.

Mon conseil ? Si vous voulez un animal, allez au refuge. Ils attendent une famille !`,
      questions: [
        pick("Où est-ce que la famille a trouvé Biscotte ?", ["au refuge", "dans un magasin", "dans la rue", "chez des amis"]),
        short("Quel âge a Biscotte ?", 1, ["Quatre ans."]),
        short("Au début, Biscotte avait peur. De quoi ? Donnez deux exemples.", 2, ["1 mark each, up to 2: du bruit; de la voiture; du petit frère de Noé"]),
        ...trueFalse("Maintenant, Biscotte dort sous la table.", false, "elle dort dans ma chambre"),
        short("Qu'est-ce que Noé fait pour Biscotte ?", 1, ["Il la promène après l'école."]),
        short("Pourquoi est-ce que Noé ne peut pas dormir tard le samedi ?", 1, ["Biscotte veut sortir à 7 h."]),
        short("Donnez une chose positive pour Noé.", 1, ["Il est plus responsable, OR il a de nouveaux amis au parc."]),
        pick("Le ton du texte est…", ["positif et honnête.", "triste.", "en colère.", "très formel."]),
        short("À la fin, Noé écrit « allez au refuge » et « Ils attendent une famille ! ». Pourquoi ?", 2, ["1 mark: il donne un conseil directement aux lecteurs", "1 mark: pour convaincre / donner de l'émotion"]),
      ],
    },
    textB: {
      title: "Texte B : Portes ouvertes au refuge",
      info: "Une affiche dans une ville française.",
      body: `REFUGE DES QUATRE PATTES
JOURNÉE PORTES OUVERTES
Samedi 14 juin, de 10 h à 17 h

Viens rencontrer nos chiens, nos chats et nos lapins ! Ils cherchent une famille.

AU PROGRAMME
• 10 h 30 : visite du refuge
• 14 h : atelier « Comment brosser un chat ? »
• 15 h 30 : promenade avec les chiens (à partir de 10 ans, avec un adulte)
• Toute la journée : stand de crêpes (2 €)

ADOPTER, C'EST SÉRIEUX
Avant une adoption, nous parlons avec toute la famille.
Chien : 150 € • Chat : 90 € • Lapin : 30 €
Le prix comprend le vaccin.

TU NE PEUX PAS ADOPTER ?
Deviens bénévole ! Tu peux jouer avec les chats ou apporter des couvertures.

Entrée gratuite. Ouvert à tous.`,
      questions: [
        pick("Quels animaux sont au refuge ?", ["des chiens, des chats et des lapins", "des chevaux et des chiens", "des poissons", "des oiseaux et des chats"]),
        pick("La journée portes ouvertes, c'est…", ["le samedi 14 juin.", "le dimanche 14 juin.", "le samedi 4 juin.", "le samedi 14 juillet."]),
        short("À quelle heure est l'atelier pour les chats ?", 1, ["À 14 h."]),
        short("Qui peut faire la promenade avec les chiens ? Donnez les deux conditions.", 2, ["1 mark: les enfants à partir de 10 ans", "1 mark: avec un adulte"]),
        ...trueFalse("Il faut payer pour entrer.", false, "Entrée gratuite"),
        pick("Combien coûte l'adoption d'un chat ?", ["90 €", "150 €", "30 €", "2 €"]),
        short("Qu'est-ce que le prix comprend ?", 1, ["Le vaccin."]),
        short("On ne peut pas adopter. Qu'est-ce qu'on peut faire ? Donnez un exemple.", 1, ["Être bénévole: jouer avec les chats OR apporter des couvertures."]),
        short("Trouvez deux éléments de présentation qui rendent l'affiche claire.", 2, ["1 mark each, up to 2: des titres en majuscules; des listes à points; les heures; les prix; la date en haut"]),
      ],
    },
    compare: [
      short("Maître Lucas dit que toute la famille doit aider. Comment est-ce que la famille de Noé (texte A) aide ? Donnez trois exemples.", 3, ["1 mark: la mère donne à manger", "1 mark: Noé promène Biscotte", "1 mark: le père l'emmène chez le vétérinaire"]),
      short("Le refuge (texte B) dit « Adopter, c'est sérieux ». Maître Lucas est d'accord ? Justifiez avec un détail de la vidéo.", 2, ["1 mark: oui", "1 mark: e.g. ce n'est pas une décision à prendre à la légère; un engagement de 10 à 15 ans; toute la famille doit être d'accord"]),
      short("Maître Lucas conseille d'adopter dans un refuge. Expliquez pourquoi, avec un détail de la vidéo et un détail du texte A.", 3, ["1 mark: vidéo: les animaux du refuge méritent une deuxième chance / une nouvelle famille", "1 mark: texte A: Biscotte avait peur, maintenant elle est joyeuse", "1 mark: link: adopter change la vie de l'animal"]),
    ],
    writing: [
      { task: "Ta famille veut adopter un animal. Écris un courriel à ton ami ou à ton amie.", must: ["quel animal tu veux et pourquoi", "qui va s'occuper de lui", "ce que tu vas faire avec lui"] },
      { task: "Écris une page web pour aider un refuge à trouver une famille pour un animal.", must: ["son nom et son âge", "son caractère", "ce qu'il aime", "la famille idéale"] },
    ],
  },

  {
    id: 'fr-e-sport', subject: 'french', phase: 'emergent', context: 'Identities and relationships',
    video: {
      id: 'ESQaeHfIdHI',
      title: 'Pourquoi pratiquer un sport régulièrement ?',
      channel: 'ConsoMag',
      info: "Une vidéo courte de ConsoMag, une émission d'information. Un professeur de physiologie donne aussi des conseils.",
      facts: [
        pick("Cette vidéo parle…", ["du sport et de la santé.", "d'un match de football.", "d'une école de danse.", "de la cuisine."]),
        ...trueFalse("L'activité physique est bonne seulement pour les jeunes.", false),
        short("L'activité physique est bonne pour quoi ? Donnez deux exemples.", 2, ["1 mark each, up to 2: le cœur / moins d'accidents cardiovasculaires; le système immunitaire; le moral; moins de maladies"]),
        short("Donnez une activité simple de la vie quotidienne.", 1, ["Marcher, OR prendre son vélo, OR prendre les escaliers, OR jardiner."]),
        short("Une pratique régulière réduit deux problèmes de santé mentale. Lesquels ?", 2, ["1 mark: l'anxiété", "1 mark: les dépressions légères"]),
        pick("Il faut prendre les escaliers, même pour…", ["quatre étages.", "deux étages.", "dix étages.", "un étage."]),
        pick("Pour commencer un sport, il faut y aller…", ["progressivement.", "très vite.", "tous les jours.", "sans conseils."]),
        short("Il faut alterner quels deux types d'exercice ?", 2, ["1 mark: l'endurance", "1 mark: le renforcement musculaire"]),
        short("Nommez deux sports d'endurance.", 2, ["1 mark each, up to 2: la marche rapide; le jogging; la natation; le vélo; l'aviron"]),
        short("Après 40 ou 45 ans, qui faut-il voir avant de reprendre une activité intense ?", 1, ["Un médecin."]),
      ],
      analysis: [
        pick("C'est quel type de vidéo ?", ["une vidéo d'information", "une publicité pour un club", "un match", "un dessin animé"]),
        pick("Quel est le but de la vidéo ?", ["encourager les gens à faire du sport", "vendre des vélos", "présenter un sportif célèbre", "expliquer les règles d'un sport"]),
        short("La vidéo dit « vous » aux spectateurs. Pourquoi ?", 2, ["1 mark: pour parler directement aux spectateurs", "1 mark: c'est poli / la vidéo est pour tous les adultes"]),
        short("Un professeur d'université parle dans la vidéo. Pourquoi est-ce une bonne idée ?", 2, ["1 mark: c'est un expert", "1 mark: les informations semblent vraies / sérieuses"]),
        short("La vidéo pose la question : « comment faire pour commencer un sport ? ». Pourquoi ?", 2, ["1 mark: c'est la question des spectateurs", "1 mark: elle annonce la partie avec les conseils"]),
        short("La vidéo donne des exemples simples, comme prendre les escaliers ou jardiner. Pourquoi ?", 2, ["1 mark: c'est facile et gratuit", "1 mark: tout le monde peut le faire"]),
        short("La vidéo dit deux fois que le sport doit « faire plaisir ». Pourquoi est-ce important ?", 2, ["1 mark: si on aime le sport, on continue", "1 mark: le sport n'est pas une obligation / pas une punition"]),
        short("Donnez deux mots de la vidéo qui montrent que le sport est positif.", 2, ["1 mark each, up to 2: bénéfices; bon pour le moral; santé; plaisir; vie saine"]),
        short("La vidéo dure seulement deux minutes. Donnez un avantage et un inconvénient.", 2, ["1 mark: advantage, e.g. c'est rapide et facile à regarder", "1 mark: disadvantage, e.g. il y a peu de détails"]),
        short("À votre avis, cette vidéo donne envie de faire du sport ? Justifiez avec un détail.", 2, ["1 mark: a clear opinion", "1 mark: a relevant detail from the video"]),
      ],
    },
    textA: {
      title: "Texte A : Rencontre avec Yasmine",
      info: "Une interview dans le journal d'un collège.",
      body: `RENCONTRE AVEC YASMINE, 14 ANS

Yasmine est en 4e B. Elle fait de la natation trois fois par semaine.

Tu nages depuis quand ?
Depuis l'âge de huit ans. Au début, j'avais peur de l'eau ! Ma mère m'a inscrite au club de la piscine municipale.

Comment se passe ta semaine ?
Je m'entraîne le lundi et le jeudi soir, de 18 h à 19 h 30, et le samedi matin. Le samedi, c'est difficile, parce que je me lève à 7 h !

Pourquoi est-ce que tu aimes la natation ?
Je suis moins stressée. Avant un contrôle de maths, je nage et ça va mieux. Et mes meilleures amies sont au club.

Et les devoirs ?
Je fais mes devoirs dans le bus, après l'entraînement. Il faut être organisée !

Un conseil pour les élèves qui ne font pas de sport ?
Essayez plusieurs sports ! Moi, j'ai essayé le judo et le tennis avant la natation. Le plus important, c'est de trouver le sport que vous aimez.`,
      questions: [
        pick("Yasmine nage…", ["trois fois par semaine.", "tous les jours.", "une fois par semaine.", "seulement le week-end."]),
        ...trueFalse("Au début, Yasmine aimait l'eau.", false, "j'avais peur de l'eau"),
        short("Qui a inscrit Yasmine au club ?", 1, ["Sa mère."]),
        short("Quand est-ce que Yasmine s'entraîne ? Donnez deux jours.", 2, ["1 mark each, up to 2: lundi; jeudi; samedi"]),
        short("Pourquoi est-ce que le samedi est difficile ?", 1, ["Elle se lève à 7 h."]),
        short("Pourquoi est-ce qu'elle aime la natation ? Donnez deux raisons.", 2, ["1 mark: elle est moins stressée", "1 mark: ses meilleures amies sont au club"]),
        short("Où est-ce qu'elle fait ses devoirs ?", 1, ["Dans le bus."]),
        short("Quels sports a-t-elle essayés avant la natation ?", 1, ["Le judo et le tennis."]),
        short("C'est une interview. Trouvez une caractéristique de ce type de texte.", 1, ["des questions et des réponses, OR une présentation de la personne au début, OR la première personne dans les réponses"]),
      ],
    },
    textB: {
      title: "Texte B : La Fête du sport",
      info: "Une affiche de la ville de Montpellier.",
      body: `FÊTE DU SPORT
Dimanche 21 septembre, au parc, de 9 h à 18 h

Tu veux essayer un nouveau sport ? 30 clubs de la ville t'attendent !

SPORTS À ESSAYER
• Escalade (à partir de 8 ans)
• Basket-fauteuil
• Danse hip-hop
• Course d'orientation dans le parc

LE GRAND DÉFI
5 km à pied, en famille. Départ à 10 h !

INFOS
• Toutes les activités sont gratuites.
• Apporte une bouteille d'eau et des baskets.
• Tu t'inscris à un club ce jour-là ? Tu paies 20 % de moins.
• Il pleut ? La fête est au gymnase.

Bouge, respire, souris !`,
      questions: [
        pick("Où est la fête quand il fait beau ?", ["au parc", "au gymnase", "à la piscine", "au stade"]),
        pick("Combien de clubs participent ?", ["30", "13", "20", "5"]),
        short("À partir de quel âge est-ce qu'on peut faire de l'escalade ?", 1, ["8 ans."]),
        short("Qu'est-ce que c'est, le grand défi ? Donnez deux détails.", 2, ["1 mark each, up to 2: 5 km à pied; en famille; départ à 10 h"]),
        ...trueFalse("Il faut payer pour les activités.", false, "Toutes les activités sont gratuites"),
        short("Qu'est-ce qu'il faut apporter ?", 2, ["1 mark: une bouteille d'eau", "1 mark: des baskets"]),
        short("Pourquoi est-ce une bonne idée de s'inscrire à un club ce jour-là ?", 1, ["On paie 20 % de moins."]),
        short("Où est la fête quand il pleut ?", 1, ["Au gymnase."]),
        short("La dernière phrase est « Bouge, respire, souris ! ». Quel est l'effet ?", 1, ["Elle est courte et positive OR elle donne envie de participer."]),
      ],
    },
    compare: [
      short("La vidéo dit que le sport est bon pour le moral. Comment est-ce que Yasmine (texte A) montre cette idée ?", 2, ["1 mark: elle est moins stressée", "1 mark: elle nage avant un contrôle et ça va mieux"]),
      short("La vidéo conseille de choisir un sport qui fait plaisir. Comment est-ce que le texte A et le texte B aident à trouver ce sport ?", 3, ["1 mark: texte A: Yasmine conseille d'essayer plusieurs sports", "1 mark: texte B: on peut essayer des sports avec 30 clubs, gratuitement", "1 mark: link: en essayant, on trouve le sport qu'on aime"]),
      short("Un élève n'aime pas les matchs et n'a pas beaucoup d'argent. Conseillez-lui une activité de la vidéo et une activité du texte B. Expliquez.", 3, ["1 mark: an activity from the video, e.g. marcher, prendre les escaliers", "1 mark: an activity from Text B, e.g. la danse hip-hop, la course d'orientation", "1 mark: a reason, e.g. c'est gratuit; ce n'est pas une compétition"]),
    ],
    writing: [
      { task: "Écris un article pour le journal de ton collège : « Pourquoi faire du sport ? ».", must: ["les avantages pour la santé", "ton sport préféré", "un conseil pour commencer"] },
      { task: "Tu es allé(e) à une fête du sport. Écris un courriel à ton ami ou à ton amie.", must: ["les sports que tu as essayés", "ce que tu as aimé ou pas aimé", "le sport que tu veux faire maintenant"] },
    ],
  },
]
