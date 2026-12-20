import type { Lesson } from './lessons';
import type { EvalQuestion } from './unitSemesterAssessments';
import type { UniversityUnit } from './quimicaFarmaciaTrack';

export const QF201_UNITS: UniversityUnit[] = [
  // =========================================================================
  // UNIDAD 1 · SEMANAS 1–4
  // =========================================================================
  {
    unitNumber: 1,
    weeks: 'Semanas 1–4',
    title: 'Termodinámica química: entalpía, entropía, energía libre y espontaneidad',
    summary:
      'Establece las leyes termodinámicas que gobiernan el intercambio energético y la dirección natural de los procesos químicos y bioquímicos: calorimetría, ley de Hess, entropía, energía libre de Gibbs y dependencia térmica de la espontaneidad.',
    chapters: [
      {
        title: 'Primera ley, calorimetría, entalpía de reacción y ley de Hess',
        lesson: {
          goal: 'Aplicar la primera ley de la termodinámica a procesos isotérmicos y a presión constante, calcular calores y entalpías molares mediante calorimetría y determinar ΔH° de reacción usando ley de Hess y entalpías estándar de formación.',
          opening:
            'Desde la energía liberada al oxidar glucosa en una mitocondria hasta el calentamiento peligroso al diluir un ácido fuerte o la estabilidad térmica de un principio activo en bodega, todo proceso químico intercambia energía bajo el principio inviolable de conservación.',
          sections: [
            [
              'Sistema, entorno, primera ley y entalpía (H)',
              'La termodinámica divide el universo en sistema (la porción de materia bajo estudio, p. ej., una reacción en disolución) y entorno (el resto que intercambia energía con ella). La primera ley expresa la conservación de la energía interna: ΔU = q + w, donde q es el calor transferido (J) y w el trabajo presión-volumen (w = −P·ΔV en expansión/compresión a presión constante). Por convención química, la energía que entra al sistema es positiva y la que sale es negativa.',
              'Como la mayoría de las reacciones farmacéuticas y biológicas ocurren abiertas a la atmósfera (presión constante), se define la función de estado entalpía H = U + P·V. A presión constante y solo trabajo P–V, el cambio de entalpía iguala exactamente el calor transferido: ΔH = q_p (kJ o kJ/mol). Un proceso con ΔH < 0 es exotérmico (libera calor al entorno); con ΔH > 0 es endotérmico (absorbe calor).',
            ],
            [
              'Calorimetría a presión constante',
              'En un calorímetro sencillo a presión constante (p. ej., vaso adiabático), el calor absorbido o cedido por la disolución se calcula como q_soln = m·c·ΔT, donde m es la masa total de la disolución (g), c es la capacidad calorífica específica (para agua diluida c ≈ 4,184 J/(g·°C)) y ΔT = T_final − T_inicial (°C o K). Por conservación térmica (asumiendo pérdida despreciable al ambiente), q_rxn = −q_soln.',
              'Para expresar la entalpía molar de reacción ΔH_rxn (kJ/mol) se divide q_rxn (convertido a kJ) entre los moles n del reactivo limitante: ΔH_rxn = q_rxn / n.',
            ],
            [
              'Ley de Hess y entalpías estándar de formación (ΔH°_f)',
              'Debido a que la entalpía es una función de estado (solo depende de los estados inicial y final, no del camino recorrido), la ley de Hess establece que si una ecuación química puede escribirse como suma de pasos elementales, su ΔH es la suma algebraica de las entalpías de esos pasos (invirtiendo el signo si se invierte una ecuación y multiplicando por el factor estequiométrico si se escala).',
              'En forma tabular (referencia estándar: 1 bar, habitualmente 298,15 K), la entalpía estándar de reacción se obtiene desde entalpías estándar de formación: ΔH°_rxn = ∑ n_p·ΔH°_f(productos) − ∑ n_r·ΔH°_f(reactivos), recordando que ΔH°_f = 0 kJ/mol para cualquier elemento en su estado estándar más estable (O₂(g), H₂(g), C(grafito)).',
            ],
          ],
          table: {
            caption: 'Convenciones termodinámicas de signo, variables y unidades (SI / químico)',
            rows: [
              ['Magnitud', 'Símbolo y unidad habitual', 'Interpretación del signo'],
              ['Calor de reacción', 'q_rxn (J o kJ)', 'q_rxn < 0 cede calor al entorno; q_rxn > 0 absorbe calor'],
              ['Entalpía de reacción', 'ΔH_rxn (kJ/mol)', 'ΔH < 0 exotérmica; ΔH > 0 endotérmica'],
              ['Capacidad calorífica esp.', 'c (J/(g·°C) o J/(g·K))', 'Siempre positiva; agua líquida ≈ 4,184 J/(g·°C)'],
              ['Cambio de temperatura', 'ΔT = T_f − T_i (°C o K)', 'ΔT > 0 si la disolución se calienta'],
            ],
          },
          examples: [
            [
              'Calorimetría de neutralización ácido fuerte–base fuerte',
              [
                'Se mezclan 50,0 mL de HCl 1,00 M y 50,0 mL de NaOH 1,00 M inicialmente a 23,0 °C en un calorímetro ideal. La temperatura final sube a 29,5 °C. Asuma masa total m = 100,0 g (ρ ≈ 1,00 g/mL) y c = 4,184 J/(g·°C). Calcule ΔH_neut (kJ/mol).',
                'Cambio térmico: ΔT = 29,5 − 23,0 = +6,5 °C.',
                'Calor absorbido por la disolución: q_soln = 100,0 g × 4,184 J/(g·°C) × 6,5 °C = +2719,6 J = +2,720 kJ.',
                'Calor liberado por la reacción: q_rxn = −q_soln = −2,720 kJ.',
                'Moles de agua formada (reactivos estequiométricos): n = 0,0500 L × 1,00 mol/L = 0,0500 mol.',
                'Entalpía molar: ΔH_neut = −2,720 kJ / 0,0500 mol = −54,4 kJ/mol (coherente con el valor clásico ≈ −55,8 kJ/mol en condiciones ideales).',
              ],
            ],
            [
              'Entalpía de descomposición del peróxido de hidrógeno mediante ΔH°_f',
              [
                'Reacción: 2 H₂O₂(l) → 2 H₂O(l) + O₂(g). Datos (298,15 K): ΔH°_f[H₂O₂(l)] = −187,8 kJ/mol; ΔH°_f[H₂O(l)] = −285,8 kJ/mol; ΔH°_f[O₂(g)] = 0 kJ/mol.',
                'Aplicamos Hess con valores de formación: ΔH°_rxn = [2(−285,8) + 1(0)] − [2(−187,8)].',
                'Cálculo: −571,6 − (−375,6) = −196,0 kJ por cada 2 moles de H₂O₂ descompuestos (es decir, −98,0 kJ/mol de H₂O₂).',
                'Interpretación: proceso fuertemente exotérmico, lo que explica la rápida liberación térmica en presencia de catalasa o impurezas metálicas.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Compresas frías instantáneas basadas en disolución endotérmica',
            context:
              'Un dispositivo sanitario de primeros auxilios activa una bolsa al romper una ampolla de agua que disuelve nitrato de amonio (NH₄NO₃) sólido, provocando un descenso rápido de temperatura en la superficie.',
            analysis:
              'La disolución de NH₄NO₃ posee ΔH_disolución > 0 (endotérmica): la energía requerida para separar la red iónica supera la energía liberada por hidratación. Para compensarlo, el sistema absorbe calor del agua y de la piel en contacto, reduciendo la temperatura local.',
            decision:
              'Conectar el signo de ΔH con la dirección del flujo térmico: exotérmico calienta el entorno (ΔT_soln > 0); endotérmico lo enfría (ΔT_soln < 0).',
          },
          commonErrors: [
            [
              'Invertir el signo de ΔH_rxn al pasar desde q_soln',
              'Si la temperatura del agua SUBE (q_soln > 0), la reacción LIBERÓ calor hacia el agua, por tanto ΔH_rxn es NEGATIVO (exotérmica).',
            ],
            [
              'Restar reactivos menos productos en lugar de productos menos reactivos',
              'La fórmula universal de funciones de estado siempre es Δ = final − inicial = productos − reactivos.',
            ],
            [
              'Mezclar joules (J) y kilojoules (kJ) sin convertir',
              'c se expresa comúnmente en J/(g·°C), mientras ΔH_rxn se reporta en kJ/mol. Divide por 1000 antes de reportar en kJ/mol.',
            ],
          ],
          practice: [
            [
              'A partir de C(s) + ½ O₂(g) → CO(g) (ΔH° = −110,5 kJ) y CO(g) + ½ O₂(g) → CO₂(g) (ΔH° = −283,0 kJ), calcule ΔH° para C(s) + O₂(g) → CO₂(g).',
              'Sumando ambas ecuaciones se cancela CO(g) en ambos lados: ΔH° = −110,5 + (−283,0) = −393,5 kJ/mol.',
            ],
            [
              'Si al disolver 0,100 mol de una sal en 100,0 g de agua (c = 4,184 J/(g·°C)) la temperatura desciende 2,5 °C, calcule ΔH_dis en kJ/mol.',
              'q_soln = 100,0 × 4,184 × (−2,5) = −1046 J = −1,046 kJ. Entonces q_rxn = +1,046 kJ y ΔH_dis = +1,046 / 0,100 = +10,5 kJ/mol (endotérmica).',
            ],
            [
              '¿Por qué no es necesario conocer el mecanismo ni la existencia de catalizadores para calcular ΔH°_rxn con la ley de Hess?',
              'Porque la entalpía es una función de estado: depende exclusivamente de los estados inicial y final, no del camino ni de la velocidad de reacción.',
            ],
          ],
          unitSummary:
            'La primera ley y la calorimetría permiten cuantificar con rigor dimensional el intercambio térmico a presión constante, mientras la ley de Hess y las entalpías de formación calculan ΔH° sin requerir medir cada reacción directamente.',
          takeaway: 'Si el entorno se calienta, la reacción es exotérmica (ΔH < 0); verifica siempre la conversión J ↔ kJ y calcula productos menos reactivos.',
          feedback: 'Anota explícitamente las unidades en cada factor de q = m·c·ΔT para impedir errores de un factor de 1000.',
          sources: [
            ['OpenStax · Chemistry 2e (Cap. 5 Termoquímica)', 'https://openstax.org/books/chemistry-2e/pages/5-introduction'],
            ['NIST · Chemistry WebBook (Datos termoquímicos)', 'https://webbook.nist.gov/chemistry/'],
          ],
        },
      },
      {
        title: 'Entropía, segunda ley, energía libre de Gibbs y espontaneidad',
        lesson: {
          goal: 'Evaluar cualitativa y cuantitativamente el cambio de entropía estándar (ΔS°), calcular la energía libre de Gibbs (ΔG° = ΔH° − TΔS°) cuidando la coherencia dimensional y predecir cómo la temperatura invierte la espontaneidad de una reacción.',
          opening:
            'Muchas disoluciones frías y procesos bioquímicos ocurren espontáneamente aunque absorban calor (ΔH > 0). La entalpía por sí sola no predice dirección: se requiere combinarla con la entropía mediante la energía libre de Gibbs.',
          sections: [
            [
              'Entropía (S) y segunda ley de la termodinámica',
              'La entropía S (en J/(mol·K)) cuantifica la dispersión energética y el número de microestados accesibles de un sistema (S = k_B·ln W). En general, la entropía aumenta al pasar de sólido a líquido y de líquido a gas, al incrementarse la temperatura, al disolver un sólido en agua o cuando una reacción genera mayor número de moles gaseosos (Δn_gas > 0).',
              'La segunda ley establece que todo proceso espontáneo aumenta la entropía total del universo: ΔS_univ = ΔS_sist + ΔS_ent > 0. Según la tercera ley, la entropía de un cristal perfecto a 0 K es nula (S = 0), por lo que las entropías molares estándar S° son siempre valores absolutos positivos.',
            ],
            [
              'Energía libre de Gibbs (G) y criterio de espontaneidad',
              'A temperatura T (en Kelvin, OBLIGATORIAMENTE) y presión constantes, se define la energía libre de Gibbs: ΔG = ΔH − T·ΔS. Su signo resume la segunda ley referida únicamente al sistema: ΔG < 0 indica proceso espontáneo (exergónico) en sentido directo; ΔG > 0 indica proceso no espontáneo en sentido directo (espontáneo en sentido inverso, endergónico); y ΔG = 0 corresponde exactamente al equilibrio termodinámico.',
              'Atención crítica a las unidades: ΔH° suele darse en kJ/mol y ΔS° en J/(mol·K). Para operar coherentemente debes convertir ΔS° a kJ/(mol·K) dividiendo por 1000 antes de multiplicar por T (en K).',
            ],
            [
              'Influencia de la temperatura y temperatura de inversión (T_c)',
              'Combinando signos de ΔH y ΔS se obtienen cuatro escenarios clásicos: (1) ΔH < 0 y ΔS > 0 → siempre espontáneo a toda T; (2) ΔH > 0 y ΔS < 0 → nunca espontáneo a ninguna T; (3) ΔH < 0 y ΔS < 0 → espontáneo a BAJAS temperaturas (domina ΔH); y (4) ΔH > 0 y ΔS > 0 → espontáneo a ALTAS temperaturas (domina −TΔS). En los casos (3) y (4), la temperatura de transición aproximada donde ΔG = 0 es T_c = ΔH / ΔS.',
            ],
          ],
          table: {
            caption: 'Predicción de espontaneidad según signos de ΔH, ΔS y temperatura T',
            rows: [
              ['ΔH', 'ΔS', 'Comportamiento de ΔG = ΔH − TΔS'],
              ['Negativo (−)', 'Positivo (+)', 'ΔG < 0 siempre: espontáneo a toda temperatura'],
              ['Positivo (+)', 'Negativo (−)', 'ΔG > 0 siempre: no espontáneo a ninguna temperatura'],
              ['Negativo (−)', 'Negativo (−)', 'Espontáneo a bajas T (T < ΔH/ΔS); no espontáneo a altas T'],
              ['Positivo (+)', 'Positivo (+)', 'Espontáneo a altas T (T > ΔH/ΔS); no espontáneo a bajas T'],
            ],
          },
          examples: [
            [
              'Cálculo de ΔG° a 298,15 K y temperatura de inversión para CaCO₃(s) ⇌ CaO(s) + CO₂(g)',
              [
                'Datos: ΔH° = +178,3 kJ/mol y ΔS° = +160,5 J/(mol·K) = +0,1605 kJ/(mol·K).',
                'A T = 298,15 K (25 °C): ΔG° = 178,3 − (298,15 × 0,1605) = 178,3 − 47,85 = +130,45 kJ/mol.',
                'Interpretación: al ser ΔG° > 0, la descomposición térmica NO es espontánea a temperatura ambiente.',
                'Temperatura de inversión (ΔG° ≈ 0): T_c = ΔH° / ΔS° = 178,3 / 0,1605 = 1110,9 K (837,8 °C). Por encima de ~838 °C la reacción se vuelve espontánea (base de la calcinación industrial).',
              ],
            ],
            [
              'Síntesis de amoníaco (ΔH < 0, ΔS < 0): compromiso termodinámico',
              [
                'Para N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g): ΔH° = −92,2 kJ/mol y ΔS° = −198,7 J/(mol·K) = −0,1987 kJ/(mol·K).',
                'A T = 298,15 K: ΔG° = −92,2 − (298,15 × (−0,1987)) = −92,2 + 59,24 = −32,96 kJ/mol (espontáneo).',
                'Temperatura de inversión: T_c = (−92,2) / (−0,1987) = 464,0 K (190,9 °C). Por encima de esta temperatura la reacción deja de ser favorecida termodinámicamente en condiciones estándar (aunque industrialmente se usa T alta con catalizador por razones cinéticas).',
              ],
            ],
          ],
          applicationCase: {
            title: 'Efecto hidrofóbico y plegamiento espontáneo de proteínas terapéuticas',
            context:
              'Un anticuerpo monoclonal o una proteína enzimática se pliega espontáneamente en disolución acuosa a 37 °C (310,15 K) escondiendo residuos apolares en su interior.',
            analysis:
              'Aunque ordenar la cadena polipeptídica reduce su propia entropía (ΔS_proteína < 0), liberar moléculas de agua rígidamente estructuradas alrededor de superficies hidrofóbicas genera un gran aumento de entropía del solvente (ΔS_agua >> 0). El balance neto ΔG = ΔH − TΔS resulta negativo, estabilizando la conformación nativa.',
            decision:
              'Valorar siempre la entropía del sistema completo (soluto + solvente) al explicar solubilidad, formación de micelas y desnaturalización de biofármacos.',
          },
          commonErrors: [
            [
              'Restar directamente J/(mol·K) × K a kJ/mol sin dividir por 1000',
              'Provoca un error de tres órdenes de magnitud. Convierte ΔS° a kJ/(mol·K) o ΔH° a J/mol antes de sumar o restar.',
            ],
            [
              'Utilizar temperatura en grados Celsius (°C) dentro de ΔG = ΔH − TΔS',
              'La temperatura en termodinámica es siempre absoluta en Kelvin: T(K) = T(°C) + 273,15.',
            ],
            [
              'Confundir espontaneidad termodinámica (ΔG < 0) con velocidad de reacción rápida',
              'La termodinámica indica si un proceso PUEDE ocurrir; la cinética (Unidad 4) determina CUÁN rápido ocurre. El diamante a 25 °C es termodinámicamente inestable frente al grafito pero cinéticamente inerte.',
            ],
          ],
          practice: [
            [
              '¿Qué signo espera para ΔS° en la reacción 2 N₂O₅(g) → 4 NO₂(g) + O₂(g)? Justifique.',
              'Positivo (ΔS° > 0), porque el número de moles de gas aumenta de 2 moles a 5 moles (Δn_gas = +3), incrementando la dispersión energética.',
            ],
            [
              'Un proceso farmacéutico posee ΔH° = +25,0 kJ/mol y ΔS° = +100 J/(mol·K). ¿Es espontáneo a 25 °C (298,15 K)?',
              'ΔS° = +0,100 kJ/(mol·K). ΔG° = 25,0 − (298,15 × 0,100) = 25,0 − 29,82 = −4,82 kJ/mol. Sí, es espontáneo (impulsado entrópicamente).',
            ],
            [
              'Explique por qué una reacción con ΔH > 0 y ΔS < 0 nunca es espontánea a ninguna temperatura.',
              'Porque tanto ΔH como −TΔS son positivos para todo T > 0 K, asegurando que ΔG = ΔH − TΔS > 0 siempre.',
            ],
          ],
          unitSummary:
            'La energía libre de Gibbs integra entalpía y entropía (con T en Kelvin y unidades homogéneas) para predecir espontaneidad y temperatura de inversión, distinguiendo claramente factibilidad termodinámica de velocidad cinética.',
          takeaway: 'ΔG < 0 predice espontaneidad, NO rapidez; convierte siempre ΔS a kJ/(mol·K) y T a Kelvin.',
          feedback: 'Construye mentalmente el cuadro de signos (±ΔH, ±ΔS) antes de hacer cuentas para validar si el signo de tu respuesta tiene sentido.',
          sources: [
            ['OpenStax · Chemistry 2e (Cap. 16 Termodinámica)', 'https://openstax.org/books/chemistry-2e/pages/16-introduction'],
            ['NIST · Chemistry WebBook', 'https://webbook.nist.gov/chemistry/'],
          ],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf201-u1-q1',
        domain: 'Cálculo',
        question: 'Al mezclar 50,0 mL de HCl 1,00 M y 50,0 mL de NaOH 1,00 M (m = 100,0 g, c = 4,184 J/(g·°C)), la temperatura sube de 23,0 °C a 29,5 °C. ¿Cuál es aproximadamente ΔH_neut (kJ/mol)?',
        options: ['+54,4 kJ/mol', '−2,72 kJ/mol', '−54,4 kJ/mol', '−108,8 kJ/mol'],
        correct: 2,
        explanation: 'q_soln = 100,0 × 4,184 × 6,5 = +2719,6 J ⇒ q_rxn = −2,720 kJ. Dividiendo entre n = 0,0500 mol resulta ΔH_neut = −54,4 kJ/mol.',
      },
      {
        id: 'qf201-u1-q2',
        domain: 'Cálculo',
        question: 'Con ΔH°_f[H₂O₂(l)] = −187,8 kJ/mol y ΔH°_f[H₂O(l)] = −285,8 kJ/mol, ¿cuál es ΔH° para 2 H₂O₂(l) → 2 H₂O(l) + O₂(g)?',
        options: ['−98,0 kJ', '−196,0 kJ', '+196,0 kJ', '−375,6 kJ'],
        correct: 1,
        explanation: 'ΔH° = [2(−285,8) + 0] − [2(−187,8)] = −571,6 + 375,6 = −196,0 kJ.',
      },
      {
        id: 'qf201-u1-q3',
        domain: 'Interpretación',
        question: 'Una reacción tiene ΔH° < 0 y ΔS° < 0. ¿En qué condición de temperatura es espontánea en sentido directo?',
        options: [
          'A cualquier temperatura',
          'A temperaturas bajas (T < ΔH°/ΔS°)',
          'A temperaturas altas (T > ΔH°/ΔS°)',
          'Nunca es espontánea',
        ],
        correct: 1,
        explanation: 'Cuando ΔH° < 0 y ΔS° < 0, el término positivo −TΔS° es pequeño a bajas temperaturas, permitiendo que domine ΔH° < 0 y ΔG° < 0.',
      },
      {
        id: 'qf201-u1-q4',
        domain: 'Cálculo',
        question: 'Para una reacción con ΔH° = +178,3 kJ/mol y ΔS° = +160,5 J/(mol·K), ¿cuál es aproximadamente la temperatura de inversión T_c?',
        options: ['298 K', '555 K', '1111 K', '1,11 K'],
        correct: 2,
        explanation: 'Convirtiendo ΔS° = 0,1605 kJ/(mol·K), T_c = 178,3 / 0,1605 = 1110,9 K ≈ 1111 K.',
      },
      {
        id: 'qf201-u1-q5',
        domain: 'Caso aplicado',
        question: 'Si una reacción de degradación posee ΔG° = −40 kJ/mol a 25 °C, ¿qué puede afirmarse con certeza?',
        options: [
          'La degradación ocurrirá en menos de un segundo',
          'Es termodinámicamente espontánea en sentido directo, pero su velocidad real depende de la cinética (energía de activación)',
          'El medicamento es necesariamente inestable para cualquier uso',
          'Absorbe calor obligatoriamente del entorno',
        ],
        correct: 1,
        explanation: 'El signo de ΔG° indica únicamente favorabilidad termodinámica; la rapidez de degradación está gobernada por parámetros cinéticos.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 2 · SEMANAS 5–8
  // =========================================================================
  {
    unitNumber: 2,
    weeks: 'Semanas 5–8',
    title: 'Equilibrio químico: constantes, cociente de reacción y desplazamiento',
    summary:
      'Modela reacciones reversibles en equilibrio dinámico: constantes Kc y Kp, cociente de reacción Q, vínculo termodinámico ΔG° = −RT ln K, principio de Le Chatelier y resolución de tablas ICE.',
    chapters: [
      {
        title: 'Equilibrio dinámico, constantes Kc y Kp, cociente Q y relación con ΔG°',
        lesson: {
          goal: 'Escribir expresiones rigurosas de Kc, Kp y Q omitiendo fases sólidas y líquidos puros, convertir entre Kc y Kp, predecir dirección de avance comparando Q con K y relacionar K con ΔG° mediante ΔG° = −RT ln K.',
          opening:
            'La inmensa mayoría de los procesos farmacéuticos —ionización de fármacos, unión fármaco-receptor, solubilidad de principios activos y síntesis orgánica— son reversibles y alcanzan un equilibrio dinámico donde las reacciones directa e inversa ocurren a igual velocidad.',
          sections: [
            [
              'Equilibrio dinámico y ley de acción de masas',
              'Para una reacción reversible general aA + bB ⇌ cC + dD, el equilibrio se alcanza cuando v_directa = v_inversa (las concentraciones macroscópicas permanecen constantes, pero las reacciones a nivel molecular continúan ocurriendo). La constante de equilibrio en concentraciones es Kc = ([C]^c·[D]^d) / ([A]^a·[B]^b) (formalmente construida con actividades adimensionales, por lo que K es adimensional).',
              'Las concentraciones de sólidos puros y líquidos puros (como H₂O(l) en soluciones acuosas diluidas) tienen actividad aproximada igual a 1 y NO se escriben explícitamente en la expresión de K ni de Q.',
            ],
            [
              'Relación entre Kc y Kp en equilibrios gaseosos',
              'Para reacciones con gases se utiliza la constante en presiones parciales Kp (en atm o bar). Ambas se vinculan por Kp = Kc·(R·T)^Δn_gas, donde Δn_gas = (moles gaseosos de productos) − (moles gaseosos de reactivos), T está en Kelvin y R = 0,08206 L·atm/(mol·K) cuando Kp usa atmósferas.',
            ],
            [
              'Cociente de reacción (Q) y predicción del sentido de avance',
              'El cociente Q tiene exactamente la misma forma algebraica que K pero evaluado con concentraciones (o presiones) en cualquier instante. Comparar Q con K determina de inmediato la dirección espontánea: si Q < K la reacción avanza hacia productos (→); si Q > K retrocede hacia reactivos (←); y si Q = K el sistema está en equilibrio.',
            ],
            [
              'Conexión termodinámica: ΔG = ΔG° + RT ln Q y ΔG° = −RT ln K',
              'Fuera del estado estándar, ΔG = ΔG° + R·T·ln Q. En el equilibrio (ΔG = 0 y Q = K), resulta la ecuación maestra ΔG° = −R·T·ln K (con R = 8,314 J/(mol·K) y T en K). Así, ΔG° < 0 equivale a K > 1 (productos favorecidos en equilibrio), ΔG° > 0 equivale a K < 1 (reactivos favorecidos) y ΔG° = 0 equivale a K = 1.',
            ],
          ],
          table: {
            caption: 'Relación entre Q, K y ΔG° para diagnosticar un equilibrio químico',
            rows: [
              ['Condición comparada', 'Signo de ΔG', 'Dirección espontánea / predominio'],
              ['Q < K', 'ΔG < 0', 'Avanza hacia productos (→) hasta igualar K'],
              ['Q = K', 'ΔG = 0', 'Equilibrio dinámico establecido (v_dir = v_inv)'],
              ['Q > K', 'ΔG > 0', 'Retrocede hacia reactivos (←) hasta igualar K'],
              ['K >> 1 (ΔG° << 0)', 'Estado estándar favorable', 'Productos fuertemente predominantes en equilibrio'],
            ],
          },
          examples: [
            [
              'Conversión entre Kc y Kp para N₂O₄(g) ⇌ 2 NO₂(g)',
              [
                'A T = 500 K, Kc = 0,040. Calcular Kp (en atm).',
                'Variación de moles gaseosos: Δn_gas = 2 − 1 = +1.',
                'Aplicamos Kp = Kc·(R·T)^Δn_gas = 0,040 × (0,08206 × 500)¹ = 0,040 × 41,03 = 1,64.',
                'Verificación dimensional: se utiliza R = 0,08206 L·atm/(mol·K) y T en K para compatibilidad con atmósferas.',
              ],
            ],
            [
              'Cálculo bidireccional entre ΔG° y K a 298,15 K',
              [
                'Parte A: Si K = 100 a 298,15 K, calcular ΔG°. ΔG° = −(8,314 J/(mol·K))(298,15 K)·ln(100) = −2478,8 × 4,6052 = −11 415 J/mol = −11,4 kJ/mol.',
                'Parte B: Si ΔG° = −10,0 kJ/mol (−10 000 J/mol) a 298,15 K, calcular K. ln K = −ΔG° / (RT) = +10 000 / 2478,8 = +4,034 ⇒ K = e^(4,034) = 56,5.',
                'Coherencia: valores negativos de ΔG° siempre producen K > 1.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Afinidad de unión fármaco-receptor (constante de disociación Kd)',
            context:
              'La unión reversible de un ligando L a su receptor R se describe como R + L ⇌ RL, y en farmacología suele expresarse mediante la constante de disociación Kd = ([R][L]) / [RL] = 1 / K_asociación.',
            analysis:
              'Como Kd es la inversa de la constante de formación del complejo, un Kd PEQUEÑO (p. ej. nanomolar, 10⁻⁹ M) significa una gran constante de asociación y altísima afinidad receptor-fármaco (ΔG° de unión muy negativo).',
            decision:
              'Comparar potencias y afinidades verificando siempre si la fuente reporta Ka (asociación) o Kd (disociación) para no invertir la interpretación farmacológica.',
          },
          commonErrors: [
            [
              'Incluir sólidos puros (como CaCO₃(s) o AgCl(s)) en la expresión de K',
              'Los sólidos y líquidos puros mantienen concentración intrínseca constante (actividad ≈ 1) y se omiten de Kc, Kp y Q.',
            ],
            [
              'Confundir R = 8,314 J/(mol·K) con R = 0,08206 L·atm/(mol·K)',
              'Usa 8,314 en ecuaciones energéticas (ΔG° = −RT ln K, Arrhenius); usa 0,08206 en leyes de gases y Kp/Kc con atm.',
            ],
            [
              'Creer que si K > 1 todas las concentraciones iniciales se convierten instantáneamente en productos',
              'K solo define la relación en equilibrio; la rapidez para alcanzarlo sigue siendo un fenómeno cinético.',
            ],
          ],
          practice: [
            [
              'Escriba la expresión de Kp para CaCO₃(s) ⇌ CaO(s) + CO₂(g).',
              'Omitiendo los dos sólidos puros, resulta simplemente Kp = P(CO₂).',
            ],
            [
              'Si una reacción tiene ΔG° = +15,0 kJ/mol a 298,15 K, ¿espera que K sea mayor o menor que 1?',
              'Menor que 1 (K < 1), porque ΔG° > 0 indica que en el equilibrio predominan los reactivos sobre los productos.',
            ],
            [
              'Para A ⇌ B con Kc = 4,0, en un instante dado [A] = 0,50 M y [B] = 1,00 M. ¿En qué sentido avanzará la reacción?',
              'Q = [B]/[A] = 1,00 / 0,50 = 2,0 < Kc (4,0). Avanzará hacia los productos (A → B) hasta alcanzar Q = 4,0.',
            ],
          ],
          unitSummary:
            'Las constantes Kc y Kp describen la composición de equilibrio (excluyendo sólidos y líquidos puros), el cociente Q diagnostica la dirección instantánea y ΔG° = −RT ln K une termodinámica con equilibrio.',
          takeaway: 'Q < K avanza a productos; ΔG° < 0 equivale a K > 1; verifica siempre qué valor de R corresponde a tus unidades.',
          feedback: 'Antes de escribir cualquier K o Q, revisa el estado físico (s, l, g, ac) de cada especie química.',
          sources: [
            ['OpenStax · Chemistry 2e (Cap. 13 Conceptos de equilibrio)', 'https://openstax.org/books/chemistry-2e/pages/13-introduction'],
            ['LibreTexts · Chemical Equilibrium', 'https://chem.libretexts.org'],
          ],
        },
      },
      {
        title: 'Tablas ICE, principio de Le Chatelier y desplazamiento térmico (van ’t Hoff)',
        lesson: {
          goal: 'Resolver concentraciones de equilibrio mediante tablas ICE (Inicio–Cambio–Equilibrio), predecir desplazamientos frente a perturbaciones de concentración, presión/volumen y temperatura (Le Chatelier) y calcular el efecto cuantitativo térmico con la ecuación de van ’t Hoff.',
          opening:
            'Modificar la temperatura de un refrigerador, el pH gástrico o la presión parcial de oxígeno en los alvéolos pulmonares perturba equilibrios reales. El principio de Le Chatelier y las tablas ICE permiten cuantificar cómo responde el sistema.',
          sections: [
            [
              'Resolución sistemática con tablas ICE',
              'Para encontrar concentraciones en equilibrio a partir de valores iniciales conocidos se construye una tabla ICE: I (concentración inicial), C (cambio estequiométrico en función de una incógnita x, con signo − para el lado que se consume y + para el que se forma) y E (suma I + C). Al sustituir la fila E en la expresión de Kc se resuelve para x y se comprueba el sentido físico (todas las concentraciones E deben ser ≥ 0).',
            ],
            [
              'Principio de Le Chatelier frente a perturbaciones externas',
              'Cuando un sistema en equilibrio sufre una perturbación externa (cambio de concentración, presión/volumen en gases o temperatura), el equilibrio se desplaza en la dirección que tiende a contrarrestar parcialmente dicha perturbación.',
              'Perturbaciones a T constante (agregar/retirar especies o cambiar volumen/presión) desplazan la posición del equilibrio SIN cambiar el valor numérico de K. En cambio, modificar la TEMPERATURA SÍ cambia K: aumentar T favorece el sentido ENDOTÉRMICO (ΔH > 0); disminuir T favorece el sentido EXOTÉRMICO (ΔH < 0). Añadir un catalizador NO cambia K ni la composición en equilibrio: solo acelera por igual v_dir y v_inv.',
            ],
            [
              'Ecuación de van ’t Hoff: dependencia cuantitativa de K con T',
              'Si ΔH° se considera aproximadamente constante en un rango estrecho de temperatura, la ecuación de van ’t Hoff cuantifica el cambio de K: ln(K₂ / K₁) = −(ΔH° / R)·(1/T₂ − 1/T₁), donde R = 8,314 J/(mol·K) y ΔH° debe expresarse en J/mol.',
            ],
          ],
          table: {
            caption: 'Efecto de perturbaciones externas sobre un equilibrio químico',
            rows: [
              ['Perturbación', 'Desplazamiento (Le Chatelier)', '¿Cambia el valor de K?'],
              ['Aumentar [reactivo]', 'Hacia productos (→)', 'No (T constante)'],
              ['Reducir volumen (aumentar P)', 'Hacia el lado con menos moles gaseosos', 'No (T constante)'],
              ['Aumentar temperatura T', 'Hacia la dirección endotérmica', 'Sí (se rige por van ’t Hoff)'],
              ['Agregar un catalizador', 'Ninguno (no altera equilibrio)', 'No (solo acorta el tiempo para llegar)'],
            ],
          },
          examples: [
            [
              'Tabla ICE exacta: H₂(g) + I₂(g) ⇌ 2 HI(g)',
              [
                'A cierta temperatura Kc = 64,0. Se introducen inicialmente [H₂]₀ = 0,50 M, [I₂]₀ = 0,50 M y [HI]₀ = 0 M.',
                'Fila C: −x para H₂, −x para I₂ y +2x para HI. Fila E: [H₂] = 0,50 − x, [I₂] = 0,50 − x, [HI] = 2x.',
                'Sustituyendo en Kc: (2x)² / (0,50 − x)² = 64,0. Tomamos raíz cuadrada positiva en ambos lados: 2x / (0,50 − x) = 8,0.',
                'Despeje: 2x = 4,0 − 8,0x ⇒ 10,0x = 4,0 ⇒ x = 0,40 M.',
                'Concentraciones en equilibrio: [H₂] = [I₂] = 0,10 M; [HI] = 0,80 M. Verificación: (0,80)² / (0,10 × 0,10) = 64,0.',
              ],
            ],
            [
              'Ecuación de van ’t Hoff para una disolución endotérmica',
              [
                'Un proceso endotérmico tiene ΔH° = +50,0 kJ/mol (+50 000 J/mol). Si K₁ es su constante a T₁ = 298,15 K (25 °C), calcular la razón K₂/K₁ al subir a T₂ = 308,15 K (35 °C).',
                'Diferencia inversa de temperaturas: 1/308,15 − 1/298,15 = 0,0032452 − 0,0033540 = −0,0001088 K⁻¹.',
                'ln(K₂/K₁) = −(50 000 / 8,314) × (−0,0001088) = +0,6545 ⇒ K₂/K₁ = e^(0,6545) = 1,92.',
                'Interpretación: al ser endotérmico, elevar 10 °C casi duplica la constante de equilibrio.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Equilibrio hemoglobina–oxígeno (Hb + O₂ ⇌ HbO₂)',
            context:
              'En los pulmones la presión parcial de O₂ es elevada, mientras que en tejidos metabólicamente activos la presión parcial de O₂ es baja y aumenta CO₂/acidez.',
            analysis:
              'Por Le Chatelier, la alta P(O₂) alveolar desplaza el equilibrio hacia la oxihemoglobina (HbO₂, carga de oxígeno). En tejidos periféricos, la baja P(O₂) desplaza el equilibrio hacia la liberación de O₂, mecanismo potenciado por el efecto Bohr (mayor concentración de H⁺ favorece la liberación).',
            decision:
              'Conectar el desplazamiento del equilibrio con la fisiología respiratoria permite comprender cómo cambios de altitud o acidosis alteran la oxigenación tisular.',
          },
          commonErrors: [
            [
              'Afirmar que un catalizador «aumenta el rendimiento» desplazando el equilibrio',
              'El catalizador acelera tanto la reacción directa como la inversa en el mismo factor; alcanza el equilibrio más rápido, pero con idéntica composición final.',
            ],
            [
              'Creer que añadir un gas inerte a volumen constante desplaza un equilibrio gaseoso',
              'Aunque sube la presión total, las presiones parciales y concentraciones molares de los reactivos/productos no cambian, por lo que Q = K permanece inalterado.',
            ],
            [
              'Olvidar el coeficiente estequiométrico al completar la fila C de la tabla ICE',
              'Para 2 HI formado, el cambio es +2x (y además se eleva al cuadrado en Kc), no +x.',
            ],
          ],
          practice: [
            [
              'Para A(ac) ⇌ B(ac) con Kc = 3,0, inicialmente [A]₀ = 0,80 M y [B]₀ = 0. Halle las concentraciones en equilibrio.',
              'Fila E: [A] = 0,80 − x, [B] = x. Ecuación: x / (0,80 − x) = 3,0 ⇒ x = 2,40 − 3x ⇒ 4x = 2,40 ⇒ x = 0,60 M. Resultado: [A] = 0,20 M, [B] = 0,60 M. Verificación: 0,60/0,20 = 3,0.',
            ],
            [
              'En N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g) (ΔH° = −92,2 kJ/mol), ¿hacia dónde se desplaza el equilibrio si: (a) se comprime el reactor; (b) se enfría el reactor?',
              '(a) Hacia productos (de 4 moles de gas a 2 moles de gas). (b) Hacia productos (sentido exotérmico favorece al enfriar).',
            ],
            [
              '¿Por qué solo la temperatura modifica el valor numérico de K?',
              'Porque en ΔG° = −RT ln K, ΔG° y T determinan directamente K; cambios de concentración o presión alteran Q, no K.',
            ],
          ],
          unitSummary:
            'Las tablas ICE resuelven concentraciones exactas en equilibrio, Le Chatelier predice desplazamientos cualitativos ante perturbaciones y van ’t Hoff cuantifica el cambio térmico de K.',
          takeaway: 'Solo la temperatura cambia K; un catalizador acelera la llegada al equilibrio sin moverlo.',
          feedback: 'Sustituye siempre tus valores finales de la tabla ICE en Kc para comprobar que reproduces la constante dada.',
          sources: [
            ['OpenStax · Chemistry 2e (Cap. 13 Equilibrio y Le Chatelier)', 'https://openstax.org/books/chemistry-2e/pages/13-introduction'],
            ['LibreTexts · Chemistry (Equilibrium & van ’t Hoff)', 'https://chem.libretexts.org'],
          ],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf201-u2-q1',
        domain: 'Conocimiento',
        question: '¿Qué especies se omiten siempre en las expresiones de Kc y Kp?',
        options: [
          'Los gases a baja presión',
          'Los sólidos puros y los líquidos puros',
          'Los productos con coeficiente 2',
          'Las especies iónicas en agua',
        ],
        correct: 1,
        explanation: 'Los sólidos y líquidos puros poseen actividad aproximada igual a 1 y no se incluyen explícitamente en K ni Q.',
      },
      {
        id: 'qf201-u2-q2',
        domain: 'Cálculo',
        question: 'Si a 298,15 K una reacción posee K = 100 (R = 8,314 J/(mol·K)), ¿cuál es aproximadamente ΔG°?',
        options: ['+11,4 kJ/mol', '−11,4 kJ/mol', '−4,6 kJ/mol', '−22,8 kJ/mol'],
        correct: 1,
        explanation: 'ΔG° = −RT ln K = −8,314 × 298,15 × ln(100) = −11 415 J/mol ≈ −11,4 kJ/mol.',
      },
      {
        id: 'qf201-u2-q3',
        domain: 'Cálculo',
        question: 'Para H₂(g) + I₂(g) ⇌ 2 HI(g) con Kc = 64,0 e inicio [H₂] = [I₂] = 0,50 M y [HI] = 0, la concentración de HI en equilibrio es:',
        options: ['0,20 M', '0,40 M', '0,80 M', '1,00 M'],
        correct: 2,
        explanation: '2x / (0,50 − x) = 8,0 ⇒ x = 0,40 M. Por tanto [HI] = 2x = 0,80 M (y [H₂] = [I₂] = 0,10 M).',
      },
      {
        id: 'qf201-u2-q4',
        domain: 'Interpretación',
        question: '¿Qué efecto tiene añadir un catalizador a una reacción reversible que ya se encuentra en equilibrio?',
        options: [
          'Aumenta la constante K',
          'Desplaza el equilibrio hacia los productos',
          'No altera la posición ni el valor de K; solo acelera por igual ambos sentidos',
          'Reduce la temperatura del equilibrio',
        ],
        correct: 2,
        explanation: 'Un catalizador disminuye la energía de activación de las reacciones directa e inversa por igual sin cambiar ΔG° ni K.',
      },
      {
        id: 'qf201-u2-q5',
        domain: 'Caso aplicado',
        question: 'Para el equilibrio A ⇌ B con Kc = 4,0, en un instante dado [A] = 0,50 M y [B] = 1,00 M. ¿Qué ocurrirá?',
        options: [
          'Q = 2,0 < K: avanzará formando más B',
          'Q = 2,0 < K: retrocederá formando más A',
          'Q = 0,5 > K: ya está en equilibrio',
          'Kc disminuirá hasta 2,0',
        ],
        correct: 0,
        explanation: 'Q = [B]/[A] = 1,00/0,50 = 2,0 < 4,0, de modo que la reacción avanza en sentido directo (A → B) hasta alcanzar Q = K.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 3 · SEMANAS 9–12
  // =========================================================================
  {
    unitNumber: 3,
    weeks: 'Semanas 9–12',
    title: 'Equilibrio ácido-base, amortiguadores, solubilidad y electroquímica',
    summary:
      'Aplica las leyes de equilibrio a los sistemas iónicos fundamentales en farmacia: pH de ácidos/bases débiles, soluciones amortiguadoras (capacidad tampón), equilibrio de solubilidad (Kps y efecto ion común) y celdas electroquímicas con la ecuación de Nernst.',
    chapters: [
      {
        title: 'Equilibrio ácido-base, pH de electrolitos débiles y soluciones amortiguadoras',
        lesson: {
          goal: 'Calcular el pH de ácidos y bases débiles mediante Ka/Kb y Kw, formular y diseñar soluciones amortiguadoras usando Henderson-Hasselbalch y cuantificar su resistencia frente a adición de ácido o base fuerte.',
          opening:
            'El plasma humano debe mantenerse estrechamente entre pH 7,35 y 7,45; los colirios deben tamponarse para no dañar la córnea; y la mayoría de los principios activos son ácidos o bases débiles cuya solubilidad y absorción dependen del equilibrio protónico.',
          sections: [
            [
              'Autoionización del agua, Kw y fuerza de ácidos/bases débiles',
              'En agua pura a 25 °C, H₂O + H₂O ⇌ H₃O⁺ + OH⁻ cumple Kw = [H₃O⁺][OH⁻] = 1,0 × 10⁻¹⁴, lo cual da pH + pOH = 14,00. Para un ácido débil HA (Ka = [H₃O⁺][A⁻]/[HA]) con concentración analítica inicial C_a, cuando C_a / Ka ≥ 400 suele ser válida la aproximación de ionización pequeña: [H₃O⁺] ≈ √(Ka·C_a). De forma análoga, para una base débil B: [OH⁻] ≈ √(Kb·C_b). Para todo par conjugado ácido-base se cumple Ka·Kb = Kw (pKa + pKb = 14,00 a 25 °C).',
            ],
            [
              'Soluciones amortiguadoras (buffers) y capacidad tampón',
              'Una solución amortiguadora contiene concentraciones apreciables y comparables de un ácido débil y su base conjugada (o base débil y su ácido conjugado). Su pH se describe por la ecuación de Henderson-Hasselbalch: pH = pKa + log₁₀([A⁻] / [HA]).',
              'Al añadir una pequeña cantidad de ácido fuerte (H⁺), la base conjugada A⁻ lo neutraliza convirtiéndose en HA; al añadir base fuerte (OH⁻), el ácido débil HA la neutraliza convirtiéndose en A⁻. La capacidad tampón es máxima cuando pH = pKa ([A⁻] = [HA]) y es útil dentro de la ventana pH ≈ pKa ± 1. Además, aumentar la concentración total del tampón incrementa la cantidad de ácido/base que resiste sin cambiar bruscamente de pH.',
            ],
            [
              'Sistemas amortiguadores fisiológicos y galénicos',
              'En la sangre, el principal buffer extracelular es bicarbonato / ácido carbónico (CO₂ disuelto / HCO₃⁻), regulado dinámicamente por ventilación pulmonar y riñón. En formulaciones farmacéuticas (inyectables, oftálmicos, soluciones orales), los tampones citrato, fosfato o acetato estabilizan tanto la tolerabilidad fisiológica como la estabilidad química del principio activo.',
            ],
          ],
          table: {
            caption: 'Relaciones clave de pH para electrolitos débiles y soluciones amortiguadoras (25 °C)',
            rows: [
              ['Sistema', 'Ecuación operativa', 'Condición de validez'],
              ['Ácido débil (HA)', '[H⁺] ≈ √(Ka·C_a); pH = −log₁₀[H⁺]', 'C_a / Ka ≥ 400 (grado disociación < 5 %)'],
              ['Base débil (B)', '[OH⁻] ≈ √(Kb·C_b); pH = 14 − pOH', 'C_b / Kb ≥ 400'],
              ['Tampón (HA / A⁻)', 'pH = pKa + log₁₀([A⁻]/[HA])', 'Máxima eficacia en pH = pKa ± 1'],
              ['Par conjugado', 'Ka·Kb = Kw = 1,0 × 10⁻¹⁴', 'A 25 °C (Kw aumenta al subir T)'],
            ],
          },
          examples: [
            [
              'Cálculo de pH para un ácido débil monoprótico (ácido acético)',
              [
                'Calcular el pH de una solución de ácido acético 0,10 M (Ka = 1,8 × 10⁻⁵).',
                'Verificamos criterio de aproximación: C_a / Ka = 0,10 / (1,8 × 10⁻⁵) = 5556 ≥ 400 (válida).',
                'Calculamos [H⁺] = √(0,10 × 1,8 × 10⁻⁵) = √(1,8 × 10⁻⁶) = 1,342 × 10⁻³ M.',
                'pH = −log₁₀(1,342 × 10⁻³) = 2,87 (comparar con HCl 0,10 M, que tendría pH = 1,00).',
              ],
            ],
            [
              'Resistencia de un tampón acetato frente a agua pura al añadir HCl',
              [
                'Un litro de buffer acetato contiene [HA] = 0,20 M y [A⁻] = 0,20 M (pKa = 4,74), por lo que su pH inicial es 4,74.',
                'Se agregan 0,020 mol de HCl (despreciando cambio de volumen). Reacción completa: A⁻ + H⁺ → HA.',
                'Nuevos moles/concentraciones: [A⁻] = 0,20 − 0,020 = 0,18 M; [HA] = 0,20 + 0,020 = 0,22 M.',
                'Nuevo pH = 4,74 + log₁₀(0,18 / 0,22) = 4,74 − 0,087 = 4,65 (ΔpH = solo −0,09 unidades).',
                'Contraste: agregar esos mismos 0,020 mol de HCl a 1,00 L de agua pura (pH 7,00) desploma el pH a −log₁₀(0,020) = 1,70 (ΔpH = −5,30 unidades).',
              ],
            ],
          ],
          applicationCase: {
            title: 'Elección racional del buffer para una formulación oftálmica a pH 7,2',
            context:
              'Un formulador debe elegir entre tampón acetato (pKa ≈ 4,74) o tampón fosfato (pKa₂ ≈ 7,21) para estabilizar un colirio a pH fisiológico 7,2.',
            analysis:
              'Para lograr máxima capacidad amortiguadora se requiere un ácido débil cuyo pKa diste menos de ±1 unidad del pH objetivo. A pH 7,2, el buffer acetato está a casi 2,5 unidades de su pKa (casi sin ácido libre para neutralizar bases), mientras que el par H₂PO₄⁻/HPO₄²⁻ posee pKa₂ ≈ 7,21 (relación cercana a 1:1).',
            decision:
              'Seleccionar el sistema fosfato por encontrarse en la zona óptima de capacidad tampón, verificando además compatibilidad química con el principio activo e isotonicidad.',
          },
          commonErrors: [
            [
              'Olvidar la estequiometría de neutralización al añadir ácido o base fuerte a un buffer',
              'Primero realiza el balance de moles (reacción completa con el componente opuesto del buffer) y recién después aplica Henderson-Hasselbalch con la nueva razón.',
            ],
            [
              'Usar Henderson-Hasselbalch fuera de su rango efectivo o con concentraciones ínfimas',
              'A 10⁻⁶ M o a 3 unidades de pH del pKa, la disociación del agua y la baja concentración invalidan la aproximación práctica del tampón.',
            ],
            [
              'Aplicar [H⁺] = √(Ka·C_a) a un ácido fuerte como HCl',
              'Un ácido fuerte se disocia completamente ([H⁺] = C_a); Ka solo describe ácidos débiles en equilibrio parcial.',
            ],
          ],
          practice: [
            [
              'Calcule el pH de una solución acuosa de amoníaco NH₃ 0,10 M (Kb = 1,8 × 10⁻⁵) a 25 °C.',
              'Como C_b/Kb = 5556 ≥ 400: [OH⁻] = √(0,10 × 1,8 × 10⁻⁵) = 1,342 × 10⁻³ M ⇒ pOH = 2,87 ⇒ pH = 14,00 − 2,87 = 11,13.',
            ],
            [
              '¿Qué sistema amortiguador tiene mayor capacidad tampón a pH 4,7: acetato (pKa 4,74) o fosfato (pKa₂ 7,21)?',
              'El buffer acetato, porque su pKa está prácticamente igualado al pH objetivo (|pH − pKa| = 0,04 ≪ 1).',
            ],
            [
              'Si pKa de un ácido débil es 5,00, calcule el pKb de su base conjugada a 25 °C.',
              'Como pKa + pKb = 14,00, resulta pKb = 14,00 − 5,00 = 9,00.',
            ],
          ],
          unitSummary:
            'El control del pH en sistemas biológicos y galénicos descansa en las constantes Ka, Kb y Kw y en soluciones amortiguadoras diseñadas alrededor de pH = pKa ± 1.',
          takeaway: 'Un buen buffer requiere pKa cercano al pH objetivo y concentración suficiente de ambos miembros del par conjugado.',
          feedback: 'Verifica siempre el cociente C_a / Ka antes de usar la aproximación simplificada de raíz cuadrada.',
          sources: [
            ['OpenStax · Chemistry 2e (Cap. 14 Equilibrio ácido-base)', 'https://openstax.org/books/chemistry-2e/pages/14-introduction'],
            ['LibreTexts · Chemistry (Acid-Base & Buffers)', 'https://chem.libretexts.org'],
          ],
        },
      },
      {
        title: 'Equilibrio de solubilidad (Kps), efecto del ion común y fundamentos electroquímicos',
        lesson: {
          goal: 'Calcular solubilidades molares a partir de Kps considerando estequiometría e ion común, predecir precipitación comparando Qps con Kps, y calcular potenciales de celda no estándar usando la ecuación de Nernst y ΔG° = −nFE°.',
          opening:
            'Desde la precipitación de fármacos intravenosos incompatibles hasta el funcionamiento de los electrodos de un pH-metro o los biosensores de glucosa, los equilibrios de solubilidad y redox gobiernan la práctica analítica y clínica.',
          sections: [
            [
              'Producto de solubilidad (Kps), solubilidad molar y precipitación',
              'Para una sal poco soluble M_aX_b(s) ⇌ a M^(b+)(ac) + b X^(a−)(ac), el producto de solubilidad es Kps = [M^(b+)]^a·[X^(a−)]^b (el sólido puro se omite). Si s es la solubilidad molar (mol/L de sal disuelta), las concentraciones son a·s y b·s. Por ejemplo, para sales 1:1 (AgCl), Kps = s²; para sales 1:2 (PbI₂), Kps = s·(2s)² = 4s³.',
              'El criterio de precipitación compara el producto iónico instantáneo Qps con Kps: si Qps > Kps precipita la sal (sobresaturada); si Qps = Kps está saturada en equilibrio; si Qps < Kps no precipita (insaturada).',
            ],
            [
              'Efecto del ion común y rol del pH en la solubilidad',
              'Por Le Chatelier, añadir un electrolito soluble que aporte un ion presente en el equilibrio (ion común) desplaza la disolución hacia el sólido, reduciendo drásticamente la solubilidad molar. Asimismo, las sales cuyo anión es una base conjugada de ácido débil (carbonatos, fosfatos, oxalatos) se hacen mucho más solubles en medio ácido porque los protones retiran el anión del equilibrio.',
            ],
            [
              'Celdas galvánicas, ΔG° = −nFE° y ecuación de Nernst',
              'Una reacción redox espontánea separa oxidación (ánodo, pierde electrones) y reducción (cátodo, gana electrones) generando un potencial estándar de celda E°_celda = E°_cátodo − E°_ánodo (V). La termodinámica se enlaza mediante ΔG° = −n·F·E°_celda, donde n es el número de moles de electrones transferidos y F = 96 485 C/mol es la constante de Faraday (1 J = 1 C·V). Así, E° > 0 equivale a ΔG° < 0 (proceso espontáneo).',
              'En condiciones no estándar, la ecuación de Nernst corrige el potencial: E = E° − [RT/(nF)]·ln Q. A 298,15 K (25 °C) en logaritmo decimal: E = E° − (0,0592 V / n)·log₁₀ Q. Este principio explica cómo un electrodo de vidrio mide el pH transformando una diferencia de [H⁺] en milivoltios.',
            ],
          ],
          table: {
            caption: 'Relación entre estequiometría de sal poco soluble, expresión de Kps y solubilidad s',
            rows: [
              ['Estequiometría', 'Ejemplo', 'Expresión Kps(s) y despeje de s'],
              ['1 : 1 (MX)', 'AgCl(s) ⇌ Ag⁺ + Cl⁻', 'Kps = s² → s = √Kps'],
              ['1 : 2 (MX₂)', 'PbI₂(s) ⇌ Pb²⁺ + 2 I⁻', 'Kps = s·(2s)² = 4s³ → s = ∛(Kps / 4)'],
              ['1 : 3 (MX₃)', 'Fe(OH)₃(s) ⇌ Fe³⁺ + 3 OH⁻', 'Kps = s·(3s)³ = 27s⁴ → s = ⁴√(Kps / 27)'],
            ],
          },
          examples: [
            [
              'Solubilidad molar de AgCl en agua pura frente a NaCl 0,10 M (ion común)',
              [
                'Dato: Kps(AgCl) = 1,8 × 10⁻¹⁰ (25 °C).',
                'En agua pura: s² = 1,8 × 10⁻¹⁰ ⇒ s = √(1,8 × 10⁻¹⁰) = 1,34 × 10⁻⁵ M.',
                'En NaCl 0,10 M (ion común Cl⁻): [Ag⁺] = s, [Cl⁻] = 0,10 + s ≈ 0,10 M.',
                's·(0,10) = 1,8 × 10⁻¹⁰ ⇒ s = 1,8 × 10⁻⁹ M. El ion común reduce la solubilidad más de 7000 veces.',
              ],
            ],
            [
              'Potencial de celda Daniell no estándar (Nernst) y ΔG°',
              [
                'Reacción: Zn(s) + Cu²⁺(ac) → Zn²⁺(ac) + Cu(s); n = 2; E° = +1,10 V (298,15 K).',
                'Parte A (ΔG°): ΔG° = −n·F·E° = −2 × 96 485 C/mol × 1,10 V = −212 267 J/mol ≈ −212,3 kJ/mol (espontánea).',
                'Parte B (E no estándar): si [Zn²⁺] = 0,10 M y [Cu²⁺] = 1,00 M, Q = [Zn²⁺]/[Cu²⁺] = 0,10.',
                'Nernst: E = 1,10 − (0,0592 / 2)·log₁₀(0,10) = 1,10 − 0,0296·(−1) = 1,130 V (mayor fuerza impulsora al haber menos producto Zn²⁺).',
              ],
            ],
          ],
          applicationCase: {
            title: 'Incompatibilidad por precipitación de sales de calcio con fosfatos',
            context:
              'En nutrición parenteral o mezclas intravenosas, combinar concentraciones elevadas de Ca²⁺ y fosfato en el mismo vehículo puede superar el producto de solubilidad de fosfato de calcio.',
            analysis:
              'Cuando el producto iónico instantáneo Qps supera Kps (condición agravada por aumento de pH o temperatura), ocurre precipitación cristalina capaz de ocluir catéteres o provocar microembolias graves.',
            decision:
              'Comprobar siempre compatibilidades fisicoquímicas, pH y orden de adición en tablas oficiales de mezclas intravenosas antes de asociar electrolitos.',
          },
          commonErrors: [
            [
              'Olvidar el factor 4 al calcular la solubilidad de una sal 1:2 como PbI₂',
              'Como [I⁻] = 2s y va elevado al cuadrado en Kps = [Pb²⁺][I⁻]², resulta s·(2s)² = 4s³, NO 2s³ ni s³.',
            ],
            [
              'Multiplicar E° por un coeficiente al balancear dos semirreacciones redox',
              'El potencial E° es una propiedad intensiva (J/C); al multiplicar una semirreacción por 2 NO se duplica su voltaje.',
            ],
            [
              'Incluir sólidos metálicos en Q dentro de la ecuación de Nernst',
              'Los electrodos sólidos (Zn(s), Cu(s)) tienen actividad 1 y no aparecen en Q.',
            ],
          ],
          practice: [
            [
              'Calcule la solubilidad molar de PbI₂ (Kps = 7,1 × 10⁻⁹) en agua pura.',
              '4s³ = 7,1 × 10⁻⁹ ⇒ s³ = 1,775 × 10⁻⁹ ⇒ s = ∛(1,775 × 10⁻⁹) = 1,21 × 10⁻³ M.',
            ],
            [
              'En la celda Daniell (E° = 1,10 V, n = 2) con [Zn²⁺] = 1,00 M y [Cu²⁺] = 0,010 M a 25 °C, calcule E.',
              'Q = 1,00 / 0,010 = 100. E = 1,10 − (0,0592 / 2)·log₁₀(100) = 1,10 − 0,0296·(2) = 1,041 V.',
            ],
            [
              '¿Qué ocurre con la solubilidad del carbonato de calcio CaCO₃(s) al acidificar ligeramente el medio?',
              'Aumenta, porque los iones H⁺ reaccionan con CO₃²⁻ formando HCO₃⁻ y H₂CO₃, desplazando el equilibrio de disolución hacia los iones.',
            ],
          ],
          unitSummary:
            'El producto de solubilidad (Kps) y el efecto del ion común explican la precipitación controlada y la compatibilidad farmacéutica, mientras que ΔG° = −nFE° y la ecuación de Nernst unen termodinámica con medición electroquímica.',
          takeaway: 'En PbI₂ usa 4s³; E° es intensivo (no se multiplica); Qps > Kps predice precipitación inmediata.',
          feedback: 'Revisa siempre si la estequiometría de la sal es 1:1, 1:2 o 1:3 antes de despejar s.',
          sources: [
            ['OpenStax · Chemistry 2e (Cap. 15 Equilibrios de solubilidad)', 'https://openstax.org/books/chemistry-2e/pages/15-introduction'],
            ['OpenStax · Chemistry 2e (Cap. 17 Electroquímica)', 'https://openstax.org/books/chemistry-2e/pages/17-introduction'],
          ],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf201-u3-q1',
        domain: 'Cálculo',
        question: 'El pH aproximado de una solución de ácido acético 0,10 M (Ka = 1,8 × 10⁻⁵) a 25 °C es:',
        options: ['1,00', '2,87', '4,74', '5,74'],
        correct: 1,
        explanation: '[H⁺] = √(0,10 × 1,8 × 10⁻⁵) = 1,342 × 10⁻³ M ⇒ pH = −log₁₀(1,342 × 10⁻³) = 2,87.',
      },
      {
        id: 'qf201-u3-q2',
        domain: 'Cálculo',
        question: 'A 1,00 L de tampón acetato ([HA] = [A⁻] = 0,20 M, pKa = 4,74) se añaden 0,020 mol de HCl. El nuevo pH aproximado es:',
        options: ['1,70', '4,65', '4,74', '4,83'],
        correct: 1,
        explanation: 'Tras neutralización: [A⁻] = 0,18 M y [HA] = 0,22 M. pH = 4,74 + log₁₀(0,18/0,22) = 4,65.',
      },
      {
        id: 'qf201-u3-q3',
        domain: 'Cálculo',
        question: 'La solubilidad molar de AgCl (Kps = 1,8 × 10⁻¹⁰) en NaCl 0,10 M es:',
        options: ['1,34 × 10⁻⁵ M', '1,80 × 10⁻⁹ M', '1,80 × 10⁻¹⁰ M', '1,80 × 10⁻¹¹ M'],
        correct: 1,
        explanation: 'Con ion común [Cl⁻] ≈ 0,10 M: s = Kps / 0,10 = 1,80 × 10⁻⁹ M.',
      },
      {
        id: 'qf201-u3-q4',
        domain: 'Cálculo',
        question: 'Para la celda Daniell (E° = 1,10 V, n = 2) a 25 °C con [Zn²⁺] = 1,00 M y [Cu²⁺] = 0,010 M, el potencial E vale aproximadamente:',
        options: ['1,041 V', '1,100 V', '1,130 V', '1,159 V'],
        correct: 0,
        explanation: 'Q = 1,00/0,010 = 100. E = 1,10 − (0,0592/2)·log₁₀(100) = 1,10 − 0,0592 = 1,041 V.',
      },
      {
        id: 'qf201-u3-q5',
        domain: 'Caso aplicado',
        question: '¿Qué sistema amortiguador ofrece mayor capacidad tampón para un colirio formulado a pH 7,2?',
        options: [
          'Acetato (pKa ≈ 4,74)',
          'Fosfato (pKa₂ ≈ 7,21)',
          'HCl / NaCl (ácido fuerte)',
          'Agua destilada sin sales',
        ],
        correct: 1,
        explanation: 'La capacidad amortiguadora es máxima cuando pH ≈ pKa; el fosfato (pKa₂ ≈ 7,21) coincide casi exactamente con el pH objetivo.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 4 · SEMANAS 13–16
  // =========================================================================
  {
    unitNumber: 4,
    weeks: 'Semanas 13–16',
    title: 'Cinética química: leyes de velocidad, energía de activación, catálisis e integración',
    summary:
      'Conecta velocidad de reacción y estabilidad de medicamentos: leyes integradas de orden 0, 1 y 2, vida media y vida útil (t₉₀), teoría de colisiones, ecuación de Arrhenius, catálisis enzimática e integración con las ciencias farmacéuticas.',
    chapters: [
      {
        title: 'Velocidad de reacción, leyes integradas de orden 0, 1 y 2, vida media y t₉₀',
        lesson: {
          curve: 'decay',
          goal: 'Deducir las unidades de k y resolver problemas cuantitativos utilizando las leyes integradas de orden 0, 1 y 2, comparando cómo depende la vida media (t₁/₂) y la vida útil farmacéutica (t₉₀) de la concentración inicial.',
          opening:
            'Que un fármaco sea termodinámicamente inestable no impide fabricarlo si se degrada lo suficientemente lento. La cinética química mide exactamente cuánto tiempo mantiene un medicamento al menos el 90 % de su potencia nominal (t₉₀).',
          sections: [
            [
              'Velocidad de reacción y ley diferencial de velocidad',
              'Para la reacción aA → bB, la velocidad se define siempre positiva: v = −(1/a)·d[A]/dt = +(1/b)·d[B]/dt. La ley de velocidad diferencial relaciona experimentalmente velocidad y concentraciones: v = k·[A]^m·[B]^n, donde m y n son los órdenes parciales (determinados EXPERIMENTALMENTE, nunca copiados a ciegas de los coeficientes estequiométricos) y k es la constante de velocidad cuyas unidades cambian según el orden global.',
            ],
            [
              'Leyes integradas, linealización y vida media (t₁/₂)',
              'Integrando la ley diferencial se obtienen tres modelos clásicos: (1) Orden 0 (v = k): [A] = [A]₀ − k·t (gráfica lineal [A] vs t, pendiente −k), vida media t₁/₂ = [A]₀ / (2k), vida útil t₉₀ = 0,10·[A]₀ / k; (2) Orden 1 (v = k[A]): ln[A] = ln[A]₀ − k·t, o [A] = [A]₀·e^(−kt) (gráfica lineal ln[A] vs t, pendiente −k), vida media CONSTANTE t₁/₂ = ln(2)/k ≈ 0,693/k, t₉₀ = ln(1/0,90)/k ≈ 0,1054/k; (3) Orden 2 (v = k[A]²): 1/[A] = 1/[A]₀ + k·t (gráfica lineal 1/[A] vs t, pendiente +k), vida media t₁/₂ = 1/(k·[A]₀).',
              'En el gráfico interactivo inferior puedes observar un decaimiento exponencial típico de primer orden (con vida media constante de 2 h) comparado frente a entradas repetidas cada 2 horas.',
            ],
            [
              'Aplicación farmacéutica: vida útil (t₉₀) en suspensiones y soluciones',
              'La degradación de muchos principios activos en disolución (hidrólisis de ésteres/amidas) obedece a cinética de primer orden (o pseudo-primer orden cuando el agua está en gran exceso). En cambio, en suspensiones acuosas saturadas donde el sólido disuelto se repone continuamente desde la fase sólida, la degradación aparente sigue con frecuencia orden cero.',
            ],
          ],
          table: {
            caption: 'Resumen comparado de cinética de orden 0, 1 y 2',
            rows: [
              ['Orden', 'Ecuación integrada y gráfica lineal', 'Vida media t₁/₂ y unidades típicas de k'],
              ['Orden 0', '[A] = [A]₀ − kt  ([A] vs t, pend. −k)', 't₁/₂ = [A]₀/(2k) · k en M·s⁻¹ (o mg/(L·h))'],
              ['Orden 1', 'ln[A] = ln[A]₀ − kt  (ln[A] vs t, pend. −k)', 't₁/₂ = 0,693/k (indep. de [A]₀) · k en s⁻¹ o h⁻¹'],
              ['Orden 2', '1/[A] = 1/[A]₀ + kt  (1/[A] vs t, pend. +k)', 't₁/₂ = 1/(k·[A]₀) · k en M⁻¹·s⁻¹'],
            ],
          },
          examples: [
            [
              'Decaimiento de primer orden: vida media, concentración y vida útil t₉₀',
              [
                'Un reactivo sigue orden 1 con [A]₀ = 0,800 M y k = 0,0693 min⁻¹.',
                'Vida media: t₁/₂ = ln(2) / 0,0693 = 0,69315 / 0,0693 = 10,0 min.',
                'Concentración tras t = 30,0 min (3 vidas medias): [A] = 0,800·e^(−0,0693×30) = 0,800 × 0,125 = 0,100 M.',
                'Tiempo para conservar 90 % (t₉₀): t₉₀ = ln(1/0,90) / 0,0693 = 0,10536 / 0,0693 = 1,52 min.',
              ],
            ],
            [
              'Comparación de orden 2 frente a orden 0 en t₁/₂',
              [
                'Orden 2: k = 0,50 M⁻¹·s⁻¹, [A]₀ = 0,20 M. Vida media inicial: t₁/₂ = 1 / (0,50 × 0,20) = 10,0 s. Tras t = 30,0 s: 1/[A] = 1/0,20 + 0,50(30) = 5,0 + 15,0 = 20,0 M⁻¹ ⇒ [A] = 0,050 M.',
                'Orden 0: suspensión modelo con C₀ = 10,0 mg/L y k = 2,0 mg/(L·h). t₁/₂ = 10,0 / (2 × 2,0) = 2,5 h; y t₉₀ = (0,10 × 10,0) / 2,0 = 0,50 h.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Identificación gráfica del orden de degradación en un estudio de estabilidad',
            context:
              'Un químico farmacéutico realiza un seguimiento de concentración frente a tiempo y ajusta tres rectas por regresión lineal: [A] vs t (R² = 0,89), ln[A] vs t (R² = 0,9992) y 1/[A] vs t (R² = 0,91).',
            analysis:
              'El ajuste lineal casi perfecto en ln[A] vs t demuestra cinética de primer orden, por lo que la pendiente negativa corresponde directamente a −k y permite proyectar tanto t₁/₂ como t₉₀.',
            decision:
              'Reportar k con unidades de tiempo⁻¹ y usar el modelo de primer orden para calcular la fecha de vencimiento preliminar (confirmándola con estudios de estabilidad oficiales a largo plazo).',
          },
          commonErrors: [
            [
              'Deducir el orden de reacción directamente desde los coeficientes estequiométricos',
              'Los órdenes m y n se obtienen SOLO experimentalmente (método de velocidades iniciales o ajuste lineal integrado), salvo en pasos elementales comprobados.',
            ],
            [
              'Asumir que t₁/₂ es siempre constante independientemente del orden',
              't₁/₂ es independiente de [A]₀ únicamente en cinética de primer orden. En orden 0 disminuye conforme baja [A]₀; en orden 2 aumenta.',
            ],
            [
              'Confundir vida media (t₁/₂ = 50 % restante) con vida útil farmacéutica (t₉₀ = 90 % restante)',
              'La mayoría de las especificaciones farmacéuticas no tolera degradaciones del 50 %: suelen fijar un límite mínimo de potencia cercano al 90 % (t₉₀).',
            ],
          ],
          practice: [
            [
              'Un fármaco en solución se degrada por primer orden con k = 0,0347 día⁻¹. Calcule t₁/₂ y t₉₀.',
              't₁/₂ = 0,69315 / 0,0347 ≈ 20,0 días. t₉₀ = 0,10536 / 0,0347 ≈ 3,04 días.',
            ],
            [
              '¿Qué gráfica produce una línea recta con pendiente positiva +k en cinética de segundo orden?',
              'La gráfica de 1/[A] frente al tiempo t.',
            ],
            [
              '¿Qué unidades debe poseer k en una reacción de orden global 2 con concentraciones en M y tiempo en s?',
              'Como v (M·s⁻¹) = k·M², resulta k en M⁻¹·s⁻¹ (o L·mol⁻¹·s⁻¹).',
            ],
          ],
          unitSummary:
            'Las leyes integradas de orden 0, 1 y 2 linealizan datos cinéticos experimentales, determinan las unidades de k y permiten calcular vidas medias y tiempos t₉₀ esenciales en estabilidad de medicamentos.',
          takeaway: 'En primer orden ln[A] vs t es lineal y t₁/₂ es constante; t₉₀ siempre es mucho más corto que t₁/₂.',
          feedback: 'Verifica siempre las unidades de k comprobando que k·[A]^orden entregue unidades de concentración / tiempo.',
          sources: [
            ['OpenStax · Chemistry 2e (Cap. 12 Cinética)', 'https://openstax.org/books/chemistry-2e/pages/12-introduction'],
            ['LibreTexts · Chemistry (Kinetics)', 'https://chem.libretexts.org'],
          ],
        },
      },
      {
        title: 'Teoría de colisiones, ecuación de Arrhenius, catálisis e integración farmacéutica',
        lesson: {
          goal: 'Explicar el efecto de la temperatura sobre k mediante la teoría de colisiones y la ecuación de Arrhenius, calcular razones k₂/k₁ a partir de la energía de activación (E_a) y analizar el rol de catalizadores homogéneos, heterogéneos y enzimáticos.',
          opening:
            '¿Por qué una vacuna refrigerada a 2–8 °C conserva su potencia durante meses pero puede perderla en pocos días a temperatura ambiente? La ecuación de Arrhenius cuantifica exactamente la sensibilidad exponencial de la velocidad química frente a la temperatura.',
          sections: [
            [
              'Teoría de colisiones y energía de activación (E_a)',
              'Para que dos moléculas reaccionen no basta con chocar: deben hacerlo con energía cinética igual o superior a la barrera energética llamada energía de activación (E_a, en kJ/mol) y con la orientación estérica adecuada. El estado de máxima energía a lo largo de la coordenada de reacción se denomina complejo activado o estado de transición.',
            ],
            [
              'Ecuación de Arrhenius y estudios de estabilidad acelerada',
              'La constante de velocidad k crece exponencialmente con la temperatura absoluta T según k = A·e^(−E_a / (RT)), donde A es el factor preexponencial o de frecuencia, R = 8,314 J/(mol·K) y E_a va en J/mol. En forma logarítmica lineal: ln k = ln A − (E_a/R)·(1/T) (pendiente = −E_a/R).',
              'Comparando dos temperaturas T₁ y T₂: ln(k₂ / k₁) = −(E_a / R)·(1/T₂ − 1/T₁) = +(E_a / R)·(1/T₁ − 1/T₂). En desarrollo farmacéutico, los estudios de estabilidad acelerada someten el fármaco a temperaturas elevadas (p. ej. 40 °C) para estimar su comportamiento a temperatura ambiente (25 °C) verificando siempre que no cambie el mecanismo de degradación.',
            ],
            [
              'Catálisis química y enzimática: caminos alternativos de menor E_a',
              'Un catalizador aumenta la velocidad de reacción proporcionando un mecanismo alternativo con MENOR energía de activación (E_a), sin consumirse en la reacción global y sin modificar ΔH°, ΔS°, ΔG° ni la constante de equilibrio K. En sistemas biológicos, las enzimas (como las isoenzimas CYP450 hepáticas) son catalizadores altamente específicos y saturables (cinética de Michaelis-Menten vista en QF-102).',
            ],
            [
              'Síntesis integradora de Química General II en farmacia',
              'Las cuatro unidades de QF-201 se integran sobre un mismo medicamento: la termodinámica (Unidad 1) dicta estabilidad intrínseca y plegamiento; el equilibrio (Unidad 2) describe afinidad receptor-fármaco y desplazamientos; los equilibrios iónicos, buffers, Kps y electroquímica (Unidad 3) controlan ionización, solubilidad, incompatibilidades y sensores analíticos; y la cinética/Arrhenius (Unidad 4) define cadena de frío, vida útil (t₉₀) y metabolismo enzimático.',
            ],
          ],
          table: {
            caption: 'Efecto de un catalizador y de la temperatura sobre parámetros termodinámicos y cinéticos',
            rows: [
              ['Parámetro', 'Al añadir un catalizador', 'Al aumentar temperatura T'],
              ['Energía de activación (E_a)', 'Disminuye (nuevo camino)', 'Permanece constante (mismo mecanismo)'],
              ['Constante de velocidad (k)', 'Aumenta exponencialmente', 'Aumenta según Arrhenius'],
              ['Entalpía (ΔH°) y ΔG°', 'No cambian', 'ΔG° varía según ΔH° − TΔS°'],
              ['Constante de equilibrio (K)', 'No cambia', 'Cambia según van ’t Hoff'],
            ],
          },
          examples: [
            [
              'Aceleración de una degradación al subir de 25 °C a 35 °C (Arrhenius)',
              [
                'Un medicamento tiene energía de activación E_a = 60,0 kJ/mol (60 000 J/mol). Calcule el factor k(35 °C) / k(25 °C).',
                'Temperaturas absolutas: T₁ = 298,15 K y T₂ = 308,15 K.',
                '1/T₁ − 1/T₂ = 0,0033540 − 0,0032452 = +0,0001088 K⁻¹.',
                'ln(k₂/k₁) = (60 000 / 8,314) × 0,0001088 = +0,7852 ⇒ k₂/k₁ = e^(0,7852) = 2,19.',
                'Interpretación: un aumento de solo 10 °C más que duplica la velocidad de degradación (reduciendo a menos de la mitad su vida útil t₉₀).',
              ],
            ],
            [
              'Impacto exponencial de un catalizador al reducir E_a en 15 kJ/mol',
              [
                'A T = 298,15 K, si un catalizador disminuye E_a en ΔE_a = 15,0 kJ/mol (15 000 J/mol) manteniendo el mismo factor A:',
                'k_cat / k_no_cat = e^(ΔE_a / (RT)) = e^(15 000 / (8,314 × 298,15)) = e^(6,051) ≈ 425.',
                'Interpretación: una rebaja modesta de 15 kJ/mol en la barrera de activación acelera la reacción más de 400 veces a temperatura ambiente.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Excursión térmica en la cadena de frío durante el transporte de vacunas o insulinas',
            context:
              'Un registro continuo de temperatura (data logger) indica que un lote de un biofármaco termosensible diseñado para 2–8 °C estuvo expuesto accidentalmente a 35 °C durante un fin de semana.',
            analysis:
              'Según Arrhenius, al ser la degradación exponencial en 1/T, unos pocos días a 35 °C pueden equivaler a semanas o meses de degradación acelerada a 5 °C, comprometiendo además la estructura terciaria proteica (pérdida irreversible de actividad).',
            decision:
              'Poner el lote en cuarentena inmediata sin dispensar, conservar el registro térmico y consultar las pautas oficiales de estabilidad del fabricante / ISP antes de cualquier decisión de liberación o descarte.',
          },
          commonErrors: [
            [
              'Sustituir E_a en kJ/mol con R = 8,314 J/(mol·K)',
              'Mezclar kJ con J reduce el exponente en un factor de 1000 y entrega k₂/k₁ ≈ 1,00 en vez de 2,19.',
            ],
            [
              'Usar grados Celsius en Arrhenius o invertir el orden (1/T₂ − 1/T₁)',
              'Si T₂ > T₁, el cociente k₂/k₁ debe resultar > 1 (la velocidad sube al calentar). Verifica el signo de tu resultado.',
            ],
            [
              'Afirmar que un catalizador modifica ΔH° o vuelve espontánea una reacción con ΔG° > 0',
              'Un catalizador solo reduce la altura de la barrera intermedia (E_a); los niveles energéticos inicial y final permanecen idénticos.',
            ],
          ],
          practice: [
            [
              'Para una reacción con E_a = 50,0 kJ/mol, calcule cuántas veces más rápido ocurre a 40 °C (313,15 K) que a 25 °C (298,15 K).',
              'ln(k₂/k₁) = (50 000 / 8,314)·(1/298,15 − 1/313,15) = 6014 × 0,0001606 = 0,966 ⇒ k₂/k₁ = e^(0,966) = 2,63 veces más rápido.',
            ],
            [
              'En una gráfica de Arrhenius (ln k vs 1/T), ¿qué representa la pendiente de la recta?',
              'Representa −E_a / R. Por tanto, cuanto más empinada (negativa) es la pendiente, mayor es la energía de activación y más sensible es la reacción a cambios de temperatura.',
            ],
            [
              'Mencione una diferencia fundamental entre una enzima y la temperatura como aceleradores de una reacción biológica.',
              'La temperatura acelera indiscriminadamente todas las reacciones (incluidas degradaciones) y puede desnaturalizar proteínas; la enzima reduce selectivamente la E_a de una reacción específica a temperatura fisiológica suave.',
            ],
          ],
          unitSummary:
            'La teoría de colisiones y la ecuación de Arrhenius explican la dependencia exponencial de la velocidad con la temperatura, fundamentan la cadena de frío y la estabilidad acelerada, y completan la visión integradora de Química General II.',
          takeaway: 'Si T₂ > T₁ entonces k₂ > k₁; usa E_a en J/mol, R = 8,314 J/(mol·K) y T en Kelvin.',
          feedback: 'Revisa siempre si tu razón k₂/k₁ crece al aumentar la temperatura como prueba rápida de signos.',
          sources: [
            ['OpenStax · Chemistry 2e (Cap. 12 Cinética y Arrhenius)', 'https://openstax.org/books/chemistry-2e/pages/12-introduction'],
            ['NIST · Chemistry WebBook', 'https://webbook.nist.gov/chemistry/'],
            ['U. de Chile · Química y Farmacia', 'https://quimica.uchile.cl/carreras/4977/quimica-y-farmacia'],
          ],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf201-u4-q1',
        domain: 'Cálculo',
        question: 'Una hidrólisis de primer orden tiene k = 0,0693 min⁻¹ y [A]₀ = 0,800 M. ¿Cuál es su concentración a los 30,0 min?',
        options: ['0,400 M', '0,200 M', '0,100 M', '0,050 M'],
        correct: 2,
        explanation: 'Como t₁/₂ = ln(2)/0,0693 = 10,0 min, 30,0 min corresponden a 3 vidas medias: 0,800 → 0,400 → 0,200 → 0,100 M.',
      },
      {
        id: 'qf201-u4-q2',
        domain: 'Conocimiento',
        question: '¿En qué orden de cinética química la vida media (t₁/₂) es completamente independiente de la concentración inicial [A]₀?',
        options: ['Orden 0', 'Orden 1', 'Orden 2', 'Orden 3'],
        correct: 1,
        explanation: 'Solo en primer orden t₁/₂ = ln(2)/k depende únicamente de la constante k y no de [A]₀.',
      },
      {
        id: 'qf201-u4-q3',
        domain: 'Cálculo',
        question: 'Para una reacción de orden 2 con k = 0,50 M⁻¹·s⁻¹ y [A]₀ = 0,20 M, la vida media inicial t₁/₂ es:',
        options: ['2,5 s', '5,0 s', '10,0 s', '20,0 s'],
        correct: 2,
        explanation: 'En orden 2, t₁/₂ = 1 / (k·[A]₀) = 1 / (0,50 × 0,20) = 1 / 0,10 = 10,0 s.',
      },
      {
        id: 'qf201-u4-q4',
        domain: 'Cálculo',
        question: 'Si una degradación tiene E_a = 60,0 kJ/mol, ¿aproximadamente cuántas veces más rápido ocurre a 35 °C (308,15 K) que a 25 °C (298,15 K)?',
        options: ['1,09 veces', '2,19 veces', '4,50 veces', '10,0 veces'],
        correct: 1,
        explanation: 'ln(k₂/k₁) = (60 000 / 8,314)(1/298,15 − 1/308,15) = 0,785 ⇒ k₂/k₁ = e^(0,785) = 2,19.',
      },
      {
        id: 'qf201-u4-q5',
        domain: 'Interpretación',
        question: 'En una gráfica de Arrhenius (ln k frente a 1/T), la pendiente de la recta corresponde a:',
        options: ['+E_a / R', '−E_a / R', '−R / E_a', 'ln A'],
        correct: 1,
        explanation: 'De ln k = ln A − (E_a/R)·(1/T), la pendiente es −E_a/R y el intercepto vertical es ln A.',
      },
    ],
  },
];

// =========================================================================
// EVALUACIÓN FINAL SEMESTRAL · QF-201 (12 preguntas integradoras)
// =========================================================================
export const QF201_FINAL_EXAM: EvalQuestion[] = [
  {
    id: 'qf201-final-q1',
    domain: 'Cálculo',
    question: 'En un calorímetro, 100,0 g de disolución (c = 4,184 J/(g·°C)) se enfrían 2,5 °C al disolver 0,100 mol de una sal. ¿Cuál es ΔH_dis?',
    options: ['−10,5 kJ/mol', '+1,05 kJ/mol', '+10,5 kJ/mol', '−1,05 kJ/mol'],
    correct: 2,
    explanation: 'q_soln = 100 × 4,184 × (−2,5) = −1046 J = −1,046 kJ ⇒ q_rxn = +1,046 kJ ⇒ ΔH_dis = +10,5 kJ/mol (endotérmica).',
  },
  {
    id: 'qf201-final-q2',
    domain: 'Cálculo',
    question: 'Un proceso tiene ΔH° = +25,0 kJ/mol y ΔS° = +100 J/(mol·K). A 298,15 K, ΔG° es aproximadamente:',
    options: ['−4,82 kJ/mol (espontáneo)', '+4,82 kJ/mol (no espontáneo)', '−29,8 kJ/mol (espontáneo)', '+25,0 kJ/mol'],
    correct: 0,
    explanation: 'ΔG° = 25,0 − (298,15 × 0,100) = 25,0 − 29,82 = −4,82 kJ/mol, espontáneo a 25 °C.',
  },
  {
    id: 'qf201-final-q3',
    domain: 'Cálculo',
    question: 'Para N₂O₄(g) ⇌ 2 NO₂(g) a 500 K con Kc = 0,040, el valor de Kp (atm) es aproximadamente:',
    options: ['0,040', '0,821', '1,64', '4,10'],
    correct: 2,
    explanation: 'Δn_gas = 2 − 1 = +1. Kp = 0,040 × (0,08206 × 500)¹ = 1,64.',
  },
  {
    id: 'qf201-final-q4',
    domain: 'Interpretación',
    question: 'Si una reacción posee ΔG° = −10,0 kJ/mol a 298,15 K, entonces su constante de equilibrio K cumple:',
    options: ['K < 0', '0 < K < 1', 'K = 1', 'K > 1 (≈ 56,5)'],
    correct: 3,
    explanation: 'ln K = −ΔG°/(RT) = +10 000 / 2478,8 = +4,034 ⇒ K = e^(4,034) ≈ 56,5 > 1.',
  },
  {
    id: 'qf201-final-q5',
    domain: 'Cálculo',
    question: 'En el equilibrio A(ac) ⇌ B(ac) (Kc = 3,0) con [A]₀ = 0,80 M y [B]₀ = 0, la concentración de B en equilibrio es:',
    options: ['0,20 M', '0,40 M', '0,60 M', '0,80 M'],
    correct: 2,
    explanation: 'x/(0,80 − x) = 3,0 ⇒ 4x = 2,40 ⇒ x = [B] = 0,60 M (y [A] = 0,20 M).',
  },
  {
    id: 'qf201-final-q6',
    domain: 'Conocimiento',
    question: 'Para el equilibrio exotérmico N₂(g) + 3 H₂(g) ⇌ 2 NH₃(g), ¿qué combinación desplaza el equilibrio hacia NH₃?',
    options: [
      'Aumentar temperatura y aumentar volumen',
      'Disminuir temperatura y disminuir volumen (aumentar presión)',
      'Añadir un catalizador y retirar N₂',
      'Añadir un gas inerte a volumen constante',
    ],
    correct: 1,
    explanation: 'Al enfriar se favorece el sentido exotérmico (→ NH₃) y al comprimir se favorece el lado con menos moles gaseosos (4 → 2).',
  },
  {
    id: 'qf201-final-q7',
    domain: 'Cálculo',
    question: 'El pH de una solución acuosa de NH₃ 0,10 M (Kb = 1,8 × 10⁻⁵) a 25 °C es aproximadamente:',
    options: ['2,87', '7,00', '9,26', '11,13'],
    correct: 3,
    explanation: '[OH⁻] = √(0,10 × 1,8 × 10⁻⁵) = 1,342 × 10⁻³ M ⇒ pOH = 2,87 ⇒ pH = 14,00 − 2,87 = 11,13.',
  },
  {
    id: 'qf201-final-q8',
    domain: 'Cálculo',
    question: 'La solubilidad molar de PbI₂ (Kps = 7,1 × 10⁻⁹) en agua pura es aproximadamente:',
    options: ['8,4 × 10⁻⁵ M', '1,2 × 10⁻³ M', '1,9 × 10⁻³ M', '7,1 × 10⁻⁹ M'],
    correct: 1,
    explanation: 'Kps = s·(2s)² = 4s³ ⇒ s = ∛(7,1 × 10⁻⁹ / 4) = 1,21 × 10⁻³ M.',
  },
  {
    id: 'qf201-final-q9',
    domain: 'Cálculo',
    question: 'Para la celda Daniell (n = 2, E° = +1,10 V, F = 96 485 C/mol), el valor de ΔG° es aproximadamente:',
    options: ['−106,1 kJ/mol', '−212,3 kJ/mol', '+212,3 kJ/mol', '−424,5 kJ/mol'],
    correct: 1,
    explanation: 'ΔG° = −nFE° = −2 × 96 485 × 1,10 = −212 267 J/mol ≈ −212,3 kJ/mol.',
  },
  {
    id: 'qf201-final-q10',
    domain: 'Cálculo',
    question: 'Si una solución se degrada por primer orden con k = 0,0693 min⁻¹, su vida útil t₉₀ (90 % remanente) es aproximadamente:',
    options: ['1,52 min', '5,00 min', '10,0 min', '14,4 min'],
    correct: 0,
    explanation: 't₉₀ = ln(1/0,90) / k = 0,10536 / 0,0693 = 1,52 min (mucho menor que t₁/₂ = 10,0 min).',
  },
  {
    id: 'qf201-final-q11',
    domain: 'Interpretación',
    question: 'En un estudio de estabilidad, la recta con mejor ajuste (R² = 0,9992) corresponde a ln[A] frente a t. ¿Qué orden de reacción describe el proceso?',
    options: ['Orden 0', 'Orden 1', 'Orden 2', 'No es posible determinarlo'],
    correct: 1,
    explanation: 'La forma integrada ln[A] = ln[A]₀ − kt es exclusiva de la cinética de primer orden.',
  },
  {
    id: 'qf201-final-q12',
    domain: 'Caso aplicado',
    question: 'Al añadir un catalizador a una reacción de degradación o síntesis, ¿cuál afirmación es correcta?',
    options: [
      'Aumenta tanto la velocidad como la constante de equilibrio K',
      'Reduce la energía de activación (E_a) sin modificar ΔG° ni la composición en equilibrio',
      'Vuelve exotérmica una reacción endotérmica',
      'Solo acelera la reacción directa y bloquea la inversa',
    ],
    correct: 1,
    explanation: 'El catalizador habilita una ruta de menor E_a que acelera ambos sentidos sin alterar ΔH°, ΔG° ni K.',
  },
];

export const QF201_ALL_LESSONS: Lesson[] = QF201_UNITS.flatMap(u =>
  u.chapters.map(c => c.lesson),
);
