// Apuntes de la Academia del 17 de diciembre de 2026. Las claves siguen el progreso local de cada capítulo.
export type Supplement = { title: string; text?: string } & (
  { application: string } | { task: string; solution: string }
);
export const STUDY_SUPPLEMENTS: Record<string, Supplement[]> = {
  "quimica:0": [
    {
      "title": "Polaridad y disolución",
      "text": "Una molécula puede contener enlaces polares y resultar globalmente apolar si su geometría cancela los dipolos. El agua estabiliza iones mediante interacciones con sus cargas parciales. Disolver requiere separar partículas del soluto y reorganizar el disolvente; el balance energético y entrópico influye en el proceso.",
      "application": "En el CO₂, los dos enlaces carbono–oxígeno son polares. Como la molécula es lineal y los enlaces apuntan en sentidos opuestos, sus efectos se cancelan. En el agua, la disposición angular conserva una zona más negativa y otra más positiva."
    },
    {
      "title": "Actividad de aplicación",
      "task": "Un grupo agrega 5 g de azúcar al agua y observa que se disuelven. ¿Puede afirmar que la solubilidad máxima es de 5 g por vaso? ¿Qué tendría que medir?",
      "solution": "El ensayo solo muestra que esa cantidad se disuelve. Para encontrar el límite hay que fijar la temperatura, medir la cantidad de agua, dejar que se alcance el equilibrio con exceso de sólido y determinar cuánto azúcar quedó disuelto. Dos vasos de distinto tamaño darían cantidades totales diferentes."
    }
  ],
  "quimica:4": [
    {
      "title": "Estequiometría y reactivo limitante",
      "text": "Una ecuación balanceada conserva átomos y carga. Sus coeficientes expresan relaciones molares. Para determinar el reactivo limitante compare moles disponibles divididos por su coeficiente.",
      "application": "En 2 A + B → C hay 4 mol de A y 3 mol de B. A permite 4/2 = 2 avances y B permite 3/1 = 3. A limita y se forman 2 mol de C."
    }
  ],
  "quimica:1": [
    {
      "title": "Ionización y pH",
      "text": "La proporción entre formas ionizada y no ionizada de un ácido débil depende del pH y pKa. En un modelo ideal, cuando pH = pKa ambas formas tienen igual concentración.",
      "application": "Para un ácido débil con pKa 4 y pH 5, la razón base conjugada/ácido es 10. Esto no determina por sí solo absorción clínica."
    }
  ],
  "quimica:3": [
    {
      "title": "Taller de soluciones",
      "text": "Un porcentaje m/v expresa gramos por 100 mL de solución. Para comparar dos soluciones convierta primero ambas a la misma unidad. Una dilución conserva cantidad de soluto si no hay pérdidas ni reacción.",
      "task": "Compare 1 g/100 mL con 5 mg/mL. ¿Cuál tiene mayor concentración?",
      "solution": "1 g/100 mL = 1000 mg/100 mL = 10 mg/mL. La primera tiene el doble de concentración."
    }
  ],
  "matematica:3": [
    {
      "title": "Interpretación de tasas",
      "text": "Un porcentaje de eventos utiliza como denominador las unidades observadas. Si se estudian pedidos, contar líneas de pedido como personas cambia la medida. La diferencia entre dos porcentajes se expresa en puntos porcentuales. Para obtener el cambio relativo se divide esa diferencia por el valor inicial.",
      "application": "Un registro pasa de 12 de 80 pedidos con diferencias a 6 de 75. Las tasas son 15 % y 8 %. La reducción absoluta es 7 puntos y la relativa es 7/15 ≈ 46,7 %. La comparación requiere criterios de registro semejantes."
    }
  ],
  "matematica:0": [
    {
      "title": "Conversión de concentraciones",
      "text": "Una concentración de masa por volumen relaciona cantidad de sustancia con volumen final. Para convertir masa a volumen divida por la concentración expresada en unidades compatibles.",
      "application": "En un ejercicio de laboratorio, 12 mg a 4 mg/mL corresponden a 12/4 = 3 mL. Compruebe que mg se cancela. El cálculo no valida una indicación clínica."
    },
    {
      "title": "Actividad de aplicación",
      "task": "Una solución académica contiene 2 g en 100 mL. Calcule la cantidad de soluto en 35 mL y explique la unidad.",
      "solution": "2 g/100 mL × 35 mL = 0,70 g. La operación supone concentración uniforme."
    }
  ],
  "matematica:1": [
    {
      "title": "Sensibilidad y especificidad",
      "text": "La sensibilidad es la proporción de positivos entre quienes tienen la condición según el estándar. La especificidad es la proporción de negativos entre quienes no la tienen. Los valores predictivos dependen de prevalencia.",
      "application": "De 100 casos con condición, 90 dan positivo: sensibilidad 90 %. De 100 sin condición, 80 dan negativo: especificidad 80 %. Los grupos son hipotéticos."
    }
  ],
  "matematica:2": [
    {
      "title": "Taller de proporciones y datos",
      "text": "Una razón compara magnitudes. Una proporción expresa una parte del total. Al comparar tasas, identifique si el denominador representa personas, pedidos o tiempo de observación.",
      "task": "En 120 pedidos, 18 tienen diferencias. En otros 80, hay 8. Calcule ambas proporciones.",
      "solution": "18/120 = 15 % y 8/80 = 10 %. La diferencia es 5 puntos porcentuales. Revise si ambos grupos usan el mismo criterio."
    }
  ],
  "anatomia:2": [
    {
      "title": "Circuito renal y balance",
      "text": "El glomérulo filtra agua y solutos pequeños desde el plasma hacia la cápsula. Los túbulos recuperan sustancias mediante transporte y también secretan algunas hacia el lumen. La orina final refleja filtración menos reabsorción más secreción para una sustancia determinada, con los supuestos del modelo.",
      "application": "Si se filtran 100 unidades, se reabsorben 80 y se secretan 5, la excreción del modelo es 25. Las unidades deben referirse al mismo intervalo. Este balance permite distinguir la dirección de cada movimiento."
    },
    {
      "title": "Equilibrio ácido-base",
      "text": "Los sistemas tampón, pulmones y riñones contribuyen a regular pH. La ventilación modifica dióxido de carbono; los riñones regulan excreción de ácido y bicarbonato. Los mecanismos operan en escalas temporales diferentes.",
      "application": "Si aumenta CO₂ en un modelo, el equilibrio tiende a disminuir pH. La compensación depende del tiempo y del estado fisiológico."
    }
  ],
  "anatomia:1": [
    {
      "title": "Circulación portal hepática",
      "text": "La vena porta lleva sangre desde órganos digestivos al hígado. Allí los sinusoides permiten intercambio con células hepáticas. El flujo portal contribuye al metabolismo presistémico de sustancias absorbidas.",
      "application": "Trace intestino, vena porta, hígado y circulación sistémica. La vía intravenosa introduce el producto en sangre sin recorrer primero la absorción intestinal."
    },
    {
      "title": "Actividad de aplicación",
      "task": "Dibuje el recorrido de sangre desde ventrículo derecho hasta aurícula izquierda. Indique dónde ocurre intercambio gaseoso.",
      "solution": "Arterias pulmonares, capilares alveolares, venas pulmonares y aurícula izquierda. El intercambio ocurre en la barrera alveolocapilar."
    }
  ],
  "anatomia:0": [
    {
      "title": "Taller de transporte a través de membranas",
      "text": "La difusión mueve partículas según su gradiente. El transporte activo utiliza energía directa o indirecta para mover sustancias contra un gradiente. La ósmosis describe movimiento neto de agua a través de una barrera selectiva.",
      "task": "Una célula se coloca en un medio hipotónico. ¿Qué tendencia presenta el agua?",
      "solution": "El agua tiende a entrar a la célula si la membrana es permeable al agua y los solutos relevantes no cruzan libremente."
    }
  ],
  "salud:0": [
    {
      "title": "Continuidad en la red asistencial",
      "text": "La atención primaria suele ser un punto de contacto para prevención y seguimiento. La referencia comunica una necesidad a otro nivel; la contrarreferencia devuelve información para continuar la atención. Las garantías explícitas en salud dependen de condiciones y normas vigentes.",
      "application": "Una persona vuelve de un hospital con indicaciones. Compare el documento de alta con el registro disponible, identifique discrepancias y comuníquelas al equipo responsable. Conserve solo la información necesaria para continuidad."
    },
    {
      "title": "Referencia y contrarreferencia",
      "text": "La referencia solicita atención a otro nivel con un motivo explícito. La contrarreferencia comunica resultados y plan al equipo que continúa el seguimiento. Los datos compartidos deben ser pertinentes y autorizados.",
      "application": "Un CESFAM deriva a una persona y recibe un informe. Identifique el motivo, las indicaciones documentadas y quién coordina el control."
    },
    {
      "title": "Taller de continuidad asistencial",
      "text": "La red combina establecimientos con capacidades diferentes. La derivación comunica una necesidad que requiere otro recurso. La contrarreferencia facilita que el equipo de origen retome el seguimiento.",
      "task": "Un paciente ficticio vuelve de especialidad sin informe. ¿Qué dato falta para continuar el plan documentado?",
      "solution": "Solicite el informe por el canal autorizado. Registre que falta el plan y coordine con el equipo responsable."
    },
    {
      "title": "Actividad de aplicación",
      "task": "Una persona vuelve a atención primaria tras una hospitalización. Prepare un traspaso de información para continuidad.",
      "solution": "Incluya motivo, intervenciones registradas, plan indicado y responsable de seguimiento, protegiendo datos."
    }
  ],
  "salud:1": [
    {
      "title": "Garantías y acceso",
      "text": "Las garantías explícitas en salud se aplican a problemas y condiciones definidos en normativa. Acceso, oportunidad, calidad y protección financiera tienen reglas específicas. La situación individual requiere verificar información oficial vigente.",
      "application": "Una persona pregunta si un diagnóstico está cubierto. Consulte los criterios oficiales y derive la verificación al canal correspondiente."
    }
  ],
  "comunicacion:2": [
    {
      "title": "Comunicación en circuito cerrado",
      "text": "Un mensaje crítico necesita un emisor identificable, un destinatario y confirmación. La repetición del receptor permite detectar diferencias en nombres o unidades. El emisor corrige y confirma el dato final. En atención al usuario, pedir una explicación con palabras propias permite ajustar la orientación.",
      "application": "El receptor escucha una unidad distinta. El emisor repite la información verificada y solicita nueva confirmación. Si la orden original es ambigua, se consulta por el canal autorizado antes de actuar."
    }
  ],
  "comunicacion:0": [
    {
      "title": "Entrevista breve",
      "text": "Una pregunta abierta permite conocer la preocupación principal. Las preguntas específicas aclaran unidades, tiempos o productos. Resuma los datos confirmados y permita correcciones sin divulgar información a terceros.",
      "application": "Una persona dice que usa dos cajas. Pregunte por los nombres y principios activos de cada una. Confirme lo que entendió y registre dudas."
    },
    {
      "title": "Taller de entrevista",
      "text": "Una pregunta abierta permite conocer qué preocupa a la persona. Después se aclaran datos concretos. La confirmación de comprensión ayuda a detectar diferencias de interpretación.",
      "task": "La persona entiende 5 mL como 5 mg. Prepare una aclaración sin asumir una concentración.",
      "solution": "Explique que mL mide volumen y mg masa. Revise la concentración de la presentación y confirme con la persona lo comprendido."
    }
  ],
  "comunicacion:1": [
    {
      "title": "Entrega de turno",
      "text": "Un traspaso útil describe situación, antecedentes pertinentes, observaciones y acciones pendientes. Identifique quién recibirá cada tarea. Evite mezclar hipótesis con hechos observados.",
      "application": "Queda un lote retenido. Informe identificador, motivo, ubicación y responsable de evaluar. Solicite confirmación de recepción del mensaje."
    },
    {
      "title": "Actividad de aplicación",
      "task": "Redacte una aclaración de circuito cerrado para una orden ficticia cuya unidad es ambigua.",
      "solution": "Solicite la unidad al emisor autorizado, repita la aclaración y confirme que coincide antes de registrarla."
    }
  ],
  "ingles:0": [
    {
      "title": "Lectura de instrucciones",
      "text": "Strength indica la potencia o concentración declarada y dosage form identifica la forma farmacéutica. Batch number corresponde al lote y expiry date al vencimiento. Keep refrigerated y do not freeze describen condiciones diferentes. Lea siempre la frase completa y la unidad.",
      "application": "Traduzca oral solution, 5 mg/mL, batch A12, do not freeze. Es una solución oral de 5 mg/mL, lote A12, que no debe congelarse. La frase no informa por sí sola la duración después de abrir."
    }
  ],
  "ingles:2": [
    {
      "title": "Reading a label",
      "text": "Strength describes the declared strength or concentration. Dosage form identifies tablet, capsule or solution. Route indicates how the product is intended to be administered. Read the units together with the number.",
      "application": "Oral solution, 5 mg/mL, batch B12 means solución oral, 5 mg/mL, lote B12. The label alone does not establish a patient-specific dose."
    },
    {
      "title": "Actividad de aplicación",
      "task": "Traduzca: Store in a dry place. Do not freeze. Batch number missing.",
      "solution": "Conservar en lugar seco. No congelar. Falta el número de lote. Verifique además el contexto del producto."
    }
  ],
  "ingles:3": [
    {
      "title": "Reporting a discrepancy",
      "text": "The phrase the batch number is missing identifies a missing lot number. Could you confirm the strength? asks for confirmation of concentration. Use the complete product name and units when reporting.",
      "application": "Translate the request: Could you confirm the route? ¿Podría confirmar la vía? A clear answer should identify the authorized route."
    }
  ],
  "ingles:1": [
    {
      "title": "Taller de lectura técnica",
      "text": "En una etiqueta inglesa, strength señala la potencia o concentración declarada. Route indica la vía y expiry date la fecha de vencimiento. Las instrucciones de almacenamiento pueden incluir condiciones adicionales.",
      "task": "Traduzca: Check the batch number and expiry date before use.",
      "solution": "Compruebe el número de lote y la fecha de vencimiento antes del uso. Batch number corresponde al lote."
    }
  ],
  "etica:0": [
    {
      "title": "Confidencialidad y decisiones",
      "text": "Los datos de salud se usan para finalidades autorizadas. Una persona puede conocer el nombre de un usuario sin estar autorizada a acceder a su tratamiento. Los conflictos de interés se declaran y gestionan según procedimientos institucionales. La trazabilidad permite revisar decisiones.",
      "application": "Un proveedor ofrece un beneficio por privilegiar un producto. Registre el ofrecimiento por el canal correspondiente y solicite orientación institucional. Compare productos con criterios técnicos documentados."
    }
  ],
  "etica:2": [
    {
      "title": "Confidencialidad en atención",
      "text": "El acceso a información clínica depende de una finalidad autorizada. Compartir solo datos necesarios reduce exposición. La identidad del solicitante y su autorización son verificaciones distintas.",
      "application": "Un familiar solicita información de una persona adulta. Verifique autorización según procedimiento antes de divulgar datos."
    }
  ],
  "etica:1": [
    {
      "title": "Conflictos de interés",
      "text": "Un beneficio personal puede influir en la selección de productos. Declarar el conflicto permite gestionar la participación en la decisión. La trazabilidad conserva criterios y responsables.",
      "application": "Un proveedor ofrece una comisión por privilegiar una marca. Registre el ofrecimiento por el canal institucional y revise las normas aplicables."
    }
  ],
  "etica:3": [
    {
      "title": "Taller de decisiones documentadas",
      "text": "La confidencialidad exige verificar finalidad y autorización. Un conflicto de interés puede afectar la independencia aunque no exista daño demostrado. La declaración permite gestionar la participación en decisiones.",
      "task": "Un proveedor ofrece un regalo ligado a ventas. ¿Qué hechos documentaría?",
      "solution": "Registre el ofrecimiento por el canal institucional y consulte la política aplicable. La elección debe basarse en criterios técnicos verificables."
    },
    {
      "title": "Actividad de aplicación",
      "task": "Un proveedor ofrece un incentivo personal por ventas. Identifique el conflicto y proponga una respuesta documentada.",
      "solution": "Declare el ofrecimiento por el canal institucional y mantenga criterios técnicos de selección. Revise la normativa aplicable."
    }
  ],
  "tic:1": [
    {
      "title": "Control de una planilla",
      "text": "Una hoja de cálculo puede sumar correctamente datos incorrectos. Use columnas separadas para fecha, producto, lote, cantidad y tipo de movimiento. Valide unidades, preserve el registro original y concilie una muestra con documentos de origen. Las cuentas individuales facilitan atribución.",
      "application": "Saldo inicial 50, entradas 12 y salidas 17 dan 45. Si el conteo físico es 43, registre una diferencia de 2 y revise movimientos. Evite modificar el saldo sin dejar constancia."
    },
    {
      "title": "Validación de planillas",
      "text": "Una fórmula puede ser correcta y usar un rango incompleto. Las validaciones de formato detectan algunos errores, pero una fecha válida puede corresponder a otro lote. Compare registros con documentos de origen.",
      "application": "Saldo 50 más 12 entradas menos 17 salidas da 45. Si el conteo físico es 43, registre una diferencia de 2 y revise movimientos."
    }
  ],
  "tic:2": [
    {
      "title": "Respaldo y recuperación",
      "text": "Una copia debe preservar archivos, fecha y alcance. La suma de verificación ayuda a detectar cambios posteriores. La recuperación se comprueba abriendo una copia y contrastando su contenido.",
      "application": "Un ZIP existe pero no puede abrirse. Registre el fallo y genere una nueva copia desde los originales disponibles; compruebe su integridad."
    }
  ],
  "tic:0": [
    {
      "title": "Taller de integridad de datos",
      "text": "Una clave identifica una fila y permite relacionarla con otras tablas. Una copia de seguridad conserva una versión recuperable. La verificación de integridad ayuda a detectar cambios, aunque no demuestra por sí sola que los datos originales fueran correctos.",
      "task": "Dos filas tienen igual lote pero productos distintos. ¿Qué identificador compuesto usaría?",
      "solution": "Use producto y lote, junto con los demás identificadores necesarios del sistema. Verifique contra el documento de origen."
    },
    {
      "title": "Actividad de aplicación",
      "task": "Diseñe columnas para registrar entrada y salida de un lote. Explique cómo comprobaría el saldo.",
      "solution": "Incluya fecha, producto, lote, movimiento, cantidad, unidad y responsable. Concilie saldo inicial más entradas menos salidas con documentos."
    }
  ],
  "farmacologia-basica:3": [
    {
      "title": "Vida media y exposición",
      "text": "En un modelo de eliminación de primer orden, una fracción constante se elimina en intervalos iguales. La vida media es el tiempo necesario para reducir la concentración a la mitad bajo los supuestos del modelo. El aclaramiento y el volumen aparente influyen en ella. Con nuevas entradas puede haber acumulación.",
      "application": "Una concentración hipotética de 80 unidades y vida media de 4 horas pasa a 40 a las 4 horas, 20 a las 8 y 10 a las 12. El cálculo supone ausencia de nuevas entradas. No determina una pauta clínica."
    },
    {
      "title": "Actividad de aplicación",
      "task": "En un modelo de primer orden quedan 96 unidades. La vida media es 4 horas. Calcule el remanente tras 12 horas.",
      "solution": "Tres vidas medias producen 96 → 48 → 24 → 12 unidades. Supone ausencia de nuevas entradas y condiciones constantes."
    },
    {
      "title": "Estado estacionario",
      "text": "Con entradas repetidas y eliminación lineal estable, la cantidad promedio puede aproximarse a un estado estacionario. En administración intermitente persisten oscilaciones entre máximos y mínimos. El tiempo de aproximación depende de la vida media.",
      "task": "Una concentración cae a la mitad cada 4 h en un modelo sin nuevas entradas. ¿Qué fracción queda tras 3 vidas medias?",
      "solution": "Queda (1/2)^3 = 1/8. Con entradas repetidas el cálculo requiere incorporar cada entrada."
    }
  ],
  "farmacologia-basica:0": [
    {
      "title": "Biodisponibilidad y primer paso",
      "text": "La liberación depende de la forma farmacéutica. La absorción y el metabolismo presistémico influyen en la fracción que llega a circulación. Para comparar exposición se consideran dosis y curva concentración-tiempo.",
      "application": "En un modelo llegan 60 de 100 unidades administradas. La fracción es 0,60. Dos formas con igual cantidad declarada pueden tener perfiles diferentes."
    }
  ],
  "farmacologia-basica:7": [
    {
      "title": "Farmacodinámica y potencia",
      "text": "La afinidad describe unión a un blanco y la eficacia se relaciona con la respuesta que puede producir. La potencia compara concentraciones necesarias para un efecto en un sistema definido. La seguridad depende de otros factores.",
      "application": "En un ensayo A alcanza un efecto con 2 unidades y B con 8. A es más potente para ese efecto en el ensayo. La comparación no establece una dosis clínica."
    }
  ],
  "farmacologia-basica:2": [
    {
      "title": "Taller de aclaramiento",
      "text": "El aclaramiento relaciona velocidad de eliminación y concentración en un modelo. El volumen aparente vincula cantidad y concentración. En un modelo lineal simple, la vida media depende de ambos parámetros.",
      "task": "Si el aclaramiento disminuye y el volumen permanece constante, ¿qué tendencia tiene la vida media?",
      "solution": "En el modelo simple, t½ = 0,693 × V/CL. Al disminuir CL aumenta t½. El modelo no determina por sí solo un ajuste clínico."
    }
  ],
  "farmacologia-basica:6": [
    {
      "title": "Curvas concentración-tiempo",
      "text": "Una curva describe cómo cambia la concentración tras una administración. Cmax es el máximo observado y Tmax el momento de ese máximo. El área bajo la curva resume exposición durante el intervalo medido. Dos curvas pueden compartir área y diferir en sus máximos.",
      "task": "En otro estudio se midió cada 30 minutos durante dos horas y luego cada dos horas hasta las seis. ¿Se puede usar la suma simple de los puntos interiores para calcular el área?",
      "solution": "Los intervalos son desiguales. Convierte 30 minutos en 0,5 horas y multiplica cada promedio de concentraciones vecinas por su intervalo, primero de 0,5 h y luego de 2 h. Suma las áreas parciales."
    }
  ],
  "farmacologia-basica:1": [
    {
      "title": "Aclaramiento y volumen aparente",
      "text": "El aclaramiento relaciona la velocidad de eliminación con la concentración. El volumen aparente relaciona cantidad corporal y concentración plasmática. En un modelo lineal de un compartimento, la vida media es 0,693 × V/CL. El volumen aparente puede superar un volumen anatómico.",
      "task": "Con V constante, CL pasa de 4 a 2 unidades de volumen por tiempo. ¿Qué ocurre con la vida media del modelo?",
      "solution": "Se duplica, pues CL está en el denominador. La relación requiere los supuestos del modelo."
    }
  ],
  "farmacologia-basica:4": [
    {
      "title": "Agonismo y antagonismo",
      "text": "Un agonista activa un receptor y un antagonista puede impedir la acción del agonista. En un ensayo, un antagonista competitivo reversible puede desplazar la curva hacia concentraciones mayores. El resultado depende del sistema y de la concentración.",
      "task": "Una curva se desplaza a la derecha sin cambiar su máximo en un ensayo. ¿Qué explicación es compatible?",
      "solution": "Es compatible con antagonismo competitivo reversible bajo los supuestos del ensayo. Se requieren más datos para identificar el mecanismo."
    }
  ],
  "farmacologia-basica:5": [
    {
      "title": "Metabolismo e interacciones",
      "text": "La inhibición de una enzima puede reducir el metabolismo de un sustrato. La inducción puede aumentar su expresión o actividad con el tiempo. Para profármacos, modificar una vía puede cambiar la formación del metabolito activo. El sentido del efecto depende del producto.",
      "task": "Un fármaco activo se elimina principalmente por una vía inhibida por otro producto. ¿Qué tendencia se considera?",
      "solution": "Puede aumentar la exposición al fármaco activo. Se revisan otras vías, evidencia específica y contexto con el profesional."
    }
  ],
  "fisiopatologia:4": [
    {
      "title": "Edema y distribución de líquidos",
      "text": "El movimiento de líquido entre capilares y tejidos depende de fuerzas hidrostáticas, oncóticas y drenaje linfático. Un aumento de presión venosa puede favorecer filtración al tejido. Una reducción de proteínas plasmáticas también modifica el balance. El edema por sí solo tiene múltiples explicaciones.",
      "application": "En un caso ficticio se observa edema de tobillos. Registre distribución, evolución y antecedentes conocidos. Formule hipótesis sin dar diagnóstico. La valoración clínica determina qué exámenes y acciones corresponden."
    }
  ],
  "fisiopatologia:1": [
    {
      "title": "Diabetes y regulación de glucosa",
      "text": "La glucosa depende de absorción, producción hepática y utilización tisular. En diabetes pueden intervenir déficit de insulina o resistencia a su acción. La interpretación de una medición depende del momento y del método.",
      "application": "Dos glucemias se toman en condiciones distintas. Registre hora, relación con comidas y contexto antes de compararlas."
    }
  ],
  "fisiopatologia:2": [
    {
      "title": "Función renal aguda",
      "text": "Una caída de filtración puede reducir eliminación de ciertas sustancias. La creatinina cambia con retraso respecto de alteraciones agudas y depende de producción muscular. La evaluación integra tendencia y contexto.",
      "application": "Una creatinina aumenta entre muestras durante enfermedad aguda. La estimación basada en estabilidad puede ser limitada; comunique la tendencia al equipo."
    },
    {
      "title": "Taller de perfusión y función renal",
      "text": "La perfusión aporta sangre al riñón. La filtración depende de presiones y de propiedades de la barrera glomerular. La creatinina sérica aporta información indirecta y puede retrasarse ante cambios agudos.",
      "task": "Una medición de creatinina aumenta tras un período de enfermedad aguda. ¿Qué información adicional importa?",
      "solution": "Revise tendencia, momento de toma, contexto clínico y otras mediciones. La cifra aislada no establece causa ni pauta farmacológica."
    }
  ],
  "fisiopatologia:0": [
    {
      "title": "Actividad de aplicación",
      "task": "En un caso ficticio se observa edema. Separe observación, dos hipótesis y datos faltantes.",
      "solution": "El edema es observado; alteración de presión hidrostática o de proteínas plasmáticas son hipótesis. Se requiere contexto clínico."
    }
  ],
  "dispensacion:0": [
    {
      "title": "Lectura y aclaración de recetas",
      "text": "Una orden se interpreta identificando principio activo, forma, concentración, vía, cantidad e instrucciones. La condición de venta determina requisitos adicionales. Si falta una unidad o hay discrepancias, se solicita aclaración autorizada y se documenta. La orientación se basa en la información específica del producto.",
      "application": "Una receta indica 5 sin unidad y existen dos concentraciones. La cantidad no puede interpretarse con seguridad. Registre la duda, solicite aclaración al profesional responsable y conserve la respuesta."
    },
    {
      "title": "Actividad de aplicación",
      "task": "Una receta ficticia dice 5 sin unidad. Enumere qué datos necesita antes de interpretar la cantidad.",
      "solution": "Solicite aclaración autorizada de unidad y presentación. Registre la consulta y la respuesta sin alterar la receta original."
    }
  ],
  "dispensacion:3": [
    {
      "title": "Conciliación de listas",
      "text": "La receta, el registro de alta y el uso real pueden diferir. Compare principio activo, forma, concentración y pauta documentada. Una discrepancia puede ser intencional y requiere aclaración autorizada.",
      "application": "Dos marcas contienen el mismo principio activo. Registre la posible duplicación y solicite revisión profesional antes de modificar el tratamiento."
    }
  ],
  "dispensacion:4": [
    {
      "title": "Orientación sobre conservación",
      "text": "La conservación depende de producto, presentación y estado de apertura. Una regla universal de días o temperatura puede ser incorrecta. Consulte el folleto autorizado y compruebe comprensión.",
      "application": "Dos plumas de insulina tienen concentraciones diferentes. Revise instrucciones de cada producto y derive cualquier cambio al profesional."
    }
  ],
  "dispensacion:1": [
    {
      "title": "Taller de identificación de producto",
      "text": "La revisión compara receta y presentación en principio activo, forma, concentración y vía. Las condiciones de venta pueden imponer controles específicos. Las dudas se aclaran con el profesional responsable.",
      "task": "La orden indica una cantidad sin unidad y hay dos concentraciones disponibles. ¿Cómo procede?",
      "solution": "Registre la discrepancia y solicite aclaración autorizada antes de seleccionar. La frecuencia de venta no resuelve la ambigüedad."
    }
  ],
  "formulario:1": [
    {
      "title": "Comparación de monografías",
      "text": "Una monografía identifica el producto y reúne información sobre indicaciones, advertencias y conservación. El registro sanitario chileno delimita la presentación autorizada. La clasificación ATC organiza sustancias en niveles, pero compartir código no acredita intercambio terapéutico. Las formas de liberación pueden diferir.",
      "application": "Dos envases contienen el mismo principio activo y distintas formas de liberación. Compare registro, forma, concentración y folleto autorizado. Solicite revisión profesional antes de cualquier sustitución."
    }
  ],
  "formulario:0": [
    {
      "title": "Monografía y registro",
      "text": "Una monografía organiza información del principio activo y de una presentación. El registro chileno delimita el producto autorizado. Las indicaciones de una ficha extranjera pueden diferir.",
      "application": "Una ficha extranjera describe otra concentración. Consulte el registro y folleto de la presentación chilena antes de aplicar la información."
    }
  ],
  "formulario:4": [
    {
      "title": "Clasificación ATC",
      "text": "ATC organiza sustancias por niveles anatómicos, terapéuticos, farmacológicos y químicos. Un código amplio agrupa productos con características compartidas. La clasificación no acredita equivalencia terapéutica.",
      "application": "Dos productos comparten un grupo ATC. Compare forma, vía y autorización específica antes de concluir si pueden intercambiarse."
    }
  ],
  "formulario:3": [
    {
      "title": "Taller de monografías",
      "text": "Una monografía organiza propiedades, indicaciones y advertencias. Una presentación concreta se identifica por forma, concentración y vía. El registro local y el folleto autorizado permiten verificar el alcance de la información.",
      "task": "Dos productos comparten principio activo y uno es de liberación modificada. ¿Qué debe comparar?",
      "solution": "Revise las presentaciones autorizadas y las instrucciones específicas. La misma sustancia no demuestra perfiles de liberación equivalentes."
    }
  ],
  "formulario:2": [
    {
      "title": "Actividad de aplicación",
      "task": "Compare dos presentaciones con igual principio activo y distinta liberación. Describa qué fuentes consultaría.",
      "solution": "Compruebe registro y folleto autorizado de cada presentación en Chile. La identidad del principio activo no demuestra intercambiabilidad."
    }
  ],
  "legislacion:0": [
    {
      "title": "Ámbito de las normas chilenas",
      "text": "El Código Sanitario establece disposiciones generales. El D.S. 466 regula establecimientos farmacéuticos y materias relacionadas con expendio y preparación. El D.S. 79 aborda preparados en recetarios. Para interpretar una obligación se consulta el texto consolidado, su vigencia y el tipo de establecimiento.",
      "application": "Un procedimiento antiguo cita un artículo sin fecha. Localice el texto vigente en LeyChile, identifique el ámbito y documente la diferencia. La aplicación concreta requiere revisión del responsable competente."
    },
    {
      "title": "Actividad de aplicación",
      "task": "Localice el ámbito del D.S. 466 y distíngalo del D.S. 79. Registre fecha y versión consultada.",
      "solution": "El 466 regula establecimientos farmacéuticos y materias relacionadas. El 79 trata la elaboración de preparados en recetarios. Consulte textos consolidados en BCN."
    }
  ],
  "legislacion:3": [
    {
      "title": "Lectura de una norma",
      "text": "Identifique autoridad, número, fecha y ámbito de una disposición. Consulte el texto consolidado y sus modificaciones. Una regla puede depender del tipo de establecimiento o producto.",
      "application": "Un procedimiento cita el D.S. 466 sin versión. Consulte LeyChile, localice el artículo pertinente y documente la fecha de revisión."
    }
  ],
  "legislacion:1": [
    {
      "title": "Recetarios y responsabilidades",
      "text": "El D.S. 79 regula preparados farmacéuticos en recetarios de farmacia. El D.S. 466 aborda establecimientos y expendio. La aplicación concreta requiere revisar requisitos vigentes y responsables competentes.",
      "application": "Una preparación requiere identificar fórmula y registro. Consulte el ámbito del D.S. 79 y eleve dudas al director técnico."
    }
  ],
  "legislacion:4": [
    {
      "title": "Taller de consulta normativa",
      "text": "Para interpretar una norma identifique autoridad, materia regulada, fecha y versión. El Código Sanitario y los reglamentos tienen ámbitos relacionados. Una modificación puede cambiar requisitos específicos.",
      "task": "Un procedimiento cita el D.S. 466 para una preparación magistral. ¿Qué otra norma resulta pertinente consultar?",
      "solution": "Revise el D.S. 79 sobre preparados en recetarios, además del marco aplicable del D.S. 466. Documente versiones y consulte al responsable."
    }
  ],
  "iaas:1": [
    {
      "title": "Cadena de transmisión",
      "text": "La transmisión requiere un agente, un reservorio y una vía hacia un huésped susceptible. Las manos y superficies pueden participar en la transferencia. Las precauciones estándar se aplican según el riesgo previsto. Los guantes se retiran según protocolo y se realiza higiene de manos en los momentos indicados.",
      "application": "Una tarea implica posible contacto con fluidos. Identifique el riesgo antes de seleccionar barreras según el protocolo. Después del retiro de guantes, realice la higiene indicada y evite contaminar superficies limpias."
    }
  ],
  "iaas:3": [
    {
      "title": "Precauciones estándar",
      "text": "La selección de barreras depende de la exposición prevista. La higiene de manos se realiza en los momentos indicados por el protocolo. Los guantes pueden contaminarse y su retiro requiere cuidado.",
      "application": "Una tarea puede exponer a fluidos. Evalúe el riesgo antes de elegir barreras según protocolo y realice higiene tras retirar guantes cuando corresponda."
    },
    {
      "title": "Actividad de aplicación",
      "task": "Describa qué información necesita para elegir barreras ante una tarea con posible exposición a fluidos.",
      "solution": "Evalúe tipo de exposición y protocolo vigente. La selección y retiro seguro de barreras se acompañan de higiene de manos."
    }
  ],
  "iaas:4": [
    {
      "title": "Limpieza y desinfección",
      "text": "La limpieza retira suciedad y materia orgánica. La desinfección utiliza un agente adecuado para el uso y superficie. Concentración y tiempo de contacto dependen de instrucciones autorizadas.",
      "application": "Una superficie presenta materia orgánica. Siga el procedimiento de limpieza antes de la desinfección indicada y respete las instrucciones del producto."
    }
  ],
  "iaas:2": [
    {
      "title": "Taller de precauciones",
      "text": "Las precauciones estándar consideran exposición prevista a fluidos y material contaminado. La higiene de manos se aplica en los momentos indicados. El equipo de protección se selecciona según riesgo y protocolo.",
      "task": "Una persona retira guantes tras una tarea y toca una superficie limpia. ¿Qué riesgo debe reconocer?",
      "solution": "El retiro puede contaminar manos. Realice la higiene indicada antes de tocar superficies limpias y siga el protocolo vigente."
    }
  ],
  "auxilios:0": [
    {
      "title": "Reconocimiento y entrega de una urgencia",
      "text": "La seguridad de la escena precede al contacto. Ante una persona que no responde, active ayuda de emergencia y siga al operador y la capacitación vigente. La información útil incluye ubicación, estado observado, evolución y acciones realizadas. No retrase la ayuda por buscar un dato faltante.",
      "application": "Se encuentra a una persona sin respuesta en una escena segura. Solicite ayuda urgente y comunique el lugar y el estado observado. Si desconoce la hora de inicio, informe la hora de hallazgo."
    }
  ],
  "auxilios:2": [
    {
      "title": "Reconocimiento inicial",
      "text": "La seguridad de la escena condiciona el acercamiento. Ante una persona que no responde, active el sistema de emergencia y siga al operador y su capacitación vigente. No demore la ayuda por datos faltantes.",
      "application": "Se encuentra a una persona sin respuesta. Desde un lugar seguro comunique ubicación y estado observado. Informe la hora de hallazgo si desconoce el inicio."
    },
    {
      "title": "Actividad de aplicación",
      "task": "Una persona deja de responder. Escriba qué comunicaría al servicio de emergencia desde una escena segura.",
      "solution": "Indique ubicación, estado observado y hora conocida. Active ayuda y siga instrucciones del operador y capacitación vigente."
    }
  ],
  "auxilios:1": [
    {
      "title": "Traspaso de urgencia",
      "text": "La entrega al equipo incluye situación actual, evolución observada y acciones realizadas. Distinga observaciones de diagnósticos supuestos. La información desconocida se declara como tal.",
      "application": "Una persona presenta un cambio súbito. Prepare una cronología breve y comunique cambios al equipo de respuesta sin atribuir una causa no confirmada."
    }
  ],
  "auxilios:3": [
    {
      "title": "Taller de comunicación en urgencias",
      "text": "La seguridad de la escena condiciona la ayuda inicial. La activación temprana del sistema local permite recibir instrucciones. Describa observaciones, cambios y acciones realizadas.",
      "task": "Se encuentra a una persona sin respuesta y se desconoce la hora de inicio. ¿Qué comunica?",
      "solution": "Active ayuda urgente desde un lugar seguro. Informe ubicación, estado observado y hora de hallazgo. Siga al operador y la capacitación vigente."
    }
  ],
  "calidad:2": [
    {
      "title": "Análisis de incidentes",
      "text": "Un incidente puede detectarse antes de alcanzar a la persona o producir daño. La revisión identifica barreras que funcionaron y condiciones que facilitaron la discrepancia. Los indicadores deben definir qué cuentan y cuál es el denominador. Una caída de reportes puede reflejar cambios de notificación.",
      "application": "En 200 entregas se detectan 4 discrepancias, tasa 2 %. Después hay 3 en 100, tasa 3 %. Aunque el conteo baja, la tasa sube. Revise comparabilidad y el modo de registro."
    },
    {
      "title": "Indicadores de seguridad",
      "text": "Una tasa necesita definición estable del evento y denominador. Los reportes dependen de la cultura de notificación. Una reducción de reportes puede reflejar menor detección.",
      "application": "Cuatro incidentes en 200 entregas son 2 %. Tres en 100 son 3 %. El segundo período tiene menor conteo y mayor tasa."
    },
    {
      "title": "Actividad de aplicación",
      "task": "En 120 entregas se detectan 6 discrepancias. Calcule tasa y proponga una barrera verificable.",
      "solution": "6/120 × 100 = 5 %. Una comparación documentada entre orden y presentación puede reducir errores; mida con igual definición."
    }
  ],
  "calidad:1": [
    {
      "title": "Barreras ante errores",
      "text": "Las etiquetas similares pueden favorecer selecciones equivocadas. Una verificación compara principio activo, concentración, forma y orden. La organización física y las alertas específicas complementan la revisión.",
      "application": "Dos cajas tienen diseño parecido. Identifique la diferencia de concentración y registre qué control evitó la entrega errónea."
    }
  ],
  "calidad:0": [
    {
      "title": "Taller de análisis de incidentes",
      "text": "Un análisis reconstruye qué ocurrió, en qué condiciones y qué barreras funcionaron. Un indicador necesita definición del evento y denominador. Cambios de notificación pueden modificar la tasa observada.",
      "task": "Se detectan 3 discrepancias antes de entregar en 150 pedidos. Calcule tasa y proponga un control.",
      "solution": "3/150 × 100 = 2 %. Una comparación documentada entre orden y presentación puede detectar discrepancias. Mida nuevamente con la misma definición."
    }
  ],
  "logistica:1": [
    {
      "title": "Rotación y cuarentena",
      "text": "FEFO prioriza el vencimiento más próximo entre unidades aptas. FIFO ordena por ingreso y puede producir una secuencia distinta. Un lote retenido queda separado hasta que una evaluación autorizada determine su estado. El registro conecta producto, lote, ubicación y movimientos.",
      "application": "A vence en enero y está retenido por una alarma térmica; B vence en marzo y está apto. A se mantiene separado. B puede considerarse para despacho si cumple los demás requisitos. Registre la decisión y su fundamento."
    },
    {
      "title": "Actividad de aplicación",
      "task": "A vence en enero y está retenido; B vence en marzo y está apto. Explique la selección FEFO.",
      "solution": "A permanece retenido para evaluación. B puede considerarse si cumple los demás requisitos. Registre el estado de ambos."
    }
  ],
  "logistica:3": [
    {
      "title": "Punto de reposición",
      "text": "Un modelo simple suma demanda durante el plazo de entrega y stock de seguridad. La demanda variable y los retrasos pueden modificar la estimación. Excluya del stock disponible las unidades retenidas.",
      "application": "Con 7 unidades diarias, entrega de 4 días y reserva 8, el punto estimado es 7 × 4 + 8 = 36 unidades."
    }
  ],
  "logistica:4": [
    {
      "title": "Excursión térmica",
      "text": "Registre producto, lote, rango autorizado, duración y temperatura observada. Revise continuidad y calibración del sensor. La evaluación de estabilidad requiere información específica y decisión autorizada.",
      "application": "La temperatura vuelve al rango después de una alarma. Mantenga el lote separado según procedimiento hasta evaluar la desviación."
    }
  ],
  "logistica:0": [
    {
      "title": "Taller de inventario y cadena de frío",
      "text": "FEFO ordena unidades aptas por vencimiento. Una excursión térmica exige identificar duración, rango y producto. Recuperar la temperatura actual no demuestra estabilidad durante el episodio.",
      "task": "A vence antes que B, pero A estuvo fuera de rango y permanece retenido. ¿Qué se registra?",
      "solution": "Registre la alarma y el estado de A. Solicite evaluación autorizada. B puede considerarse si cumple las condiciones de despacho."
    }
  ],
  "magistral:3": [
    {
      "title": "Escalamiento y controles",
      "text": "Una fórmula expresa cantidades y unidades sobre una masa o volumen final definido. Escalar implica multiplicar cada componente por la razón entre cantidad final y original. La preparación real requiere fórmula autorizada, equipos adecuados, control y registros de lotes. La estabilidad depende de composición, envase y condiciones.",
      "application": "Una fórmula académica tiene 2 g de componente en 100 g totales. Para 50 g el factor es 0,5. Resultan 1 g de componente y 49 g de base. La suma verifica la aritmética del modelo."
    },
    {
      "title": "Porcentaje masa a masa",
      "text": "Un porcentaje m/m expresa gramos de componente por 100 g de preparación final. El factor de escala es masa final dividida por masa original. La suma de componentes debe coincidir con la masa final.",
      "application": "Una fórmula académica contiene 3 g en 100 g. Para 40 g, el factor es 0,4 y resultan 1,2 g y 38,8 g de base."
    },
    {
      "title": "Actividad de aplicación",
      "task": "Escalone una fórmula académica de 3 g en 100 g a 40 g totales. Compruebe la suma.",
      "solution": "3 × 40/100 = 1,2 g del componente y 38,8 g de base. El cálculo no autoriza elaboración ni reemplaza controles."
    }
  ],
  "magistral:0": [
    {
      "title": "Trazabilidad de materias primas",
      "text": "El registro relaciona fórmula autorizada, lotes, cantidades, equipos y responsables. Los controles dependen de la preparación. Una apariencia normal no demuestra estabilidad ni calidad microbiológica.",
      "application": "Falta el lote de una materia prima. Recupérelo desde documentación verificable y registre la corrección con su motivo."
    }
  ],
  "magistral:4": [
    {
      "title": "Taller de cálculo y control",
      "text": "El porcentaje m/m expresa gramos por 100 g de preparación final. El factor de escala compara masa final con masa original. Los registros vinculan materia prima, lote, cantidades y controles.",
      "task": "Una fórmula académica contiene 4 g de componente en 100 g. Calcule para 25 g finales.",
      "solution": "El factor es 0,25. Corresponden 1 g de componente y 24 g de base en el modelo. La preparación real requiere autorización y controles."
    }
  ],
  "insumos:0": [
    {
      "title": "Integridad y trazabilidad de dispositivos",
      "text": "La finalidad prevista y compatibilidad orientan la selección de un dispositivo. La barrera estéril depende de integridad, condiciones de almacenamiento y vencimiento. Una alerta puede afectar un modelo, lote o serie específicos. La trazabilidad permite localizar unidades y documentar acciones.",
      "application": "Un envase aparece abierto y su contenido parece limpio. La apariencia no demuestra esterilidad. Separe la unidad según procedimiento y registre modelo, lote y estado para evaluación."
    }
  ],
  "insumos:1": [
    {
      "title": "Barrera estéril",
      "text": "La integridad del envase protege la condición estéril bajo condiciones especificadas. Una abertura o daño puede comprometer la barrera. El aspecto limpio no permite confirmar esterilidad.",
      "application": "Un paquete se encuentra abierto. Sepárelo para evaluación según procedimiento y registre lote, modelo y estado."
    }
  ],
  "insumos:2": [
    {
      "title": "Alertas de dispositivos",
      "text": "Una alerta puede identificar modelo, lote o número de serie. Compare esos identificadores con el inventario. Documente ubicación y acciones según instrucciones de la autoridad y del establecimiento.",
      "application": "Una alerta menciona el lote B de un modelo. Revise identificadores completos antes de registrar unidades afectadas."
    }
  ],
  "insumos:4": [
    {
      "title": "Taller de alertas",
      "text": "Un dispositivo se identifica por finalidad, modelo y, cuando corresponde, lote o serie. Las alertas pueden limitarse a identificadores específicos. La integridad del empaque es parte de la protección de un producto estéril.",
      "task": "Una alerta menciona modelo X lote 12. El inventario incluye X lote 12 y X lote 13. ¿Qué compara?",
      "solution": "Coteje modelo y lote con el alcance de la alerta. Separe las unidades afectadas según instrucciones y registre las acciones."
    },
    {
      "title": "Actividad de aplicación",
      "task": "Una alerta afecta un modelo y lote concretos. Describa cómo localizaría las unidades afectadas.",
      "solution": "Compare modelo y lote con el inventario, separe según procedimiento y documente ubicación y acciones."
    }
  ],
  "administracion:0": [
    {
      "title": "Conciliación de compras",
      "text": "La orden de compra indica lo solicitado y la guía describe el envío. El conteo físico establece lo recibido. Las diferencias se registran con fecha y referencia. El costo unitario requiere identificar qué gastos se incluyen y dividir por las unidades pertinentes.",
      "application": "Se solicitan 40 unidades y se reciben 38. Faltan 2. Si el costo total de 5 unidades es 1500, el costo unitario es 300 bajo esa base. Conserve el conteo real y documente la conciliación."
    },
    {
      "title": "Actividad de aplicación",
      "task": "Una orden solicita 48 unidades y se reciben 45. Registre diferencia y explique la conciliación.",
      "solution": "Faltan 3 unidades. Conserve el conteo real y vincule orden, guía y gestión de la discrepancia."
    }
  ],
  "administracion:3": [
    {
      "title": "Conciliación documental",
      "text": "La orden indica lo solicitado y la guía describe el envío. El conteo físico determina recepción efectiva. Una diferencia se documenta y se vincula con el pedido original.",
      "application": "Se solicitan 40 unidades y llegan 38. Registre 38 recibidas y una diferencia de 2. Mantenga el documento de origen."
    },
    {
      "title": "Taller de conciliación",
      "text": "La orden documenta lo solicitado, la guía lo enviado y el conteo lo recibido. Una diferencia debe conservar su referencia. El costo unitario depende de los costos incluidos y la cantidad usada como base.",
      "task": "Se solicitan 60 unidades y llegan 56. El costo de 56 unidades es 16 800. Calcule diferencia y costo unitario.",
      "solution": "Faltan 4 unidades. El costo unitario bajo esa base es 16 800/56 = 300. Registre la discrepancia por separado."
    }
  ],
  "administracion:4": [
    {
      "title": "Costo unitario",
      "text": "El costo unitario divide el costo total pertinente por unidades. Declare si el total incluye impuestos, flete o descuentos. Compare ofertas con presentaciones y bases equivalentes.",
      "application": "Un pedido de 5 unidades cuesta 1500. El costo unitario es 1500/5 = 300 bajo esa base."
    }
  ],
  "farmacologia-profunda:13": [
    {
      "title": "Mecanismo y riesgo por sistemas",
      "text": "Un fármaco puede actuar sobre receptores, enzimas o transportadores. El efecto depende del tejido y de la exposición. Los AINE inhiben ciclooxigenasas y pueden afectar la regulación renal. Los IECA modifican el sistema renina-angiotensina y los diuréticos influyen en volumen. La combinación puede elevar el riesgo renal en determinados contextos.",
      "application": "Ante una lista con AINE, IECA y diurético, identifique los principios activos y comunique la alerta al profesional. La combinación no confirma lesión renal. Los antecedentes y la evaluación clínica determinan la relevancia."
    },
    {
      "title": "Actividad de aplicación",
      "task": "Una lista incluye un AINE, un IECA y un diurético. Explique el riesgo potencial sin indicar cambios de tratamiento.",
      "solution": "La combinación puede aumentar el riesgo de lesión renal aguda por efectos sobre perfusión y volumen. Se comunica al profesional para valoración."
    },
    {
      "title": "Variación en personas mayores",
      "text": "La composición corporal y la función renal pueden cambiar con la edad. La polifarmacia aumenta las oportunidades de interacciones y duplicaciones. La conciliación compara tratamientos reales y documentados.",
      "task": "Dos marcas de una lista contienen el mismo principio activo. ¿Qué debe registrarse?",
      "solution": "La posible duplicación y las pautas documentadas. El profesional responsable evalúa la continuidad del tratamiento."
    }
  ],
  "farmacologia-profunda:1": [
    {
      "title": "Sistema cardiovascular y renal",
      "text": "Los IECA modifican la formación de angiotensina II. Los diuréticos afectan la excreción de sodio y agua. Los AINE pueden reducir la vasodilatación renal mediada por prostaglandinas. La combinación puede aumentar riesgo renal según contexto.",
      "application": "Una lista contiene los tres grupos. Identifique los productos y comunique la alerta al profesional. La combinación no demuestra lesión renal actual."
    },
    {
      "title": "Sistema renina-angiotensina",
      "text": "La renina participa en la formación de angiotensina I y la ECA transforma esta en angiotensina II. Los IECA reducen esa formación. Los antagonistas del receptor de angiotensina actúan sobre el receptor. Ambos grupos requieren seguimiento específico.",
      "task": "Compare un IECA y un antagonista del receptor de angiotensina. ¿En qué etapa difieren?",
      "solution": "El IECA actúa sobre la enzima y el antagonista sobre el receptor. Sus perfiles de seguridad requieren revisión individual."
    }
  ],
  "farmacologia-profunda:9": [
    {
      "title": "Antibacterianos y resistencia",
      "text": "Los betalactámicos interfieren con síntesis de pared bacteriana. Otros grupos actúan sobre ribosomas o ácidos nucleicos. La resistencia puede deberse a inactivación, cambio del blanco o transporte.",
      "application": "Un aislamiento resulta resistente a un agente en una prueba. Interprete el resultado para ese aislamiento y producto junto al contexto clínico y las guías."
    }
  ],
  "farmacologia-profunda:5": [
    {
      "title": "Taller de interacciones",
      "text": "Una interacción farmacocinética modifica exposición. Una interacción farmacodinámica modifica la respuesta conjunta. La inhibición enzimática puede aumentar exposición de un sustrato activo o reducir formación de un metabolito activo.",
      "task": "Un profármaco requiere metabolismo para activarse. ¿Qué puede ocurrir si se inhibe esa vía?",
      "solution": "Puede disminuir la formación del metabolito activo. Revise otras vías y el producto concreto antes de inferir relevancia clínica."
    }
  ],
  "farmacologia-profunda:0": [
    {
      "title": "Farmacología adrenérgica",
      "text": "Los receptores alfa y beta participan en respuestas simpáticas. La activación beta1 influye en la actividad cardiaca; beta2 favorece relajación del músculo liso bronquial. La selectividad es relativa y depende de exposición.",
      "task": "Una lista incluye un bloqueador beta no selectivo y un broncodilatador beta2. ¿Qué posible interacción se revisa?",
      "solution": "El bloqueo beta puede interferir con la respuesta broncodilatadora. Se identifican agentes y antecedentes para revisión profesional."
    },
    {
      "title": "Farmacología colinérgica",
      "text": "Los receptores muscarínicos responden a acetilcolina en órganos efectores. Un antagonista muscarínico puede disminuir ciertas secreciones o respuestas de músculo liso. El efecto depende del tejido y de la exposición.",
      "task": "Un producto con acción antimuscarínica se asocia a sequedad bucal. ¿Qué mecanismo puede relacionarse?",
      "solution": "La disminución de señal muscarínica puede reducir secreciones. La asociación requiere revisar el producto y otras causas."
    }
  ],
  "farmacologia-profunda:11": [
    {
      "title": "Diuréticos y electrolitos",
      "text": "Los diuréticos modifican la reabsorción de sodio en diferentes segmentos renales. Según el grupo pueden influir en eliminación o retención de potasio. La función renal y otros tratamientos modifican el riesgo de alteraciones.",
      "task": "Un registro menciona un diurético y otro medicamento que modifica potasio. ¿Qué dato requiere revisión?",
      "solution": "El tipo de diurético, función renal y potasio disponible. La combinación no permite predecir por sí sola el resultado."
    }
  ],
  "farmacologia-profunda:3": [
    {
      "title": "Antimicrobianos y susceptibilidad",
      "text": "La susceptibilidad de un aislamiento se interpreta con criterios definidos para el agente y microorganismo. La resistencia puede resultar de enzimas, cambios del blanco o transporte. El sitio de infección y la exposición alcanzable influyen en la decisión clínica.",
      "task": "Un aislamiento es susceptible a A y resistente a B. ¿Qué permite concluir?",
      "solution": "Describe el resultado de ese aislamiento bajo los criterios aplicados. La elección de tratamiento requiere contexto y guía vigente."
    }
  ],
  "farmacologia-profunda:6": [
    {
      "title": "Farmacovigilancia",
      "text": "Una sospecha de reacción adversa se registra con producto, cronología, manifestaciones y otros tratamientos. La relación temporal permite generar una señal, aunque existen causas alternativas. En Chile se consultan los canales vigentes del ISP.",
      "task": "Aparece una erupción después de iniciar un medicamento. ¿Qué información ayuda a evaluar la sospecha?",
      "solution": "Registre fechas, producto y presentación, evolución y tratamientos concomitantes. La notificación comunica una sospecha y requiere evaluación."
    }
  ],
  "farmacologia-profunda:16": [
    {
      "title": "Lectura de estudios",
      "text": "Un ensayo define población, intervención, comparación y desenlace. La diferencia absoluta resta riesgos y la relativa expresa esa diferencia respecto del riesgo inicial. Los daños y la incertidumbre también importan.",
      "task": "Un evento ocurre en 10 de 100 y 8 de 100 personas. ¿Qué diferencia se observa?",
      "solution": "La diferencia absoluta es 2 puntos porcentuales y la relativa 20 % respecto de 10 %. Revise duración y comparabilidad."
    }
  ],
  "proyectos:3": [
    {
      "title": "Medición de una mejora",
      "text": "Un proyecto define problema, alcance, responsables, recursos e indicador. La línea base describe el estado inicial. Una intervención pequeña permite observar resultados antes de extenderla. Los cambios en población o registro pueden explicar diferencias y deben documentarse.",
      "application": "Antes se observan 12 discrepancias en 80 recepciones y después 6 en 75. Las tasas son 15 % y 8 %. La diferencia de 7 puntos porcentuales orienta la revisión, junto con cambios de volumen y criterio."
    },
    {
      "title": "Actividad de aplicación",
      "task": "Una tasa pasa de 12/80 a 6/75. Calcule la diferencia absoluta y señale una limitación.",
      "solution": "15 % frente a 8 %, diferencia de 7 puntos porcentuales. Cambios de volumen o registro pueden afectar la comparación."
    }
  ],
  "proyectos:0": [
    {
      "title": "Definición de indicador",
      "text": "Un indicador requiere numerador, denominador, período y fuente. La línea base permite comparar cambios posteriores. Mantenga la definición y registre cambios de volumen o población.",
      "application": "Antes hay 12 discrepancias en 80 recepciones y después 6 en 75. Las tasas son 15 % y 8 %. La diferencia es 7 puntos porcentuales."
    }
  ],
  "proyectos:4": [
    {
      "title": "Prueba de cambio",
      "text": "Un ciclo de mejora comienza con una hipótesis y una medida. Pruebe un cambio a escala pequeña, observe resultados y ajuste el siguiente ciclo. Considere efectos no previstos.",
      "application": "Un turno usa una lista de verificación. Compare tasas con períodos semejantes y registre cambios de personal o carga."
    }
  ],
  "proyectos:1": [
    {
      "title": "Taller de mejora",
      "text": "Un problema medible se convierte en objetivo al definir población, período e indicador. Un ciclo pequeño permite probar cambios. Los resultados se interpretan considerando variación y cambios de registro.",
      "task": "Antes hay 10 discrepancias en 100 pedidos y después 6 en 75. Calcule las tasas.",
      "solution": "Las tasas son 10 % y 8 %. La diferencia es 2 puntos porcentuales. Revise comparabilidad antes de atribuirla al cambio."
    }
  ],
  "titulacion:0": [
    {
      "title": "Diseño de una pregunta investigable",
      "text": "Una pregunta delimita población, variable, contexto y período. La definición operacional establece qué cuenta como evento. Un diseño descriptivo puede estimar frecuencia y explorar patrones. La protección de datos y las autorizaciones institucionales forman parte del método.",
      "application": "Para estudiar faltantes, defina unidad de análisis como línea de pedido y período de tres meses. Registre faltante cuando el conteo físico sea menor que el documentado. Informe proporción y limitaciones."
    },
    {
      "title": "Actividad de aplicación",
      "task": "Formule una pregunta de investigación sobre faltantes de inventario y defina una variable medible.",
      "solution": "Delimite establecimiento y período. Defina faltante como diferencia entre saldo registrado y conteo físico con criterio consistente."
    }
  ],
  "titulacion:1": [
    {
      "title": "Pregunta y variable",
      "text": "Una pregunta investigable delimita población, contexto y período. La definición operacional establece cómo se contará un evento. La selección de datos requiere autorización y protección de identidad.",
      "application": "Para estudiar faltantes defina línea de pedido como unidad y faltante como conteo inferior al solicitado. Especifique el período."
    },
    {
      "title": "Taller de diseño descriptivo",
      "text": "Una pregunta de investigación define población, período y variable. La definición operacional establece cómo se identifica un evento. Un diseño descriptivo permite estimar frecuencia y explorar patrones.",
      "task": "Diseñe un indicador de faltantes por línea de pedido.",
      "solution": "Defina faltante como línea con cantidad recibida inferior a la solicitada. Divida líneas con faltantes por líneas revisadas y especifique período."
    }
  ],
  "titulacion:2": [
    {
      "title": "Informe de resultados",
      "text": "Un informe describe método, resultados y limitaciones. Las tablas requieren unidades y denominadores. Una asociación observada admite explicaciones alternativas.",
      "application": "Una tasa disminuye tras un cambio. Informe la diferencia observada y posibles cambios de registro antes de discutir causalidad."
    }
  ],
  "integracion:1": [
    {
      "title": "Caso de recepción a dispensación",
      "text": "Una entrega puede coincidir en cantidad y diferir en concentración. El proceso conecta recepción, almacenamiento, identificación y entrega. Una discrepancia se registra en la etapa donde se detecta y se comunica al responsable. Las barreras posteriores no sustituyen el control de entrada.",
      "application": "Se solicitan 30 cajas de 10 mg y llegan 28 de 10 mg y 2 de 20 mg. Registre 28 conformes con la presentación y 2 discrepantes. Separe las unidades dudosas y documente la consulta."
    },
    {
      "title": "Actividad de aplicación",
      "task": "Una entrega coincide en cantidad pero difiere en concentración. Prepare un registro de incidente.",
      "solution": "Documente producto solicitado y recibido, lote, cantidad, hora, estado y acción. Separe la discrepancia para revisión autorizada."
    }
  ],
  "integracion:0": [
    {
      "title": "De recepción a despacho",
      "text": "La trazabilidad conecta pedido, recepción, almacenamiento y entrega. Una discrepancia puede detectarse en distintas etapas. Registre dónde ocurrió y qué barrera la detectó.",
      "application": "Llegan 28 cajas correctas y 2 de otra concentración. Separe la discrepancia, registre cantidades reales y solicite revisión."
    }
  ],
  "integracion:2": [
    {
      "title": "Contingencia de cadena de frío",
      "text": "Una alarma requiere identificar producto, lote y rango autorizado. La evaluación considera duración, temperatura y datos específicos de estabilidad. El retorno al rango no demuestra calidad.",
      "application": "Un sensor registra una excursión de duración desconocida. Retenga el lote según procedimiento y comunique la incertidumbre."
    }
  ],
  "integracion:3": [
    {
      "title": "Taller integrado de trazabilidad",
      "text": "Una discrepancia puede surgir en recepción, almacenamiento o entrega. El registro conserva producto, lote, estado y acción. El análisis de barreras ayuda a detectar dónde se evitó un error.",
      "task": "Una entrega coincide en cantidad y difiere en concentración. Redacte una anotación.",
      "solution": "Registre cantidad y presentación solicitadas y recibidas, lote y hora. Separe unidades dudosas y comunique la discrepancia al responsable."
    }
  ],
  "farmacoterapia:0": [
    {
      "title": "Anticoagulación y seguridad",
      "text": "Los anticoagulantes interfieren con la cascada de coagulación y los antiagregantes con la función plaquetaria. Sus mecanismos y usos difieren. Otros medicamentos pueden aumentar el riesgo de sangrado. La valoración depende del producto, la indicación, antecedentes y función orgánica.",
      "application": "Una lista ficticia incluye warfarina y un AINE. Reconozca el posible aumento de sangrado y comunique la combinación para revisión profesional. Ante sangrado importante se requiere atención urgente."
    },
    {
      "title": "Anticoagulación y sangrado",
      "text": "Los anticoagulantes modifican la coagulación y los antiagregantes la función plaquetaria. La combinación con otros productos puede modificar el riesgo de sangrado. Los mecanismos y las indicaciones varían entre agentes.",
      "application": "Una lista incluye warfarina y un AINE. Identifique la posible interacción y solicite valoración profesional. Un sangrado importante requiere atención urgente."
    },
    {
      "title": "Actividad de aplicación",
      "task": "Una lista incluye warfarina y un AINE. Identifique la alerta y los datos que necesita el profesional.",
      "solution": "Puede aumentar el riesgo de sangrado. Verifique productos, antecedentes y cronología y comunique la alerta para evaluación."
    }
  ],
  "farmacoterapia:4": [
    {
      "title": "Diabetes y formulaciones",
      "text": "La insulina facilita utilización de glucosa y regula producción hepática. Las formulaciones difieren en perfil temporal, concentración y dispositivo. La información específica del producto es esencial para uso y conservación.",
      "application": "Dos plumas indican glargina en concentraciones distintas. Verifique presentación y folleto autorizado y derive la revisión del cambio al profesional."
    }
  ],
  "farmacoterapia:10": [
    {
      "title": "Taller de revisión farmacoterapéutica",
      "text": "Una revisión identifica cada producto, indicación documentada y tratamientos concomitantes. Los riesgos dependen del mecanismo y de la persona. Los cambios de tratamiento requieren evaluación profesional.",
      "task": "Una lista ficticia incluye dos marcas con paracetamol y un tercer producto de composición desconocida. ¿Qué verifica?",
      "solution": "Confirme principios activos y presentaciones de todos los productos. Registre posible duplicación y comunique la información al profesional responsable."
    },
    {
      "title": "Conciliación de tratamientos",
      "text": "La conciliación reúne una lista de uso real y la compara con órdenes y registros de transición. Identifique principio activo, forma, concentración y pauta documentada. Una discrepancia puede ser intencional y requiere aclaración.",
      "task": "Una lista de alta omite un producto que la persona afirma usar. ¿Cómo se documenta?",
      "solution": "Registre ambas fuentes y solicite aclaración al equipo responsable. Preserve la incertidumbre hasta verificar."
    }
  ],
  "farmacoterapia:11": [
    {
      "title": "Liberación modificada",
      "text": "Una matriz o recubrimiento puede controlar el sitio o velocidad de liberación. Alterar la forma física puede cambiar exposición. La posibilidad de abrir o triturar depende del producto específico.",
      "task": "Una persona pregunta si puede triturar un comprimido. ¿Qué se consulta?",
      "solution": "Las instrucciones autorizadas de esa presentación y al profesional responsable."
    }
  ],
  "farmacoterapia:9": [
    {
      "title": "Poblaciones y evidencia",
      "text": "Los estudios pueden excluir personas embarazadas, mayores o con función orgánica alterada. La ausencia de datos no demuestra ausencia de riesgo. La decisión individual requiere valorar beneficio, riesgo y alternativas.",
      "task": "Un estudio excluye personas con enfermedad renal avanzada. ¿Se generaliza directamente a ellas?",
      "solution": "La evidencia directa es limitada para ese grupo. Revise información específica y solicite valoración profesional."
    }
  ]
};
