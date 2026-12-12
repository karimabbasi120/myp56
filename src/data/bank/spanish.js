import { bank } from './make'

const { q, list } = bank('spanish', 'es2')

/* ---------- V: Vocabulary in context ---------- */
// Identity and relationships
q('V', 'Relationships', '"Me llevo bien con mi hermana" means…',
  ['I get on well with my sister', 'I take my sister with me', 'I carry my sister', 'I argue with my sister'],
  '"Llevarse bien/mal con" means to get on well or badly with someone. To argue is "discutir" or "pelearse".')
q('V', 'Relationships', 'Which word means "stepmother"?',
  ['la madrastra', 'la madrina', 'la suegra', 'la abuela'],
  'La madrina is a godmother, la suegra a mother-in-law and la abuela a grandmother.')
q('V', 'Personality', 'Someone who is "terco" is…',
  ['stubborn', 'shy', 'funny', 'hard-working'],
  'Shy is "tímido", funny is "gracioso" and hard-working is "trabajador".')
q('V', 'Personality', 'Which adjective means "selfish"?',
  ['egoísta', 'generoso', 'perezoso', 'hablador'],
  'Generoso means generous, perezoso lazy and hablador chatty. Note that egoísta ends in -a for both genders.')
// School and work
q('V', 'School', '"Las notas" in a school context means…',
  ['grades or marks', 'musical notes only', 'notebooks', 'notices'],
  'A notebook is "un cuaderno". "Sacar buenas notas" means to get good grades.')
q('V', 'School', 'If a student "repite curso", they…',
  ['repeat a school year', 'repeat a lesson', 'change course', 'skip a year'],
  'This is common in the Spanish system if a student fails several subjects.')
q('V', 'School', '"El instituto" in Spain usually means…',
  ['secondary school', 'a research institute only', 'a university', 'a primary school'],
  'Secondary school in Spain is "el instituto" (IES). Primary school is "el colegio" or "la escuela".')
q('V', 'Work', 'Which phrase means "to look for a job"?',
  ['buscar trabajo', 'ganarse la vida', 'estar en paro', 'hacer prácticas'],
  'Ganarse la vida is to earn a living, estar en paro is to be unemployed and hacer prácticas is to do work experience.')
q('V', 'Work', '"El sueldo" means…',
  ['salary or wages', 'the floor', 'sleep', 'the ground'],
  'Do not confuse it with "el suelo" (the floor) or "el sueño" (sleep or dream).')
q('V', 'Work', '"Un trabajo a tiempo parcial" is…',
  ['a part-time job', 'a full-time job', 'a temporary contract', 'an unpaid job'],
  'A full-time job is "un trabajo a tiempo completo".')
// Health and lifestyle
q('V', 'Health', '"Estoy resfriado" means…',
  ['I have a cold', 'I am cold', 'I am refreshed', 'I am resting'],
  '"Tengo frío" means I am cold. "Estar resfriado" means to have a cold.')
q('V', 'Health', 'Which phrase means "to keep fit"?',
  ['mantenerse en forma', 'perder peso', 'hacerse daño', 'tener sueño'],
  'Perder peso is to lose weight, hacerse daño is to hurt yourself and tener sueño is to be sleepy.')
q('V', 'Health', '"Una dieta equilibrada" means…',
  ['a balanced diet', 'an equal portion', 'a strict diet', 'a fast-food meal'],
  'Healthy-living texts also use "la comida basura" (junk food) and "las grasas" (fats).')
q('V', 'Health', '"El tabaquismo" refers to…',
  ['smoking addiction', 'a tobacco shop', 'a type of drug', 'a lung disease'],
  'A tobacco shop is "un estanco" in Spain.')
// Technology and media
q('V', 'Technology', '"El ciberacoso" means…',
  ['cyberbullying', 'online shopping', 'a computer virus', 'online gaming'],
  '"Acoso" means harassment or bullying.')
q('V', 'Technology', 'Which word means "to download"?',
  ['descargar', 'cargar', 'subir', 'borrar'],
  'Subir means to upload, borrar means to delete and cargar means to charge or load.')
q('V', 'Technology', '"Las redes sociales" are…',
  ['social networks', 'social workers', 'social classes', 'fishing nets'],
  '"Red" means net or network.')
q('V', 'Media', '"Las noticias" means…',
  ['the news', 'notices', 'notes', 'novels'],
  '"Actualmente" means "currently", not "actually". "Actually" is "en realidad".')
