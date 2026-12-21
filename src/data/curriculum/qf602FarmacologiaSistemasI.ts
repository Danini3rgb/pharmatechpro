import type { UniversityUnit } from './quimicaFarmaciaTrack';
import type { Lesson } from './lessons';
import type { EvalQuestion } from './unitSemesterAssessments';

const SRC_NCBI_ANS: [string, string] = [
  'NCBI Bookshelf (StatPearls) — Autonomic Pharmacology (NBK538180)',
  'https://www.ncbi.nlm.nih.gov/books/NBK538180/',
];
const SRC_OPENSTAX_ANS: [string, string] = [
  'OpenStax Anatomy and Physiology 2e — 15.4 Drugs That Affect the Autonomic System',
  'https://openstax.org/books/anatomy-and-physiology-2e/pages/15-4-drugs-that-affect-the-autonomic-system',
];
const SRC_OPENSTAX_HTN: [string, string] = [
  'OpenStax Pharmacology for Nurses — 18.1 Hypertension and Angina',
  'https://openstax.org/books/pharmacology/pages/18-1-hypertension-and-angina',
];
const SRC_OPENSTAX_DIURETICS: [string, string] = [
  'OpenStax Pharmacology for Nurses — 34.1 Introduction to Diuretics',
  'https://openstax.org/books/pharmacology/pages/34-1-introduction-to-diuretics',
];
const SRC_OPENSTAX_ANTICOAG: [string, string] = [
  'OpenStax Pharmacology for Nurses — 20.2 Anticoagulants',
  'https://openstax.org/books/pharmacology/pages/20-2-anticoagulants',
];
const SRC_ISP_CHILE: [string, string] = [
  'Instituto de Salud Pública de Chile (ISP / ANAMED) — Seguridad y farmacovigilancia',
  'https://www.ispch.gob.cl/',
];

