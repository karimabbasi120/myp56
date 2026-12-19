import { kit } from '../mockLangKit'

const { pick, short, trueFalse } = kit('french')

export default [
  {
    id: 'fr-p-ia', subject: 'french', phase: 'proficient', context: 'Scientific and technical innovation',
    video: {
      id: 'gpYAe87F2fY',
      title: "L'IA au bénéfice de l'apprentissage",
      channel: 'Radio-Canada Info',
      info: "Alexandre Dujardin, enseignant dans une école internationale, explique comment il utilise l'intelligence artificielle avec ses élèves.",
      facts: [
        short("Quelles matières Alexandre Dujardin enseigne-t-il ?", 2, ["1 mark: l'histoire-géographie", "1 mark: l'éducation aux médias"]),
        pick("À quels élèves enseigne-t-il ?", ["du grade 6 au grade 9", "du grade 1 au grade 5", "à l'université", "seulement au grade 12"]),
        pick("C'est sa ___ rentrée avec l'intelligence artificielle.", ["deuxième", "première", "quatrième", "sixième"]),
        short("À quoi compare-t-il l'intelligence artificielle ?", 1, ["À un assistant, OR un collaborateur."]),
        short("Donnez deux tâches pour lesquelles il l'utilise.", 2, ["1 mark each, up to 2: faire des groupes aléatoires; créer une image; générer des idées; critiquer ses documents"]),
        ...trueFalse("Selon lui, l'IA fait toujours gagner du temps.", false),
        short("Dans quel cas le résultat n'est-il pas très bon ?", 1, ["Quand il lui demande de créer une activité de A à Z."]),
        short("Qu'est-ce qui fonctionne le mieux ?", 2, ["1 mark: lui donner un maximum d'informations / ses propres documents", "1 mark: lui demander de critiquer ou de proposer d'autres idées"]),
        short("Décrivez les deux groupes de personnes dont il parle.", 2, ["1 mark: ceux qui ont peur que les élèves ne sachent plus rien faire", "1 mark: ceux qui veulent trop l'utiliser"]),
        short("Pourquoi repère-t-il facilement un devoir fait par l'IA ?", 1, ["Les effectifs sont petits: il connaît très bien ses élèves."]),
      ],
      analysis: [
        pick("C'est quel type de document ?", ["le témoignage d'un enseignant", "un débat entre experts", "une publicité pour une application", "un discours politique"]),
        short("Il répète qu'il faut « expérimenter ». Que révèle ce mot de son attitude ?", 2, ["1 mark: il n'y a pas de méthode parfaite; il apprend en essayant", "1 mark: il est ouvert, mais il ne fait pas une confiance aveugle à l'outil"]),
        short("Analysez l'image du « curseur » qu'il faut placer au milieu.", 3, ["1 mark: un curseur sert à régler quelque chose entre deux extrêmes", "1 mark: les deux extrêmes sont la peur et l'usage excessif", "1 mark: il défend une position équilibrée"]),
        short("« Je ne peux pas faire l'autruche. » Expliquez l'expression et ce qu'elle montre.", 3, ["1 mark: faire l'autruche, c'est refuser de voir un problème", "1 mark: l'IA existe déjà et les élèves l'utilisent", "1 mark: un enseignant a la responsabilité de les accompagner"]),
        short("Il dit qu'il faut mettre un cadre, « je ne dirais pas strict ». Pourquoi cette précision ?", 2, ["1 mark: il ne veut pas paraître autoritaire", "1 mark: il préfère la confiance et la communication au contrôle"]),
        short("Il emploie le mot anglais « cancel ». Quel est l'effet de ce choix ?", 2, ["1 mark: un registre familier, proche du langage des jeunes", "1 mark: il critique l'idée de tout interdire"]),
        short("Son discours est spontané (« en fait », « on va dire », « donc »). Quel effet cela a-t-il sur le spectateur ?", 2, ["1 mark: il paraît sincère et accessible", "1 mark: on a l'impression d'une expérience vécue, donc crédible"]),
        short("Sa position sur l'IA est-elle enthousiaste, hostile ou nuancée ? Justifiez avec deux éléments.", 3, ["1 mark: nuancée", "1 mark each, up to 2: il l'utilise comme assistant; il reconnaît ses limites; il refuse l'interdiction totale; il veut un cadre et un esprit critique; le plus de travail possible en classe"]),
      ],
    },
    textA: {
      title: "Texte A : Apprendre, c'est aussi galérer",
      info: "Une tribune d'un professeur de philosophie.",
      body: `Apprendre, c'est aussi galérer
par Marc Lefebvre, professeur de philosophie

Un de mes élèves m'a rendu récemment une dissertation impeccable. Plan clair, transitions élégantes, références bien choisies. Trop impeccable. Lorsque je lui ai demandé d'expliquer à l'oral sa deuxième partie, il en a été incapable. Il n'avait pas l'impression d'avoir triché : il avait « seulement » demandé à une intelligence artificielle de l'aider.

Je ne suis pas technophobe. J'utilise moi-même ces outils pour préparer certains documents. Mais je suis convaincu d'une chose : un adolescent n'apprend pas à réfléchir en lisant la réflexion d'un autre, fût-il une machine. On apprend à écrire en écrivant mal, en raturant, en recommençant. La difficulté n'est pas un obstacle à l'apprentissage ; elle en est la condition.

On me répond qu'il faut apprendre aux élèves à utiliser l'IA de manière critique. Je suis d'accord, en principe. Mais pour critiquer un texte, il faut déjà savoir ce qu'est un bon raisonnement. Or c'est précisément ce que l'élève est en train d'apprendre. Demander à un élève de quinze ans de corriger une IA, c'est un peu comme demander à quelqu'un qui ne sait pas nager de surveiller la piscine.

Je ne propose pas d'interdire. Je propose de protéger certains moments : des devoirs faits en classe, à la main, sans écran. Des moments où l'élève est seul face à la page blanche. Ce sera inconfortable. Tant mieux.`,
      questions: [
        short("Pourquoi la dissertation de l'élève a-t-elle éveillé les soupçons du professeur ?", 1, ["Elle était trop parfaite."]),
        short("Comment le professeur a-t-il compris que l'élève ne maîtrisait pas son travail ?", 1, ["L'élève ne pouvait pas expliquer sa deuxième partie à l'oral."]),
        ...trueFalse("L'auteur refuse d'utiliser l'intelligence artificielle.", false, "J'utilise moi-même ces outils"),
        short("Selon l'auteur, comment apprend-on à écrire ?", 1, ["En écrivant mal, en raturant, en recommençant (any one)."]),
        short("Expliquez la phrase « La difficulté n'est pas un obstacle à l'apprentissage ; elle en est la condition ».", 2, ["1 mark: sans effort, on n'apprend pas vraiment", "1 mark: l'auteur renverse l'idée habituelle selon laquelle la difficulté est négative"]),
        short("Analysez la comparaison avec la personne qui surveille la piscine.", 3, ["1 mark: celui qui ne sait pas nager ne peut pas aider les autres", "1 mark: de même, un élève sans bases ne peut pas juger le travail d'une IA", "1 mark: une image concrète et ironique qui rend l'argument convaincant"]),
        short("Quel est l'effet des deux dernières phrases : « Ce sera inconfortable. Tant mieux. » ?", 2, ["1 mark: des phrases très courtes, une fin frappante", "1 mark: il assume une opinion provocante: l'inconfort est utile"]),
      ],
    },
    textB: {
      title: "Texte B : Ce que les lycéens font vraiment avec l'IA",
      info: "Une enquête du journal d'un lycée.",
      body: `Ce que les lycéens font vraiment avec l'IA
Enquête du journal du lycée Montaigne auprès de 412 élèves

LES CHIFFRES
• 81 % des élèves ont déjà utilisé une IA pour leurs devoirs.
• Usage le plus fréquent : se faire expliquer un cours (46 %), avant « reformuler un texte » (29 %) et « écrire à ma place » (12 %).
• 58 % reconnaissent avoir déjà rendu un travail qu'ils ne pourraient pas expliquer.

ILS TÉMOIGNENT
« En maths, je lui demande de m'expliquer une correction étape par étape, comme un prof particulier gratuit. » Ilyes, première

« Le problème, c'est qu'on prend l'habitude. Quand je n'ai pas l'IA, je bloque devant la page blanche. » Romane, terminale

« Les profs devraient nous montrer comment nous en servir, au lieu de faire comme si ça n'existait pas. » Sacha, seconde

NOTRE AVIS
L'IA n'est ni un génie ni un démon. C'est un outil puissant, et comme tout outil puissant, elle demande un mode d'emploi. Notre lycée n'en a pas encore.`,
      questions: [
        short("Combien d'élèves ont répondu à l'enquête ?", 1, ["412."]),
        pick("Pour quoi les élèves utilisent-ils le plus souvent l'IA ?", ["pour se faire expliquer un cours", "pour écrire à leur place", "pour reformuler un texte", "pour faire des images"]),
        short("Quel chiffre de l'enquête vous semble le plus inquiétant ? Expliquez.", 2, ["1 mark: 58 % ont rendu un travail qu'ils ne pourraient pas expliquer (accept another figure if justified)", "1 mark: ils n'ont donc pas vraiment appris"]),
        short("Pourquoi Ilyes compare-t-il l'IA à un « prof particulier gratuit » ?", 1, ["Elle lui explique une correction étape par étape, sans payer."]),
        short("Quel danger Romane décrit-elle ?", 2, ["1 mark: on devient dépendant", "1 mark: sans l'IA, elle n'arrive plus à commencer un texte"]),
        short("Analysez la phrase « L'IA n'est ni un génie ni un démon ».", 2, ["1 mark: elle oppose deux visions extrêmes / deux personnages imaginaires", "1 mark: les auteurs veulent une position raisonnable"]),
        short("Trouvez deux caractéristiques d'une enquête de presse et expliquez l'effet de l'une d'elles.", 3, ["1 mark each, up to 2: le nombre d'élèves interrogés; des statistiques; des témoignages avec prénom et classe; des intertitres; l'avis de la rédaction", "1 mark: an effect, e.g. les chiffres rendent l'article crédible; les témoignages le rendent vivant"]),
      ],
    },
    compare: [
      short("Sacha (texte B) voudrait que les professeurs montrent comment utiliser l'IA. Alexandre Dujardin (vidéo) répond-il à cette demande ? Justifiez.", 2, ["1 mark: oui", "1 mark: il refuse de « faire l'autruche », il accompagne ses élèves et développe leur esprit critique"]),
      short("Alexandre Dujardin (vidéo) et Marc Lefebvre (texte A) veulent faire plus de travail en classe. Ont-ils les mêmes raisons ?", 3, ["1 mark: Dujardin: pouvoir suivre ce que les élèves font", "1 mark: Lefebvre: protéger des moments d'effort, sans écran", "1 mark: conclusion: une solution semblable, mais des objectifs un peu différents"]),
      short("Comparez leur position sur l'usage critique de l'IA par les élèves.", 3, ["1 mark: Dujardin: il faut leur apprendre ce regard critique dès maintenant", "1 mark: Lefebvre: un élève de quinze ans n'a pas encore les bases pour juger une IA", "1 mark: point commun: aucun des deux ne veut l'interdire complètement"]),
    ],
    writing: [
      { task: "Votre établissement prépare une charte sur l'intelligence artificielle. Écrivez une lettre au conseil d'établissement pour présenter vos propositions.", must: ["ce que l'IA apporte aux élèves", "les risques", "au moins trois règles précises et justifiées"] },
      { task: "Écrivez un article d'opinion pour le magazine de votre école : « L'IA rend-elle les élèves plus intelligents ou plus paresseux ? »", must: ["des exemples concrets", "un argument opposé et votre réponse", "une conclusion personnelle"] },
    ],
  },

  {
    id: 'fr-p-mode', subject: 'french', phase: 'proficient', context: 'Globalization and sustainability',
    video: {
      id: 'P9dkkin-tdA',
      title: 'La popularité de Shein inquiète les commerçants',
      channel: 'Radio-Canada Info',
      info: "Un reportage de la télévision canadienne sur Shein, une plateforme chinoise de vêtements à très bas prix.",
      facts: [
        short("Nommez deux villes où Shein a ouvert des magasins temporaires.", 2, ["1 mark each, up to 2: Montréal; Vancouver; Toronto"]),
        short("Selon les jeunes au début du reportage, pourquoi acheter sur Shein ?", 1, ["Ce n'est pas cher OR il y a des « cool trucs »."]),
        pick("Pour Damien Silès, ce n'est pas une vague, c'est…", ["un tsunami.", "une tempête.", "une crise.", "une mode."]),
        short("Quel pourcentage de Canadiens achètent sur les plateformes chinoises maintenant ? Et en 2024 ?", 2, ["1 mark: 60 %", "1 mark: 55 %"]),
        pick("Shein est le deuxième site de mode le plus visité au Canada, après…", ["Gap.", "Zara.", "Amazon.", "La Vie en Rose."]),
        short("Au Québec, comment a évolué la part de consommateurs de Shein entre janvier et octobre ?", 2, ["1 mark: 16 % en janvier", "1 mark: 25 % en octobre"]),
        short("Selon Damien Silès, que risque-t-il de se passer ?", 1, ["La fermeture de centaines de commerces."]),
        short("Combien de lois François Roberge doit-il respecter ? Donnez un exemple.", 2, ["1 mark: 13", "1 mark: les normes du travail; la francisation; l'interdiction du travail des enfants ou du travail forcé"]),
        ...trueFalse("Selon Gilles Guiheux, Shein fabrique de grands stocks à l'avance.", false),
        short("Donnez un détail sur les conditions de travail.", 1, ["Payés à la pièce; souvent sans contrat; journées de 8 h jusqu'à 23 h ou minuit; vivent sur place (any one)."]),
      ],
      analysis: [
        pick("C'est quel type de document ?", ["un reportage télévisé", "un éditorial", "une publicité", "un débat en studio"]),
        short("Le reportage commence avec des jeunes satisfaits de leurs achats. Pourquoi ?", 2, ["1 mark: pour montrer la popularité de Shein", "1 mark: pour présenter d'abord le point de vue des consommateurs, avant les critiques"]),
        short("Analysez la métaphore du « tsunami ».", 3, ["1 mark: une catastrophe rapide, impossible à arrêter", "1 mark: elle exagère pour alerter le public et les politiques", "1 mark: elle présente les commerçants comme des victimes"]),
        short("François Roberge regrette de ne pas se battre « à armes égales ». Expliquez.", 2, ["1 mark: une image de combat: les adversaires n'ont pas les mêmes moyens", "1 mark: ses magasins suivent 13 lois; Shein n'y est pas obligée, donc c'est injuste"]),
        short("Gilles Guiheux dit que Shein est « une entreprise d'informatique ». Pourquoi cette définition est-elle surprenante, et qu'explique-t-elle ?", 3, ["1 mark: on pense que c'est une marque de mode", "1 mark: sa vraie force, ce sont les algorithmes", "1 mark: elle produit seulement quand un client commande, donc pas de stocks et des prix bas"]),
        short("Le reportage interroge un dirigeant, un représentant des commerçants et un universitaire. Quel est l'effet ?", 2, ["1 mark: plusieurs expertises", "1 mark: les critiques semblent plus crédibles"]),
        short("Pourquoi terminer avec des jeunes qui refusent d'acheter sur Shein ?", 2, ["1 mark: contraste avec les jeunes du début", "1 mark: il laisse une impression critique OR montre une prise de conscience"]),
        short("Le reportage est-il neutre ? Justifiez avec deux éléments.", 3, ["1 mark: plutôt critique", "1 mark each, up to 2: des mots forts comme « dévastateur », « indignes »; presque tous les intervenants critiquent Shein; la parole n'est pas donnée à Shein; la fin négative"]),
      ],
    },
    textA: {
      title: "Texte A : Un an sans vêtements neufs",
      info: "Un article d'un blog écrit par une lycéenne.",
      body: `Un an sans acheter de vêtements neufs
par Jade, 17 ans

Il y a un an, j'ai ouvert mon armoire et j'ai compté : trente-quatre t-shirts, dont onze que je n'avais jamais portés. La plupart venaient d'applis de mode à petits prix. Je les avais achetés à minuit, en deux clics, parce qu'ils coûtaient moins cher qu'un sandwich. Ce soir-là, je me suis lancé un défi : un an sans acheter un seul vêtement neuf.

Les premières semaines ont été plus dures que prévu. Les notifications continuaient d'arriver : « -70 %, seulement aujourd'hui ! » J'ai fini par supprimer les applications. C'est là que j'ai compris à quel point elles étaient conçues pour nous faire acheter sans réfléchir.

J'ai découvert les friperies et les échanges entre amies. J'ai appris à recoudre un bouton, puis à raccourcir un jean. Petit à petit, on a commencé à me demander où je trouvais mes vêtements.

Je ne vais pas mentir : la seconde main n'est pas toujours moins chère, et trouver sa taille demande de la patience. Je sais aussi que tout le monde n'a pas le temps ou l'argent nécessaires pour faire ce choix.

Mais j'ai compris une chose. Un vêtement qui ne coûte presque rien a toujours un prix. Simplement, ce n'est pas nous qui le payons.`,
      questions: [
        short("Qu'est-ce que Jade a découvert en ouvrant son armoire ?", 2, ["1 mark: elle avait trente-quatre t-shirts", "1 mark: elle n'avait jamais porté onze d'entre eux"]),
        short("Quel détail montre que ses achats étaient impulsifs ?", 1, ["À minuit, OR en deux clics, OR parce qu'ils coûtaient moins cher qu'un sandwich."]),
        short("Pourquoi Jade a-t-elle supprimé les applications ?", 2, ["1 mark: les notifications et les promotions continuaient", "1 mark: elles sont conçues pour faire acheter sans réfléchir"]),
        short("Donnez deux nouvelles habitudes de Jade.", 1, ["Any two: aller dans les friperies; échanger des vêtements; recoudre; raccourcir un jean."]),
        ...trueFalse("Selon Jade, les vêtements de seconde main coûtent toujours moins cher.", false, "la seconde main n'est pas toujours moins chère"),
        short("Pourquoi Jade dit-elle que tout le monde ne peut pas faire ce choix ?", 1, ["Elle est honnête: il faut du temps et parfois de l'argent."]),
        short("Analysez la conclusion de Jade : « ce n'est pas nous qui le payons ».", 3, ["1 mark: un paradoxe: presque gratuit, mais avec un prix", "1 mark: d'autres paient, par exemple les ouvriers ou la planète", "1 mark: une fin courte et forte qui met le lecteur mal à l'aise / le responsabilise"]),
      ],
    },
    textB: {
      title: "Texte B : Le vrai prix d'un t-shirt",
      info: "Une affiche d'information dans un lycée.",
      cite: 'Written for this practice paper. Water figure widely attributed to WWF; emissions range from the UN Environment Programme.',
      body: `LE VRAI PRIX D'UN T-SHIRT À 5 €

D'OÙ VIENT-IL ?
Le coton est cultivé dans un pays, filé dans un deuxième et cousu dans un troisième, avant d'être vendu à l'autre bout du monde.

CE QU'IL COÛTE À LA PLANÈTE
• Environ 2 700 litres d'eau pour un t-shirt en coton : ce qu'une personne boit en deux ans et demi.
• La mode produirait entre 2 et 8 % des émissions mondiales de gaz à effet de serre.

CE QU'IL RAPPORTE À CELLE QUI LE COUD
Sur 5 €, souvent quelques centimes seulement.

QUE FAIRE ?
→ Acheter moins, mais mieux.
→ Réparer, échanger, revendre.
→ Avant chaque achat, se demander : est-ce que je le porterai au moins trente fois ?`,
      questions: [
        short("Pourquoi un t-shirt voyage-t-il autant ? Donnez deux étapes.", 2, ["1 mark each, up to 2: le coton est cultivé dans un pays; filé dans un autre; cousu dans un autre; vendu loin"]),
        short("Combien d'eau faut-il pour fabriquer un t-shirt en coton ? À quoi l'affiche compare-t-elle cette quantité ?", 2, ["1 mark: environ 2 700 litres", "1 mark: ce qu'une personne boit en deux ans et demi"]),
        pick("Pourquoi l'affiche écrit-elle « produirait » ?", ["Le chiffre est une estimation.", "C'est une prédiction pour l'avenir.", "C'est une question.", "C'est une erreur."]),
        short("Combien gagne la personne qui coud un t-shirt vendu 5 € ?", 1, ["Quelques centimes."]),
        short("Expliquez le conseil « Acheter moins, mais mieux ».", 2, ["1 mark: acheter moins de vêtements", "1 mark: choisir des vêtements de qualité, qui durent plus longtemps"]),
        short("Analysez deux procédés de l'affiche et leur effet.", 3, ["1 mark each, up to 2: des titres sous forme de questions; des chiffres; une comparaison concrète; des listes; des flèches; le contraste entre « 5 € » et « le vrai prix »", "1 mark: an effect, e.g. la comparaison aide à imaginer la quantité d'eau"]),
        short("Pourquoi la dernière question est-elle efficace ?", 1, ["Elle est simple et concrète, OR elle fait réfléchir avant d'acheter."]),
      ],
    },
    compare: [
      short("Gilles Guiheux (vidéo) explique que Shein maîtrise des algorithmes. Quel passage du texte A illustre cette idée ?", 2, ["1 mark: les notifications et promotions qui continuent d'arriver", "1 mark: les applis sont conçues pour faire acheter sans réfléchir"]),
      short("Comment les informations de la vidéo sur le travail éclairent-elles la dernière phrase de Jade (texte A) ?", 3, ["1 mark: la vidéo montre des ouvriers payés à la pièce, sans contrat, qui travaillent jusqu'à minuit", "1 mark: Jade dit que « ce n'est pas nous » qui payons le prix", "1 mark: link: ce sont les ouvriers qui paient le prix bas"]),
      short("Une jeune de la vidéo dit que Shein n'est « pas écologique ». Utilisez deux informations du texte B pour défendre ce point de vue.", 3, ["1 mark each, up to 2: 2 700 litres d'eau par t-shirt; 2 à 8 % des émissions mondiales; des vêtements transportés très loin", "1 mark: link: des prix très bas encouragent à acheter beaucoup de vêtements"]),
    ],
    writing: [
      { task: "Votre école organise une journée sur la consommation responsable. Écrivez le discours que vous prononcerez devant les élèves.", must: ["les problèmes de la mode ultra-éphémère", "des solutions réalistes pour des adolescents", "un appel à l'action"] },
      { task: "Écrivez une lettre formelle à une plateforme de mode en ligne.", must: ["ce qui vous inquiète (travail, environnement)", "ce que vous attendez de l'entreprise", "ce que vous ferez si rien ne change"] },
    ],
  },

  {
    id: 'fr-p-emplois', subject: 'french', phase: 'proficient', context: 'Fairness and development',
    video: {
      id: '5S-UfLecvew',
      title: 'Emplois étudiants : pas simple de recruter les jeunes',
      channel: 'Radio-Canada Info',
      info: "Un reportage au Québec, au début de l'été. Des employeurs cherchent des étudiants, mais ils ont du mal à les trouver.",
      facts: [
        short("Pourquoi les restaurants du Vieux-Montréal ont-ils besoin d'employés en ce moment ?", 1, ["Les touristes sont de retour."]),
        short("Selon le restaurant, que font certains candidats ?", 1, ["Ils disent qu'ils viennent, mais ils ne viennent pas, OR ils trouvent mieux ailleurs."]),
        short("Pourquoi le travail en cuisine est-il difficile ? Donnez deux raisons.", 2, ["1 mark: il fait très chaud", "1 mark: il faut travailler le vendredi soir, le samedi soir ou les jours fériés"]),
        short("Que font certains étudiants au lieu de travailler ?", 1, ["Ils partent en vacances / ils se reposent."]),
        short("Quelles sont les deux attentes principales des étudiants interrogés ?", 2, ["1 mark: des horaires flexibles", "1 mark: une bonne paye"]),
        pick("Combien de jeunes le Cesam accueille-t-il chaque été ?", ["500", "300", "630", "35"]),
        short("Qu'a fait le Cesam pour attirer les moniteurs, et pourquoi ?", 2, ["1 mark: il a augmenté les salaires", "1 mark: il y a beaucoup de concurrence entre les camps"]),
        ...trueFalse("Les moniteurs doivent toujours travailler 35 heures par semaine.", false),
        short("Comment le zoo recrute-t-il ? Donnez deux méthodes.", 2, ["1 mark each, up to 2: des publicités sur TikTok et Instagram; une tournée des écoles; un code QR; une réponse le jour même"]),
        short("Combien d'étudiants le zoo emploie-t-il maintenant ?", 1, ["Entre 630 et 650 (accept: plus de 600)."]),
      ],
      analysis: [
        pick("C'est quel type de document ?", ["un reportage télévisé", "une publicité du zoo", "un débat entre étudiants", "un film"]),
        short("Le reportage commence par « L'été frappe à nos portes ». Analysez cette image.", 2, ["1 mark: l'été est présenté comme une personne qui arrive", "1 mark: elle crée un sentiment d'urgence pour les employeurs"]),
        short("Pourquoi le reportage interroge-t-il des employeurs ET des étudiants ?", 2, ["1 mark: deux points de vue", "1 mark: on comprend la différence entre ce que les employeurs offrent et ce que les jeunes veulent"]),
        short("Une jeune personne dit : « Pour être honnête avec vous... je veux faire de l'argent ». Quel est l'effet de cette phrase ?", 2, ["1 mark: elle est spontanée et sincère", "1 mark: elle montre ses priorités sans détour / peut faire sourire"]),
        short("« Les époques où on avait 300-500 CV pour 20 emplois [...], ça a disparu. » Que révèle cette phrase ?", 3, ["1 mark: avant, les employeurs avaient beaucoup de choix", "1 mark: ils pouvaient imposer leurs règles", "1 mark: aujourd'hui, ce sont les jeunes qui ont le pouvoir de choisir"]),
        short("Un employeur parle des « 5 à 7 » et des sorties entre amis. Pourquoi ?", 2, ["1 mark: l'argent ne suffit plus pour convaincre", "1 mark: il veut montrer que l'été sera aussi amusant"]),
        short("Analysez la dernière phrase : « dans la jungle, il faut s'adapter pour survivre ».", 3, ["1 mark: le marché du travail est comparé à la jungle, un lieu de compétition", "1 mark: ce sont les employeurs, pas les jeunes, qui doivent s'adapter", "1 mark: une fin frappante qui résume le reportage"]),
        short("Le reportage présente-t-il les jeunes de façon positive ou négative ? Justifiez.", 3, ["1 mark: a clear position, e.g. plutôt équilibrée", "1 mark each, up to 2: certains ne viennent pas; ils ont beaucoup d'exigences; le zoo trouve « très correct » de vouloir profiter de l'été; ils parlent franchement de l'équilibre entre travail et vie"]),
      ],
    },
    textA: {
      title: "Texte A : Non, ma génération n'est pas paresseuse",
      info: "Une tribune dans un journal étudiant.",
      body: `Non, ma génération n'est pas paresseuse
par Amine, 19 ans, étudiant en génie

Chaque été, c'est la même chanson. On lit des articles sur les jeunes « qui ne veulent plus travailler ». Des employeurs se plaignent parce que nous demandons des horaires flexibles, des vacances et un salaire décent. Quel scandale !

À seize ans, j'ai travaillé comme plongeur dans un restaurant. Douze heures debout le samedi, une chaleur insupportable et un patron qui annonçait l'horaire de la semaine le dimanche soir. Ce que j'y ai appris ? Que mon temps avait de la valeur, et que personne d'autre que moi n'allait le protéger.

Notre génération n'est pas paresseuse. Elle est lucide. Nous avons vu nos parents sacrifier leurs soirées et leur santé pour des entreprises qui les ont parfois licenciés du jour au lendemain. Nous avons grandi avec la crise climatique et des loyers de plus en plus élevés. Faut-il s'étonner que nous réfléchissions avant d'accepter n'importe quel emploi ?

Demander de la flexibilité, ce n'est pas refuser l'effort. C'est refuser l'idée que la valeur d'une personne se mesure au nombre d'heures qu'elle passe au travail.

Si les employeurs ont du mal à recruter, la solution n'est peut-être pas de critiquer les jeunes, mais de se demander pourquoi leurs offres ne font plus rêver.`,
      questions: [
        short("Que reproche-t-on aux jeunes, selon Amine ?", 2, ["1 mark: ils ne voudraient plus travailler", "1 mark: ils demandent trop: horaires flexibles, vacances, salaire décent"]),
        short("Quel est le ton de l'expression « Quel scandale ! » ? Expliquez.", 2, ["1 mark: ironique", "1 mark: pour lui, ces demandes sont normales / raisonnables"]),
        short("Décrivez l'emploi d'Amine à seize ans avec deux détails négatifs.", 2, ["1 mark each, up to 2: douze heures debout; la chaleur; l'horaire annoncé le dimanche soir"]),
        ...trueFalse("Selon Amine, demander de la flexibilité, c'est refuser de faire des efforts.", false, "ce n'est pas refuser l'effort"),
        short("Pourquoi Amine dit-il que sa génération est « lucide » ? Donnez deux raisons.", 2, ["1 mark each, up to 2: leurs parents se sont sacrifiés pour leur travail; certains ont été licenciés; la crise climatique; les loyers élevés"]),
        short("Quelle est la dernière idée d'Amine ? Analysez son effet.", 2, ["1 mark: les employeurs devraient se remettre en question / améliorer leurs offres", "1 mark: il renverse l'accusation: le problème ne vient pas des jeunes"]),
      ],
    },
    textB: {
      title: "Texte B : Le camp Les Explorateurs recrute",
      info: "Une offre d'emploi.",
      body: `LE CAMP LES EXPLORATEURS RECRUTE !
Animateurs et animatrices pour l'été

Tu as 16 ans ou plus ? Tu aimes les enfants, le plein air et les défis ? Rejoins notre équipe !

CE QUE NOUS OFFRONS
• 18,50 $ de l'heure, et une prime de 300 $ si tu restes tout l'été
• Entre 20 et 35 heures par semaine : c'est toi qui choisis
• Une semaine de vacances possible en juillet
• Une formation gratuite en premiers soins
• Une soirée d'équipe tous les jeudis

CE QUE NOUS CHERCHONS
• Une personne responsable, ponctuelle et créative
• Aucune expérience nécessaire

POSTULER
Scanne le code QR ou écris-nous sur Instagram. Réponse en 48 heures !`,
      questions: [
        short("Qui peut postuler ?", 1, ["Les jeunes de 16 ans ou plus."]),
        short("Comment peut-on gagner plus que 18,50 $ de l'heure ?", 1, ["En restant tout l'été: une prime de 300 $."]),
        ...trueFalse("Il faut de l'expérience pour ce travail.", false, "Aucune expérience nécessaire"),
        short("Donnez trois avantages qui ne concernent pas l'argent.", 3, ["1 mark each, up to 3: choisir ses heures; une semaine de vacances; la formation en premiers soins; les soirées d'équipe"]),
        short("Comment peut-on postuler ?", 1, ["Scanner le code QR OR écrire sur Instagram."]),
        short("L'annonce commence par des questions et utilise « tu ». Pourquoi ?", 2, ["1 mark: pour parler directement aux jeunes", "1 mark: pour créer un ton proche et donner envie de postuler"]),
        short("Trouvez deux autres caractéristiques d'une offre d'emploi dans ce texte.", 2, ["1 mark each, up to 2: un titre clair; les conditions de travail; le profil recherché; des rubriques; comment postuler"]),
      ],
    },
    compare: [
      short("Comment l'offre du texte B répond-elle aux deux attentes des étudiants de la vidéo ?", 2, ["1 mark: horaires flexibles: entre 20 et 35 heures, au choix", "1 mark: bonne paye: 18,50 $ de l'heure et une prime"]),
      short("Trouvez dans le texte B deux stratégies de recrutement qui ressemblent à celles du reportage. Pourquoi sont-elles efficaces auprès des jeunes ?", 3, ["1 mark each, up to 2: Instagram; le code QR; une réponse rapide; des vacances; des soirées d'équipe, comme les 5 à 7; une prime", "1 mark: a reason, e.g. ce sont les outils que les jeunes utilisent"]),
      short("Les témoignages des étudiants de la vidéo confirment-ils l'opinion d'Amine (texte A) ? Justifiez avec deux éléments.", 3, ["1 mark: a clear position", "1 mark each, up to 2: ils veulent travailler, mais aussi avoir « du temps pour soi-même »; ils demandent de la flexibilité, comme Amine; certains préfèrent les vacances, ce qui peut nuancer son argument"]),
    ],
    writing: [
      { task: "Vous avez travaillé pour la première fois cet été. Écrivez un article pour le magazine de votre école.", must: ["votre travail et vos tâches", "ce que vous avez appris", "des conseils aux élèves qui cherchent un emploi"] },
      { task: "Écrivez une lettre ouverte aux employeurs de votre ville : « Ce que les jeunes attendent d'un premier emploi ».", must: ["les attentes des jeunes", "pourquoi elles sont raisonnables", "des propositions concrètes"] },
    ],
  },
]