// Environment and global issues
q('V', 'Environment', '"El calentamiento global" means…',
  ['global warming', 'central heating', 'a heatwave', 'the weather forecast'],
  'A heatwave is "una ola de calor" and the weather forecast is "el pronóstico del tiempo".')
q('V', 'Environment', '"Las especies en peligro de extinción" are…',
  ['endangered species', 'dangerous spices', 'extinct volcanoes', 'protected areas'],
  '"En peligro" means in danger.')
q('V', 'Environment', '"Los residuos" means…',
  ['waste', 'residents', 'resources', 'results'],
  'Recycling waste is "reciclar los residuos". Resources are "los recursos".')
q('V', 'Global issues', '"Las personas sin hogar" are…',
  ['homeless people', 'people without children', 'refugees', 'unemployed people'],
  '"Hogar" means home. Refugees are "los refugiados".')
q('V', 'Global issues', '"La pobreza" means…',
  ['poverty', 'poetry', 'power', 'population'],
  'Poetry is "la poesía", power is "el poder" and population is "la población".')
q('V', 'Global issues', '"Hacer voluntariado" means…',
  ['to do voluntary work', 'to vote', 'to want something', 'to fly'],
  'A volunteer is "un(a) voluntario/a".')
// Travel and culture
q('V', 'Travel', '"Un billete de ida y vuelta" is…',
  ['a return ticket', 'a one-way ticket', 'a roundabout', 'a delay'],
  'A one-way ticket is "un billete de ida". A delay is "un retraso".')
q('V', 'Travel', '"El alojamiento" means…',
  ['accommodation', 'the departure', 'the luggage', 'the arrival'],
  'Luggage is "el equipaje", departure is "la salida" and arrival is "la llegada".')
q('V', 'Culture', '"La sobremesa" refers to…',
  ['time spent chatting at the table after a meal', 'a cloth laid over the table before a meal', 'a sweet course served at the end of a meal', 'a short nap taken in the afternoon after lunch'],
  'This is a cultural tradition in Spain and Latin America with no direct English equivalent.')
// False friends and connectives
q('V', 'False friends', '"Embarazada" means…',
  ['pregnant', 'embarrassed', 'embraced', 'boarding a ship'],
  'A classic false friend. Embarrassed is "avergonzado/a" or "me da vergüenza".')
q('V', 'False friends', '"La librería" is…',
  ['a bookshop', 'a library', 'a laboratory', 'freedom'],
  'A library is "la biblioteca".')
q('V', 'False friends', '"Asistir a" means…',
  ['to attend', 'to assist', 'to resist', 'to insist'],
  'To help or assist is usually "ayudar". "Asistir a clase" means to attend class.')
q('V', 'False friends', '"Constipado" means…',
  ['having a cold', 'constipated', 'concentrated', 'confused'],
  'Constipated is "estreñido". "Estoy constipado" means "I have a cold".')
q('V', 'Connectives', 'Which connective means "however"?',
  ['sin embargo', 'por lo tanto', 'ya que', 'luego'],
  'Por lo tanto means therefore, ya que means since or because, and luego means then.')
q('V', 'Connectives', '"Aunque" means "although". When is it followed by the subjunctive?',
  ['When the idea is hypothetical or not yet certain', 'Never, because it always takes the indicative', 'Always, whatever the meaning of the sentence', 'Only when the main verb is in the future tense'],
  '"Aunque llueve" means "although it is raining" (fact). "Aunque llueva" means "even if it rains" (hypothetical).')
q('V', 'Connectives', 'Which phrase means "on the other hand"?',
  ['por otro lado', 'por ejemplo', 'además', 'en seguida'],
  'Por ejemplo means for example, además means moreover and en seguida means immediately.')
q('V', 'Opinions', 'Which phrase expresses an opinion in a formal way?',
  ['Desde mi punto de vista…', 'Mola mucho que…', 'Vale, creo que…', 'Qué guay que…'],
  'Phrases like "en mi opinión", "desde mi punto de vista" and "estoy convencido/a de que" raise the level of written responses.')
q('V', 'Opinions', '"Me da igual" means…',
  ['I don\'t mind', 'It gives me equality', 'I agree', 'I hate it'],
  'This is a useful way to express indifference.')

/* ---------- G: Grammar ---------- */
q('G', 'Ser and estar', 'Choose the correct verb: "Madrid ___ en el centro de España."',
  ['está', 'es', 'son', 'están'],
  'Estar is used for location, even permanent location. Ser is used for identity, origin, time and characteristics.')
q('G', 'Ser and estar', 'Which sentence means "He is bored"?',
  ['Está aburrido.', 'Es aburrido.', 'Tiene aburrido.', 'Hay aburrido.'],
  '"Estar aburrido" means to be bored (a state). "Ser aburrido" means to be boring (a characteristic).')
