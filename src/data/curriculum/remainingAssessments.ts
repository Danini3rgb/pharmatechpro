// Evaluaciones de transferencia por capítulo.
export const REMAINING_ASSESSMENTS: Record<string, [string, string, string, string, string][]> = {
  "quimica": [
    [
      "Un átomo neutro gana un electrón. ¿Qué cambia?",
      "Su carga pasa a negativa",
      "Su número de protones aumenta",
      "Cambia necesariamente de elemento",
      "El número de protones identifica el elemento."
    ],
    [
      "Un amortiguador recibe una cantidad de ácido que supera su capacidad. ¿Qué ocurre?",
      "El pH puede cambiar considerablemente",
      "El pH permanece fijo siempre",
      "Desaparece todo el soluto",
      "La capacidad de amortiguación es limitada."
    ],
    [
      "Una proteína se desnaturaliza por cambio de temperatura. ¿Qué propiedad puede alterarse?",
      "Su conformación y función",
      "El número de protones de cada átomo",
      "La identidad de todos sus aminoácidos necesariamente",
      "El plegamiento influye en la función de muchas proteínas."
    ],
    [
      "Una solución de 0,6 mol/L se diluye de 50 a 150 mL sin pérdidas. ¿Concentración final?",
      "0,2 mol/L",
      "1,8 mol/L",
      "0,6 mol/L",
      "0,6 × 50/150 = 0,2 mol/L."
    ],
    [
      "Para A ⇌ B, K = 3. Se miden 0,10 mol/L de A y 0,60 mol/L de B. ¿Qué cambio neto se espera?",
      "Aumenta A y disminuye B",
      "Aumenta B y disminuye A",
      "No cambia la composición",
      "Q = 0,60/0,10 = 6 supera a K. El proceso inverso reduce la razón hasta llegar a 3."
    ]
  ],
  "etica": [
    [
      "Un profesor necesita enseñar a ordenar atenciones por hora. ¿Qué material permite hacerlo con menor exposición?",
      "Una agenda simulada creada para la actividad",
      "Una agenda real con los nombres en iniciales",
      "Una captura real enviada a un chat cerrado",
      "La secuencia horaria puede enseñarse con datos inventados. Las otras opciones mantienen información de personas reales."
    ],
    [
      "Una empresa ofrece puntos al local que más venda de su línea. ¿Qué hecho amerita revisión antes de participar?",
      "El beneficio depende de favorecer sus ventas",
      "El premio tiene un nombre comercial",
      "La propuesta está en formato digital",
      "Vincular una ventaja a privilegiar productos puede sesgar decisiones aunque se premie al grupo."
    ],
    [
      "Una persona autorizada para retirar un documento de mayo recibe un archivo anual antes de salir del establecimiento. ¿Qué discrepancia existe?",
      "El contenido excede el alcance comprobado",
      "La fecha anual da mayor validez",
      "La identidad debe ser siempre falsa",
      "El documento preparado no coincide con el período incluido en la solicitud. Corresponde activar la revisión prevista."
    ],
    [
      "Un proveedor ofrece una ventaja personal vinculada a una decisión de compra. ¿Qué procede?",
      "Declarar el conflicto y seguir el procedimiento de revisión",
      "Aceptar sin comunicarlo",
      "Eliminar el registro del ofrecimiento",
      "La declaración permite gestionar el conflicto y documentar la decisión."
    ]
  ],
  "fisiopatologia": [
    [
      "Una persona tiene rubor. ¿Qué permite afirmar ese dato aislado?",
      "Es una observación con varias causas posibles",
      "Confirma una infección",
      "Determina un tratamiento",
      "El rubor tiene especificidad limitada."
    ],
    [
      "Tras una comida, un modelo muestra mayor entrada de glucosa al plasma. ¿Qué señal favorece su captación en ciertos tejidos?",
      "Insulina",
      "Glucagón como única señal de captación",
      "La creatinina plasmática",
      "La insulina participa en la respuesta posprandial y facilita captación en tejidos sensibles."
    ],
    [
      "La creatinina cambia rápidamente. ¿Qué supuesto puede fallar en una estimación renal?",
      "La estabilidad de creatinina",
      "La existencia de unidades",
      "La presencia de plasma",
      "Algunas estimaciones suponen estabilidad."
    ],
    [
      "Un alvéolo recibe aire y muy poca sangre. ¿Qué proceso limita el intercambio?",
      "Perfusión insuficiente",
      "Falta de ventilación exclusivamente",
      "Secreción renal",
      "El intercambio depende de ventilación y perfusión."
    ],
    [
      "Dos territorios tienen igual gradiente de presión. Uno presenta mayor resistencia. En un modelo simple, ¿qué flujo tendrá ese territorio?",
      "Menor flujo",
      "Mayor flujo",
      "El mismo flujo necesariamente",
      "En el modelo flujo = gradiente/resistencia."
    ]
  ],
  "dispensacion": [
    [
      "Una receta omite la unidad de una cantidad. ¿Qué corresponde?",
      "Solicitar aclaración autorizada",
      "Inferir la unidad habitual",
      "Elegir el envase más vendido",
      "Sin unidad no se interpreta la cantidad."
    ],
    [
      "Una persona repite una indicación con una unidad distinta. ¿Qué paso detecta el malentendido?",
      "Pedir que explique cómo la comprendió y aclarar con información autorizada",
      "Dar por confirmada la indicación",
      "Cambiar la unidad sin consultar",
      "La explicación en palabras propias permite identificar la discrepancia."
    ],
    [
      "Se refiere una exposición accidental a un producto desconocido. ¿Qué acción tiene prioridad?",
      "Activar ayuda competente desde un lugar seguro",
      "Esperar a conocer la cantidad antes de pedir ayuda",
      "Inferir la sustancia por su color",
      "La incertidumbre se comunica sin retrasar la ayuda."
    ],
    [
      "Dos marcas contienen el mismo principio activo. ¿Qué debe revisarse?",
      "Una posible duplicación",
      "Solo el precio",
      "Una equivalencia automática",
      "La conciliación permite detectar duplicaciones."
    ],
    [
      "Una persona explica que conservará abierto un producto según el plazo de otra presentación. ¿Qué se verifica?",
      "El folleto autorizado de su presentación concreta",
      "El plazo de cualquier marca",
      "Solo el color del envase",
      "Las condiciones tras apertura pueden variar por producto."
    ]
  ],
  "formulario": [
    [
      "Dos resultados de búsqueda comparten marca y difieren en concentración. ¿Qué permite identificar el registro pertinente?",
      "Cotejar presentación y número de registro",
      "Elegir el primer resultado",
      "Usar solo el nombre comercial",
      "La identificación requiere la presentación específica."
    ],
    [
      "Una ficha comercial omite una advertencia del folleto autorizado. ¿Qué fuente permite contrastarla?",
      "El folleto autorizado de la presentación",
      "La publicidad más reciente",
      "Una ficha de otra marca sin identificar",
      "La ficha debe contrastarse con la documentación específica autorizada."
    ],
    [
      "Una monografía corresponde a otra concentración. ¿Qué falta verificar?",
      "La presentación concreta",
      "Solo el precio",
      "Solo el nombre comercial",
      "Las instrucciones pueden variar por presentación."
    ],
    [
      "Una monografía describe el envase cerrado. Se consulta por un envase abierto. ¿Qué información falta?",
      "Condiciones específicas tras apertura",
      "Solo el nombre comercial",
      "El precio del envase cerrado",
      "El plazo y conservación tras apertura requieren información específica."
    ],
    [
      "Un código ATC tiene varios niveles. ¿Qué describe un grupo amplio?",
      "Una categoría de clasificación",
      "Una dosis individual",
      "Una autorización de sustitución",
      "La clasificación organiza sustancias por niveles."
    ]
  ],
  "legislacion": [
    [
      "Un procedimiento cita un decreto antiguo. ¿Qué se verifica?",
      "Texto vigente y ámbito aplicable",
      "Solo la fecha del procedimiento",
      "El precio del producto",
      "La vigencia y el ámbito orientan la aplicación."
    ],
    [
      "Una receta de producto controlado tiene requisitos específicos. ¿Qué procede?",
      "Consultar la norma aplicable a su categoría",
      "Aplicar cualquier plazo",
      "Usar una regla universal",
      "Las categorías tienen reglas específicas."
    ],
    [
      "Una comisión induce a privilegiar una marca. ¿Qué disposición merece consulta?",
      "Artículo 100 del Código Sanitario",
      "Solo el registro de inventario",
      "Ninguna norma",
      "El artículo aborda incentivos económicos."
    ],
    [
      "Un registro de entrega identifica un lote distinto del envase. ¿Cómo se corrige?",
      "Con evidencia, autorización y trazabilidad del original",
      "Borrando el dato anterior sin motivo",
      "Asignando el lote más frecuente",
      "La rectificación debe conservar el historial y la fuente."
    ],
    [
      "Un técnico detecta una duda clínica fuera de sus funciones. ¿Cómo se canaliza?",
      "Al profesional responsable según el procedimiento",
      "Se resuelve por inferencia personal",
      "Se elimina la consulta del registro",
      "La habilitación y los procedimientos delimitan responsabilidades."
    ]
  ],
  "iaas": [
    [
      "Una muestra presenta crecimiento y se desconoce cómo se obtuvo. ¿Qué conclusión es prudente?",
      "El hallazgo requiere evaluar procedencia y contexto",
      "Confirma infección por sí solo",
      "Demuestra ausencia de contaminación",
      "La interpretación depende de calidad de muestra y datos clínicos."
    ],
    [
      "Un equipo compartido puede transportar contaminación entre áreas. ¿Qué medida se revisa?",
      "La limpieza y desinfección según el procedimiento aplicable",
      "La fecha de compra solamente",
      "La ausencia de síntomas como garantía",
      "El equipo puede actuar como vehículo; la medida depende del uso y protocolo."
    ],
    [
      "Una medida se aplica a tejido vivo con un producto apropiado. ¿Qué concepto corresponde?",
      "Antisepsia",
      "Limpieza de superficies",
      "Esterilización del ambiente",
      "La antisepsia se refiere a tejidos vivos."
    ],
    [
      "La selección de barreras depende de",
      "La exposición prevista",
      "Solo el color del guante",
      "Una regla idéntica para toda tarea",
      "El riesgo de exposición orienta la selección."
    ],
    [
      "Una superficie tiene materia orgánica. ¿Qué proceso prepara la desinfección?",
      "Limpieza según procedimiento",
      "Solo registrar el color",
      "Aumentar concentración sin indicación",
      "La materia orgánica puede interferir con la desinfección."
    ]
  ],
  "auxilios": [
    [
      "Una escena presenta un peligro no controlado. ¿Qué prioridad corresponde?",
      "Solicitar ayuda desde un lugar seguro",
      "Entrar sin evaluar",
      "Esperar sin avisar",
      "La seguridad de la escena condiciona la respuesta."
    ],
    [
      "Se desconoce la hora de inicio de un evento. ¿Qué se comunica?",
      "La hora de hallazgo y la incertidumbre",
      "Una hora inventada",
      "Solo una hipótesis",
      "La cronología conocida ayuda al equipo."
    ],
    [
      "Una persona deja de responder. ¿Qué prioridad corresponde?",
      "Activar ayuda urgente según el sistema local",
      "Esperar a conocer el diagnóstico",
      "Dar una pauta improvisada",
      "La ayuda no debe demorarse."
    ],
    [
      "El equipo de emergencia recibe el caso. ¿Qué dato resulta útil?",
      "Acciones realizadas y evolución observada",
      "Una causa inventada",
      "Solo opiniones",
      "La cronología facilita continuidad."
    ]
  ],
  "calidad": [
    [
      "Un incidente se detecta antes de alcanzar al usuario. ¿Qué conviene registrar?",
      "La barrera que lo detectó",
      "Daño confirmado",
      "Solo la marca",
      "Las barreras aportan información para mejorar."
    ],
    [
      "Dos envases son similares. ¿Qué barrera resulta pertinente?",
      "Cotejar principio activo y presentación con la orden",
      "Elegir por color",
      "Omitir la revisión",
      "La identificación completa reduce confusiones."
    ],
    [
      "Hay 5 incidentes en 250 entregas. ¿Qué tasa representan?",
      "2 %",
      "5 %",
      "20 %",
      "5/250 × 100 = 2 %."
    ]
  ],
  "logistica": [
    [
      "Se recibe una cantidad menor a la guía. ¿Qué se registra?",
      "Cantidad real y diferencia",
      "La cantidad de guía como recibida",
      "Solo el precio",
      "La recepción debe reflejar el conteo real."
    ],
    [
      "A ingresó antes y B vence antes. Ambos están aptos. ¿Qué prioriza FEFO?",
      "B",
      "A siempre",
      "El más caro",
      "FEFO prioriza el vencimiento más próximo."
    ],
    [
      "Un centro consume 12 cajas al día y recibe pedidos en 5 días. Sin reserva en el modelo, ¿cuántas cajas cubren el plazo?",
      "60 cajas",
      "17 cajas",
      "120 cajas",
      "12 × 5 = 60; la variabilidad requiere una política de reserva."
    ],
    [
      "Consumo de 8 unidades/día, plazo de 3 días y reserva de 6. ¿Punto de pedido?",
      "30 unidades",
      "17 unidades",
      "24 unidades",
      "8 × 3 + 6 = 30."
    ],
    [
      "Un sensor vuelve al rango tras una alarma. ¿Qué falta para decidir sobre el lote?",
      "Evaluar el intervalo y la estabilidad específica",
      "Suponer aptitud por la temperatura actual",
      "Cambiar el vencimiento",
      "La temperatura actual no demuestra las condiciones previas."
    ]
  ],
  "magistral": [
    [
      "Una solicitud de preparación individual carece de identificación suficiente de la fórmula. ¿Qué corresponde?",
      "Canalizar la aclaración al profesional responsable",
      "Completar la fórmula por semejanza",
      "Asignar una fórmula estándar sin revisión",
      "La evaluación profesional y la prescripción pertinente preceden a la elaboración."
    ],
    [
      "Una preparación contiene partículas dispersas que sedimentan. ¿Qué forma describe el modelo?",
      "Suspensión",
      "Solución molecular homogénea",
      "Gas puro",
      "En una suspensión hay una fase particulada dispersa."
    ],
    [
      "El aspecto es normal. ¿Qué demuestra sobre estabilidad?",
      "Información visual limitada",
      "Estabilidad garantizada",
      "Esterilidad garantizada",
      "La apariencia no sustituye controles."
    ],
    [
      "Una fórmula académica contiene 4 g en 100 g. ¿Cuánto corresponde a 50 g?",
      "2 g",
      "4 g",
      "25 g",
      "La razón de escala es 50/100."
    ],
    [
      "Una hoja tiene dos lotes posibles para una materia prima. ¿Qué permite cerrar la trazabilidad?",
      "Evidencia inequívoca y rectificación autorizada",
      "Elegir el lote más reciente",
      "Eliminar la referencia de lote",
      "La trazabilidad necesita vincular el insumo concreto con su registro."
    ]
  ],
  "insumos": [
    [
      "Dos dispositivos similares tienen usos previstos diferentes. ¿Qué información permite identificarlos?",
      "Modelo, fabricante y uso previsto",
      "Solo el color",
      "El precio de compra",
      "El rotulado específico permite contrastar identidad y uso."
    ],
    [
      "Una unidad tiene un sello individual abierto aunque la fecha está vigente. ¿Qué atributo queda comprometido?",
      "La barrera de protección",
      "La identidad del fabricante necesariamente",
      "La fecha impresa",
      "La fecha no compensa una barrera abierta."
    ],
    [
      "Un aviso identifica modelo M y lote L. El inventario contiene M/L y M/K. ¿Qué unidades se investigan primero?",
      "Las que coinciden con M/L",
      "Todas las de K sin cotejo",
      "Solo las de mayor precio",
      "Los identificadores del aviso delimitan el alcance inicial."
    ],
    [
      "La caja exterior está dañada y el envase individual parece cerrado. ¿Qué permite decidir su disposición?",
      "Evaluación documentada de integridad y transporte",
      "La apariencia exterior por sí sola",
      "La fecha de compra",
      "La liberación requiere evidencia y decisión autorizada."
    ],
    [
      "Una alerta señala un número de serie. ¿Qué permite delimitarla?",
      "Cotejar el número de serie",
      "Solo el color",
      "Solo el precio",
      "La identificación específica delimita el alcance."
    ]
  ],
  "administracion": [
    [
      "Un pedido de 50 unidades recibe 47. ¿Qué diferencia se registra?",
      "3 unidades",
      "97 unidades",
      "47 unidades",
      "50 menos 47 son 3."
    ],
    [
      "Una caja de 20 unidades cuesta 6000 pesos. ¿Cuál es el costo unitario del modelo?",
      "300 pesos",
      "120 000 pesos",
      "20 pesos",
      "6000/20 = 300 pesos por unidad."
    ],
    [
      "En una semana se completan 72 de 90 registros. ¿Qué porcentaje está completo?",
      "80 %",
      "72 %",
      "18 %",
      "72/90 × 100 = 80 %. El periodo y la definición deben mantenerse."
    ],
    [
      "Un pedido de 40 recibe 38. ¿Diferencia?",
      "2",
      "78",
      "38",
      "40 menos 38 son 2."
    ],
    [
      "Un costo total de 2400 corresponde a 8 unidades. ¿Costo unitario?",
      "300",
      "19200",
      "240",
      "2400/8 = 300."
    ]
  ],
  "proyectos": [
    [
      "Un equipo quiere reducir demoras sin definir el inicio de espera. ¿Qué paso permite medir el problema?",
      "Definir inicio, fin y población del proceso",
      "Fijar una meta sin línea base",
      "Cambiar el indicador cada semana",
      "Una definición operacional permite construir una línea base."
    ],
    [
      "Un piloto depende de un proveedor único. ¿Qué elemento debe incorporar el plan?",
      "Una contingencia y un responsable de seguimiento",
      "La certeza de que no habrá demoras",
      "Solo el costo inicial",
      "La dependencia es un riesgo que requiere seguimiento."
    ],
    [
      "Una tasa pasa de 15 % a 8 %. ¿Diferencia absoluta?",
      "7 puntos porcentuales",
      "47 puntos porcentuales",
      "23 puntos porcentuales",
      "15 menos 8 son 7 puntos."
    ],
    [
      "Dos períodos tienen distintos criterios de registro. ¿Qué limita la comparación?",
      "La falta de comparabilidad",
      "Solo el tamaño del título",
      "La presencia de fechas",
      "Cambiar criterios puede modificar la tasa observada."
    ],
    [
      "Un piloto mide tiempos y errores después de cambiar un proceso. ¿Qué corresponde antes de ampliarlo?",
      "Comparar con la línea base y revisar efectos",
      "Ampliar sin revisar resultados",
      "Cambiar la definición del indicador",
      "La decisión se apoya en medidas comparables y revisión de efectos."
    ]
  ],
  "titulacion": [
    [
      "Una propuesta quiere estudiar todos los errores sin delimitar lugar o periodo. ¿Qué mejora la pregunta?",
      "Definir población, variable y periodo",
      "Aumentar el número de títulos",
      "Omitir el acceso a datos",
      "Una pregunta delimitada permite especificar método y factibilidad."
    ],
    [
      "Un equipo pretende consultar registros identificables para un estudio. ¿Qué revisa antes del acceso?",
      "Autorización, finalidad y requisitos éticos",
      "Solo el tamaño de la muestra",
      "La apariencia del formulario",
      "El acceso requiere justificación y resguardo de los datos."
    ],
    [
      "Un informe observacional encuentra una asociación. ¿Qué conclusión comunica con prudencia?",
      "La asociación observada y sus limitaciones",
      "Causalidad demostrada por el valor aislado",
      "Ausencia garantizada de sesgos",
      "El diseño y los posibles factores de confusión limitan la inferencia causal."
    ]
  ],
  "integracion": [
    [
      "Una entrega coincide en cantidad y difiere en concentración. ¿Qué se registra?",
      "La discrepancia de presentación",
      "Recepción conforme total",
      "Solo el precio",
      "La concentración forma parte de la identificación."
    ],
    [
      "Una receta omite una unidad. ¿Qué se requiere?",
      "Aclaración autorizada",
      "Inferencia por costumbre",
      "Selección por precio",
      "La unidad es necesaria para interpretar."
    ],
    [
      "Una excursión térmica termina. ¿Qué sigue sin demostrarse?",
      "La calidad del lote afectado",
      "La temperatura actual",
      "La existencia de la alarma",
      "La estabilidad requiere evaluación específica."
    ],
    [
      "Un incidente se detectó antes de entrega. ¿Qué describe el informe?",
      "Hechos, acciones y barreras",
      "Daño confirmado sin evidencia",
      "Una causa inventada",
      "El informe conserva hechos y contexto."
    ],
    [
      "Una tasa baja de 15 % a 8 %. ¿Qué diferencia se observa?",
      "7 puntos porcentuales",
      "23 puntos porcentuales",
      "8 unidades",
      "La diferencia absoluta es 15 menos 8."
    ]
  ],
  "farmacoterapia": [
    [
      "Una persona usa warfarina y un AINE. ¿Qué alerta se revisa?",
      "Posible aumento de sangrado",
      "Sangrado confirmado",
      "Ausencia de interacción",
      "La combinación requiere valoración profesional."
    ],
    [
      "Dos antihistamínicos tienen distinta penetración al sistema nervioso central. ¿Qué aspecto requiere revisar?",
      "La posible diferencia de sedación y advertencias específicas",
      "La igualdad garantizada de somnolencia",
      "Solo el tamaño del envase",
      "El perfil depende del producto y de la persona."
    ],
    [
      "Una lista registra un antidepresivo nuevo y otro sin fecha de suspensión. ¿Qué información se necesita?",
      "Estado de uso y aclaración profesional",
      "Una suspensión inferida por el nombre",
      "Solo el precio de ambos",
      "La cronología permite identificar una posible superposición para revisión."
    ],
    [
      "Hierro y levotiroxina aparecen juntos. ¿Qué se reconoce?",
      "Posible interferencia de absorción",
      "Absorción siempre idéntica",
      "Toxicidad confirmada",
      "El hierro puede interferir con determinadas formulaciones."
    ],
    [
      "Insulina y sulfonilurea figuran en una lista. ¿Qué riesgo se revisa?",
      "Hipoglucemia",
      "Resistencia bacteriana",
      "Ausencia de riesgo",
      "Ambos tratamientos pueden contribuir al riesgo."
    ],
    [
      "Un glucocorticoide sistémico puede influir en",
      "Glucosa y función inmunitaria",
      "Solo el color de la orina",
      "Solo la síntesis de pared bacteriana",
      "Los glucocorticoides modulan múltiples funciones."
    ],
    [
      "Un azol sistémico se añade a otros tratamientos. ¿Qué se revisa?",
      "Interacciones específicas",
      "Solo precio",
      "Ausencia de metabolismo",
      "Algunos azoles modifican enzimas metabólicas."
    ],
    [
      "Un antiepiléptico induce enzimas. ¿Qué puede cambiar?",
      "Exposición a otros fármacos",
      "Identidad química de todos",
      "Solo el envase",
      "La inducción puede modificar metabolismo."
    ],
    [
      "Una prueba hepática está fuera de rango. ¿Define una dosis por sí sola?",
      "No",
      "Sí siempre",
      "Solo por el nombre",
      "La evaluación depende de producto y contexto."
    ],
    [
      "Una persona lactante consulta por un producto. ¿Qué se necesita?",
      "Valoración específica de beneficio y riesgo",
      "Una regla universal",
      "Solo la marca",
      "La exposición depende de múltiples factores."
    ],
    [
      "Una lista de una persona mayor contiene dos marcas del mismo principio activo. ¿Qué se revisa?",
      "Posible duplicación",
      "Ausencia de riesgo",
      "Equivalencia de todas las dosis",
      "La conciliación identifica duplicaciones."
    ],
    [
      "Una formulación modificada se quiere triturar. ¿Qué se consulta?",
      "Instrucciones específicas del producto",
      "Solo su marca",
      "Una regla universal",
      "La manipulación puede alterar la liberación."
    ]
  ]
};
