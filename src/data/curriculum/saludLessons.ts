import type { Lesson } from './lessons';

export const SALUD_LESSONS: Record<string, Lesson> = {
  "Red asistencial": {
    "goal": "Reconstruir el recorrido entre atención primaria, especialidad y farmacia. Distinguir una derivación de la respuesta que permite continuar la atención.",
    "opening": "Una persona vuelve a su centro de salud familiar después de atenderse en el hospital. Trae una hoja que acredita la hora de la consulta y pregunta dónde debe retirar sus medicamentos. El registro del centro conserva un plan anterior. ¿Qué sabemos con certeza? ¿Qué falta para orientar el siguiente paso sin atribuirle al documento información que no contiene?",
    "sections": [
      [
        "Cómo se organiza el recorrido",
        "Una red asistencial conecta establecimientos, equipos y servicios con distintas capacidades. Una persona puede necesitar un control periódico, una evaluación especializada y el retiro de productos en lugares distintos. Para comprender el recorrido separa tres preguntas. ¿Quién evalúa la necesidad? ¿Qué establecimiento puede resolverla? ¿Quién se hace cargo del seguimiento? A veces las tres respuestas corresponden al mismo centro. Otras veces intervienen varios equipos.",
        "En la red pública chilena, la atención primaria suele ser el primer contacto para muchos problemas de salud y mantiene una relación de seguimiento con la comunidad. Un centro de salud familiar, conocido como CESFAM, puede realizar actividades preventivas, controles y atención de problemas frecuentes. Cuando se requiere otra capacidad, el equipo puede solicitar apoyo de especialidad según el circuito de su red. La organización concreta cambia con el territorio y con el tipo de prestación.",
        "En la atención de especialidad se evalúa una pregunta que requiere conocimientos o recursos específicos. El hospital también puede ofrecer consultas ambulatorias, procedimientos y hospitalización. Por eso el nombre del edificio no basta para deducir el tipo de atención recibida. Conviene identificar la unidad, el motivo de la atención y el documento que la respalda."
      ],
      [
        "La referencia tiene una pregunta",
        "Una referencia comunica una solicitud a otro equipo. La interconsulta es un instrumento habitual para expresar esa necesidad. Un pedido útil describe qué se necesita resolver y qué antecedentes pertinentes permiten evaluarlo. Quien recibe la solicitud debe poder reconocer el motivo y seguir el circuito correspondiente. En un ejercicio académico basta usar un identificador ficticio y describir los elementos relevantes.",
        "Distingue la solicitud de una cita efectivamente asignada. Un comprobante de ingreso informa que se realizó un trámite. Una citación comunica un lugar y una fecha. Una constancia de atención indica que hubo un encuentro. Cada documento responde a una pregunta distinta. Si una persona presenta el primero y pregunta a qué hora debe llegar, hay que verificar la programación en el canal correspondiente."
      ],
      [
        "La contrarreferencia devuelve información útil",
        "Una contrarreferencia comunica al equipo de origen el resultado de la evaluación y los pasos de continuidad. Puede incluir lo resuelto, lo que permanece pendiente, las indicaciones pertinentes y qué equipo realizará los próximos controles. Al recibirla conviene identificar la fecha, la procedencia y el alcance del documento. Una nota de meses atrás puede describir una etapa distinta del proceso.",
        "Imagina que una respuesta indica que la atención seguirá en el hospital durante un período y que el centro de origen deberá coordinar un control posterior. Un registro que diga solamente «vuelve al CESFAM» pierde la secuencia y la distribución de responsabilidades. El dato útil es quién continúa cada tarea y en qué momento debe revisarse."
      ],
      [
        "La farmacia como punto de continuidad",
        "Al revisar una consulta sobre retiro, distingue entre una indicación clínica, la documentación exigible para la dispensación, el establecimiento encargado y la disponibilidad efectiva. Una indicación puede estar documentada y faltar la confirmación del punto de entrega. También puede haber existencias de un producto y quedar pendiente una aclaración sobre el documento presentado.",
        "En el caso inicial, la constancia permite afirmar que hubo una atención. La permanencia de un registro anterior tampoco demuestra que se haya decidido mantenerlo. Una respuesta prudente explica qué se pudo verificar, indica el canal para solicitar la información que falta y comunica la discrepancia al profesional responsable según el procedimiento local. El estudiante debe evitar decidir por su cuenta qué tratamiento corresponde."
      ],
      [
        "Quién debe recibir el dato",
        "La coordinación requiere transmitir información pertinente por canales autorizados. Para consultar una ubicación, el horario publicado puede bastar. Para resolver una discrepancia clínica interviene el equipo autorizado que necesita conocerla. Mantener separados ambos circuitos evita divulgar antecedentes en una fila o enviar una ficha completa para resolver una duda administrativa."
      ]
    ],
    "table": {
      "caption": "Documentos que suelen confundirse",
      "rows": [
        [
          "Documento",
          "Qué permite comprobar",
          "Qué queda por revisar"
        ],
        [
          "Interconsulta",
          "Pregunta y destino solicitados",
          "Estado de la solicitud"
        ],
        [
          "Citación",
          "Hora y lugar programados",
          "Asistencia y resultado"
        ],
        [
          "Constancia",
          "Atención realizada",
          "Plan de continuidad"
        ],
        [
          "Contrarreferencia",
          "Respuesta del equipo receptor",
          "Ejecución de los pasos pendientes"
        ]
      ]
    },
    "examples": [
      [
        "Una hoja con fecha y timbre",
        [
          "La hoja indica que la persona asistió el martes a especialidad. No nombra una farmacia ni contiene instrucciones de retiro. Subraya la evidencia disponible y separa la pregunta todavía abierta.",
          "Una explicación posible es «Aquí aparece la atención del martes. Para decirle dónde corresponde el retiro debemos confirmar el punto de entrega con el equipo que emitió la indicación».",
          "Según el circuito del establecimiento, identifica el canal de contacto y registra qué se necesita aclarar. Comprueba que la persona pueda repetir a quién dirigirse antes de cerrar la orientación."
        ]
      ],
      [
        "Dos documentos que parecen contradecirse",
        [
          "Un papel fija un control hospitalario en abril. Otro señala seguimiento en el centro de origen en junio. Antes de declarar una contradicción compara las tareas, las fechas y las unidades que las emitieron.",
          "Las dos acciones podrían formar parte de un mismo plan. Una evaluación de especialidad puede preceder al seguimiento local. Busca la relación entre ambas en la respuesta del equipo.",
          "Si falta esa conexión, comunica las dos fechas y pregunta quién coordinará el paso de un establecimiento al otro. No canceles una fecha basándote en una interpretación parcial."
        ]
      ]
    ],
    "practice": [
      [
        "¿Qué información distingue la contrarreferencia de una citación?",
        "La primera devuelve al equipo de origen resultados y pasos de continuidad. La segunda informa una atención programada."
      ],
      [
        "Un comprobante indica «solicitud recibida». ¿Puedes confirmar que la cita será el lunes?",
        "Falta la programación. Hay que verificar fecha y lugar en el canal de la red."
      ],
      [
        "¿Para qué sirve anotar quién resolverá una aclaración pendiente?",
        "Permite al siguiente turno saber a quién consultar y comprobar si se recibió respuesta, sin repetir toda la investigación."
      ]
    ],
    "takeaway": "Dibuja el recorrido de la persona, el de los documentos y el del producto en tres líneas separadas. Marca en cuál falta información en el caso inicial.",
    "feedback": "La contrarreferencia aporta al equipo que continúa la atención información sobre lo resuelto y los pasos pendientes.",
    "sources": [
      [
        "MINSAL · Protocolos resolutivos en red",
        "https://www.minsal.cl/wp-content/uploads/2016/09/10_PROTOCOLOS-RESOLUTIVOS-EN-RED.pdf"
      ],
      [
        "Ley 20.584 · Información y continuidad asistencial",
        "https://www.bcn.cl/leychile/navegar?idNorma=1039348"
      ]
    ]
  },
  "Garantías explícitas": {
    "goal": "Identificar las cuatro garantías del régimen GES y buscar la información necesaria para responder una consulta sin prometer una cobertura individual.",
    "opening": "Una persona muestra en su teléfono una noticia sobre un problema de salud incorporado al GES. Pregunta si puede comprar un producto en cualquier farmacia y presentar la boleta para recuperar el dinero. Tienes ante ti una pregunta sobre cobertura, otra sobre la red de atención y una tercera sobre financiamiento. Separarlas evita responder las tres a partir del titular.",
    "sections": [
      [
        "Qué significa que exista una garantía",
        "Las Garantías Explícitas en Salud, conocidas como GES o AUGE, forman parte de un régimen establecido por la Ley 19.966. Para determinados problemas de salud se definen condiciones y prestaciones garantizadas. Una prestación es una acción o servicio concreto, como una consulta o un examen, según lo establecido para cada problema. El nombre del problema orienta la búsqueda inicial.",
        "Piensa en una ficha con varias capas. Primero aparece el problema de salud. Luego se describen las personas y situaciones comprendidas. Finalmente se detallan las prestaciones y condiciones correspondientes a cada etapa. Dos personas que utilizan el mismo término cotidiano para describir su problema pueden encontrarse en etapas distintas. Por eso la ficha completa proporciona más información que una lista de nombres.",
        "En una consulta real deben revisarse los instrumentos vigentes y el circuito que corresponda a Fonasa o a la Isapre de la persona. La lista de problemas, los detalles de las prestaciones y los plazos pueden modificarse. Cuando prepares apuntes, conserva la fecha de consulta y el enlace al documento utilizado. Un resumen sin fecha es difícil de auditar."
      ],
      [
        "Cuatro preguntas para leer una ficha",
        "La garantía de acceso permite identificar las prestaciones que corresponde asegurar cuando se reúnen las condiciones establecidas. La pregunta inicial es qué situación se encuentra cubierta y qué acción se necesita. Es importante reconocer si la ficha está describiendo una sospecha, una confirmación, un tratamiento u otra etapa específica.",
        "La garantía de oportunidad se refiere al plazo máximo previsto para entregar una prestación en los términos definidos. Para entender un plazo se necesita el hecho que inicia el cómputo y la prestación que debe ocurrir. Una fecha de consulta, una fecha de confirmación y una fecha de solicitud de examen pueden representar momentos diferentes. Revisa cuál utiliza la norma aplicable antes de calcular.",
        "La garantía de calidad se relaciona con las condiciones de registro o acreditación de los prestadores según lo exigible. Para orientar una duda concreta identifica al prestador y consulta la fuente oficial que corresponde a su tipo. Una opinión favorable de un conocido es una experiencia personal y carece del valor de una verificación de registro.",
        "La garantía de protección financiera establece las condiciones de la contribución económica de la persona por las prestaciones garantizadas. Para orientar una pregunta sobre costos hay que identificar la prestación, el régimen aplicable y la red designada. Evita usar una cifra que recuerdes de otro año o de una atención diferente. La confirmación del caso corresponde al canal oficial respectivo."
      ],
      [
        "Notificación, gestión y atención",
        "La constancia de información GES es un instrumento para dejar registro de la comunicación que corresponde realizar al paciente en las situaciones previstas. Una persona que la recibe puede necesitar además instrucciones para continuar el trámite. Conviene distinguir el hecho de haber sido informada de la asignación de un prestador o la programación de una hora.",
        "Cuando la persona pregunta por un medicamento, identifica primero si está consultando el contenido de una prestación garantizada, el lugar de retiro o la disponibilidad en un punto concreto. Una boleta de compra acredita una transacción. El derecho a un reembolso requiere una verificación específica de las condiciones aplicables. El paso útil para el caso inicial es consultar la red y la prestación antes de dar por cubierta una compra particular."
      ],
      [
        "Cómo documentar una búsqueda",
        "Anota el título y la fecha de la fuente, el problema tal como figura en ella, la etapa consultada y la duda que queda abierta. Distingue una regla general de la confirmación particular que debe realizar la entidad correspondiente. Para una actividad de aula utiliza datos inventados. Para atender una consulta concreta protege la privacidad y limita el registro a la finalidad autorizada."
      ]
    ],
    "table": {
      "caption": "Lectura rápida de las garantías",
      "rows": [
        [
          "Garantía",
          "Pregunta principal",
          "Dato que hay que buscar"
        ],
        [
          "Acceso",
          "¿Qué incluye?",
          "Condiciones y prestación"
        ],
        [
          "Oportunidad",
          "¿Para cuándo?",
          "Inicio y plazo aplicable"
        ],
        [
          "Calidad",
          "¿Quién puede prestarla?",
          "Registro o acreditación exigible"
        ],
        [
          "Protección financiera",
          "¿Qué corresponde pagar?",
          "Prestación y condiciones de la cobertura"
        ]
      ]
    },
    "examples": [
      [
        "Una noticia frente a una ficha oficial",
        [
          "El titular menciona una condición de salud. La persona necesita saber si el producto que vio en una tienda forma parte de su atención. Localiza en la ficha oficial el problema exacto y la etapa.",
          "Comprueba qué prestación se describe y qué red corresponde consultar. Si el documento no identifica el producto o presentación solicitados, deja explícita la duda y deriva la consulta para confirmación.",
          "Una respuesta útil sería «Podemos revisar qué prestación figura en la información oficial y dónde se gestiona. Para confirmar si esa compra particular se cubre, necesitamos la respuesta de su asegurador»."
        ]
      ],
      [
        "Dos fechas para un mismo trámite",
        [
          "En una simulación, una ficha ficticia establece que un plazo comienza con la confirmación de un antecedente. El registro muestra solicitud el día 3 y confirmación el 8. La persona recibió la carta el día 10.",
          "La fecha que identifica el evento de inicio es el día 8. Para calcular el vencimiento todavía faltan la duración y la regla de cómputo aplicables.",
          "La enseñanza es localizar el evento antes de contar. Las fechas de este ejercicio son inventadas y no establecen el plazo de ningún problema GES real."
        ]
      ]
    ],
    "practice": [
      [
        "¿A qué garantía corresponde una duda sobre el tiempo máximo para recibir una prestación?",
        "A oportunidad. Hay que comprobar qué evento inicia el plazo y a qué prestación corresponde."
      ],
      [
        "¿Una constancia de información indica necesariamente en qué farmacia retirar un producto?",
        "La constancia documenta la información entregada. El punto de entrega se verifica en el circuito asignado y en las instrucciones específicas."
      ],
      [
        "Una imagen antigua y una ficha vigente discrepan. ¿Cómo registrarías tu decisión?",
        "Identificaría la fuente oficial y su fecha de vigencia, señalaría la diferencia y consultaría el canal responsable si el cambio afecta un caso concreto."
      ]
    ],
    "takeaway": "Sin mirar la tabla, escribe una pregunta por garantía. Luego identifica qué información falta para responder la consulta sobre la compra particular del inicio.",
    "feedback": "La inclusión y sus condiciones se comprueban con información oficial vigente. Para un caso individual también hay que revisar la etapa y la red correspondiente.",
    "sources": [
      [
        "Ley 19.966 · Régimen de garantías",
        "https://www.bcn.cl/leychile/navegar?idNorma=229834"
      ],
      [
        "ChileAtiende · Plan AUGE-GES",
        "https://www.chileatiende.gob.cl/fichas/2464/1/pdf"
      ],
      [
        "Superintendencia de Salud · Constancia de información",
        "https://www.superdesalud.gob.cl/tramites/formulario-de-constancia-al-paciente-ges/"
      ]
    ]
  },
  "Privacidad": {
    "goal": "Distinguir una orientación general de una consulta que revela información personal y escoger el canal adecuado para cada una.",
    "opening": "Hay varias personas esperando en la farmacia de un centro de salud. Alguien pregunta a qué hora cierra la ventanilla y añade «¿Vino mi hermana a buscar lo suyo?». Las dos preguntas caben en una misma frase. Sin embargo, la primera se responde consultando un horario y la segunda podría revelar la atención recibida por otra persona. ¿Cómo ayudarías sin exponer antecedentes?",
    "sections": [
      [
        "El contexto cambia lo que comunica un dato",
        "Un dato personal permite identificar a alguien directa o indirectamente. El nombre y un identificador individual son ejemplos evidentes. Otros datos se vuelven identificadores cuando se combinan. En una comunidad pequeña, conocer un turno, una edad exacta y una circunstancia excepcional podría bastar para reconocer a una persona incluso si se ha omitido su nombre.",
        "La información sobre salud requiere especial protección. En Chile, la Ley 20.584 regula, entre otras materias, el registro y la reserva de la información de la ficha clínica. La Ley 19.628 y sus modificaciones establecen el marco de protección de los datos personales. Para resolver un caso hay que consultar los textos vigentes y el procedimiento del establecimiento. En esta clase practicamos cómo reconocer qué información se está a punto de revelar.",
        "Considera la frase «hoy atendemos hasta las cinco». Describe un servicio disponible al público. En cambio, «su hermana llegó a las cuatro» confirma que una persona identificable pasó por un servicio. En algunos contextos, incluso confirmar que existe un registro puede revelar información privada. Una buena primera pregunta es qué aprendería la persona que escucha si le dieras la respuesta."
      ],
      [
        "Identidad, autorización y finalidad",
        "Verificar identidad significa comprobar quién realiza una solicitud mediante el procedimiento establecido. Verificar autorización significa determinar si esa persona puede acceder a la información concreta que solicita. Una persona puede identificarse correctamente y aun así carecer de facultad para recibir antecedentes de otra. El parentesco declarado o el conocimiento de un identificador, por sí solos, dejan esa cuestión pendiente.",
        "La finalidad indica para qué se necesita el dato. Orientar sobre un horario, coordinar una entrega autorizada y proporcionar una copia de una ficha son tareas diferentes. Un procedimiento para retirar un producto podría permitir verificar una entrega específica y seguir dejando fuera otras consultas sobre antecedentes clínicos. Cuando el alcance sea dudoso, consulta al responsable antes de acceder al registro o comunicarlo.",
        "El mismo razonamiento se aplica dentro del equipo. Tener una cuenta que permite abrir un sistema describe una posibilidad técnica. El acceso en una tarea particular requiere una función y un motivo legítimos. Si una compañera pregunta por curiosidad, el hecho de trabajar en el mismo lugar no convierte la pregunta en una necesidad asistencial."
      ],
      [
        "Proteger el espacio de conversación",
        "En un mostrador, los datos viajan también por la voz, el papel y la pantalla. Antes de conversar sobre una situación individual, revisa quién puede escuchar, qué se ve desde el otro lado y dónde quedan los documentos al terminar. Si el sitio no permite tratar la consulta con privacidad, ofrece el canal o espacio previsto para ello.",
        "Hay formas sencillas de reducir la exposición. Puedes explicar primero el trámite general, evitar repetir antecedentes sensibles en voz alta y mantener los documentos orientados hacia quien corresponde. Si debes interrumpir la tarea, protege la sesión y la documentación de acuerdo con el protocolo. Un cambio de atención de pocos segundos puede dejar información visible a otra persona."
      ],
      [
        "Qué hacer si la exposición ya ocurrió",
        "Imagina que encuentras un formulario a la vista del público. Resguárdalo de acuerdo con tu función y comunica el incidente por el conducto institucional. Registra lo que observaste, cuándo ocurrió y las medidas adoptadas, sin multiplicar copias del contenido. Evita afirmar que alguien leyó el documento si no lo sabes. La evaluación del alcance y las comunicaciones que procedan corresponden al equipo autorizado.",
        "La forma de informar importa. Un aviso a todo el grupo que incluya una fotografía del formulario crea otra vía de exposición. El registro de un incidente debe permitir investigarlo con el acceso limitado a quienes necesitan intervenir."
      ]
    ],
    "table": {
      "caption": "Decidir qué se puede comunicar",
      "rows": [
        [
          "Pregunta",
          "Dato implicado",
          "Siguiente paso"
        ],
        [
          "¿Cuándo atienden?",
          "Horario público",
          "Consultar el horario actualizado"
        ],
        [
          "¿Estuvo aquí otra persona?",
          "Actividad individual",
          "Comprobar si procede informar por la vía autorizada"
        ],
        [
          "¿Cómo solicito una copia?",
          "Procedimiento general",
          "Indicar el canal formal"
        ],
        [
          "¿Puede leerme su ficha?",
          "Antecedentes clínicos",
          "Derivar a la instancia que verifica acceso y alcance"
        ]
      ]
    },
    "examples": [
      [
        "Responder a la pregunta inicial",
        [
          "Primero consulta la fuente pública del establecimiento. Si la ventanilla cierra a las cinco en el ejemplo, comunica ese horario con claridad.",
          "Para la segunda parte puedes decir «Puedo explicarle cómo se hacen las consultas de retiro. Para revisar información de otra persona tenemos que seguir el procedimiento de autorización».",
          "La respuesta ofrece ayuda sin confirmar si la hermana figura en el sistema. Evita pedir detalles de su tratamiento en plena fila."
        ]
      ],
      [
        "Una pantalla compartida",
        [
          "Durante una reunión formativa alguien quiere mostrar la ubicación de un botón del sistema. En la pantalla aparecen nombres y movimientos reales de varios usuarios.",
          "El propósito es enseñar una función. Puede cumplirse con una cuenta de demostración o una ilustración con datos inventados. La información de pacientes reales queda fuera de esa finalidad.",
          "Antes de proyectar, revisa pestañas, notificaciones, encabezados y el contenido de las filas. Una demostración con un formulario ficticio todavía podría mostrar una notificación real en otra parte de la pantalla."
        ]
      ]
    ],
    "practice": [
      [
        "¿Por qué pedir un nombre y un número de identificación podría ser excesivo para responder sobre un horario?",
        "La consulta se resuelve con información pública del servicio. Identificar a la persona no aporta nada a esa tarea."
      ],
      [
        "Un familiar conoce el producto y pide confirmar un retiro. ¿Qué falta comprobar?",
        "La autorización aplicable, su alcance y el canal previsto. Conocer el nombre de un producto no acredita acceso."
      ],
      [
        "Encuentras un documento sobre el mesón. ¿Qué diferencia hay entre observación e hipótesis?",
        "Que el documento estaba visible es un hecho observado. Que un tercero lo haya leído es una posibilidad que debe investigarse."
      ]
    ],
    "takeaway": "Mañana escribe una respuesta breve para una consulta general y otra para una consulta individual. Subraya cada dato que pedirías y justifica su necesidad.",
    "feedback": "Para responder a qué hora cierra la ventanilla basta el horario actualizado. La segunda pregunta requiere verificar autorización por el canal institucional.",
    "sources": [
      [
        "Ley 20.584 · Artículos 12 y 13",
        "https://www.bcn.cl/leychile/navegar?idNorma=1039348"
      ],
      [
        "Ley 19.628 · Protección de datos personales",
        "https://www.bcn.cl/leychile/navegar?idNorma=141599"
      ],
      [
        "Decreto 41 · Reglamento de fichas clínicas",
        "https://www.bcn.cl/leychile/navegar?idNorma=1046753"
      ]
    ]
  },
};