q('G', 'Present tense', 'Choose the correct form: "Nosotros ___ (vivir) en Dubái."',
  ['vivimos', 'vivemos', 'viven', 'vivís'],
  'Regular -ir verbs: vivo, vives, vive, vivimos, vivís, viven.')
q('G', 'Stem-changing verbs', 'Choose the correct form of "poder": "Yo no ___ ir."',
  ['puedo', 'podo', 'pudo', 'podemos'],
  'Poder is stem-changing (o → ue) in all forms except nosotros and vosotros: puedo, puedes, puede, podemos.')
q('G', 'Stem-changing verbs', 'Choose the correct form of "querer": "Ellos ___ viajar."',
  ['quieren', 'queren', 'quierimos', 'querren'],
  'Querer changes e → ie: quiero, quieres, quiere, queremos, queréis, quieren.')
q('G', 'Reflexive verbs', 'Choose the correct form: "Me ___ (levantar) a las siete."',
  ['levanto', 'levanta', 'levantas', 'levantamos'],
  'With "me", the verb is in the yo form: me levanto (I get up).')
q('G', 'Preterite', 'Choose the correct preterite form: "Ayer yo ___ (hablar) con mi profesor."',
  ['hablé', 'hablo', 'hablaba', 'hablaré'],
  'The preterite is used for completed actions at a specific time. Regular -ar endings: -é, -aste, -ó, -amos, -asteis, -aron.')
q('G', 'Preterite', 'Which is the preterite of "ir" for "ellos"?',
  ['fueron', 'iban', 'irán', 'van'],
  'Ir and ser share the same preterite forms: fui, fuiste, fue, fuimos, fuisteis, fueron.')
q('G', 'Preterite', 'Choose the correct form: "El año pasado ___ (hacer) un viaje a México."',
  ['hice', 'hací', 'hizo yo', 'hago'],
  'Hacer has an irregular preterite: hice, hiciste, hizo, hicimos, hicisteis, hicieron.')
q('G', 'Imperfect', 'Which tense describes what you used to do regularly in the past?',
  ['the imperfect', 'the preterite', 'the future', 'the conditional'],
  'Example: "Cuando era pequeño, jugaba al fútbol todos los días."')
q('G', 'Preterite vs imperfect', 'Which sentence uses the tenses correctly?',
  ['Leía un libro cuando sonó el teléfono.', 'Leí un libro cuando sonaba el teléfono una vez.', 'Leía un libro cuando sonaba de repente el teléfono.', 'Leí cuando sonó.'],
  'The imperfect sets the background (was reading) and the preterite shows the interrupting action (rang).')
q('G', 'Perfect tense', 'Choose the correct form: "Nunca ___ (estar) en Japón."',
  ['he estado', 'estuve', 'he estoy', 'estaba'],
  'The perfect tense is haber + past participle: he estado (I have been).')
q('G', 'Perfect tense', 'What is the past participle of "escribir"?',
  ['escrito', 'escribido', 'escribo', 'escribió'],
  'Other irregular participles: hacer → hecho, ver → visto, decir → dicho, poner → puesto, volver → vuelto.')
q('G', 'Future', 'Choose the correct future form: "Mañana ___ (tener) un examen."',
  ['tendré', 'teneré', 'tenga', 'tuve'],
  'Tener has an irregular future stem: tendr-. Others include hacer → har- and poder → podr-.')
q('G', 'Future', 'Which is the near future?',
  ['Voy a estudiar', 'Estudiaré', 'Estudiaría', 'He estudiado'],
  'Ir a + infinitive means "going to". "Estudiaré" is the simple future.')
q('G', 'Conditional', 'Choose the correct form: "Si tuviera dinero, ___ un coche."',
  ['compraría', 'compraré', 'compro', 'compré'],
  'Si + imperfect subjunctive is followed by the conditional: "If I had money, I would buy a car."')
q('G', 'Subjunctive', 'Which phrase must be followed by the subjunctive?',
  ['Espero que', 'Creo que', 'Es verdad que', 'Porque'],
  'Wishes, emotions, doubt and expressions like "es importante que" or "para que" trigger the subjunctive. "Creo que" takes the indicative.')
q('G', 'Subjunctive', 'Choose the correct form: "Quiero que tú ___ (venir) a la fiesta."',
  ['vengas', 'vienes', 'vendrás', 'venías'],
  'When one person wants another to do something, use the subjunctive: que tú vengas.')
