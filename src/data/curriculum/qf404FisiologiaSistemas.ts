import type { Lesson } from './lessons';
import type { EvalQuestion } from './unitSemesterAssessments';
import type { UniversityUnit } from './quimicaFarmaciaTrack';

const SRC_OPENSTAX_AP = [
  'OpenStax — Anatomy and Physiology 2e (Rice University)',
  'https://openstax.org/books/anatomy-and-physiology-2e/pages/preface',
] as [string, string];

const SRC_STATPEARLS_CV = [
  'NCBI StatPearls — Physiology, Cardiovascular (NBK493197)',
  'https://www.ncbi.nlm.nih.gov/books/NBK493197/',
] as [string, string];

const SRC_STATPEARLS_RENAL = [
  'NCBI StatPearls — Physiology, Renal (NBK538339)',
  'https://www.ncbi.nlm.nih.gov/books/NBK538339/',
] as [string, string];

const SRC_STATPEARLS_RAAS = [
  'NCBI StatPearls — Physiology, Renin Angiotensin System (NBK470410)',
  'https://www.ncbi.nlm.nih.gov/books/NBK470410/',
] as [string, string];

const SRC_UCHILE_QF = [
  'Universidad de Chile — Carrera de Química y Farmacia (malla y perfil)',
  'https://quimica.uchile.cl/carreras/4977/quimica-y-farmacia',
] as [string, string];

// ---------------------------------------------------------------------------
// UNIDAD 1 — Semanas 1–4: Fisiología cardiovascular y respiratoria
// ---------------------------------------------------------------------------

