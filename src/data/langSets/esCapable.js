import { kit } from '../mockLangKit'

const { pick, short, trueFalse } = kit('spanish')

export default [
  {
    id: 'es-c-futbol', subject: 'spanish', phase: 'capable', context: 'Fairness and development',
    video: {
      id: 'gLUSQNRsL2Q',
      title: 'Fútbol contra el ausentismo escolar',
      channel: 'Telemundo 44 Washington, D.C.',
      info: 'Un reportaje de una televisión en español de Estados Unidos, durante un partido entre dos escuelas primarias de Virginia: Crestwood y Lynbrook.',
      facts: [
        pick('¿Cómo va el partido al principio del reportaje?', ['Lynbrook gana uno a cero.', 'Crestwood gana uno a cero.', 'Empatan a cero.', 'Lynbrook gana dos a uno.']),
        short('Además de fútbol, ¿qué hay en el evento? Da dos cosas.', 2, ['1 mark each, up to 2: comida; música; los padres; la comunidad']),
        pick('¿Qué problema quieren combatir las escuelas?', ['el ausentismo crónico', 'el acoso escolar', 'la falta de profesores', 'la mala comida']),
        short('¿Qué es el ausentismo crónico?', 1, ['Faltar a más del 10 % de los días de clase.']),
        short('¿Qué porcentaje de alumnos tenía este problema en Crestwood? ¿Y en Lynbrook?', 2, ['1 mark: 10,5 %', '1 mark: casi 13 %']),
        short('¿Qué condición hay para jugar en el equipo?', 1, ['Venir a clase.']),
        ...trueFalse('Según los directores, el programa ha sido un éxito.', true),
        short('Un niño habla de sus estudios. ¿Por qué son importantes para él?', 1, ['Quizás no puede ser futbolista OR necesita estudios para conseguir un trabajo / ser doctor.']),
        short('Además de jugar, ¿qué aprenden los niños? Da dos cosas.', 2, ['1 mark each, up to 2: a comportarse; a socializar; a competir de forma sana']),
        pick('¿Con qué frecuencia entrenan?', ['cada semana', 'cada día', 'una vez al mes', 'solo en verano']),
        short('¿Qué esperan los directores para el final de este año?', 1, ['Tener menos del 10 % de ausentismo.']),
      ],
      analysis: [
        pick('¿Qué tipo de documento es?', ['un reportaje de noticias con conexión en directo', 'un anuncio', 'un documental histórico', 'una película']),
        short('Se dice que el partido «va más allá del deporte». Explica esta idea.', 2, ['1 mark: no es solo un juego', '1 mark: el objetivo es que los alumnos vengan a clase']),
        short('El periodista muestra el marcador y el ambiente antes de explicar el problema. ¿Por qué?', 2, ['1 mark: para crear emoción / interés', '1 mark: para mostrar lo positivo del programa']),
        short('El reportaje usa cifras del Departamento de Educación de Virginia. ¿Por qué?', 2, ['1 mark: es una fuente oficial, fiable', '1 mark: las cifras muestran que el problema es grave']),
        short('Una persona dice: «El fútbol es como parte de la cultura hispana». ¿Por qué es importante para entender el programa?', 3, ['1 mark: muchos alumnos de las escuelas son hispanos', '1 mark: usan algo que los niños ya aman para motivarlos', '1 mark: conecta la escuela con las familias y la comunidad']),
        short('El reportaje incluye la voz de los niños. ¿Qué efecto tiene?', 2, ['1 mark: es más auténtico y emotivo', '1 mark: demuestra que los niños han entendido el mensaje del programa']),
        short('Explica la frase «regateando el balón, construyendo un futuro».', 2, ['1 mark: mezcla el deporte y la educación', '1 mark: jugar hoy los ayuda a estudiar y a tener oportunidades mañana']),
        pick('¿Quién es el público principal?', ['la comunidad hispana de la región', 'los futbolistas profesionales', 'los turistas', 'los niños de España']),
        short('¿El reportaje presenta el programa de forma positiva? Justifica con dos elementos.', 3, ['1 mark: sí', '1 mark each, up to 2: «todo un éxito»; «importantísimo»; el ambiente de fiesta; los resultados mejores; las opiniones de los niños']),
      ],
    },
    textA: {
      title: 'Texto A: El patio que cambió un colegio',
      info: 'Un artículo de un periódico local.',
      body: `El patio que cambió un colegio

Hasta hace dos años, el patio del colegio Río Ebro, en Zaragoza, era un gran campo de fútbol. Los alumnos que jugaban ocupaban casi todo el espacio, y los demás, sobre todo las chicas y los más pequeños, se quedaban en las esquinas.

«Un día pregunté a mis alumnos qué les gustaría hacer en el recreo. Muchos me dijeron: "Nada, porque no hay sitio"», cuenta Elena Ruiz, la directora.

El colegio decidió transformar el patio con la ayuda de los alumnos y de sus familias. Ahora hay un campo de fútbol más pequeño, un huerto, mesas de ajedrez, un rincón tranquilo para leer y un circuito para saltar y correr. Además, el fútbol tiene un horario, para que todos los cursos puedan jugar, y los viernes son el día de los juegos tradicionales.

Al principio, algunos alumnos protestaron. «Pensé que era injusto», reconoce Adrián, de 11 años. «Pero ahora juego al ajedrez con mi hermana y también me gusta».

Según la directora, los conflictos en el recreo han bajado a la mitad.`,
      questions: [
        short('¿Cómo era el patio antes?', 1, ['Un gran campo de fútbol.']),
        short('¿Quiénes se quedaban en las esquinas?', 1, ['Las chicas y los más pequeños (accept either).']),
        short('¿Por qué muchos alumnos no hacían nada en el recreo?', 1, ['Porque no había sitio.']),
        short('¿Quiénes ayudaron a cambiar el patio?', 1, ['Los alumnos y sus familias.']),
        short('Nombra dos espacios nuevos del patio.', 2, ['1 mark each, up to 2: un huerto; mesas de ajedrez; un rincón para leer; un circuito']),
        short('¿Por qué el fútbol tiene ahora un horario?', 1, ['Para que todos los cursos puedan jugar.']),
        ...trueFalse('A Adrián le gustó el cambio desde el principio.', false, 'Pensé que era injusto'),
        short('¿Qué resultado positivo menciona la directora?', 1, ['Hay la mitad de conflictos en el recreo.']),
        short('El artículo compara el «antes» y el «ahora». ¿Qué efecto tiene?', 2, ['1 mark: el cambio se ve claramente', '1 mark: convence al lector de que el proyecto funciona']),
      ],
    },
    textB: {
      title: 'Texto B: Foro joven',
      info: 'Una conversación en internet.',
      body: `FORO JOVEN
¿Es buena idea dar premios a los alumnos que no faltan a clase?

Marta_14
Yo creo que sí. En mi instituto, la clase con menos faltas gana una excursión al final del trimestre. Todos nos animamos para venir. ¡El año pasado fuimos a un parque de aventuras!

Javi.gamer
No estoy de acuerdo. A veces faltas porque estás enfermo o porque tienes un problema en casa. No es justo perder la excursión por eso. Además, deberíamos venir para aprender, no por un premio.

Sofía_R
Depende. Los premios pueden ayudar al principio, pero lo más importante es que las clases sean interesantes. Si te aburres, ningún premio funciona.

Lucas2010
¿Y si el premio es una actividad, como deporte o música? Así aprendes y te diviertes. ¿Qué opináis?`,
      questions: [
        short('¿Qué clase gana la excursión en el instituto de Marta?', 1, ['La clase con menos faltas.']),
        short('¿Adónde fue la clase de Marta el año pasado?', 1, ['A un parque de aventuras.']),
        short('Javi da dos razones contra los premios. ¿Cuáles?', 2, ['1 mark: no es justo si faltas por enfermedad o por un problema', '1 mark: hay que venir para aprender, no por un premio']),
        ...trueFalse('Sofía está totalmente en contra de los premios.', false, 'Los premios pueden ayudar al principio'),
        short('Según Sofía, ¿qué es lo más importante?', 1, ['Que las clases sean interesantes.']),
        short('¿Qué tipo de premio propone Lucas?', 1, ['Una actividad, como deporte o música.']),
        pick('¿Quién está más a favor de los premios?', ['Marta', 'Javi', 'Sofía', 'nadie']),
        short('Busca dos características de un foro en este texto.', 2, ['1 mark each, up to 2: una pregunta como tema; nombres de usuario; mensajes cortos; opiniones en primera persona; tono informal']),
        short('¿Por qué Lucas termina con una pregunta?', 1, ['Para continuar la conversación / invitar a responder.']),
      ],
    },
    compare: [
      short('¿Qué persona del foro (texto B) estaría más de acuerdo con el programa del vídeo? Justifica.', 2, ['1 mark: Lucas (accept Marta with a good reason)', '1 mark: propone actividades como el deporte como premio, igual que el fútbol en el vídeo']),
      short('Javi (texto B) dice que perder un premio puede ser injusto. ¿Puede pasar esto con el programa del vídeo? Explica.', 3, ['1 mark: en el vídeo hay que venir a clase para jugar', '1 mark: un niño enfermo o con problemas en casa podría no jugar', '1 mark: a justified opinion']),
      short('Compara el papel del fútbol en el vídeo y en el texto A.', 3, ['1 mark: en el vídeo, el fútbol une y motiva a los alumnos', '1 mark: en el texto A, el fútbol ocupaba todo el patio y dejaba fuera a otros', '1 mark: punto en común: las dos escuelas buscan el bienestar de todos los alumnos']),
    ],
    writing: [
      { task: 'Tu colegio quiere reducir las faltas de los alumnos. Escribe un artículo para la revista escolar.', must: ['por qué algunos alumnos faltan a clase', 'al menos dos propuestas', 'por qué pueden funcionar'] },
      { task: 'Escribe un mensaje en el foro: «¿Es buena idea dar premios a los alumnos que no faltan a clase?»', must: ['tu opinión', 'un ejemplo personal', 'una respuesta a otra persona del foro'] },
    ],
  },

  {
    id: 'es-c-raices', subject: 'spanish', phase: 'capable', context: 'Identities and relationships',
    video: {
      id: 'NALdJP3d48g', start: 4,
      title: 'Un libro conecta a los jóvenes con sus raíces',
      channel: 'Noticias Telemundo',
      info: 'Una entrevista en la televisión en español de Estados Unidos con las dos autoras de un libro sobre Venezuela.',
      facts: [
        pick('El libro se llama «¡Qué chévere es ser…»', ['venezolano!»', 'estudiante!»', 'periodista!»', 'americano!»']),
        short('El libro convierte tres cosas en una aventura. Da dos.', 2, ['1 mark each, up to 2: la historia; los sabores; las tradiciones']),
        short('¿Qué quieren transmitir las autoras a sus hijos?', 1, ['Sus valores OR su cultura.']),
        short('Según la autora, ¿qué es lo primero que debe conocer un niño venezolano?', 1, ['La comida.']),
        short('¿Qué más hay en el libro? Da dos ejemplos.', 2, ['1 mark each, up to 2: la belleza natural; el patrimonio cultural; un glosario de palabras; los símbolos patrios; los animales; las canciones']),
        ...trueFalse('Las autoras también aprendieron cosas haciendo el libro.', true),
        pick('¿Cuánto tiempo necesitaron para crear el libro?', ['seis meses', 'seis semanas', 'un año', 'seis años']),
        short('¿Qué fue lo más difícil? ¿Cuántas páginas tiene el libro?', 2, ['1 mark: elegir el material / comprimir todo un país', '1 mark: 100 páginas']),
        short('¿Dónde trabajaban las autoras en Venezuela?', 1, ['En un periódico.']),
        short('¿Quiénes fueron los primeros en probar el libro?', 1, ['Sus propios hijos.']),
        pick('¿Qué animal mencionan al final?', ['la nutria', 'el tigre', 'el loro', 'el caballo']),
      ],
      analysis: [
        pick('¿Qué tipo de documento es?', ['una entrevista en un programa de noticias', 'un anuncio de una librería', 'un documental de viajes', 'un debate político']),
        short('La presentación dice: «hay muchas formas de conocer un país, pero pocas tan divertidas como esta». ¿Qué efecto tiene?', 2, ['1 mark: despierta el interés del público', '1 mark: presenta el libro de forma muy positiva desde el principio']),
        short('Durante la entrevista se usan palabras como «pequeñín» y «qué libro tan bonito». ¿Qué tono crean?', 2, ['1 mark: un tono cariñoso / cercano', '1 mark: es una entrevista amable, no crítica']),
        short('¿Por qué el libro es importante para las familias venezolanas que viven en Estados Unidos?', 3, ['1 mark: muchos niños no conocen el país', '1 mark: las familias no quieren perder su identidad', '1 mark: los niños se sienten orgullosos de ser venezolanos']),
        short('Explica la dificultad de «comprimir todo lo que tiene un país en 100 páginas».', 2, ['1 mark: un país tiene demasiada cultura, historia y naturaleza', '1 mark: hay que elegir y dejar cosas fuera']),
        short('Las autoras dicen que en Estados Unidos no trabajaron en sus profesiones hasta hacer este libro. ¿Qué muestra este dato?', 3, ['1 mark: emigrar puede significar perder tu profesión', '1 mark: el libro les permite volver a escribir y a diseñar', '1 mark: añade una historia personal y emotiva']),
        short('Al final, enseñan algunas páginas del libro. ¿Por qué?', 2, ['1 mark: el público puede ver ejemplos concretos', '1 mark: da ganas de leer el libro / comprarlo']),
        short('¿La entrevista es objetiva? Justifica con un detalle.', 2, ['1 mark: no mucho, es muy favorable al libro', '1 mark: e.g. «qué libro tan bonito»; no hay preguntas críticas']),
        pick('¿Cuál es el mensaje principal de las autoras?', ['Es importante conservar las raíces.', 'Es mejor no emigrar.', 'Los niños leen poco.', 'Venezuela está muy lejos.']),
      ],
    },
    textA: {
      title: 'Texto A: Entre dos países',
      info: 'Una entrada del blog de una adolescente.',
      body: `Entre dos países
por Valentina, 15 años

Nací en Medellín, en Colombia, pero vivo en Madrid desde los seis años. Cuando me preguntan «¿De dónde eres?», nunca sé qué responder.

En casa, todo es colombiano. Mi madre escucha vallenato mientras cocina, los domingos desayunamos arepas y mi abuela me llama cada día por videollamada. Se ríe de mí porque digo «vale» y «guay», como una madrileña.

En el instituto, mis amigos vienen de muchos lugares: Rumanía, Marruecos, Ecuador, China… y también de Madrid, claro. Hablamos de todo, pero casi nunca de nuestras familias ni de nuestras raíces. Es como si dejáramos esa parte en la puerta.

El verano pasado volví a Medellín por primera vez en nueve años. Pensaba que me sentiría como en casa, pero mis primos me decían que hablaba «como una española». Allí era la española; aquí soy la colombiana.

Ahora pienso de otra manera. No tengo que elegir. Tengo dos países, dos acentos y el doble de comida rica.

¿Y tú? ¿Te sientes de más de un lugar?`,
      questions: [
        short('¿Dónde nació Valentina? ¿Desde cuándo vive en Madrid?', 2, ['1 mark: en Medellín (Colombia)', '1 mark: desde los seis años']),
        short('Da dos ejemplos de la cultura colombiana en casa de Valentina.', 2, ['1 mark each, up to 2: la música (vallenato); las arepas; las llamadas con su abuela']),
        short('¿Por qué se ríe de ella su abuela?', 1, ['Dice «vale» y «guay», como una madrileña.']),
        short('Explica la frase «Es como si dejáramos esa parte en la puerta».', 2, ['1 mark: en el instituto no hablan de sus orígenes', '1 mark: parece que esconden una parte de su identidad']),
        ...trueFalse('En Medellín, Valentina se sintió colombiana.', false, 'Allí era la española'),
        short('¿Cómo cambia la opinión de Valentina al final?', 2, ['1 mark: ya no siente que tiene que elegir', '1 mark: tener dos países es algo positivo']),
        short('¿Por qué termina con preguntas?', 1, ['Para hablar con los lectores / hacerlos participar.']),
      ],
    },
    textB: {
      title: 'Texto B: Club de lectura «Mis raíces»',
      info: 'Una página de una biblioteca.',
      body: `BIBLIOTECA MUNICIPAL
CLUB DE LECTURA «MIS RAÍCES»
Para jóvenes de 12 a 17 años

¿Tu familia viene de otro país? ¿Te interesan otras culturas? ¡Este club es para ti!

CÓMO FUNCIONA
• Nos vemos el primer y el tercer jueves de cada mes, de 17:30 a 19:00.
• Cada mes leemos un libro de un país diferente: Perú, Marruecos, Filipinas, Senegal…
• Cuando terminamos un libro, alguien del grupo cocina un plato típico de ese país.
• En junio escribimos juntos un libro con las historias de nuestras familias.

QUÉ DICEN LOS PARTICIPANTES
«Por fin hablo de mi abuelo y de Ecuador sin vergüenza.» Daniel, 14 años
«He descubierto que mi mejor amiga y yo tenemos historias parecidas.» Amina, 16 años

Inscripción gratuita en la biblioteca. ¡Solo hay 15 plazas!`,
      questions: [
        pick('¿Para quién es el club?', ['para jóvenes de 12 a 17 años', 'para adultos', 'para niños pequeños', 'para profesores']),
        short('¿Cuándo se reúne el club?', 2, ['1 mark: el primer y el tercer jueves del mes', '1 mark: de 17:30 a 19:00']),
        short('¿Qué tipo de libros leen?', 1, ['Un libro de un país diferente cada mes.']),
        short('¿Qué hacen cuando terminan un libro?', 1, ['Alguien cocina un plato típico del país.']),
        short('¿Qué ha cambiado para Daniel gracias al club?', 1, ['Habla de su abuelo y de Ecuador sin vergüenza.']),
        ...trueFalse('Hay que pagar para participar en el club.', false, 'Inscripción gratuita'),
        short('Busca dos técnicas del texto para convencer a los jóvenes. Explica el efecto de una.', 3, ['1 mark each, up to 2: preguntas directas; «tú»; opiniones de participantes; es gratis; pocas plazas; exclamaciones', '1 mark: an effect, e.g. las opiniones dan confianza; «solo hay 15 plazas» crea urgencia']),
        short('¿Qué van a escribir en junio?', 1, ['Un libro con las historias de sus familias.']),
      ],
    },
    compare: [
      short('Las autoras del vídeo quieren que los niños no pierdan su «esencia». ¿Qué ejemplos muestran que Valentina (texto A) conserva su esencia colombiana?', 2, ['1 mark each, up to 2: escucha vallenato en casa; desayuna arepas; habla con su abuela cada día']),
      short('En el instituto, Valentina no habla de sus raíces. ¿Cómo podría ayudarla el club del texto B? Da dos ideas.', 3, ['1 mark each, up to 2: hablar de sus familias sin vergüenza; conocer a jóvenes con historias parecidas; leer un libro de Colombia; escribir su historia', '1 mark: link: el club da un espacio para hablar de lo que «dejan en la puerta»']),
      short('Compara el libro del vídeo con el club del texto B. ¿Tienen el mismo objetivo?', 3, ['1 mark: los dos conectan a los jóvenes con sus raíces', '1 mark: el libro presenta un solo país y se lee en familia', '1 mark: el club habla de muchos países y se comparte en grupo']),
    ],
    writing: [
      { task: 'Escribe una entrada de blog sobre una tradición importante de tu familia o de tu país.', must: ['en qué consiste', 'cómo la celebráis', 'por qué es importante para ti'] },
      { task: 'Tu biblioteca quiere crear un club para jóvenes de diferentes culturas. Escribe una carta al director o a la directora.', must: ['por qué es una buena idea', 'tres actividades', 'cómo invitar a los jóvenes'] },
    ],
  },

  {
    id: 'es-c-orquesta', subject: 'spanish', phase: 'capable', context: 'Personal and cultural expression',
    video: {
      id: '7-qyQRU0bhU', start: 7,
      title: 'La Sinfónica de Miami acerca la música a los niños',
      channel: 'Al Rojo Vivo',
      info: 'Un segmento de un programa de televisión en español de Estados Unidos. Un periodista, Rodner, visita la Orquesta Sinfónica de Miami.',
      facts: [
        short('¿Qué tipo de música presenta el programa a los niños?', 1, ['La música clásica.']),
        short('Según Rodner, la música puede alejar a los hijos de cosas malas. Da dos.', 2, ['1 mark each, up to 2: la calle; las drogas; las pandillas']),
        pick('¿Qué temporada de la orquesta empezó?', ['la de 2019', 'la de 2009', 'la de 2015', 'la de 2023']),
        short('¿Qué hizo Rodner en el concierto?', 1, ['Participó en el espectáculo, entre los músicos.']),
        short('Según el maestro, ¿qué no deben tener los niños?', 1, ['Miedo (a la música clásica).']),
        short('¿Quiénes pueden conocer la sinfónica por dentro?', 2, ['1 mark: los niños', '1 mark: sus padres']),
        short('¿Qué enseña la música? Da dos cosas.', 2, ['1 mark each, up to 2: constancia; trabajo en equipo; sentirse parte de un grupo']),
        ...trueFalse('Según el vídeo, los conciertos para niños son aburridos.', false),
        short('¿Qué hacen para sorprender a los niños? Da dos ejemplos.', 2, ['1 mark: llevan animales', '1 mark: usan audiovisuales']),
        short('¿A quién de su familia menciona uno de los presentadores?', 1, ['A su sobrina.']),
      ],
      analysis: [
        pick('¿Qué tipo de documento es?', ['un segmento de un programa de televisión', 'un concierto completo', 'un anuncio de instrumentos', 'una entrevista de radio']),
        short('Al principio, se dice que el amor a la música clásica «se está perdiendo». ¿Por qué empezar así?', 2, ['1 mark: presenta un problema', '1 mark: el programa de la orquesta aparece como una solución']),
        short('Rodner se dirige a los padres: «usted, si es padre, tiene que prestar mucha atención». ¿Por qué?', 2, ['1 mark: habla directamente al público', '1 mark: quiere mostrar que la información es útil para ellos']),
        short('¿Qué efecto tiene que el periodista participe en el concierto?', 2, ['1 mark: es divertido / entretiene', '1 mark: muestra la orquesta desde dentro y más cercana']),
        short('Explica la expresión «una escuela de vida».', 3, ['1 mark: no se aprende solo música', '1 mark: se aprenden valores, como la constancia y el trabajo en equipo', '1 mark: estos valores sirven para toda la vida']),
        short('Los presentadores mencionan estudios en zonas rurales. ¿Para qué?', 2, ['1 mark: para dar una prueba', '1 mark: para hacer su opinión más creíble']),
        short('¿Por qué, según el maestro, la música tiene «una labor social»?', 2, ['1 mark: es un arte colectivo', '1 mark: los niños tocan y trabajan juntos, se sienten parte de un grupo']),
        short('¿Por qué se incluye la experiencia de la sobrina, que «quedó fascinada»?', 2, ['1 mark: es un ejemplo personal y cercano', '1 mark: muestra que a los niños les gustan los conciertos']),
        short('¿El segmento es objetivo? Justifica con un detalle.', 2, ['1 mark: no, es muy positivo', '1 mark: e.g. «algo maravilloso»; «esta gran música»; no hay opiniones contrarias']),
      ],
    },
    textA: {
      title: 'Texto A: Violines contra el ruido',
      info: 'Un artículo de una revista de barrio.',
      body: `Violines contra el ruido

En un barrio del sur de Madrid, los martes y jueves por la tarde se oye algo diferente: violines, flautas y tambores. Es la orquesta infantil «Notas de barrio», un proyecto que empezó hace cinco años con doce niños y que hoy tiene setenta.

Los instrumentos son prestados y las clases son gratuitas. «Aquí muchas familias no pueden pagar una escuela de música. Pero el talento no depende del dinero», dice Rubén Ortega, el director, que creció en este mismo barrio.

La regla principal es sencilla: para tocar en la orquesta, hay que ir al colegio y hacer los deberes. Los músicos mayores, de quince o dieciséis años, ayudan a los pequeños.

Para Yasmín, de doce años, la orquesta lo ha cambiado todo. «Antes era muy tímida. Ahora toco el chelo delante de cientos de personas». Su madre está orgullosa: «Ya no pasa la tarde sola en casa con el móvil».

El próximo reto es grande: en mayo, la orquesta tocará en el Auditorio Nacional. Los niños ensayan más que nunca.`,
      questions: [
        short('¿Qué días se oye la música?', 1, ['Los martes y los jueves (por la tarde).']),
        short('¿Cómo ha cambiado el número de niños en la orquesta?', 2, ['1 mark: empezó con doce niños', '1 mark: ahora hay setenta']),
        ...trueFalse('Las familias pagan las clases de música.', false, 'las clases son gratuitas'),
        short('Explica la frase «el talento no depende del dinero».', 2, ['1 mark: un niño sin dinero también puede tener talento', '1 mark: todos deberían poder aprender música']),
        short('¿Cuál es la regla para tocar en la orquesta?', 1, ['Ir al colegio y hacer los deberes.']),
        short('¿Cómo ha cambiado Yasmín?', 2, ['1 mark: antes era muy tímida', '1 mark: ahora toca delante de cientos de personas']),
        short('¿Por qué está contenta la madre de Yasmín?', 1, ['Su hija ya no pasa la tarde sola con el móvil.']),
        short('¿Qué va a pasar en mayo?', 1, ['La orquesta tocará en el Auditorio Nacional.']),
      ],
    },
    textB: {
      title: 'Texto B: Concierto para familias',
      info: 'Un cartel de un auditorio.',
      body: `AUDITORIO DE VALENCIA
CONCIERTO PARA FAMILIAS
«LOS ANIMALES DE LA ORQUESTA»

Domingo 16 de febrero, a las 12:00

¿Sabes qué instrumento suena como un elefante? ¿Y como un pájaro? ¡Descúbrelo con la Orquesta Joven!

• Duración: 50 minutos, perfecto para los más pequeños
• Un narrador cuenta una historia mientras la orquesta toca
• Antes, a las 11:00: taller «Toca un instrumento»
• Después: foto con los músicos

PRECIOS
Adultos: 8 € · Menores de 16 años: 3 €

Se puede aplaudir, reír y bailar.
¡Aquí la música clásica no es aburrida!`,
      questions: [
        pick('¿Cuándo es el concierto?', ['el domingo a las 12:00', 'el sábado a las 12:00', 'el domingo a las 16:00', 'el domingo a las 11:00']),
        short('¿Por qué es perfecto para los más pequeños?', 1, ['Dura 50 minutos / es corto.']),
        short('¿Qué hace el narrador?', 1, ['Cuenta una historia mientras la orquesta toca.']),
        short('¿Qué actividades hay antes y después del concierto?', 2, ['1 mark: antes: un taller para tocar un instrumento', '1 mark: después: una foto con los músicos']),
        pick('¿Cuánto pagan dos adultos y un niño de 10 años?', ['19 €', '16 €', '11 €', '24 €']),
        ...trueFalse('El público tiene que estar en silencio y sentado.', false, 'Se puede aplaudir, reír y bailar'),
        short('El cartel empieza con preguntas. ¿Por qué?', 2, ['1 mark: despierta la curiosidad de los niños', '1 mark: hay que ir al concierto para saber la respuesta']),
        short('«¡Aquí la música clásica no es aburrida!» ¿A qué estereotipo responde esta frase? ¿Cómo?', 2, ['1 mark: al estereotipo de que la música clásica es aburrida', '1 mark: la palabra «aquí» muestra que este concierto es diferente']),
      ],
    },
    compare: [
      short('Rodner (vídeo) dice que la música aleja a los niños de la calle. ¿Qué detalles del texto A muestran una idea parecida?', 2, ['1 mark: Yasmín ya no pasa la tarde sola con el móvil', '1 mark: para tocar, hay que ir al colegio y hacer los deberes']),
      short('El vídeo dice que la música enseña a trabajar en equipo y da autoestima. Busca un ejemplo de cada cosa en el texto A.', 3, ['1 mark: equipo: los mayores ayudan a los pequeños / tocan juntos en una orquesta', '1 mark: autoestima: Yasmín era tímida y ahora toca ante cientos de personas', '1 mark: a clear link to the video']),
      short('¿Qué tienen en común los conciertos del vídeo y el concierto del texto B? Explica su objetivo.', 3, ['1 mark each, up to 2: los animales; algo diferente y divertido (audiovisuales, un narrador, un taller); los niños y los padres van juntos', '1 mark: objetivo: que los niños no tengan miedo de la música clásica y no se aburran']),
    ],
    writing: [
      { task: 'Tu ciudad quiere crear una orquesta gratuita para jóvenes. Escribe un artículo para la revista de tu colegio.', must: ['en qué consiste el proyecto', 'qué pueden aprender los jóvenes', 'cómo participar'] },
      { task: 'Has ido a un concierto por primera vez. Escribe una página de tu diario.', must: ['dónde y con quién fuiste', 'qué viste y escuchaste', 'cómo te sentiste'] },
    ],
  },

  {
    id: 'es-c-robots', subject: 'spanish', phase: 'capable', context: 'Scientific and technical innovation',
    video: {
      id: '2FhkKFbaftQ',
      title: 'Las jóvenes que hacen robots con desechos',
      channel: 'Noticias Telemundo',
      info: 'Un reportaje sobre dos estudiantes de robótica de Cochabamba, en Bolivia.',
      facts: [
        pick('¿Con qué construyen los robots?', ['con basura electrónica', 'con madera', 'con papel reciclado', 'con piezas nuevas']),
        short('¿Qué se hace normalmente con esta basura?', 1, ['Se exporta a otros países.']),
        short('¿Para qué quieren hacer un robot?', 1, ['Para ayudar a las personas.']),
        short('¿Cuántos robots han fabricado? ¿En cuántos años?', 2, ['1 mark: 100', '1 mark: 5 (los últimos cinco años)']),
        short('Uno de los robots usa una cámara. ¿Qué desecho ponen como ejemplo?', 1, ['Una botella de plástico.']),
        short('Completa los datos sobre la botella: tiempo para fabricarla, tiempo de uso y tiempo para biodegradarse.', 3, ['1 mark: 2 segundos', '1 mark: 30 minutos', '1 mark: más de 450 años']),
        pick('¿Dónde recogen los residuos?', ['en ferias populares', 'en hospitales', 'en la playa', 'en un museo']),
        short('¿A qué colegios quieren donar los robots?', 1, ['A los colegios de bajos recursos.']),
        ...trueFalse('Venden los robots a las escuelas públicas.', false),
        short('¿Cómo reaccionan los profesores y los estudiantes?', 1, ['Quedan sorprendidos.']),
        pick('¿Qué ha abierto una de las jóvenes con su padre?', ['una escuela de robótica', 'una tienda de radios', 'una fábrica de botellas', 'un museo de ciencias']),
      ],
      analysis: [
        pick('¿Qué tipo de documento es?', ['un reportaje de televisión', 'un anuncio de robots', 'una película de ciencia ficción', 'un debate']),
        short('El reportaje habla de una «montaña de basura» y también de «materia prima». Analiza este contraste.', 3, ['1 mark: «montaña» muestra que hay muchísima basura / un problema enorme', '1 mark: «materia prima» es algo útil para crear', '1 mark: las jóvenes ven valor donde otros ven basura']),
        short('¿Por qué se comparan los 2 segundos, los 30 minutos y los 450 años de una botella?', 3, ['1 mark: el contraste entre los números sorprende', '1 mark: usamos la botella muy poco tiempo, pero contamina durante siglos', '1 mark: hace pensar al público en sus propios hábitos']),
        short('Las jóvenes explican su trabajo con sus propias palabras. ¿Qué efecto tiene?', 2, ['1 mark: es más auténtico / cercano', '1 mark: se ve su pasión OR pueden inspirar a otros jóvenes']),
        short('Una de ellas quiere «concientizar a los niños». Explica esta expresión y por qué es importante.', 2, ['1 mark: hacer que los niños comprendan un problema', '1 mark: los niños pueden cambiar sus hábitos / el futuro']),
        short('El reportaje muestra también una visita a una escuela. ¿Por qué?', 2, ['1 mark: muestra el resultado real del proyecto', '1 mark: otras personas confirman que el trabajo de las jóvenes es valioso']),
        short('Al final, se dice que los estudiantes de robótica son la «esperanza de un futuro mejor». ¿Qué efecto tiene este final?', 2, ['1 mark: es un final optimista', '1 mark: presenta a los jóvenes como parte de la solución']),
        short('¿El reportaje da una imagen positiva de las jóvenes? Justifica con dos detalles.', 3, ['1 mark: sí', '1 mark each, up to 2: son creativas; ayudan a colegios con pocos recursos; protegen el medio ambiente; comparten lo que saben; sorprenden a los profesores']),
      ],
    },
    textA: {
      title: 'Texto A: Las chicas del robot',
      info: 'Un artículo de un periódico de Andalucía.',
      body: `Las chicas del robot

Son cinco, tienen entre 14 y 16 años y estudian en un instituto de Jaén. El mes pasado ganaron el segundo premio de una competición nacional de robótica con «Oliva», un robot que ayuda a los agricultores.

La idea nació en el campo. «Mi abuelo tiene olivos y cada año trabaja menos, porque le duele la espalda», explica Nuria, la capitana. «Queríamos crear algo que le ayudara». «Oliva» se mueve entre los árboles, hace fotos y avisa si una planta está enferma.

No todo ha sido fácil. El primer robot se rompió dos días antes de la competición. «Lloramos, pero después trabajamos hasta las once de la noche para repararlo», recuerda Aya.

También tuvieron que escuchar comentarios. «Algunos chicos nos preguntaban si alguien nos había ayudado. Nadie pregunta eso a los equipos de chicos», dice Nuria.

Con el dinero del premio, quieren comprar material para crear un club de robótica en el instituto, abierto a todos. «Pero la primera reunión será solo para chicas. Queremos que pierdan el miedo».`,
      questions: [
        short('¿Qué premio ganaron las chicas?', 1, ['El segundo premio de una competición nacional de robótica.']),
        short('¿Por qué tuvieron la idea de crear el robot?', 1, ['El abuelo de Nuria tiene olivos y le duele la espalda / cada año trabaja menos.']),
        short('¿Qué puede hacer «Oliva»? Da dos cosas.', 2, ['1 mark each, up to 2: moverse entre los árboles; hacer fotos; avisar si una planta está enferma']),
        short('¿Qué problema tuvieron antes de la competición?', 1, ['El robot se rompió (dos días antes).']),
        ...trueFalse('Las chicas abandonaron cuando se rompió el robot.', false, 'trabajamos hasta las once de la noche para repararlo'),
        short('¿Qué comentario les molestó? ¿Por qué?', 2, ['1 mark: les preguntaban si alguien las había ayudado', '1 mark: nadie pregunta eso a los equipos de chicos: es sexista']),
        short('¿Qué van a hacer con el dinero del premio?', 1, ['Comprar material para crear un club de robótica.']),
        short('¿Por qué la primera reunión será solo para chicas? ¿Estás de acuerdo?', 2, ['1 mark: para que pierdan el miedo', '1 mark: a justified opinion']),
      ],
    },
    textB: {
      title: 'Texto B: ¿Qué hago con mi móvil viejo?',
      info: 'Una página web para jóvenes.',
      cite: 'Written for this practice paper. Figures from the UN Global E-waste Monitor 2024.',
      body: `¿QUÉ HAGO CON MI MÓVIL VIEJO?

En 2022, el mundo produjo 62 millones de toneladas de basura electrónica. Menos de una cuarta parte se recicló correctamente.

ANTES DE COMPRAR UNO NUEVO
• Pregúntate si de verdad lo necesitas.
• Cambia la batería: es más barato que un móvil nuevo.
• Busca un taller de reparación en tu barrio.

SI YA NO FUNCIONA
• No lo tires a la basura normal: contiene materiales tóxicos.
• Borra tus fotos y tus datos.
• Llévalo a un punto limpio o a una tienda de electrónica.

¿SABÍAS QUE…?
Un móvil contiene pequeñas cantidades de oro, plata y cobre. ¡Hay un tesoro en tu cajón!

Comparte esta página con alguien que cambia de móvil cada año.`,
      questions: [
        short('¿Cuánta basura electrónica produjo el mundo en 2022?', 1, ['62 millones de toneladas.']),
        ...trueFalse('La mayor parte de esta basura se recicla bien.', false, 'Menos de una cuarta parte se recicló correctamente'),
        short('¿Por qué es buena idea cambiar la batería?', 1, ['Es más barato que comprar un móvil nuevo.']),
        short('¿Por qué no se debe tirar un móvil a la basura normal?', 1, ['Contiene materiales tóxicos.']),
        pick('¿Qué hay que hacer antes de reciclar un móvil?', ['borrar las fotos y los datos', 'cambiar la batería', 'comprar otro móvil', 'llamar a un amigo']),
        short('Da dos lugares adonde puedes llevar un móvil que no funciona.', 2, ['1 mark: un punto limpio', '1 mark: una tienda de electrónica']),
        short('Explica la frase «¡Hay un tesoro en tu cajón!».', 2, ['1 mark: un móvil viejo contiene metales valiosos, como el oro', '1 mark: muchas personas guardan móviles viejos en casa sin usarlos']),
        short('La página usa imperativos («Cambia», «Busca»). ¿Por qué?', 2, ['1 mark: da consejos claros y directos', '1 mark: anima al lector a actuar']),
      ],
    },
    compare: [
      short('El vídeo y el texto B hablan de la basura electrónica. ¿Qué solución da cada uno?', 2, ['1 mark: vídeo: usarla para construir robots', '1 mark: texto B: reparar el móvil OR llevarlo a un punto limpio']),
      short('El texto B dice que «hay un tesoro en tu cajón». ¿Estarían de acuerdo las jóvenes del vídeo? Justifica.', 2, ['1 mark: sí', '1 mark: para ellas, los aparatos viejos son la materia prima de sus robots']),
      short('Compara a las jóvenes del vídeo con las chicas de Jaén (texto A). Da tres parecidos y una diferencia.', 4, ['1 mark each, up to 3: son jóvenes que hacen robótica; sus robots ayudan a otros (personas / agricultores); quieren compartir lo que saben (una escuela / un club); quieren animar a otros jóvenes', '1 mark: a difference, e.g. Bolivia y España; unas usan basura electrónica; las otras participaron en una competición']),
    ],
    writing: [
      { task: 'Escribe un artículo para la web de tu colegio sobre un robot que tú has inventado.', must: ['el problema que resuelve', 'cómo funciona', 'a quién ayuda'] },
      { task: 'Tu colegio quiere recoger aparatos electrónicos viejos. Escribe una carta a las familias.', must: ['por qué es un problema', 'qué objetos pueden traer, cuándo y dónde', 'qué vais a hacer con ellos'] },
    ],
  },
]