q('G', 'Subjunctive', 'Choose the correct form: "Cuando ___ (ser) mayor, seré médico."',
  ['sea', 'soy', 'seré', 'era'],
  '"Cuando" referring to the future takes the subjunctive.')
q('G', 'Pronouns', 'Replace the noun: "Compro el libro." →',
  ['Lo compro.', 'Le compro.', 'Compro lo.', 'Él compro.'],
  'Direct object pronouns (lo, la, los, las) go before a conjugated verb.')
q('G', 'Pronouns', 'Replace the noun: "Escribo a mi abuela." →',
  ['Le escribo.', 'La escribo.', 'Escribo le.', 'Lo escribo.'],
  'Indirect objects (to someone) use le or les.')
q('G', 'Pronouns', 'Which is correct: "I am going to buy it (the shirt)"?',
  ['Voy a comprarla.', 'Voy a la comprar.', 'La voy comprar.', 'Voy comprarla a.'],
  'With an infinitive, the pronoun can attach to the end (comprarla) or go before the conjugated verb (la voy a comprar).')
q('G', 'Gustar', 'Which is correct: "I like the films"?',
  ['Me gustan las películas.', 'Me gusta las películas.', 'Yo gusto las películas.', 'Me gusto las películas.'],
  'With gustar, the verb agrees with the thing liked. Plural "películas" needs "gustan".')
q('G', 'Negatives', 'Which sentence means "I never eat meat"?',
  ['Nunca como carne.', 'No como carne.', 'Ya no como carne.', 'Nada como carne.'],
  'Nunca can go before the verb, or after it with "no": "No como carne nunca". "Ya no" means no longer.')
q('G', 'Adjectives', 'Which is correct?',
  ['unas casas blancas', 'unas blancas casa', 'unas casa blancas', 'unos casas blancos'],
  'Adjectives usually follow the noun and agree in gender and number.')
q('G', 'Adjectives', '"Un gran hombre" and "un hombre grande" mean…',
  ['a great man and a big man', 'the same thing', 'a big man and a great man', 'a tall man and an old man'],
  'Some adjectives change meaning with position. "Gran" before a noun means great, while "grande" after it means big.')
q('G', 'Comparatives', 'How do you say "better" in Spanish?',
  ['mejor', 'más bueno', 'mayor', 'bien'],
  'Irregular comparatives: bueno → mejor, malo → peor, grande → mayor (older), pequeño → menor (younger).')
q('G', 'Comparatives', 'Which means "as tall as"?',
  ['tan alto como', 'más alto que', 'tanto alto como', 'menos alto de'],
  'Tan + adjective + como compares equal qualities. Tanto/a/os/as + noun + como compares quantities.')
q('G', 'Por and para', 'Choose the correct word: "Este regalo es ___ ti."',
  ['para', 'por', 'de', 'en'],
  '"Para" shows the recipient, purpose or destination. "Por" shows cause, exchange, duration or movement through.')
q('G', 'Por and para', 'Choose the correct word: "Gracias ___ tu ayuda."',
  ['por', 'para', 'a', 'con'],
  'Gracias por: you are thanking someone because of something, so por shows the cause.')
q('G', 'Desde hace', '"Estudio español desde hace tres años" means…',
  ['I have been studying Spanish for three years', 'I studied Spanish three years ago', 'I will study Spanish for three years', 'I studied Spanish for three years'],
  'Desde hace + present tense describes something that started in the past and is still continuing.')
q('G', 'Infinitives', 'Which sentence uses "después de" correctly?',
  ['Después de comer, hago los deberes.', 'Después de como, hago los deberes.', 'Después comer, hago los deberes.', 'Después de comiendo, hago los deberes.'],
  'Prepositions in Spanish are followed by the infinitive, not the gerund.')
q('G', 'Relative pronouns', 'Choose the correct word: "La ciudad ___ nací es muy bonita."',
  ['donde', 'que', 'quien', 'cual'],
  '"Donde" (or "en la que") refers to places.')


/* ---------- Top-up ---------- */
q('V', 'Relationships', '"Llevarse bien con alguien" means…',
  ['to get on well with someone', 'to take someone somewhere', 'to argue with someone', 'to look like someone'],
  'Me llevo bien con mi madre. The opposite: me llevo mal con mi hermano.')
q('V', 'Personality', 'Which adjective means "hard-working"?',
  ['trabajador', 'perezoso', 'hablador', 'tímido'],
  'Perezoso = lazy, hablador = chatty, tímido = shy. Feminine: trabajadora.')