export const QF602_UNITS: UniversityUnit[] = [
  // =========================================================================
  // UNIDAD 1 — Semanas 1–4: Sistema nervioso autónomo
  // =========================================================================
  {
    unitNumber: 1,
    weeks: 'Semanas 1–4',
    title: 'Sistema nervioso autónomo',
    summary:
      'Organización neuroquímica, receptores adrenérgicos y colinérgicos, acoplamiento a proteínas G y canales iónicos, agonistas, antagonistas, selectividad relativa y efectos adversos autonómicos.',
    chapters: [
      {
        title: 'Cap. 1: Receptores adrenérgicos, colinérgicos y señalización',
        lesson: {
          systemsPharmVisual: 'autonomic_receptors_organs',
          goal: 'Relacionar la organización anatómica y neuroquímica del sistema nervioso autónomo (simpático y parasimpático) con la transducción intracelular de los receptores adrenérgicos (α1, α2, β1, β2, β3) y colinérgicos (M1–M3, NN, NM) sobre sus órganos efectores.',
          opening:
            'El sistema nervioso autónomo (SNA) regula de forma continua e involuntaria variables vitales como frecuencia cardíaca, presión arterial, diámetro bronquial, motilidad digestiva y secreción glandular. Comprender sus receptores y segundos mensajeros permite predecir tanto el efecto terapéutico buscado como la mayoría de las reacciones adversas sistémicas.',
          sections: [
            [
              '1.1 Organización neuroquímica simpática y parasimpática',
              'La mayoría de las vías autonómicas constan de dos neuronas en serie: preganglionar y posganglionar. En los ganglios de ambas divisiones, así como en la médula suprarrenal y en las neuronas posganglionares parasimpáticas, el neurotransmisor clásico es la acetilcolina (ACh). En contraste, casi todas las terminales posganglionares simpáticas liberan noradrenalina (NA), con excepciones notables como las glándulas sudoríparas ecrinas (colinérgicas muscarínicas).',
              'La médula suprarrenal funciona como un ganglio simpático modificado que vierte principalmente adrenalina (y menor proporción de noradrenalina) a la circulación sistémica, activando receptores α y β a distancia. La dualidad e interacción dinámica entre ambos tonos explica por qué bloquear una rama suele desenmascarar el predominio funcional de la otra.',
            ],
            [
              '1.2 Receptores adrenérgicos: acoplamiento a proteínas G',
              'Todos los receptores adrenérgicos pertenecen a la familia de receptores acoplados a proteínas G (GPCR) con siete dominios transmembrana. El subtipo α1 se acopla a Gq/11, activando fosfolipasa C (PLC) para elevar IP3 y DAG, lo que libera Ca²⁺ del retículo sarcoplásmico y genera contracción del músculo liso vascular, radial del iris y cuello vesical.',
              'El receptor α2 se acopla a Gi/o, inhibe la adenilil ciclasa (↓ AMPc) y cierra canales de Ca²⁺ presinápticos, operando como freno de retroalimentación negativa sobre la liberación de noradrenalina. Los subtipos β1, β2 y β3 se acoplan a Gs (↑ AMPc y activación de PKA): en el corazón (β1) aceleran la despolarización y la contractilidad; en bronquios y vasos musculoesqueléticos (β2), la PKA inhibe a la quinasa de cadena ligera de miosina (MLCK) produciendo relajación; y en la vejiga (β3) relajan el músculo detrusor.',
            ],
            [
              '1.3 Receptores colinérgicos: muscarínicos (GPCR) y nicotínicos (ionotrópicos)',
              'Los receptores muscarínicos (M1–M5) son GPCR con efectos más lentos y moduladores. M1 (predominio en SNC y ganglios entéricos) y M3 (glándulas exocrinas, bronquios, músculo liso digestivo, detrusor y esfínter del iris) señalizan vía Gq/11. M2 (nodo SA, nodo AV y aurículas) señaliza vía Gi/o: reduce AMPc y abre canales de K⁺ regulados por proteína G (GIRK), hiperpolarizando el tejido excitoconductor y disminuyendo la frecuencia cardíaca.',
              'Por su parte, los receptores nicotínicos (NN en ganglios autonómicos y médula suprarrenal; NM en la unión neuromuscular esquelética) son canales catiónicos pentaméricos dependientes de ligando. Su activación abre un poro permeable a Na⁺ y Ca²⁺ que produce despolarización en milisegundos, indispensable para la transmisión ganglionar rápida y la contracción del músculo esquelético.',
            ],
            [
              '1.4 Síntesis, terminación de señal y blancos indirectos',
              'La farmacología autonómica no se limita al receptor postsináptico. La acetilcolina se inactiva en milisegundos en la hendidura sináptica por acción de la acetilcolinesterasa (AChE); inhibirla prolonga el efecto colinérgico endógeno. En cambio, la noradrenalina finaliza su acción principalmente por recaptación presináptica (transportador NET) y, de forma secundaria, por metabolismo mediante monoaminooxidasa (MAO) y catecol-O-metiltransferasa (COMT).',
            ],
          ],
          table: {
            caption: 'Comparación molecular de receptores autonómicos principales',
            rows: [
              ['Receptor / familia', 'Acoplamiento y segundo mensajero', 'Efectos tisulares clave'],
              ['α1 (adrenérgico)', 'Gq/11 · ↑ IP3/DAG → ↑ Ca²⁺ citosólico', 'Vasoconstricción (↑ RVP), midriasis, contracción del esfínter uretral.'],
              ['α2 (adrenérgico)', 'Gi/o · ↓ AMPc y ↓ entrada de Ca²⁺', 'Autorreceptor presináptico: ↓ liberación de NA y ↓ tono simpático central.'],
              ['β1 (adrenérgico)', 'Gs · ↑ AMPc → ↑ PKA', '↑ FC, ↑ conducción AV, ↑ contractilidad y ↑ liberación renal de renina.'],
              ['β2 (adrenérgico)', 'Gs · ↑ AMPc → ↑ PKA (↓ MLCK)', 'Broncodilatación, vasodilatación muscular, glucogenólisis y entrada celular de K⁺.'],
              ['M2 (muscarínico)', 'Gi/o · ↓ AMPc y ↑ salida de K⁺ (GIRK)', 'Hiperpolarización nodo SA/AV: ↓ FC y ↓ velocidad de conducción AV.'],
              ['M3 (muscarínico)', 'Gq/11 · ↑ IP3/DAG → ↑ Ca²⁺', 'Broncoconstricción, secreciones exocrinas, peristaltismo, miosis y vaciamiento vesical.'],
              ['NN / NM (nicotínico)', 'Canal iónico dependiente de ligando (Na⁺/K⁺)', 'NN: transmisión ganglionar; NM: potencial de placa y contracción esquelética.'],
            ],
          },
          examples: [
            [
              'Predicción del efecto cardiovascular de un agonista β1 frente a un agonista α1',
              [
                'Un agonista α1 selectivo (p. ej., fenilefrina en modelo teórico) activa Gq/11 en arteriolas → vasoconstricción marcada → aumenta la resistencia vascular periférica (RVP) y la presión arterial.',
                'La elevación de la presión arterial estimula los barorreceptores carotídeos/aórticos, desencadenando un reflejo vagal mediado por M2 en el nodo SA que produce bradicardia refleja.',
                'Un agonista β1 (p. ej., dobutamina) actúa vía Gs en el miocardio: incrementa la fuerza de contracción (inotropismo) y moderadamente la frecuencia cardíaca, con efecto distinto sobre la RVP.',
              ],
            ],
            [
              'Por qué M3 en músculo liso bronquial y en endotelio vascular muestran efectos opuestos',
              [
                'En el músculo liso bronquial, la activación de M3 eleva Ca²⁺ directamente en el miocito y causa broncoconstricción.',
                'En el endotelio vascular intacto, el aumento de Ca²⁺ en la célula endotelial activa la óxido nítrico sintasa (eNOS), produciendo óxido nítrico (NO) que difunde al músculo liso subyacente y provoca vasodilatación.',
                'Si el endotelio está lesionado, desaparece la vía del NO y la estimulación directa M3 sobre el músculo liso puede inducir vasoconstricción paradójica.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Caso educativo: interpretación de síntomas tras exposición a un inhibidor de AChE',
            context:
              'Un escenario de simulación describe a una persona con exposición accidental a un compuesto organofosforado ficticio que inhibe la acetilcolinesterasa. Presenta salivación intensa, broncorrea, sibilancias, miosis, bradicardia y fasciculaciones musculares.',
            analysis:
              'La acumulación de acetilcolina estimula simultáneamente receptores muscarínicos M2 (bradicardia), M3 (salivación, broncorrea, broncoconstricción y miosis) y nicotínicos NM en placa motora (fasciculaciones seguidas de posible debilidad por despolarización persistente).',
            decision:
              'Reconocer el toxíndrome colinérgico permite comprender conceptualmente la urgencia hospitalaria y por qué un antagonista muscarínico (como atropina) revierte los signos M2/M3 pero NO corrige el bloqueo nicotínico en placa neuromuscular.',
          },
          commonErrors: [
            [
              'Asumir que todos los receptores simpáticos producen contracción o activación.',
              'Cómo detectarlo: aunque α1 y β1 estimulan la vasoconstricción y el corazón respectivamente, β2 y β3 relajan el músculo liso bronquial, vascular esquelético y vesical a través de AMPc/PKA.',
            ],
            [
              'Confundir receptores nicotínicos con parasimpáticos exclusivos.',
              'Cómo detectarlo: NN media la sinapsis ganglionar tanto simpática como parasimpática, y NM corresponde a la unión neuromuscular somática.',
            ],
            [
              'Creer que el receptor α2 aumenta el tono simpático por pertenecer al sistema adrenérgico.',
              'Cómo detectarlo: α2 es predominantemente presináptico e inhibitorio (Gi/o), por lo que su activación reduce la liberación de noradrenalina y el tono simpático.',
            ],
          ],
          practice: [
            [
              '¿Qué segundo mensajero explica la broncodilatación mediada por β2 y por qué un betabloqueador no selectivo puede empeorar el asma?',
              'β2 activa Gs → ↑ AMPc → ↑ PKA, lo que inhibe la contracción del músculo liso bronquial (menor actividad MLCK). Un betabloqueador no selectivo bloquea β2, impidiendo este efecto relajante y facilitando la broncoconstricción mediada por tono vagal (M3).',
            ],
            [
              'Explica por qué la atropina revierte la bradicardia vagal pero no revierte la parálisis muscular provocada por bloqueadores de placa motora.',
              'La atropina es un antagonista competitivo selectivo de receptores muscarínicos (M1–M5), por lo que bloquea M2 cardíaco. En la placa neuromuscular actúan receptores nicotínicos NM, sobre los cuales la atropina carece de afinidad relevante.',
            ],
            [
              '¿Cuál es la consecuencia refleja cardíaca de una vasoconstricción periférica pura inducida por un agonista α1?',
              'El aumento rápido de la presión arterial activa los barorreceptores arteriales, aumentando el tono parasimpático vagal sobre receptores M2 del nodo SA y generando bradicardia refleja.',
            ],
          ],
          unitSummary:
            'La señalización autonómica integra GPCR adrenérgicos (α1-Gq, α2-Gi, β1/β2/β3-Gs), muscarínicos (M1/M3-Gq, M2-Gi) y canales nicotínicos (NN/NM). El conocimiento del acoplamiento molecular y la inervación permite anticipar respuestas primarias, reflejos compensatorios y toxicidad.',
          takeaway:
            'En farmacología autonómica, el subtipo de receptor y su proteína G determinan la dirección del efecto celular más que el nombre del neurotransmisor.',
          feedback:
            'Compara siempre las vías Gq, Gi y Gs antes de memorizar listas aisladas de fármacos.',
          sources: [SRC_NCBI_ANS, SRC_OPENSTAX_ANS],
        },
      },
      {
        title: 'Cap. 2: Agonistas y antagonistas autonómicos, selectividad y efectos adversos',
        lesson: {
          systemsPharmVisual: 'conc_response_curves',
          goal: 'Analizar el comportamiento de agonistas completos, agonistas parciales, antagonistas competitivos y no competitivos en curvas concentración–respuesta, comprendiendo que la selectividad farmacológica es relativa y dependiente de la exposición.',
          opening:
            'Un fármaco raras veces se une exclusivamente a un solo subtipo de receptor. En farmacología autonómica, la diferencia entre un efecto terapéutico limpio y una reacción adversa molesta —o incluso peligrosa— suele depender de la afinidad relativa, la eficacia intrínseca y la vía de administración.',
          sections: [
            [
              '2.1 Selectividad relativa y pérdida de selectividad a altas concentraciones',
              'Cuando se denomina a un fármaco «cardioselectivo» (p. ej., metoprolol o bisoprolol hacia β1 frente a β2) o «uroselectivo» (tamsulosina hacia α1A prostático), significa que su constante de disociación (Kd o Ki) es menor para el receptor diana que para los subtipos relacionados. Sin embargo, si la concentración plasmática se eleva de forma excesiva, la ocupación del receptor secundario aumenta y emergen efectos adversos no deseados como broncoespasmo o hipotensión ortostática.',
              'La selectividad funcional también puede mejorarse mediante la vía de administración: los agonistas β2 de acción corta inhalados (salbutamol) o los antimuscarínicos inhalados (ipratropio, tiotropio) logran concentraciones locales elevadas en la vía aérea con menor exposición sistémica, aunque nunca cero.',
            ],
            [
              '2.2 Agonismo completo, parcial y antagonismo competitivo vs. no competitivo',
              'En una curva concentración–respuesta logarítmica, la potencia se relaciona con EC50 (concentración que produce el 50 % del efecto máximo propio) y la eficacia máxima con Emax. Un agonista parcial produce un Emax inferior al del agonista completo (α < 1); en presencia de un tono endógeno elevado puede comportarse funcionalmente como antagonista parcial.',
              'Un antagonista competitivo reversible desplaza la curva del agonista hacia la derecha (mayor EC50 aparente) sin reducir el Emax si la concentración del agonista puede elevarse lo suficiente. En cambio, un antagonista irreversible o no competitivo reduce la cantidad de receptores disponibles, disminuyendo el Emax de forma insuperable cuando no existe reserva significativa de receptores.',
            ],
            [
              '2.3 Clasificación terapéutica y perfiles de reacciones adversas autonómicas',
              'Los simpaticomiméticos (agonistas α1, β2, etc.) pueden generar efectos acordes al sistema simpático: taquicardia, temblor fino esquelético (β2 en músculo), nerviosismo, hipertensión o hipokalemia leve por desplazamiento intracelular de K⁺. Los anticolinérgicos / antimuscarínicos (atropina, oxibutinina, antihistamínicos de primera generación con carga anticolinérgica) causan sequedad bucal, estreñimiento, retención urinaria, visión borrosa, midriasis con riesgo en glaucoma de ángulo cerrado y deterioro cognitivo en personas mayores.',
              'A su vez, los betabloqueadores conllevan riesgo de bradicardia, fatiga, bloqueo AV, frialdad distal y enmascaramiento de síntomas adrenérgicos de hipoglucemia (como palpitaciones y temblor), aunque la sudoración (mediada por fibras simpáticas colinérgicas M3) puede mantenerse.',
            ],
          ],
          table: {
            caption: 'Familias representativas de fármacos autonómicos y efectos adversos típicos',
            rows: [
              ['Clase farmacológica', 'Ejemplos representativos', 'Efectos adversos previsibles por mecanismo'],
              ['Agonista α1 selectivo', 'Fenilefrina', 'Hipertensión, bradicardia refleja, cefalea; uso cauteloso en patología cardiovascular.'],
              ['Antagonista α1', 'Prazosina, tamsulosina', 'Hipotensión ortostática (efecto de primera dosis), mareos, síncope.'],
              ['Agonista β2 inhalado', 'Salbutamol', 'Temblor muscular fino, taquicardia (activación β1/β2 refleja), leve descenso de K⁺.'],
              ['Betabloqueador β1 (relativo)', 'Metoprolol, bisoprolol', 'Bradicardia, hipotensión, fatiga; posible broncoespasmo en dosis elevadas.'],
              ['Agonista muscarínico', 'Pilocarpina, betanecol', 'Diaforesis, sialorrea, cólicos abdominales, diarrea, urgencia miccional.'],
              ['Antagonista muscarínico', 'Atropina, oxibutinina, ipratropio', 'Xerostomía, estreñimiento, retención urinaria, visión borrosa, confusión en mayores.'],
            ],
          },
          examples: [
            [
              'Desplazamiento competitivo de la EC50 aparente (modelo Schild simplificado)',
              [
                'Un agonista modelo tiene EC50 = 10 nM en ausencia de antagonista.',
                'Al añadir un antagonista competitivo reversible en concentración tal que [I]/Ki = 4, la EC50 aparente aumenta según EC50\' = EC50 × (1 + [I]/Ki) = 10 × (1 + 4) = 50 nM.',
                'El Emax permanece en 100 % si se alcanza una concentración de agonista lo bastante alta para desplazar al antagonista.',
              ],
            ],
            [
              'Evaluación de la carga anticolinérgica acumulativa',
              [
                'Un paciente adulto mayor ficticio utiliza simultáneamente un antimuscarínico vesical (oxibutinina) y un antihistamínico sedante de primera generación (clorfenamina).',
                'Aunque cada fármaco aisladamente parezca tolerable, ambos bloquean receptores M1 y M3, sumando efectos de estreñimiento severo, retención urinaria y confusión.',
                'Concepto formativo: revisar la carga anticolinérgica total del tratamiento antes de atribuir síntomas únicamente al envejecimiento.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Caso educativo: descongestionante nasal y síntomas cardiovasculares',
            context:
              'Un usuario ficticio con antecedentes de hipertensión controlada consulta porque, tras usar repetidamente un descongestionante con agonista α1 sistémico para un resfriado común, nota cefalea pulsátil y presión arterial elevada en su automonitoreo.',
            analysis:
              'Los agonistas α1 reducen la congestión nasal al contraer vasos de la mucosa, pero por vía sistémica también inducen vasoconstricción arteriolar periférica generalizada, elevando la RVP y la presión arterial.',
            decision:
              'Explicar educativamente la relación entre vasoconstricción α1 y elevación tensional, orientar a evitar automedicación con simpaticomiméticos sistémicos sin evaluación médica y revisar alternativas no vasoconstrictoras.',
          },
          commonErrors: [
            [
              'Interpretar «cardioselectivo» como «ausencia absoluta de riesgo en asma».',
              'Cómo detectarlo: la afinidad preferente por β1 disminuye a exposiciones altas; todo betabloqueador exige precaución en hiperreactividad bronquial.',
            ],
            [
              'Confundir menor EC50 con mayor eficacia máxima (Emax).',
              'Cómo detectarlo: la EC50 mide potencia (eje horizontal); un agonista parcial puede tener EC50 muy baja (alta potencia) y aun así un Emax reducido (menor eficacia).',
            ],
            [
              'Olvidar que los betabloqueadores no evitan la sudoración en una hipoglucemia.',
              'Cómo detectarlo: las glándulas sudoríparas ecrinas están inervadas por fibras simpáticas colinérgicas que activan receptores M3, no β-adrenérgicos.',
            ],
          ],
          practice: [
            [
              'Si un agonista β1 tiene EC50 = 5 nM y su EC50 en receptores β2 es 100 nM, ¿cuál es su razón teórica de selectividad β1/β2?',
              'Razón de selectividad = EC50(β2) / EC50(β1) = 100 / 5 = 20 veces más potente en β1 que en β2. Aun así, si la concentración se acerca o supera 100 nM, activará intensamente β2.',
            ],
            [
              '¿Qué diferencia gráfica separa a un antagonista competitivo reversible de uno no competitivo?',
              'El competitivo desplaza la curva a la derecha aumentando la EC50 aparente sin cambiar el Emax; el no competitivo abate el Emax de forma insuperable por el agonista.',
            ],
            [
              'Enumera tres efectos adversos clásicos de los antagonistas muscarínicos derivados del bloqueo M3 y M1.',
              'Bloqueo M3: xerostomía (sequedad bucal), estreñimiento, retención urinaria y visión borrosa. Bloqueo M1 en SNC: somnolencia y confusión, especialmente en adultos mayores.',
            ],
          ],
          unitSummary:
            'La farmacodinámica autonómica se interpreta cuantitativamente mediante EC50, Emax y curvas log concentración–respuesta. La selectividad es relativa y depende de la concentración, mientras que las RAM derivan en gran medida de la extensión del mecanismo en receptores no deseados.',
          takeaway:
            'Comprender la diferencia entre potencia, eficacia y selectividad permite predecir por qué un medicamento seguro a exposición habitual pierde selectividad al acumularse.',
          feedback:
            'Utiliza el simulador de curvas para contrastar el desplazamiento horizontal frente a la caída del techo de respuesta.',
          sources: [SRC_NCBI_ANS, SRC_OPENSTAX_ANS],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf602-u1-1',
        domain: 'Conocimiento',
        question: '¿Qué acoplamiento a proteína G y segundo mensajero caracterizan principalmente al receptor adrenérgico α1?',
        options: [
          'Gq/11, activación de PLC, aumento de IP3/DAG y liberación intracelular de Ca²⁺',
          'Gs, activación de adenilil ciclasa y aumento de AMPc',
          'Gi/o, inhibición de adenilil ciclasa y apertura de canales GIRK de K⁺',
          'Canal iónico pentamérico permeable directamente a Na⁺ y K⁺',
        ],
        correct: 0,
        explanation: 'Los receptores α1 se acoplan a Gq/11, elevando IP3/DAG y Ca²⁺ citosólico para inducir vasoconstricción y contracción de músculo liso.',
      },
      {
        id: 'qf602-u1-2',
        domain: 'Interpretación',
        question: '¿Qué efecto refleja sobre la frecuencia cardíaca suele observarse tras administrar un vasoconstrictor α1 puro en un sujeto con reflejos intactos?',
        options: [
          'Taquicardia refleja por activación directa β1',
          'Bradicardia refleja por aumento del tono vagal sobre receptores M2',
          'Ausencia total de cambio en la frecuencia cardíaca',
          'Bloqueo neuromuscular esquelético por desensibilización de NM',
        ],
        correct: 1,
        explanation: 'El alza rápida de la presión arterial activa los barorreceptores y aumenta el tono parasimpático vagal sobre M2 en el nodo SA, causando bradicardia refleja.',
      },
      {
        id: 'qf602-u1-3',
        domain: 'Cálculo',
        question: 'Un agonista modelo tiene EC50 = 8 nM. En presencia de un antagonista competitivo reversible con [I]/Ki = 3, ¿cuál es su EC50 aparente esperada?',
        options: ['11 nM', '24 nM', '32 nM', '64 nM'],
        correct: 2,
        explanation: 'En antagonismo competitivo reversible, EC50 aparente = EC50 × (1 + [I]/Ki) = 8 × (1 + 3) = 32 nM, conservándose el Emax.',
      },
      {
        id: 'qf602-u1-4',
        domain: 'Interpretación',
        question: 'En una curva concentración–respuesta, ¿qué hallazgo distingue a un antagonista no competitivo de uno competitivo reversible (sin receptores de reserva)?',
        options: [
          'Incrementa el Emax por encima del basal',
          'Desplaza la curva hacia la izquierda reduciendo la EC50',
          'Conserva el Emax pero eleva siempre la pendiente de Hill',
          'Disminuye el Emax de forma insuperable aun aumentando la concentración del agonista',
        ],
        correct: 3,
        explanation: 'El antagonista no competitivo reduce el número de receptores funcionales, abatiendo el efecto máximo alcanzable (Emax).',
      },
      {
        id: 'qf602-u1-5',
        domain: 'Caso aplicado',
        question: '¿Cuál combinación ilustra un riesgo aditivo de carga anticolinérgica central y periférica en un adulto mayor?',
        options: [
          'Un antimuscarínico vesical (oxibutinina) junto con un antihistamínico sedante de primera generación',
          'Un agonista β2 inhalado junto con un IECA oral',
          'Un inhibidor de ECA junto con un diurético de asa',
          'Un agonista α2 central junto con una tiazida en dosis baja',
        ],
        correct: 0,
        explanation: 'Ambos fármacos bloquean receptores muscarínicos M1/M3, sumando riesgo de xerostomía, estreñimiento, retención urinaria y confusión.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 2 — Semanas 5–8: Farmacología cardiovascular
  // =========================================================================
  {
    unitNumber: 2,
    weeks: 'Semanas 5–8',
    title: 'Farmacología cardiovascular',
    summary:
      'Regulación farmacológica de la presión arterial, sistema renina-angiotensina-aldosterona, insuficiencia cardíaca, antianginosos y clasificación electrofisiológica básica de antiarrítmicos.',
    chapters: [
      {
        title: 'Cap. 3: Antihipertensivos, sistema renina-angiotensina y mecanismos de acción',
        lesson: {
          systemsPharmVisual: 'raas_pathway',
          goal: 'Integrar los determinantes fisiológicos de la presión arterial (PAM = GC × RVP) con los mecanismos de acción, interacciones y perfiles de seguridad de IECA, ARA-II, calcioantagonistas, betabloqueadores y tiazidas.',
          opening:
            'La hipertensión arterial sostenida daña silenciosamente corazón, cerebro, riñón y retina. Sus tratamientos farmacológicos actúan sobre dos grandes palancas hemodinámicas —gasto cardíaco y resistencia vascular periférica— y sobre el eje neurohormonal renina–angiotensina–aldosterona (SRAA).',
          sections: [
            [
              '3.1 El sistema renina–angiotensina–aldosterona (SRAA) como eje regulador',
              'Ante disminución de la perfusión renal, caída de NaCl en la mácula densa o estímulo simpático β1 en las células yuxtaglomerulares, se libera renina. Esta enzima convierte el angiotensinógeno hepático en angiotensina I, que posteriormente es transformada por la enzima convertidora de angiotensina (ECA) —abundante en el endotelio pulmonar— en angiotensina II.',
              'La angiotensina II, actuando principalmente sobre receptores AT1, produce vasoconstricción arteriolar potente (↑ RVP), estimula la secreción de aldosterona (retención renal de Na⁺ y agua con excreción de K⁺), potencia el tono simpático y promueve a largo plazo fibrosis e hipertrofia cardiovascular. Además, la ECA inactiva a la bradicinina, un péptido vasodilatador implicado en reacciones adversas específicas.',
            ],
            [
              '3.2 IECA, ARA-II e inhibidores directos de renina',
              'Los IECA (enalapril, lisinopril, ramipril) inhiben la ECA: reducen angiotensina II y aldosterona, pero también impiden la degradación de bradicinina. Esa acumulación explica la tos seca persistente y el riesgo poco frecuente pero grave de angioedema. Los ARA-II (losartán, valsartán, candesartán) bloquean selectivamente el receptor AT1 sin afectar a la ECA, logrando beneficios hemodinámicos y nefroprotectores similares con menor incidencia de tos.',
              'Tanto IECA como ARA-II e inhibidores directos de renina (aliskireno) dilatan preferentemente la arteriola eferente glomerular, reduciendo la presión intraglomerular (efecto útil en nefropatía diabética) aunque pueden elevar moderadamente la creatinina al inicio. Está contraindicado combinar doble bloqueo SRAA (p. ej., IECA + ARA-II) por riesgo de hiperkalemia, hipotensión y daño renal, y todos son teratogénicos en el embarazo.',
            ],
            [
              '3.3 Calcioantagonistas y otras clases antihipertensivas de primera línea',
              'Los bloqueadores de canales de calcio tipo L se dividen funcionalmente en dihidropiridínicos (DHP: amlodipino, nifedipino de liberación prolongada), con marcado predominio vasodilatador arteriolar y posible edema maleolar o cefalea, y no dihidropiridínicos (verapamilo, diltiazem), que además deprimen la conducción en los nodos SA y AV y reducen la contractilidad cardíaca.',
              'Las tiazidas y análogos (hidroclorotiazida, clortalidona, indapamida) reducen inicialmente la volemia y, de forma crónica, disminuyen la RVP mediante mecanismos vasculares no del todo aclarados. Los betabloqueadores reducen FC, contractilidad y liberación renal de renina; actualmente suelen reservarse cuando existe comorbilidad específica (insuficiencia cardíaca, cardiopatía isquémica, fibrilación auricular o control de frecuencia).',
            ],
          ],
          table: {
            caption: 'Comparación de principales clases antihipertensivas sistémicas',
            rows: [
              ['Clase farmacológica', 'Mecanismo principal', 'Precauciones / RAM clave'],
              ['IECA (enalapril, ramipril)', 'Inhibe ECA → ↓ Ang II, ↓ aldosterona, ↑ bradicinina', 'Tos seca, angioedema, hiperkalemia, deterioro renal agudo, embarazo.'],
              ['ARA-II (losartán, valsartán)', 'Bloquea receptor AT1 de angiotensina II', 'Hiperkalemia, hipotensión, creatinina, embarazo; menor tos que IECA.'],
              ['Calcioantagonista DHP (amlodipino)', 'Bloquea canal Ca²⁺ tipo L vascular (↓ RVP)', 'Edema maleolar, rubor facial, cefalea, taquicardia refleja.'],
              ['Calcioantagonista no DHP (diltiazem, verapamilo)', 'Bloquea canal Ca²⁺ en vasos y nodos SA/AV', 'Bradicardia, bloqueo AV, estreñimiento (verapamilo); evitar en IC-FEr.'],
              ['Tiazida / análogo (clortalidona, HCTZ)', 'Inhibe NCC en TCD (natriuresis y ↓ RVP crónica)', 'Hipokalemia, hiponatremia, hiperuricemia, hiperglucemia.'],
              ['ARM (espironolactona, eplerenona)', 'Antagoniza receptor de mineralocorticoides', 'Hiperkalemia (vigilar si se suma IECA/ARA-II), ginecomastia (espironolactona).'],
            ],
          },
          examples: [
            [
              'Por qué el bloqueo combinado IECA + AINE + diurético (“triple whammy”) daña el riñón',
              [
                'El AINE inhibe prostaglandinas vasodilatadoras de la arteriola aferente, reduciendo la llegada de sangre al glomérulo.',
                'El IECA (o ARA-II) dilata la arteriola eferente, haciendo caer la presión hidrostática de filtración glomerular.',
                'Si además un diurético contrae el volumen intravascular, la tasa de filtración glomerular puede caer bruscamente y precipitar lesión renal aguda.',
              ],
            ],
            [
              'Diferenciación mecanística entre tos por IECA y tos de otra causa',
              [
                'En un caso educativo ficticio, semanas después de iniciar un IECA aparece tos seca, irritativa, persistente y sin fiebre ni esputo.',
                'La inhibición de la ECA bloquea la degradación de bradicinina y sustancia P en la mucosa respiratoria, sensibilizando reflejos tusígenos.',
                'Desde el punto de vista mecanístico, el cambio supervisado a un ARA-II mantiene el bloqueo de AT1 sin elevar bradicinina.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Caso educativo: advertencia de riesgo en embarazo y doble bloqueo del SRAA',
            context:
              'En una actividad formativa se presenta el historial ficticio de una paciente en edad fértil con hipertensión que recibe simultáneamente un IECA y un ARA-II, y consulta por planificación de embarazo.',
            analysis:
              'Se identifican dos problemas farmacológicos mayores: primero, el doble bloqueo SRAA incrementa el riesgo de hiperkalemia, hipotensión y falla renal sin ventaja clínica general; segundo, tanto IECA como ARA-II son teratogénicos (disfunción renal fetal, oligohidramnios) y están contraindicados durante la gestación.',
            decision:
              'Derivación prioritaria al equipo médico para suspender el esquema teratogénico y la duplicación de clase antes de la concepción, sin que la paciente interrumpa medicamentos por cuenta propia sin alternativa supervisada.',
          },
          commonErrors: [
            [
              'Asumir que todos los calcioantagonistas tienen el mismo efecto sobre la frecuencia cardíaca.',
              'Cómo detectarlo: los DHP (amlodipino) dilatan principalmente arteriolas periféricas y pueden subir levemente la FC por reflejo; verapamilo y diltiazem ralentizan el nodo SA/AV.',
            ],
            [
              'Combinar IECA y ARA-II pensando que «el doble bloqueo protege el doble».',
              'Cómo detectarlo: no solo aumenta la probabilidad de hiperkalemia e hipotensión, sino que suele asociarse a deterioro de la función renal.',
            ],
            [
              'Tratar el edema maleolar por amlodipino añadiendo un diurético como primera interpretación.',
              'Cómo detectarlo: ese edema se debe a vasodilatación arteriolar precapilar y mayor presión hidrostática local, no necesariamente a sobrecarga de volumen sistémica.',
            ],
          ],
          practice: [
            [
              '¿Por qué los IECA aumentan la probabilidad de tos seca mientras que los ARA-II lo hacen en menor medida?',
              'La ECA también degrada bradicinina. Al inhibir la ECA con un IECA se acumula bradicinina (irritante bronquial y mediador de angioedema). Los ARA-II bloquean el receptor AT1 sin inhibir la ECA.',
            ],
            [
              '¿Qué efecto sobre la potasemia comparten IECA, ARA-II y antagonistas de mineralocorticoides?',
              'Todos reducen la acción neta de la aldosterona en el túbulo colector, disminuyendo la excreción renal de K⁺ y elevando el riesgo de hiperkalemia.',
            ],
            [
              'Explica el riesgo hemodinámico de asociar un AINE con un IECA y un diurético.',
              'El AINE contrae la arteriola aferente, el IECA dilata la eferente y el diurético reduce la volemia; juntos desploman la presión de filtración glomerular y favorecen lesión renal aguda.',
            ],
          ],
          unitSummary:
            'El control farmacológico de la presión arterial actúa sobre el SRAA, los canales de Ca²⁺ tipo L, el tono adrenérgico y el manejo renal de sodio. Conocer las diferencias entre IECA, ARA-II, DHP y no DHP permite prevenir interacciones graves como hiperkalemia, teratogenicidad y «triple whammy».',
          takeaway:
            'En hipertensión, proteger al riñón y al corazón exige evitar tanto la presión elevada persistente como bloqueos duplicados o combinaciones nefrotóxicas.',
          feedback:
            'Prueba en el diagrama interactivo del SRAA cómo se comportan Ang I, Ang II, aldosterona y bradicinina al bloquear cada punto.',
          sources: [SRC_OPENSTAX_HTN, SRC_ISP_CHILE],
        },
      },
      {
        title: 'Cap. 4: Insuficiencia cardíaca, antianginosos y antiarrítmicos',
        lesson: {
          systemsPharmVisual: 'cardio_hemodynamics',
          goal: 'Analizar cómo los fármacos usados en insuficiencia cardíaca, cardiopatía isquémica y arritmias modifican precarga, poscarga, demanda miocárdica de oxígeno y potenciales de acción cardíacos.',
          opening:
            'El corazón enfermo falla por tres grandes desequilibrios: incapacidad de bombear adecuadamente (insuficiencia cardíaca), desajuste entre oferta y demanda de oxígeno (angina/isquemia) o alteración de la conducción eléctrica (arritmias). Cada grupo farmacológico interviene en la física hemodinámica o electrofisiológica subyacente.',
          sections: [
            [
              '4.1 Farmacología de la insuficiencia cardíaca: descarga y bloqueo neurohormonal',
              'En la insuficiencia cardíaca con fracción de eyección reducida (IC-FEr), la caída del gasto cardíaco activa crónicamente el sistema simpático y el SRAA. Aunque esa respuesta sostiene temporalmente la perfusión, a largo plazo eleva la poscarga, retiene sodio y agua y acelera el remodelado ventricular.',
              'Por ello, las terapias que mejoran pronóstico buscan modular la respuesta neurohormonal (IECA/ARA-II o ARNI como sacubitrilo/valsartán, betabloqueadores específicos como bisoprolol, carvedilol o metoprolol succinato, antagonistas de mineralocorticoides e inhibidores de SGLT2 por sus efectos cardiorrenales). En paralelo, los diuréticos de asa alivian la congestión (↓ precarga) pero no reemplazan el bloqueo neurohormonal.',
            ],
            [
              '4.2 Antianginosos: equilibrio entre aporte y demanda de oxígeno',
              'La demanda miocárdica de oxígeno depende principalmente de la frecuencia cardíaca, la contractilidad y la tensión parietal (relacionada con precarga y poscarga según la ley de Laplace). Los nitratos orgánicos (nitroglicerina, dinitrato/mononitrato de isosorbida) liberan óxido nítrico (NO), activan la guanilil ciclasa soluble (↑ GMPc) y producen predominantemente venodilatación, reduciendo el retorno venoso (precarga) y el trabajo miocárdico.',
              'Un aspecto crítico de seguridad con los nitratos es la tolerancia farmacológica por exposición continua (requieren intervalo libre de nitratos) y la contraindicación absoluta junto a inhibidores de PDE-5 (p. ej., sildenafilo), ya que el bloqueo simultáneo de la degradación de GMPc provoca hipotensión grave potencialmente letal. Los betabloqueadores y calcioantagonistas no DHP complementan el manejo al reducir FC y contractilidad (↓ demanda y ↑ tiempo diastólico de perfusión coronaria).',
            ],
            [
              '4.3 Fundamentos electrofisiológicos de los antiarrítmicos (Vaughan Williams)',
              'Los antiarrítmicos se agrupan clásicamente según el canal o receptor predominante sobre el potencial de acción cardíaco: Clase I (bloqueadores de canales de Na⁺: reducen pendiente de fase 0), Clase II (betabloqueadores: deprimen automatismo SA y conducción AV), Clase III (bloqueadores de canales de K⁺ como amiodarona y sotalol: prolongan fase 3 y el intervalo QT) y Clase IV (calcioantagonistas no DHP: reducen conducción nodal dependiente de Ca²⁺).',
              'Un principio esencial es la proarritmia: todo antiarrítmico tiene margen terapéutico estrecho. Prolongar en exceso el QT (especialmente junto con hipokalemia o hipomagnesemia) favorece taquicardias ventriculares polimórficas (torsades de pointes). Además, fármacos como amiodarona poseen vida media muy larga y requieren vigilancia tiroidea, hepática, pulmonar y ocular.',
            ],
          ],
          table: {
            caption: 'Resumen comparativo de terapias en IC, angina y arritmias',
            rows: [
              ['Familia / clase', 'Blanco hemodinámico o iónico', 'Consideración crítica de seguridad'],
              ['Nitratos orgánicos', '↑ GMPc → venodilatación (↓ precarga)', 'Tolerancia sin pausa libre; contraindicado con inhibidores PDE-5.'],
              ['Betabloqueadores (IC/angina)', '↓ FC, ↓ contractilidad, ↓ renina', 'No iniciar en descompensación aguda; no suspender abruptamente.'],
              ['ARNI (sacubitrilo/valsartán)', 'Inhibe neprilisina + bloquea AT1', 'Exige período de lavado si proviene de IECA por riesgo de angioedema.'],
              ['Antiarrítmicos Clase I (Na⁺)', 'Enlentecen fase 0 en tejido rápido', 'Riesgo de proarritmia en cardiopatía estructural (IC/isquemia).'],
              ['Antiarrítmicos Clase III (K⁺)', 'Prolongan repolarización (↑ QT)', 'Riesgo de torsades de pointes (mayor si ↓ K⁺ o ↓ Mg²⁺).'],
              ['Clase IV (verapamilo/diltiazem)', 'Bloquean Ca²⁺ en nodos SA/AV', 'Evitar en IC-FEr y en combinación excesiva con betabloqueadores.'],
            ],
          },
          examples: [
            [
              'Estimación conceptual del índice de demanda miocárdica de O₂',
              [
                'Condición basal simulada: FC = 75 lpm, PAM = 96 mmHg → doble producto simplificado = 75 × 96 / 1000 = 7,20.',
                'Con bloqueo β1 simulado: FC = 58 lpm, PAM = 88 mmHg → 58 × 88 / 1000 = 5,10 (−29 %).',
                'A igual precarga, la disminución de FC y presión arterial reduce sustancialmente el consumo de oxígeno y prolonga la diástole coronaria.',
              ],
            ],
            [
              'Interacción farmacodinámica grave: nitrato + inhibidor de PDE-5',
              [
                'El nitrato estimula la guanilil ciclasa soluble generando más GMPc (vasodilatación).',
                'Un inhibidor de PDE-5 bloquea la enzima encargada de degradar GMPc.',
                'La suma sinérgica dispara concentraciones intracelulares de GMPc, provocando colapso vasodilatador e hipotensión refractaria.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Caso educativo: prolongación de QT inducida por fármacos e hipokalemia',
            context:
              'Un caso clínico ficticio describe a un paciente que recibe un antiarrítmico Clase III y, simultáneamente, inicia un diurético de asa sin seguimiento electrolítico. Días después se detecta K⁺ sérico disminuido y prolongación marcada del intervalo QT en el ECG.',
            analysis:
              'El bloqueo de canales de K⁺ (corriente IKr) retrasa la repolarización ventricular; la hipokalemia agrava aún más esa repolarización tardía, favoreciendo posdespolarizaciones tempranas y riesgo de torsades de pointes.',
            decision:
              'Reconocer que la seguridad de antiarrítmicos Clase III depende estrechamente de mantener K⁺ y Mg²⁺ en rangos normales y de revisar cualquier otro medicamento que prolongue el QT (como ciertos macrólidos o antieméticos).',
          },
          commonErrors: [
            [
              'Pensar que el efecto antianginoso de los nitratos depende solo de dilatar grandes arterias coronarias estenóticas.',
              'Cómo detectarlo: su mayor beneficio en angina típica proviene de la venodilatación sistémica que reduce precarga y tensión parietal miocárdica.',
            ],
            [
              'Asumir que los diuréticos de asa por sí solos frenan la progresión del remodelado en IC-FEr.',
              'Cómo detectarlo: los diuréticos son esenciales para aliviar congestión, pero pueden activar el SRAA; la protección pronóstica exige terapia neurohormonal.',
            ],
            [
              'Pasar por alto la transición segura entre IECA y ARNI.',
              'Cómo detectarlo: la inhibición simultánea de ECA y neprilisina dispara la bradicinina y multiplica el riesgo de angioedema grave.',
            ],
          ],
          practice: [
            [
              '¿Por qué la tolerancia a los nitratos exige habitualmente un intervalo diario libre del fármaco?',
              'La exposición continua agota grupos sulfhidrilo/enzimas bioactivadoras y genera estrés oxidativo endotelial, reduciendo la respuesta vasodilatadora; una pausa diaria permite restaurar sensibilidad.',
            ],
            [
              '¿Cuál es el mecanismo principal por el cual un betabloqueador mejora la isquemia miocárdica?',
              'Disminuye FC y contractilidad (menor demanda de O₂) y prolonga la duración de la diástole, momento en que se perfunden mayormente las arterias coronarias.',
            ],
            [
              '¿Qué alteraciones electrolíticas aumentan el riesgo de torsades de pointes en presencia de un antiarrítmico Clase III?',
              'Principalmente la hipokalemia y la hipomagnesemia, que potencian la prolongación de la repolarización ventricular y la aparición de posdespolarizaciones tempranas.',
            ],
          ],
          unitSummary:
            'En insuficiencia cardíaca, cardiopatía isquémica y arritmias, los fármacos actúan sobre precarga, poscarga, demanda miocárdica de oxígeno y corrientes iónicas de despolarización/repolarización. La vigilancia de interacciones críticas (PDE-5 + nitratos, QT + hipokalemia) es esencial.',
          takeaway:
            'Todo cambio hemodinámico o electrofisiológico terapéutico tiene una contracara: el margen entre beneficio y proarritmia o hipotensión exige monitoreo integral.',
          feedback:
            'Interactúa con el simulador hemodinámico comparando los perfiles de betabloqueador, nitrato y diurético de asa.',
          sources: [SRC_OPENSTAX_HTN, SRC_ISP_CHILE],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf602-u2-1',
        domain: 'Conocimiento',
        question: '¿Qué consecuencia bioquímica explica por qué los IECA producen tos seca con mayor frecuencia que los ARA-II?',
        options: [
          'Aumento directo de aldosterona en el epitelio bronquial',
          'Acumulación de bradicinina al inhibir la enzima convertidora de angiotensina (ECA)',
          'Bloqueo de canales de calcio tipo L en la musculatura lisa traqueal',
          'Activación presináptica de receptores α2 en el tronco encefálico',
        ],
        correct: 1,
        explanation: 'La ECA degrada bradicinina; al inhibirla con IECA se acumula este péptido en la vía aérea, favoreciendo tos seca y ocasionalmente angioedema.',
      },
      {
        id: 'qf602-u2-2',
        domain: 'Interpretación',
        question: 'En la combinación farmacológica conocida como “triple whammy” (IECA/ARA-II + AINE + diurético), ¿cuál es el mecanismo renal predominante del riesgo?',
        options: [
          'Aumento desmedido de la presión glomerular por vasodilatación aferente',
          'Obstrucción física directa de los túbulos por cristales de sodio',
          'Caída brusca de la presión de filtración glomerular (vasoconstricción aferente + vasodilatación eferente + hipovolemia)',
          'Bloqueo irreversible del cotransportador NKCC2 por el AINE',
        ],
        correct: 2,
        explanation: 'Los AINE bloquean prostaglandinas en la arteriola aferente, los IECA/ARA-II dilatan la eferente y los diuréticos reducen volemia, desplomando la filtración.',
      },
      {
        id: 'qf602-u2-3',
        domain: 'Caso aplicado',
        question: '¿Cuál combinación representa una contraindicación absoluta por riesgo de hipotensión severa potencialmente letal?',
        options: [
          'Betabloqueador + diurético tiazídico',
          'Calcioantagonista DHP + ARA-II',
          'Estatina + ácido acetilsalicílico',
          'Nitrato orgánico + inhibidor de fosfodiesterasa tipo 5 (PDE-5)',
        ],
        correct: 3,
        explanation: 'Los nitratos aumentan la síntesis de GMPc y los inhibidores de PDE-5 impiden su degradación, provocando vasodilatación extrema e hipotensión refractaria.',
      },
      {
        id: 'qf602-u2-4',
        domain: 'Cálculo',
        question: 'Un perfil simulado pasa de FC = 80 lpm y PAM = 100 mmHg a FC = 60 lpm y PAM = 90 mmHg. ¿Cuánto disminuye aproximadamente el doble producto (FC × PAM / 1000)?',
        options: [
          'De 8,0 a 5,4 (−32,5 %)',
          'De 8,0 a 7,2 (−10 %)',
          'De 6,0 a 5,4 (−10 %)',
          'No cambia porque ambos disminuyen en paralelo',
        ],
        correct: 0,
        explanation: 'Basal: 80 × 100 / 1000 = 8,0. Post-intervención: 60 × 90 / 1000 = 5,4. Cambio relativo = (5,4 − 8,0) / 8,0 = −32,5 %.',
      },
      {
        id: 'qf602-u2-5',
        domain: 'Interpretación',
        question: '¿Por qué la hipokalemia aumenta el riesgo de arritmia grave (torsades de pointes) en usuarios de antiarrítmicos Clase III?',
        options: [
          'Porque los Clase III son agonistas β1 selectivos',
          'Porque potencia la prolongación de la repolarización ventricular y las posdespolarizaciones tempranas',
          'Porque acelera excesivamente la fase 4 del nodo sinoauricular',
          'Porque bloquea la degradación de bradicinina en el miocardio',
        ],
        correct: 1,
        explanation: 'La hipokalemia disminuye aún más las corrientes repolarizantes de K⁺, sumándose al bloqueo de Clase III y alargando peligrosamente el intervalo QT.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 3 — Semanas 9–12: Farmacología renal y del medio interno
  // =========================================================================
  {
    unitNumber: 3,
    weeks: 'Semanas 9–12',
    title: 'Farmacología renal y del medio interno',
    summary:
      'Transporte tubular renal, familias de diuréticos, eficacia natriurética, regulación del potasio, equilibrio ácido-base y prevención de alteraciones hidroelectrolíticas graves.',
    chapters: [
      {
        title: 'Cap. 5: Diuréticos, transporte tubular y equilibrio hidroelectrolítico',
        lesson: {
          systemsPharmVisual: 'nephron_diuretics',
          goal: 'Ubicar el segmento de la nefrona y el transportador específico inhibido por cada familia de diuréticos, relacionando la fracción de Na⁺ reabsorbida en cada sitio con su eficacia natriurética y su perfil de pérdida de Ca²⁺, Mg²⁺ y K⁺.',
          opening:
            'El riñón filtra alrededor de 180 litros de plasma diarios, pero excreta apenas entre 1 y 2 litros de orina gracias a la reabsorción tubular secuencial de agua y electrolitos. Los diuréticos intervienen selectivamente en distintos segmentos de ese recorrido para lograr balances hídricos y de sodio negativos.',
          sections: [
            [
              '5.1 Principio de eficacia según el sitio tubular',
              'Cerca del 65 % del sodio filtrado se reabsorbe en el túbulo contorneado proximal (TCP), un 20–25 % en la rama ascendente gruesa del asa de Henle, un 5–10 % en el túbulo contorneado distal (TCD) y solo un 1–3 % en el túbulo colector. Sin embargo, los inhibidores de anhidrasa carbónica en el TCP (acetazolamida) pierden potencia rápidamente porque los segmentos distales compensan parte de la carga de Na⁺.',
              'Por eso los diuréticos de asa (furosemida, torasemida, bumetanida) son los más eficaces («de techo alto»): bloquean el cotransportador NKCC2 en una zona donde las nefronas distales ya no alcanzan a compensar la gran carga entregada. La mayoría de los diuréticos actúan desde la luz tubular y requieren secreción activa proximal (vía transportadores de aniones orgánicos OAT), mecanismo que puede competir con AINE o disminuir en enfermedad renal crónica avanzada.',
            ],
            [
              '5.2 Diuréticos de asa frente a tiazidas: manejo opuesto del calcio',
              'Además de inhibir NKCC2, los diuréticos de asa eliminan el potencial lumen-positivo que impulsa la reabsorción paracelular de Ca²⁺ y Mg²⁺; en consecuencia, aumentan la excreción urinaria de ambos cationes (útil en contextos hospitalarios específicos, pero riesgo de hipomagnesemia).',
              'En cambio, las tiazidas y análogos (hidroclorotiazida, clortalidona, indapamida) bloquean NCC en el TCD. Al caer el Na⁺ intracelular tubular, se estimula el intercambiador basolateral Na⁺/Ca²⁺, aumentando la reabsorción de calcio. Esta diferencia explica su efecto hipocalciúrico y por qué no causan la misma pérdida de calcio que los diuréticos de asa.',
            ],
            [
              '5.3 Ahorradores de potasio y diuréticos osmóticos',
              'En el túbulo colector cortical, los antagonistas del receptor de mineralocorticoides (espironolactona, eplerenona) inhiben la transcripción de bombas Na⁺/K⁺-ATPasa y canales ENaC dependientes de aldosterona, mientras que amilorida bloquea directamente ENaC. Aunque su potencia natriurética es baja (1–3 %), resultan valiosos para contrarrestar la pérdida de potasio y atenuar la fibrosis neurohormonal.',
              'Los diuréticos osmóticos como el manitol se filtran libremente pero casi no se reabsorben, arrastrando agua por gradiente osmótico en el TCP y rama descendente del asa. Se emplean en entornos intrahospitalarios concretos (como edema cerebral), con precaución porque inicialmente expanden el volumen intravascular.',
            ],
          ],
          table: {
            caption: 'Perfil comparativo de familias de diuréticos en la nefrona',
            rows: [
              ['Familia / segmento', 'Diana molecular', 'Impacto electrolítico y clínico típico'],
              ['Inh. anhidrasa carbónica (TCP)', 'Anhidrasa carbónica (HCO₃⁻)', '↑ HCO₃⁻ y K⁺ urinario; acidosis metabólica; baja natriuresis sostenida.'],
              ['De asa (asa gruesa)', 'NKCC2 (Na⁺/K⁺/2Cl⁻)', 'Alta potencia; ↓ K⁺, ↓ Mg²⁺, ↑ Ca²⁺ urinario; riesgo de ototoxicidad.'],
              ['Tiazidas (TCD)', 'NCC (Na⁺/Cl⁻)', 'Potencia moderada; ↓ K⁺, ↓ Na⁺, retiene Ca²⁺; hiperuricemia/glucemia.'],
              ['Ahorradores K⁺ (colector)', 'Receptor MR o canal ENaC', 'Baja potencia; retiene K⁺ (riesgo hiperkalemia); ginecomastia (espironolactona).'],
              ['Osmóticos (TCP / rama desc.)', 'Gradiente osmótico luminal', 'Expansión intravascular inicial seguida de diuresis acuosa; riesgo en IC.'],
            ],
          },
          examples: [
            [
              'Explicación de la resistencia a diuréticos de asa y bloqueo secuencial',
              [
                'Un usuario ficticio con edema crónico recibe un diurético de asa de forma sostenida y muestra menor respuesta natriurética.',
                'La llegada crónica de más Na⁺ al TCD induce hipertrofia compensatoria del transportador NCC, recapturando parte del sodio escapado del asa.',
                'Además, el consumo concurrente de un AINE reduce la secreción tubular de furosemida vía OAT y atenúa el flujo sanguíneo renal.',
              ],
            ],
            [
              'Efecto de la biodisponibilidad oral en diuréticos de asa (referencia educativa)',
              [
                'Furosemida posee biodisponibilidad oral variable (~50 %), mientras que torasemida presenta absorción oral más alta y constante (>80 %).',
                'En un paciente con edema de pared intestinal por congestión, la fracción absorbida y la velocidad de llegada al túbulo pueden reducirse.',
                'Esto ilustra por qué un cambio en la respuesta diurética exige evaluar adherencia, ingesta de sodio, interacciones (AINE) y vía de administración.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Caso educativo: hiponatremia asociada a tiazida en persona mayor',
            context:
              'Se plantea el caso ficticio de una adulta mayor de bajo peso corporal que inició un diurético tiazídico y dos semanas después desarrolla náuseas, cefalea y desorientación leve, detectándose sodio sérico disminuido.',
            analysis:
              'Las tiazidas inhiben la dilución máxima de la orina en el TCD sin alterar el mecanismo medular de concentración dependiente de ADH, favoreciendo la retención de agua libre y el desarrollo de hiponatremia, especialmente si hay baja ingesta de solutos o consumo elevado de agua.',
            decision:
              'Derivar de inmediato para evaluación clínica y electrolítica antes de atribuir síntomas neurológicos leves a otra causa, y educar sobre signos de alarma y vigilancia periódica de electrolitos al iniciar diuréticos.',
          },
          commonErrors: [
            [
              'Creer que el mayor porcentaje de reabsorción en el TCP convierte a la acetazolamida en el diurético más potente.',
              'Cómo detectarlo: los segmentos distales (asa y TCD) compensan gran parte del Na⁺ no reabsorbido en el TCP, además de limitarse el efecto por pérdida de HCO₃⁻.',
            ],
            [
              'Confundir el efecto sobre el calcio de las tiazidas con el de los diuréticos de asa.',
              'Cómo detectarlo: el asa elimina calcio (↑ calciuria); las tiazidas favorecen su reabsorción (↓ calciuria).',
            ],
            [
              'Ignorar la competencia entre furosemida y AINE en el túbulo proximal.',
              'Cómo detectarlo: ambos compiten por transportadores secretores OAT y los AINE reducen las prostaglandinas renales necesarias para el efecto diurético.',
            ],
          ],
          practice: [
            [
              '¿Qué característica electrofisiológica de la rama ascendente gruesa explica la pérdida de Ca²⁺ y Mg²⁺ con furosemida?',
              'Al bloquear NKCC2 se reduce el reciclaje luminal de K⁺ y desaparece el potencial eléctrico lumen-positivo que normalmente impulsa la reabsorción paracelular de cationes divalentes (Ca²⁺ y Mg²⁺).',
            ],
            [
              '¿Por qué las personas con enfermedad renal avanzada suelen requerir enfoques distintos al usar diuréticos tiazídicos aislados o dosis habituales?',
              'La menor filtración y la disminución de secreción tubular proximal reducen la cantidad de diurético que alcanza su sitio de acción luminal; en el caso de tiazidas clásicas, su eficacia natriurética cae sustancialmente con TFG muy reducida.',
            ],
            [
              'Explica en dos pasos por qué la espironolactona puede producir ginecomastia y cómo difiere eplerenona.',
              'Espironolactona tiene estructura esteroidal poco selectiva y también antagoniza receptores de andrógenos y progesterona. Eplerenona es más selectiva por el receptor de mineralocorticoides, minimizando efectos hormonales secundarios.',
            ],
          ],
          unitSummary:
            'Cada clase de diurético bloquea un transportador distinto a lo largo de la nefrona, definiendo su eficacia natriurética, sus cambios sobre Ca²⁺/Mg²⁺ y su riesgo de hipo o hiperkalemia. La secreción tubular proximal vía OAT explica interacciones clave con AINE.',
          takeaway:
            'Para predecir el efecto de un diurético no basta recordar cuánto hace orinar: hay que ubicar en qué segmento actúa y qué ocurre corriente abajo.',
          feedback:
            'Haz clic en cada segmento del diagrama de la nefrona para comparar el perfil iónico y ácido-base de las cinco clases.',
          sources: [SRC_OPENSTAX_DIURETICS, SRC_ISP_CHILE],
        },
      },
      {
        title: 'Cap. 6: Regulación ácido-base, potasio y riesgos farmacológicos',
        lesson: {
          goal: 'Analizar cuantitativa y mecanísticamente cómo los fármacos renales y sistémicos alteran la homeostasis del potasio y el equilibrio ácido–base, identificando combinaciones de alto riesgo electrolítico y criterios básicos de farmacovigilancia.',
          opening:
            'Pequeñas variaciones en el potasio plasmático (rango fisiológico estrecho cercano a 3,5–5,0 mEq/L) modifican el potencial de membrana en reposo de células cardíacas y musculares, pudiendo precipitar arritmias mortales. Integrar el manejo del potasio con el estado ácido–base es un pilar de la seguridad farmacológica.',
          sections: [
            [
              '6.1 Balance interno y externo del potasio',
              'Cerca del 98 % del potasio corporal es intracelular. El balance interno (redistribución rápida) está regulado principalmente por la bomba Na⁺/K⁺-ATPasa, estimulada por insulina y agonistas β2-adrenérgicos (que desplazan K⁺ hacia el interior celular). En cambio, el pH sanguíneo participa mediante intercambio celular H⁺/K⁺: la acidosis mineral aguda tiende a sacar K⁺ al plasma, mientras que la alcalosis favorece su entrada celular.',
              'El balance externo ocurre mayoritariamente en el túbulo colector cortical, donde la aldosterona y la mayor llegada distal de sodio y agua (por diuréticos de asa o tiazidas) estimulan la secreción de K⁺ y H⁺ hacia la orina.',
            ],
            [
              '6.2 Mecanismos de alcalosis y acidosis metabólica inducida por fármacos',
              'Los diuréticos de asa y tiazidas favorecen la alcalosis metabólica por tres vías convergentes: contracción de volumen (aumenta reabsorción proximal de HCO₃⁻), activación secundaria del SRAA (↑ aldosterona → excreción distal de H⁺) y depleción de Cl⁻. A la inversa, la acetazolamida provoca acidosis metabólica hiperclorémica al impedir la recuperación proximal de bicarbonato.',
              'Los ahorradores de potasio (espironolactona, eplerenona, amilorida), al frenar la secreción distal de H⁺ junto con la de K⁺, también tienden hacia acidosis metabólica leve acompañada de hiperkalemia.',
            ],
            [
              '6.3 Interacciones que precipitan hiperkalemia o hipokalemia grave',
              'La hiperkalemia farmacológica rara vez depende de una sola causa cuando ocurre de forma grave: suele aparecer al coincidir disminución de la filtración glomerular, edad avanzada y combinación de fármacos como IECA/ARA-II, ARM, AINE, trimetoprima (bloquea ENaC en el colector de modo similar a amilorida) o suplementos de potasio.',
              'Por el lado opuesto, la hipokalemia se potencia al combinar diuréticos perdedores de K⁺ con agonistas β2 intensivos, insulina o laxantes estimulantes crónicos, incrementando el riesgo de debilidad muscular, íleo, toxicidad por digoxina (compite por el mismo sitio en la bomba Na⁺/K⁺-ATPasa) y arritmias ventriculares.',
            ],
          ],
          table: {
            caption: 'Riesgo de alteración del potasio y equilibrio ácido–base según clase farmacológica',
            rows: [
              ['Fármaco / grupo', 'Efecto típico sobre K⁺ sérico', 'Tendencia ácido–base y mecanismo'],
              ['Diuréticos de asa y tiazidas', '↓ K⁺ (hipokalemia)', 'Alcalosis metabólica (contracción + ↑ aldosterona + ↓ Cl⁻).'],
              ['Agonistas β2 / insulina', '↓ K⁺ transitoria (entrada celular)', 'Sin efecto primario directo sobre excreción renal de H⁺.'],
              ['IECA / ARA-II / ARM', '↑ K⁺ (hiperkalemia)', 'Tendencia a acidosis metabólica leve (↓ aldosterona / MR).'],
              ['Trimetoprima (cotrimoxazol)', '↑ K⁺ (bloquea canal ENaC)', 'Acidosis leve; riesgo alto si se suma IECA/ARA-II o ERC.'],
              ['Acetazolamida', '↓ K⁺ (excreción distal)', 'Acidosis metabólica hiperclorémica (pérdida renal de HCO₃⁻).'],
              ['AINE (uso concomitante)', '↑ K⁺ (↓ renina y aldosterona)', 'Riesgo de retención de Na⁺/H₂O y caída de TFG.'],
            ],
          },
          examples: [
            [
              'Estimación conceptual de desplazamiento del potasio con cambio agudo de pH',
              [
                'Regla educativa clásica aproximada en acidosis inorgánica aguda: por cada descenso de 0,1 unidades de pH arterial, el K⁺ sérico puede elevarse alrededor de 0,4–0,6 mEq/L (variable según etiología).',
                'Ejemplo ficticio: si K⁺ basal = 4,6 mEq/L y pH cae bruscamente de 7,40 a 7,20 (ΔpH = −0,20), podría observarse un aumento orientativo de +0,8 a +1,2 mEq/L (≈ 5,4–5,8 mEq/L).',
                'En la práctica clínica siempre se interpreta junto con función renal, medicamentos y ECG, nunca solo mediante una regla aproximada.',
              ],
            ],
            [
              'Por qué la hipokalemia precipita toxicidad con glucósidos cardíacos (digoxina)',
              [
                'La digoxina inhibe la bomba Na⁺/K⁺-ATPasa uniéndose al mismo sitio extracelular donde normalmente se fija el K⁺.',
                'Cuando baja el K⁺ plasmático, disminuye la competencia fisiológica y aumenta la unión de digoxina a la bomba cardíaca.',
                'Resultado: mayor sobrecarga intracelular de Ca²⁺ y riesgo elevado de arritmias (extrasístoles, bloqueos, taquiarritmias).',
              ],
            ],
          ],
          applicationCase: {
            title: 'Caso educativo: hiperkalemia por interacción con antibiótico en usuario de IECA',
            context:
              'Un caso ficticio analiza a un adulto mayor con función renal limítrofe que mantiene enalapril crónico y recibe cotrimoxazol (sulfametoxazol/trimetoprima) por una infección urinaria. A los pocos días refiere debilidad muscular progresiva y se detecta K⁺ elevado.',
            analysis:
              'El IECA reduce aldosterona y disminuye la capacidad renal de excretar K⁺; la trimetoprima actúa en el túbulo colector bloqueando el canal epitelial de sodio (ENaC) de forma similar a amilorida, reduciendo aún más el gradiente eléctrico necesario para secretar K⁺.',
            decision:
              'Reconocer a trimetoprima como causa farmacológica clásica de hiperkalemia al combinarse con bloqueadores del SRAA, promoviendo la revisión de interacciones y monitoreo de electrolitos en grupos de riesgo.',
          },
          commonErrors: [
            [
              'Interpretar un K⁺ sérico normal durante acidosis metabólica aguda como ausencia de déficit corporal.',
              'Cómo detectarlo: la salida celular de K⁺ por exceso de H⁺ puede enmascarar una depleción intracelular real de potasio.',
            ],
            [
              'Olvidar que los antibióticos con trimetoprima afectan el transporte tubular de potasio.',
              'Cómo detectarlo: trimetoprima bloquea ENaC en el colector y puede desencadenar hiperkalemia relevante junto con IECA, ARA-II o ARM.',
            ],
            [
              'Suplementar potasio de manera rutinaria sin verificar si el paciente usa ahorradores de K⁺ o bloqueadores del SRAA.',
              'Cómo detectarlo: la suma de suplementos con IECA/ARA-II/ARM o deterioro renal puede elevar peligrosamente la potasemia.',
            ],
          ],
          practice: [
            [
              'Explica la diferencia entre balance interno y externo del potasio citando un fármaco para cada uno.',
              'Balance interno: redistribución entre compartimento extra e intracelular (p. ej., agonistas β2 o insulina meten K⁺ a la célula). Balance externo: excreción/retención renal o digestiva (p. ej., furosemida aumenta la excreción urinaria; espironolactona la disminuye).',
            ],
            [
              '¿Qué tres mecanismos explican la alcalosis metabólica asociada a diuréticos de asa y tiazidas?',
              '(1) Contracción del volumen extracelular que estimula reabsorción proximal de HCO₃⁻; (2) hiperaldosteronismo secundario que promueve secreción distal de H⁺; (3) pérdida de cloro (hipocloremia).',
            ],
            [
              '¿Por qué la hipomagnesemia dificulta corregir una hipokalemia coexistente?',
              'El magnesio intracelular frena la salida de K⁺ por canales luminales ROMK en la nefrona distal; si falta Mg²⁺, el riñón continúa perdiendo K⁺ a pesar de reponerlo.',
            ],
          ],
          unitSummary:
            'El equilibrio de potasio y pH depende tanto de la redistribución celular (insulina, β2, H⁺) como de la excreción distal controlada por aldosterona y ENaC. Reconocer combinaciones de riesgo (IECA/ARA-II + ARM/trimetoprima/AINE o diurético perdedor de K⁺ + digoxina) evita urgencias prevenibles.',
          takeaway:
            'Los electrolitos son el lenguaje de seguridad de la farmacología cardiovascular y renal: cambios pequeños en K⁺ o Mg²⁺ alteran de inmediato el riesgo arrítmico.',
          feedback:
            'Vincula cada fármaco de esta unidad con su efecto sobre ENaC, aldosterona o bomba Na⁺/K⁺-ATPasa.',
          sources: [SRC_OPENSTAX_DIURETICS, SRC_ISP_CHILE],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf602-u3-1',
        domain: 'Conocimiento',
        question: '¿Qué transportador tubular es inhibido específicamente por los diuréticos de asa (como furosemida) en la rama ascendente gruesa?',
        options: [
          'Cotransportador Na⁺/Cl⁻ (NCC)',
          'Canal epitelial de sodio (ENaC)',
          'Cotransportador Na⁺/K⁺/2Cl⁻ (NKCC2)',
          'Anhidrasa carbónica citosólica',
        ],
        correct: 2,
        explanation: 'Los diuréticos de asa inhiben NKCC2 en la rama ascendente gruesa del asa de Henle, alcanzando la mayor eficacia natriurética (20–25 %).',
      },
      {
        id: 'qf602-u3-2',
        domain: 'Interpretación',
        question: 'En comparación con los diuréticos de asa, ¿qué efecto diferencial sobre el calcio urinario ejercen las tiazidas?',
        options: [
          'Aumentan drásticamente la excreción de calcio urinario',
          'No ejercen ningún efecto sobre cationes divalentes',
          'Bloquean la absorción intestinal directa de calcio',
          'Disminuyen la excreción urinaria de calcio (favorecen su reabsorción tubular)',
        ],
        correct: 3,
        explanation: 'Al bloquear NCC y bajar Na⁺ intracelular en el TCD, las tiazidas estimulan el intercambiador basolateral Na⁺/Ca²⁺ y aumentan la reabsorción de calcio.',
      },
      {
        id: 'qf602-u3-3',
        domain: 'Cálculo',
        question: 'Según la regla educativa orientativa para acidosis inorgánica aguda (+0,4 a +0,6 mEq/L de K⁺ por cada −0,1 de pH), si pH cae de 7,40 a 7,20 con K⁺ basal de 4,5 mEq/L, ¿qué rango aproximado podría esperarse por redistribución?',
        options: ['5,3 a 5,7 mEq/L', '4,5 a 4,7 mEq/L', '3,3 a 3,7 mEq/L', '6,5 a 7,0 mEq/L'],
        correct: 0,
        explanation: 'Una caída de 0,20 unidades equivale a 2 tramos de 0,1 → incremento aproximado de 0,8 a 1,2 mEq/L → rango estimado 5,3–5,7 mEq/L.',
      },
      {
        id: 'qf602-u3-4',
        domain: 'Caso aplicado',
        question: 'Un usuario crónico de un IECA inicia un antibiótico que contiene trimetoprima y días después desarrolla hiperkalemia. ¿Cuál mecanismo explica esta interacción?',
        options: [
          'La trimetoprima estimula intensamente la liberación de aldosterona',
          'La trimetoprima bloquea canales ENaC en el túbulo colector (efecto similar a amilorida), sumándose a la menor aldosterona inducida por el IECA',
          'La trimetoprima alcaliniza la sangre y expulsa potasio del hepatocito',
          'La trimetoprima aumenta la excreción renal de sodio en el túbulo proximal',
        ],
        correct: 1,
        explanation: 'Trimetoprima inhibe ENaC en el colector reduciendo la secreción distal de K⁺, lo cual se potencia cuando el IECA disminuye la aldosterona.',
      },
      {
        id: 'qf602-u3-5',
        domain: 'Interpretación',
        question: '¿Qué alteración ácido–base y de potasio es característica de la acetazolamida (inhibidor de anhidrasa carbónica)?',
        options: [
          'Alcalosis metabólica e hiperkalemia',
          'Alcalosis respiratoria e hipernatremia',
          'Acidosis metabólica hiperclorémica e hipokalemia',
          'Equilibrio ácido–base neutro e hipercalcemia',
        ],
        correct: 2,
        explanation: 'Acetazolamida provoca pérdida renal de bicarbonato (acidosis metabólica hiperclorémica) y aumenta la llegada distal de Na⁺ con pérdida de K⁺.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 4 — Semanas 13–16: Hemostasia e integración
  // =========================================================================
  {
    unitNumber: 4,
    weeks: 'Semanas 13–16',
    title: 'Hemostasia e integración',
    summary:
      'Hemostasia primaria y secundaria, antiagregantes plaquetarios, anticoagulantes parenterales y orales, fibrinolíticos, interacciones farmacológicas, seguridad cardiovascular e integración en casos complejos.',
    chapters: [
      {
        title: 'Cap. 7: Antiagregantes, anticoagulantes y fundamentos de la hemostasia',
        lesson: {
          systemsPharmVisual: 'coagulation_cascade',
          goal: 'Diferenciar los mecanismos de antiagregantes plaquetarios, heparinas, antagonistas de vitamina K, anticoagulantes orales directos (ACOD) y fibrinolíticos, relacionando su diana en la cascada de coagulación con su monitoreo conceptual, reversión y riesgo hemorrágico.',
          opening:
            'La hemostasia mantiene la sangre fluida dentro de vasos intactos y sella rápidamente las lesiones vasculares. Intervenir farmacológicamente en este equilibrio salva vidas al prevenir infartos, accidentes cerebrovasculares y tromboembolismos, pero conlleva un riesgo inseparable: la hemorragia.',
          sections: [
            [
              '7.1 Hemostasia primaria y antiagregantes plaquetarios',
              'Ante daño endotelial se expone colágeno y factor de von Willebrand, promoviendo adhesión y activación plaquetaria (hemostasia primaria, predominante en trombos arteriales de alto flujo). El ácido acetilsalicílico (AAS) en dosis antiagregantes acetila de forma irreversible la enzima COX-1 plaquetaria, impidiendo la síntesis de tromboxano A2 (TXA2) durante los 7–10 días de vida media de la plaqueta.',
              'Los inhibidores del receptor P2Y12 de ADP (clopidogrel, prasugrel, ticagrelor) frenan la amplificación plaquetaria y la activación secundaria de la integrina GP IIb/IIIa (que enlaza fibrinógeno). Clopidogrel es un profármaco que requiere activación hepática por CYP2C19; inhibidores potentes de esta enzima (p. ej., omeprazol en interacción discutida) pueden disminuir la formación de su metabolito activo.',
            ],
            [
              '7.2 Anticoagulantes parenterales: HNF y HBPM',
              'En la hemostasia secundaria (trombos venosos y auriculares), la cascada enzimática converge en el factor Xa y la trombina (IIa) para transformar fibrinógeno en una malla estable de fibrina. Tanto la heparina no fraccionada (HNF) como las heparinas de bajo peso molecular (HBPM: enoxaparina) actúan como catalizadores de la antitrombina III.',
              'Debido a su mayor longitud molecular, la HNF inactiva en proporción similar a Xa y IIa, suele monitorearse mediante TTPa y puede neutralizarse completamente con sulfato de protamina. Las HBPM poseen cadenas más cortas que potencian preferentemente la inhibición de Xa sobre IIa, exhiben cinética más predecible y excreción predominantemente renal; su reversión con protamina es solo parcial.',
            ],
            [
              '7.3 Anticoagulantes orales: antagonistas de vitamina K vs. ACOD',
              'Los antagonistas de vitamina K (warfarina, acenocumarol) inhiben VKORC1, reduciendo la síntesis hepática funcional de los factores II, VII, IX y X (así como las proteínas anticoagulantes C y S). Por ello tienen inicio y término lentos (días), exigen control periódico mediante INR (derivado del TP) y presentan numerosas interacciones con CYP2C9, alimentos ricos en vitamina K, antibióticos y productos herbarios; además son teratógenos.',
              'Los anticoagulantes orales directos (ACOD) bloquean de manera directa y reversible el factor Xa (rivaroxabán, apixabán, edoxabán) o la trombina IIa (dabigatrán). Ofrecen inicio rápido, menos interacciones alimentarias y habitualmente no requieren INR de rutina, pero exigen evaluar cuidadosamente función renal, adherencia (la omisión deja sin cobertura rápidamente) e interacciones vía P-gp/CYP3A4. En contextos de urgencia existen estrategias de reversión específicas como idarucizumab (dabigatrán) o enfoques dirigidos para anti-Xa según disponibilidad.',
            ],
          ],
          table: {
            caption: 'Comparación integral de principales familias antitrombóticas',
            rows: [
              ['Fármaco / clase', 'Diana y mecanismo', 'Monitoreo y reversión conceptual'],
              ['AAS (dosis antiagregante)', 'COX-1 irreversible → ↓ TXA2 plaquetario', 'Sin laboratorio rutinario; efecto dura vida plaquetaria (~7–10 días).'],
              ['Inh. P2Y12 (clopidogrel, ticagrelor)', 'Bloquea receptor ADP P2Y12 plaquetario', 'Vigilancia de sangrado e interacciones (CYP2C19 en clopidogrel).'],
              ['HNF (heparina sódica)', 'AT-III → inhibe Xa y IIa por igual', 'TTPa (o anti-Xa) y plaquetas (TIH); reversión: protamina.'],
              ['HBPM (enoxaparina)', 'AT-III → inhibe Xa > IIa', 'No rutinario (anti-Xa en casos especiales); reversión parcial con protamina.'],
              ['AVK (warfarina, acenocumarol)', 'VKORC1 → ↓ factores II, VII, IX, X (vit. K)', 'INR; reversión con vit. K o concentrados según gravedad.'],
              ['ACOD (apixabán, rivaroxabán, dabigatrán)', 'Inhibición directa Xa o IIa', 'Vigilar función renal y P-gp/CYP3A4; idarucizumab para dabigatrán.'],
            ],
          },
          examples: [
            [
              'Por qué el inicio de warfarina produce primero prolongación del TP/INR antes de anticoagulación plena',
              [
                'El factor VII (vía extrínseca, evaluada por TP/INR) tiene una vida media corta (~4–6 horas).',
                'En cambio, la protrombina (factor II) tiene vida media cercana a 60–72 horas.',
                'Por eso el INR puede subir antes de alcanzar la plena inhibición antitrombótica dependiente de la caída de todos los factores, especialmente II y X.',
              ],
            ],
            [
              'Comparación de efecto al omitir una dosis entre warfarina y un ACOD',
              [
                'Warfarina tiene vida media larga y efecto dependiente de síntesis hepática de factores: omitir una dosis altera menos bruscamente la cobertura inmediata.',
                'Un ACOD tiene acción reversible y vida media mucho más corta (~5–17 h según el fármaco): omitir varias tomas deja rápidamente al paciente desprotegido frente a trombosis.',
                'Conclusión educativa: la ausencia de monitoreo INR en ACOD NO significa menor exigencia de adherencia.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Caso educativo: interacción farmacológica y dietética en usuario de anticoagulación oral',
            context:
              'Un usuario ficticio tratado crónicamente con warfarina inicia por automedicación un analgésico AINE y cambia drásticamente su dieta aumentando o suprimiendo de golpe hortalizas de hoja verde. Presenta aparición de hematomas extensos.',
            analysis:
              'Los AINE añaden lesión mucosa gástrica y antiagregación plaquetaria (elevando el riesgo de hemorragia digestiva) y pueden interferir con metabolismo/unión proteica; las oscilaciones bruscas en la ingesta de vitamina K desestabilizan el INR.',
            decision:
              'Reforzar la educación sobre evitar automedicación con AINE y suplementos herbarios no informados, mantener un consumo constante de alimentos con vitamina K (no prohibirlos abruptamente sin indicación) y derivar de inmediato para control de INR y evaluación médica ante signos de sangrado.',
          },
          commonErrors: [
            [
              'Creer que el INR sirve para vigilar adecuadamente el efecto anticoagulante de los ACOD.',
              'Cómo detectarlo: aunque algunos ACOD pueden alterar levemente el TP/TTPa de modo impredecible, no reflejan su nivel real ni se titulan con INR.',
            ],
            [
              'Indicar a usuarios de warfarina «eliminar para siempre» todas las verduras verdes.',
              'Cómo detectarlo: la recomendación educativa correcta es mantener una ingesta estable y regular de vitamina K, permitiendo ajustar la terapia de manera predecible.',
            ],
            [
              'Subestimar el riesgo de trombocitopenia inducida por heparina (TIH).',
              'Cómo detectarlo: una caída inexplicable de plaquetas días después de iniciar heparina no protege del sangrado sino que paradójicamente induce un estado protrombótico grave.',
            ],
          ],
          practice: [
            [
              '¿Qué diferencia mecanística entre HNF y HBPM explica su distinta relación anti-Xa/anti-IIa y monitoreo?',
              'La inactivación de trombina (IIa) requiere que la heparina enlace simultáneamente antitrombina y trombina (cadena larga ≥18 sacáridos). La mayoría de cadenas de HBPM son demasiado cortas para ese puente, por lo que inhiben preferentemente Xa.',
            ],
            [
              '¿Por qué el efecto antiagregante de una sola dosis de AAS dura cerca de 7 a 10 días?',
              'El AAS acetila de forma irreversible a la COX-1; como las plaquetas carecen de núcleo, no pueden sintetizar nueva enzima y la función se recupera solo al formarse plaquetas nuevas en la médula ósea.',
            ],
            [
              'Menciona dos motivos por los que dabigatrán exige especial precaución en personas con enfermedad renal crónica.',
              '(1) Su eliminación es mayoritariamente renal (acumulación y mayor riesgo de sangrado); (2) requiere ajuste o evaluación médica según depuración de creatinina estimada.',
            ],
          ],
          unitSummary:
            'El control antitrombótico combina antiagregantes (COX-1, P2Y12), anticoagulantes indirectos (HNF/HBPM vía AT-III; warfarina vía VKORC1), inhibidores directos (Xa/IIa) y fibrinolíticos (tPA). Elegir y vigilar cada clase exige integrar farmacodinámica, función renal, adherencia y reversibilidad.',
          takeaway:
            'En hemostasia, toda protección contra trombosis tiene como espejo el riesgo hemorrágico: la adherencia, la función renal y el control de interacciones son decisivos.',
          feedback:
            'Utiliza el diagrama interactivo de la cascada para ubicar visualmente qué factores se afectan con cada clase antitrombótica.',
          sources: [SRC_OPENSTAX_ANTICOAG, SRC_ISP_CHILE],
        },
      },
      {
        title: 'Cap. 8: Interacciones, seguridad cardiovascular y casos integrados',
        lesson: {
          goal: 'Integrar los conocimientos del sistema nervioso autónomo, cardiología, fisiología renal y hemostasia para identificar interacciones PK/PD de alto impacto, prevenir eventos adversos prevenibles y razonar casos clínicos educativos multisistémicos.',
          opening:
            'En la práctica real, las personas rara vez toman un solo fármaco ni padecen una única patología. Un medicamento cardiovascular, uno renal y un analgésico de venta libre pueden encadenar interacciones que pasan inadvertidas si cada asignatura se estudia en compartimentos aislados.',
          sections: [
            [
              '8.1 Matriz de interacciones de alto riesgo (PK y PD)',
              'Las interacciones farmacodinámicas suman o antagonizan efectos sobre el mismo órgano o vía: por ejemplo, combinar dos fármacos bradicardizantes (betabloqueador + verapamilo/diltiazem), sumar fármacos que prolongan QT, asociar nitratos + inhibidores de PDE-5, o superponer antiagregantes + anticoagulantes + AINE elevando el sangrado digestivo.',
              'Las interacciones farmacocinéticas alteran absorción, metabolismo o excreción: inhibidores de CYP3A4 y P-gp elevan concentraciones de varios ACOD y calcioantagonistas; inductores como rifampicina o hierba de San Juan reducen su exposición; los AINE compiten con diuréticos en la secreción tubular renal; y la función renal disminuida acumula HBPM, dabigatrán, digoxina y atenolol.',
            ],
            [
              '8.2 Seguridad del paciente y señales de alarma para farmacovigilancia',
              'Desde una perspectiva formativa y alineada con el sistema nacional de farmacovigilancia del ISP Chile, existen señales de alerta que exigen derivación o evaluación oportuna: hipotensión sintomática/síncope, bradicardia marcada o disnea nueva, edema facial o labial (angioedema por IECA), debilidad muscular progresiva o palpitaciones (discalemia/QT) y signos de hemorragia (melena, hematuria, cefalea intensa súbita o hematomas extensos).',
              'La conciliación de medicamentos —incluyendo fármacos de venta libre (especialmente AINE y descongestionantes), suplementos y productos herbarios— constituye una de las herramientas más efectivas para detectar a tiempo estas cadenas de riesgo.',
            ],
            [
              '8.3 Razonamiento integrado en cuatro pasos para casos complejos',
              'Ante un caso polimedicado, conviene aplicar un algoritmo docente ordenado: (1) mapear cada fármaco a su sistema y receptor/transportador; (2) revisar superposición de mecanismos adversos (bradicardia, K⁺, sangrado, hipotensión, QT); (3) chequear factores del huésped (edad, embarazo, asma, función renal); y (4) distinguir qué aspectos corresponden a educación preventiva y cuáles requieren derivación médica urgente, evitando siempre cambios terapéuticos individuales sin prescripción.',
            ],
          ],
          table: {
            caption: 'Interacciones multisistémicas de alta prioridad en QF-602',
            rows: [
              ['Combinación de riesgo', 'Tipo de interacción / mecanismo', 'Consecuencia potencial y acción formativa'],
              ['IECA/ARA-II + AINE + diurético', 'PD / hemodinámica glomerular + OAT', 'Lesión renal aguda (“triple whammy”); evitar automedicación con AINE.'],
              ['Warfarina o ACOD + AINE', 'PD (sangrado digestivo) ± PK', 'Hemorragia gastrointestinal mayor; revisión clínica y gastroprotección según criterio médico.'],
              ['Betabloqueador + verapamilo/diltiazem', 'PD aditiva sobre nodo SA y AV', 'Bradicardia severa, bloqueo AV o descompensación de IC-FEr.'],
              ['IECA/ARA-II + ARM / trimetoprima', 'PD aditiva sobre eje aldosterona/ENaC', 'Hiperkalemia y riesgo de arritmia; monitoreo electrolítico y renal.'],
              ['Nitrato + inhibidor de PDE-5', 'PD sinérgica vía ↑ GMPc', 'Hipotensión grave/shock; contraindicación absoluta.'],
              ['Antiarrítmico Clase III + diurético de asa', 'PD indirecta vía ↓ K⁺ / ↓ Mg²⁺', 'Prolongación de QT y torsades de pointes; vigilar electrolitos.'],
            ],
          },
          examples: [
            [
              'Auditoría integrada de un esquema ficticio con tres señales simultáneas',
              [
                'Esquema educativo: enalapril + furosemida + ibuprofeno OTC + suplemento herbario desconocido + salbutamol.',
                'Hallazgo 1: enalapril + furosemida + ibuprofeno configura el riesgo de “triple whammy” renal y pérdida de eficacia antihipertensiva.',
                'Hallazgo 2: furosemida + salbutamol en uso intensivo puede bajar aún más el K⁺ plasmático.',
                'Hallazgo 3: el suplemento herbario no declarado podría contener sustancias simpaticomiméticas o alterar presión/electrolitos; se requiere indagar su composición y derivar revisión médica.',
              ],
            ],
            [
              'Evaluación de seguridad en un caso ficticio con fibrilación auricular e hipertensión',
              [
                'Esquema educativo: apixabán + amlodipino + diclofenaco reciente + ketoconazol sistémico.',
                'Riesgo 1: ketoconazol inhibe fuertemente CYP3A4 y P-gp, pudiendo elevar de forma significativa la exposición a apixabán y amlodipino.',
                'Riesgo 2: diclofenaco suma riesgo de sangrado gastrointestinal y daño renal.',
                'Conclusión formativa: priorizar la revisión interdisciplinaria de interacciones PK/PD y vigilar signos de sangrado o hipotensión.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Caso educativo integrado: polimedicación y rol preventivo del químico farmacéutico',
            context:
              'Un escenario de simulación presenta a un usuario de 70 años con hipertensión, insuficiencia cardíaca estable y dolor articular ocasional que acude a farmacia buscando «algo rápido para el dolor» además de sus medicamentos habituales (ramipril, bisoprolol, espironolactona y rivaroxabán).',
            analysis:
              'Añadir un AINE oral de venta libre desencadenaría simultáneamente cuatro amenazas: lesión renal aguda (“triple whammy” funcional con ramipril y riesgo por menor TFG), retención de Na⁺/agua que puede descompensar la IC, mayor riesgo de hiperkalemia (ramipril + espironolactona + AINE) y elevación marcada de hemorragia digestiva al sumarse a rivaroxabán.',
            decision:
              'No recomendar AINE sistémico por automedicación; explicar claramente los riesgos con lenguaje comprensible y derivar al médico tratante para definir manejo seguro del dolor.',
          },
          commonErrors: [
            [
              'Analizar cada medicamento en forma aislada sin considerar fármacos de venta libre ni productos naturales.',
              'Cómo detectarlo: muchos eventos cardiovasculares y renales prevenibles se detonan al añadir AINE o descongestionantes OTC.',
            ],
            [
              'Olvidar que el deterioro renal transforma dosis habituales en exposiciones tóxicas.',
              'Cómo detectarlo: revisar siempre si el principio activo o sus metabolitos activos se eliminan principalmente por vía renal (dabigatrán, HBPM, digoxina, atenolol).',
            ],
            [
              'Confundir el rol formativo farmacéutico con emitir cambios individuales de dosis o suspensiones bruscas.',
              'Cómo detectarlo: en terapias cardiovasculares y antitrombóticas, suspender abruptamente betabloqueadores, clonidina o anticoagulantes conlleva riesgo grave de rebote o trombosis.',
            ],
          ],
          practice: [
            [
              'Identifica dos riesgos distintos de añadir un AINE oral a un paciente que usa simultáneamente ramipril, espironolactona y rivaroxabán.',
              '(1) Mayor riesgo de hemorragia gastrointestinal al sumar daño mucoso/antiagregación con anticoagulación oral; (2) deterioro renal agudo e hiperkalemia al reducir prostaglandinas renales sobre un doble bloqueo del eje aldosterona.',
            ],
            [
              '¿Qué diferencia conceptual separa a una interacción farmacodinámica de una farmacocinética? Da un ejemplo de QF-602 para cada una.',
              'Farmacodinámica: suma/antagonismo sobre la respuesta biológica sin cambiar necesariamente concentración plasmática (p. ej., nitrato + inhibidor PDE-5). Farmacocinética: alteración de ADME (p. ej., inhibidor de CYP3A4/P-gp elevando niveles de un ACOD).',
            ],
            [
              '¿Por qué no debe suspenderse bruscamente un betabloqueador o un agonista α2 central sin indicación médica?',
              'La exposición crónica induce regulación al alza de receptores adrenérgicos o sensibilización refleja; la retirada súbita puede precipitar hipertensión de rebote, taquicardia intensa o isquemia miocárdica.',
            ],
          ],
          unitSummary:
            'La seguridad cardiovascular e hidroelectrolítica exige integrar SNA, SRAA, hemodinámica, diuréticos y hemostasia en un análisis conjunto de interacciones PK/PD, función renal y fármacos OTC. La farmacovigilancia y la comunicación oportuna previenen daños graves.',
          takeaway:
            'El dominio real de la farmacología de sistemas no consiste en memorizar tablas sueltas, sino en anticipar cómo una nueva molécula repercute en toda la red fisiológica del paciente.',
          feedback:
            'Antes de dar por cerrado un caso integrado, recorre siempre los cuatro ejes: SNA/FC, SRAA/K⁺, función renal y sangrado/QT.',
          sources: [SRC_OPENSTAX_HTN, SRC_OPENSTAX_ANTICOAG, SRC_ISP_CHILE],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf602-u4-1',
        domain: 'Conocimiento',
        question: '¿Qué parámetro de laboratorio se utiliza clásicamente para monitorear los antagonistas de vitamina K (warfarina, acenocumarol)?',
        options: [
          'Recuento aislado de plaquetas como único índice',
          'Niveles plasmáticos de potasio y magnesio',
          'Actividad de anhidrasa carbónica eritrocitaria',
          'INR (razón internacional normalizada derivada del TP)',
        ],
        correct: 3,
        explanation: 'Los AVK afectan los factores II, VII, IX y X (vía extrínseca y común), por lo que su efecto anticoagulante se monitorea mediante INR.',
      },
      {
        id: 'qf602-u4-2',
        domain: 'Interpretación',
        question: '¿Cuál es la base mecanística de la diferencia entre la heparina no fraccionada (HNF) y las heparinas de bajo peso molecular (HBPM)?',
        options: [
          'Las HBPM poseen cadenas más cortas que inhiben preferentemente el factor Xa respecto a la trombina (IIa) vía antitrombina III',
          'Las HBPM inhiben la enzima VKORC1 en el hígado',
          'La HNF actúa bloqueando directamente los receptores P2Y12 plaquetarios',
          'Las HBPM se eliminan exclusivamente por vía biliar sin afectar la función renal',
        ],
        correct: 0,
        explanation: 'Para inhibir trombina (IIa) se requiere una cadena larga que enlace AT-III y IIa simultáneamente; las HBPM inhiben sobre todo el factor Xa.',
      },
      {
        id: 'qf602-u4-3',
        domain: 'Interpretación',
        question: '¿Por qué el efecto antiagregante de una dosis única de ácido acetilsalicílico (AAS) persiste aproximadamente 7 a 10 días?',
        options: [
          'Porque su vida media plasmática es superior a una semana',
          'Porque acetila de forma irreversible a la COX-1 en plaquetas anucleadas, impidiendo síntesis de TXA2 hasta que se renuevan las plaquetas',
          'Porque se acumula de forma irreversible en el túbulo contorneado proximal',
          'Porque bloquea el receptor AT1 vascular de modo permanente',
        ],
        correct: 1,
        explanation: 'Las plaquetas carecen de núcleo y no pueden sintetizar nueva COX-1 tras la acetilación irreversible por AAS.',
      },
      {
        id: 'qf602-u4-4',
        domain: 'Caso aplicado',
        question: 'Un usuario ficticio con ramipril, espironolactona y rivaroxabán pregunta por tomar un AINE oral de venta libre para un dolor lumbar. ¿Cuál evaluación de seguridad es más completa?',
        options: [
          'No existe ningún riesgo porque el AINE se vende sin receta médica',
          'El único riesgo posible es somnolencia leve por bloqueo M1 central',
          'Se eleva simultáneamente el riesgo de hemorragia digestiva, lesión renal aguda e hiperkalemia',
          'Se bloquea el receptor P2Y12 anulando el efecto del rivaroxabán',
        ],
        correct: 2,
        explanation: 'El AINE agrega daño mucoso/antiagregación al anticoagulante, reduce perfusión renal y favorece hiperkalemia en presencia de ramipril y espironolactona.',
      },
      {
        id: 'qf602-u4-5',
        domain: 'Conocimiento',
        question: '¿Qué fármaco está diseñado específicamente como agente de reversión del anticoagulante oral directo dabigatrán (inhibidor directo de trombina)?',
        options: [
          'Vitamina K por vía oral',
          'Sulfato de protamina en dosis estándar para HNF',
          'N-acetilcisteína intravenosa',
          'Idarucizumab (anticuerpo monoclonal específico)',
        ],
        correct: 3,
        explanation: 'Idarucizumab se une específicamente a dabigatrán para neutralizar su actividad anticoagulante en situaciones de urgencia.',
      },
    ],
  },
];

// =========================================================================
// EXAMEN SEMESTRAL INTEGRADOR (12 preguntas, distribución exacta [3,3,3,3])
// =========================================================================
export const QF602_FINAL_EXAM: EvalQuestion[] = [
  {
    id: 'qf602-f-1',
    domain: 'Conocimiento',
    question: '¿Cuál de los siguientes pares relaciona correctamente un receptor autonómico con su acoplamiento molecular predominante?',
    options: [
      'β2 → Gs (↑ AMPc, broncodilatación) y M2 → Gi/o (↓ AMPc, ↓ FC)',
      'α1 → Gi/o (↓ AMPc) y β1 → Gq/11 (↑ IP3)',
      'M3 → canal de Na⁺/K⁺ ionotrópico y NN → GPCR acoplado a Gs',
      'α2 → Gs (↑ AMPc) y M2 → Gq/11 (↑ Ca²⁺)',
    ],
    correct: 0,
    explanation: 'β2 señaliza vía Gs produciendo relajación bronquial; M2 señaliza vía Gi/o y canales GIRK hiperpolarizando los nodos SA/AV.',
  },
  {
    id: 'qf602-f-2',
    domain: 'Interpretación',
    question: 'Un antagonista competitivo reversible se añade a un agonista completo en concentración [I]/Ki = 9. ¿Cómo cambia la curva concentración–respuesta simulada?',
    options: [
      'El Emax cae a 10 % y la EC50 no varía',
      'La EC50 aparente se multiplica por 10 (desplazamiento a la derecha) sin reducir el Emax',
      'La EC50 aparente se divide por 10 (desplazamiento a la izquierda)',
      'La curva se vuelve lineal e independiente de la concentración',
    ],
    correct: 1,
    explanation: 'EC50 aparente = EC50 × (1 + [I]/Ki) = EC50 × 10, preservando el Emax cuando hay agonista suficiente.',
  },
  {
    id: 'qf602-f-3',
    domain: 'Caso aplicado',
    question: '¿Por qué los betabloqueadores no eliminan la sudoración como signo de hipoglucemia aunque sí pueden enmascarar las palpitaciones y el temblor?',
    options: [
      'Porque el sudor es inducido exclusivamente por receptores α1 vasculares',
      'Porque la glucosa estimula directamente el músculo liso glandular',
      'Porque las glándulas sudoríparas ecrinas responden a fibras simpáticas colinérgicas (receptores M3), no β-adrenérgicos',
      'Porque los betabloqueadores cruzan la barrera hematoencefálica y activan M1',
    ],
    correct: 2,
    explanation: 'Las glándulas sudoríparas ecrinas constituyen una excepción autonómica clásica: reciben inervación simpática mediada por acetilcolina en receptores M3.',
  },
  {
    id: 'qf602-f-4',
    domain: 'Conocimiento',
    question: '¿Qué diferencia principal explica la mayor incidencia de tos seca y angioedema con IECA en comparación con ARA-II?',
    options: [
      'Los ARA-II estimulan la degradación de óxido nítrico endotelial',
      'Los IECA bloquean selectivamente el receptor β2 bronquial',
      'Los ARA-II inhiben directamente la renina plasmática',
      'Los IECA inhiben la degradación de bradicinina catalizada por la ECA',
    ],
    correct: 3,
    explanation: 'Al inhibir la ECA, los IECA impiden inactivar la bradicinina; los ARA-II bloquean AT1 sin interferir con esa enzima.',
  },
  {
    id: 'qf602-f-5',
    domain: 'Interpretación',
    question: 'En hipertensión y cardiopatía, ¿en qué se diferencian hemodinámicamente amlodipino (DHP) y verapamilo (no DHP)?',
    options: [
      'Amlodipino es predominantemente vasodilatador arteriolar (posible edema maleolar); verapamilo deprime también la conducción en nodos SA/AV',
      'Ambos son igualmente depresores del nodo AV y se prefieren en IC-FEr',
      'Verapamilo produce vasoconstricción periférica severa mientras amlodipino causa bradicardia extrema',
      'Ninguno actúa sobre canales de calcio tipo L',
    ],
    correct: 0,
    explanation: 'Los DHP tienen selectividad vascular relativa y los no DHP ejercen además un marcado efecto cronotrópico/dromotrópico negativo cardíaco.',
  },
  {
    id: 'qf602-f-6',
    domain: 'Caso aplicado',
    question: 'Un estudiante analiza el uso conjunto de un nitrato orgánico con un inhibidor de PDE-5. ¿Qué riesgo farmacodinámico se produce?',
    options: [
      'Hiperkalemia por bloqueo del túbulo colector',
      'Hipotensión grave por acumulación sinérgica de GMPc y vasodilatación extrema',
      'Crisis hipertensiva de rebote por liberación de noradrenalina',
      'Trombosis arterial por activación de TXA2',
    ],
    correct: 1,
    explanation: 'El nitrato incrementa la producción de GMPc y el inhibidor de PDE-5 bloquea su degradación, provocando colapso vasodilatador.',
  },
  {
    id: 'qf602-f-7',
    domain: 'Cálculo',
    question: 'En un modelo hemodinámico simplificado, FC = 70 lpm, VS = 65 mL y RVP = 20 mmHg·min/L. ¿Cuál es aproximadamente la PAM estimada (PAM = GC × RVP)?',
    options: ['65 mmHg', '78 mmHg', '91 mmHg', '118 mmHg'],
    correct: 2,
    explanation: 'GC = 70 × 65 / 1000 = 4,55 L/min. PAM = 4,55 × 20 = 91 mmHg.',
  },
  {
    id: 'qf602-f-8',
    domain: 'Conocimiento',
    question: '¿Qué pareja de diurético y efecto electrolítico es farmacológicamente correcta?',
    options: [
      'Espironolactona → hipokalemia severa y alcalosis metabólica',
      'Furosemida → retención de calcio e hiperkalemia',
      'Acetazolamida → alcalosis metabólica por retención de bicarbonato',
      'Hidroclorotiazida → hipokalemia, riesgo de hiponatremia y disminución de excreción urinaria de calcio',
    ],
    correct: 3,
    explanation: 'Las tiazidas inhiben NCC en el TCD, reduciendo la excreción de calcio y favoreciendo pérdidas de K⁺ y sodio.',
  },
  {
    id: 'qf602-f-9',
    domain: 'Interpretación',
    question: '¿Por qué los AINE pueden disminuir la respuesta de los diuréticos de asa y precipitar daño renal cuando se combinan con un IECA?',
    options: [
      'Compiten por la secreción tubular proximal (OAT) y bloquean prostaglandinas vasodilatadoras de la arteriola aferente',
      'Inducen degradación rápida del IECA en la luz gástrica',
      'Aumentan la secreción de aldosterona mediante receptores M3',
      'Bloquean la síntesis hepática de angiotensinógeno',
    ],
    correct: 0,
    explanation: 'Al inhibir prostaglandinas renales y competir en OAT, los AINE restan eficacia natriurética y, junto con vasodilatación eferente (IECA), desploman la filtración glomerular.',
  },
  {
    id: 'qf602-f-10',
    domain: 'Caso aplicado',
    question: '¿Qué condición combinada incrementa especialmente el riesgo de arritmia torsades de pointes en un usuario de antiarrítmico Clase III?',
    options: [
      'Hipernatremia leve junto con betabloqueador cardioselectivo',
      'Hipokalemia e hipomagnesemia coexistentes',
      'Uso crónico de ácido acetilsalicílico en dosis bajas',
      'Consumo constante de hortalizas de hoja verde',
    ],
    correct: 1,
    explanation: 'La depleción de K⁺ y Mg²⁺ prolonga aún más la repolarización ventricular ya retrasada por el bloqueo de canales de K⁺ (Clase III).',
  },
  {
    id: 'qf602-f-11',
    domain: 'Interpretación',
    question: 'Respecto a la seguridad de los anticoagulantes orales directos (ACOD) frente a warfarina, ¿cuál afirmación es correcta?',
    options: [
      'Los ACOD deben ajustarse periódicamente con INR igual que warfarina',
      'Omitir varias dosis de un ACOD no afecta la protección porque su efecto dura semanas',
      'No requieren INR rutinario, pero exigen evaluar función renal, interacciones (P-gp/CYP3A4) y estricta adherencia',
      'La warfarina carece de interacciones con otros fármacos o alimentos',
    ],
    correct: 2,
    explanation: 'Los ACOD tienen vidas medias cortas y excreción renal variable; prescindir del INR no reduce la necesidad de vigilancia renal, adherencia e interacciones.',
  },
  {
    id: 'qf602-f-12',
    domain: 'Conocimiento',
    question: '¿Qué afirmación refleja adecuadamente el enfoque de seguridad educativa en terapia antitrombótica?',
    options: [
      'Si un paciente usa warfarina, debe eliminar para siempre todas las verduras verdes de su alimentación',
      'La combinación de anticoagulante oral más AINE OTC es inocua si solo se usa por dolor muscular',
      'Los antiagregantes no aumentan el riesgo de hemorragia digestiva porque no inhiben factores de coagulación',
      'Mantener estabilidad dietética en vitamina K, evitar automedicación con AINE y vigilar signos de sangrado son medidas clave de seguridad',
    ],
    correct: 3,
    explanation: 'La constancia en vitamina K evita fluctuaciones de INR, los AINE multiplican el sangrado digestivo y la detección temprana de alarmas previene complicaciones graves.',
  },
];

export const QF602_ALL_LESSONS: Lesson[] = QF602_UNITS.flatMap(u =>
  u.chapters.map(c => c.lesson),
);
