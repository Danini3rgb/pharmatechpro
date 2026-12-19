import type { Lesson } from './lessons';

export const TIC_LESSONS: Record<string, Lesson> = {
  "Datos y registros": {
    "goal": "Diseñar una tabla de movimientos que distinga producto, presentación, lote y operación. Detectar registros duplicados, campos ambiguos y pérdidas de información al importar datos.",
    "opening": "Una bodega ficticia recibe dos líneas con el lote 007. La primera indica 12 cajas de tiras de papel y la segunda, 12 paquetes de etiquetas. Al importar el archivo, la planilla convierte 007 en 7. Una compañera propone eliminar la segunda línea porque «el lote y la cantidad se repiten». Antes de borrar información, ¿cómo demostrarías si se trata de una misma operación?",
    "sections": [
      [
        "Decidir qué representa una fila",
        "Empieza escribiendo una frase que sirva para interpretar cualquier fila de tu tabla. En este ejercicio cada fila registra el movimiento de una presentación de un producto, de un lote, en una ubicación y en un momento determinados. Si una guía incluye dos productos, necesitarás al menos dos filas. Si el mismo producto llega en dos lotes, también habrá que mantenerlos separados.",
        "Contrasta esa tabla con un catálogo. Allí una fila puede describir una presentación con su código, nombre y unidad habitual. El catálogo responde qué significa el código. El registro de movimientos responde qué ocurrió con ese producto. Mezclar las dos preguntas en una sola casilla dificulta filtrar, contar y corregir datos.",
        "Por ejemplo, «P04 papel 12 cajas 007» contiene cuatro piezas de información. Para sumar las cantidades tendrías que leer y separar cada frase. Al reservar una columna para cada pieza, la cantidad puede tratarse como número y el lote como texto. La separación permite además cambiar la forma de presentar el nombre sin modificar el historial de las cantidades."
      ],
      [
        "Identificar el objeto y el hecho",
        "El código de producto puede distinguir una presentación en el catálogo del ejercicio. El lote agrupa unidades de una partida dentro de su contexto de fabricación. El identificador de movimiento distingue un hecho registrado. Cada uno responde a una pregunta distinta. Si se reciben dos entregas del mismo lote en días diferentes, la segunda entrega merece su propio identificador aunque coincidan producto y cantidad.",
        "En el caso inicial, M101 identifica la entrada de tiras de papel P04 y M102 la de etiquetas E02. Los dos productos llevan el texto de lote 007. Agrupar solo por ese texto produciría un saldo de 24 sin una unidad coherente. Agrupar por producto, presentación, lote y ubicación conserva la distinción. La clave adecuada depende siempre de lo que se está intentando contar.",
        "Una referencia de documento ayuda a volver a la fuente. Si la guía G17 trae tres líneas, registrar también su número de línea permite comprobar con mayor precisión cuál se incorporó. La guía completa se puede repetir en varias filas legítimas. Conviene comprobar qué combinación identifica una línea en el sistema real antes de aplicar reglas para detectar duplicados."
      ],
      [
        "Elegir el tipo de cada campo",
        "Un identificador formado por dígitos puede ser texto. Pregunta si tendría sentido obtener su promedio. Promediar los lotes 007 y 009 no da información sobre las partidas recibidas. En cambio, calcular el promedio de cajas por entrega puede ser útil si todas las filas expresan la misma unidad. La apariencia numérica de un dato no determina su función.",
        "Al importar, indica que las columnas de código y lote se traten como texto y compara una muestra con el original. Si ya se perdieron los ceros, aplicar un formato de tres dígitos podría producir una apariencia correcta en algunos casos. Quedaría sin saber si el documento decía 7, 07 o 007. Recupera el original antes de corregir.",
        "Con las fechas ocurre otro problema. «04/05» puede interpretarse de maneras diferentes y además omite el año. Un formato visible como 2026-05-04 aclara qué fecha se pretende mostrar. Comprueba también que el programa reconozca una fecha válida, porque una cadena escrita con guiones puede seguir siendo texto."
      ],
      [
        "Distinguir errores de hechos inusuales",
        "Una celda vacía puede significar que nadie hizo el conteo. Un cero afirma que se contaron cero unidades. Si sustituyes automáticamente todos los vacíos por ceros, el lector podría interpretar una tarea pendiente como un quiebre de stock confirmado. Crea un campo de estado para distinguir «pendiente», «verificado» y otras situaciones definidas en el procedimiento.",
        "Una fila repetida merece revisión. Compara identificador de origen, línea, producto, lote, instante y respaldo. Si dos movimientos comparten datos pero tienen documentos diferentes, podrían ser operaciones reales. Si reaparece el mismo identificador tras una segunda importación, investiga la carga antes de sumar. Conserva la trazabilidad de la corrección en el sistema autorizado."
      ],
      [
        "Probar la tabla antes de usarla",
        "En una copia de práctica introduce cuatro casos deliberadamente difíciles. Usa un lote con cero inicial, un producto con dos lotes, una guía con dos líneas y un conteo pendiente. Filtra cada caso y comprueba si puedes explicar qué sucedió sin abrir un comentario adicional. Después ordena la tabla completa por fecha y verifica que cada movimiento mantenga su código y cantidad. Ordenar una sola columna aislada puede romper esas asociaciones."
      ]
    ],
    "table": {
      "caption": "Diccionario mínimo de la tabla ficticia",
      "rows": [
        [
          "Campo",
          "Ejemplo",
          "Regla de revisión"
        ],
        [
          "Movimiento",
          "M101",
          "Identifica una operación en el sistema"
        ],
        [
          "Producto",
          "P04",
          "Debe existir en el catálogo"
        ],
        [
          "Lote",
          "007",
          "Conservar el texto original"
        ],
        [
          "Cantidad y unidad",
          "12 y caja",
          "Guardar en columnas separadas"
        ],
        [
          "Referencia",
          "G17 y línea 1",
          "Permitir el cotejo con la fuente"
        ]
      ]
    },
    "examples": [
      [
        "Dos filas que se parecen",
        [
          "M101 registra 12 cajas de P04, lote 007. M102 registra 12 paquetes de E02, lote 007. Ambas filas corresponden a la guía G17.",
          "Compara las líneas de la guía. La primera describe P04 y la segunda E02. Son presentaciones y unidades distintas.",
          "Conserva las dos filas. El informe indicará 12 cajas de P04 y 12 paquetes de E02. Un total global de 24 cajas sería incorrecto."
        ]
      ],
      [
        "Una segunda importación",
        [
          "Un registro de prueba contiene M201, M202 y M203. Al importar de nuevo la misma guía aparece otra fila M202.",
          "Verifica el identificador en origen, la línea y el historial de la carga. Si se confirma que la misma operación se incorporó dos veces, hay una duplicación técnica.",
          "Corrige con el mecanismo de reversión o rectificación previsto y verifica que queden tres movimientos válidos. Guarda el motivo de la corrección para poder reconstruir el conteo."
        ]
      ]
    ],
    "practice": [
      [
        "Una caja llega hoy y otra mañana con el mismo producto y lote. ¿Qué campo debe distinguirlas?",
        "El identificador de movimiento y los datos de cada recepción permiten distinguir las operaciones aunque compartan partida."
      ],
      [
        "El archivo original desapareció y un código figura como 8. ¿Puedes reconstruir 008 con certeza?",
        "No. Pudieron perderse cantidades diferentes de ceros o ninguna. Busca una fuente verificable antes de elegir una versión."
      ],
      [
        "¿En qué se diferencian «0 unidades verificadas» y «cantidad pendiente»?",
        "El cero expresa un resultado observado. El estado pendiente informa que aún falta una medición válida."
      ]
    ],
    "takeaway": "Mañana dibuja una guía de dos líneas con el mismo producto y distintos lotes. Crea las filas necesarias y muestra qué dato vincula cada una con su origen.",
    "feedback": "El lote puede repetirse entre productos y en distintas operaciones. Para identificar el hecho hacen falta contexto y una referencia propia del movimiento.",
    "sources": [
      [
        "Microsoft · Tablas de Excel y referencias estructuradas",
        "https://support.microsoft.com/es-es/excel/using-structured-references-with-excel-tables"
      ]
    ]
  },
  "Planilla de inventario": {
    "goal": "Calcular saldos por producto y lote, construir una fórmula con varios criterios y comprobar el resultado mediante un conteo independiente y pruebas controladas.",
    "opening": "La planilla dice que quedan 41 cajas de P04. En el estante destinado al lote 007 cuentas 33. Un compañero está por ingresar un ajuste de ocho cajas cuando descubres que el informe incluye otro lote del mismo producto. ¿Hay una diferencia física o estás comparando grupos distintos?",
    "sections": [
      [
        "Fijar el alcance de la comparación",
        "Un saldo siempre se refiere a algo concreto. En esta clase contamos cajas del producto P04, lote 007, en la bodega Norte, desde la apertura hasta el cierre de un turno ficticio. El conteo físico y el registro deben cubrir la misma ubicación, la misma unidad y el mismo instante de corte. Si una salida ocurre después del cierre, incluirla en un solo lado de la comparación producirá una diferencia aparente.",
        "El saldo inicial corresponde a las cajas presentes al comenzar el período. Durante el turno, las entradas aumentan la existencia y las salidas la reducen. Para el ejercicio usaremos saldo final = saldo inicial + entradas − salidas. Si el sistema guarda el saldo inicial como un movimiento de apertura, hay que evitar sumarlo dos veces. Una sola convención bien documentada permite reconstruir el resultado."
      ],
      [
        "Preparar la hoja de movimientos",
        "Crea una tabla llamada Mov en una hoja de práctica. Usa encabezados Producto, Lote, Bodega, Entrada y Salida. Para simplificar, la tabla contiene solo movimientos del turno que estamos estudiando y todas las cantidades están expresadas en cajas. Los lotes se conservan como texto. Si trabajas con más períodos, añade fecha y hora y aplica también el intervalo correspondiente.",
        "Escribe cuatro filas. La primera registra P04, 007, Norte, 12 y 0. La segunda registra P04, 007, Norte, 0 y 9. La tercera usa P04, 008, Norte, 8 y 0. La cuarta usa P04, 007, Sur, 4 y 0. En este modelo cada operación tiene una cantidad positiva en una columna y cero en la otra. El cero expresa que esa dirección no interviene en el movimiento.",
        "En otra hoja escribe en A2 el código P04, en B2 el lote 007 como texto, en C2 la ubicación Norte y en D2 el saldo inicial 30. Las siguientes columnas mostrarán entradas, salidas y saldo final. Mantén separadas las celdas de parámetros y los resultados. Así podrás cambiar el lote seleccionado sin reescribir las fórmulas."
      ],
      [
        "Leer una función antes de copiarla",
        "Si tu versión de Excel usa nombres de funciones en español y punto y coma como separador, en E2 escribe =SUMAR.SI.CONJUNTO(Mov[Entrada];Mov[Producto];A2;Mov[Lote];B2;Mov[Bodega];C2). El primer argumento identifica los valores a sumar. Después vienen parejas de columna y condición. Una fila contribuye al total solo cuando satisface las tres condiciones.",
        "En F2 usa =SUMAR.SI.CONJUNTO(Mov[Salida];Mov[Producto];A2;Mov[Lote];B2;Mov[Bodega];C2). En G2 escribe =D2+E2-F2. Si tu configuración utiliza otro separador o idioma, consulta el asistente de funciones de tu versión. Lo importante es conservar el orden de argumentos y los mismos criterios en ambas sumas.",
        "Revisa la operación sin depender del programa. Las filas primera y segunda coinciden en todos los campos. La tercera se excluye por el lote y la cuarta por la ubicación. Las entradas son 12 y las salidas 9. El resultado esperado es 30 + 12 − 9 = 33 cajas. Si la fórmula devuelve 41, revisa si incluiste las ocho cajas del lote 008."
      ],
      [
        "Comprobar que la fórmula discrimina",
        "Una respuesta correcta en una sola prueba puede ocultar un error. Introduce temporalmente una entrada de cinco cajas para otro producto con el mismo lote y ubicación. Si el saldo de P04 cambia, falta o falla el criterio de producto. Ahora prueba una salida de dos cajas que sí pertenezca a P04, lote 007, Norte. El saldo debe bajar de 33 a 31.",
        "Haz estas pruebas en una copia y retira los datos de ensayo antes de volver al caso original. Mantén una nota con cada cambio y el resultado esperado. Esa pequeña lista sirve de referencia cuando otra persona modifique los encabezados o agregue una columna. Una tabla con referencias estructuradas facilita leer qué campos usa cada fórmula."
      ],
      [
        "Conciliar sin ocultar la diferencia",
        "La diferencia en este ejercicio se define como conteo físico menos saldo calculado. Si cuentas 31 y la hoja dice 33, el resultado es −2. El signo indica que observaste dos cajas menos que las esperadas. No demuestra por qué faltan. Antes de proponer un ajuste, revisa el corte horario, los movimientos pendientes, las unidades y el alcance del conteo.",
        "Si alguien actualiza la celda del saldo inicial solo para que la diferencia sea cero, ya no se podrá saber cómo surgió el desajuste. Registra la revisión, conserva el respaldo y utiliza el proceso de corrección autorizado. La planilla de práctica permite aprender a detectar discrepancias. Un inventario real requiere además los controles y permisos de la organización."
      ]
    ],
    "table": {
      "caption": "Control manual de los movimientos del turno",
      "rows": [
        [
          "Fila",
          "Dato que se compara",
          "Aporte al saldo seleccionado"
        ],
        [
          "1",
          "P04 · 007 · Norte",
          "+12 cajas"
        ],
        [
          "2",
          "P04 · 007 · Norte",
          "−9 cajas"
        ],
        [
          "3",
          "P04 · 008 · Norte",
          "0 por lote diferente"
        ],
        [
          "4",
          "P04 · 007 · Sur",
          "0 por bodega diferente"
        ]
      ]
    },
    "examples": [
      [
        "Rastrear un saldo de 45",
        [
          "La hoja muestra 30 de apertura, 24 de entradas y 9 de salidas. El resultado aritmético de 45 es coherente con esas celdas.",
          "Las entradas de las cuatro filas suman 12 + 8 + 4 = 24. Es una pista de que se incluyeron todas las entradas del producto.",
          "Revisa lote y bodega en la fórmula de entradas. Tras aplicar ambos criterios, E2 debe mostrar 12 y G2 vuelve a 33."
        ]
      ],
      [
        "Dos momentos de corte",
        [
          "Una salida de tres cajas se registra a las 18:04. El informe corresponde a las 18:00 y marca 33. El conteo posterior a la salida da 30.",
          "Compara el conteo con el saldo del mismo momento. Si esa salida fue el único movimiento posterior, el saldo de las 18:04 es 30.",
          "La diferencia a ese corte es cero. Guarda el respaldo horario que explica por qué el primer informe mostraba tres cajas más."
        ]
      ]
    ],
    "practice": [
      [
        "¿Por qué el saldo puede ser 37 si incluyes Sur pero mantienes el lote 007?",
        "A las 33 cajas de Norte se suman las cuatro de la entrada de Sur. La comparación pierde el filtro de ubicación."
      ],
      [
        "Con apertura de 18, entrada de 7 y salida de 11, ¿qué saldo esperas y qué diferencia da un conteo de 13?",
        "El saldo es 14. Con la convención del ejercicio la diferencia es 13 − 14 = −1 caja. La causa aún debe investigarse."
      ],
      [
        "¿Qué pasaría si registraras una salida de nueve como −9 y luego restaras esa columna?",
        "Restar un número negativo añadiría nueve. La estructura elegida guarda magnitudes positivas en Salida y aplica la resta una sola vez."
      ]
    ],
    "takeaway": "Mañana reconstruye las cuatro filas y predice qué saldo aparecería si faltara solo el filtro de lote. Comprueba después la predicción.",
    "feedback": "Con 30 cajas de apertura, 12 de entrada y 9 de salida del mismo grupo, el cambio neto es de tres cajas y el saldo final asciende a 33.",
    "sources": [
      [
        "Microsoft · Función SUMAR.SI.CONJUNTO",
        "https://support.microsoft.com/es-es/excel/functions/sumifs-function"
      ],
      [
        "Microsoft · Referencias estructuradas en tablas",
        "https://support.microsoft.com/es-es/excel/using-structured-references-with-excel-tables"
      ]
    ]
  },
  "Seguridad de información": {
    "goal": "Distinguir qué propiedad de la información está en riesgo, comunicar un incidente con hechos comprobables y reconocer los límites del rol de quien lo detecta.",
    "opening": "A las 10:14 una persona del turno advierte que compartió una planilla con un destinatario equivocado. A las 10:16 deja de compartirla. A las 10:18 su compañero le pregunta si alguien descargó el archivo. El sistema que tienen a la vista no muestra ese dato. ¿Cómo se puede actuar rápido y comunicar algo útil sin afirmar más de lo que se sabe?",
    "sections": [
      [
        "Tres maneras de perder información valiosa",
        "La confidencialidad se refiere a que la información esté disponible solo para quienes están autorizados a conocerla. Una planilla compartida con una dirección ajena al equipo pone esa propiedad en riesgo aunque todas las cifras permanezcan intactas. La integridad se relaciona con mantener completos y fiables los datos y evitar alteraciones indebidas. Una columna que se ordenó por separado puede asociar cada lote con una cantidad equivocada incluso si el archivo nunca salió de la bodega.",
        "La disponibilidad consiste en poder acceder a los datos y servicios cuando se necesitan. Si el sistema deja de responder al cierre del turno, el equipo puede quedar sin la información necesaria para conciliar existencias. Las tres propiedades pueden afectarse al mismo tiempo. Un archivo que se modifica sin autorización y luego deja de abrirse plantea preguntas sobre integridad y disponibilidad, además de cualquier posible divulgación.",
        "Nombrar la propiedad afectada orienta la primera comunicación. «El sistema está malo» no permite distinguir una caída general de una discrepancia en dos filas. «Podemos abrir la tabla, pero los lotes ya no coinciden con la guía» permite que el responsable investigue el problema correcto y decida si corresponde suspender el uso de esos datos."
      ],
      [
        "Accesos adecuados para cada tarea",
        "En un ejercicio de recepción, una persona puede necesitar ingresar movimientos y otra únicamente revisar un informe. Otorgar a ambas la capacidad de eliminar el historial aumenta las consecuencias de un error. El principio de mínimo privilegio consiste en conceder los permisos necesarios para la función y revisarlos cuando esa función cambia.",
        "Las cuentas individuales permiten vincular acciones con sus responsables. Compartir una contraseña para acelerar el turno dificulta reconstruir quién modificó una fila. Si falta acceso, solicita la habilitación correspondiente. Bloquea la sesión al dejar el puesto y utiliza los mecanismos de autenticación definidos por la organización. Una solicitud de aprobación que no reconoces requiere atención aunque no haya aparecido un error visible."
      ],
      [
        "Mensajes que presionan para actuar",
        "Imagina que recibes un mensaje que exige abrir un archivo y confirmar tu cuenta en cinco minutos para evitar un supuesto bloqueo. El remitente muestra un nombre familiar. El nombre visible y la urgencia no acreditan que la petición sea legítima. Detén la interacción y consulta por una vía institucional que ya conozcas, independiente de los enlaces o teléfonos del mensaje.",
        "Si alguien ya interactuó con el mensaje, informa qué acción realizó y a qué hora. Abrir el correo, seguir un enlace y proporcionar información son hechos distintos que pueden requerir respuestas diferentes. No incluyas contraseñas ni códigos de verificación en el aviso. El equipo responsable necesita saber qué pudo ocurrir para aplicar el procedimiento adecuado."
      ],
      [
        "Distinguir lo observado de lo posible",
        "En el ejemplo de la planilla, el registro de envío o de permisos puede demostrar que se concedió acceso a un destinatario. Saber si se abrió o descargó el archivo puede requerir una revisión adicional. La ausencia de esa información en tu pantalla no demuestra que nadie lo haya consultado. Tampoco permite afirmar que la descarga ocurrió.",
        "Informa oportunamente mediante el canal de incidentes. Indica la hora de detección, el recurso afectado, qué observaste, qué medidas tomaste dentro de tus atribuciones y qué queda por verificar. Si el archivo contenía datos personales, comunica el tipo de información al área competente sin copiar las filas en un chat general. Conserva las referencias necesarias según el procedimiento. Borrar el mensaje o el historial para ocultar un error puede dificultar la investigación.",
        "El equipo designado coordina la evaluación, las medidas de contención y las comunicaciones que procedan. Quien detecta el problema no tiene que determinar por su cuenta todo el alcance antes de avisar. Si aparece un dato nuevo, incorpóralo como actualización con su hora y fuente, conservando la diferencia entre el primer aviso y lo confirmado después."
      ],
      [
        "Recuperar la operación con cuidado",
        "Una copia de respaldo puede permitir recuperar datos perdidos. Para saber si sirve es necesario que el equipo autorizado compruebe su recuperación y su contenido. Una copia del día anterior podría abrirse sin problemas y aun así carecer de los movimientos de la mañana. Volver a ella sin conciliar el período faltante produciría un inventario incompleto.",
        "En una simulación, compara la última operación confirmada en el respaldo con el registro de continuidad del turno. Identifica qué movimientos requieren revisión y comprueba que se incorporen una sola vez. La vuelta a la operación habitual debe seguir el procedimiento institucional y la validación de quienes estén a cargo."
      ]
    ],
    "table": {
      "caption": "Separar hechos y preguntas abiertas",
      "rows": [
        [
          "Momento",
          "Observación verificable",
          "Pregunta pendiente"
        ],
        [
          "10:14",
          "Se detecta un destinatario incorrecto",
          "¿Desde cuándo tenía acceso?"
        ],
        [
          "10:16",
          "Se retira el permiso visible",
          "¿Había otros permisos?"
        ],
        [
          "10:18",
          "La vista no muestra descargas",
          "¿Hay registros que pueda revisar el equipo?"
        ],
        [
          "Seguimiento",
          "Se registra el aviso",
          "¿Qué evidencia confirma el cierre?"
        ]
      ]
    },
    "examples": [
      [
        "Redactar el aviso inicial",
        [
          "El borrador dice «Filtraron toda la base». El único hecho conocido es que una planilla de movimientos se compartió con una dirección incorrecta.",
          "Una versión precisa sería «A las 10:14 detecté un permiso equivocado en la planilla del turno. Lo retiré a las 10:16. Desconozco si se abrió o descargó».",
          "Añade la referencia interna que permita ubicar el recurso y solicita revisión por el canal previsto. El aviso distingue una exposición posible de una descarga confirmada."
        ]
      ],
      [
        "Un respaldo de las ocho",
        [
          "El último movimiento del respaldo es M310. El registro de continuidad identifica M311, M312 y M313 antes de que el sistema vuelva a operar.",
          "Pide verificar qué movimientos ya están presentes en el sistema recuperado. Si M311 aparece confirmado, volver a ingresarlo duplicaría su efecto.",
          "El equipo autorizado debe conciliar M312 y M313 con los respaldos válidos y comprobar los saldos. Que la aplicación abra solo permite confirmar una parte de la recuperación."
        ]
      ]
    ],
    "practice": [
      [
        "Una fila cambia sin autorización y nadie más ve el archivo. ¿Qué propiedad se afecta directamente?",
        "La integridad. La corrección del contenido queda en duda incluso sin evidencia de divulgación."
      ],
      [
        "¿Retirar un permiso demuestra que el destinatario nunca tuvo una copia?",
        "No. Permite limitar el acceso posterior por esa vía. Para establecer qué ocurrió antes se necesitan antecedentes adicionales."
      ],
      [
        "Un mensaje pide aprobar un inicio de sesión que no realizaste. ¿Cómo respondes?",
        "No apruebes la solicitud inesperada. Comunícala por una vía institucional conocida y sigue las indicaciones del equipo responsable."
      ]
    ],
    "takeaway": "Redacta mañana un aviso de tres frases sobre un registro alterado. Incluye el hecho comprobado, una acción autorizada y una pregunta pendiente.",
    "feedback": "El responsable necesita conocer el incidente y su alcance comprobado para decidir las siguientes medidas. Las hipótesis y los datos faltantes se identifican por separado.",
    "sources": [
      [
        "NIST · Prácticas básicas de seguridad de la información",
        "https://www.nist.gov/itl/smallbusinesscyber/cybersecurity-basics"
      ],
      [
        "NIST · Definición de incidente de ciberseguridad",
        "https://csrc.nist.gov/glossary/term/cybersecurity_incident"
      ],
      [
        "BCN · Protección de datos personales",
        "https://www.bcn.cl/leychile/navegar?idNorma=141599"
      ]
    ]
  },
};
