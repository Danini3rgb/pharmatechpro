import type { Lesson } from './lessons';

// Clases ampliadas de estudio, generadas desde el catálogo y revisadas por cobertura.
export const REMAINING_LESSONS: Record<string, Record<string, Lesson>> = {
  "fisiopatologia": {
    "Inflamación y contexto": {
      "goal": "Explicar cómo los cambios vasculares y celulares producen signos locales. Diferenciar observación, mecanismo e hipótesis causal al interpretar un caso simulado.",
      "opening": "Dos estudiantes observan una imagen de una zona enrojecida. El primero escribe «infección» y el segundo escribe «mayor flujo de sangre». La docente les pregunta cuál de esas dos cosas pueden ver directamente en la foto. Para sorpresa de ambos, la imagen solo permite describir un cambio de color. ¿Qué recorrido hay entre ese dato y una explicación de lo que ocurre en el tejido?",
      "sections": [
        [
          "Para qué sirve una respuesta inflamatoria",
          "Cuando un tejido se lesiona, las células del lugar y otras que participan en la defensa pueden reconocer señales de daño. También pueden reconocer componentes de microorganismos. A partir de esas señales se liberan mediadores que modifican la circulación local, atraen células y contribuyen a eliminar material dañado. La respuesta puede favorecer la reparación y, si se prolonga o es desproporcionada, contribuir a nuevas lesiones.",
          "Inflamación e infección se relacionan, pero designan procesos diferentes. Un golpe puede dañar células y desencadenar inflamación sin la participación de un microorganismo. Una infección puede provocar inflamación y otras manifestaciones. Usar ambas palabras como sinónimos convierte una reacción del organismo en una afirmación sobre el origen del problema.",
          "La fisiopatología estudia precisamente cómo una alteración cambia el funcionamiento de los tejidos y da lugar a manifestaciones observables. En esta clase avanzaremos desde las señales locales hasta esos cambios. Al final recorreremos el camino inverso para descubrir por qué un mismo signo puede admitir explicaciones distintas."
        ],
        [
          "Del vaso sanguíneo al rubor y al calor",
          "Algunos mediadores favorecen la dilatación de los vasos pequeños que aportan sangre al área. Si disminuye la resistencia local y se mantiene el gradiente de presión, aumenta el flujo. En tejidos superficiales, una mayor llegada de sangre puede contribuir al enrojecimiento, llamado rubor, y a la sensación de calor. La histamina participa en cambios vasculares tempranos junto con otros mediadores.",
          "El calor local y la fiebre son observaciones diferentes. El primero se aprecia en una región. La fiebre implica cambios en la regulación de la temperatura corporal. Una fotografía de la piel no mide ninguno de los dos. Si alguien informa que siente calor, conserva la diferencia entre lo referido por esa persona y una temperatura efectivamente medida.",
          "La intensidad del cambio de color puede apreciarse de manera distinta según la iluminación, el tono de la piel y la comparación con la zona vecina. Por eso una descripción cuidadosa identifica qué se observó, cuándo y en qué condiciones. El registro «se ve más rojo que antes» requiere saber si existen observaciones previas comparables."
        ],
        [
          "Permeabilidad y aumento de volumen",
          "Los vasos forman una barrera que regula el intercambio de agua y sustancias entre sangre y tejidos. Durante una respuesta inflamatoria puede aumentar la permeabilidad de ciertos segmentos de la microcirculación. Proteínas y líquido pasan al espacio intersticial en mayor medida. Si la entrada supera la capacidad de drenaje, se acumula líquido y aparece edema.",
          "Una analogía útil es un estanque con entrada y desagüe. El nivel puede subir porque entra más agua, porque sale menos o por las dos cosas. En un tejido también intervienen las presiones dentro y fuera de los vasos, las proteínas y el drenaje linfático. Por eso el aumento de volumen aislado no identifica un mecanismo único.",
          "La distensión local y determinados mediadores pueden contribuir al dolor al estimular o sensibilizar terminaciones nerviosas. El dolor y la hinchazón pueden limitar el movimiento. Así se relacionan varios signos clásicos de la inflamación, aunque no todos sean visibles o estén presentes con la misma intensidad en cada caso."
        ],
        [
          "Cómo llegan las células que participan en la defensa",
          "Las señales inflamatorias modifican la superficie interna del vaso y favorecen el contacto de leucocitos con ella. Algunas células circulantes reducen su velocidad, ruedan sobre el endotelio, se adhieren y atraviesan la pared. En el tejido siguen señales químicas que orientan su desplazamiento. Este movimiento dirigido se conoce como quimiotaxis.",
          "En muchas respuestas agudas predominan inicialmente neutrófilos. Los monocitos y macrófagos pueden participar en la eliminación de restos y en señales vinculadas con la reparación. Según el estímulo y el tejido, la composición celular varía. Un proceso persistente puede incluir lesión y reparación simultáneas. La duración por sí sola no basta para identificar las células presentes."
        ],
        [
          "Qué aporta un marcador de laboratorio",
          "La proteína C reactiva, abreviada PCR en este contexto, se puede medir en sangre como indicador de inflamación. Su concentración puede aumentar en situaciones diferentes. Un resultado elevado, interpretado según el método y la referencia del laboratorio, aporta información sobre la respuesta inflamatoria sin indicar automáticamente su causa ni su ubicación.",
          "La pregunta adecuada es qué añade ese dato a lo que se conoce. Si no se sabe cuándo comenzó la manifestación, si hubo una lesión previa o cómo ha evolucionado, todavía faltan antecedentes importantes. La evaluación clínica corresponde al profesional competente. Un signo o un marcador aislado no autoriza a elegir un tratamiento."
        ]
      ],
      "table": {
        "caption": "Del mecanismo al dato comprobable",
        "rows": [
          [
            "Cambio posible",
            "Manifestación relacionada",
            "Límite de la observación"
          ],
          [
            "Dilatan los vasos locales",
            "Rubor y calor",
            "La imagen no mide el flujo"
          ],
          [
            "Sale líquido al intersticio",
            "Aumento de volumen",
            "También influye el drenaje"
          ],
          [
            "Se sensibilizan terminaciones",
            "Dolor referido",
            "Su intensidad no identifica la causa"
          ],
          [
            "Se eleva la PCR",
            "Resultado de laboratorio",
            "No localiza por sí solo la alteración"
          ]
        ]
      },
      "examples": [
        [
          "Una imagen sin historia",
          [
            "Se presenta una foto de una mano con un área de color diferente. No se dispone de relato, medición térmica ni imagen previa.",
            "Describe primero el cambio visible. Después formula una explicación posible, como mayor flujo local por vasodilatación, y separa esa hipótesis de lo observado.",
            "Solicita antecedentes de inicio, evolución y contexto de la imagen. El resultado correcto del ejercicio conserva la incertidumbre sobre el origen."
          ]
        ],
        [
          "Una cronología que cambia la interpretación",
          [
            "El informe ficticio registra una contusión el lunes y aumento de volumen en la misma región el martes. La persona refiere dolor al moverla.",
            "Una lesión puede liberar señales que favorezcan cambios vasculares y sensibilización. La secuencia permite construir una explicación coherente sin dar por demostrada una infección.",
            "Anota que el diagnóstico sigue abierto. La comparación con la foto inicial muestra el valor de añadir una historia temporal sin convertir el antecedente en prueba definitiva."
          ]
        ]
      ],
      "practice": [
        [
          "¿En qué se diferencian vasodilatación y aumento de permeabilidad?",
          "La primera modifica el calibre y puede aumentar el flujo. La segunda cambia la facilidad con que atraviesan la barrera componentes del plasma. Pueden coexistir y contribuir a signos diferentes."
        ],
        [
          "¿Qué sería incorrecto al escribir «la fotografía demuestra fiebre»?",
          "La imagen no mide la temperatura corporal. Incluso una zona caliente no demuestra por sí sola un cambio de la regulación térmica general."
        ],
        [
          "¿Por qué una PCR elevada no confirma una causa bacteriana?",
          "La proteína puede aumentar ante distintos estímulos inflamatorios. El origen requiere integrar evaluación y antecedentes específicos."
        ]
      ],
      "takeaway": "Mañana dibuja un vaso y el tejido que lo rodea. Usa una flecha para el aumento del flujo y otra para la salida de líquido. Relaciona cada una con un signo y una limitación.",
      "feedback": "El rubor aislado requiere contexto. Puede relacionarse con un aumento del flujo local y admite distintas causas, por lo que no establece por sí solo un diagnóstico.",
      "sources": [
        [
          "NCBI Bookshelf · Pathology, Inflammation",
          "https://www.ncbi.nlm.nih.gov/books/NBK534820/"
        ],
        [
          "NCBI Bookshelf · Acute Inflammatory Response",
          "https://www.ncbi.nlm.nih.gov/books/NBK556083/"
        ],
        [
          "MedlinePlus · Prueba de proteína C reactiva",
          "https://medlineplus.gov/spanish/pruebas-de-laboratorio/prueba-de-proteina-c-reactiva-pcr/"
        ]
      ]
    },
    "Glucosa y regulación": {
      "goal": "Explicar la relación entre señal hormonal y respuesta. Al finalizar, relaciona una alteración con su mecanismo.",
      "opening": "Una medición tras una comida difiere de otra en ayuno.",
      "sections": [
        [
          "Hormonas",
          "La insulina favorece la captación de glucosa en ciertos tejidos y regula el metabolismo. Otras hormonas también intervienen en el equilibrio.",
          "La insulina favorece captación de glucosa en ciertos tejidos y reduce producción hepática. El glucagón participa en la respuesta al ayuno. La glucemia depende de entrada, utilización y producción."
        ],
        [
          "Alteraciones",
          "Una medición de glucosa depende de condiciones de toma y contexto. Interpretarla requiere criterios clínicos vigentes.",
          "Identifica primero el momento de cada muestra. Una diferencia es esperable por cambios en aporte y regulación. Para interpretar una alteración se necesitan contexto, método y criterios clínicos."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una medición tras una comida difiere de otra en ayuno.",
            "Identifica primero el momento de cada muestra.",
            "Una diferencia es esperable por cambios en aporte y regulación.",
            "Para interpretar una alteración se necesitan contexto, método y criterios clínicos."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Dos muestras tomadas en condiciones distintas no deben compararse sin registrar el momento y contexto.",
            "Pregunta: ¿Qué falta para interpretar una medición?",
            "Respuesta: Contexto de toma. Contexto de toma. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La insulina favorece captación de glucosa en ciertos tejidos y reduce producción hepática. El glucagón participa en la respuesta al ayuno. La glucemia depende de entrada, utilización y producción. Identifica primero el momento de cada muestra. Una diferencia es esperable por cambios en aporte y regulación. Para interpretar una alteración se necesitan contexto, método y criterios clínicos."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La insulina favorece captación de glucosa en ciertos tejidos y reduce producción hepática. El glucagón participa en la respuesta al ayuno. La glucemia depende de entrada, utilización y producción."
        ],
        [
          "Resuelve el caso: Una medición tras una comida difiere de otra en ayuno.",
          "Identifica primero el momento de cada muestra. Una diferencia es esperable por cambios en aporte y regulación. Para interpretar una alteración se necesitan contexto, método y criterios clínicos."
        ],
        [
          "Justifica la respuesta «Contexto de toma» frente a «Solo el color del tubo».",
          "Contexto de toma. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Por qué una cifra aislada no identifica el mecanismo? La misma cifra puede surgir por cambios en aporte, secreción hormonal o sensibilidad; hacen falta antecedentes y evaluación.",
      "feedback": "La misma cifra puede surgir por cambios en aporte, secreción hormonal o sensibilidad; hacen falta antecedentes y evaluación.",
      "sources": [
        [
          "OpenStax · Anatomy and Physiology 2e",
          "https://openstax.org/books/anatomy-and-physiology-2e/pages/preface"
        ]
      ]
    },
    "Función renal y datos": {
      "goal": "Reconocer límites de un indicador renal. Al finalizar, relaciona una alteración con su mecanismo.",
      "opening": "Dos informes muestran creatinina similar en personas con distinta masa muscular.",
      "sections": [
        [
          "Indicadores",
          "La creatinina sérica es un marcador usado en estimaciones de función renal. Su interpretación depende de producción, eliminación y estabilidad.",
          "La filtración glomerular mueve agua y solutos al espacio tubular. Reabsorción y secreción modifican la excreción. La creatinina depende también de producción muscular y puede cambiar con retraso."
        ],
        [
          "Limitaciones",
          "Las estimaciones pueden ser inadecuadas cuando cambia rápidamente la creatinina. Una cifra aislada no determina una pauta.",
          "La concentración depende de producción y eliminación. Una cifra igual no demuestra igual filtración. Revisa evolución, unidades y condiciones antes de interpretar una estimación."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Dos informes muestran creatinina similar en personas con distinta masa muscular.",
            "La concentración depende de producción y eliminación.",
            "Una cifra igual no demuestra igual filtración.",
            "Revisa evolución, unidades y condiciones antes de interpretar una estimación."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Un valor cambia entre dos muestras durante una enfermedad aguda; el cambio limita modelos que suponen estabilidad.",
            "Pregunta: ¿Qué supuesto puede fallar?",
            "Respuesta: La estabilidad de creatinina. La estabilidad de creatinina. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La filtración glomerular mueve agua y solutos al espacio tubular. Reabsorción y secreción modifican la excreción. La creatinina depende también de producción muscular y puede cambiar con retraso. La concentración depende de producción y eliminación. Una cifra igual no demuestra igual filtración. Revisa evolución, unidades y condiciones antes de interpretar una estimación."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La filtración glomerular mueve agua y solutos al espacio tubular. Reabsorción y secreción modifican la excreción. La creatinina depende también de producción muscular y puede cambiar con retraso."
        ],
        [
          "Resuelve el caso: Dos informes muestran creatinina similar en personas con distinta masa muscular.",
          "La concentración depende de producción y eliminación. Una cifra igual no demuestra igual filtración. Revisa evolución, unidades y condiciones antes de interpretar una estimación."
        ],
        [
          "Justifica la respuesta «La estabilidad de creatinina» frente a «La existencia de unidades».",
          "La estabilidad de creatinina. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué supuesto puede fallar si la creatinina cambia rápidamente? La estabilidad de producción y eliminación que presuponen varias ecuaciones estimativas.",
      "feedback": "La estabilidad de producción y eliminación que presuponen varias ecuaciones estimativas.",
      "sources": [
        [
          "OpenStax · Anatomy and Physiology 2e",
          "https://openstax.org/books/anatomy-and-physiology-2e/pages/preface"
        ]
      ]
    },
    "Alteración respiratoria": {
      "goal": "Relacionar ventilación e intercambio gaseoso. Al finalizar, relaciona una alteración con su mecanismo.",
      "opening": "Un modelo tiene entrada de aire conservada en una región y flujo sanguíneo reducido.",
      "sections": [
        [
          "Ventilación",
          "La ventilación mueve aire hacia y desde alvéolos. La perfusión aporta sangre a los capilares; la relación entre ambas influye en intercambio gaseoso.",
          "La ventilación lleva aire a alvéolos; la perfusión aporta sangre. El intercambio depende de ambos y de la membrana. Una región ventilada con escasa perfusión aporta poco intercambio efectivo."
        ],
        [
          "Interpretación",
          "Una saturación baja puede tener causas distintas. La medición depende también de calidad de señal y contexto clínico.",
          "La ventilación regional está presente. La reducción del flujo limita el contacto con sangre disponible. La observación regional no describe por sí sola todo el pulmón."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Un modelo tiene entrada de aire conservada en una región y flujo sanguíneo reducido.",
            "La ventilación regional está presente.",
            "La reducción del flujo limita el contacto con sangre disponible.",
            "La observación regional no describe por sí sola todo el pulmón."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Un alvéolo ventilado con escasa perfusión aporta poco intercambio. El modelo muestra por qué ambos procesos importan.",
            "Pregunta: ¿Qué dos procesos se relacionan?",
            "Respuesta: Ventilación y perfusión. Ventilación y perfusión. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La ventilación lleva aire a alvéolos; la perfusión aporta sangre. El intercambio depende de ambos y de la membrana. Una región ventilada con escasa perfusión aporta poco intercambio efectivo. La ventilación regional está presente. La reducción del flujo limita el contacto con sangre disponible. La observación regional no describe por sí sola todo el pulmón."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La ventilación lleva aire a alvéolos; la perfusión aporta sangre. El intercambio depende de ambos y de la membrana. Una región ventilada con escasa perfusión aporta poco intercambio efectivo."
        ],
        [
          "Resuelve el caso: Un modelo tiene entrada de aire conservada en una región y flujo sanguíneo reducido.",
          "La ventilación regional está presente. La reducción del flujo limita el contacto con sangre disponible. La observación regional no describe por sí sola todo el pulmón."
        ],
        [
          "Justifica la respuesta «Ventilación y perfusión» frente a «Solo deglución y digestión».",
          "Ventilación y perfusión. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué cambia si llega sangre pero poco aire? La relación ventilación/perfusión disminuye en esa región; la interpretación clínica requiere otros datos.",
      "feedback": "La relación ventilación/perfusión disminuye en esa región; la interpretación clínica requiere otros datos.",
      "sources": [
        [
          "OpenStax · Anatomy and Physiology 2e",
          "https://openstax.org/books/anatomy-and-physiology-2e/pages/preface"
        ]
      ]
    },
    "Alteración cardiovascular": {
      "goal": "Distinguir presión y perfusión. Al finalizar, relaciona una alteración con su mecanismo.",
      "opening": "Dos modelos presentan igual presión arterial y distinta resistencia en un territorio.",
      "sections": [
        [
          "Hemodinámica",
          "La presión arterial depende de gasto cardiaco y resistencia vascular. La perfusión de un órgano depende de gradientes de presión y resistencia local.",
          "El gasto cardíaco combina frecuencia y volumen sistólico. La presión arterial también depende de resistencia vascular. La perfusión de un tejido depende de su gradiente de presión y resistencia local."
        ],
        [
          "Datos",
          "Una lectura aislada puede variar por técnica y contexto. La evaluación integra síntomas, mediciones repetidas y antecedentes.",
          "La presión global no asegura igual flujo regional. En un modelo simple flujo = gradiente/resistencia. Con igual gradiente, mayor resistencia reduce flujo."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Dos modelos presentan igual presión arterial y distinta resistencia en un territorio.",
            "La presión global no asegura igual flujo regional.",
            "En un modelo simple flujo = gradiente/resistencia.",
            "Con igual gradiente, mayor resistencia reduce flujo."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "En un modelo aumenta la resistencia con flujo constante y aumenta la diferencia de presión necesaria. La situación real es más compleja.",
            "Pregunta: ¿Qué influye en el flujo?",
            "Respuesta: Gradiente de presión y resistencia. Gradiente de presión y resistencia. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "El gasto cardíaco combina frecuencia y volumen sistólico. La presión arterial también depende de resistencia vascular. La perfusión de un tejido depende de su gradiente de presión y resistencia local. La presión global no asegura igual flujo regional. En un modelo simple flujo = gradiente/resistencia. Con igual gradiente, mayor resistencia reduce flujo."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "El gasto cardíaco combina frecuencia y volumen sistólico. La presión arterial también depende de resistencia vascular. La perfusión de un tejido depende de su gradiente de presión y resistencia local."
        ],
        [
          "Resuelve el caso: Dos modelos presentan igual presión arterial y distinta resistencia en un territorio.",
          "La presión global no asegura igual flujo regional. En un modelo simple flujo = gradiente/resistencia. Con igual gradiente, mayor resistencia reduce flujo."
        ],
        [
          "Justifica la respuesta «Gradiente de presión y resistencia» frente a «Solo el nombre del órgano».",
          "Gradiente de presión y resistencia. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué dato adicional pide para estimar flujo regional? El gradiente de presión y una estimación de resistencia del territorio, bajo supuestos explícitos.",
      "feedback": "El gradiente de presión y una estimación de resistencia del territorio, bajo supuestos explícitos.",
      "sources": [
        [
          "OpenStax · Anatomy and Physiology 2e",
          "https://openstax.org/books/anatomy-and-physiology-2e/pages/preface"
        ]
      ]
    }
  },
  "dispensacion": {
    "Recepción de una receta": {
      "goal": "Detectar datos incompletos antes de un despacho. Al finalizar, reconstruye el recorrido de una solicitud.",
      "opening": "Una receta simulada indica «5» sin unidad y hay dos concentraciones disponibles.",
      "sections": [
        [
          "Lectura ordenada",
          "Identifica producto, concentración, forma, vía, pauta y datos exigidos por su condición de venta. Una receta legible puede seguir siendo incompleta.",
          "La recepción reúne identificación del documento, producto y condiciones de la indicación. Una unidad ausente cambia el significado de una cantidad. La aclaración debe seguir el canal autorizado."
        ],
        [
          "Aclaración",
          "Una unidad ambigua puede cambiar la cantidad por diez o más. No se adivina: se solicita aclaración por el canal autorizado al profesional responsable.",
          "Conserva el documento original. Identifica la unidad ausente y comunica la duda al químico farmacéutico responsable para aclaración con el prescriptor cuando corresponda. Registra la resolución autorizada."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una receta simulada indica «5» sin unidad y hay dos concentraciones disponibles.",
            "Conserva el documento original.",
            "Identifica la unidad ausente y comunica la duda al químico farmacéutico responsable para aclaración con el prescriptor cuando corresponda.",
            "Registra la resolución autorizada."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Una receta ficticia dice “1” sin unidad. No permite distinguir un comprimido de un volumen; se detiene la interpretación y se consulta.",
            "Pregunta: ¿Qué falta para interpretar “1” en ese caso?",
            "Respuesta: La unidad y aclaración autorizada. La unidad y aclaración autorizada. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La recepción reúne identificación del documento, producto y condiciones de la indicación. Una unidad ausente cambia el significado de una cantidad. La aclaración debe seguir el canal autorizado. Conserva el documento original. Identifica la unidad ausente y comunica la duda al químico farmacéutico responsable para aclaración con el prescriptor cuando corresponda. Registra la resolución autorizada."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La recepción reúne identificación del documento, producto y condiciones de la indicación. Una unidad ausente cambia el significado de una cantidad. La aclaración debe seguir el canal autorizado."
        ],
        [
          "Resuelve el caso: Una receta simulada indica «5» sin unidad y hay dos concentraciones disponibles.",
          "Conserva el documento original. Identifica la unidad ausente y comunica la duda al químico farmacéutico responsable para aclaración con el prescriptor cuando corresponda. Registra la resolución autorizada."
        ],
        [
          "Justifica la respuesta «La unidad y aclaración autorizada» frente a «Solo el precio».",
          "La unidad y aclaración autorizada. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Por qué no basta el nombre comercial? Puede corresponder a presentaciones diferentes; se requiere identificar forma, concentración y vía.",
      "feedback": "Puede corresponder a presentaciones diferentes; se requiere identificar forma, concentración y vía.",
      "sources": [
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ],
        [
          "BCN · D.S. 466",
          "https://www.bcn.cl/leychile/navegar?idNorma=13613"
        ],
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ]
      ]
    },
    "Información y comprensión": {
      "goal": "Preparar una explicación comprensible y verificable. Al finalizar, reconstruye el recorrido de una solicitud.",
      "opening": "Una persona interpreta «dos veces» como dos unidades simultáneas.",
      "sections": [
        [
          "Información pertinente",
          "La explicación al usuario se basa en la indicación autorizada y la información del producto. Se explican unidades y horarios confirmados sin inventar instrucciones.",
          "La información útil vincula una indicación autorizada con palabras comprensibles. Pedir que la persona explique lo entendido permite detectar diferencias. La comprobación evalúa también la claridad del mensaje."
        ],
        [
          "Comprobación",
          "Pedir que la persona explique con sus palabras permite detectar confusiones. La respuesta orienta qué punto aclarar y cuándo consultar al químico farmacéutico.",
          "Pregunta cómo entendió la indicación. Identifica la ambigüedad temporal. Solicita aclaración profesional de la pauta y comprueba la comprensión de la información confirmada."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una persona interpreta «dos veces» como dos unidades simultáneas.",
            "Pregunta cómo entendió la indicación.",
            "Identifica la ambigüedad temporal.",
            "Solicita aclaración profesional de la pauta y comprueba la comprensión de la información confirmada."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Si una persona confunde volumen con masa, se aclara qué expresa cada unidad y se comprueba nuevamente la comprensión.",
            "Pregunta: ¿Qué muestra una comprobación útil?",
            "Respuesta: La persona explica lo entendido. La persona explica lo entendido. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La información útil vincula una indicación autorizada con palabras comprensibles. Pedir que la persona explique lo entendido permite detectar diferencias. La comprobación evalúa también la claridad del mensaje. Pregunta cómo entendió la indicación. Identifica la ambigüedad temporal. Solicita aclaración profesional de la pauta y comprueba la comprensión de la información confirmada."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La información útil vincula una indicación autorizada con palabras comprensibles. Pedir que la persona explique lo entendido permite detectar diferencias. La comprobación evalúa también la claridad del mensaje."
        ],
        [
          "Resuelve el caso: Una persona interpreta «dos veces» como dos unidades simultáneas.",
          "Pregunta cómo entendió la indicación. Identifica la ambigüedad temporal. Solicita aclaración profesional de la pauta y comprueba la comprensión de la información confirmada."
        ],
        [
          "Justifica la respuesta «La persona explica lo entendido» frente a «La persona firma sin leer».",
          "La persona explica lo entendido. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "Redacta una pregunta abierta de comprobación. ¿Cómo explicaría con sus palabras lo que indica el documento?",
      "feedback": "¿Cómo explicaría con sus palabras lo que indica el documento?",
      "sources": [
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ],
        [
          "BCN · D.S. 466",
          "https://www.bcn.cl/leychile/navegar?idNorma=13613"
        ],
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ]
      ]
    },
    "Sospecha de exposición tóxica": {
      "goal": "Reconocer límites y activar ayuda oportuna. Al finalizar, reconstruye el recorrido de una solicitud.",
      "opening": "Se refiere una exposición accidental a un producto sin etiqueta legible.",
      "sections": [
        [
          "Prioridad",
          "Una sospecha de intoxicación puede requerir evaluación urgente. Se activa el servicio local y se solicita orientación toxicológica; no se improvisan maniobras.",
          "La sospecha de exposición requiere activar el canal de urgencia o toxicología apropiado. La sustancia, cantidad y tiempo pueden ser desconocidos. La búsqueda de datos no debe retrasar la solicitud de ayuda."
        ],
        [
          "Comunicación",
          "El equipo necesita producto, momento, vía y cantidad conocida. Si un dato falta se declara desconocido y no se demora la atención por buscarlo.",
          "Prioriza la activación desde un lugar seguro. Comunica estado observado, ubicación y datos disponibles. Declara lo desconocido y sigue las instrucciones del servicio competente."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Se refiere una exposición accidental a un producto sin etiqueta legible.",
            "Prioriza la activación desde un lugar seguro.",
            "Comunica estado observado, ubicación y datos disponibles.",
            "Declara lo desconocido y sigue las instrucciones del servicio competente."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "En un caso ficticio hay un envase cercano. Solo se conserva su información si es seguro, sin retrasar la llamada de urgencia.",
            "Pregunta: ¿Qué hacer si la cantidad es desconocida?",
            "Respuesta: Comunicar que se desconoce y activar ayuda. Comunicar que se desconoce y activar ayuda. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La sospecha de exposición requiere activar el canal de urgencia o toxicología apropiado. La sustancia, cantidad y tiempo pueden ser desconocidos. La búsqueda de datos no debe retrasar la solicitud de ayuda. Prioriza la activación desde un lugar seguro. Comunica estado observado, ubicación y datos disponibles. Declara lo desconocido y sigue las instrucciones del servicio competente."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La sospecha de exposición requiere activar el canal de urgencia o toxicología apropiado. La sustancia, cantidad y tiempo pueden ser desconocidos. La búsqueda de datos no debe retrasar la solicitud de ayuda."
        ],
        [
          "Resuelve el caso: Se refiere una exposición accidental a un producto sin etiqueta legible.",
          "Prioriza la activación desde un lugar seguro. Comunica estado observado, ubicación y datos disponibles. Declara lo desconocido y sigue las instrucciones del servicio competente."
        ],
        [
          "Justifica la respuesta «Comunicar que se desconoce y activar ayuda» frente a «Esperar síntomas».",
          "Comunicar que se desconoce y activar ayuda. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué evita al comunicar el caso? Inventar cantidad, identidad o diagnóstico, y retrasar la ayuda para completar el registro.",
      "feedback": "Inventar cantidad, identidad o diagnóstico, y retrasar la ayuda para completar el registro.",
      "sources": [
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ],
        [
          "BCN · D.S. 466",
          "https://www.bcn.cl/leychile/navegar?idNorma=13613"
        ],
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ]
      ]
    },
    "Conciliación de medicamentos": {
      "goal": "Comparar listas sin asumir equivalencia. Al finalizar, reconstruye el recorrido de una solicitud.",
      "opening": "Una lista de alta añade una marca que coincide con el principio activo de una lista anterior.",
      "sections": [
        [
          "Fuentes",
          "La lista de uso real puede diferir de la receta o del alta. Registre principio activo, forma, concentración, frecuencia y fuente de cada dato.",
          "Conciliar implica comparar listas de fuentes distintas y aclarar discrepancias. Dos marcas pueden contener el mismo principio activo. La coincidencia no demuestra que ambas se estén usando simultáneamente."
        ],
        [
          "Discrepancias",
          "Una diferencia puede ser intencional o accidental. El profesional responsable debe aclararla antes de modificar el tratamiento.",
          "Registra fuente, fecha y presentación. Pregunta por el estado de uso documentado y solicita revisión profesional. Mantén la discrepancia abierta hasta recibir aclaración autorizada."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una lista de alta añade una marca que coincide con el principio activo de una lista anterior.",
            "Registra fuente, fecha y presentación.",
            "Pregunta por el estado de uso documentado y solicita revisión profesional.",
            "Mantén la discrepancia abierta hasta recibir aclaración autorizada."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Una lista contiene dos marcas del mismo principio activo. Se registra la posible duplicación y se solicita aclaración.",
            "Pregunta: ¿Qué se compara primero?",
            "Respuesta: Principios activos y pautas registradas. Principios activos y pautas registradas. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Conciliar implica comparar listas de fuentes distintas y aclarar discrepancias. Dos marcas pueden contener el mismo principio activo. La coincidencia no demuestra que ambas se estén usando simultáneamente. Registra fuente, fecha y presentación. Pregunta por el estado de uso documentado y solicita revisión profesional. Mantén la discrepancia abierta hasta recibir aclaración autorizada."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Conciliar implica comparar listas de fuentes distintas y aclarar discrepancias. Dos marcas pueden contener el mismo principio activo. La coincidencia no demuestra que ambas se estén usando simultáneamente."
        ],
        [
          "Resuelve el caso: Una lista de alta añade una marca que coincide con el principio activo de una lista anterior.",
          "Registra fuente, fecha y presentación. Pregunta por el estado de uso documentado y solicita revisión profesional. Mantén la discrepancia abierta hasta recibir aclaración autorizada."
        ],
        [
          "Justifica la respuesta «Principios activos y pautas registradas» frente a «Solo marcas».",
          "Principios activos y pautas registradas. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué información separa duplicación posible y confirmada? El estado de uso actual y la aclaración del equipo responsable.",
      "feedback": "El estado de uso actual y la aclaración del equipo responsable.",
      "sources": [
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ],
        [
          "BCN · D.S. 466",
          "https://www.bcn.cl/leychile/navegar?idNorma=13613"
        ],
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ]
      ]
    },
    "Orientación al usuario": {
      "goal": "Comunicar condiciones de uso comprensibles. Al finalizar, reconstruye el recorrido de una solicitud.",
      "opening": "Una persona pregunta cuánto dura un frasco abierto y solo recuerda el nombre de marca.",
      "sections": [
        [
          "Verificación",
          "La orientación incluye identificar el producto, revisar instrucciones autorizadas y explicar conservación según presentación. Evite extrapolar instrucciones entre dispositivos.",
          "La orientación integra identificación de la presentación, información autorizada y condiciones específicas de conservación. Los plazos tras apertura varían. El profesional responsable resuelve dudas clínicas."
        ],
        [
          "Comprensión",
          "Solicite al usuario explicar los puntos principales con sus palabras. Las dudas clínicas se derivan al profesional responsable.",
          "Identifica la presentación y consulta su folleto autorizado. Distingue vencimiento del envase cerrado y condiciones tras apertura. Si falta información específica, deja la respuesta pendiente de verificación."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una persona pregunta cuánto dura un frasco abierto y solo recuerda el nombre de marca.",
            "Identifica la presentación y consulta su folleto autorizado.",
            "Distingue vencimiento del envase cerrado y condiciones tras apertura.",
            "Si falta información específica, deja la respuesta pendiente de verificación."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Una persona confunde el volumen con la cantidad de principio activo. Se revisan las unidades del producto y se comprueba comprensión.",
            "Pregunta: ¿Cómo se comprueba comprensión?",
            "Respuesta: Pidiendo una explicación propia. Pidiendo una explicación propia. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La orientación integra identificación de la presentación, información autorizada y condiciones específicas de conservación. Los plazos tras apertura varían. El profesional responsable resuelve dudas clínicas. Identifica la presentación y consulta su folleto autorizado. Distingue vencimiento del envase cerrado y condiciones tras apertura. Si falta información específica, deja la respuesta pendiente de verificación."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La orientación integra identificación de la presentación, información autorizada y condiciones específicas de conservación. Los plazos tras apertura varían. El profesional responsable resuelve dudas clínicas."
        ],
        [
          "Resuelve el caso: Una persona pregunta cuánto dura un frasco abierto y solo recuerda el nombre de marca.",
          "Identifica la presentación y consulta su folleto autorizado. Distingue vencimiento del envase cerrado y condiciones tras apertura. Si falta información específica, deja la respuesta pendiente de verificación."
        ],
        [
          "Justifica la respuesta «Pidiendo una explicación propia» frente a «Suponiendo que entendió».",
          "Pidiendo una explicación propia. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Puede aplicar un plazo de otra presentación? No sin evidencia específica de la presentación consultada.",
      "feedback": "No sin evidencia específica de la presentación consultada.",
      "sources": [
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ],
        [
          "BCN · D.S. 466",
          "https://www.bcn.cl/leychile/navegar?idNorma=13613"
        ],
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ]
      ]
    }
  },
  "formulario": {
    "Consulta por producto": {
      "goal": "Distinguir principio activo, presentación y autorización. Al finalizar, contrasta la identidad y alcance de una ficha.",
      "opening": "Dos resultados de búsqueda comparten marca y difieren en forma.",
      "sections": [
        [
          "Identificación",
          "El principio activo identifica la sustancia. La forma, concentración y vía delimitan una presentación; la marca por sí sola puede abarcar varias.",
          "Una consulta sanitaria identifica producto, titular, forma y concentración. El registro local permite contrastar la identidad autorizada. Un nombre parecido no establece coincidencia."
        ],
        [
          "Fuente oficial",
          "El registro sanitario y folleto autorizado permiten verificar indicación, condiciones de venta y conservación de una presentación concreta.",
          "Compara número de registro, forma, concentración y titular. Vincula la ficha al producto exacto. Si no hay coincidencia inequívoca, registra la búsqueda pendiente."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Dos resultados de búsqueda comparten marca y difieren en forma.",
            "Compara número de registro, forma, concentración y titular.",
            "Vincula la ficha al producto exacto.",
            "Si no hay coincidencia inequívoca, registra la búsqueda pendiente."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Dos cajas comparten nombre de marca y tienen concentraciones diferentes. Se comprueba el registro de cada una antes de comparar.",
            "Pregunta: ¿Qué identifica la presentación?",
            "Respuesta: Forma, concentración y vía. Forma, concentración y vía. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Una consulta sanitaria identifica producto, titular, forma y concentración. El registro local permite contrastar la identidad autorizada. Un nombre parecido no establece coincidencia. Compara número de registro, forma, concentración y titular. Vincula la ficha al producto exacto. Si no hay coincidencia inequívoca, registra la búsqueda pendiente."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Una consulta sanitaria identifica producto, titular, forma y concentración. El registro local permite contrastar la identidad autorizada. Un nombre parecido no establece coincidencia."
        ],
        [
          "Resuelve el caso: Dos resultados de búsqueda comparten marca y difieren en forma.",
          "Compara número de registro, forma, concentración y titular. Vincula la ficha al producto exacto. Si no hay coincidencia inequívoca, registra la búsqueda pendiente."
        ],
        [
          "Justifica la respuesta «Forma, concentración y vía» frente a «Solo la marca».",
          "Forma, concentración y vía. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué hacer con una coincidencia solo por marca? Continuar la verificación de la presentación y estado en la fuente oficial.",
      "feedback": "Continuar la verificación de la presentación y estado en la fuente oficial.",
      "sources": [
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ]
      ]
    },
    "Lectura crítica de fichas": {
      "goal": "Interpretar advertencias según fuente y fecha. Al finalizar, contrasta la identidad y alcance de una ficha.",
      "opening": "Una ficha comercial omite una advertencia presente en un folleto autorizado.",
      "sections": [
        [
          "Datos",
          "Una ficha reúne indicaciones, contraindicaciones, advertencias e interacciones. Cada apartado tiene un alcance y puede cambiar con nueva evidencia.",
          "Una ficha describe indicaciones, contraindicaciones y advertencias en un ámbito definido. La fecha y procedencia permiten evaluar vigencia. Una alerta resumida puede omitir condiciones importantes."
        ],
        [
          "Contraste",
          "Una referencia extranjera puede describir otra presentación. Para Chile se comprueba el folleto autorizado y se consulta al profesional ante discrepancias.",
          "Identifica las versiones y la presentación. Contrasta la advertencia completa en el documento autorizado. Registra la diferencia y comunica al responsable antes de orientar."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una ficha comercial omite una advertencia presente en un folleto autorizado.",
            "Identifica las versiones y la presentación.",
            "Contrasta la advertencia completa en el documento autorizado.",
            "Registra la diferencia y comunica al responsable antes de orientar."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Una ficha extranjera incluye una indicación ausente del folleto local. No se traslada automáticamente al producto chileno.",
            "Pregunta: ¿Qué se verifica primero?",
            "Respuesta: La información autorizada local del producto. La información autorizada local del producto. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Una ficha describe indicaciones, contraindicaciones y advertencias en un ámbito definido. La fecha y procedencia permiten evaluar vigencia. Una alerta resumida puede omitir condiciones importantes. Identifica las versiones y la presentación. Contrasta la advertencia completa en el documento autorizado. Registra la diferencia y comunica al responsable antes de orientar."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Una ficha describe indicaciones, contraindicaciones y advertencias en un ámbito definido. La fecha y procedencia permiten evaluar vigencia. Una alerta resumida puede omitir condiciones importantes."
        ],
        [
          "Resuelve el caso: Una ficha comercial omite una advertencia presente en un folleto autorizado.",
          "Identifica las versiones y la presentación. Contrasta la advertencia completa en el documento autorizado. Registra la diferencia y comunica al responsable antes de orientar."
        ],
        [
          "Justifica la respuesta «La información autorizada local del producto» frente a «La publicidad».",
          "La información autorizada local del producto. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué campo ayuda a detectar una versión antigua? La fecha o identificación de revisión del documento, contrastada con la fuente oficial.",
      "feedback": "La fecha o identificación de revisión del documento, contrastada con la fuente oficial.",
      "sources": [
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ]
      ]
    },
    "Equivalencia y sustitución": {
      "goal": "Reconocer condiciones de intercambio. Al finalizar, contrasta la identidad y alcance de una ficha.",
      "opening": "Dos envases comparten principio activo y uno tiene liberación modificada.",
      "sections": [
        [
          "Equivalencia",
          "La equivalencia terapéutica requiere criterios aplicables al producto. Compartir principio activo no demuestra automáticamente equivalencia de todas las formas.",
          "Compartir principio activo no demuestra equivalencia de todas las formas. La vía, concentración y liberación influyen en la comparación. El intercambio está sujeto a condiciones regulatorias y profesionales."
        ],
        [
          "Decisión",
          "En Chile el intercambio se rige por condiciones legales y participación del químico farmacéutico. Los biológicos requieren consideración específica.",
          "Compara forma y perfil de liberación. Reconoce que las presentaciones difieren. Remite la duda al químico farmacéutico y contrasta las condiciones autorizadas de intercambio."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Dos envases comparten principio activo y uno tiene liberación modificada.",
            "Compara forma y perfil de liberación.",
            "Reconoce que las presentaciones difieren.",
            "Remite la duda al químico farmacéutico y contrasta las condiciones autorizadas de intercambio."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Dos comprimidos de liberación diferente no se consideran intercambiables solo por contener la misma cantidad.",
            "Pregunta: ¿Qué confirma la condición de bioequivalencia?",
            "Respuesta: El registro y listado vigente del ISP. El registro y listado vigente del ISP. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Compartir principio activo no demuestra equivalencia de todas las formas. La vía, concentración y liberación influyen en la comparación. El intercambio está sujeto a condiciones regulatorias y profesionales. Compara forma y perfil de liberación. Reconoce que las presentaciones difieren. Remite la duda al químico farmacéutico y contrasta las condiciones autorizadas de intercambio."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Compartir principio activo no demuestra equivalencia de todas las formas. La vía, concentración y liberación influyen en la comparación. El intercambio está sujeto a condiciones regulatorias y profesionales."
        ],
        [
          "Resuelve el caso: Dos envases comparten principio activo y uno tiene liberación modificada.",
          "Compara forma y perfil de liberación. Reconoce que las presentaciones difieren. Remite la duda al químico farmacéutico y contrasta las condiciones autorizadas de intercambio."
        ],
        [
          "Justifica la respuesta «El registro y listado vigente del ISP» frente a «El color de la caja».",
          "El registro y listado vigente del ISP. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué demuestra la igualdad de principio activo? Solo identidad del componente declarado; faltan datos para decidir intercambiabilidad.",
      "feedback": "Solo identidad del componente declarado; faltan datos para decidir intercambiabilidad.",
      "sources": [
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ]
      ]
    },
    "Lectura de monografías": {
      "goal": "Localizar información por presentación. Al finalizar, contrasta la identidad y alcance de una ficha.",
      "opening": "Una monografía menciona conservación del envase cerrado y una consulta se refiere a un envase abierto.",
      "sections": [
        [
          "Identificación",
          "Una monografía distingue principio activo, forma, concentración y vía. Las indicaciones y advertencias dependen de la autorización y del producto.",
          "Una monografía organiza información del producto en secciones. La población y formulación delimitan cada afirmación. Las instrucciones de conservación pueden cambiar tras apertura o reconstitución."
        ],
        [
          "Contraste",
          "Si una ficha extranjera difiere del registro chileno, consulte el registro y folleto autorizados en Chile. Registre fecha y presentación consultada.",
          "Identifica la presentación y el estado del envase. Busca la sección específica de uso tras apertura. Si no está disponible, documenta el dato pendiente sin extrapolar."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una monografía menciona conservación del envase cerrado y una consulta se refiere a un envase abierto.",
            "Identifica la presentación y el estado del envase.",
            "Busca la sección específica de uso tras apertura.",
            "Si no está disponible, documenta el dato pendiente sin extrapolar."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Dos productos de igual nombre tienen liberación diferente. Compare forma y vía antes de concluir equivalencia.",
            "Pregunta: ¿Qué fuente orienta la verificación local?",
            "Respuesta: Registro autorizado chileno. Registro autorizado chileno. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Una monografía organiza información del producto en secciones. La población y formulación delimitan cada afirmación. Las instrucciones de conservación pueden cambiar tras apertura o reconstitución. Identifica la presentación y el estado del envase. Busca la sección específica de uso tras apertura. Si no está disponible, documenta el dato pendiente sin extrapolar."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Una monografía organiza información del producto en secciones. La población y formulación delimitan cada afirmación. Las instrucciones de conservación pueden cambiar tras apertura o reconstitución."
        ],
        [
          "Resuelve el caso: Una monografía menciona conservación del envase cerrado y una consulta se refiere a un envase abierto.",
          "Identifica la presentación y el estado del envase. Busca la sección específica de uso tras apertura. Si no está disponible, documenta el dato pendiente sin extrapolar."
        ],
        [
          "Justifica la respuesta «Registro autorizado chileno» frente a «Publicidad extranjera».",
          "Registro autorizado chileno. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué referencia usaría para el plazo tras apertura? El folleto autorizado vigente de esa presentación y las condiciones que allí consten.",
      "feedback": "El folleto autorizado vigente de esa presentación y las condiciones que allí consten.",
      "sources": [
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ]
      ]
    },
    "Clasificación ATC": {
      "goal": "Interpretar niveles de clasificación. Al finalizar, contrasta la identidad y alcance de una ficha.",
      "opening": "Dos productos comparten un nivel amplio del código ATC.",
      "sections": [
        [
          "Estructura",
          "ATC organiza sustancias por órgano o sistema y propiedades terapéuticas, farmacológicas y químicas. Un código pertenece a un nivel definido.",
          "ATC organiza medicamentos por niveles anatómicos, terapéuticos y químicos. Un código facilita agrupación y análisis. La clasificación no establece dosis individual ni equivalencia entre presentaciones."
        ],
        [
          "Límites",
          "Compartir un grupo ATC no prueba equivalencia terapéutica. Una sustancia puede tener códigos diferentes según uso o vía.",
          "Identifica qué nivel coincide. Una coincidencia amplia señala un grupo compartido. Consulta los niveles específicos y las fichas antes de comparar productos."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Dos productos comparten un nivel amplio del código ATC.",
            "Identifica qué nivel coincide.",
            "Una coincidencia amplia señala un grupo compartido.",
            "Consulta los niveles específicos y las fichas antes de comparar productos."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Dos productos comparten un grupo amplio. Se requiere revisar sus principios activos y presentaciones para compararlos.",
            "Pregunta: ¿Un grupo ATC común demuestra intercambiabilidad?",
            "Respuesta: No. No. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "ATC organiza medicamentos por niveles anatómicos, terapéuticos y químicos. Un código facilita agrupación y análisis. La clasificación no establece dosis individual ni equivalencia entre presentaciones. Identifica qué nivel coincide. Una coincidencia amplia señala un grupo compartido. Consulta los niveles específicos y las fichas antes de comparar productos."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "ATC organiza medicamentos por niveles anatómicos, terapéuticos y químicos. Un código facilita agrupación y análisis. La clasificación no establece dosis individual ni equivalencia entre presentaciones."
        ],
        [
          "Resuelve el caso: Dos productos comparten un nivel amplio del código ATC.",
          "Identifica qué nivel coincide. Una coincidencia amplia señala un grupo compartido. Consulta los niveles específicos y las fichas antes de comparar productos."
        ],
        [
          "Justifica la respuesta «No» frente a «Sí siempre».",
          "No. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Un código compartido autoriza sustitución? El código por sí solo no acredita las condiciones de intercambio.",
      "feedback": "El código por sí solo no acredita las condiciones de intercambio.",
      "sources": [
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ]
      ]
    }
  },
  "legislacion": {
    "Jerarquía y ámbito": {
      "goal": "Localizar una disposición aplicable. Al finalizar, ubica la disposición y su ámbito.",
      "opening": "Un manual cita un artículo sin fecha y la versión oficial registra modificaciones.",
      "sections": [
        [
          "Lectura normativa",
          "Una ley establece reglas generales y un reglamento desarrolla materias dentro de su ámbito. La versión y fecha importan al interpretar requisitos.",
          "Una norma se interpreta atendiendo a su rango, ámbito y vigencia. El texto consolidado permite identificar modificaciones. Un procedimiento interno debe ajustarse a las disposiciones aplicables."
        ],
        [
          "Caso",
          "Las categorías de receta tienen normas específicas. No se extiende el plazo de una categoría a todos los medicamentos.",
          "Localiza el artículo en LeyChile. Revisa versión y fecha aplicable al hecho. Documenta la fuente y consulta al responsable cuando la interpretación exceda tu función."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Un manual cita un artículo sin fecha y la versión oficial registra modificaciones.",
            "Localiza el artículo en LeyChile.",
            "Revisa versión y fecha aplicable al hecho.",
            "Documenta la fuente y consulta al responsable cuando la interpretación exceda tu función."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Para una receta controlada se consulta primero su categoría y luego el reglamento aplicable en LeyChile.",
            "Pregunta: ¿Qué fuente permite verificar una norma?",
            "Respuesta: El texto oficial vigente. El texto oficial vigente. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Una norma se interpreta atendiendo a su rango, ámbito y vigencia. El texto consolidado permite identificar modificaciones. Un procedimiento interno debe ajustarse a las disposiciones aplicables. Localiza el artículo en LeyChile. Revisa versión y fecha aplicable al hecho. Documenta la fuente y consulta al responsable cuando la interpretación exceda tu función."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Una norma se interpreta atendiendo a su rango, ámbito y vigencia. El texto consolidado permite identificar modificaciones. Un procedimiento interno debe ajustarse a las disposiciones aplicables."
        ],
        [
          "Resuelve el caso: Un manual cita un artículo sin fecha y la versión oficial registra modificaciones.",
          "Localiza el artículo en LeyChile. Revisa versión y fecha aplicable al hecho. Documenta la fuente y consulta al responsable cuando la interpretación exceda tu función."
        ],
        [
          "Justifica la respuesta «El texto oficial vigente» frente a «Una captura sin fecha».",
          "El texto oficial vigente. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué conserva al citar? Identificador, artículo, versión consultada y fecha de consulta.",
      "feedback": "Identificador, artículo, versión consultada y fecha de consulta.",
      "sources": [
        [
          "BCN · Código Sanitario",
          "https://www.bcn.cl/leychile/navegar?idNorma=5595"
        ],
        [
          "BCN · D.S. 466",
          "https://www.bcn.cl/leychile/navegar?idNorma=13613"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    },
    "Recetas y responsabilidades": {
      "goal": "Reconocer controles del despacho. Al finalizar, ubica la disposición y su ámbito.",
      "opening": "Una receta carece de una unidad de concentración.",
      "sections": [
        [
          "Verificación",
          "El D.S. 466 regula establecimientos y condiciones de expendio. Los D.S. 404 y 405 agregan reglas para sustancias controladas.",
          "La receta vincula una indicación con un profesional habilitado y una persona. La revisión documental identifica campos necesarios según el régimen aplicable. Las dudas se canalizan al responsable."
        ],
        [
          "Responsabilidad",
          "La dirección técnica y las funciones del personal se rigen por normas aplicables. Una duda de autorización se consulta al profesional responsable.",
          "Identifica el campo ambiguo. Contrasta los requisitos vigentes para ese tipo de receta. Solicita aclaración mediante el profesional responsable y conserva el historial."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una receta carece de una unidad de concentración.",
            "Identifica el campo ambiguo.",
            "Contrasta los requisitos vigentes para ese tipo de receta.",
            "Solicita aclaración mediante el profesional responsable y conserva el historial."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Un despacho electrónico exige verificar la vía de autenticación permitida y los requisitos particulares del producto.",
            "Pregunta: ¿Una imagen basta por sí sola?",
            "Respuesta: No, se verifican requisitos y autenticidad. No, se verifican requisitos y autenticidad. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La receta vincula una indicación con un profesional habilitado y una persona. La revisión documental identifica campos necesarios según el régimen aplicable. Las dudas se canalizan al responsable. Identifica el campo ambiguo. Contrasta los requisitos vigentes para ese tipo de receta. Solicita aclaración mediante el profesional responsable y conserva el historial."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La receta vincula una indicación con un profesional habilitado y una persona. La revisión documental identifica campos necesarios según el régimen aplicable. Las dudas se canalizan al responsable."
        ],
        [
          "Resuelve el caso: Una receta carece de una unidad de concentración.",
          "Identifica el campo ambiguo. Contrasta los requisitos vigentes para ese tipo de receta. Solicita aclaración mediante el profesional responsable y conserva el historial."
        ],
        [
          "Justifica la respuesta «No, se verifican requisitos y autenticidad» frente a «Sí, siempre».",
          "No, se verifican requisitos y autenticidad. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Puede completarse por intuición? La aclaración debe proceder del canal autorizado y quedar documentada.",
      "feedback": "La aclaración debe proceder del canal autorizado y quedar documentada.",
      "sources": [
        [
          "BCN · Código Sanitario",
          "https://www.bcn.cl/leychile/navegar?idNorma=5595"
        ],
        [
          "BCN · D.S. 466",
          "https://www.bcn.cl/leychile/navegar?idNorma=13613"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    },
    "Incentivos y acceso": {
      "goal": "Identificar conflictos regulatorios en el contexto chileno. Al finalizar, ubica la disposición y su ámbito.",
      "opening": "Un proveedor ofrece una comisión vinculada a favorecer su línea.",
      "sections": [
        [
          "Artículo 100",
          "El Código Sanitario prohíbe incentivos económicos que induzcan a privilegiar productos en las actividades descritas. La norma debe leerse en su texto vigente.",
          "El artículo 100 del Código Sanitario aborda incentivos económicos que induzcan a privilegiar productos farmacéuticos. El análisis exige leer el texto vigente y los hechos concretos."
        ],
        [
          "Acceso",
          "La intermediación de Cenabast tiene reglas particulares de precio. Su alcance depende de los productos adquiridos por ese mecanismo.",
          "Identifica el beneficio y su vínculo con la preferencia. Contrasta el artículo vigente. Comunica el conflicto al responsable y sigue el procedimiento institucional."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Un proveedor ofrece una comisión vinculada a favorecer su línea.",
            "Identifica el beneficio y su vínculo con la preferencia.",
            "Contrasta el artículo vigente.",
            "Comunica el conflicto al responsable y sigue el procedimiento institucional."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Una comisión personal por privilegiar una marca plantea un conflicto con la prohibición de incentivos económicos.",
            "Pregunta: ¿Qué debe examinarse en ese ejemplo?",
            "Respuesta: El incentivo y su finalidad. El incentivo y su finalidad. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "El artículo 100 del Código Sanitario aborda incentivos económicos que induzcan a privilegiar productos farmacéuticos. El análisis exige leer el texto vigente y los hechos concretos. Identifica el beneficio y su vínculo con la preferencia. Contrasta el artículo vigente. Comunica el conflicto al responsable y sigue el procedimiento institucional."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "El artículo 100 del Código Sanitario aborda incentivos económicos que induzcan a privilegiar productos farmacéuticos. El análisis exige leer el texto vigente y los hechos concretos."
        ],
        [
          "Resuelve el caso: Un proveedor ofrece una comisión vinculada a favorecer su línea.",
          "Identifica el beneficio y su vínculo con la preferencia. Contrasta el artículo vigente. Comunica el conflicto al responsable y sigue el procedimiento institucional."
        ],
        [
          "Justifica la respuesta «El incentivo y su finalidad» frente a «Solo el precio final».",
          "El incentivo y su finalidad. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué hecho resulta relevante? La relación entre el incentivo económico y privilegiar productos.",
      "feedback": "La relación entre el incentivo económico y privilegiar productos.",
      "sources": [
        [
          "BCN · Código Sanitario",
          "https://www.bcn.cl/leychile/navegar?idNorma=5595"
        ],
        [
          "BCN · D.S. 466",
          "https://www.bcn.cl/leychile/navegar?idNorma=13613"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    },
    "Receta y trazabilidad normativa": {
      "goal": "Identificar el ámbito de una disposición. Al finalizar, ubica la disposición y su ámbito.",
      "opening": "Un registro de entrega contiene un lote distinto al envase identificado.",
      "sections": [
        [
          "Vigencia",
          "Antes de aplicar una disposición consulte texto consolidado, fecha y ámbito. Las reglas pueden diferir según tipo de medicamento y establecimiento.",
          "La trazabilidad vincula receta, producto y registro de entrega según las exigencias aplicables. Una rectificación conserva el dato original y la autorización. Los requisitos varían por categoría."
        ],
        [
          "Registro",
          "Documente la norma consultada y la discrepancia. Las decisiones específicas corresponden al profesional y a los procedimientos vigentes.",
          "Contrasta documento, envase y movimiento. Registra la discrepancia sin borrar el original. Solicita corrección autorizada con fecha y motivo."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Un registro de entrega contiene un lote distinto al envase identificado.",
            "Contrasta documento, envase y movimiento.",
            "Registra la discrepancia sin borrar el original.",
            "Solicita corrección autorizada con fecha y motivo."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Un manual cita una versión antigua de un decreto. Se coteja la versión vigente en BCN y se registra la diferencia.",
            "Pregunta: ¿Qué dato resulta esencial?",
            "Respuesta: La vigencia del texto. La vigencia del texto. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La trazabilidad vincula receta, producto y registro de entrega según las exigencias aplicables. Una rectificación conserva el dato original y la autorización. Los requisitos varían por categoría. Contrasta documento, envase y movimiento. Registra la discrepancia sin borrar el original. Solicita corrección autorizada con fecha y motivo."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La trazabilidad vincula receta, producto y registro de entrega según las exigencias aplicables. Una rectificación conserva el dato original y la autorización. Los requisitos varían por categoría."
        ],
        [
          "Resuelve el caso: Un registro de entrega contiene un lote distinto al envase identificado.",
          "Contrasta documento, envase y movimiento. Registra la discrepancia sin borrar el original. Solicita corrección autorizada con fecha y motivo."
        ],
        [
          "Justifica la respuesta «La vigencia del texto» frente a «Solo el año del manual».",
          "La vigencia del texto. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué dato permite reconstruir la corrección? El vínculo entre registro original, evidencia, responsable, fecha y rectificación.",
      "feedback": "El vínculo entre registro original, evidencia, responsable, fecha y rectificación.",
      "sources": [
        [
          "BCN · Código Sanitario",
          "https://www.bcn.cl/leychile/navegar?idNorma=5595"
        ],
        [
          "BCN · D.S. 466",
          "https://www.bcn.cl/leychile/navegar?idNorma=13613"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    },
    "Responsabilidades en farmacia": {
      "goal": "Distinguir funciones y escalamiento. Al finalizar, ubica la disposición y su ámbito.",
      "opening": "Un técnico detecta una duda clínica que excede su función.",
      "sections": [
        [
          "Roles",
          "El trabajo técnico se realiza dentro de las atribuciones y bajo los procedimientos aplicables. La dirección técnica tiene responsabilidades definidas por normativa.",
          "Las funciones dependen de habilitación y organización del establecimiento. La supervisión profesional y las tareas técnicas tienen alcances definidos. Una duda fuera del alcance se escala."
        ],
        [
          "Límites",
          "Una duda sobre una receta o una alerta se comunica al profesional responsable. La trazabilidad conserva quién revisó y qué se resolvió.",
          "Describe la duda y conserva los datos pertinentes. Comunica al químico farmacéutico responsable. Registra la decisión autorizada sin asumir atribuciones adicionales."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Un técnico detecta una duda clínica que excede su función.",
            "Describe la duda y conserva los datos pertinentes.",
            "Comunica al químico farmacéutico responsable.",
            "Registra la decisión autorizada sin asumir atribuciones adicionales."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Una instrucción resulta ambigua. El técnico registra la consulta para que el profesional responsable gestione la aclaración.",
            "Pregunta: ¿Quién debe resolver una duda clínica?",
            "Respuesta: El profesional competente. El profesional competente. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Las funciones dependen de habilitación y organización del establecimiento. La supervisión profesional y las tareas técnicas tienen alcances definidos. Una duda fuera del alcance se escala. Describe la duda y conserva los datos pertinentes. Comunica al químico farmacéutico responsable. Registra la decisión autorizada sin asumir atribuciones adicionales."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Las funciones dependen de habilitación y organización del establecimiento. La supervisión profesional y las tareas técnicas tienen alcances definidos. Una duda fuera del alcance se escala."
        ],
        [
          "Resuelve el caso: Un técnico detecta una duda clínica que excede su función.",
          "Describe la duda y conserva los datos pertinentes. Comunica al químico farmacéutico responsable. Registra la decisión autorizada sin asumir atribuciones adicionales."
        ],
        [
          "Justifica la respuesta «El profesional competente» frente a «Cualquier comprador».",
          "El profesional competente. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué documento consulta para delimitar funciones? La normativa vigente y el procedimiento autorizado del establecimiento.",
      "feedback": "La normativa vigente y el procedimiento autorizado del establecimiento.",
      "sources": [
        [
          "BCN · Código Sanitario",
          "https://www.bcn.cl/leychile/navegar?idNorma=5595"
        ],
        [
          "BCN · D.S. 466",
          "https://www.bcn.cl/leychile/navegar?idNorma=13613"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    }
  },
  "iaas": {
    "Microorganismos y muestras": {
      "goal": "Distinguir contaminación, colonización e infección. Al finalizar, relaciona exposición y barreras de prevención.",
      "opening": "Una muestra tomada sin registro de técnica presenta crecimiento.",
      "sections": [
        [
          "Conceptos",
          "La presencia de un microorganismo no demuestra infección. Colonización y contaminación tienen significados distintos según sitio y obtención.",
          "Contaminación describe presencia introducida durante obtención o manejo. Colonización implica presencia sin enfermedad atribuible. Infección requiere evaluación de la interacción con el huésped y manifestaciones."
        ],
        [
          "Interpretación",
          "El contexto clínico y la calidad de la muestra influyen en la interpretación. Un resultado aislado no decide una intervención.",
          "Revisa procedencia y calidad de muestra. El hallazgo admite distintas explicaciones. La interpretación requiere contexto clínico y evaluación del laboratorio."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una muestra tomada sin registro de técnica presenta crecimiento.",
            "Revisa procedencia y calidad de muestra.",
            "El hallazgo admite distintas explicaciones.",
            "La interpretación requiere contexto clínico y evaluación del laboratorio."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Una muestra mal identificada requiere aclaración antes de atribuir un hallazgo a una persona.",
            "Pregunta: ¿Qué falta para interpretar?",
            "Respuesta: Contexto y calidad de muestra. Contexto y calidad de muestra. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Contaminación describe presencia introducida durante obtención o manejo. Colonización implica presencia sin enfermedad atribuible. Infección requiere evaluación de la interacción con el huésped y manifestaciones. Revisa procedencia y calidad de muestra. El hallazgo admite distintas explicaciones. La interpretación requiere contexto clínico y evaluación del laboratorio."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Contaminación describe presencia introducida durante obtención o manejo. Colonización implica presencia sin enfermedad atribuible. Infección requiere evaluación de la interacción con el huésped y manifestaciones."
        ],
        [
          "Resuelve el caso: Una muestra tomada sin registro de técnica presenta crecimiento.",
          "Revisa procedencia y calidad de muestra. El hallazgo admite distintas explicaciones. La interpretación requiere contexto clínico y evaluación del laboratorio."
        ],
        [
          "Justifica la respuesta «Contexto y calidad de muestra» frente a «Solo el nombre del microbio».",
          "Contexto y calidad de muestra. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué dato falta para atribuir infección? Manifestaciones, origen de la muestra y evaluación clínica pertinente.",
      "feedback": "Manifestaciones, origen de la muestra y evaluación clínica pertinente.",
      "sources": [
        [
          "MINSAL · IAAS",
          "https://www.minsal.cl/infecciones-asociadas-a-la-atencion-en-salud-iaas/"
        ],
        [
          "OpenStax · Anatomy and Physiology 2e",
          "https://openstax.org/books/anatomy-and-physiology-2e/pages/preface"
        ]
      ]
    },
    "Cadena de transmisión": {
      "goal": "Relacionar agente, reservorio, vía y huésped. Al finalizar, relaciona exposición y barreras de prevención.",
      "opening": "Un traslado entre áreas comparte un equipo sin registro de limpieza.",
      "sections": [
        [
          "Conexiones",
          "La transmisión involucra un agente, una fuente o reservorio, una vía y un huésped susceptible. Las medidas buscan interrumpir conexiones.",
          "La cadena conecta agente, reservorio, vía de salida, transmisión, entrada y huésped susceptible. Las medidas reducen oportunidades de transmisión en distintos puntos."
        ],
        [
          "Prevención",
          "La higiene de manos y las precauciones aplicables ayudan a prevenir transmisión. Las indicaciones concretas siguen protocolos vigentes.",
          "Identifica el equipo como posible vehículo. Revisa su uso y el procedimiento de limpieza. Documenta la exposición potencial y comunica al responsable."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Un traslado entre áreas comparte un equipo sin registro de limpieza.",
            "Identifica el equipo como posible vehículo.",
            "Revisa su uso y el procedimiento de limpieza.",
            "Documenta la exposición potencial y comunica al responsable."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Un esquema de contacto muestra manos entre dos superficies. La higiene puede interrumpir esa vía.",
            "Pregunta: ¿Qué representa la higiene en el esquema?",
            "Respuesta: Una barrera a la transmisión. Una barrera a la transmisión. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La cadena conecta agente, reservorio, vía de salida, transmisión, entrada y huésped susceptible. Las medidas reducen oportunidades de transmisión en distintos puntos. Identifica el equipo como posible vehículo. Revisa su uso y el procedimiento de limpieza. Documenta la exposición potencial y comunica al responsable."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La cadena conecta agente, reservorio, vía de salida, transmisión, entrada y huésped susceptible. Las medidas reducen oportunidades de transmisión en distintos puntos."
        ],
        [
          "Resuelve el caso: Un traslado entre áreas comparte un equipo sin registro de limpieza.",
          "Identifica el equipo como posible vehículo. Revisa su uso y el procedimiento de limpieza. Documenta la exposición potencial y comunica al responsable."
        ],
        [
          "Justifica la respuesta «Una barrera a la transmisión» frente a «Un diagnóstico».",
          "Una barrera a la transmisión. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿La observación demuestra transmisión? No; se requiere evidencia adicional sobre exposición y eventos.",
      "feedback": "No; se requiere evidencia adicional sobre exposición y eventos.",
      "sources": [
        [
          "MINSAL · IAAS",
          "https://www.minsal.cl/infecciones-asociadas-a-la-atencion-en-salud-iaas/"
        ],
        [
          "OpenStax · Anatomy and Physiology 2e",
          "https://openstax.org/books/anatomy-and-physiology-2e/pages/preface"
        ]
      ]
    },
    "Asepsia y antisepsia": {
      "goal": "Distinguir el objetivo de cada medida. Al finalizar, relaciona exposición y barreras de prevención.",
      "opening": "Una etiqueta de desinfectante de superficies aparece junto a material para atención.",
      "sections": [
        [
          "Asepsia",
          "La asepsia busca evitar contaminación durante una actividad. Su aplicación depende del procedimiento y de las condiciones autorizadas.",
          "La asepsia reúne medidas para evitar contaminación. La antisepsia utiliza productos apropiados sobre tejidos vivos. La elección depende del procedimiento y del producto autorizado."
        ],
        [
          "Antisepsia",
          "La antisepsia utiliza agentes apropiados en tejidos vivos. Los productos para superficies no son automáticamente adecuados para piel.",
          "Identifica el uso previsto del producto. Comprueba el procedimiento y separa usos incompatibles. Solicita al responsable la selección autorizada."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una etiqueta de desinfectante de superficies aparece junto a material para atención.",
            "Identifica el uso previsto del producto.",
            "Comprueba el procedimiento y separa usos incompatibles.",
            "Solicita al responsable la selección autorizada."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Dos etiquetas indican usos distintos para superficies y piel. Se verifica el uso autorizado antes de elegir.",
            "Pregunta: ¿Qué caracteriza la antisepsia?",
            "Respuesta: Uso apropiado en tejidos vivos. Uso apropiado en tejidos vivos. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La asepsia reúne medidas para evitar contaminación. La antisepsia utiliza productos apropiados sobre tejidos vivos. La elección depende del procedimiento y del producto autorizado. Identifica el uso previsto del producto. Comprueba el procedimiento y separa usos incompatibles. Solicita al responsable la selección autorizada."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La asepsia reúne medidas para evitar contaminación. La antisepsia utiliza productos apropiados sobre tejidos vivos. La elección depende del procedimiento y del producto autorizado."
        ],
        [
          "Resuelve el caso: Una etiqueta de desinfectante de superficies aparece junto a material para atención.",
          "Identifica el uso previsto del producto. Comprueba el procedimiento y separa usos incompatibles. Solicita al responsable la selección autorizada."
        ],
        [
          "Justifica la respuesta «Uso apropiado en tejidos vivos» frente a «Uso indistinto de todo desinfectante».",
          "Uso apropiado en tejidos vivos. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué determina la elección? El tejido o superficie, uso previsto y documentación institucional.",
      "feedback": "El tejido o superficie, uso previsto y documentación institucional.",
      "sources": [
        [
          "MINSAL · IAAS",
          "https://www.minsal.cl/infecciones-asociadas-a-la-atencion-en-salud-iaas/"
        ],
        [
          "OpenStax · Anatomy and Physiology 2e",
          "https://openstax.org/books/anatomy-and-physiology-2e/pages/preface"
        ]
      ]
    },
    "Precauciones estándar": {
      "goal": "Relacionar exposición y barreras. Al finalizar, relaciona exposición y barreras de prevención.",
      "opening": "Una tarea contempla contacto con fluidos y luego con una superficie limpia.",
      "sections": [
        [
          "Evaluación",
          "Las precauciones estándar consideran riesgo de contacto con sangre, fluidos y superficies contaminadas. La selección de barreras depende de la tarea.",
          "Las precauciones estándar se aplican en la atención según la exposición prevista. Incluyen higiene de manos y barreras apropiadas. Los guantes no sustituyen la higiene."
        ],
        [
          "Higiene",
          "La higiene de manos se realiza en los momentos indicados. Los guantes pueden contaminarse durante el retiro y no sustituyen esa higiene.",
          "Evalúa la exposición antes de la tarea. Selecciona barreras según protocolo. Considera higiene de manos y manejo del material al cambiar de actividad."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una tarea contempla contacto con fluidos y luego con una superficie limpia.",
            "Evalúa la exposición antes de la tarea.",
            "Selecciona barreras según protocolo.",
            "Considera higiene de manos y manejo del material al cambiar de actividad."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Tras retirar guantes se realiza higiene según el procedimiento. El retiro puede transferir contaminación a las manos.",
            "Pregunta: ¿Los guantes sustituyen la higiene?",
            "Respuesta: No. No. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Las precauciones estándar se aplican en la atención según la exposición prevista. Incluyen higiene de manos y barreras apropiadas. Los guantes no sustituyen la higiene. Evalúa la exposición antes de la tarea. Selecciona barreras según protocolo. Considera higiene de manos y manejo del material al cambiar de actividad."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Las precauciones estándar se aplican en la atención según la exposición prevista. Incluyen higiene de manos y barreras apropiadas. Los guantes no sustituyen la higiene."
        ],
        [
          "Resuelve el caso: Una tarea contempla contacto con fluidos y luego con una superficie limpia.",
          "Evalúa la exposición antes de la tarea. Selecciona barreras según protocolo. Considera higiene de manos y manejo del material al cambiar de actividad."
        ],
        [
          "Justifica la respuesta «No» frente a «Sí siempre».",
          "No. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Se requiere conocer un diagnóstico para aplicar precauciones estándar? Se aplican en toda atención, según la actividad y el riesgo.",
      "feedback": "Se aplican en toda atención, según la actividad y el riesgo.",
      "sources": [
        [
          "MINSAL · IAAS",
          "https://www.minsal.cl/infecciones-asociadas-a-la-atencion-en-salud-iaas/"
        ],
        [
          "OpenStax · Anatomy and Physiology 2e",
          "https://openstax.org/books/anatomy-and-physiology-2e/pages/preface"
        ]
      ]
    },
    "Limpieza y desinfección": {
      "goal": "Distinguir procesos de control ambiental. Al finalizar, relaciona exposición y barreras de prevención.",
      "opening": "Una superficie conserva residuos visibles antes de una desinfección programada.",
      "sections": [
        [
          "Limpieza",
          "La limpieza retira suciedad y materia orgánica. Su eficacia influye en procesos posteriores de desinfección.",
          "La limpieza elimina suciedad y materia orgánica. La desinfección reduce microorganismos en superficies mediante procesos definidos. La eficacia depende de condiciones de uso y compatibilidad."
        ],
        [
          "Desinfección",
          "El producto, concentración y tiempo de contacto dependen del uso autorizado y del procedimiento. No todos los desinfectantes son adecuados para todos los materiales.",
          "Reconoce la suciedad. Consulta el procedimiento de limpieza y desinfección compatible. Registra producto, condiciones y responsable según protocolo."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una superficie conserva residuos visibles antes de una desinfección programada.",
            "Reconoce la suciedad.",
            "Consulta el procedimiento de limpieza y desinfección compatible.",
            "Registra producto, condiciones y responsable según protocolo."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Una superficie con materia orgánica requiere limpieza según protocolo antes de la desinfección indicada.",
            "Pregunta: ¿Qué puede interferir con la desinfección?",
            "Respuesta: La materia orgánica. La materia orgánica. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La limpieza elimina suciedad y materia orgánica. La desinfección reduce microorganismos en superficies mediante procesos definidos. La eficacia depende de condiciones de uso y compatibilidad. Reconoce la suciedad. Consulta el procedimiento de limpieza y desinfección compatible. Registra producto, condiciones y responsable según protocolo."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La limpieza elimina suciedad y materia orgánica. La desinfección reduce microorganismos en superficies mediante procesos definidos. La eficacia depende de condiciones de uso y compatibilidad."
        ],
        [
          "Resuelve el caso: Una superficie conserva residuos visibles antes de una desinfección programada.",
          "Reconoce la suciedad. Consulta el procedimiento de limpieza y desinfección compatible. Registra producto, condiciones y responsable según protocolo."
        ],
        [
          "Justifica la respuesta «La materia orgánica» frente a «El registro de fecha».",
          "La materia orgánica. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué dato impide improvisar el procedimiento? La compatibilidad y condiciones autorizadas del producto y superficie.",
      "feedback": "La compatibilidad y condiciones autorizadas del producto y superficie.",
      "sources": [
        [
          "MINSAL · IAAS",
          "https://www.minsal.cl/infecciones-asociadas-a-la-atencion-en-salud-iaas/"
        ],
        [
          "OpenStax · Anatomy and Physiology 2e",
          "https://openstax.org/books/anatomy-and-physiology-2e/pages/preface"
        ]
      ]
    }
  },
  "auxilios": {
    "Seguridad y activación": {
      "goal": "Reconocer la prioridad de solicitar ayuda. Al finalizar, prioriza seguridad y activación de ayuda.",
      "opening": "Hay un derrame desconocido cerca de una persona caída.",
      "sections": [
        [
          "Escena",
          "Antes de acercarse se identifican peligros para quien ayuda y la persona afectada. Si la escena es insegura se solicita ayuda especializada.",
          "La seguridad de la escena condiciona el acercamiento. Una emergencia requiere activar el sistema local y seguir las instrucciones del personal de respuesta. El curso requiere práctica supervisada para maniobras."
        ],
        [
          "Activación",
          "En una emergencia se contacta al sistema local y se siguen sus instrucciones. La ubicación precisa y lo observado son datos útiles.",
          "Mantén distancia de la zona peligrosa. Comunica ubicación y hechos al servicio de emergencia. Sigue las instrucciones del operador desde un lugar seguro."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Hay un derrame desconocido cerca de una persona caída.",
            "Mantén distancia de la zona peligrosa.",
            "Comunica ubicación y hechos al servicio de emergencia.",
            "Sigue las instrucciones del operador desde un lugar seguro."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Una escena tiene un derrame desconocido. Se evita entrar y se informa la ubicación al servicio de emergencia.",
            "Pregunta: ¿Qué se hace ante una escena insegura?",
            "Respuesta: Solicitar ayuda especializada. Solicitar ayuda especializada. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La seguridad de la escena condiciona el acercamiento. Una emergencia requiere activar el sistema local y seguir las instrucciones del personal de respuesta. El curso requiere práctica supervisada para maniobras. Mantén distancia de la zona peligrosa. Comunica ubicación y hechos al servicio de emergencia. Sigue las instrucciones del operador desde un lugar seguro."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La seguridad de la escena condiciona el acercamiento. Una emergencia requiere activar el sistema local y seguir las instrucciones del personal de respuesta. El curso requiere práctica supervisada para maniobras."
        ],
        [
          "Resuelve el caso: Hay un derrame desconocido cerca de una persona caída.",
          "Mantén distancia de la zona peligrosa. Comunica ubicación y hechos al servicio de emergencia. Sigue las instrucciones del operador desde un lugar seguro."
        ],
        [
          "Justifica la respuesta «Solicitar ayuda especializada» frente a «Entrar sin evaluar».",
          "Solicitar ayuda especializada. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué dato no debe retrasar la llamada? La identidad exacta del producto si aún se desconoce.",
      "feedback": "La identidad exacta del producto si aún se desconoce.",
      "sources": [
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ],
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ]
      ]
    },
    "Entrega de información": {
      "goal": "Comunicar hechos y cambios observados. Al finalizar, prioriza seguridad y activación de ayuda.",
      "opening": "Una persona es hallada a las 10:10 y se desconoce cuándo comenzó el episodio.",
      "sections": [
        [
          "Cronología",
          "La comunicación incluye qué ocurrió, cuándo y qué cambios se observaron. Se señala lo desconocido sin inventar diagnósticos.",
          "Un traspaso comunica situación, antecedentes pertinentes, observaciones y acciones realizadas. El orden facilita continuidad. Los datos desconocidos se identifican como tales."
        ],
        [
          "Continuidad",
          "Al llegar el equipo se entrega información pertinente y se siguen sus instrucciones. Las maniobras requieren formación y práctica apropiadas.",
          "Distingue hora de hallazgo y comienzo desconocido. Describe cambios observados. Entrega estos datos al equipo autorizado."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una persona es hallada a las 10:10 y se desconoce cuándo comenzó el episodio.",
            "Distingue hora de hallazgo y comienzo desconocido.",
            "Describe cambios observados.",
            "Entrega estos datos al equipo autorizado."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "En un caso ficticio se informa hora aproximada y cambio de respuesta sin atribuir una causa.",
            "Pregunta: ¿Qué corresponde comunicar?",
            "Respuesta: Hechos y tiempo observados. Hechos y tiempo observados. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Un traspaso comunica situación, antecedentes pertinentes, observaciones y acciones realizadas. El orden facilita continuidad. Los datos desconocidos se identifican como tales. Distingue hora de hallazgo y comienzo desconocido. Describe cambios observados. Entrega estos datos al equipo autorizado."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Un traspaso comunica situación, antecedentes pertinentes, observaciones y acciones realizadas. El orden facilita continuidad. Los datos desconocidos se identifican como tales."
        ],
        [
          "Resuelve el caso: Una persona es hallada a las 10:10 y se desconoce cuándo comenzó el episodio.",
          "Distingue hora de hallazgo y comienzo desconocido. Describe cambios observados. Entrega estos datos al equipo autorizado."
        ],
        [
          "Justifica la respuesta «Hechos y tiempo observados» frente a «Un diagnóstico supuesto».",
          "Hechos y tiempo observados. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué error introduce asignar 10:10 al inicio? Confunde una observación confirmada con una hora que no se conoce.",
      "feedback": "Confunde una observación confirmada con una hora que no se conoce.",
      "sources": [
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ],
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ]
      ]
    },
    "Reconocimiento de urgencia": {
      "goal": "Comunicar signos de alarma de forma factual. Al finalizar, prioriza seguridad y activación de ayuda.",
      "opening": "Una persona deja de responder durante una actividad simulada.",
      "sections": [
        [
          "Seguridad",
          "Antes de acercarse evalúe peligros de la escena. Ante una emergencia active el sistema local y siga las instrucciones del personal de respuesta.",
          "La pérdida de respuesta y otros signos de alarma requieren ayuda urgente. La actuación depende de la escena y de las instrucciones del sistema de emergencia. El diagnóstico corresponde al equipo clínico."
        ],
        [
          "Entrega",
          "Comunique estado observado, evolución y hora de inicio cuando se conozca. Evite atribuir diagnósticos que no han sido establecidos.",
          "Evalúa la seguridad de acercamiento. Activa ayuda urgente y comunica el estado observado. Sigue las instrucciones del operador y el entrenamiento vigente."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una persona deja de responder durante una actividad simulada.",
            "Evalúa la seguridad de acercamiento.",
            "Activa ayuda urgente y comunica el estado observado.",
            "Sigue las instrucciones del operador y el entrenamiento vigente."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Una persona deja de responder. Se solicita ayuda urgente desde una posición segura y se siguen las instrucciones del operador.",
            "Pregunta: ¿Qué información se comunica?",
            "Respuesta: Estado y cronología observados. Estado y cronología observados. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La pérdida de respuesta y otros signos de alarma requieren ayuda urgente. La actuación depende de la escena y de las instrucciones del sistema de emergencia. El diagnóstico corresponde al equipo clínico. Evalúa la seguridad de acercamiento. Activa ayuda urgente y comunica el estado observado. Sigue las instrucciones del operador y el entrenamiento vigente."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La pérdida de respuesta y otros signos de alarma requieren ayuda urgente. La actuación depende de la escena y de las instrucciones del sistema de emergencia. El diagnóstico corresponde al equipo clínico."
        ],
        [
          "Resuelve el caso: Una persona deja de responder durante una actividad simulada.",
          "Evalúa la seguridad de acercamiento. Activa ayuda urgente y comunica el estado observado. Sigue las instrucciones del operador y el entrenamiento vigente."
        ],
        [
          "Justifica la respuesta «Estado y cronología observados» frente a «Un diagnóstico supuesto».",
          "Estado y cronología observados. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Puede esperar a conocer antecedentes completos? La activación urgente no debe retrasarse para reunirlos.",
      "feedback": "La activación urgente no debe retrasarse para reunirlos.",
      "sources": [
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ],
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ]
      ]
    },
    "Traspaso y confirmación de información": {
      "goal": "Estructurar un traspaso breve. Al finalizar, prioriza seguridad y activación de ayuda.",
      "opening": "El receptor repite una hora distinta de la comunicada.",
      "sections": [
        [
          "Secuencia",
          "Describa situación actual, antecedentes pertinentes, observaciones y acciones realizadas. Diferencie lo conocido de lo desconocido.",
          "La comunicación de circuito cerrado permite comprobar que el receptor entendió el mensaje. Un traspaso conserva hechos, tiempos y acciones. La privacidad limita la información compartida."
        ],
        [
          "Confirmación",
          "La repetición de datos críticos ayuda a detectar errores. Comparta información solo con el equipo autorizado.",
          "Corrige la hora usando el registro disponible. Solicita nueva confirmación. Declara si la hora es aproximada."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "El receptor repite una hora distinta de la comunicada.",
            "Corrige la hora usando el registro disponible.",
            "Solicita nueva confirmación.",
            "Declara si la hora es aproximada."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "En un caso ficticio se desconoce la hora exacta de inicio. Se comunica esa incertidumbre junto con la hora de hallazgo.",
            "Pregunta: ¿Qué se hace con un dato desconocido?",
            "Respuesta: Se declara como desconocido. Se declara como desconocido. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La comunicación de circuito cerrado permite comprobar que el receptor entendió el mensaje. Un traspaso conserva hechos, tiempos y acciones. La privacidad limita la información compartida. Corrige la hora usando el registro disponible. Solicita nueva confirmación. Declara si la hora es aproximada."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La comunicación de circuito cerrado permite comprobar que el receptor entendió el mensaje. Un traspaso conserva hechos, tiempos y acciones. La privacidad limita la información compartida."
        ],
        [
          "Resuelve el caso: El receptor repite una hora distinta de la comunicada.",
          "Corrige la hora usando el registro disponible. Solicita nueva confirmación. Declara si la hora es aproximada."
        ],
        [
          "Justifica la respuesta «Se declara como desconocido» frente a «Se inventa una hora».",
          "Se declara como desconocido. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué aporta repetir el dato? Permite detectar una discrepancia antes de continuar.",
      "feedback": "Permite detectar una discrepancia antes de continuar.",
      "sources": [
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ],
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ]
      ]
    }
  },
  "calidad": {
    "Barreras de seguridad": {
      "goal": "Distinguir error, incidente y daño. Al finalizar, analiza un proceso y sus barreras.",
      "opening": "Se detecta una identidad discordante antes de entregar un producto.",
      "sections": [
        [
          "Conceptos",
          "Un error de medicación puede ocurrir durante selección, preparación o entrega. Un incidente puede detectarse antes de alcanzar al usuario.",
          "Una barrera es una medida que reduce la probabilidad de error o daño. Un incidente puede detectarse antes de causar daño. El análisis distingue lo ocurrido y las barreras que funcionaron."
        ],
        [
          "Barreras",
          "Las verificaciones independientes y la identificación clara reducen oportunidades de error. Su eficacia depende de cómo se aplican en el proceso.",
          "Describe la discrepancia y el momento de detección. Identifica la verificación que interrumpió el proceso. Registra el incidente según procedimiento."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Se detecta una identidad discordante antes de entregar un producto.",
            "Describe la discrepancia y el momento de detección.",
            "Identifica la verificación que interrumpió el proceso.",
            "Registra el incidente según procedimiento."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Se detecta una concentración equivocada antes de entregar. Registre la discrepancia y la barrera que la detectó.",
            "Pregunta: ¿Hay daño confirmado en el ejemplo?",
            "Respuesta: No se informa daño confirmado. No se informa daño confirmado. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Una barrera es una medida que reduce la probabilidad de error o daño. Un incidente puede detectarse antes de causar daño. El análisis distingue lo ocurrido y las barreras que funcionaron. Describe la discrepancia y el momento de detección. Identifica la verificación que interrumpió el proceso. Registra el incidente según procedimiento."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Una barrera es una medida que reduce la probabilidad de error o daño. Un incidente puede detectarse antes de causar daño. El análisis distingue lo ocurrido y las barreras que funcionaron."
        ],
        [
          "Resuelve el caso: Se detecta una identidad discordante antes de entregar un producto.",
          "Describe la discrepancia y el momento de detección. Identifica la verificación que interrumpió el proceso. Registra el incidente según procedimiento."
        ],
        [
          "Justifica la respuesta «No se informa daño confirmado» frente a «Sí necesariamente».",
          "No se informa daño confirmado. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué evidencia aporta el caso? Una discrepancia detectada antes de entrega; el daño no se presume.",
      "feedback": "Una discrepancia detectada antes de entrega; el daño no se presume.",
      "sources": [
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ],
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    },
    "Nombres y envases similares": {
      "goal": "Reconocer riesgo LASA. Al finalizar, analiza un proceso y sus barreras.",
      "opening": "Dos cajas similares se ubican juntas y difieren en concentración.",
      "sections": [
        [
          "Identificación",
          "Nombres o envases parecidos pueden favorecer confusión. Compare principio activo, concentración, forma y vía en cada etapa.",
          "Los nombres y envases similares pueden favorecer confusión. La identificación exige contrastar datos relevantes del producto. La organización y las comprobaciones pueden actuar como barreras."
        ],
        [
          "Organización",
          "La separación física y las alertas específicas apoyan la identificación. Revise su eficacia mediante incidentes y observación del trabajo.",
          "Compara principio activo, forma y concentración. Identifica el riesgo de selección. Comunica al responsable para revisar ubicación y controles."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Dos cajas similares se ubican juntas y difieren en concentración.",
            "Compara principio activo, forma y concentración.",
            "Identifica el riesgo de selección.",
            "Comunica al responsable para revisar ubicación y controles."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Dos cajas parecidas indican concentraciones distintas. Lea el rótulo completo y coteje la orden.",
            "Pregunta: ¿Qué dato se coteja?",
            "Respuesta: La presentación completa. La presentación completa. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Los nombres y envases similares pueden favorecer confusión. La identificación exige contrastar datos relevantes del producto. La organización y las comprobaciones pueden actuar como barreras. Compara principio activo, forma y concentración. Identifica el riesgo de selección. Comunica al responsable para revisar ubicación y controles."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Los nombres y envases similares pueden favorecer confusión. La identificación exige contrastar datos relevantes del producto. La organización y las comprobaciones pueden actuar como barreras."
        ],
        [
          "Resuelve el caso: Dos cajas similares se ubican juntas y difieren en concentración.",
          "Compara principio activo, forma y concentración. Identifica el riesgo de selección. Comunica al responsable para revisar ubicación y controles."
        ],
        [
          "Justifica la respuesta «La presentación completa» frente a «Solo el color».",
          "La presentación completa. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué dato distingue las presentaciones? La concentración documentada, junto con identidad y forma.",
      "feedback": "La concentración documentada, junto con identidad y forma.",
      "sources": [
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ],
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    },
    "Análisis de incidentes": {
      "goal": "Proponer mejoras verificables. Al finalizar, analiza un proceso y sus barreras.",
      "opening": "En 50 entregas se registran cinco discrepancias de identificación.",
      "sections": [
        [
          "Cronología",
          "Reconstruya hechos, condiciones y barreras presentes. Evite atribuir causas sin evidencia o divulgar datos innecesarios.",
          "El análisis reconstruye la secuencia y factores contribuyentes. Una acción de mejora se vincula a una causa plausible. Un indicador necesita numerador, denominador y periodo."
        ],
        [
          "Mejora",
          "Defina una intervención y un indicador con denominador. Revise si el cambio reduce discrepancias y si introduce nuevos problemas.",
          "Calcula 5/50 × 100 = 10 % para ese periodo. Revisa cómo se detectaron y si el registro fue completo. Propón verificar el mismo indicador tras una intervención."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "En 50 entregas se registran cinco discrepancias de identificación.",
            "Calcula 5/50 × 100 = 10 % para ese periodo.",
            "Revisa cómo se detectaron y si el registro fue completo.",
            "Propón verificar el mismo indicador tras una intervención."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Hay 4 incidentes en 200 entregas y luego 3 en 100. Las tasas son 2 % y 3 %; el conteo menor acompaña una tasa mayor.",
            "Pregunta: ¿Qué período tiene mayor tasa?",
            "Respuesta: El segundo. El segundo. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "El análisis reconstruye la secuencia y factores contribuyentes. Una acción de mejora se vincula a una causa plausible. Un indicador necesita numerador, denominador y periodo. Calcula 5/50 × 100 = 10 % para ese periodo. Revisa cómo se detectaron y si el registro fue completo. Propón verificar el mismo indicador tras una intervención."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "El análisis reconstruye la secuencia y factores contribuyentes. Una acción de mejora se vincula a una causa plausible. Un indicador necesita numerador, denominador y periodo."
        ],
        [
          "Resuelve el caso: En 50 entregas se registran cinco discrepancias de identificación.",
          "Calcula 5/50 × 100 = 10 % para ese periodo. Revisa cómo se detectaron y si el registro fue completo. Propón verificar el mismo indicador tras una intervención."
        ],
        [
          "Justifica la respuesta «El segundo» frente a «El primero».",
          "El segundo. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué limita comparar con otro turno? Diferencias de volumen, registro y complejidad pueden afectar la comparación.",
      "feedback": "Diferencias de volumen, registro y complejidad pueden afectar la comparación.",
      "sources": [
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ],
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    }
  },
  "logistica": {
    "Recepción y trazabilidad": {
      "goal": "Conciliar entrega y registro de lotes. Al finalizar, reconstruye movimientos y condiciones del inventario.",
      "opening": "Un pedido indica 20 cajas y llegan 19 con dos lotes.",
      "sections": [
        [
          "Entrada",
          "La recepción contrasta pedido, documentación, cantidad, lote, vencimiento e integridad. Una discrepancia se documenta y separa según procedimiento.",
          "La recepción contrasta pedido, documento de entrega y estado físico. Lote y vencimiento permiten localizar unidades. Las discrepancias deben conservar evidencia y resolución."
        ],
        [
          "Trazabilidad",
          "Cada movimiento conserva origen y destino. Ante un retiro, el registro permite localizar unidades concretas.",
          "Cuenta unidades por lote. Compara el total con el pedido. Registra faltante de una caja y comunica la diferencia al responsable."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Un pedido indica 20 cajas y llegan 19 con dos lotes.",
            "Cuenta unidades por lote.",
            "Compara el total con el pedido.",
            "Registra faltante de una caja y comunica la diferencia al responsable."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Llegan 20 unidades y el documento dice 24. Se registra la diferencia de 4 y se consulta antes de cerrar la recepción.",
            "Pregunta: ¿Qué diferencia se registra?",
            "Respuesta: 4 unidades. 4 unidades. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La recepción contrasta pedido, documento de entrega y estado físico. Lote y vencimiento permiten localizar unidades. Las discrepancias deben conservar evidencia y resolución. Cuenta unidades por lote. Compara el total con el pedido. Registra faltante de una caja y comunica la diferencia al responsable."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La recepción contrasta pedido, documento de entrega y estado físico. Lote y vencimiento permiten localizar unidades. Las discrepancias deben conservar evidencia y resolución."
        ],
        [
          "Resuelve el caso: Un pedido indica 20 cajas y llegan 19 con dos lotes.",
          "Cuenta unidades por lote. Compara el total con el pedido. Registra faltante de una caja y comunica la diferencia al responsable."
        ],
        [
          "Justifica la respuesta «4 unidades» frente a «44 unidades».",
          "4 unidades. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Por qué separar lotes? Permite rastrear movimientos y alertas por partida.",
      "feedback": "Permite rastrear movimientos y alertas por partida.",
      "sources": [
        [
          "OMS · Almacenamiento y distribución",
          "https://www.who.int/publications/m/item/trs-1025-annex-7/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    },
    "Rotación de inventario": {
      "goal": "Aplicar FEFO con condiciones de calidad. Al finalizar, reconstruye movimientos y condiciones del inventario.",
      "opening": "El lote A vence en marzo y B en junio; A está retenido.",
      "sections": [
        [
          "FEFO",
          "La salida prioriza vencimiento más próximo entre unidades aptas. FIFO prioriza fecha de entrada y puede dar otro orden.",
          "FEFO prioriza el vencimiento más cercano entre unidades aptas. El estado de calidad condiciona disponibilidad. La recepción anterior puede corresponder a un vencimiento posterior."
        ],
        [
          "Excepciones",
          "Un lote retenido por calidad no se libera por vencer antes. La condición del producto y los procedimientos prevalecen en la selección.",
          "Identifica el vencimiento de ambos. Excluye A de disponibilidad mientras siga retenido. Verifica aptitud de B según procedimiento."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "El lote A vence en marzo y B en junio; A está retenido.",
            "Identifica el vencimiento de ambos.",
            "Excluye A de disponibilidad mientras siga retenido.",
            "Verifica aptitud de B según procedimiento."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "A vence en marzo y B en junio. Si ambos están aptos, FEFO prioriza A; si A está retenido se evalúa su estado.",
            "Pregunta: ¿Qué lote apto sale primero?",
            "Respuesta: A, si ambos están aptos. A, si ambos están aptos. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "FEFO prioriza el vencimiento más cercano entre unidades aptas. El estado de calidad condiciona disponibilidad. La recepción anterior puede corresponder a un vencimiento posterior. Identifica el vencimiento de ambos. Excluye A de disponibilidad mientras siga retenido. Verifica aptitud de B según procedimiento."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "FEFO prioriza el vencimiento más cercano entre unidades aptas. El estado de calidad condiciona disponibilidad. La recepción anterior puede corresponder a un vencimiento posterior."
        ],
        [
          "Resuelve el caso: El lote A vence en marzo y B en junio; A está retenido.",
          "Identifica el vencimiento de ambos. Excluye A de disponibilidad mientras siga retenido. Verifica aptitud de B según procedimiento."
        ],
        [
          "Justifica la respuesta «A, si ambos están aptos» frente a «B siempre».",
          "A, si ambos están aptos. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué cambia si se libera A de forma autorizada? Su vencimiento puede darle prioridad si sigue apto.",
      "feedback": "Su vencimiento puede darle prioridad si sigue apto.",
      "sources": [
        [
          "OMS · Almacenamiento y distribución",
          "https://www.who.int/publications/m/item/trs-1025-annex-7/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    },
    "Abastecimiento": {
      "goal": "Calcular una estimación de reposición. Al finalizar, reconstruye movimientos y condiciones del inventario.",
      "opening": "Una unidad consume 10 cajas por día y el proveedor tarda 3 días.",
      "sections": [
        [
          "Demanda",
          "El consumo medio por período ayuda a estimar necesidades. Variabilidad, plazo de entrega y vencimiento afectan el nivel de reserva.",
          "La demanda durante el plazo de entrega orienta el abastecimiento. Un stock de seguridad cubre variabilidad según política. El modelo depende de datos de consumo y tiempos confiables."
        ],
        [
          "Punto de pedido",
          "Un modelo sencillo suma consumo esperado durante entrega y reserva definida. Es una estimación que debe actualizarse con datos reales.",
          "Estima 10 × 3 = 30 cajas durante el plazo. Revisa variabilidad y existencias aptas. La reserva requiere una política documentada."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una unidad consume 10 cajas por día y el proveedor tarda 3 días.",
            "Estima 10 × 3 = 30 cajas durante el plazo.",
            "Revisa variabilidad y existencias aptas.",
            "La reserva requiere una política documentada."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Con 6 unidades/día, 5 días de entrega y reserva de 10, el punto estimado es 6 × 5 + 10 = 40 unidades.",
            "Pregunta: Con 4 por día, 3 días y reserva 5, ¿cuál es el punto?",
            "Respuesta: 17 unidades. 17 unidades. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La demanda durante el plazo de entrega orienta el abastecimiento. Un stock de seguridad cubre variabilidad según política. El modelo depende de datos de consumo y tiempos confiables. Estima 10 × 3 = 30 cajas durante el plazo. Revisa variabilidad y existencias aptas. La reserva requiere una política documentada."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La demanda durante el plazo de entrega orienta el abastecimiento. Un stock de seguridad cubre variabilidad según política. El modelo depende de datos de consumo y tiempos confiables."
        ],
        [
          "Resuelve el caso: Una unidad consume 10 cajas por día y el proveedor tarda 3 días.",
          "Estima 10 × 3 = 30 cajas durante el plazo. Revisa variabilidad y existencias aptas. La reserva requiere una política documentada."
        ],
        [
          "Justifica la respuesta «17 unidades» frente a «12 unidades».",
          "17 unidades. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué ocurre si cambia el plazo? Recalcula la demanda durante el nuevo plazo y revisa incertidumbre.",
      "feedback": "Recalcula la demanda durante el nuevo plazo y revisa incertidumbre.",
      "sources": [
        [
          "OMS · Almacenamiento y distribución",
          "https://www.who.int/publications/m/item/trs-1025-annex-7/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    },
    "Punto de reposición": {
      "goal": "Calcular una alerta de inventario. Al finalizar, reconstruye movimientos y condiciones del inventario.",
      "opening": "El consumo es 6 unidades/día, plazo 4 días y reserva 9 unidades.",
      "sections": [
        [
          "Modelo",
          "Un punto de reposición simple suma demanda durante el plazo de entrega y stock de seguridad. La demanda y el plazo pueden variar.",
          "Un punto de reposición simple suma demanda durante el plazo y reserva. Las unidades deben ser comparables. La alerta requiere verificar existencias disponibles y pedidos en curso."
        ],
        [
          "Control",
          "Revise unidades, período y existencias disponibles. Los productos retenidos no deben contarse como disponibles para despacho.",
          "Calcula 6 × 4 = 24. Suma 9 y obtiene 33 unidades. Contrasta stock apto y movimientos pendientes antes de emitir una solicitud."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "El consumo es 6 unidades/día, plazo 4 días y reserva 9 unidades.",
            "Calcula 6 × 4 = 24.",
            "Suma 9 y obtiene 33 unidades.",
            "Contrasta stock apto y movimientos pendientes antes de emitir una solicitud."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Con consumo de 7 unidades/día, entrega de 4 días y reserva de 8, el punto estimado es 7 × 4 + 8 = 36 unidades.",
            "Pregunta: ¿Cuál es el punto del ejemplo?",
            "Respuesta: 36 unidades. 36 unidades. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Un punto de reposición simple suma demanda durante el plazo y reserva. Las unidades deben ser comparables. La alerta requiere verificar existencias disponibles y pedidos en curso. Calcula 6 × 4 = 24. Suma 9 y obtiene 33 unidades. Contrasta stock apto y movimientos pendientes antes de emitir una solicitud."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Un punto de reposición simple suma demanda durante el plazo y reserva. Las unidades deben ser comparables. La alerta requiere verificar existencias disponibles y pedidos en curso."
        ],
        [
          "Resuelve el caso: El consumo es 6 unidades/día, plazo 4 días y reserva 9 unidades.",
          "Calcula 6 × 4 = 24. Suma 9 y obtiene 33 unidades. Contrasta stock apto y movimientos pendientes antes de emitir una solicitud."
        ],
        [
          "Justifica la respuesta «36 unidades» frente a «19 unidades».",
          "36 unidades. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué pasa si una reserva está retenida? Las unidades retenidas no deben contarse como aptas para despacho.",
      "feedback": "Las unidades retenidas no deben contarse como aptas para despacho.",
      "sources": [
        [
          "OMS · Almacenamiento y distribución",
          "https://www.who.int/publications/m/item/trs-1025-annex-7/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    },
    "Excursiones de temperatura": {
      "goal": "Documentar una desviación térmica. Al finalizar, reconstruye movimientos y condiciones del inventario.",
      "opening": "Un sensor vuelve al rango después de una alarma.",
      "sections": [
        [
          "Registro",
          "Identifique producto, lote, rango autorizado, duración y temperatura observada. Revise calibración y continuidad del registro.",
          "Una excursión es una desviación de las condiciones especificadas. Su evaluación considera producto, lote, duración y registro. El retorno al rango no demuestra estabilidad del producto."
        ],
        [
          "Evaluación",
          "Separe unidades afectadas según procedimiento. La evaluación considera información específica de estabilidad y decisión autorizada.",
          "Identifica intervalo y productos afectados. Segrega según procedimiento y conserva la serie del sensor. Solicita evaluación documentada al responsable autorizado."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Un sensor vuelve al rango después de una alarma.",
            "Identifica intervalo y productos afectados.",
            "Segrega según procedimiento y conserva la serie del sensor.",
            "Solicita evaluación documentada al responsable autorizado."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "El sensor vuelve a rango después de una alarma. La recuperación de temperatura actual no prueba calidad del lote.",
            "Pregunta: ¿Qué demuestra el retorno al rango?",
            "Respuesta: La temperatura actual. La temperatura actual. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Una excursión es una desviación de las condiciones especificadas. Su evaluación considera producto, lote, duración y registro. El retorno al rango no demuestra estabilidad del producto. Identifica intervalo y productos afectados. Segrega según procedimiento y conserva la serie del sensor. Solicita evaluación documentada al responsable autorizado."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Una excursión es una desviación de las condiciones especificadas. Su evaluación considera producto, lote, duración y registro. El retorno al rango no demuestra estabilidad del producto."
        ],
        [
          "Resuelve el caso: Un sensor vuelve al rango después de una alarma.",
          "Identifica intervalo y productos afectados. Segrega según procedimiento y conserva la serie del sensor. Solicita evaluación documentada al responsable autorizado."
        ],
        [
          "Justifica la respuesta «La temperatura actual» frente a «La estabilidad completa».",
          "La temperatura actual. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué falta para liberar un lote? Una evaluación específica y decisión autorizada conforme a evidencia de estabilidad.",
      "feedback": "Una evaluación específica y decisión autorizada conforme a evidencia de estabilidad.",
      "sources": [
        [
          "OMS · Almacenamiento y distribución",
          "https://www.who.int/publications/m/item/trs-1025-annex-7/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    }
  },
  "magistral": {
    "Prescripción y documentación": {
      "goal": "Distinguir preparación magistral y producto industrial. Al finalizar, relaciona fórmula, registro y control.",
      "opening": "Una solicitud ficticia carece de identificación suficiente de la fórmula.",
      "sections": [
        [
          "Ámbito",
          "Un preparado magistral responde a una prescripción individual y a requisitos de establecimiento, personal y documentación. El alcance se consulta en el D.S. 79.",
          "Una preparación magistral responde a una prescripción individualizada en un recetario autorizado. La evaluación y los registros vinculan solicitud, fórmula y responsables. El D.S. 79 establece el marco aplicable."
        ],
        [
          "Registro",
          "La trazabilidad vincula prescripción, materias primas, lotes, controles y responsables. Las correcciones deben conservar evidencia.",
          "Conserva la solicitud. Identifica los campos ausentes y canaliza la aclaración al profesional responsable. Revisa autorización y registro antes de cerrar."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una solicitud ficticia carece de identificación suficiente de la fórmula.",
            "Conserva la solicitud.",
            "Identifica los campos ausentes y canaliza la aclaración al profesional responsable.",
            "Revisa autorización y registro antes de cerrar."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "En un registro ficticio falta el lote de una materia prima. Se solicita el dato antes de cerrar la revisión documental.",
            "Pregunta: ¿Qué falta para rastrear el insumo?",
            "Respuesta: Su lote. Su lote. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Una preparación magistral responde a una prescripción individualizada en un recetario autorizado. La evaluación y los registros vinculan solicitud, fórmula y responsables. El D.S. 79 establece el marco aplicable. Conserva la solicitud. Identifica los campos ausentes y canaliza la aclaración al profesional responsable. Revisa autorización y registro antes de cerrar."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Una preparación magistral responde a una prescripción individualizada en un recetario autorizado. La evaluación y los registros vinculan solicitud, fórmula y responsables. El D.S. 79 establece el marco aplicable."
        ],
        [
          "Resuelve el caso: Una solicitud ficticia carece de identificación suficiente de la fórmula.",
          "Conserva la solicitud. Identifica los campos ausentes y canaliza la aclaración al profesional responsable. Revisa autorización y registro antes de cerrar."
        ],
        [
          "Justifica la respuesta «Su lote» frente a «Un color de etiqueta».",
          "Su lote. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué documento delimita el preparado? La prescripción válida y su evaluación profesional conforme a normativa.",
      "feedback": "La prescripción válida y su evaluación profesional conforme a normativa.",
      "sources": [
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "BCN · D.S. 79",
          "https://www.bcn.cl/leychile/navegar?idNorma=1022315"
        ]
      ]
    },
    "Formas y compatibilidad": {
      "goal": "Reconocer atributos de diferentes formas. Al finalizar, relaciona fórmula, registro y control.",
      "opening": "Una preparación simulada cambia de aspecto durante una revisión.",
      "sections": [
        [
          "Forma farmacéutica",
          "Una solución contiene solutos disueltos; una suspensión incluye partículas dispersas. La forma determina controles y condiciones específicas.",
          "Una solución presenta componentes disueltos; una suspensión contiene partículas dispersas. La compatibilidad depende de propiedades y condiciones específicas. La apariencia no demuestra estabilidad química."
        ],
        [
          "Compatibilidad",
          "Cambios de pH o composición pueden modificar estabilidad y apariencia. La evaluación requiere métodos y fuentes específicos.",
          "Registra el cambio y las condiciones. Consulta documentación de compatibilidad específica. Solicita evaluación del responsable antes de decidir su disposición."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una preparación simulada cambia de aspecto durante una revisión.",
            "Registra el cambio y las condiciones.",
            "Consulta documentación de compatibilidad específica.",
            "Solicita evaluación del responsable antes de decidir su disposición."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Una suspensión ficticia sedimenta. El aspecto por sí solo no determina su estabilidad ni aceptación.",
            "Pregunta: ¿Qué caracteriza una suspensión?",
            "Respuesta: Partículas dispersas. Partículas dispersas. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Una solución presenta componentes disueltos; una suspensión contiene partículas dispersas. La compatibilidad depende de propiedades y condiciones específicas. La apariencia no demuestra estabilidad química. Registra el cambio y las condiciones. Consulta documentación de compatibilidad específica. Solicita evaluación del responsable antes de decidir su disposición."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Una solución presenta componentes disueltos; una suspensión contiene partículas dispersas. La compatibilidad depende de propiedades y condiciones específicas. La apariencia no demuestra estabilidad química."
        ],
        [
          "Resuelve el caso: Una preparación simulada cambia de aspecto durante una revisión.",
          "Registra el cambio y las condiciones. Consulta documentación de compatibilidad específica. Solicita evaluación del responsable antes de decidir su disposición."
        ],
        [
          "Justifica la respuesta «Partículas dispersas» frente a «Una sola fase molecular siempre».",
          "Partículas dispersas. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué no prueba una apariencia uniforme? La estabilidad química y microbiológica completa.",
      "feedback": "La estabilidad química y microbiológica completa.",
      "sources": [
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "BCN · D.S. 79",
          "https://www.bcn.cl/leychile/navegar?idNorma=1022315"
        ]
      ]
    },
    "Calidad y estabilidad": {
      "goal": "Interpretar límites de un control. Al finalizar, relaciona fórmula, registro y control.",
      "opening": "Una muestra conserva apariencia durante una semana.",
      "sections": [
        [
          "Muestreo",
          "Un resultado corresponde a la muestra y método utilizados. Su extrapolación requiere un plan representativo y criterios definidos.",
          "La estabilidad depende del producto, envase y condiciones. Una muestra aporta información limitada según el plan de muestreo. Los plazos requieren evidencia específica."
        ],
        [
          "Plazo y rotulado",
          "La validez se establece según evidencia y normativa aplicable. El rótulo informa datos y condiciones requeridas para el preparado.",
          "Describe la observación y su periodo. Identifica atributos no evaluados. Consulta estudios y criterios específicos antes de asignar un plazo."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una muestra conserva apariencia durante una semana.",
            "Describe la observación y su periodo.",
            "Identifica atributos no evaluados.",
            "Consulta estudios y criterios específicos antes de asignar un plazo."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Un ensayo cumple en una muestra. Sin plan de muestreo no se concluye que todo el lote cumple.",
            "Pregunta: ¿Qué limita el resultado aislado?",
            "Respuesta: La inferencia sobre el lote. La inferencia sobre el lote. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La estabilidad depende del producto, envase y condiciones. Una muestra aporta información limitada según el plan de muestreo. Los plazos requieren evidencia específica. Describe la observación y su periodo. Identifica atributos no evaluados. Consulta estudios y criterios específicos antes de asignar un plazo."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La estabilidad depende del producto, envase y condiciones. Una muestra aporta información limitada según el plan de muestreo. Los plazos requieren evidencia específica."
        ],
        [
          "Resuelve el caso: Una muestra conserva apariencia durante una semana.",
          "Describe la observación y su periodo. Identifica atributos no evaluados. Consulta estudios y criterios específicos antes de asignar un plazo."
        ],
        [
          "Justifica la respuesta «La inferencia sobre el lote» frente a «El registro de la muestra».",
          "La inferencia sobre el lote. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Puede fijarse vencimiento solo por apariencia? No; se requieren datos y criterios pertinentes de estabilidad.",
      "feedback": "No; se requieren datos y criterios pertinentes de estabilidad.",
      "sources": [
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "BCN · D.S. 79",
          "https://www.bcn.cl/leychile/navegar?idNorma=1022315"
        ]
      ]
    },
    "Cálculo de fórmula": {
      "goal": "Escalar proporciones en un ejercicio académico. Al finalizar, relaciona fórmula, registro y control.",
      "opening": "Una mezcla matemática contiene 3 g de marcador en 100 g. Se representa una masa de 60 g.",
      "sections": [
        [
          "Proporción",
          "Una fórmula expresa cantidades y unidades. El porcentaje m/m relaciona masa de componente y masa total de preparación.",
          "El escalamiento proporcional conserva la fracción de cada componente bajo los supuestos del modelo. La masa total incluye todos los componentes. El cálculo académico no autoriza elaboración."
        ],
        [
          "Escalamiento",
          "Multiplique cada componente por la razón entre masa final y masa original. Verifique que la suma corresponda a la masa final.",
          "El factor es 60/100 = 0,6. El marcador equivale a 3 × 0,6 = 1,8 g. La masa restante del modelo es 58,2 g."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una mezcla matemática contiene 3 g de marcador en 100 g. Se representa una masa de 60 g.",
            "El factor es 60/100 = 0,6.",
            "El marcador equivale a 3 × 0,6 = 1,8 g.",
            "La masa restante del modelo es 58,2 g."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Para una fórmula de 2 g en 100 g, una escala de 50 g da 1 g de componente y 49 g de base en el modelo.",
            "Pregunta: ¿Cuánto componente corresponde a 50 g?",
            "Respuesta: 1 g. 1 g. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "El escalamiento proporcional conserva la fracción de cada componente bajo los supuestos del modelo. La masa total incluye todos los componentes. El cálculo académico no autoriza elaboración. El factor es 60/100 = 0,6. El marcador equivale a 3 × 0,6 = 1,8 g. La masa restante del modelo es 58,2 g."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "El escalamiento proporcional conserva la fracción de cada componente bajo los supuestos del modelo. La masa total incluye todos los componentes. El cálculo académico no autoriza elaboración."
        ],
        [
          "Resuelve el caso: Una mezcla matemática contiene 3 g de marcador en 100 g. Se representa una masa de 60 g.",
          "El factor es 60/100 = 0,6. El marcador equivale a 3 × 0,6 = 1,8 g. La masa restante del modelo es 58,2 g."
        ],
        [
          "Justifica la respuesta «1 g» frente a «2 g».",
          "1 g. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Cómo comprueba la proporción? 1,8/60 × 100 = 3 %.",
      "feedback": "1,8/60 × 100 = 3 %.",
      "sources": [
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "BCN · D.S. 79",
          "https://www.bcn.cl/leychile/navegar?idNorma=1022315"
        ]
      ]
    },
    "Control y trazabilidad": {
      "goal": "Relacionar materias primas y preparación. Al finalizar, relaciona fórmula, registro y control.",
      "opening": "Falta el lote de una materia prima en una hoja simulada.",
      "sections": [
        [
          "Registro",
          "El registro vincula fórmula autorizada, lotes, cantidades, equipos y responsables. Una corrección conserva el dato anterior y el motivo.",
          "La trazabilidad vincula materias primas, lotes, cantidades y responsables. Un registro original debe conservarse al rectificar. Los controles dependen del procedimiento autorizado."
        ],
        [
          "Control",
          "Los controles dependen de la preparación y procedimiento aplicable. El aspecto visual por sí solo no garantiza calidad microbiológica o estabilidad.",
          "Contrasta recepción y movimientos. Identifica evidencia inequívoca del lote utilizado. Solicita rectificación autorizada con fecha y motivo."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Falta el lote de una materia prima en una hoja simulada.",
            "Contrasta recepción y movimientos.",
            "Identifica evidencia inequívoca del lote utilizado.",
            "Solicita rectificación autorizada con fecha y motivo."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Falta el lote de una materia prima. Se recupera desde documentación verificable antes de cerrar el registro.",
            "Pregunta: ¿Qué permite recuperar el lote?",
            "Respuesta: Documentación verificable. Documentación verificable. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La trazabilidad vincula materias primas, lotes, cantidades y responsables. Un registro original debe conservarse al rectificar. Los controles dependen del procedimiento autorizado. Contrasta recepción y movimientos. Identifica evidencia inequívoca del lote utilizado. Solicita rectificación autorizada con fecha y motivo."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La trazabilidad vincula materias primas, lotes, cantidades y responsables. Un registro original debe conservarse al rectificar. Los controles dependen del procedimiento autorizado."
        ],
        [
          "Resuelve el caso: Falta el lote de una materia prima en una hoja simulada.",
          "Contrasta recepción y movimientos. Identifica evidencia inequívoca del lote utilizado. Solicita rectificación autorizada con fecha y motivo."
        ],
        [
          "Justifica la respuesta «Documentación verificable» frente a «Una cifra inventada».",
          "Documentación verificable. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué ocurre si hay dos lotes posibles? La identidad queda pendiente hasta contar con evidencia verificable.",
      "feedback": "La identidad queda pendiente hasta contar con evidencia verificable.",
      "sources": [
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "BCN · D.S. 79",
          "https://www.bcn.cl/leychile/navegar?idNorma=1022315"
        ]
      ]
    }
  },
  "insumos": {
    "Identificación de dispositivos": {
      "goal": "Interpretar rotulado y uso previsto. Al finalizar, vincula dispositivo, lote y uso previsto.",
      "opening": "Dos dispositivos tienen el mismo aspecto y distinto uso previsto.",
      "sections": [
        [
          "Uso previsto",
          "Un dispositivo se identifica por función, modelo y condiciones de uso. Productos parecidos pueden tener aplicaciones distintas.",
          "El uso previsto, modelo y fabricante permiten identificar un dispositivo. El rotulado informa condiciones específicas. Una apariencia similar puede ocultar usos diferentes."
        ],
        [
          "Rotulado",
          "El rótulo aporta lote, fabricante, vencimiento si corresponde y condiciones de almacenamiento.",
          "Compara modelo, fabricante y uso indicado. Revisa el rotulado específico. Comunica cualquier duda al responsable antes del uso."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Dos dispositivos tienen el mismo aspecto y distinto uso previsto.",
            "Compara modelo, fabricante y uso indicado.",
            "Revisa el rotulado específico.",
            "Comunica cualquier duda al responsable antes del uso."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Dos apósitos de distinto material no son equivalentes solo por su tamaño.",
            "Pregunta: ¿Qué se compara?",
            "Respuesta: Uso previsto y rotulado. Uso previsto y rotulado. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "El uso previsto, modelo y fabricante permiten identificar un dispositivo. El rotulado informa condiciones específicas. Una apariencia similar puede ocultar usos diferentes. Compara modelo, fabricante y uso indicado. Revisa el rotulado específico. Comunica cualquier duda al responsable antes del uso."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "El uso previsto, modelo y fabricante permiten identificar un dispositivo. El rotulado informa condiciones específicas. Una apariencia similar puede ocultar usos diferentes."
        ],
        [
          "Resuelve el caso: Dos dispositivos tienen el mismo aspecto y distinto uso previsto.",
          "Compara modelo, fabricante y uso indicado. Revisa el rotulado específico. Comunica cualquier duda al responsable antes del uso."
        ],
        [
          "Justifica la respuesta «Uso previsto y rotulado» frente a «Solo color».",
          "Uso previsto y rotulado. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Basta comparar el color? Se requiere identificación documental del dispositivo y su uso previsto.",
      "feedback": "Se requiere identificación documental del dispositivo y su uso previsto.",
      "sources": [
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ]
      ]
    },
    "Integridad y esterilidad": {
      "goal": "Reconocer una desviación del empaque. Al finalizar, vincula dispositivo, lote y uso previsto.",
      "opening": "Un envase individual presenta una abertura.",
      "sections": [
        [
          "Barrera",
          "La esterilidad depende de un proceso validado y de una barrera íntegra. Un empaque limpio no demuestra esterilidad.",
          "La barrera de un empaque estéril protege el contenido mientras se mantiene íntegra. Una abertura compromete esa garantía. El estado requiere evaluación según procedimiento."
        ],
        [
          "Desviación",
          "Un sello abierto o dañado exige separar el producto y seguir el procedimiento de evaluación.",
          "Identifica el dispositivo y lote. Segrega la unidad según procedimiento. Registra el hallazgo y comunica al responsable."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Un envase individual presenta una abertura.",
            "Identifica el dispositivo y lote.",
            "Segrega la unidad según procedimiento.",
            "Registra el hallazgo y comunica al responsable."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Un paquete estéril presenta una abertura. Se registra la condición y se evita usarlo mientras se evalúa.",
            "Pregunta: ¿Qué indica el sello abierto?",
            "Respuesta: Posible pérdida de integridad. Posible pérdida de integridad. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La barrera de un empaque estéril protege el contenido mientras se mantiene íntegra. Una abertura compromete esa garantía. El estado requiere evaluación según procedimiento. Identifica el dispositivo y lote. Segrega la unidad según procedimiento. Registra el hallazgo y comunica al responsable."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La barrera de un empaque estéril protege el contenido mientras se mantiene íntegra. Una abertura compromete esa garantía. El estado requiere evaluación según procedimiento."
        ],
        [
          "Resuelve el caso: Un envase individual presenta una abertura.",
          "Identifica el dispositivo y lote. Segrega la unidad según procedimiento. Registra el hallazgo y comunica al responsable."
        ],
        [
          "Justifica la respuesta «Posible pérdida de integridad» frente a «Esterilidad garantizada».",
          "Posible pérdida de integridad. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿La fecha vigente garantiza esterilidad? La integridad y condiciones de conservación también son necesarias.",
      "feedback": "La integridad y condiciones de conservación también son necesarias.",
      "sources": [
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ]
      ]
    },
    "Retiro de dispositivos": {
      "goal": "Localizar un modelo afectado por alerta. Al finalizar, vincula dispositivo, lote y uso previsto.",
      "opening": "Un aviso identifica modelo X y lote L21.",
      "sections": [
        [
          "Identificación",
          "Una alerta puede identificar fabricante, modelo, lote o serie. Se cotejan los identificadores exactos.",
          "Una alerta delimita productos afectados mediante identificadores. La trazabilidad vincula existencias y movimientos. Las acciones se documentan conforme al aviso y procedimiento."
        ],
        [
          "Seguimiento",
          "Los registros de distribución permiten localizar unidades y documentar acciones según instrucciones oficiales.",
          "Contrasta modelo y lote. Localiza unidades y movimientos afectados. Comunica al responsable y registra la resolución."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Un aviso identifica modelo X y lote L21.",
            "Contrasta modelo y lote.",
            "Localiza unidades y movimientos afectados.",
            "Comunica al responsable y registra la resolución."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Una alerta afecta el lote B de un modelo. Se buscan las unidades de ese modelo y lote.",
            "Pregunta: ¿Qué identificadores se cotejan?",
            "Respuesta: Modelo y lote indicados. Modelo y lote indicados. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Una alerta delimita productos afectados mediante identificadores. La trazabilidad vincula existencias y movimientos. Las acciones se documentan conforme al aviso y procedimiento. Contrasta modelo y lote. Localiza unidades y movimientos afectados. Comunica al responsable y registra la resolución."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Una alerta delimita productos afectados mediante identificadores. La trazabilidad vincula existencias y movimientos. Las acciones se documentan conforme al aviso y procedimiento."
        ],
        [
          "Resuelve el caso: Un aviso identifica modelo X y lote L21.",
          "Contrasta modelo y lote. Localiza unidades y movimientos afectados. Comunica al responsable y registra la resolución."
        ],
        [
          "Justifica la respuesta «Modelo y lote indicados» frente a «Solo el nombre genérico».",
          "Modelo y lote indicados. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Debe incluirse todo modelo X? El alcance se determina por los identificadores del aviso.",
      "feedback": "El alcance se determina por los identificadores del aviso.",
      "sources": [
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ]
      ]
    },
    "Integridad de dispositivos": {
      "goal": "Evaluar señales de deterioro. Al finalizar, vincula dispositivo, lote y uso previsto.",
      "opening": "Una caja exterior está dañada y el envase individual parece cerrado.",
      "sections": [
        [
          "Barrera",
          "Un envase estéril mantiene una barrera hasta su uso si conserva integridad y condiciones especificadas. Una abertura puede comprometerla.",
          "La inspección identifica señales de daño, humedad o sellado deficiente. La apariencia externa y la barrera individual son atributos distintos. La evaluación sigue el procedimiento autorizado."
        ],
        [
          "Decisión",
          "Revise lote, vencimiento e indicadores según procedimiento. Retenga unidades dudosas para evaluación.",
          "Documenta el daño exterior. Revisa integridad y condiciones de transporte. Mantén pendiente la liberación hasta evaluación autorizada."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una caja exterior está dañada y el envase individual parece cerrado.",
            "Documenta el daño exterior.",
            "Revisa integridad y condiciones de transporte.",
            "Mantén pendiente la liberación hasta evaluación autorizada."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Un paquete se encuentra abierto. Su apariencia limpia no demuestra esterilidad y se separa para evaluación.",
            "Pregunta: ¿Qué indica la abertura?",
            "Respuesta: Posible pérdida de barrera. Posible pérdida de barrera. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La inspección identifica señales de daño, humedad o sellado deficiente. La apariencia externa y la barrera individual son atributos distintos. La evaluación sigue el procedimiento autorizado. Documenta el daño exterior. Revisa integridad y condiciones de transporte. Mantén pendiente la liberación hasta evaluación autorizada."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La inspección identifica señales de daño, humedad o sellado deficiente. La apariencia externa y la barrera individual son atributos distintos. La evaluación sigue el procedimiento autorizado."
        ],
        [
          "Resuelve el caso: Una caja exterior está dañada y el envase individual parece cerrado.",
          "Documenta el daño exterior. Revisa integridad y condiciones de transporte. Mantén pendiente la liberación hasta evaluación autorizada."
        ],
        [
          "Justifica la respuesta «Posible pérdida de barrera» frente a «Esterilidad garantizada».",
          "Posible pérdida de barrera. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué dato complementa la inspección? El registro de transporte y los criterios específicos del fabricante.",
      "feedback": "El registro de transporte y los criterios específicos del fabricante.",
      "sources": [
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ]
      ]
    },
    "Alertas de dispositivos": {
      "goal": "Delimitar el alcance de una alerta. Al finalizar, vincula dispositivo, lote y uso previsto.",
      "opening": "Un aviso afecta un lote distribuido en dos áreas.",
      "sections": [
        [
          "Identificación",
          "Una alerta puede referirse a modelo, lote o número de serie. Compare esos identificadores con el inventario real.",
          "Las alertas de seguridad pueden originar acciones correctivas de campo. La tecnovigilancia registra eventos e incidentes asociados a dispositivos. El ISP dispone de canales y materiales específicos."
        ],
        [
          "Seguimiento",
          "Registre unidades afectadas, ubicación y acciones. Siga instrucciones de la autoridad y del procedimiento institucional.",
          "Verifica identificadores y registros de salida. Comunica el alcance al responsable. Documenta unidades localizadas y acciones según el aviso."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Un aviso afecta un lote distribuido en dos áreas.",
            "Verifica identificadores y registros de salida.",
            "Comunica el alcance al responsable.",
            "Documenta unidades localizadas y acciones según el aviso."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Una alerta identifica el lote B de un modelo. Se coteja el modelo y lote de cada unidad antes de registrar afectación.",
            "Pregunta: ¿Qué identifica la unidad afectada?",
            "Respuesta: Modelo y lote indicados. Modelo y lote indicados. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Las alertas de seguridad pueden originar acciones correctivas de campo. La tecnovigilancia registra eventos e incidentes asociados a dispositivos. El ISP dispone de canales y materiales específicos. Verifica identificadores y registros de salida. Comunica el alcance al responsable. Documenta unidades localizadas y acciones según el aviso."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Las alertas de seguridad pueden originar acciones correctivas de campo. La tecnovigilancia registra eventos e incidentes asociados a dispositivos. El ISP dispone de canales y materiales específicos."
        ],
        [
          "Resuelve el caso: Un aviso afecta un lote distribuido en dos áreas.",
          "Verifica identificadores y registros de salida. Comunica el alcance al responsable. Documenta unidades localizadas y acciones según el aviso."
        ],
        [
          "Justifica la respuesta «Modelo y lote indicados» frente a «Solo el color».",
          "Modelo y lote indicados. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Dónde contrasta el canal de reporte? En los materiales oficiales de tecnovigilancia del ISP y el protocolo institucional.",
      "feedback": "En los materiales oficiales de tecnovigilancia del ISP y el protocolo institucional.",
      "sources": [
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ]
      ]
    }
  },
  "administracion": {
    "Conciliación documental": {
      "goal": "Detectar diferencias entre pedido y recepción. Al finalizar, concilia documentos y cantidades.",
      "opening": "Un pedido de 12 cajas de 10 unidades registra 115 unidades recibidas.",
      "sections": [
        [
          "Documentos",
          "El pedido expresa lo solicitado; la recepción registra lo recibido. La factura documenta la operación comercial.",
          "La conciliación compara documentos de una misma operación. Identificadores y unidades permiten vincular pedido y recepción. Una diferencia requiere evidencia antes de ajuste."
        ],
        [
          "Conciliación",
          "Las diferencias deben quedar registradas y aclararse con respaldo. Modificar cifras sin evidencia impide auditar.",
          "Convierte el pedido a 120 unidades. Calcula 115 − 120 = −5. Revisa guía y conteo con el responsable."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Un pedido de 12 cajas de 10 unidades registra 115 unidades recibidas.",
            "Convierte el pedido a 120 unidades.",
            "Calcula 115 − 120 = −5.",
            "Revisa guía y conteo con el responsable."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Pedido de 30, recepción de 28: faltan 2 unidades. El registro conserva ambas cantidades.",
            "Pregunta: ¿Cuál es la diferencia?",
            "Respuesta: 2 unidades. 2 unidades. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La conciliación compara documentos de una misma operación. Identificadores y unidades permiten vincular pedido y recepción. Una diferencia requiere evidencia antes de ajuste. Convierte el pedido a 120 unidades. Calcula 115 − 120 = −5. Revisa guía y conteo con el responsable."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La conciliación compara documentos de una misma operación. Identificadores y unidades permiten vincular pedido y recepción. Una diferencia requiere evidencia antes de ajuste."
        ],
        [
          "Resuelve el caso: Un pedido de 12 cajas de 10 unidades registra 115 unidades recibidas.",
          "Convierte el pedido a 120 unidades. Calcula 115 − 120 = −5. Revisa guía y conteo con el responsable."
        ],
        [
          "Justifica la respuesta «2 unidades» frente a «58 unidades».",
          "2 unidades. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué conserva el registro? Pedido, recepción, diferencia y resolución autorizada.",
      "feedback": "Pedido, recepción, diferencia y resolución autorizada.",
      "sources": [
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ],
        [
          "BCN · Código Sanitario",
          "https://www.bcn.cl/leychile/navegar?idNorma=5595"
        ]
      ]
    },
    "Costos y precios": {
      "goal": "Distinguir costo unitario de precio regulado. Al finalizar, concilia documentos y cantidades.",
      "opening": "Una compra de 50 unidades cuesta 25 000 pesos en el modelo.",
      "sections": [
        [
          "Costo",
          "El costo unitario distribuye el costo total entre unidades comparables. Los costos adicionales deben identificarse por separado.",
          "El costo unitario distribuye un costo total sobre unidades comparables. El precio puede incorporar otros componentes y condiciones. Las obligaciones regulatorias dependen del contexto."
        ],
        [
          "Precio",
          "El precio final puede tener restricciones normativas. La intermediación de Cenabast tiene condiciones específicas.",
          "Divide 25 000 por 50 = 500 pesos por unidad. Identifica qué gastos incluye el total. Evita comparar costos con bases distintas."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una compra de 50 unidades cuesta 25 000 pesos en el modelo.",
            "Divide 25 000 por 50 = 500 pesos por unidad.",
            "Identifica qué gastos incluye el total.",
            "Evita comparar costos con bases distintas."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Un costo ficticio de 900 para 3 unidades da 300 por unidad antes de otros costos.",
            "Pregunta: ¿Cuánto resulta de 1200/4?",
            "Respuesta: 300. 300. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "El costo unitario distribuye un costo total sobre unidades comparables. El precio puede incorporar otros componentes y condiciones. Las obligaciones regulatorias dependen del contexto. Divide 25 000 por 50 = 500 pesos por unidad. Identifica qué gastos incluye el total. Evita comparar costos con bases distintas."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "El costo unitario distribuye un costo total sobre unidades comparables. El precio puede incorporar otros componentes y condiciones. Las obligaciones regulatorias dependen del contexto."
        ],
        [
          "Resuelve el caso: Una compra de 50 unidades cuesta 25 000 pesos en el modelo.",
          "Divide 25 000 por 50 = 500 pesos por unidad. Identifica qué gastos incluye el total. Evita comparar costos con bases distintas."
        ],
        [
          "Justifica la respuesta «300» frente a «4800».",
          "300. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué falta para determinar un precio final? La política aplicable y los componentes pertinentes del precio.",
      "feedback": "La política aplicable y los componentes pertinentes del precio.",
      "sources": [
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ],
        [
          "BCN · Código Sanitario",
          "https://www.bcn.cl/leychile/navegar?idNorma=5595"
        ]
      ]
    },
    "Indicadores de gestión": {
      "goal": "Calcular y comparar tasas con denominador. Al finalizar, concilia documentos y cantidades.",
      "opening": "Se revisan 80 registros y 12 tienen campos ausentes.",
      "sections": [
        [
          "Indicador",
          "Una tasa o proporción resume eventos respecto de una base definida. El período y el denominador deben acompañar el valor.",
          "Un indicador relaciona una medida con una población y periodo definidos. Las tasas permiten comparar volúmenes distintos si las definiciones coinciden. El registro incompleto puede sesgar resultados."
        ],
        [
          "Interpretación",
          "Una variación puede reflejar cambios de registro o volumen. Comparar exige criterios equivalentes.",
          "Calcula 12/80 × 100 = 15 %. Define qué campo cuenta como ausente. Repite con el mismo criterio en el periodo siguiente."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Se revisan 80 registros y 12 tienen campos ausentes.",
            "Calcula 12/80 × 100 = 15 %.",
            "Define qué campo cuenta como ausente.",
            "Repite con el mismo criterio en el periodo siguiente."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "En 50 recepciones, 5 tuvieron diferencias: 5/50 × 100 = 10 %.",
            "Pregunta: ¿Qué porcentaje son 4 de 80?",
            "Respuesta: 5 %. 5 %. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Un indicador relaciona una medida con una población y periodo definidos. Las tasas permiten comparar volúmenes distintos si las definiciones coinciden. El registro incompleto puede sesgar resultados. Calcula 12/80 × 100 = 15 %. Define qué campo cuenta como ausente. Repite con el mismo criterio en el periodo siguiente."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Un indicador relaciona una medida con una población y periodo definidos. Las tasas permiten comparar volúmenes distintos si las definiciones coinciden. El registro incompleto puede sesgar resultados."
        ],
        [
          "Resuelve el caso: Se revisan 80 registros y 12 tienen campos ausentes.",
          "Calcula 12/80 × 100 = 15 %. Define qué campo cuenta como ausente. Repite con el mismo criterio en el periodo siguiente."
        ],
        [
          "Justifica la respuesta «5 %» frente a «20 %».",
          "5 %. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Puede compararse con otro indicador sin denominador? Primero se deben comprobar denominador, periodo y criterios.",
      "feedback": "Primero se deben comprobar denominador, periodo y criterios.",
      "sources": [
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ],
        [
          "BCN · Código Sanitario",
          "https://www.bcn.cl/leychile/navegar?idNorma=5595"
        ]
      ]
    },
    "Conciliación de recepción": {
      "goal": "Registrar diferencias documentales. Al finalizar, concilia documentos y cantidades.",
      "opening": "Una guía indica 40 unidades y el conteo confirma 42.",
      "sections": [
        [
          "Documentos",
          "La orden expresa lo solicitado y la guía describe el envío. El conteo físico permite establecer la recepción efectiva.",
          "Las diferencias de recepción se documentan sin modificar el documento original. La revisión identifica faltantes, sobrantes y unidades. La autorización del ajuste corresponde al responsable."
        ],
        [
          "Diferencia",
          "Registre faltantes o sobrantes con fecha y referencia. La conciliación posterior conserva la cantidad realmente recibida.",
          "Calcula físico menos guía = +2. Verifica unidades y posibles duplicados. Registra evidencia y solicita resolución."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una guía indica 40 unidades y el conteo confirma 42.",
            "Calcula físico menos guía = +2.",
            "Verifica unidades y posibles duplicados.",
            "Registra evidencia y solicita resolución."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Se solicitan 40 unidades y llegan 38. La diferencia es 2 unidades y requiere registro.",
            "Pregunta: ¿Cuántas unidades faltan?",
            "Respuesta: 2. 2. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Las diferencias de recepción se documentan sin modificar el documento original. La revisión identifica faltantes, sobrantes y unidades. La autorización del ajuste corresponde al responsable. Calcula físico menos guía = +2. Verifica unidades y posibles duplicados. Registra evidencia y solicita resolución."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Las diferencias de recepción se documentan sin modificar el documento original. La revisión identifica faltantes, sobrantes y unidades. La autorización del ajuste corresponde al responsable."
        ],
        [
          "Resuelve el caso: Una guía indica 40 unidades y el conteo confirma 42.",
          "Calcula físico menos guía = +2. Verifica unidades y posibles duplicados. Registra evidencia y solicita resolución."
        ],
        [
          "Justifica la respuesta «2» frente a «38».",
          "2. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué evita un ajuste automático? La posibilidad de ocultar una discrepancia aún no investigada.",
      "feedback": "La posibilidad de ocultar una discrepancia aún no investigada.",
      "sources": [
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ],
        [
          "BCN · Código Sanitario",
          "https://www.bcn.cl/leychile/navegar?idNorma=5595"
        ]
      ]
    },
    "Costo unitario": {
      "goal": "Comparar costos con bases equivalentes. Al finalizar, concilia documentos y cantidades.",
      "opening": "Una caja de 20 cuesta 6000 y otra de 30 cuesta 8100 pesos.",
      "sections": [
        [
          "Cálculo",
          "El costo unitario divide el costo total pertinente por las unidades correspondientes. Declare si incluye impuestos, flete y descuentos.",
          "Para comparar ofertas, convierte cantidades a una unidad común. Incluye costos pertinentes bajo el mismo criterio. Los descuentos y gastos deben documentarse."
        ],
        [
          "Comparación",
          "Dos ofertas se comparan con igual presentación y base de costo. Un precio unitario menor puede acompañar otros costos.",
          "Calcula 6000/20 = 300 y 8100/30 = 270 pesos por unidad. Contrasta condiciones de entrega. Registra los supuestos de comparación."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una caja de 20 cuesta 6000 y otra de 30 cuesta 8100 pesos.",
            "Calcula 6000/20 = 300 y 8100/30 = 270 pesos por unidad.",
            "Contrasta condiciones de entrega.",
            "Registra los supuestos de comparación."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Un pedido de 5 unidades cuesta 1500 en total. El costo unitario es 1500/5 = 300.",
            "Pregunta: ¿Cuál es el costo unitario del ejemplo?",
            "Respuesta: 300. 300. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Para comparar ofertas, convierte cantidades a una unidad común. Incluye costos pertinentes bajo el mismo criterio. Los descuentos y gastos deben documentarse. Calcula 6000/20 = 300 y 8100/30 = 270 pesos por unidad. Contrasta condiciones de entrega. Registra los supuestos de comparación."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Para comparar ofertas, convierte cantidades a una unidad común. Incluye costos pertinentes bajo el mismo criterio. Los descuentos y gastos deben documentarse."
        ],
        [
          "Resuelve el caso: Una caja de 20 cuesta 6000 y otra de 30 cuesta 8100 pesos.",
          "Calcula 6000/20 = 300 y 8100/30 = 270 pesos por unidad. Contrasta condiciones de entrega. Registra los supuestos de comparación."
        ],
        [
          "Justifica la respuesta «300» frente a «7500».",
          "300. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Cuál tiene menor costo unitario en el modelo? La segunda, si los demás costos y condiciones son comparables.",
      "feedback": "La segunda, si los demás costos y condiciones son comparables.",
      "sources": [
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ],
        [
          "BCN · Código Sanitario",
          "https://www.bcn.cl/leychile/navegar?idNorma=5595"
        ]
      ]
    }
  },
  "farmacologia-profunda": {
    "Sistema nervioso autónomo": {
      "goal": "Relacionar receptores autonómicos con efectos generales. Al finalizar, relaciona mecanismo, exposición y respuesta.",
      "opening": "Un modelo compara frecuencia cardíaca antes y después de activar receptores diferentes.",
      "sections": [
        [
          "Señalización",
          "El sistema autónomo regula funciones involuntarias. Los receptores adrenérgicos y colinérgicos responden a señales distintas y se distribuyen en diversos órganos.",
          "Los receptores autonómicos transmiten señales en órganos diferentes. La respuesta depende del subtipo y tejido. Los efectos pueden variar con la exposición."
        ],
        [
          "Efectos y límites",
          "Activar un receptor puede modificar frecuencia cardiaca, secreciones o tono muscular según el tejido. Un mismo medicamento puede actuar en varios sitios.",
          "Identifica tejido y receptor. La señal simpática beta-1 puede aumentar frecuencia y contractilidad. La señal parasimpática muscarínica puede reducir frecuencia."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Un modelo compara frecuencia cardíaca antes y después de activar receptores diferentes.",
            "Identifica tejido y receptor.",
            "La señal simpática beta-1 puede aumentar frecuencia y contractilidad.",
            "La señal parasimpática muscarínica puede reducir frecuencia."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Un modelo muestra aumento de frecuencia tras activar receptores beta1 cardiacos. La respuesta en otros tejidos requiere conocer sus receptores.",
            "Pregunta: ¿Qué dato ayuda a interpretar el efecto?",
            "Respuesta: El receptor y tejido involucrados. El receptor y tejido involucrados. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Los receptores autonómicos transmiten señales en órganos diferentes. La respuesta depende del subtipo y tejido. Los efectos pueden variar con la exposición. Identifica tejido y receptor. La señal simpática beta-1 puede aumentar frecuencia y contractilidad. La señal parasimpática muscarínica puede reducir frecuencia."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Los receptores autonómicos transmiten señales en órganos diferentes. La respuesta depende del subtipo y tejido. Los efectos pueden variar con la exposición."
        ],
        [
          "Resuelve el caso: Un modelo compara frecuencia cardíaca antes y después de activar receptores diferentes.",
          "Identifica tejido y receptor. La señal simpática beta-1 puede aumentar frecuencia y contractilidad. La señal parasimpática muscarínica puede reducir frecuencia."
        ],
        [
          "Justifica la respuesta «El receptor y tejido involucrados» frente a «Solo el color del comprimido».",
          "El receptor y tejido involucrados. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Basta el nombre del grupo para predecir toda respuesta? Se requieren subtipo, tejido y contexto.",
      "feedback": "Se requieren subtipo, tejido y contexto.",
      "sources": [
        [
          "NCBI · Pharmacokinetics",
          "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
        ],
        [
          "NCBI · Pharmacodynamics",
          "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    },
    "Sistema cardiovascular": {
      "goal": "Distinguir mecanismos generales de grupos cardiovasculares. Al finalizar, relaciona mecanismo, exposición y respuesta.",
      "opening": "Dos modelos reducen presión mediante cambios diferentes de resistencia y gasto.",
      "sections": [
        [
          "Presión y volumen",
          "La presión arterial depende de gasto cardiaco y resistencia vascular. Los grupos antihipertensivos actúan sobre distintos componentes de esa regulación.",
          "La presión depende de gasto y resistencia vascular. Los grupos cardiovasculares modifican mecanismos distintos. El seguimiento considera respuesta y efectos adversos."
        ],
        [
          "Seguimiento",
          "Los cambios de presión y electrolitos requieren seguimiento según fármaco y paciente. Una lectura aislada no justifica modificar un tratamiento.",
          "Identifica la variable modificada. Relaciona gasto con frecuencia y volumen sistólico. Evita inferir equivalencia clínica a partir de una presión igual."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Dos modelos reducen presión mediante cambios diferentes de resistencia y gasto.",
            "Identifica la variable modificada.",
            "Relaciona gasto con frecuencia y volumen sistólico.",
            "Evita inferir equivalencia clínica a partir de una presión igual."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "En un esquema un diurético modifica la excreción de sodio y agua; un vasodilatador modifica resistencia. Ambos pueden influir en la presión por vías distintas.",
            "Pregunta: ¿Qué distingue los mecanismos del ejemplo?",
            "Respuesta: Volumen y resistencia. Volumen y resistencia. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La presión depende de gasto y resistencia vascular. Los grupos cardiovasculares modifican mecanismos distintos. El seguimiento considera respuesta y efectos adversos. Identifica la variable modificada. Relaciona gasto con frecuencia y volumen sistólico. Evita inferir equivalencia clínica a partir de una presión igual."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La presión depende de gasto y resistencia vascular. Los grupos cardiovasculares modifican mecanismos distintos. El seguimiento considera respuesta y efectos adversos."
        ],
        [
          "Resuelve el caso: Dos modelos reducen presión mediante cambios diferentes de resistencia y gasto.",
          "Identifica la variable modificada. Relaciona gasto con frecuencia y volumen sistólico. Evita inferir equivalencia clínica a partir de una presión igual."
        ],
        [
          "Justifica la respuesta «Volumen y resistencia» frente a «La marca comercial».",
          "Volumen y resistencia. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué dato complementa la presión? La evolución y el contexto clínico, incluidos síntomas y otras mediciones pertinentes.",
      "feedback": "La evolución y el contexto clínico, incluidos síntomas y otras mediciones pertinentes.",
      "sources": [
        [
          "NCBI · Pharmacokinetics",
          "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
        ],
        [
          "NCBI · Pharmacodynamics",
          "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    },
    "Inflamación y analgésicos": {
      "goal": "Diferenciar alivio sintomático y riesgos de AINE. Al finalizar, relaciona mecanismo, exposición y respuesta.",
      "opening": "Una lista ficticia incluye dos productos con un AINE.",
      "sections": [
        [
          "Prostaglandinas",
          "Los AINE reducen síntesis de prostaglandinas mediante inhibición de ciclooxigenasas. Esto contribuye a efectos analgésicos y antiinflamatorios.",
          "Los AINE reducen síntesis de prostaglandinas mediante inhibición de ciclooxigenasas. Las prostaglandinas participan también en funciones gastrointestinales y renales. El riesgo depende de la persona y exposición."
        ],
        [
          "Seguridad",
          "Las prostaglandinas también participan en protección gastrointestinal y función renal. El riesgo depende del producto, duración, antecedentes y tratamientos concomitantes.",
          "Identifica principios activos y fuentes. Reconoce posible duplicación y riesgo. Solicita revisión profesional antes de cualquier cambio."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una lista ficticia incluye dos productos con un AINE.",
            "Identifica principios activos y fuentes.",
            "Reconoce posible duplicación y riesgo.",
            "Solicita revisión profesional antes de cualquier cambio."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Un caso ficticio combina un AINE, un IECA y un diurético. La combinación puede aumentar el riesgo renal y requiere evaluación profesional.",
            "Pregunta: ¿Qué conclusión es apropiada?",
            "Respuesta: Puede aumentar el riesgo de lesión renal. Puede aumentar el riesgo de lesión renal. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Los AINE reducen síntesis de prostaglandinas mediante inhibición de ciclooxigenasas. Las prostaglandinas participan también en funciones gastrointestinales y renales. El riesgo depende de la persona y exposición. Identifica principios activos y fuentes. Reconoce posible duplicación y riesgo. Solicita revisión profesional antes de cualquier cambio."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Los AINE reducen síntesis de prostaglandinas mediante inhibición de ciclooxigenasas. Las prostaglandinas participan también en funciones gastrointestinales y renales. El riesgo depende de la persona y exposición."
        ],
        [
          "Resuelve el caso: Una lista ficticia incluye dos productos con un AINE.",
          "Identifica principios activos y fuentes. Reconoce posible duplicación y riesgo. Solicita revisión profesional antes de cualquier cambio."
        ],
        [
          "Justifica la respuesta «Puede aumentar el riesgo de lesión renal» frente a «Siempre produce lesión renal».",
          "Puede aumentar el riesgo de lesión renal. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿La disminución de dolor demuestra ausencia de daño? La respuesta sintomática no establece seguridad ni resolución de la causa.",
      "feedback": "La respuesta sintomática no establece seguridad ni resolución de la causa.",
      "sources": [
        [
          "NCBI · Pharmacokinetics",
          "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
        ],
        [
          "NCBI · Pharmacodynamics",
          "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    },
    "Antimicrobianos y resistencia": {
      "goal": "Explicar selección de resistencia sin indicar tratamientos. Al finalizar, relaciona mecanismo, exposición y respuesta.",
      "opening": "Dos aislamientos presentan resultados distintos en una prueba de susceptibilidad.",
      "sections": [
        [
          "Blancos",
          "Los antimicrobianos actúan sobre estructuras o procesos del microorganismo. Los antibacterianos se dirigen a bacterias y no tratan infecciones virales.",
          "La resistencia describe menor susceptibilidad de microorganismos. La exposición puede seleccionar variantes resistentes. La elección terapéutica requiere diagnóstico y evidencia de susceptibilidad pertinente."
        ],
        [
          "Selección",
          "La exposición puede favorecer poblaciones resistentes. La elección depende de evaluación clínica, susceptibilidad y guías vigentes.",
          "Identifica microorganismo y método. Revisa interpretación del laboratorio. Evita atribuir la diferencia a la persona o inferir una pauta."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Dos aislamientos presentan resultados distintos en una prueba de susceptibilidad.",
            "Identifica microorganismo y método.",
            "Revisa interpretación del laboratorio.",
            "Evita atribuir la diferencia a la persona o inferir una pauta."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Un cultivo ficticio informa susceptibilidad diferente para dos antibacterianos. El resultado orienta al equipo junto con el contexto clínico.",
            "Pregunta: ¿Qué demuestra el cultivo por sí solo?",
            "Respuesta: Información de susceptibilidad en la muestra. Información de susceptibilidad en la muestra. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La resistencia describe menor susceptibilidad de microorganismos. La exposición puede seleccionar variantes resistentes. La elección terapéutica requiere diagnóstico y evidencia de susceptibilidad pertinente. Identifica microorganismo y método. Revisa interpretación del laboratorio. Evita atribuir la diferencia a la persona o inferir una pauta."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La resistencia describe menor susceptibilidad de microorganismos. La exposición puede seleccionar variantes resistentes. La elección terapéutica requiere diagnóstico y evidencia de susceptibilidad pertinente."
        ],
        [
          "Resuelve el caso: Dos aislamientos presentan resultados distintos en una prueba de susceptibilidad.",
          "Identifica microorganismo y método. Revisa interpretación del laboratorio. Evita atribuir la diferencia a la persona o inferir una pauta."
        ],
        [
          "Justifica la respuesta «Información de susceptibilidad en la muestra» frente a «Una pauta universal».",
          "Información de susceptibilidad en la muestra. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué aporta el antibiograma? Información de susceptibilidad bajo condiciones de prueba y criterios aplicables.",
      "feedback": "Información de susceptibilidad bajo condiciones de prueba y criterios aplicables.",
      "sources": [
        [
          "NCBI · Pharmacokinetics",
          "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
        ],
        [
          "NCBI · Pharmacodynamics",
          "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    },
    "Regulación endocrina": {
      "goal": "Relacionar hormonas y regulación metabólica. Al finalizar, relaciona mecanismo, exposición y respuesta.",
      "opening": "Dos envases de insulina tienen nombres y perfiles de acción diferentes.",
      "sections": [
        [
          "Insulina",
          "La insulina participa en el almacenamiento y utilización de nutrientes. Su efecto depende del tejido y del estado metabólico.",
          "La insulina participa en el uso y almacenamiento de nutrientes. La regulación de glucosa combina hormonas y disponibilidad de sustrato. Las formulaciones tienen perfiles distintos."
        ],
        [
          "Formulaciones",
          "Las insulinas difieren en perfil de acción, concentración y presentación. Conservación y uso se verifican en el folleto específico.",
          "Identifica principio activo y presentación. Contrasta concentración y folleto específico. Remite cualquier discrepancia al profesional responsable."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Dos envases de insulina tienen nombres y perfiles de acción diferentes.",
            "Identifica principio activo y presentación.",
            "Contrasta concentración y folleto específico.",
            "Remite cualquier discrepancia al profesional responsable."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Dos plumas contienen insulina glargina en concentraciones distintas. Se comprueba cada presentación y se solicita revisión profesional antes de cualquier cambio.",
            "Pregunta: ¿Qué permite comparar presentaciones?",
            "Respuesta: La información autorizada de cada producto. La información autorizada de cada producto. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La insulina participa en el uso y almacenamiento de nutrientes. La regulación de glucosa combina hormonas y disponibilidad de sustrato. Las formulaciones tienen perfiles distintos. Identifica principio activo y presentación. Contrasta concentración y folleto específico. Remite cualquier discrepancia al profesional responsable."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La insulina participa en el uso y almacenamiento de nutrientes. La regulación de glucosa combina hormonas y disponibilidad de sustrato. Las formulaciones tienen perfiles distintos."
        ],
        [
          "Resuelve el caso: Dos envases de insulina tienen nombres y perfiles de acción diferentes.",
          "Identifica principio activo y presentación. Contrasta concentración y folleto específico. Remite cualquier discrepancia al profesional responsable."
        ],
        [
          "Justifica la respuesta «La información autorizada de cada producto» frente a «Solo el nombre del principio activo».",
          "La información autorizada de cada producto. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Puede extrapolarse conservación tras apertura? Se verifica en el folleto de cada presentación.",
      "feedback": "Se verifica en el folleto de cada presentación.",
      "sources": [
        [
          "NCBI · Pharmacokinetics",
          "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
        ],
        [
          "NCBI · Pharmacodynamics",
          "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    },
    "Respiratorio y vías": {
      "goal": "Relacionar sitio de acción y forma farmacéutica. Al finalizar, relaciona mecanismo, exposición y respuesta.",
      "opening": "Una persona trae dos dispositivos de distinto diseño.",
      "sections": [
        [
          "Depósito",
          "En una formulación inhalada, el dispositivo y la técnica influyen en el depósito. Parte del producto puede quedar en boca o ser deglutida.",
          "La vía inhalada busca depósito en vías respiratorias. Dispositivo y técnica influyen en la cantidad que llega al sitio. Las formulaciones no son intercambiables automáticamente."
        ],
        [
          "Grupos",
          "Broncodilatadores y antiinflamatorios actúan sobre procesos distintos. La indicación y los riesgos dependen del producto y del plan profesional.",
          "Identifica producto y dispositivo. Consulta instrucciones autorizadas específicas. Solicita demostración supervisada al profesional competente."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una persona trae dos dispositivos de distinto diseño.",
            "Identifica producto y dispositivo.",
            "Consulta instrucciones autorizadas específicas.",
            "Solicita demostración supervisada al profesional competente."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Dos dispositivos entregan el mismo principio activo con instrucciones diferentes. La técnica de uno no se extrapola al otro.",
            "Pregunta: ¿Qué se comprueba al cambiar dispositivo?",
            "Respuesta: Las instrucciones específicas autorizadas. Las instrucciones específicas autorizadas. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La vía inhalada busca depósito en vías respiratorias. Dispositivo y técnica influyen en la cantidad que llega al sitio. Las formulaciones no son intercambiables automáticamente. Identifica producto y dispositivo. Consulta instrucciones autorizadas específicas. Solicita demostración supervisada al profesional competente."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La vía inhalada busca depósito en vías respiratorias. Dispositivo y técnica influyen en la cantidad que llega al sitio. Las formulaciones no son intercambiables automáticamente."
        ],
        [
          "Resuelve el caso: Una persona trae dos dispositivos de distinto diseño.",
          "Identifica producto y dispositivo. Consulta instrucciones autorizadas específicas. Solicita demostración supervisada al profesional competente."
        ],
        [
          "Justifica la respuesta «Las instrucciones específicas autorizadas» frente a «Solo el precio».",
          "Las instrucciones específicas autorizadas. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿La misma cantidad nominal asegura igual depósito? El depósito depende del diseño y la técnica.",
      "feedback": "El depósito depende del diseño y la técnica.",
      "sources": [
        [
          "NCBI · Pharmacokinetics",
          "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
        ],
        [
          "NCBI · Pharmacodynamics",
          "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    },
    "Farmacovigilancia": {
      "goal": "Distinguir sospecha y causalidad. Al finalizar, relaciona mecanismo, exposición y respuesta.",
      "opening": "Se refiere un síntoma después de iniciar un producto.",
      "sections": [
        [
          "Registro",
          "Una sospecha de reacción adversa se documenta con producto, cronología, manifestaciones y antecedentes pertinentes. Se protege la identidad.",
          "Una sospecha de reacción adversa se evalúa con cronología y antecedentes. La causalidad admite explicaciones alternativas. El sistema de vigilancia reúne reportes para detectar señales."
        ],
        [
          "Evaluación",
          "La relación temporal ayuda a evaluar, pero no demuestra causalidad. La notificación sigue el sistema oficial y los canales vigentes.",
          "Registra inicio, producto y otros antecedentes pertinentes. Distingue asociación temporal de causalidad. Canaliza el reporte según procedimiento."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Se refiere un síntoma después de iniciar un producto.",
            "Registra inicio, producto y otros antecedentes pertinentes.",
            "Distingue asociación temporal de causalidad.",
            "Canaliza el reporte según procedimiento."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Una manifestación aparece después de iniciar un producto. El registro incluye otros tratamientos y la incertidumbre sobre la causa.",
            "Pregunta: ¿Qué expresa la notificación?",
            "Respuesta: Una sospecha que requiere evaluación. Una sospecha que requiere evaluación. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Una sospecha de reacción adversa se evalúa con cronología y antecedentes. La causalidad admite explicaciones alternativas. El sistema de vigilancia reúne reportes para detectar señales. Registra inicio, producto y otros antecedentes pertinentes. Distingue asociación temporal de causalidad. Canaliza el reporte según procedimiento."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Una sospecha de reacción adversa se evalúa con cronología y antecedentes. La causalidad admite explicaciones alternativas. El sistema de vigilancia reúne reportes para detectar señales."
        ],
        [
          "Resuelve el caso: Se refiere un síntoma después de iniciar un producto.",
          "Registra inicio, producto y otros antecedentes pertinentes. Distingue asociación temporal de causalidad. Canaliza el reporte según procedimiento."
        ],
        [
          "Justifica la respuesta «Una sospecha que requiere evaluación» frente a «Causalidad demostrada».",
          "Una sospecha que requiere evaluación. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Es necesaria certeza causal para comunicar una sospecha? La sospecha puede notificarse según el canal correspondiente.",
      "feedback": "La sospecha puede notificarse según el canal correspondiente.",
      "sources": [
        [
          "NCBI · Pharmacokinetics",
          "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
        ],
        [
          "NCBI · Pharmacodynamics",
          "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    },
    "Sistema nervioso central": {
      "goal": "Distinguir sedación, analgesia y riesgos de combinación. Al finalizar, relaciona mecanismo, exposición y respuesta.",
      "opening": "Una lista incluye dos productos asociados a somnolencia.",
      "sections": [
        [
          "Señales neuronales",
          "La transmisión nerviosa depende de receptores y neurotransmisores. Los grupos que actúan sobre el sistema nervioso central tienen mecanismos y objetivos distintos.",
          "La sedación reduce alerta; la analgesia modifica experiencia de dolor. Algunos productos afectan ambas. La combinación de depresores del sistema nervioso puede aumentar riesgos."
        ],
        [
          "Efectos aditivos",
          "La combinación de sustancias sedantes puede aumentar somnolencia y depresión respiratoria. El riesgo depende de productos, exposición y condiciones individuales.",
          "Identifica productos y estado de uso. Revisa fuentes específicas sobre efectos conjuntos. Comunica la duda al profesional sin modificar tratamientos."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una lista incluye dos productos asociados a somnolencia.",
            "Identifica productos y estado de uso.",
            "Revisa fuentes específicas sobre efectos conjuntos.",
            "Comunica la duda al profesional sin modificar tratamientos."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "En un caso ficticio se detectan dos tratamientos sedantes. Se comunica la combinación al profesional para valorar el riesgo antes de dispensar.",
            "Pregunta: ¿Qué dato importa para revisar la combinación?",
            "Respuesta: Los tratamientos concomitantes. Los tratamientos concomitantes. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La sedación reduce alerta; la analgesia modifica experiencia de dolor. Algunos productos afectan ambas. La combinación de depresores del sistema nervioso puede aumentar riesgos. Identifica productos y estado de uso. Revisa fuentes específicas sobre efectos conjuntos. Comunica la duda al profesional sin modificar tratamientos."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La sedación reduce alerta; la analgesia modifica experiencia de dolor. Algunos productos afectan ambas. La combinación de depresores del sistema nervioso puede aumentar riesgos."
        ],
        [
          "Resuelve el caso: Una lista incluye dos productos asociados a somnolencia.",
          "Identifica productos y estado de uso. Revisa fuentes específicas sobre efectos conjuntos. Comunica la duda al profesional sin modificar tratamientos."
        ],
        [
          "Justifica la respuesta «Los tratamientos concomitantes» frente a «Solo la marca».",
          "Los tratamientos concomitantes. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Sedación y analgesia son equivalentes? Describen efectos diferentes.",
      "feedback": "Describen efectos diferentes.",
      "sources": [
        [
          "NCBI · Pharmacokinetics",
          "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
        ],
        [
          "NCBI · Pharmacodynamics",
          "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    },
    "Sistema digestivo": {
      "goal": "Distinguir mecanismos sobre secreción y motilidad. Al finalizar, relaciona mecanismo, exposición y respuesta.",
      "opening": "Una ficha agrupa productos que actúan sobre acidez y otros sobre motilidad.",
      "sections": [
        [
          "Secreción ácida",
          "Los inhibidores de la bomba de protones reducen secreción ácida al actuar sobre la bomba gástrica. Su efecto y uso dependen del producto.",
          "La secreción ácida depende de señales celulares. Diferentes grupos actúan sobre etapas distintas de esa secreción. La motilidad depende de circuitos y señales diversos."
        ],
        [
          "Motilidad",
          "Los medicamentos que modifican motilidad o secreción tienen indicaciones diferentes. Un síntoma digestivo aislado no determina el tratamiento.",
          "Clasifica por mecanismo declarado. Relaciona cada blanco con su efecto. Revisa indicaciones y advertencias específicas antes de interpretar utilidad."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una ficha agrupa productos que actúan sobre acidez y otros sobre motilidad.",
            "Clasifica por mecanismo declarado.",
            "Relaciona cada blanco con su efecto.",
            "Revisa indicaciones y advertencias específicas antes de interpretar utilidad."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "En una comparación, un producto reduce secreción y otro modifica motilidad. Ambos pueden asociarse a síntomas digestivos sin compartir mecanismo.",
            "Pregunta: ¿Qué describe el primero?",
            "Respuesta: Reducción de secreción ácida. Reducción de secreción ácida. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La secreción ácida depende de señales celulares. Diferentes grupos actúan sobre etapas distintas de esa secreción. La motilidad depende de circuitos y señales diversos. Clasifica por mecanismo declarado. Relaciona cada blanco con su efecto. Revisa indicaciones y advertencias específicas antes de interpretar utilidad."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La secreción ácida depende de señales celulares. Diferentes grupos actúan sobre etapas distintas de esa secreción. La motilidad depende de circuitos y señales diversos."
        ],
        [
          "Resuelve el caso: Una ficha agrupa productos que actúan sobre acidez y otros sobre motilidad.",
          "Clasifica por mecanismo declarado. Relaciona cada blanco con su efecto. Revisa indicaciones y advertencias específicas antes de interpretar utilidad."
        ],
        [
          "Justifica la respuesta «Reducción de secreción ácida» frente a «Aumento obligatorio de motilidad».",
          "Reducción de secreción ácida. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿La indicación de un grupo se aplica a todos? Se verifica producto y contexto específico.",
      "feedback": "Se verifica producto y contexto específico.",
      "sources": [
        [
          "NCBI · Pharmacokinetics",
          "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
        ],
        [
          "NCBI · Pharmacodynamics",
          "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    },
    "Antibacterianos y resistencia": {
      "goal": "Relacionar blancos bacterianos y susceptibilidad. Al finalizar, relaciona mecanismo, exposición y respuesta.",
      "opening": "Un informe de laboratorio muestra resistencia a un grupo y sensibilidad a otro.",
      "sections": [
        [
          "Blancos",
          "Los betalactámicos interfieren con la síntesis de pared bacteriana. Otros grupos actúan sobre síntesis de proteínas o ácidos nucleicos.",
          "Los antibacterianos pueden actuar sobre pared, síntesis proteica u otros blancos. La susceptibilidad varía por microorganismo y mecanismo. El uso apropiado requiere evaluación clínica."
        ],
        [
          "Selección",
          "La exposición puede favorecer poblaciones resistentes. La elección clínica depende de evaluación, susceptibilidad y guías vigentes.",
          "Lee organismo, muestra y criterios del informe. Distingue resultado in vitro y decisión clínica. Comunica al equipo responsable para valoración."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Un informe de laboratorio muestra resistencia a un grupo y sensibilidad a otro.",
            "Lee organismo, muestra y criterios del informe.",
            "Distingue resultado in vitro y decisión clínica.",
            "Comunica al equipo responsable para valoración."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Dos antibacterianos actúan sobre blancos distintos. Una bacteria resistente a uno no necesariamente es resistente al otro.",
            "Pregunta: ¿Qué ayuda a compararlos?",
            "Respuesta: El mecanismo y la susceptibilidad. El mecanismo y la susceptibilidad. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Los antibacterianos pueden actuar sobre pared, síntesis proteica u otros blancos. La susceptibilidad varía por microorganismo y mecanismo. El uso apropiado requiere evaluación clínica. Lee organismo, muestra y criterios del informe. Distingue resultado in vitro y decisión clínica. Comunica al equipo responsable para valoración."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Los antibacterianos pueden actuar sobre pared, síntesis proteica u otros blancos. La susceptibilidad varía por microorganismo y mecanismo. El uso apropiado requiere evaluación clínica."
        ],
        [
          "Resuelve el caso: Un informe de laboratorio muestra resistencia a un grupo y sensibilidad a otro.",
          "Lee organismo, muestra y criterios del informe. Distingue resultado in vitro y decisión clínica. Comunica al equipo responsable para valoración."
        ],
        [
          "Justifica la respuesta «El mecanismo y la susceptibilidad» frente a «Solo el nombre comercial».",
          "El mecanismo y la susceptibilidad. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿El resultado selecciona por sí solo una pauta? Se requiere contexto clínico, sitio y otras condiciones.",
      "feedback": "Se requiere contexto clínico, sitio y otras condiciones.",
      "sources": [
        [
          "NCBI · Pharmacokinetics",
          "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
        ],
        [
          "NCBI · Pharmacodynamics",
          "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    },
    "Dolor y analgesia": {
      "goal": "Distinguir mecanismos y límites de analgésicos. Al finalizar, relaciona mecanismo, exposición y respuesta.",
      "opening": "Dos productos comerciales contienen el mismo analgésico declarado.",
      "sections": [
        [
          "Grupos",
          "Los AINE reducen síntesis de prostaglandinas. Otros analgésicos tienen mecanismos diferentes; indicaciones y riesgos dependen de la formulación.",
          "Los analgésicos actúan mediante mecanismos diferentes. Los productos combinados pueden compartir componentes con otros envases. La evaluación de seguridad considera duplicaciones y antecedentes."
        ],
        [
          "Duplicación",
          "El riesgo gastrointestinal, renal y cardiovascular varía según producto y paciente. La suma de productos puede duplicar un principio activo.",
          "Compara principios activos y presentaciones. Identifica posible duplicación. Solicita revisión profesional de la lista completa."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Dos productos comerciales contienen el mismo analgésico declarado.",
            "Compara principios activos y presentaciones.",
            "Identifica posible duplicación.",
            "Solicita revisión profesional de la lista completa."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Dos envases de marcas distintas contienen el mismo principio activo. Se identifica la duplicación y se consulta al profesional responsable.",
            "Pregunta: ¿Qué dato permite detectar la duplicación?",
            "Respuesta: El principio activo. El principio activo. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Los analgésicos actúan mediante mecanismos diferentes. Los productos combinados pueden compartir componentes con otros envases. La evaluación de seguridad considera duplicaciones y antecedentes. Compara principios activos y presentaciones. Identifica posible duplicación. Solicita revisión profesional de la lista completa."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Los analgésicos actúan mediante mecanismos diferentes. Los productos combinados pueden compartir componentes con otros envases. La evaluación de seguridad considera duplicaciones y antecedentes."
        ],
        [
          "Resuelve el caso: Dos productos comerciales contienen el mismo analgésico declarado.",
          "Compara principios activos y presentaciones. Identifica posible duplicación. Solicita revisión profesional de la lista completa."
        ],
        [
          "Justifica la respuesta «El principio activo» frente a «Solo el color del envase».",
          "El principio activo. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿La marca permite descartar duplicación? La comparación requiere composición específica.",
      "feedback": "La comparación requiere composición específica.",
      "sources": [
        [
          "NCBI · Pharmacokinetics",
          "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
        ],
        [
          "NCBI · Pharmacodynamics",
          "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    },
    "Farmacología renal": {
      "goal": "Explicar cómo la función renal modifica exposición. Al finalizar, relaciona mecanismo, exposición y respuesta.",
      "opening": "La creatinina cambia rápidamente entre dos mediciones.",
      "sections": [
        [
          "Eliminación",
          "La eliminación renal puede ser importante para ciertos fármacos y metabolitos. Filtración y transporte tubular contribuyen de manera diferente.",
          "La eliminación renal puede influir en la exposición de algunos fármacos. Las estimaciones de función renal tienen supuestos. La relevancia depende del producto y contexto."
        ],
        [
          "Interpretación",
          "Las estimaciones de función renal tienen supuestos y limitaciones. Los ajustes se verifican por producto con el profesional responsable.",
          "Identifica la cronología. Reconoce que las estimaciones pueden perder fiabilidad en estado no estable. Solicita evaluación profesional de la información."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "La creatinina cambia rápidamente entre dos mediciones.",
            "Identifica la cronología.",
            "Reconoce que las estimaciones pueden perder fiabilidad en estado no estable.",
            "Solicita evaluación profesional de la información."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Una ficha indica eliminación renal relevante. Si cambia la función renal, la exposición puede cambiar; el ejemplo no determina una nueva dosis.",
            "Pregunta: ¿Qué corresponde ante esa duda?",
            "Respuesta: Revisar la ficha y consultar al profesional. Revisar la ficha y consultar al profesional. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La eliminación renal puede influir en la exposición de algunos fármacos. Las estimaciones de función renal tienen supuestos. La relevancia depende del producto y contexto. Identifica la cronología. Reconoce que las estimaciones pueden perder fiabilidad en estado no estable. Solicita evaluación profesional de la información."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La eliminación renal puede influir en la exposición de algunos fármacos. Las estimaciones de función renal tienen supuestos. La relevancia depende del producto y contexto."
        ],
        [
          "Resuelve el caso: La creatinina cambia rápidamente entre dos mediciones.",
          "Identifica la cronología. Reconoce que las estimaciones pueden perder fiabilidad en estado no estable. Solicita evaluación profesional de la información."
        ],
        [
          "Justifica la respuesta «Revisar la ficha y consultar al profesional» frente a «Aplicar un ajuste universal».",
          "Revisar la ficha y consultar al profesional. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Una cifra determina automáticamente la dosis? La decisión requiere ficha específica y evaluación clínica.",
      "feedback": "La decisión requiere ficha específica y evaluación clínica.",
      "sources": [
        [
          "NCBI · Pharmacokinetics",
          "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
        ],
        [
          "NCBI · Pharmacodynamics",
          "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    },
    "Farmacología endocrina": {
      "goal": "Relacionar hormonas y regulación metabólica. Al finalizar, relaciona mecanismo, exposición y respuesta.",
      "opening": "Dos fichas de hormona describen formas de liberación distintas.",
      "sections": [
        [
          "Regulación",
          "La insulina favorece utilización y almacenamiento de nutrientes. Las formulaciones difieren en perfil temporal y concentración.",
          "Las hormonas actúan mediante receptores y regulación por retroalimentación. La exposición depende de formulación y administración. Cambios de presentación requieren revisión específica."
        ],
        [
          "Presentación",
          "La identificación de concentración, dispositivo y conservación es esencial. Los cambios de producto requieren revisión profesional.",
          "Contrasta forma y concentración. Revisa las instrucciones autorizadas de cada una. Registra la diferencia para evaluación profesional."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Dos fichas de hormona describen formas de liberación distintas.",
            "Contrasta forma y concentración.",
            "Revisa las instrucciones autorizadas de cada una.",
            "Registra la diferencia para evaluación profesional."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Dos plumas de glargina indican concentraciones distintas. Se comprueban presentación e instrucciones antes de cualquier cambio.",
            "Pregunta: ¿Qué información se compara?",
            "Respuesta: La presentación y su folleto autorizado. La presentación y su folleto autorizado. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Las hormonas actúan mediante receptores y regulación por retroalimentación. La exposición depende de formulación y administración. Cambios de presentación requieren revisión específica. Contrasta forma y concentración. Revisa las instrucciones autorizadas de cada una. Registra la diferencia para evaluación profesional."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Las hormonas actúan mediante receptores y regulación por retroalimentación. La exposición depende de formulación y administración. Cambios de presentación requieren revisión específica."
        ],
        [
          "Resuelve el caso: Dos fichas de hormona describen formas de liberación distintas.",
          "Contrasta forma y concentración. Revisa las instrucciones autorizadas de cada una. Registra la diferencia para evaluación profesional."
        ],
        [
          "Justifica la respuesta «La presentación y su folleto autorizado» frente a «Solo la marca».",
          "La presentación y su folleto autorizado. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿La misma cantidad implica igual perfil? La formulación puede modificar la exposición.",
      "feedback": "La formulación puede modificar la exposición.",
      "sources": [
        [
          "NCBI · Pharmacokinetics",
          "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
        ],
        [
          "NCBI · Pharmacodynamics",
          "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    },
    "Interacciones cardiovasculares": {
      "goal": "Interpretar alertas sin convertirlas en pautas. Al finalizar, relaciona mecanismo, exposición y respuesta.",
      "opening": "Un listado contiene una alerta de interacción sin fuente ni fecha.",
      "sections": [
        [
          "Mecanismo",
          "Un AINE puede alterar la respuesta renal. Un IECA y un diurético afectan otros componentes de la regulación renal y del volumen.",
          "Una interacción puede modificar exposición o respuesta. La relevancia depende de productos y características de la persona. Las alertas requieren contraste específico."
        ],
        [
          "Evaluación",
          "La combinación puede elevar el riesgo de lesión renal aguda. Su relevancia depende de la persona y los productos y requiere evaluación profesional.",
          "Identifica los productos implicados. Contrasta evidencia y contexto. Comunica la incertidumbre al químico farmacéutico."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Un listado contiene una alerta de interacción sin fuente ni fecha.",
            "Identifica los productos implicados.",
            "Contrasta evidencia y contexto.",
            "Comunica la incertidumbre al químico farmacéutico."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Una receta ficticia incluye los tres grupos. Se comunica la alerta sin indicar suspensión o ajuste por cuenta propia.",
            "Pregunta: ¿Qué conclusión está respaldada?",
            "Respuesta: Puede aumentar el riesgo renal. Puede aumentar el riesgo renal. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Una interacción puede modificar exposición o respuesta. La relevancia depende de productos y características de la persona. Las alertas requieren contraste específico. Identifica los productos implicados. Contrasta evidencia y contexto. Comunica la incertidumbre al químico farmacéutico."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Una interacción puede modificar exposición o respuesta. La relevancia depende de productos y características de la persona. Las alertas requieren contraste específico."
        ],
        [
          "Resuelve el caso: Un listado contiene una alerta de interacción sin fuente ni fecha.",
          "Identifica los productos implicados. Contrasta evidencia y contexto. Comunica la incertidumbre al químico farmacéutico."
        ],
        [
          "Justifica la respuesta «Puede aumentar el riesgo renal» frente a «Siempre causa lesión renal».",
          "Puede aumentar el riesgo renal. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Una alerta confirma un evento adverso? Describe un riesgo potencial que requiere evaluación.",
      "feedback": "Describe un riesgo potencial que requiere evaluación.",
      "sources": [
        [
          "NCBI · Pharmacokinetics",
          "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
        ],
        [
          "NCBI · Pharmacodynamics",
          "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    },
    "Farmacocinética pediátrica": {
      "goal": "Distinguir unidades diarias y por toma. Al finalizar, relaciona mecanismo, exposición y respuesta.",
      "opening": "Un modelo abstracto usa 4 unidades/kg/día y masa de 15 kg en tres partes iguales.",
      "sections": [
        [
          "Maduración",
          "La composición corporal, las enzimas y la función renal cambian con el desarrollo. Los niños no son adultos de menor peso.",
          "La maduración modifica procesos de distribución y eliminación. Las expresiones por kilogramo y día difieren de las expresiones por toma. El cálculo no valida una pauta clínica."
        ],
        [
          "Unidades",
          "Una pauta en mg/kg/día difiere de mg/kg/toma. La presentación y los límites específicos se verifican en información autorizada.",
          "Multiplica para obtener 60 unidades/día. Divide el total por tres: 20 por parte. Comprueba que las tres partes suman 60."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Un modelo abstracto usa 4 unidades/kg/día y masa de 15 kg en tres partes iguales.",
            "Multiplica para obtener 60 unidades/día.",
            "Divide el total por tres: 20 por parte.",
            "Comprueba que las tres partes suman 60."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "En un ejercicio matemático, 12 mg/kg/día para 10 kg son 120 mg al día. Divididos en tres tomas iguales son 40 mg por toma.",
            "Pregunta: ¿Qué representan 120 mg en el ejemplo?",
            "Respuesta: El total diario del ejercicio. El total diario del ejercicio. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La maduración modifica procesos de distribución y eliminación. Las expresiones por kilogramo y día difieren de las expresiones por toma. El cálculo no valida una pauta clínica. Multiplica para obtener 60 unidades/día. Divide el total por tres: 20 por parte. Comprueba que las tres partes suman 60."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La maduración modifica procesos de distribución y eliminación. Las expresiones por kilogramo y día difieren de las expresiones por toma. El cálculo no valida una pauta clínica."
        ],
        [
          "Resuelve el caso: Un modelo abstracto usa 4 unidades/kg/día y masa de 15 kg en tres partes iguales.",
          "Multiplica para obtener 60 unidades/día. Divide el total por tres: 20 por parte. Comprueba que las tres partes suman 60."
        ],
        [
          "Justifica la respuesta «El total diario del ejercicio» frente a «Cada toma».",
          "El total diario del ejercicio. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué cambia si la tasa es por toma? La multiplicación produce cantidad por toma y el total diario depende de frecuencia.",
      "feedback": "La multiplicación produce cantidad por toma y el total diario depende de frecuencia.",
      "sources": [
        [
          "NCBI · Pharmacokinetics",
          "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
        ],
        [
          "NCBI · Pharmacodynamics",
          "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    },
    "Farmacogenética": {
      "goal": "Reconocer variación biológica y límites de predicción. Al finalizar, relaciona mecanismo, exposición y respuesta.",
      "opening": "Un informe ficticio describe una variante asociada a metabolismo reducido.",
      "sections": [
        [
          "Variantes",
          "Variantes genéticas pueden influir en enzimas, transportadores o blancos. La respuesta depende también de otros factores.",
          "Variantes genéticas pueden modificar enzimas o receptores. La respuesta depende también de ambiente, otros tratamientos y enfermedad. Una asociación genética no predice por sí sola el resultado individual."
        ],
        [
          "Interpretación",
          "Una variante no predice toda respuesta. Las recomendaciones específicas requieren evidencia y contexto clínico.",
          "Identifica la variante y el alcance de la evidencia. Revisa producto y fuente autorizada. Solicita interpretación profesional específica."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Un informe ficticio describe una variante asociada a metabolismo reducido.",
            "Identifica la variante y el alcance de la evidencia.",
            "Revisa producto y fuente autorizada.",
            "Solicita interpretación profesional específica."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Dos personas con el mismo genotipo pueden tener exposiciones distintas si reciben otros fármacos que modifican el metabolismo.",
            "Pregunta: ¿Qué impide una predicción universal?",
            "Respuesta: La influencia de otros factores. La influencia de otros factores. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Variantes genéticas pueden modificar enzimas o receptores. La respuesta depende también de ambiente, otros tratamientos y enfermedad. Una asociación genética no predice por sí sola el resultado individual. Identifica la variante y el alcance de la evidencia. Revisa producto y fuente autorizada. Solicita interpretación profesional específica."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Variantes genéticas pueden modificar enzimas o receptores. La respuesta depende también de ambiente, otros tratamientos y enfermedad. Una asociación genética no predice por sí sola el resultado individual."
        ],
        [
          "Resuelve el caso: Un informe ficticio describe una variante asociada a metabolismo reducido.",
          "Identifica la variante y el alcance de la evidencia. Revisa producto y fuente autorizada. Solicita interpretación profesional específica."
        ],
        [
          "Justifica la respuesta «La influencia de otros factores» frente a «Que las enzimas no existan».",
          "La influencia de otros factores. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué limita extrapolar la asociación? La población estudiada, el producto y otros factores de exposición.",
      "feedback": "La población estudiada, el producto y otros factores de exposición.",
      "sources": [
        [
          "NCBI · Pharmacokinetics",
          "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
        ],
        [
          "NCBI · Pharmacodynamics",
          "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    },
    "Lectura crítica de evidencia": {
      "goal": "Interpretar diferencias absolutas y relativas. Al finalizar, relaciona mecanismo, exposición y respuesta.",
      "opening": "Un estudio ficticio registra 10/100 eventos y otro grupo 5/100.",
      "sections": [
        [
          "Comparación",
          "Un ensayo compara grupos bajo condiciones definidas. El resultado depende de población, desenlace y duración del seguimiento.",
          "El riesgo absoluto expresa eventos sobre población. El riesgo relativo compara riesgos entre grupos. El diseño condiciona la inferencia causal."
        ],
        [
          "Riesgo absoluto",
          "Un cambio relativo debe leerse junto a la frecuencia inicial. La incertidumbre y los efectos adversos también importan.",
          "Calcula 10 % y 5 %. La diferencia absoluta es 5 puntos porcentuales. La razón del segundo al primero es 0,5; revisa diseño e incertidumbre."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Un estudio ficticio registra 10/100 eventos y otro grupo 5/100.",
            "Calcula 10 % y 5 %.",
            "La diferencia absoluta es 5 puntos porcentuales.",
            "La razón del segundo al primero es 0,5; revisa diseño e incertidumbre."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "En un ejemplo ficticio el evento pasa de 10 a 8 por cada 100. La diferencia absoluta es 2 por cada 100 y la reducción relativa es 20 %.",
            "Pregunta: ¿Cuál es la reducción absoluta del ejemplo?",
            "Respuesta: 2 puntos porcentuales. 2 puntos porcentuales. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "El riesgo absoluto expresa eventos sobre población. El riesgo relativo compara riesgos entre grupos. El diseño condiciona la inferencia causal. Calcula 10 % y 5 %. La diferencia absoluta es 5 puntos porcentuales. La razón del segundo al primero es 0,5; revisa diseño e incertidumbre."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "El riesgo absoluto expresa eventos sobre población. El riesgo relativo compara riesgos entre grupos. El diseño condiciona la inferencia causal."
        ],
        [
          "Resuelve el caso: Un estudio ficticio registra 10/100 eventos y otro grupo 5/100.",
          "Calcula 10 % y 5 %. La diferencia absoluta es 5 puntos porcentuales. La razón del segundo al primero es 0,5; revisa diseño e incertidumbre."
        ],
        [
          "Justifica la respuesta «2 puntos porcentuales» frente a «20 puntos porcentuales».",
          "2 puntos porcentuales. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué información falta para valorar aplicabilidad? Población, seguimiento, definición del evento y limitaciones del estudio.",
      "feedback": "Población, seguimiento, definición del evento y limitaciones del estudio.",
      "sources": [
        [
          "NCBI · Pharmacokinetics",
          "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
        ],
        [
          "NCBI · Pharmacodynamics",
          "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ]
      ]
    }
  },
  "proyectos": {
    "Problema y objetivo": {
      "goal": "Delimitar un proyecto verificable. Al finalizar, convierte un problema en un plan medible.",
      "opening": "Un equipo afirma que toda recepción tarda demasiado sin medirla.",
      "sections": [
        [
          "Problema",
          "Un problema se describe con evidencia y alcance. Un objetivo expresa un resultado observable dentro de un período.",
          "Un problema describe una brecha observable. Un objetivo delimita población, proceso y periodo. La línea base permite valorar una meta."
        ],
        [
          "Medición",
          "Un indicador requiere definición, fuente y denominador. Comparar períodos exige criterios estables.",
          "Define inicio y fin del proceso. Mide tiempos en un periodo. Formula una meta razonable a partir de la línea base."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Un equipo afirma que toda recepción tarda demasiado sin medirla.",
            "Define inicio y fin del proceso.",
            "Mide tiempos en un periodo.",
            "Formula una meta razonable a partir de la línea base."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "En un ejercicio hay 8 registros incompletos de 40. La proporción inicial es 20 %.",
            "Pregunta: ¿Qué indicador describe ese dato?",
            "Respuesta: 20 % de registros incompletos. 20 % de registros incompletos. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Un problema describe una brecha observable. Un objetivo delimita población, proceso y periodo. La línea base permite valorar una meta. Define inicio y fin del proceso. Mide tiempos en un periodo. Formula una meta razonable a partir de la línea base."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Un problema describe una brecha observable. Un objetivo delimita población, proceso y periodo. La línea base permite valorar una meta."
        ],
        [
          "Resuelve el caso: Un equipo afirma que toda recepción tarda demasiado sin medirla.",
          "Define inicio y fin del proceso. Mide tiempos en un periodo. Formula una meta razonable a partir de la línea base."
        ],
        [
          "Justifica la respuesta «20 % de registros incompletos» frente a «40 %».",
          "20 % de registros incompletos. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué evita una definición de inicio y fin? Comparar tiempos calculados con criterios distintos.",
      "feedback": "Comparar tiempos calculados con criterios distintos.",
      "sources": [
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ],
        [
          "OMS · Almacenamiento y distribución",
          "https://www.who.int/publications/m/item/trs-1025-annex-7/"
        ]
      ]
    },
    "Planificación y riesgos": {
      "goal": "Organizar tareas y dependencias. Al finalizar, convierte un problema en un plan medible.",
      "opening": "Una entrega depende de un proveedor único.",
      "sections": [
        [
          "Plan",
          "Una planificación identifica tareas, responsables, recursos y dependencias. Una tarea puede requerir que otra termine antes.",
          "Un plan distribuye tareas, recursos y dependencias. Un riesgo combina una situación posible y sus consecuencias. Cada control necesita responsable y seguimiento."
        ],
        [
          "Riesgo",
          "Registrar riesgos permite definir respuestas y responsables. Una estimación de riesgo no confirma que el evento ocurra.",
          "Identifica la dependencia. Estima impacto de una demora. Define una contingencia autorizada y un responsable de revisar plazos."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una entrega depende de un proveedor único.",
            "Identifica la dependencia.",
            "Estima impacto de una demora.",
            "Define una contingencia autorizada y un responsable de revisar plazos."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "La revisión de registros precede al análisis de indicadores.",
            "Pregunta: ¿Qué representa ese orden?",
            "Respuesta: Una dependencia. Una dependencia. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Un plan distribuye tareas, recursos y dependencias. Un riesgo combina una situación posible y sus consecuencias. Cada control necesita responsable y seguimiento. Identifica la dependencia. Estima impacto de una demora. Define una contingencia autorizada y un responsable de revisar plazos."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Un plan distribuye tareas, recursos y dependencias. Un riesgo combina una situación posible y sus consecuencias. Cada control necesita responsable y seguimiento."
        ],
        [
          "Resuelve el caso: Una entrega depende de un proveedor único.",
          "Identifica la dependencia. Estima impacto de una demora. Define una contingencia autorizada y un responsable de revisar plazos."
        ],
        [
          "Justifica la respuesta «Una dependencia» frente a «Una causalidad demostrada».",
          "Una dependencia. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué registra en la matriz? Riesgo, impacto, medida, responsable y fecha de revisión.",
      "feedback": "Riesgo, impacto, medida, responsable y fecha de revisión.",
      "sources": [
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ],
        [
          "OMS · Almacenamiento y distribución",
          "https://www.who.int/publications/m/item/trs-1025-annex-7/"
        ]
      ]
    },
    "Informe final": {
      "goal": "Presentar resultados con límites. Al finalizar, convierte un problema en un plan medible.",
      "opening": "Un piloto registra menos espera durante una semana.",
      "sections": [
        [
          "Método",
          "Un informe describe pregunta, método, datos y resultados. La procedencia de datos y las limitaciones deben quedar visibles.",
          "Un informe describe objetivo, método, resultados y limitaciones. Una conclusión debe corresponder a los datos. La presentación facilita reproducir el análisis."
        ],
        [
          "Conclusión",
          "Una asociación observada puede tener explicaciones alternativas. Un proyecto educativo no acredita una intervención clínica.",
          "Describe muestra y método. Presenta el cambio con unidades. Señala diferencias de carga y límites de la comparación."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Un piloto registra menos espera durante una semana.",
            "Describe muestra y método.",
            "Presenta el cambio con unidades.",
            "Señala diferencias de carga y límites de la comparación."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Un indicador mejora tras un cambio, pero también cambió el volumen de trabajo. Se informa esa limitación.",
            "Pregunta: ¿Qué evita sobreinterpretar?",
            "Respuesta: Declarar las limitaciones. Declarar las limitaciones. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Un informe describe objetivo, método, resultados y limitaciones. Una conclusión debe corresponder a los datos. La presentación facilita reproducir el análisis. Describe muestra y método. Presenta el cambio con unidades. Señala diferencias de carga y límites de la comparación."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Un informe describe objetivo, método, resultados y limitaciones. Una conclusión debe corresponder a los datos. La presentación facilita reproducir el análisis."
        ],
        [
          "Resuelve el caso: Un piloto registra menos espera durante una semana.",
          "Describe muestra y método. Presenta el cambio con unidades. Señala diferencias de carga y límites de la comparación."
        ],
        [
          "Justifica la respuesta «Declarar las limitaciones» frente a «Afirmar causalidad sin evidencia».",
          "Declarar las limitaciones. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Puede atribuir todo cambio al piloto? La comparación temporal admite explicaciones alternativas.",
      "feedback": "La comparación temporal admite explicaciones alternativas.",
      "sources": [
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ],
        [
          "OMS · Almacenamiento y distribución",
          "https://www.who.int/publications/m/item/trs-1025-annex-7/"
        ]
      ]
    },
    "Indicadores de mejora": {
      "goal": "Definir una medida reproducible. Al finalizar, convierte un problema en un plan medible.",
      "opening": "Los registros completos pasan de 30/40 a 36/40.",
      "sections": [
        [
          "Indicador",
          "Un indicador requiere numerador, denominador, período y fuente. Defina qué se cuenta para evitar cambios por criterios distintos.",
          "Un indicador especifica numerador, denominador, fuente y periodo. La comparación necesita definiciones estables. Una medida de equilibrio puede detectar efectos no deseados."
        ],
        [
          "Comparación",
          "Compare períodos semejantes y registre cambios de volumen o procedimiento. Una asociación temporal requiere análisis adicional.",
          "Calcula 75 % y 90 %. La diferencia es 15 puntos porcentuales. Revisa selección y contexto antes de interpretar."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Los registros completos pasan de 30/40 a 36/40.",
            "Calcula 75 % y 90 %.",
            "La diferencia es 15 puntos porcentuales.",
            "Revisa selección y contexto antes de interpretar."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "12 de 80 recepciones tienen discrepancias. La proporción es 15 %. Luego 6 de 75 equivalen a 8 %.",
            "Pregunta: ¿Cuál es la diferencia observada?",
            "Respuesta: 7 puntos porcentuales. 7 puntos porcentuales. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Un indicador especifica numerador, denominador, fuente y periodo. La comparación necesita definiciones estables. Una medida de equilibrio puede detectar efectos no deseados. Calcula 75 % y 90 %. La diferencia es 15 puntos porcentuales. Revisa selección y contexto antes de interpretar."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Un indicador especifica numerador, denominador, fuente y periodo. La comparación necesita definiciones estables. Una medida de equilibrio puede detectar efectos no deseados."
        ],
        [
          "Resuelve el caso: Los registros completos pasan de 30/40 a 36/40.",
          "Calcula 75 % y 90 %. La diferencia es 15 puntos porcentuales. Revisa selección y contexto antes de interpretar."
        ],
        [
          "Justifica la respuesta «7 puntos porcentuales» frente a «7 unidades».",
          "7 puntos porcentuales. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué mide una medida de equilibrio? Un posible efecto adverso del cambio sobre otro aspecto del proceso.",
      "feedback": "Un posible efecto adverso del cambio sobre otro aspecto del proceso.",
      "sources": [
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ],
        [
          "OMS · Almacenamiento y distribución",
          "https://www.who.int/publications/m/item/trs-1025-annex-7/"
        ]
      ]
    },
    "Plan de intervención": {
      "goal": "Organizar una prueba de cambio. Al finalizar, convierte un problema en un plan medible.",
      "opening": "Se propone una lista de verificación para un turno.",
      "sections": [
        [
          "Planificación",
          "Defina problema, alcance, responsables, recursos y criterio de éxito. Un objetivo medible permite revisar el resultado.",
          "Un cambio se prueba a escala definida y se mide con criterios previos. La revisión permite adaptar o detener la prueba. La documentación conserva decisiones y responsables."
        ],
        [
          "Ciclo",
          "Planificar, hacer, estudiar y actuar permite probar un cambio a pequeña escala y ajustar el siguiente ciclo según datos.",
          "Define objetivo y medida inicial. Prueba en un turno autorizado. Compara errores y tiempos antes de ampliar."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Se propone una lista de verificación para un turno.",
            "Define objetivo y medida inicial.",
            "Prueba en un turno autorizado.",
            "Compara errores y tiempos antes de ampliar."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Un equipo prueba una lista de verificación en un turno y compara discrepancias con su línea base, registrando cambios de volumen.",
            "Pregunta: ¿Qué sigue a la medición?",
            "Respuesta: Analizar resultados y ajustar. Analizar resultados y ajustar. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Un cambio se prueba a escala definida y se mide con criterios previos. La revisión permite adaptar o detener la prueba. La documentación conserva decisiones y responsables. Define objetivo y medida inicial. Prueba en un turno autorizado. Compara errores y tiempos antes de ampliar."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Un cambio se prueba a escala definida y se mide con criterios previos. La revisión permite adaptar o detener la prueba. La documentación conserva decisiones y responsables."
        ],
        [
          "Resuelve el caso: Se propone una lista de verificación para un turno.",
          "Define objetivo y medida inicial. Prueba en un turno autorizado. Compara errores y tiempos antes de ampliar."
        ],
        [
          "Justifica la respuesta «Analizar resultados y ajustar» frente a «Declarar causalidad automática».",
          "Analizar resultados y ajustar. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué decide tras el piloto? Con el responsable, revisa evidencia y decide adaptar, ampliar o detener.",
      "feedback": "Con el responsable, revisa evidencia y decide adaptar, ampliar o detener.",
      "sources": [
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ],
        [
          "OMS · Almacenamiento y distribución",
          "https://www.who.int/publications/m/item/trs-1025-annex-7/"
        ]
      ]
    }
  },
  "titulacion": {
    "Pregunta y alcance": {
      "goal": "Formular un problema investigable. Al finalizar, estructura una pregunta y un método reproducible.",
      "opening": "Un grupo propone estudiar todos los errores de farmacia del país.",
      "sections": [
        [
          "Pregunta",
          "Defina población, problema, contexto y período. Una pregunta delimitada permite identificar datos necesarios y límites éticos.",
          "Una pregunta de investigación delimita población, variable, periodo y ámbito. La factibilidad depende de acceso autorizado a datos. Una pregunta acotada orienta el método."
        ],
        [
          "Objetivo",
          "El objetivo indica qué se describirá o evaluará. Evite prometer efectos que el diseño no puede demostrar.",
          "Delimita un establecimiento y periodo. Define qué contará como discrepancia. Verifica acceso y requisitos éticos antes de recolectar."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Un grupo propone estudiar todos los errores de farmacia del país.",
            "Delimita un establecimiento y periodo.",
            "Define qué contará como discrepancia.",
            "Verifica acceso y requisitos éticos antes de recolectar."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Una pregunta sobre diferencias en recepción delimita un establecimiento y tres meses de registros autorizados.",
            "Pregunta: ¿Qué mejora la pregunta?",
            "Respuesta: Delimitar población y período. Delimitar población y período. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Una pregunta de investigación delimita población, variable, periodo y ámbito. La factibilidad depende de acceso autorizado a datos. Una pregunta acotada orienta el método. Delimita un establecimiento y periodo. Define qué contará como discrepancia. Verifica acceso y requisitos éticos antes de recolectar."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Una pregunta de investigación delimita población, variable, periodo y ámbito. La factibilidad depende de acceso autorizado a datos. Una pregunta acotada orienta el método."
        ],
        [
          "Resuelve el caso: Un grupo propone estudiar todos los errores de farmacia del país.",
          "Delimita un establecimiento y periodo. Define qué contará como discrepancia. Verifica acceso y requisitos éticos antes de recolectar."
        ],
        [
          "Justifica la respuesta «Delimitar población y período» frente a «Omitir el contexto».",
          "Delimitar población y período. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué hace reproducible la variable? Una definición operacional y reglas de inclusión explícitas.",
      "feedback": "Una definición operacional y reglas de inclusión explícitas.",
      "sources": [
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ],
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ]
      ]
    },
    "Método y ética": {
      "goal": "Diseñar una recolección responsable. Al finalizar, estructura una pregunta y un método reproducible.",
      "opening": "Un proyecto propone copiar fichas identificables a una carpeta compartida.",
      "sections": [
        [
          "Datos",
          "Defina variables, fuente y criterios de inclusión antes de medir. Una definición operacional explica cómo se contará cada evento.",
          "El método describe selección, medición y análisis. Los datos personales requieren resguardo y autorización pertinente. Las guías de reporte ayudan a comunicar el estudio."
        ],
        [
          "Protección",
          "Use datos autorizados y minimice identificadores. La aprobación institucional y ética depende del tipo de proyecto y las normas aplicables.",
          "Revisa autorizaciones y finalidad. Limita los datos a los necesarios. Define acceso, almacenamiento y eliminación conforme al procedimiento."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Un proyecto propone copiar fichas identificables a una carpeta compartida.",
            "Revisa autorizaciones y finalidad.",
            "Limita los datos a los necesarios.",
            "Define acceso, almacenamiento y eliminación conforme al procedimiento."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Para estudiar faltantes, defina si la unidad es pedido o línea de pedido. Mantenga la misma definición en todo el análisis.",
            "Pregunta: ¿Qué evita cambiar la definición a mitad del estudio?",
            "Respuesta: Comparaciones inconsistentes. Comparaciones inconsistentes. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "El método describe selección, medición y análisis. Los datos personales requieren resguardo y autorización pertinente. Las guías de reporte ayudan a comunicar el estudio. Revisa autorizaciones y finalidad. Limita los datos a los necesarios. Define acceso, almacenamiento y eliminación conforme al procedimiento."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "El método describe selección, medición y análisis. Los datos personales requieren resguardo y autorización pertinente. Las guías de reporte ayudan a comunicar el estudio."
        ],
        [
          "Resuelve el caso: Un proyecto propone copiar fichas identificables a una carpeta compartida.",
          "Revisa autorizaciones y finalidad. Limita los datos a los necesarios. Define acceso, almacenamiento y eliminación conforme al procedimiento."
        ],
        [
          "Justifica la respuesta «Comparaciones inconsistentes» frente a «Toda incertidumbre».",
          "Comparaciones inconsistentes. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Una lista de reporte sustituye evaluación ética? No; son procesos con propósitos distintos.",
      "feedback": "No; son procesos con propósitos distintos.",
      "sources": [
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ],
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ]
      ]
    },
    "Informe y defensa": {
      "goal": "Comunicar resultados con límites. Al finalizar, estructura una pregunta y un método reproducible.",
      "opening": "Una muestra de conveniencia muestra una asociación.",
      "sections": [
        [
          "Informe",
          "Presente método, resultados y limitaciones. Separe los datos observados de las explicaciones posibles y cite las fuentes utilizadas.",
          "La defensa comunica decisiones metodológicas y resultados. La incertidumbre y el sesgo delimitan las conclusiones. Las referencias permiten verificar afirmaciones."
        ],
        [
          "Defensa",
          "En la presentación, explique por qué eligió el indicador y qué no permite concluir. Una tabla necesita título, unidades y denominador.",
          "Describe cómo se seleccionó la muestra. Informa la asociación observada. Explica límites de generalización y causalidad."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una muestra de conveniencia muestra una asociación.",
            "Describe cómo se seleccionó la muestra.",
            "Informa la asociación observada.",
            "Explica límites de generalización y causalidad."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Una tasa baja después de una intervención. Informe el cambio observado y considere otras diferencias entre períodos.",
            "Pregunta: ¿Qué se concluye sin un diseño causal?",
            "Respuesta: Un cambio observado. Un cambio observado. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La defensa comunica decisiones metodológicas y resultados. La incertidumbre y el sesgo delimitan las conclusiones. Las referencias permiten verificar afirmaciones. Describe cómo se seleccionó la muestra. Informa la asociación observada. Explica límites de generalización y causalidad."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La defensa comunica decisiones metodológicas y resultados. La incertidumbre y el sesgo delimitan las conclusiones. Las referencias permiten verificar afirmaciones."
        ],
        [
          "Resuelve el caso: Una muestra de conveniencia muestra una asociación.",
          "Describe cómo se seleccionó la muestra. Informa la asociación observada. Explica límites de generalización y causalidad."
        ],
        [
          "Justifica la respuesta «Un cambio observado» frente a «Causalidad demostrada».",
          "Un cambio observado. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué responde ante una pregunta sobre causalidad? El diseño descrito requiere cautela y no demuestra por sí solo causalidad.",
      "feedback": "El diseño descrito requiere cautela y no demuestra por sí solo causalidad.",
      "sources": [
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ],
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ]
      ]
    }
  },
  "integracion": {
    "Recepción y trazabilidad de un pedido": {
      "goal": "Conciliar documentos y estado físico de un pedido. Al finalizar, coordina verificaciones entre etapas.",
      "opening": "Una guía identifica dos lotes y el conteo solo confirma uno.",
      "sections": [
        [
          "Conciliación",
          "Compare la orden de compra con la guía y el producto recibido. Registre nombre, forma, concentración, lote, vencimiento y cantidad. Una coincidencia de marca puede ocultar diferencias de presentación.",
          "La recepción integra identificación, conteo y condiciones de almacenamiento. La trazabilidad enlaza lote y movimiento. Un hallazgo requiere registro y resolución autorizada."
        ],
        [
          "Decisión",
          "Las unidades dañadas o con condiciones de transporte dudosas se separan según procedimiento. La discrepancia queda vinculada al documento de origen y a su responsable.",
          "Separa los lotes verificados. Compara cantidades por lote con la guía. Registra la discrepancia y consulta al responsable."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una guía identifica dos lotes y el conteo solo confirma uno.",
            "Separa los lotes verificados.",
            "Compara cantidades por lote con la guía.",
            "Registra la discrepancia y consulta al responsable."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Se pidieron 30 cajas de 10 mg y llegaron 28 de 10 mg más 2 de 20 mg. Hay 28 cajas de la presentación solicitada y una discrepancia que requiere aclaración.",
            "Pregunta: ¿Cuántas cajas coinciden con la presentación solicitada?",
            "Respuesta: 28. 28. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La recepción integra identificación, conteo y condiciones de almacenamiento. La trazabilidad enlaza lote y movimiento. Un hallazgo requiere registro y resolución autorizada. Separa los lotes verificados. Compara cantidades por lote con la guía. Registra la discrepancia y consulta al responsable."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La recepción integra identificación, conteo y condiciones de almacenamiento. La trazabilidad enlaza lote y movimiento. Un hallazgo requiere registro y resolución autorizada."
        ],
        [
          "Resuelve el caso: Una guía identifica dos lotes y el conteo solo confirma uno.",
          "Separa los lotes verificados. Compara cantidades por lote con la guía. Registra la discrepancia y consulta al responsable."
        ],
        [
          "Justifica la respuesta «28» frente a «30».",
          "28. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué queda pendiente? La identidad y cantidad del lote no confirmado.",
      "feedback": "La identidad y cantidad del lote no confirmado.",
      "sources": [
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ],
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ],
        [
          "OMS · Almacenamiento y distribución",
          "https://www.who.int/publications/m/item/trs-1025-annex-7/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "BCN · Código Sanitario",
          "https://www.bcn.cl/leychile/navegar?idNorma=5595"
        ]
      ]
    },
    "Dispensación con discrepancia": {
      "goal": "Distinguir identificación, validación y entrega. Al finalizar, coordina verificaciones entre etapas.",
      "opening": "La receta y el envase muestran concentraciones distintas.",
      "sections": [
        [
          "Lectura estructurada",
          "Identifique a la persona y al prescriptor según el procedimiento aplicable. Lea principio activo, concentración, forma, vía, cantidad e instrucciones. Revise duplicaciones y alertas con el profesional responsable.",
          "La dispensación requiere identificación y revisión de la indicación. Una discrepancia documental se canaliza al profesional responsable. La orientación se basa en información autorizada."
        ],
        [
          "Aclaración",
          "Cuando falta una unidad o hay dos interpretaciones posibles, detenga la entrega de esa línea hasta obtener aclaración autorizada. Documente la consulta y comunique la respuesta sin alterar la receta original.",
          "Detén el paso afectado. Contrasta la presentación y el documento original. Solicita aclaración autorizada y registra la resolución."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "La receta y el envase muestran concentraciones distintas.",
            "Detén el paso afectado.",
            "Contrasta la presentación y el documento original.",
            "Solicita aclaración autorizada y registra la resolución."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Una receta indica una cantidad sin unidad. La presentación existe en dos concentraciones. La consulta debe aclarar unidad y presentación antes de seleccionar el producto.",
            "Pregunta: ¿Qué dato permite resolver la discrepancia?",
            "Respuesta: La aclaración autorizada de la receta. La aclaración autorizada de la receta. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La dispensación requiere identificación y revisión de la indicación. Una discrepancia documental se canaliza al profesional responsable. La orientación se basa en información autorizada. Detén el paso afectado. Contrasta la presentación y el documento original. Solicita aclaración autorizada y registra la resolución."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La dispensación requiere identificación y revisión de la indicación. Una discrepancia documental se canaliza al profesional responsable. La orientación se basa en información autorizada."
        ],
        [
          "Resuelve el caso: La receta y el envase muestran concentraciones distintas.",
          "Detén el paso afectado. Contrasta la presentación y el documento original. Solicita aclaración autorizada y registra la resolución."
        ],
        [
          "Justifica la respuesta «La aclaración autorizada de la receta» frente a «El precio más bajo».",
          "La aclaración autorizada de la receta. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué no debe inferirse? La concentración pretendida por el prescriptor.",
      "feedback": "La concentración pretendida por el prescriptor.",
      "sources": [
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ],
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ],
        [
          "OMS · Almacenamiento y distribución",
          "https://www.who.int/publications/m/item/trs-1025-annex-7/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "BCN · Código Sanitario",
          "https://www.bcn.cl/leychile/navegar?idNorma=5595"
        ]
      ]
    },
    "Cadena de frío y contingencia": {
      "goal": "Interpretar un registro de temperatura con incertidumbre. Al finalizar, coordina verificaciones entre etapas.",
      "opening": "Un registrador deja un intervalo sin datos durante el traslado.",
      "sections": [
        [
          "Evidencia",
          "Identifique producto, lote, rango autorizado, tiempo fuera de rango y registro del sensor. Verifique si el sensor está calibrado y si el registro cubre todo el período.",
          "La cadena de frío mantiene condiciones específicas del producto. Un registro incompleto crea incertidumbre sobre exposición. La evaluación de aptitud requiere evidencia específica."
        ],
        [
          "Contención",
          "Separe el producto afectado y solicite evaluación según el procedimiento y la información del fabricante. Volver al rango no demuestra que se conserve la calidad.",
          "Identifica productos y periodo sin registro. Conserva evidencia disponible y segrega según procedimiento. Solicita evaluación del responsable."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Un registrador deja un intervalo sin datos durante el traslado.",
            "Identifica productos y periodo sin registro.",
            "Conserva evidencia disponible y segrega según procedimiento.",
            "Solicita evaluación del responsable."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Un sensor registra una excursión de duración desconocida. El lote queda retenido hasta evaluar la evidencia disponible y documentar la decisión.",
            "Pregunta: ¿Qué permite concluir el retorno al rango?",
            "Respuesta: Que la temperatura actual volvió al rango. Que la temperatura actual volvió al rango. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La cadena de frío mantiene condiciones específicas del producto. Un registro incompleto crea incertidumbre sobre exposición. La evaluación de aptitud requiere evidencia específica. Identifica productos y periodo sin registro. Conserva evidencia disponible y segrega según procedimiento. Solicita evaluación del responsable."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La cadena de frío mantiene condiciones específicas del producto. Un registro incompleto crea incertidumbre sobre exposición. La evaluación de aptitud requiere evidencia específica."
        ],
        [
          "Resuelve el caso: Un registrador deja un intervalo sin datos durante el traslado.",
          "Identifica productos y periodo sin registro. Conserva evidencia disponible y segrega según procedimiento. Solicita evaluación del responsable."
        ],
        [
          "Justifica la respuesta «Que la temperatura actual volvió al rango» frente a «Que el lote recuperó toda su actividad».",
          "Que la temperatura actual volvió al rango. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué demuestra la temperatura al recibir? Solo la condición medida en ese momento.",
      "feedback": "Solo la condición medida en ese momento.",
      "sources": [
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ],
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ],
        [
          "OMS · Almacenamiento y distribución",
          "https://www.who.int/publications/m/item/trs-1025-annex-7/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "BCN · Código Sanitario",
          "https://www.bcn.cl/leychile/navegar?idNorma=5595"
        ]
      ]
    },
    "Seguridad y notificación": {
      "goal": "Comunicar un incidente con datos útiles. Al finalizar, coordina verificaciones entre etapas.",
      "opening": "Se refiere malestar después de usar un producto y faltan fechas precisas.",
      "sections": [
        [
          "Cronología",
          "Un informe distingue lo observado, las acciones realizadas y las hipótesis. Registre hora, producto, lote, presentación y personas responsables según las reglas de privacidad.",
          "Un reporte útil separa hechos, sospechas y consecuencias observadas. La farmacovigilancia considera sospechas sin exigir causalidad confirmada. Los canales dependen del evento."
        ],
        [
          "Aprendizaje",
          "Analizar barreras ayuda a identificar fallas del sistema. Una alerta puede evitar un daño sin demostrar que hubo un evento adverso. Siga el canal institucional de notificación.",
          "Registra producto y cronología conocida. Declara datos pendientes. Comunica la sospecha por el canal autorizado según procedimiento."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Se refiere malestar después de usar un producto y faltan fechas precisas.",
            "Registra producto y cronología conocida.",
            "Declara datos pendientes.",
            "Comunica la sospecha por el canal autorizado según procedimiento."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Se detecta una concentración equivocada antes de entregar. Se registra la discrepancia y la barrera que la detectó, junto con las medidas tomadas.",
            "Pregunta: ¿Cómo se describe el hecho?",
            "Respuesta: Discrepancia detectada antes de la entrega. Discrepancia detectada antes de la entrega. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Un reporte útil separa hechos, sospechas y consecuencias observadas. La farmacovigilancia considera sospechas sin exigir causalidad confirmada. Los canales dependen del evento. Registra producto y cronología conocida. Declara datos pendientes. Comunica la sospecha por el canal autorizado según procedimiento."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Un reporte útil separa hechos, sospechas y consecuencias observadas. La farmacovigilancia considera sospechas sin exigir causalidad confirmada. Los canales dependen del evento."
        ],
        [
          "Resuelve el caso: Se refiere malestar después de usar un producto y faltan fechas precisas.",
          "Registra producto y cronología conocida. Declara datos pendientes. Comunica la sospecha por el canal autorizado según procedimiento."
        ],
        [
          "Justifica la respuesta «Discrepancia detectada antes de la entrega» frente a «Daño clínico confirmado».",
          "Discrepancia detectada antes de la entrega. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿La secuencia temporal prueba causalidad? Permite formular una sospecha que requiere evaluación.",
      "feedback": "Permite formular una sospecha que requiere evaluación.",
      "sources": [
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ],
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ],
        [
          "OMS · Almacenamiento y distribución",
          "https://www.who.int/publications/m/item/trs-1025-annex-7/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "BCN · Código Sanitario",
          "https://www.bcn.cl/leychile/navegar?idNorma=5595"
        ]
      ]
    },
    "Proyecto de mejora integrado": {
      "goal": "Evaluar una intervención con indicadores definidos. Al finalizar, coordina verificaciones entre etapas.",
      "opening": "Un equipo propone verificar lotes con una lista nueva.",
      "sections": [
        [
          "Medición",
          "Defina numerador, denominador, período y fuente antes de comparar resultados. La tasa de discrepancias puede expresarse por cada cien recepciones.",
          "Un proyecto integrado relaciona proceso, seguridad y medición. Los cambios deben ser autorizados y evaluados. La continuidad requiere responsables y registro."
        ],
        [
          "Interpretación",
          "Revise si el volumen, la mezcla de productos o la forma de registro cambiaron entre períodos. Una reducción observada orienta nuevas comprobaciones.",
          "Define discrepancias por recepción como indicador. Mide línea base y piloto con el mismo criterio. Revisa resultados y carga antes de decidir."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Un equipo propone verificar lotes con una lista nueva.",
            "Define discrepancias por recepción como indicador.",
            "Mide línea base y piloto con el mismo criterio.",
            "Revisa resultados y carga antes de decidir."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Antes hubo 12 discrepancias en 80 recepciones y después 6 en 75. Las proporciones son 15 % y 8 %, una diferencia de 7 puntos porcentuales.",
            "Pregunta: ¿Cuál es la diferencia observada?",
            "Respuesta: 7 puntos porcentuales. 7 puntos porcentuales. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Un proyecto integrado relaciona proceso, seguridad y medición. Los cambios deben ser autorizados y evaluados. La continuidad requiere responsables y registro. Define discrepancias por recepción como indicador. Mide línea base y piloto con el mismo criterio. Revisa resultados y carga antes de decidir."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Un proyecto integrado relaciona proceso, seguridad y medición. Los cambios deben ser autorizados y evaluados. La continuidad requiere responsables y registro."
        ],
        [
          "Resuelve el caso: Un equipo propone verificar lotes con una lista nueva.",
          "Define discrepancias por recepción como indicador. Mide línea base y piloto con el mismo criterio. Revisa resultados y carga antes de decidir."
        ],
        [
          "Justifica la respuesta «7 puntos porcentuales» frente a «7 % de las recepciones iniciales».",
          "7 puntos porcentuales. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué limita la atribución del cambio? La variación de volumen, personal y calidad de registros entre periodos.",
      "feedback": "La variación de volumen, personal y calidad de registros entre periodos.",
      "sources": [
        [
          "OMS/FIP · Buenas prácticas de farmacia",
          "https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf"
        ],
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ],
        [
          "OMS · Almacenamiento y distribución",
          "https://www.who.int/publications/m/item/trs-1025-annex-7/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "BCN · Código Sanitario",
          "https://www.bcn.cl/leychile/navegar?idNorma=5595"
        ]
      ]
    }
  },
  "farmacoterapia": {
    "Anticoagulantes y antiagregantes": {
      "goal": "Comparar mecanismos y riesgos de sangrado. Al finalizar, compara mecanismos y señales de seguridad.",
      "opening": "Una lista ficticia incluye un anticoagulante y un antiagregante.",
      "sections": [
        [
          "Hemostasia",
          "La agregación plaquetaria y la formación de fibrina participan en etapas relacionadas de la hemostasia. Los antiagregantes modifican la función de las plaquetas. Los anticoagulantes interfieren con factores de coagulación.",
          "Los anticoagulantes y antiagregantes afectan componentes distintos de la hemostasia. Ambos pueden asociarse con sangrado. La combinación requiere evaluación específica."
        ],
        [
          "Seguridad",
          "La combinación con otros productos que favorecen sangrado requiere revisión profesional. La información necesaria incluye indicación, productos, función renal y antecedentes. Un sangrado importante requiere atención urgente.",
          "Identifica productos y motivo documentado. Revisa señales de seguridad y antecedentes disponibles. Solicita revisión profesional sin alterar la pauta."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una lista ficticia incluye un anticoagulante y un antiagregante.",
            "Identifica productos y motivo documentado.",
            "Revisa señales de seguridad y antecedentes disponibles.",
            "Solicita revisión profesional sin alterar la pauta."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Una lista ficticia incluye warfarina y un AINE. Se reconoce una posible interacción con mayor riesgo de sangrado y se comunica al profesional para valoración.",
            "Pregunta: ¿Qué conclusión permite la lista por sí sola?",
            "Respuesta: Existe un riesgo que requiere revisión. Existe un riesgo que requiere revisión. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Los anticoagulantes y antiagregantes afectan componentes distintos de la hemostasia. Ambos pueden asociarse con sangrado. La combinación requiere evaluación específica. Identifica productos y motivo documentado. Revisa señales de seguridad y antecedentes disponibles. Solicita revisión profesional sin alterar la pauta."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Los anticoagulantes y antiagregantes afectan componentes distintos de la hemostasia. Ambos pueden asociarse con sangrado. La combinación requiere evaluación específica."
        ],
        [
          "Resuelve el caso: Una lista ficticia incluye un anticoagulante y un antiagregante.",
          "Identifica productos y motivo documentado. Revisa señales de seguridad y antecedentes disponibles. Solicita revisión profesional sin alterar la pauta."
        ],
        [
          "Justifica la respuesta «Existe un riesgo que requiere revisión» frente a «Hay sangrado confirmado».",
          "Existe un riesgo que requiere revisión. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿La combinación confirma sangrado? Indica una situación que requiere valoración de riesgo.",
      "feedback": "Indica una situación que requiere valoración de riesgo.",
      "sources": [
        [
          "NCBI · Pharmacodynamics",
          "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
        ],
        [
          "NCBI · Pharmacokinetics",
          "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ]
      ]
    },
    "Antihistamínicos": {
      "goal": "Relacionar selectividad y sedación. Al finalizar, compara mecanismos y señales de seguridad.",
      "opening": "Una persona pregunta si dos productos producen igual somnolencia.",
      "sections": [
        [
          "Receptores H1",
          "Los antihistamínicos H1 reducen respuestas mediadas por histamina en determinados tejidos. Algunos atraviesan la barrera hematoencefálica con mayor facilidad y pueden producir sedación.",
          "Los antihistamínicos H1 difieren en penetración al sistema nervioso central. La sedación varía por producto y persona. La orientación debe basarse en el folleto específico."
        ],
        [
          "Orientación",
          "La somnolencia y los efectos anticolinérgicos varían entre agentes. La revisión de otros depresores del sistema nervioso y actividades que requieren alerta ayuda a identificar riesgos.",
          "Identifica ambos principios activos. Consulta advertencias específicas. Comunica que la respuesta individual y las formulaciones importan."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una persona pregunta si dos productos producen igual somnolencia.",
            "Identifica ambos principios activos.",
            "Consulta advertencias específicas.",
            "Comunica que la respuesta individual y las formulaciones importan."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Una persona pregunta por un producto que podría producir somnolencia. Se revisa el folleto específico y se consulta al profesional sobre actividades y tratamientos concomitantes.",
            "Pregunta: ¿Qué se verifica para orientar sobre somnolencia?",
            "Respuesta: El producto y sus advertencias. El producto y sus advertencias. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Los antihistamínicos H1 difieren en penetración al sistema nervioso central. La sedación varía por producto y persona. La orientación debe basarse en el folleto específico. Identifica ambos principios activos. Consulta advertencias específicas. Comunica que la respuesta individual y las formulaciones importan."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Los antihistamínicos H1 difieren en penetración al sistema nervioso central. La sedación varía por producto y persona. La orientación debe basarse en el folleto específico."
        ],
        [
          "Resuelve el caso: Una persona pregunta si dos productos producen igual somnolencia.",
          "Identifica ambos principios activos. Consulta advertencias específicas. Comunica que la respuesta individual y las formulaciones importan."
        ],
        [
          "Justifica la respuesta «El producto y sus advertencias» frente a «Solo la marca».",
          "El producto y sus advertencias. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Puede prometerse ausencia de sedación? La evaluación requiere información específica y contexto.",
      "feedback": "La evaluación requiere información específica y contexto.",
      "sources": [
        [
          "NCBI · Pharmacodynamics",
          "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
        ],
        [
          "NCBI · Pharmacokinetics",
          "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ]
      ]
    },
    "Antidepresivos y señales de seguridad": {
      "goal": "Explicar diferencias entre mecanismos y seguimiento. Al finalizar, compara mecanismos y señales de seguridad.",
      "opening": "Una lista muestra un tratamiento nuevo y otro sin fecha de suspensión.",
      "sections": [
        [
          "Señalización",
          "Los inhibidores selectivos de recaptación de serotonina modifican la disponibilidad sináptica de serotonina. La respuesta clínica depende de adaptaciones y puede tardar en evaluarse.",
          "Los antidepresivos actúan sobre sistemas de señalización diferentes. La respuesta y los efectos adversos requieren seguimiento. Cambios bruscos pueden generar problemas según el producto."
        ],
        [
          "Seguimiento",
          "Las interacciones con otros agentes serotoninérgicos pueden aumentar el riesgo de toxicidad. La aparición de síntomas graves requiere evaluación urgente. Los cambios o suspensión deben gestionarse con el profesional.",
          "Reconstruye fechas y uso referido. Identifica una posible superposición. Solicita revisión profesional antes de inferir continuidad."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una lista muestra un tratamiento nuevo y otro sin fecha de suspensión.",
            "Reconstruye fechas y uso referido.",
            "Identifica una posible superposición.",
            "Solicita revisión profesional antes de inferir continuidad."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "En una lista aparece un antidepresivo y un segundo producto serotoninérgico. Se identifica la combinación y se solicita revisión de sus riesgos específicos.",
            "Pregunta: ¿Qué dato ayuda a revisar la interacción?",
            "Respuesta: Los principios activos concomitantes. Los principios activos concomitantes. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Los antidepresivos actúan sobre sistemas de señalización diferentes. La respuesta y los efectos adversos requieren seguimiento. Cambios bruscos pueden generar problemas según el producto. Reconstruye fechas y uso referido. Identifica una posible superposición. Solicita revisión profesional antes de inferir continuidad."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Los antidepresivos actúan sobre sistemas de señalización diferentes. La respuesta y los efectos adversos requieren seguimiento. Cambios bruscos pueden generar problemas según el producto."
        ],
        [
          "Resuelve el caso: Una lista muestra un tratamiento nuevo y otro sin fecha de suspensión.",
          "Reconstruye fechas y uso referido. Identifica una posible superposición. Solicita revisión profesional antes de inferir continuidad."
        ],
        [
          "Justifica la respuesta «Los principios activos concomitantes» frente a «Solo el precio».",
          "Los principios activos concomitantes. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué dato faltante es prioritario? El estado de uso autorizado de cada producto.",
      "feedback": "El estado de uso autorizado de cada producto.",
      "sources": [
        [
          "NCBI · Pharmacodynamics",
          "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
        ],
        [
          "NCBI · Pharmacokinetics",
          "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ]
      ]
    },
    "Tiroides y absorción": {
      "goal": "Relacionar administración y exposición de levotiroxina. Al finalizar, compara mecanismos y señales de seguridad.",
      "opening": "Una persona cambia el horario referido de varios productos.",
      "sections": [
        [
          "Hormona",
          "La levotiroxina es una forma de hormona tiroidea utilizada en sustitución. La absorción oral puede variar con alimentos y con productos que interfieren en el tubo digestivo.",
          "La exposición a levotiroxina puede variar con alimentos y otros productos. Las instrucciones dependen de la presentación. La interpretación integra seguimiento clínico y laboratorio."
        ],
        [
          "Interpretación",
          "Hierro y calcio pueden reducir la absorción de determinadas formulaciones. El horario y las instrucciones se verifican en el producto autorizado y con el profesional responsable.",
          "Registra productos y horarios declarados. Consulta información autorizada específica. Deriva la evaluación al profesional responsable."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una persona cambia el horario referido de varios productos.",
            "Registra productos y horarios declarados.",
            "Consulta información autorizada específica.",
            "Deriva la evaluación al profesional responsable."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Una persona registra levotiroxina y suplemento de hierro. Se identifica la posible interferencia y se consulta la información específica antes de orientar.",
            "Pregunta: ¿Qué se revisa antes de aconsejar horarios?",
            "Respuesta: Las instrucciones autorizadas y el plan profesional. Las instrucciones autorizadas y el plan profesional. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La exposición a levotiroxina puede variar con alimentos y otros productos. Las instrucciones dependen de la presentación. La interpretación integra seguimiento clínico y laboratorio. Registra productos y horarios declarados. Consulta información autorizada específica. Deriva la evaluación al profesional responsable."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La exposición a levotiroxina puede variar con alimentos y otros productos. Las instrucciones dependen de la presentación. La interpretación integra seguimiento clínico y laboratorio."
        ],
        [
          "Resuelve el caso: Una persona cambia el horario referido de varios productos.",
          "Registra productos y horarios declarados. Consulta información autorizada específica. Deriva la evaluación al profesional responsable."
        ],
        [
          "Justifica la respuesta «Las instrucciones autorizadas y el plan profesional» frente a «Un intervalo universal supuesto».",
          "Las instrucciones autorizadas y el plan profesional. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Una medición aislada determina el ajuste? Se requiere contexto y valoración profesional.",
      "feedback": "Se requiere contexto y valoración profesional.",
      "sources": [
        [
          "NCBI · Pharmacodynamics",
          "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
        ],
        [
          "NCBI · Pharmacokinetics",
          "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ]
      ]
    },
    "Diabetes y riesgo de hipoglucemia": {
      "goal": "Distinguir mecanismos de grupos usados en diabetes. Al finalizar, compara mecanismos y señales de seguridad.",
      "opening": "Una lista incompleta menciona un producto para diabetes y un episodio de malestar.",
      "sections": [
        [
          "Mecanismos",
          "La insulina facilita la utilización de glucosa en tejidos sensibles. Las sulfonilureas estimulan secreción de insulina en células beta. Otros grupos actúan sobre vías metabólicas diferentes.",
          "Los grupos usados en diabetes tienen mecanismos y riesgos distintos. Algunos pueden producir hipoglucemia. La interpretación requiere conocer productos, alimentación y contexto."
        ],
        [
          "Seguridad",
          "El riesgo de hipoglucemia depende del tratamiento y del contexto. Síntomas como sudoración o confusión requieren evaluación y actuación según el protocolo clínico vigente.",
          "Registra los datos disponibles. Evita atribuir el episodio a hipoglucemia sin evaluación. Canaliza la situación al profesional competente según urgencia."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una lista incompleta menciona un producto para diabetes y un episodio de malestar.",
            "Registra los datos disponibles.",
            "Evita atribuir el episodio a hipoglucemia sin evaluación.",
            "Canaliza la situación al profesional competente según urgencia."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "En un caso ficticio se registran insulina y una sulfonilurea. La combinación motiva revisar antecedentes de hipoglucemia y el plan de seguimiento con el equipo.",
            "Pregunta: ¿Qué permite concluir la combinación?",
            "Respuesta: Puede aumentar el riesgo de hipoglucemia. Puede aumentar el riesgo de hipoglucemia. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Los grupos usados en diabetes tienen mecanismos y riesgos distintos. Algunos pueden producir hipoglucemia. La interpretación requiere conocer productos, alimentación y contexto. Registra los datos disponibles. Evita atribuir el episodio a hipoglucemia sin evaluación. Canaliza la situación al profesional competente según urgencia."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Los grupos usados en diabetes tienen mecanismos y riesgos distintos. Algunos pueden producir hipoglucemia. La interpretación requiere conocer productos, alimentación y contexto."
        ],
        [
          "Resuelve el caso: Una lista incompleta menciona un producto para diabetes y un episodio de malestar.",
          "Registra los datos disponibles. Evita atribuir el episodio a hipoglucemia sin evaluación. Canaliza la situación al profesional competente según urgencia."
        ],
        [
          "Justifica la respuesta «Puede aumentar el riesgo de hipoglucemia» frente a «Demuestra hipoglucemia actual».",
          "Puede aumentar el riesgo de hipoglucemia. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué evidencia falta para atribuir causa? Mediciones y evaluación clínica pertinente.",
      "feedback": "Mediciones y evaluación clínica pertinente.",
      "sources": [
        [
          "NCBI · Pharmacodynamics",
          "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
        ],
        [
          "NCBI · Pharmacokinetics",
          "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ]
      ]
    },
    "Corticoides sistémicos": {
      "goal": "Relacionar exposición y efectos metabólicos. Al finalizar, compara mecanismos y señales de seguridad.",
      "opening": "Una lista registra un corticoide sin duración documentada.",
      "sections": [
        [
          "Acción",
          "Los glucocorticoides regulan expresión génica y modulan respuestas inflamatorias. También influyen en metabolismo de glucosa y función inmunitaria.",
          "Los corticoides sistémicos modifican respuestas inflamatorias y metabólicas. Los riesgos dependen de exposición y características personales. Los cambios de tratamiento requieren criterio profesional."
        ],
        [
          "Contexto",
          "El riesgo depende de exposición, duración y condiciones individuales. La supresión del eje suprarrenal puede ser relevante tras ciertos tratamientos. Los cambios requieren revisión profesional.",
          "Confirma producto, vía y duración. Revisa la indicación documentada. Solicita aclaración profesional de la información ausente."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una lista registra un corticoide sin duración documentada.",
            "Confirma producto, vía y duración.",
            "Revisa la indicación documentada.",
            "Solicita aclaración profesional de la información ausente."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Un registro muestra uso prolongado de un glucocorticoide y cambios de glucosa. Se comunica el contexto al profesional para evaluar seguimiento.",
            "Pregunta: ¿Qué información orienta el riesgo?",
            "Respuesta: Producto, duración y antecedentes. Producto, duración y antecedentes. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Los corticoides sistémicos modifican respuestas inflamatorias y metabólicas. Los riesgos dependen de exposición y características personales. Los cambios de tratamiento requieren criterio profesional. Confirma producto, vía y duración. Revisa la indicación documentada. Solicita aclaración profesional de la información ausente."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Los corticoides sistémicos modifican respuestas inflamatorias y metabólicas. Los riesgos dependen de exposición y características personales. Los cambios de tratamiento requieren criterio profesional."
        ],
        [
          "Resuelve el caso: Una lista registra un corticoide sin duración documentada.",
          "Confirma producto, vía y duración. Revisa la indicación documentada. Solicita aclaración profesional de la información ausente."
        ],
        [
          "Justifica la respuesta «Producto, duración y antecedentes» frente a «Solo la vía sin contexto».",
          "Producto, duración y antecedentes. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Por qué importa la duración? Influye en exposición y riesgos asociados.",
      "feedback": "Influye en exposición y riesgos asociados.",
      "sources": [
        [
          "NCBI · Pharmacodynamics",
          "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
        ],
        [
          "NCBI · Pharmacokinetics",
          "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ]
      ]
    },
    "Antifúngicos e interacciones": {
      "goal": "Reconocer diferencias de mecanismo. Al finalizar, compara mecanismos y señales de seguridad.",
      "opening": "Una alerta menciona interacción con un antifúngico sin identificar presentación.",
      "sections": [
        [
          "Blancos",
          "Los azoles interfieren con síntesis de ergosterol en hongos. Las equinocandinas actúan sobre la síntesis de glucano de pared. Los blancos y espectros difieren.",
          "Los antifúngicos actúan sobre blancos distintos. Algunos modifican enzimas que metabolizan otros productos. La relevancia depende de la combinación específica."
        ],
        [
          "Interacciones",
          "Algunos azoles inhiben enzimas humanas que metabolizan otros fármacos. La magnitud depende de los agentes concretos y de la vía de administración.",
          "Identifica principio activo y vía. Contrasta la fuente específica. Comunica la duda al químico farmacéutico."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una alerta menciona interacción con un antifúngico sin identificar presentación.",
            "Identifica principio activo y vía.",
            "Contrasta la fuente específica.",
            "Comunica la duda al químico farmacéutico."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Una lista incluye un azol sistémico y otros tratamientos. Se revisan interacciones específicas con el profesional antes de concluir seguridad.",
            "Pregunta: ¿Todos los antifúngicos tienen el mismo mecanismo?",
            "Respuesta: No. No. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Los antifúngicos actúan sobre blancos distintos. Algunos modifican enzimas que metabolizan otros productos. La relevancia depende de la combinación específica. Identifica principio activo y vía. Contrasta la fuente específica. Comunica la duda al químico farmacéutico."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Los antifúngicos actúan sobre blancos distintos. Algunos modifican enzimas que metabolizan otros productos. La relevancia depende de la combinación específica."
        ],
        [
          "Resuelve el caso: Una alerta menciona interacción con un antifúngico sin identificar presentación.",
          "Identifica principio activo y vía. Contrasta la fuente específica. Comunica la duda al químico farmacéutico."
        ],
        [
          "Justifica la respuesta «No» frente a «Sí, siempre».",
          "No. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Por qué importa la vía? La exposición sistémica puede diferir según formulación y vía.",
      "feedback": "La exposición sistémica puede diferir según formulación y vía.",
      "sources": [
        [
          "NCBI · Pharmacodynamics",
          "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
        ],
        [
          "NCBI · Pharmacokinetics",
          "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ]
      ]
    },
    "Antiepilépticos": {
      "goal": "Interpretar cambios de exposición y continuidad. Al finalizar, compara mecanismos y señales de seguridad.",
      "opening": "Un registro muestra un cambio de presentación sin aclaración.",
      "sections": [
        [
          "Mecanismos",
          "Los antiepilépticos pueden modificar canales iónicos o transmisión inhibitoria y excitatoria. Los mecanismos y perfiles de interacción varían entre sustancias.",
          "Los antiepilépticos difieren en mecanismos y perfiles de exposición. La continuidad y los cambios de formulación requieren atención. Las decisiones corresponden al equipo tratante."
        ],
        [
          "Seguimiento",
          "Algunos agentes inducen enzimas metabólicas y pueden modificar exposición a otros medicamentos. La continuidad y los cambios de tratamiento requieren valoración profesional.",
          "Compara forma y liberación. Verifica el documento de cambio. Solicita aclaración autorizada antes de asumir equivalencia."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Un registro muestra un cambio de presentación sin aclaración.",
            "Compara forma y liberación.",
            "Verifica el documento de cambio.",
            "Solicita aclaración autorizada antes de asumir equivalencia."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Se detecta una nueva prescripción en una persona con tratamiento antiepiléptico. Se revisa el principio activo y se comunica una posible interacción.",
            "Pregunta: ¿Qué se evita ante una alerta?",
            "Respuesta: Modificar el tratamiento por cuenta propia. Modificar el tratamiento por cuenta propia. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Los antiepilépticos difieren en mecanismos y perfiles de exposición. La continuidad y los cambios de formulación requieren atención. Las decisiones corresponden al equipo tratante. Compara forma y liberación. Verifica el documento de cambio. Solicita aclaración autorizada antes de asumir equivalencia."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Los antiepilépticos difieren en mecanismos y perfiles de exposición. La continuidad y los cambios de formulación requieren atención. Las decisiones corresponden al equipo tratante."
        ],
        [
          "Resuelve el caso: Un registro muestra un cambio de presentación sin aclaración.",
          "Compara forma y liberación. Verifica el documento de cambio. Solicita aclaración autorizada antes de asumir equivalencia."
        ],
        [
          "Justifica la respuesta «Modificar el tratamiento por cuenta propia» frente a «Consultar el producto».",
          "Modificar el tratamiento por cuenta propia. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué puede afectar un cambio de formulación? El perfil de liberación y exposición.",
      "feedback": "El perfil de liberación y exposición.",
      "sources": [
        [
          "NCBI · Pharmacodynamics",
          "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
        ],
        [
          "NCBI · Pharmacokinetics",
          "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ]
      ]
    },
    "Medicamentos y función hepática": {
      "goal": "Interpretar límites de la información disponible. Al finalizar, compara mecanismos y señales de seguridad.",
      "opening": "Un informe presenta un marcador hepático elevado sin antecedentes.",
      "sections": [
        [
          "Metabolismo",
          "El hígado transforma numerosos medicamentos. La enfermedad hepática puede alterar metabolismo, síntesis de proteínas y flujo sanguíneo. Los cambios no son uniformes entre productos.",
          "El hígado participa en metabolismo de muchos fármacos. Los indicadores de laboratorio describen aspectos diferentes. La relevancia para un producto depende de su eliminación y evidencia específica."
        ],
        [
          "Evaluación",
          "Las pruebas hepáticas aportan información distinta de la capacidad de eliminar un fármaco. Las recomendaciones específicas dependen de la ficha y de la valoración clínica.",
          "Identifica método y referencia del laboratorio. Reconoce el alcance limitado del dato. Solicita evaluación clínica y consulta la ficha específica."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Un informe presenta un marcador hepático elevado sin antecedentes.",
            "Identifica método y referencia del laboratorio.",
            "Reconoce el alcance limitado del dato.",
            "Solicita evaluación clínica y consulta la ficha específica."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Un resultado aislado está fuera de rango. Se registra el dato y se solicita revisión clínica; no se calcula una dosis universal a partir de esa cifra.",
            "Pregunta: ¿Una cifra aislada determina una pauta?",
            "Respuesta: No. No. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "El hígado participa en metabolismo de muchos fármacos. Los indicadores de laboratorio describen aspectos diferentes. La relevancia para un producto depende de su eliminación y evidencia específica. Identifica método y referencia del laboratorio. Reconoce el alcance limitado del dato. Solicita evaluación clínica y consulta la ficha específica."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "El hígado participa en metabolismo de muchos fármacos. Los indicadores de laboratorio describen aspectos diferentes. La relevancia para un producto depende de su eliminación y evidencia específica."
        ],
        [
          "Resuelve el caso: Un informe presenta un marcador hepático elevado sin antecedentes.",
          "Identifica método y referencia del laboratorio. Reconoce el alcance limitado del dato. Solicita evaluación clínica y consulta la ficha específica."
        ],
        [
          "Justifica la respuesta «No» frente a «Sí siempre».",
          "No. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Un marcador determina una dosis? La decisión requiere evaluación del producto y del contexto.",
      "feedback": "La decisión requiere evaluación del producto y del contexto.",
      "sources": [
        [
          "NCBI · Pharmacodynamics",
          "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
        ],
        [
          "NCBI · Pharmacokinetics",
          "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ]
      ]
    },
    "Embarazo y lactancia": {
      "goal": "Reconocer la necesidad de información específica. Al finalizar, compara mecanismos y señales de seguridad.",
      "opening": "Una consulta sobre lactancia menciona solo una marca.",
      "sections": [
        [
          "Exposición",
          "La exposición fetal depende de propiedades del producto y etapa de gestación. En lactancia, el paso a leche y la exposición del lactante dependen de múltiples factores.",
          "La exposición fetal o por leche depende de propiedades y condiciones específicas. El balance de riesgos considera también la enfermedad. La información varía según producto y etapa."
        ],
        [
          "Decisión",
          "La valoración considera beneficio, riesgo, alternativas y evidencia para el producto. Las categorías simplificadas pueden omitir detalles relevantes. Consulte información autorizada y al profesional.",
          "Identifica principio activo y presentación. Consulta fuentes autorizadas específicas. Remite el balance clínico al profesional competente."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una consulta sobre lactancia menciona solo una marca.",
            "Identifica principio activo y presentación.",
            "Consulta fuentes autorizadas específicas.",
            "Remite el balance clínico al profesional competente."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Una persona lactante pregunta por un medicamento. Se identifica producto, presentación y contexto y se deriva la evaluación al profesional responsable.",
            "Pregunta: ¿Qué permite una marca sola?",
            "Respuesta: Información insuficiente para valorar seguridad. Información insuficiente para valorar seguridad. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La exposición fetal o por leche depende de propiedades y condiciones específicas. El balance de riesgos considera también la enfermedad. La información varía según producto y etapa. Identifica principio activo y presentación. Consulta fuentes autorizadas específicas. Remite el balance clínico al profesional competente."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La exposición fetal o por leche depende de propiedades y condiciones específicas. El balance de riesgos considera también la enfermedad. La información varía según producto y etapa."
        ],
        [
          "Resuelve el caso: Una consulta sobre lactancia menciona solo una marca.",
          "Identifica principio activo y presentación. Consulta fuentes autorizadas específicas. Remite el balance clínico al profesional competente."
        ],
        [
          "Justifica la respuesta «Información insuficiente para valorar seguridad» frente a «Garantía de seguridad».",
          "Información insuficiente para valorar seguridad. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Puede extrapolarse desde otro producto? Se requiere evidencia pertinente a la sustancia y contexto.",
      "feedback": "Se requiere evidencia pertinente a la sustancia y contexto.",
      "sources": [
        [
          "NCBI · Pharmacodynamics",
          "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
        ],
        [
          "NCBI · Pharmacokinetics",
          "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ]
      ]
    },
    "Farmacoterapia en personas mayores": {
      "goal": "Relacionar cambios fisiológicos y polifarmacia. Al finalizar, compara mecanismos y señales de seguridad.",
      "opening": "Una persona presenta dos listas de tratamientos de fechas distintas.",
      "sections": [
        [
          "Cambios",
          "La composición corporal y la función renal pueden cambiar con la edad. La exposición también depende de enfermedades y medicamentos concomitantes.",
          "La función renal, composición corporal y múltiples tratamientos pueden modificar exposición y riesgo. La conciliación ayuda a identificar discrepancias. La edad por sí sola no define una pauta."
        ],
        [
          "Revisión",
          "La conciliación identifica duplicaciones, interacciones y dificultades de uso. La revisión profesional pondera beneficios, riesgos y objetivos de la persona.",
          "Compara fuentes y fechas. Identifica duplicaciones y datos pendientes. Solicita revisión profesional de la lista actual."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una persona presenta dos listas de tratamientos de fechas distintas.",
            "Compara fuentes y fechas.",
            "Identifica duplicaciones y datos pendientes.",
            "Solicita revisión profesional de la lista actual."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Una lista contiene dos marcas del mismo principio activo. Se confirma la posible duplicación con el profesional antes de cualquier cambio.",
            "Pregunta: ¿Qué dato revela la duplicación?",
            "Respuesta: El principio activo. El principio activo. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "La función renal, composición corporal y múltiples tratamientos pueden modificar exposición y riesgo. La conciliación ayuda a identificar discrepancias. La edad por sí sola no define una pauta. Compara fuentes y fechas. Identifica duplicaciones y datos pendientes. Solicita revisión profesional de la lista actual."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "La función renal, composición corporal y múltiples tratamientos pueden modificar exposición y riesgo. La conciliación ayuda a identificar discrepancias. La edad por sí sola no define una pauta."
        ],
        [
          "Resuelve el caso: Una persona presenta dos listas de tratamientos de fechas distintas.",
          "Compara fuentes y fechas. Identifica duplicaciones y datos pendientes. Solicita revisión profesional de la lista actual."
        ],
        [
          "Justifica la respuesta «El principio activo» frente a «Solo la marca».",
          "El principio activo. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Qué limita usar solo la edad? La variabilidad funcional y clínica entre personas.",
      "feedback": "La variabilidad funcional y clínica entre personas.",
      "sources": [
        [
          "NCBI · Pharmacodynamics",
          "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
        ],
        [
          "NCBI · Pharmacokinetics",
          "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ]
      ]
    },
    "Formas de liberación modificada": {
      "goal": "Relacionar formulación y exposición. Al finalizar, compara mecanismos y señales de seguridad.",
      "opening": "Una consulta propone triturar una forma de liberación modificada.",
      "sections": [
        [
          "Diseño",
          "Una matriz o recubrimiento puede modificar la velocidad o el sitio de liberación. La formulación influye en el perfil de concentración a lo largo del tiempo.",
          "Una formulación modificada cambia el perfil temporal de liberación. Triturar o dividir puede alterar ese perfil según el producto. La manipulación requiere instrucciones específicas."
        ],
        [
          "Manipulación",
          "Triturar o abrir una forma modificada puede alterar su comportamiento. La posibilidad de manipulación se verifica en las instrucciones del producto específico.",
          "Identifica producto y presentación. Consulta el folleto autorizado. Canaliza la duda al profesional antes de manipular."
        ]
      ],
      "examples": [
        [
          "Caso trabajado",
          [
            "Una consulta propone triturar una forma de liberación modificada.",
            "Identifica producto y presentación.",
            "Consulta el folleto autorizado.",
            "Canaliza la duda al profesional antes de manipular."
          ]
        ],
        [
          "Ejemplo del capítulo",
          [
            "Dos comprimidos contienen el mismo principio activo y tienen perfiles de liberación distintos. Se verifican sus presentaciones antes de comparar.",
            "Pregunta: ¿Qué se comprueba antes de triturar?",
            "Respuesta: Las instrucciones del producto específico. Las instrucciones del producto específico. Revisa la relación explicada en el capítulo y compárala con las otras opciones."
          ]
        ]
      ],
      "practice": [
        [
          "Resume el mecanismo y aplícalo al caso trabajado.",
          "Una formulación modificada cambia el perfil temporal de liberación. Triturar o dividir puede alterar ese perfil según el producto. La manipulación requiere instrucciones específicas. Identifica producto y presentación. Consulta el folleto autorizado. Canaliza la duda al profesional antes de manipular."
        ],
        [
          "Explica el mecanismo de la clase con tus palabras.",
          "Una formulación modificada cambia el perfil temporal de liberación. Triturar o dividir puede alterar ese perfil según el producto. La manipulación requiere instrucciones específicas."
        ],
        [
          "Resuelve el caso: Una consulta propone triturar una forma de liberación modificada.",
          "Identifica producto y presentación. Consulta el folleto autorizado. Canaliza la duda al profesional antes de manipular."
        ],
        [
          "Justifica la respuesta «Las instrucciones del producto específico» frente a «Solo la cantidad declarada».",
          "Las instrucciones del producto específico. Revisa la relación explicada en el capítulo y compárala con las otras opciones. Contrasta la alternativa con los datos del ejemplo."
        ]
      ],
      "takeaway": "¿Todas las formas admiten la misma manipulación? Las instrucciones dependen de cada presentación.",
      "feedback": "Las instrucciones dependen de cada presentación.",
      "sources": [
        [
          "NCBI · Pharmacodynamics",
          "https://www.ncbi.nlm.nih.gov/books/NBK507791/"
        ],
        [
          "NCBI · Pharmacokinetics",
          "https://www.ncbi.nlm.nih.gov/books/NBK557744/"
        ],
        [
          "ISP Chile · Guías técnicas",
          "https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/"
        ],
        [
          "OMS · Seguridad de la medicación",
          "https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10"
        ]
      ]
    }
  }
};
