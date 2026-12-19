import type { Lesson } from './lessons';

export const FISIOPATOLOGIA_LESSONS: Record<string, Lesson> = {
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
};
