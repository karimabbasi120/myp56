import { kit } from '../mockLangKit'

const { pick, short, trueFalse } = kit('spanish')

export default [
  {
    id: 'es-e-salud', subject: 'spanish', phase: 'emergent', context: 'Identities and relationships',
    video: {
      id: 'UroGSIOyUdI',
      title: '¿Qué es la salud?',
      channel: 'Happy Learning Español',
      info: 'Un vídeo educativo sobre la salud.',
      facts: [
        pick('Según el vídeo, la salud es un estado de bienestar…', ['físico, mental y social.', 'solo físico.', 'solo mental.', 'económico.']),
        short('Completa: «la salud es la ___».', 1, ['felicidad']),
        short('Nombra dos causas que influyen en la salud.', 2, ['1 mark each, up to 2: las características personales; el entorno; el estilo de vida; la atención sanitaria']),
        pick('Normalmente, si los padres son rubios y altos, los hijos son…', ['rubios y altos.', 'morenos y altos.', 'rubios y bajos.', 'morenos y bajos.']),
        short('¿Qué llevan las personas que tienen miopía?', 1, ['Gafas.']),
        short('Da dos ejemplos de problemas del entorno.', 2, ['1 mark each, up to 2: la falta de agua; la contaminación; la pobreza; una casa sucia']),
        ...trueFalse('En una casa sucia es más fácil estar enfermo.', true),
        short('Da dos hábitos saludables.', 2, ['1 mark each, up to 2: comer bien y sano; hacer ejercicio; lavarse las manos; lavarse los dientes']),
        short('¿Qué hay en un buen sistema de salud? Da un ejemplo.', 1, ['Hospitales OR campañas de vacunación.']),
        ...trueFalse('El vídeo dice que hay que tener miedo a los médicos.', false),
        pick('Si cuidamos nuestra salud, vamos a ser…', ['más felices.', 'más altos.', 'más ricos.', 'más rubios.']),
      ],
      analysis: [
        pick('¿Qué tipo de vídeo es?', ['un vídeo educativo', 'un anuncio', 'una noticia', 'una película']),
        pick('¿Para quién es este vídeo?', ['para niños y jóvenes', 'para médicos', 'para deportistas profesionales', 'para abuelos']),
        short('El vídeo empieza con «Hola, amigos». ¿Por qué?', 2, ['1 mark: para saludar / hablar directamente al público', '1 mark: el tono es simpático, no formal']),
        short('El vídeo dice «muy importante, importantísimo». ¿Por qué repite esta idea?', 2, ['1 mark: para insistir', '1 mark: para llamar la atención sobre el tema']),
        short('El vídeo hace preguntas, por ejemplo «¿No os parece?». ¿Por qué?', 2, ['1 mark: para hacer participar al público', '1 mark: para hacer pensar']),
        short('El vídeo presenta las cuatro causas una por una, con un título. ¿Por qué?', 2, ['1 mark: para organizar las ideas', '1 mark: es más fácil entender y recordar']),
        short('El vídeo usa el ejemplo de las gafas. ¿Por qué es un buen ejemplo?', 2, ['1 mark: es un ejemplo de la vida real, fácil de entender', '1 mark: es un poco divertido OR explica la herencia de los padres']),
        short('El vídeo dice que la salud es «un tesoro». Explica esta comparación.', 2, ['1 mark: un tesoro tiene mucho valor', '1 mark: hay que cuidar la salud']),
        pick('El tono del vídeo es…', ['alegre y positivo.', 'triste.', 'enfadado.', 'muy serio.']),
        short('¿Te gusta este vídeo para aprender sobre la salud? Justifica con dos detalles.', 3, ['1 mark: a clear opinion', '1 mark each, up to 2: relevant details, e.g. es claro; usa ejemplos; es divertido; habla de la mente y no solo del cuerpo']),
      ],
    },
    textA: {
      title: 'Texto A: Mi semana sana',
      info: 'Lucía escribe en el blog de su instituto.',
      body: `Mi reto: una semana sana

¡Hola! Me llamo Lucía, tengo trece años y vivo en Sevilla. Esta semana tenemos un reto en el instituto: ¡vivir una semana sana!

Lunes: Normalmente desayuno galletas, pero hoy he comido pan con tomate y un zumo de naranja. ¡Muy rico!

Martes: Voy al instituto en bici con mi amigo Pablo. Llego un poco cansada, pero contenta.

Miércoles: No miro el móvil después de las nueve de la noche. ¡Es muy difícil! Pero duermo mejor.

Jueves: Bebo mucha agua. ¡Y voy mucho al baño, ja, ja!

Viernes: Mi abuela me enseña a cocinar una ensalada con garbanzos. Ahora es mi comida favorita.

Sábado y domingo: Paseo por el parque con mi perro, Toby, y juego al baloncesto con mis primos.

Conclusión: no es fácil, pero me siento mejor. ¡Voy a continuar!`,
      questions: [
        pick('¿Dónde vive Lucía?', ['en Sevilla', 'en Madrid', 'en Valencia', 'en Bilbao']),
        short('¿Qué desayuna Lucía normalmente?', 1, ['Galletas.']),
        short('¿Qué desayuna el lunes? Da dos cosas.', 2, ['1 mark: pan con tomate', '1 mark: un zumo de naranja']),
        short('¿Cómo va al instituto el martes?', 1, ['En bici (con Pablo).']),
        ...trueFalse('Es fácil para Lucía no mirar el móvil por la noche.', false, '¡Es muy difícil!'),
        short('¿Qué aprende a cocinar con su abuela?', 1, ['Una ensalada con garbanzos.']),
        short('¿Qué hace Lucía el fin de semana? Da una actividad.', 1, ['Pasea por el parque con su perro OR juega al baloncesto con sus primos.']),
        pick('¿Cómo se siente Lucía al final?', ['mejor', 'triste', 'enferma', 'enfadada']),
        short('Da dos características de un diario o un blog en este texto.', 2, ['1 mark each, up to 2: los días de la semana; la primera persona (yo); habla de sus emociones; un saludo; un tono informal']),
      ],
    },
    textB: {
      title: 'Texto B: Semana de la Salud',
      info: 'Un cartel en un instituto español.',
      body: `INSTITUTO MIGUEL DE CERVANTES
SEMANA DE LA SALUD
Del 6 al 10 de marzo

¿Quieres estar en forma y sentirte bien? ¡Participa!

PROGRAMA
• Lunes: desayuno sano en el patio (fruta gratis para todos)
• Martes: charla con una enfermera, «Dormir bien para estudiar mejor»
• Miércoles: torneo de fútbol mixto
• Jueves: taller de cocina, «Bocadillos sanos y baratos» (2 €)
• Viernes: yoga para alumnos y profesores

IMPORTANTE
• Para el torneo, escribe tu nombre en la lista de la secretaría.
• Trae ropa cómoda y una botella de agua.
• El taller de cocina es solo para 20 alumnos.

¡Cuida tu cuerpo y tu mente!`,
      questions: [
        pick('¿Cuándo es la Semana de la Salud?', ['del 6 al 10 de marzo', 'del 6 al 10 de mayo', 'del 10 al 16 de marzo', 'en junio']),
        short('¿Qué hay gratis el lunes?', 1, ['Fruta.']),
        short('¿Quién da la charla del martes?', 1, ['Una enfermera.']),
        pick('¿Qué día es el torneo de fútbol?', ['el miércoles', 'el lunes', 'el jueves', 'el viernes']),
        ...trueFalse('El taller de cocina es gratis.', false, '2 €'),
        short('¿Dónde está la lista para el torneo?', 1, ['En la secretaría.']),
        short('¿Qué hay que traer? Da dos cosas.', 2, ['1 mark: ropa cómoda', '1 mark: una botella de agua']),
        short('¿Quién puede hacer yoga?', 1, ['Los alumnos y los profesores.']),
        short('Busca dos cosas que hacen el cartel fácil de leer.', 2, ['1 mark each, up to 2: los títulos en mayúsculas; las listas con puntos; los días de la semana; la fecha al principio; las frases cortas']),
      ],
    },
    compare: [
      short('El vídeo dice que comer bien y hacer ejercicio son hábitos saludables. Da un ejemplo de cada uno en el texto A.', 2, ['1 mark: comer bien: pan con tomate y zumo, OR ensalada con garbanzos', '1 mark: ejercicio: ir en bici, OR jugar al baloncesto, OR pasear']),
      short('El vídeo dice que la salud es física, mental y social. Da una actividad del texto B para cada parte.', 3, ['1 mark: física: el torneo de fútbol OR el yoga', '1 mark: mental: el yoga OR la charla sobre dormir bien', '1 mark: social: el desayuno en el patio OR el torneo']),
      short('El miércoles, Lucía (texto A) no mira el móvil por la noche. ¿Qué actividad del texto B le puede interesar? ¿Qué parte del vídeo habla de este tema?', 3, ['1 mark: la charla «Dormir bien para estudiar mejor»', '1 mark: el estilo de vida / los hábitos saludables', '1 mark: link: dormir bien es un buen hábito y Lucía duerme mejor sin el móvil']),
    ],
    writing: [
      { task: 'Escribe un correo a un amigo o a una amiga sobre tu semana sana.', must: ['lo que comes', 'el deporte que haces', 'cómo te sientes'] },
      { task: 'Escribe un artículo para la web de tu colegio sobre la Semana de la Salud.', must: ['las actividades', 'tu actividad favorita y por qué', 'un consejo para los alumnos'] },
    ],
  },

  {
    id: 'es-e-perros', subject: 'spanish', phase: 'emergent', context: 'Orientation in space and time',
    video: {
      id: 'rF5Wt8mI8UY',
      title: 'Cosas que no sabías de los perros',
      channel: 'Happy Learning Español',
      info: 'Un vídeo educativo con curiosidades sobre los perros.',
      facts: [
        pick('¿Qué parte del perro es única en el mundo?', ['el hocico', 'la oreja', 'la cola', 'el ojo']),
        short('¿Qué parte única tienen los seres humanos?', 1, ['Las huellas dactilares / las huellas de los dedos.']),
        pick('¿A quién ha ayudado esta información?', ['a la policía', 'a los médicos', 'a los profesores', 'a los futbolistas']),
        short('¿Cuál fue el primer ser vivo en el espacio? ¿Cómo se llamaba?', 2, ['1 mark: un perro / una perra', '1 mark: Laika']),
        ...trueFalse('Laika era una perra de la calle.', true),
        pick('¿Qué país mandó a Laika al espacio?', ['Rusia', 'China', 'Estados Unidos', 'España']),
        ...trueFalse('Laika volvió a casa después del viaje.', false),
        short('¿Qué hizo Rusia en el año 2008?', 1, ['Un monumento a Laika.']),
        pick('¿Desde cuándo viven los perros con las personas?', ['desde hace más de 9.000 años', 'desde hace 900 años', 'desde hace 90 años', 'desde 2008']),
        short('¿En qué país fue domesticado el perro por primera vez?', 1, ['En China.']),
        short('Nombra tres trabajos de los perros.', 3, ['1 mark each, up to 3: animal de compañía; perro de caza; pastor; atleta de carreras; rescatador']),
      ],
      analysis: [
        pick('¿Qué tipo de vídeo es?', ['un vídeo de curiosidades', 'un anuncio de comida para perros', 'una noticia', 'una película']),
        short('Muchas partes empiezan con «¿Sabías que…?». ¿Por qué?', 2, ['1 mark: para dar curiosidad', '1 mark: para presentar cada información nueva']),
        short('El vídeo dice «las huellas dactilares, sí, sí, las de los dedos». ¿Por qué?', 2, ['1 mark: para explicar una palabra difícil', '1 mark: el tono es simpático / divertido']),
        short('El vídeo dice «Es increíble, ¿no os parece?». ¿Qué efecto tiene?', 2, ['1 mark: habla directamente al público', '1 mark: muestra sorpresa / hace la información más interesante']),
        short('El vídeo dice «la pobre Laika» y «la valiente Laika». ¿Qué muestran estos adjetivos?', 3, ['1 mark: «pobre»: es triste porque murió', '1 mark: «valiente»: hay admiración', '1 mark: el vídeo quiere dar una emoción / presenta a Laika como una heroína']),
        short('¿Por qué el vídeo da fechas y números?', 2, ['1 mark: la información es exacta', '1 mark: el vídeo parece más serio / se aprende más']),
        short('El vídeo termina con «el perro es el amigo más fiel del hombre». ¿Por qué es un buen final?', 2, ['1 mark: es el mensaje principal / una frase famosa', '1 mark: es un final positivo']),
        pick('¿Cuál es el objetivo del vídeo?', ['enseñar cosas interesantes sobre los perros', 'vender perros', 'explicar cómo cuidar un perro', 'contar una historia inventada']),
        short('¿Qué curiosidad te parece la más interesante? ¿Por qué?', 3, ['1 mark: one fact from the video', '1 mark: a clear reason', '1 mark: an extra detail about this fact from the video']),
      ],
    },
    textA: {
      title: 'Texto A: Rocco, un héroe de cuatro patas',
      info: 'Un artículo de una revista para jóvenes.',
      body: `Rocco, un héroe de cuatro patas

Rocco es un pastor alemán de seis años. Vive en Granada con Marta, una bombera de 35 años. Rocco es un perro de rescate: busca a personas perdidas en la montaña o después de un accidente.

Su entrenamiento empezó cuando tenía solo tres meses. «Para Rocco, buscar personas es un juego. Cuando encuentra a alguien, recibe su pelota favorita», explica Marta.

Rocco trabaja con la nariz. Los perros tienen una nariz mucho mejor que las personas. Por eso, Rocco puede encontrar a alguien debajo de la nieve.

El año pasado, Rocco encontró a un chico de 14 años en Sierra Nevada. «Tenía mucho frío, pero estaba bien», recuerda Marta.

Pero Rocco no trabaja todo el día. Le gusta dormir en el sofá, jugar en el jardín y comer zanahorias. «En casa es un perro normal. ¡Y muy dormilón!»`,
      questions: [
        pick('¿Qué tipo de perro es Rocco?', ['un pastor alemán', 'un labrador', 'un caniche', 'un galgo']),
        short('¿Cuál es el trabajo de Marta?', 1, ['Es bombera.']),
        short('¿A quién busca Rocco? Da dos ejemplos.', 2, ['1 mark: personas perdidas en la montaña', '1 mark: personas después de un accidente']),
        ...trueFalse('Rocco empezó su entrenamiento cuando tenía seis años.', false, 'cuando tenía solo tres meses'),
        short('¿Qué recibe Rocco cuando encuentra a alguien?', 1, ['Su pelota favorita.']),
        short('¿Por qué puede encontrar a personas debajo de la nieve?', 1, ['Tiene una nariz muy buena.']),
        short('¿A quién encontró en Sierra Nevada?', 1, ['A un chico de 14 años.']),
        short('¿Qué le gusta hacer a Rocco en casa? Da dos cosas.', 2, ['1 mark each, up to 2: dormir en el sofá; jugar en el jardín; comer zanahorias']),
        pick('«Muy dormilón» significa que Rocco…', ['duerme mucho.', 'come mucho.', 'corre mucho.', 'tiene miedo.']),
      ],
    },
    textB: {
      title: 'Texto B: Protectora Huellas Felices',
      info: 'Un cartel de una protectora de animales.',
      body: `PROTECTORA HUELLAS FELICES
¡ADOPTA, NO COMPRES!

Tenemos 40 perros y 25 gatos que esperan una familia.

CONOCE A…
• Luna: perra, 2 años, muy cariñosa. Le encanta correr.
• Bruno: perro, 9 años, tranquilo. Ideal para un piso pequeño.
• Mía: gata, 1 año, juguetona. Le gustan los niños.

¿CÓMO ADOPTAR?
1. Visítanos de martes a sábado, de 10:00 a 14:00.
2. Habla con nuestros voluntarios.
3. Paga 80 € (con vacunas y chip).

¿NO PUEDES ADOPTAR?
¡Trabaja como voluntario! Puedes pasear a los perros los sábados si tienes más de 14 años.

Un animal no es un juguete. Es un amigo para toda la vida.`,
      questions: [
        pick('¿Cuántos perros hay en la protectora?', ['40', '25', '14', '80']),
        short('¿Cómo es Luna? Da dos detalles.', 2, ['1 mark each, up to 2: es una perra; tiene 2 años; es cariñosa; le encanta correr']),
        short('¿Qué animal es bueno para un piso pequeño?', 1, ['Bruno.']),
        short('¿Qué animal es bueno para una familia con niños?', 1, ['Mía.']),
        pick('¿Qué día está cerrada la protectora?', ['el lunes', 'el martes', 'el viernes', 'el sábado']),
        ...trueFalse('La adopción es gratis.', false, 'Paga 80 €'),
        short('¿Qué pueden hacer los voluntarios los sábados?', 1, ['Pasear a los perros.']),
        short('¿Cuántos años necesitas para ser voluntario?', 1, ['Más de 14 años.']),
        short('Explica la frase «Un animal no es un juguete».', 2, ['1 mark: un animal está vivo / tiene necesidades', '1 mark: es una responsabilidad para muchos años']),
      ],
    },
    compare: [
      short('El vídeo dice que hay perros rescatadores. ¿Cómo muestra el texto A este trabajo? Da dos detalles.', 2, ['1 mark each, up to 2: Rocco busca a personas perdidas; puede encontrar a alguien debajo de la nieve; encontró a un chico de 14 años']),
      short('El vídeo dice que el perro es «el amigo más fiel». ¿Qué frase del texto B tiene una idea similar? Explica.', 3, ['1 mark: «Es un amigo para toda la vida»', '1 mark: el perro y la persona son amigos', '1 mark: es una relación para muchos años']),
      short('Laika era una perra de la calle. Compara su vida con la vida que la protectora (texto B) quiere para sus perros.', 3, ['1 mark: Laika no tenía familia y murió en un experimento', '1 mark: la protectora busca una familia para cada perro', '1 mark: conclusion, e.g. ahora cuidamos mejor a los perros de la calle']),
    ],
    writing: [
      { task: 'Escribe un correo a un amigo o a una amiga sobre tu animal (real o imaginario).', must: ['cómo es', 'qué hace cada día', 'por qué es especial para ti'] },
      { task: 'Escribe un texto para la web de una protectora sobre un perro o un gato que busca familia.', must: ['su nombre, edad y carácter', 'lo que le gusta', 'la familia ideal para él'] },
    ],
  },

  {
    id: 'es-e-colegio', subject: 'spanish', phase: 'emergent', context: 'Identities and relationships',
    video: {
      id: 'pArCHs6Y0T0',
      title: 'El colegio',
      channel: 'Smile and Learn - Español',
      info: 'Un vídeo para aprender palabras del colegio.',
      facts: [
        pick('¿Qué lugar visitamos en el vídeo?', ['un colegio', 'un museo', 'una biblioteca', 'un hospital']),
        short('¿Quién enseña a los niños?', 1, ['La profesora.']),
        short('¿Qué podemos hacer con los libros? Da dos cosas.', 2, ['1 mark: leer', '1 mark: aprender (muchas cosas)']),
        pick('¿Qué es el pupitre?', ['la mesa de los alumnos', 'la silla de la profesora', 'un libro', 'una puerta']),
        short('¿Para qué sirve el ordenador? Da un ejemplo.', 1, ['Para consultar información OR para crear contenidos y trabajos.']),
        short('¿Qué podemos hacer con un lápiz? Da dos cosas.', 2, ['1 mark: escribir', '1 mark: dibujar']),
        short('¿Qué hay en el estuche? Da dos cosas.', 2, ['1 mark each, up to 2: la goma; el lápiz; el boli; el sacapuntas']),
        short('¿Para qué sirve la regla? Da un ejemplo.', 1, ['Para hacer líneas rectas OR para medir.']),
        ...trueFalse('El reloj dice que es la hora del recreo.', true),
        pick('Al final del vídeo hay…', ['preguntas para repasar.', 'una canción.', 'un partido.', 'un examen de matemáticas.']),
        ...trueFalse('Hay un segundo vídeo sobre el colegio.', true),
      ],
      analysis: [
        pick('¿Para quién es este vídeo?', ['para niños que aprenden palabras', 'para profesores de universidad', 'para padres que buscan un colegio', 'para turistas']),
        pick('¿Cuál es el objetivo del vídeo?', ['enseñar vocabulario', 'vender material escolar', 'contar una historia triste', 'dar las notas de un examen']),
        short('El vídeo empieza con «¿estáis preparados para conocer la escuela? ¡Allá vamos!». ¿Qué efecto tiene?', 2, ['1 mark: invita a los niños a participar', '1 mark: da energía / es alegre']),
        short('El vídeo repite cada palabra después de la explicación, por ejemplo «¡Pupitre!». ¿Por qué?', 2, ['1 mark: para recordar la palabra', '1 mark: para escuchar la pronunciación / aprender mejor']),
        short('Para cada objeto, el vídeo explica qué es o para qué sirve. ¿Por qué es útil?', 2, ['1 mark: entendemos la palabra', '1 mark: no es necesario traducir / aprendemos con la vida real']),
        short('Después de una pregunta, el vídeo espera antes de dar la respuesta. ¿Por qué?', 2, ['1 mark: para dar tiempo para pensar', '1 mark: es como un juego / los niños participan']),
        short('El vídeo tiene dos partes: primero las palabras, después las preguntas. ¿Por qué es una buena estructura?', 2, ['1 mark: primero aprendes', '1 mark: después repasas y compruebas lo que sabes']),
        short('Busca dos palabras o frases que muestran un tono alegre.', 2, ['1 mark each, up to 2: «¡Hola amigos!»; «¡Allá vamos!»; «¡Me encanta!»; «yuhu»; «¡Nos encanta…!»']),
        short('¿Por qué el vídeo termina con «¡No te pierdas el segundo vídeo!»?', 1, ['Para invitar a ver más / a seguir aprendiendo.']),
        short('¿Es un buen vídeo para aprender español? Justifica con dos detalles.', 3, ['1 mark: a clear opinion', '1 mark each, up to 2: relevant details, e.g. repite las palabras; es corto; hace preguntas; las imágenes ayudan']),
      ],
    },
    textA: {
      title: 'Texto A: Mi nuevo instituto',
      info: 'Un correo electrónico.',
      body: `Para: Emma
Asunto: ¡Mi primer día!

Hola, Emma:

¿Qué tal? Hoy ha sido mi primer día en mi nuevo instituto, en Valencia. ¡Estoy muy contento!

El instituto es muy grande. Tiene tres pisos, un patio con canastas de baloncesto y una biblioteca moderna. Somos veintidós alumnos en mi clase.

Las clases empiezan a las ocho y media y terminan a las tres. Es diferente de Inglaterra, porque aquí no hay comedor. Como en casa a las tres y media. ¡Es muy tarde para mí!

Mi asignatura favorita es Educación Física, porque el profesor, Andrés, es muy divertido. No me gustan mucho las Matemáticas, porque son difíciles en español.

En el recreo como un bocadillo con mi nuevo amigo, Diego. Él me ayuda mucho con el español.

Mañana vamos de excursión al museo. ¡Qué guay!

Un abrazo,
Oliver`,
      questions: [
        pick('¿En qué ciudad está el nuevo instituto de Oliver?', ['en Valencia', 'en Londres', 'en Madrid', 'en Sevilla']),
        short('¿Cómo es el instituto? Da dos detalles.', 2, ['1 mark each, up to 2: es grande; tiene tres pisos; hay un patio con canastas; hay una biblioteca moderna']),
        short('¿Cuántos alumnos hay en su clase?', 1, ['Veintidós.']),
        ...trueFalse('Oliver come en el comedor del instituto.', false, 'aquí no hay comedor'),
        short('¿Por qué le gusta Educación Física?', 1, ['El profesor es muy divertido.']),
        short('¿Por qué no le gustan las Matemáticas?', 1, ['Son difíciles en español.']),
        short('¿Cómo ayuda Diego a Oliver?', 1, ['Le ayuda con el español.']),
        pick('¿Qué va a hacer Oliver mañana?', ['ir a un museo', 'jugar al baloncesto', 'estudiar Matemáticas', 'volver a Inglaterra']),
        short('Da dos características de un correo en este texto.', 2, ['1 mark each, up to 2: el asunto; el saludo («Hola, Emma»); la despedida («Un abrazo»); la firma; el tono informal']),
      ],
    },
    textB: {
      title: 'Texto B: Lista de material',
      info: 'Una nota de un colegio para las familias.',
      body: `COLEGIO SAN ISIDRO
MATERIAL PARA 1.º DE ESO

Queridas familias:
Este es el material para el nuevo curso.

PARA TODAS LAS CLASES
• un estuche con dos lápices, una goma, un sacapuntas y dos bolis
• una regla de 30 cm
• una agenda (a la venta en el colegio por 6 €)

MATEMÁTICAS
• una calculadora y un cuaderno

EDUCACIÓN PLÁSTICA
• lápices de colores y tijeras

EDUCACIÓN FÍSICA
• zapatillas de deporte y la camiseta del colegio

IMPORTANTE
• Escriban el nombre del alumno en todo el material.
• No hay que comprar libros: son digitales.
• Cada alumno usa un ordenador del colegio.

Las clases empiezan el lunes 8 de septiembre. ¡Bienvenidos!`,
      questions: [
        pick('¿Para quién es esta nota?', ['para las familias', 'para los profesores', 'para una tienda', 'para los turistas']),
        short('¿Qué hay en el estuche? Da dos cosas.', 2, ['1 mark each, up to 2: dos lápices; una goma; un sacapuntas; dos bolis']),
        short('¿Dónde está a la venta la agenda? ¿Cuánto cuesta?', 2, ['1 mark: en el colegio', '1 mark: 6 €']),
        pick('¿Para qué asignatura son las tijeras?', ['Educación Plástica', 'Educación Física', 'Matemáticas', 'Lengua']),
        short('¿Qué ropa necesitan los alumnos para Educación Física? Da un ejemplo.', 1, ['Las zapatillas de deporte OR la camiseta del colegio.']),
        ...trueFalse('Las familias tienen que comprar los libros.', false, 'No hay que comprar libros'),
        short('¿Qué tienen que escribir las familias en el material?', 1, ['El nombre del alumno.']),
        short('¿Cuándo empiezan las clases?', 1, ['El lunes 8 de septiembre.']),
        short('¿Por qué la nota usa títulos y listas?', 1, ['Es más fácil encontrar la información.']),
      ],
    },
    compare: [
      short('Nombra tres objetos que están en el vídeo y también en el texto B.', 3, ['1 mark each, up to 3: el estuche; el lápiz / los lápices de colores; la goma; el sacapuntas; el boli; la regla; el ordenador; los libros']),
      short('En el vídeo usan el ordenador para buscar información. ¿Qué dice el texto B sobre los ordenadores y los libros?', 2, ['1 mark: cada alumno usa un ordenador del colegio', '1 mark: los libros son digitales']),
      short('En el vídeo, los niños están contentos con el recreo. ¿Por qué es el recreo importante para Oliver (texto A)? Explica.', 3, ['1 mark: come con su nuevo amigo, Diego', '1 mark: Diego le ayuda con el español', '1 mark: es nuevo, y en el recreo no está solo']),
    ],
    writing: [
      { task: 'Escribe un correo a un amigo o a una amiga sobre tu colegio.', must: ['cómo es el edificio', 'tus asignaturas y profesores', 'lo que haces en el recreo'] },
      { task: 'Un alumno nuevo llega a tu clase. Escribe una guía corta para él en el blog del colegio.', must: ['el material que necesita', 'los lugares importantes', 'un consejo para el primer día'] },
    ],
  },

  {
    id: 'es-e-deportes', subject: 'spanish', phase: 'emergent', context: 'Personal and cultural expression',
    video: {
      id: 'f5GbksdjOkk',
      title: 'Los deportes',
      channel: 'Smile and Learn - Español',
      info: 'Un vídeo para aprender los deportes con un álbum de cromos.',
      facts: [
        pick('El álbum de cromos es sobre…', ['deportes.', 'animales.', 'países.', 'comida.']),
        short('¿Con qué se juega al tenis?', 2, ['1 mark: una raqueta', '1 mark: una pelota']),
        short('¿Dónde se practica la natación?', 1, ['En una piscina.']),
        pick('En baloncesto solo se pueden usar…', ['las manos.', 'los pies.', 'la cabeza.', 'los brazos y los pies.']),
        short('En fútbol, ¿con qué partes del cuerpo se puede dar a la pelota?', 2, ['1 mark: con el pie', '1 mark: con la cabeza']),
        short('¿Quién gana en ciclismo?', 1, ['El primero que llega a la meta.']),
        short('¿Qué pruebas hay en atletismo? Da dos.', 2, ['1 mark each, up to 2: velocidad; saltos; lanzamientos']),
        ...trueFalse('El balón de rugby es ovalado.', true),
        short('¿Dónde se practica el esquí?', 1, ['En la nieve.']),
        short('¿Qué se necesita para el submarinismo? Da dos cosas.', 2, ['1 mark each, up to 2: gafas; aletas; una bombona de oxígeno']),
      ],
      analysis: [
        pick('¿Cuál es el objetivo del vídeo?', ['enseñar los nombres de los deportes', 'vender cromos', 'presentar a un deportista famoso', 'explicar una dieta']),
        short('El vídeo usa un álbum de cromos. ¿Por qué es una buena idea?', 3, ['1 mark: los niños conocen los cromos y les gustan', '1 mark: cada cromo presenta un deporte', '1 mark: es como un juego / no sabes cuál es el siguiente']),
        short('El vídeo pregunta «¿Me ayudáis a completarlo?». ¿Por qué?', 2, ['1 mark: habla directamente a los niños', '1 mark: para hacerlos participar']),
        short('Antes de decir el deporte, el vídeo dice «Y este cromo es de…» y espera un poco. ¿Por qué?', 2, ['1 mark: para crear sorpresa', '1 mark: los niños pueden decir la palabra antes']),
        short('El vídeo explica también algunas reglas. ¿Por qué?', 2, ['1 mark: para entender mejor cada deporte', '1 mark: para aprender más vocabulario']),
        short('Al final, el vídeo repite todos los deportes. ¿Para qué sirve esta parte?', 2, ['1 mark: para repasar', '1 mark: para recordar las palabras']),
        short('Busca dos palabras o frases alegres en el vídeo.', 2, ['1 mark each, up to 2: «¡Hola amigos!»; «más guay»; «¡Qué bien!»; «¡Cuántos deportes hemos aprendido hoy!»']),
        pick('El tono del vídeo es…', ['divertido.', 'triste.', 'formal.', 'enfadado.']),
        short('¿Qué deporte del vídeo quieres probar? Justifica con información del vídeo.', 3, ['1 mark: one sport from the video', '1 mark: one detail about it from the video', '1 mark: a personal reason']),
      ],
    },
    textA: {
      title: 'Texto A: Carla y el waterpolo',
      info: 'Una presentación en la web de un club.',
      body: `Me llamo Carla y soy deportista

¡Hola! Soy Carla, tengo catorce años y vivo en Barcelona, cerca del mar. Juego al waterpolo en el club de mi barrio desde los diez años.

El waterpolo es un poco como el balonmano, pero en la piscina. Hay siete jugadores en cada equipo. No puedes tocar el suelo de la piscina con los pies: ¡tienes que nadar todo el tiempo! Por eso es un deporte muy duro.

Entreno cuatro días a la semana, de seis a ocho de la tarde. Los sábados tenemos partido. Los domingos descanso y hago los deberes.

Lo que más me gusta es el equipo. Mis compañeras son mis mejores amigas. Cuando perdemos, estamos tristes juntas. Cuando ganamos, ¡comemos pizza!

Mi sueño es jugar en la selección española. Pero primero, ¡tengo que aprobar Matemáticas!`,
      questions: [
        pick('¿Dónde vive Carla?', ['en Barcelona', 'en Madrid', 'en Valencia', 'en Málaga']),
        short('¿Desde qué edad juega Carla al waterpolo?', 1, ['Desde los diez años.']),
        short('¿Cuántos jugadores hay en un equipo de waterpolo?', 1, ['Siete.']),
        ...trueFalse('En waterpolo puedes estar de pie en la piscina.', false, 'No puedes tocar el suelo de la piscina con los pies'),
        short('¿Cuántos días entrena Carla? ¿A qué hora?', 2, ['1 mark: cuatro días a la semana', '1 mark: de seis a ocho de la tarde']),
        short('¿Qué hace Carla los domingos?', 1, ['Descansa OR hace los deberes.']),
        short('¿Qué es lo que más le gusta?', 1, ['El equipo / sus compañeras.']),
        short('¿Qué hace el equipo cuando gana?', 1, ['Come pizza.']),
        short('¿Cuál es el sueño de Carla? ¿Qué tiene que hacer primero?', 2, ['1 mark: jugar en la selección española', '1 mark: aprobar Matemáticas']),
      ],
    },
    textB: {
      title: 'Texto B: Campus de verano',
      info: 'Un folleto de un polideportivo.',
      body: `POLIDEPORTIVO LA ALAMEDA
CAMPUS DE VERANO
Para jóvenes de 12 a 16 años

Del 1 al 26 de julio, de lunes a viernes, de 9:00 a 13:00

ELIGE TU DEPORTE
• Natación: para todos los niveles
• Baloncesto: con entrenadores del equipo de la ciudad
• Tenis: hay raquetas para todos
• Remo: en el puerto, solo si sabes nadar

PRECIOS
• Una semana: 40 €
• Todo el mes: 120 €
• Para el segundo hermano: 50 % de descuento

NO OLVIDES
crema solar, gorra, agua y almuerzo

Apúntate en la web o en la recepción.
¡Este verano, muévete!`,
      questions: [
        pick('¿Para quién es el campus?', ['para jóvenes de 12 a 16 años', 'para niños de 6 años', 'para adultos', 'para abuelos']),
        short('¿Qué días de la semana hay campus? ¿A qué hora termina?', 2, ['1 mark: de lunes a viernes', '1 mark: a las 13:00 / a la una']),
        short('¿Quiénes son los entrenadores de baloncesto?', 1, ['Los entrenadores del equipo de la ciudad.']),
        ...trueFalse('Para el tenis, tienes que traer una raqueta.', false, 'hay raquetas para todos'),
        short('¿Qué tienes que saber para hacer remo?', 1, ['Nadar.']),
        pick('¿Cuánto cuesta todo el mes?', ['120 €', '40 €', '50 €', '160 €']),
        short('¿Quién paga solo el 50 %?', 1, ['El segundo hermano.']),
        short('¿Qué tienes que llevar? Da dos cosas.', 2, ['1 mark each, up to 2: crema solar; gorra; agua; almuerzo']),
        short('La última frase es «¡Este verano, muévete!». ¿Qué efecto tiene?', 1, ['Anima a los jóvenes a participar / es corta y positiva.']),
      ],
    },
    compare: [
      short('¿Qué deportes del vídeo están también en el texto B? Nombra tres.', 3, ['1 mark each, up to 3: la natación; el baloncesto; el tenis; el remo']),
      short('El vídeo dice que en el remo vas en una embarcación. ¿Por qué el texto B pide saber nadar?', 2, ['1 mark: el remo es en el agua / en el puerto', '1 mark: es más seguro si caes al agua']),
      short('El deporte de Carla (texto A) no está en el vídeo. ¿A qué deporte del vídeo se parece? Justifica con dos detalles.', 3, ['1 mark: a sport from the video, e.g. la natación, el baloncesto, el fútbol', '1 mark each, up to 2: hay que nadar en una piscina; hay dos equipos; hay un balón; se usan las manos']),
    ],
    writing: [
      { task: 'Escribe un correo a un amigo o a una amiga sobre tu deporte favorito.', must: ['cómo se juega', 'cuándo y dónde lo practicas', 'por qué te gusta'] },
      { task: 'Has hecho un campus de verano. Escribe un artículo para la revista de tu colegio.', must: ['las actividades', 'lo que te ha gustado más', 'un consejo para otros alumnos'] },
    ],
  },
]
