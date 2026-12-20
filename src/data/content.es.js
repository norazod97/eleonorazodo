// Traducción al español. Aquí solo están los textos: enlaces, imágenes y
// nombres vienen de content.js. Las listas siguen el mismo orden que en inglés.

export default {
  cv: {
    pdf: 'cv/Eleonora_Zodo_CV_ES.pdf',
    pdfName: 'Eleonora_Zodo_CV_ES.pdf',
  },

  profile: {
    tagline: 'Investigadora en colaboración humano-robot:\ninvestigo cómo interactúan las personas con la IA física.',
    keepTogether: ['colaboración humano-robot', 'la IA física'],
    offer: {
      title: 'Lo que ofrezco a mi empleador:',
      items: [
        'Capacidad de aprendizaje y honestidad intelectual, con un enfoque curioso y reflexivo.',
        'Pensamiento lateral para resolver problemas de forma creativa.',
        'Experiencia en equipos diversos (en edad, especialidad, nacionalidad y trayectoria vital), con una actitud sensible, colaborativa y abierta.',
      ],
    },
  },

  story: {
    intro: 'Una visión que fue creciendo por el camino, conocimientos construidos paso a paso.',
    path: [
      {
        place: 'Milán, Italia',
        when: 'Una ventosa tarde de finales de verano del ’97…',
        text: 'Nací y crecí en Milán — pero nadie me enseñó a ser una **fashion victim**.',
        image: { alt: 'La cúpula de cristal de la Galleria Vittorio Emanuele II de Milán, vista desde abajo' },
      },
      {
        place: 'Düsseldorf, Alemania',
        when: 'A los 21, hora de dejar el nido…',
        text: 'Gracias a una **beca Erasmus**, cursé el 3.º semestre de mi **grado en Ciencias y Técnicas Psicológicas** en la Universidad Heinrich Heine y aprendí **alemán**.',
        image: { alt: 'Una bola de cristal que refleja el perfil de Düsseldorf y la Rheinturm al atardecer' },
      },
      {
        place: 'Trento, Italia',
        when: 'Huyendo del covid, escondida en valles remotos…',
        text: 'A los 23 me admitieron en el **máster en Interacción Persona-Ordenador** de la Universidad de Trento: junto con otros 25 estudiantes, aprendí a integrar los **factores humanos** en el diseño tecnológico y recorrí los **Dolomitas**.',
        image: { alt: 'Picos escarpados de los Dolomitas sobre un refugio de madera y prados verdes' },
      },
      {
        place: 'Viena, Austria',
        when: 'Un 2.º Erasmus a los 24, justo al otro lado de la frontera…',
        text: 'Gané una beca para estudiar un semestre en la **TU Wien** y luego – tras una breve pausa como **becaria** en una agencia digital italiana – volví a esta preciosa capital para escribir una **tesis de investigación sobre colaboración humano-robot** en el Instituto Austriaco de Tecnología.',
        image: { alt: 'La colorida fachada de la Hundertwasserhaus de Viena' },
      },
      {
        place: 'Brisbane, Australia',
        when: 'Lo bastante valiente para empezar un doctorado a los 26…',
        text: 'Con el título de máster en el bolsillo, volé a las antípodas para continuar mi investigación en el **Australian Cobotics Centre**, bajo el **sol**. Después de mi primer año, volví a Europa y elegí un camino más aplicado con el Engineering Doctorate en la TU/e.',
        image: { alt: 'Palmeras y la laguna de South Bank con los rascacielos de Brisbane' },
      },
      {
        place: 'Eindhoven, Países Bajos',
        when: 'Pasando a una investigación más aplicada…',
        text: 'Ahora estoy en la recta final de un [Engineering Doctorate in Designing Human-System Interaction](https://www.tue.nl/en/education/graduate-school/engd-designing-human-system-interaction/) en la TU/e de Eindhoven, y me doy cuenta de que **nunca se deja de aprender**.',
        image: { alt: 'El Evoluon de Eindhoven, con forma de platillo volante, iluminado de azul por la noche' },
      },
    ],
    facts: {
      title: 'Actividades paralelas',
      gallery: [
        {
          alt: 'Eleonora con otros siete jóvenes delante del mural «Recharge Europe» del Foro Europeo de Alpbach',
          text: 'Soy miembro de la junta directiva del [Club Alpbach Italy](https://alpbach-italia.lovable.app/board) (antes Club Alpbach Trentino), al que me uní tras ganar una beca para participar en el [Foro Europeo de Alpbach 2022](https://www.alpbach.org/). He desempeñado las funciones de social media manager y de fundraising & alumni engagement.',
        },
        {
          alt: 'Un gran grupo de scouts sentados juntos en una plaza adoquinada frente a una iglesia con cúpula',
          text: 'A los 9 años me uní al [CNGEI](https://cngei.it/), el movimiento scout laico de Italia. Ya de adulta, fui monitora scout voluntaria para chicos y chicas de 8 a 16 años. **Scout una vez, scout para siempre.**',
        },
        {
          alt: 'Amigos sonriendo alrededor de una mesa preparada para una cena italiana, bajo banderines con los colores de Italia',
          text: 'Formo parte de la comunidad [Donatues](https://donatues.com/): de vez en cuando me gusta organizar una **cena italiana** para estudiantes **neurodivergentes** en el campus de la TU/e.',
          note: 'Rostros difuminados a petición de algunas de las personas retratadas.',
        },
        {
          alt: 'Foto de grupo en un patio de azulejos, con varias personas sosteniendo un collage de papel dibujado a mano',
          text: 'En 2026 fui seleccionada junto con otros 24 jóvenes agentes de cambio para la 3.ª edición de la [Académie des Talents Méditerranéens](https://www.academie-des-talents-med.com/en) (ATM), con formación en línea, en Marsella y en Túnez. Mi proyecto con la cooperativa Maroc Nature Culture promueve el **turismo responsable en el Marruecos rural** y forma a mediadores culturales y guías turísticos de la diáspora marroquí en Europa. Lo presento en [este episodio de pódcast](https://www.radiogrenouille.com/tous-les-episodes/atm-podcast-sustainable-tourism/), en mi mal francés.',
        },
      ],
    },
  },

  projects: [
    {
      title: 'Reforzar la autonomía y la competencia de los soldadores frente a la automatización',
      subtitle: 'Diseñar interfaces hombre-máquina para controlar células multirrobot de soldadura por arco a medida',
      tags: ['Colaboración humano-robot', 'Fabricación centrada en las personas', 'Diseño de HMI', 'Investigación de usuarios con métodos mixtos'],
      location: 'Eindhoven, Países Bajos',
      summary:
        'Un estudio con entrevistas, una encuesta y experimentos sobre cómo las células de soldadura multirrobot impulsadas por IA cambiarán la práctica de los soldadores, y cómo el diseño de un sistema Human-in-the-Loop puede apoyar su bienestar psicológico.',
      role: 'Engineering Doctorate (EngD) Trainee',
      funding: {
        before: 'El proyecto COROB (Cooperative robotics powered by AI and data for flexible production cells) está financiado por el programa ',
        linkText: 'Horizon Europe',
        after: ' de la UE en virtud del acuerdo de subvención n.º 101120640. Sin embargo, los puntos de vista y opiniones expresados son únicamente los del autor o autores y no reflejan necesariamente los de la Unión Europea. Ni la Unión Europea ni la autoridad que concede la ayuda pueden ser considerados responsables de ellos.',
      },
      problem:
        'La integración de modelos avanzados de Machine Learning (ML) para impulsar los robots va a convertir a soldadores cualificados en supervisores pasivos de procesos automatizados. La automatización promete mejorar la seguridad y la productividad, pero la investigación apenas ha explorado su impacto en las necesidades psicológicas de los trabajadores.\n¿Cómo puede la interfaz humano-máquina apoyar la sensación de control y competencia de los soldadores sobre el ensamblaje automatizado y permitirles resolver los fallos de raíz?',
      roleDetail: [
        'Realicé la investigación contextual y la entrevista a un experto en el centro de I+D de [LORTEK](https://www.lortek.es/en) para entender el funcionamiento de una celda multirrobot para soldar componentes a medida e idear una solución HITL (human-in-the-loop).',
        'Distribuí una encuesta basada en escenarios a expertos en automatización de la fabricación (del consorcio COROB) para estimar la futura experiencia de usuario del operario de las celdas robóticas.',
        'Realicé grupos focales basados en escenarios (con user personas y el flujo de trabajo como sondas) para identificar posibles problemas relacionados con la adopción de los robots por parte de los usuarios finales.',
        'Analicé los datos a través del marco METUX ([Peters & Hollanek, 2025](https://dl.acm.org/doi/10.14236/ewic/BCSHCI2025.1)) y traduje los hallazgos en pautas para el diseño de la interfaz.',
      ],
      outcomes: [
        'Mapeé los puntos de fricción al pasar de la soldadura manual a la robotizada.',
        '5 implicaciones de diseño (p. ej., incorporación progresiva, puntos de aprobación de las decisiones basadas en IA, alertas con resolución guiada de errores).',
        'Módulo de interfaz low-code para entrenar modelos de ML para la detección de defectos (concepto).',
      ],
      background: [
        { label: 'Contexto', text: '[COROB](https://corob-project.eu/), un proyecto europeo Horizon Europe que desarrolla dos células multirrobot impulsadas por IA: soldadura por arco sin utillaje (GMAW) y reparación de herramientas mediante fabricación aditiva por arco e hilo (WAAM). Mi equipo en la [TU/e](https://corob-project.eu/2024/08/19/meet-the-consortium-eindhoven-university-of-technology-tu-e/) lideró el diseño y la evaluación de la UX centrados en las personas de la plataforma digital COROB.' },
        { label: 'Alcance del proyecto', text: 'Explorar cómo la adopción de los robots transformará las prácticas de trabajo manual de los operarios y cómo debería diseñarse la interfaz persona-máquina para apoyar sus necesidades psicológicas básicas.' },
        { label: 'Método', text: 'Caso de estudio de diseño ([Wulf et al., 2011](https://doi.org/10.1145/1958824.1958902)) con métodos de investigación cualitativos y cuantitativos. Analicé los datos recogidos de forma inductiva y deductiva desde la perspectiva del marco METUX ([Peters & Hollanek, 2025](https://dl.acm.org/doi/10.14236/ewic/BCSHCI2025.1)) para anticipar cómo la adopción de los robots afectará al sentido de autonomía y competencia de los operarios.' },
      ],
      process: [
        {
          title: 'Base de conocimiento',
          imageCaption: 'Mapa de los dispositivos edge para derivar el reparto de tareas y el flujo de trabajo del usuario.',
          short: 'Revisé publicaciones científicas y la documentación técnica del consorcio COROB.',
          paragraphs: [
            'Revisé la documentación del proyecto COROB para **mapear** las **funciones y limitaciones** de las **dos células multirrobot** en su nivel de madurez tecnológica (TRL) previsto y derivar una configuración Human-in-the-Loop realista. El objetivo era definir el papel de los soldadores como futuros usuarios pioneros de la tecnología e identificar qué competencias son necesarias para configurar, supervisar e inspeccionar la calidad final de los procesos automatizados, y qué funciones debería integrar la interfaz para facilitar el control del proceso.',
            'Para maximizar la seguridad y la eficiencia, humanos y robots comparten espacio de trabajo y objetivo, pero actúan de forma secuencial: la programación de tareas corresponde a una colaboración secuencial ([Park et al., 2025](https://www.sciencedirect.com/science/article/pii/S0278612525002390)). Mi revisión de publicaciones recientes relevantes reveló la **falta de estudios** que tengan en cuenta los **factores humanos** y las **dimensiones psicológicas de la experiencia de usuario (UX)** al desarrollar HMI y diseñar la arquitectura de sistemas human-in-the-loop.',
          ],
        },
        {
          title: 'Investigación contextual',
          short: 'Visité el [centro de I+D de LORTEK](https://www.lortek.es/en) para hacer shadowing del personal que trabaja en el desarrollo de las células de soldadura por arco.',
          paragraphs: [
            'En el [centro de I+D de LORTEK](https://www.lortek.es/en), el principal socio del proyecto, acompañé al personal (shadowing) en las células de soldadura por arco y en el laboratorio de ensayos destructivos, observando cómo el entorno físico condiciona la producción y su interacción con las herramientas digitales. El objetivo era comprender lo que suponía la transición de procesos de fabricación manuales a automatizados y fundamentar en la investigación de campo el diseño de una interfaz rica en datos para las celdas multirrobot. Realicé una entrevista semiestructurada a un antiguo soldador manual que hoy trabaja como técnico de soldadura robotizada, con la mediación de un ingeniero de investigación júnior que ayudó a traducir del inglés al español/euskera (y viceversa) cuando hizo falta.',
            'Mediante la codificación abierta identifiqué temas como el paso del oficio tácito a una indagación basada en datos, la ganancia en seguridad y productividad frente a la pérdida del oficio artesanal, la barrera de una preparación que requiere mucho tiempo y de una ejecución rígida del montaje, y la mejora de competencias mediante la mentoría de expertos en automatización.',
          ],
        },
        {
          title: 'Encuesta',
          short: 'Encuesté a 12 expertos en automatización industrial y soldadura, reclutados a través del [consorcio COROB](https://corob-project.eu/meet-the-consortium/), para investigar la aceptación y la percepción de la tecnología y recoger opiniones sobre el reparto de tareas y las modalidades de interacción propuestos.',
          chart: {
            title: 'Resultados de la encuesta',
            subtitle: 'Medias sobre 7. N = 12, medido en una escala Likert de 5 puntos y reescalado linealmente a una escala de 7 puntos, el formato original de TAM-R y HUROX. Las puntuaciones más altas indican una actitud más favorable hacia la tecnología.',
            caption: 'Las implicaciones éticas y sociales (miedo a perder el empleo y el contacto con compañeros) están invertidas: una puntuación alta indica poca preocupación. Tres ítems de la ATI también están invertidos: usar la tecnología por elección, interés por cómo funciona un sistema e ir más allá de lo básico.',
            groups: [
              {
                title: 'Afinidad tecnológica (ATI)',
                items: [
                  { label: 'Probar nuevas funciones', desc: 'Me gusta probar las funciones de los nuevos sistemas técnicos.' },
                  { label: 'Explorar los sistemas a fondo', desc: 'Me gusta ocuparme de los sistemas técnicos con mayor detalle.' },
                  { label: 'Interés por cómo funciona un sistema', desc: 'Me basta con que un sistema técnico funcione; no me importa cómo ni por qué.' },
                  { label: 'Entender cómo funciona un sistema', desc: 'Intento entender cómo funciona exactamente un sistema técnico.' },
                  { label: 'Aprovechar un sistema al máximo', desc: 'Intento aprovechar al máximo las capacidades de un sistema técnico.' },
                  { label: 'Conocer nuevos sistemas', desc: 'Disfruto dedicando tiempo a familiarizarme con un nuevo sistema técnico.' },
                  { label: 'Ir más allá de lo básico', desc: 'Me basta con conocer las funciones básicas de un sistema técnico.' },
                  { label: 'Probar sistemas nuevos', desc: 'Cuando tengo delante un sistema técnico nuevo, lo pruebo a fondo.' },
                  { label: 'Usar la tecnología por elección', desc: 'Me ocupo de los sistemas técnicos sobre todo porque tengo que hacerlo.' },
                ],
              },
              {
                title: 'Aceptación tecnológica (TAM-R)',
                items: [
                  { label: 'Norma subjetiva', desc: 'Sentir que las personas importantes para mí creen que debería usar los robots.' },
                  { label: 'Autoeficacia', desc: 'Sentirme capaz de manejar los robots.' },
                  { label: 'Implicación ética (miedo a perder el empleo)', desc: 'Temer que los robots puedan quitarme el trabajo.' },
                  { label: 'Implicación social (miedo a perder el contacto con compañeros)', desc: 'Temer que trabajar con los robots reduzca el contacto con los compañeros.' },
                  { label: 'Seguridad percibida', desc: 'Sentir seguridad al trabajar cerca de los robots.' },
                  { label: 'Intención de uso', desc: 'Tener la intención de usar los robots cuando estén disponibles.' },
                  { label: 'Demostrabilidad de resultados', desc: 'Poder explicar a otros las ventajas de usar los robots.' },
                  { label: 'Relevancia para el trabajo', desc: 'Considerar los robots relevantes para mi trabajo.' },
                  { label: 'Disfrute percibido', desc: 'Encontrar agradable trabajar con los robots.' },
                  { label: 'Calidad del resultado', desc: 'Esperar que los robots realicen un trabajo de alta calidad.' },
                  { label: 'Utilidad percibida', desc: 'Esperar que los robots mejoren mi rendimiento laboral.' },
                  { label: 'Seguridad laboral', desc: 'Esperar que los robots reduzcan los riesgos para la salud y el esfuerzo físico en el trabajo.' },
                  { label: 'Comportamiento de uso', desc: 'Esperar usar los robots con regularidad en el trabajo diario.' },
                  { label: 'Facilidad de uso percibida', note: 'moderada', desc: 'Encontrar los robots fáciles de manejar.' },
                  { label: 'Imagen', desc: 'Esperar que usar los robots aumente mi prestigio entre los compañeros.' },
                  { label: 'Protección de datos', note: 'clara preocupación', desc: 'No querer que el robot registre información personal.' },
                ],
              },
              {
                title: 'Experiencia humano-robot (HUROX)',
                items: [
                  { label: 'Satisfacción', desc: 'Estar a gusto trabajando junto a los robots.' },
                  { label: 'Facilidad de aprendizaje', desc: 'Poder usar el sistema desde el primer contacto y dominarlo con la práctica.' },
                  { label: 'Controlabilidad', desc: 'Sentir que se tiene el control de los robots.' },
                  { label: 'Confianza', desc: 'Creer que los robots funcionarán como se espera sin dañar a nadie.' },
                ],
              },
            ],
          },
          paragraphs: [
            'Para triangular, distribuí una encuesta online a través de los socios del consorcio COROB, en inglés, castellano y griego. Los 12 encuestados eran ingenieros, soldadores y técnicos del sector de la fabricación, todos hombres de 21 a 41 años con hasta más de 10 años de experiencia. Se imaginaron manejando una célula de soldadura multirrobot y completaron las escalas Affinity for Technology Interaction (ATI; [Franke et al., 2019](https://ati-scale.org/)), TAM Reloaded (TAM-R; [Bröhl et al., 2016](https://link.springer.com/chapter/10.1007/978-3-319-40548-3_16)) y HUROX ([Apraiz et al., 2023](https://www.researchgate.net/publication/375406376_Development_and_validation_of_Human-Robot_Experience_HUROX_questionnaire_for_industrial_collaborative_contexts)), además de preguntas abiertas sobre interacción y visualización de datos. Combiné las escalas para medir **dimensiones de UX de nivel superior**, excluyendo los constructos que se solapaban. Las tres son **escalas psicométricas** validadas.',
            'Los encuestados esperaban una **alta satisfacción**, es decir, *estar a gusto trabajando junto a los robots* (M = 5,67/7), y una **buena facilidad de aprendizaje**, es decir, *poder usar el sistema desde el primer contacto y dominarlo con la práctica* (5,13). Puntuaron **más bajo** la **controlabilidad**, es decir, *sentir que controlan los robots* (4,92), y sobre todo la **confianza**, es decir, *creer que los robots funcionarán como se espera sin dañar a nadie* (4,38). La **preocupación** más clara fue la **protección de datos**, es decir, *no querer que el robot registre información personal* (2,38).',
          ],
        },
        {
          title: 'Grupos focales',
          short: 'Organicé talleres de design fiction con expertos del sector para reflexionar de forma crítica sobre la futura adopción de los robots en nuevos entornos y recoger las necesidades y los puntos de dolor de los usuarios.',
          paragraphs: [
            'Los intentos de visitar en persona empresas de soldadura y escuelas locales no tuvieron éxito, así que organicé **dos grupos focales online basados en escenarios**:\n- **Participantes de COROB** (30 min): un ingeniero sénior de automatización, dos investigadores en digitalización y control robótico, un arquitecto de datos IIoT y un ingeniero de software con experiencia en antropología.\n- **Expertos externos** (75 min), reclutados a través de mi red profesional: un consultor de transformación digital en el sector del metal y antiguo soldador, un consultor UX/UI con doctorado en HRI y un científico sénior en HRI.',
            'Los participantes recorrieron sondas del flujo de trabajo de cada célula y cuatro personas ficticias, desde un soldador sénior con 30 años de experiencia hasta un joven ingeniero de robótica, y debatieron en qué momentos los operarios sentirían o no que tienen el control.',
          ],
        },
        {
          title: 'Análisis de datos y síntesis con el marco METUX',
          imageCaption: 'Mi póster y yo en NordiCHI ’26.',
          link: { label: 'Ver el póster de congreso' },
          short: 'Analicé los datos recogidos en cada fase para anticipar cómo la adopción inicial de los robots en una interacción orientada a la tarea afecta a la autonomía y la competencia percibidas por los usuarios (mediante la matriz METUX).',
          paragraphs: [
            'Triangulé los hallazgos de las tres fuentes y los relacioné con la autonomía, la competencia y el vínculo mediante el **marco METUX** (Motivation, Engagement and Thriving in UX; [Peters & Hollanek, 2025](https://dl.acm.org/doi/10.14236/ewic/BCSHCI2025.1)). METUX describe si una tecnología – y su diseño – satisface o frustra, y cómo, tres necesidades psicológicas básicas: **autonomía**, es decir, sentir capacidad de acción y que uno respalda sus propios actos (autoaprobación), con control sobre ellos; **competencia**, es decir, sentirse capaz, eficaz y con posibilidad de crecer; y **vínculo**, es decir, sentirse conectado socialmente y parte de un grupo. De las seis esferas de experiencia tecnológica de la matriz METUX, me centré en tres: **adopción**, **interfaz** y **tarea**. Destacaron tres temas:\n- La incorporación y la preparación son grandes barreras para la adopción.\n- La experiencia tácita en soldadura y las competencias en robótica son complementarias, no intercambiables.\n- Los operarios quieren transparencia y la última palabra en las decisiones basadas en IA (predicciones).',
            'Traduje estos hallazgos, fundamentados en la investigación de campo, en 5 implicaciones de diseño:\n1. Ofrecer incorporación a los nuevos operarios (tutorial y chatbot basado en LLM).\n2. Permitir a los operarios configurar el ensamblaje y guiarlos en ello, en particular en el caso de nuevos lotes personalizados.\n3. Mostrar los parámetros esenciales del proceso y mensajes de error explícitos con causas probables y pasos de resolución (mediante un asistente), basados en el registro de actividad de operarios expertos.\n4. Mostrar claramente las opciones para anular la actividad de los robots y los puntos de control que requieren la intervención del operario en las decisiones críticas.\n5. Involucrar a los operarios en el entrenamiento de los algoritmos de ML mediante soluciones low-code para la detección y clasificación de defectos.',
          ],
        },
        {
          title: 'Concepto de interfaz',
          short: 'Creé un mock-up de la plataforma digital de COROB (HMI).',
          paragraphs: [
            'En paralelo a la investigación con usuarios que definió la experiencia de usuario (UX) prevista, trabajamos en el **mock-up de la interfaz web**. Créditos a [Yuanyuan Wu](https://www.linkedin.com/in/yuanyuan-wu-974a79301/), que contribuyó a desarrollar el sistema de diseño como parte de su Final Master Project en Industrial Design de la TU/e.',
            'Como miembro del equipo, me centré en el diseño del **módulo de inspección de calidad**. La función actúa como una herramienta low-code que permite a los expertos en soldadura entrenar modelos de ML para la detección de defectos. Se basa en la solución de Active Learning que desarrollaron socios de COROB. Los soldadores anotan los datos captados durante el proceso, validando los defectos detectados y añadiendo otros nuevos, de modo que su experiencia sigue siendo central.',
          ],
          after: [
            'Iteramos el mock-up de la V1.0 a la V2.2 en evaluaciones heurísticas con los socios de COROB, asegurando que se ajustara a las pautas de Frijns y Schmidbauer ([Frijns & Schmidbauer, 2021](https://link.springer.com/content/pdf/10.1007/978-3-030-85613-7_28.pdf)). El entregable público [D3.3 “Human-centred UX Design and Evaluation”](https://corob-project.eu/wp-content/uploads/2026/05/COROB_D3.3_Human-centred-UX-Design-and-Evaluation_v1.0.pdf) documenta el concepto y las pantallas. El mock-up sirvió de referencia para la plataforma digital real, desarrollada por los [beneficiarios del consorcio COROB](https://corob-project.eu/beneficiaries/) como parte de la solución CAN-IA. Los vídeos de abajo muestran un avance de la plataforma implementada.',
          ],
        },
      ],
      nextSteps: [
        'Estoy trabajando en un prototipo funcional de la interfaz (con frameworks modernos de desarrollo front-end) que pueda conectarse al gemelo digital de las células multirrobot mediante protocolos industriales de red IIoT. Integraré en el diseño del prototipo nueva literatura sobre la aplicación del ML a la automatización de la soldadura por arco a medida y exploraré soluciones de IA explicable para mejorar la comprensión del usuario de las predicciones de la IA.',
        'Lo probaré en un estudio de laboratorio de Mago de Oz con los grupos de usuarios objetivo.',
        'Compararé dos configuraciones que difieren en el tipo de asistencia ofrecida al usuario.',
        'Evaluaré la UX con escalas validadas para medir la calidad de la colaboración humano-robot y de la interacción humano-IA.',
      ],
    },
    {
      "title": "Leer la mente del robot",
      "subtitle": "Investigar la visualización de las intenciones del robot en la colaboración humano-robot",
      "location": "Brisbane, Australia",
      "summary": "El primer año de un doctorado sobre cómo los robots colaborativos pueden comunicar su estado y sus intenciones a los equipos que trabajan con ellos, en la cirugía ortopédica y en la fabricación de dispositivos médicos.",
      "role": "Doctoranda",
      "methods": "Revisión de la literatura, observación no participante",
      "outcomes": ["El borrador de mi propuesta de investigación doctoral, aceptado en la confirmación de candidatura."],
      "results": [
        "Redacté mi propuesta de investigación doctoral, en torno a la pregunta de investigación: *¿Cómo puede un robot utilizado en una aplicación colaborativa comunicar sus intenciones para aumentar la conciencia de los usuarios sobre el estado actual y las acciones futuras del sistema?*",
        "Superé mi primer hito, la confirmación de candidatura, y mi propuesta de investigación fue aceptada."
      ],
      "tags": [
        "Colaboración humano-robot",
        "Cirugía asistida por robot",
        "Revisión de la literatura",
        "Observación no participante"
      ],
      "problem": "Los robots median cada vez más el trabajo en equipo de alto riesgo, como la cirugía ortopédica. Sin embargo, la investigación sobre cómo los robots comunican su estado y sus intenciones rara vez parte de las necesidades de los usuarios o del contexto de uso real.\n¿Cómo puede un robot utilizado en una aplicación colaborativa comunicar sus intenciones para aumentar la conciencia de los usuarios sobre el estado actual y las acciones futuras del sistema?",
      "roleDetail": [
        "Realicé una revisión de la literatura sobre la colaboración humano-robot en el quirófano y en la fábrica.",
        "Realicé una observación no participante en el quirófano para estudiar el uso de [Mako SmartRobotics](https://www.stryker.com/us/en/joint-replacement/systems/Mako_SmartRobotics_Overview.html) en cirugía ortopédica (colocación de implantes)."
      ],
      "background": [
        {
          "label": "Contexto",
          "text": "Doctorado en el [Australian Cobotics Centre](https://www.australiancobotics.com/), dentro de la School of Design de la QUT, en colaboración con Stryker y Cook Medical."
        },
        {
          "label": "Método",
          "text": "Diseño participativo dentro de un enfoque de Research through Design."
        }
      ],
      "process": [
        {
          "title": "Revisión de la literatura",
          "short": "La colaboración humano-robot en el quirófano y en la fábrica.",
          "paragraphs": [
            "Analicé estudios sobre la interacción humano-robot en el quirófano y en los talleres de producción, y sobre cómo los robots comunican sus intenciones.",
            "Los investigadores en HRC piden más estudios de campo longitudinales que impliquen a todas las partes interesadas en la adopción de la tecnología y tengan en cuenta el contexto de uso real, más allá de la interacción diádica humano-robot. A medida que personas sin conocimientos de ingeniería robótica dependen de los robots para su práctica profesional, estudiar los robots como tecnología interactiva se vuelve fundamental.",
            "En la cirugía asistida por robot, la investigación apenas ha explorado cómo la comunicación de las intenciones del robot mediante una o varias modalidades influye en la conciencia de los usuarios sobre el estado y el comportamiento del sistema. Probablemente se debe a la autonomía limitada de los robots quirúrgicos actuales: requieren la presencia conjunta de la tecnología y del cirujano, y sus efectores finales deben ser manejados o teleoperados por el cirujano para cumplir las medidas de seguridad y las normas de responsabilidad. Opie (2020) los describe con la metáfora del “Artista-Instrumento”: herramientas inteligentes que aún requieren la destreza manual de cirujanos expertos. Aun así, el estudio de cómo se transmiten los datos clínicos del robot al equipo quirúrgico cobra relevancia a medida que los robots quirúrgicos se vuelven más autónomos.",
            "En la fabricación, pocos estudios adoptaron un enfoque centrado en las personas para diseñar las HMI de los robots colaborativos. No implicaron a los usuarios finales en todas las fases del diseño de la HMI (ideación, codiseño y pruebas de usabilidad), o limitaron su investigación al laboratorio en lugar del contexto de uso real.",
            "La investigación sobre las intenciones de los robots se ha centrado sobre todo en robots de compañía, vehículos no tripulados y manipuladores industriales, normalmente en el laboratorio. Pocos estudios adoptaron un enfoque centrado en el usuario desde el inicio del desarrollo de la tecnología, y la mayoría se centró en los aspectos pragmáticos más que hedónicos de la experiencia de usuario y en la interacción entre una persona y un robot.",
            "Son los usuarios humanos quienes antropomorfizan a los robots y les atribuyen intencionalidad: estudios con humanoides indican que atribuir una postura intencional a un robot puede favorecer la adopción de la tecnología (Parenti et al., 2022).",
            "Pascher et al. (2023) revisaron los estudios sobre cómo los robots muestran sus intenciones a las personas, sobre todo en el entorno laboral. Distinguen entre intención de movimiento, intención de atención (señales que captan la atención humana), intención de estado (señales que muestran el estado interno del robot) e intención de instrucción (señales que envían una petición al usuario). La mayoría de los estudios transmite estas señales de forma visual, por ejemplo proyectándolas en el entorno (Andersen et al., 2016). Las señales visuales pueden combinarse con retroalimentación vibrotáctil o sonidos para asegurar que el mensaje se reciba enseguida. Los autores piden más estudios empíricos que pongan a prueba combinaciones de tipos de intención transmitidas de forma multimodal. [Holthaus et al. (2023)](https://doi.org/10.1145/3568162.3578631) propusieron una tipología de las señales comunicativas de los robots."
          ]
        },
        {
          "title": "Observación no participante",
          "imageCaptions": ["Visualización de la colocación preoperatoria del implante femoral en la interfaz gráfica de Mako SmartRobotics™, adaptada de Roche (2021).","Visualización de los límites virtuales que guían la resección ósea intraoperatoria en la interfaz gráfica de Mako SmartRobotics™, adaptada de Roche (2021)."],
          "short": "Observar Mako SmartRobotics en cirugía ortopédica (colocación de implantes) en el quirófano.",
          "paragraphs": [
            "La suite Mako SmartRobotics™ incluye una interfaz gráfica que muestra el plan intraoperatorio, con la precisión de la resección ósea y del posicionamiento del implante en tiempo real. Los cirujanos solo pueden mirar la pantalla de vez en cuando, ya que deben mantener la vista en la anatomía del paciente, y dependen de sus asistentes para que les lean en voz alta los datos del monitor.",
            "Observé el uso de Mako SmartRobotics durante artroplastias en el quirófano, analizando cómo la tecnología influye en la coordinación, la comunicación y la distribución de tareas dentro del equipo quirúrgico."
          ]
        },
        {
          "title": "Propuesta de investigación",
          "short": "La redacción de mi propuesta de investigación doctoral.",
          "paragraphs": [
            "Redacté mi propuesta de investigación doctoral, definiendo la pregunta de investigación y un plan de diseño participativo en tres fases: explorar, crear y evaluar. Fue aceptada en la confirmación de candidatura, mi primer hito."
          ]
        }
      ]
    },
    {
      subtitle: 'Diseño de una interfaz basada en proyección para la colaboración humano-robot en la inspección de calidad y el acabado semiautomatizados de superficies pulidas',
      tags: ['Colaboración humano-robot', 'Pruebas de usuario en RV', 'Fabricación centrada en las personas', 'Investigación de usuarios con métodos mixtos'],
      location: 'Viena, Austria',
      summary:
        'Una solución Human-in-the-Loop para semiautomatizar la inspección de calidad y el pulido de lavabos de cerámica, diseñada con y para los trabajadores de planta y evaluada en una simulación de realidad virtual.',
      role: 'Investigadora júnior en colaboración humano-robot',
      problem:
        'Inspeccionar la calidad y pulir la superficie de lavabos de cerámica para corregir defectos es una tarea manual físicamente exigente que requiere un conocimiento tácito desarrollado a lo largo de años de práctica. Unas pymes austriacas querían semiautomatizarla con un robot sin dejar de implicar a los operarios expertos.\n¿De qué manera pueden trabajadores y robots ejecutar la tarea manual de forma colaborativa, segura y eficiente, y que resulte natural?',
      roleDetail: [
        'Participé en la investigación contextual en [Lottmann](https://www.helopal.com/unternehmen/).',
        'Ayudé a modelar el nuevo escenario de tarea humano-robot.',
        'Dibujé los bocetos digitales de los cuatro conceptos de interacción.',
        'Realicé el estudio con usuarios en RV y el análisis de datos correspondiente.',
      ],
      outcomes: [
        'Un modelo de asignación de tareas basado en la práctica original y compatible con el entorno de trabajo de los trabajadores en planta.',
        'Cuatro configuraciones de interfaz para mediar la colaboración humano-robot, comparadas como cuatro condiciones en un experimento intrasujeto en RV (N = 28).',
        'Análisis de los hallazgos para identificar la configuración de interfaz óptima y orientar su desarrollo futuro.',
      ],
      background: [
        { label: 'Contexto', text: 'Proyecto insignia sobre la automatización de procesos de fabricación a medida, en cooperación con pymes austriacas ([Lottmann Fensterbänke](https://www.helopal.com/unternehmen/) y [Profactor](https://www.profactor.at/solution/automatisierung-fuer-die-flexible-fertigung/)).' },
        { label: 'Alcance del proyecto', text: 'Desarrollo de una solución de colaboración humano-robot para la semiautomatización de procesos de fabricación, con un enfoque centrado en el usuario que tiene en cuenta los factores contextuales.' },
        { label: 'Método', text: 'Investigación de usuarios con métodos mixtos, diseño centrado en las personas.' },
      ],
      process: [
        {
          title: 'Investigación contextual',
          short: 'Acompañé (shadowing) y entrevisté a artesanos trabajando en [Lottmann Fensterbänke](https://www.helopal.com/unternehmen/).',
          paragraphs: [
            'Para comprender las prácticas manuales concretas y situadas de los trabajadores responsables del control de calidad y el acabado de lavabos cerámicos, visité la fábrica de [Lottmann Fensterbänke](https://www.helopal.com/unternehmen/). Acompañé a los trabajadores durante la tarea (shadowing) y los entrevisté para identificar las buenas prácticas y las dificultades inherentes a la tarea manual, y observé cómo el entorno físico condiciona su trabajo. La planta es ruidosa y sucia, por lo que elegí una retroalimentación visual en lugar de auditiva para la interfaz.',
          ],
        },
        {
          title: 'Modelo de tarea',
          short: 'Modelé un escenario de colaboración humano-robot (HRC) sin vallas, en el que los artesanos de Lottmann realizan el control de calidad y el pulido con la ayuda de un cobot.',
          paragraphs: [
            'Sinteticé los datos recogidos durante la investigación contextual y revisé la literatura académica sobre el diseño de interfaces para controlar cobots industriales y semiautomatizar procesos de fabricación personalizada. Desarrollé el modelo de asignación de tareas para que se asemejara a la práctica original de los trabajadores y, a la vez, redujera el esfuerzo físico que exigía, confiando el pulido al robot.',
          ],
        },
        {
          title: 'Prototipado iterativo',
          imageCaption: 'Vista previa de la configuración C1 (ilustrativa).',
          short: 'Hice bocetos de 4 variantes de interacción basadas en proyección y los revisé de forma iterativa con ingenieros de investigación del AIT e ingenieros de Profactor hasta obtener una versión validada.',
          paragraphs: [
            'A partir del modelo de asignación de tareas, ideé una interfaz basada en proyección para mediar la ejecución de la tarea. El agente humano (HA) (es decir, el trabajador) y el agente robótico (RA) (es decir, el cobot) colaboran de forma fluida, pero aún secuencial: 1. El trabajador marca los defectos de la superficie con un lápiz, dibujando el perímetro de la zona que hay que pulir y la trayectoria que hay que seguir. 2. El sistema robótico escanea el lavabo y muestra las marcas detectadas mediante rectángulos azules que los usuarios pueden eliminar. 3. El trabajador define o ajusta parámetros como la presión y la trayectoria e inicia el pulido automatizado.',
            'Para diseñar a lo largo del espectro digital-físico, propuse dos medios que difieren en resolución y portabilidad: directamente sobre la pieza o en una pantalla táctil (es decir, como interfaz gráfica de usuario portátil – GUI), en cuatro configuraciones:\n- **C1:** marcar y editar sobre la pieza.\n- **C2:** marcar sobre la pieza, editar en la pantalla táctil.\n- **C3:** marcar en la pantalla táctil, editar sobre la pieza.\n- **C4:** marcar y editar en la pantalla táctil.',
            'Bosquejé las configuraciones digitalmente con Procreate. En sesiones periódicas de crítica de diseño, revisé y mejoré de forma iterativa las configuraciones bosquejadas hasta que ingenieros expertos en computación centrada en el ser humano las validaron.',
          ],
        },
        {
          title: 'Pruebas con usuarios',
          short: 'Desarrollé una simulación en RV en el [AIT Technology Experience Lab](https://www.ait.ac.at/en/technology-experience-lab) y la probé con 28 participantes para identificar la configuración óptima en términos de rendimiento en la tarea y experiencia de usuario (UX).',
          imageCaptions: ['Captura de pantalla ilustrativa de la configuración C3.', 'Captura de pantalla ilustrativa de la configuración C4.', ''],
          paragraphs: [
            'Con la ayuda de un ingeniero de software júnior, convertí mis bocetos digitales en una simulación de realidad virtual (RV) para reproducir y probar el escenario de uso de forma inmersiva. Desarrollamos la simulación en **Unity** para el visor **Varjo XR-3**, con un lápiz impreso en 3D seguido por un HTC Vive Tracker.',
            'Los participantes inspeccionaron y pulieron en RV tantos lavabos como fue posible en 10 minutos por condición. El estudio siguió un diseño intrasujeto con el orden de las condiciones aleatorizado, y los participantes pensaron en voz alta durante todo el proceso. Antes de las condiciones experimentales, cada participante realizó una demo introductoria para acostumbrarse al entorno de RV.',
            'De 30 participantes, incluí 28 casos válidos en el análisis y excluí 2 por sesiones incompletas:\n- **Estudio piloto:** 5 trabajadores cualificados de Lottmann, en su fábrica de la Alta Austria.\n- **Estudio principal:** 23 personas con perfil técnico, reclutadas a través del panel de participantes del AIT y entre estudiantes de la TU Wien, en el Extended Reality Lab del AIT en Viena.',
            'Medidas de rendimiento (por condición):\n- **Tiempo de ejecución:** el tiempo medio (en segundos) necesario para pulir y entregar una pieza.\n- **Lavabos entregados:** el número de piezas pulidas y entregadas dentro de los 10 minutos.\n- **Proporción de defectos no detectados:** el número de defectos no marcados dividido entre el número total de defectos generados (es decir, la proporción de puntos pasados por alto) como medida de la precisión en la tarea.',
            'Encuestas y entrevista:\n- **Encuesta previa:** afinidad por la interacción con la tecnología (ATI; [Franke et al., 2019](https://ati-scale.org/)), experiencia previa con maquinaria industrial (12 tipos de robots, adaptado de Schomakers et al., 2021), y *ansiedad ante los robots* e *implicaciones éticas* de TAM Reloaded (TAM-R; [Bröhl et al., 2016](https://link.springer.com/chapter/10.1007/978-3-319-40548-3_16)).\n- **Encuesta después de cada condición:** carga de trabajo (NASA-TLX; Hart & Staveland, 1988), experiencia de usuario (UX; UEQ-S; Schrepp et al., 2017), aceptación tecnológica (12 factores de TAM-R) y *confianza en la automatización* (un ítem adaptado de Beller et al., 2013). Para controlar la habituación, invertí los puntos de anclaje de algunos ítems entre condiciones.\n- **Entrevista semiestructurada:** una conversación final de unos 15 minutos en torno a tres preguntas:\n  1. Imagine que en el futuro colabora con el robot para pulir superficies. ¿Cuál de las cuatro configuraciones preferiría y por qué?\n  2. ¿Cuáles son las principales ventajas y desventajas de cada una de las cuatro condiciones?\n  3. Si pudiera cambiar la posición y las funciones de los dispositivos en el puesto de trabajo, ¿cómo sería esta quinta configuración?',
          ],
        },
        {
          title: 'Resultados',
          short: 'Triangulé los datos para identificar la configuración de interfaz óptima en términos de experiencia de usuario (UX).',
          chart: {
            title: 'Resultados del cuestionario previo, medias',
            caption: 'SD = desviación estándar.',
            groups: [
              {
                title: 'Afinidad tecnológica (ATI, 1–6)',
                items: [
                  { label: 'Submuestra de fábrica (N = 5)' },
                  { label: 'Submuestra de laboratorio (N = 23)' },
                ],
              },
              {
                title: 'Familiaridad con los robots (1–5)',
                items: [
                  { label: 'Submuestra de fábrica (N = 5)' },
                  { label: 'Submuestra de laboratorio (N = 23)' },
                ],
              },
              {
                title: 'Ansiedad ante los robots (TAM-R, 1–7)',
                items: [
                  { label: 'Submuestra de fábrica (N = 5)' },
                  { label: 'Submuestra de laboratorio (N = 23)' },
                ],
              },
              {
                title: 'Implicaciones éticas (TAM-R, 1–7)',
                items: [
                  { label: 'Submuestra de fábrica (N = 5)' },
                  { label: 'Submuestra de laboratorio (N = 23)' },
                ],
              },
            ],
          },
          bottomImage: { caption: 'Codificación abierta de las transcripciones literales de las entrevistas posteriores a la tarea.' },
          postChart: {
            title: 'Resultados de la encuesta tras cada configuración, medias',
            subtitle: 'N = 28. Los participantes respondieron la encuesta después de cada una de las cuatro condiciones.',
            caption: 'SD = desviación estándar.',
            groups: [
              {
                title: 'Carga de trabajo (NASA-TLX, suma bruta 6–60)',
                note: 'En la carga de trabajo, las puntuaciones más bajas son mejores.',
                items: [
                  { label: 'C1: pieza' },
                  { label: 'C2: pieza + pantalla táctil' },
                  { label: 'C3: pantalla táctil + pieza' },
                  { label: 'C4: pantalla táctil' },
                ],
              },
              {
                title: 'Experiencia de usuario (UX) global (UEQ-S, de −3 a +3)',
                items: [
                  { label: 'C1: pieza' },
                  { label: 'C2: pieza + pantalla táctil' },
                  { label: 'C3: pantalla táctil + pieza' },
                  { label: 'C4: pantalla táctil' },
                ],
                subgroups: [
                  {
                  title: 'Calidad pragmática (UEQ-S, de −3 a +3)',
                  items: [
                    { label: 'C1: pieza' },
                    { label: 'C2: pieza + pantalla táctil' },
                    { label: 'C3: pantalla táctil + pieza' },
                    { label: 'C4: pantalla táctil' },
                  ],
                },
                  {
                  title: 'Calidad hedónica (UEQ-S, de −3 a +3)',
                  items: [
                    { label: 'C1: pieza' },
                    { label: 'C2: pieza + pantalla táctil' },
                    { label: 'C3: pantalla táctil + pieza' },
                    { label: 'C4: pantalla táctil' },
                  ],
                },
                ],
              },
              {
                title: 'Confianza en la automatización (1–7)',
                items: [
                  { label: 'C1: pieza' },
                  { label: 'C2: pieza + pantalla táctil' },
                  { label: 'C3: pantalla táctil + pieza' },
                  { label: 'C4: pantalla táctil' },
                ],
              },
            ],
          },
          paragraphs: [
            'Para comparar las condiciones y defender el bienestar de los usuarios finales, combiné datos cuantitativos (el rendimiento en la simulación de RV y las puntuaciones de los cuestionarios tras cada condición) con conclusiones cualitativas (un análisis temático de las transcripciones de entrevistas y las notas de observación).',
            '**Características de la muestra:** el 71 % de los participantes se identificó como hombre y el 29 % como mujer (N = 28), con una edad media de 39 años (SD = 13). La muestra era en general favorable a la tecnología. De los participantes del laboratorio (N = 23), el 82,6 % ya había usado la RV y valoraba sobre todo su inmersión y realismo, aunque a muchos les resultaba cansado llevar el visor durante mucho tiempo.',
            '**Rendimiento en la tarea:** los participantes fueron significativamente más rápidos y productivos al trabajar solo con el monitor (C4), pero su mala resolución dificultaba detectar los defectos con cuidado. C1 fue el mejor compromiso entre tiempo, piezas entregadas y defectos no detectados.',
            '**Experiencia subjetiva:** ninguna configuración destacó con claridad; cada una tenía ventajas e inconvenientes y margen de mejora. La experiencia de usuario (UX) global y la calidad pragmática, las dimensiones individuales de la carga de trabajo y la aceptación tecnológica no difirieron de forma significativa. Solo surgieron diferencias significativas en la calidad hedónica (UEQ-S, de −3 a +3), mayor en C4 (M = 1,07) que en C2 (M = 0,63), y en la *confianza en la automatización* (1–7), mayor en C3 (M = 5,82) que en C2 (M = 5,32).',
            '**Análisis de los datos cualitativos:** un análisis temático de las transcripciones de las entrevistas y de las notas de observación reveló estos temas:\n- Los defectos se veían borrosos en el monitor, por lo que los participantes revisaban el propio lavabo antes de marcar.\n- Alternar entre la pieza y el monitor resultaba cansado y confuso, por lo que los participantes preferían trabajar en un solo puesto.\n- Aun así, los participantes valoraban el monitor por la visión de conjunto de toda la pieza, pero no se fiarían solo de él.\n- Las preferencias dependían de características personales, como la estatura y la vista, lo que aboga por una configuración personalizable.\n- La interfaz resultaba intuitiva y autoexplicativa, pero sus teclas eran demasiado pequeñas y estaban demasiado juntas para seleccionarlas con precisión con el lápiz.\n- Los participantes del laboratorio consideraron tedioso ajustar los parámetros de pulido, mientras que los trabajadores de la fábrica propusieron más opciones para un acabado preciso.',
            '**Limitaciones:**\n- Foco en la tarea más que en los factores contextuales.\n- Influencia de la presencia del investigador y de la recompensa.\n- Efectos secundarios de la RV.\n- Barreras lingüísticas.',
          ],
        },
        {
          title: 'Directrices de diseño',
          short: 'Formulé directrices de diseño para la interfaz final, que implementó el socio industrial [Profactor](https://www.profactor.at/solution/automatisierung-fuer-die-flexible-fertigung/).',
          paragraphs: [
            'Derivé 4 directrices de diseño para orientar la configuración final de la interfaz:\n- Minimizar el movimiento y la interacción dispersa en el espacio.\n- Mantener una interfaz personalizable.\n- Usar un monitor móvil con zoom y brillo ajustable, para tener una visión general de la zona a pulir y controlar el robot a distancia.\n- Usar el lavabo como referencia para marcar los defectos y comprobarlo después al tacto.',
            'Finalmente, [Profactor](https://www.profactor.at/solution/automatisierung-fuer-die-flexible-fertigung/) implementó la solución en un prototipo interactivo tangible.',
          ],
        },
      ],
      results: [
        'Soy coautora de un artículo publicado en el [6th International Workshop on Virtual, Augmented, and Mixed-Reality for Human-Robot Interactions](https://publications.ait.ac.at/en/publications/unlocking-the-potential-of-virtual-reality-in-human-robot-interac/) (HRI 2023).',
        'Concepto desarrollado posteriormente por investigadores del AIT Center for Technology Experience y utilizado como base para [otras publicaciones](https://dl.acm.org/doi/epdf/10.1145/3594739.3610719).',
        'Implementado por el socio industrial [Profactor](https://www.profactor.at/solution/automatisierung-fuer-die-flexible-fertigung/).',
      ],
      learnings: [
        'Perfeccioné mis habilidades de diseño digital y bocetado.',
        'Utilicé varias herramientas de investigación y métodos de análisis para lograr la triangulación.',
        'Mejoré la redacción de informes y las presentaciones en inglés y en alemán.',
        'Trabajo en equipo en un entorno multicultural e interdisciplinar.',
      ],
    },
    {
      subtitle: 'Becaria de diseño UX en una agencia digital',
      tags: ['Diseño CX', 'Agile', 'Wireframing', 'UAT', 'Prácticas'],
      summary:
        'Unas prácticas curriculares de 6 meses en una agencia digital: ideación, diseño y pruebas de plataformas web para el Consorcio para la Innovación Tecnológica de la Unión de Cámaras de Comercio italianas, con un enfoque ágil.',
      role: 'Becaria de diseño UX',
      problem:
        'El Consorcio para la Innovación Tecnológica de la [Unión de Cámaras de Comercio italianas](https://www.unioncamere.gov.it/) encargó el rediseño de dos plataformas web en torno a sus usuarios, con una entrega ágil.',
      roleDetail: [
        'Elaboré personas mediante investigación documental (desk research).',
        'Esbocé un customer journey para mapear la experiencia de usuario (UX).',
        'Creé wireframes de páginas web con el diseñador visual júnior y me coordiné con el equipo de desarrollo para el traspaso de las funcionalidades.',
        'Preparé la hoja de cálculo de las pruebas internas de aceptación de usuario (UAT).',
      ],
      outcomes: [
        'Wireframes revisados y ajustados según el feedback de los stakeholders.',
        'Varios ciclos de pruebas alfa para detectar errores y problemas de usabilidad antes del lanzamiento.',
        'Plataformas web lanzadas en su versión completa a finales de 2022.',
      ],
      background: [
        { label: 'Proyectos', text: 'Dos proyectos principales encargados por el Consorcio para la Innovación Tecnológica de la [Unión de Cámaras de Comercio italianas](https://www.unioncamere.gov.it/).' },
        { label: 'Método', text: 'Design Thinking, diseño centrado en el usuario y prototipado ágil.' },
      ],
      process: [
        {
          title: 'Ideación',
          short: 'Consulta con los stakeholders, personas, customer journey.',
          paragraphs: [
            'Los proyectos empezaron con una consulta inicial con los stakeholders para identificar los principales requisitos de diseño.',
            'Realicé una investigación documental (desk research) para elaborar personas de los principales grupos de usuarios a los que estaba destinada la plataforma web. Creé un customer journey map para visualizar las acciones y el estado de ánimo de los usuarios a lo largo de los puntos de contacto, e identificar pain points y oportunidades de diseño.',
          ],
        },
        {
          title: 'Diseño iterativo',
          short: 'Wireframes en Miro, revisados con el equipo interno y los stakeholders externos.',
          paragraphs: [
            'Junto con el diseñador visual júnior, creé wireframes de páginas web en un [tablero de Miro](https://miro.com/). Fuimos revisando y ajustando los prototipos según el feedback de los stakeholders.',
          ],
        },
        {
          title: 'Depuración',
          short: 'Hoja de cálculo UAT y ciclos de pruebas alfa.',
          paragraphs: [
            'Preparé la hoja de cálculo de las pruebas internas de aceptación de usuario (UAT) y trabajé con el equipo de desarrollo en varios ciclos de pruebas alfa antes del lanzamiento, para detectar errores y problemas de usabilidad.',
            'Los proyectos continuaron tras el final de mis prácticas en julio de 2022, y las plataformas web salieron en su versión completa a finales de 2022.',
          ],
        },
      ],
      learnings: [
        'Desarrollo ágil en el entorno en constante cambio de una agencia digital.',
        'Habilidades creativas y de resolución de problemas en la ideación y el diseño.',
        'Trabajo en equipo con diseñadores y desarrolladores en entregables UX.',
        'Redacción de informes y presentaciones ante las partes interesadas.',
      ],
    },
  ],

  masterHci: {
    title: 'Máster en HCI',
    intro: 'Proyectos en los que participé durante mi máster en [Interacción Persona-Ordenador](https://corsi.unitn.it/en/human-computer-interaction), entre Trento y Viena.',
  },

  uniProjects: [
    {
      imageAlt: 'Boceto conceptual: la pantalla de un móvil muestra árboles virtuales y un banco ante la entrada de una estación de metro, que crecen a medida que un sensor cuenta a los transeúntes',
      subtitle: 'Idear una instalación de realidad aumentada en Viena',
      tags: ['Investigación generativa', 'UXR cualitativa', 'Maquetas'],
      university: 'TU Wien — MSc Media and Human-Centered Computing (Erasmus)',
      course: 'Design Thinking — Ideación',
      role: 'Investigadora y creativa en un equipo horizontal',
      method: 'Design thinking, investigación cualitativa, taller y juegos de diseño',
      output: 'Resultados de investigación, concepto de diseño',
      brief:
        'Proyecto en grupo: una aplicación de realidad aumentada para fomentar acciones respetuosas con el medio ambiente y el uso del espacio público en el barrio de [Seestadt Aspern](https://www.seestadt.at/de/aktuelles), en Viena.',
      steps: [
        { title: 'Explorar Seestadt', text: 'En una visita guiada observamos falta de zonas verdes y un escaso uso de los espacios públicos.' },
        { title: 'Idear', text: 'Un sistema de RA que proyecta árboles y objetos virtuales para animar la zona gris frente a la estación de metro.' },
        { title: 'Literatura y expertos', text: 'Revisé la literatura y entrevisté a 3 expertos en aplicaciones de RV/RA centradas en el usuario sobre los factores humanos a tener en cuenta.' },
        { title: 'Sondas culturales', text: 'Dos retos semanales sobre movilidad sostenible y sobre los servicios que el vecindario querría tener cerca.' },
        { title: 'Personas y escenarios', text: 'Recorridos de usuario para identificar puntos de dolor y líneas de diseño.' },
        { title: 'Taller de diseño', text: 'Definimos el mobiliario de la instalación y criterios para evitar la saturación visual.' },
        { title: 'Juego de diseño', text: 'Un juego de mesa sobre qué se siente al compartir un espacio virtual y modificarlo de forma colectiva.' },
        { title: 'Objeto provocador', text: 'Un cartel que pedía más coches, probado en Seestadt y en la TU Wien.' },
      ],
      result:
        'Un mueble modular y accesible con sensores y un código QR, y un entorno de RA donde las plantas crecen a medida que los sensores cuentan más viajeros del metro.',
      learnings: [
        'Adopción de una mentalidad de design thinking.',
        'Uso de múltiples herramientas de investigación y creativas.',
        'Resolución de problemas y coordinación del equipo pese a las restricciones del confinamiento.',
      ],
    },
    {
      title: 'Plataforma de e-learning',
      imageAlt: 'Diagrama entidad-relación en Miro: las entidades alumno, lección, actividad e imagen con sus atributos, y las acciones de crear, consultar, modificar y eliminar para cada una',
      subtitle: 'Para alumnado con necesidades educativas especiales',
      tags: ['Diseño accesible', 'Prototipado iterativo', 'Evaluación heurística'],
      university: 'Universidad de Trento — MSc Human-Computer Interaction',
      course: 'Tecnología educativa',
      role: 'Diseñadora UX en un equipo horizontal',
      method: 'Diseño centrado en el usuario, enfoque iterativo',
      output: 'Wireframes de alta fidelidad de la interfaz de la plataforma',
      brief:
        'Proyecto en grupo: diseño de una plataforma de e-learning para alumnado con dificultades de aprendizaje, supervisado por psicólogos cognitivos y desarrolladores web.',
      steps: [
        { title: 'Diseñar para la accesibilidad', text: 'Revisión de los principios WCAG y de la literatura para diseñar una plataforma de aprendizaje para alumnado con dislexia.' },
        { title: 'Definición de los requisitos de usuario', text: 'Ronda de preguntas con el comité de expertos sobre usuarios finales, contexto de uso y funciones clave. Trabajamos en la interfaz del profesorado.' },
        { title: 'Arquitectura de la información', text: 'Diagramas entidad-relación y modelos de tareas para escenarios como la enseñanza síncrona frente a la asíncrona.' },
        { title: 'Diseño del mock-up', text: 'Bocetos en papel y luego wireframes en InVision y Miro.' },
      ],
      result:
        'Un mock-up que expertos y profesores calificaron con la nota máxima, que se integrará en la plataforma completa para escuelas de Trentino-Alto Adigio, Italia.',
      learnings: [
        'Trabajo en equipo interdisciplinar.',
        'Diagramas para seguir el flujo de trabajo del usuario e identificar funciones clave.',
        'Coordinación con las partes interesadas.',
      ],
    },
    {
      title: 'MyTē',
      images: [
        { alt: 'Envase de MyTē entre hierba y una flor de malva: un portador de cartón color crema con el logotipo redondo de MyTē y el eslogan «your essence infused», que sostiene un tarro de té' },
        { alt: 'El portador de MyTē visto desde arriba: dentro, un infusor de malla; un cordel verde con margaritas y, en primer plano, un tarro de cristal con infusión de hierbas a granel' },
      ],
      subtitle: 'Branding y envase para mezclas de té personalizadas',
      university: 'Universidad de Trento — MSc Human-Computer Interaction',
      course: 'Diseño visual',
      role: 'Diseñadora visual (proyecto individual)',
      method: 'Diseño de identidad de marca, diseño de envases, prototipado',
      output: 'Logotipo, etiqueta y prototipo de envase',
      tags: ['Diseño visual', 'Branding', 'Diseño de envases'],
      brief:
        'Proyecto individual: una marca y un producto para mezclas de infusiones personalizadas, creados mientras aprendía a manejar la Adobe Creative Suite.',
      steps: [
        { title: 'Concepto de marca', text: 'MyTē, una marca de té cuyas mezclas se adaptan a cada cliente, resumida en el eslogan «your essence infused».' },
        { title: 'Diseño del logotipo', text: 'En Adobe Illustrator dibujé un logotipo de línea: una taza de la que sale una ramita de hojas, enmarcada en una etiqueta redonda.' },
        { title: 'Materiales de marca', text: 'Compuse la etiqueta y los materiales de marca en Illustrator e InDesign, con una paleta suave de crema y verde que evoca las hierbas.' },
        { title: 'Creación del producto', text: 'Un portador de cartón color crema con asas troqueladas que sostiene un tarro de cristal de té a granel y un infusor de malla, atado con un cordel verde.' },
      ],
      result:
        'Un kit de té listo para regalar con una identidad de marca coherente, desde el nombre y el logotipo hasta el envase.',
      learnings: [
        'Uso práctico de Adobe Illustrator e InDesign.',
        'Construcción de una identidad de marca coherente, del nombre al envase.',
        'Transformación de un concepto en un prototipo físico de producto.',
      ],
    },
  ],

  references: [
    { date: 'Diciembre de 2026', context: 'Trainee del Engineering Doctorate, COROB · proyecto europeo Horizon Europe' },
    { date: 'Noviembre de 2026', context: 'Trainee del Engineering Doctorate, Universidad Tecnológica de Eindhoven' },
    { date: 'Febrero de 2026', context: 'Trainee del Engineering Doctorate, COROB · proyecto europeo Horizon Europe' },
    { date: 'Junio de 2024', context: 'Tutora, DXB110 Principles of Interaction and UX Design' },
    { date: 'Junio de 2023', context: 'Beca de doctorado, Australian Cobotics Centre' },
    { date: 'Abril de 2023', context: 'Investigadora titulada, AIT Center for Technology Experience' },
  ],
};
