// Material educativo procedente de los cuadernos y planes técnicos locales.
export type StudyResource = { weeks: string[][]; workshops: string[][]; notebooks: [string,string,string,string[],string[]][]; sections: {title:string;body:string}[]; sources: string[][] };
export const EXTENDED_STUDY_RESOURCES: Record<string, StudyResource> = {
  "quimica": {
    "weeks": [
      [
        "Átomos",
        "Un átomo neutro tiene 17 protones. ¿Cuántos electrones tiene y qué cambia si gana uno?",
        "Tiene 17 electrones; al ganar uno queda con carga −1 y conserva el elemento.",
        "Distingue protones, electrones y carga."
      ],
      [
        "Enlaces",
        "Compare un enlace entre átomos iguales y otro entre átomos de distinta electronegatividad.",
        "En el primero se comparte densidad de forma simétrica; en el segundo puede haber polaridad.",
        "Relaciona electronegatividad y distribución electrónica."
      ],
      [
        "Geometría",
        "Explique por qué los enlaces polares de una molécula no garantizan que toda ella sea polar.",
        "Los dipolos son vectores; una geometría simétrica puede cancelarlos.",
        "Distingue polaridad de enlace y molecular."
      ],
      [
        "Disolución",
        "Prediga qué información falta para comparar solubilidad de dos sólidos en agua.",
        "Importan estructura, temperatura y equilibrio experimental; la masa molecular sola resulta insuficiente.",
        "Explicita variables relevantes."
      ],
      [
        "Moles",
        "Calcule los moles de 18 g de agua usando masa molar 18 g/mol.",
        "18/18 = 1 mol.",
        "Usa unidades compatibles."
      ],
      [
        "Estequiometría",
        "En 2 A + B → C hay 6 mol de A y 4 mol de B. Determine el limitante.",
        "A permite 3 avances y B permite 4; A limita y se forman 3 mol de C.",
        "Compara cantidades divididas por coeficientes."
      ],
      [
        "Concentración",
        "Calcule molaridad de 0,05 mol en 250 mL de solución.",
        "250 mL = 0,250 L; 0,05/0,250 = 0,20 mol/L.",
        "Convierte volumen final a litros."
      ],
      [
        "Dilución",
        "Una solución modelo de 0,40 mol/L ocupa 100 mL. ¿Cuál será su concentración a 400 mL finales?",
        "C2 = 0,40 × 100/400 = 0,10 mol/L, sin pérdida ni reacción.",
        "Conserva cantidad de soluto."
      ],
      [
        "pH",
        "En un modelo ideal compare la actividad de protones a pH 3 y 5.",
        "A pH 3 es 100 veces mayor que a pH 5.",
        "Interpreta escala logarítmica."
      ],
      [
        "Amortiguación",
        "Explique qué componente de un tampón capta parte de un ácido añadido.",
        "La base conjugada acepta protones; su capacidad es limitada.",
        "Reconoce capacidad finita."
      ],
      [
        "Equilibrio",
        "Una reacción reversible está en equilibrio. ¿Se detienen las reacciones?",
        "Las velocidades directa e inversa se igualan; continúan a nivel molecular.",
        "Explica equilibrio dinámico."
      ],
      [
        "Biomoléculas",
        "Compare fosfolípido y proteína en una membrana.",
        "Los fosfolípidos forman una barrera anfipática; algunas proteínas facilitan transporte u otras funciones.",
        "Relaciona estructura y función."
      ],
      [
        "Integración",
        "Un estudiante mezcla 50 mL de solución con agua hasta 200 mL. La concentración inicial es 0,8 g/L. Calcule la final.",
        "0,8 × 50/200 = 0,2 g/L bajo conservación del soluto.",
        "Expone cálculo y supuesto."
      ],
      [
        "Interpretación",
        "Una muestra presenta pH menor tras añadir ácido. ¿Qué dato permitiría evaluar la capacidad amortiguadora?",
        "Compare cantidad de ácido añadida y cambio de pH con composición y volumen conocidos.",
        "Identifica datos necesarios."
      ],
      [
        "Revisión",
        "Corrija el cálculo 0,03 mol / 150 mL = 0,0002 mol/L.",
        "Debe convertir 150 mL a 0,150 L; resulta 0,20 mol/L.",
        "Detecta error de unidad."
      ],
      [
        "Síntesis",
        "Diseñe un mapa que conecte estructura, interacciones y solubilidad.",
        "Incluye grupos polares, geometría, interacciones con agua y temperatura como condición.",
        "Conecta conceptos y límites."
      ]
    ],
    "workshops": [
      [
        "Una solución modelo contiene 0,060 mol en 200 mL y se diluye hasta 500 mL.",
        "Calcule las concentraciones inicial y final y compruebe la conservación.",
        "0,060/0,200 = 0,30 mol/L; 0,060/0,500 = 0,12 mol/L. Los moles se conservan si no hay pérdidas.",
        "Distingue volumen final y cantidad de soluto."
      ],
      [
        "Dos sustancias tienen masa molecular similar. Una posee grupos polares y otra una región apolar extensa.",
        "Explique por qué pueden diferir en su solubilidad acuosa y qué mediría.",
        "Las interacciones con agua difieren. Mida solubilidad a temperatura controlada; estructura sola no determina un valor exacto.",
        "Relaciona estructura con interacción y reconoce límites."
      ]
    ],
    "notebooks": [
      [
        "Molaridad desde masa",
        "Una solución de aula contiene 5,85 g de NaCl en un volumen final de 0,500 L. Masa molar: 58,5 g/mol.",
        "Convierta masa a moles: n = 5,85/58,5 = 0,100 mol. Divida por el volumen final en litros: C = 0,100/0,500 = 0,200 mol/L.",
        [
          "Calcule los moles.",
          "Calcule la molaridad.",
          "¿Qué error produce usar 500 como litros?"
        ],
        [
          "0,100 mol.",
          "0,200 mol/L.",
          "El valor queda mil veces menor; convierta 500 mL a 0,500 L."
        ]
      ],
      [
        "Dilución de una solución modelo",
        "En un ejercicio se dispone de una solución de 0,80 mol/L. Se estudia obtener 100 mL a 0,20 mol/L, suponiendo conservación del soluto.",
        "Use C1 V1 = C2 V2. Despeje V1 = (0,20 × 100)/0,80 = 25 mL. El volumen final es 100 mL.",
        [
          "Calcule V1.",
          "¿Cuál es el factor de dilución?",
          "¿Qué supuesto utiliza?"
        ],
        [
          "25 mL.",
          "0,80/0,20 = 4.",
          "Se conserva la cantidad de soluto y se usa el volumen final."
        ]
      ],
      [
        "Escala de pH",
        "Dos soluciones acuosas ideales de aula tienen pH 4 y pH 6.",
        "El pH es el logaritmo negativo de la actividad de protones. Una diferencia de dos unidades corresponde a una razón de actividades de 10 elevado a 2.",
        [
          "¿Cuál tiene mayor actividad de protones?",
          "Calcule la razón.",
          "¿Puede deducir la cantidad total de ácido?"
        ],
        [
          "La de pH 4.",
          "100 veces respecto de pH 6.",
          "No. Se requieren composición, volumen y comportamiento ácido-base."
        ]
      ]
    ],
    "sections": [
      {
        "title": "Concentración y conservación",
        "body": "La molaridad expresa moles de soluto por litro de solución. En una dilución ideal sin pérdida ni reacción, los moles se conservan y cambia el volumen final. La relación C1V1 = C2V2 requiere unidades compatibles.\n\n**Ejemplo** Una solución modelo de 0,30 mol/L ocupa 100 mL. Al llevarla a 300 mL finales, C2 = 0,30 × 100/300 = 0,10 mol/L.\n\n**Consigna** Calcule C2 si 50 mL a 0,80 mol/L se llevan a 200 mL finales."
      },
      {
        "title": "Escala de pH",
        "body": "El pH se relaciona con el logaritmo negativo de la actividad de protones. En un modelo ideal diluido, una diferencia de una unidad corresponde a una razón de diez en actividad. Los tampones tienen capacidad limitada.\n\n**Ejemplo** Entre pH 4 y pH 6, la actividad de protones es cien veces mayor a pH 4.\n\n**Consigna** Compare pH 5 y pH 8 en el mismo modelo."
      },
      {
        "title": "Estructura y solubilidad",
        "body": "La solubilidad describe la cantidad que puede disolverse en equilibrio bajo condiciones definidas. Las interacciones entre soluto y medio, la temperatura y otras variables influyen. La polaridad orienta comparaciones y requiere considerar estructura y condiciones.\n\n**Ejemplo** Dos moléculas de masa similar tienen distinta distribución de grupos polares. Sus interacciones con agua pueden diferir.\n\n**Consigna** ¿Qué datos necesitaría para comparar solubilidad experimental?"
      }
    ],
    "sources": [
      [
        "OpenStax · Molaridad y dilución",
        "https://openstax.org/books/chemistry-2e/pages/3-3-molarity"
      ]
    ]
  },
  "matematica": {
    "weeks": [
      [
        "Unidades",
        "Convierta 0,75 g a mg.",
        "0,75 × 1000 = 750 mg.",
        "Muestra factor de conversión."
      ],
      [
        "Razones",
        "Compare 12 diferencias en 60 pedidos con 10 en 100.",
        "20 % frente a 10 %; el primero tiene mayor proporción.",
        "Usa denominador correcto."
      ],
      [
        "Porcentajes",
        "Una tasa baja de 20 % a 15 %. Calcule el cambio absoluto y relativo.",
        "Disminuye 5 puntos porcentuales y 25 % respecto de 20 %.",
        "Distingue puntos y cambio relativo."
      ],
      [
        "Proporciones",
        "Una mezcla académica contiene 2 g por 100 mL. ¿Cuánto hay en 35 mL?",
        "2 × 35/100 = 0,70 g si es uniforme.",
        "Expresa cantidad y supuesto."
      ],
      [
        "Ecuaciones",
        "Resuelva 3x + 4 = 19 y compruebe.",
        "x = 5; 3 × 5 + 4 = 19.",
        "Comprueba sustitución."
      ],
      [
        "Notación científica",
        "Escriba 0,00045 en notación científica.",
        "4,5 × 10⁻⁴.",
        "Mantiene magnitud y exponente."
      ],
      [
        "Media",
        "Calcule la media de 2, 4, 6 y 8.",
        "20/4 = 5.",
        "Identifica número de observaciones."
      ],
      [
        "Mediana",
        "Calcule la mediana de 1, 3, 4, 5 y 22.",
        "El valor central ordenado es 4.",
        "Ordena los datos."
      ],
      [
        "Dispersión",
        "Compare 4, 5, 6 con 1, 5, 9 usando rango.",
        "Los rangos son 2 y 8; ambas medias son 5.",
        "Distingue centro y dispersión."
      ],
      [
        "Muestreo",
        "Una encuesta incluye solo usuarios de la mañana. Identifique un límite.",
        "Puede omitir experiencias de otros turnos y sesgar la estimación.",
        "Reconoce selección de muestra."
      ],
      [
        "Probabilidad",
        "En 100 registros, 8 tienen una diferencia. Calcule la frecuencia relativa.",
        "8/100 = 0,08 o 8 %. Es una estimación observada.",
        "Evita generalizar sin supuestos."
      ],
      [
        "Tablas",
        "En 40 registros hay 12 del turno A. ¿Qué proporción representan?",
        "12/40 = 30 %.",
        "Explica parte y total."
      ],
      [
        "Integración",
        "Compare 9/90 y 6/60. ¿Son distintas las tasas?",
        "Ambas son 10 % aunque difieren los conteos.",
        "Normaliza por tamaño."
      ],
      [
        "Gráficos",
        "Una gráfica de barras empieza en 95 y compara 98 y 100. ¿Qué problema presenta?",
        "El eje truncado puede exagerar diferencias visuales. Revise escala y valores.",
        "Interpreta la escala."
      ],
      [
        "Revisión",
        "Corrija 2 g/100 mL = 2 mg/mL.",
        "2 g = 2000 mg; son 20 mg/mL.",
        "Convierte masa y volumen."
      ],
      [
        "Síntesis",
        "Diseñe una tabla para comparar dos periodos de atención.",
        "Incluye periodo, total, eventos, tasa y criterio común de registro.",
        "Organiza una comparación reproducible."
      ]
    ],
    "workshops": [
      [
        "Una bodega registra 12 diferencias en 80 entregas y luego 6 en 75.",
        "Calcule tasas, diferencia en puntos y cambio relativo.",
        "15 % y 8 %. Disminución de 7 puntos porcentuales y 7/15 ≈ 46,7 % respecto de la tasa inicial.",
        "Explicita denominadores y distingue cambios absolutos y relativos."
      ],
      [
        "Una gráfica de cinco tiempos muestra 2, 3, 3, 4 y 18 minutos de espera.",
        "Calcule media y mediana y explique el efecto del último dato.",
        "Media 30/5 = 6 minutos; mediana 3. El valor alto eleva la media; revise su contexto antes de excluirlo.",
        "Ordena datos y justifica el resumen elegido."
      ]
    ],
    "notebooks": [
      [
        "Centro y dispersión",
        "Los tiempos de cinco procesos simulados son 4, 5, 5, 6 y 15 minutos.",
        "Sume 35 y divida por 5 para obtener media 7. El valor central ordenado es 5. El rango es 15 − 4 = 11 minutos.",
        [
          "Calcule media y mediana.",
          "Calcule el rango.",
          "¿Por qué difieren media y mediana?"
        ],
        [
          "Media 7 y mediana 5 minutos.",
          "11 minutos.",
          "El valor 15 eleva la media."
        ]
      ],
      [
        "Porcentajes condicionados",
        "De 120 registros ficticios, 80 son del turno A. Entre los 80, 60 están completos.",
        "La proporción de registros completos del turno A usa 80 como denominador. Para la proporción sobre todos los registros se usa 120.",
        [
          "Calcule el porcentaje dentro de A.",
          "Calcule la proporción sobre el total.",
          "Explique el cambio de denominador."
        ],
        [
          "60/80 × 100 = 75 %.",
          "60/120 × 100 = 50 %.",
          "Las preguntas se refieren a poblaciones distintas."
        ]
      ],
      [
        "Tasa y unidades",
        "Un proceso simulado completa 18 revisiones en 45 minutos a ritmo constante.",
        "La tasa es 18/45 = 0,4 revisiones por minuto. Multiplique por 60 para expresar el ritmo por hora. La extrapolación supone continuidad.",
        [
          "Calcule revisiones por hora.",
          "Estime revisiones en 90 minutos.",
          "Mencione un límite del modelo."
        ],
        [
          "24 revisiones/hora.",
          "36 revisiones.",
          "Las interrupciones y la complejidad pueden cambiar la tasa."
        ]
      ]
    ],
    "sections": [
      {
        "title": "Análisis dimensional",
        "body": "Una conversión multiplica por una razón equivalente a uno. Escribir unidades permite comprobar cancelaciones. La concentración masa/volumen se distingue de la cantidad total de masa.\n\n**Ejemplo** Una solución académica de 2 g/100 mL equivale a 2000 mg/100 mL = 20 mg/mL.\n\n**Consigna** Convierta 0,6 g/100 mL a mg/mL."
      },
      {
        "title": "Cambios de proporción",
        "body": "Una proporción divide eventos por unidades elegibles. La diferencia en puntos porcentuales resta porcentajes. El cambio relativo divide esa diferencia por el valor inicial.\n\n**Ejemplo** Una tasa pasa de 20 % a 15 %. La disminución es 5 puntos porcentuales y 25 % respecto de 20 %.\n\n**Consigna** Una tasa pasa de 12 % a 9 %. Calcule ambos cambios."
      },
      {
        "title": "Centro y dispersión",
        "body": "La media resume el total dividido por el número de observaciones. La mediana es el centro de los datos ordenados. El rango describe la diferencia entre máximo y mínimo y puede ser sensible a valores extremos.\n\n**Ejemplo** En 2, 3, 4, 5 y 21 la media es 7 y la mediana 4. El rango es 19.\n\n**Consigna** Calcule media, mediana y rango de 1, 2, 3, 4 y 10."
      }
    ],
    "sources": [
      [
        "OpenStax · Estadística descriptiva",
        "https://openstax.org/books/introductory-statistics-2e/pages/2-8-descriptive-statistics"
      ]
    ]
  },
  "anatomia": {
    "weeks": [
      [
        "Organización",
        "Ordene célula, órgano, tejido y sistema.",
        "Célula, tejido, órgano y sistema.",
        "Reconoce niveles de organización."
      ],
      [
        "Homeostasis",
        "Describa un circuito de retroalimentación negativa.",
        "Un sensor detecta desviación y un sistema integrador coordina efectores que la reducen.",
        "Identifica variable y respuesta."
      ],
      [
        "Membrana",
        "Compare difusión simple y transporte activo.",
        "La difusión sigue gradiente; el transporte activo requiere energía directa o indirecta.",
        "Distingue gradiente y energía."
      ],
      [
        "Ósmosis",
        "Una célula está en medio hipotónico respecto de su interior. ¿Qué tendencia tiene el agua?",
        "Tiende a entrar si la membrana permite el paso de agua y los solutos relevantes no cruzan libremente.",
        "Explicita la selectividad."
      ],
      [
        "Circulación",
        "Trace el circuito desde ventrículo derecho hasta aurícula izquierda.",
        "Arterias pulmonares, capilares pulmonares, venas pulmonares y aurícula izquierda.",
        "Mantiene el orden anatómico."
      ],
      [
        "Respiración",
        "Ubique el intercambio de gases y describa su principio.",
        "Ocurre en la barrera alveolocapilar por gradientes de presión parcial.",
        "Relaciona estructura y función."
      ],
      [
        "Riñón",
        "Distinga filtración, reabsorción y secreción tubular.",
        "Filtración al espacio capsular; reabsorción hacia sangre; secreción al túbulo.",
        "Indica direcciones."
      ],
      [
        "Balance renal",
        "Un modelo filtra 100 unidades, reabsorbe 80 y secreta 5. Calcule excreción.",
        "100 − 80 + 5 = 25 unidades en el mismo intervalo.",
        "Aplica balance con signos."
      ],
      [
        "Digestión",
        "Explique por qué superficie intestinal y absorción se relacionan.",
        "Pliegues y vellosidades aumentan superficie; transportadores y barrera también influyen.",
        "Evita atribuir todo a superficie."
      ],
      [
        "Endocrino",
        "Compare señal hormonal y señal nerviosa.",
        "Las hormonas circulan hacia tejidos con receptores; las señales nerviosas viajan por neuronas y sinapsis.",
        "Distingue vías sin absolutizar tiempos."
      ],
      [
        "Sistema nervioso",
        "Describa un arco reflejo básico.",
        "Receptor, vía aferente, integración, vía eferente y efector.",
        "Ordena componentes funcionales."
      ],
      [
        "Tejidos",
        "Distinga epitelio y tejido conectivo.",
        "El epitelio forma barreras y revestimientos; el conectivo aporta soporte y matriz.",
        "Relaciona organización y función."
      ],
      [
        "Integración",
        "Explique cómo la circulación conecta pulmón y tejidos.",
        "Transporta gases entre intercambio pulmonar y capilares sistémicos.",
        "Integra dos circuitos."
      ],
      [
        "Regulación",
        "¿Por qué la temperatura corporal no es siempre exactamente 37 °C?",
        "Varía con ritmo, actividad y ambiente dentro de condiciones fisiológicas.",
        "Reconoce variabilidad."
      ],
      [
        "Revisión",
        "Corrija la frase «todas las arterias llevan sangre oxigenada».",
        "Las arterias salen del corazón; las pulmonares llevan sangre relativamente desoxigenada.",
        "Define por dirección."
      ],
      [
        "Síntesis",
        "Dibuje una nefrona y marque el recorrido del filtrado.",
        "Incluye espacio capsular, túbulos y conducto colector, con intercambio hacia capilares.",
        "Representa recorrido y procesos."
      ]
    ],
    "workshops": [
      [
        "En un esquema se observa filtración renal, recuperación tubular y eliminación.",
        "Dibuje el recorrido y explique las direcciones de transporte.",
        "La filtración lleva líquido al espacio capsular; la reabsorción recupera sustancias hacia sangre y la secreción las lleva al túbulo.",
        "Ubica estructuras y distingue dirección de cada proceso."
      ],
      [
        "Un estudiante afirma que la temperatura corporal siempre es exactamente 37 °C.",
        "Corrija la afirmación mediante un circuito de regulación.",
        "La temperatura varía según condiciones. Sensores y centros integradores coordinan efectores que limitan desviaciones.",
        "Identifica variable, detección, respuesta y variación."
      ]
    ],
    "notebooks": [
      [
        "Gasto cardíaco",
        "En un modelo fisiológico se consideran 70 latidos/min y 70 mL por latido.",
        "El gasto cardíaco es frecuencia por volumen sistólico. Multiplique 70 × 70 = 4 900 mL/min y convierta a 4,9 L/min.",
        [
          "Calcule el gasto.",
          "¿Qué ocurre si cambia el volumen sistólico?",
          "¿Es una medición de una persona real?"
        ],
        [
          "4,9 L/min.",
          "A frecuencia constante, el gasto cambia proporcionalmente.",
          "No. Son valores de un modelo educativo."
        ]
      ],
      [
        "Balance de un soluto renal",
        "En un modelo se filtran 80 unidades/min de un soluto, se reabsorben 50 y se secretan 4.",
        "La excreción neta es filtración menos reabsorción más secreción. Mantenga unidades y periodo iguales.",
        [
          "Calcule la excreción.",
          "¿Qué ocurre si la secreción es cero?",
          "¿Obtiene así la concentración urinaria?"
        ],
        [
          "80 − 50 + 4 = 34 unidades/min.",
          "30 unidades/min.",
          "Falta el flujo urinario para obtener concentración."
        ]
      ],
      [
        "Ventilación minuto",
        "Un modelo utiliza 12 respiraciones/min y un volumen corriente de 0,5 L.",
        "La ventilación minuto es frecuencia por volumen corriente. El espacio muerto afecta la ventilación alveolar y requiere información adicional.",
        [
          "Calcule ventilación minuto.",
          "Si la frecuencia es 15, calcule el nuevo valor.",
          "¿Qué falta para ventilación alveolar?"
        ],
        [
          "6 L/min.",
          "7,5 L/min con igual volumen corriente.",
          "El volumen de espacio muerto por respiración."
        ]
      ]
    ],
    "sections": [
      {
        "title": "Circuito pulmonar",
        "body": "La sangre sale del ventrículo derecho hacia arterias pulmonares, atraviesa capilares pulmonares y vuelve por venas pulmonares a la aurícula izquierda. El intercambio gaseoso ocurre a través de la barrera alveolocapilar según gradientes.\n\n**Ejemplo** Una arteria se define por salir del corazón. Las arterias pulmonares transportan sangre relativamente desoxigenada.\n\n**Consigna** Dibuje el circuito y marque dónde ocurre el intercambio."
      },
      {
        "title": "Balance renal de solutos",
        "body": "La filtración lleva líquido al espacio capsular. La reabsorción devuelve sustancias hacia sangre y la secreción incorpora sustancias al túbulo. El balance de excreción considera filtración menos reabsorción más secreción para un soluto.\n\n**Ejemplo** Si se filtran 100 unidades/min, se reabsorben 70 y se secretan 10, se excretan 40 unidades/min.\n\n**Consigna** Calcule excreción con 80 filtradas, 50 reabsorbidas y 5 secretadas por minuto."
      },
      {
        "title": "Retroalimentación",
        "body": "La retroalimentación negativa limita una desviación de una variable regulada. Sensores y centros integradores coordinan efectores. La variable puede fluctuar dentro de un rango fisiológico.\n\n**Ejemplo** Ante aumento de temperatura, respuestas como sudoración pueden favorecer pérdida de calor según el ambiente.\n\n**Consigna** Identifique variable, detección y respuesta en el ejemplo."
      }
    ],
    "sources": [
      [
        "OpenStax · Formación de orina",
        "https://openstax.org/books/anatomy-and-physiology-2e/pages/25-5-physiology-of-urine-formation"
      ]
    ]
  },
  "salud": {
    "weeks": [
      [
        "Red",
        "Describa una función de atención primaria.",
        "Promoción, prevención y seguimiento según organización local.",
        "Relaciona función y nivel."
      ],
      [
        "Niveles",
        "Distinga referencia y contrarreferencia.",
        "Una comunica necesidad de atención; la otra devuelve información para continuidad.",
        "Identifica dirección del flujo."
      ],
      [
        "Acceso",
        "Una persona desconoce dónde iniciar una consulta. ¿Qué debe verificar?",
        "Consulte la red y canales oficiales según necesidad y territorio.",
        "Usa información vigente."
      ],
      [
        "Red pública",
        "Trace un recorrido ficticio desde atención primaria a especialidad.",
        "Incluya evaluación, derivación según criterio y retorno de información.",
        "Explicita coordinación."
      ],
      [
        "Garantías",
        "¿Puede prometer cobertura a partir del nombre de una enfermedad?",
        "Debe verificar condiciones, prestación y normativa vigente en fuente oficial.",
        "Evita prometer sin verificar."
      ],
      [
        "Instituciones",
        "Distinga autoridad sanitaria y establecimiento asistencial.",
        "La autoridad ejerce funciones regulatorias; el establecimiento presta servicios según su ámbito.",
        "Identifica funciones."
      ],
      [
        "Prevención",
        "Proponga un ejemplo de prevención primaria.",
        "Una acción que reduce riesgo antes de enfermedad, como vacunación según programa vigente.",
        "Distingue momento preventivo."
      ],
      [
        "Continuidad",
        "Prepare un traspaso tras un alta ficticia.",
        "Incluya información pertinente, plan registrado y responsable de seguimiento.",
        "Protege datos y continuidad."
      ],
      [
        "Equidad",
        "Dos localidades tienen distinta distancia al centro. ¿Qué barrera identifica?",
        "La distancia puede dificultar acceso; considere transporte y disponibilidad.",
        "Reconoce barreras territoriales."
      ],
      [
        "Información",
        "Una página sin fecha informa un beneficio. ¿Cómo verifica?",
        "Localice fuente oficial vigente y registre fecha y condiciones.",
        "Evalúa actualidad."
      ],
      [
        "Farmacia",
        "Identifique el papel del establecimiento farmacéutico en la red.",
        "Contribuye al acceso seguro y a la información dentro de su ámbito autorizado.",
        "Reconoce alcance."
      ],
      [
        "Privacidad",
        "¿Qué datos compartiría en una derivación autorizada?",
        "Solo los necesarios para la finalidad por canal institucional.",
        "Aplica minimización."
      ],
      [
        "Integración",
        "Diseñe un mapa de red para un caso de seguimiento.",
        "Identifique puntos de contacto, responsable y retorno de información.",
        "Relaciona niveles y continuidad."
      ],
      [
        "Indicadores",
        "En 200 personas elegibles, 150 acceden. Calcule cobertura.",
        "150/200 × 100 = 75 % en el periodo definido.",
        "Identifica denominador."
      ],
      [
        "Revisión",
        "Corrija «toda prestación está cubierta para toda persona».",
        "La cobertura depende de condiciones y reglas vigentes que deben verificarse.",
        "Reconoce límites."
      ],
      [
        "Síntesis",
        "Prepare una ficha de consulta sobre acceso a un servicio.",
        "Indique fuente oficial, fecha, requisitos verificados y dudas pendientes.",
        "Distingue confirmado de pendiente."
      ]
    ],
    "workshops": [
      [
        "Una persona vuelve a atención primaria con un alta que menciona seguimiento.",
        "Prepare un traspaso para el equipo receptor.",
        "Incluya motivo, información pertinente del alta, plan registrado, responsable y dudas por aclarar. Use un canal autorizado.",
        "Distingue información documentada y pendiente."
      ],
      [
        "Un usuario consulta si toda prestación está cubierta por una garantía sanitaria.",
        "Explique cómo verificar su situación en la red chilena.",
        "Identifique la prestación y consulte fuentes oficiales vigentes sobre condiciones y vía de acceso. Evite prometer cobertura sin verificar.",
        "Identifica fuente, fecha y condiciones aplicables."
      ]
    ],
    "notebooks": [
      [
        "Red asistencial",
        "Una persona ficticia necesita continuidad de atención entre un centro de atención primaria y un establecimiento de mayor complejidad.",
        "La red articula establecimientos y niveles. La derivación comunica motivo y antecedentes pertinentes; la contraderivación apoya la continuidad.",
        [
          "¿Qué registra la derivación?",
          "¿Qué aporta la contraderivación?",
          "¿Qué protege durante el traspaso?"
        ],
        [
          "Motivo, antecedentes pertinentes y responsable según protocolo.",
          "Información de retorno y seguimiento indicado.",
          "Confidencialidad y acceso limitado."
        ]
      ],
      [
        "Lectura de cobertura",
        "En un territorio ficticio hay 500 personas elegibles y 375 con una prestación registrada en el periodo.",
        "Defina cobertura registrada como personas con prestación sobre elegibles. Revise duplicados y periodo antes del cálculo.",
        [
          "Calcule cobertura.",
          "¿Qué supone el denominador?",
          "Mencione una limitación."
        ],
        [
          "375/500 × 100 = 75 %.",
          "Personas elegibles del mismo territorio y periodo.",
          "Los registros incompletos pueden sesgar la estimación."
        ]
      ],
      [
        "Promoción y prevención",
        "Un programa simulado ofrece talleres comunitarios sobre uso informado de medicamentos y una actividad de detección de riesgos.",
        "La promoción fortalece capacidades y condiciones de salud. La prevención se orienta a reducir riesgos o detectar problemas según la actividad.",
        [
          "Identifique el componente educativo.",
          "¿Qué dato permite evaluar participación?",
          "¿Qué no prueba la asistencia?"
        ],
        [
          "Los talleres comunitarios.",
          "Participantes únicos sobre población convocada, con periodo.",
          "La asistencia no demuestra por sí sola cambios de salud."
        ]
      ]
    ],
    "sections": [
      {
        "title": "Continuidad en la red",
        "body": "La atención primaria suele facilitar primer contacto y continuidad. Una derivación comunica una necesidad a otro nivel; la devolución de información apoya seguimiento. Las rutas concretas dependen de la red y de las condiciones vigentes.\n\n**Ejemplo** Una persona vuelve de hospital con un plan de seguimiento. El equipo receptor revisa el alta y confirma información pendiente por el canal autorizado.\n\n**Consigna** Diseñe un traspaso sin datos innecesarios."
      },
      {
        "title": "Acceso y cobertura",
        "body": "La cobertura de una prestación puede depender de criterios de elegibilidad, red y normativa. Una información general requiere verificación para una situación concreta. Las barreras territoriales y de comunicación pueden limitar el acceso efectivo.\n\n**Ejemplo** Dos localidades tienen distinta distancia a un centro. La distancia puede ser una barrera, aunque también importan transporte y disponibilidad.\n\n**Consigna** Proponga datos para evaluar acceso."
      },
      {
        "title": "Información sanitaria y privacidad",
        "body": "Los datos de salud requieren resguardos de finalidad y acceso. La combinación de detalles puede identificar a una persona aunque se retire su nombre. Para enseñanza se prefieren casos ficticios y se siguen los procedimientos institucionales y la normativa aplicable.\n\n**Ejemplo** Una presentación incluye fecha exacta, localidad pequeña y una condición infrecuente. La combinación puede facilitar reidentificación.\n\n**Consigna** Proponga una versión segura del caso docente."
      }
    ],
    "sources": [
      [
        "OMS · Atención primaria",
        "https://www.who.int/teams/integrated-health-services/clinical-services-and-systems/primary-care/"
      ]
    ]
  },
  "comunicacion": {
    "weeks": [
      [
        "Escucha",
        "Una persona expresa dudas sobre una entrega. ¿Cómo inicia?",
        "Escuche, aclare la duda y confirme lo comprendido.",
        "Usa escucha activa."
      ],
      [
        "Claridad",
        "Reescriba «proceder según lo indicado supra».",
        "Identifique la acción concreta y su responsable en lenguaje claro.",
        "Reduce ambigüedad."
      ],
      [
        "Circuito cerrado",
        "El receptor repite una unidad distinta. ¿Qué hace el emisor?",
        "Corrige con el dato verificado y solicita nueva confirmación.",
        "Cierra el circuito."
      ],
      [
        "Traspaso",
        "Redacte un traspaso de lote retenido.",
        "Incluya lote, motivo, ubicación, pendiente y responsable.",
        "Distingue hechos y pendientes."
      ],
      [
        "Conflicto",
        "Dos personas discrepan sobre un registro. Proponga una conversación.",
        "Describa hechos, escuche perspectivas y contraste documentos.",
        "Evita atribuciones personales."
      ],
      [
        "Roles",
        "Distinga coordinación y autorización.",
        "Coordinar organiza tareas; autorizar exige competencia definida.",
        "Identifica límites de rol."
      ],
      [
        "Accesibilidad",
        "Adapte una explicación técnica a lenguaje sencillo.",
        "Conserve significado, evite jerga y compruebe comprensión.",
        "Ajusta al destinatario."
      ],
      [
        "Retroalimentación",
        "Prepare una devolución sobre una omisión.",
        "Describa el dato faltante, impacto y acción verificable.",
        "Ofrece información específica."
      ],
      [
        "Liderazgo",
        "Un turno enfrenta retrasos. ¿Cómo distribuye tareas?",
        "Identifique prioridades, capacidades y responsables; confirme carga.",
        "Explicita criterios."
      ],
      [
        "Privacidad",
        "Un mensaje grupal incluye datos de salud. ¿Qué cambia?",
        "Use un canal autorizado y limite los datos al propósito.",
        "Protege confidencialidad."
      ],
      [
        "Reunión",
        "Diseñe una minuta breve.",
        "Registre acuerdos, responsables, plazos y asuntos pendientes.",
        "Permite seguimiento."
      ],
      [
        "Incertidumbre",
        "¿Cómo comunica un dato aún no verificado?",
        "Diga qué se sabe, qué falta y quién comprobará.",
        "Separa certeza y duda."
      ],
      [
        "Integración",
        "Prepare un mensaje ante una discrepancia de inventario.",
        "Describa diferencia, evidencia, acción pendiente y destinatario.",
        "Propone mensaje verificable."
      ],
      [
        "Presentación",
        "Organice una exposición de tres minutos.",
        "Plantee objetivo, dos hallazgos y conclusión con límites.",
        "Mantiene estructura."
      ],
      [
        "Revisión",
        "Corrija una instrucción con abreviatura ambigua.",
        "Escriba el término completo y confirme el dato con el emisor autorizado.",
        "Elimina ambigüedad."
      ],
      [
        "Síntesis",
        "Diseñe una lista para un traspaso seguro.",
        "Incluya situación, antecedentes pertinentes, pendientes, responsable y confirmación.",
        "Cubre elementos críticos."
      ]
    ],
    "workshops": [
      [
        "En un turno queda un lote retenido y la persona entrante no conoce el motivo.",
        "Redacte un traspaso breve con confirmación.",
        "Indique producto y lote, ubicación, motivo registrado, revisión pendiente y responsable. Solicite confirmación del receptor.",
        "Incluye hechos, pendiente, responsable y confirmación."
      ],
      [
        "Una persona dice que entendió una indicación escrita con abreviaturas.",
        "Proponga una comprobación de comprensión.",
        "Explique en lenguaje claro y pida que describa con sus palabras lo entendido. Aclare dudas mediante el canal autorizado.",
        "Evita suponer comprensión y usa lenguaje accesible."
      ]
    ],
    "notebooks": [
      [
        "Comprobar comprensión",
        "En una simulación, una persona interpreta una etiqueta de manera diferente a la información documentada.",
        "Use lenguaje claro y pida que explique con sus palabras lo entendido. Si persiste una duda sobre la indicación, consulte al profesional responsable.",
        [
          "Redacte una pregunta abierta.",
          "¿Cómo evita culpabilizar?",
          "¿Qué hace con una duda clínica?"
        ],
        [
          "¿Cómo entiende la información que aparece en su documento?",
          "Revise la claridad de su propia explicación.",
          "Canalice la consulta al profesional competente."
        ]
      ],
      [
        "Traspaso entre turnos",
        "Una nota ficticia dice «pendiente» sin identificar el producto ni el responsable.",
        "Un traspaso estructurado contiene situación, antecedentes pertinentes, acción pendiente y responsable. Evite compartir datos personales innecesarios.",
        [
          "Identifique la información ausente.",
          "Redacte un mensaje breve.",
          "¿Cómo confirma recepción?"
        ],
        [
          "Identificador del proceso, motivo, plazo y responsable.",
          "Lote L-21 segregado por revisión pendiente; responsable del turno debe consultar el registro de incidente.",
          "Solicite confirmación por el canal institucional."
        ]
      ],
      [
        "Desacuerdo profesional",
        "Dos integrantes de un equipo interpretan de forma distinta una instrucción incompleta.",
        "Describa el hecho observable, escuche las interpretaciones y acuerde consultar la fuente autorizada. Documente la resolución.",
        [
          "Redacte una observación neutral.",
          "¿Qué fuente contrasta?",
          "¿Qué registra al cerrar?"
        ],
        [
          "La instrucción admite dos interpretaciones.",
          "El documento aprobado y el responsable correspondiente.",
          "La aclaración autorizada, fecha y responsables."
        ]
      ]
    ],
    "sections": [
      {
        "title": "Traspaso estructurado",
        "body": "Un traspaso comunica situación, antecedentes pertinentes, observaciones y acciones pendientes. Identificar responsable y plazo permite continuar el trabajo. La confirmación del receptor ayuda a detectar ambigüedades.\n\n**Ejemplo** Un lote queda retenido por daño de envase. El turno entrante necesita identificar lote, ubicación, motivo y responsable de evaluación.\n\n**Consigna** Redacte un mensaje de traspaso de tres frases."
      },
      {
        "title": "Lenguaje comprensible",
        "body": "La comunicación sanitaria adapta términos al destinatario y verifica comprensión. Las preguntas abiertas permiten detectar dudas. La explicación conserva los límites de la información disponible y deriva consultas clínicas al profesional competente.\n\n**Ejemplo** Una persona interpreta una advertencia de posibilidad como un resultado seguro. El interlocutor aclara el significado y pide una explicación con palabras propias.\n\n**Consigna** Reescriba «puede causar somnolencia» sin cambiar el grado de certeza."
      },
      {
        "title": "Retroalimentación",
        "body": "Una devolución útil describe un hecho observable, su impacto y una acción verificable. Escuchar la respuesta ayuda a identificar condiciones del proceso. Los acuerdos deben incluir responsable y seguimiento.\n\n**Ejemplo** Un registro omite el lote y dificulta rastrear una entrega. Se solicita verificar el documento original y rectificar según procedimiento.\n\n**Consigna** Distinga hecho y atribución personal."
      }
    ],
    "sources": [
      [
        "OMS · Atención centrada en las personas",
        "https://www.who.int/publications/m/item/community-engagement-for-quality--people-centred-health-services"
      ]
    ]
  },
  "ingles": {
    "weeks": [
      [
        "Etiquetas",
        "Traduzca batch number y expiry date.",
        "Número de lote y fecha de vencimiento.",
        "Conserva el significado técnico."
      ],
      [
        "Formas",
        "Traduzca oral solution y tablet.",
        "Solución oral y comprimido.",
        "Distingue formas."
      ],
      [
        "Unidades",
        "Lea 5 mg/mL en inglés y explique la unidad.",
        "Five milligrams per milliliter; cinco miligramos por mililitro.",
        "Conserva unidad."
      ],
      [
        "Advertencias",
        "Traduzca do not freeze.",
        "No congelar.",
        "Mantiene prohibición."
      ],
      [
        "Conservación",
        "Traduzca store in a dry place.",
        "Conservar en lugar seco.",
        "No añade condiciones."
      ],
      [
        "Posibilidad",
        "Traduzca may cause drowsiness.",
        "Puede causar somnolencia.",
        "Expresa posibilidad."
      ],
      [
        "Obligación",
        "Compare must y may.",
        "Must expresa obligación; may puede expresar posibilidad o permiso según contexto.",
        "Interpreta contexto."
      ],
      [
        "Etiquetas",
        "Una etiqueta ficticia dice batch A12. Identifique el dato.",
        "A12 es el lote.",
        "Localiza identificador."
      ],
      [
        "Negación",
        "Traduzca do not use if seal is broken.",
        "No usar si el sello está roto.",
        "Conserva condición."
      ],
      [
        "Vocabulario",
        "Distinga strength y dosage form.",
        "Concentración o potencia declarada y forma farmacéutica según contexto.",
        "No confunde conceptos."
      ],
      [
        "Lectura",
        "Traduzca keep out of reach of children.",
        "Mantener fuera del alcance de los niños.",
        "Conserva advertencia."
      ],
      [
        "Comunicación",
        "Escriba una pregunta en inglés sobre el lote.",
        "What is the batch number?",
        "Formula pregunta comprensible."
      ],
      [
        "Integración",
        "Traduzca store in a dry place. Do not freeze.",
        "Conservar en lugar seco. No congelar.",
        "Mantiene dos instrucciones."
      ],
      [
        "Contexto",
        "Una frase no indica plazo tras apertura. ¿Puede inferirlo?",
        "Debe consultar documentación específica del producto.",
        "Reconoce información ausente."
      ],
      [
        "Revisión",
        "Corrija «may cause» traducido como «siempre causa».",
        "Puede causar; expresa posibilidad.",
        "Conserva grado de certeza."
      ],
      [
        "Síntesis",
        "Prepare un glosario de cinco términos de etiqueta.",
        "Incluya lote, vencimiento, forma, unidad y advertencia con traducciones correctas.",
        "Relaciona término y contexto."
      ]
    ],
    "workshops": [
      [
        "Una etiqueta ficticia dice Store in a dry place. Do not freeze. Batch number A12.",
        "Traduzca las advertencias e identifique el lote.",
        "Conservar en lugar seco. No congelar. Lote A12. No se especifica un plazo tras apertura.",
        "Conserva el sentido de las prohibiciones y los datos."
      ],
      [
        "Un folleto ficticio dice May cause drowsiness. Keep out of reach of children.",
        "Explique el grado de certeza y traduzca.",
        "Puede causar somnolencia. Mantener fuera del alcance de los niños. May expresa posibilidad.",
        "Distingue posibilidad de certeza y obligación."
      ]
    ],
    "notebooks": [],
    "sections": [
      {
        "title": "Reading a label",
        "body": "Batch number identifica el lote y expiry date indica vencimiento. Strength expresa potencia o concentración declarada según contexto. Dos etiquetas con igual nombre pueden corresponder a presentaciones distintas.\n\n**Ejemplo** Una etiqueta ficticia dice oral solution, 5 mg/mL, batch A12. Identifica forma, concentración y lote.\n\n**Consigna** Traduzca tablet, batch number y expiry date."
      },
      {
        "title": "Warnings and uncertainty",
        "body": "May expresa posibilidad en advertencias. Do not introduce una prohibición y must una obligación. Las condiciones introducidas por if deben conservarse al traducir.\n\n**Ejemplo** Do not use if seal is broken significa no usar si el sello está roto.\n\n**Consigna** Traduzca may cause drowsiness y explique su grado de certeza."
      },
      {
        "title": "Brief handover",
        "body": "Una comunicación breve identifica producto, problema y acción pendiente. La traducción debe preservar números, unidades y negaciones. Cuando falta un dato se solicita aclaración.\n\n**Ejemplo** Please confirm the batch number solicita confirmar el lote.\n\n**Consigna** Escriba en inglés una pregunta sobre la fecha de vencimiento."
      }
    ],
    "sources": [
      [
        "ISP Chile · Información de productos",
        "https://www.ispch.gob.cl/anamed/medicamentos/registro-sanitario-de-productos-farmaceuticos/"
      ]
    ]
  },
  "etica": {
    "weeks": [
      [
        "Confidencialidad",
        "Un compañero pide una ficha real para estudiar. ¿Qué responde?",
        "Use un caso ficticio y respete autorización y finalidad del acceso.",
        "Protege datos."
      ],
      [
        "Finalidad",
        "Explique por qué conocer una contraseña no autoriza acceso.",
        "El permiso depende del rol y de una finalidad legítima.",
        "Distingue acceso y autorización."
      ],
      [
        "Conflicto",
        "Un proveedor ofrece un regalo personal. ¿Qué identifica?",
        "Existe un posible conflicto de interés; declare por el canal institucional.",
        "Identifica interés y canal."
      ],
      [
        "Equidad",
        "Dos personas requieren información comprensible. ¿Cómo adaptar?",
        "Considere necesidades de comunicación y compruebe comprensión.",
        "Respeta diferencias."
      ],
      [
        "Autonomía",
        "Una persona expresa dudas sobre un tratamiento. ¿Qué puede hacer el técnico?",
        "Escuche y derive las decisiones clínicas al profesional autorizado.",
        "Reconoce límites."
      ],
      [
        "Registro",
        "Una anotación contiene un error. ¿Cómo corregir?",
        "Siga el procedimiento de rectificación con trazabilidad.",
        "Evita borrar la historia."
      ],
      [
        "Privacidad",
        "Un caso sin nombre incluye fecha y localidad pequeña. ¿Es suficiente?",
        "La combinación puede permitir identificar; minimice datos o use ficción.",
        "Reconoce reidentificación."
      ],
      [
        "Responsabilidad",
        "Se solicita omitir una discrepancia. ¿Qué hace?",
        "Documente hechos y comunique por el canal autorizado.",
        "Prioriza integridad."
      ],
      [
        "Transparencia",
        "Compare una recomendación técnica y un incentivo comercial.",
        "La decisión técnica requiere evidencia y criterios documentados.",
        "Distingue motivos."
      ],
      [
        "Consentimiento",
        "¿Qué información necesita una persona para decidir?",
        "Información comprensible sobre finalidad y opciones según el contexto profesional.",
        "Reconoce participación."
      ],
      [
        "Comunicación",
        "Redacte una respuesta ante una duda que excede su rol.",
        "Reconozca la duda y derive al responsable competente.",
        "Evita afirmaciones infundadas."
      ],
      [
        "Norma",
        "Una regla interna parece contradecir una norma. ¿Cómo verificar?",
        "Consulte texto oficial vigente y eleve la discrepancia al responsable.",
        "Identifica jerarquía y vigencia."
      ],
      [
        "Integración",
        "Analice una solicitud de acceso sin finalidad indicada.",
        "Solicite justificación y autorización conforme al procedimiento.",
        "Aplica minimización."
      ],
      [
        "Deliberación",
        "Dos opciones presentan riesgos distintos. Organice una deliberación.",
        "Exponga hechos, afectados, alternativas y responsable de decisión.",
        "Justifica criterios."
      ],
      [
        "Revisión",
        "Corrija «si ayuda a estudiar, puedo compartir cualquier dato».",
        "La finalidad docente exige resguardos y autorización aplicable.",
        "Reconoce límites."
      ],
      [
        "Síntesis",
        "Diseñe una lista ética para un caso ficticio.",
        "Incluya finalidad, privacidad, conflictos, alcance y registro.",
        "Integra principios."
      ]
    ],
    "workshops": [
      [
        "Un proveedor ofrece un regalo personal a quien compara cotizaciones.",
        "Identifique el conflicto y proponga una respuesta trazable.",
        "Declare el ofrecimiento por el canal institucional, mantenga criterios objetivos y solicite orientación sobre el procedimiento.",
        "Reconoce interés personal y medidas de transparencia."
      ],
      [
        "Un compañero solicita una captura de un registro de salud para estudiar.",
        "Evalúe el riesgo y ofrezca una alternativa.",
        "La captura puede identificar a la persona. Use un caso ficticio y respete autorizaciones y canales institucionales.",
        "Protege finalidad, acceso y datos."
      ]
    ],
    "notebooks": [],
    "sections": [
      {
        "title": "Confidencialidad y finalidad",
        "body": "El acceso a información depende de la función y finalidad autorizadas. Retirar nombres puede resultar insuficiente cuando otros datos permiten identificar a una persona. Los casos docentes pueden construirse con datos ficticios.\n\n**Ejemplo** Una ficha sin nombre contiene una localidad pequeña y fecha exacta. La combinación puede identificar a alguien.\n\n**Consigna** Proponga una versión para enseñanza."
      },
      {
        "title": "Conflictos de interés",
        "body": "Un interés personal puede influir en una decisión profesional. La transparencia requiere declarar el conflicto y seguir el procedimiento aplicable. Los criterios técnicos y la documentación permiten revisar la decisión.\n\n**Ejemplo** Un proveedor ofrece un regalo a quien compara cotizaciones.\n\n**Consigna** Identifique el conflicto y una respuesta verificable."
      },
      {
        "title": "Integridad de registros",
        "body": "Un registro permite reconstruir hechos y decisiones. Las correcciones deben mantener trazabilidad según el procedimiento. Una discrepancia documentada permite investigar sin atribuir culpa anticipadamente.\n\n**Ejemplo** Un registro contiene una cantidad errónea y un compañero propone borrar la fila.\n\n**Consigna** Describa una rectificación responsable."
      }
    ],
    "sources": [
      [
        "BCN · Protección de datos",
        "https://www.bcn.cl/leychile/navegar?idNorma=141599"
      ]
    ]
  },
  "tic": {
    "weeks": [
      [
        "Datos",
        "Diseñe columnas para entradas de inventario.",
        "Fecha, producto, lote, cantidad, unidad, documento y responsable.",
        "Permite trazabilidad."
      ],
      [
        "Saldo",
        "Calcule saldo de 40 unidades más 25 menos 18.",
        "47 unidades.",
        "Comprueba movimientos."
      ],
      [
        "Validación",
        "Una celda acepta cantidades negativas por error. ¿Qué control propone?",
        "Valide tipo y rango y revise excepciones.",
        "Define regla verificable."
      ],
      [
        "Duplicados",
        "Dos filas tienen el mismo documento y lote. ¿Son duplicadas?",
        "Compare identificador de movimiento y contexto antes de eliminar.",
        "Evita borrar registros válidos."
      ],
      [
        "Fórmulas",
        "Explique la diferencia entre sumar entradas y contar filas.",
        "La suma agrega cantidades; el conteo mide registros.",
        "Distingue operaciones."
      ],
      [
        "Permisos",
        "Un usuario solo consulta registros. ¿Qué acceso requiere?",
        "Permiso de lectura limitado a su función.",
        "Aplica mínimo privilegio."
      ],
      [
        "Fraude",
        "Un correo solicita contraseña institucional. ¿Qué hace?",
        "No la entregue; verifique y reporte por canal oficial.",
        "Reconoce suplantación."
      ],
      [
        "Respaldo",
        "Diseñe un respaldo verificable.",
        "Defina frecuencia, ubicación autorizada y prueba de restauración.",
        "Incluye recuperación."
      ],
      [
        "Versiones",
        "Dos archivos tienen cambios incompatibles. ¿Cómo proceder?",
        "Compare versiones y registre la resolución con responsable.",
        "Preserva historial."
      ],
      [
        "Privacidad",
        "Una planilla contiene datos de salud. ¿Cómo compartirla?",
        "Limite datos y destinatarios a la finalidad autorizada.",
        "Protege información."
      ],
      [
        "Gráficos",
        "Compare una tabla y un gráfico de tasas.",
        "Ambos requieren unidades, periodo y denominador.",
        "Incluye contexto."
      ],
      [
        "Auditoría",
        "Una fila cambió de cantidad sin motivo. ¿Qué falta?",
        "Registro de cambio, fecha y responsable.",
        "Reconoce trazabilidad."
      ],
      [
        "Integración",
        "Diseñe una conciliación física y digital.",
        "Compare por lote y documente diferencias antes de ajustes autorizados.",
        "Evita ajustes sin evidencia."
      ],
      [
        "Accesibilidad",
        "Prepare una tabla legible para otro turno.",
        "Use encabezados claros, unidades y formato consistente.",
        "Facilita lectura."
      ],
      [
        "Revisión",
        "Corrija una fórmula que omite la última fila.",
        "Amplíe rango y compruebe con suma manual de muestra.",
        "Verifica resultado."
      ],
      [
        "Síntesis",
        "Diseñe un registro seguro de movimientos.",
        "Incluya validación, permisos, historial y respaldo.",
        "Integra controles."
      ]
    ],
    "workshops": [
      [
        "Una planilla registra saldo inicial 40, entradas 25 y salidas 18 unidades.",
        "Calcule el saldo y diseñe una fila auditable.",
        "40 + 25 − 18 = 47 unidades. Registre fecha, producto, lote, unidad, documento y responsable.",
        "Permite reconstruir el movimiento y conserva unidades."
      ],
      [
        "Un correo solicita la contraseña institucional para activar una cuenta.",
        "Describa una respuesta segura y cómo documentar el incidente.",
        "No entregue credenciales. Verifique por un canal oficial y reporte el mensaje según el procedimiento institucional.",
        "Reconoce señales de fraude y utiliza un canal independiente."
      ]
    ],
    "notebooks": [],
    "sections": [
      {
        "title": "Estructura de una planilla",
        "body": "Una tabla útil representa cada movimiento en una fila y cada atributo en una columna. Los identificadores estables permiten relacionar registros. Las unidades y tipos de datos deben ser explícitos para evitar sumas incompatibles.\n\n**Ejemplo** Un inventario registra saldo 40, entradas 25 y salidas 18 unidades. El saldo esperado es 47 unidades.\n\n**Consigna** Diseñe columnas para rastrear una salida."
      },
      {
        "title": "Validación y revisión",
        "body": "La validación de datos reduce errores de formato y rango. Una regla puede admitir solo números positivos en la cantidad de un movimiento, mientras el tipo indica entrada o salida. Las excepciones requieren registro y revisión.\n\n**Ejemplo** Una fórmula suma un rango que termina antes de la última fila. El resultado parece plausible y queda incompleto.\n\n**Consigna** Proponga una comprobación independiente."
      },
      {
        "title": "Acceso y recuperación",
        "body": "Los permisos deben corresponder a funciones autorizadas. Un respaldo permite recuperar información ante pérdida si se conserva en una ubicación aprobada y se prueba la restauración. El historial documenta cambios y responsables.\n\n**Ejemplo** Una planilla de estudio contiene nombres reales. Para un ejercicio docente se prepara una versión ficticia sin identificadores.\n\n**Consigna** Diseñe un plan de respaldo y prueba."
      }
    ],
    "sources": [
      [
        "BCN · Ley 19.628 y versiones",
        "https://www.bcn.cl/leychile/navegar?idNorma=141599"
      ]
    ]
  },
  "farmacologia-basica": {
    "weeks": [
      [
        "Principio activo",
        "Distinga principio activo y excipiente.",
        "El activo produce el efecto farmacológico buscado; los excipientes cumplen funciones de formulación.",
        "Distingue funciones."
      ],
      [
        "Formas",
        "Compare comprimido y solución oral.",
        "Son formas diferentes; la presentación y documentación determinan su uso.",
        "Evita asumir equivalencia."
      ],
      [
        "Absorción",
        "Describa absorción en un modelo oral.",
        "Paso del principio activo desde el sitio de administración hacia circulación.",
        "Identifica etapa."
      ],
      [
        "Distribución",
        "Explique el papel de perfusión.",
        "El flujo sanguíneo influye en llegada a tejidos junto a otras propiedades.",
        "Relaciona flujo y distribución."
      ],
      [
        "Metabolismo",
        "¿Todo metabolismo inactiva un fármaco?",
        "No. Puede producir metabolitos activos o inactivos.",
        "Evita generalización."
      ],
      [
        "Eliminación",
        "Distinga excreción y metabolismo.",
        "Excreción retira sustancia del organismo; metabolismo transforma su estructura.",
        "Distingue procesos."
      ],
      [
        "Semivida",
        "Un modelo pasa de 8 a 4 unidades en dos horas. ¿Qué semivida indica?",
        "Dos horas si el tramo es monoexponencial de eliminación.",
        "Explicita supuesto."
      ],
      [
        "Respuesta",
        "Compare exposición y efecto.",
        "La exposición describe concentración en el tiempo; la respuesta depende también de sensibilidad.",
        "Distingue dimensiones."
      ],
      [
        "Receptor",
        "Explique agonista y antagonista.",
        "El agonista activa un receptor; el antagonista reduce la acción de agonistas según su mecanismo.",
        "Distingue acción."
      ],
      [
        "Variabilidad",
        "Dos personas responden distinto. ¿Qué factores considerar?",
        "Edad, función orgánica, otros medicamentos y variabilidad individual pueden influir.",
        "Reconoce factores sin prescribir."
      ],
      [
        "Seguridad",
        "Distinga reacción adversa sospechada y causalidad confirmada.",
        "Una asociación temporal motiva evaluación; no prueba por sí sola causalidad.",
        "Expresa incertidumbre."
      ],
      [
        "Interacciones",
        "¿Qué información requiere revisar una interacción?",
        "Productos, presentaciones, tiempos y fuente autorizada; eleve dudas al profesional.",
        "Consulta evidencia."
      ],
      [
        "Integración",
        "Relacione absorción, distribución, metabolismo y excreción.",
        "Ordena procesos y reconoce que pueden solaparse.",
        "Integra LADME."
      ],
      [
        "Fuentes",
        "Una ficha antigua contradice el folleto actual. ¿Qué revisa?",
        "Identifique producto y consulte documentación autorizada vigente.",
        "Verifica procedencia."
      ],
      [
        "Revisión",
        "Corrija «más concentración siempre significa más beneficio».",
        "La relación depende de mecanismo, rango y riesgos.",
        "Reconoce límites."
      ],
      [
        "Síntesis",
        "Prepare una ficha conceptual de un medicamento ficticio.",
        "Incluya forma, procesos farmacocinéticos, efecto y dudas de seguridad con fuentes.",
        "Conecta conceptos sin indicación clínica."
      ]
    ],
    "workshops": [
      [
        "Un modelo muestra concentración de 8 a 4 unidades en dos horas con eliminación exponencial.",
        "Estime la semivida e indique el supuesto.",
        "La concentración se reduce a la mitad en dos horas. Se supone un tramo monoexponencial de eliminación.",
        "Relaciona semivida con el modelo y evita extrapolación clínica."
      ],
      [
        "Dos curvas ficticias tienen igual exposición y distinta respuesta máxima.",
        "Explique qué información falta para comparar efectos.",
        "La exposición no determina sola la respuesta. Considere mecanismo, sensibilidad, medición y tiempo.",
        "Distingue farmacocinética y farmacodinamia."
      ]
    ],
    "notebooks": [
      [
        "Interpretación de una curva",
        "Un modelo ideal presenta concentraciones de 16, 8 y 4 unidades a las 0, 3 y 6 horas. Se supone un tramo de eliminación monoexponencial.",
        "Compare razones entre mediciones consecutivas. Ambas son 1/2. El intervalo es de 3 h y la constante de eliminación es ln(2)/3 ≈ 0,231 por hora bajo el modelo.",
        [
          "Estime la semivida.",
          "Prediga la concentración a 9 h bajo el mismo modelo.",
          "Explique un límite de extrapolación."
        ],
        [
          "La semivida es 3 h.",
          "4 × 1/2 = 2 unidades.",
          "La predicción supone parámetros constantes y eliminación de primer orden. No establece una pauta clínica."
        ]
      ],
      [
        "Potencia y respuesta",
        "En un ensayo ficticio, dos compuestos alcanzan la mitad de su respuesta máxima a concentraciones de 2 y 5 unidades. Ambos tienen igual respuesta máxima.",
        "Defina el nivel de respuesta comparado. Una menor concentración para esa respuesta indica mayor potencia en el ensayo. La respuesta máxima describe otro atributo.",
        [
          "Compare potencia.",
          "Compare respuesta máxima.",
          "¿Puede inferir mayor beneficio clínico?"
        ],
        [
          "El primero es más potente en este ensayo.",
          "Los máximos son iguales.",
          "El beneficio clínico requiere evidencia de eficacia y seguridad pertinente."
        ]
      ],
      [
        "Registro de sospecha",
        "Una persona ficticia refiere malestar después de iniciar un producto. No se conoce la hora de inicio del síntoma ni si había síntomas previos.",
        "Construya una cronología con hechos confirmados y datos pendientes. Una asociación temporal permite formular una sospecha. La evaluación causal considera alternativas.",
        [
          "Separe hechos y pendientes.",
          "Prepare un traspaso al profesional.",
          "Localice el canal oficial chileno de notificación."
        ],
        [
          "Se conoce uso referido y malestar posterior; faltan tiempos precisos y antecedentes.",
          "Incluya producto, presentación, cronología, manifestación y fuente.",
          "Consulte el sistema SVI del ISP y el procedimiento institucional."
        ]
      ]
    ],
    "sections": [
      {
        "title": "Exposición y respuesta",
        "body": "La farmacocinética describe cómo cambia la concentración con el tiempo. La farmacodinamia estudia la relación entre concentración en el sitio de acción y efecto. La exposición y la sensibilidad contribuyen a la respuesta observada.\n\n**Ejemplo** Dos modelos muestran igual concentración plasmática y distinta respuesta. La diferencia podría relacionarse con sensibilidad o tiempo de medición.\n\n**Consigna** Proponga dos datos adicionales para interpretar la diferencia."
      },
      {
        "title": "Semivida y modelo",
        "body": "En un modelo de eliminación de primer orden, la semivida es el tiempo para reducir una concentración a la mitad. La relación con depuración y volumen depende del modelo y de parámetros constantes.\n\n**Ejemplo** Una concentración ficticia pasa de 8 a 4 y luego a 2 unidades en intervalos iguales de dos horas.\n\n**Consigna** Estime la semivida y señale un supuesto."
      },
      {
        "title": "Sospecha de reacción adversa",
        "body": "Una reacción sospechada requiere registrar cronología, producto y antecedentes pertinentes. La asociación temporal orienta la evaluación. La causalidad exige analizar explicaciones alternativas y evidencia.\n\n**Ejemplo** Una persona ficticia reporta malestar después de iniciar un producto. Se desconoce si existía antes.\n\n**Consigna** Prepare un resumen para el profesional responsable."
      }
    ],
    "sources": [
      [
        "OpenStax · Farmacocinética y farmacodinamia",
        "https://openstax.org/books/pharmacology/pages/2-2-pharmacokinetics-and-pharmacodynamics"
      ]
    ]
  },
  "fisiopatologia": {
    "weeks": [
      [
        "Homeostasis",
        "Distinga variable y respuesta en un circuito térmico.",
        "La temperatura es variable; los efectores ajustan pérdida y producción de calor.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Homeostasis · Aplicación",
        "Describa retroalimentación negativa.",
        "La respuesta limita la desviación inicial.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Perfusión",
        "¿Qué relación existe entre flujo y aporte de oxígeno?",
        "El aporte depende del flujo y contenido arterial de oxígeno.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Perfusión · Aplicación",
        "¿Un signo aislado establece la causa?",
        "No; requiere contexto y evaluación clínica.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Inflamación",
        "Explique enrojecimiento local en un modelo.",
        "La vasodilatación puede aumentar flujo local.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Inflamación · Aplicación",
        "Distinga inflamación e infección.",
        "La inflamación tiene múltiples causas.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Edema",
        "Compare presión hidrostática y oncótica.",
        "Influyen en movimiento de líquido a través de capilares.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Edema · Aplicación",
        "¿Qué datos faltan ante edema?",
        "Distribución, evolución y contexto clínico.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Riñón",
        "¿Qué informa la creatinina sérica?",
        "Es un indicador indirecto sujeto a variación.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Riñón · Aplicación",
        "¿Por qué importa la tendencia?",
        "Un valor aislado puede retrasarse ante cambios agudos.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Respiración",
        "Distinga ventilación e intercambio gaseoso.",
        "La primera mueve aire; el segundo ocurre en la barrera alveolocapilar.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Respiración · Aplicación",
        "¿Qué factores influyen en intercambio?",
        "Gradientes, superficie y espesor de barrera.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Metabolismo",
        "Explique regulación de glucosa.",
        "Hormonas y tejidos coordinan uso y almacenamiento.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Metabolismo · Aplicación",
        "¿Una medición basta para diagnóstico?",
        "Se requiere contexto y criterios clínicos aplicables.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Integración",
        "Separe observación e hipótesis en un caso de fatiga.",
        "Fatiga es observación referida; las causas son hipótesis.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Integración · Aplicación",
        "Diseñe un traspaso.",
        "Incluya hechos, incertidumbre y responsable de valoración.",
        "Justifica la decisión y explicita supuestos o límites."
      ]
    ],
    "workshops": [
      [
        "Un caso ficticio describe edema de tobillos sin otros datos.",
        "Separe observación, hipótesis y datos faltantes.",
        "El edema es una observación. La presión hidrostática o las proteínas plasmáticas pueden intervenir. Se requieren historia y valoración clínica.",
        "Evita diagnosticar a partir de un signo aislado."
      ],
      [
        "Un modelo muestra aumento de pérdida de agua y elevación de osmolaridad.",
        "Explique una respuesta reguladora posible.",
        "La mayor osmolaridad puede estimular sed y liberación de vasopresina, con ajustes renales. La respuesta depende del contexto.",
        "Relaciona variable, señal y respuesta sin afirmar diagnóstico."
      ]
    ],
    "notebooks": [
      [
        "Edema como signo",
        "Una ficha ficticia menciona edema de tobillos de evolución no precisada. No incluye antecedentes ni otras observaciones.",
        "El edema describe acumulación de líquido intersticial. Presiones vasculares, permeabilidad y drenaje linfático pueden influir. El signo admite varias hipótesis.",
        [
          "Distinga observación e hipótesis.",
          "Liste datos faltantes.",
          "Redacte una conclusión limitada."
        ],
        [
          "El edema es el signo; cambios de presión hidrostática o drenaje son hipótesis.",
          "Distribución, evolución, antecedentes y valoración clínica.",
          "Se describe edema; su causa requiere evaluación profesional."
        ]
      ],
      [
        "Balance renal",
        "En un modelo de soluto, la filtración es 90 unidades/min, reabsorción 65 y secreción 5.",
        "Escriba excreción = filtración − reabsorción + secreción. Todas las tasas deben referirse al mismo soluto y periodo.",
        [
          "Calcule excreción.",
          "Si la secreción baja a 2, recalcule.",
          "¿Qué falta para obtener concentración urinaria?"
        ],
        [
          "90 − 65 + 5 = 30 unidades/min.",
          "90 − 65 + 2 = 27 unidades/min.",
          "Se requiere el flujo urinario en volumen/min."
        ]
      ],
      [
        "Comparación de informes",
        "Dos informes ficticios expresan un resultado en mg/dL y mg/L. El segundo advierte una incidencia en la muestra.",
        "Primero convierta unidades compatibles. Después revise método, condiciones y validez de las muestras. La comparación numérica requiere contexto.",
        [
          "Convierta 4 mg/dL a mg/L.",
          "Identifique la limitación preanalítica.",
          "Prepare una consulta al laboratorio."
        ],
        [
          "4 mg/dL = 40 mg/L.",
          "La incidencia puede limitar la comparación.",
          "Consulte validez, método, momento y necesidad de nueva muestra según procedimiento."
        ]
      ]
    ],
    "sections": [
      {
        "title": "Inflamación y observación",
        "body": "La inflamación es una respuesta tisular a distintos estímulos. Puede asociarse con cambios de flujo, permeabilidad y mediadores. Los signos observados requieren contexto para interpretar su causa.\n\n**Ejemplo** Una ficha ficticia describe enrojecimiento local. El dato no permite determinar por sí solo si existe infección.\n\n**Consigna** Separe observación y dos hipótesis."
      },
      {
        "title": "Regulación de glucosa",
        "body": "La glucosa circulante depende de aportes, utilización y producción endógena. Insulina y otras señales participan en su regulación. El momento de medición y las condiciones de toma influyen en la interpretación.\n\n**Ejemplo** Dos mediciones ficticias se tomaron en condiciones de alimentación distintas.\n\n**Consigna** ¿Qué verifica antes de comparar?"
      },
      {
        "title": "Función renal y tendencia",
        "body": "La creatinina es un indicador indirecto de función renal y puede cambiar con retraso ante alteraciones agudas. La tendencia y el contexto ayudan a interpretar resultados. Una cifra aislada tiene límites.\n\n**Ejemplo** Dos informes muestran valores distintos y uno advierte una incidencia de muestra.\n\n**Consigna** Redacte una conclusión limitada a la evidencia."
      }
    ],
    "sources": [
      [
        "MedlinePlus · Resultados de laboratorio",
        "https://medlineplus.gov/spanish/pruebas-de-laboratorio/como-entender-sus-resultados-de-pruebas-de-laboratorio/"
      ]
    ]
  },
  "dispensacion": {
    "weeks": [
      [
        "Orden",
        "Identifique datos necesarios de una orden ficticia.",
        "Producto, forma, concentración, cantidad y datos exigidos por procedimiento.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Orden · Aplicación",
        "¿Qué hacer ante unidad ausente?",
        "Consultar al profesional autorizado antes de continuar.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Identidad",
        "Compare dos envases de nombres parecidos.",
        "Verifique principio activo, concentración, forma y presentación.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Identidad · Aplicación",
        "¿Qué aporta el lote?",
        "Permite trazabilidad de unidades y alertas.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Estado",
        "Un envase está dañado. ¿Qué registra?",
        "Producto, lote, daño, ubicación y responsable.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Estado · Aplicación",
        "¿Puede entregarse sin evaluación?",
        "Manténgalo separado según procedimiento hasta resolución autorizada.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Conservación",
        "¿Cómo verifica condiciones de almacenamiento?",
        "Consulte documentación específica y registros del establecimiento.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Conservación · Aplicación",
        "Hay una excursión térmica. ¿Qué hace?",
        "Segregue según procedimiento y solicite evaluación documentada.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Información",
        "Una persona pregunta por un efecto. ¿Cómo responde?",
        "Escuche y derive la consulta clínica al químico farmacéutico.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Información · Aplicación",
        "¿Qué fuente consulta?",
        "Documentación autorizada de la presentación específica.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Toxicología",
        "Una persona refiere exposición accidental. ¿Qué comunica?",
        "Hechos, sustancia y tiempo conocido al servicio profesional competente.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Toxicología · Aplicación",
        "¿Debe improvisar tratamiento?",
        "Active el procedimiento de urgencia y siga instrucciones autorizadas.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Registro",
        "Una entrega tiene discrepancia documental. ¿Cómo procede?",
        "Registre la diferencia y consulte antes de completar la entrega.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Registro · Aplicación",
        "¿Cómo corrige el registro?",
        "Use rectificación trazable según procedimiento.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Integración",
        "Prepare una lista de verificación de entrega.",
        "Incluya identidad, orden, estado, condiciones y registro.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Integración · Aplicación",
        "Diseñe un traspaso de caso pendiente.",
        "Indique hechos, duda y responsable sin datos innecesarios.",
        "Justifica la decisión y explicita supuestos o límites."
      ]
    ],
    "workshops": [
      [
        "Una receta simulada indica una cantidad sin unidad y hay dos presentaciones disponibles.",
        "Identifique la discrepancia y redacte una consulta.",
        "Solicite aclaración al profesional autorizado sobre unidad y presentación antes de continuar. Registre la respuesta por el canal definido.",
        "No infiere la unidad y conserva trazabilidad."
      ],
      [
        "Una entrega simulada tiene nombre similar al de otra presentación del estante.",
        "Diseñe una comprobación de identidad del producto.",
        "Compare principio activo, concentración, forma, presentación y orden autorizada. Escale discrepancias antes de entregar.",
        "Comprueba atributos críticos y documenta discrepancias."
      ]
    ],
    "notebooks": [
      [
        "Presentaciones similares",
        "Una orden ficticia identifica una forma oral y un nombre. Hay dos envases de igual nombre con concentraciones distintas. La orden omite concentración.",
        "La identificación completa incluye principio activo, forma, concentración y presentación. La discrepancia requiere consulta autorizada antes de completar la dispensación.",
        [
          "Identifique el dato ausente.",
          "Redacte una consulta al responsable.",
          "Diseñe un registro de resolución."
        ],
        [
          "Falta concentración y debe verificarse la presentación.",
          "Solicite aclaración de la orden mediante el profesional responsable y prescriptor cuando corresponda.",
          "Conserve orden original, fecha, consulta, respuesta autorizada y responsable."
        ]
      ],
      [
        "Comprensión de indicaciones",
        "Una persona ficticia interpreta una abreviatura de la etiqueta de manera diferente a la información documentada.",
        "La orientación usa lenguaje claro y comprueba comprensión. Las dudas sobre la indicación requieren aclaración por el profesional competente.",
        [
          "Identifique la ambigüedad.",
          "Proponga una pregunta abierta.",
          "Describa el cierre del traspaso."
        ],
        [
          "La abreviatura puede admitir interpretaciones distintas.",
          "¿Cómo entiende la indicación que aparece en su documento?",
          "Registre la duda y comunique la aclaración autorizada en lenguaje comprensible."
        ]
      ],
      [
        "Exposición desconocida",
        "Una persona refiere una exposición accidental a un producto desconocido. El tiempo de inicio no está confirmado.",
        "Una sospecha de exposición requiere activar el procedimiento de urgencia y contactar al servicio competente. La comunicación distingue datos conocidos y desconocidos.",
        [
          "Prepare el mensaje inicial.",
          "Identifique datos que no debe inventar.",
          "Explique el seguimiento documental."
        ],
        [
          "Comunique ubicación, estado observado y producto si se conoce al servicio de emergencia.",
          "No infiera sustancia, cantidad ni hora.",
          "Registre hechos, tiempos, comunicaciones y acciones según protocolo. Siga indicaciones del servicio competente."
        ]
      ]
    ],
    "sections": [
      {
        "title": "Identidad de presentación",
        "body": "Una revisión de dispensación compara la orden autorizada con principio activo, concentración, forma y presentación. Los nombres comerciales pueden ser similares. Una discrepancia requiere aclaración por el profesional autorizado.\n\n**Ejemplo** Dos envases ficticios tienen el mismo nombre comercial y distinta concentración. La identificación del nombre resulta insuficiente.\n\n**Consigna** Prepare una lista de verificación."
      },
      {
        "title": "Información comprensible",
        "body": "La orientación utiliza información autorizada de la presentación específica. Las preguntas abiertas ayudan a identificar dudas. La comprobación con palabras propias permite revisar comprensión dentro del alcance profesional.\n\n**Ejemplo** Una persona pregunta por una instrucción abreviada cuya unidad no está clara. La duda se consulta antes de interpretar.\n\n**Consigna** Redacte una respuesta que reconozca la duda."
      },
      {
        "title": "Sospecha de exposición",
        "body": "Una sospecha de exposición tóxica requiere activar el procedimiento de urgencia y contactar servicios competentes. El registro reúne producto, tiempo conocido y hechos observados. Las decisiones clínicas corresponden al equipo autorizado.\n\n**Ejemplo** En un caso ficticio una persona refiere exposición a un producto desconocido y se desconoce el tiempo exacto.\n\n**Consigna** Prepare un traspaso sin inventar datos."
      }
    ],
    "sources": [
      [
        "ISP Chile · Buenas prácticas de dispensación",
        "https://www.ispch.gob.cl/wp-content/uploads/2025/09/RECOMENDACIONES-BUENAS-PRACTICAS-DE-DISPENSACION.pdf"
      ]
    ]
  },
  "formulario": {
    "weeks": [
      [
        "Consulta",
        "Distinga principio activo y nombre comercial.",
        "Uno identifica sustancia activa y otro la denominación del producto.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Consulta · Aplicación",
        "¿Por qué importa presentación?",
        "Forma y concentración pueden diferir.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Registro",
        "Localice el registro de un producto ficticio en un ejercicio.",
        "Identifique producto, titular y presentación en fuente oficial.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Registro · Aplicación",
        "¿Qué fecha anota?",
        "La fecha de consulta y versión disponible.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Forma",
        "Compare comprimido y solución.",
        "Difieren en forma y características de uso documentadas.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Forma · Aplicación",
        "¿Son intercambiables automáticamente?",
        "Requieren evaluación específica autorizada.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Liberación",
        "Distinga liberación inmediata y modificada.",
        "La segunda modifica el perfil de liberación según formulación.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Liberación · Aplicación",
        "¿Puede inferir instrucciones de manipulación?",
        "Consulte el folleto específico.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Conservación",
        "Compare condiciones de dos folletos.",
        "Registre temperatura, luz y condiciones tras apertura de cada producto.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Conservación · Aplicación",
        "¿Existe plazo universal tras apertura?",
        "Depende del producto y presentación autorizados.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Riesgos",
        "Localice advertencias en un folleto ficticio.",
        "Distingue contraindicación, advertencia e interacción según texto.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Riesgos · Aplicación",
        "¿Qué hace con una duda clínica?",
        "La comunica al profesional responsable.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Fuentes",
        "Una ficha carece de fecha. ¿Cómo contrasta?",
        "Consulte fuente oficial y registre versión y fecha.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Fuentes · Aplicación",
        "¿Qué anota si no encuentra confirmación?",
        "Marque información pendiente de verificar.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Integración",
        "Prepare una ficha comparativa.",
        "Incluya identidad, forma, concentración, fuente y límites.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Integración · Aplicación",
        "Revise una ficha con datos mezclados.",
        "Separe datos por presentación y compruebe procedencia.",
        "Justifica la decisión y explicita supuestos o límites."
      ]
    ],
    "workshops": [
      [
        "Dos fichas ficticias comparten principio activo pero difieren en tipo de liberación.",
        "Explique qué fuentes y datos revisaría.",
        "Consulte registros y folletos autorizados de cada presentación en ISP. Verifique forma, concentración y condiciones de uso. No suponga intercambiabilidad.",
        "Distingue producto, presentación y evidencia autorizada."
      ],
      [
        "Una ficha antigua carece de fecha y otra incluye versión y registro.",
        "Diseñe una estrategia de verificación.",
        "Identifique producto y presentación exactos, consulte la fuente oficial vigente y registre fecha y versión. Señale datos aún no confirmados.",
        "Evalúa procedencia, actualidad y alcance."
      ]
    ],
    "notebooks": [],
    "sections": [
      {
        "title": "Identidad del producto",
        "body": "Una consulta de producto identifica principio activo, nombre, forma, concentración y presentación. El registro sanitario y la documentación autorizada permiten verificar condiciones específicas. Los nombres comerciales pueden coincidir parcialmente.\n\n**Ejemplo** Dos productos ficticios comparten principio activo y tienen distinta forma farmacéutica.\n\n**Consigna** Diseñe una ficha de consulta."
      },
      {
        "title": "Equivalencia y evidencia",
        "body": "La equivalencia terapéutica requiere evidencia y criterios aplicables. La coincidencia de principio activo por sí sola no resuelve todas las condiciones de sustitución. Consulte información oficial de cada producto.\n\n**Ejemplo** Una ficha indica equivalencia para una presentación y otra ficha carece de identificación completa.\n\n**Consigna** ¿Puede trasladar la conclusión a la segunda presentación?"
      },
      {
        "title": "Lectura de monografías",
        "body": "Una monografía organiza información sobre propiedades, indicaciones y advertencias. Su fecha, procedencia y alcance determinan cómo utilizarla. Las condiciones autorizadas pueden variar entre productos y países.\n\n**Ejemplo** Una monografía extranjera describe una presentación distinta de la disponible localmente.\n\n**Consigna** Proponga una comprobación local."
      }
    ],
    "sources": [
      [
        "ISP Chile · Consulta de productos registrados",
        "https://registrosanitario.ispch.gob.cl/"
      ]
    ]
  },
  "legislacion": {
    "weeks": [
      [
        "Fuentes",
        "Distinga ley, decreto y procedimiento interno.",
        "Tienen distinta autoridad y ámbito de aplicación.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Fuentes · Aplicación",
        "¿Dónde verifica textos consolidados chilenos?",
        "Consulte BCN LeyChile y fuentes oficiales pertinentes.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Vigencia",
        "Dos versiones difieren. ¿Cómo compara?",
        "Revise modificaciones y fecha aplicable al hecho.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Vigencia · Aplicación",
        "¿Qué registra en su análisis?",
        "Norma, artículo, versión y fecha de consulta.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Establecimientos",
        "Identifique el ámbito del D.S. 466.",
        "Regula establecimientos farmacéuticos y materias relacionadas; consulte texto vigente.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Establecimientos · Aplicación",
        "¿Cómo revisa responsabilidades?",
        "Ubique disposiciones aplicables y rol autorizado.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Recetarios",
        "Distinga el ámbito del D.S. 79.",
        "Regula elaboración de preparados en recetarios de farmacia según su texto vigente.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Recetarios · Aplicación",
        "¿Qué evidencia requiere un registro?",
        "Identificación, procedimiento y responsables según norma.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Datos",
        "Una ficha contiene datos personales. ¿Qué revisa?",
        "Finalidad, autorización y acceso conforme a normativa vigente.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Datos · Aplicación",
        "¿Cómo comparte una consulta?",
        "Use canal autorizado y datos mínimos.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Incentivos",
        "Un proveedor ofrece un incentivo por ventas. ¿Qué revisa?",
        "Consulte el Código Sanitario y el procedimiento institucional aplicable.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Incentivos · Aplicación",
        "¿Qué documenta?",
        "Hechos, fuente y comunicación al responsable.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Alertas",
        "Una alerta menciona un lote. ¿Qué fuente consulta?",
        "Verifique comunicación oficial del ISP y alcance del lote.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Alertas · Aplicación",
        "¿Qué conserva?",
        "Referencia de alerta y trazabilidad de unidades.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Integración",
        "Prepare una ficha de contraste normativo.",
        "Incluya cuestión, norma, artículo, vigencia y ámbito.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Integración · Aplicación",
        "Explique una incertidumbre jurídica.",
        "Identifique información faltante y responsable de revisión.",
        "Justifica la decisión y explicita supuestos o límites."
      ]
    ],
    "workshops": [
      [
        "Una instrucción interna cita un decreto sin fecha.",
        "Diseñe una verificación normativa.",
        "Identifique número, organismo, materia y texto consolidado en BCN. Registre versión y artículos pertinentes.",
        "Distingue norma oficial de instrucción interna."
      ],
      [
        "Dos documentos citan versiones distintas de un reglamento.",
        "Explique cómo resolvería la discrepancia.",
        "Revise vigencia y modificaciones en la fuente oficial. Documente la fecha aplicable al hecho y consulte al responsable.",
        "Explicita ámbito temporal y fuente."
      ]
    ],
    "notebooks": [],
    "sections": [
      {
        "title": "Jerarquía y ámbito",
        "body": "Las normas tienen autoridad, materia y vigencia propias. Para interpretar una obligación se identifica el texto oficial y el artículo aplicable al hecho. Los procedimientos internos deben contrastarse con el marco vigente.\n\n**Ejemplo** Un manual cita el D.S. 466 sin indicar artículo ni versión.\n\n**Consigna** Prepare una ficha normativa."
      },
      {
        "title": "Responsabilidad documental",
        "body": "Los registros permiten reconstruir una decisión y su responsable. La obligación concreta depende de la actividad, establecimiento y rol autorizado. Las rectificaciones siguen el procedimiento correspondiente.\n\n**Ejemplo** Una receta ficticia contiene un dato ilegible y una copia presenta una corrección sin firma.\n\n**Consigna** Identifique la brecha y el canal de aclaración."
      },
      {
        "title": "Vigencia temporal",
        "body": "Una norma puede tener modificaciones y disposiciones de entrada en vigor diferenciada. La fecha del hecho es necesaria para seleccionar la versión pertinente. La interpretación jurídica requiere revisar el texto y sus disposiciones transitorias.\n\n**Ejemplo** Dos versiones de una ley muestran fechas de vigencia distintas.\n\n**Consigna** Explique cómo escogería la versión aplicable."
      }
    ],
    "sources": [
      [
        "BCN · Decreto 466 y versiones",
        "https://www.bcn.cl/leychile/navegar?idNorma=13613"
      ]
    ]
  },
  "iaas": {
    "weeks": [
      [
        "Conceptos",
        "Defina IAAS en contexto asistencial.",
        "Infección asociada a atención según criterios de vigilancia aplicables.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Conceptos · Aplicación",
        "¿Toda infección posterior es IAAS?",
        "Requiere evaluar definición y contexto.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Transmisión",
        "Describa elementos de una cadena de transmisión.",
        "Agente, reservorio, salida, vía, entrada y huésped susceptible.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Transmisión · Aplicación",
        "Identifique una barrera.",
        "La higiene de manos puede interrumpir transmisión.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Manos",
        "¿Cuándo consulta indicaciones de higiene?",
        "Considere momento asistencial y protocolo vigente.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Manos · Aplicación",
        "¿Los guantes reemplazan higiene?",
        "No; la higiene sigue siendo necesaria según el momento.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Barreras",
        "¿Cómo se seleccionan precauciones?",
        "Según exposición prevista y protocolo institucional.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Barreras · Aplicación",
        "¿Qué registra ante una falla?",
        "Hechos, momento y acción comunicada.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Superficies",
        "Distinga limpieza y desinfección.",
        "La limpieza retira suciedad; desinfección reduce microorganismos según método.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Superficies · Aplicación",
        "¿Qué verifica del producto?",
        "Uso autorizado y condiciones del procedimiento.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Vigilancia",
        "Calcule tasa con 4 eventos en 800 días de exposición.",
        "4/800 × 1000 = 5 por 1000 días de exposición.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Vigilancia · Aplicación",
        "¿Por qué importa el denominador?",
        "Permite comparar periodos con distinta exposición.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Comunicación",
        "Prepare un aviso de posible evento.",
        "Incluya hechos, fecha y canal de prevención institucional.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Comunicación · Aplicación",
        "¿Debe atribuir causa inmediata?",
        "La causa requiere investigación.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Integración",
        "Diseñe una revisión de cumplimiento.",
        "Defina conducta observable, muestra y periodo.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Integración · Aplicación",
        "Proponga retroalimentación.",
        "Comunique resultados agregados y acciones verificables.",
        "Justifica la decisión y explicita supuestos o límites."
      ]
    ],
    "workshops": [
      [
        "En un escenario simulado se omite higiene de manos al cambiar de tarea.",
        "Identifique el riesgo y una barrera preventiva.",
        "Reconozca posible transferencia de microorganismos y consulte las indicaciones de higiene correspondientes al momento y protocolo.",
        "Relaciona exposición y prevención sin suponer infección."
      ],
      [
        "Un área informa un aumento de eventos asociados a la atención.",
        "Proponga una revisión de datos.",
        "Verifique definiciones, periodo, población y denominador con el equipo de prevención. Registre hallazgos.",
        "Evita concluir causalidad desde un conteo aislado."
      ]
    ],
    "notebooks": [],
    "sections": [
      {
        "title": "Cadena de transmisión",
        "body": "La prevención de IAAS considera vías de transmisión, exposición y susceptibilidad. Las medidas se seleccionan según la tarea y el protocolo institucional. La vigilancia aplica definiciones de caso específicas.\n\n**Ejemplo** Un registro ficticio informa un evento posterior a la atención sin más datos.\n\n**Consigna** ¿Basta la secuencia temporal para clasificar IAAS?"
      },
      {
        "title": "Precauciones y comunicación",
        "body": "Las precauciones estándar se aplican según riesgo de exposición. La higiene de manos y las barreras apropiadas forman parte de la prevención. La selección concreta depende del procedimiento y las instrucciones vigentes.\n\n**Ejemplo** Una simulación muestra cambio de tarea sin revisión de medidas preventivas.\n\n**Consigna** Identifique la barrera de mejora."
      },
      {
        "title": "Indicadores de vigilancia",
        "body": "Una tasa de vigilancia requiere definición de evento, periodo y denominador de exposición. Los cambios de detección pueden afectar comparaciones. Los resultados orientan revisión de procesos.\n\n**Ejemplo** En un ejercicio se registran 4 eventos en 800 días de exposición.\n\n**Consigna** Calcule la tasa por 1000 días."
      }
    ],
    "sources": [
      [
        "MINSAL · Programa nacional IAAS",
        "https://www.minsal.cl/infecciones-asociadas-a-la-atencion-en-salud-iaas/"
      ]
    ]
  },
  "auxilios": {
    "weeks": [
      [
        "Seguridad",
        "Una escena parece insegura. ¿Qué prioriza?",
        "Evite exponerse y active ayuda competente.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Seguridad · Aplicación",
        "¿Qué comunica al solicitar ayuda?",
        "Ubicación, estado observado y riesgos presentes.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Respuesta",
        "Una persona no responde. ¿Qué hace en un escenario simulado?",
        "Active emergencias y siga instrucciones del operador y capacitación vigente.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Respuesta · Aplicación",
        "¿Qué dato distingue?",
        "Hora de hallazgo e inicio si se conoce.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Evaluación",
        "¿Por qué evita emitir un diagnóstico?",
        "Comunica hechos observados y deja valoración al equipo competente.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Evaluación · Aplicación",
        "Prepare un mensaje breve.",
        "Incluya ubicación, respuesta observada y acciones realizadas.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Sangrado",
        "Una persona presenta sangrado en una simulación. ¿Qué recurso sigue?",
        "Solicite ayuda y siga protocolo y formación vigente.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Sangrado · Aplicación",
        "¿Qué registra?",
        "Sitio observado, evolución y medidas realizadas por personal competente.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Exposición",
        "Una persona refiere exposición a sustancia desconocida. ¿Qué comunica?",
        "Sustancia si se conoce, tiempo y síntomas observados al servicio competente.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Exposición · Aplicación",
        "¿Qué evita?",
        "No improvise intervenciones ni ingestas.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Traslado",
        "¿Qué información entrega al equipo receptor?",
        "Hechos, tiempos, antecedentes pertinentes y acciones realizadas.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Traslado · Aplicación",
        "¿Cómo protege privacidad?",
        "Comparta solo lo necesario por canal autorizado.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Simulación",
        "Organice roles para un ejercicio.",
        "Defina responsable de activar ayuda, comunicar y registrar.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Simulación · Aplicación",
        "¿Cómo evalúa la comunicación?",
        "Compruebe exactitud y confirmación de datos críticos.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Integración",
        "Revise un caso con inicio desconocido.",
        "Diferencie hallazgo e inicio y registre incertidumbre.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Integración · Aplicación",
        "Prepare una reflexión.",
        "Identifique fortalezas y mejoras según capacitación supervisada.",
        "Justifica la decisión y explicita supuestos o límites."
      ]
    ],
    "workshops": [
      [
        "Una persona no responde en una escena ficticia.",
        "Describa prioridades de comunicación y activación de ayuda.",
        "Compruebe seguridad de la escena, active emergencias y siga instrucciones del operador y capacitación vigente. Informe hechos observados.",
        "Prioriza seguridad y ayuda profesional."
      ],
      [
        "Una persona presenta malestar y se desconoce el inicio.",
        "Prepare el traspaso al equipo de respuesta.",
        "Comunique ubicación, estado observado, hora de hallazgo, inicio desconocido y acciones realizadas.",
        "Separa observación de diagnóstico."
      ]
    ],
    "notebooks": [],
    "sections": [
      {
        "title": "Seguridad de la escena",
        "body": "La seguridad de quien ayuda, de la persona afectada y de los presentes guía la respuesta inicial. Una escena con riesgos exige solicitar ayuda competente y seguir las indicaciones del servicio de emergencias. La actuación depende de la capacitación y protocolos vigentes.\n\n**Ejemplo** En un ejercicio, una persona se encuentra en una zona con peligro visible. El estudiante reconoce el riesgo y solicita ayuda desde un lugar seguro.\n\n**Consigna** Prepare el mensaje inicial al servicio de emergencia."
      },
      {
        "title": "Comunicación de hechos",
        "body": "El traspaso distingue observaciones, tiempos conocidos y antecedentes aportados. La hora de hallazgo puede diferir del inicio del evento. Registrar incertidumbre evita atribuir un diagnóstico sin valoración.\n\n**Ejemplo** Se encuentra a una persona que no responde; se conoce la hora del hallazgo y se desconoce el inicio.\n\n**Consigna** Redacte un traspaso breve."
      },
      {
        "title": "Simulación supervisada",
        "body": "Una simulación permite practicar coordinación y comunicación. Los procedimientos prácticos requieren formación y supervisión competente. La revisión posterior identifica barreras y oportunidades de mejora.\n\n**Ejemplo** En una simulación dos personas llaman a emergencias y nadie comunica la ubicación exacta.\n\n**Consigna** Proponga una mejora de coordinación."
      }
    ],
    "sources": [
      [
        "IFRC · Guías internacionales de primeros auxilios 2025",
        "https://www.ifrc.org/sites/default/files/2026-03/IFRC%20International%20First%20Aid%2C%20Resuscitation%20and%20Education%20Guidelines%202025.pdf"
      ]
    ]
  },
  "calidad": {
    "weeks": [
      [
        "Calidad",
        "Distinga incidente y daño.",
        "Un incidente puede ocurrir sin daño observado.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Calidad · Aplicación",
        "¿Qué valor tiene un casi error?",
        "Permite identificar barreras y oportunidades de mejora.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Indicadores",
        "Calcule 6 discrepancias en 120 entregas.",
        "6/120 × 100 = 5 %.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Indicadores · Aplicación",
        "¿Qué definición necesita?",
        "Criterio común de discrepancia y periodo.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Proceso",
        "Trace una entrega desde recepción a registro.",
        "Identifique pasos, responsables y puntos de verificación.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Proceso · Aplicación",
        "¿Qué barrera propone?",
        "Una comprobación documentada de identidad y orden.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Análisis",
        "Un error se detectó antes de entregar. ¿Qué revisa?",
        "Secuencia y barreras que fallaron o funcionaron.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Análisis · Aplicación",
        "¿Qué evita?",
        "Atribuir culpa sin analizar contexto.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Mejora",
        "Formule un objetivo medible.",
        "Defina indicador, línea basal, meta propuesta y plazo.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Mejora · Aplicación",
        "¿Cómo verifica cambio?",
        "Compare medidas con igual definición.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Experiencia",
        "Diseñe una pregunta de comprensión.",
        "Use lenguaje claro y solicite explicación con palabras propias.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Experiencia · Aplicación",
        "¿Qué sesgo puede existir?",
        "La muestra puede excluir usuarios de otros turnos.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Auditoría",
        "Una muestra carece de fecha. ¿Qué implica?",
        "La evidencia pierde trazabilidad; consulte registro original.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Auditoría · Aplicación",
        "Diseñe una ficha.",
        "Incluya criterio, evidencia, fecha y responsable.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Integración",
        "Prepare un informe de mejora.",
        "Describa problema, medida, intervención y límites.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Integración · Aplicación",
        "¿Cómo comunica resultados?",
        "Use datos agregados y explicite incertidumbre.",
        "Justifica la decisión y explicita supuestos o límites."
      ]
    ],
    "workshops": [
      [
        "Se detectan 6 discrepancias en 120 entregas simuladas.",
        "Calcule la tasa y proponga una barrera.",
        "6/120 × 100 = 5 %. Compare la orden y presentación mediante una verificación registrada.",
        "Expresa tasa y propone barrera medible."
      ],
      [
        "Un incidente se detectó antes de entregar el producto.",
        "Analice el evento sin atribuir culpa.",
        "Describa secuencia, barreras que funcionaron y factores contribuyentes. Proponga seguimiento con responsable.",
        "Distingue hecho, hipótesis y mejora."
      ]
    ],
    "notebooks": [],
    "sections": [
      {
        "title": "Indicadores de proceso",
        "body": "Un indicador resume una dimensión definida de un proceso. El numerador cuenta eventos que cumplen un criterio y el denominador identifica oportunidades observadas. La comparación temporal exige definiciones y periodos consistentes.\n\n**Ejemplo** En 120 entregas simuladas se hallan 6 discrepancias. La proporción es 6/120 × 100 = 5 %.\n\n**Consigna** Compare con 4 discrepancias en 100 entregas."
      },
      {
        "title": "Incidentes y aprendizaje",
        "body": "Un incidente puede detectarse antes de producir daño. El análisis reconstruye secuencia, condiciones y barreras. El reporte facilita aprendizaje cuando permite identificar mejoras y seguimiento. La causa requiere investigación y evidencia.\n\n**Ejemplo** Una etiqueta ambigua se detecta durante una verificación y se detiene la entrega. La barrera funcionó en ese punto.\n\n**Consigna** Proponga una mejora y su medida."
      },
      {
        "title": "Auditoría y evidencia",
        "body": "Una auditoría compara evidencia con criterios definidos. La evidencia debe permitir rastrear origen, fecha y alcance. Un hallazgo sobre una muestra describe la muestra y requiere justificar cualquier inferencia al lote o proceso.\n\n**Ejemplo** Un informe conforme de una muestra no identifica el lote del que procede. Falta el vínculo documental.\n\n**Consigna** Explique qué falta para evaluar el hallazgo."
      }
    ],
    "sources": [
      [
        "OMS · Seguridad del paciente",
        "https://www.who.int/publications/i/item/9789240010338"
      ]
    ]
  },
  "logistica": {
    "weeks": [
      [
        "Recepción",
        "¿Qué compara al recibir un lote?",
        "Orden, producto, cantidad, lote, vencimiento y estado.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Recepción · Aplicación",
        "Hay una diferencia. ¿Qué registra?",
        "Documento, diferencia, fecha y responsable.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "FEFO",
        "Un lote vence antes y está retenido. ¿Cuál considera?",
        "El apto según vencimiento y condiciones; el retenido requiere evaluación.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "FEFO · Aplicación",
        "¿Qué distingue FEFO de FIFO?",
        "FEFO prioriza vencimiento; FIFO, ingreso.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Inventario",
        "Calcule saldo 70 + 20 − 15.",
        "75 unidades.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Inventario · Aplicación",
        "¿Cómo concilia un saldo distinto?",
        "Cuente, contraste movimientos y documente antes de ajustar.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Temperatura",
        "Un registrador muestra una excursión. ¿Qué hace?",
        "Segregue según procedimiento y solicite evaluación documentada.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Temperatura · Aplicación",
        "¿Qué datos conserva?",
        "Lote, periodo, temperaturas y decisiones autorizadas.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Almacenamiento",
        "Distinga ubicación apta y cuarentena.",
        "La cuarentena separa productos pendientes de evaluación.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Almacenamiento · Aplicación",
        "¿Cómo evita salida accidental?",
        "Use identificación y controles de ubicación y sistema.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Alertas",
        "Una alerta afecta un lote. ¿Cómo delimita unidades?",
        "Contraste identificador oficial con registros por lote.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Alertas · Aplicación",
        "¿Qué informa al responsable?",
        "Existencias, movimientos y unidades localizadas.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Transporte",
        "Diseñe registro de despacho.",
        "Incluya producto, lote, cantidad, destino, condiciones y responsable.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Transporte · Aplicación",
        "¿Qué revisa al recibir devolución?",
        "Integridad y condiciones documentadas antes de decidir estado.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Integración",
        "Prepare una conciliación de tres lotes.",
        "Compare saldo, vencimiento y estado por lote.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Integración · Aplicación",
        "Proponga un indicador.",
        "Diferencias confirmadas sobre movimientos revisados en periodo.",
        "Justifica la decisión y explicita supuestos o límites."
      ]
    ],
    "workshops": [
      [
        "Un lote próximo a vencer está retenido y otro vence después y está apto.",
        "Aplique FEFO considerando el estado.",
        "Mantenga el lote retenido bajo evaluación. Considere el apto si cumple condiciones y registre los movimientos.",
        "Integra fecha y estado de calidad."
      ],
      [
        "El registro muestra una diferencia entre saldo físico y digital.",
        "Diseñe una conciliación.",
        "Cuente con procedimiento autorizado, revise entradas y salidas por lote y documente diferencias antes de ajustes.",
        "Conserva trazabilidad del ajuste."
      ]
    ],
    "notebooks": [],
    "sections": [
      {
        "title": "Rotación por vencimiento",
        "body": "FEFO prioriza el vencimiento más próximo entre productos aptos. El estado de calidad y las condiciones de conservación deben verificarse. Las unidades retenidas requieren resolución autorizada.\n\n**Ejemplo** El lote A vence antes y está retenido. El lote B está apto y vence después. El estado de A impide considerarlo disponible sin evaluación.\n\n**Consigna** Diseñe una tabla de selección."
      },
      {
        "title": "Punto de reposición",
        "body": "Un modelo simple suma demanda durante el plazo de entrega y reserva de seguridad. La demanda y el plazo pueden variar, por lo que los parámetros requieren revisión.\n\n**Ejemplo** Con demanda media de 8 unidades/día, plazo de 5 días y reserva de 12 unidades, el punto es 8 × 5 + 12 = 52 unidades.\n\n**Consigna** Calcule con 10 unidades/día, 4 días y reserva 15."
      },
      {
        "title": "Conciliación de saldos",
        "body": "El saldo documental resulta de saldo inicial más entradas menos salidas. Una diferencia física exige revisar movimientos, lotes y documentos antes de un ajuste autorizado.\n\n**Ejemplo** Saldo inicial 70, entradas 20 y salidas 15 dan 75 unidades. Un conteo de 73 difiere en −2.\n\n**Consigna** Si se documenta una salida omitida de 1 unidad, calcule la diferencia restante."
      }
    ],
    "sources": [
      [
        "ISP Chile · Buenas prácticas de farmacia",
        "https://www.ispch.gob.cl/wp-content/uploads/2025/09/RECOMENDACIONES-BUENAS-PRACTICAS-DE-FARMACIA.pdf"
      ]
    ]
  },
  "magistral": {
    "weeks": [
      [
        "Fórmula",
        "Una fórmula académica usa 3 g en 100 g. Escale a 40 g.",
        "1,2 g del componente y 38,8 g de base.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Fórmula · Aplicación",
        "¿Qué supuesto aplica?",
        "Proporción constante y masa final definida.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Unidades",
        "Convierta 0,25 g a mg.",
        "250 mg.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Unidades · Aplicación",
        "¿Por qué verifica unidades antes de calcular?",
        "Evita errores de factor de conversión.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Materias primas",
        "¿Qué identifica en un certificado?",
        "Sustancia, lote, especificaciones, resultados y procedencia.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Materias primas · Aplicación",
        "¿Qué ocurre si falta identidad?",
        "No valide hasta aclaración autorizada.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Registro",
        "Diseñe una hoja de elaboración académica.",
        "Incluya fórmula, lotes, cantidades, proceso, controles y responsables.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Registro · Aplicación",
        "¿Cómo corrige un error?",
        "Rectificación trazable según procedimiento.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Medición",
        "Una balanza registra valores variables. ¿Qué revisa?",
        "Estado, verificación y condiciones de uso según procedimiento.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Medición · Aplicación",
        "¿Puede promediar sin investigar?",
        "Primero revise causa y validez de medición.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Calidad",
        "Distinga uniformidad y apariencia.",
        "La apariencia no demuestra por sí sola uniformidad de contenido.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Calidad · Aplicación",
        "¿Qué define un control?",
        "Método, criterio y registro apropiados.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Conservación",
        "¿Cómo determina plazo y condiciones?",
        "Consulte requisitos y evidencia específica aplicable con responsable.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Conservación · Aplicación",
        "¿Puede extrapolar entre fórmulas?",
        "Requiere justificación específica.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Integración",
        "Audite un registro sin lote de materia prima.",
        "Identifique brecha y solicite verificación antes de validación.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Integración · Aplicación",
        "Prepare un resumen de cálculo.",
        "Muestre unidades, factores y comprobación de masa.",
        "Justifica la decisión y explicita supuestos o límites."
      ]
    ],
    "workshops": [
      [
        "Una fórmula académica contiene 3 g de componente en 100 g totales.",
        "Escale a 40 g y verifique la suma.",
        "3 × 40/100 = 1,2 g del componente y 38,8 g de base en el modelo.",
        "Conserva proporción y masa total."
      ],
      [
        "Una hoja de elaboración ficticia carece de identificación de lote.",
        "Identifique la información faltante.",
        "Detenga la validación documental y consulte el procedimiento y responsable. Registre la aclaración antes de continuar.",
        "Reconoce la brecha de trazabilidad."
      ]
    ],
    "notebooks": [
      [
        "Escalamiento académico",
        "Una fórmula matemática ficticia contiene 4 g de componente en 100 g totales. Se estudia una masa final de 75 g.",
        "El factor de escala es 75/100 = 0,75. Multiplique cada masa por ese factor y compruebe la suma. Este ejercicio se limita al cálculo.",
        [
          "Calcule masa de componente.",
          "Calcule masa restante.",
          "Compruebe el porcentaje."
        ],
        [
          "4 × 0,75 = 3 g.",
          "75 − 3 = 72 g.",
          "3/75 × 100 = 4 %."
        ]
      ],
      [
        "Trazabilidad de materias primas",
        "Una hoja simulada identifica una materia prima por nombre, pero carece de lote. El registro de recepción contiene dos lotes posibles.",
        "La identificación por nombre no vincula la materia prima concreta. Una revisión documental debe conservar el historial y justificar cualquier rectificación.",
        [
          "Identifique la brecha.",
          "Enumere fuentes a contrastar.",
          "Describa la resolución autorizada."
        ],
        [
          "Falta el lote utilizado.",
          "Revise recepción, identificación, movimientos y hoja original.",
          "Solicite revisión del responsable; documente evidencia y rectificación sin inventar el lote."
        ]
      ],
      [
        "Estabilidad y alcance",
        "Una preparación ficticia conserva apariencia durante siete días. No hay datos de estabilidad específicos.",
        "La estabilidad considera atributos físicos, químicos y microbiológicos según producto y condiciones. La apariencia por sí sola tiene alcance limitado.",
        [
          "Describa lo observado.",
          "Explique por qué no fija un plazo.",
          "Identifique qué consulta."
        ],
        [
          "La apariencia observada no cambió durante el periodo.",
          "Faltan estudios y criterios pertinentes.",
          "Revise normativa, documentación específica y evaluación profesional autorizada."
        ]
      ]
    ],
    "sections": [
      {
        "title": "Escalamiento de una fórmula",
        "body": "Una fórmula académica expresa cantidades para una masa o volumen final. Escalar conserva proporciones cuando los componentes y el modelo son compatibles. La validación de una preparación real requiere supervisión y procedimientos autorizados.\n\n**Ejemplo** Una fórmula modelo contiene 3 g de componente en 100 g totales. Para 40 g corresponden 1,2 g y 38,8 g de base.\n\n**Consigna** Escale el modelo a 60 g."
      },
      {
        "title": "Compatibilidad y estabilidad",
        "body": "La compatibilidad depende de propiedades químicas y físicas de los componentes y del envase. La estabilidad se evalúa con evidencia específica bajo condiciones definidas. La apariencia sola aporta información limitada.\n\n**Ejemplo** Una preparación ficticia mantiene su apariencia durante un periodo breve.\n\n**Consigna** ¿Puede asignar un plazo de validez por apariencia?"
      },
      {
        "title": "Trazabilidad de elaboración",
        "body": "Un registro permite vincular fórmula autorizada, materias primas, lotes, controles y responsables. Una desviación requiere investigación documentada. Las rectificaciones deben conservar historial.\n\n**Ejemplo** Una hoja simulada omite el lote de una materia prima.\n\n**Consigna** Describa la revisión documental."
      }
    ],
    "sources": [
      [
        "BCN · LeyChile",
        "https://www.bcn.cl/leychile/"
      ]
    ]
  },
  "insumos": {
    "weeks": [
      [
        "Identidad",
        "Compare referencia y nombre genérico.",
        "La referencia identifica modelo específico; verifique especificaciones.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Identidad · Aplicación",
        "¿Qué coteja en recepción?",
        "Orden, modelo, cantidad, lote y estado.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Esterilidad",
        "Un envase estéril está roto. ¿Qué registra?",
        "Daño, lote y segregación según procedimiento.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Esterilidad · Aplicación",
        "¿Puede asumirse esterilidad?",
        "No se garantiza integridad del sistema.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Compatibilidad",
        "Dos conectores parecen iguales. ¿Qué verifica?",
        "Especificaciones autorizadas y compatibilidad declarada.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Compatibilidad · Aplicación",
        "¿Basta apariencia?",
        "Se requiere documentación específica.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Vencimiento",
        "Compare dos lotes aptos.",
        "Considere fecha y condiciones conforme a procedimiento.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Vencimiento · Aplicación",
        "¿Qué cambia si uno está retenido?",
        "Se mantiene separado hasta evaluación.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Almacenamiento",
        "¿Qué condiciones revisa para un insumo?",
        "Las indicadas por fabricante y registros locales.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Almacenamiento · Aplicación",
        "¿Qué informa ante desviación?",
        "Producto, lote, periodo y condiciones observadas.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Alertas",
        "Una alerta nombra un modelo concreto.",
        "Verifique alcance exacto por referencia y lote.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Alertas · Aplicación",
        "¿Cómo rastrea unidades?",
        "Consulte movimientos documentados.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Inventario",
        "Hay 30 unidades y salen 7.",
        "Quedan 23 unidades si no hay otros movimientos.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Inventario · Aplicación",
        "¿Qué evita en un ajuste?",
        "Cambiar saldos sin evidencia y autorización.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Integración",
        "Diseñe una lista de recepción.",
        "Incluya identidad, integridad, cantidad, trazabilidad y condiciones.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Integración · Aplicación",
        "Defina revisión de incidentes.",
        "Registre hechos, responsables y seguimiento.",
        "Justifica la decisión y explicita supuestos o límites."
      ]
    ],
    "workshops": [
      [
        "Un insumo estéril tiene el envase dañado.",
        "Describa la decisión documental.",
        "Sepárelo según procedimiento y registre producto, lote, daño y responsable. Solicite evaluación antes de uso.",
        "Reconoce integridad del envase y segregación."
      ],
      [
        "Dos dispositivos se parecen pero tienen especificaciones distintas.",
        "Prepare una comparación para recepción.",
        "Verifique referencia, dimensiones, compatibilidad declarada y estado frente a la orden. Escale diferencias.",
        "Usa especificaciones verificables."
      ]
    ],
    "notebooks": [],
    "sections": [
      {
        "title": "Identificación de dispositivos",
        "body": "La identificación de un dispositivo incluye fabricante, referencia o modelo y características pertinentes. Lote o serie permiten trazabilidad según el producto. La compatibilidad se verifica en documentación específica.\n\n**Ejemplo** Dos dispositivos visualmente similares tienen referencias distintas.\n\n**Consigna** Diseñe una lista de recepción."
      },
      {
        "title": "Integridad del envase",
        "body": "El envase protege el dispositivo según su diseño. Un daño puede comprometer la integridad declarada. La evaluación de un producto dudoso requiere segregación y registro conforme al procedimiento.\n\n**Ejemplo** Una unidad etiquetada estéril presenta un sello abierto.\n\n**Consigna** Indique qué documentaría y a quién comunicaría la duda."
      },
      {
        "title": "Tecnovigilancia",
        "body": "La tecnovigilancia reúne información sobre eventos e incidentes asociados a dispositivos. Una sospecha requiere documentar producto, circunstancias y consecuencias conocidas. El canal y responsabilidades se verifican con el ISP y el procedimiento institucional.\n\n**Ejemplo** Una alerta ficticia identifica un modelo y un lote concretos.\n\n**Consigna** Explique cómo delimitaría las unidades afectadas."
      }
    ],
    "sources": [
      [
        "ISP Chile · Tecnovigilancia",
        "https://www.ispch.gob.cl/andim/tecnovigilancia/"
      ]
    ]
  },
  "administracion": {
    "weeks": [
      [
        "Documentos",
        "Compare pedido y factura.",
        "Coteje identificadores, cantidades, precios y condiciones.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Documentos · Aplicación",
        "¿Qué hace ante diferencia?",
        "Registre y remita al responsable antes de aprobar.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Costos",
        "Una caja de 20 unidades cuesta 8000. Calcule costo unitario.",
        "400 por unidad en la misma moneda.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Costos · Aplicación",
        "Compare otra caja de 10 a 4500.",
        "450 por unidad antes de otros costos.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Inventario",
        "Calcule saldo 80 + 30 − 25.",
        "85 unidades.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Inventario · Aplicación",
        "¿Qué valida una conciliación?",
        "Coincidencia con conteo y movimientos respaldados.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Compras",
        "Dos ofertas difieren en plazo. ¿Cómo compara?",
        "Considere unidad equivalente, calidad y entrega documentada.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Compras · Aplicación",
        "¿Qué registra?",
        "Criterios y justificación de selección.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Presupuesto",
        "Una actividad cuesta 120 de un presupuesto de 600.",
        "120/600 × 100 = 20 %.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Presupuesto · Aplicación",
        "¿Qué falta para evaluar avance?",
        "Periodo y otros compromisos.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Procesos",
        "Diseñe un flujo de recepción.",
        "Incluya responsables, verificación y registro de excepciones.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Procesos · Aplicación",
        "¿Dónde ubica un control?",
        "Antes de aprobar recepción.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Indicadores",
        "Se hallan 4 diferencias en 80 pedidos.",
        "5 % de pedidos con diferencia.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Indicadores · Aplicación",
        "¿Puede comparar sin definición común?",
        "Debe mantener criterio y periodo comparables.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Integración",
        "Prepare informe de una factura discrepante.",
        "Incluya evidencia, monto o cantidad, responsable y pendiente.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Integración · Aplicación",
        "Proponga seguimiento.",
        "Defina plazo y confirmación de resolución.",
        "Justifica la decisión y explicita supuestos o límites."
      ]
    ],
    "workshops": [
      [
        "Una factura ficticia muestra 48 unidades y la recepción registra 45.",
        "Describa la conciliación.",
        "Registre la diferencia de 3 unidades, contraste documentos y comunique al responsable antes de aprobar el pago.",
        "Distingue evidencia y ajuste autorizado."
      ],
      [
        "Dos proveedores ofrecen precios distintos por caja y por unidad.",
        "Defina una comparación justa.",
        "Convierta a costo por unidad equivalente e incluya condiciones documentadas de entrega y calidad.",
        "Normaliza unidades y documenta supuestos."
      ]
    ],
    "notebooks": [],
    "sections": [
      {
        "title": "Conciliación de documentos",
        "body": "La recepción compara pedido, entrega y factura. Las diferencias de cantidad o precio requieren revisión y registro. Un ajuste autorizado conserva el documento original y la razón de cambio.\n\n**Ejemplo** Una factura ficticia indica 48 unidades y la recepción 45. La diferencia es de tres unidades.\n\n**Consigna** Prepare una ficha de discrepancia."
      },
      {
        "title": "Costo por unidad",
        "body": "El costo unitario divide costo atribuible por unidades comparables. La comparación requiere considerar presentación, periodo y condiciones. Otros costos pueden modificar la decisión de compra.\n\n**Ejemplo** Una caja de 20 unidades cuesta 8000 unidades monetarias. El costo unitario es 400.\n\n**Consigna** Compare con una caja de 10 unidades a 4500."
      },
      {
        "title": "Indicadores de gestión",
        "body": "Un indicador define numerador, denominador, periodo y fuente. Las tasas permiten comparar volúmenes distintos si la definición es consistente. Un cambio observado puede reflejar variaciones de registro.\n\n**Ejemplo** Se registran 4 discrepancias en 80 pedidos y luego 6 en 150.\n\n**Consigna** Calcule ambas tasas y una limitación."
      }
    ],
    "sources": [
      [
        "OMS · Gestión de inventario",
        "https://www.who.int/tools/quality-management-system-for-non-laboratory-settings/pillar-3--procurement-supply-chain-and-inventory-management"
      ]
    ]
  },
  "farmacologia-profunda": {
    "weeks": [
      [
        "Mecanismos",
        "Distinga afinidad y eficacia.",
        "Afinidad se relaciona con unión; eficacia con respuesta tras activación.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Mecanismos · Aplicación",
        "¿Unión implica activación?",
        "Un antagonista puede unirse sin activar el receptor.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Exposición",
        "Compare farmacocinética y farmacodinamia.",
        "La primera describe exposición; la segunda, respuesta y mecanismos.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Exposición · Aplicación",
        "¿La exposición predice todo efecto?",
        "También influyen sensibilidad y contexto.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Variabilidad",
        "Explique por qué cambia eliminación renal.",
        "Depende de función renal y propiedades del fármaco.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Variabilidad · Aplicación",
        "¿Qué hace ante una duda de ajuste?",
        "Derive a revisión profesional con fuente específica.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Interacciones",
        "Distinga interacción farmacocinética y farmacodinámica.",
        "Una altera exposición; otra modifica respuesta.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Interacciones · Aplicación",
        "¿Cómo documenta una sospecha?",
        "Registre productos, tiempos, fuente y observaciones.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Seguridad",
        "Una reacción aparece tras iniciar un producto.",
        "La temporalidad orienta una sospecha, sin confirmar causalidad.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Seguridad · Aplicación",
        "¿Qué aporta la notificación?",
        "Datos pertinentes para evaluación por canal autorizado.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Sistemas",
        "Explique un efecto mediado por receptor.",
        "Identifique tejido, receptor, señal y respuesta.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Sistemas · Aplicación",
        "¿Por qué importa selectividad?",
        "Puede variar con concentración y tejido.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Evidencia",
        "Compare estudio observacional y ensayo.",
        "El diseño influye en inferencia y sesgos.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Evidencia · Aplicación",
        "¿Qué revisa en una fuente?",
        "Población, desenlace, método y actualidad.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Integración",
        "Prepare ficha de una clase ficticia.",
        "Incluya mecanismo, exposición, riesgos y límites.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Integración · Aplicación",
        "Revise una afirmación universal de beneficio.",
        "Identifique condiciones y evidencia necesaria.",
        "Justifica la decisión y explicita supuestos o límites."
      ]
    ],
    "workshops": [
      [
        "Un registro ficticio incorpora un medicamento nuevo y otro ya usado.",
        "Prepare una revisión de posibles interacciones.",
        "Confirme nombres y presentaciones, consulte fuentes autorizadas y comunique la duda al químico farmacéutico. Documente la fuente.",
        "Evita afirmar causalidad o cambiar tratamientos."
      ],
      [
        "Dos personas hipotéticas tienen distinta función renal.",
        "Explique por qué la exposición puede diferir.",
        "La eliminación de algunos fármacos depende de función renal. La relevancia exige revisar el producto y la evaluación profesional.",
        "Explica variabilidad sin prescribir ajustes."
      ]
    ],
    "notebooks": [],
    "sections": [
      {
        "title": "Mecanismo y respuesta",
        "body": "Una clase farmacológica puede actuar sobre una diana compartida y presentar diferencias de selectividad y exposición. La respuesta depende del tejido, concentración y contexto. Un efecto de laboratorio no predice por sí solo el beneficio clínico.\n\n**Ejemplo** Dos modelos presentan igual respuesta máxima y distinta concentración para alcanzarla.\n\n**Consigna** Distinga potencia y eficacia."
      },
      {
        "title": "Interacciones y evidencia",
        "body": "Las interacciones pueden modificar exposición o respuesta. La relevancia depende de los productos concretos, el contexto y la evidencia. Las fuentes deben identificarse por fecha y alcance.\n\n**Ejemplo** Una lista ficticia incluye varios medicamentos y un suplemento.\n\n**Consigna** Prepare una consulta de interacción sin indicar cambios."
      },
      {
        "title": "Lectura de evidencia",
        "body": "Un estudio describe una población, intervención o exposición y desenlaces. La selección y medición influyen en las inferencias. La incertidumbre debe acompañar la interpretación.\n\n**Ejemplo** Un estudio observacional ficticio informa una asociación sin ajustar por edad.\n\n**Consigna** ¿Qué explicación alternativa considera?"
      }
    ],
    "sources": [
      [
        "OpenStax · Farmacocinética y farmacodinamia",
        "https://openstax.org/books/pharmacology/pages/2-2-pharmacokinetics-and-pharmacodynamics"
      ]
    ]
  },
  "proyectos": {
    "weeks": [
      [
        "Problema",
        "Delimite un problema de inventario.",
        "Defina población, periodo y evidencia.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Problema · Aplicación",
        "Distinga problema y solución.",
        "El problema describe una brecha; la solución requiere evaluar opciones.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Objetivos",
        "Formule un objetivo medible.",
        "Incluya acción, indicador y plazo.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Objetivos · Aplicación",
        "Revise una meta ambigua.",
        "Especifique línea basal y resultado esperado.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Interesados",
        "Identifique actores de un proyecto.",
        "Considere usuarios, equipo y responsables.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Interesados · Aplicación",
        "Prepare una matriz.",
        "Registre interés, influencia y comunicación.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Planificación",
        "Organice tareas y dependencias.",
        "Asigne responsables y fechas.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Planificación · Aplicación",
        "Identifique un riesgo.",
        "Describa probabilidad, impacto y respuesta.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Presupuesto",
        "Calcule 20 % de 600 unidades monetarias.",
        "120 unidades monetarias.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Presupuesto · Aplicación",
        "Compare costos unitarios.",
        "Divida costo total por unidades equivalentes.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Indicadores",
        "Una tasa baja de 12 % a 9 %. Calcule cambio.",
        "Disminuye 3 puntos porcentuales y 25 % respecto de 12 %.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Indicadores · Aplicación",
        "¿Prueba causalidad?",
        "Revise diseño y factores alternativos.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Seguimiento",
        "Diseñe una revisión de avance.",
        "Defina fecha, evidencia y responsable.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Seguimiento · Aplicación",
        "Describa un ajuste.",
        "Documente motivo, efecto y autorización.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Integración",
        "Prepare una propuesta de mejora.",
        "Incluya problema, objetivo, recursos y evaluación.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Integración · Aplicación",
        "Defienda su viabilidad.",
        "Exponga supuestos y límites.",
        "Justifica la decisión y explicita supuestos o límites."
      ]
    ],
    "workshops": [
      [
        "Un proyecto busca reducir diferencias de inventario.",
        "Formule objetivo e indicador.",
        "Defina periodo, unidades revisadas y proporción con diferencia. Registre línea basal y meta propuesta.",
        "Alinea objetivo, medida y plazo."
      ],
      [
        "Un proyecto reporta mejora sin comparación basal.",
        "Identifique la limitación y proponga revisión.",
        "Recupere mediciones comparables y examine cambios en el registro. Explique incertidumbre antes de atribuir efecto.",
        "Distingue resultado observado y causalidad."
      ]
    ],
    "notebooks": [],
    "sections": [
      {
        "title": "Objetivo e indicador",
        "body": "Un proyecto define un problema verificable, objetivo y plazo. El indicador conecta la meta con una medida observable. La línea basal permite comparar resultados bajo una definición estable.\n\n**Ejemplo** Un servicio ficticio registra 12 diferencias en 100 pedidos.\n\n**Consigna** Formule un objetivo medible y su indicador."
      },
      {
        "title": "Riesgos y recursos",
        "body": "La planificación identifica tareas, dependencias, responsables y recursos. Un riesgo se describe mediante probabilidad e impacto. La respuesta propuesta requiere seguimiento.\n\n**Ejemplo** Un proyecto depende de disponer de registros completos antes del análisis.\n\n**Consigna** Diseñe una respuesta al riesgo."
      },
      {
        "title": "Evaluación de resultados",
        "body": "La comparación antes y después requiere periodos y definiciones comparables. Otros cambios pueden explicar parte del resultado. Un informe documenta límites y acciones futuras.\n\n**Ejemplo** Una tasa baja de 8 % a 6 % tras una intervención.\n\n**Consigna** Calcule la diferencia y explique un límite."
      }
    ],
    "sources": [
      [
        "EQUATOR · Guías de investigación",
        "https://equator-network.org/toolkits/writing-research/"
      ]
    ]
  },
  "titulacion": {
    "weeks": [
      [
        "Pregunta",
        "Delimite una pregunta sobre errores de registro.",
        "Defina población, periodo y criterio de error.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Pregunta · Aplicación",
        "¿Es investigable?",
        "Compruebe acceso autorizado a evidencia pertinente.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Diseño",
        "Compare estudio descriptivo y experimental.",
        "El primero describe; el segundo evalúa una intervención bajo diseño definido.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Diseño · Aplicación",
        "¿Qué limita una muestra de conveniencia?",
        "Puede no representar la población.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Fuentes",
        "Evalúe una fuente sin fecha.",
        "Verifique autoría, actualidad y pertinencia.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Fuentes · Aplicación",
        "Diseñe una búsqueda.",
        "Registre términos, bases y criterios de selección.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Ética",
        "Un proyecto usa registros de salud. ¿Qué revisa?",
        "Permisos, finalidad, minimización y requisitos éticos institucionales.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Ética · Aplicación",
        "¿Puede publicar identificadores?",
        "Proteja datos conforme a autorizaciones.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Datos",
        "Defina una variable de discrepancia.",
        "Especifique qué cuenta como evento y unidad de análisis.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Datos · Aplicación",
        "Calcule 6 de 120.",
        "5 % de unidades observadas.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Análisis",
        "Compare tasas entre periodos.",
        "Use igual definición y denominador pertinente.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Análisis · Aplicación",
        "¿Qué sesgo revisa?",
        "Cambios en registro o selección.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Informe",
        "Estructure un informe.",
        "Incluya pregunta, método, resultados, discusión y límites.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Informe · Aplicación",
        "Revise una conclusión causal.",
        "Ajústela al diseño y la evidencia.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Integración",
        "Prepare una defensa oral.",
        "Exponga pregunta, método, hallazgo y límites.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Integración · Aplicación",
        "Responda una objeción.",
        "Reconozca incertidumbre y proponga verificación.",
        "Justifica la decisión y explicita supuestos o límites."
      ]
    ],
    "workshops": [
      [
        "Una propuesta plantea estudiar errores de registro sin definir población.",
        "Delimite la pregunta.",
        "Especifique unidad de análisis, periodo y criterio de error. Determine permisos y manejo de datos antes de recolectar.",
        "Relaciona pregunta, población y ética."
      ],
      [
        "Un informe concluye más de lo que permiten sus datos.",
        "Prepare una defensa de las limitaciones.",
        "Exponga método, resultados, incertidumbre y explicaciones alternativas. Ajuste las conclusiones al diseño.",
        "Reconoce límites de inferencia."
      ]
    ],
    "notebooks": [],
    "sections": [
      {
        "title": "De un problema a una pregunta",
        "body": "Un proyecto comienza con una brecha descrita mediante evidencia. Delimitar población, lugar, periodo y variable permite decidir qué observar. Una pregunta descriptiva mide una característica; una pregunta sobre efecto exige un diseño que permita comparar explicaciones alternativas.\n\n**Ejemplo** Un servicio ficticio registra diferencias de inventario. La pregunta «¿qué proporción de movimientos del mes presenta una diferencia documentada?» define unidad, periodo y evento.\n\n**Consigna** Reescriba «¿por qué funciona mal la farmacia?» como pregunta descriptiva."
      },
      {
        "title": "Plan de recolección",
        "body": "Una variable necesita definición operativa y fuente. La unidad de análisis determina cómo contar observaciones. Los datos faltantes pueden sesgar resultados si se concentran en un grupo. Los permisos y resguardos se establecen antes de acceder a registros.\n\n**Ejemplo** De 100 registros elegibles, 10 carecen de fecha. Excluirlos modifica el denominador y puede alterar la comparación.\n\n**Consigna** Diseñe tres columnas y una regla para datos faltantes."
      },
      {
        "title": "Defensa de resultados",
        "body": "Una conclusión responde la pregunta dentro de los límites del diseño. La discusión compara explicaciones y reconoce incertidumbre. Las recomendaciones deben vincularse con hallazgos verificables y recursos disponibles.\n\n**Ejemplo** Una tasa baja de 10 % a 8 % tras un cambio de registro. La diferencia es de 2 puntos porcentuales y el cambio de medición puede influir.\n\n**Consigna** Redacte una conclusión y una limitación."
      }
    ],
    "sources": [
      [
        "EQUATOR · STROBE",
        "https://equator-network.org/reporting-guidelines/strobe/"
      ]
    ]
  },
  "integracion": {
    "weeks": [
      [
        "Recepción",
        "Un lote presenta daño de envase. ¿Qué hace?",
        "Identifique lote y segregue según procedimiento para evaluación.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Recepción · Aplicación",
        "¿Qué registra?",
        "Documento, daño, fecha y responsable.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Inventario",
        "Compare saldo físico y digital.",
        "Reconcilie movimientos por lote antes de ajustar.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Inventario · Aplicación",
        "¿Cómo documenta ajuste?",
        "Registre evidencia y autorización.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Dispensación",
        "Una orden carece de unidad. ¿Cómo procede?",
        "Consulte al profesional autorizado antes de continuar.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Dispensación · Aplicación",
        "Diseñe un traspaso.",
        "Incluya hecho, duda y responsable.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Conservación",
        "Un registro térmico tiene una brecha.",
        "Separe según procedimiento y solicite evaluación.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Conservación · Aplicación",
        "¿Qué dato falta?",
        "Periodo y condiciones verificadas.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Seguridad",
        "Una alerta coincide con un lote.",
        "Verifique alcance oficial y localice unidades.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Seguridad · Aplicación",
        "¿Cómo evita salidas?",
        "Aplique controles institucionales de segregación.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Comunicación",
        "Un usuario reclama demora.",
        "Escuche, explique estado confirmado y canal de seguimiento.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Comunicación · Aplicación",
        "¿Qué evita?",
        "Promesas sin respaldo y datos innecesarios.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Mejora",
        "Se detectan 4 diferencias en 80 pedidos.",
        "La tasa es 5 %. Proponga verificación de proceso.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Mejora · Aplicación",
        "¿Cómo evalúa mejora?",
        "Compare periodos con igual definición.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Integración",
        "Organice un caso de recepción a entrega.",
        "Documente controles, pendientes y decisiones autorizadas.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Integración · Aplicación",
        "Prepare reflexión.",
        "Identifique límites de rol y aprendizaje.",
        "Justifica la decisión y explicita supuestos o límites."
      ]
    ],
    "workshops": [
      [
        "En una recepción simulada llega un lote con alerta y temperatura sin registrar.",
        "Organice la respuesta y los registros.",
        "Identifique lote, mantenga segregación según procedimiento, verifique alerta y registro térmico con el responsable autorizado.",
        "Coordina trazabilidad y seguridad."
      ],
      [
        "Una persona solicita información sobre una entrega retenida.",
        "Redacte una explicación y traspaso.",
        "Explique el estado confirmado, la revisión pendiente y el canal de seguimiento. Proteja datos personales.",
        "Comunica con claridad y límites de rol."
      ]
    ],
    "notebooks": [],
    "sections": [
      {
        "title": "Recepción y estado",
        "body": "La recepción verifica identidad, cantidad, lote y condiciones documentadas. Una discrepancia requiere segregación o revisión según procedimiento. El registro conserva la decisión autorizada.\n\n**Ejemplo** Un lote ficticio llega con un envase dañado.\n\n**Consigna** Prepare un registro de recepción."
      },
      {
        "title": "Cadena de frío",
        "body": "Las condiciones de conservación dependen del producto y presentación. Una excursión térmica exige revisar registros y evaluación autorizada. La decisión de uso considera evidencia específica.\n\n**Ejemplo** Un registrador ficticio muestra una brecha de datos durante el transporte.\n\n**Consigna** ¿Qué información solicita?"
      },
      {
        "title": "Traspaso de una discrepancia",
        "body": "La integración de procesos exige comunicar hechos, dudas y responsabilidades. Un traspaso verificable identifica la fuente y el estado de resolución. La privacidad limita los datos compartidos.\n\n**Ejemplo** Una orden ficticia tiene una unidad ambigua durante la revisión.\n\n**Consigna** Redacte un traspaso al responsable."
      }
    ],
    "sources": [
      [
        "ISP Chile · Buenas prácticas de farmacia",
        "https://www.ispch.gob.cl/wp-content/uploads/2025/09/RECOMENDACIONES-BUENAS-PRACTICAS-DE-FARMACIA.pdf"
      ]
    ]
  },
  "farmacoterapia": {
    "weeks": [
      [
        "Conciliación",
        "Dos listas tienen nombres comerciales distintos.",
        "Compare principios activos, formas y fuentes con responsable.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Conciliación · Aplicación",
        "¿Qué registra si hay duda?",
        "Discrepancia y consulta profesional.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Exposición",
        "Explique variación de exposición entre personas.",
        "Pueden influir función orgánica, formulación y otras variables.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Exposición · Aplicación",
        "¿Puede indicar un ajuste individual?",
        "Requiere evaluación clínica autorizada.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Interacciones",
        "Un caso menciona varios medicamentos.",
        "Revise fuentes específicas y comunique posibles interacciones.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Interacciones · Aplicación",
        "¿Qué distingue sospecha y confirmación?",
        "La sospecha requiere evaluación contextual.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Seguridad",
        "Una persona refiere síntoma tras iniciar producto.",
        "Registre cronología y datos pertinentes para revisión profesional.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Seguridad · Aplicación",
        "¿Cómo consulta notificación?",
        "Revise canal vigente del ISP.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Sistemas",
        "Relacione un efecto con un mecanismo.",
        "Identifique receptor o proceso y respuesta posible.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Sistemas · Aplicación",
        "¿Es universal el efecto?",
        "Depende de exposición y contexto.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Fuentes",
        "Dos fichas difieren en advertencias.",
        "Verifique producto, presentación y versión autorizada.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Fuentes · Aplicación",
        "¿Qué anota?",
        "Fuente, fecha y discrepancia pendiente.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Seguimiento",
        "Diseñe una ficha de consulta.",
        "Incluya motivo, productos, fuentes y dudas.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Seguimiento · Aplicación",
        "¿Quién decide cambios?",
        "El profesional autorizado según contexto.",
        "Justifica la decisión y explicita supuestos o límites."
      ],
      [
        "Integración",
        "Prepare un análisis de caso ficticio.",
        "Separe hechos, riesgos posibles, evidencia y límites.",
        "Explica el concepto con hechos o unidades pertinentes."
      ],
      [
        "Integración · Aplicación",
        "Revise una conclusión apresurada.",
        "Explicite datos faltantes y derivación.",
        "Justifica la decisión y explicita supuestos o límites."
      ]
    ],
    "workshops": [
      [
        "Un caso ficticio presenta varios medicamentos y una posible duplicidad.",
        "Prepare información para revisión profesional.",
        "Liste principios activos, presentaciones, fuentes y dudas. Solicite evaluación del químico farmacéutico antes de cambios.",
        "Identifica datos críticos sin prescribir."
      ],
      [
        "Una persona reporta un síntoma tras iniciar un medicamento.",
        "Organice una sospecha de reacción adversa.",
        "Registre cronología, producto y datos pertinentes autorizados. Comunique al profesional responsable y consulte el canal ISP vigente. La asociación temporal no confirma causalidad.",
        "Distingue sospecha de causalidad y protege datos."
      ]
    ],
    "notebooks": [
      [
        "Conciliación al alta",
        "Una lista previa y un documento de alta ficticios muestran dos nombres comerciales asociados al mismo principio activo. El estado de uso de la lista previa es desconocido.",
        "Compare fuentes y fechas. La coincidencia de principio activo plantea una posible discrepancia que requiere aclaración del estado de uso.",
        [
          "Construya una tabla de comparación.",
          "Formule la pregunta pendiente.",
          "Identifique al responsable."
        ],
        [
          "Incluya fuente, fecha, principio activo, forma y estado documentado.",
          "¿Se trata de una sustitución documentada o de uso simultáneo?",
          "La aclaración corresponde al profesional autorizado del equipo."
        ]
      ],
      [
        "Interacciones y suplementos",
        "Una persona ficticia agrega un suplemento a la lista de productos que refiere usar. El registro anterior no lo menciona.",
        "Una revisión de posibles interacciones requiere identificar productos y contexto. La relevancia se contrasta con fuentes específicas y se comunica al profesional.",
        [
          "Liste datos necesarios.",
          "Distinga sospecha y confirmación.",
          "Prepare un traspaso."
        ],
        [
          "Identidad, presentación, uso referido, tiempos y otros productos.",
          "La posibilidad requiere evaluación de evidencia y contexto.",
          "Registre fuente y duda para revisión del químico farmacéutico."
        ]
      ],
      [
        "Formulación y seguridad",
        "Dos presentaciones ficticias comparten principio activo. Una indica liberación modificada y la otra liberación inmediata.",
        "La formulación influye en el perfil de liberación. Las instrucciones de manipulación dependen del producto específico y de su documentación autorizada.",
        [
          "Identifique la diferencia relevante.",
          "Explique qué documento consulta.",
          "Redacte una respuesta ante una duda de sustitución."
        ],
        [
          "Difiere el tipo de liberación.",
          "Consulte registro y folleto de la presentación específica.",
          "Derive la consulta al profesional autorizado para evaluación; documente la duda."
        ]
      ]
    ],
    "sections": [
      {
        "title": "Conciliación y duplicidad",
        "body": "La conciliación compara fuentes sobre el uso de medicamentos. Dos nombres pueden corresponder al mismo principio activo o a presentaciones distintas. La discrepancia necesita aclaración antes de concluir duplicidad.\n\n**Ejemplo** Una lista previa y un alta ficticia incluyen nombres comerciales diferentes.\n\n**Consigna** Prepare una tabla de revisión."
      },
      {
        "title": "Riesgo e incertidumbre",
        "body": "El balance beneficio-riesgo depende de evidencia, contexto y características de la persona. Una sospecha de interacción requiere verificar productos y fuentes. Las decisiones individuales corresponden al profesional autorizado.\n\n**Ejemplo** Un caso ficticio menciona un suplemento ausente del registro previo.\n\n**Consigna** ¿Qué información comunica al responsable?"
      },
      {
        "title": "Formas de liberación modificada",
        "body": "La formulación influye en la liberación del principio activo. Las condiciones de manipulación y administración son específicas de la presentación. La información autorizada debe verificarse antes de orientar.\n\n**Ejemplo** Dos comprimidos ficticios comparten principio activo y difieren en liberación.\n\n**Consigna** ¿Cómo verifica una instrucción de manipulación?"
      }
    ],
    "sources": [
      [
        "OMS · Seguridad en polifarmacia",
        "https://www.who.int/publications-detail-redirect/medication-safety-in-polypharmacy-technical-report"
      ]
    ]
  }
};
