import { parse } from './parse'

export const FR_EMERGENT = parse('french', 'emergent', `
# V Relationships
"Ma tante est la sœur de mon père." Who is "ma tante"? | my aunt | my cousin | my grandmother | my niece | She is your father's sister, so "la tante" is aunt. "La nièce" is niece and "la cousine" is cousin.
"Mon frère est plus âgé que moi." What do we learn about the brother? | He is older | He is younger | He is taller | He is the same age | "Âgé" comes from "âge". "Plus jeune que moi" would mean younger than me.
Complete the description: "Elle a les cheveux ___ et les yeux verts." | bouclés | sportifs | gentils | bavards | "Bouclés" means curly. The other words describe personality, not hair.
"Il est timide, mais très gentil." What is he like? | shy but kind | funny but lazy | quiet and serious | loud but friendly | "Timide" is shy and "gentil" is kind. "Mais" means but.
"Mes parents sont divorcés, alors j'habite avec ma mère." What does "alors" mean here? | so | but | because | before | "Alors" introduces the result: the parents are divorced, so the speaker lives with the mother.
Which sentence says that you have no brothers or sisters? | Je suis fils unique. | J'ai deux frères. | Je suis l'aîné. | J'ai un demi-frère. | "Fils unique" (or "fille unique") means only child. "L'aîné" is the eldest.
"Ma meilleure amie est toujours de bonne humeur." Your friend is always… | in a good mood | on time | well dressed | busy | "De bonne humeur" means in a good mood. The opposite is "de mauvaise humeur".
# V School
"Ma matière préférée, c'est l'histoire." What is "une matière"? | a school subject | a teacher | a book | a classroom | "Une matière" is a subject. It can also mean material, but not here.
"Je n'ai pas fini mes devoirs." What have you not finished? | your homework | your lunch | your exam | your lesson | "Les devoirs" is homework. "Un devoir" can also mean a duty.
"La cantine est ouverte de midi à 13 h 30." What can you do there? | eat lunch | borrow books | play sport | see a nurse | "La cantine" is the school canteen. You borrow books at "la bibliothèque" or "le CDI".
"J'ai eu une bonne note en maths." What did you get? | a good mark | a nice message | a new notebook | a good teacher | "Une note" is a mark. A notebook is "un cahier".
Which object do you need to rub out a mistake? | une gomme | une règle | un classeur | une trousse | "Une gomme" is a rubber. "Une règle" is a ruler, "un classeur" a folder and "une trousse" a pencil case.
"Le cours commence à neuf heures moins le quart." When does the lesson start? | 8:45 | 9:15 | 9:45 | 8:15 | "Moins le quart" takes a quarter of an hour away: 9:00 minus 15 minutes.
"Il est interdit de courir dans les couloirs." What does this school rule say? | You must not run in the corridors. | You must not eat in the corridors. | You can run in the playground. | You must walk to school. | "Interdit" means forbidden, "courir" is to run and "les couloirs" are the corridors.
# V Work
"Ma mère est infirmière." Where does she most probably work? | in a hospital | in a restaurant | in a school kitchen | on a farm | "Une infirmière" is a nurse.
"Plus tard, je voudrais être pompier." What does this person want to be? | a firefighter | a police officer | a plumber | a pilot | "Un pompier" puts out fires. A plumber is "un plombier", which looks similar.
"Le samedi, je fais du baby-sitting pour gagner de l'argent." Why does this person babysit? | to earn money | to help a friend | to have fun | to learn a skill | "Gagner de l'argent" is to earn money. "Gagner" also means to win.
Who works in "une boulangerie"? | someone who makes bread | someone who cuts hair | someone who sells meat | someone who repairs cars | "Le boulanger" or "la boulangère" makes bread. Meat is sold in "une boucherie".
# V Health
"J'ai mal au ventre." Where does it hurt? | in the stomach | in the back | in the throat | in the foot | "Le ventre" is the stomach. "Le dos" is the back and "la gorge" is the throat.
"Il faut boire de l'eau quand il fait chaud." What is the advice? | Drink water when it is hot. | Stay inside when it is cold. | Eat fruit when you are tired. | Swim when it is hot. | "Boire" is to drink and "il fait chaud" means it is hot.
Which of these is NOT a healthy habit? | se coucher très tard | manger des légumes | marcher une heure | boire de l'eau | "Se coucher très tard" is going to bed very late. The others are good for you.
"Je suis fatigué parce que j'ai mal dormi." Why is this person tired? | They slept badly. | They worked late. | They have a headache. | They ran too far. | "Mal dormir" is to sleep badly. "Dormi" is the past participle of "dormir".
"J'ai de la fièvre, je reste au lit." What is wrong? | I have a temperature. | I have a broken arm. | I have an allergy. | I have a cough. | "La fièvre" is a fever. A cough is "une toux".
"Je suis végétarienne." Which dish can this person choose? | une omelette aux champignons | un steak frites | un poulet rôti | une salade au jambon | Mushrooms are fine. Steak, chicken ("poulet") and ham ("jambon") are all meat.
# V Technology
"J'ai oublié mon mot de passe." What did this person forget? | a password | a passport | a phone | a message | "Le mot de passe" is literally the pass word.
"Je passe trop de temps devant les écrans." What does this person spend too much time on? | screens | homework | video calls only | books | "Un écran" is a screen: a phone, a computer or a television.
"Mon portable ne marche plus." What is the problem? | My phone has stopped working. | My phone is too expensive. | I lost my phone. | My phone is new. | "Marcher" means to walk, but for a machine it means to work. "Ne… plus" means no longer.
"J'envoie des messages à mes copains." What does this person do? | sends messages to friends | reads messages from friends | deletes messages | calls friends | "Envoyer" is to send. To receive is "recevoir".
Which of these can you do "en ligne"? | acheter un billet de train | nager | prendre une douche | dormir | "En ligne" means online. You can buy a train ticket online.
# V Environment
"Éteins la lumière quand tu sors." What should you do when you leave? | turn off the light | close the door | turn off the tap | open the window | "Éteindre" is to turn off and "la lumière" is the light. A tap is "un robinet".
"Je vais au collège à vélo pour protéger la planète." How does this person go to school? | by bike | by car | on foot | by bus | "À vélo" is by bike. "À pied" is on foot.
Where should you put an empty glass bottle? | dans le bac à verre | dans le lavabo | dans la rue | dans le four | "Le verre" is glass, so "le bac à verre" is the glass recycling bin.
"Il ne faut pas jeter de plastique dans la mer." What is the message? | Do not throw plastic into the sea. | Do not swim in the sea. | Do not buy plastic bottles. | Clean the beach every day. | "Jeter" is to throw away and "la mer" is the sea.
"Demain, il va pleuvoir." What should you take? | un parapluie | des lunettes de soleil | de la crème solaire | un maillot de bain | "Il va pleuvoir" means it is going to rain, so you need an umbrella.
# V Travel
"Tournez à gauche, puis allez tout droit." What are the directions? | Turn left, then go straight on. | Turn right, then go straight on. | Go straight on, then turn left. | Turn left, then turn right. | "À gauche" is left, "à droite" is right and "tout droit" is straight on. "Droite" and "droit" are easy to mix up.
"Je voudrais un aller simple pour Nice." What kind of ticket is this? | one way | return | first class | a group ticket | "Un aller simple" goes only one way. "Un aller-retour" is there and back.
Where would you hear "L'addition, s'il vous plaît"? | in a restaurant | at a train station | in a maths lesson | at the doctor's | "L'addition" is the bill at the end of a meal.
"Nous avons passé une semaine au bord de la mer." Where was the holiday? | at the seaside | in the mountains | in the countryside | in a city | "Au bord de la mer" means by the sea. The countryside is "la campagne".
"Le train part du quai numéro 4." What should you look for? | platform 4 | carriage 4 | seat 4 | train number 4 | "Le quai" is the platform. A carriage is "une voiture" and a seat is "une place".
"Le musée est fermé le lundi." When can you NOT visit? | on Mondays | on Sundays | in the morning | in January | "Fermé" means closed. "Le lundi" means every Monday.
"C'est combien ?" You say this to ask about… | the price | the time | the way | the weather | "Combien" is how much or how many.
# V Culture
In France, what is celebrated on 14 July? | la fête nationale | le Nouvel An | Noël | la rentrée | The national holiday remembers the storming of the Bastille in 1789.
"Bon appétit !" When do you say this? | before a meal | before a journey | at a birthday | when someone sneezes | For a journey it is "Bon voyage !", and for a sneeze "À tes souhaits !".
In which of these places is French an official language? | le Sénégal | le Brésil | l'Égypte | la Jamaïque | French is the official language of Senegal, in West Africa. Brazil uses Portuguese.
"Le petit déjeuner" is eaten… | in the morning | at midday | at four o'clock | in the evening | It is breakfast. "Le déjeuner" is lunch and "le dîner" is dinner in France.
# V Reading: short messages
Message: "Salut Léa ! On va à la piscine à 15 h. Tu viens ? N'oublie pas ta serviette !" // What must Léa bring? | a towel | a swimming costume | some money | a snack | "Une serviette" is a towel. "N'oublie pas" means do not forget.
Message: "Salut Léa ! On va à la piscine à 15 h. Tu viens ?" // What is the writer doing? | inviting Léa to go swimming | saying sorry to Léa | asking where the pool is | cancelling a plan | "Tu viens ?" means are you coming?
Sign: "Parc ouvert de 8 h à 20 h. Chiens en laisse. Vélos interdits." // What is allowed in the park? | walking a dog on a lead | riding a bike | visiting at 21 h | letting your dog run free | "En laisse" means on a lead. Bikes are "interdits", and the park shuts at 20 h.
Note: "Maman, je suis chez Hugo. Je rentre à 18 h pour le dîner. Bisous, Nina." // Where is Nina? | at Hugo's house | at home | at school | at a restaurant | "Chez" plus a name means at that person's house.
Note: "Maman, je suis chez Hugo. Je rentre à 18 h pour le dîner." // What happens at 18 h? | Nina comes home. | Nina goes to Hugo's. | Dinner finishes. | Hugo arrives. | "Rentrer" means to come home.
Advert: "Chat perdu ! Petit, noir, avec une patte blanche. Il s'appelle Minou. Tél. 06 00 00 00 00" // What does the cat look like? | black with one white paw | white with one black paw | black and white all over | black with a white tail | "Noir" is the main colour and "une patte blanche" is one white paw.
Email: "Je m'appelle Inès. J'habite dans un petit village à la montagne. Il n'y a pas de cinéma, mais j'adore la nature." // What does Inès say about her village? | There is no cinema, but she loves nature. | It is boring. | It is near the sea. | There is a small cinema. | "Il n'y a pas de" means there is no.
Menu: "Menu du jour : soupe de légumes, poisson avec du riz, tarte aux pommes. 14 €" // What is the main course? | fish with rice | vegetable soup | apple tart | chicken with rice | "Le poisson" is fish. The soup is the starter and the tart is the dessert.
Post: "Aujourd'hui, j'ai fait un gâteau pour l'anniversaire de mon grand-père. Il a 70 ans !" // Why did the writer make a cake? | It is their grandfather's birthday. | It is their own birthday. | It is for a school sale. | They were hungry. | "L'anniversaire" is the birthday, and "mon grand-père" is my grandfather.
Notice: "La bibliothèque est fermée pour travaux jusqu'au 3 mai." // What is true? | The library is closed until 3 May. | The library opens for work on 3 May only. | The library closes on 3 May. | The library is open all May. | "Jusqu'au" means until and "pour travaux" means for building work.
# V Connectives
"J'aime le foot ___ je n'aime pas le tennis." Which word fits? | mais | parce que | donc | ou | The two ideas contrast, so you need "mais" (but).
"Je suis content ___ c'est vendredi !" Which word fits? | parce que | mais | ou | puis | Friday is the reason, so you need "parce que" (because).
"D'abord, je me lève. ___, je prends mon petit déjeuner." Which word fits? | Ensuite | Pourquoi | Hier | Jamais | "D'abord… ensuite…" puts actions in order: first… then…
"Le soir, je lis ___ je regarde une série." Which word gives a choice? | ou | car | donc | où | "Ou" without an accent means or. "Où" with an accent means where.
# V Opinions
Which is the most positive opinion? | C'est génial ! | C'est pas mal. | C'est ennuyeux. | C'est nul. | "Génial" is great. "Pas mal" is only not bad, "ennuyeux" is boring and "nul" is rubbish.
"À mon avis, c'est trop cher." What does "à mon avis" mean? | in my opinion | on my own | in my town | to my surprise | Use it at the start of a sentence to give an opinion.
"Ce film est ennuyeux." What does this person think? | The film is boring. | The film is annoying people. | The film is funny. | The film is long. | "Ennuyeux" means boring. It comes from "s'ennuyer", to be bored.
# V False friends
"Je lis un livre." What is "un livre"? | a book | a liver | a pound of meat | a library | "Un livre" is a book. "Une livre", feminine, is a pound.
"La journée" means… | the day | the journey | the newspaper | the diary | "La journée" is the whole day. A journey is "un voyage".
"Je porte une veste." What are you wearing? | a jacket | a vest | a waistcoat | a shirt | "Une veste" is a jacket. A waistcoat is "un gilet".
"Je voudrais des chips." What will you get? | crisps | hot chips | chocolate pieces | sausages | "Les chips" are crisps. Hot chips are "des frites".
# G Present
"Je ___ (être) élève dans un collège." | suis | es | est | sont | Être: je suis, tu es, il est, nous sommes, vous êtes, ils sont.
"Nous ___ (avoir) un chien et deux chats." | avons | avez | ont | sommes | Avoir: j'ai, tu as, il a, nous avons, vous avez, ils ont.
"Ils ___ (jouer) au basket le mercredi." | jouent | joue | jouez | jouons | For "-er" verbs, "ils" takes "-ent". You do not hear the ending.
"Tu ___ (prendre) le bus ?" | prends | prend | prenez | prennes | Prendre: je prends, tu prends, il prend. The "tu" form ends in "-s".
"Je ___ (se lever) à sept heures." | me lève | se lève | te lèves | lève | With "je", the reflexive pronoun is "me".
"Vous ___ (être) anglais ?" | êtes | avez | es | sommes | "Vous êtes" is irregular. It has no "-ez" ending.
Which sentence asks a question correctly? | Est-ce que tu aimes le sport ? | Que tu aimes le sport ? | Aimes est-ce tu le sport ? | Tu est-ce que aimes le sport ? | Put "est-ce que" in front of a normal sentence to make a question.
# G Future
"Demain, je ___ (aller) visiter le musée." Complete the near future. | vais | va | irai à | allais | The near future is "aller" in the present plus an infinitive: je vais visiter.
"We are going to eat" in French is… | Nous allons manger. | Nous mangeons. | Nous avons mangé. | Nous allons mangé. | Use "aller" plus the infinitive "manger", never the past participle "mangé".
"Ce week-end, elles ___ faire du vélo." | vont | va | allez | sont | "Elles" takes "vont": elles vont faire.
# G Passé composé
"Hier, j'___ (regarder) un film." | ai regardé | ai regarder | suis regardé | regarde | Passé composé: avoir plus the past participle. "-er" verbs end in "-é".
"Nous ___ (manger) une pizza hier soir." | avons mangé | avons manger | mangeons | sommes mangé | "Nous avons" plus "mangé". "Hier soir" tells you it is in the past.
What is the past participle of "faire"? | fait | faisé | fais | faite de | "J'ai fait mes devoirs." It is irregular, so learn it by heart.
Which sentence is in the past? | J'ai visité Paris. | Je visite Paris. | Je vais visiter Paris. | Je voudrais visiter Paris. | "Ai" plus "visité" is the passé composé.
# G Articles
"Je bois ___ eau." | de l' | du | de la | des | "Eau" is feminine but starts with a vowel, so use "de l'".
"Je n'ai pas ___ frère." | de | un | du | le | After "pas", "un", "une" and "des" become "de".
"___ maison de mon ami est grande." | La | Le | Un | Les | "Maison" is feminine singular, so "la maison". "Grande" also shows it.
# G Adjective
"Mes sœurs sont ___ ." | petites | petite | petits | petit | "Sœurs" is feminine plural, so add "-es".
"___ mère est professeure." (my) | Ma | Mon | Mes | Moi | "Mère" is feminine, so "ma". The word agrees with the noun, not with the speaker.
"___ amie s'appelle Zoé." (my) | Mon | Ma | Mes | Me | "Amie" is feminine, but it starts with a vowel sound, so you use "mon".
# G Negative
Make it negative: "J'aime le café." | Je n'aime pas le café. | J'aime ne pas le café. | Je ne pas aime le café. | Je n'aime le pas café. | "Ne… pas" goes around the verb. "Ne" becomes "n'" before a vowel.
"Il ne mange rien." What does he eat? | nothing | everything | only a little | anything he likes | "Ne… rien" means nothing. "Ne… jamais" means never.
# G Preposition
"Je vais ___ cinéma." | au | à la | à le | du | "À" plus "le" always joins to make "au".
"J'habite ___ Dubaï, mais je suis né ___ France." | à / en | en / à | au / à | à / au | Use "à" for cities and "en" for feminine countries such as France.
"Le chat est ___ la table." The cat is hiding underneath. | sous | sur | devant | entre | "Sous" is under and "sur" is on. One letter changes everything.
`)
