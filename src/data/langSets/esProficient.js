import { kit } from '../mockLangKit'

const { pick, short, trueFalse } = kit('spanish')

export default [
  {
    id: 'es-p-redes', subject: 'spanish', phase: 'proficient', context: 'Identities and relationships',
    video: {
      id: 'QAznt1y3MWs',
      title: 'Redes sociales y adolescentes',
      channel: 'UNICEF Uruguay',
      info: 'Un vídeo de UNICEF en Uruguay, en el que se explica por qué las redes sociales son importantes para los adolescentes. En Uruguay, «chiquilines» significa niños o jóvenes.',
      facts: [
        short('La adolescencia es una transición. ¿Entre qué dos etapas?', 2, ['1 mark: ser niño', '1 mark: ser adulto']),
        pick('Para los adolescentes, las redes son el lugar ideal para…', ['socializar.', 'estudiar.', 'trabajar.', 'comprar.']),
        ...trueFalse('Los adolescentes de hace 40 o 50 años tenían necesidades muy diferentes.', false),
        short('¿Qué es lo que ha cambiado hoy?', 1, ['La plataforma.']),
        short('Da dos razones por las que les cuesta desconectarse.', 2, ['1 mark: la necesidad / el deseo de pertenecer', '1 mark: el miedo a ser rechazados']),
        short('¿Cómo se siente un adolescente cuando recibe un «me gusta»? Da dos adjetivos o ideas.', 2, ['1 mark each, up to 2: mejor; más feliz; más seguro; parte de algo']),
        short('¿Qué sienten a veces los adultos ante las redes?', 1, ['(Mucho) miedo.']),
        short('Cuando algo en la red no les gusta, ¿qué no hacen muchos jóvenes?', 1, ['No lo hablan con ningún adulto.']),
        short('¿Qué sugerencia se da a los adultos para acercarse? Da dos partes.', 2, ['1 mark: preguntar poco', '1 mark: escuchar más']),
        pick('¿Qué esperan los adolescentes de los adultos?', ['que los acompañen y los guíen', 'que los dejen solos', 'que les quiten el móvil', 'que usen más las redes']),
      ],
      analysis: [
        pick('¿A quién se dirige principalmente este vídeo?', ['a padres y otros adultos', 'a niños pequeños', 'a empresas tecnológicas', 'a periodistas']),
        short('Se pide: «Piensen en los adolescentes, en las necesidades que tenían hace 40, 50 años». ¿Cuál es el efecto?', 2, ['1 mark: invita a los adultos a recordar su propia adolescencia', '1 mark: crea empatía: las necesidades son las mismas']),
        short('Analiza las frases «me siento mejor, estoy un poco más feliz, estoy un poco más seguro».', 3, ['1 mark: se pone en el lugar del adolescente / habla con su voz', '1 mark: la repetición muestra el efecto emocional de un simple «me gusta»', '1 mark: el adulto entiende por qué las redes son tan atractivas']),
        short('Los adultos, dice, terminan «ahuyentando» a los jóvenes. Explica esta palabra y la crítica.', 2, ['1 mark: ahuyentar es hacer que alguien se aleje', '1 mark: la manera de preguntar o controlar hace que los jóvenes no hablen']),
        short('Explica el «justo equilibrio» que se recomienda.', 3, ['1 mark: no invadir la privacidad', '1 mark: no desentenderse / no dejar que hagan lo que quieran', '1 mark: una posición intermedia, basada en la confianza']),
        short('¿Por qué es peligroso creer que los jóvenes «son expertos» en lo digital?', 2, ['1 mark: el adulto piensa que no tiene nada que aportar', '1 mark: el joven se queda solo ante los problemas, aunque sepa usar la tecnología']),
        short('¿Qué tono tiene el vídeo? Justifica con un ejemplo.', 2, ['1 mark: tranquilo, comprensivo, no alarmista', '1 mark: e.g. reconoce el miedo de los adultos; propone escuchar; no culpa a los jóvenes']),
        short('¿Por qué la palabra «acompañar» resume bien el mensaje? Justifica con dos ideas del vídeo.', 3, ['1 mark: acompañar significa estar presente sin controlar', '1 mark each, up to 2: escuchar más y preguntar poco; crear un vínculo de confianza; sostener y guiar; no invadir su intimidad']),
      ],
    },
    textA: {
      title: 'Texto A: Mi hija no me acepta en Instagram',
      info: 'Una columna de opinión en un periódico.',
      body: `Mi hija no me acepta en Instagram
por Ricardo Salas

Hace tres semanas le mandé una solicitud a mi hija de quince años en Instagram. Todavía no me ha contestado. Vivimos en la misma casa, cenamos en la misma mesa y, sin embargo, en ese pequeño mundo digital soy un desconocido esperando en la puerta.

Mi primera reacción fue de enfado. ¿Qué estará escondiendo? Después hice algo que los padres hacemos poco: recordé. A los quince años, yo tenía un diario con un candado ridículo, que cualquiera podía abrir con un clip. Mi madre lo sabía. Nunca lo abrió, pero una noche me dijo: «Sé que escribes. Si un día quieres contarme algo, aquí estoy». Aquella frase hizo más por nuestra relación que cien interrogatorios.

Los expertos nos llenan de consejos: controles parentales, horarios, aplicaciones espía. Algunos son útiles, sobre todo con los más pequeños. Pero ninguna aplicación sustituye una conversación, y ninguna conversación empieza bien con un «déjame ver tu móvil».

Así que ayer, mientras fregábamos los platos, le dije a mi hija: «No hace falta que me aceptes. Pero si alguien te trata mal ahí dentro, me gustaría ser el primero en saberlo». Ella no respondió. Siguió secando un vaso durante mucho tiempo.

Esta mañana, en mi teléfono, había una notificación. No era de Instagram. Era un mensaje suyo: «Papá, esta noche te cuento una cosa».`,
      questions: [
        short('¿Qué ocurrió hace tres semanas?', 1, ['Le mandó una solicitud en Instagram a su hija y ella no ha respondido.']),
        short('Explica la imagen «soy un desconocido esperando en la puerta».', 2, ['1 mark: no puede entrar en el mundo digital de su hija', '1 mark: muestra la distancia entre ellos, aunque viven juntos']),
        ...trueFalse('La madre del autor leyó su diario.', false, 'Nunca lo abrió'),
        short('¿Qué aprendió el autor del recuerdo de su madre?', 2, ['1 mark: respetó su intimidad', '1 mark: mostrar confianza funciona mejor que controlar']),
        short('¿Qué opina el autor de las aplicaciones de control?', 2, ['1 mark: pueden ser útiles, sobre todo con los más pequeños', '1 mark: pero no sustituyen una conversación']),
        short('Analiza el efecto del último párrafo.', 3, ['1 mark: un final abierto / de sorpresa: la hija decide hablar', '1 mark: demuestra que la estrategia del padre funciona', '1 mark: es emotivo, sin explicar demasiado']),
      ],
    },
    textB: {
      title: 'Texto B: Guía para una semana digital sana',
      info: 'Una página web para adolescentes.',
      body: `TU SEMANA DIGITAL EN 5 PREGUNTAS

1. ¿CÓMO TE SIENTES DESPUÉS?
Cierra la aplicación y pregúntate: ¿estoy mejor o peor que antes? Si la respuesta es «peor» tres días seguidos, deja de seguir a esa cuenta.

2. ¿CUÁNTO TIEMPO PASAS DE VERDAD?
Mira el tiempo de pantalla en tu móvil. La mayoría de la gente cree que pasa menos tiempo del real.

3. ¿DÓNDE DUERME TU MÓVIL?
Si la respuesta es «en mi cama», cambia de plan: cómprate un despertador.

4. ¿A QUIÉN SIGUES?
Las fotos perfectas suelen tener filtros, buena luz y cincuenta intentos. Sigue también a gente que cuente la verdad.

5. ¿CON QUIÉN HABLARÍAS?
Si alguien te insulta o te pide fotos, no lo guardes para ti. Haz una captura, bloquea a esa persona y cuéntaselo a un adulto de confianza.

¿NECESITAS AYUDA? Muchos países tienen un teléfono gratuito y anónimo para jóvenes. Busca el de tu país y guárdalo hoy.`,
      questions: [
        short('Según la guía, ¿cuándo hay que dejar de seguir una cuenta?', 1, ['Cuando te sientes peor tres días seguidos.']),
        pick('¿Qué cree la mayoría de la gente sobre el tiempo de pantalla?', ['que es menor de lo que es', 'que es mayor de lo que es', 'que no importa', 'que es exacto']),
        short('¿Qué objeto recomiendan comprar? ¿Para qué?', 2, ['1 mark: un despertador', '1 mark: para no dormir con el móvil']),
        short('¿Por qué las fotos perfectas no son reales? Da dos detalles.', 2, ['1 mark each, up to 2: filtros; buena luz; muchos intentos']),
        short('¿Qué tres cosas hay que hacer si alguien te insulta?', 3, ['1 mark: hacer una captura', '1 mark: bloquear a esa persona', '1 mark: contárselo a un adulto de confianza']),
        short('¿Por qué la guía está organizada en forma de preguntas? Explica dos efectos.', 2, ['1 mark: el lector piensa en sus propios hábitos', '1 mark: es más cercana y menos autoritaria que una lista de reglas']),
        short('¿Qué tienen de especial los teléfonos de ayuda?', 1, ['Son gratuitos y anónimos (either).']),
      ],
    },
    compare: [
      short('¿Cómo aplica Ricardo (texto A) los consejos del vídeo? Da dos ejemplos.', 2, ['1 mark each, up to 2: no invade la intimidad de su hija; crea un vínculo de confianza; no hace un interrogatorio; se ofrece a ayudar']),
      short('El vídeo dice que muchos jóvenes no hablan con ningún adulto de sus problemas en la red. ¿Cómo responde el texto B a este problema?', 3, ['1 mark: pide contárselo a un adulto de confianza', '1 mark: recomienda un teléfono gratuito y anónimo', '1 mark: link: ofrece opciones a los jóvenes que no se atreven a hablar con su familia']),
      short('El vídeo y el texto B hablan de los mismos temas, pero para públicos diferentes. Compara su mensaje y su tono.', 3, ['1 mark: el vídeo habla a los adultos; el texto B, a los adolescentes', '1 mark: el vídeo pide comprensión y escucha; la guía da consejos prácticos', '1 mark: los dos evitan el tono alarmista / quieren que los jóvenes no estén solos']),
    ],
    writing: [
      { task: 'Tu instituto organiza una charla para padres sobre las redes sociales. Escribe el discurso que vas a dar en nombre de los alumnos.', must: ['por qué las redes son importantes para los jóvenes', 'los errores que cometen los adultos', 'al menos dos consejos para las familias'] },
      { task: 'Escribe una columna de opinión: «¿Deberían los padres controlar las redes sociales de sus hijos?»', must: ['tu opinión con argumentos', 'un argumento contrario y tu respuesta', 'un ejemplo concreto'] },
    ],
  },

  {
    id: 'es-p-empleo', subject: 'spanish', phase: 'proficient', context: 'Globalization and sustainability',
    video: {
      id: 'xw39iY-OLwE',
      title: 'La paradoja de Estonia',
      channel: 'DW Español',
      info: 'Un reportaje de la televisión alemana DW sobre los jóvenes que buscan trabajo en Estonia, uno de los países más digitalizados de Europa.',
      facts: [
        short('¿Cómo gana dinero Steven mientras busca trabajo?', 1, ['Vende ropa por internet.']),
        short('¿Qué ha estudiado Steven y dónde quiere trabajar?', 2, ['1 mark: finanzas', '1 mark: en un banco']),
        pick('En 2026, el desempleo juvenil en Estonia superó el…', ['20 %.', '15 %.', '6,6 %.', '50 %.']),
        short('Según Steven, ¿por qué no encuentra trabajo?', 1, ['Le falta experiencia.']),
        short('¿Por qué las empresas como Bolt y Wise contratan en el extranjero?', 1, ['No encuentran suficientes profesionales locales.']),
        short('Según Nelja, ¿qué priorizan los jóvenes? ¿Y las empresas?', 2, ['1 mark: los jóvenes: el equilibrio entre trabajo y vida personal', '1 mark: las empresas: un alto compromiso']),
        ...trueFalse('En la empresa Elisa, casi la mitad de los empleados son de la Generación Z.', false),
        short('Según Keishy, ¿qué tecnología dificulta el acceso al empleo? ¿Por qué?', 2, ['1 mark: la inteligencia artificial', '1 mark: hace las tareas sencillas de los empleos de nivel inicial']),
        short('¿Qué sistema ayuda a Alemania y a los Países Bajos?', 1, ['La formación profesional dual, que combina trabajo y formación.']),
        short('¿Qué obstáculo tiene Varvara? ¿Qué nivel de estonio se exige?', 2, ['1 mark: no domina el estonio', '1 mark: al menos B1']),
      ],
      analysis: [
        pick('¿Qué tipo de documento es?', ['un reportaje de televisión', 'un anuncio de empleo', 'un debate', 'un discurso político']),
        short('El reportaje empieza en el apartamento de Steven. ¿Por qué?', 2, ['1 mark: presenta el problema con una historia personal', '1 mark: el espectador se identifica antes de recibir los datos']),
        short('¿Por qué se habla de una «paradoja»?', 3, ['1 mark: Estonia es muy digital y tiene empresas muy exitosas', '1 mark: pero muchos jóvenes no encuentran empleo', '1 mark: se espera que el progreso cree trabajo, y no es así']),
        short('El reportaje combina testimonios, expertos y estadísticas. ¿Qué efecto tiene?', 2, ['1 mark: los testimonios emocionan', '1 mark: los datos y los expertos dan credibilidad']),
        short('Una persona dice que valorar el tiempo personal «no tiene nada de malo». ¿Qué prejuicio sobre los jóvenes responde?', 2, ['1 mark: que son perezosos / poco comprometidos', '1 mark: presenta su actitud como normal, y pide que las empresas se adapten']),
        short('La historia de Varvara añade otra dimensión al tema. ¿Cuál?', 3, ['1 mark: la lengua como barrera', '1 mark: la situación de la minoría de origen ruso', '1 mark: el problema no es solo económico, también es social / de identidad']),
        short('Analiza la última frase: «un título universitario ya no garantiza un empleo».', 2, ['1 mark: resume el problema', '1 mark: es general (toda Europa) y deja al espectador preocupado / pensando']),
        short('¿El reportaje ofrece soluciones? Justifica con dos elementos.', 3, ['1 mark: algunas, pero no muchas', '1 mark each, up to 2: la formación dual en Alemania y los Países Bajos; empresas que contratan jóvenes; cursos de idiomas; el final es poco optimista']),
      ],
    },
    textA: {
      title: 'Texto A: Aprender un oficio, ¿fracasar?',
      info: 'Un artículo de un suplemento de educación.',
      body: `Aprender un oficio no es fracasar
por Carmen Vidal

Cuando Hugo anunció que no iría a la universidad, en su casa hubo un silencio incómodo. «Mis padres son médicos. Mi padre me preguntó si estaba enfermo», cuenta riendo. Hoy, con 20 años, estudia electricidad industrial en un centro de formación profesional de Bilbao. Tres días a la semana está en clase; los otros dos, en una empresa que le paga 600 euros al mes.

Su historia ya no es una excepción. En España, la formación profesional crece cada año y, por primera vez, muchos jóvenes con buenas notas la eligen como primera opción. Las razones son claras: se aprende con las manos, se gana algo de dinero y, sobre todo, se encuentra trabajo. La empresa de Hugo ya le ha ofrecido un contrato.

Y, sin embargo, el prejuicio resiste. «Cuando digo que estudio FP, algunos amigos de mis padres me preguntan: "¿Y después, qué harás?", como si esto fuera una sala de espera», explica Hugo.

Quizás deberíamos preguntarnos por qué admiramos tanto un título universitario y tan poco a la persona que arregla la luz cuando se va. Nadie llama a un filósofo a las once de la noche porque no funciona la calefacción.

Eso no significa que la universidad sea un error. Significa que hay más de un camino, y que ninguno debería empezar con un silencio incómodo.`,
      questions: [
        short('¿Cómo reaccionó la familia de Hugo? ¿Por qué?', 2, ['1 mark: con un silencio incómodo / el padre le preguntó si estaba enfermo', '1 mark: sus padres son médicos y esperaban que fuera a la universidad']),
        short('Describe cómo es la formación de Hugo.', 2, ['1 mark: tres días de clase', '1 mark: dos días en una empresa que le paga']),
        ...trueFalse('Solo los estudiantes con malas notas eligen la formación profesional.', false, 'muchos jóvenes con buenas notas la eligen como primera opción'),
        short('Explica la comparación «como si esto fuera una sala de espera».', 2, ['1 mark: la gente cree que es algo temporal, antes de algo «mejor»', '1 mark: para Hugo es una elección real, no un paso']),
        short('¿Qué tono tiene la frase sobre el filósofo y la calefacción? ¿Cuál es su objetivo?', 2, ['1 mark: irónico / con humor', '1 mark: defender el valor de los oficios en la vida diaria']),
        short('¿Cómo conecta la conclusión con el principio del texto?', 2, ['1 mark: repite la expresión «silencio incómodo»', '1 mark: pide que las familias acepten todos los caminos']),
      ],
    },
    textB: {
      title: 'Texto B: Primer empleo, primeras dudas',
      info: 'Una entrada de un blog.',
      body: `PRIMER EMPLEO, PRIMERAS DUDAS
Blog de Irene, 22 años

El lunes tuve mi entrevista número catorce. Catorce. Al salir, abrí la aplicación del banco, vi 34 euros y me reí, porque la otra opción era llorar en el metro.

Os cuento cómo funciona. Las ofertas para «gente joven» piden dos años de experiencia. Para tener experiencia, necesitas un trabajo. Para tener un trabajo, necesitas experiencia. Es como una puerta que solo se abre desde dentro.

Mi tía, que encontró trabajo a los 19 en la fábrica del pueblo y sigue allí, me dice que tengo que «ser menos exigente». Yo le pregunto: ¿exigente por querer un contrato? ¿Por no aceptar seis meses sin sueldo «para aprender»?

Lo que sí he aprendido:
• Contesta todos los correos, incluso los que dicen que no. Una empresa que me rechazó en marzo me llamó en mayo.
• Pide ayuda. Una antigua profesora corrigió mi currículum en media hora y parecía otro.
• No te compares. En las redes nadie publica la entrevista número trece.

El jueves tengo la número quince. Deseadme suerte. O mejor: si sois jefes de alguien, abrid la puerta desde dentro.`,
      questions: [
        short('¿En qué situación económica está Irene? ¿Cómo reacciona?', 2, ['1 mark: tiene solo 34 euros', '1 mark: se ríe, para no llorar']),
        short('Explica el problema de la experiencia, según Irene.', 2, ['1 mark: para trabajar te piden experiencia', '1 mark: pero sin trabajar no puedes tenerla: es un círculo']),
        short('Analiza la imagen de la «puerta que solo se abre desde dentro».', 2, ['1 mark: los jóvenes no pueden entrar solos en el mundo laboral', '1 mark: alguien que ya trabaja / un jefe tiene que darles la oportunidad']),
        short('¿Por qué Irene no está de acuerdo con su tía?', 2, ['1 mark: quiere condiciones justas, como un contrato o un sueldo', '1 mark: eso no es ser exigente OR la situación de su tía era diferente']),
        pick('¿Qué pasó con una empresa que la rechazó?', ['La llamó dos meses después.', 'Cerró en mayo.', 'Le corrigió el currículum.', 'Le pagó por esperar.']),
        short('Identifica dos características de un blog personal y el efecto de una de ellas.', 3, ['1 mark each, up to 2: la primera persona; un tono informal y humorístico; anécdotas; listas de consejos; habla a los lectores («Deseadme suerte»)', '1 mark: an effect, e.g. crea complicidad / anima a otros jóvenes']),
      ],
    },
    compare: [
      short('El vídeo dice que a los jóvenes les falta experiencia. ¿Cómo describe Irene (texto B) el mismo problema?', 2, ['1 mark: las ofertas para jóvenes piden dos años de experiencia', '1 mark: es un círculo / una puerta que solo se abre desde dentro']),
      short('El vídeo habla de la formación dual en Alemania. ¿Cómo muestra el caso de Hugo (texto A) sus ventajas?', 3, ['1 mark: estudia y trabaja en una empresa a la vez', '1 mark: gana dinero y experiencia', '1 mark: la empresa ya le ha ofrecido un contrato']),
      short('«Un título universitario ya no garantiza un empleo.» ¿Qué dirían Hugo e Irene sobre esta frase del vídeo? Justifica.', 3, ['1 mark: Hugo: de acuerdo, por eso eligió un oficio', '1 mark: Irene: de acuerdo, ya ha hecho catorce entrevistas sin éxito', '1 mark: conclusion, e.g. ambos muestran que hay que cambiar las ideas sobre estudios y trabajo']),
    ],
    writing: [
      { task: 'Escribe una carta abierta a las empresas de tu país sobre el primer empleo de los jóvenes.', must: ['las dificultades actuales', 'por qué son injustas', 'al menos dos soluciones concretas'] },
      { task: 'Escribe un artículo para la revista de tu instituto: «¿Universidad u oficio?»', must: ['ventajas de cada opción', 'prejuicios que existen', 'tu conclusión personal'] },
    ],
  },

  {
    id: 'es-p-pianista', subject: 'spanish', phase: 'proficient', context: 'Personal and cultural expression',
    video: {
      id: 'sJrYD1CIdyI',
      title: 'El joven pianista que conquista las redes',
      channel: 'DW Español',
      info: 'Un reportaje de DW sobre Louis Philippson, un pianista alemán nacido en 2003.',
      facts: [
        short('¿Qué piensan muchos jóvenes de Beethoven y Mozart, según el reportaje?', 1, ['Que están pasados de moda.']),
        short('¿Cómo conoció la profesora de música el talento de Louis?', 1, ['Por un vídeo que publicaron sus padres en internet.']),
        pick('¿A qué edad empezó en la Escuela Superior de Música?', ['a los ocho años', 'a los tres años', 'a los quince años', 'a los veintitrés años']),
        short('¿Con quién hizo Louis sus primeros vídeos? ¿Para qué?', 2, ['1 mark: con su hermana', '1 mark: para divertirse / conectar con gente de su edad']),
        short('¿Cuántos seguidores tiene hoy?', 1, ['Más de un millón.']),
        short('¿Por qué le gusta tanto Beethoven? Da dos razones.', 2, ['1 mark: puso su corazón / alma / emociones en la música', '1 mark: creó muchos matices emocionales OR era diferente de los compositores de su época']),
        short('¿Qué otros dos compositores se mencionan con Beethoven?', 2, ['1 mark each, up to 2: Chopin; Debussy; Mozart']),
        ...trueFalse('Louis aprendió a leer las notas antes de tocar el piano.', false),
        short('¿Qué usa en lugar de partituras de papel?', 1, ['Una tableta electrónica.']),
        short('¿Cómo era el público de Schwerin? ¿Le importó a Louis?', 2, ['1 mark: mayor que su público habitual', '1 mark: no, le da igual la edad']),
      ],
      analysis: [
        pick('¿Qué tipo de documento es?', ['un reportaje sobre un artista', 'una clase de piano', 'un anuncio de un concierto', 'un debate sobre música']),
        short('El reportaje empieza con una idea («están pasados de moda») y después dice «pero». ¿Por qué?', 2, ['1 mark: presenta un estereotipo', '1 mark: crea contraste: Louis demuestra que no es verdad']),
        short('El periodista pregunta: «¿Solo querías conseguir clics?». ¿Por qué hace esta pregunta?', 2, ['1 mark: expresa una crítica común a los artistas de las redes', '1 mark: permite a Louis explicar que fue algo natural']),
        short('Louis compara a Beethoven con «una canción pop actual». Analiza el efecto.', 3, ['1 mark: acerca la música clásica a los jóvenes', '1 mark: sorprende, porque une dos mundos diferentes', '1 mark: muestra que las emociones de la música no cambian con el tiempo']),
        short('El reportaje dice que la música «no nace de la pantalla, surge de su mente, de su intuición y, sobre todo, de su corazón». Explica el contraste.', 3, ['1 mark: opone la tecnología a las emociones', '1 mark: Louis usa pantallas, pero no es un producto de las redes', '1 mark: el orden lleva a lo más importante: el corazón']),
        short('¿Por qué se muestra el concierto en un castillo, con un público mayor?', 2, ['1 mark: muestra que también tiene éxito fuera de las redes', '1 mark: refuerza la idea de que gusta a todas las edades']),
        short('¿Qué imagen de Louis da el reportaje? Justifica con un detalle.', 2, ['1 mark: talentoso pero cercano / humilde', '1 mark: e.g. «Simplemente me gusta tocar para la gente»; habla con sus seguidores']),
        short('¿Son las redes sociales buenas para la música clásica, según el reportaje? Justifica con dos ideas.', 3, ['1 mark: sí, en general', '1 mark each, up to 2: llegan a jóvenes que no la escuchan; crean cercanía; permitieron descubrir a Louis; pero la música debe salir del corazón, no de la pantalla']),
      ],
    },
    textA: {
      title: 'Texto A: Aplaudir entre movimientos',
      info: 'Una columna de una revista cultural.',
      body: `Aplaudir entre movimientos
por Julia Marín, crítica musical

La primera vez que llevé a mi sobrino a un concierto, aplaudió en el momento equivocado. La pianista acababa de terminar el primer movimiento y él, emocionado, empezó a aplaudir solo. Doscientas cabezas se giraron. Alguien hizo «shhh». Mi sobrino se hundió en la butaca y no volvió a abrir la boca en toda la noche.

No ha querido volver. Y no le culpo.

La música clásica se queja desde hace años de que el público envejece. Se hacen estudios, se organizan mesas redondas, se bajan los precios. Pero casi nadie habla de lo más evidente: entrar en un auditorio puede parecer entrar en la casa de alguien que no te ha invitado. Hay reglas que nadie explica, un código de ropa que nadie confiesa y un silencio que da miedo.

Lo curioso es que no siempre fue así. En tiempos de Mozart, el público aplaudía cuando quería, hablaba y hasta pedía que se repitiera un movimiento. Mozart lo contaba en sus cartas, encantado.

No propongo convertir el auditorio en un estadio de fútbol. El silencio tiene su belleza. Pero si queremos que un chico de catorce años vuelva, tendremos que enseñarle que su emoción no es un error. A veces pienso que, aquella noche, la única persona que entendió de verdad la música fue él.`,
      questions: [
        short('¿Qué error cometió el sobrino y cómo reaccionó el público?', 2, ['1 mark: aplaudió antes de tiempo, después del primer movimiento', '1 mark: todos lo miraron / alguien hizo «shhh»']),
        short('¿Qué consecuencia tuvo esta experiencia?', 1, ['No ha querido volver a un concierto.']),
        short('Analiza la comparación del auditorio con «la casa de alguien que no te ha invitado».', 2, ['1 mark: el público nuevo no se siente bienvenido', '1 mark: hay reglas que no conoce y que nadie le explica']),
        ...trueFalse('En la época de Mozart, el público siempre estaba en silencio.', false, 'el público aplaudía cuando quería'),
        short('¿Por qué menciona la autora a Mozart?', 2, ['1 mark: demuestra que las reglas actuales no son antiguas ni naturales', '1 mark: un compositor famoso disfrutaba de la reacción del público']),
        short('Explica el efecto de la última frase.', 3, ['1 mark: una sorpresa: el que «se equivocó» es quien mejor entendió la música', '1 mark: defiende la emoción frente a las reglas', '1 mark: critica al público experto / hace reflexionar al lector']),
      ],
    },
    textB: {
      title: 'Texto B: Festival Clásica sin corbata',
      info: 'El programa de un festival.',
      body: `FESTIVAL CLÁSICA SIN CORBATA
Del 12 al 15 de junio, en el Parque Central
Entrada libre hasta completar aforo

¿Crees que la música clásica no es para ti? Te retamos a pasar una tarde con nosotros.

JUEVES, 20:00. Beethoven en vaqueros
Un pianista de 22 años toca y explica sus piezas favoritas. Puedes preguntar cuando quieras.

VIERNES, 21:00. ¿A qué te suena?
La orquesta toca bandas sonoras de videojuegos y películas, y los clásicos que las inspiraron.

SÁBADO, 18:00. Tu turno
Trae tu instrumento (o tu voz) y toca con músicos profesionales. Inscripción en la web: 40 plazas.

DOMINGO, 12:00. Concierto con desayuno
Mantas, cruasanes y Debussy en el césped. Bebés, perros y aplausos espontáneos, bienvenidos.

NUESTRAS ÚNICAS REGLAS
1. El móvil, en silencio. Si quieres grabar, una canción, no el concierto entero.
2. Respeta a quien escucha con los ojos cerrados.
3. Aplaude cuando te lo pida el cuerpo.`,
      questions: [
        short('¿Cuánto cuesta entrar en el festival?', 1, ['Es gratis (entrada libre).']),
        short('Explica el nombre «Clásica sin corbata».', 2, ['1 mark: la corbata representa la formalidad', '1 mark: el festival quiere una música clásica relajada, para todos']),
        short('¿Qué puede hacer el público el jueves que normalmente no puede hacer?', 1, ['Hacer preguntas durante el concierto.']),
        short('¿Cómo conecta el viernes la música clásica con los jóvenes?', 2, ['1 mark: toca música de videojuegos y películas', '1 mark: y los clásicos que la inspiraron']),
        short('¿Qué hay que hacer para participar el sábado?', 1, ['Inscribirse en la web.']),
        ...trueFalse('Está prohibido grabar con el móvil.', false, 'Si quieres grabar, una canción'),
        short('Analiza el estilo de las «únicas reglas». Da un ejemplo y explica su efecto.', 3, ['1 mark: un tono humorístico / cercano', '1 mark: e.g. «Aplaude cuando te lo pida el cuerpo»', '1 mark: muestra que hay pocas reglas y que el público es bienvenido']),
      ],
    },
    compare: [
      short('El concierto del jueves en el texto B se parece a la historia de Louis (vídeo). Da dos parecidos.', 2, ['1 mark each, up to 2: un pianista joven, de poco más de 20 años; toca a Beethoven; se acerca al público / conecta con él']),
      short('¿Qué diría Julia Marín (texto A) del festival del texto B? Justifica con dos detalles del festival.', 3, ['1 mark: le gustaría', '1 mark each, up to 2: se puede aplaudir cuando se quiere; hay pocas reglas y se explican; se puede preguntar; los jóvenes y los bebés son bienvenidos']),
      short('Louis (vídeo) y Julia (texto A) quieren acercar la música clásica a los jóvenes. Compara sus ideas.', 3, ['1 mark: Louis usa las redes y compara a Beethoven con el pop', '1 mark: Julia critica las reglas y el ambiente de los auditorios', '1 mark: punto en común: lo importante es la emoción']),
    ],
    writing: [
      { task: 'Escribe una crítica para la web de tu instituto sobre un concierto o un artista que ha sorprendido a tu generación.', must: ['quién es y qué hace', 'por qué conecta con los jóvenes', 'tu valoración personal'] },
      { task: 'Tu ciudad quiere atraer a más jóvenes a sus teatros y auditorios. Escribe una carta al responsable de cultura.', must: ['por qué los jóvenes no van', 'al menos tres propuestas', 'cómo las redes sociales pueden ayudar'] },
    ],
  },

  {
    id: 'es-p-ropa', subject: 'spanish', phase: 'proficient', context: 'Globalization and sustainability',
    video: {
      id: 'PEfuCY8GZCg',
      title: 'La UE prohíbe destruir ropa nueva',
      channel: 'DW Español',
      info: 'Un reportaje de DW sobre una nueva norma europea que prohíbe a las grandes empresas destruir la ropa que no se vende.',
      facts: [
        short('¿Qué produce la empresa Olymp?', 1, ['Camisas para hombre.']),
        short('¿Qué hace Olymp con los productos devueltos?', 1, ['Los reacondiciona / repara y los vende de nuevo.']),
        short('¿Qué tendrán que informar las grandes empresas? Da dos cosas.', 2, ['1 mark each, up to 2: cuánto destruyen; por qué lo hacen; cómo eliminan los productos']),
        pick('¿Cuántas toneladas de textiles nuevos se destruyen al año en la UE?', ['hasta 600.000', 'hasta 25.000', 'hasta 60.000', 'hasta 6 millones']),
        short('¿Qué tipo de ropa inunda el mercado europeo?', 1, ['Ropa barata y de baja calidad / la moda rápida.']),
        pick('Según la UE, ¿cuántas prendas vendidas se destruyen sin usar?', ['una de cada diez', 'una de cada dos', 'una de cada cien', 'una de cada cinco']),
        short('¿Desde hace cuánto tiempo repara productos la empresa WKS?', 1, ['Desde hace más de 60 años.']),
        ...trueFalse('La moda rápida es fácil de reparar.', false),
        short('¿Qué hace la empresa Altex?', 1, ['Recicla residuos textiles para que la industria los use de nuevo.']),
        short('¿Adónde se exporta normalmente la ropa que no se puede reutilizar? Da dos continentes.', 2, ['1 mark: Asia', '1 mark: África']),
        short('¿Qué cobra la UE desde julio por los envíos de menos de 150 euros? ¿Qué efecto tiene?', 2, ['1 mark: tres euros', '1 mark: llegan menos paquetes']),
      ],
      analysis: [
        pick('¿Qué tipo de documento es?', ['un reportaje informativo', 'un anuncio de camisas', 'un discurso de un político', 'un vídeo de moda']),
        short('El reportaje empieza con Olymp, una empresa de camisas caras. ¿Por qué?', 2, ['1 mark: da un ejemplo concreto de una empresa afectada', '1 mark: muestra que reparar y vender de nuevo es posible']),
        short('Se comparan 600.000 toneladas con 25.000 camiones «a lo largo de 500 kilómetros». ¿Por qué?', 2, ['1 mark: es difícil imaginar una cifra tan grande', '1 mark: la imagen hace el problema más visible / impactante']),
        short('Varias personas tienen dudas sobre la norma. Explica dos de sus argumentos.', 2, ['1 mark each, up to 2: más burocracia; la ropa es demasiado barata; es difícil de controlar; la destrucción puede hacerse fuera de la UE']),
        short('Analiza la frase «Hoy moda, mañana basura».', 3, ['1 mark: estructura corta y paralela, fácil de recordar', '1 mark: contraste entre algo deseado y algo sin valor', '1 mark: critica la velocidad del consumo']),
        short('¿Por qué el reportaje visita también empresas como WKS y Altex?', 2, ['1 mark: muestran alternativas reales', '1 mark: pero también sus límites (la moda rápida no se puede reparar / cuesta dinero)']),
        short('¿Qué crítica hace el reportaje a la exportación de ropa usada?', 2, ['1 mark: el problema solo se traslada a otros países', '1 mark: los residuos terminan lejos, en Asia o África, sin resolver nada']),
        short('¿La norma es «solución o burocracia»? ¿Cómo responde el reportaje? Justifica con dos elementos.', 4, ['1 mark: una respuesta equilibrada / escéptica', '1 mark: un elemento positivo: transparencia, menos destrucción, la tasa ya reduce paquetes', '1 mark: un elemento negativo: excepciones, control difícil, burocracia lenta', '1 mark: conclusion: es un primer paso, pero no es suficiente']),
      ],
    },
    textA: {
      title: 'Texto A: El armario de mi abuela',
      info: 'Un texto personal en una revista.',
      body: `El armario de mi abuela
por Daniela Ortiz

Mi abuela murió en enero y, en marzo, abrimos su armario. Esperábamos necesitar una tarde entera. Tardamos veinte minutos.

Había seis vestidos, dos abrigos, cuatro faldas y una chaqueta azul que aparece en todas las fotos de mi infancia. Nada más. Cada prenda tenía un arreglo: un botón de otro color, un bajo cosido dos veces, un bolsillo nuevo. En el forro del abrigo gris encontramos una etiqueta escrita a mano: «Para Daniela, cuando sea mayor».

Esa noche volví a mi piso y miré mi propio armario. Conté 94 prendas. Algunas todavía tenían la etiqueta. No recordaba cuándo había comprado la mitad.

No quiero idealizar el pasado. Mi abuela tenía poca ropa porque tenía poco dinero, no por conciencia ecológica. Si hubiera podido, quizás habría comprado veinte vestidos. Pero entendía algo que yo había olvidado: que una prenda es el trabajo de alguien, y que tirarla es, en cierto modo, tirar esas horas.

Este invierno llevo su abrigo gris. Me queda un poco grande y la manga izquierda está gastada. En el trabajo, una compañera me preguntó de qué marca era. «Es de mi abuela», le dije. «¿Y eso dónde se compra?».`,
      questions: [
        short('¿Por qué tardaron solo veinte minutos?', 1, ['Su abuela tenía muy poca ropa.']),
        short('¿Qué muestran los arreglos de la ropa? Da un ejemplo.', 2, ['1 mark: reparaba y cuidaba la ropa', '1 mark: e.g. un botón de otro color; un bajo cosido dos veces; un bolsillo nuevo']),
        short('Compara el armario de la abuela con el de Daniela.', 2, ['1 mark: la abuela tenía pocas prendas, muy usadas', '1 mark: Daniela tiene 94, algunas sin estrenar']),
        ...trueFalse('Según Daniela, su abuela tenía poca ropa para proteger el planeta.', false, 'no por conciencia ecológica'),
        short('Explica la idea «tirarla es, en cierto modo, tirar esas horas».', 2, ['1 mark: cada prenda representa el trabajo de una persona', '1 mark: desperdiciar ropa es no respetar ese trabajo']),
        short('Analiza el efecto del diálogo final.', 3, ['1 mark: la compañera no entiende / piensa que es una marca', '1 mark: ironía y humor: lo que tiene más valor no se compra', '1 mark: resume el contraste entre consumo y memoria']),
      ],
    },
    textB: {
      title: 'Texto B: Guía de la etiqueta',
      info: 'Un artículo de una organización de consumidores.',
      body: `APRENDE A LEER UNA ETIQUETA

Antes de mirar el precio, mira la etiqueta. En treinta segundos puedes saber mucho sobre una prenda.

1. EL MATERIAL
El algodón orgánico, el lino y la lana duran más. El poliéster es barato, pero suelta microplásticos cada vez que lo lavas.

2. EL PAÍS
«Hecho en…» solo indica dónde se cosió la prenda, no de dónde viene la tela. Una camiseta «hecha en Europa» puede haber viajado por tres continentes.

3. LAS PALABRAS VERDES
Cuidado con «eco», «consciente» o «natural» sin un sello oficial. Muchas veces son publicidad: esto se llama ecopostureo, o greenwashing.

4. LAS INSTRUCCIONES
Lavar a 30 grados y secar al aire alarga la vida de la ropa y gasta menos energía.

LA REGLA DE ORO
La prenda más ecológica es la que ya tienes en el armario.

¿Tienes dudas sobre una marca? Escríbele y pregunta dónde y cómo se fabrica. Su respuesta, o su silencio, también es información.`,
      questions: [
        short('¿Qué problema tiene el poliéster?', 1, ['Suelta microplásticos en cada lavado.']),
        short('¿Por qué puede ser engañoso «Hecho en Europa»?', 2, ['1 mark: solo indica dónde se cosió', '1 mark: los materiales pueden venir de muy lejos']),
        short('Explica qué es el ecopostureo con un ejemplo del texto.', 2, ['1 mark: una empresa finge ser ecológica', '1 mark: e.g. usar «eco» o «natural» sin un sello oficial']),
        pick('¿Qué consejo da la guía sobre el lavado?', ['lavar a 30 grados', 'lavar todos los días', 'usar agua caliente', 'usar la secadora']),
        short('Explica «la regla de oro».', 2, ['1 mark: no comprar es mejor que comprar algo ecológico', '1 mark: hay que usar más la ropa que ya tenemos']),
        short('¿Por qué el silencio de una marca «también es información»?', 2, ['1 mark: si no responde, quizás esconde algo', '1 mark: la transparencia muestra si una marca es responsable']),
        short('Identifica dos elementos que hacen la guía útil y fácil de usar.', 2, ['1 mark each, up to 2: la lista numerada; los títulos; imperativos («mira», «escríbele»); frases cortas; ejemplos concretos; la regla de oro']),
      ],
    },
    compare: [
      short('El reportaje dice que la moda rápida «no se puede reparar». ¿En qué es diferente la ropa de la abuela de Daniela (texto A)?', 2, ['1 mark: estaba hecha para durar y se podía arreglar', '1 mark: tenía un botón cambiado, un bajo cosido, un bolsillo nuevo']),
      short('¿Puede la guía del texto B ayudar a reducir el problema del vídeo? Da dos ejemplos.', 3, ['1 mark each, up to 2: elegir materiales que duran más; usar la ropa que ya tenemos; desconfiar de la publicidad verde; preguntar a las marcas', '1 mark: link: si se compra menos y mejor, hay menos ropa para destruir']),
      short('«Una prenda es el trabajo de alguien» (texto A). ¿Qué dirían los autores del texto A y del vídeo sobre destruir ropa nueva? Compara.', 3, ['1 mark: Daniela: es tirar las horas de trabajo de una persona', '1 mark: vídeo: es un problema de residuos, de economía y de leyes', '1 mark: punto en común: los dos critican el despilfarro, uno desde lo personal y otro desde lo político']),
    ],
    writing: [
      { task: 'Escribe una carta al Parlamento Europeo sobre la ley que prohíbe destruir ropa nueva.', must: ['por qué es importante', 'los problemas que puede tener', 'una propuesta para mejorarla'] },
      { task: 'Escribe un artículo de opinión para la revista de tu instituto: «¿Quién debe cambiar: las marcas o nosotros?»', must: ['la responsabilidad de las empresas', 'la responsabilidad de los consumidores', 'tu conclusión, con un ejemplo concreto'] },
    ],
  },
]
