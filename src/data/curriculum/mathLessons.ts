import type { Lesson } from './lessons';

export const MATH_LESSONS: Record<string, Lesson> = {
  "Análisis dimensional": {
    "goal": "Convertir masas y volúmenes, utilizar una concentración como factor y detectar un resultado imposible antes de registrarlo.",
    "opening": "Durante un inventario de laboratorio, una ficha indica 0,08 g de colorante por frasco y la planilla pide miligramos. Una persona anota 8 y otra anota 80. Las dos recuerdan que hay que mover la coma. ¿Cómo defenderías tu resultado sin depender de esa regla? Empieza por escribir lo que mide cada número.",
    "sections": [
      [
        "Cantidad, magnitud y unidad",
        "Si te piden «anota 250», todavía faltan datos. Podrían ser 250 envases, 250 miligramos de una sustancia o 250 mililitros de una solución. La magnitud indica qué propiedad medimos, por ejemplo masa o volumen. La unidad indica qué referencia usamos para contarla. Un número seguido de su unidad comunica una cantidad que otra persona puede interpretar y comprobar.",
        "Piensa en una regla. Un mismo segmento mide 1 metro o 100 centímetros. El segmento permanece igual al cambiar la escala. Como el centímetro es más pequeño, hacen falta más unidades para cubrir la misma distancia. Este razonamiento sirve para anticipar el sentido de una conversión. Si expresas una masa en una unidad menor, su valor numérico debe aumentar."
      ],
      [
        "Construir un factor que valga uno",
        "Un gramo equivale a 1.000 miligramos. Puedes escribir esa igualdad como una fracción con 1.000 mg arriba y 1 g abajo. El numerador y el denominador representan la misma cantidad física, así que el cociente vale uno. Multiplicar por ese factor cambia la manera de expresar la cantidad y conserva la masa.",
        "Vuelve al frasco de colorante. Escribe 0,08 g × (1.000 mg / 1 g). La unidad gramo aparece una vez multiplicando y otra dividiendo. Al cancelarla quedan miligramos. La operación numérica es 0,08 × 1.000 = 80. Para comprobar el resultado invierte el factor. Si partes de 80 mg y multiplicas por 1 g / 1.000 mg, vuelves a 0,08 g.",
        "¿Qué pasaría si utilizaras la fracción al revés al comenzar? Obtendrías g²/mg en el papel. Esta forma muestra que el factor se orientó mal para el objetivo buscado. Antes de pulsar la calculadora, traza una línea sobre las unidades que se cancelan y lee en voz alta las que quedan. Si esperabas un volumen y obtuviste una masa, vuelve al enunciado."
      ],
      [
        "Cuando falta un dato",
        "Una balanza mide masa y un recipiente graduado mide volumen. Para pasar de una magnitud a otra tienes que conocer una relación entre ambas. Por ejemplo, la densidad de una mezcla expresa cuánta masa total tiene por unidad de volumen. Una concentración de 5 mg/mL expresa cuánta masa del soluto elegido contiene cada mililitro de solución. Aunque las unidades parecen similares, las masas corresponden a cosas distintas.",
        "Imagina un frasco de 20 mL de líquido con 5 mg de colorante por mililitro. Multiplicar 20 mL por 5 mg/mL da 100 mg de colorante. La masa de todo el líquido incluiría también la del disolvente. Si la pregunta fuera cuánto pesa la mezcla, necesitarías su densidad o una medición directa de la masa. Escribe junto a cada unidad qué sustancia estás siguiendo."
      ],
      [
        "Leer una expresión que contiene dos unidades",
        "En 6 mg/mL la barra se lee «por cada». Cada mililitro contiene 6 mg de soluto. Si conoces el volumen, multiplicar por la concentración entrega masa. Si conoces la masa buscada, dividir por la concentración entrega volumen. También puedes escribir el factor inverso como 1 mL / 6 mg para ver cómo se cancelan los miligramos.",
        "En un ejercicio con varios pasos conserva los decimales durante el cálculo y redondea al final según la precisión de los datos y la consigna. Escribe el cero delante de la coma en cantidades menores que uno. Distingue mg de microgramos y mL de L. Cuando una abreviatura es ambigua, busca la unidad completa en la fuente original antes de continuar. Una conversión puede ser matemáticamente correcta y partir de una unidad mal copiada."
      ]
    ],
    "table": {
      "caption": "Tres equivalencias para construir fracciones",
      "rows": [
        [
          "Cantidad",
          "Equivalencia",
          "Ejemplo"
        ],
        [
          "1 g",
          "1.000 mg",
          "0,4 g = 400 mg"
        ],
        [
          "1 mg",
          "1.000 microgramos",
          "0,4 mg = 400 microgramos"
        ],
        [
          "1 L",
          "1.000 mL",
          "0,4 L = 400 mL"
        ]
      ]
    },
    "examples": [
      [
        "De microgramos por mililitro a miligramos por litro",
        [
          "Una solución de referencia contiene 35 microgramos por mL. Queremos compararla con una ficha expresada en mg/L. Primero convertimos el numerador. Dividir 35 por 1.000 da 0,035 mg por mL.",
          "Cada litro contiene 1.000 mL. Multiplicamos 0,035 mg/mL × 1.000 mL/L y obtenemos 35 mg/L. Los dos factores de mil se compensan.",
          "Que el número inicial y el final coincidan tiene una razón precisa. Cambiamos a la vez la unidad de masa y la de volumen. Si la ficha pidiera mg/mL, la respuesta sería 0,035."
        ]
      ],
      [
        "Del inventario a la cantidad total",
        [
          "Una caja tiene 12 frascos de 25 mL de colorante a 2 mg/mL. Queremos conocer la masa total de colorante en gramos. Primero estimamos que el volumen será de algunos cientos de mililitros.",
          "Calcula 12 frascos × 25 mL/frasco = 300 mL. Después, 300 mL × 2 mg/mL = 600 mg. Al multiplicar por 1 g/1.000 mg obtienes 0,6 g.",
          "Comprueba por otra vía. Cada frasco contiene 50 mg. Doce veces 50 son 600 mg. La concordancia ayuda a detectar errores de transcripción."
        ]
      ]
    ],
    "practice": [
      [
        "Una etiqueta dice 0,006 g de pigmento. ¿A cuántos miligramos equivale?",
        "A 6 mg. Multiplica 0,006 g por 1.000 mg/g. El número aumenta porque la unidad es menor."
      ],
      [
        "Una muestra de colorante contiene 18 mg en 6 mL. ¿Cuántos mL de la misma solución homogénea contienen 9 mg?",
        "La concentración es 3 mg/mL. Al dividir 9 mg por 3 mg/mL quedan 3 mL. La mitad de la masa corresponde a la mitad del volumen."
      ],
      [
        "Una planilla convierte 30 mL de jarabe en 30 g sin indicar ningún otro dato. ¿Qué revisarías?",
        "La densidad de esa mezcla y las condiciones de medición. La equivalencia presupone una densidad de 1 g/mL que el registro no demuestra."
      ]
    ],
    "takeaway": "Mañana escribe las dos fracciones que salen de 1 g = 1.000 mg. Elige una para convertir 45 mg a gramos y explica por qué la otra queda mal orientada.",
    "feedback": "0,12 g × 1.000 mg/g = 120 mg. Al expresarlo en una unidad menor aumenta el valor numérico.",
    "sources": [
      [
        "Química 2e · Factores de conversión",
        "https://openstax.org/books/chemistry-2e/pages/1-6-mathematical-treatment-of-measurement-results"
      ],
      [
        "Química 2e · Unidades de concentración",
        "https://openstax.org/books/chemistry-2e/pages/3-4-other-units-for-solution-concentrations"
      ]
    ]
  },
  "Lectura de datos": {
    "goal": "Elegir entre media y mediana, describir la dispersión de un conjunto pequeño y justificar qué dato conviene investigar antes de informar un resultado.",
    "opening": "Al cierre de un turno se registran cinco tiempos de espera en minutos. Son 4, 5, 5, 6 y 30. La jefatura recibe un informe que dice «espera media de diez minutos». Una compañera que atendió a cuatro de esas personas recuerda que todas esperaron seis minutos o menos. ¿Pueden ser correctas ambas descripciones? Vas a reconstruir el informe y decidir qué información falta.",
    "sections": [
      [
        "Antes de sumar, identifica una observación",
        "Una fila de una planilla puede corresponder a una persona, una visita, una receta o un producto. Esa elección se llama unidad de observación. Si una visita incluye cuatro productos y registras cuatro veces el mismo tiempo, la visita tendrá cuatro veces el peso de otra que incluya uno solo. La corrección de las fórmulas sirve de poco si las filas representan cosas diferentes.",
        "En este caso, cada fila representa una visita y la variable es el tiempo entre la entrega de un número y el inicio de la atención. Hemos fijado un comienzo y un final. Otra sucursal podría medir hasta el término de la atención e incluir los minutos necesarios para resolver la consulta. Conviene revisar ambas definiciones antes de comparar los resultados.",
        "También importa distinguir una casilla vacía de un cero. Un cero puede significar que la atención comenzó inmediatamente. Un dato ausente significa que desconocemos la duración. Reemplazar todos los vacíos por cero reduciría artificialmente la media. Conserva el registro original e informa cuántas visitas tenían tiempos válidos."
      ],
      [
        "Tres maneras de describir el centro",
        "La media aritmética reparte el total por igual entre las observaciones. En el turno del inicio se acumularon 4 + 5 + 5 + 6 + 30 = 50 minutos de espera. Al dividir por cinco visitas obtenemos 10 minutos por visita. Si todas hubieran esperado diez minutos, el total acumulado habría sido el mismo.",
        "Para calcular la mediana ordena los datos de menor a mayor. Con cinco registros toma el tercero. Aquí vale 5 minutos. Si hay una cantidad par de observaciones numéricas, promedia los dos valores centrales. La mediana divide la serie ordenada en dos mitades y puede ser útil para describir una experiencia típica cuando hay unos pocos tiempos muy largos.",
        "La moda es el valor que aparece con más frecuencia. En el ejemplo también es 5, porque se repite dos veces. Puede haber varias modas. En una variable de categorías, como el tipo de envase, la moda permite describir la categoría más frecuente. Calcular la media de códigos arbitrarios asignados a esas categorías tendría poca utilidad."
      ],
      [
        "Qué nos cuentan las diferencias",
        "El rango es la distancia entre el valor máximo y el mínimo. Aquí vale 30 − 4 = 26 minutos. Conserva la unidad original y depende solo de los dos extremos. Por eso dos turnos con idéntico rango pueden tener una distribución interior muy distinta. En una muestra pequeña mostrar los valores ordenados suele aportar más información que un único resumen.",
        "Otra medida, la desviación estándar, resume cuánto se apartan los valores de la media mediante diferencias elevadas al cuadrado. Esto impide que una desviación positiva anule una negativa y da más peso a distancias grandes. Extraer la raíz cuadrada al final devuelve el resultado a la unidad de la variable. Para interpretarla pregunta si los datos se agrupan cerca de la media o se extienden a ambos lados."
      ],
      [
        "Qué hacer con los treinta minutos",
        "El valor alto merece una revisión. Comprueba si hubo un cambio de hora, un problema con el sistema o una espera real. Si se confirma un error, documenta la corrección. Si se trata de una visita real, conservarla permite estudiar qué ocurrió con esa persona. Eliminarla porque modifica la media ocultaría justamente la demora que puede interesar investigar.",
        "El informe puede decir que en cinco visitas la mediana fue de cinco minutos, la media de diez y una visita alcanzó treinta. La primera cifra describe el centro del orden, la segunda ayuda a reconstruir el tiempo total y la tercera muestra un caso que requiere contexto. Los cinco registros describen ese conjunto concreto. Para caracterizar otros turnos habría que observarlos bajo criterios comparables."
      ]
    ],
    "table": {
      "caption": "Qué pregunta responde cada medida",
      "rows": [
        [
          "Medida",
          "Operación",
          "Turno inicial"
        ],
        [
          "Media",
          "Total dividido por visitas",
          "10 min"
        ],
        [
          "Mediana",
          "Centro de la lista ordenada",
          "5 min"
        ],
        [
          "Moda",
          "Valor más frecuente",
          "5 min"
        ],
        [
          "Rango",
          "Máximo menos mínimo",
          "26 min"
        ]
      ]
    },
    "examples": [
      [
        "Una mediana que nadie registró",
        [
          "Los tiempos anotados fueron 11, 2, 7 y 5 minutos. Ordénalos antes de ubicar las posiciones centrales. La lista queda 2, 5, 7 y 11.",
          "Hay cuatro visitas. Las posiciones segunda y tercera contienen 5 y 7. La mediana es (5 + 7) / 2 = 6 minutos.",
          "Ninguna visita duró exactamente seis minutos. El valor describe el centro entre dos observaciones. Tomar los dos números centrales de la lista original habría dado otro resultado porque faltaba ordenar."
        ]
      ],
      [
        "Misma media, experiencias diferentes",
        [
          "El turno A registró 8, 8, 8 y 8 minutos. El B registró 2, 2, 14 y 14. Ambos acumulan 32 minutos en cuatro visitas.",
          "Los dos promedios valen 8. Sin embargo, el rango de A es cero y el de B es 12 minutos. En B, dos personas esperaron catorce minutos.",
          "Si el objetivo fuera saber cuántas visitas superaron diez minutos, cuenta esas visitas directamente. A tiene cero de cuatro y B tiene dos de cuatro. Esa pregunta queda sin resolver al comparar solo los promedios."
        ]
      ]
    ],
    "practice": [
      [
        "Para los tiempos 3, 3, 4, 6 y 9, calcula media, mediana y rango.",
        "La suma es 25. La media es 5, la mediana es 4 y el rango es 9 − 3 = 6 minutos."
      ],
      [
        "Si el último valor de esa lista pasa de 9 a 29, ¿qué cambia?",
        "La suma sube a 45, la media a 9 y el rango a 26. La mediana sigue en 4 porque el valor central conserva su posición."
      ],
      [
        "Cinco visitas aparecen en el registro, pero solo cuatro tienen hora de inicio. ¿Qué informarías?",
        "Calcularía las medidas sobre las cuatro visitas con tiempo conocido, señalaría la ausencia de un registro y revisaría por qué falta antes de generalizar."
      ]
    ],
    "takeaway": "En la próxima sesión inventa dos conjuntos con la misma mediana y medias distintas. Explica qué extremo cambiaste y para qué pregunta sería útil cada medida.",
    "feedback": "Al ordenar 1, 3, 7 y 9, las posiciones centrales son 3 y 7. Su promedio es 5.",
    "sources": [
      [
        "Estadística 2e · Medidas de centro",
        "https://openstax.org/books/introductory-statistics-2e/pages/2-5-measures-of-the-center-of-the-data"
      ],
      [
        "Estadística 2e · Medidas de dispersión",
        "https://openstax.org/books/introductory-statistics-2e/pages/2-7-measures-of-the-spread-of-the-data"
      ]
    ]
  },
  "Proporciones e incertidumbre": {
    "goal": "Construir una proporción con un denominador adecuado, distinguir cambios absolutos y relativos, y evaluar qué tan sólida es una comparación entre dos registros.",
    "opening": "Una revisión encuentra cuatro pedidos con discrepancias en la mañana y ocho en la tarde. Al ver que los casos se duplicaron, alguien concluye que el turno de tarde tiene el doble de riesgo de error. Falta una columna en la planilla. Por la mañana se revisaron veinte pedidos y por la tarde, ochenta. ¿Cómo cambia la conclusión cuando incorporas esa información?",
    "sections": [
      [
        "Hacer que la parte pertenezca al total",
        "Una proporción expresa qué fracción de un conjunto cumple una condición. Arriba, en el numerador, cuentas los elementos que cumplen esa condición. Abajo, en el denominador, cuentas todos los elementos elegibles, incluidos los del numerador. Si los pedidos con discrepancias son parte de los pedidos revisados, la división entrega un valor entre cero y uno. Multiplicar por cien lo expresa como porcentaje.",
        "Decide antes de contar qué se entiende por discrepancia. Una definición posible es «pedido con al menos una diferencia entre lo solicitado y lo recibido». Un pedido que trae dos productos incorrectos cuenta una sola vez en ese indicador. Si la pregunta fuera cuántas diferencias se encontraron por pedido, contarías ambas incidencias. En esa segunda medida sí podrías obtener más de un evento por pedido.",
        "También conviene identificar el período. Diez pedidos afectados en un día y diez en un mes describen cargas de trabajo distintas. La expresión «por día» incorpora tiempo y responde a otra pregunta. En una ficha de seguimiento escribe el objeto contado, la condición que debe cumplir, las fechas y la fuente de los datos."
      ],
      [
        "Dos lecturas del mismo registro",
        "En la mañana, cuatro de veinte equivalen a 4/20 = 0,20, es decir, 20 %. En la tarde, ocho de ochenta equivalen a 8/80 = 0,10, es decir, 10 %. En la tarde hubo más pedidos que requerían revisión adicional y a la vez una menor proporción de pedidos afectados. Ambos datos pueden orientar decisiones distintas sobre la organización del trabajo.",
        "Si necesitas calcular la proporción del día completo, suma los casos y después los totales. Son 12 pedidos afectados entre 100 revisados, un 12 %. Promediar directamente 20 % y 10 % daría 15 %. Ese cálculo asignaría el mismo peso a los turnos, aunque en uno se examinaron cuatro veces más pedidos. Piensa qué debe pesar igual en la pregunta que quieres contestar, cada pedido o cada turno."
      ],
      [
        "Cómo comunicar un cambio",
        "Al pasar de 20 % a 10 %, la diferencia final menos inicial es −10 puntos porcentuales. Para expresar el cambio relativo, divide esa diferencia por el nivel inicial. El cálculo (10 − 20) / 20 = −0,50 indica una reducción relativa de 50 %. Las expresiones «diez puntos menos» y «la mitad del porcentaje inicial» describen la misma comparación con escalas distintas.",
        "Invertir el orden cambia la referencia. Un aumento de 10 % a 20 % equivale a diez puntos porcentuales y a un aumento relativo de 100 %. Si la proporción inicial es cero, no se puede calcular un cambio relativo mediante esa división. En tal caso informa los conteos, denominadores y la diferencia absoluta."
      ],
      [
        "Cuánta confianza merece una diferencia",
        "Observa qué ocurre si descubres un pedido más con discrepancias entre los veinte de la mañana. El porcentaje pasaría de 20 % a 25 %. En los ochenta de la tarde, reclasificar un pedido cambia la cifra en 1,25 puntos. Un solo registro pesa más cuando el denominador es pequeño. Esta comparación intuitiva ayuda a entender por qué conviene mostrar los conteos junto a los porcentajes.",
        "Ahora considera cómo se seleccionaron los pedidos. Si por la mañana solo se revisaron entregas complejas y por la tarde se incluyeron todas, las poblaciones comparadas difieren. Si un equipo registra daños de envase y el otro solo diferencias de cantidad, difiere además la medición. Aumentar el número de registros sin corregir esos criterios puede perpetuar el problema. El ejemplo permite describir las revisiones realizadas, pero atribuir la diferencia a la habilidad del equipo requeriría información adicional."
      ]
    ],
    "table": {
      "caption": "Resultados de la revisión",
      "rows": [
        [
          "Turno",
          "Afectados / revisados",
          "Proporción"
        ],
        [
          "Mañana",
          "4 / 20",
          "20 %"
        ],
        [
          "Tarde",
          "8 / 80",
          "10 %"
        ],
        [
          "Día completo",
          "12 / 100",
          "12 %"
        ]
      ]
    },
    "examples": [
      [
        "El mismo porcentaje con bases diferentes",
        [
          "Un puesto informa 1 pedido incompleto de 5. Otro informa 20 de 100. Ambos obtienen 20 %. Para visualizar su estabilidad, imagina que una revisión descubre un caso adicional en cada grupo.",
          "En el primer puesto cambia a 2/5 = 40 %. En el segundo cambia a 21/100 = 21 %. El primer porcentaje varía veinte puntos y el segundo solo uno.",
          "Una cifra idéntica puede resumir cantidades de información muy distintas. Solicitaría más observaciones comparables del primer puesto antes de concluir que su funcionamiento habitual coincide con el del segundo."
        ]
      ],
      [
        "Cuando faltan datos de una auditoría",
        [
          "Se seleccionaron 50 pedidos. Hay 6 con discrepancias confirmadas, 34 sin discrepancias y 10 con la documentación incompleta. Entre los 40 evaluables la proporción es 6/40 = 15 %.",
          "Si ninguno de los diez pendientes tuviera diferencias, el total sería 6/50 = 12 %. Si todos las tuvieran, sería 16/50 = 32 %.",
          "Estos extremos muestran el efecto posible de los datos ausentes. No constituyen un intervalo de confianza estadístico. Para estrechar esos límites hay que recuperar información de los pedidos pendientes."
        ]
      ]
    ],
    "practice": [
      [
        "Un pedido tiene tres discrepancias y los otros nueve están correctos. ¿Qué porcentaje de pedidos está afectado?",
        "Un pedido de diez equivale a 10 %. Las tres diferencias pertenecen a la misma unidad de observación."
      ],
      [
        "Dos turnos informan 3 de 10 y 7 de 90. ¿Qué proporción conjunta corresponde?",
        "Se suman 10 casos en 100 pedidos, es decir, 10 %. El promedio simple de los porcentajes de cada turno asignaría demasiado peso al más pequeño."
      ],
      [
        "Un indicador baja de 8 % a 6 %. ¿Cómo expresarías el cambio?",
        "La disminución es de 2 puntos porcentuales. Al dividir 2 por el valor inicial 8 resulta una reducción relativa de 25 %."
      ]
    ],
    "takeaway": "Mañana escribe un ejemplo en el que aumente el número de incidentes y disminuya su proporción. Justifica qué cambió en el denominador y qué datos necesitarías para comparar ambos períodos.",
    "feedback": "Cada grupo de 30 contiene cinco grupos de 6. Por eso 6/30 = 1/5 = 0,20, equivalente a 20 %.",
    "sources": [
      [
        "Estadística 2e · Frecuencias y tablas",
        "https://openstax.org/books/introductory-statistics-2e/pages/1-3-frequency-frequency-tables-and-levels-of-measurement"
      ],
      [
        "Estadística 2e · Selección de muestras",
        "https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling"
      ]
    ]
  },
  "Proporcionalidad y porcentajes": {
    "goal": "Interpretar los porcentajes m/m, m/v y v/v, calcular una parte o un total y reconocer cuándo se necesita la densidad para comparar dos fichas.",
    "opening": "En una mesa de estudio hay dos etiquetas de mezclas ficticias. Una dice «colorante al 2 % m/m» y otra «colorante al 2 % m/v». Hay 100 mL de cada mezcla. ¿Contienen la misma masa de colorante? Una pista es que un envase de 100 mL de una mezcla densa puede pesar bastante más que 100 g. Para contestar hay que leer las letras pequeñas que acompañan al porcentaje.",
    "sections": [
      [
        "Qué información aporta el cien",
        "Por ciento significa por cada cien. Imagina una mezcla homogénea que contiene 2 g de pigmento por cada 100 g de mezcla final. En una muestra representativa de 200 g encontrarías el doble de pigmento y en una muestra de 50 g, la mitad. Esta relación es una proporcionalidad directa. Mientras la composición se mantenga constante, multiplicar el tamaño de la muestra por un factor multiplica la cantidad de pigmento por ese mismo factor.",
        "Puedes expresar la relación como 2 g de pigmento / 100 g de mezcla. Aunque ambas cantidades se miden en gramos, identifica cuál es el componente y cuál es el total. Si alguien agrega 2 g de pigmento a 100 g de base, obtiene 102 g de mezcla en ausencia de pérdidas. La proporción real será 2/102 × 100, aproximadamente 1,96 % m/m. El error de usar la base como denominador resulta pequeño en este caso, pero aumenta con la fracción añadida."
      ],
      [
        "Tres maneras de declarar la composición",
        "La indicación m/m relaciona masa de componente con masa total. Un 5 % m/m equivale a 5 g por cada 100 g de mezcla. Como las unidades son de la misma clase, también se puede expresar como 5 kg en 100 kg o 5 mg en 100 mg. La proporción se conserva al cambiar ambas unidades de manera coherente.",
        "La indicación m/v señala, por convención, gramos de soluto por 100 mL de solución final. Así, 5 % m/v equivale a 5 g en 100 mL. Para expresarlo en mg/mL, convierte los gramos a miligramos y divide por cien. El resultado es 50 mg/mL. Esta relación es útil para interpretar cantidades comunicadas con unidades diferentes.",
        "La indicación v/v expresa volumen del componente por volumen final. En un ejercicio al 5 % v/v hay 5 mL del componente líquido por cada 100 mL de mezcla final a las condiciones especificadas. En mezclas reales conviene medir el volumen final porque la suma de volúmenes iniciales puede diferir del volumen observado al mezclar."
      ],
      [
        "Plantear la proporción en ambos sentidos",
        "Primero decide si buscas una parte, el total o el porcentaje. Si conoces el porcentaje y el total, escribe una fracción con las unidades de la etiqueta y multiplícala por el tamaño de la muestra. Si conoces la parte y necesitas el total, coloca esa misma relación al revés para que las unidades de la parte se cancelen.",
        "Por ejemplo, 3 % m/m corresponde a 3 g de soluto por 100 g de mezcla. Una porción de 40 g contiene 40 × 3/100 = 1,2 g de soluto. Si ahora solo sabes que hay 1,2 g de soluto y que la mezcla es del 3 % m/m, calcula 1,2 × 100/3 y recuperas 40 g. La operación inversa es una forma sencilla de confirmar el resultado."
      ],
      [
        "Una propiedad que une masa y volumen",
        "La densidad divide la masa de la mezcla por su volumen. Si una muestra tiene densidad de 1,25 g/mL, cada mililitro pesa 1,25 g. Entonces 100 mL pesan 125 g. Retoma la primera etiqueta del inicio. Al 2 % m/m, esos 125 g contienen 125 × 0,02 = 2,5 g de colorante. La segunda etiqueta declara directamente 2 g por 100 mL. Bajo este supuesto, la primera muestra contiene medio gramo más.",
        "Para comparar dos fichas, elige una base común y verifica que se refieran al mismo componente. Anota la densidad de la mezcla correspondiente y la temperatura si es relevante. Los cálculos de esta clase usan materiales de laboratorio ficticios y composición uniforme. Una coincidencia de porcentajes por sí sola no demuestra que dos productos reales tengan el mismo uso."
      ]
    ],
    "table": {
      "caption": "Lectura del mismo número según la etiqueta",
      "rows": [
        [
          "Etiqueta",
          "Cantidad de componente",
          "Cantidad final de mezcla"
        ],
        [
          "4 % m/m",
          "4 g",
          "100 g"
        ],
        [
          "4 % m/v",
          "4 g",
          "100 mL"
        ],
        [
          "4 % v/v",
          "4 mL",
          "100 mL"
        ]
      ]
    },
    "examples": [
      [
        "Dos informes para una misma muestra",
        [
          "Un análisis comunica 750 mg de pigmento en 25 mL. Otro expresa el contenido como 3 % m/v. Para comparar, transforma 750 mg en 0,75 g.",
          "Para alcanzar 100 mL multiplica 25 por cuatro. Si la composición es uniforme, multiplica también 0,75 g por cuatro. Se obtienen 3 g por 100 mL.",
          "Los dos informes concuerdan en concentración. El primer dato describe una porción de 25 mL, por lo que sería incorrecto registrar 3 g como su contenido total."
        ]
      ],
      [
        "Calcular cuánta base corresponde al total",
        [
          "Una mezcla ficticia de 240 g contiene 7,5 % m/m de un pigmento y el resto es una sola base. Calcula primero el pigmento. La fracción 7,5/100 multiplicada por 240 g da 18 g.",
          "La masa de base se obtiene por diferencia. De los 240 g totales, 18 g corresponden a pigmento y 222 g a base.",
          "Verifica las dos condiciones. La suma debe devolver 240 g y la división 18/240 × 100 debe devolver 7,5 %. Comprobar solo la suma podría dejar pasar un error en la composición."
        ]
      ]
    ],
    "practice": [
      [
        "¿Cuánto pigmento contienen 80 mL al 1,5 % m/v?",
        "Hay 1,5 g por 100 mL. La muestra es el 80 % de ese volumen y contiene 1,2 g de pigmento."
      ],
      [
        "Un líquido contiene 6 mL de componente en un volumen final de 40 mL. ¿Cómo se declara el porcentaje?",
        "El cociente 6/40 multiplicado por cien da 15 % v/v, porque ambas cantidades son volúmenes."
      ],
      [
        "¿Puede una mezcla de 100 mL al 3 % m/m contener menos de 3 g de soluto?",
        "Sí. Si su densidad es 0,8 g/mL, esos 100 mL pesan 80 g y el soluto representa 2,4 g. La densidad determina la masa total de referencia."
      ]
    ],
    "takeaway": "En tu próximo repaso escribe tres etiquetas al 6 % y dibuja qué medirías con una balanza o con un recipiente graduado en cada caso. Incluye la unidad del total.",
    "feedback": "Dos gramos por cada 100 g de mezcla equivalen a tres gramos por 150 g. El factor de escala es 1,5.",
    "sources": [
      [
        "Química 2e · Expresiones de concentración",
        "https://openstax.org/books/chemistry-2e/pages/3-4-other-units-for-solution-concentrations"
      ],
      [
        "Química 2e · Cálculo con unidades",
        "https://openstax.org/books/chemistry-2e/pages/1-6-mathematical-treatment-of-measurement-results"
      ]
    ]
  },
  "Lectura de intervalos": {
    "goal": "Interpretar un intervalo de confianza para una proporción, comparar la precisión de dos estimaciones y reconocer qué problemas de selección quedan fuera del intervalo.",
    "opening": "Una auditoría estima que el 20 % de los pedidos tiene alguna diferencia documental. El informe presenta un intervalo de confianza del 95 % de 12 % a 28 %. Otra auditoría también informa 20 %, con un intervalo de 16 % a 24 %. ¿Qué ganó el segundo equipo? ¿Podemos saber cuál se acercó más al valor real? Para responder separaremos la variación entre muestras de los errores que afectan sistemáticamente al registro.",
    "sections": [
      [
        "Qué queremos conocer y qué podemos observar",
        "Imagina que la población de interés incluye todos los pedidos recibidos durante un año por una red de establecimientos. El parámetro que buscamos es la proporción real de esos pedidos con diferencias documentales según un criterio fijo. Si pudiéramos revisar correctamente cada pedido, conoceríamos esa proporción para el año estudiado. A menudo solo podemos revisar una muestra.",
        "En una muestra de cien pedidos, veinte afectados producen una proporción observada de 20/100 = 0,20. Este valor se llama estimación puntual. Si seleccionaras otros cien pedidos al azar del mismo conjunto, podrías encontrar dieciocho o veintitrés afectados. Las muestras pueden diferir aunque el criterio se aplique de forma idéntica y la población sea la misma.",
        "Un intervalo de confianza acompaña la estimación con un rango calculado a partir de los datos y de un método estadístico. Para leerlo, identifica el parámetro, la población, el período, el tamaño de muestra, el nivel de confianza y la forma en que se seleccionaron las observaciones. Sin estos datos, dos números entre paréntesis dicen bastante poco."
      ],
      [
        "Qué quiere decir el 95 %",
        "Imagina que repites el proceso de selección muchas veces en la misma población. Cada vez calculas un intervalo nuevo con el mismo método. En condiciones adecuadas, un procedimiento con cobertura del 95 % produce intervalos que contienen el parámetro verdadero en aproximadamente 95 de cada 100 repeticiones a largo plazo. No tienes garantía de obtener exactamente 95 aciertos en cualquier serie de cien intentos.",
        "En la interpretación frecuentista, el parámetro de esa población es fijo. Lo que cambia al repetir el muestreo son los extremos del intervalo. El 95 % describe el comportamiento del procedimiento. Tampoco significa que el 95 % de los pedidos individuales tenga entre un 12 % y un 28 % de discrepancia. Cada pedido del ejemplo se clasifica como afectado o sin diferencia, mientras el intervalo estima una proporción del conjunto."
      ],
      [
        "Leer la amplitud y el margen",
        "Para encontrar la amplitud resta el extremo inferior al superior. El primer intervalo del inicio mide 28 − 12 = 16 puntos porcentuales. El segundo mide 24 − 16 = 8 puntos. Cuando un intervalo es simétrico alrededor de la estimación, su margen de error es la mitad de esa amplitud. En el ejemplo, los márgenes son de ocho y cuatro puntos, respectivamente.",
        "Con métodos, diseños y niveles de confianza comparables, el intervalo más estrecho expresa mayor precisión estadística. No demuestra por sí mismo mayor exactitud. Si el segundo equipo tomó únicamente pedidos de una sucursal que registra especialmente bien, podría obtener una estimación muy precisa de un grupo que representa mal a la red."
      ],
      [
        "Por qué importa el tamaño de la muestra",
        "Para una proporción observada p y una muestra aleatoria simple de tamaño n con observaciones aproximadamente independientes, una aproximación al error estándar es la raíz cuadrada de p × (1 − p) / n. Esta medida representa cuánto puede variar la estimación entre muestras. Para entender la fórmula observa que n está bajo la raíz. Multiplicar por cuatro el número de observaciones reduce aproximadamente a la mitad el error estándar si p se mantiene.",
        "En un cálculo normal aproximado del 95 %, el margen es 1,96 veces ese error estándar. La aproximación requiere suficientes observaciones con y sin el evento. Con pocos casos, porcentajes extremos, pedidos agrupados por sucursal o un diseño complejo, el método puede ser inadecuado. En un informe real revisa qué procedimiento utilizó el equipo y si responde al diseño del estudio."
      ],
      [
        "Una lectura responsable",
        "Una pregunta habitual es si dos períodos difieren. Mirar cuánto se superponen dos intervalos individuales puede orientar la lectura, pero no resuelve por sí solo la comparación. Lo apropiado es estimar la diferencia directamente con un método que considere si las muestras son independientes o si se repitieron las mismas unidades. Además, una diferencia estadísticamente detectable puede ser demasiado pequeña para tener importancia operativa."
      ]
    ],
    "table": {
      "caption": "Dos estimaciones del mismo porcentaje",
      "rows": [
        [
          "Registro",
          "Intervalo al 95 %",
          "Margen aproximado"
        ],
        [
          "100 pedidos",
          "12 % a 28 %",
          "8 puntos"
        ],
        [
          "400 pedidos",
          "16 % a 24 %",
          "4 puntos"
        ]
      ]
    },
    "examples": [
      [
        "Reconstruir un intervalo aproximado",
        [
          "Entre 100 pedidos seleccionados al azar de una población muy grande hay 20 afectados. Escribe p = 0,20 y calcula 1 − p = 0,80.",
          "El producto 0,20 × 0,80 es 0,16. Divide por 100 y toma la raíz cuadrada de 0,0016. Obtienes 0,04. El margen aproximado es 1,96 × 0,04 = 0,0784.",
          "Resta y suma el margen a 0,20. Los extremos son 0,1216 y 0,2784. Al expresarlos en porcentaje y redondear a enteros se obtiene aproximadamente 12 % a 28 %."
        ]
      ],
      [
        "Detectar un problema que la fórmula no corrige",
        [
          "Una sucursal digitaliza solo los pedidos completos. Un equipo obtiene una muestra enorme de ese archivo para estimar la proporción de pedidos con documentación faltante.",
          "Los pedidos más relevantes para la pregunta quedaron fuera antes de seleccionar la muestra. Volver a muestrear en el mismo archivo reproduce esa ausencia.",
          "Contrasta el archivo con el registro de recepción que incluye todos los pedidos. Documenta cuáles faltan y revisa la selección antes de comunicar una estimación para toda la sucursal."
        ]
      ]
    ],
    "practice": [
      [
        "Un intervalo va de 11 % a 17 % y es simétrico. ¿Cuál es su centro y su margen?",
        "El centro es 14 %. La amplitud es de seis puntos, por lo que el margen es de tres puntos porcentuales."
      ],
      [
        "Bajo el mismo modelo, ¿qué sucede si pasas de 100 a 400 observaciones conservando la proporción?",
        "El error estándar se reduce a la mitad porque la raíz de cuatro es dos. El margen aproximado también se reduce a la mitad para el mismo nivel de confianza."
      ],
      [
        "Dos informes muestran intervalos estrechos. ¿Qué preguntarías antes de extrapolar a todo Chile?",
        "Preguntaría qué establecimientos integraron la población y cómo se seleccionaron las observaciones. Una muestra regional muy precisa puede excluir sistemáticamente otras realidades."
      ]
    ],
    "takeaway": "Mañana explica la diferencia entre precisión y sesgo usando el ejemplo de los pedidos digitalizados. Después dibuja dos intervalos con el mismo centro y distinto margen.",
    "feedback": "El intervalo refleja la variabilidad considerada por el método. Un error sistemático en la selección puede persistir aunque el intervalo sea muy estrecho.",
    "sources": [
      [
        "Estadística 2e · Intervalos para una proporción",
        "https://openstax.org/books/introductory-statistics-2e/pages/8-3-a-population-proportion"
      ],
      [
        "Estadística 2e · Variación y muestreo",
        "https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling"
      ]
    ]
  },
};