const U1_C1: Lesson = {
  systemsPhysioVisual: 'cardiac_output_hemodynamics',
  goal:
    'Integrar la conducción eléctrica cardíaca, las fases del ciclo cardíaco y los determinantes del gasto cardíaco (GC = FC × VS) y de la presión arterial media (PAM) con la regulación autonómica y barorrefleja.',
  opening:
    'En QF-304 estudiaste cómo los potenciales de acción y el acoplamiento excitación-contracción activan un cardiomiocito aislado. En QF-404 damos el salto al órgano completo: millones de células acopladas mediante uniones comunicantes (discos intercalares) funcionan como una bomba sincitial capaz de generar presión, expulsar sangre a través de un árbol vascular elástico y resistivo, y sostener la perfusión de órganos vitales segundo a segundo.',
  sections: [
    [
      '1. Conducción eléctrica cardíaca y fases mecánicas del ciclo',
      'El automatismo cardíaco nace en el nodo sinoauricular (SA), cuya despolarización diastólica espontánea (corriente funny I_f, cierre paulatino de K⁺ y entrada de Ca²⁺ tipo T y L) fija la frecuencia intrínseca (~60–100 lpm en reposo). El impulso se propaga por las aurículas hacia el nodo auriculoventricular (AV), donde sufre un retraso fisiológico (~0,1 s) indispensable para que las aurículas completen el llenado ventricular antes del inicio de la sístole ventricular.',
      'Desde el nodo AV la señal desciende por el haz de His, sus ramas derecha e izquierda y la red de Purkinje, activando el miocardio ventricular desde el ápice hacia la base para lograr una eyección eficiente. En el ciclo cardíaco se distinguen cinco fases: (a) llenado ventricular pasivo y sístole auricular (válvulas AV abiertas, semilunares cerradas); (b) contracción isovolumétrica (presión ventricular supera a la auricular y cierra las AV generando el primer ruido S₁, volumen constante igual al volumen telediastólico VFD); (c) eyección ventricular (presión supera a la aórtica/pulmonar y abre semilunares); (d) relajación isovolumétrica (cierre semilunar genera S₂, volumen constante igual al volumen telesistólico VFS); y (e) retorno al llenado cuando la presión ventricular cae por debajo de la auricular.',
    ],
    [
      '2. Gasto cardíaco, volumen sistólico y fracción de eyección',
      'El gasto cardíaco (GC, en L/min) representa el volumen de sangre expulsado por cada ventrículo en un minuto: GC = FC × VS / 1000 (con FC en lpm y VS en mL). A su vez, el volumen sistólico es la diferencia entre el volumen telediastólico y el telesistólico: VS = VFD − VFS. La fracción de eyección (FE = [VS / VFD] × 100 %) mide la proporción de sangre expulsada en cada latido; en un adulto sano en reposo suele oscilar entre 55 % y 70 %. ',
      'El VS responde a tres determinantes integrados: precarga (estiramiento inicial de las fibras miocárdicas proporcional al VFD; ley de Frank-Starling), contractilidad o inotropismo (fuerza intrínseca independiente de la precarga, modulada por Ca²⁺ intracelular y estimulación β₁-adrenérgica) y poscarga (resistencia o estrés parietal contra el cual eyecta el ventrículo, vinculada a la presión arterial y la resistencia vascular sistémica).',
    ],
    [
      '3. Hemodinámica: flujo, presión arterial y ley de Poiseuille',
      'De forma análoga a la ley de Ohm en electricidad y retomando la dinámica de fluidos de QF-203, el flujo sanguíneo sistémico (Q = GC) obedece a Q = ΔP / R, donde ΔP es la diferencia entre la presión arterial media (PAM) y la presión venosa central (PVC). Como la PVC suele ser muy baja (0–5 mmHg), se aproxima PAM ≈ GC × RVS, con RVS en unidades de resistencia periférica (URP = mmHg·min/L; valor referencial ~15–20 URP). Otra aproximación habitual a partir de presiones sistólica (PAS) y diastólica (PAD) en reposo es PAM ≈ PAD + (PAS − PAD)/3, reflejando que la diástole ocupa cerca de dos tercios del ciclo.',
      'La resistencia vascular está dominada por las arteriolas, cuyo diámetro varía activamente por el músculo liso vascular. Según la ley de Poiseuille (R = 8ηL / πr⁴, válida para flujo laminar, estacionario y fluido newtoniano en tubo rígido), la resistencia es inversamente proporcional a la cuarta potencia del radio. Así, una pequeña vasoconstricción arteriolar eleva drásticamente la RVS y la poscarga, mientras que la sangre no newtoniana y el flujo pulsátil imponen límites al modelo que explican por qué debe usarse como guía conceptual.',
    ],
    [
      '4. Regulación autonómica y reflejo barorreceptor arterial',
      'La regulación a corto plazo (segundos a minutos) depende de los barorreceptores de alta presión localizados en el seno carotídeo (vía par craneal IX) y el cayado aórtico (vía par X), que proyectan hacia el núcleo del tracto solitario (NTS) en el bulbo raquídeo. Cuando la PAM cae (por ejemplo, al ponerse de pie o ante pérdida de volumen), disminuye la frecuencia de descarga de los barorreceptores; el bulbo reduce el tono vagal parasimpático (M₂ sobre nodo SA) e incrementa la salida simpática (β₁ en corazón, α₁ en arteriolas y venas).',
      'El resultado coordinado es aumento de FC (cronotropismo positivo), incremento de contractilidad (inotropismo), venoconstricción (sostiene el retorno venoso y la precarga) y vasoconstricción arteriolar (eleva RVS), restaurando la PAM. Por el contrario, una elevación aguda de la PA potencia la descarga barorrefleja, activa el freno vagal y atenúa el tono simpático. A largo plazo (horas a días), el control recae en la regulación del volumen plasmático mediada por el riñón y el sistema renina-angiotensina-aldosterona (Unidad 2).',
    ],
  ],
  table: {
    caption: 'Comparación de los determinantes integrados de la función cardiovascular',
    rows: [
      ['Variable', 'Ecuación o origen principal', 'Efecto fisiológico si aumenta'],
      ['Frecuencia cardíaca (FC)', 'Automatismo SA modulado por vago (M₂) y simpático (β₁)', 'Eleva GC hasta cierto límite; si es excesiva acorta la diástole y reduce el llenado ventricular.'],
      ['Precarga (VFD)', 'Retorno venoso, distensibilidad ventricular y sístole auricular', 'Aumenta VS vía mecanismo de Frank-Starling dentro del rango fisiológico de longitud sarcomérica.'],
      ['Contractilidad (inotropismo)', 'Disponibilidad intracelular de Ca²⁺ y señalización β₁/PKA', 'Aumenta VS y FE sin necesidad de incrementar VFD; reduce VFS.'],
      ['Poscarga (RVS / estrés parietal)', 'Resistencia arteriolar (∝ 1/r⁴), presión aórtica y ley de Laplace', 'Dificulta la eyección, tiende a elevar VFS y aumentar el consumo miocárdico de O₂.'],
      ['Presión arterial media (PAM)', 'PAM ≈ GC × RVS (aprox. PAD + PP/3)', 'Sostiene la presión de perfusión tisular; si supera el rango óptimo aumenta el trabajo cardíaco.'],
    ],
  },
  examples: [
    [
      'Cálculo de VS, FE, GC y PAM en reposo y durante ejercicio aeróbico moderado',
      [
        'Caso basal: FC = 72 lpm, VFD = 120 mL, VFS = 50 mL, RVS = 18 URP. Primero calculamos el volumen sistólico: VS = 120 − 50 = 70 mL.',
        'Fracción de eyección: FE = (70 / 120) × 100 % = 58,3 % (dentro del rango referencial 55–70 %).',
        'Gasto cardíaco: GC = (72 × 70) / 1000 = 5,04 L/min. Asumiendo PVC ≈ 0 mmHg, PAM ≈ 5,04 × 18 = 90,7 mmHg.',
        'Ejercicio aeróbico moderado (activación simpática + vasodilatación metabólica muscular): FC = 120 lpm, VFD = 135 mL, VFS = 50 mL, RVS = 11 URP.',
        'Nuevo VS = 135 − 50 = 85 mL; FE = (85 / 135) × 100 % = 63,0 %; GC = (120 × 85) / 1000 = 10,20 L/min; PAM ≈ 10,20 × 11 = 112,2 mmHg. Interpretación: el GC se duplica mientras la vasodilatación periférica evita una elevación desproporcionada de la PAM.',
      ],
    ],
    [
      'Sensibilidad de la resistencia arteriolar al radio (ley de Poiseuille)',
      [
        'Partimos de una arteriola de radio r₀ con resistencia R₀ = 8ηL / (πr₀⁴). Suponemos que η y L permanecen constantes.',
        'Caso A (vasoconstricción leve, r₁ = 0,80 r₀): R₁ / R₀ = 1 / (0,80)⁴ = 1 / 0,4096 = 2,44. Una reducción de solo 20 % en el radio más que duplica la resistencia.',
        'Caso B (vasoconstricción intensa, r₂ = 0,50 r₀): R₂ / R₀ = 1 / (0,50)⁴ = 1 / 0,0625 = 16,0. Reducir el radio a la mitad multiplica la resistencia por dieciséis.',
        'Conclusión hemodinámica: la regulación del diámetro arteriolar por receptores α₁-adrenérgicos, óxido nítrico o endotelina es el mecanismo más potente para redirigir el flujo local y ajustar la RVS.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: hipotensión postural simulada y lectura de la respuesta barorrefleja',
    context:
      'En un taller universitario se analiza el registro fisiológico ficticio de un adulto joven en reposo (FC = 72 lpm, VFD = 120 mL, VFS = 50 mL, RVS = 18 URP) frente a un escenario simulado de deshidratación leve con hipotensión postural (FC = 98 lpm, VFD = 95 mL, VFS = 45 mL, RVS = 13 URP por vasodilatación periférica ficticia).',
    analysis:
      'En el escenario simulado el VS cae a 95 − 45 = 50 mL (FE = 52,6 %) por menor precarga. Aunque el barorreflejo eleva la FC a 98 lpm, el GC queda en (98 × 50) / 1000 = 4,90 L/min. Con RVS = 13 URP, la PAM estimada desciende a 4,90 × 13 = 63,7 mmHg, por debajo del umbral referencial de autorregulación (~65–70 mmHg). Este ejemplo muestra cómo una taquicardia refleja no siempre basta si la precarga o el tono arteriolar están comprometidos.',
    decision:
      'A nivel formativo, el estudiante de Química y Farmacia debe integrar FC, precarga y RVS antes de atribuir una variación de PAM a un solo mecanismo. Este análisis es estrictamente académico y no representa recomendación diagnóstica ni indicación terapéutica individual.',
  },
  commonErrors: [
    [
      'Confundir gasto cardíaco (GC) con presión arterial media (PAM)',
      'Si un modelo aumenta la FC y la RVS cae simultáneamente (como en vasodilatación sistémica), el GC puede mantenerse o subir mientras la PAM desciende. Revisa siempre el producto GC × RVS.',
    ],
    [
      'Suponer que la contracción isovolumétrica expulsa sangre hacia la aorta',
      'En esta fase ambas válvulas (AV y semilunares) están cerradas: la presión sube con rapidez, pero el volumen ventricular permanece constante igual al VFD hasta que se abren las semilunares.',
    ],
    [
      'Aplicar la ley de Poiseuille de manera lineal al cambio de radio',
      'Error frecuente es decir que reducir el radio un 20 % sube la resistencia un 20 %. El exponente cuarto (1/r⁴) produce un salto de 2,44 veces (aumento de 144 %), no de 20 %.',
    ],
  ],
  practice: [
    [
      'Un paciente ficticio en estudio académico registra VFD = 130 mL, VFS = 52 mL y FC = 75 lpm. Calcula VS, FE y GC.',
      'VS = 130 − 52 = 78 mL. FE = (78 / 130) × 100 % = 60,0 %. GC = (75 × 78) / 1000 = 5,85 L/min.',
    ],
    [
      'En reposo, una persona simulada tiene presión arterial 120/75 mmHg. Estima la PAM con la regla del tercio y explica por qué se pondera más la PAD.',
      'PAM ≈ 75 + (120 − 75)/3 = 75 + 15 = 90 mmHg. Se pondera más la PAD (~2/3 del peso) porque a frecuencias cardíacas normales la diástole dura aproximadamente el doble que la sístole.',
    ],
    [
      '¿Qué ocurre con la descarga del nervio glosofaríngeo (seno carotídeo) y el tono simpático inmediatamente después de una caída brusca de la PAM?',
      'La menor distensión de la pared arterial reduce la frecuencia de descarga aferente de los barorreceptores hacia el NTS; esto desinhibe el centro vasomotor simpático (sube tono α₁ y β₁) y atenúa el tono parasimpático vagal, elevando FC, contractilidad y RVS.',
    ],
  ],
  unitSummary:
    'La bomba cardíaca transforma la excitación secuencial SA → AV → His-Purkinje en presión y flujo pulsátil. El gasto cardíaco (GC = FC × VS) y la resistencia arteriolar (∝ 1/r⁴) fijan la PAM, sostenida segundo a segundo por el arco barorreflejo autonómico y modulada por precarga, contractilidad y poscarga.',
  takeaway:
    'Analiza siempre la hemodinámica como un sistema acoplado: PAM ≈ GC × RVS, donde pequeños cambios del radio arteriolar o del volumen de llenado modifican drásticamente la perfusión.',
  feedback:
    'Si puedes explicar la secuencia válvula por válvula del ciclo cardíaco y predecir la respuesta barorrefleja ante un cambio de PAM, estás listo para integrar la mecánica ventilatoria.',
  sources: [SRC_STATPEARLS_CV, SRC_OPENSTAX_AP, SRC_UCHILE_QF],
};

const U1_C2: Lesson = {
  systemsPhysioVisual: 'pulmonary_ventilation_vq',
  goal:
    'Cuantificar la ventilación pulmonar total y alveolar, interpretar la ecuación del gas alveolar, el transporte sanguíneo de O₂ y CO₂, y la relación ventilación-perfusión (V/Q) en la integración cardiorrespiratoria.',
  opening:
    'El sistema cardiovascular carecería de utilidad metabólica si no intercambiara gases con el ambiente. En QF-203 revisaste la ley de los gases ideales, presiones parciales y difusión; ahora integramos esos principios físicos en la arquitectura broncoalveolar y capilar pulmonar para comprender cómo el O₂ alcanza los tejidos y cómo el CO₂ se elimina de forma coordinada con el gasto cardíaco.',
  sections: [
    [
      '1. Mecánica ventilatoria y ventilación alveolar efectiva',
      'La inspiración en reposo es un proceso activo impulsado principalmente por la contracción del diafragma y los intercostales externos, que expande el volumen torácico, hace más negativa la presión intrapleural y genera una presión alveolar subatmosférica (ley de Boyle, P·V = constante). La espiración tranquila es pasiva y depende del retroceso elástico del parénquima pulmonar y de la tensión superficial alveolar, atenuada por el surfactante pulmonar secretado por los neumocitos tipo II.',
      'No todo el aire que entra llega a intercambiar gases. Se distingue la ventilación minuto total V_E = FR × V_T (donde FR es la frecuencia respiratoria y V_T el volumen corriente) de la ventilación alveolar efectiva V_A = FR × (V_T − V_D), siendo V_D el espacio muerto anatómico (~150 mL en un adulto de talla media, correspondiente a las vías de conducción). La respiración rápida y superficial penaliza severamente la eficiencia ventilatoria porque una fracción creciente de cada inspiración permanece en V_D.',
    ],
    [
      '2. Ecuación del gas alveolar e intercambio gaseoso por difusión',
      'Al atravesar las vías aéreas superiores el aire inspirado se calienta a 37 °C y se satura con vapor de agua (P_H₂O ≈ 47 mmHg). En la interfaz alvéolo-capilar, la presión parcial alveolar de oxígeno se estima mediante la ecuación simplificada del gas alveolar: P_AO₂ = F_iO₂ · (P_atm − P_H₂O) − (P_aCO₂ / R), válida a nivel estacionario, donde F_iO₂ ≈ 0,21 en aire ambiente, P_atm ≈ 760 mmHg a nivel del mar y R ≈ 0,8 es el cociente respiratorio (CO₂ producido / O₂ consumido).',
      'El intercambio a través de la membrana alveolocapilar (~0,5 μm) sigue la ley de Fick revisada en QF-403: el flujo difusivo aumenta con el área superficial y el gradiente de presión parcial, y disminuye con el espesor de la barrera. Debido a que el CO₂ es unas 20 veces más soluble que el O₂ en fase acuosa, difunde con gran facilidad; por ello, las elevaciones crónicas de P_aCO₂ suelen reflejar hipoventilación alveolar antes que un bloqueo puro de difusión.',
    ],
    [
      '3. Transporte de O₂ y CO₂ y efecto Bohr',
      'La mayor parte del oxígeno arterial (>98 %) viaja unido de forma cooperativa y sigmoidal a la hemoglobina (Hb), mientras una fracción menor se disuelve en el plasma (0,003 · P_aO₂ mL O₂/dL). El contenido arterial total se expresa como C_aO₂ ≈ (1,34 × Hb × S_aO₂) + (0,003 × P_aO₂), en mL O₂/dL (Hb en g/dL, S_aO₂ como fracción 0–1). La meseta superior de la curva de disociación protege la saturación arterial frente a caídas moderadas de P_aO₂, mientras que la pendiente intermedia facilita la descarga en tejidos metabólicamente activos.',
      'El descenso de pH, el aumento de P_CO₂, de temperatura o de 2,3-BPG desplazan la curva hacia la derecha (efecto Bohr), reduciendo la afinidad de la Hb y favoreciendo la cesión periférica de O₂. El CO₂ se transporta principalmente como ion bicarbonato HCO₃⁻ (~70 %) gracias a la anhidrasa carbónica eritrocitaria (CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻), unido a hemoglobina como carbaminohemoglobina (~23 %) y disuelto (~7 %).',
    ],
    [
      '4. Relación ventilación-perfusión (V/Q) e integración cardiorrespiratoria',
      'La eficiencia global exige que el aire que ventila cada unidad alveolar se empareje con sangre capilar pulmonar: la relación global media V/Q ronda 0,8 (≈ 4 L/min de ventilación alveolar / 5 L/min de gasto cardíaco). En bipedestación existen gradientes gravitacionales: en los vértices pulmonares V/Q es mayor que 1 (ventilación relativa superior a la perfusión), mientras que en las bases es menor que 1.',
      'En zonas con V/Q = 0 (cortocircuito o shunt: alvéolo perfundido pero no ventilado) la sangre venosa mezcla sin oxigenarse y responde mal solo a aumentar F_iO₂. En cambio, en zonas con V/Q → ∞ (espacio muerto alveolar: alvéolo ventilado sin perfusión) no ocurre intercambio útil. Ante hipoxia alveolar local, las arteriolas pulmonares responden con vasoconstricción hipóxica —opuesta a la vasodilatación sistémica— para desviar el flujo hacia unidades mejor ventiladas. La coordinación con los quimiorreceptores centrales (pH del LCR/P_aCO₂) y periféricos (cuerpo carotídeo y aórtico) acopla continuamente respiración y circulación.',
    ],
  ],
  table: {
    caption: 'Comparación de alteraciones conceptuales de la ventilación y la relación V/Q',
    rows: [
      ['Patrón conceptual', 'Característica V/Q o ventilatoria', 'Efecto esperado sobre gases arteriales'],
      ['Equilibrio basal normal', 'V_A ≈ 4,9 L/min; Q ≈ 5,0 L/min (V/Q global ~0,8–1,0)', 'P_AO₂ ≈ 100 mmHg, P_aCO₂ ≈ 40 mmHg, gradiente A–a estrecho.'],
      ['Hipoventilación global', 'Caída de V_A respecto de la producción metabólica de CO₂', '↑ P_aCO₂ y ↓ P_AO₂ según la ecuación del gas alveolar; corrige con O₂ suplementario o mayor V_A.'],
      ['Cortocircuito (shunt)', 'Unidades con V/Q = 0 (perfusión sin ventilación)', 'Hipoxemia marcada con gradiente A–a elevado y respuesta limitada al O₂ solo.'],
      ['Espacio muerto alveolar', 'Unidades con V/Q muy alto o ∞ (ventilación sin perfusión)', 'Aumenta el trabajo ventilatorio y exige mayor V_E para eliminar CO₂.'],
      ['Respiración rápida superficial', 'V_E constante, pero alta fracción perdida en V_D', 'Disminuye drásticamente V_A y la eficiencia porcentual del ciclo respiratorio.'],
    ],
  },
  examples: [
    [
      'Misma ventilación minuto (V_E = 7,0 L/min), distinta ventilación alveolar',
      [
        'Supongamos V_D = 150 mL. Comparamos tres patrones con V_E idéntica = 7,00 L/min.',
        'Patrón basal (FR = 14 /min, V_T = 500 mL): V_E = 14 × 0,5 = 7,00 L/min; V_A = 14 × (500 − 150) / 1000 = 4,90 L/min (eficiencia = 70,0 %).',
        'Patrón rápido superficial (FR = 28 /min, V_T = 250 mL): V_E = 28 × 0,25 = 7,00 L/min; V_A = 28 × (250 − 150) / 1000 = 2,80 L/min (eficiencia = 40,0 %).',
        'Patrón profundo lento (FR = 10 /min, V_T = 700 mL): V_E = 10 × 0,70 = 7,00 L/min; V_A = 10 × (700 − 150) / 1000 = 5,50 L/min (eficiencia = 78,6 %).',
        'Interpretación: duplicar la frecuencia reduciendo a la mitad el volumen corriente desploma el intercambio alveolar efectivo de 4,90 a 2,80 L/min aunque el medidor de volumen total parezca normal.',
      ],
    ],
    [
      'Cálculo de P_AO₂ y contenido arterial de oxígeno (C_aO₂) con anemia simulada',
      [
        'En aire ambiente a nivel del mar (F_iO₂ = 0,21, P_atm = 760 mmHg, P_H₂O = 47 mmHg, R = 0,8): P_AO₂ basal = 0,21 × (760 − 47) − 40 / 0,8 = 149,7 − 50,0 = 99,7 mmHg.',
        'Si ocurre hipoventilación aguda con P_aCO₂ = 60 mmHg en aire ambiente: P_AO₂ = 149,7 − 60 / 0,8 = 149,7 − 75,0 = 74,7 mmHg (caída de 25 mmHg solo por retención de CO₂).',
        'Ahora comparamos el transporte sanguíneo con P_aO₂ = 95 mmHg y S_aO₂ = 0,98: con Hb = 14 g/dL, C_aO₂ = (1,34 × 14 × 0,98) + (0,003 × 95) = 18,38 + 0,29 = 18,67 mL O₂/dL.',
        'Con anemia simulada (Hb = 9 g/dL) y los mismos valores de P_aO₂ y S_aO₂: C_aO₂ = (1,34 × 9 × 0,98) + 0,29 = 11,81 + 0,29 = 12,10 mL O₂/dL. Aunque la saturación del oxímetro sea 98 %, la entrega real de O₂ cae un 35 % si no sube el GC.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: evaluación de un modelo de depresión del centro respiratorio',
    context:
      'En un seminario de fisiología integrada se simula el efecto conceptual de una reducción del impulso ventilatorio bulbar: la frecuencia cae a FR = 8 /min con V_T = 450 mL (V_D = 150 mL), mientras la P_aCO₂ asciende de 40 a 60 mmHg en aire ambiente.',
    analysis:
      'El cálculo arroja V_E = 8 × 0,45 = 3,60 L/min y V_A = 8 × (450 − 150)/1000 = 2,40 L/min (eficiencia 66,7 %, menos de la mitad del basal). Con la ecuación del gas alveolar, la P_AO₂ desciende de 99,7 a 74,7 mmHg. Además, el incremento de P_aCO₂ desplaza el equilibrio del bicarbonato hacia la generación de H⁺ (acidosis respiratoria conceptual) y mueve la curva de Hb a la derecha.',
    decision:
      'La lección clave para formación farmacéutica es reconocer que la hipercapnia y la hipoxemia por hipoventilación se acoplan estrechamente: la saturación periférica aislada no reemplaza el análisis de la ventilación alveolar ni del equilibrio ácido-base. Contenido estrictamente educativo.',
  },
  commonErrors: [
    [
      'Suponer que una S_aO₂ de 98 % garantiza un aporte tisular normal de O₂',
      'La saturación refleja solo la fracción ocupada de la hemoglobina disponible. En anemia o bajo gasto cardíaco, el C_aO₂ y la entrega sistémica (DO₂ = GC × C_aO₂ × 10) caen drásticamente pese a una S_aO₂ elevada.',
    ],
    [
      'Olvidar restar la presión de vapor de agua (47 mmHg) en la ecuación del gas alveolar',
      'Si usas 0,21 × 760 = 159,6 mmHg en lugar de 0,21 × (760 − 47) = 149,7 mmHg, sobreestimas sistemáticamente la P_AO₂ en ~10 mmHg.',
    ],
    [
      'Equiparar la vasoconstricción hipóxica pulmonar con la respuesta vascular sistémica',
      'En los tejidos periféricos la hipoxia induce vasodilatación para atraer flujo; en el pulmón induce vasoconstricción para redirigir sangre lejos de alvéolos mal ventilados y proteger la relación V/Q.',
    ],
  ],
  practice: [
    [
      'Calcula V_E, V_A y la eficiencia alveolar si FR = 20 /min, V_T = 350 mL y V_D = 150 mL.',
      'V_E = 20 × 0,35 = 7,00 L/min. V_A = 20 × (350 − 150)/1000 = 4,00 L/min. Eficiencia = (4,00 / 7,00) × 100 % = 57,1 %.',
    ],
    [
      'Con aire ambiente (F_iO₂ = 0,21, P_atm = 760 mmHg, P_H₂O = 47 mmHg, R = 0,8), ¿cuál es la P_AO₂ si P_aCO₂ = 32 mmHg (hiperventilación moderada)?',
      'P_AO₂ = 0,21 × 713 − 32 / 0,8 = 149,7 − 40,0 = 109,7 mmHg.',
    ],
    [
      'Explica cómo el efecto Bohr facilita la oxigenación del músculo esquelético durante el ejercicio intenso.',
      'El músculo activo produce CO₂, H⁺ y calor, lo que desplaza la curva de disociación de la Hb hacia la derecha (mayor P₅₀). A una misma P_O₂ capilar tisular, la Hb libera una mayor fracción de O₂.',
    ],
  ],
  unitSummary:
    'El sistema respiratorio aporta O₂ y depura CO₂ mediante una ventilación alveolar efectiva (V_A = FR·[V_T − V_D]), difusión alveolocapilar dependiente de gradientes y solubilidad, transporte cooperativo en hemoglobina (modulado por el efecto Bohr) y acoplamiento V/Q protegido por vasoconstricción hipóxica pulmonar.',
  takeaway:
    'Respira y perfunde en pareja: ni la ventilación total reemplaza a V_A, ni la saturación aislada describe la entrega total de oxígeno (DO₂ = GC × C_aO₂).',
  feedback:
    'Antes de avanzar a la Unidad 2, comprueba con el diagrama interactivo cuánto cae V_A al duplicar FR y dividir V_T por dos.',
  sources: [SRC_OPENSTAX_AP, SRC_STATPEARLS_CV, SRC_UCHILE_QF],
};

// ---------------------------------------------------------------------------
// UNIDAD 2 — Semanas 5–8: Fisiología renal y equilibrio hidroelectrolítico
// ---------------------------------------------------------------------------

const U2_C1: Lesson = {
  systemsPhysioVisual: 'renal_gfr_clearance',
  goal:
    'Explicar la organización funcional de la nefrona, calcular la presión neta de filtración glomerular (Starling), la tasa de filtración glomerular (TFG) y el aclaramiento renal Cl = (U·V̇)/P para inferir reabsorción o secreción tubular neta.',
  opening:
    'Los riñones reciben alrededor del 20–25 % del gasto cardíaco (~1,1 L/min) pese a representar menos del 1 % de la masa corporal. En QF-304 estudiaste transportadores de membrana individuales; ahora observamos cómo alrededor de un millón de nefronas por riñón encadenan filtración, reabsorción selectiva y secreción para mantener constante la composición del medio interno y eliminar metabolitos y xenobióticos.',
  sections: [
    [
      '1. Organización funcional de la nefrona y barrera de filtración',
      'La unidad funcional es la nefrona, integrada por el corpúsculo renal (glomérulo capilar rodeado por la cápsula de Bowman) y un sistema tubular especializado: túbulo contorneado proximal (TCP), asa de Henle (ramas descendente y ascendente), túbulo contorneado distal (TCD) y conducto colector. La vascularización forma dos lechos capilares en serie separados por la arteriola eferente: los capilares glomerulares de alta presión favorecen la filtración y los capilares peritubulares de baja presión favorecen la reabsorción.',
      'La barrera de filtración glomerular consta de tres capas: endotelio fenestrado, membrana basal glomerular rica en proteoglicanos con carga negativa y pedicelos de los podocitos con diafragmas de hendidura. Esta arquitectura deja pasar agua y solutos pequeños (<3 nm) con libertad, pero restringe macromoléculas como la albúmina por tamaño y repulsión electrostática.',
    ],
    [
      '2. Fuerzas de Starling, TFG y autorregulación renal',
      'La tasa de filtración glomerular (TFG) sigue las fuerzas de Starling: TFG = K_f · PNF = K_f · [P_CG − (P_CB + π_CG)], donde K_f es el coeficiente de filtración (~12,5 mL/[min·mmHg] para ambos riñones), P_CG la presión hidrostática capilar glomerular (~55 mmHg), P_CB la presión hidrostática de la cápsula de Bowman (~15 mmHg) y π_CG la presión oncótica glomerular (~30 mmHg; π_CB ≈ 0). En condiciones basales, PNF = 55 − (15 + 30) = 10 mmHg y TFG ≈ 125 mL/min (~180 L/día).',
      'Como los riñones filtran un volumen enorme, protegen la TFG mediante dos mecanismos de autorregulación intrínseca eficaces entre PAM ~80 y 180 mmHg: (a) el reflejo miogénico (la distensión arteriolar aferente provoca contracción refleja del músculo liso) y (b) la retroalimentación tubuloglomerular (la mácula densa detecta mayor llegada de NaCl en el TCD inicial y libera señales paracrinas que contraen la arteriola aferente). Los cambios selectivos de tono en la arteriola aferente versus eferente desplazan P_CG y la fracción de filtración en direcciones distintas.',
    ],
    [
      '3. Reabsorción, secreción tubular y transporte máximo (T_m)',
      'Más del 99 % del filtrado se reabsorbe a lo largo de la nefrona. El TCP reabsorbe ~65 % del agua y el Na⁺, prácticamente toda la glucosa (cotransporte SGLT2/SGLT1 acoplado al gradiente de Na⁺ generado por la Na⁺/K⁺-ATPasa basolateral) y los aminoácidos, además de ~80–85 % del bicarbonato. Cuando la carga filtrada de un soluto (TFG × P_x) supera la capacidad saturable de sus transportadores (transporte máximo, T_m), el exceso aparece en la orina (como la glucosuria cuando la glucemia sobrepasa el umbral renal conceptual ~180 mg/dL).',
      'El asa de Henle descendente es permeable al agua pero poco a solutos, mientras la rama ascendente gruesa es impermeable al agua y bombea Na⁺/K⁺/2Cl⁻ (NKCC2), generando el gradiente osmótico corticomedular indispensable para concentrar la orina. A su vez, el TCP secreta activamente ácidos y bases orgánicas endógenas (y numerosos fármacos ionizados) desde la sangre peritubular hacia la luz mediante transportadores OAT y OCT.',
    ],
    [
      '4. Concepto de aclaramiento renal y estimación educativa de la TFG',
      'El aclaramiento renal (Cl_x, en mL/min) es el volumen virtual de plasma que queda completamente depurado de una sustancia x por unidad de tiempo: Cl_x = (U_x · V̇) / P_x, donde U_x y P_x son concentraciones urinaria y plasmática (en iguales unidades) y V̇ es el flujo urinario (mL/min). Un marcador ideal de TFG (como la inulina) se filtra libremente sin reabsorberse ni secretarse, de modo que Cl_inulina = TFG.',
      'Comparando la razón Cl_x / TFG se deduce el manejo tubular neto: si Cl_x / TFG < 1 (p. ej., glucosa ≈ 0 o urea ≈ 0,4), predomina la reabsorción neta; si Cl_x / TFG > 1 (p. ej., ácido para-aminohipúrico PAH ≈ 4–5), predomina la secreción tubular neta. En la práctica clínica suele estimarse la depuración con creatinina endógena (aunque presenta una leve secreción tubular que sobreestima ligeramente la TFG real) o ecuaciones demográficas educativas como Cockcroft-Gault: Cl_Cr ≈ [(140 − edad) × peso] / (72 × Cr_s) (× 0,85 en mujeres), sujetas a importantes limitaciones en extremos de masa muscular o falla renal aguda.',
    ],
  ],
  table: {
    caption: 'Comparación del manejo renal por segmento tubular y aclaramiento relativo',
    rows: [
      ['Segmento o marcador', 'Mecanismo predominante', 'Implicación fisiológica o razón Cl / TFG'],
      ['Corpúsculo glomerular', 'Filtración pasiva guiada por fuerzas de Starling', 'Produce ~180 L/día de ultrafiltrado libre de proteínas plasmáticas grandes.'],
      ['Túbulo contorneado proximal', 'Reabsorción masiva (Na⁺, agua, glucosa, HCO₃⁻) y secreción OAT/OCT', 'Sustancias como glucosa tienen Cl ≈ 0 bajo T_m; fármacos ácidos/básicos pueden superar la TFG.'],
      ['Asa de Henle', 'Multiplicador de contracorriente (rama ascendente impermeable al agua)', 'Genera hiperosmolalidad medular (~1200 mOsm/kg) que permite concentrar la orina.'],
      ['TCD y túbulo colector', 'Ajuste fino regulado por aldosterona (Na⁺/K⁺) y ADH (agua)', 'Determina la osmolalidad final urinaria y el balance fino de K⁺, H⁺ y agua libre.'],
      ['Inulina / Creatinina / PAH', 'Marcadores comparativos de depuración renal', 'Inulina: Cl/TFG = 1,0 · Creatinina: ≈ 1,0–1,2 · PAH: > 3 (aproxima flujo plasmático renal).'],
    ],
  },
  examples: [
    [
      'Cálculo de PNF, TFG y efecto de una constricción arteriolar aferente',
      [
        'Estado basal: P_CG = 55 mmHg, P_CB = 15 mmHg, π_CG = 30 mmHg, K_f = 12,5 mL/(min·mmHg). PNF = 55 − (15 + 30) = 10,0 mmHg.',
        'TFG basal = 12,5 × 10,0 = 125,0 mL/min.',
        'Escenario simulado de vasoconstricción arteriolar aferente intensa (p. ej., pérdida del tono vasodilatador protector): P_CG cae a 48 mmHg mientras P_CB y π_CG se mantienen.',
        'Nueva PNF = 48 − (15 + 30) = 3,0 mmHg; nueva TFG = 12,5 × 3,0 = 37,5 mL/min. Una caída de solo 7 mmHg en P_CG reduce la TFG en un 70 %.',
      ],
    ],
    [
      'Cálculo de aclaramiento renal para deducir reabsorción o secreción tubular',
      [
        'Asumimos TFG = 125 mL/min y V̇ = 1,0 mL/min. Sustancia A (urea ficticia): U = 300 mg/dL, P = 6,0 mg/dL → Cl_A = (300 × 1,0) / 6,0 = 50,0 mL/min. Razón Cl_A / TFG = 50 / 125 = 0,40 (< 0,85 → reabsorción tubular neta).',
        'Sustancia B (creatinina idealizada): U = 120 mg/dL, P = 1,0 mg/dL → Cl_B = (120 × 1,0) / 1,0 = 120,0 mL/min. Razón = 120 / 125 = 0,96 (~1,0 → similar a filtración libre).',
        'Sustancia C (análogo de PAH): U = 500 mg/dL, P = 1,0 mg/dL → Cl_C = (500 × 1,0) / 1,0 = 500,0 mL/min. Razón = 500 / 125 = 4,00 (> 1,15 → secreción tubular neta intensa).',
        'Carga filtrada de glucosa con glucemia basal 1,0 mg/mL (100 mg/dL): CF = TFG × P = 125 × 1,0 = 125 mg/min, inferior al T_m (~375 mg/min), por lo que su excreción es nula.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: interpretación académica de marcadores de depuración en adulto mayor ficticio',
    context:
      'En una actividad formativa de farmacología renal básica se entrega el perfil simulado de un varón de 65 años y 70 kg con creatinina sérica estable de 1,2 mg/dL y una pregunta sobre cómo estimar académicamente la función de filtración frente a un soluto eliminado principalmente por vía renal.',
    analysis:
      'Usando la ecuación educativa de Cockcroft-Gault: Cl_Cr ≈ [(140 − 65) × 70] / (72 × 1,2) = 5250 / 86,4 = 60,8 mL/min. Comparado con el valor referencial de 120 mL/min en un adulto joven sano, la depuración estimada se reduce aproximadamente a la mitad, lo cual explica conceptualmente por qué la vida media de solutos de excreción renal tiende a prolongarse con la disminución de la TFG.',
    decision:
      'En el ámbito universitario debe resaltarse que las fórmulas estimativas dependen de masa muscular estable, hidratación y ausencia de lesión renal aguda; nunca deben emplearse de manera automatizada para ajustar tratamientos sin evaluación clínica profesional.',
  },
  commonErrors: [
    [
      'Creer que una creatinina sérica «normal» asegura una TFG conservada en todos los perfiles',
      'La creatinina deriva de la masa muscular; en personas mayores o con baja masa muscular una Cr_s de 1,0–1,2 mg/dL puede coexistir con una TFG significativamente reducida.',
    ],
    [
      'Confundir el efecto de constreñir la arteriola aferente versus la eferente',
      'Constreñir la arteriola aferente disminuye P_CG y la TFG. Una constricción moderada de la arteriola eferente eleva inicialmente P_CG y sostiene la TFG (aunque reduce el flujo plasmático renal).',
    ],
    [
      'Mezclar unidades de U_x y P_x en la ecuación de aclaramiento',
      'Para que Cl_x = (U_x·V̇)/P_x resulte en mL/min, U_x y P_x deben expresarse en exactamente las mismas unidades (ambas en mg/dL o ambas en mmol/L) y V̇ en mL/min.',
    ],
  ],
  practice: [
    [
      'Si P_CG = 52 mmHg, P_CB = 16 mmHg, π_CG = 28 mmHg y K_f = 12,5 mL/(min·mmHg), determina PNF y TFG.',
      'PNF = 52 − (16 + 28) = 8,0 mmHg. TFG = 12,5 × 8,0 = 100,0 mL/min.',
    ],
    [
      'Una sustancia X se filtra libremente y presenta U_x = 180 mg/L, P_x = 1,2 mg/L y V̇ = 1,5 mL/min. Si TFG = 120 mL/min, ¿qué proceso tubular neto predomina?',
      'Cl_x = (180 × 1,5) / 1,2 = 225 mL/min. Como Cl_x / TFG = 225 / 120 = 1,875 (> 1,15), predomina la secreción tubular neta.',
    ],
    [
      '¿Por qué la glucosa no aparece normalmente en la orina pese a filtrarse libremente por el glomérulo?',
      'Porque el cotransportador SGLT2 (y SGLT1 más distal) en el TCP reabsorbe casi el 100 % de la glucosa filtrada mientras su carga filtrada (TFG × glucemia) permanezca por debajo del transporte máximo (T_m).',
    ],
  ],
  unitSummary:
    'La nefrona depura el plasma mediante filtración guiada por Starling (TFG ≈ 125 mL/min), autorregulación aferente/tubuloglomerular, reabsorción tubular selectiva (saturable por T_m) y secreción activa. El cociente Cl_x / TFG resume el manejo tubular neto de cualquier soluto.',
  takeaway:
    'No evalúes solo cuánto se filtra: la depuración real de un soluto o xenobiótico resulta de Filtración − Reabsorción + Secreción.',
  feedback:
    'Usa el diagrama renal para variar P_CG y observar la sensibilidad de TFG y del cociente Cl / TFG antes de pasar al eje SRAA y equilibrio ácido-base.',
  sources: [SRC_STATPEARLS_RENAL, SRC_OPENSTAX_AP, SRC_UCHILE_QF],
};

const U2_C2: Lesson = {
  systemsPhysioVisual: 'raas_feedback_axis',
  goal:
    'Integrar el sistema renina-angiotensina-aldosterona (SRAA), la hormona antidiurética (ADH) y los mecanismos renales y respiratorios de regulación ácido-base mediante la ecuación de Henderson-Hasselbalch.',
  opening:
    'Mientras la primera parte de la unidad analizó la nefrona como filtro y depurador, ahora examinamos cómo los riñones conversan con el corazón, el cerebro y las glándulas suprarrenales para defender el volumen extracelular, la osmolalidad plasmática (~285–295 mOsm/kg) y el pH arterial (~7,35–7,45). Sin esta regulación hormonal e iónica, la estabilidad de la presión arterial y de las enzimas celulares colapsaría en horas.',
  sections: [
    [
      '1. Balance de agua, electrolitos y osmolalidad plasmática',
      'El agua corporal total (~60 % del peso en un adulto de referencia) se reparte entre el líquido intracelular (LIC, ~2/3) y el extracelular (LEC, ~1/3: intersticio y plasma). Como el Na⁺ y sus aniones acompañantes (Cl⁻, HCO₃⁻) dominan el LEC, el sodio determina el volumen extracelular, mientras que el agua libre regula la osmolalidad. Esta última se estima académicamente como Osm_calc ≈ 2·[Na⁺] + glucosa/18 + BUN/2,8 (glucosa y BUN en mg/dL).',
      'El K⁺ es el principal catión intracelular (~140 mEq/L frente a 3,5–5,0 mEq/L en plasma). Pequeños cambios en la kalemia alteran drásticamente el potencial de reposo de células excitables según la ecuación de Nernst estudiada en QF-304, por lo que su excreción renal fina en el túbulo colector (regulada por aldosterona y flujo tubular distal) resulta crítica.',
    ],
    [
      '2. Eje renina-angiotensina-aldosterona (SRAA) y péptidos natriuréticos',
      'Ante hipoperfusión renal, menor entrega de NaCl a la mácula densa o estimulación simpática β₁, las células yuxtaglomerulares liberan renina. Esta enzima escinde el angiotensinógeno hepático en angiotensina I, que la enzima convertidora de angiotensina (ECA, abundante en el endotelio pulmonar) transforma en angiotensina II (Ang II). La Ang II es una hormona pleiotrópica: produce vasoconstricción arteriolar sistémica (sube RVS), contrae preferentemente la arteriola eferente (sostiene TFG), estimula la sed, favorece la liberación de ADH y promueve la secreción de aldosterona en la corteza suprarrenal.',
      'La aldosterona actúa en el TCD y el túbulo colector estimulando transcripción e inserción de canales epiteliales de sodio (ENaC) y la bomba Na⁺/K⁺-ATPasa basolateral: reabsorbe Na⁺ (arrastrando agua isoosmótica) y promueve la excreción de K⁺ y H⁺. En sentido opuesto, ante distensión auricular por sobrecarga de volumen se liberan los péptidos natriuréticos (ANP/BNP), que inducen natriuresis y vasodilatación para antagonizar el SRAA.',
    ],
    [
      '3. Hormona antidiurética (ADH / vasopresina) y concentración urinaria',
      'La ADH se sintetiza en los núcleos supraóptico y paraventricular del hipotálamo y se secreta desde la neurohipófisis. Su principal estímulo fisiológico es un leve aumento de la osmolalidad plasmática detectado por osmorreceptores hipotalámicos (umbral ~280–285 mOsm/kg), aunque una hipovolemia marcada también la activa por vía barorrefleja. En las células principales del túbulo colector, la ADH se une a receptores V₂ (vía AMPc/PKA) e inserta vesículas con acuaporinas-2 (AQP2) en la membrana apical, permitiendo que el agua salga por ósmosis hacia la médula hipertónica creada por el asa de Henle.',
      'Cuando existe exceso hídrico e hipoosmolalidad, la supresión de ADH retira las AQP2, el colector se vuelve impermeable al agua y se excreta una orina abundante y diluida (~50–100 mOsm/kg). Así, el SRAA protege principalmente el volumen efectivo (y la presión), mientras la ADH protege prioritariamente la osmolalidad (la concentración relativa de agua y solutos).',
    ],
    [
      '4. Equilibrio ácido-base y ecuación de Henderson-Hasselbalch',
      'Retomando el equilibrio químico de QF-201, el principal sistema amortiguador extracelular es el par bicarbonato / ácido carbónico (CO₂ disuelto): pH = 6,1 + log₁₀([HCO₃⁻] / [0,03 · P_aCO₂]), con [HCO₃⁻] en mEq/L y P_aCO₂ en mmHg (0,03 mmol/[L·mmHg] es la solubilidad del CO₂ a 37 °C). El cociente fisiológico 24 / (0,03 × 40) = 20 entrega pH = 6,1 + 1,30 = 7,40.',
      'La regulación ocurre en tres escalas temporales: amortiguadores químicos inmediatos (bicarbonato, proteínas, fosfatos); compensación respiratoria en minutos (los quimiorreceptores ajustan V_A para variar P_aCO₂); y compensación renal en horas a días (reabsorción completa de HCO₃⁻ filtrado, generación de nuevo bicarbonato y excreción de H⁺ unido a amoníaco/NH₄⁺ o fosfato). En una acidosis metabólica (baja [HCO₃⁻]) la respuesta compensatoria es hiperventilar para bajar P_aCO₂; en una acidosis respiratoria (sube P_aCO₂) el riñón retiene e incrementa [HCO₃⁻].',
    ],
  ],
  table: {
    caption: 'Comparación integrada de los cuatro trastornos ácido-base simples (nivel educativo)',
    rows: [
      ['Trastorno primario', 'Alteración inicial', 'Compensación fisiológica esperada'],
      ['Acidosis metabólica', '↓ [HCO₃⁻] (< 22 mEq/L), ↓ pH', 'Hiperventilación refleja → ↓ P_aCO₂ (rápida, en minutos–horas).'],
      ['Alcalosis metabólica', '↑ [HCO₃⁻] (> 26 mEq/L), ↑ pH', 'Hipoventilación parcial → ↑ P_aCO₂ (limitada por la necesidad de mantener O₂).'],
      ['Acidosis respiratoria', '↑ P_aCO₂ (> 45 mmHg), ↓ pH', 'Retención y generación renal de HCO₃⁻ → ↑ [HCO₃⁻] (lenta, en días).'],
      ['Alcalosis respiratoria', '↓ P_aCO₂ (< 35 mmHg), ↑ pH', 'Menor reabsorción tubular de HCO₃⁻ → ↓ [HCO₃⁻] (lenta, en días).'],
    ],
  },
  examples: [
    [
      'Cálculo de osmolalidad plasmática y predicción de la secreción de ADH',
      [
        'Perfil basal simulado: Na⁺ = 140 mEq/L, glucosa = 90 mg/dL, BUN = 14 mg/dL.',
        'Osm_calc = (2 × 140) + (90 / 18) + (14 / 2,8) = 280 + 5,0 + 5,0 = 290,0 mOsm/kg (rango referencial ~285–295 mOsm/kg).',
        'Si se pierde agua libre y Na⁺ sube a 150 mEq/L (manteniendo glucosa y BUN), Osm_calc = 300 + 5,0 + 5,0 = 310,0 mOsm/kg.',
        'Respuesta fisiológica esperada: activación intensa de osmorreceptores hipotalámicos → sensación de sed + liberación de ADH → inserción de AQP2 en túbulo colector → retención de agua libre y orina concentrada.',
      ],
    ],
    [
      'Aplicación de Henderson-Hasselbalch en acidosis y compensación respiratoria',
      [
        'Estado basal: [HCO₃⁻] = 24 mEq/L, P_aCO₂ = 40 mmHg → pH = 6,1 + log₁₀(24 / 1,20) = 6,1 + log₁₀(20) = 7,40.',
        'Acidosis respiratoria aguda sin compensar (P_aCO₂ = 60 mmHg, HCO₃⁻ = 24 mEq/L): pH = 6,1 + log₁₀(24 / 1,80) = 6,1 + 1,125 = 7,23.',
        'Acidosis metabólica aguda sin compensar ([HCO₃⁻] = 16 mEq/L, P_aCO₂ = 40 mmHg): pH = 6,1 + log₁₀(16 / 1,20) = 6,1 + 1,125 = 7,23.',
        'Compensación respiratoria simulada (la hiperventilación reduce P_aCO₂ a 32 mmHg manteniendo [HCO₃⁻] = 16 mEq/L): pH = 6,1 + log₁₀(16 / 0,96) = 6,1 + 1,222 = 7,32. La compensación acerca el pH a la normalidad, pero rara vez lo sobrecompensa.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: bloqueo conceptual del eje SRAA y análisis de sus efectos sistémicos',
    context:
      'En una simulación teórica de fisiología integrada se modela la inhibición selectiva de la enzima convertidora de angiotensina (ECA) bajo ingesta de sodio normal y función renal conservada.',
    analysis:
      'Al disminuir la conversión de Ang I en Ang II cae la señal vasoconstrictora arteriolar (menor RVS y reducción de la PAM), se atenúa la contracción preferente de la arteriola eferente (tendencia a leve caída de P_CG si la perfusión es límite) y baja la secreción de aldosterona (leve natriuresis y menor excreción de K⁺). Simultáneamente, la menor retroalimentación negativa de Ang II sobre las células yuxtaglomerulares eleva la renina plasmática.',
    decision:
      'Comprender el acoplamiento entre renina, Ang II, aldosterona y kalemia permite razonar por qué cualquier intervención sobre el eje SRAA exige vigilar hemodinámica, función renal y electrolitos. Análisis meramente conceptual sin indicación clínica.',
  },
  commonErrors: [
    [
      'Asumir que la ADH y la aldosterona regulan exactamente la misma variable',
      'La ADH defiende principalmente la osmolalidad ajustando agua libre (orina diluida vs. concentrada); la aldosterona defiende el volumen efectivo ajustando reabsorción de Na⁺ (e intercambio con K⁺/H⁺).',
    ],
    [
      'Confundir un pH corregido parcialmente con una sobrecompensación fisiológica',
      'Los mecanismos compensatorios (respiratorio o renal) reducen el desplazamiento del pH pero normalmente no lo normalizan del todo ni lo invierten al lado opuesto; un pH completamente invertido sugiere trastorno mixto.',
    ],
    [
      'Olvidar que la aldosterona modifica el K⁺ y los H⁺ al tiempo que retiene Na⁺',
      'Al reabsorber Na⁺ electrogénicamente vía ENaC en el colector se genera una luz tubular más negativa que favorece la secreción de K⁺ y H⁺; por ello el hiperaldosteronismo se asocia a hipokalemia y alcalosis metabólica.',
    ],
  ],
  practice: [
    [
      'Calcula la osmolalidad plasmática estimada para Na⁺ = 136 mEq/L, glucosa = 180 mg/dL y BUN = 28 mg/dL.',
      'Osm_calc = (2 × 136) + (180 / 18) + (28 / 2,8) = 272 + 10 + 10 = 292,0 mOsm/kg (dentro del rango referencial; la glucosa y la urea compensan numéricamente el descenso de Na⁺).',
    ],
    [
      'Estima el pH arterial si [HCO₃⁻] = 24 mEq/L y P_aCO₂ = 30 mmHg. ¿Qué trastorno simple refleja?',
      'pH = 6,1 + log₁₀(24 / [0,03 × 30]) = 6,1 + log₁₀(24 / 0,90) = 6,1 + 1,426 = 7,53 (alcalosis respiratoria aguda).',
    ],
    [
      'En el diagrama interactivo, ¿por qué en el escenario «Inhibición conceptual ECA» la renina aparece alta mientras Ang II y aldosterona bajan?',
      'Porque la Ang II ejerce retroalimentación negativa directa sobre la secreción de renina; al bloquearse su síntesis y caer levemente la PA, las células yuxtaglomerulares liberan más renina sin freno.',
    ],
  ],
  unitSummary:
    'La homeostasis hidroelectrolítica y ácido-base resulta de la cooperación entre riñón, pulmón e hipotálamo: la ADH ajusta el agua libre mediante AQP2, el SRAA protege volumen y PA reteniendo Na⁺ (y excretando K⁺/H⁺), y el par HCO₃⁻/P_aCO₂ estabiliza el pH arterial según Henderson-Hasselbalch.',
  takeaway:
    'Separa siempre qué variable se defiende: la osmolalidad responde a ADH y agua libre; el volumen efectivo al SRAA y al Na⁺; el pH al cociente [HCO₃⁻] / (0,03 · P_aCO₂).',
  feedback:
    'Explora los cuatro escenarios del diagrama SRAA y comprueba que puedas distinguir hipovolemia de exceso hídrico antes de iniciar la Unidad 3.',
  sources: [SRC_STATPEARLS_RAAS, SRC_STATPEARLS_RENAL, SRC_OPENSTAX_AP],
};

// ---------------------------------------------------------------------------
// UNIDAD 3 — Semanas 9–12: Fisiología nerviosa y endocrina
// ---------------------------------------------------------------------------

const U3_C1: Lesson = {
  goal:
    'Explicar la organización funcional del sistema nervioso central, periférico y autónomo (simpático vs. parasimpático), la transmisión sináptica química integrada y el procesamiento sensorial-motor en arcos reflejos y control superior.',
  opening:
    'En QF-304 estudiaste cómo una neurona genera un potencial de acción y cómo opera una sinapsis básica. Aquí ampliamos la escala a circuitos completos: cómo el sistema nervioso integra señales sensoriales desde el entorno y el medio interno, selecciona respuestas motoras somáticas o autonómicas en milisegundos, y coordina órganos efectores mediante neurotransmisores y receptores específicos.',
  sections: [
    [
      '1. Organización anatómico-funcional del sistema nervioso',
      'El sistema nervioso se divide estructuralmente en sistema nervioso central (SNC: encéfalo y médula espinal) y periférico (SNP: nervios craneales, raquídeos y ganglios). Funcionalmente, el SNP conduce información aferente (sensorial) hacia el SNC y ejecuta órdenes eferentes hacia dos ramas distintas: el sistema motor somático (control voluntario del músculo esquelético vía una sola neurona motora α) y el sistema nervioso autónomo (SNA, control involuntario de músculo liso, cardíaco y glándulas mediante una cadena de dos neuronas: preganglionar y posganglionar).',
      'El procesamiento de la información en el SNC sigue un flujo jerárquico y paralelo: médula y tronco encefálico ejecutan reflejos rápidos y regulan funciones vitales (respiración, tono vascular, deglución); cerebelo y ganglios basales modulan coordinación, postura y fluidez motora; tálamo actúa como estación de relevo sensorial; y la corteza cerebral integra percepción consciente, memoria y toma de decisiones.',
    ],
    [
      '2. Sinapsis química, integración espacial/temporal y plasticidad',
      'Cuando un potencial de acción alcanza el terminal axónico presináptico, abre canales de Ca²⁺ dependientes de voltaje; la entrada de Ca²⁺ dispara la fusión de vesículas sinápticas (complejo SNARE) y la liberación de neurotransmisor hacia la hendidura. La unión a receptores ionotrópicos produce respuestas rápidas (potenciales postsinápticos excitatorios PPSE por entrada de Na⁺/Ca²⁺, o inhibitorios PPSI por entrada de Cl⁻ o salida de K⁺), mientras que los receptores metabotrópicos acoplados a proteínas G (GPCR) median modulaciones más lentas y duraderas.',
      'El cono axónico de la neurona postsináptica realiza suma espacial (convergencia simultánea de múltiples sinapsis) y suma temporal (descargas sucesivas rápidas antes de que decaiga el potencial previo). La finalización de la señal es esencial para evitar sobreestimulación y se logra por recaptación presináptica o glial (p. ej., noradrenalina, serotonina, glutamato), degradación enzimática (acetilcolinesterasa) o difusión. Los cambios persistentes en la eficacia sináptica (potenciación o depresión a largo plazo) sustentan el aprendizaje y la memoria.',
    ],
    [
      '3. Sistema nervioso autónomo: simpático, parasimpático y entérico',
      'Las dos divisiones clásicas del SNA muestran complementariedad anatómica y neuroquímica. La división simpática (origen toracolumbar T1–L2) tiene fibras preganglionares cortas colinérgicas (ACh sobre receptor nicotínico N_N) y posganglionares largas que generalmente liberan noradrenalina (NA) sobre receptores adrenérgicos α₁, α₂, β₁ y β₂ (excepto glándulas sudoríparas ecrinas, colinérgicas muscarínicas). Además, la médula suprarrenal actúa como ganglio modificado liberando adrenalina (~80 %) y NA (~20 %) a la sangre.',
      'La división parasimpática (origen craneosacro: pares III, VII, IX, X y S2–S4) posee fibras preganglionares largas colinérgicas (N_N) y posganglionares cortas que liberan ACh sobre receptores muscarínicos (M₁–M₅). Mientras el simpático prepara al organismo para demandas agudas (↑ FC, broncodilatación β₂, glucogenólisis, midriasis), el parasimpático favorece conservación energética y digestión (↓ FC vía M₂, broncoconstricción, mayor motilidad y secreción digestiva). Muchos órganos reciben inervación dual tónica; el balance entre ambas ramas define el estado basal.',
    ],
    [
      '4. Integración sensorial, arcos reflejos y control motor',
      'La transducción sensorial convierte estímulos físicos o químicos en potenciales generadores graduados que se codifican por frecuencia de disparo y reclutamiento de receptores (código de población). Algunos receptores son de adaptación rápida (fásicos, detectan cambios) y otros de adaptación lenta (tónicos, sostienen postura o presión arterial como los barorreceptores).',
      'Un arco reflejo espinal básico —por ejemplo, el reflejo miotático (huso muscular → fibra aferente Ia → motoneurona α → contracción del músculo estirado, con interneurona inhibitoria sobre el antagonista)— demuestra la economía del control neuronal. Los comandos voluntarios originados en la corteza motora primaria descienden por el tracto corticoespinal, pero son continuamente calibrados por el cerebelo (corrección de errores en tiempo real) y los núcleos de la base (selección e iniciación de programas motores).',
    ],
  ],
  table: {
    caption: 'Comparación estructural y funcional entre división simpática y parasimpática del SNA',
    rows: [
      ['Característica', 'División simpática', 'División parasimpática'],
      ['Origen en el SNC', 'Toracolumbar (segmentos T1–L2)', 'Craneosacro (pares III, VII, IX, X y S2–S4)'],
      ['Longitud de fibras', 'Preganglionar corta / posganglionar larga', 'Preganglionar larga / posganglionar corta'],
      ['Neurotransmisor efector', 'Noradrenalina (NA) y adrenalina circulante (excep. sudor: ACh)', 'Acetilcolina (ACh) sobre receptores muscarínicos (M₁–M₅)'],
      ['Corazón (nodo SA / AV)', '↑ FC y velocidad AV (receptores β₁)', '↓ FC y conducción AV (receptores M₂)'],
      ['Vía aérea (músculo liso)', 'Broncodilatación (receptores β₂)', 'Broncoconstricción y mayor secreción (M₃)'],
      ['Tracto gastrointestinal', '↓ Motilidad y contracción de esfínteres (α₁/β₂)', '↑ Motilidad y secreciones digestivas (M₃)'],
    ],
  },
  examples: [
    [
      'Integración sináptica en el cono axónico: suma de PPSE y PPSI',
      [
        'Supongamos una motoneurona con potencial de reposo V_m = −70 mV y umbral de disparo V_umb = −55 mV (se requiere despolarización neta ≥ +15 mV).',
        'Estímulo aislado: llegan 2 sinapsis excitatorias simultáneas de +6 mV cada una → V_m = −70 + 12 = −58 mV (subumbral, no dispara potencial de acción).',
        'Suma espacial + inhibición: llegan 4 excitatorias (+6 mV c/u = +24 mV) y 1 inhibitoria GABAérgica (−10 mV) → ΔV_neto = +14 mV → V_m = −56 mV (aún subumbral).',
        'Si se suma una quinta excitatoria (+6 mV), ΔV_neto = +20 mV → V_m = −50 mV (supera −55 mV) y se dispara un potencial de acción todo o nada en el segmento inicial del axón.',
      ],
    ],
    [
      'Predicción sistémica de la selectividad de receptores adrenérgicos en respuesta al estrés',
      [
        'Ante un estímulo agudo (ejercicio súbito o alarma), se activa la descarga simpática y la médula suprarrenal libera adrenalina.',
        'Músculo cardíaco (β₁): aumenta FC y contractilidad, elevando GC para sostener la perfusión.',
        'Bronquiolos (β₂) y arteriolas de músculo esquelético (β₂): relajación del músculo liso → broncodilatación y mayor flujo muscular.',
        'Arteriolas cutáneas y esplácnicas (α₁): vasoconstricción que redirige el GC hacia músculos activos, corazón y encéfalo. Resultado: una misma señal simpática genera respuestas opuestas en distintos lechos según el subtipo de receptor expresado.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: perfil autonómico simulado ante bloqueo muscarínico vs. estimulación β₂',
    context:
      'En un taller teórico de fisiología autonómica se comparan las respuestas esperadas de dos moduladores conceptuales: (A) antagonismo selectivo muscarínico y (B) agonismo selectivo β₂-adrenérgico.',
    analysis:
      'En el escenario A (menos freno parasimpático M₂/M₃) aumentan la FC (menor tono vagal), se reducen las secreciones salivales/digestivas, disminuye la motilidad intestinal y ocurre midriasis por predominio simpático en el iris. En el escenario B (activación β₂) se relaja el músculo liso bronquial (broncodilatación) con menor efecto directo sobre la contractilidad cardíaca (predominantemente β₁), aunque dosis altas pueden perder selectividad y causar taquicardia refleja o temblor fino.',
    decision:
      'Para la formación farmacéutica, predecir efectos deseados y adversos parte de mapear qué receptores predominan en cada órgano y cuál es su tono autonómico basal. Este análisis es estrictamente formativo.',
  },
  commonErrors: [
    [
      'Pensar que todas las fibras simpáticas liberan noradrenalina en todos los relevos',
      'Todas las neuronas preganglionares (tanto simpáticas como parasimpáticas) liberan ACh sobre receptores nicotínicos N_N; además, las posganglionares que inervan glándulas sudoríparas ecrinas también son colinérgicas muscarínicas.',
    ],
    [
      'Creer que un único neurotransmisor solo puede excitar o inhibir',
      'El efecto postsináptico depende del receptor y de los canales acoplados, no del transmisor en sí: la ACh excita en la unión neuromuscular (N_M) pero inhibe el nodo SA cardíaco (M₂).',
    ],
    [
      'Confundir suma espacial con suma temporal',
      'La suma espacial combina señales que llegan casi al mismo tiempo desde distintas sinapsis; la suma temporal integra descargas repetidas desde una misma sinapsis antes de que decaiga el potencial previo.',
    ],
  ],
  practice: [
    [
      'Una neurona tiene V_m = −68 mV y umbral −54 mV. Llegan tres PPSE de +5 mV cada uno y un PPSI de −4 mV de forma simultánea. ¿Se genera un potencial de acción?',
      'ΔV_neto = (3 × 5) − 4 = +11 mV. V_m alcanza −68 + 11 = −57 mV, por debajo de −54 mV: no se genera potencial de acción.',
    ],
    [
      '¿Qué subtipo de receptor colinérgico media (a) la transmisión en ganglios autónomos, (b) la bradicardia vagal y (c) la contracción del músculo esquelético?',
      '(a) Nicotínico neuronal (N_N); (b) Muscarínico M₂ en el nodo SA; (c) Nicotínico muscular (N_M) en la placa motora.',
    ],
    [
      'Explica por qué la adrenalina produce vasoconstricción en la piel y vasodilatación en el músculo esquelético al mismo tiempo.',
      'En las arteriolas cutáneas predominan receptores α₁ (acoplados a G_q → vasoconstricción), mientras que en el lecho esquelético hay alta densidad de receptores β₂ (acoplados a G_s/AMPc → vasodilatación).',
    ],
  ],
  unitSummary:
    'El sistema nervioso integra señales aferentes y coordina respuestas rápidas mediante sinapsis químicas (suma espacial/temporal) y arcos jerárquicos. En el control visceral, el equilibrio tónico simpático/parasimpático depende tanto del neurotransmisor (NA vs. ACh) como del subtipo de receptor en el órgano efector.',
  takeaway:
    'Un mismo neurotransmisor puede producir efectos opuestos: memoriza siempre la tríada división → receptor específico → respuesta del órgano.',
  feedback:
    'Repasa la tabla comparativa del SNA y avanza al capítulo neuroendocrino, donde las hormonas amplifican y sostienen esta regulación en escalas de minutos a días.',
  sources: [SRC_OPENSTAX_AP, SRC_STATPEARLS_CV, SRC_UCHILE_QF],
};

const U3_C2: Lesson = {
  systemsPhysioVisual: 'endocrine_feedback_loop',
  goal:
    'Analizar la integración neuroendocrina, los ejes hipotálamo-hipófisis (tiroideo y suprarrenal), la señalización por retroalimentación negativa y su diferenciación entre alteraciones primarias, secundarias y supresión exógena.',
  opening:
    'Si el sistema nervioso es un telégrafo rápido punto a punto, el sistema endocrino funciona como una red de radiodifusión química que coordina crecimiento, metabolismo, respuesta al estrés y reproducción durante minutos, horas o semanas. Ambos sistemas convergen en el hipotálamo, donde señales neurales se traducen en secreciones hormonales que gobiernan la hipófisis y las glándulas periféricas.',
  sections: [
    [
      '1. Naturaleza química de las hormonas y mecanismos de señalización',
      'Las hormonas se agrupan en tres grandes familias: peptídicas/proteicas (insulina, glucagón, TSH, ACTH; hidrosolubles, viajan libres en plasma, actúan sobre receptores de membrana y generan respuestas rápidas), esteroides (cortisol, aldosterona, hormonas sexuales; derivadas del colesterol, liposolubles, circulan unidas a proteínas transportadoras y regulan transcripción génica vía receptores nucleares) y derivadas de aminoácidos (catecolaminas hidrosolubles frente a hormonas tiroideas T₃/T₄ lipofílicas con acción nuclear).',
      'La respuesta celular depende tanto de la concentración de hormona libre (única fracción biológicamente activa en equilibrio con la unida a proteína) como de la densidad y afinidad de los receptores (regulación a la baja por exposición sostenida o desensibilización).',
    ],
    [
      '2. Integración hipotálamo-hipófisis: adenohipófisis y neurohipófisis',
      'La hipófisis consta de dos lóbulos con orígenes embriológicos distintos. La neurohipófisis (lóbulo posterior) es una extensión neural del hipotálamo que libera oxitocina y ADH directamente a la circulación sistémica. En cambio, la adenohipófisis (lóbulo anterior) carece de conexión axonal directa con el hipotálamo y se comunica mediante el sistema porta hipofisario: neuronas hipotalámicas liberan hormonas liberadoras o inhibidoras (TRH, CRH, GHRH, GnRH, dopamina/somatostatina) que controlan la secreción de hormonas tróficas (TSH, ACTH, GH, LH/FSH, prolactina).',
      'La arquitectura en cascada de tres niveles (hipotálamo → hipófisis → glándula periférica) permite amplificación biológica: cantidades minúsculas de TRH o CRH en la circulación porta desencadenan la liberación proporcional de TSH o ACTH y, finalmente, de microgramos diarios de T₄/T₃ o cortisol en todo el organismo.',
    ],
    [
      '3. Eje tiroideo (HPT) y eje hipotálamo-hipófisis-suprarrenal (HHA)',
      'En el eje tiroideo, la TRH estimula TSH en la adenohipófisis; la TSH activa la captación de yoduro y la síntesis de T₄ (principal forma secretada y de mayor vida media) y T₃ (forma más activa). En los tejidos periféricos, las desyodasas convierten T₄ en T₃, que incrementa la tasa metabólica basal, la expresión de bombas Na⁺/K⁺-ATPasa, la termogénesis y la sensibilidad cardíaca a catecolaminas (aumento de receptores β₁).',
      'En el eje suprarrenal, la CRH (junto con vasopresina) estimula ACTH, que promueve la síntesis de cortisol en la zona fasciculada de la corteza suprarrenal siguiendo un ritmo circadiano marcado (pico matinal). El cortisol es esencial para la respuesta adaptativa al estrés y el ayuno: moviliza aminoácidos y ácidos grasos, estimula la gluconeogénesis hepática, sostiene la reactividad vascular a catecolaminas y modula la respuesta inflamatoria e inmune. En contraste, la aldosterona (zona glomerulosa) responde primordialmente al eje SRAA y al K⁺ plasmático.',
    ],
    [
      '4. Retroalimentación negativa y diagnóstico lógico de los ejes',
      'La retroalimentación negativa larga constituye el estabilizador central de los ejes endocrinos: la hormona efectora periférica (p. ej., T₃/T₄ libre o cortisol) inhibe tanto a la hipófisis como al hipotálamo, acotando las fluctuaciones. Este principio permite interpretar lógicamente tres patrones: en una hipofunción primaria falla la glándula periférica (↓ efectora), se pierde el freno y las hormonas tróficas suben (↑ TSH/ACTH); en una hiperfunción primaria la glándula secreta de forma autónoma (↑ efectora) y suprime la hipófisis (↓ TSH/ACTH); y en un déficit secundario falla la hipófisis (↓ trófica y ↓ efectora).',
      'Una situación de gran relevancia farmacéutica es la exposición prolongada a corticoides exógenos: al mimetizar el cortisol sobre los receptores glucocorticoides hipotalámicos e hipofisarios, inhiben CRH y ACTH y dejan inactiva (suprimida) la corteza suprarrenal endógena. Por ello, los ejes endocrinos exhiben inercia temporal: una alteración brusca del estímulo tarda días o semanas en recuperar su equilibrio basal.',
    ],
  ],
  table: {
    caption: 'Comparación de patrones de retroalimentación negativa en el eje tiroideo (HPT) y suprarrenal (HHA)',
    rows: [
      ['Estado fisiopatológico conceptual', 'Nivel hipotalámico / hipofisario (TRH·TSH o CRH·ACTH)', 'Glándula periférica (T₃–T₄ libre o cortisol)'],
      ['Equilibrio basal', 'Normal (oscilación circadiana o pulsátil acotada)', 'Normal dentro del rango referencial'],
      ['Hipofunción primaria', '↑↑ TSH o ACTH (pérdida de freno negativo)', '↓ Baja (fallo intrínseco glandular)'],
      ['Hiperfunción primaria', '↓↓ TSH o ACTH (supresión por exceso efector)', '↑↑ Alta (producción autónoma)'],
      ['Déficit secundario (hipofisario)', '↓ Baja o inapropiadamente normal', '↓ Baja (falta estímulo trófico)'],
      ['Exceso hormonal exógeno sostenido', '↓↓ Inhibición central profunda', '↓ Producción endógena suprimida'],
    ],
  },
  examples: [
    [
      'Razonamiento lógico en el eje tiroideo a partir de TSH y T₄ libre',
      [
        'Perfil A (ficticio): TSH = 14,0 mUI/L (elevada, ref. 0,4–4,0) y T₄ libre = 0,5 ng/dL (baja, ref. 0,8–1,8).',
        'Análisis paso a paso: el órgano efector (T₄ libre) está bajo, por lo que no frena la hipófisis. La hipófisis responde elevando intensamente TSH. Patrón compatible con hipotiroidismo primario.',
        'Perfil B (ficticio): TSH < 0,05 mUI/L (suprimida) y T₄ libre = 3,2 ng/dL (elevada).',
        'Análisis: la secreción tiroidea excesiva activa al máximo la retroalimentación negativa larga y apaga la TSH hipofisaria. Patrón compatible con hipertiroidismo primario.',
      ],
    ],
    [
      'Dinámica de retroalimentación del eje HHA ante exceso glucocorticoide exógeno',
      [
        'En reposo, el eje HHA mantiene un pulso circadiano: CRH alta al despertar → pico de ACTH → pico de cortisol matinal que luego desciende hacia la noche.',
        'Al introducir una señal glucocorticoide exógena sostenida, el hipotálamo e hipófisis detectan exceso continuo en sus receptores glucocorticoides.',
        'Secuencia de respuesta: ↓ CRH → ↓ ACTH plasmática → ausencia de señal trófica en la zona fasciculada → ↓ síntesis de cortisol endógeno y posible atrofia funcional temporal.',
        'Implicación conceptual: la recuperación del eje requiere tiempo gradual para que CRH, ACTH y la corteza suprarrenal retomen su acoplamiento; una interrupción abrupta dejaría un período de insuficiencia suprarrenal relativa.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: diferenciación entre hipofunción primaria, secundaria y efecto exógeno',
    context:
      'En una evaluación académica se presentan tres perfiles de laboratorio simulados del eje hipotálamo-hipófisis-adrenal (sin datos reales ni identificación): Perfil X (ACTH muy alta, cortisol muy bajo), Perfil Y (ACTH muy baja, cortisol endógeno muy bajo sin fármacos) y Perfil Z (ACTH muy baja, cortisol endógeno muy bajo bajo exposición sostenida a un glucocorticoide exógeno simulado).',
    analysis:
      'El Perfil X refleja fallo primario de la corteza suprarrenal (la hipófisis intenta compensar subiendo ACTH). El Perfil Y sugiere fallo central (secundario hipofisario o terciario hipotalámico), donde falta la señal trófica. El Perfil Z ilustra la supresión funcional por retroalimentación negativa farmacológica: el eje está intacto pero temporalmente inhibido por la señal externa.',
    decision:
      'En ciencias farmacéuticas esta distinción conceptual explica por qué jamás se debe interpretar una hormona periférica aislada sin mirar su hormona trófica y el contexto temporal. Material estrictamente académico.',
  },
  commonErrors: [
    [
      'Asumir que una TSH elevada siempre indica exceso de hormonas tiroideas',
      'Por retroalimentación negativa, en el fallo glandular primario la TSH sube precisamente porque faltan T₃ y T₄. Interpreta siempre el par trófica + efectora en conjunto.',
    ],
    [
      'Confundir la regulación de la aldosterona con la del cortisol',
      'Aunque ambas nacen en la corteza suprarrenal, el cortisol depende críticamente del eje CRH–ACTH; la aldosterona responde principalmente a la angiotensina II (SRAA) y al K⁺ plasmático.',
    ],
    [
      'Olvidar la diferencia entre hormona total y hormona libre en plasma',
      'Las hormonas esteroides y tiroideas viajan mayoritariamente unidas a proteínas transportadoras (TBG, CBG, albúmina). Solo la fracción libre cruza membranas, ejerce efecto y frena el eje.',
    ],
  ],
  practice: [
    [
      'Un perfil simulado muestra TSH = 0,2 mUI/L (baja) y T₄ libre = 0,6 ng/dL (baja). ¿Dónde se localiza probablemente la alteración?',
      'En el nivel central (hipófisis o hipotálamo): se trata de un patrón secundario/terciario, ya que frente a T₄ libre baja la hipófisis no logra elevar la TSH.',
    ],
    [
      '¿Qué diferencia estructural distingue la comunicación del hipotálamo con la adenohipófisis frente a la neurohipófisis?',
      'La adenohipófisis recibe señales vasculares mediante el sistema porta hipofisario (hormonas liberadoras/inhibidoras), mientras que la neurohipófisis recibe axones directos que liberan ADH y oxitocina a la sangre.',
    ],
    [
      'En el diagrama interactivo del eje endocrino, explica por qué tanto la hiperfunción primaria como el exceso exógeno suprimen TSH/ACTH pero presentan niveles opuestos de actividad glandular endógena.',
      'En ambos casos el exceso de señal periférica frena al hipotálamo y la hipófisis (↓ TSH/ACTH). En la hiperfunción primaria la glándula produce autónomamente en exceso; en el exceso exógeno la glándula endógena está sana pero queda sin estímulo trófico y suprimida.',
    ],
  ],
  unitSummary:
    'Los ejes hipotálamo-hipófisis traducen señales neurales en cascadas hormonales amplificadas estabilizadas por retroalimentación negativa. El par hormona trófica / hormona efectora libre permite distinguir con rigor entre disfunciones primarias, centrales y supresión por exceso exógeno.',
  takeaway:
    'Nunca leas una hormona periférica sola: lee la pareja eje–efectora para saber si el problema nace en la glándula, en el centro regulador o en un freno externo.',
  feedback:
    'Alterna los cuatro estados del esquema interactivo de retroalimentación endocrina antes de avanzar a la unidad integradora final.',
  sources: [SRC_OPENSTAX_AP, SRC_STATPEARLS_RAAS, SRC_UCHILE_QF],
};

// ---------------------------------------------------------------------------
// UNIDAD 4 — Semanas 13–16: Fisiología digestiva, metabólica e integración
// ---------------------------------------------------------------------------

const U4_C1: Lesson = {
  goal:
    'Explicar la organización motora y secretora del tracto gastrointestinal, los mecanismos de digestión y absorción de macronutrientes, y la cooperación hepática y pancreática exocrina incluyendo el metabolismo de primer paso.',
  opening:
    'El tubo digestivo es un sistema tubular abierto al exterior que convierte alimentos complejos en moléculas absorbibles mientras actúa simultáneamente como barrera inmune y primera aduana metabólica. Su comprensión resulta decisiva en Química y Farmacia porque la absorción oral, la solubilización biliar y el efecto de primer paso hepático dependen directamente de estos mismos procesos fisiológicos.',
  sections: [
    [
      '1. Motilidad, sistema nervioso entérico y secreciones digestivas',
      'La pared digestiva integra capas de músculo liso controladas por el sistema nervioso entérico (plexo mientérico de Auerbach para motilidad y plexo submucoso de Meissner para secreción y flujo sanguíneo local), modulado por el SNA extrínseco (parasimpático estimula, simpático inhibe) y hormonas locales (gastrina, CCK, secretina, GIP). La peristalsis propulsa el contenido en dirección oral-aboral, mientras que la segmentación en el intestino delgado mezcla el quimo con secreciones y maximiza el contacto con las vellosidades.',
      'En el estómago, las células parietales secretan HCl (pH luminal ~1,5–2,0) mediante la bomba H⁺/K⁺-ATPasa —estimulada por histamina (H₂), ACh (M₃) y gastrina— junto con factor intrínseco indispensable para absorber vitamina B₁₂. Este gradiente ácido desnaturaliza proteínas y activa el pepsinógeno, pero también condiciona la ionización y estabilidad química de moléculas débiles que ingresan por vía oral (relación directa con pK_a y ecuación de Henderson-Hasselbalch vista en QF-201).',
    ],
    [
      '2. Digestión enzimática y absorción intestinal de macronutrientes',
      'El intestino delgado multiplica su área absortiva (~200 m²) gracias a pliegues circulares, vellosidades y microvellosidades (borde en cepillo). Los carbohidratos se hidrolizan hasta monosacáridos: glucosa y galactosa entran por transporte activo secundario acoplado a Na⁺ (SGLT1), mientras la fructosa ingresa por difusión facilitada (GLUT5); todos salen hacia los capilares portales por GLUT2.',
      'Las proteínas se degradan mediante pepsina, proteasas pancreáticas (tripsina, quimotripsina) y peptidasas del borde en cepillo hasta aminoácidos y di/tripéptidos (captados vía cotransporte con Na⁺ o con H⁺ mediante PEPT1). Los lípidos requieren emulsificación por sales biliares y acción de lipasa pancreática/colipasa formando micelas mixtas; los ácidos grasos y monoglicéridos difunden al enterocito, se reesterifican a triglicéridos, se empaquetan en quilomicrones y salen por la linfa (lacteales), evitando inicialmente la circulación portal.',
    ],
    [
      '3. Función pancreática exocrina y eje hepatobiliar',
      'El páncreas exocrino responde a dos hormonas duodenales clave: la secretina (liberada ante acidez luminal) induce secreción ductal rica en HCO₃⁻ para neutralizar el quimo y proteger la mucosa; la colecistoquinina (CCK, liberada ante grasas y aminoácidos) estimula la liberación de enzimas acinares en forma de zimógenos inactivos (que se activan en el lumen gracias a la enteropeptidasa) y contrae la vesícula biliar.',
      'El hígado recibe doble irrigación: ~75 % desde la vena porta (sangre rica en nutrientes y solutos recién absorbidos) y ~25 % desde la arteria hepática (rica en O₂). Los hepatocitos producen bilis (ácidos biliares conjugados, fosfolípidos, colesterol, bilirrubina) esencial para solubilizar grasas y eliminar metabolitos lipofílicos, además de sintetizar albúmina, factores de coagulación y lipoproteínas.',
    ],
    [
      '4. Circulación enterohepática y metabolismo de primer paso',
      'Cerca del 95 % de las sales biliares se reabsorben activamente en el íleon terminal y regresan al hígado por la vena porta para reutilizarse (circulación enterohepática). De manera análoga, cualquier molécula absorbida en los capilares intestinales —salvo la fracción transportada por vía linfática— atraviesa obligatoriamente los sinusoides hepáticos antes de alcanzar la circulación sistémica.',
      'Durante este primer paso hepático (y en los enterocitos ricos en enzimas CYP3A4 y transportadores de eflujo como P-gp), una fracción del compuesto puede metabolizarse mediante reacciones de fase I (oxidación/hidrólisis) y fase II (conjugación polar), reduciendo la fracción disponible sistémicamente (biodisponibilidad conceptual F = F_a × F_g × F_h). Así, anatomía vascular y fisiología digestiva determinan conjuntamente la exposición sistémica.',
    ],
  ],
  table: {
    caption: 'Comparación de vías de digestión, absorción y destino circulatorio de macronutrientes',
    rows: [
      ['Nutriente y agentes principales', 'Mecanismo apical de entrada', 'Vía de salida hacia el organismo'],
      ['Carbohidratos (amilasa, disacaridasas)', 'SGLT1 (glucosa/galactosa con Na⁺); GLUT5 (fructosa)', 'Sangre portal (GLUT2 basolateral) → hígado'],
      ['Proteínas (pepsina, proteasas, peptidasas)', 'Cotransporte aminoácidos/Na⁺ y PEPT1 (di/tripéptidos)', 'Sangre portal → hígado'],
      ['Lípidos (sales biliares + lipasa/colipasa)', 'Difusión desde micelas mixtas al enterocito', 'Quilomicrones → linfa (lacteales) → conducto torácico'],
      ['Agua y electrolitos (gradiente osmótico)', 'Vía paracelular y transcelular acoplada a solutos', 'Capilares vellositarios → circulación portal'],
    ],
  },
  examples: [
    [
      'Estimación conceptual de biodisponibilidad tras efecto de primer paso',
      [
        'Supongamos una molécula modelo absorbida por vía oral con fracción absorbida F_a = 0,85 (85 %), fracción que escapa al metabolismo intestinal F_g = 0,80 y fracción que escapa a la extracción hepática F_h = 0,50.',
        'La disponibilidad sistémica integrada es F = F_a × F_g × F_h = 0,85 × 0,80 × 0,50 = 0,34 (34 %).',
        'Interpretación fisiológica: incluso con una absorción física alta (85 %), la pérdida combinada en la pared intestinal y el primer paso hepático reduce la llegada a la circulación general a aproximadamente un tercio.',
      ],
    ],
    [
      'Gradiente de ionización conceptual entre estómago (pH 2) e intestino (pH 6,5)',
      [
        'Consideramos un ácido débil hipotético HA con pK_a = 4,0 (retomando Henderson-Hasselbalch de QF-201: pH = pK_a + log₁₀([A⁻]/[HA])).',
        'En el estómago (pH = 2,0): log₁₀([A⁻]/[HA]) = −2 → [A⁻]/[HA] = 0,01 (99 % no ionizado, más lipofílico).',
        'En el intestino delgado (pH = 6,5): log₁₀([A⁻]/[HA]) = +2,5 → [A⁻]/[HA] = 316 (predomina la forma ionizada A⁻).',
        'Matiz fisiológico esencial: aunque en el estómago predomina la forma neutra, la inmensa área superficial (~200 m²), el mayor tiempo de tránsito y el flujo sanguíneo del intestino delgado hacen que la mayor parte de la absorción ocurra allí de todos modos.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: relación entre vaciamiento gástrico, secreción biliar y absorción lipofílica',
    context:
      'En una actividad conceptual se compara el tránsito simulado de una comida rica en lípidos frente a ayuno con agua sola, evaluando cómo cambian pH duodenal, secreción biliar y vaciamiento gástrico.',
    analysis:
      'La presencia de grasas en el duodeno libera CCK, que retrasa el vaciamiento gástrico, contrae la vesícula biliar e incrementa la liberación de sales biliares y lipasa pancreática. La formación de micelas mixtas aumenta drásticamente la solubilización aparente de sustancias lipofílicas y estimula el transporte linfático mediante quilomicrones, mientras que el bicarbonato inducido por secretina neutraliza el ácido gástrico.',
    decision:
      'Al estudiar la interacción entre alimentos y sustancias orales en cursos posteriores de Biofarmacia, recuerda evaluar simultáneamente vaciamiento gástrico, solubilización micelar, pH luminal y metabolismo de primer paso. Contenido estrictamente educativo.',
  },
  commonErrors: [
    [
      'Suponer que los ácidos débiles se absorben mayoritariamente en el estómago solo por estar no ionizados',
      'La superficie absortiva intestinal (vellosidades y microvellosidades) supera por órdenes de magnitud a la gástrica, compensando con creces una menor fracción neutra.',
    ],
    [
      'Confundir las funciones de secretina y colecistoquinina (CCK)',
      'La secretina responde al ácido duodenal y promueve secreción ductal de HCO₃⁻; la CCK responde a lípidos/proteínas y estimula enzimas acinares, contracción vesicular y retardo del vaciamiento gástrico.',
    ],
    [
      'Olvidar que los quilomicrones lipídicos eluden inicialmente la vena porta',
      'Glucosa y aminoácidos drenan por la vena porta hacia el hígado; los triglicéridos de cadena larga salen por los capilares linfáticos (lacteales) y entran a la sangre sistémica por el conducto torácico.',
    ],
  ],
  practice: [
    [
      'Calcula la fracción sistémica conceptual F si F_a = 0,90, F_g = 0,90 y la extracción hepática de primer paso E_h = 0,40 (recuerda F_h = 1 − E_h).',
      'F_h = 1 − 0,40 = 0,60. Entonces F = 0,90 × 0,90 × 0,60 = 0,486 (48,6 %).',
    ],
    [
      '¿Qué consecuencia tendría la ausencia de enteropeptidasa en el borde en cepillo duodenal sobre la digestión de proteínas?',
      'No se activaría el tripsinógeno pancreático en tripsina; como la tripsina activa a los demás zimógenos pancreáticos (quimiotripsinógeno, proelastasa, procarboxipeptidasas), caería gravemente la digestión proteica.',
    ],
    [
      'Explica por qué la inhibición de la bomba H⁺/K⁺-ATPasa gástrica reduce la secreción ácida independientemente de si el estímulo fue histamina, gastrina o ACh.',
      'Porque la bomba H⁺/K⁺-ATPasa es la vía final común apical de secreción de protones en la célula parietal, aguas abajo de las señales de H₂, CCK-B y M₃.',
    ],
  ],
  unitSummary:
    'El sistema digestivo coordina motilidad entérica, secreciones ácidas/bicarbonatadas/biliares y transporte epitelial en ~200 m² de mucosa para absorber nutrientes por vía portal o linfática. El hígado integra ese flujo mediante síntesis proteica, bilis y metabolismo de primer paso (F = F_a·F_g·F_h).',
  takeaway:
    'La absorción oral no depende solo de cruzar la membrana: es el resultado acoplado de tránsito, pH, solubilización biliar, superficie vellositaria y escape al primer paso.',
  feedback:
    'Ya estás listo para el capítulo final, donde integramos metabolismo energético, termorregulación, ayuno, ejercicio y el puente directo hacia Farmacología General.',
  sources: [SRC_OPENSTAX_AP, SRC_STATPEARLS_RENAL, SRC_UCHILE_QF],
};

const U4_C2: Lesson = {
  systemsPhysioVisual: 'glucose_insulin_curve',
  goal:
    'Integrar el metabolismo energético (insulina/glucagón en estado absortivo y ayuno), la termorregulación, el balance hídrico y la respuesta coordinada al ejercicio como puente conceptual entre fisiología de sistemas y farmacología.',
  opening:
    'En este capítulo culminamos QF-404 reuniendo todos los sistemas estudiados durante las 16 semanas. El organismo nunca opera por compartimentos aislados: cuando comes, ayunas, corres o sufres estrés térmico, los sistemas cardiovascular, respiratorio, renal, nervioso, endocrino y digestivo actúan como una red acoplada. Dominar esta visión integradora es la llave que abre QF-501 (Bioquímica) y QF-503 (Farmacología General) en el semestre V.',
  sections: [
    [
      '1. Homeostasis de la glucosa: estado absortivo versus ayuno',
      'Los islotes pancreáticos funcionan como sensores metabólicos continuos: las células β secretan insulina cuando la glucemia aumenta (captación de glucosa vía GLUT2, mayor razón ATP/ADP, cierre de canales K_ATP, entrada de Ca²⁺ y exocitosis), mientras que las células α secretan glucagón cuando la glucemia desciende. La insulina promueve el almacenamiento energético (inserción de GLUT4 en músculo esquelético y tejido adiposo, glucogénesis hepática/muscular y lipogénesis) e inhibe la lipólisis y gluconeogénesis.',
      'Durante el ayuno progresivo cae la relación insulina/glucagón. En las primeras horas (ayuno temprano), el glucagón y la adrenalina sostienen la glucemia (~70–90 mg/dL) mediante glucogenólisis hepática. Tras ~12–24 horas, al agotarse el glucógeno hepático, predominan la gluconeogénesis (a partir de lactato, glicerol y aminoácidos glucogénicos) y la lipólisis; en ayunos prolongados el hígado genera cuerpos cetónicos que reducen la dependencia cerebral de glucosa y preservan masa proteica.',
    ],
    [
      '2. Balance energético, cociente respiratorio y termorregulación',
      'La energía química contenida en los nutrientes se convierte en ATP y calor (la eficiencia mecánica humana ronda 20–25 %; el resto se disipa como calor metabólico). El cociente respiratorio R = V̇CO₂ / V̇O₂ refleja el sustrato predominante: oxidación pura de glucosa produce R = 6/6 = 1,00; lípidos típicos rondan R ≈ 0,70; y una dieta mixta en reposo se sitúa cerca de R ≈ 0,80–0,85.',
      'El centro termorregulador reside en el área preóptica del hipotálamo anterior, que integra receptores centrales y periféricos. Ante hipertermia activa vasodilatación cutánea (aumenta pérdidas por radiación y convección) y sudoración (enfriamiento evaporativo, único mecanismo efectivo cuando la temperatura ambiental supera la cutánea). Ante frío dispara vasoconstricción cutánea, piloerección y termogénesis por escalofrío (contracción muscular involuntaria). La fiebre difiere de la hipertermia clásica porque eleva transitoriamente el punto de ajuste hipotalámico.',
    ],
    [
      '3. Respuesta sistémica integrada al ejercicio físico',
      'El ejercicio aeróbico ilustra la máxima cooperación interorgánica: (a) corteza motora y comando central elevan precozmente la actividad simpática y atenúan el vago; (b) aumenta GC por mayor FC, contractilidad y retorno venoso (bomba muscular y venoconstricción), mientras la vasodilatación metabólica local reduce la RVS muscular; (c) la ventilación alveolar se ajusta a la mayor producción de CO₂ manteniendo P_aCO₂ casi estable y desplazando la curva de Hb a la derecha; (d) el glucagón y las catecolaminas sostienen la glucemia frente a la captación muscular de glucosa independiente de insulina (translocación de GLUT4 por contracción); y (e) el riñón conserva agua y Na⁺ (SRAA/ADH) mientras el hipotálamo disipa el calor excedente por sudoración.',
    ],
    [
      '4. Puente conceptual fisiología–farmacología (preparación para Semestre V)',
      'La farmacología no inventa funciones celulares nuevas: modula la intensidad o dirección de procesos fisiológicos preexistentes. Un agente agonista, antagonista o inhibidor enzimático desencadena cascadas sistémicas y reflejos homeostáticos compensatorios que explican tanto su eficacia como sus efectos adversos. Por ejemplo, bajar bruscamente la RVS puede gatillar taquicardia barorrefleja y activación compensatoria del SRAA; una reducción de la TFG altera la excreción de solutos hidrofílicos; y la alteración del eje endocrino modifica la sensibilidad tisular durante días o semanas.',
      'En síntesis, todo el recorrido QF-204 → QF-304 → QF-404 construye un mapa causal multiescala: desde organelos y canales iónicos hasta el organismo regulado. Esta base te permitirá razonar farmacodinamia y farmacocinética en semestres superiores con rigor científico y criterio preventivo.',
    ],
  ],
  table: {
    caption: 'Comparación de respuestas metabólicas y sistémicas entre estado absortivo, ayuno y ejercicio',
    rows: [
      ['Eje o sistema', 'Posprandial (absortivo) vs. ayuno', 'Ejercicio aeróbico moderado'],
      ['Insulina / glucagón', 'Alta (insulina) en ingesta; baja (glucagón/cortisol) en ayuno', 'Baja (↑ glucagón y catecolaminas)'],
      ['Hígado (glucosa)', 'Glucogénesis/lipogénesis → glucogenólisis/gluconeogénesis en ayuno', 'Glucogenólisis y gluconeogénesis activas'],
      ['Músculo esquelético', 'GLUT4 insulínico en ingesta; ácidos grasos en ayuno', 'Captación GLUT4 por contracción + β-oxidación'],
      ['Cardiorrespiratorio', 'Flujo esplácnico mayor posprandial; GC y V_A estables en ayuno', '↑↑ GC (redirección muscular), ↑ V_A y efecto Bohr'],
      ['Renal e hídrico', 'Eliminación balanceada; retención gradual según hidratación', '↓ Flujo renal relativo, ↑ ADH/SRAA y sudoración'],
    ],
  },
  examples: [
    [
      'Análisis cuantitativo del cociente respiratorio (R) y cambio de sustrato',
      [
        'Oxidación completa de glucosa: C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O → R = 6 / 6 = 1,00.',
        'Oxidación representativa de ácido palmítico (lípido): C₁₆H₃₂O₂ + 23 O₂ → 16 CO₂ + 16 H₂O → R = 16 / 23 = 0,696 (~0,70).',
        'En una medición educativa en ayuno se observa V̇O₂ = 250 mL/min y V̇CO₂ = 195 mL/min → R = 195 / 250 = 0,78 (mezcla con mayor proporción de oxidación lipídica).',
        'Durante ejercicio intenso con mayor uso de glucógeno muscular, si V̇O₂ = 1200 mL/min y V̇CO₂ = 1140 mL/min → R = 1140 / 1200 = 0,95 (predominio de carbohidratos).',
      ],
    ],
    [
      'Comparación de perfiles simulados de glucemia (0–180 min) frente a carga intermedia',
      [
        'En el modelo interactivo con carga intermedia: perfil «Normal» alcanza un pico moderado (~136,0 mg/dL cerca de los 35 min) y retorna prácticamente al nivel basal (~91,9 mg/dL) hacia los 180 min gracias a la secreción bifásica de insulina.',
        'Perfil «Resistencia insulínica conceptual»: parte de una basal mayor (~112 mg/dL), alcanza un pico más alto y tardío (~176,8 mg/dL hacia los 60 min) y permanece elevado (~138,3 mg/dL) a los 180 min.',
        'Perfil «Ayuno tamponado por glucagón»: se mantiene estable alrededor de ~81,5 mg/dL sin picos posprandiales.',
        'Interpretación: la forma de la curva (altura, tiempo al pico y retorno basal) refleja la eficacia integrada entre secreción β-pancreática, captación GLUT4 periférica y supresión de producción hepática de glucosa.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo integrador: respuesta sistémica ante estrés térmico con deshidratación leve',
    context:
      'Se analiza el escenario ficticio de un trabajador que realiza esfuerzo moderado en ambiente caluroso (36 °C) durante 90 minutos sin reposición hídrica suficiente.',
    analysis:
      'La termorregulación desvía flujo sanguíneo a la piel (vasodilatación cutánea) y activa sudoración evaporativa, generando pérdida de agua y Na⁺. La caída del volumen plasmático reduce el VFD (menor precarga) y el VS, activando simultáneamente el barorreflejo (↑ FC, vasoconstricción esplácnica/renal), la sed, la ADH (orina concentrada) y el SRAA (retención de Na⁺). Si además hay esfuerzo muscular intenso, piel y músculo compiten por un gasto cardíaco limitado.',
    decision:
      'Este cierre integrador demuestra cómo un único estrés ambiental moviliza de forma simultánea corazón, pulmón, riñón, hipotálamo, glándulas suprarrenales y metabolismo. Contenido puramente formativo; no sustituye guías de salud ocupacional ni manejo clínico.',
  },
  commonErrors: [
    [
      'Confundir fiebre con hipertermia por falla de disipación',
      'En la fiebre, pirógenos y prostaglandinas elevan el punto de ajuste hipotalámico (el cuerpo siente frío y genera escalofríos); en la hipertermia ambiental o por golpe de calor el punto de ajuste es normal pero se supera la capacidad de disipación.',
    ],
    [
      'Pensar que el músculo esquelético en ejercicio depende exclusivamente de la insulina para captar glucosa',
      'Durante la contracción muscular se activa la vía AMPK/Ca²⁺ que trasloca vesículas GLUT4 a la membrana de manera independiente de la insulina.',
    ],
    [
      'Tratar cada sistema fisiológico como un silo aislado al analizar respuestas farmacológicas',
      'Modificar una sola variable (por ejemplo, RVS o volumen circulante) activa siempre arcos reflejos compensatorios (barorreflejo, SRAA, ADH) que remodelan la respuesta neta del organismo.',
    ],
  ],
  practice: [
    [
      'Un registro educativo de calorimetría indirecta mide V̇O₂ = 260 mL/min y V̇CO₂ = 208 mL/min. Calcula R e interpreta el sustrato predominante.',
      'R = 208 / 260 = 0,80. Corresponde a una mezcla metabólica equilibrada entre carbohidratos (~0,7–1,0) y lípidos típica de reposo.',
    ],
    [
      'Enumera la cascada molecular básica por la cual la glucosa elevada induce liberación de insulina en la célula β pancreática.',
      'Entrada de glucosa vía GLUT2 → metabolismo oxidativo y ↑ ATP/ADP → cierre de canales K_ATP → despolarización de membrana → apertura de canales Ca²⁺ dependientes de voltaje → exocitosis de vesículas de insulina.',
    ],
    [
      '¿Qué dos mecanismos compensatorios actúan en minutos y en horas, respectivamente, cuando una pérdida de sudor reduce el volumen plasmático?',
      'En minutos: arco barorreflejo (↑ FC, contractilidad y vasoconstricción α₁ para sostener la PAM). En horas: activación del SRAA (aldosterona retiene Na⁺), ADH (AQP2 retienen agua) y sed hipotalámica.',
    ],
  ],
  unitSummary:
    'La homeostasis sistémica coordina la energía (insulina/glucagón, cociente R), la temperatura (hipotálamo anterior), el agua corporal y la respuesta al ejercicio mediante la interacción continua entre los sistemas cardiovascular, respiratorio, renal, nervioso, endocrino y digestivo. Este marco constituye el puente directo hacia Bioquímica y Farmacología General.',
  takeaway:
    'El organismo humano responde como una red con retroalimentación: toda perturbación local activa ajustes compensatorios en múltiples sistemas.',
  feedback:
    'Has completado los 8 capítulos de QF-404 — Fisiología de Sistemas. Revisa los diagramas interactivos y rinde las evaluaciones de unidad y el examen final semestral.',
  sources: [SRC_OPENSTAX_AP, SRC_STATPEARLS_CV, SRC_STATPEARLS_RAAS, SRC_UCHILE_QF],
};

// ---------------------------------------------------------------------------
// Evaluaciones de unidad (4 × 5 = 20 Q, balanceadas exactamente [5,5,5,5])
// ---------------------------------------------------------------------------

const U1_EVAL: EvalQuestion[] = [
  {
    id: 'qf404-u1-q1',
    domain: 'Conocimiento',
    question: 'Durante la fase de contracción isovolumétrica del ventrículo izquierdo:',
    options: [
      'Las válvulas AV y semilunares permanecen cerradas mientras la presión sube rápidamente.',
      'La válvula aórtica se abre de inmediato y comienza la eyección sistólica.',
      'La válvula mitral permanece abierta permitiendo el llenado ventricular pasivo.',
      'El volumen ventricular desciende hasta alcanzar el volumen telesistólico.',
    ],
    correct: 0,
    explanation:
      'Al cerrarse la válvula mitral (S₁) y mantenerse aún cerrada la aórtica, la presión aumenta con volumen constante igual al VFD.',
  },
  {
    id: 'qf404-u1-q2',
    domain: 'Cálculo',
    question: 'Con FC = 80 lpm, VFD = 125 mL y VFS = 55 mL, ¿cuál es el gasto cardíaco aproximado?',
    options: ['4,40 L/min', '5,60 L/min', '7,00 L/min', '10,00 L/min'],
    correct: 1,
    explanation: 'VS = 125 − 55 = 70 mL. GC = (80 × 70) / 1000 = 5,60 L/min.',
  },
  {
    id: 'qf404-u1-q3',
    domain: 'Cálculo',
    question:
      'Según la ley de Poiseuille (flujo laminar y longitud/viscosidad constantes), si el radio de una arteriola disminuye a la mitad, su resistencia:',
    options: [
      'Se duplica (×2).',
      'Se cuadruplica (×4).',
      'Se multiplica por dieciséis (×16).',
      'Permanece constante porque solo depende de la longitud.',
    ],
    correct: 2,
    explanation: 'R es inversamente proporcional a r⁴: 1 / (0,5)⁴ = 1 / 0,0625 = 16.',
  },
  {
    id: 'qf404-u1-q4',
    domain: 'Cálculo',
    question: 'Si FR = 20 /min, V_T = 300 mL y V_D = 150 mL, la ventilación alveolar efectiva (V_A) es:',
    options: ['1,50 L/min', '2,00 L/min', '6,00 L/min', '3,00 L/min'],
    correct: 3,
    explanation: 'V_A = 20 × (300 − 150) / 1000 = 20 × 0,15 = 3,00 L/min (aunque V_E sea 6,00 L/min).',
  },
  {
    id: 'qf404-u1-q5',
    domain: 'Interpretación',
    question: 'La vasoconstricción hipóxica pulmonar cumple la función fisiológica de:',
    options: [
      'Desviar la perfusión sanguínea hacia alvéolos mejor ventilados para proteger la relación V/Q.',
      'Aumentar el flujo en alvéolos colapsados para favorecer el cortocircuito (shunt).',
      'Eliminar por completo la resistencia vascular pulmonar durante el reposo.',
      'Disminuir la afinidad de la hemoglobina por el oxígeno mediante el efecto Bohr.',
    ],
    correct: 0,
    explanation:
      'A diferencia de la vasodilatación hipóxica sistémica, la circulación pulmonar contrae arteriolas de unidades poco ventiladas para redirigir sangre hacia zonas funcionales.',
  },
];

const U2_EVAL: EvalQuestion[] = [
  {
    id: 'qf404-u2-q1',
    domain: 'Cálculo',
    question: 'Con P_CG = 55 mmHg, P_CB = 15 mmHg, π_CG = 30 mmHg y K_f = 12,5 mL/(min·mmHg), la TFG estimada es:',
    options: ['85 mL/min', '125 mL/min', '180 mL/min', '250 mL/min'],
    correct: 1,
    explanation: 'PNF = 55 − (15 + 30) = 10 mmHg; TFG = 12,5 × 10 = 125 mL/min.',
  },
  {
    id: 'qf404-u2-q2',
    domain: 'Interpretación',
    question: 'Una sustancia filtrada libremente con aclaramiento Cl = 240 mL/min cuando la TFG es 120 mL/min indica:',
    options: [
      'Reabsorción tubular neta completa.',
      'Ausencia de paso por el glomérulo.',
      'Secreción tubular neta predominante.',
      'Equilibrio idéntico al de la inulina.',
    ],
    correct: 2,
    explanation: 'Cl / TFG = 240 / 120 = 2,0 (> 1,15), lo que evidencia secreción tubular neta adicional a la filtración.',
  },
  {
    id: 'qf404-u2-q3',
    domain: 'Conocimiento',
    question: 'La hormona antidiurética (ADH) aumenta la reabsorción de agua libre en el túbulo colector mediante:',
    options: [
      'Bloqueo de la bomba Na⁺/K⁺-ATPasa en el glomérulo.',
      'Inhibición de la reabsorción de urea en el asa ascendente gruesa.',
      'Activación directa de receptores β₁ en la arteriola aferente.',
      'Unión a receptores V₂ e inserción de acuaporinas-2 (AQP2) en la membrana apical.',
    ],
    correct: 3,
    explanation: 'Los receptores V₂ elevan AMPc/PKA y promueven la translocación apical de AQP2 hacia la luz del colector.',
  },
  {
    id: 'qf404-u2-q4',
    domain: 'Conocimiento',
    question: '¿Cuál es el efecto fisiológico directo de la aldosterona sobre el túbulo distal tardío y colector?',
    options: [
      'Aumentar la reabsorción de Na⁺ y favorecer la excreción de K⁺ y H⁺.',
      'Promover la excreción renal masiva de Na⁺ y agua libre.',
      'Inhibir la inserción de canales ENaC y retener K⁺.',
      'Convertir directamente angiotensinógeno en angiotensina I.',
    ],
    correct: 0,
    explanation: 'La aldosterona induce canales ENaC y Na⁺/K⁺-ATPasa, reabsorbiendo Na⁺ y facilitando la secreción de K⁺ y H⁺.',
  },
  {
    id: 'qf404-u2-q5',
    domain: 'Cálculo',
    question: 'Según Henderson-Hasselbalch, en una acidosis metabólica simple ([HCO₃⁻] = 16 mEq/L, P_aCO₂ = 40 mmHg), el pH arterial ronda:',
    options: ['7,40', '7,23', '7,55', '6,85'],
    correct: 1,
    explanation: 'pH = 6,1 + log₁₀(16 / [0,03 × 40]) = 6,1 + log₁₀(13,33) ≈ 6,1 + 1,125 = 7,23.',
  },
];

const U3_EVAL: EvalQuestion[] = [
  {
    id: 'qf404-u3-q1',
    domain: 'Conocimiento',
    question: '¿Qué evento desencadena directamente la fusión de vesículas sinápticas en el terminal presináptico?',
    options: [
      'La salida masiva de K⁺ durante la repolarización.',
      'La hidrólisis directa de acetilcolina en la hendidura.',
      'La entrada de Ca²⁺ por canales dependientes de voltaje.',
      'La unión de neurotransmisor a receptores nucleares.',
    ],
    correct: 2,
    explanation: 'La despolarización abre canales de Ca²⁺ voltaje-dependientes; el influjo de Ca²⁺ activa el complejo SNARE y la exocitosis.',
  },
  {
    id: 'qf404-u3-q2',
    domain: 'Conocimiento',
    question: 'En la respuesta simpática aguda, la vasodilatación en el músculo esquelético y la broncodilatación se median por receptores:',
    options: ['α₁-adrenérgicos', 'M₂-muscarínicos', 'N_M-nicotínicos', 'β₂-adrenérgicos'],
    correct: 3,
    explanation: 'Los receptores β₂ (acoplados a G_s/AMPc) relajan músculo liso bronquial y arteriolar del músculo esquelético.',
  },
  {
    id: 'qf404-u3-q3',
    domain: 'Conocimiento',
    question: '¿Qué neurotransmisor liberan TODAS las neuronas preganglionares (tanto simpáticas como parasimpáticas)?',
    options: ['Acetilcolina sobre receptores nicotínicos N_N', 'Noradrenalina sobre receptores α₁', 'Adrenalina sobre receptores β₁', 'GABA sobre receptores ionotrópicos'],
    correct: 0,
    explanation: 'Tanto la rama simpática como la parasimpática emplean ACh en el ganglio autónomo sobre receptores nicotínicos N_N.',
  },
  {
    id: 'qf404-u3-q4',
    domain: 'Interpretación',
    question: 'Un perfil simulado con TSH muy elevada y T₄ libre baja corresponde característicamente a:',
    options: [
      'Hipertiroidismo primario.',
      'Hipofunción tiroidea primaria.',
      'Supresión por exceso exógeno de T₄.',
      'Equilibrio basal eutiroideo.',
    ],
    correct: 1,
    explanation: 'La falla glandular primaria reduce T₄ libre, elimina el freno negativo y eleva compensatoriamente la TSH hipofisaria.',
  },
  {
    id: 'qf404-u3-q5',
    domain: 'Caso aplicado',
    question: 'La exposición prolongada a corticoides exógenos tiende a producir sobre el eje hipotálamo-hipófisis-suprarrenal:',
    options: [
      'Elevación sostenida de CRH y ACTH.',
      'Hiperplasia autónoma de la corteza suprarrenal.',
      'Inhibición de CRH/ACTH y supresión de la producción endógena de cortisol.',
      'Ausencia de cualquier efecto sobre la hipófisis.',
    ],
    correct: 2,
    explanation: 'El exceso sostenido de señal glucocorticoide ejerce retroalimentación negativa central que apaga CRH, ACTH y la secreción endógena.',
  },
];

const U4_EVAL: EvalQuestion[] = [
  {
    id: 'qf404-u4-q1',
    domain: 'Conocimiento',
    question: 'La hormona duodenal secretina es estimulada principalmente por la acidez luminal y promueve:',
    options: [
      'La secreción de HCl por la célula parietal.',
      'La contracción súbita del esfínter pilórico para vaciar grasas.',
      'La producción directa de quilomicrones en el colon.',
      'La secreción ductal pancreática rica en bicarbonato (HCO₃⁻).',
    ],
    correct: 3,
    explanation: 'La secretina neutraliza el quimo ácido estimulando la secreción pancreática y biliar rica en HCO₃⁻.',
  },
  {
    id: 'qf404-u4-q2',
    domain: 'Conocimiento',
    question: 'Los productos lipídicos de cadena larga reesterificados en el enterocito abandonan la vellosidad intestinal principalmente como:',
    options: [
      'Quilomicrones hacia la circulación linfática (lacteales).',
      'Glucosa libre hacia la vena porta por GLUT2.',
      'Aminoácidos neutros mediante PEPT1.',
      'Complejos unidos a albúmina directo al túbulo renal.',
    ],
    correct: 0,
    explanation: 'Los quilomicrones ingresan a los lacteales linfáticos y eluden inicialmente el primer paso portal.',
  },
  {
    id: 'qf404-u4-q3',
    domain: 'Cálculo',
    question: 'Si una molécula oral presenta F_a = 0,80, F_g = 0,75 y F_h = 0,50, su disponibilidad sistémica conceptual es:',
    options: ['0,50 (50 %)', '0,30 (30 %)', '0,68 (68 %)', '0,80 (80 %)'],
    correct: 1,
    explanation: 'F = F_a × F_g × F_h = 0,80 × 0,75 × 0,50 = 0,30 (30 %).',
  },
  {
    id: 'qf404-u4-q4',
    domain: 'Cálculo',
    question: 'En una calorimetría indirecta educativa con V̇O₂ = 250 mL/min y V̇CO₂ = 200 mL/min, el cociente respiratorio R vale:',
    options: ['0,60', '1,25', '0,80', '1,00'],
    correct: 2,
    explanation: 'R = V̇CO₂ / V̇O₂ = 200 / 250 = 0,80, típico de una dieta mixta en reposo.',
  },
  {
    id: 'qf404-u4-q5',
    domain: 'Interpretación',
    question: '¿Por qué el músculo esquelético incrementa su captación de glucosa durante el ejercicio pese a que cae la insulina?',
    options: [
      'Porque el glucagón bloquea GLUT2 en el cerebro.',
      'Porque los riñones transforman lactato en insulina.',
      'Porque el cortisol abre poros pasivos inespecíficos.',
      'Porque la contracción muscular promueve translocación independiente de insulina de GLUT4.',
    ],
    correct: 3,
    explanation: 'El aumento de Ca²⁺ y la vía AMPK durante la contracción mueven vesículas GLUT4 hacia el sarcolema sin requerir insulina.',
  },
];

// ---------------------------------------------------------------------------
// Examen final semestral (12 Q, balanceadas exactamente [3,3,3,3])
// ---------------------------------------------------------------------------

export const QF404_FINAL_EXAM: EvalQuestion[] = [
  {
    id: 'qf404-final-q1',
    domain: 'Cálculo',
    question: 'Con GC = 5,0 L/min y RVS = 18 URP (asumiendo PVC ≈ 0 mmHg), la PAM estimada se sitúa cerca de:',
    options: ['90 mmHg', '60 mmHg', '120 mmHg', '45 mmHg'],
    correct: 0,
    explanation: 'PAM ≈ GC × RVS = 5,0 × 18 = 90 mmHg.',
  },
  {
    id: 'qf404-final-q2',
    domain: 'Interpretación',
    question: 'Ante un descenso agudo de la presión arterial media, el arco barorreflejo genera:',
    options: [
      'Aumento del tono vagal y caída de la frecuencia cardíaca.',
      'Reducción del tono vagal y aumento simpático (↑ FC, contractilidad y RVS).',
      'Vasodilatación arteriolar generalizada para bajar aún más la poscarga.',
      'Inhibición completa de la descarga simpática hacia las venas.',
    ],
    correct: 1,
    explanation: 'La menor descarga carotídea/aórtica desinhibe el centro simpático y frena el tono parasimpático para restaurar la PAM.',
  },
  {
    id: 'qf404-final-q3',
    domain: 'Interpretación',
    question: 'Cuando un paciente simulado duplica su FR y reduce su V_T a la mitad (manteniendo V_E = 7,0 L/min y V_D = 150 mL):',
    options: [
      'La ventilación alveolar V_A se duplica.',
      'La ventilación alveolar V_A permanece idéntica.',
      'La ventilación alveolar V_A cae marcadamente porque crece la fracción de espacio muerto.',
      'La presión de vapor de agua alveolar desciende a cero.',
    ],
    correct: 2,
    explanation: 'V_A = FR × (V_T − V_D); al acercarse V_T al valor fijo de V_D (150 mL), gran parte de cada respiración se pierde en las vías de conducción.',
  },
  {
    id: 'qf404-final-q4',
    domain: 'Interpretación',
    question: '¿Qué maniobra fisiológica tiende a reducir de manera más directa la presión hidrostática capilar glomerular (P_CG) y la TFG?',
    options: [
      'Vasodilatación marcada de la arteriola aferente.',
      'Constricción moderada de la arteriola eferente.',
      'Reducción de la presión oncótica plasmática (π_CG).',
      'Vasoconstricción intensa de la arteriola aferente.',
    ],
    correct: 3,
    explanation: 'La constricción aferente reduce el flujo y la presión que llegan al capilar glomerular, disminuyendo PNF y TFG.',
  },
  {
    id: 'qf404-final-q5',
    domain: 'Cálculo',
    question: 'Si una sustancia filtrada libremente presenta U = 100 mg/dL, V̇ = 1,0 mL/min, P = 2,0 mg/dL y la TFG es 125 mL/min, ¿qué predomina?',
    options: [
      'Reabsorción tubular neta (Cl = 50 mL/min < TFG).',
      'Secreción tubular neta intensa.',
      'Filtración idéntica a inulina sin modificación tubular.',
      'Ausencia total de filtración glomerular.',
    ],
    correct: 0,
    explanation: 'Cl = (100 × 1,0) / 2,0 = 50 mL/min. Como 50 / 125 = 0,40 (< 0,85), predomina la reabsorción neta.',
  },
  {
    id: 'qf404-final-q6',
    domain: 'Interpretación',
    question: '¿Cuál es la respuesta compensatoria esperada frente a una acidosis metabólica simple?',
    options: [
      'Hipoventilación alveolar para elevar P_aCO₂.',
      'Hiperventilación alveolar refleja para reducir P_aCO₂.',
      'Disminución renal máxima de la reabsorción de HCO₃⁻.',
      'Retención aislada de ácido láctico en el túbulo colector.',
    ],
    correct: 1,
    explanation: 'Al bajar [HCO₃⁻], los quimiorreceptores aumentan la ventilación alveolar para reducir P_aCO₂ y acercar el cociente HCO₃⁻/P_aCO₂ a 20.',
  },
  {
    id: 'qf404-final-q7',
    domain: 'Conocimiento',
    question: 'Un aumento del tono parasimpático vagal sobre el corazón actúa principalmente mediante:',
    options: [
      'Noradrenalina sobre receptores β₁ aumentando la corriente I_f.',
      'Acetilcolina sobre receptores nicotínicos N_M acelerando la sístole.',
      'Acetilcolina sobre receptores M₂ enlenteciendo la frecuencia del nodo SA.',
      'Adrenalina sobre receptores α₁ en el pericardio.',
    ],
    correct: 2,
    explanation: 'El vago libera ACh sobre receptores muscarínicos M₂ (G_i) en los nodos SA y AV, reduciendo FC y velocidad de conducción.',
  },
  {
    id: 'qf404-final-q8',
    domain: 'Interpretación',
    question: 'En un perfil conceptual de hipertiroidismo primario (secreción tiroidea autónoma excesiva), se espera encontrar:',
    options: [
      'TSH elevada y T₄ libre baja.',
      'TSH normal-alta y ausencia de retroalimentación.',
      'TSH elevada y T₄ libre elevada en todos los casos primarios.',
      'TSH suprimida (baja) y T₄ libre elevada.',
    ],
    correct: 3,
    explanation: 'El exceso autónomo de T₃/T₄ frena intensamente al hipotálamo y la hipófisis mediante retroalimentación negativa larga.',
  },
  {
    id: 'qf404-final-q9',
    domain: 'Conocimiento',
    question: '¿Qué diferencia central existe entre la regulación principal del cortisol y la de la aldosterona?',
    options: [
      'El cortisol depende del eje CRH–ACTH; la aldosterona responde prioritariamente al SRAA y al K⁺ plasmático.',
      'Ambos dependen exclusivamente de la secreción de TSH.',
      'La aldosterona se produce en la médula suprarrenal y el cortisol en la neurohipófisis.',
      'Ninguno ejerce efectos sobre receptores intracelulares.',
    ],
    correct: 0,
    explanation: 'La zona fasciculada (cortisol) está bajo control CRH–ACTH; la zona glomerulosa (aldosterona) responde sobre todo a Ang II y K⁺.',
  },
  {
    id: 'qf404-final-q10',
    domain: 'Conocimiento',
    question: 'La mayor parte de la absorción oral de nutrientes y moléculas débiles ocurre en el intestino delgado debido principalmente a:',
    options: [
      'Ausencia completa de enzimas digestivas y flujo sanguíneo.',
      'Su enorme superficie absortiva (pliegues, vellosidades y microvellosidades) y amplio tiempo de contacto.',
      'Su pH luminal igual a 1,5 en todos sus segmentos.',
      'La carencia de barrera epitelial en el duodeno.',
    ],
    correct: 1,
    explanation: 'El área de ~200 m², el tránsito prolongado y la abundante perfusión portal dominan la absorción intestinal.',
  },
  {
    id: 'qf404-final-q11',
    domain: 'Caso aplicado',
    question: 'Durante el ayuno progresivo, ¿qué cambio hormonal sostiene la glucemia basal para proteger al sistema nervioso central?',
    options: [
      'Incremento sostenido de insulina y supresión total de glucagón.',
      'Cese inmediato de toda glucogenólisis hepática.',
      'Descenso de la razón insulina/glucagón con activación de glucogenólisis y gluconeogénesis hepáticas.',
      'Transformación directa de cuerpos cetónicos en glucosa por el glomérulo.',
    ],
    correct: 2,
    explanation: 'La caída de insulina y el aumento de glucagón mantienen la producción hepática de glucosa y movilizan lípidos.',
  },
  {
    id: 'qf404-final-q12',
    domain: 'Caso aplicado',
    question: 'Ante un esfuerzo físico moderado en ambiente caluroso con sudoración abundante, la coordinación interorgánica incluye:',
    options: [
      'Supresión simultánea de ADH, SRAA y barorreflejo.',
      'Caída del gasto cardíaco con cierre completo de vasos cutáneos.',
      'Eliminación masiva de orina diluida por retiro de AQP2.',
      'Mayor FC, vasodilatación cutánea para enfriamiento evaporativo y activación de ADH/SRAA para conservar agua y Na⁺.',
    ],
    correct: 3,
    explanation: 'El hipotálamo disipa calor mediante piel/sudor mientras barorreflejo, ADH y SRAA sostienen presión arterial y volumen plasmático.',
  },
];

// ---------------------------------------------------------------------------
// Exportación principal de unidades y diccionario de lecciones QF-404
// ---------------------------------------------------------------------------

export const QF404_UNITS: UniversityUnit[] = [
  {
    unitNumber: 1,
    weeks: 'Semanas 1–4',
    title: 'Fisiología cardiovascular y respiratoria',
    summary:
      'Ciclo cardíaco y conducción eléctrica, gasto cardíaco (GC = FC × VS), hemodinámica y Poiseuille, barorreceptores, ventilación alveolar, intercambio/transporte de gases e integración V/Q.',
    chapters: [
      {
        title: 'Ciclo cardíaco, conducción eléctrica, gasto cardíaco y hemodinámica',
        lesson: U1_C1,
      },
      {
        title: 'Ventilación pulmonar, intercambio y transporte de gases e integración cardiorrespiratoria',
        lesson: U1_C2,
      },
    ],
    evaluation: U1_EVAL,
  },
  {
    unitNumber: 2,
    weeks: 'Semanas 5–8',
    title: 'Fisiología renal y equilibrio hidroelectrolítico',
    summary:
      'Organización funcional de la nefrona, filtración glomerular (Starling), manejo tubular, aclaramiento renal, balance de agua y electrolitos, eje SRAA, ADH y equilibrio ácido-base.',
    chapters: [
      {
        title: 'Nefrona, filtración glomerular, manejo tubular y aclaramiento renal',
        lesson: U2_C1,
      },
      {
        title: 'Agua y electrolitos, eje SRAA, ADH y equilibrio ácido-base',
        lesson: U2_C2,
      },
    ],
    evaluation: U2_EVAL,
  },
  {
    unitNumber: 3,
    weeks: 'Semanas 9–12',
    title: 'Fisiología nerviosa y endocrina',
    summary:
      'Organización del sistema nervioso, sinapsis química e integración, SNA simpático/parasimpático, regulación neuroendocrina, ejes hipotálamo-hipófisis y retroalimentación negativa.',
    chapters: [
      {
        title: 'Organización del sistema nervioso, sinapsis, SNA e integración sensorial-motora',
        lesson: U3_C1,
      },
      {
        title: 'Regulación neuroendocrina, ejes hipotálamo-hipófisis y retroalimentación hormonal',
        lesson: U3_C2,
      },
    ],
    evaluation: U3_EVAL,
  },
  {
    unitNumber: 4,
    weeks: 'Semanas 13–16',
    title: 'Fisiología digestiva, metabólica e integración sistémica',
    summary:
      'Motilidad y secreciones digestivas, digestión/absorción, eje hepatopancreático y primer paso, metabolismo energético (insulina/glucagón), termorregulación, ejercicio e integración con farmacología.',
    chapters: [
      {
        title: 'Motilidad, secreciones, digestión, absorción y función hepática y pancreática',
        lesson: U4_C1,
      },
      {
        title: 'Metabolismo energético, termorregulación, ayuno, ejercicio e integración sistémica',
        lesson: U4_C2,
      },
    ],
    evaluation: U4_EVAL,
  },
];

export const QF404_ALL_LESSONS: Lesson[] = QF404_UNITS.flatMap(u => u.chapters.map(c => c.lesson));
