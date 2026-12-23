import { ask, sort, explore } from '../blocks'

const how = 'Say it out loud before you tap: '

export const FRENCH_ACTIVE = {
  'The exam': [
    [null, ask('You hear: "Avant, je prenais le bus, mais maintenant j\'y vais à pied." How do they travel?', 'On foot. "Avant" and the imperfect tell you the bus is in the past. "Mais maintenant" is the change of mind that the question is testing.')],
  ],
  'Present and future': [
    [null, explore('frenchVerbs', 'Build a verb')],
    [null, ask(how + 'We have been living in Dubai for five years.', '"Nous habitons à Dubaï depuis cinq ans." Use the present tense, because you still live there. The perfect tense would suggest it is over.')],
  ],
  'Past tenses': [
    ['Verbs with être', sort('Avoir or être?', ['avoir', 'être'], [
      ['elle ... partie', 1, 'Elle est partie. A movement verb.'],
      ['j\'... mangé', 0, 'J\'ai mangé.'],
      ['ils se ... levés', 1, 'Ils se sont levés. Reflexive verbs always take être.'],
      ['nous ... fini', 0, 'Nous avons fini.'],
      ['il ... monté les valises', 0, 'Il a monté les valises. With a direct object, monter takes avoir.'],
      ['tu ... né en mai', 1, 'Tu es né en mai.'],
    ])],
    ['Both past tenses in one sentence', sort('Passé composé or imperfect?', ['Passé composé', 'Imperfect'], [
      ['It was raining', 1, 'Il pleuvait. It sets the scene.'],
      ['The bus arrived at eight', 0, 'Le bus est arrivé à huit heures. One finished event.'],
      ['Every summer we used to swim', 1, 'Chaque été, nous nagions. A habit.'],
      ['Suddenly she laughed', 0, 'Soudain, elle a ri. "Soudain" is a clue.'],
      ['I was ten years old', 1, 'J\'avais dix ans. Age in the past takes the imperfect.'],
    ])],
  ],
  'Conditional and subjunctive': [
    ['If sentences', ask(how + 'If I had more time, I would learn Arabic.', '"Si j\'avais plus de temps, j\'apprendrais l\'arabe." Imperfect after si, conditional in the other half. Never put the conditional straight after si in this kind of sentence.')],
    ['Triggers for the subjunctive', sort('Indicative or subjunctive?', ['Indicative', 'Subjunctive'], [
      ['Je pense que...', 0, 'You see it as a fact: je pense que c\'est vrai.'],
      ['Il faut que...', 1, 'Il faut que tu viennes.'],
      ['Bien que...', 1, 'Bien qu\'il soit tard.'],
      ['Parce que...', 0, 'A plain reason: parce qu\'il est tard.'],
      ['Je veux que...', 1, 'Je veux que tu saches la vérité.'],
    ])],
  ],
  'Pronouns, adjectives and more': [
    [null, ask(how + 'I gave it to her. (it = le livre)', '"Je le lui ai donné." Le and la go before lui and leur, and both go before avoir.')],
    [null, sort('Before or after the noun?', ['Before', 'After'], [
      ['rouge', 1, 'une robe rouge. Colours go after.'],
      ['petit', 0, 'un petit village. Size goes before.'],
      ['intéressant', 1, 'un film intéressant.'],
      ['nouveau', 0, 'un nouveau téléphone. Age goes before.'],
      ['français', 1, 'la cuisine française. Nationalities go after.'],
    ])],
  ],
  'Connectives and opinions': [
    [null, ask('Join these to sound more fluent: J\'aime mon école. Les journées sont longues.', '"Bien que les journées soient longues, j\'aime mon école." Or, more simply: "J\'aime mon école, même si les journées sont longues." "Même si" does not need the subjunctive.')],
    [null, sort('Letter to a friend or to a headteacher?', ['Friend', 'Headteacher'], [
      ['Salut !', 0, 'Informal.'], ['Je vous serais reconnaissant(e) de...', 1, 'I would be grateful if you would...'], ['Tu fais quoi ce week-end ?', 0, 'Tu, and an informal question.'], ['Veuillez trouver ci-joint...', 1, 'Please find attached...'], ['À plus !', 0, 'See you!'],
    ])],
  ],
  'People and relationships': [
    [null, ask(how + 'I trust my sister because she never lies.', '"Je fais confiance à ma sœur parce qu\'elle ne ment jamais." Faire confiance needs à, and ne... jamais wraps around the verb.')],
    [null, ask('Stretch it: "Mon frère est gentil."', '"Mon frère est gentil, mais il peut être têtu. Hier, nous nous sommes disputés parce qu\'il avait pris mon portable." A contrast, a past event and a reason turn four words into evidence of three skills.')],
  ],
  'School and work': [
    [null, ask(how + 'Last year I did work experience in a hospital.', '"L\'année dernière, j\'ai fait un stage dans un hôpital." Use faire un stage and the passé composé, because it is finished.')],
    [null, ask('Give an opinion AND a reason: should homework be banned?', 'One answer: "À mon avis, on ne devrait pas supprimer les devoirs, car ils nous aident à réviser. Cependant, les profs pourraient en donner moins."')],
  ],
  'Health and lifestyle': [
    [null, ask(how + 'I used to eat junk food, but now I cook.', '"Avant, je mangeais de la malbouffe, mais maintenant je cuisine." The imperfect shows an old habit. The change of tense makes the contrast clear.')],
    [null, ask('Why is it "j\'ai mal à la tête" but "j\'ai mal au dos"?', 'À joins with the article. À + la stays the same for tête, which is feminine. À + le becomes au for dos, which is masculine. With a plural it is aux: j\'ai mal aux dents.')],
  ],
  'Technology and media': [
    [null, ask(how + 'You must not share your password.', '"Il ne faut pas partager son mot de passe." Il ne faut pas means "you must not". It does not mean "you do not have to", which is "on n\'est pas obligé de".')],
    [null, ask('Argue the other side: "Les réseaux sociaux sont dangereux."', '"C\'est vrai qu\'il y a des risques, mais ils permettent aussi de garder le contact avec sa famille à l\'étranger." Agree first, then turn it with mais.')],
  ],
  'Global issues and environment': [
    [null, ask(how + 'If everyone recycled, there would be less waste.', '"Si tout le monde recyclait, il y aurait moins de déchets." Imperfect after si, then il y a becomes il y aurait. Tout le monde takes a singular verb.')],
    [null, ask('Turn it into a stronger sentence: "La pollution est un problème."', '"La pollution est un problème de plus en plus grave, surtout dans les grandes villes où il y a trop de voitures." You added a comparison, a place and a cause.')],
  ],
  'Travel and culture': [
    [null, ask(how + 'The flight was cancelled, so we stayed at the airport.', '"Le vol a été annulé, donc nous sommes restés à l\'aéroport." Rester takes être and means to stay, not to rest.')],
    [null, ask('Put three tenses into a short answer about holidays.', '"D\'habitude, nous allons en Jordanie. L\'été dernier, nous sommes allés au Maroc et c\'était génial. L\'année prochaine, j\'aimerais visiter le Sénégal."')],
  ],
  'False friends': [
    [null, ask('What does this mean? "Actuellement, il assiste à une conférence, donc il ne peut pas rester."', '"At the moment he is attending a conference, so he cannot stay." Three traps in one sentence: actuellement, assister à and rester.')],
  ],
}

