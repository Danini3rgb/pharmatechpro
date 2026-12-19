import type { Lesson } from './lessons';

export const ANATOMY_LESSONS: Record<string, Lesson> = {
  "Organización y regulación": {
    "goal": "Relacionar células, tejidos, órganos y sistemas con una función concreta. Reconstruir un circuito de regulación y distinguir la variable controlada de la respuesta que la modifica.",
    "opening": "Dos estudiantes caminan desde una sala fresca hasta un patio soleado. Al subir una escalera sienten calor y aparece sudor en la frente. Ya sentados bajo techo, la sudoración disminuye. ¿Qué información tuvo que recibir el organismo para cambiar su respuesta? ¿Cómo puede una pequeña glándula de la piel participar en la regulación de la temperatura de todo el cuerpo? Vamos a seguir el recorrido de la señal.",
    "sections": [
      [
        "De una célula a una función del cuerpo",
        "La anatomía describe las estructuras y sus relaciones espaciales. La fisiología estudia los procesos que realizan. Al observar una glándula sudorípara, la primera pregunta puede ser dónde está y cómo se conecta con el exterior. La siguiente es cómo se produce el líquido que llega a la superficie y qué efecto tiene su evaporación. Las dos preguntas se complementan.",
        "Una célula posee una membrana que delimita su interior y regula el intercambio con el medio. Las células secretoras de una glándula movilizan sustancias a través de esa membrana. Al desplazarse ciertos iones crean diferencias que favorecen también el movimiento de agua. El resultado depende de las proteínas de transporte disponibles y de las condiciones a ambos lados de la membrana.",
        "En un tejido, grupos de células y material extracelular se organizan para desempeñar funciones relacionadas. Un epitelio puede recubrir una superficie o formar una glándula. El tejido conectivo proporciona sostén y comunica estructuras. El muscular genera fuerza y el nervioso permite recibir, procesar y transmitir señales. Estos cuatro tipos tienen variantes que se especializan según el lugar que ocupan.",
        "La piel es un órgano. Reúne una cubierta epitelial, tejido conectivo, terminaciones nerviosas, vasos con músculo liso y glándulas. La piel y sus estructuras asociadas forman el sistema tegumentario. Su participación en la pérdida de calor exige coordinación con la circulación y el sistema nervioso. Clasificar las partes ayuda a localizar cada paso del proceso."
      ],
      [
        "Qué significa mantener estable el medio interno",
        "Las células intercambian sustancias con el líquido que las rodea. La temperatura, las concentraciones de iones y la disponibilidad de nutrientes influyen en su funcionamiento. El organismo regula muchas de estas propiedades frente a cambios de actividad, alimentación y ambiente. A esta regulación dinámica se la llama homeostasis.",
        "Conviene pensar en un registro que cambia durante el día. La temperatura corporal presenta variaciones normales con la hora y la actividad. El sistema recibe información de manera continua y ajusta sus respuestas. Una medición de la temperatura de la piel depende mucho del ambiente y puede diferir de una medición que se aproxima más a la temperatura interna. Al comparar registros, anota el sitio y el método de medición.",
        "El valor regulado y la acción correctora cumplen papeles diferentes. En nuestro ejemplo la magnitud que interesa es la temperatura interna. La cantidad de sudor es una de las respuestas que puede influir sobre ella. Si confundes ambas, podrías concluir que el objetivo del organismo es mantener constante la sudoración y perderías la explicación de por qué disminuye al descansar."
      ],
      [
        "Reconstruir el circuito",
        "Los receptores sensibles a la temperatura informan sobre cambios en la piel y en el interior del organismo. Regiones del hipotálamo, en el encéfalo, integran señales térmicas y coordinan respuestas. Desde allí, vías nerviosas influyen sobre estructuras efectoras como las glándulas sudoríparas y los vasos de la piel.",
        "Cuando aumenta la producción de calor durante el ejercicio, puede aumentar el flujo sanguíneo hacia la superficie. La sangre transporta energía desde tejidos profundos hacia la piel. Si el entorno lo permite, esa energía pasa al ambiente. Por otra parte, el agua del sudor necesita energía para evaporarse y la toma en parte de la superficie corporal. Esa transferencia contribuye al enfriamiento.",
        "En un día con mucha humedad, el aire cercano a la piel admite menos vapor adicional y la evaporación resulta más difícil. Una gota que cae al suelo sin evaporarse sobre el cuerpo contribuye poco a ese mecanismo de enfriamiento. Dos personas con sudoración parecida pueden perder cantidades distintas de calor. Para evaluar el resultado hay que volver a medir la variable inicial."
      ],
      [
        "Cómo reconocer el tipo de retroalimentación",
        "La retroalimentación negativa ocurre cuando la respuesta tiende a reducir el cambio que la provocó. Si la temperatura interna aumenta y la evaporación facilita su descenso, el efecto se opone a la desviación inicial. Cuando la desviación disminuye, también puede reducirse la señal hacia los efectores. En el frío, el temblor muscular incrementa la producción de calor y ayuda a compensar una caída de temperatura. En ambos casos importa la dirección del efecto final.",
        "En la retroalimentación positiva, una respuesta refuerza temporalmente el estímulo. Durante el parto, la distensión del cuello uterino favorece señales que aumentan la liberación de oxitocina. Las contracciones pueden intensificar la distensión y con ello la señal. El nacimiento modifica las condiciones que sostenían el ciclo. Las palabras positiva y negativa describen el sentido del circuito y no expresan un juicio sobre su utilidad.",
        "Volvamos a la escalera. Al sentarse, el trabajo muscular disminuye. A la vez, la sombra reduce la energía recibida del sol. Ambas modificaciones afectan el balance térmico. Una explicación cuidadosa combina el cambio de ambiente, la caída de producción de calor y las respuestas del organismo. La secuencia observada por sí sola no permite cuantificar cuánto aportó cada factor."
      ]
    ],
    "table": {
      "caption": "Del estímulo a la respuesta",
      "rows": [
        [
          "Componente",
          "En el caso del calor",
          "Pregunta para identificarlo"
        ],
        [
          "Variable",
          "Temperatura interna",
          "¿Qué cambia?"
        ],
        [
          "Sensores",
          "Receptores térmicos",
          "¿Quién detecta el cambio?"
        ],
        [
          "Integración",
          "Hipotálamo",
          "¿Dónde se coordinan señales?"
        ],
        [
          "Efectores",
          "Glándulas y vasos cutáneos",
          "¿Qué estructuras actúan?"
        ],
        [
          "Resultado",
          "Mayor pérdida de calor si las condiciones lo permiten",
          "¿Qué pasa con la variable inicial?"
        ]
      ]
    },
    "examples": [
      [
        "Ordenar una secuencia de enfriamiento",
        [
          "Un registro simulado muestra primero un aumento de la temperatura interna, después un incremento de la sudoración y finalmente un descenso hacia el valor de partida. Identifica qué se midió en cada momento.",
          "El primer y el tercer dato corresponden a la misma variable. El segundo describe la actividad de un efector. Entre ambos falta un paso físico importante, la evaporación del sudor.",
          "Si esa evaporación favoreció el descenso, la acción contrarrestó el cambio inicial. Para reforzar la interpretación buscaríamos información sobre humedad, ventilación y actividad muscular durante el registro."
        ]
      ],
      [
        "Separar el nivel anatómico del funcional",
        [
          "Una lámina muestra células que delimitan un conducto, un conjunto de glándulas dentro de la piel y un vaso que lleva sangre a la zona. El objetivo es explicar cómo llega sudor a la superficie.",
          "Identifica el epitelio del conducto como tejido y la piel como órgano. La secreción se origina en la porción secretora de la glándula y el líquido recorre el conducto hasta la superficie.",
          "El vaso aporta sustancias y participa en la transferencia de calor. Su lumen es una vía distinta a la del conducto glandular. Dibujarlos por separado evita confundir la circulación de sangre con la salida de sudor."
        ]
      ]
    ],
    "practice": [
      [
        "Si el temblor muscular aumenta cuando baja la temperatura, ¿por qué se habla de retroalimentación negativa?",
        "El temblor aumenta la producción de calor y se opone al descenso de la temperatura. El signo del circuito se decide por el efecto sobre la variable regulada."
      ],
      [
        "Dos personas sudan en igual cantidad. ¿Qué dato ambiental ayudaría a explicar un enfriamiento diferente?",
        "La humedad del aire. También influyen el movimiento del aire y la ropa. El agua que efectivamente se evapora retira energía de la superficie."
      ],
      [
        "Una ficha registra la temperatura de la frente y otra la de un sitio corporal distinto. ¿Qué verificarías antes de comparar?",
        "Sitio, instrumento, momento y condiciones de medición. Una diferencia de método podría explicar parte de la diferencia observada."
      ]
    ],
    "takeaway": "En la próxima sesión dibuja cinco casillas para variable, sensor, integración, efector y resultado. Completa una versión para el calor y otra para el frío. Rodea el paso en que se reduce la desviación.",
    "feedback": "En una respuesta térmica de retroalimentación negativa, el efecto del mecanismo tiende a devolver la temperatura hacia su rango regulado.",
    "sources": [
      [
        "Organización estructural del cuerpo humano",
        "https://openstax.org/books/anatomy-and-physiology-2e/pages/1-2-structural-organization-of-the-human-body"
      ],
      [
        "Homeostasis y retroalimentación",
        "https://openstax.org/books/anatomy-and-physiology-2e/pages/1-5-homeostasis"
      ],
      [
        "Balance de energía y temperatura",
        "https://openstax.org/books/anatomy-and-physiology-2e/pages/24-6-energy-and-heat-balance"
      ]
    ]
  },
  "Circulación y respiración": {
    "goal": "Seguir una porción de sangre desde los tejidos hasta los pulmones y de regreso, explicar el intercambio de gases y distinguir ventilación, difusión y perfusión.",
    "opening": "Un dibujo escolar muestra una arteria pulmonar en azul y una vena pulmonar en rojo. Alguien propone intercambiar los nombres porque aprendió que las arterias llevan sangre rica en oxígeno. Antes de borrar las etiquetas, dibuja una flecha desde cada vaso hacia su destino. El sentido de la circulación resolverá la duda y permitirá seguir a una molécula de oxígeno desde el aire hasta un músculo.",
    "sections": [
      [
        "El corazón organiza dos circuitos",
        "El corazón tiene cuatro cavidades. Las aurículas reciben sangre y los ventrículos la impulsan hacia las arterias. Los lados derecho e izquierdo están separados por tabiques. Cada lado trabaja en un circuito distinto que se conecta con el siguiente. En el adulto con circulación habitual, la sangre que pasa por los pulmones vuelve al corazón antes de salir hacia el resto del cuerpo.",
        "Comienza en las venas cavas. La sangre que regresa desde los tejidos entra en la aurícula derecha y cruza la válvula tricúspide hacia el ventrículo derecho. Cuando este se contrae y su presión supera la del tronco pulmonar, la válvula pulmonar se abre. La sangre avanza hacia las arterias pulmonares y sus ramas hasta alcanzar los capilares que rodean los alvéolos.",
        "Tras el intercambio gaseoso, la sangre regresa por las venas pulmonares a la aurícula izquierda. Pasa a través de la válvula mitral hacia el ventrículo izquierdo. Cuando la presión ventricular supera la de la aorta, se abre la válvula aórtica y comienza la salida hacia la circulación sistémica. La pared del ventrículo izquierdo es más gruesa porque debe generar una presión mayor para impulsar la sangre por ese circuito.",
        "Una arteria conduce sangre que se aleja del corazón. Una vena la devuelve hacia él. En el circuito pulmonar, la arteria transporta sangre con menor contenido de oxígeno que la vena correspondiente. Los colores del dibujo son una convención para indicar la oxigenación relativa. La sangre venosa real tiene un tono rojo más oscuro."
      ],
      [
        "Cómo entra el aire a los alvéolos",
        "El aire inspirado recorre vías que incluyen la tráquea, los bronquios y los bronquiolos. Las ramas más pequeñas conducen a regiones donde aparecen los alvéolos, espacios aéreos con paredes delgadas rodeados de capilares. El aire y la sangre permanecen en compartimentos separados. Los gases atraviesan la barrera que comparten.",
        "Durante una inspiración tranquila, el diafragma se contrae y desciende. El volumen del tórax aumenta y los pulmones se expanden. Al bajar la presión del aire alveolar respecto de la atmosférica entra aire. Cuando el diafragma se relaja, la recuperación elástica del sistema favorece la salida de aire durante la espiración tranquila. Este movimiento de aire hacia dentro y fuera de los pulmones se llama ventilación.",
        "Parte del aire de cada respiración queda en las vías de conducción. Ese volumen forma parte del espacio muerto anatómico y no participa directamente en el intercambio alveolar. Por eso conocer el número de respiraciones por minuto aporta información incompleta. También importa el volumen de cada respiración y qué parte alcanza la superficie de intercambio."
      ],
      [
        "Por qué los gases cruzan en sentidos distintos",
        "En una mezcla de gases, cada componente contribuye a la presión total. Esa contribución es su presión parcial. En los líquidos, la presión parcial de un gas se relaciona con la cantidad disuelta. Cada gas difunde en función de su propio gradiente de presión parcial. Cuando la sangre llega al capilar pulmonar, la presión parcial de oxígeno suele ser menor en ella que en el alvéolo. El oxígeno pasa hacia la sangre.",
        "Al mismo tiempo, la sangre que vuelve de los tejidos suele traer una presión parcial de dióxido de carbono superior a la alveolar. El dióxido de carbono se mueve hacia el alvéolo y puede salir con la espiración. La dirección de un gas se analiza por separado de la del otro. El intercambio también depende de la superficie disponible y del espesor de la barrera.",
        "La mayor parte del oxígeno de la sangre viaja unida a la hemoglobina de los glóbulos rojos. Una fracción pequeña permanece disuelta. La saturación indica la proporción de sitios disponibles en la hemoglobina que llevan oxígeno. Para estimar la cantidad total que se transporta hay que conocer además cuánta hemoglobina hay y, para estimar la entrega por minuto, cuánto flujo llega al tejido."
      ],
      [
        "Cómo se conectan ventilación y perfusión",
        "La perfusión pulmonar describe el paso de sangre por los capilares de los pulmones. Imagina un alvéolo al que llega aire con normalidad, pero cuyo capilar recibe muy poca sangre. Aunque el aire contenga oxígeno, pocas células sanguíneas pasan a recogerlo. Ahora imagina otro alvéolo con buen flujo de sangre y escasa renovación del aire. En ese lugar la disponibilidad de oxígeno para el intercambio puede disminuir.",
        "En los tejidos ocurre el recorrido complementario. Las células consumen oxígeno durante el metabolismo y producen dióxido de carbono. Los gradientes locales favorecen el paso de oxígeno desde la sangre hacia los tejidos y de dióxido de carbono hacia la sangre. Gran parte del dióxido de carbono circula convertido en bicarbonato, proceso reversible que facilita su posterior eliminación por los pulmones.",
        "Al estudiar un esquema, sigue un componente cada vez. Primero dibuja el trayecto del aire. Luego traza el recorrido de la sangre. Por último añade flechas cortas que atraviesen la barrera entre ambos. Esta separación explica por qué una medición de frecuencia respiratoria no permite deducir por sí sola cómo se distribuye la sangre en los capilares."
      ]
    ],
    "table": {
      "caption": "Tres procesos que deben coincidir",
      "rows": [
        [
          "Proceso",
          "Qué se mueve",
          "Dónde ocurre"
        ],
        [
          "Ventilación",
          "Aire",
          "Entre atmósfera y alvéolos"
        ],
        [
          "Perfusión pulmonar",
          "Sangre",
          "Capilares pulmonares"
        ],
        [
          "Difusión",
          "Oxígeno y dióxido de carbono",
          "A través de la barrera alveolocapilar"
        ]
      ]
    },
    "examples": [
      [
        "Reconstruir una flecha perdida",
        [
          "Un esquema muestra ventrículo derecho, tronco pulmonar y capilares del pulmón. El dibujo salta luego al ventrículo izquierdo. ¿Qué recorrido falta?",
          "Tras los capilares, la sangre se reúne en vasos que llegan a las venas pulmonares. Estas desembocan en la aurícula izquierda. Antes de entrar al ventrículo izquierdo cruza la válvula mitral.",
          "Para comprobarlo recorre el corazón en orden. Cada ventrículo recibe sangre desde su aurícula y la impulsa hacia una arteria. Las venas llegan a las aurículas."
        ]
      ],
      [
        "Comparar dos patrones ventilatorios en un modelo",
        [
          "En un ejercicio ideal, el patrón A mueve 500 mL por respiración a 12 respiraciones por minuto. El B mueve 300 mL a 20 respiraciones por minuto. Ambos movilizan 6.000 mL de aire por minuto en total.",
          "Supón que 150 mL de cada respiración permanecen en las vías de conducción. En A llegan (500 − 150) × 12 = 4.200 mL por minuto a regiones de intercambio. En B llegan (300 − 150) × 20 = 3.000 mL por minuto.",
          "El mismo volumen total por minuto puede dar distinta ventilación alveolar. Las cantidades son supuestos del cálculo, no metas respiratorias. Para estudiar el intercambio real faltaría información sobre perfusión y difusión."
        ]
      ]
    ],
    "practice": [
      [
        "¿Qué vaso lleva sangre desde los pulmones hacia la aurícula izquierda y por qué se llama así?",
        "Las venas pulmonares. Se llaman venas por su dirección de regreso al corazón, aunque la sangre que transportan haya ganado oxígeno."
      ],
      [
        "Si la presión parcial de un gas es idéntica a ambos lados de una membrana permeable, ¿qué flujo neto esperas por difusión?",
        "El intercambio en ambos sentidos se compensa. Las moléculas siguen moviéndose, pero ese gas carece de un gradiente que impulse transferencia neta."
      ],
      [
        "Un alvéolo recibe aire y su capilar carece de flujo. ¿Qué proceso falla en el ejemplo?",
        "La perfusión. El alvéolo se ventila, pero falta el paso de sangre que permite transportar el oxígeno fuera de esa región."
      ]
    ],
    "takeaway": "Sin mirar el texto, dibuja los dos circuitos. Usa una línea continua para la sangre, una discontinua para el aire y flechas pequeñas para cada gas. Comprueba las cuatro válvulas y el sentido de los vasos.",
    "feedback": "La barrera alveolocapilar separa el aire alveolar de la sangre capilar. Allí cada gas difunde siguiendo su gradiente de presión parcial.",
    "sources": [
      [
        "Anatomía del corazón",
        "https://openstax.org/books/anatomy-and-physiology-2e/pages/19-1-heart-anatomy"
      ],
      [
        "Ventilación y respiración",
        "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-3-the-process-of-breathing"
      ],
      [
        "Intercambio de gases",
        "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-4-gas-exchange"
      ],
      [
        "Transporte de gases",
        "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-5-transport-of-gases"
      ]
    ]
  },
  "Función renal": {
    "goal": "Ubicar las partes principales de una nefrona, seguir el movimiento de agua y solutos y calcular cómo la filtración, la reabsorción y la secreción contribuyen a la excreción.",
    "opening": "Un equipo estudia una sustancia ficticia que se encuentra en el plasma y que puede atravesar el filtro renal. Al final del recorrido se detecta muy poca en la orina. Una estudiante concluye que el filtro dejó pasar muy poco. Otro propone que la sustancia entró al túbulo y luego volvió a la sangre. ¿Qué mediciones permitirían distinguir ambas posibilidades?",
    "sections": [
      [
        "Dos recorridos dentro del riñón",
        "Los riñones reciben sangre por las arterias renales y la devuelven a la circulación por las venas renales. La orina sigue otro camino. Se reúne en cavidades del riñón, pasa a la pelvis renal y avanza por los uréteres hasta la vejiga. La uretra conduce la orina desde la vejiga al exterior. Distingue uréter de uretra al dibujar el trayecto. El primero une riñón y vejiga. La segunda comienza en la vejiga.",
        "En un corte del riñón puedes distinguir una zona externa, la corteza, y otra interna, la médula. En la corteza se encuentran los corpúsculos renales. Cada uno contiene un conjunto de capilares llamado glomérulo, rodeado por la cápsula glomerular o de Bowman. El espacio de la cápsula recoge el líquido que atraviesa la barrera de filtración.",
        "La nefrona incluye el corpúsculo y un túbulo que modifica el líquido filtrado. Primero viene el túbulo proximal, luego el asa de Henle y después el túbulo distal. El líquido de varias nefronas acaba reuniéndose en conductos colectores. Mientras tanto, la sangre sale del glomérulo por una arteriola eferente y alcanza otra red de capilares próxima a los túbulos. Esa cercanía facilita el intercambio en ambos sentidos."
      ],
      [
        "Filtración glomerular",
        "La sangre llega al glomérulo por la arteriola aferente. La presión dentro de esos capilares favorece el movimiento de agua y de moléculas pequeñas hacia el espacio capsular. Se oponen a ese movimiento la presión del líquido que ya está en la cápsula y la influencia de las proteínas que permanecen en el plasma y atraen agua hacia los capilares. El balance de esas fuerzas ayuda a determinar cuánto se filtra.",
        "La barrera incluye un endotelio con aberturas, una membrana basal y prolongaciones de células llamadas podocitos. Normalmente retiene las células sanguíneas y limita el paso de muchas proteínas grandes. El agua y distintos solutos pequeños la atraviesan con mayor facilidad. Una molécula pequeña unida a una proteína grande puede comportarse de manera diferente de su fracción libre.",
        "Llamamos tasa de filtración glomerular al volumen de filtrado generado por unidad de tiempo. Si quieres estimar la cantidad filtrada de una sustancia libremente filtrable necesitas conocer además su concentración plasmática. En un ejercicio ideal, un flujo de filtrado de 10 mL por minuto con 2 unidades de sustancia por mL representa 20 unidades filtradas por minuto. Realiza primero la comprobación de unidades."
      ],
      [
        "Qué recuperan los túbulos",
        "La reabsorción mueve sustancias desde el líquido tubular hacia el medio que rodea al túbulo y finalmente a la sangre. En el túbulo proximal se recuperan gran parte del sodio y el agua filtrados y, en condiciones habituales, casi toda la glucosa filtrada. Algunas sustancias necesitan transportadores con capacidad limitada. Si la cantidad que llega a un segmento supera lo que puede transportar, una parte mayor permanece en el líquido tubular.",
        "Las ramas del asa de Henle tienen propiedades diferentes. La rama descendente delgada permite que salga agua con facilidad. La rama ascendente gruesa transporta sales y es poco permeable al agua. La organización de ambas contribuye a mantener una diferencia de concentración entre la corteza y la región profunda de la médula. Esa diferencia permite ajustar la recuperación de agua más adelante.",
        "En el conducto colector, la hormona antidiurética o vasopresina favorece la incorporación de canales de agua llamados acuaporinas en la membrana que mira al líquido tubular. Cuando existe el gradiente adecuado, puede salir más agua del conducto. El volumen urinario disminuye y la orina puede quedar más concentrada. Así, dos personas con una filtración semejante pueden producir volúmenes finales diferentes."
      ],
      [
        "El transporte en sentido contrario",
        "La secreción tubular incorpora sustancias desde la sangre que rodea al túbulo hacia su interior. Participa en el manejo de iones, sustancias orgánicas y algunos fármacos. Tanto filtración como secreción llevan material hacia el líquido que terminará formando la orina, pero ocurren en lugares distintos y mediante procesos diferentes. La filtración sucede en el corpúsculo. La secreción atraviesa el epitelio tubular.",
        "El resultado final se llama excreción urinaria. Para una sustancia estable que el riñón no produce ni transforma en el modelo, la cantidad excretada equivale a la filtrada menos la reabsorbida más la secretada. Los tres términos deben referirse a la misma sustancia y al mismo intervalo. Una concentración urinaria aislada tampoco indica la cantidad total eliminada. Hay que multiplicarla por el volumen correspondiente.",
        "En farmacia esta distinción ayuda a comprender por qué dos sustancias pueden eliminarse de modo diferente. Importan la fracción libre, los transportadores, la reabsorción y otras vías de eliminación. Los ejercicios siguientes ilustran transportes hipotéticos. Para evaluar un medicamento concreto se necesitan información autorizada del producto y una valoración profesional de la situación individual."
      ]
    ],
    "table": {
      "caption": "Qué dirección tiene cada movimiento",
      "rows": [
        [
          "Proceso",
          "Punto de partida",
          "Destino"
        ],
        [
          "Filtración",
          "Capilar glomerular",
          "Espacio capsular"
        ],
        [
          "Reabsorción",
          "Líquido tubular",
          "Sangre peritubular"
        ],
        [
          "Secreción",
          "Sangre peritubular",
          "Líquido tubular"
        ],
        [
          "Excreción",
          "Líquido final del riñón",
          "Orina que sale hacia el uréter"
        ]
      ]
    },
    "examples": [
      [
        "Dos explicaciones para el mismo resultado",
        [
          "Durante una hora se filtran 90 unidades de X, se reabsorben 80 y se secretan 5. El resultado es 90 − 80 + 5 = 15 unidades excretadas.",
          "En otra simulación se filtran 20 unidades, se reabsorben 5 y no hay secreción. El resultado también es 15 unidades. Los procesos internos son muy diferentes.",
          "La observación inicial admite ambas explicaciones. Para distinguirlas habría que estimar la cantidad filtrada y conocer el transporte tubular. Incluso al conocer filtración y excreción, el balance neto puede ocultar dos movimientos simultáneos."
        ]
      ],
      [
        "Concentración urinaria y cantidad excretada",
        [
          "En una hora, la muestra A tiene 4 unidades por mL y ocupa 25 mL. La muestra B contiene 2 unidades por mL y ocupa 60 mL durante otra hora.",
          "La primera contiene 4 × 25 = 100 unidades. La segunda contiene 2 × 60 = 120 unidades. La segunda orina está menos concentrada y contiene una cantidad total mayor.",
          "Si las recolecciones hubieran durado intervalos distintos, dividiríamos cada cantidad por su duración antes de comparar las velocidades de excreción."
        ]
      ]
    ],
    "practice": [
      [
        "En un modelo se filtran 50 unidades y se excretan 65. ¿Qué indica el balance si el riñón no produce esa sustancia?",
        "La secreción supera en 15 unidades a la reabsorción. Puede haber reabsorción simultánea. La diferencia solo permite calcular el transporte neto."
      ],
      [
        "Una sustancia se recupera completamente desde el túbulo y no se secreta. ¿Qué cantidad aparece en la orina del modelo?",
        "Cero. La cantidad reabsorbida iguala a la filtrada y no hay una entrada adicional por secreción."
      ],
      [
        "¿Cómo cambia la recuperación de agua si se incorporan más acuaporinas al conducto colector y existe un gradiente favorable?",
        "Aumenta la permeabilidad al agua y puede recuperarse más hacia el medio interno. El volumen final de orina puede disminuir aunque la filtración inicial se mantenga."
      ]
    ],
    "takeaway": "Dibuja una nefrona junto a sus capilares. Traza tres flechas de distinto sentido para filtración, reabsorción y secreción. Explica en voz alta qué signo lleva cada una en el balance.",
    "feedback": "La reabsorción recupera sustancias del líquido tubular hacia la sangre. La secreción tubular sigue la dirección opuesta.",
    "sources": [
      [
        "Formación de la orina",
        "https://openstax.org/books/anatomy-and-physiology-2e/pages/25-5-physiology-of-urine-formation"
      ],
      [
        "Reabsorción tubular",
        "https://openstax.org/books/anatomy-and-physiology-2e/pages/25-6-tubular-reabsorption"
      ],
      [
        "Regulación hormonal del riñón",
        "https://openstax.org/books/anatomy-and-physiology-2e/pages/25-8-endocrine-regulation-of-kidney-function"
      ]
    ]
  },
  "Sistema nervioso": {
    "goal": "Seguir una señal desde un receptor sensorial hasta un músculo, identificar los cambios eléctricos de la membrana y explicar por qué una misma sustancia puede provocar respuestas diferentes.",
    "opening": "Al tocar una superficie muy caliente, una persona retira la mano antes de poder describir dónde sintió el dolor. ¿Qué recorrido permitió esa respuesta tan rápida? En esta clase vas a dibujar dos caminos que se inician en la mano, uno que permite una respuesta motora rápida y otro que lleva información hacia el encéfalo. El caso es descriptivo y no requiere reproducir el estímulo.",
    "sections": [
      [
        "Un mapa para orientarse",
        "El sistema nervioso central comprende el encéfalo y la médula espinal. Los nervios y ganglios situados fuera de ellos pertenecen al sistema nervioso periférico. Un nervio reúne fibras de muchas neuronas y puede transportar información en sentidos funcionales distintos. Para entender una vía pregunta primero dónde se originó la señal y cuál es su destino.",
        "Una vía sensitiva o aferente lleva información hacia el sistema nervioso central. Una vía motora o eferente transmite señales hacia efectores, como músculos o glándulas. En el ejemplo de la mano, la primera informa de un estímulo potencialmente dañino y la segunda activa músculos que alejan el miembro. Las interneuronas conectan y procesan información dentro de los circuitos centrales.",
        "La parte somática del sistema motor controla músculo esquelético y participa tanto en movimientos voluntarios como en reflejos. El sistema autónomo regula funciones de músculo liso, músculo cardíaco y glándulas. Si una persona retira la mano y además cambia su frecuencia cardíaca, una misma situación puede estar reclutando circuitos distintos con efectores diferentes."
      ],
      [
        "Cómo se organiza una neurona",
        "En una neurona motora típica, las dendritas reciben numerosas señales. El cuerpo celular contiene el núcleo y la maquinaria necesaria para mantener la célula. En la zona inicial del axón se integran los cambios eléctricos que llegan desde distintas regiones. Si se alcanza el umbral, comienza un potencial de acción que se propaga a lo largo del axón hasta sus terminales.",
        "Las células gliales participan en el soporte y el funcionamiento de estos circuitos. Algunas forman mielina, una cubierta aislante que rodea segmentos del axón. Entre esos segmentos quedan regiones cortas llamadas nodos de Ranvier, donde se concentran canales que permiten regenerar el potencial de acción. La mielina facilita que la corriente local se extienda a mayor distancia y la conducción sea más rápida.",
        "Muchas neuronas sensitivas periféricas tienen una forma distinta de la neurona motora descrita. Una prolongación se bifurca y conecta la región receptora con el sistema nervioso central. En un dibujo del reflejo de retirada puedes encontrar el cuerpo de la neurona sensitiva en un ganglio próximo a la médula. Identificar la dirección de la señal suele ser más útil que memorizar una única silueta de neurona."
      ],
      [
        "La electricidad de la membrana",
        "En reposo existe una diferencia de voltaje entre el interior de la célula y el líquido exterior. En muchas neuronas el interior es relativamente negativo. Esto se relaciona con la distribución desigual de iones a ambos lados y con la permeabilidad selectiva de la membrana. Los canales permiten que determinados iones se muevan siguiendo sus gradientes electroquímicos. La bomba de sodio y potasio utiliza energía para mantener esos gradientes a largo plazo.",
        "Cuando una señal hace menos negativo el interior hablamos de despolarización. Al alcanzar el umbral en un axón típico, se abren rápidamente canales de sodio sensibles al voltaje. La entrada de sodio aumenta la despolarización. Poco después, muchos canales de sodio se inactivan y aumenta la salida de potasio. Esta salida favorece el regreso hacia valores negativos, fase llamada repolarización.",
        "Durante un breve período refractario es imposible o más difícil generar otro potencial de acción. La región siguiente del axón, en cambio, puede alcanzar el umbral por las corrientes locales. El impulso se regenera a lo largo del recorrido. En una misma fibra, un estímulo más intenso puede aumentar la frecuencia de impulsos. El tamaño de cada potencial individual sigue un comportamiento de todo o nada una vez alcanzado el umbral."
      ],
      [
        "Cómo cruza la señal entre células",
        "En una sinapsis química, el potencial de acción llega a la terminal y abre canales de calcio sensibles al voltaje. La entrada de calcio favorece la fusión de vesículas con la membrana. Las vesículas liberan neurotransmisor en la hendidura sináptica y las moléculas pueden unirse a receptores de la célula siguiente.",
        "Algunos receptores son canales que cambian su apertura al unirse el neurotransmisor. Otros activan procesos dentro de la célula mediante proteínas intermediarias. Según los canales, los gradientes y el receptor disponible, la respuesta puede favorecer o dificultar que la célula alcance el umbral. Señales procedentes de varias sinapsis pueden combinarse en el tiempo y en el espacio.",
        "La señal termina por mecanismos que dependen del transmisor. Puede haber recaptación hacia células cercanas, degradación enzimática o difusión fuera de la hendidura. En farmacología conviene distinguir una sustancia que modifica la liberación del transmisor de otra que ocupa un receptor o cambia su eliminación. Saber qué paso cambia permite formular una hipótesis sobre el efecto y sus límites."
      ],
      [
        "Volver al reflejo de retirada",
        "La activación de terminaciones sensitivas ante un estímulo nocivo genera señales hacia la médula. A través de interneuronas se activan motoneuronas que favorecen la flexión y pueden inhibirse las que sostendrían el movimiento contrario. Esta coordinación facilita retirar el miembro. En paralelo, otras neuronas transmiten información hacia regiones superiores que participan en la percepción y localización del estímulo.",
        "La integración medular explica la rapidez del movimiento. El encéfalo también puede modificar la actividad de circuitos espinales mediante vías descendentes. Una respuesta refleja y una experiencia consciente pueden originarse en el mismo estímulo y depender de recorridos parcialmente distintos."
      ]
    ],
    "table": {
      "caption": "Cómo seguir la señal",
      "rows": [
        [
          "Etapa",
          "Evento principal",
          "Resultado"
        ],
        [
          "Recepción",
          "Cambia la actividad de una terminación sensitiva",
          "Se inicia la información aferente"
        ],
        [
          "Conducción",
          "El potencial se regenera en el axón",
          "La señal llega a la terminal"
        ],
        [
          "Transmisión química",
          "Entra calcio y se libera neurotransmisor",
          "Se activan receptores"
        ],
        [
          "Integración",
          "Se combinan señales",
          "Se modifica la actividad de salida"
        ],
        [
          "Respuesta",
          "Se activa el efector",
          "Puede cambiar el movimiento"
        ]
      ]
    },
    "examples": [
      [
        "Qué pasaría si disminuyera la entrada de calcio",
        [
          "En una simulación, el potencial llega con normalidad a la terminal presináptica, pero se abren menos canales de calcio. Distingue conducción por el axón de transmisión en la sinapsis.",
          "Con menos entrada de calcio puede reducirse la fusión de vesículas y liberarse menos neurotransmisor. El potencial inicial puede haber llegado íntegro.",
          "Si esa sinapsis normalmente facilita que la siguiente neurona alcance el umbral, su contribución podría disminuir. Para predecir la respuesta final necesitaríamos conocer las demás entradas de la célula."
        ]
      ],
      [
        "Una señal química y dos tejidos",
        [
          "La acetilcolina participa en la unión entre una neurona motora y una fibra muscular esquelética. Allí activa receptores nicotínicos que permiten el paso de iones y favorecen la despolarización.",
          "En el corazón, la acetilcolina liberada por fibras parasimpáticas puede activar receptores muscarínicos y reducir la frecuencia de descarga del marcapasos cardíaco.",
          "Compara el receptor y la maquinaria celular en cada tejido. La identidad del transmisor coincide y los mecanismos de respuesta difieren. Esta distinción ayuda a razonar sobre la selectividad de un fármaco."
        ]
      ]
    ],
    "practice": [
      [
        "¿Una fibra típica genera un potencial de acción dos veces más alto al duplicar un estímulo que ya superaba el umbral?",
        "El potencial individual mantiene una amplitud característica. La intensidad puede reflejarse en la frecuencia de impulsos y en el reclutamiento de otras fibras."
      ],
      [
        "¿Qué diferencia existe entre la entrada de sodio durante el impulso y la entrada de calcio en la terminal?",
        "El sodio contribuye a la despolarización rápida del axón. El calcio de la terminal conecta la llegada de la señal eléctrica con la liberación de vesículas."
      ],
      [
        "¿Puede el circuito de retirada iniciar movimiento antes de identificar conscientemente el estímulo?",
        "Sí. Los circuitos medulares pueden activar la salida motora mientras otras vías llevan información hacia el encéfalo."
      ]
    ],
    "takeaway": "Al repasar, dibuja la secuencia estímulo, fibra sensitiva, médula, motoneurona y músculo. Añade una rama ascendente y marca en una sinapsis dónde intervienen el calcio y el receptor.",
    "feedback": "El tipo de receptor y los mecanismos de la célula que recibe la señal determinan el efecto. Un mismo transmisor puede actuar de forma distinta en tejidos diferentes.",
    "sources": [
      [
        "Potencial de acción",
        "https://openstax.org/books/anatomy-and-physiology-2e/pages/12-4-the-action-potential"
      ],
      [
        "Comunicación entre neuronas",
        "https://openstax.org/books/anatomy-and-physiology-2e/pages/12-5-communication-between-neurons"
      ],
      [
        "Respuestas motoras",
        "https://openstax.org/books/anatomy-and-physiology-2e/pages/14-3-motor-responses"
      ],
      [
        "Reflejos autónomos y homeostasis",
        "https://openstax.org/books/anatomy-and-physiology-2e/pages/15-2-autonomic-reflexes-and-homeostasis"
      ],
      [
        "Fisiología de los receptores colinérgicos",
        "https://www.ncbi.nlm.nih.gov/books/NBK526134/"
      ]
    ]
  },
  "Sistema endocrino": {
    "goal": "Explicar cómo llega una hormona a sus células diana, reconstruir un eje hormonal y comparar el control de la glucosa con la regulación de la tiroides.",
    "opening": "Después del desayuno, el intestino absorbe nutrientes y cambia la cantidad de glucosa que llega a la sangre. Durante las horas siguientes, músculo, hígado y otros tejidos ajustan la entrada, el almacenamiento y la producción de glucosa. ¿Cómo se coordinan órganos separados? ¿Por qué dos células expuestas a la misma hormona pueden hacer cosas distintas? Vamos a examinar dos circuitos con mecanismos de control diferentes.",
    "sections": [
      [
        "De la glándula a la célula diana",
        "Las células endocrinas liberan mensajeros químicos al líquido que las rodea. Desde allí, las hormonas pueden alcanzar los capilares y viajar por la circulación. Una célula diana o blanco posee receptores capaces de reconocer una hormona y mecanismos que traducen esa unión en una respuesta. La sangre puede llevar el mensajero a muchos tejidos, aunque solo algunos reúnan las condiciones necesarias para responder.",
        "Una glándula exocrina descarga su producto por un conducto hacia una superficie o cavidad. El páncreas permite distinguir las dos funciones en un mismo órgano. Sus células exocrinas producen sustancias digestivas que llegan al intestino por conductos. En cambio, los islotes pancreáticos contienen células endocrinas que liberan hormonas hacia la circulación. Para seguir el camino de una secreción, averigua dónde se produce y a qué compartimento llega.",
        "La cantidad de hormona presente en una muestra de sangre depende de la secreción y también de su distribución, transformación y eliminación. Algunas hormonas circulan en parte unidas a proteínas transportadoras. La cantidad total medida incluye la fracción unida y la libre cuando el análisis informa concentración total. Una variación en las proteínas transportadoras puede modificar la lectura total sin un cambio proporcional de la fracción libre."
      ],
      [
        "Cómo interpreta la célula una señal",
        "Muchas hormonas peptídicas, como la insulina, se unen a receptores de la superficie celular. La unión modifica la actividad de proteínas dentro de la célula. La señal puede cambiar la actividad de enzimas o desplazar transportadores hacia la membrana. En el músculo esquelético y el tejido adiposo, la señal de insulina favorece la presencia de transportadores GLUT4 en la superficie y facilita la entrada de glucosa.",
        "Las hormonas esteroideas y las tiroideas pueden actuar mediante receptores intracelulares que regulan la expresión de genes. Parte de sus efectos requiere que la célula sintetice nuevas proteínas. Esto ayuda a comprender por qué algunas respuestas tardan más en desarrollarse que la apertura inmediata de un canal. Los tiempos varían según el mensajero, la vía implicada y el tejido.",
        "Un mismo nivel de hormona puede producir efectos distintos según el número de receptores, el estado de la célula y las demás señales presentes. En un esquema separa la cantidad de mensajero, el reconocimiento por el receptor y el efecto medido. Si el efecto disminuye, revisar una sola de esas etapas puede dejar varias explicaciones abiertas."
      ],
      [
        "La regulación de la glucosa tras una comida",
        "En un modelo simplificado, el aumento de glucosa después de comer estimula a las células beta de los islotes pancreáticos para que liberen insulina. La respuesta depende también de otras señales relacionadas con los alimentos. La insulina favorece el aprovechamiento y almacenamiento de nutrientes en varios tejidos y contribuye a reducir la producción de glucosa por el hígado.",
        "En el músculo puede aumentar la entrada de glucosa y su almacenamiento como glucógeno. En el hígado se modifican las vías que producen y almacenan glucosa. Aunque ambos órganos responden al mismo mensajero, el hígado y el músculo difieren en sus transportadores y funciones. Generalizar el mecanismo de GLUT4 a todas las células llevaría a una explicación incorrecta.",
        "Durante el período entre comidas cambia el equilibrio entre señales. Cuando disminuye la disponibilidad de glucosa, las células alfa pancreáticas pueden incrementar la liberación de glucagón. Su acción sobre el hígado favorece la movilización de glucógeno y la formación de glucosa a partir de otros precursores. La liberación hepática de glucosa contribuye a sostener su disponibilidad para otros órganos.",
        "Al reducirse la desviación que inició cada respuesta, también cambia el estímulo para la secreción hormonal. Esta es una forma de retroalimentación negativa. En la vida diaria influyen a la vez actividad física, horario, composición de los alimentos y otras hormonas. El modelo sirve para seguir una relación de causa y efecto sin atribuir toda variación a una sola señal."
      ],
      [
        "El eje hipotálamo, hipófisis y tiroides",
        "El hipotálamo produce la hormona liberadora de tirotropina, conocida como TRH. Esta llega a la hipófisis anterior por una circulación especializada. Las células correspondientes de la hipófisis liberan tirotropina o TSH a la sangre. La TSH estimula la glándula tiroides, que produce y libera principalmente tiroxina o T4 y también triyodotironina o T3. Varios tejidos pueden convertir T4 en T3.",
        "La acción de las hormonas tiroideas sobre hipófisis e hipotálamo contribuye a disminuir las señales que estimulan su producción cuando la señal tiroidea aumenta. Representa el circuito con flechas hacia delante para los estímulos y flechas de retorno para la inhibición. Al seguir el dibujo, identifica siempre qué hormona se mide y qué órgano la libera.",
        "Esta organización difiere del ejemplo pancreático. Las células beta pueden detectar cambios en la disponibilidad de nutrientes. En el eje tiroideo intervienen niveles sucesivos de señalización entre órganos endocrinos. Dibujar los dos sistemas por separado evita suponer que toda secreción hormonal depende de una orden directa de la hipófisis."
      ],
      [
        "Qué información debe acompañar una medición",
        "Para comparar dos resultados revisa el nombre completo del análisis, si corresponde a una fracción libre o total, las unidades, el intervalo de referencia informado por el laboratorio y las condiciones de recogida. Algunas hormonas muestran ritmos diarios o pulsos. También deben considerarse antecedentes y tratamientos registrados al evaluar resultados en un contexto profesional.",
        "Un valor aislado no establece por sí mismo qué etapa del circuito explica el resultado. En un ejercicio formativo puedes identificar discrepancias y formular preguntas. Las decisiones sobre diagnóstico o cambios de tratamiento requieren la evaluación del profesional responsable."
      ]
    ],
    "table": {
      "caption": "Dos circuitos de regulación",
      "rows": [
        [
          "Señal",
          "Origen",
          "Efecto que se estudia"
        ],
        [
          "Insulina",
          "Células beta del páncreas",
          "Entrada de glucosa en músculo y almacenamiento"
        ],
        [
          "Glucagón",
          "Células alfa del páncreas",
          "Producción y liberación hepática de glucosa"
        ],
        [
          "TRH",
          "Hipotálamo",
          "Estimula la liberación de TSH"
        ],
        [
          "TSH",
          "Hipófisis anterior",
          "Estimula la tiroides"
        ],
        [
          "T3 y T4",
          "Tiroides y conversión periférica de T4 a T3",
          "Regulación de tejidos y señal de retorno"
        ]
      ]
    },
    "examples": [
      [
        "Seguir el circuito después del desayuno",
        [
          "En una gráfica ficticia, la glucosa comienza a subir y luego aumenta la insulina. Elige la variable inicial y la población celular que participa en detectarla. En este modelo son la glucosa circulante y las células beta.",
          "Identifica dos cambios que contribuyen al descenso posterior. El músculo puede captar más glucosa y el hígado puede reducir su producción. Ambas respuestas influyen sobre el mismo compartimento sanguíneo.",
          "Al volver la glucosa hacia su nivel previo, disminuye parte del estímulo de secreción. Para conocer qué proporción del cambio corresponde a cada órgano se necesitarían mediciones adicionales."
        ]
      ],
      [
        "Leer un eje sin confundir sus mensajeros",
        [
          "En un modelo experimental con retroalimentación intacta, aumenta de forma sostenida la señal de hormonas tiroideas sobre la hipófisis. Mantén las demás influencias constantes y sigue la flecha de retorno.",
          "La mayor señal de retorno tiende a reducir la liberación de TSH. Si esta señal disminuye, también disminuye el estímulo que llega desde la hipófisis a la tiroides.",
          "El razonamiento predice una tendencia del modelo. En una persona real habría que conocer, entre otros factores, el tiempo transcurrido, los resultados completos y las condiciones de medición."
        ]
      ]
    ],
    "practice": [
      [
        "¿Por qué la insulina circulante puede producir respuestas distintas en el hígado y en el músculo?",
        "Los tejidos difieren en transportadores, enzimas y tareas metabólicas. El músculo puede aumentar la presencia de GLUT4 en la membrana mientras el hígado modifica su producción de glucosa."
      ],
      [
        "¿A qué órgano pertenece la célula que libera TSH y cuál es su destino principal?",
        "La libera la hipófisis anterior. La sangre la lleva a la tiroides, donde actúa sobre las células foliculares."
      ],
      [
        "Dos informes usan la misma unidad, pero uno corresponde a hormona total y otro a hormona libre. ¿Los compararías directamente?",
        "Miden fracciones distintas. Verificaría el tipo de análisis y el intervalo de referencia propio de cada método antes de interpretar una diferencia."
      ]
    ],
    "takeaway": "En el siguiente repaso dibuja el circuito de la glucosa y el eje tiroideo sin mirar la tabla. Marca con una flecha de retorno dónde se reduce el estímulo inicial y nombra una diferencia entre ambos sistemas.",
    "feedback": "La señal final puede disminuir el estímulo que le dio origen. La retroalimentación negativa modula la secreción y permite ajustes sucesivos.",
    "sources": [
      [
        "Hormonas y mecanismos de acción",
        "https://openstax.org/books/anatomy-and-physiology-2e/pages/17-2-hormones"
      ],
      [
        "Hipotálamo e hipófisis",
        "https://openstax.org/books/anatomy-and-physiology-2e/pages/17-3-the-pituitary-gland-and-hypothalamus"
      ],
      [
        "Glándula tiroides",
        "https://openstax.org/books/anatomy-and-physiology-2e/pages/17-4-the-thyroid-gland"
      ],
      [
        "Páncreas endocrino",
        "https://openstax.org/books/anatomy-and-physiology-2e/pages/17-9-the-endocrine-pancreas"
      ],
      [
        "Transporte de glucosa y GLUT4",
        "https://www.ncbi.nlm.nih.gov/books/NBK537322/"
      ]
    ]
  },
};
