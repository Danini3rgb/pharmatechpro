import type { Lesson } from './lessons';

export const COMUNICACION_LESSONS: Record<string, Lesson> = {
  "Escucha y comprobación": {
    "goal": "Identificar la pregunta real de una persona, explicarle un procedimiento en lenguaje claro y comprobar qué entendió sin hacerla sentir examinada.",
    "opening": "Una persona llega con dos comprobantes parecidos y dice «me mandaron otra vez para acá». La primera reacción podría ser indicarle la ventanilla que aparece en la hoja superior. Antes de hacerlo, observa que una hoja tiene una fecha anterior y la otra contiene un número de solicitud. ¿Qué dato necesitas para evitar que vuelva a hacer una fila innecesaria?",
    "sections": [
      [
        "Escuchar para descubrir la tarea",
        "Una frase breve puede contener una necesidad práctica y una emoción. «Me mandaron otra vez» deja ver una experiencia frustrante, pero todavía no identifica qué está intentando completar. Reconocer esa dificultad facilita obtener información. Una apertura posible es «Veo que ya tuvo que volver. ¿Qué trámite esperaba resolver hoy?». La pregunta invita a explicar el objetivo sin exigir que la persona conozca el nombre técnico.",
        "Durante la respuesta identifica tres elementos. El primero es la acción que intentó realizar. El segundo es lo que ocurrió en el último contacto. El tercero es la duda que sigue pendiente. Mantén separadas sus palabras de tus interpretaciones. Si la persona dice «me dijeron que ya estaba», pregunta a qué se refiere con «estaba». Podría hablar de una hora, una respuesta administrativa o la disponibilidad de un producto.",
        "Una pregunta abierta suele ser útil al inicio. Más adelante, una pregunta precisa ayuda a comprobar una fecha o un documento. Formular varias preguntas seguidas puede hacer que la persona responda solo a la última. Deja una pausa después de cada una y evita pedir antecedentes que no influyen en la orientación."
      ],
      [
        "Devolver lo que crees haber entendido",
        "Parafrasear significa resumir con tus propias palabras la idea que acabas de escuchar. En el ejemplo puedes decir «Usted ya presentó la solicitud y hoy quiere saber si hay una respuesta, ¿es así?». Si la persona corrige el resumen, recibes información nueva antes de actuar. Si confirma, queda definido el objetivo que guiará la revisión.",
        "Una buena paráfrasis conserva la incertidumbre. Si alguien menciona que cree haber extraviado un papel, evita registrar que el documento se perdió como hecho establecido. Puedes anotar que la persona no lo tiene disponible durante la consulta. Esa precisión permite que otro integrante del equipo entienda qué se observó y qué queda por comprobar."
      ],
      [
        "Explicar en partes que se puedan usar",
        "Organiza la respuesta en el orden en que se realizará la tarea. Empieza por la acción inmediata, añade dónde y con qué documento se realiza, y termina con el paso que depende del resultado. Cuando existen varias posibilidades, separa las condiciones. «Si aparece una respuesta, revise el lugar indicado. Si sigue pendiente, consulte el estado con este número» permite distinguir dos caminos.",
        "Sustituye las expresiones internas que la persona podría desconocer. En vez de decir «valide la derivación en la unidad de origen», explica qué equipo emitió la solicitud y qué necesita preguntar allí. Si utilizas una sigla, desarrolla su significado la primera vez. Un papel con tres pasos puede ser más útil que repetir un párrafo largo en voz alta."
      ],
      [
        "Comprobar la explicación con palabras propias",
        "La técnica conocida como teach-back invita a la persona a expresar lo que hará después. El propósito es evaluar la claridad de nuestra explicación. Una formulación respetuosa sería «Para asegurarme de que lo expliqué bien, ¿me cuenta qué comprobante mostrará primero y qué va a preguntar?». La respuesta entrega información que un simple «¿entendió?» rara vez proporciona.",
        "Si el relato contiene una confusión, identifica el punto concreto y cambia la forma de explicarlo. Puedes señalar la ubicación de un número, dibujar una secuencia o usar un ejemplo breve. Después vuelve a pedir que describa el paso. Repetir con más volumen las mismas palabras suele dejar intacta la ambigüedad original.",
        "Comprueba además si existen barreras relevantes para la conversación. Una persona puede tener dificultades de audición, lectura o idioma. Pregunta qué formato le acomoda y utiliza los apoyos disponibles en la institución. Cuando la conversación requiere información privada, elige el espacio y el canal apropiados antes de continuar."
      ]
    ],
    "table": {
      "caption": "Una pregunta para cada momento",
      "rows": [
        [
          "Momento",
          "Pregunta posible",
          "Qué permite conocer"
        ],
        [
          "Inicio",
          "¿Qué quiere resolver hoy?",
          "Objetivo real"
        ],
        [
          "Precisión",
          "¿Cuál fue el último documento que recibió?",
          "Secuencia de hechos"
        ],
        [
          "Confirmación",
          "¿Le entendí bien?",
          "Corrección del resumen"
        ],
        [
          "Cierre",
          "¿Qué hará al llegar allí?",
          "Comprensión del paso siguiente"
        ]
      ]
    },
    "examples": [
      [
        "Dos comprobantes y una sola consulta",
        [
          "La persona aclara que necesita saber si recibió una hora. La primera hoja registra la solicitud inicial y la segunda muestra un número de seguimiento. Ninguna contiene fecha de atención.",
          "Señala el número y explica que permite consultar el estado en el canal que figure en el documento. Distingue la fecha de emisión de la fecha de una eventual cita.",
          "Al pedir que explique el paso, la persona responde «entonces ya tengo hora mañana». Retoma las dos fechas, aclara qué se conoce y vuelve a comprobar qué consultará. Esa respuesta mostró una confusión que habría pasado inadvertida."
        ]
      ],
      [
        "Una unidad que cambia el sentido",
        [
          "En un ejercicio, la etiqueta de un colorante indica 3 mg por mL. El estudiante afirma que el frasco completo contiene 3 mg. Pregunta primero qué representa el mililitro.",
          "Dibuja dos casillas de 1 mL. Coloca 3 mg dentro de cada una. Explica que los 3 mg corresponden a cada mililitro de mezcla homogénea.",
          "Pide que calcule el contenido de tres casillas. Si responde 9 mg y explica la multiplicación, la nueva tarea aporta evidencia de comprensión."
        ]
      ]
    ],
    "practice": [
      [
        "¿Qué averiguarías ante «me dijeron que estaba listo»?",
        "Preguntaría qué trámite esperaba completar y qué le comunicaron exactamente. La frase admite varias interpretaciones."
      ],
      [
        "¿En qué se diferencian parafrasear y pedir una explicación con palabras propias?",
        "Al parafrasear compruebas tu comprensión de la persona. Al pedir que explique el siguiente paso compruebas cómo se entendió tu orientación."
      ],
      [
        "Si alguien repite la instrucción de memoria y no sabe dónde aplicarla, ¿qué harías?",
        "Usaría el documento o un ejemplo distinto para situar la acción. Luego pediría que señale el lugar o dato que utilizará."
      ]
    ],
    "takeaway": "Redacta una orientación de tres pasos para un trámite ficticio. Pide a otra persona que la explique con sus palabras y corrige la parte que generó dudas.",
    "feedback": "Explicar el procedimiento con palabras propias muestra cómo se interpretó la orientación y permite corregir malentendidos.",
    "sources": [
      [
        "AHRQ · Comprobación de la comprensión",
        "https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/teachback.html"
      ],
      [
        "AHRQ · Guía de herramientas de comunicación",
        "https://www.ahrq.gov/sites/default/files/wysiwyg/teamstepps-program/teamstepps-pocket-guide.pdf"
      ]
    ]
  },
  "Comunicación estructurada": {
    "goal": "Organizar un mensaje al equipo, distinguir hechos de interpretaciones y confirmar que las cifras y la solicitud se recibieron correctamente.",
    "opening": "El documento de recepción indica doce cajas. El conteo en la mesa da diez y quedan dos bultos cerrados por revisar. En medio del cambio de turno alguien anuncia «faltan dos cajas». ¿Qué parte del mensaje describe algo observado y qué parte adelanta una conclusión? Vas a transformar esa frase en una comunicación que permita actuar sin perder información.",
    "sections": [
      [
        "Una situación concreta necesita un destinatario",
        "Antes de comunicar, identifica para qué necesitas a la otra persona. Puede que falte confirmar un dato, asignar una segunda revisión o solicitar una decisión que excede tus funciones. El mismo hecho puede requerir mensajes distintos. A quien realiza el recuento le interesa qué zona revisar. A quien valida la recepción le interesa qué parte permanece sin verificar.",
        "Elige el canal de acuerdo con la urgencia, la confidencialidad y la necesidad de dejar registro. Un sistema de tareas puede servir para una conciliación programada. Una duda que requiere respuesta antes de continuar exige un contacto oportuno por el canal previsto. Enviar un mensaje sin comprobar su recepción deja abierta la posibilidad de que nadie lo atienda a tiempo."
      ],
      [
        "Ordenar la información con SBAR",
        "SBAR es una estructura para comunicar una situación, sus antecedentes relevantes, la valoración disponible y una recomendación o solicitud. Las iniciales provienen del inglés. La estructura ayuda a organizar una conversación breve. El contenido de la valoración y el tipo de solicitud deben ajustarse a las responsabilidades de quien comunica.",
        "En la situación, empieza por el asunto y el motivo del contacto. «Estoy revisando la recepción de la orden ficticia 18 y necesito confirmar el conteo antes del cierre». Esa frase permite ubicar el trámite y reconocer que existe una decisión pendiente. Si se requiere una respuesta inmediata, expresa el motivo al comienzo.",
        "En los antecedentes, incluye solo lo que modifica la interpretación. La guía menciona doce cajas, el conteo se realizó en una mesa y quedan dos bultos sin abrir. La hora de llegada puede importar si hay otras entregas mezcladas. En cambio, los comentarios sobre un error ocurrido semanas atrás suelen distraer de la tarea actual.",
        "En la valoración, separa mediciones y dudas. «Hay diez cajas verificadas en la mesa. El contenido de los otros bultos todavía no se ha contado» comunica el límite del dato. Si sospechas una diferencia de unidad entre cajas y paquetes, presenta esa posibilidad como algo que debe comprobarse. Asignar responsabilidad antes de contrastar los documentos puede desviar la revisión.",
        "En la solicitud, pide una acción que pueda reconocerse al completarse. «¿Puede verificar conmigo los dos bultos y confirmar el total antes de registrar el cierre?» concreta qué ayuda hace falta y qué condición debe cumplirse. Cuando corresponda, acuerda quién anotará el resultado."
      ],
      [
        "Cerrar el circuito de comunicación",
        "En una comunicación de circuito cerrado, una persona emite el mensaje, la otra devuelve los elementos esenciales y la primera verifica esa devolución. Este último paso importa. Si el receptor repite una cifra equivocada y nadie la corrige, la repetición solo ha hecho visible el error. El cierre ocurre al confirmar o corregir la información y asegurar que ambas partes trabajan con el mismo dato.",
        "Con cifras, conserva el número, su unidad y el objeto medido. Una comunicación sobre «quince» podría referirse a cajas, unidades por caja o minutos de espera. Si un número es difícil de oír, consulta el soporte original, repite de manera inequívoca y solicita una nueva lectura. La precisión de la voz depende también del entorno y de las interrupciones."
      ],
      [
        "Qué queda escrito",
        "El registro debe permitir reconstruir la situación sin depender de la memoria de quien habló. Incluye la referencia del caso, los datos comprobados, la acción solicitada, quién la recibió y qué quedó pendiente. Cuando llegue la respuesta, registra el resultado y la procedencia de la aclaración según el procedimiento. Una nota que diga «se avisó» deja abiertas las preguntas sobre el destinatario y el resultado.",
        "Si el primer destinatario no puede resolver la tarea, determina con él quién debe continuarla. Utiliza la vía de escalamiento definida y conserva las diferencias abiertas hasta que se aclaren. Esto evita convertir el silencio de otra persona en una aprobación supuesta."
      ]
    ],
    "table": {
      "caption": "Cómo preparar una comunicación breve",
      "rows": [
        [
          "Parte",
          "Pregunta guía",
          "Dato del caso"
        ],
        [
          "Situación",
          "¿Qué requiere atención?",
          "Recepción sin cerrar"
        ],
        [
          "Antecedentes",
          "¿Qué documentos hay?",
          "Guía de doce cajas"
        ],
        [
          "Valoración",
          "¿Qué se comprobó?",
          "Diez visibles y dos bultos pendientes"
        ],
        [
          "Solicitud",
          "¿Qué hace falta ahora?",
          "Segundo conteo y confirmación"
        ]
      ]
    },
    "examples": [
      [
        "Corregir una afirmación prematura",
        [
          "La frase inicial «faltan dos cajas» resulta de restar doce menos diez. La operación aritmética es correcta para lo que hay en la mesa.",
          "El total de la entrega todavía incluye una parte sin revisar. Cambia el mensaje por «llevamos diez cajas verificadas de doce esperadas y quedan dos bultos por revisar».",
          "Si el segundo conteo confirma doce, registra dónde aparecieron las otras dos. Si confirma diez, documenta la diferencia comprobada y sigue el circuito previsto. El primer mensaje debe permitir ambos resultados."
        ]
      ],
      [
        "Una cifra devuelta con otra unidad",
        [
          "En una simulación el emisor informa «siete cajas de diez unidades». El receptor responde «confirmo siete unidades». Señala qué parte se conservó y qué cambió.",
          "El número siete se mantuvo, pero pasó de contar cajas a contar unidades. Corrige la unidad y pide que el receptor exprese tanto la presentación como el total.",
          "Una devolución completa sería «siete cajas, diez unidades en cada una, setenta unidades en total». El emisor coteja la guía y confirma los tres datos."
        ]
      ]
    ],
    "practice": [
      [
        "¿Qué dato falta en la frase «ya le avisé»?",
        "Faltan el destinatario, la solicitud concreta, la recepción y el estado de resolución. Incluye los elementos relevantes para la continuidad."
      ],
      [
        "¿Qué diferencia hay entre «el lote no coincide» y «alguien cambió la etiqueta»?",
        "La primera afirmación puede verificarse cotejando dos identificadores. La segunda atribuye una causa que necesitaría evidencia adicional."
      ],
      [
        "Si el receptor devuelve una cantidad equivocada, ¿cuál es el siguiente paso?",
        "Corregir el dato con su unidad, pedir una nueva devolución y confirmar la coincidencia con el documento original."
      ]
    ],
    "takeaway": "Practica un mensaje de cuatro frases usando otro pedido ficticio. Pide a un compañero que devuelva la cifra y la acción solicitada. Comprueba que ambas coincidan.",
    "feedback": "La solicitud debe identificar la aclaración necesaria y permitir reconocer cuándo se ha resuelto.",
    "sources": [
      [
        "AHRQ · Estructura SBAR",
        "https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/sbar.html"
      ],
      [
        "AHRQ · TeamSTEPPS y cierre del circuito",
        "https://www.ahrq.gov/sites/default/files/wysiwyg/teamstepps-program/teamstepps-pocket-guide.pdf"
      ]
    ]
  },
  "Coordinación": {
    "goal": "Distribuir una tarea, resolver una diferencia de conteo mediante evidencia y realizar un traspaso que deje claro quién continúa el trabajo.",
    "opening": "Son las cuatro de la tarde. En una estantería hay 18 cajas cerradas y 6 unidades sueltas. Una persona registra 24 y otra registra 186. Alguien propone promediar ambos valores para terminar rápido. ¿Qué tendría que representar cada número para poder compararlos? En este caso la primera tarea de liderazgo consiste en conseguir que el equipo defina qué está contando.",
    "sections": [
      [
        "Acordar el resultado antes de repartir el trabajo",
        "Una instrucción como «revisemos la bodega» admite varias interpretaciones. Un integrante puede buscar productos vencidos mientras otro verifica cantidades. Para coordinar la actividad describe el resultado esperado de forma observable. «Al terminar, tendremos un saldo en unidades por producto y lote, con las diferencias identificadas» proporciona una referencia compartida.",
        "Establece el alcance. ¿Qué estanterías se incluyen? ¿Hasta qué hora se consideran los movimientos? ¿Cómo se distinguen los productos apartados para revisión? Si las entradas y salidas continúan durante el conteo, define cómo se documentarán para conciliar el saldo. Dos recuentos hechos a horas diferentes pueden ser correctos y producir cifras distintas.",
        "El equipo necesita saber cuándo se considera terminada la tarea. Una primera lista de cantidades puede completar el conteo físico y dejar todavía abierta la comparación documental. Separar esos estados ayuda a evitar que una persona registre como conciliado un saldo que sigue en revisión."
      ],
      [
        "Distribuir funciones y mantener la responsabilidad",
        "En un equipo pequeño, una persona puede contar, otra cotejar la presentación y otra registrar diferencias. Cada tarea debe tener una persona responsable y un momento de revisión. La expresión «lo vemos después» deja sin definir quién retomará el problema. Pide que cada integrante pueda explicar su parte y qué debe entregar a quien sigue.",
        "La coordinación incluye reconocer límites. Una persona que realiza un conteo puede documentar una discrepancia y solicitar un segundo control. Autorizar un ajuste, determinar la condición de un producto o resolver una cuestión técnica puede corresponder a otra función. Antes de comenzar, identifica la persona que puede tomar cada decisión y su vía de reemplazo.",
        "Una segunda verificación resulta más útil cuando quien revisa puede formar su propia observación. Si escucha primero la cifra esperada, existe el riesgo de orientar la búsqueda hacia esa cifra. En un ejercicio de entrenamiento se pueden realizar dos recuentos independientes y luego comparar método, unidad y resultado."
      ],
      [
        "Resolver diferencias sin perder información",
        "Vuelve a las 18 cajas y las 6 unidades sueltas. La primera persona sumó objetos visibles y trató cada caja como un elemento. La segunda convirtió cada caja en diez unidades antes de sumar las seis sueltas. Para saber si los 186 corresponden al saldo buscado, hace falta confirmar que todas las cajas son de diez, que están completas y que corresponden al mismo producto, lote y estado.",
        "Comparar el procedimiento abre una conversación verificable. Pregunta «¿Qué unidad usaste en la primera columna?» o «¿Qué movimientos incluiste desde la última recepción?». Estas preguntas dirigen la atención al origen de la diferencia. Frente a una discrepancia persistente, conserva ambos registros y deja constancia de lo que se ha descartado.",
        "La presión por cerrar un turno puede favorecer atajos. Un promedio de dos conteos incompatibles carece de significado. Una cifra provisional debe quedar identificada como tal y el equipo debe saber qué acciones dependen de resolverla. Dar espacio para que alguien señale una duda protege la calidad del registro."
      ],
      [
        "Reuniones breves con un propósito",
        "Al inicio, una reunión breve sirve para acordar metas y distribuir recursos. Durante la actividad, un encuentro puntual permite ajustar el plan si aparece un obstáculo. Al final, una revisión breve ayuda a distinguir qué funcionó y qué cambio concreto conviene probar en la siguiente ocasión. El propósito de cada encuentro determina qué información merece tiempo.",
        "Una buena revisión final conecta una observación con una acción. «Dos hojas usaban unidades distintas» permite proponer una columna obligatoria para unidad de conteo. Acordar quién modificará la plantilla y cuándo se comprobará el resultado convierte la propuesta en una tarea verificable. Al siguiente turno le interesa saber qué cambió y dónde encontrar la versión correcta."
      ]
    ],
    "table": {
      "caption": "Un traspaso que se puede verificar",
      "rows": [
        [
          "Elemento",
          "Ejemplo de registro",
          "Comprobación"
        ],
        [
          "Alcance",
          "Estante B hasta las 16 horas",
          "Coincide con el corte"
        ],
        [
          "Responsable",
          "Equipo entrante, persona asignada",
          "Aceptó la tarea"
        ],
        [
          "Pendiente",
          "Verificar presentación de dos cajas",
          "Queda identificado el lote"
        ],
        [
          "Cierre",
          "Registrar recuento validado",
          "Figura el resultado"
        ]
      ]
    },
    "examples": [
      [
        "Dos presentaciones en la misma estantería",
        [
          "Durante el segundo control se descubre que 16 cajas tienen diez unidades y dos tienen ocho. Las seis unidades sueltas corresponden al mismo artículo en este ejercicio. Revisa la hipótesis inicial.",
          "El saldo físico expresado en unidades es 16 × 10 + 2 × 8 + 6 = 182. El primer cálculo de 186 supuso que las 18 cajas tenían igual contenido.",
          "Registra la presentación de cada grupo. Si el sistema distingue códigos por presentación, concilia cada código por separado antes de decidir si el total agrupado sirve para el informe."
        ]
      ],
      [
        "Una diferencia que pasa al turno siguiente",
        [
          "La guía indica 40 unidades y el conteo confirma 38. Aún falta revisar si hubo una salida registrada después de la recepción. Redacta el estado de la tarea sin atribuir una causa.",
          "Una nota útil indica la guía, el producto y lote ficticios, la hora del conteo, los dos valores y el movimiento que queda por comprobar. Asigna la consulta a una persona.",
          "El receptor explica qué registro revisará y cómo informará el resultado. Queda definido quién puede autorizar cualquier corrección posterior."
        ]
      ]
    ],
    "practice": [
      [
        "¿Por qué no promediarías 24 objetos visibles y 186 unidades?",
        "Los números usan unidades distintas. Antes de operar hay que verificar presentación, contenido y alcance."
      ],
      [
        "¿Qué distingue un recuento finalizado de una conciliación finalizada?",
        "El recuento informa el saldo observado. La conciliación contrasta ese saldo con los documentos y registra las diferencias y su resolución."
      ],
      [
        "¿Qué harías si una persona del equipo detecta un movimiento que nadie había incluido?",
        "Reconocería el dato, revisaría su horario respecto del corte y recalcularía el saldo pertinente dejando trazabilidad."
      ]
    ],
    "takeaway": "Escribe un traspaso de tres líneas para una diferencia de dos unidades. Después elimina el nombre del responsable y explica qué riesgo aparece en el turno siguiente.",
    "feedback": "Contrastar registros, unidades y momentos de corte permite localizar la causa de una diferencia de conteo sin recurrir a acusaciones.",
    "sources": [
      [
        "AHRQ · Liderazgo, reuniones breves y traspasos",
        "https://www.ahrq.gov/sites/default/files/wysiwyg/teamstepps-program/teamstepps-pocket-guide.pdf"
      ],
      [
        "AHRQ · Comunicación estructurada",
        "https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/sbar.html"
      ]
    ]
  },
};
