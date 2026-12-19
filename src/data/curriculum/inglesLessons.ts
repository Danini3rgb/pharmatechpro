import type { Lesson } from './lessons';

export const INGLES_LESSONS: Record<string, Lesson> = {
  "Lectura de etiquetas": {
    "goal": "Localizar en una etiqueta en inglés el componente, su cantidad declarada, el contenido del envase, el lote y el vencimiento. Distinguir qué datos se pueden transcribir y cuáles necesitan confirmación.",
    "opening": "En una caja ficticia lees «Product A · Oral solution · 2 mg/mL · 60 mL · LOT AB07 · EXP 2028-11». Un compañero copia «2 mg en el frasco» y anota AB07 en la columna de vencimiento. Antes de traducir palabra por palabra, separa lo que identifica al producto, lo que describe su composición y lo que permite rastrear esa unidad.",
    "sections": [
      [
        "Aprender a reconocer campos",
        "En una etiqueta, el tamaño de la letra suele dirigir la atención hacia el nombre destacado. Ese nombre puede ser una marca. Para averiguar cuál es el ingrediente activo busca expresiones como active ingredient o active substance. En español hablamos de principio activo. Si aparecen varios ingredientes activos, relaciona cada uno con la cantidad que le corresponde. Una misma marca puede abarcar presentaciones diferentes.",
        "La expresión inactive ingredients identifica componentes que cumplen otras funciones en la formulación. Al traducir, conserva la diferencia entre ingredientes activos y excipientes. No descartes el segundo grupo cuando alguien consulta por la composición. Si falta la lista completa en la cara frontal, busca en las otras caras, en el folleto y en la información autorizada de esa presentación.",
        "La organización de los datos cambia entre países y tipos de producto. El formato Drug Facts de algunos productos estadounidenses de venta libre utiliza encabezados que ayudan a separar composición, finalidad, usos, advertencias e instrucciones. En otros mercados puedes encontrar información distribuida de otra forma. Aprende a buscar la función de cada campo y comprueba el documento completo."
      ],
      [
        "Qué significa la cantidad impresa",
        "Strength suele identificar la cantidad de principio activo declarada por unidad o la concentración, dependiendo de la presentación. En tabletas, la expresión each tablet contains introduce lo que contiene cada comprimido. En un líquido, la relación puede aparecer por mililitro o por un volumen mayor. Lee siempre el segmento que aparece después de per o después de la barra.",
        "El envase del inicio declara 2 mg/mL. Cada mililitro contiene 2 mg del componente estudiado. El dato 60 mL expresa cuánto líquido contiene el envase según la etiqueta. Para calcular la cantidad total del componente en una solución homogénea completa multiplicas 2 mg/mL por 60 mL y obtienes 120 mg. El resultado describe la composición del envase y no indica cuánto usar.",
        "Algunas etiquetas expresan una relación como 10 mg per 5 mL. Para compararla con otra en mg/mL divide ambas cantidades por cinco. Resulta 2 mg por 1 mL. Una equivalencia numérica en concentración deja pendientes otros datos, como identidad, formulación y vía. Conserva la expresión original junto al cálculo para que otra persona pueda revisar el procedimiento."
      ],
      [
        "Lote, fecha y presentación",
        "Lot, lot number y batch number identifican el lote. Los códigos pueden combinar letras, números y ceros iniciales. Transcribe cada carácter y respeta los separadores relevantes. En una fotografía de baja calidad es fácil confundir la letra O con el número cero. Si existe ambigüedad, anota que el carácter está pendiente de verificación y coteja el envase original.",
        "Expiry date o expiration date indican vencimiento. Una abreviatura frecuente es EXP. La expresión manufacturing date se refiere a fabricación. En el ejemplo, 2028-11 permite reconocer el año y el mes. El dato impreso no muestra un día específico. Para el tratamiento operativo de una fecha parcial utiliza la información aplicable y el procedimiento del establecimiento, sin inventar un día al transcribirla.",
        "En etiquetas con dos números de uno o dos dígitos separados por barras, el orden de mes y día puede variar. La expresión 04/07/28 admite lecturas distintas según la convención. Identifica el formato documentado antes de convertirlo. El idioma inglés por sí solo no define el país ni la convención utilizada."
      ],
      [
        "Del envase a la planilla",
        "Crea una columna con el texto original, otra con la interpretación y una tercera para observaciones. Copia primero los datos que se distinguen con claridad. Después verifica que cada número quedó junto a su unidad. Por último, compara la presentación completa con la fuente autorizada pertinente. En un contexto chileno, el registro del ISP permite orientar la búsqueda por producto. Una etiqueta extranjera se usa aquí para practicar idioma."
      ]
    ],
    "table": {
      "caption": "Un campo para cada dato",
      "rows": [
        [
          "Inglés",
          "Español",
          "Pregunta de control"
        ],
        [
          "Active ingredient",
          "Principio activo",
          "¿Qué sustancia?"
        ],
        [
          "Strength",
          "Cantidad o concentración declarada",
          "¿Por qué unidad?"
        ],
        [
          "Net contents",
          "Contenido neto",
          "¿Cuánto trae el envase?"
        ],
        [
          "Batch number",
          "Número de lote",
          "¿Qué código identifica la partida?"
        ],
        [
          "Expiry date",
          "Fecha de vencimiento",
          "¿Qué formato se imprimió?"
        ]
      ]
    },
    "examples": [
      [
        "Corregir una transcripción",
        [
          "La planilla dice «2 mg totales · lote 2028-11 · vencimiento AB07». Revisa la etiqueta inicial y vincula cada cifra con su encabezado.",
          "La concentración es 2 mg/mL y el contenido declarado es 60 mL. AB07 corresponde al lote porque aparece después de LOT. El campo EXP contiene 2028-11.",
          "Documenta la corrección conservando el formato de la fecha. Si la planilla solo registra concentración, deja fuera el total calculado o ubícalo en una columna que lo identifique como cálculo."
        ]
      ],
      [
        "Dos valores distintos en el mismo frente",
        [
          "Un envase ficticio dice «Each tablet contains 4 mg of X. Pack of 30 tablets». Identifica qué parte expresa la unidad y cuál cuenta los comprimidos.",
          "La expresión each tablet se refiere a un comprimido. Pack of 30 identifica treinta unidades en el envase. El total teórico del componente X es 4 × 30 = 120 mg.",
          "Aunque el resultado coincide con los 120 mg del frasco inicial, las formas y las unidades de referencia son distintas. La coincidencia no permite intercambiar las presentaciones."
        ]
      ]
    ],
    "practice": [
      [
        "¿Qué dato copiarías como lote si lees «Batch 007B · EXP 2029-06»?",
        "007B completo, incluidos los ceros. La segunda expresión corresponde al vencimiento."
      ],
      [
        "¿Qué significa «Each 5 mL contains 15 mg of X»?",
        "Cada 5 mL contienen 15 mg de X, equivalentes a 3 mg/mL. No se ha indicado el volumen total."
      ],
      [
        "La fotografía solo muestra «2028-04». ¿Puedes identificarlo como vencimiento?",
        "Falta el encabezado o una referencia que explique el dato. Podría corresponder a otra fecha."
      ]
    ],
    "takeaway": "Mañana crea una etiqueta ficticia con cinco campos en inglés. Entrégala a un compañero y revisen juntos si todas las cantidades conservaron sus unidades.",
    "feedback": "Expiry date identifica la fecha de vencimiento. El lote y la fecha de fabricación se registran en campos diferentes.",
    "sources": [
      [
        "FDA · Cómo leer Drug Facts",
        "https://www.fda.gov/drugs/understanding-over-counter-medicines/over-counter-drug-facts-label"
      ],
      [
        "EMA · Modelo de información y etiquetado",
        "https://www.ema.europa.eu/system/files/documents/template-form/qrd-human-pi-annotated-template-v104-tracked_en.pdf"
      ],
      [
        "ISP Chile · Consulta de productos registrados",
        "https://registrosanitario.ispch.gob.cl/"
      ]
    ]
  },
  "Advertencias y comunicación": {
    "goal": "Distinguir prohibiciones, posibilidades y condiciones en una advertencia. Comunicar en español lo que dice el original y formular una consulta precisa cuando falte parte del texto.",
    "opening": "Un adhesivo tapa tres letras de una etiqueta. Puedes leer «Do … freeze». La persona que recibe el pedido cree que debe congelarlo. Tú recuerdas una expresión frecuente, pero la memoria no demuestra qué decía este envase. ¿Cómo explicarías la diferencia entre reconocer una frase y verificar una instrucción?",
    "sections": [
      [
        "La palabra pequeña que cambia la acción",
        "En inglés, muchas instrucciones empiezan directamente con un verbo. «Keep» pide mantener, «store» indica conservar y «protect» pide proteger. En un aviso dirigido al lector el sujeto suele quedar implícito. Por eso se puede empezar la traducción preguntando qué acción aparece y sobre qué objeto recae. En «Keep the container tightly closed», se pide mantener el recipiente bien cerrado. Traducir solo «cerrado» pierde tanto el objeto como la intensidad de «tightly».",
        "«Do not» delante del verbo prohíbe la acción que le sigue. En «Do not remove the label» se prohíbe retirar la etiqueta. Al leer rápido podemos saltar del verbo «remove» al sustantivo «label» y perder la negación. Para entrenar la vista, subraya todo el grupo verbal, lee la oración en voz alta y luego vuelve a identificar cuál sería la conducta contraria. Si ambas interpretaciones parecen compatibles con tu traducción, hay que precisarla."
      ],
      [
        "Obligación, posibilidad y permiso",
        "Compara «The seal must be intact» con «The seal may be damaged». El primer aviso establece una condición que debe cumplirse. El segundo plantea que el sello podría estar dañado. Una posibilidad escrita en un documento tampoco demuestra que el sello del ejemplar que recibiste esté efectivamente roto. Para afirmar esto último necesitas una observación concreta.",
        "«May» también puede expresar permiso. Si una guía de práctica dice «You may use a dictionary», el contexto permite usar un diccionario. En «This product may cause drowsiness», la somnolencia se presenta como un efecto posible. Pregunta si el sujeto es alguien autorizado a realizar una acción o si la frase describe algo que puede ocurrir. Esa distinción da una traducción mucho más natural que usar una equivalencia fija en todos los casos."
      ],
      [
        "Cuándo se aplica una advertencia",
        "Imagina dos carteles de bodega, «Do not use if damaged» y «Check before opening». En el primero, «if» incorpora una condición. En el segundo, «before» ordena dos acciones en el tiempo. Si el lector borra «if damaged», convierte una restricción condicionada en una prohibición general. Si cambia «before» por «after», invierte la secuencia del control.",
        "Una forma de revisar el sentido es reconstruir la escena. En una tarjeta escribe la situación y en otra la respuesta. Para «If the seal is broken, contact the supervisor», la primera tarjeta describe un sello roto y la segunda pide contactar a la supervisión. Ahora cambia el orden de la frase inglesa. «Contact the supervisor if the seal is broken» conserva la relación. Practicar con las dos versiones evita depender de la primera palabra."
      ],
      [
        "Temperatura, luz y humedad",
        "«Below» significa debajo de un límite y «above» por encima. «Between» relaciona dos valores que deben conservar sus unidades. Una etiqueta ficticia que diga «Store below 25 °C» expresa un límite superior. El texto por sí solo no especifica una temperatura ideal ni responde qué hacer si hubo una desviación. Mantén el símbolo de grados y la escala al transcribir. Un número sin esa información es insuficiente para comparar dos registros.",
        "«Protect from light» se refiere a la luz y «protect from moisture» a la humedad. Si en una caja aparecen ambas frases, conservar una sola en el resumen deja fuera un requisito. Presta especial atención a «and» y «or». Copia cada parte por separado y revisa nuevamente cómo están unidas antes de entregarlas a otra persona."
      ],
      [
        "Una consulta que permite resolver la duda",
        "En el caso inicial, registra el fragmento legible y marca el espacio que falta. Evita traducir los puntos suspensivos como si fueran una palabra. Puedes decir «The storage instruction is partly covered. Could you check the original label?». En español, la instrucción de conservación está parcialmente cubierta y solicitas revisar la etiqueta original.",
        "Para un producto real hay que comprobar la información autorizada correspondiente a su presentación y consultar a quien tenga la responsabilidad de resolver la discrepancia. Una plantilla de otro país ayuda a aprender el idioma, pero puede usar un formato diferente. Si alguien necesita una decisión inmediata, comunica la incertidumbre de inmediato según el procedimiento local. El ejercicio de traducción no habilita una decisión sobre la aptitud del producto."
      ]
    ],
    "table": {
      "caption": "Palabras que merecen una segunda lectura",
      "rows": [
        [
          "Expresión",
          "Sentido en contexto",
          "Error frecuente"
        ],
        [
          "Must be closed",
          "Debe permanecer cerrado",
          "Tratarlo como opcional"
        ],
        [
          "May occur",
          "Puede ocurrir",
          "Dar el hecho por confirmado"
        ],
        [
          "Unless instructed",
          "A menos que se indique",
          "Eliminar la excepción"
        ],
        [
          "After opening",
          "Después de abrir",
          "Contar desde la recepción"
        ],
        [
          "Do not freeze",
          "No congelar",
          "Omitir la negación"
        ]
      ]
    },
    "examples": [
      [
        "Dos avisos en el mismo panel",
        [
          "El rótulo de práctica dice «Keep dry. Do not use if the pouch is torn». Marca los verbos «keep» y «use» junto a la negación que afecta al segundo.",
          "Traduce la primera parte como «Mantener seco». Identifica «pouch» como la bolsa y «torn» como rota o rasgada.",
          "El mensaje completo es «Mantener seco. No utilizar si la bolsa está rasgada». La primera instrucción se aplica aunque la bolsa esté intacta. La segunda depende de una condición."
        ]
      ],
      [
        "Una cifra que no coincide",
        [
          "La caja simulada dice «Store below 30 °C». La tarjeta interna dice «Store below 25 °C». Ambas especifican el mismo tipo de límite, con distintos valores.",
          "Comunica la diferencia exacta. «The box says below thirty degrees Celsius. The card says below twenty-five. Could you verify the current instructions?»",
          "Deja ambas lecturas vinculadas a su fuente. La discrepancia sigue pendiente hasta que se verifique cuál corresponde. Promediar las cifras crearía una tercera instrucción sin respaldo."
        ]
      ]
    ],
    "practice": [
      [
        "¿Cómo cambia «May cause irritation» si escribes «Causa irritación»?",
        "La versión española presenta el efecto como seguro. «Puede causar irritación» conserva la posibilidad que expresa el original."
      ],
      [
        "¿Qué pierde «Revisar el envase» al traducir «Check the container before use»?",
        "Omite cuándo hacerlo. «Revisar el envase antes de usar» conserva el orden solicitado."
      ],
      [
        "Lees «Keep away from ...» y el borde está cortado. ¿Qué puedes informar?",
        "Solo que se pide mantener algo alejado y falta saber de qué. Solicita una copia íntegra antes de completar el sentido."
      ]
    ],
    "takeaway": "Mañana escribe una advertencia con «if» y otra con «before». Intercambia el orden de las partes y comprueba si sigue quedando claro qué hacer y cuándo.",
    "feedback": "La información autorizada permite contrastar el texto con el producto concreto. Una traducción plausible deja sin resolver una palabra oculta o una diferencia entre versiones.",
    "sources": [
      [
        "FDA · Secciones de advertencias e información adicional",
        "https://www.fda.gov/drugs/understanding-over-counter-medicines/over-counter-drug-facts-label"
      ],
      [
        "EMA · Modelos de advertencias y conservación",
        "https://www.ema.europa.eu/system/files/documents/template-form/qrd-human-pi-annotated-template-v104-tracked_en.pdf"
      ],
      [
        "Instituto de Salud Pública de Chile · Consulta de registros",
        "https://registrosanitario.ispch.gob.cl/"
      ]
    ]
  },
  "Lectura de etiquetas en inglés": {
    "goal": "Comparar dos presentaciones de un mismo producto ficticio, identificar forma, vía y características de liberación y explicar qué información falta antes de cerrar una ficha bilingüe.",
    "opening": "Llegan dos registros abreviados. Uno dice «A 10 mg film-coated tablets» y otro «A 10 mg prolonged-release tablets». El buscador muestra «A 10 mg» para ambos. ¿Qué parte de cada nombre guardarías para que la próxima persona pueda distinguirlos sin tener que abrir todas las imágenes?",
    "sections": [
      [
        "Desarmar una descripción larga",
        "El inglés permite acumular palabras delante de un sustantivo. En «white film-coated tablets», busca primero el sustantivo central, «tablets». Ya sabes que se trata de comprimidos. «Film-coated» describe el recubrimiento con una película y «white» el color. En español la descripción queda en otro orden. Puedes escribir «comprimidos blancos recubiertos con película». El guion une palabras que funcionan como un solo descriptor.",
        "Ensaya el mismo procedimiento con «single-dose eye drops». El núcleo «drops» significa gotas, «eye» sitúa el uso en el ojo y «single-dose» señala una presentación unidosis. El conjunto transmite más información que «gotas». Si una columna corta el texto tras las primeras palabras, abre el registro completo antes de clasificarlo. Para recuperar la descripción original, conserva además el texto en inglés en una columna aparte."
      ],
      [
        "Forma y vía responden a preguntas diferentes",
        "«Pharmaceutical form» o «dosage form» describe cómo se presenta el producto. Puedes encontrar una solución, una suspensión, una crema, un comprimido o una cápsula. «Route of administration» identifica por qué vía se administra. «Oral use» corresponde al uso por vía oral. «Ocular use» se refiere al ojo y «auricular use» al oído. En algunos textos en inglés también encontrarás «ophthalmic» y «otic», respectivamente.",
        "¿Por qué separar los campos? Imagina una lista de cuatro soluciones. Una se describe como oral, otra como oftálmica y las otras dos tienen el campo de vía sin completar. Filtrar por «solution» recupera las cuatro. Filtrar por una vía documentada permite seleccionar solo la que realmente la señala. Completar por analogía los dos espacios vacíos transformaría una ausencia de información en una afirmación.",
        "A veces una misma frase alimenta varios campos. De «oral suspension» se obtiene la forma «suspensión» y la vía «oral». Si un apartado específico indica otra vía, conserva las dos lecturas para revisión. Cambiar a mano la que parece extraña impediría que la persona responsable pudiera reconstruir la discrepancia."
      ],
      [
        "Cantidad por unidad y contenido de la caja",
        "En «Each capsule contains 10 mg of A», la palabra «each» delimita la comparación. Cada cápsula contiene la cantidad declarada. Si la línea siguiente dice «Pack of 20 capsules», el número veinte cuenta las unidades del envase. Una ficha bien construida permite buscar presentaciones de 10 mg por cápsula independientemente del tamaño de la caja.",
        "En una solución puedes leer «5 mg per 2 mL». Tanto «per» como la barra en «5 mg/2 mL» vinculan el numerador con el volumen al que se refiere. Para comparar concentraciones en una planilla de estudio se puede calcular 2,5 mg/mL, dejando la expresión original visible. Esa equivalencia matemática no basta para declarar equivalencia farmacéutica entre productos."
      ],
      [
        "Qué significa un descriptor de liberación",
        "«Prolonged-release» y «extended-release» indican liberación prolongada. «Delayed-release» describe una liberación diferida, cuyo inicio se retrasa. «Modified-release» es una denominación más amplia. Es un error traducir las tres expresiones como si precisaran el mismo patrón. Un dibujo útil coloca el tiempo en el eje horizontal y marca por separado el momento de inicio y cuánto dura el proceso.",
        "«Film-coated» describe una película de recubrimiento. No permite deducir por sí mismo el mecanismo de liberación. En el caso inicial, la segunda presentación declara liberación prolongada. En la primera se conoce el recubrimiento y, con el fragmento disponible, queda por comprobar la liberación. Tampoco se puede concluir si un comprimido concreto admite partirse o triturarse. Esas decisiones requieren información específica y evaluación profesional."
      ],
      [
        "Una ficha que se puede auditar",
        "Incluye el nombre completo, el idioma del documento, su fecha o versión cuando esté disponible y la sección de donde obtuviste cada dato. Distingue una traducción de una interpretación. «Powder for oral solution» se puede traducir como «polvo para solución oral». Decir que el envase recibido contiene líquido ya preparado sería una interpretación incompatible con esa descripción.",
        "Al revisar el trabajo de otro estudiante, intenta reconstruir la frase inglesa a partir de sus columnas. Si puedes recuperar la cantidad y la forma pero desaparece «prolonged», ya sabes dónde corregir la ficha. Si el texto era una abreviatura de significado incierto, registra la sigla literal y busca su desarrollo en la documentación del producto antes de expandirla."
      ]
    ],
    "table": {
      "caption": "Del documento al registro",
      "rows": [
        [
          "Campo",
          "Expresión encontrada",
          "Registro en español"
        ],
        [
          "Dosage form",
          "Hard capsule",
          "Cápsula dura"
        ],
        [
          "Route",
          "Oral use",
          "Vía oral"
        ],
        [
          "Strength",
          "10 mg per capsule",
          "10 mg por cápsula"
        ],
        [
          "Pack size",
          "30 capsules",
          "30 cápsulas por envase"
        ],
        [
          "Release",
          "Prolonged-release",
          "Liberación prolongada"
        ]
      ]
    },
    "examples": [
      [
        "Buscar la diferencia mínima",
        [
          "Las fichas ficticias dicen «B 1 mg/mL eye drops, solution» y «B 1 mg/mL ear drops, solution». Coinciden el nombre breve, la concentración y la forma de solución.",
          "La diferencia aparece en una palabra. «Eye» identifica el ojo y «ear» el oído. Redacta «gotas oftálmicas en solución» y «gotas óticas en solución».",
          "Guarda ambas como registros separados. Si ocultas la columna de vía y solo muestras «gotas B», el buscador pierde la distinción más importante de este ejercicio."
        ]
      ],
      [
        "Del polvo al nombre completo",
        [
          "Un formulario traduce «C powder for oral suspension» como «suspensión oral lista para usar». Subraya «powder» y «for».",
          "La primera palabra describe polvo. «For» introduce la forma a la que se destina. La traducción que conserva ambas etapas es «polvo para suspensión oral».",
          "El nombre permite corregir el catálogo. Para conocer las instrucciones específicas habría que consultar el documento correspondiente. Inventar cantidades a partir del nombre excedería lo que la frase dice."
        ]
      ]
    ],
    "practice": [
      [
        "¿Qué dato aporta «each» en «Each tablet contains 8 mg»?",
        "Los 8 mg corresponden a un comprimido. La frase no especifica cuántos hay en la caja."
      ],
      [
        "¿Puedes traducir «coated» como «de liberación prolongada»?",
        "Solo indica recubrimiento. Para especificar el tipo de liberación hace falta un descriptor adicional o documentación que lo confirme."
      ],
      [
        "«Solution» aparece sin más texto. ¿Qué columnas completarías?",
        "La forma se puede registrar como solución. La vía y la concentración quedan pendientes porque una misma forma puede presentarse de maneras diferentes."
      ]
    ],
    "takeaway": "Sin mirar la tabla, inventa dos nombres en inglés que se distingan solo por la vía. Haz una ficha de cuatro columnas y comprueba si conserva la diferencia.",
    "feedback": "En «route of administration», «route» corresponde a la vía. La forma se identifica con «form» y la cantidad declarada por unidad suele figurar bajo «strength».",
    "sources": [
      [
        "EMA · Plantilla de información del producto y rotulado",
        "https://www.ema.europa.eu/system/files/documents/template-form/qrd-human-pi-annotated-template-v104-tracked_en.pdf"
      ],
      [
        "ISP Chile · Consulta de productos farmacéuticos",
        "https://registrosanitario.ispch.gob.cl/"
      ]
    ]
  },
  "Comunicación breve": {
    "goal": "Conducir una conversación corta en inglés para aclarar números, unidades y códigos. Cerrar el intercambio con una lectura de vuelta y una confirmación explícita.",
    "opening": "Una compañera llama desde recepción y dice «I have fifteen boxes». El ruido del pasillo te deja una duda entre quince y cincuenta. Le respondes «OK» y notas que ya va a cortar. ¿Qué dirías en los próximos diez segundos para evitar que la duda termine en el inventario?",
    "sections": [
      [
        "Empezar por la tarea",
        "Una conversación laboral breve suele ser más fácil si quien escucha sabe desde el comienzo para qué lo llaman. «Good morning. I'm calling about delivery B7» identifica un pedido ficticio. «I need to check the quantity» acota la consulta. Ya puedes conseguir que la otra persona busque el documento correcto sin contar toda la historia del turno.",
        "Compara «I don't understand» con «I didn't catch the number of boxes». La primera oración describe una dificultad general. La segunda permite repetir exactamente el dato que se perdió. «I didn't catch» en este contexto quiere decir que algo no se alcanzó a oír o entender. Puedes acompañarlo con «Could you say that again, please?». La cortesía es compatible con hacer una solicitud concreta."
      ],
      [
        "Preguntas abiertas y cerradas",
        "«How many boxes did you receive?» permite obtener la cantidad sin sugerir una respuesta. Resulta útil si la otra persona tiene el documento frente a ella y tú sospechas que tu propia anotación puede estar equivocada. «Did you receive fifteen boxes?» ofrece una cifra candidata. Sirve para verificar un dato que ya se escuchó, aunque facilita que alguien distraído conteste por inercia.",
        "Combina las dos estrategias. Primero pide que la persona lea la cantidad desde la fuente. Después repite lo que oíste y pregúntale si coincide. Una pregunta que incluye dos datos puede generar una respuesta ambigua. Si dices «Is it fifteen boxes and twelve units per box?» y recibes «No», todavía ignoras cuál de los dos datos hay que corregir. Divide la consulta."
      ],
      [
        "Los pares que suenan parecidos",
        "En inglés, «thirteen» y «thirty», «fourteen» y «forty», «fifteen» y «fifty» pueden confundirse cuando baja la calidad del audio. Al pronunciarlos aislados suele destacar la terminación de los números entre trece y diecinueve. La entonación en una frase puede variar. Por eso conviene confirmar los dígitos uno por uno en vez de confiar toda la verificación al acento.",
        "«Fifteen, one five» representa 15. «Fifty, five zero» representa 50. Al repetir vuelve a añadir la unidad. Si se trata de una cantidad decimal, «zero point five» representa 0,5 en una planilla que usa coma decimal. Decir solo «five» borra el valor posicional. El dato completo debe coincidir también con el documento escrito."
      ],
      [
        "Códigos, letras y unidades",
        "«Could you spell the batch number?» pide deletrear el lote. Si oyes algo parecido a la letra O, comprueba «Is that the letter O or the number zero?». En un código se conservan ceros iniciales, guiones y orden. «Zero seven» puede ser parte del código 07 y convertirse en otro identificador si el sistema lo guarda como número.",
        "«Could you confirm the unit?» pregunta por la unidad. Una respuesta como «Twelve» todavía deja pendiente si son cajas, frascos o unidades individuales. Puedes precisar «Do you mean twelve boxes or twelve bottles?». Si ninguna alternativa recoge la respuesta, vuelve a una pregunta abierta. «What unit is printed next to the number?» centra la conversación en lo que se puede comprobar."
      ],
      [
        "Completar el circuito",
        "La verificación de vuelta tiene tres momentos. Alguien transmite el dato, quien lo recibe lo repite y la primera persona confirma o corrige. En inglés puedes introducir tu repetición con «Let me read that back». Después de una corrección vuelve a leer la versión completa. Esto da a ambos una última oportunidad para detectar un error de unidad o una letra omitida.",
        "Si el interlocutor dice «I think so» o «I'm not sure», registra que sigue pendiente. «I'll wait for the written confirmation» explica qué falta para continuar. Utiliza el canal autorizado y limita la conversación a los datos necesarios. En una simulación basta el código ficticio del envío. Un diálogo para practicar inglés no requiere antecedentes personales."
      ],
      [
        "Entrenar con dos tarjetas",
        "Escribe en una tarjeta «Order B7, 14 boxes, batch K02». En otra deja espacios en blanco para pedido, cantidad, unidad y lote. Un compañero lee la primera sin mostrarla. Quien escucha completa la segunda y verifica cada campo. Luego comparen las tarjetas. Si las cifras coinciden pero una unidad está ausente, nombren la pregunta que faltó y repitan solo ese tramo. Cambien de rol con un código nuevo."
      ]
    ],
    "table": {
      "caption": "Frases para mantener el intercambio",
      "rows": [
        [
          "Necesidad",
          "Pregunta o frase",
          "Qué esperar"
        ],
        [
          "Repetir",
          "Could you repeat the last part?",
          "Último fragmento"
        ],
        [
          "Deletrear",
          "Could you spell it, please?",
          "Letras o dígitos"
        ],
        [
          "Aclarar la unidad",
          "Which unit is shown?",
          "Unidad escrita"
        ],
        [
          "Verificar",
          "Let me read that back.",
          "Confirmación o corrección"
        ],
        [
          "Dejar pendiente",
          "We still need confirmation.",
          "Acuerdo sobre el próximo paso"
        ]
      ]
    },
    "examples": [
      [
        "Quince o cincuenta",
        [
          "Oyes «fif… boxes». Preguntas «How many boxes? Could you say the digits separately?». Recibes «One five».",
          "Repites «Fifteen boxes, one five. Is that correct?». La respuesta es «Yes, fifteen boxes».",
          "La ficha puede registrar 15 cajas como cantidad comunicada. Todavía falta comparar con el conteo físico si la actividad es conciliar una recepción."
        ]
      ],
      [
        "La letra que parecía un cero",
        [
          "Te dictan un lote que anotas como P0B. Dices «Let me check the middle character. Is it zero?».",
          "Te corrigen «It's the letter O». Lees el código completo «P, letter O, B. Correct?». La persona responde «That's right».",
          "Conserva POB como texto. Si la llamada se hubiese cortado justo después de tu pregunta, la duda inicial habría quedado abierta."
        ]
      ]
    ],
    "practice": [
      [
        "Te dicen «Thirty units». ¿Cómo repetirías la cifra por dígitos?",
        "«Thirty units, three zero. Is that correct?» conserva la unidad y distingue treinta de trece."
      ],
      [
        "¿Cómo pedirías el número sin sugerir que fueron ocho cajas?",
        "«How many boxes are on the delivery note?» solicita leer el dato en la guía sin adelantar una cifra."
      ],
      [
        "Tu compañera contesta «Probably» al escuchar el lote. ¿Está cerrado el intercambio?",
        "La respuesta expresa probabilidad. Pide que revise el código escrito y deja constancia de la confirmación pendiente si aún no puede comprobarlo."
      ]
    ],
    "takeaway": "Graba con tu propia voz tres pedidos ficticios. Al día siguiente transcríbelos y ensaya una pregunta de aclaración distinta para cada uno.",
    "feedback": "«Confirm the unit» pide precisar qué se está contando o midiendo. Repetir únicamente el valor numérico deja esa parte de la consulta sin resolver.",
    "sources": [
      [
        "AHRQ · TeamSTEPPS y verificación de vuelta",
        "https://www.ahrq.gov/sites/default/files/wysiwyg/teamstepps-program/teamstepps-pocket-guide.pdf"
      ],
      [
        "EMA · Términos de envase, unidades y lote",
        "https://www.ema.europa.eu/system/files/documents/template-form/qrd-human-pi-annotated-template-v104-tracked_en.pdf"
      ]
    ]
  },
};