q('V', 'Technology', '"Descargar" means…',
  ['to download', 'to charge', 'to delete', 'to upload'],
  'Descargo música. Subir = to upload, borrar = to delete, cargar = to charge.')
q('V', 'Technology', '"Las redes sociales" are…',
  ['social networks', 'social workers', 'fishing nets', 'school timetables'],
  'Useful phrase: Las redes sociales pueden ser adictivas.')
q('V', 'Technology', '"El acoso escolar" means…',
  ['bullying at school', 'school uniform', 'school timetable', 'the school canteen'],
  'Ciberacoso = cyberbullying. A common writing topic.')
q('V', 'Health', '"Me duele la cabeza" means…',
  ['I have a headache', 'I am tired', 'I am hungry', 'I hurt my hand'],
  'Doler works like gustar: me duelen los pies (my feet hurt).')
q('V', 'Health', 'Which phrase means "to keep fit"?',
  ['mantenerse en forma', 'perder peso', 'ponerse enfermo', 'hacer la compra'],
  'Perder peso = to lose weight, ponerse enfermo = to get ill.')
q('V', 'Health', '"Una dieta equilibrada" is…',
  ['a balanced diet', 'a strict diet', 'a vegetarian diet', 'a fast food diet'],
  'Para llevar una vida sana, hay que seguir una dieta equilibrada.')
q('V', 'Travel', '"El alojamiento" means…',
  ['accommodation', 'the luggage', 'the airport', 'the timetable'],
  'Types: un hotel, un albergue juvenil (youth hostel), un camping.')
q('V', 'Travel', '"El equipaje" is…',
  ['luggage', 'equipment for sport', 'the crew', 'the passengers'],
  'El billete = ticket, el pasajero = passenger.')
q('V', 'Travel', '"El vuelo fue cancelado" means…',
  ['the flight was cancelled', 'the flight was delayed', 'the flight was full', 'the flight was cheap'],
  'Retrasado = delayed, cancelado = cancelled.')
q('V', 'Culture', '"Una fiesta" means…',
  ['a party or festival', 'a feast for a king', 'a school holiday only', 'a family dinner'],
  'Many Spanish towns have their own fiestas, like San Fermín in Pamplona.')
q('G', 'Present tense', 'Choose the correct form: "Nosotros ___ (ir) al cine."',
  ['vamos', 'vais', 'van', 'voy'],
  'Ir is irregular: voy, vas, va, vamos, vais, van.')
q('G', 'Future', 'Which sentence uses the near future?',
  ['Voy a viajar a México.', 'Viajaré a México.', 'Viajé a México.', 'Viajaba a México.'],
  'Near future = ir a + infinitive. Viajaré is the simple future.')
q('G', 'Preterite', 'Choose the correct preterite: "Ayer yo ___ (comer) paella."',
  ['comí', 'comía', 'como', 'comeré'],
  'Preterite -er verbs: comí, comiste, comió. Comía is the imperfect.')
q('G', 'Preterite', 'What is the preterite of "ser" and "ir" with "él"?',
  ['fue', 'era', 'iba', 'fui'],
  'Ser and ir share the same preterite forms: fui, fuiste, fue. Context tells you which verb it is.')
q('G', 'Conditional', 'Which is the conditional of "tener" with "yo"?',
  ['tendría', 'tendré', 'tenía', 'tengo'],
  'Conditional = future stem + -ía endings. Tener has the irregular stem tendr-.')
q('G', 'Conditional', '"Si tuviera dinero, ___ un coche."',
  ['compraría', 'compraré', 'compro', 'compré'],
  'Si + imperfect subjunctive, then conditional. A high-level structure for writing.')
q('G', 'Conditional', '"Me gustaría" means…',
  ['I would like', 'I liked', 'I will like', 'I like'],
  'Me gustaría visitar Argentina. Useful for future plans and wishes.')
q('G', 'Subjunctive', 'Choose the correct form: "Quiero que tú ___ (venir) conmigo."',
  ['vengas', 'vienes', 'vendrás', 'venir'],
  'Querer que + subjunctive. Present subjunctive of venir: venga, vengas, venga.')
q('G', 'Subjunctive', 'Which expression is followed by the subjunctive?',
  ['Es importante que', 'Creo que', 'Es verdad que', 'Sé que'],
  'Es importante que reciclemos. Expressions of certainty like "creo que" take the indicative.')
q('G', 'Imperfect', 'When is the imperfect usually used?',
  ['For descriptions and habits in the past', 'For single completed actions', 'For future plans', 'For giving orders'],
  'Cuando era pequeño, jugaba al fútbol cada día. Single finished actions use the preterite.')

export const SPANISH_BANK = list
