import { kit } from '../mockLangKit'

const { pick, short, trueFalse } = kit('french')

export default [
  {
    id: 'fr-c-hiphop', subject: 'french', phase: 'capable', context: 'Personal and cultural expression',
    video: {
      id: '0enlfg9jQTI',
      title: 'Un cours de hip-hop avec Mistral-Est',
      channel: 'France TV, ICI Grand Est',
      info: "Un épisode de « C'est Beau Dehors », une émission régionale. L'animatrice prend un cours de danse avec l'association Mistral-Est.",
      facts: [
        pick("Au début, l'animatrice parle des clichés sur…", ["le hip-hop.", "le football.", "la danse classique.", "la télévision."]),
        short("Nommez deux danses enseignées à Mistral-Est.", 2, ["1 mark each, up to 2: le popping; le locking; le breakdance"]),
        pick("Comment sont les mouvements du popping ?", ["contractés et ondulés", "lents et tristes", "aériens", "identiques au ballet"]),
        short("Comment s'appelle le mouvement que l'animatrice apprend ? Combien de pas a-t-il ?", 2, ["1 mark: le Six Steps", "1 mark: six"]),
        pick("Mistral-Est est une association depuis…", ["2004.", "1990.", "1994.", "2014."]),
        ...trueFalse("Au début, les danseurs apprenaient les pas sur Internet.", false),
        short("Comment apprenaient-ils les pas de danse ? Donnez deux détails.", 2, ["1 mark each, up to 2: ils regardaient la télé; des clips (Michael Jackson); des cassettes que tout le groupe se partageait"]),
        short("Où s'entraînaient-ils ? Donnez deux endroits.", 2, ["1 mark each, up to 2: dehors, sur le gazon; sur le goudron; sur les pavés; dans des caves quand il faisait froid"]),
        short("À partir de 1994-95, les groupes mélangeaient plusieurs arts. Donnez-en deux.", 1, ["Any two of: le chant; la danse hip-hop; le graff; le DJ."]),
        pick("Selon Mohamed, le hip-hop est une des disciplines…", ["les moins discriminantes.", "les plus chères.", "les plus anciennes.", "les moins difficiles."]),
      ],
      analysis: [
        pick("C'est quel type de document ?", ["une émission de divertissement", "un journal télévisé", "une publicité", "un documentaire scientifique"]),
        short("L'animatrice dit : « Tu es atteint de clichéïte aiguë ! ». Expliquez ce mot inventé et son effet.", 3, ["1 mark: il ressemble au nom d'une maladie", "1 mark: il se moque des personnes qui croient aux clichés", "1 mark: c'est drôle, donc ça attire l'attention"]),
        short("Pendant le cours, l'animatrice fait beaucoup de blagues. Pourquoi ?", 2, ["1 mark: pour divertir les spectateurs", "1 mark: pour montrer que c'est difficile quand on débute, sans être trop sérieux"]),
        short("L'émission alterne le cours de danse et l'interview de Mohamed. Pourquoi ?", 2, ["1 mark: c'est plus varié / plus dynamique", "1 mark: on découvre à la fois la danse et l'histoire du groupe"]),
        short("Mohamed compare le hip-hop au football. Que veut-il montrer ?", 3, ["1 mark: au football, les filles et les garçons jouent séparément", "1 mark: en hip-hop, un garçon peut affronter une fille ou un jeune de 12 ans", "1 mark: le hip-hop est ouvert à tous / égalitaire"]),
        short("Mohamed dit : « Une fois que cette étincelle est venue à nous, on a plus lâché ». Expliquez l'image de l'étincelle.", 2, ["1 mark: le début d'une passion, comme le début d'un feu", "1 mark: cette passion est devenue forte et ils ont continué"]),
        short("Mohamed dit que le hip-hop n'est pas « juste de la danse ». Que veut-il dire ?", 2, ["1 mark: il y a beaucoup de compétition", "1 mark: les danseurs créent de nouveaux pas, donc la danse évolue"]),
        short("L'image du hip-hop à la fin est-elle la même qu'au début ? Justifiez.", 3, ["1 mark: non, elle a changé", "1 mark: au début: des clichés négatifs", "1 mark: à la fin: une discipline sérieuse, créative et ouverte à tous"]),
      ],
    },
    textA: {
      title: "Texte A : Le breaking, du trottoir aux Jeux",
      info: "Un article d'un magazine pour les jeunes.",
      body: `Le breaking, du trottoir aux Jeux olympiques

En 2024, à Paris, le breaking est entré aux Jeux olympiques. Pour beaucoup de danseurs, c'était un rêve. « Quand j'ai commencé, on dansait sur un carton devant la gare. Personne ne pensait qu'un jour, on verrait ça à la télévision, avec des médailles ! », raconte Bilal, 31 ans, professeur de danse à Strasbourg.

Dans son école, les inscriptions ont augmenté de 40 % après les Jeux. Les élèves ont entre 7 et 50 ans, et presque la moitié sont des filles. « Les parents voient maintenant le breaking comme un vrai sport, avec de l'entraînement, de la discipline et des règles », explique-t-il.

Mais tous les danseurs ne sont pas contents. Pour certains, le hip-hop est une culture de la rue, libre et créative, et pas une compétition avec des juges et des notes. « On risque de perdre l'esprit du début : le plaisir, le partage, l'improvisation », regrette Léa, danseuse depuis quinze ans.

De plus, le breaking ne sera pas au programme des Jeux de Los Angeles en 2028. C'est une déception pour les jeunes qui s'entraînaient pour ce rendez-vous.

Bilal, lui, reste optimiste : « Les Jeux ont ouvert une porte. Maintenant, c'est à nous de continuer à faire vivre la danse, avec ou sans médailles. »`,
      questions: [
        short("Quand et où le breaking est-il entré aux Jeux olympiques ?", 1, ["En 2024, à Paris (both needed)."]),
        short("Où dansait Bilal au début ?", 1, ["Sur un carton, devant la gare."]),
        pick("Après les Jeux, les inscriptions dans l'école de Bilal…", ["ont augmenté de 40 %.", "ont baissé de 40 %.", "ont doublé.", "n'ont pas changé."]),
        short("Qui sont les élèves de l'école ? Donnez deux détails.", 2, ["1 mark: ils ont entre 7 et 50 ans", "1 mark: presque la moitié sont des filles"]),
        short("Comment les parents voient-ils le breaking aujourd'hui ?", 1, ["Comme un vrai sport, avec de l'entraînement, de la discipline et des règles."]),
        short("Pourquoi certains danseurs ne sont-ils pas contents ? Donnez deux raisons.", 2, ["1 mark: c'est une culture libre, pas une compétition avec des juges", "1 mark: on risque de perdre le plaisir, le partage ou l'improvisation"]),
        ...trueFalse("Le breaking sera au programme des Jeux de Los Angeles.", false, "ne sera pas au programme"),
        short("Expliquez l'image de Bilal : « Les Jeux ont ouvert une porte ».", 2, ["1 mark: ils ont créé de nouvelles possibilités", "1 mark: plus de personnes connaissent ou respectent le breaking"]),
      ],
    },
    textB: {
      title: "Texte B : Forum ados",
      info: "Une discussion en ligne.",
      body: `FORUM ADOS
La danse, c'est pour la compétition ou pour le plaisir ?

Malik_15
Moi, je fais du hip-hop depuis trois ans et je participe à des battles. J'adore la pression avant de passer ! Quand je perds, je regarde les vidéos pour m'améliorer. Sans compétition, je m'ennuierais.

Clara.danse
Pas d'accord ! J'ai arrêté la danse classique à 12 ans, parce qu'il y avait trop de concours. Je pleurais avant chaque spectacle. Maintenant, je danse avec mes cousines dans le salon. On invente des chorés et on rit beaucoup. Pour moi, c'est ça, danser.

Théo2009
Je suis entre les deux. Les compétitions m'aident à me fixer des objectifs, mais mon moment préféré, c'est l'entraînement du vendredi soir, tous ensemble, sans juges.
Et vous, qu'en pensez-vous ?`,
      questions: [
        short("Depuis combien de temps Malik fait-il du hip-hop ?", 1, ["Depuis trois ans."]),
        short("Que fait Malik quand il perd ?", 1, ["Il regarde les vidéos pour s'améliorer."]),
        ...trueFalse("Clara était heureuse pendant les concours de danse classique.", false, "Je pleurais avant chaque spectacle"),
        short("Comment Clara danse-t-elle maintenant ? Donnez deux détails.", 2, ["1 mark each, up to 2: avec ses cousines; dans le salon; elles inventent des chorés; elles rient"]),
        short("Théo est « entre les deux ». Expliquez.", 2, ["1 mark: la compétition l'aide à avoir des objectifs", "1 mark: mais il préfère s'entraîner avec les autres, sans juges"]),
        pick("Qui aime le plus la compétition ?", ["Malik", "Clara", "Théo", "les cousines de Clara"]),
        short("Trouvez deux caractéristiques d'un forum dans ce texte.", 2, ["1 mark each, up to 2: des pseudos; une question pour lancer la discussion; des messages courts; un ton familier; des réponses aux autres (« Pas d'accord ! »)"]),
        short("Pourquoi Théo termine-t-il par une question ?", 1, ["Pour inviter les autres à répondre / continuer la discussion."]),
      ],
    },
    compare: [
      short("Mohamed (vidéo) dit que le hip-hop est « beaucoup axé sur la compétition ». Qui pense la même chose dans le texte B ? Justifiez.", 2, ["1 mark: Malik", "1 mark: il participe à des battles OR il s'ennuierait sans compétition"]),
      short("Quels détails du texte A confirment que le hip-hop est ouvert à tous, comme le dit Mohamed ?", 2, ["1 mark: les élèves ont entre 7 et 50 ans", "1 mark: presque la moitié sont des filles"]),
      short("Comparez les débuts de Mohamed (vidéo) et ceux de Bilal (texte A). Qu'est-ce qui a changé aujourd'hui ?", 4, ["1 mark: Mohamed s'entraînait dehors, sur le goudron, ou dans des caves", "1 mark: Bilal dansait sur un carton devant la gare", "1 mark: point commun: peu de moyens, mais beaucoup de passion", "1 mark: aujourd'hui: des écoles, des cours, les Jeux olympiques / une discipline reconnue"]),
    ],
    writing: [
      { task: "Votre collège organise une semaine des cultures urbaines. Écrivez un article pour le site du collège.", must: ["les activités proposées", "pourquoi ces cultures sont importantes pour les jeunes", "comment participer"] },
      { task: "Écrivez un message sur le forum : « La danse, c'est pour la compétition ou pour le plaisir ? »", must: ["votre opinion", "un exemple personnel", "une réponse à une personne du forum"] },
    ],
  },

  {
    id: 'fr-c-handisport', subject: 'french', phase: 'capable', context: 'Fairness and development',
    video: {
      id: 'gcthq1bIjqw',
      title: 'Le handisport au collège Jean Rostand',
      channel: 'Syreden',
      info: "Un reportage de Mirabelle TV, une télévision locale de l'est de la France, dans un collège de Metz.",
      facts: [
        pick("Où se passe le reportage ?", ["dans un collège, à Metz", "dans un club de sport, à Paris", "dans un hôpital", "dans un stade olympique"]),
        short("Qui a préparé ce projet ?", 2, ["1 mark: les professeurs d'éducation sportive", "1 mark: les élèves de 3e"]),
        short("Comment Faycel joue-t-il au ping-pong ? Donnez deux détails.", 2, ["1 mark: il a un masque sur les yeux", "1 mark: il écoute la balle, qui a un grelot"]),
        pick("Pendant combien de temps Faycel joue-t-il ?", ["15 minutes", "5 minutes", "45 minutes", "une heure"]),
        short("Nommez deux autres ateliers handisport.", 2, ["1 mark each, up to 2: le ping-pong assis; le basket-fauteuil; la sarbacane"]),
        short("Quel préjugé Alan mentionne-t-il ?", 1, ["Les personnes handicapées ne peuvent pas faire de sport."]),
        ...trueFalse("Selon Alan, on s'adapte tout de suite, sans effort.", false),
        pick("Combien d'élèves de 3e ont travaillé sur le projet ?", ["14", "4", "40", "200"]),
        short("Selon Clémentine, qui est-ce que le sport peut réunir ?", 1, ["Les valides et les non-valides."]),
        short("Quel est le rêve du Comité Handisport de la Moselle ?", 2, ["1 mark: réunir 10 collèges", "1 mark: amener 200 collégiens aux Jeux paralympiques de Paris 2024"]),
      ],
      analysis: [
        pick("C'est quel type de document ?", ["un reportage d'une télévision locale", "une publicité", "un film", "un discours politique"]),
        short("Après l'introduction, le reportage montre Faycel qui joue les yeux bandés. Pourquoi commencer ainsi ?", 2, ["1 mark: c'est une image forte / surprenante", "1 mark: elle montre concrètement ce que vivent les joueurs aveugles"]),
        short("Pourquoi est-il important d'entendre Faycel, un élève ?", 2, ["1 mark: c'est un témoignage réel et spontané", "1 mark: on voit ce qu'il a appris / on s'identifie à lui"]),
        short("Le journaliste parle d'un « pied de nez » aux préjugés. Expliquez cette expression.", 2, ["1 mark: se moquer de quelque chose", "1 mark: ici, montrer que les préjugés sont faux"]),
        short("Alan répète ce que disent les gens : « Ah bah ils sont handicapés, ils peuvent pas faire de sport ». Pourquoi ?", 2, ["1 mark: pour présenter l'idée fausse avec les mots de tous les jours", "1 mark: pour la contredire ensuite (« alors que non »)"]),
        short("Clémentine dit que les sportifs handicapés « ne sont pas surhumains, mais ils peuvent faire tout comme les valides ». Analysez cette phrase.", 3, ["1 mark: elle ne veut pas les présenter comme des super-héros", "1 mark: elle dit qu'ils sont les égaux des valides", "1 mark: c'est une position juste / équilibrée, qui évite deux clichés"]),
        short("Le journaliste parle d'une « démarche citoyenne ». Pourquoi ?", 2, ["1 mark: le projet ne concerne pas seulement le sport", "1 mark: il apprend à accepter la différence / à vivre ensemble"]),
        short("À la fin, la présentatrice dit qu'« on ne peut que soutenir ce très beau projet ». Le reportage est-il neutre ?", 2, ["1 mark: non, il est positif", "1 mark: l'adjectif « beau » au début et à la fin, OR elle donne son soutien"]),
        short("À votre avis, ce type d'activité change-t-il le regard des élèves ? Justifiez avec la vidéo.", 2, ["1 mark: a clear opinion", "1 mark: a relevant detail from the video"]),
      ],
    },
    textA: {
      title: "Texte A : Inès, joueuse de tennis",
      info: "Un portrait dans un magazine de sport.",
      body: `Inès, 16 ans : « Le fauteuil, c'est mon équipement, pas ma limite »

À six ans, Inès a eu un accident de voiture. Depuis, elle se déplace en fauteuil roulant. Aujourd'hui, elle est l'une des meilleures joueuses de tennis-fauteuil de son âge en France.

Tout a commencé par hasard. « Mon kiné m'a parlé d'un club près de chez moi. J'y suis allée sans envie, juste pour lui faire plaisir. Après le premier entraînement, je ne voulais plus partir ! »

Au tennis-fauteuil, la balle peut rebondir deux fois, mais les autres règles sont les mêmes. Inès s'entraîne cinq fois par semaine, en plus du lycée. « Le plus dur, ce n'est pas le sport, ce sont les déplacements. Beaucoup de gymnases n'ont pas d'ascenseur et les trains ne sont pas toujours accessibles. »

Ce qui l'énerve le plus ? Les gens qui lui disent qu'elle est « courageuse » ou qu'elle est « une inspiration », simplement parce qu'elle fait du sport. « Je ne joue pas pour inspirer les autres. Je joue parce que j'aime gagner, comme tout le monde ! »

Son objectif : participer aux Jeux paralympiques de 2028.`,
      questions: [
        short("Pourquoi Inès est-elle en fauteuil roulant ?", 1, ["Elle a eu un accident de voiture à six ans."]),
        short("Comment a-t-elle découvert le club ?", 1, ["Son kiné lui en a parlé."]),
        ...trueFalse("Inès avait très envie d'aller au premier entraînement.", false, "J'y suis allée sans envie"),
        short("Quelle règle est différente au tennis-fauteuil ?", 1, ["La balle peut rebondir deux fois."]),
        short("Selon Inès, qu'est-ce qui est le plus difficile ? Donnez deux exemples.", 2, ["1 mark: des gymnases sans ascenseur", "1 mark: des trains qui ne sont pas toujours accessibles"]),
        short("Qu'est-ce qui énerve Inès ? Pourquoi ?", 2, ["1 mark: les gens disent qu'elle est « courageuse » ou « une inspiration »", "1 mark: elle veut être considérée comme une sportive, comme tout le monde"]),
        short("Expliquez le titre : « Le fauteuil, c'est mon équipement, pas ma limite ».", 2, ["1 mark: le fauteuil est un outil pour jouer, comme une raquette", "1 mark: il ne l'empêche pas de réussir"]),
        short("Quel est l'objectif d'Inès ?", 1, ["Participer aux Jeux paralympiques de 2028."]),
      ],
    },
    textB: {
      title: "Texte B : Le sport pour tous à l'école",
      info: "Un document pour les établissements scolaires.",
      cite: 'Written for this practice paper. The 12 million figure is widely cited by French public bodies.',
      body: `LE SPORT POUR TOUS : 5 IDÉES POUR VOTRE ÉCOLE

1. Organisez un tournoi mixte de basket-fauteuil : élèves valides et handicapés jouent dans la même équipe.
2. Invitez un athlète paralympique à parler avec les élèves.
3. Essayez le cécifoot, le football pour les personnes aveugles, avec des masques et un ballon qui fait du bruit.
4. Faites un diagnostic : votre gymnase, votre cantine et vos toilettes sont-ils accessibles en fauteuil ?
5. Apprenez quelques mots en langue des signes, comme « bonjour » et « bravo ».

LE SAVIEZ-VOUS ?
En France, environ 12 millions de personnes vivent avec un handicap. La grande majorité des handicaps sont invisibles.

Le sport ne change pas seulement le corps. Il change aussi le regard.`,
      questions: [
        pick("Ce document est pour…", ["les écoles.", "les médecins.", "les athlètes professionnels.", "les touristes."]),
        short("Dans le tournoi de basket-fauteuil, qui joue ensemble ?", 1, ["Des élèves valides et handicapés, dans la même équipe."]),
        short("Comment joue-t-on au cécifoot ?", 1, ["Avec des masques et un ballon qui fait du bruit (either detail)."]),
        short("Quels lieux de l'école faut-il vérifier ? Donnez-en deux.", 2, ["1 mark each, up to 2: le gymnase; la cantine; les toilettes"]),
        short("Donnez un mot à apprendre en langue des signes.", 1, ["« bonjour » OR « bravo »"]),
        ...trueFalse("On voit facilement la plupart des handicaps.", false, "La grande majorité des handicaps sont invisibles"),
        short("Le document utilise une liste de verbes à l'impératif (« Organisez », « Invitez »). Pourquoi ?", 2, ["1 mark: des idées claires et faciles à suivre", "1 mark: il encourage l'école à agir"]),
        short("Expliquez la phrase « Il change aussi le regard ».", 2, ["1 mark: le sport change notre façon de voir les personnes handicapées", "1 mark: moins de préjugés, plus de respect"]),
      ],
    },
    compare: [
      short("Comment Inès (texte A) montre-t-elle que le préjugé cité par Alan (vidéo) est faux ?", 2, ["1 mark: elle est l'une des meilleures joueuses de son âge", "1 mark: elle s'entraîne cinq fois par semaine OR elle veut aller aux Jeux paralympiques"]),
      short("Clémentine (vidéo) dit que les sportifs handicapés « ne sont pas surhumains ». Inès (texte A) serait-elle d'accord ? Justifiez.", 3, ["1 mark: oui", "1 mark: elle n'aime pas qu'on l'appelle « courageuse » ou « une inspiration »", "1 mark: les deux veulent que les sportifs handicapés soient vus comme les autres"]),
      short("Quelles idées du texte B ressemblent au projet du collège de Metz ? Donnez trois exemples précis.", 3, ["1 mark each, up to 3: le basket-fauteuil dans les deux; le cécifoot, comme le ping-pong avec un masque et une balle à grelot; des invités du monde du handisport (comité / athlète); lutter contre les préjugés des élèves"]),
    ],
    writing: [
      { task: "Votre école a organisé une journée handisport. Écrivez un article pour le journal de l'école.", must: ["les activités", "les réactions des élèves", "ce que cette journée a changé"] },
      { task: "Écrivez une lettre au maire ou à la maire de votre ville pour demander des équipements sportifs plus accessibles.", must: ["les problèmes actuels", "vos propositions", "pourquoi c'est important pour tout le monde"] },
    ],
  },

  {
    id: 'fr-c-monnaie', subject: 'french', phase: 'capable', context: 'Fairness and development',
    video: {
      id: 'QfXMTI37F5E', start: 3,
      title: "Des centimes aux bons d'achat",
      channel: 'franceinfo',
      info: "Un reportage du journal télévisé de 13 heures, dans des supermarchés en France.",
      facts: [
        pick("Combien d'argent « dort » en pièces en France ?", ["600 millions d'euros", "60 millions d'euros", "46 millions d'euros", "3 500 euros"]),
        short("Où est-ce que les Français laissent leurs pièces ? Donnez deux endroits.", 2, ["1 mark each, up to 2: dans la voiture; dans un vide-poche; dans une petite boîte; au fond des poches"]),
        short("Que fait la machine ?", 1, ["Elle transforme les pièces en bons d'achat."]),
        pick("Combien reçoit la personne avec la « bonne récolte » ?", ["24,51 €", "2,45 €", "15 €", "45,21 €"]),
        short("Quand faut-il utiliser le bon d'achat ?", 1, ["Dans les 30 jours."]),
        pick("La machine accepte les pièces jusqu'à…", ["2 euros.", "1 euro.", "50 centimes.", "5 euros."]),
        short("Combien un utilisateur régulier gagne-t-il d'habitude ? Et son record ?", 2, ["1 mark: 1,50 à 2 euros", "1 mark: 15 euros"]),
        ...trueFalse("La personne retraitée oublie souvent sa monnaie.", false),
        short("Combien d'argent chaque machine recycle-t-elle par mois ?", 1, ["3 500 euros."]),
        short("Combien de machines y a-t-il en France ? Combien d'argent ont-elles converti l'an dernier ?", 2, ["1 mark: 1 350", "1 mark: 46 millions d'euros"]),
        short("Combien de nouvelles machines installe-t-on chaque année ?", 1, ["Une centaine."]),
      ],
      analysis: [
        pick("C'est quel type de document ?", ["un reportage dans un journal télévisé", "une publicité pour un supermarché", "un débat", "un film"]),
        short("Le présentateur dit « Le 13 h et votre pouvoir d'achat ». Pourquoi utilise-t-il « votre » ?", 2, ["1 mark: pour parler directement aux spectateurs", "1 mark: le sujet concerne leur vie quotidienne / leur argent"]),
        short("Le reportage donne beaucoup de chiffres. Donnez un exemple et expliquez leur effet.", 3, ["1 mark: an accurate figure from the report", "1 mark: les chiffres rendent le reportage sérieux / crédible", "1 mark: ils montrent que le phénomène est important"]),
        short("Un client dit que les pièces rouges sont « encombrantes ». Le journaliste demande : « Et en fait ? » Pourquoi ?", 2, ["1 mark: pour le faire réfléchir", "1 mark: il répond ensuite que « c'est de l'argent », ce qui montre leur valeur"]),
        short("La retraitée dit : « je n'ai pas les moyens d'oublier ma menue monnaie ». Pourquoi ce témoignage est-il important ?", 3, ["1 mark: il montre un point de vue différent", "1 mark: certaines personnes ont peu d'argent (les retraites sont petites)", "1 mark: il donne un aspect plus sérieux / social au reportage"]),
        short("Le reportage ajoute que l'opération est « aussi rentable pour les magasins ». Pourquoi donner cette information ?", 2, ["1 mark: les magasins gagnent aussi, parce que le bon est dépensé chez eux", "1 mark: le reportage est plus complet / plus critique"]),
        short("Expliquez l'expression « Un sou est un sou ».", 2, ["1 mark: même une petite somme a de la valeur", "1 mark: il ne faut pas perdre ou oublier son argent"]),
        short("Le ton du reportage est-il plutôt positif ? Justifiez avec deux éléments.", 3, ["1 mark: plutôt positif", "1 mark each, up to 2: le mot « succès »; des clients contents; « bonne récolte »; la machine aide le pouvoir d'achat; accept a nuance, e.g. les magasins y gagnent aussi"]),
      ],
    },
    textA: {
      title: "Texte A : L'argent de poche",
      info: "Un article d'un magazine pour les familles.",
      body: `L'argent de poche, une école de la vie ?

Selon une enquête dans un collège de Nantes, sept élèves sur dix reçoivent de l'argent de poche. En moyenne, un élève de 6e touche 15 euros par mois, et un élève de 3e environ 30 euros.

Pour Nathalie Garnier, conseillère en économie familiale, l'argent de poche est utile, à condition de respecter quelques règles. « Il faut donner une somme fixe, à une date fixe. Si l'enfant dépense tout le premier jour, il doit attendre le mois suivant. C'est comme ça qu'il apprend. »

Que font les jeunes de cet argent ? Hugo, 14 ans, dépense presque tout en snacks et en jeux vidéo. « Je sais que ce n'est pas très malin, mais c'est mon argent ! » Maëlle, 13 ans, met la moitié de son argent dans une tirelire. « Je veux m'acheter un vélo électrique. Il me reste encore 120 euros à économiser. »

Certains parents préfèrent payer leurs enfants pour des tâches ménagères, comme laver la voiture ou passer l'aspirateur. Nathalie Garnier n'est pas convaincue : « Aider à la maison, c'est normal quand on vit en famille. Ce n'est pas un travail. »`,
      questions: [
        short("Combien d'élèves reçoivent de l'argent de poche ?", 1, ["Sept sur dix."]),
        pick("Combien un élève de 3e reçoit-il en moyenne ?", ["environ 30 € par mois", "15 € par mois", "30 € par semaine", "70 € par mois"]),
        short("Quelles sont les deux règles de Nathalie Garnier ?", 2, ["1 mark: une somme fixe", "1 mark: une date fixe"]),
        short("Pourquoi un enfant qui dépense tout doit-il attendre le mois suivant ?", 1, ["Pour apprendre (à gérer son argent)."]),
        short("Comparez Hugo et Maëlle.", 2, ["1 mark: Hugo dépense presque tout (snacks, jeux vidéo)", "1 mark: Maëlle économise la moitié pour un vélo"]),
        ...trueFalse("Maëlle a assez d'argent pour son vélo.", false, "Il me reste encore 120 euros à économiser"),
        short("Que pense Nathalie Garnier du paiement pour les tâches ménagères ? Pourquoi ?", 2, ["1 mark: elle n'est pas d'accord", "1 mark: aider à la maison, c'est normal en famille"]),
        short("Pourquoi le titre est-il une question ?", 1, ["Pour attirer le lecteur OR pour le faire réfléchir."]),
      ],
    },
    textB: {
      title: "Texte B : 6 astuces pour économiser",
      info: "Une page d'un site web pour les jeunes.",
      body: `ÉCONOMISER QUAND ON EST ADO : 6 ASTUCES

1. Note tout ce que tu dépenses pendant un mois. Tu vas être surpris !
2. Avant d'acheter quelque chose, attends 48 heures. Tu en as toujours envie ? Achète. Sinon, tu as économisé.
3. Choisis un objectif précis (un concert, un vélo…) et colle une photo sur ta tirelire.
4. Vide tes poches chaque soir : les pièces s'accumulent vite !
5. Vends ce que tu n'utilises plus : vêtements, jeux, livres.
6. Prépare ton goûter à la maison au lieu de l'acheter.

LE SAVIEZ-VOUS ?
Un goûter à 2 € chaque jour d'école, c'est environ 280 € par an !

À toi de jouer !`,
      questions: [
        pick("Ce texte donne…", ["des conseils pour économiser.", "des recettes.", "des idées de cadeaux.", "des informations sur une banque."]),
        short("Que faut-il faire pendant un mois ?", 1, ["Noter tout ce qu'on dépense."]),
        short("Expliquez la règle des 48 heures.", 2, ["1 mark: attendre deux jours avant d'acheter", "1 mark: si on n'a plus envie, on économise"]),
        short("Pourquoi coller une photo sur sa tirelire ?", 1, ["Pour se motiver OR pour se rappeler son objectif."]),
        short("Donnez deux choses qu'on peut vendre.", 2, ["1 mark each, up to 2: des vêtements; des jeux; des livres"]),
        ...trueFalse("Un goûter acheté chaque jour coûte peu sur une année.", false, "environ 280 € par an"),
        short("Identifiez deux conventions de ce type de texte et expliquez l'effet de l'une d'elles.", 3, ["1 mark each, up to 2: un titre en majuscules; une liste numérotée; l'impératif; le tutoiement; un encadré « Le saviez-vous ? »", "1 mark: an effect, e.g. la liste est facile à lire; « tu » crée un ton proche; le chiffre surprend"]),
      ],
    },
    compare: [
      short("Le reportage dit que des pièces « dorment » dans les poches et les voitures. Quelle astuce du texte B répond à ce problème ? Expliquez.", 2, ["1 mark: « Vide tes poches chaque soir »", "1 mark: ainsi, on n'oublie plus les pièces et on peut les économiser"]),
      short("La personne retraitée (vidéo) et Maëlle (texte A) font toutes les deux attention à leur argent. Comparez leurs raisons.", 3, ["1 mark: elle a une petite retraite et elle est obligée de faire attention", "1 mark: Maëlle économise pour un projet, un vélo", "1 mark: conclusion: une nécessité pour l'une, un choix pour l'autre"]),
      short("« Un sou est un sou », dit un client du reportage. Trouvez dans les textes deux exemples qui illustrent cette idée.", 3, ["1 mark each, up to 2: le goûter à 2 € qui coûte 280 € par an; les pièces qui s'accumulent dans les poches; Maëlle qui économise peu à peu", "1 mark: link: de petites sommes deviennent de grandes sommes"]),
    ],
    writing: [
      { task: "Écrivez un article pour le magazine de votre école : « Faut-il donner de l'argent de poche aux adolescents ? »", must: ["les avantages", "les inconvénients", "votre opinion personnelle"] },
      { task: "Vous voulez économiser pour un projet. Écrivez une page de votre journal intime.", must: ["votre projet et pourquoi il est important", "vos dépenses actuelles", "trois actions que vous allez faire"] },
    ],
  },
]
