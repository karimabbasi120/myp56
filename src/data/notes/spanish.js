import { section, p, list, formulas, table, watch, tip, brief, flow, tree } from './blocks'

export const SPANISH_NOTES = [
  section('The exam', [
    brief([
      'Four skills: listening, reading, speaking and writing.',
      'Use three tenses, opinions and reasons in everything you write.',
      'Watch for negatives and changes of mind.',
      'Match tú or usted to the person.',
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
    p('You sit the exam at one of three levels: emergent, capable or proficient. Topics link to the six global contexts, such as identity, the environment and technology.'),
    list('Quick wins in writing', [
      'Use at least three tenses: past, present and future (or conditional).',
      'Give opinions AND reasons: "Me encanta... porque...".',
      'Use connectives to build longer sentences.',
      'Match the register: tú for friends, usted for formal writing.',
      'Check adjective agreement and accents.',
    ]),
    tip('In reading and listening, watch out for negatives ("nunca", "ya no") and changes of mind ("pero ahora..."). The first thing mentioned is often not the answer.'),
  ]),

  section('Present and future', [
    brief([
      'Remove -ar, -er or -ir and add the ending.',
      'Learn ser, estar, ir and tener by heart.',
      'Near future: voy a comer. Simple future: comeré.',
      'Desde hace + present means "have been doing".',
    ]),
    tree('Which tense do I need?', 'When does it happen?', [
      ['Before now', ['Finished: preterite', 'Description or habit: imperfect', 'Have done: perfect']],
      ['Now', ['Present', 'Como']],
      ['Later', ['Going to: ir a + infinitive', 'Will: simple future']],
      ['Only if', ['Would: conditional']],
    ]),
    table(
      ['', '-ar (hablar)', '-er (comer)', '-ir (vivir)'],
      [
        ['yo', 'hablo', 'como', 'vivo'],
        ['tú', 'hablas', 'comes', 'vives'],
        ['él/ella/usted', 'habla', 'come', 'vive'],
        ['nosotros', 'hablamos', 'comemos', 'vivimos'],
        ['vosotros', 'habláis', 'coméis', 'vivís'],
        ['ellos/ustedes', 'hablan', 'comen', 'viven'],
      ],
    ),
    table(
      ['', 'ser', 'estar', 'ir', 'tener'],
      [
        ['yo', 'soy', 'estoy', 'voy', 'tengo'],
        ['tú', 'eres', 'estás', 'vas', 'tienes'],
        ['él/ella', 'es', 'está', 'va', 'tiene'],
        ['nosotros', 'somos', 'estamos', 'vamos', 'tenemos'],
        ['vosotros', 'sois', 'estáis', 'vais', 'tenéis'],
        ['ellos', 'son', 'están', 'van', 'tienen'],
      ],
    ),
    list('Stem-changing verbs (change in all forms except nosotros and vosotros)', [
      'e → ie: querer → quiero, pensar → pienso, preferir → prefiero.',
      'o → ue: poder → puedo, dormir → duermo, volver → vuelvo.',
      'e → i: pedir → pido, servir → sirvo.',
    ]),
    formulas([
      ['Near future: ir a + infinitive', 'Voy a viajar. (I am going to travel.)'],
      ['Simple future: infinitive + -é, -ás, -á, -emos, -éis, -án', 'Viajaré. (I will travel.)'],
    ]),
    p('Irregular future stems: tener → tendr-, hacer → har-, poder → podr-, salir → saldr-, decir → dir-, venir → vendr-, querer → querr-.'),
    p('Desde hace + present = "have been doing": Estudio español desde hace tres años.'),
  ]),

  section('Past tenses', [
    brief([
      'Preterite: one finished action.',
      'Imperfect: how things were, or used to be.',
      'Perfect: he comido, I have eaten.',
      'Fui means both "I went" and "I was".',
    ]),
    p('Spanish has two main past tenses: the preterite for completed actions and the imperfect for descriptions and habits. There is also the perfect tense.'),
    table(
      ['', '-ar (hablar)', '-er/-ir (comer)'],
      [
        ['yo', 'hablé', 'comí'],
        ['tú', 'hablaste', 'comiste'],
        ['él/ella', 'habló', 'comió'],
        ['nosotros', 'hablamos', 'comimos'],
        ['vosotros', 'hablasteis', 'comisteis'],
        ['ellos', 'hablaron', 'comieron'],
      ],
    ),
    list('Key irregular preterites', [
      'ser and ir (same forms): fui, fuiste, fue, fuimos, fuisteis, fueron.',
      'hacer: hice, hiciste, hizo... tener: tuve, tuviste, tuvo... estar: estuve...',
      'poder: pude... poner: puse... venir: vine... decir: dije...',
    ]),
    formulas([
      ['Imperfect -ar: -aba, -abas, -aba, -ábamos, -abais, -aban', 'jugaba'],
      ['Imperfect -er/-ir: -ía, -ías, -ía, -íamos, -íais, -ían', 'comía, vivía'],
      ['Perfect: haber (he, has, ha, hemos, habéis, han) + past participle', 'He visitado (I have visited)'],
    ]),
    p('Only three irregular imperfects: ser (era), ir (iba), ver (veía).'),
    table(
      ['Preterite', 'Imperfect'],
      [
        ['A single, completed action', 'Descriptions, feelings, weather'],
        ['Ayer fui al cine.', 'Hacía sol y estaba contento.'],
        ['Interrupting action', 'Ongoing background action'],
        ['', 'Habits: "Cuando era pequeño, jugaba al fútbol."'],
      ],
    ),
    flow('Both past tenses in one sentence', [
      ['Set the scene', 'Estaba viendo la tele (imperfect: it was going on)'],
      ['Something happens', 'cuando sonó el teléfono (preterite: it happened once).'],
    ]),
    tip('"Estaba viendo la tele cuando mi hermano llegó" uses both tenses in one sentence. Examiners like it.'),
  ]),

  section('Conditional and subjunctive', [
    brief([
      'Conditional means would: me gustaría, sería.',
      'Subjunctive: take the yo form and swap the vowel.',
      'Quiero que, es importante que and para que need the subjunctive.',
      'One correct subjunctive can lift your writing.',
    ]),
    tree('If sentences', 'Si...', [
      ['Likely', ['Si + present, future', 'Si llueve, me quedaré en casa']],
      ['Imagined', ['Si + imperfect subjunctive, conditional', 'Si fuera rico, viajaría']],
    ]),
    formulas([
      ['Conditional: infinitive (or irregular future stem) + -ía endings', 'Me gustaría, sería, tendría, podría'],
      ['Si + imperfect subjunctive, conditional', 'Si tuviera dinero, viajaría por el mundo.'],
      ['Si + present, future', 'Si hace sol, iré a la playa.'],
    ]),
    list('Useful conditional phrases', [
      'Me gustaría (I would like)',
      'Sería genial (it would be great)',
      'Deberíamos reciclar más (we should recycle more)',
      'Podríamos usar el transporte público (we could use public transport)',
    ]),
    p('Present subjunctive: take the yo form, remove the -o, then swap the vowel. -ar verbs take -e endings (hable); -er/-ir verbs take -a endings (coma, viva).'),
    list('Subjunctive triggers', [
      'Quiero que... (I want... to)',
      'Es importante que... / Es necesario que...',
      'Espero que... (I hope that)',
      'Cuando + future meaning: Cuando sea mayor... (when I am older)',
      'Para que... (so that)',
      'No creo que... (I do not think that)',
    ]),
    table(
      ['Infinitive', 'Subjunctive (yo)'],
      [
        ['ser', 'sea'],
        ['ir', 'vaya'],
        ['tener', 'tenga'],
        ['hacer', 'haga'],
        ['venir', 'venga'],
        ['estar', 'esté'],
      ],
    ),
    watch('"Creo que" takes the normal indicative. Only "no creo que" takes the subjunctive.'),
  ]),

  section('Pronouns, adjectives and more', [
    brief([
      'Ser: what something is. Estar: how or where it is.',
      'Por: cause or exchange. Para: purpose or destination.',
      'Me gusta + one thing. Me gustan + several.',
      'Adjectives agree with the noun.',
    ]),
    tree('Ser or estar?', 'To be', [
      ['Ser', ['Identity: soy estudiante', 'Origin: es de Perú', 'Personality: es amable', 'Time: son las dos']],
      ['Estar', ['Place: está en Madrid', 'Feelings: estoy triste', 'State: está abierto', 'Right now: estoy leyendo']],
    ]),
    list('Ser vs estar', [
      'Ser: permanent things like identity, nationality, personality, time. Soy alto. Es médico.',
      'Estar: location, temporary states, feelings. Estoy cansado. Madrid está en España.',
    ]),
    list('Por vs para', [
      'Por: cause, exchange, movement through, duration. Gracias por todo. Paseo por el parque.',
      'Para: purpose, destination, deadline, recipient. Estudio para aprobar. Es para ti.',
    ]),
    list('Gustar-type verbs', [
      'Me gusta + singular noun or verb; me gustan + plural noun.',
      'Me gusta el fútbol. Me gustan los deportes. Me gusta nadar.',
      'Same pattern: encantar, interesar, doler (me duele la cabeza).',
    ]),
    list('Adjectives and comparisons', [
      'Agree in gender and number: alto, alta, altos, altas.',
      'más... que (more than), menos... que (less than), tan... como (as... as).',
      'Irregular: bueno → mejor, malo → peor.',
    ]),
    table(
      ['Type', 'Pronouns', 'Example'],
      [
        ['Direct object', 'me, te, lo/la, nos, os, los/las', 'Lo veo. (I see him/it.)'],
        ['Indirect object', 'me, te, le, nos, os, les', 'Le doy un regalo.'],
        ['Reflexive', 'me, te, se, nos, os, se', 'Me levanto a las siete.'],
        ['Relative', 'que, quien, donde', 'La chica que vive aquí...'],
      ],
    ),
    p('Negatives: no... nunca (never), no... nada (nothing), no... nadie (nobody), ya no (no longer). "No como nunca carne."'),
  ]),

  section('Connectives and opinions', [
    brief([
      'Opinion + reason + contrast makes a strong sentence.',
      'Swap pero for sin embargo to sound more formal.',
      'Learn one opening and one ending for a formal letter.',
    ]),
    flow('Build a better sentence', [
      ['Opinion', 'En mi opinión, el deporte es importante'],
      ['Reason', 'porque es bueno para la salud;'],
      ['Contrast', 'sin embargo, no siempre tengo tiempo'],
      ['Result', 'así que entreno los fines de semana.'],
    ]),
    table(
      ['Use', 'Spanish'],
      [
        ['Giving opinions', 'en mi opinión, creo que, pienso que, me parece que, para mí'],
        ['Reasons', 'porque, ya que, puesto que, como'],
        ['Adding', 'también, además, asimismo'],
        ['Contrasting', 'pero, sin embargo, aunque, por un lado... por otro lado'],
        ['Results', 'así que, por eso, por lo tanto'],
        ['Time', 'primero, luego, después, más tarde, finalmente'],
        ['Concluding', 'en conclusión, para concluir, en resumen'],
      ],
    ),
    list('Opinion adjectives', [
      'Positive: genial, interesante, divertido, útil, emocionante, impresionante.',
      'Negative: aburrido, inútil, difícil, agotador, peligroso, horrible.',
    ]),
    list('Formal and informal', [
      'Formal letter: Estimado señor / Estimada señora: ... Atentamente,',
      'Informal: ¡Hola! / Querido Pablo: ... Un abrazo / Hasta pronto.',
    ]),
    tip('Build sentences with opinion + reason + contrast: "En mi opinión, las redes sociales son útiles porque podemos hablar con amigos, sin embargo pueden ser adictivas."'),
  ]),

  section('People and relationships', [
    brief([
      'Me llevo bien con... : I get on well with...',
      'Discuto con... : I argue with...',
      'Always say why: porque es testarudo.',
    ]),
    table(
      ['Spanish', 'English'],
      [
        ['llevarse bien / mal con', 'to get on well / badly with'],
        ['discutir con', 'to argue with'],
        ['el padrastro / la madrastra', 'stepfather / stepmother'],
        ['un(a) amigo/a íntimo/a', 'a close friend'],
        ['confiar en', 'to trust'],
        ['trabajador / perezoso', 'hard-working / lazy'],
        ['testarudo / egoísta', 'stubborn / selfish'],
        ['hablador / tímido', 'chatty / shy'],
        ['casarse', 'to get married'],
      ],
    ),
    p('Sample: "Me llevo bien con mi madre porque es paciente, pero discuto a menudo con mi hermano porque es testarudo."'),
  ]),

  section('School and work', [
    brief([
      'Mi asignatura preferida es... porque...',
      'En el futuro me gustaría ser...',
      'Hice unas prácticas en... gives you an easy past tense.',
    ]),
    table(
      ['Spanish', 'English'],
      [
        ['las notas', 'grades, marks'],
        ['repetir curso', 'to repeat a year'],
        ['el horario', 'timetable'],
        ['la asignatura', 'school subject'],
        ['los deberes', 'homework'],
        ['las prácticas laborales', 'work experience'],
        ['un trabajo / una profesión', 'a job / a profession'],
        ['ganar dinero', 'to earn money'],
        ['solicitar un puesto', 'to apply for a job'],
        ['la universidad', 'university'],
      ],
    ),
    p('Future plans: "El año que viene voy a seguir estudiando. En el futuro me gustaría ser médico porque quiero ayudar a la gente."'),
  ]),

  section('Health and lifestyle', [
    brief([
      'Me duele la cabeza: I have a headache.',
      'Hay que comer bien: one must eat well.',
      'Debería dormir más: I should sleep more.',
    ]),
    table(
      ['Spanish', 'English'],
      [
        ['me duele la cabeza', 'I have a headache'],
        ['mantenerse en forma', 'to keep fit'],
        ['una dieta equilibrada', 'a balanced diet'],
        ['fumar / el tabaco', 'to smoke / tobacco'],
        ['la comida basura', 'junk food'],
        ['dormir bien', 'to sleep well'],
        ['el estrés', 'stress'],
        ['ponerse enfermo', 'to get ill'],
      ],
    ),
    p('Sample: "Para llevar una vida sana, hay que seguir una dieta equilibrada y dormir ocho horas. Debería hacer más ejercicio."'),
  ]),

  section('Technology and media', [
    brief([
      'Paso demasiado tiempo con el móvil.',
      'Una ventaja es que... Una desventaja es que...',
      'Give one good side and one risk in every answer.',
    ]),
    table(
      ['Spanish', 'English'],
      [
        ['descargar / subir', 'to download / to upload'],
        ['las redes sociales', 'social networks'],
        ['el ciberacoso / el acoso escolar', 'cyberbullying / school bullying'],
        ['el móvil', 'mobile phone'],
        ['la pantalla', 'screen'],
        ['en línea', 'online'],
        ['las noticias falsas', 'fake news'],
        ['la privacidad', 'privacy'],
      ],
    ),
    p('Sample: "Las redes sociales nos permiten estar en contacto, pero hay riesgos como el ciberacoso."'),
  ]),

  section('Global issues and environment', [
    brief([
      'Es importante que protejamos el planeta.',
      'Deberíamos reciclar más: we should recycle more.',
      'Name a problem, a cause and a solution.',
    ]),
    tree('Talking about the environment', 'El medio ambiente', [
      ['Los problemas', ['el calentamiento global', 'la contaminación', 'la basura']],
      ['Las causas', ['los coches', 'las fábricas', 'el plástico']],
      ['Las soluciones', ['reciclar', 'usar el autobús', 'ahorrar agua']],
    ]),
    table(
      ['Spanish', 'English'],
      [
        ['el calentamiento global', 'global warming'],
        ['la contaminación', 'pollution'],
        ['reciclar', 'to recycle'],
        ['la basura / los residuos', 'rubbish / waste'],
        ['ahorrar energía / agua', 'to save energy / water'],
        ['las energías renovables', 'renewable energy'],
        ['la pobreza', 'poverty'],
        ['las personas sin hogar', 'homeless people'],
        ['el voluntariado', 'volunteering'],
      ],
    ),
    p('Sample: "Es importante que reciclemos más y que usemos el transporte público para proteger el planeta."'),
  ]),

  section('Travel and culture', [
    brief([
      'El año pasado fui a...',
      'Fue genial porque...',
      'El verano que viene me gustaría visitar...',
    ]),
    table(
      ['Spanish', 'English'],
      [
        ['un billete de ida y vuelta', 'a return ticket'],
        ['el alojamiento', 'accommodation'],
        ['un albergue juvenil', 'youth hostel'],
        ['el equipaje', 'luggage'],
        ['el vuelo fue cancelado / retrasado', 'the flight was cancelled / delayed'],
        ['una fiesta', 'a party, festival'],
        ['las costumbres', 'customs'],
        ['el Día de los Muertos', 'Day of the Dead (Mexico)'],
      ],
    ),
    p('Spanish is spoken in Spain and most of Latin America. Festivals like La Tomatina (Spain), San Fermín (Pamplona) and Día de los Muertos (Mexico) are useful examples for writing tasks.'),
  ]),

  section('False friends', [
    brief([
      'Some Spanish words look English but mean something else.',
      'Embarazada is pregnant. Una librería sells books.',
      'If a sentence sounds odd, suspect a false friend.',
    ]),
    table(
      ['Spanish', 'Means', 'Not'],
      [
        ['actualmente', 'currently', 'actually (en realidad)'],
        ['una librería', 'a bookshop', 'a library (una biblioteca)'],
        ['sensible', 'sensitive', 'sensible (sensato)'],
        ['embarazada', 'pregnant', 'embarrassed (avergonzado)'],
        ['asistir a', 'to attend', 'to assist (ayudar)'],
        ['el colegio', 'school', 'college/university'],
        ['éxito', 'success', 'exit (salida)'],
        ['constipado', 'having a cold', 'constipated'],
        ['realizar', 'to carry out', 'to realise (darse cuenta)'],
      ],
    ),
    watch('These are favourite traps in reading papers. If a word that looks English makes the sentence strange, check whether it is a false friend.'),
  ]),
]
