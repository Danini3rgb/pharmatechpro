import type { Lesson } from './lessons';

export const ETICA_LESSONS: Record<string, Lesson> = {
  "Confidencialidad": {
    "goal": "Reconocer datos que permiten identificar a una persona, rediseñar un caso para enseñar sin exponerla y responder de manera responsable ante una divulgación accidental.",
    "opening": "Un grupo prepara una exposición sobre tiempos de espera. Una integrante propone mostrar una fotografía del listado de atención con los nombres tapados. Quedan visibles la fecha, la localidad, la edad exacta, el motivo de consulta y un código de barras. En la sala hay compañeros que conocen a las familias del sector. ¿Qué necesita realmente el grupo para enseñar a calcular una demora?",
    "sections": [
      [
        "La diferencia entre conocer y poder compartir",
        "En una atención de salud, una persona puede entregar información que no compartiría en su trabajo o en su barrio. Lo hace en un contexto determinado y espera que el equipo la utilice para la tarea que justifica conocerla. La confidencialidad es el deber de resguardar esa información frente a quienes carecen de una razón y de una habilitación para acceder a ella. Importa tanto lo que se dice como lo que se deja a la vista.",
        "Piensa en una conversación telefónica. Quien llama puede estar autorizado a recibir una respuesta y, aun así, un acompañante que escucha por el altavoz puede quedar expuesto a datos que no le corresponden. Por eso se revisan dos cuestiones distintas. Primero se comprueba si corresponde el intercambio. Después se comprueba si el medio y el entorno permiten hacerlo con reserva."
      ],
      [
        "Qué hace reconocible a una persona",
        "Un identificador directo, como el nombre completo o el RUN, permite asociar fácilmente una observación a alguien. Otros datos tienen un efecto conjunto. La edad, una localidad pequeña y una fecha exacta pueden describir a muchas personas por separado y a una sola al combinarse. El riesgo también depende del público. Quien vive en el sector dispone de información que un lector lejano quizá desconozca.",
        "Imagina una tabla de cien atenciones. Doce corresponden a una localidad, dos de esas doce ocurrieron el lunes y solo una pertenece al grupo de mayor edad. Alguien que conoce esos tres datos podría aislar la fila y aprender el motivo de consulta. Eliminar una columna con nombres no impide necesariamente esa asociación. A este problema se suma el texto libre, donde a veces se anotan teléfonos, parentescos o detalles del domicilio.",
        "Sustituir los nombres por claves puede facilitar que un equipo autorizado trabaje con menos información visible. Si existe una tabla que conecta las claves con las personas, sigue siendo posible restablecer la relación. Para un ejercicio ordinario en el aula resulta más sencillo generar desde cero una situación ficticia sin copiar registros reales."
      ],
      [
        "Diseñar un caso desde el objetivo",
        "El grupo del inicio quiere enseñar a calcular minutos de espera. Escribe la relación que necesita observar. Si una persona ficticia llega a las 09:12 y comienza su atención a las 09:29, transcurren 17 minutos. El cálculo requiere dos horas y una forma de saber que corresponden al mismo episodio. No necesita una edad, un diagnóstico, una dirección ni una imagen del sistema asistencial.",
        "Ahora cambia el objetivo. Si se quiere estudiar por qué se demora el ingreso, tal vez sea útil registrar si faltaba un documento o si hubo una interrupción. Se pueden crear tres situaciones simuladas y comparar sus tiempos. Distingue expresamente los datos inventados de una medición del establecimiento. Un conjunto ficticio puede enseñar una operación sin demostrar cuán frecuente es un problema real."
      ],
      [
        "La ficha y el contexto chileno",
        "La Ley 20.584 regula la reserva de la información relacionada con la atención de salud. Los artículos 12 y 13 permiten estudiar qué carácter tiene la información de la ficha clínica y a quién corresponde su acceso. El reglamento de fichas clínicas desarrolla aspectos de su administración y protección. Para resolver una solicitud concreta se debe revisar la versión vigente y el procedimiento del prestador.",
        "Una contraseña que funciona indica que el sistema reconoce una cuenta. La legitimidad de consultar un registro depende además de la función que se está cumpliendo y de la habilitación correspondiente. Revisar la ficha de una amistad por curiosidad vulnera esa separación aunque jamás se tome una captura. El problema empieza al acceder indebidamente."
      ],
      [
        "Si la información ya salió del lugar previsto",
        "Supón que alguien proyectó por error una lista real. Retira la proyección para limitar la exposición y avisa por el canal institucional previsto. Describe qué se vio, durante cuánto tiempo y quiénes pudieron verlo según lo observado. Si desconoces si alguien tomó una foto, deja la incertidumbre explícita. Evita reenviar la lista para demostrar el incidente.",
        "La revisión posterior puede identificar una medida concreta. Por ejemplo, preparar una carpeta de demostración con datos simulados y comprobar el archivo antes de compartir pantalla. Para evaluar la mejora, un compañero puede intentar ejecutar la presentación desde esa carpeta y comprobar que ninguna pestaña dependa del sistema real."
      ]
    ],
    "table": {
      "caption": "Revisión de una diapositiva antes de proyectarla",
      "rows": [
        [
          "Elemento",
          "Qué aporta a la clase",
          "Decisión razonada"
        ],
        [
          "Nombre y RUN",
          "Nada al cálculo de espera",
          "Omitirlos"
        ],
        [
          "Horas de ingreso y atención",
          "Permiten calcular la demora",
          "Crear horas ficticias coherentes"
        ],
        [
          "Código de barras real",
          "Podría vincular la fila al sistema",
          "Sustituir la imagen por una tabla nueva"
        ],
        [
          "Motivo de consulta",
          "No interviene en la resta",
          "Excluirlo del ejercicio"
        ]
      ]
    },
    "examples": [
      [
        "La captura recortada",
        [
          "Una diapositiva deja visibles la fecha de una atención excepcional y el nombre de un establecimiento pequeño. El objetivo es practicar una conversación respetuosa.",
          "Identifica qué debe conservar la escena. Una persona se inquieta por la demora y otra explica cómo consultar el estado del trámite.",
          "Escribe el diálogo desde cero con lugares inventados. Un compañero puede representar ambos roles sin que el curso conozca la identidad ni el motivo de atención de una persona real."
        ]
      ],
      [
        "La pantalla del mesón",
        [
          "Desde la fila se alcanza a leer un listado de usuarios en una pantalla. Solo la persona que trabaja en el puesto necesita consultar esa vista.",
          "Corrige la exposición inmediata con las medidas autorizadas para el puesto. Avisa de lo ocurrido indicando desde dónde se podía leer y qué tipo de datos quedaron visibles.",
          "Comprueba la mejora desde la perspectiva de la fila con una pantalla de demostración. Así verificas el ángulo de lectura sin volver a exponer los registros."
        ]
      ]
    ],
    "practice": [
      [
        "Una tabla tiene iniciales, fecha exacta y una condición poco frecuente. ¿Qué problema persiste?",
        "La combinación puede identificar a alguien conocido por los asistentes. Para una práctica ordinaria conviene inventar el caso y conservar solo las variables que se necesitan."
      ],
      [
        "¿Un archivo con claves y una lista aparte que permite recuperar los nombres es necesariamente anónimo?",
        "No. La lista permite restablecer la identidad y requiere protección. Ocultar nombres en una vista no elimina esa relación."
      ],
      [
        "¿Puedes concluir que el tiempo medio real es 17 minutos usando el ejemplo de esta clase?",
        "No. Se trata de un episodio inventado para aprender una resta. Estimar un promedio real exige observaciones apropiadas y un uso autorizado."
      ]
    ],
    "takeaway": "Mañana diseña una tabla ficticia de tres esperas. Justifica la presencia de cada columna y elimina una que no cambie el cálculo.",
    "feedback": "Los datos ficticios creados sin identificadores reales permiten ejercitar la habilidad prevista sin exponer información de una persona atendida.",
    "sources": [
      [
        "BCN · Ley 20.584, artículos 12 y 13",
        "https://www.bcn.cl/leychile/navegar?idNorma=1039348"
      ],
      [
        "BCN · Decreto 41, Reglamento sobre fichas clínicas",
        "https://www.bcn.cl/leychile/navegar?idNorma=1046753"
      ],
      [
        "BCN · Ley 19.628 y sus modificaciones",
        "https://www.bcn.cl/leychile/navegar?idNorma=141599"
      ]
    ]
  },
  "Conflictos de interés": {
    "goal": "Detectar cuándo un beneficio puede sesgar una decisión, analizar las condiciones de una oferta comercial y comunicar el problema sin atribuir intenciones que no se conocen.",
    "opening": "El proveedor de la marca ficticia L entrega una tarjeta al equipo. Por cada diez cajas vendidas durante la semana, quien registre las ventas recibirá puntos canjeables por compras personales. Una compañera sostiene que siempre recomienda lo mismo y que el premio nunca cambiaría su criterio. ¿Se puede revisar el acuerdo sin entrar a discutir si ella es una persona honesta?",
    "sections": [
      [
        "Qué intereses se cruzan",
        "Una función profesional trae consigo un deber principal. En un mesón de farmacia importa respetar la prescripción cuando corresponda, orientar dentro del rol autorizado y resguardar la seguridad y los derechos de la persona. Al revisar una oferta interesa saber qué conducta hace más probable el beneficio. Si el premio aumenta con la venta de una marca, aparece un interés personal en el resultado de una decisión que debería seguir otros criterios.",
        "Un conflicto de interés describe una situación. Probar que alguien tomó una decisión indebida exige información adicional. Separar ambas preguntas permite intervenir antes de que se produzca un daño. También evita una acusación apresurada. En vez de decir «la encargada engaña a la gente», se puede describir que una oferta vincula la cantidad vendida de L con la entrega de puntos a quien atiende.",
        "El beneficio puede alcanzar a otra persona cercana o a un equipo completo. Una competencia por sucursal puede generar presión entre compañeros aun cuando el premio individual sea pequeño. Conviene identificar quién decide, quién ofrece la ventaja, quién la recibe y qué ocurre si se elige otra opción. Estas preguntas revelan conexiones que la palabra «cortesía» deja ocultas."
      ],
      [
        "Seguir la condición del beneficio",
        "Trabaja con dos escenarios que sean iguales salvo por la decisión examinada. En el primero, una trabajadora termina el turno con nueve ventas de L. En el segundo termina con diez. Si solo en el segundo obtiene el premio, la décima venta tiene un valor personal adicional. El contenido de la receta y las necesidades de quien consulta podrían ser idénticos en los dos escenarios.",
        "Este análisis se puede aplicar a algo distinto del dinero. Puntos, viajes, servicios o regalos merecen revisión según su origen, propósito y condiciones. Una actividad presentada como capacitación también puede incluir compromisos comerciales. Lee por separado el programa educativo, quién lo financia, qué se pide a cambio y qué información quedaría en manos del organizador.",
        "Hay que distinguir una oferta de beneficio personal de una cotización institucional. Un precio menor para la organización requiere evaluación y respaldo según las reglas de compra. El hecho de que una cifra disminuya no resuelve por sí solo si existen condiciones adicionales, incentivos prohibidos o intereses que declarar."
      ],
      [
        "El marco chileno y el límite de la declaración",
        "El artículo 100 del Código Sanitario es una referencia central para estudiar las restricciones sobre incentivos que inducen a privilegiar productos farmacéuticos. La Ley 20.895 aporta una regla interpretativa relevante para entender su alcance respecto de uno o más productos. Al leer la norma busca la conducta, quiénes intervienen y qué relación hay entre el beneficio y la preferencia comercial.",
        "Declarar una situación sirve para que la institución pueda gestionarla. Una declaración no convierte en admisible una conducta prohibida. Si un proveedor condiciona un premio a las ventas, evita comprometer al equipo, conserva los términos por el canal permitido y deriva la oferta a la instancia competente. La calificación de un caso real requiere examinar los hechos completos y las disposiciones vigentes.",
        "También hay situaciones que requieren gestión aunque no se presente una comisión. Si una persona evalúa una empresa donde trabaja un familiar directo, conviene comunicar el vínculo antes de intervenir y activar el procedimiento aplicable sobre abstención o reemplazo. La revisión debe poder hacerse con independencia."
      ],
      [
        "Cómo puede cambiar una recomendación sin que se note",
        "Imagina dos tarjetas informativas. Una presenta primero precio y disponibilidad de todas las opciones pertinentes. Otra coloca la marca premiada en letras grandes y deja el resto para el final, en letra pequeña. Aunque ambas contengan datos verdaderos, el orden y la visibilidad pueden influir en lo que el lector considera relevante.",
        "Para reducir ese riesgo, el equipo puede definir un formato estable, revisado por el responsable, que mantenga los mismos campos y criterios de presentación. En una simulación se puede comparar qué información recuerdan los lectores de cada tarjeta. Una diferencia sería una señal para revisar el diseño. Para atribuirla al incentivo se necesitaría investigar cómo se tomó la decisión y descartar otras explicaciones."
      ],
      [
        "Comunicar con hechos y preguntas",
        "Un informe útil puede decir «El folleto ofrece puntos canjeables al registrar diez ventas de L. El beneficio figura a nombre de quien vende. Solicito revisar la propuesta antes de responder». Las tres oraciones identifican la condición, el destinatario y la decisión pendiente. Si se desconoce si alguien aceptó, se anota como dato por verificar. Agregar nombres de usuarios o copias de sus recetas no ayuda a explicar las condiciones del folleto."
      ]
    ],
    "table": {
      "caption": "Preguntas para analizar la oferta de L",
      "rows": [
        [
          "Pregunta",
          "Hecho disponible",
          "Por qué importa"
        ],
        [
          "¿Quién financia?",
          "El proveedor de L",
          "Tiene interés en las ventas"
        ],
        [
          "¿Quién obtiene puntos?",
          "Quien registra las ventas",
          "Recibe una ventaja personal"
        ],
        [
          "¿Qué activa el beneficio?",
          "Diez cajas de L",
          "Vincula la ventaja a una marca"
        ],
        [
          "¿Qué falta verificar?",
          "Si hubo aceptación",
          "Distingue propuesta de ejecución"
        ]
      ]
    },
    "examples": [
      [
        "Una tarjeta con dos condiciones",
        [
          "Un correo ofrece acceso gratuito a un seminario y una tarjeta de regalo si el equipo supera una meta de ventas.",
          "Separa las condiciones. Para el seminario revisa patrocinio, programa y compromisos. Para la tarjeta existe una relación explícita entre premio y ventas.",
          "Informa ambas partes y mantén pendiente la respuesta. Que una actividad tenga valor educativo no resuelve el problema del premio ligado a la meta."
        ]
      ],
      [
        "El regalo que cambia de nombre",
        [
          "Un proveedor reemplaza «comisión por unidad» por «aporte de fidelidad». El anexo todavía asigna un saldo por cada caja de la marca vendida.",
          "Compara las dos versiones usando un ejemplo de cuatro cajas. Si ambas asignan dos puntos por caja, el resultado sigue siendo ocho puntos.",
          "Documenta que se conserva la misma condición económica. El título del documento cambió, mientras que el vínculo que motivó la revisión sigue presente."
        ]
      ]
    ],
    "practice": [
      [
        "¿Es necesario probar que una persona ya cambió una venta para advertir un conflicto?",
        "No. La relación entre la decisión a su cargo y un interés secundario puede identificarse antes. Determinar una conducta concreta es otra cuestión."
      ],
      [
        "¿Qué pregunta aclara una oferta de «apoyo al equipo»?",
        "Pregunta quién recibe exactamente el apoyo y de qué resultado depende. Esos datos permiten evaluar si existe una ventaja vinculada a privilegiar un producto."
      ],
      [
        "Una persona informa una comisión y propone aceptarla por haberla declarado. ¿Qué falta?",
        "Revisar si la conducta está permitida. Informar el beneficio facilita su evaluación y no deja sin efecto las prohibiciones aplicables."
      ]
    ],
    "takeaway": "Vuelve mañana al ejemplo de las nueve cajas. Dibuja las consecuencias de vender una décima caja o de no venderla e identifica el interés que cambia.",
    "feedback": "La comisión condicionada vincula el beneficio de quien decide con la venta de una marca. Esa relación explica por qué debe revisarse aunque nadie haya recibido todavía el premio.",
    "sources": [
      [
        "BCN · Código Sanitario, artículo 100",
        "https://www.bcn.cl/leychile/navegar?idNorma=5595"
      ],
      [
        "BCN · Ley 20.895 sobre incentivos en la venta de productos farmacéuticos",
        "https://www.bcn.cl/leychile/navegar?i=1086936"
      ]
    ]
  },
  "Acceso y entrega de antecedentes": {
    "goal": "Distinguir una consulta general de una solicitud de antecedentes personales y justificar qué verificar antes de acceder, preparar o entregar documentación.",
    "opening": "Una mujer llega al mesón con un comprobante de atención de su padre. Explica que él necesita una copia de los antecedentes de la semana anterior. Pregunta dónde se pide, si hay resultados disponibles y si puedes enviarlos de inmediato a su correo. La fila empieza a crecer. ¿Qué partes de la conversación puedes resolver sin consultar la ficha?",
    "sections": [
      [
        "Separar las solicitudes",
        "En la conversación hay tres tareas. Explicar el procedimiento de solicitud requiere conocer el canal institucional. Confirmar la existencia de un resultado supone revelar información vinculada a una persona. Remitir el documento añade una transferencia a un destinatario y un medio concretos. Separarlas permite ayudar de inmediato donde es posible y reservar las demás acciones para la instancia habilitada.",
        "Se puede contestar «Puedo explicarle cómo solicitar una copia. El equipo encargado deberá verificar los antecedentes que permiten entregarla». Así la persona sabe qué ocurrirá a continuación. Evita leer en voz alta el motivo de atención, solicitar detalles clínicos en la fila o abrir el registro solo para averiguar si vale la pena hacer el trámite.",
        "Una respuesta de una sola palabra también puede revelar información. Piensa en alguien que pregunta si una persona fue atendida en una unidad específica. Un «sí» podría comunicar algo que el solicitante ignoraba. El tamaño de la respuesta no mide su sensibilidad."
      ],
      [
        "Identidad, representación y finalidad",
        "La identidad responde quién hace la petición. La representación o habilitación indica por qué puede actuar respecto de los antecedentes de otra persona. La finalidad aclara qué trámite se está realizando y qué información resulta pertinente. Cada dimensión requiere su propia comprobación. Una identificación auténtica acredita quién se presenta, pero por sí sola no demuestra una autorización para recibir antecedentes ajenos.",
        "En Chile, los artículos 12 y 13 de la Ley 20.584 orientan la revisión de la reserva de la ficha y de las situaciones en las que corresponde entregar su contenido. El titular, su representante legal y un tercero autorizado pueden encontrarse en situaciones jurídicas distintas. También existen otros supuestos previstos por la ley. La vía aplicable determina qué requisitos deben acreditarse.",
        "Al estudiar un caso, abre el texto vigente del artículo 13 e identifica la categoría de solicitante. Luego revisa qué condiciones acompañan a esa categoría. Copiar los requisitos de un supuesto y aplicarlos a todas las personas puede obstaculizar accesos legítimos. Si el procedimiento interno parece desactualizado, corresponde plantear la discrepancia al responsable antes de resolverla."
      ],
      [
        "El alcance de lo pedido",
        "Imagina que una solicitud válida se refiere a un informe del mes de abril. El sistema ofrece un archivo con todos los informes del año, además de notas que pertenecen a otros episodios. La facilidad de descargar un documento completo no amplía la solicitud. La persona habilitada debe seleccionar y comprobar la información que corresponde entregar.",
        "Conviene distinguir entre un derecho de acceso y el contenido de una petición concreta. Si el titular solicita su ficha completa por el procedimiento correspondiente, reducir unilateralmente la entrega al último informe podría impedirle ejercer ese derecho. Si pide un documento específico, añadir todo el historial puede exponer información ajena a su necesidad. El alcance se revisa en ambas direcciones."
      ],
      [
        "Un control antes de la entrega",
        "Incluso después de comprobar la habilitación pueden surgir errores operativos. Dos personas pueden compartir apellidos y un programa puede sugerir una dirección antigua por autocompletado. En una simulación conviene comprobar la correspondencia entre solicitud, persona, documento, período y destino. El mecanismo de verificación real lo establece el procedimiento institucional.",
        "Haz una prueba con dos sobres ficticios. En el primero, el destinatario está bien escrito pero el informe pertenece al segundo caso. En el segundo, el contenido es correcto pero falta acreditar quién puede retirarlo. Un control limitado al nombre impreso en el sobre dejaría pasar el primer error. Un control limitado al contenido dejaría pasar el segundo.",
        "La trazabilidad permite saber qué decisión se tomó, por qué vía y en qué momento. Registra lo exigido en el sistema autorizado. Evita crear un archivo paralelo con fotografías de documentos de identidad o copias de fichas. Esa colección introduciría otro conjunto de datos que habría que custodiar."
      ],
      [
        "Responder cuando falta un antecedente",
        "Volvamos al mesón. El comprobante de atención puede ayudar a identificar el trámite que la mujer intenta hacer. El parentesco referido y ese papel no acreditan por sí solos que esté facultada para obtener la copia. Puedes orientarla hacia la unidad encargada y explicar cómo consultar los requisitos vigentes. Así obtiene una vía concreta para continuar sin que se divulgue el resultado.",
        "Si se descubre un envío equivocado, activa el procedimiento institucional de incidentes de inmediato. Informa qué documento pudo verse afectado, qué canal se usó y qué sigue sin comprobarse. Evita añadir una nueva copia al aviso si el protocolo permite identificar el evento por su referencia interna."
      ]
    ],
    "table": {
      "caption": "Cuatro preguntas para revisar la solicitud",
      "rows": [
        [
          "Dimensión",
          "Pregunta",
          "Ejemplo de pendiente"
        ],
        [
          "Identidad",
          "¿Quién se presenta?",
          "Verificación pendiente"
        ],
        [
          "Habilitación",
          "¿Con qué fundamento recibe?",
          "Representación por acreditar"
        ],
        [
          "Alcance",
          "¿Qué documento se pidió?",
          "Dos períodos posibles"
        ],
        [
          "Destino",
          "¿A dónde corresponde entregarlo?",
          "Dirección sin validar"
        ]
      ]
    },
    "examples": [
      [
        "El correo de un compañero",
        [
          "Un trabajador del mismo establecimiento pide una copia para preparar una exposición. Explica que dispone de acceso al sistema y que será una actividad interna.",
          "Separa su cargo de la finalidad de la petición. La actividad docente por sí sola no acredita que pueda consultar la ficha de esa persona.",
          "Ofrece preparar un caso simulado y remite cualquier necesidad excepcional de antecedentes reales al circuito de autorización. No hace falta abrir la ficha para dar esa respuesta."
        ]
      ],
      [
        "Dos informes, una petición",
        [
          "La unidad encargada valida la solicitud de un informe fechado el día 12. El sistema crea un archivo con el informe del 12 y otro del 18.",
          "La identidad y el derecho de acceso se verificaron, pero el contenido preparado excede el documento solicitado.",
          "Pide al área habilitada que revise el archivo, compruebe de nuevo el período y confirme el destino antes de enviarlo. Registra el resultado según el procedimiento."
        ]
      ]
    ],
    "practice": [
      [
        "¿Qué puedes explicar por teléfono sin comprobar si una persona determinada fue atendida?",
        "El canal de solicitud, sus horarios y los requisitos generales publicados. Estos datos se pueden comunicar sin confirmar un episodio individual."
      ],
      [
        "¿Por qué una dirección de correo correcta no resuelve toda la revisión?",
        "Comprueba un aspecto del destino. Todavía hay que verificar la habilitación, el documento y que el canal de entrega corresponda."
      ],
      [
        "Si la solicitud pide toda la ficha, ¿sería siempre más prudente enviar solo una hoja?",
        "No. La protección también exige respetar el ejercicio legítimo del derecho de acceso. Hay que tramitar el alcance solicitado según la norma aplicable."
      ]
    ],
    "takeaway": "Mañana ensaya una respuesta de dos frases para el mesón. En la primera orienta sobre el trámite y en la segunda explica qué debe verificar la unidad responsable.",
    "feedback": "Ante una solicitud de terceros, la autorización o fundamento legal y la finalidad permiten encauzar la petición. La entrega concreta exige revisar además identidad, alcance y destino.",
    "sources": [
      [
        "BCN · Ley 20.584, reserva y acceso a la ficha clínica",
        "https://www.bcn.cl/leychile/navegar?idNorma=1039348"
      ],
      [
        "BCN · Reglamento sobre fichas clínicas",
        "https://www.bcn.cl/leychile/navegar?idNorma=1046753"
      ]
    ]
  },
  "Decisiones de compra y transparencia": {
    "goal": "Aplicar requisitos y criterios de evaluación a tres cotizaciones ficticias, explicar el efecto de las ponderaciones y redactar una recomendación que otra persona pueda comprobar.",
    "opening": "Se necesitan etiquetas para una impresora que usa la bodega. La oferta A cuesta menos por rollo, la B ofrece más etiquetas por rollo y la C promete entrega inmediata. Una integrante del equipo conoce al vendedor de A y asegura que «siempre cumple». Te piden una recomendación hoy. ¿Qué información permitiría que otra persona llegara a la misma conclusión mañana?",
    "sections": [
      [
        "Definir la necesidad antes de ver el precio",
        "La unidad de trabajo de la bodega es una etiqueta utilizable. El rollo es la forma en que el proveedor vende el material. Si los rollos tienen tamaños diferentes, comparar únicamente el precio por rollo puede favorecer una alternativa que entrega menos unidades. Por eso conviene escribir primero cuántas etiquetas se requieren, qué formato admite la impresora y para qué fecha se necesitan.",
        "En este ejercicio hacen falta 3.000 etiquetas, con un ancho y un tipo de papel compatibles con el equipo. Se aceptan solo rollos enteros. La compatibilidad debe acreditarse con la documentación señalada en el ejercicio. El plazo máximo es de diez días. Son condiciones inventadas para practicar la evaluación. En una compra real se deben seguir las reglas y autorizaciones correspondientes al tipo de institución y al procedimiento de compra."
      ],
      [
        "Separar requisitos de criterios puntuables",
        "Un requisito de admisibilidad determina si una alternativa puede pasar a la evaluación comparativa. Un criterio puntuable permite distinguir entre las alternativas que cumplen los requisitos. Si en nuestra simulación un rollo es incompatible, su bajo precio no soluciona la imposibilidad de usarlo. En cambio, dos proveedores que cumplen el plazo máximo pueden obtener puntajes distintos si las reglas valoran la rapidez.",
        "Antes de abrir las ofertas, el equipo acuerda cómo se asignarán los puntos. El costo total pesa 70 puntos y la entrega 30. En costo, la oferta admisible más económica recibe 70. Las demás obtienen 70 multiplicado por el menor costo admisible y dividido por su propio costo. En entrega se otorgan 30 puntos hasta cinco días y 15 puntos de seis a diez días. Este esquema es una herramienta de aula.",
        "¿Por qué fijar la escala con anticipación? Después de conocer los precios, mover el límite de cinco a seis días podría beneficiar a un proveedor específico. Documentar la regla y su versión permite detectar ese cambio. También ayuda a reconocer una regla mal diseñada antes de empezar el proceso."
      ],
      [
        "Hacer comparables las ofertas",
        "A vende 400 etiquetas por rollo a $4.000. Para cubrir 3.000 se necesitan 7,5 rollos en el papel, pero solo se pueden comprar ocho. El costo asciende a $32.000 y sobran 200 etiquetas. B vende 600 por rollo a $5.800. Cinco rollos cuestan $29.000 y entregan exactamente lo requerido. Supongamos que los precios incluyen los mismos conceptos y que ambos acreditan compatibilidad.",
        "C ofrece 500 por rollo a $4.500 y entrega en un día. La ficha técnica indica un ancho incompatible. Aunque seis rollos costarían $27.000, C queda fuera del cálculo del menor precio admisible. Si se incluyera su valor en la fórmula, cambiaría el puntaje de las dos alternativas que sí se pueden utilizar.",
        "Cuando una oferta omite impuestos, flete u otro elemento relevante, anota qué falta y sigue el mecanismo de aclaración que corresponda. Convertir silenciosamente una cifra incompleta en costo total introduce una ventaja que nadie podría reconstruir leyendo solo el resultado."
      ],
      [
        "Examinar el resultado",
        "A entrega en cuatro días y B en ocho. A recibe 70 × 29.000 / 32.000 = 63,4375 puntos por costo y 30 por entrega. B recibe 70 y 15. Los totales, redondeados al final a dos decimales, son 93,44 para A y 85 para B. El plazo más corto de A compensa la diferencia de costo dentro de la regla fijada.",
        "Ahora piensa en una necesidad distinta, con stock disponible para dos meses. Tal vez una escala de plazos tan exigente aportaría poco. Esa reflexión sirve para diseñar una compra futura y revisar si los criterios reflejan la necesidad. Alterar a posteriori el puntaje de esta comparación impediría explicar por qué se evaluó a todos bajo las mismas condiciones."
      ],
      [
        "Independencia y registro",
        "Conocer a un vendedor puede significar desde haberlo atendido una vez hasta mantener una relación económica cercana. Describe el vínculo con precisión y activa la revisión de conflictos que corresponda antes de participar. Si es necesario apartarse de la evaluación, deja documentado quién asume la tarea. Que A resulte primera con una fórmula reproducible no elimina el deber de gestionar el vínculo.",
        "Un informe útil conserva las cotizaciones, los requisitos, la evidencia de cumplimiento, la hoja de cálculo y la justificación de la recomendación. La compra pública en Chile tiene reglas propias. Los materiales de ChileCompra permiten estudiar probidad y evaluación en ese ámbito. Una farmacia privada debe identificar las normas y los procedimientos que efectivamente le corresponden."
      ]
    ],
    "table": {
      "caption": "Resultado del ejercicio de 3.000 etiquetas",
      "rows": [
        [
          "Oferta",
          "Costo para cubrir la necesidad",
          "Resultado con la escala acordada"
        ],
        [
          "A",
          "8 rollos por $32.000 en total",
          "93,44 puntos"
        ],
        [
          "B",
          "5 rollos por $29.000 en total",
          "85 puntos"
        ],
        [
          "C",
          "6 rollos por $27.000 en total",
          "Incompatible con el equipo"
        ]
      ]
    },
    "examples": [
      [
        "Revisar una hoja que asignó siete rollos",
        [
          "Una compañera calculó 3.000 / 400 y eliminó los decimales. Su planilla muestra siete rollos de A por $28.000.",
          "Multiplica siete por 400. El resultado es 2.800, de modo que faltan 200 etiquetas para cubrir la necesidad.",
          "La solución factible exige ocho rollos. Corrige el costo y recalcula también el menor costo admisible que aparece en la fórmula de todas las alternativas."
        ]
      ],
      [
        "Una recomendación que se puede comprobar",
        [
          "El borrador dice «Elegimos A porque funciona mejor». La tabla solo acredita compatibilidad, costo y tiempo de entrega.",
          "Sustituye esa opinión por la comparación observada. A supera a B en 15 puntos por entrega y pierde aproximadamente 6,56 por costo.",
          "La ventaja final es de 8,44 puntos con la escala acordada. Adjunta los respaldos y deja constancia de la gestión del vínculo antes de tramitar la decisión."
        ]
      ]
    ],
    "practice": [
      [
        "Si B entregara en cinco días y todo lo demás siguiera igual, ¿qué ocurriría?",
        "Obtendría 70 más 30, en total 100. Superaría los 93,44 de A porque ahora ambos obtendrían el máximo por entrega."
      ],
      [
        "¿Por qué no usar $27.000 como mínimo en el cálculo?",
        "Corresponde a una oferta que no satisface un requisito excluyente del ejercicio. La fórmula se definió sobre alternativas admisibles."
      ],
      [
        "¿Cómo comprobarías si hay trato consistente ante documentos faltantes?",
        "Revisaría las reglas de aclaración y su aplicación documentada a situaciones equivalentes, incluidos los plazos y el canal usado."
      ]
    ],
    "takeaway": "Mañana reconstruye el cálculo sin la tabla. Explica por separado por qué se excluye C y por qué gana A pese al menor costo de B.",
    "feedback": "Los criterios técnicos documentados permiten evaluar el cumplimiento y explicar la recomendación. Deben aplicarse junto con las reglas de comparación y los controles de independencia que correspondan.",
    "sources": [
      [
        "ChileCompra · Guía de buenas prácticas en compras municipales",
        "https://capacitacion.chilecompra.cl/pluginfile.php/209045/mod_folder/content/0/Gu%C3%ADa-de-Buenas-Pr%C3%A1cticas-en-Compras-Municipales%20%281%29%20%282%29.pdf"
      ],
      [
        "ChileCompra · Medidas de probidad en compras públicas",
        "https://www.chilecompra.cl/2023/07/contraloria-dictamina-medidas-anticorrupcion/"
      ]
    ]
  },
};