export const SPANISH_ACTIVE = {
  'The exam': [
    [null, ask('You hear: "Antes comía carne todos los días, pero ya no." Does the speaker eat meat?', 'No. "Antes" and the imperfect put it in the past, and "ya no" means "not any more". Short endings like this often hold the answer.')],
  ],
  'Present and future': [
    [null, explore('spanishVerbs', 'Build a verb')],
    [null, ask(how + 'We have been living in Dubai for five years.', '"Vivimos en Dubái desde hace cinco años." You can also say "Llevamos cinco años viviendo en Dubái". Spanish uses the present, because it is still true.')],
  ],
  'Past tenses': [
    ['Both past tenses in one sentence', sort('Preterite or imperfect?', ['Preterite', 'Imperfect'], [
      ['It was raining', 1, 'Llovía. It sets the scene.'],
      ['The bus arrived at eight', 0, 'El autobús llegó a las ocho. One finished event.'],
      ['Every summer we used to swim', 1, 'Cada verano nadábamos. A habit.'],
      ['Suddenly she laughed', 0, 'De repente se rio. "De repente" is a clue.'],
      ['I was ten years old', 1, 'Tenía diez años. Age in the past takes the imperfect.'],
    ])],
    ['Both past tenses in one sentence', ask('What is the difference? "Conocía a Ana" and "Conocí a Ana".', '"Conocía a Ana" means "I knew Ana". "Conocí a Ana" means "I met Ana", the moment it began. Some verbs change meaning in English because Spanish looks at the start of the action.')],
  ],
  'Conditional and subjunctive': [
    ['If sentences', ask(how + 'If I had more time, I would learn Arabic.', '"Si tuviera más tiempo, aprendería árabe." Imperfect subjunctive after si, conditional in the other half.')],
    ['Subjunctive triggers', sort('Indicative or subjunctive?', ['Indicative', 'Subjunctive'], [
      ['Creo que...', 0, 'You believe it is true: creo que es verdad.'],
      ['No creo que...', 1, 'Doubt: no creo que sea verdad.'],
      ['Quiero que...', 1, 'Quiero que vengas.'],
      ['Porque...', 0, 'A plain reason: porque es tarde.'],
      ['Para que...', 1, 'Para que todos puedan participar.'],
    ])],
  ],
  'Pronouns, adjectives and more': [
    ['Ser vs estar', sort('Ser or estar?', ['ser', 'estar'], [
      ['Mi madre ... médica', 0, 'es médica. A job is identity.'],
      ['Madrid ... en el centro de España', 1, 'está. Location, even when it never changes.'],
      ['La fiesta ... en mi casa', 0, 'es. The place of an EVENT takes ser.'],
      ['La sopa ... fría', 1, 'está. A state at this moment.'],
      ['... las tres de la tarde', 0, 'Son. Time takes ser.'],
    ])],
    ['Por vs para', sort('Por or para?', ['por', 'para'], [
      ['Gracias ... tu ayuda', 0, 'A reason or exchange.'],
      ['Este regalo es ... ti', 1, 'The person it is meant for.'],
      ['Caminamos ... la playa', 0, 'Movement along or through.'],
      ['Estudio ... ser ingeniera', 1, 'A goal: in order to.'],
      ['Los deberes son ... el lunes', 1, 'A deadline.'],
    ])],
    [null, ask(how + 'I gave it to her. (it = el libro)', '"Se lo di." You would expect "le lo", but le changes to se before lo, la, los or las.')],
  ],
  'Connectives and opinions': [
    [null, ask('Join these to sound more fluent: Me gusta mi colegio. Los días son largos.', '"Aunque los días son largos, me gusta mi colegio." Aunque takes the indicative here, because the long days are a fact.')],
    [null, sort('Letter to a friend or to a headteacher?', ['Friend', 'Headteacher'], [
      ['¡Hola! ¿Qué tal?', 0, 'Informal.'], ['Le agradecería que...', 1, 'I would be grateful if you would...'], ['Un abrazo', 0, 'A warm ending for people you know.'], ['Adjunto le envío...', 1, 'I am sending you, attached...'], ['¿Quieres venir?', 0, 'It uses tú.'],
    ])],
  ],
  'People and relationships': [
    [null, ask(how + 'I trust my sister because she never lies.', '"Confío en mi hermana porque nunca miente." Confiar takes en. If nunca comes before the verb, you do not need no.')],
    [null, ask('Stretch it: "Mi hermano es simpático."', '"Mi hermano es simpático, pero puede ser terco. Ayer discutimos porque había usado mi móvil." A contrast, a past event and a reason turn four words into evidence of three skills.')],
  ],
  'School and work': [
    [null, ask(how + 'Last year I did work experience in a hospital.', '"El año pasado hice prácticas en un hospital." Use hacer prácticas and the preterite, because it is finished.')],
    [null, ask('Give an opinion AND a reason: should homework be banned?', 'One answer: "En mi opinión, no se deberían prohibir los deberes, porque nos ayudan a repasar. Sin embargo, los profesores podrían mandar menos."')],
  ],
  'Health and lifestyle': [
    [null, ask(how + 'I used to eat junk food, but now I cook.', '"Antes comía comida basura, pero ahora cocino." The imperfect shows an old habit. The change of tense makes the contrast clear.')],
    [null, ask('Why is it "me duele la cabeza" but "me duelen los pies"?', 'Doler works like gustar. The body part is the subject, so one head takes duele and two feet take duelen. Say la or los, not mi or mis.')],
  ],
  'Technology and media': [
    [null, ask(how + 'You must not share your password.', '"No se debe compartir la contraseña." Se debe is a natural way to say what people in general should do. To a friend: "No compartas tu contraseña."')],
    [null, ask('Argue the other side: "Las redes sociales son peligrosas."', '"Es verdad que hay riesgos, pero también permiten mantener el contacto con la familia en el extranjero." Agree first, then turn it with pero.')],
  ],
  'Global issues and environment': [
    [null, ask(how + 'If everyone recycled, there would be less waste.', '"Si todo el mundo reciclara, habría menos basura." Imperfect subjunctive after si, then hay becomes habría. Todo el mundo takes a singular verb.')],
    [null, ask('Turn it into a stronger sentence: "La contaminación es un problema."', '"La contaminación es un problema cada vez más grave, sobre todo en las grandes ciudades, donde hay demasiados coches." You added a comparison, a place and a cause.')],
  ],
  'Travel and culture': [
    [null, ask(how + 'The flight was cancelled, so we stayed at the airport.', '"Cancelaron el vuelo, así que nos quedamos en el aeropuerto." Spanish often uses "they" where English uses "was". Quedarse means to stay.')],
    [null, ask('Put three tenses into a short answer about holidays.', '"Normalmente vamos a Jordania. El verano pasado fuimos a México y fue genial. El año que viene me gustaría visitar Perú."')],
  ],
  'False friends': [
    [null, ask('What does this mean? "Actualmente está embarazada, así que no puede asistir al concierto."', '"She is pregnant at the moment, so she cannot attend the concert." Actualmente is not "actually", embarazada is not "embarrassed", and asistir is not "to assist".')],
  ],
}
