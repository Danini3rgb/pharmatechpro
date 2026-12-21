import type { Lesson } from './lessons';
import type { EvalQuestion } from './unitSemesterAssessments';
import type { UniversityUnit } from './quimicaFarmaciaTrack';

const SRC_ALBERTS_TRANS = ['NCBI Bookshelf — Alberts et al., Membrane Transport & Electrical Properties', 'https://www.ncbi.nlm.nih.gov/books/NBK21044/'] as [string, string];
const SRC_ALBERTS_APOP = ['NCBI Bookshelf — Alberts et al., Programmed Cell Death (Apoptosis)', 'https://www.ncbi.nlm.nih.gov/books/NBK26873/'] as [string, string];
const SRC_ALBERTS_BOOK = ['NCBI Bookshelf — Alberts et al., Molecular Biology of the Cell (4th ed.)', 'https://www.ncbi.nlm.nih.gov/books/NBK21054/'] as [string, string];
const SRC_ALBERTS_COMP = ['NCBI Bookshelf — Alberts et al., The Compartmentalization of Cells', 'https://www.ncbi.nlm.nih.gov/books/NBK26907/'] as [string, string];
const SRC_OS_AP = ['OpenStax Anatomy & Physiology 2e — 12.4 The Action Potential', 'https://openstax.org/books/anatomy-and-physiology-2e/pages/12-4-the-action-potential'] as [string, string];
const SRC_OS_SYN = ['OpenStax Anatomy & Physiology 2e — 12.5 Communication Between Neurons', 'https://openstax.org/books/anatomy-and-physiology-2e/pages/12-5-communication-between-neurons'] as [string, string];
const SRC_OS_RESP = ['OpenStax Biology 2e — Ch. 7: Cellular Respiration', 'https://openstax.org/books/biology-2e/pages/7-introduction'] as [string, string];
const SRC_OS_COMM = ['OpenStax Biology 2e — Ch. 9: Cell Communication', 'https://openstax.org/books/biology-2e/pages/9-introduction'] as [string, string];
const SRC_EBI = ['EMBL-EBI Training — Molecular Building Blocks of Life', 'https://www.ebi.ac.uk/training/online/courses/molecular-building-blocks-life/'] as [string, string];
const SRC_UCHILE = ['Universidad de Chile — Química y Farmacia', 'https://quimica.uchile.cl/carreras/4977/quimica-y-farmacia'] as [string, string];

const u1c1: Lesson = {
  physioVisual: 'volume_homeostasis',
  goal: 'Explicar cuantitativamente el balance de agua y solutos entre compartimentos, diferenciar osmolaridad y tonicidad, y analizar los mecanismos de regulación de volumen celular (RVD y RVI).',
  opening: 'En QF-204 estudiaste la arquitectura de la membrana; ahora en Fisiología Celular analizamos cómo esa frontera mantiene un medio interno estable frente a un entorno cambiante. Las células animales carecen de pared rígida: un desajuste osmótico pequeño puede provocar hinchazón, retracción o disfunción irreversible si fallan sus sistemas reguladores de volumen.',
  sections: [
    [
      'Homeostasis intracelular y compartimentos líquidos',
      'El organismo mantiene el agua corporal en equilibrio dinámico entre el líquido intracelular (LIC, ~67 % del agua total, rico en K⁺, Mg²⁺ y fosfatos orgánicos) y el líquido extracelular (LEC, ~33 %, rico en Na⁺, Cl⁻ y HCO₃⁻). Esta asimetría no es equilibrio termodinámico sino un estado estacionario sostenido activamente por bombas iónicas.',
      'La presión osmótica teórica de una solución diluida se aproxima mediante la ecuación de van ’t Hoff: π = i·M·R·T, donde i es el factor de disociación (≈ 2 para NaCl ideal), M es la molaridad (mol/L), R = 8,314 J/(mol·K) o 0,08206 L·atm/(mol·K) y T es la temperatura absoluta en Kelvin (37 °C = 310,15 K). La osmolaridad se expresa en mOsm/L (i·M × 1.000).',
    ],
    [
      'Osmolaridad frente a tonicidad efectiva',
      'Osmolaridad es una propiedad física de la solución (concentración total de partículas osmóticamente activas). Tonicidad, en cambio, es un concepto fisiológico referido al cambio de volumen que experimenta una célula real al exponerse a esa solución. Solo los solutos no penetrantes (aquellos con coeficiente de reflexión σ ≈ 1, como NaCl en eritrocitos) sostienen gradientes osmóticos duraderos.',
      'Un soluto permeable (como la urea) aumenta la osmolaridad medida en un osmómetro, pero cruza lentamente la membrana y equilibra sus concentraciones a ambos lados, arrastrando agua hacia el interior y comportándose funcionalmente como una solución hipotónica si no hay otros solutos no penetrantes.',
    ],
    [
      'Regulación de volumen celular (RVD y RVI) y equilibrio Gibbs-Donnan',
      'Las proteínas intracelulares poseen carga negativa neta y no pueden cruzar la membrana plasmática, lo que tiende a retener cationes permeables y agua (efecto Gibbs-Donnan). La Na⁺/K⁺-ATPasa contrarresta esta tendencia exportando 3 Na⁺ por cada 2 K⁺ ingresados (estequiometría electrogénica neta que mantiene bajo el [Na⁺]_i y actúa como válvula osmótica).',
      'Ante estrés hipotónico agudo, la célula activa la disminución regulada de volumen (RVD): abre canales de K⁺ y Cl⁻ y transportadores de osmolitos orgánicos (como taurina) para expulsar solutos y agua. Ante estrés hipertónico, ejecuta el aumento regulado de volumen (RVI): activa cotransportadores como NKCC1 e intercambiadores NHE1/AE2 para incorporar Na⁺, K⁺ y Cl⁻ y recuperar agua.',
    ],
  ],
  table: {
    caption: 'Diferencias operativas entre osmolaridad, tonicidad y respuesta reguladora',
    rows: [
      ['Concepto / condición', 'Qué evalúa', 'Efecto sobre el volumen celular'],
      ['Osmolaridad (mOsm/L)', 'Concentración total de partículas (penetrantes + no penetrantes)', 'No predice por sí sola el volumen si hay solutos permeables'],
      ['Solución hipotónica', 'Menor concentración efectiva de solutos no penetrantes que el citosol', 'Entrada de agua → hinchazón → compensación RVD (salida K⁺/Cl⁻)'],
      ['Solución hipertónica', 'Mayor concentración efectiva de solutos no penetrantes que el citosol', 'Salida de agua → crenación → compensación RVI (entrada Na⁺/K⁺/Cl⁻)'],
    ],
  },
  examples: [
    [
      'Osmolaridad teórica de suero fisiológico NaCl 0,9 % p/v',
      [
        'Datos: 0,9 % p/v equivale a 9,0 g de NaCl por 1,0 L de solución. Masa molar NaCl = 58,44 g/mol; factor de disociación ideal i = 2 (Na⁺ + Cl⁻).',
        'Molaridad: M = 9,0 / 58,44 = 0,1540 mol/L (154,0 mmol/L).',
        'Osmolaridad teórica ideal: Osm = i × M × 1.000 = 2 × 154,0 = 308,0 mOsm/L (la osmolalidad fisiológica real es ligeramente menor, ~286–290 mOsm/kg, por interacción entre iones).',
        'Interpretación: dado que Na⁺ y Cl⁻ actúan efectivamente como impermeantes netos gracias a la bomba Na⁺/K⁺, NaCl 0,9 % es funcionalmente isotónico.',
      ],
    ],
    [
      'Presión osmótica de van ’t Hoff a 37 °C para 300 mOsm/L',
      [
        'Fórmula: π = c_osm · R · T, donde c_osm = 0,300 osmol/L, T = 37 + 273,15 = 310,15 K y R = 8,31446 J/(mol·K) (o 0,082057 L·atm/(mol·K)).',
        'En kilopascales (usando mol/L y R = 8,31446 kPa·L/(mol·K)): π = 0,300 × 8,31446 × 310,15 = 773,6 kPa.',
        'En atmósferas: π = 0,300 × 0,082057 × 310,15 = 7,63 atm.',
        'Interpretación: esa presión tan elevada ilustra por qué incluso un pequeño desequilibrio osmótico no compensado genera fuerzas mecánicas suficientes para lisar una membrana biológica.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: glucosa al 5 % y diferencia entre osmolaridad de bolsa y tonicidad fisiológica',
    context: 'Una solución estéril de dextrosa (glucosa) al 5 % tiene una osmolaridad teórica cercana a 278 mOsm/L (similar a la del plasma). Un estudiante concluye que, al administrarse, siempre permanecerá dentro del espacio intravascular igual que NaCl 0,9 %.',
    analysis: 'La glucosa es un soluto metabolizable y transportable al interior celular (GLUT). Al ingresar y metabolizarse en CO₂ y H₂O, desaparece como partícula osmóticamente activa y deja agua libre que se redistribuye entre LEC y LIC.',
    decision: 'Distinguir siempre la osmolaridad etiquetada de la tonicidad biológica in vivo al analizar vehículos y soluciones parenterales.',
  },
  commonErrors: [
    ['Igualar isotónico con isoosmótico sin verificar permeabilidad del soluto', 'Una solución isoosmótica de urea (~300 mOsm/L) no es isotónica: la urea atraviesa la membrana, entra agua y provoca hinchazón celular.'],
    ['Olvidar el factor de disociación i al estimar osmolaridad de electrolitos', '150 mmol/L de NaCl generan ≈ 300 mOsm/L de partículas, mientras 150 mmol/L de glucosa (no electrolito, i = 1) solo generan 150 mOsm/L.'],
    ['Creer que la homeostasis equivale a un equilibrio pasivo sin gasto de energía', 'La célula permanece viva en estado estacionario gracias al trabajo continuo de bombas dependientes de ATP que compensan la fuga iónica.'],
  ],
  practice: [
    ['Calcula la osmolaridad teórica ideal de una solución de glucosa 0,25 mol/L (no electrolito, i = 1) y de MgCl₂ 0,10 mol/L (asumiendo disociación completa, i = 3).', 'Glucosa: 1 × 0,25 × 1.000 = 250 mOsm/L. MgCl₂: 3 × 0,10 × 1.000 = 300 mOsm/L.'],
    ['Usa el esquema interactivo de balance osmótico: selecciona 200 mOsm/L y luego 450 mOsm/L. ¿Qué mecanismo adaptativo ejecuta la célula en cada caso?', 'A 200 mOsm/L (hipotónico) entra agua y se activa RVD (salida de K⁺, Cl⁻ y osmolitos). A 450 mOsm/L (hipertónico) sale agua y se activa RVI (entrada de Na⁺, K⁺ y Cl⁻).'],
    ['¿Por qué la inhibición farmacológica o metabólica prolongada de la Na⁺/K⁺-ATPasa termina produciendo edema celular?', 'Porque al cesar la exportación activa de Na⁺, este entra por gradiente junto con Cl⁻ (efecto Gibbs-Donnan), elevando la osmolaridad intracelular y arrastrando agua hacia el citosol.'],
  ],
  unitSummary: 'La estabilidad del volumen celular depende de solutos no penetrantes (tonicidad), de la bomba Na⁺/K⁺ como contrapeso osmótico y de respuestas adaptativas RVD/RVI.',
  takeaway: 'Osmolaridad describe el frasco; tonicidad describe lo que le ocurre realmente a la célula.',
  feedback: 'Comprender el balance hídrico y osmótico es la base para interpretar soluciones parenterales y edema celular.',
  sources: [SRC_ALBERTS_TRANS, SRC_ALBERTS_COMP, SRC_UCHILE],
};

const u1c2: Lesson = {
  physioVisual: 'electrochemical_gradient',
  goal: 'Calcular el potencial de equilibrio de Nernst y la fuerza impulsora electroquímica (V_m − E_ion) para predecir el sentido del transporte pasivo y comprender la función de bombas, canales y transportadores.',
  opening: 'Para una molécula neutra basta mirar su diferencia de concentración; para un ion cargado (Na⁺, K⁺, Cl⁻, Ca²⁺), el movimiento depende simultáneamente del gradiente químico y del campo eléctrico a través de la membrana. Integrar ambos términos permite entender por qué existen transportadores que mueven solutos “cuesta arriba” acoplados a la energía de un ion.',
  sections: [
    [
      'Gradiente electroquímico, Nernst y fuerza impulsora',
      'La energía libre de transferencia de un ion depende de la suma de su potencial químico y eléctrico. Cuando ambas fuerzas se igualan exactamente en sentidos opuestos, el flujo neto es cero y el voltaje correspondiente es el potencial de equilibrio de Nernst: E_ion = (R·T / z·F)·ln([ion]_e / [ion]_i). A 37 °C (310,15 K), convirtiendo a logaritmo decimal: E_ion (mV) = (61,5 / z)·log₁₀([ion]_e / [ion]_i), donde z es la valencia con signo (+1 para Na⁺/K⁺, +2 para Ca²⁺, −1 para Cl⁻).',
      'La fuerza impulsora neta sobre un ion se estima como DF = V_m − E_ion (en mV). Para cationes (z > 0), un DF negativo implica entrada neta hacia el citosol y un DF positivo implica salida neta. Para aniones (z < 0), la convención de signo se invierte: un DF negativo empuja el anión hacia fuera y un DF positivo hacia dentro.',
    ],
    [
      'Bombas, canales y transportadores: velocidad y acoplamiento',
      'Los canales iónicos forman poros acuosos selectivos con compuertas (por voltaje, ligando o estiramiento); permiten difusión pasiva ultrarrápida (10⁶–10⁸ iones/s) estrictamente a favor del gradiente electroquímico. Los transportadores o permeasas (uniportadores, simportadores y antiportadores) sufren cambios conformacionales cíclicos mucho más lentos (10²–10⁴ moléculas/s) y muestran cinética saturable.',
      'El transporte activo primario utiliza directamente energía química de ATP (ej. Na⁺/K⁺-ATPasa, SERCA, H⁺/K⁺-ATPasa gástrica). El transporte activo secundario aprovecha la energía almacenada en un gradiente iónico creado previamente por una bomba (ej. SGLT1/SGLT2 ingresan glucosa contra gradiente aprovechando la enorme fuerza impulsora entrante del Na⁺; NCX exporta Ca²⁺ aprovechando la entrada de 3 Na⁺).',
    ],
  ],
  table: {
    caption: 'Comparación funcional entre canales, transporte facilitado y transporte activo',
    rows: [
      ['Mecanismo', 'Energía / dirección', 'Ejemplos fisiológicos y farmacéuticos'],
      ['Canal iónico', 'Pasivo (a favor de V_m − E_ion); muy rápido, con compuerta', 'Na⁺v, K⁺v, Ca²⁺v, receptores ionotrópicos (nAChR, GABA_A)'],
      ['Transportador facilitado', 'Pasivo (saturable, cambio conformacional)', 'GLUT (glucosa), transportadores OCT/OAT de fármacos'],
      ['Activo primario / secundario', 'Contra gradiente (ATP directo o gradiente de Na⁺/H⁺)', 'Na⁺/K⁺-ATPasa, H⁺/K⁺-ATPasa, SGLT2, intercambiador NCX'],
    ],
  },
  examples: [
    [
      'Cálculo de E_Na y E_Ca a 37 °C con concentraciones de referencia',
      [
        'Usamos E_ion = (61,5 / z)·log₁₀([ion]_e / [ion]_i).',
        'Para Na⁺ (z = +1, [Na⁺]_e = 145 mM, [Na⁺]_i = 12 mM): E_Na = 61,5 × log₁₀(145 / 12) = 61,5 × log₁₀(12,083) = 61,5 × 1,0822 = +66,6 mV.',
        'Para Ca²⁺ (z = +2, [Ca²⁺]_e = 1,8 mM, [Ca²⁺]_i = 0,0001 mM): E_Ca = (61,5 / 2) × log₁₀(18.000) = 30,75 × 4,2553 = +130,8 mV.',
        'Con V_m = −70 mV: DF_Na = −70 − 66,6 = −136,6 mV (fuerte entrada) y DF_Ca = −70 − 130,8 = −200,8 mV (entrada masiva si se abre un canal).',
      ],
    ],
    [
      'Efecto de la hiperpotasemia sobre E_K y la excitabilidad',
      [
        'Condición normal: [K⁺]_e = 4,0 mM, [K⁺]_i = 140 mM → E_K = 61,5 × log₁₀(4 / 140) = 61,5 × (−1,5441) = −95,0 mV.',
        'Hiperpotasemia didáctica: [K⁺]_e = 8,0 mM, [K⁺]_i = 140 mM → E_K = 61,5 × log₁₀(8 / 140) = 61,5 × (−1,2430) = −76,4 mV.',
        'Cambio: ΔE_K = +18,6 mV (se vuelve menos negativo, es decir, despolariza el potencial de equilibrio del potasio).',
        'Relevancia conceptual: pequeñas variaciones en [K⁺]_e alteran drásticamente el reposo de células excitables como neuronas y miocitos.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: transporte activo secundario en la reabsorción de glucosa (SGLT)',
    context: 'Un modelo conceptual de epitelio renal o intestinal muestra que bloquear la Na⁺/K⁺-ATPasa basolateral frena rápidamente la absorción apical de glucosa vía SGLT, aunque ningún fármaco haya tocado directamente al transportador SGLT.',
    analysis: 'SGLT depende del gradiente entrante de Na⁺ sostenido por la bomba Na⁺/K⁺ basolateral. Al disiparse [Na⁺]_e / [Na⁺]_i, desaparece la fuerza impulsora secundaria que arrastraba la glucosa contra gradiente.',
    decision: 'Analizar siempre el transporte epitelial como un sistema acoplado de membrana apical, membrana basolateral y consumo energético.',
  },
  commonErrors: [
    ['Olvidar el signo de la valencia z al calcular E_Cl', 'Para Cl⁻ (z = −1) se divide 61,5 entre −1; si omites el signo obtendrás +64 mV en vez de −64,0 mV.'],
    ['Confundir un transportador saturable con un canal acuoso libre', 'Los transportadores alcanzan velocidad máxima V_max cuando se saturan sus sitios de unión y presentan competencia entre sustratos estructuralmente similares.'],
    ['Suponer que la fuerza química siempre domina sobre la eléctrica', 'Para K⁺ en reposo (V_m = −70 mV), el interior negativo atrae fuertemente al catión en sentido opuesto al gradiente químico, dejando solo una fuerza neta moderada (+25 mV).'],
  ],
  practice: [
    ['Calcula E_Cl a 37 °C si [Cl⁻]_e = 110 mM y [Cl⁻]_i = 10 mM (z = −1). A V_m = −70 mV, ¿hacia dónde tiende a fluir Cl⁻?', 'E_Cl = (61,5 / −1)·log₁₀(110/10) = −61,5 × 1,0414 = −64,0 mV. Como V_m (−70 mV) es más negativo que E_Cl (−64 mV), la repulsión eléctrica hacia el exterior supera ligeramente la entrada química: tiende a salir Cl⁻ (aunque está muy cerca del equilibrio).'],
    ['En el esquema interactivo de gradiente electroquímico, compara K⁺ y Na⁺ a V_m = −70 mV. ¿Cuál tiene mayor magnitud de fuerza impulsora y por qué?', 'Na⁺ (~137 mV vs. ~25 mV de K⁺), porque tanto su gradiente químico como el campo eléctrico negativo lo impulsan en el mismo sentido (hacia el interior celular).'],
    ['¿Por qué una droga inhibidora de la ATPasa gástrica (H⁺/K⁺) bloquea la secreción de ácido sin alterar canales pasivos de Cl⁻?', 'Porque la secreción neta de H⁺ hacia el lumen gástrico ocurre contra un gradiente masivo de concentración y exige hidrólisis directa de ATP (transporte activo primario).'],
  ],
  unitSummary: 'Nernst cuantifica el equilibrio de cada ion y la diferencia V_m − E_ion gobierna el sentido neto del flujo pasivo, mientras bombas y cotransportadores acoplan energía química y gradientes.',
  takeaway: 'En transporte iónico, compara siempre ambos gradientes: concentración y voltaje.',
  feedback: 'Dominar Nernst y la fuerza impulsora prepara directamente el análisis del potencial de reposo y del potencial de acción.',
  sources: [SRC_ALBERTS_TRANS, SRC_EBI],
};

const u2c1: Lesson = {
  physioVisual: 'nernst_ghk',
  goal: 'Explicar el origen del potencial de membrana en reposo usando la ecuación de Goldman-Hodgkin-Katz (GHK) y evaluar cómo cambian V_m las variaciones de permeabilidad relativa y de [K⁺]_e.',
  opening: 'La ecuación de Nernst explica qué pasaría si la membrana fuese permeable a un solo ion. Las células reales, en cambio, expresan múltiples canales de fuga simultáneamente (sobre todo K⁺, menos Cl⁻ y muy poco Na⁺ en reposo). El potencial de reposo real es un promedio ponderado por permeabilidad que captura la ecuación de Goldman-Hodgkin-Katz.',
  sections: [
    [
      'Ecuación de Goldman-Hodgkin-Katz (GHK) y ponderación por permeabilidad',
      'A 37 °C, considerando los tres iones monovalentes dominantes: V_m = 61,5 · log₁₀( (P_K[K⁺]_e + P_Na[Na⁺]_e + P_Cl[Cl⁻]_i) / (P_K[K⁺]_i + P_Na[Na⁺]_i + P_Cl[Cl⁻]_e) ). Obsérvese que para el anión Cl⁻ las posiciones interna y externa aparecen invertidas respecto a los cationes debido a su carga negativa.',
      'Consecuencia fisiológica central: V_m se acerca siempre al potencial de equilibrio de Nernst del ion cuya permeabilidad relativa sea mayor. En reposo típico (P_K : P_Na : P_Cl ≈ 1 : 0,04 : 0,45), V_m ronda −69 mV (cerca de E_K = −95 mV, desplazado hacia arriba por la pequeña fuga de Na⁺).',
    ],
    [
      'Papel directo e indirecto de la bomba Na⁺/K⁺',
      'La bomba Na⁺/K⁺-ATPasa exporta 3 Na⁺ por cada 2 K⁺ ingresados (electrogénica), pero su aporte eléctrico directo en reposo suele ser pequeño (≈ −3 a −10 mV). Su contribución indispensable es indirecta: sostener continuamente los gradientes de K⁺ y Na⁺ sin los cuales el voltaje de difusión se disiparía.',
      'El potencial de membrana es además muy sensible a la fracción de cargas desplazadas: basta el paso de una cantidad ínfima de iones (del orden de picomoles por cm²) para cambiar V_m en decenas de milivoltios, sin alterar sensiblemente las concentraciones globales del citosol.',
    ],
  ],
  table: {
    caption: 'Comparación entre ecuación de Nernst y ecuación de Goldman-Hodgkin-Katz (GHK)',
    rows: [
      ['Ecuación', 'Iones incluidos y supuestos', 'Aplicación principal'],
      ['Nernst', 'Un solo ion permeable en equilibrio electroquímico', 'Calcular E_K, E_Na, E_Cl, E_Ca y la fuerza impulsora'],
      ['GHK', 'Múltiples iones monovalentes (K⁺, Na⁺, Cl⁻) con permeabilidades relativas', 'Predecir V_m en reposo y durante cambios de permeabilidad'],
    ],
  },
  examples: [
    [
      'Cálculo de V_m en reposo mediante GHK a 37 °C',
      [
        'Referencias: P_K = 1,00; P_Na = 0,04; P_Cl = 0,45. Concentraciones (mM): [K⁺]_e=4, [K⁺]_i=140, [Na⁺]_e=145, [Na⁺]_i=12, [Cl⁻]_e=110, [Cl⁻]_i=10.',
        'Numerador: 1,00(4) + 0,04(145) + 0,45(10) = 4,0 + 5,8 + 4,5 = 14,3.',
        'Denominador: 1,00(140) + 0,04(12) + 0,45(110) = 140,0 + 0,48 + 49,5 = 189,98.',
        'V_m = 61,5 × log₁₀(14,3 / 189,98) = 61,5 × log₁₀(0,07527) = 61,5 × (−1,1234) = −69,1 mV.',
      ],
    ],
    [
      'Salto del voltaje cuando se abren canales Na⁺ (P_Na / P_K = 20)',
      [
        'Manteniendo idénticas concentraciones, simulamos apertura masiva de Na⁺v: P_Na pasa de 0,04 a 20,0.',
        'Numerador: 1,00(4) + 20,0(145) + 0,45(10) = 4,0 + 2.900 + 4,5 = 2.908,5.',
        'Denominador: 1,00(140) + 20,0(12) + 0,45(110) = 140,0 + 240 + 49,5 = 429,5.',
        'V_m = 61,5 × log₁₀(2.908,5 / 429,5) = 61,5 × 0,8307 = +51,1 mV (el potencial salta hacia E_Na = +66,6 mV sin necesidad de cambiar las concentraciones globales).',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: alteraciones del potasio extracelular y excitabilidad tisular',
    context: 'Un modelo conceptual compara el potencial de reposo GHK con [K⁺]_e normal (4,0 mM → −69,1 mV), hipopotasemia (2,5 mM → −72,0 mV) e hiperpotasemia (8,0 mM → −62,5 mV).',
    analysis: 'La hiperpotasemia despolariza el reposo acercándolo al umbral; inicialmente aumenta la excitabilidad, pero una despolarización sostenida mantiene inactivados canales Na⁺v y puede deprimir la conducción. La hipopotasemia hiperpolariza la membrana y dificulta alcanzar el umbral.',
    decision: 'Reconocer que pequeños cambios absolutos en [K⁺]_e (unos pocos mmol/L) tienen un impacto electrofisiológico desproporcionado por la relación logarítmica [K⁺]_e / [K⁺]_i.',
  },
  commonErrors: [
    ['Creer que en reposo solo la bomba Na⁺/K⁺ genera los −70 mV', 'La bomba aporta una fracción electrogénica pequeña; el voltaje lo produce principalmente la difusión de K⁺ a través de canales de fuga sobre los gradientes creados por la bomba.'],
    ['Invertir mal las concentraciones de Cl⁻ en la ecuación GHK', 'Por tener carga negativa (z = −1), [Cl⁻]_i va en el numerador y [Cl⁻]_e en el denominador.'],
    ['Pensar que un potencial de acción vacía las reservas intracelulares de Na⁺ y K⁺', 'El cambio de carga ocurre en una delgada capa cercana a la membrana; la variación porcentual de concentración global por un único impulso es minúscula.'],
  ],
  practice: [
    ['Usa el simulador GHK: deja P_Na/P_K = 0,04 y cambia [K⁺]_e de 4,0 mM a 8,0 mM. ¿Cómo cambia V_m?', 'V_m se despolariza de −69,1 mV a −62,5 mV (se vuelve ~6,6 mV menos negativo), mientras E_K pasa de −95,0 mV a −76,4 mV.'],
    ['Si una célula duplica su permeabilidad relativa al Cl⁻ (E_Cl = −64 mV) estando en V_m = −70 mV, ¿hacia qué dirección se desplaza ligeramente V_m?', 'Ligeramente hacia −64 mV (despolarización mínima hacia E_Cl), pero sobre todo aumenta la conductancia estabilizadora que amortigua cambios bruscos de voltaje (inhibición por derivación).'],
    ['Explica por qué los cationes y los aniones se ubican invertidos en el cociente de la ecuación GHK.', 'Porque un campo eléctrico negativo en el interior atrae cationes hacia dentro y repele aniones hacia fuera, invirtiendo el signo de la relación voltaje-concentración.'],
  ],
  unitSummary: 'GHK integra permeabilidad y concentración para explicar por qué el reposo está dominado por K⁺ y por qué abrir selectivamente canales de Na⁺ o modificar [K⁺]_e desplaza drásticamente V_m.',
  takeaway: 'El voltaje de la membrana siempre persigue al potencial de equilibrio del ion más permeable en ese instante.',
  feedback: 'Este puente matemático explica sin memorización mecánica el disparo y la repolarización del potencial de acción.',
  sources: [SRC_ALBERTS_TRANS, SRC_OS_AP],
};

const u2c2: Lesson = {
  physioVisual: 'action_potential_phases',
  goal: 'Integrar la dinámica temporal de canales Na⁺v y K⁺v durante el potencial de acción, explicar la refractariedad absoluta y relativa, y describir la transmisión sináptica química y su terminación.',
  opening: 'A diferencia de los potenciales graduados que se atenúan con la distancia, el potencial de acción es una onda eléctrica regenerativa “todo o nada” que viaja sin perder amplitud a lo largo de axones y fibras musculares, para culminar en una señal química modulable en la sinapsis.',
  sections: [
    [
      'Canales dependientes de voltaje y ciclo del potencial de acción',
      'Cuando estímulos sinápticos despolarizan el segmento inicial hasta el umbral (~−55 mV), los canales de Na⁺ dependientes de voltaje (Na⁺v) se abren rápidamente por retroalimentación positiva, disparando V_m hacia ~+30 mV. Poco después (en milisegundos), su compuerta interna de inactivación (h) los bloquea mientras se abren con retardo los canales K⁺v rectificadores tardíos, cuya salida de K⁺ repolariza e hiperpolariza transitoriamente la membrana.',
      'En axones mielinizados, los canales Na⁺v se concentran en los nodos de Ranvier y el impulso salta de nodo en nodo (conducción saltatoria), elevando drásticamente la velocidad de propagación y ahorrando ATP.',
    ],
    [
      'Periodo refractario absoluto y relativo',
      'Durante el periodo refractario absoluto (gran parte de la despolarización y repolarización temprana), los canales Na⁺v están mayoritariamente inactivados y ningún estímulo, por intenso que sea, puede disparar un nuevo potencial de acción. Esto garantiza la propagación unidireccional y fija un techo a la frecuencia de disparo.',
      'En el periodo refractario relativo (hiperpolarización posterior), una fracción de Na⁺v ya recuperó disponibilidad, pero el exceso de conductancia K⁺ exige un estímulo más fuerte que el habitual para alcanzar el umbral.',
    ],
    [
      'Comunicación sináptica química y acoplamiento receptor–respuesta',
      'La llegada del potencial de acción al terminal presináptico abre canales Ca²⁺v; el ingreso rápido de Ca²⁺ dispara la exocitosis de vesículas con neurotransmisor. Al difundir por la hendidura sináptica, el ligando activa receptores postsinápticos ionotrópicos (canales directos, respuesta en milisegundos: EPSP si entra Na⁺/Ca²⁺, IPSP si entra Cl⁻ o sale K⁺) o metabotrópicos (GPCR, modulación más lenta pero duradera).',
      'La terminación precisa de la señal requiere recaptación neuronal o glial, degradación enzimática (ej. acetilcolinesterasa) o difusión fuera de la hendidura. Muchos fármacos del sistema nervioso actúan modulando selectivamente la apertura de canales, la liberación vesicular o el retiro del neurotransmisor.',
    ],
  ],
  table: {
    caption: 'Comparación entre potenciales graduados, potencial de acción y sinapsis',
    rows: [
      ['Propiedad', 'Potencial graduado', 'Potencial de acción'],
      ['Amplitud y propagación', 'Proporcional al estímulo; decrece con la distancia', 'Todo o nada (~100 mV); se regenera sin atenuación'],
      ['Sumación y umbral', 'Permite sumación temporal y espacial', 'No se suma; requiere superar umbral (~−55 mV)'],
      ['Refractariedad', 'Ausente', 'Absoluta (Na⁺v inactivados) y relativa (K⁺v abiertos)'],
    ],
  },
  examples: [
    [
      'Interpretación de la velocidad de propagación saltatoria frente a continua',
      [
        'Supuesto educativo: una fibra no mielinizada conduce a v₁ = 1,0 m/s y una fibra mielinizada a v₂ = 50 m/s a lo largo de un tramo axonal de d = 0,50 m.',
        'Tiempo no mielinizado: t₁ = d / v₁ = 0,50 / 1,0 = 0,50 s (500 ms).',
        'Tiempo mielinizado: t₂ = d / v₂ = 0,50 / 50 = 0,010 s (10 ms).',
        'Conclusión: la mielinización reduce el tiempo de latencia 50 veces (razón 500 ms / 10 ms) y disminuye el área de membrana donde deben bombearse iones para restaurar el reposo.',
      ],
    ],
    [
      'Evaluación conceptual de un bloqueador reversible de canales Na⁺v',
      [
        'En un ensayo educativo, una molécula bloquea parcialmente los canales Na⁺v abiertos/inactivados en el interior celular.',
        'Consecuencia 1: disminuye la pendiente de despolarización rápida y se eleva el umbral efectivo de disparo.',
        'Consecuencia 2: se prolonga el periodo refractario efectivo, limitando trenes de alta frecuencia.',
        'Relevancia conceptual farmacéutica: este principio general explica cómo anestésicos locales o fármacos estabilizadores de membrana reducen selectivamente señales hiperexcitables.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: desmielinización y fallo en la conducción axonal',
    context: 'Un modelo conceptual compara un axón sano con uno cuya vaina de mielina se adelgaza en un segmento internodal.',
    analysis: 'La pérdida de aislamiento aumenta la fuga de corriente iónica hacia el exterior y la capacitancia efectiva de membrana; las corrientes locales decaen antes de alcanzar el siguiente nodo de Ranvier, enlenteciendo o bloqueando el potencial de acción.',
    decision: 'Interpretar la excitabilidad no solo por la presencia de canales, sino por la geometría, el aislamiento lipídico y la distribución espacial de Na⁺v.',
  },
  commonErrors: [
    ['Confundir canal Na⁺v cerrado con canal Na⁺v inactivado', 'Un canal cerrado puede abrirse inmediatamente ante despolarización; un canal inactivado tiene su compuerta h bloqueada y requiere repolarización previa para volver a estar disponible.'],
    ['Pensar que la bomba Na⁺/K⁺ causa la repolarización rápida del potencial de acción', 'La repolarización de ~1 ms la ejecutan la inactivación de Na⁺v y la apertura de K⁺v; la bomba trabaja en segundo plano manteniendo los gradientes a largo plazo.'],
    ['Atribuir el potencial postsináptico excitatorio o inhibitorio solo al neurotransmisor', 'El signo de la respuesta (EPSP vs. IPSP) depende del receptor postsináptico y del potencial de equilibrio del ion que atraviesa el canal acoplado.'],
  ],
  practice: [
    ['Usa el esquema interactivo de potencial de acción: compara el estado de Na⁺v en las fases de Reposo y Repolarización.', 'En Reposo, Na⁺v está cerrado pero disponible; en Repolarización está inactivado (compuerta h cerrada), lo que impide un nuevo disparo inmediato.'],
    ['¿Qué ion ingresa al terminal presináptico para acoplar el potencial de acción con la fusión vesicular de neurotransmisor?', 'Calcio (Ca²⁺), a través de canales dependientes de voltaje (Ca²⁺v). Sin Ca²⁺ extracelular, aunque el axón dispare, no se produce exocitosis vesicular normal.'],
    ['¿Por qué una sinapsis que abre canales Cl⁻ (E_Cl ≈ −64 mV) tiende a inhibir el disparo neuronal?', 'Porque estabiliza el potencial de membrana por debajo del umbral (−55 mV) y aumenta la conductancia, amortiguando el efecto despolarizante de corrientes excitatorias entrantes.'],
  ],
  unitSummary: 'La secuencia rápida Na⁺v → inactivación → K⁺v produce impulsos todo o nada unidireccionales que, al abrir Ca²⁺v presinápticos, se traducen en señales sinápticas graduables y terminables.',
  takeaway: 'La inactivación de Na⁺v no es un detalle menor: explica tanto la refractariedad como la dirección única del impulso.',
  feedback: 'Esta base electrofisiológica conecta directamente con la farmacología del SNC y cardiovascular en semestres posteriores.',
  sources: [SRC_OS_AP, SRC_OS_SYN, SRC_ALBERTS_TRANS],
};

const u3c1: Lesson = {
  physioVisual: 'atp_function_coupling',
  goal: 'Relacionar la bioenergética mitocondrial y la producción de ATP con el sostenimiento del trabajo celular (bombas iónicas, síntesis y motilidad), analizando los efectos del desacople o la hipoxia.',
  opening: 'La señalización, la homeostasis osmótica y el mantenimiento de gradientes iónicos cuestan energía constante. La moneda operativa inmediata es el ATP, cuya hidrólisis a ADP + Pᵢ impulsa conformaciones proteicas desfavorables que permiten a la célula vivir lejos del equilibrio termodinámico.',
  sections: [
    [
      'Producción de ATP, acoplamiento quimiosmótico y eficiencia mitocondrial',
      'En condiciones aeróbicas, la glucosa y otros sustratos alimentan la glucólisis citosólica (2 ATP netos) y el ciclo de Krebs en la matriz mitocondrial, transfiriendo electrones a NADH y FADH₂. La cadena respiratoria de la membrana interna bombea protones (H⁺) hacia el espacio intermembrana, estableciendo una fuerza protón-motriz (gradiente químico de pH más voltaje eléctrico).',
      'La ATP sintasa aprovecha el retorno controlado de H⁺ para sintetizar ATP (~30–32 ATP totales por molécula de glucosa en respiración aeróbica completa, frente a solo 2 ATP en fermentación anaeróbica). Este acoplamiento exige una membrana interna intacta y baja permeabilidad pasiva a protones.',
    ],
    [
      'Utilización de ATP y consecuencia de la caída energética',
      'En condiciones intracelulares reales, la hidrólisis ATP → ADP + Pᵢ libera aproximadamente ΔG ≈ −50 kJ/mol (más negativa que el valor estándar ΔG°′ ≈ −30,5 kJ/mol por la alta relación [ATP]/[ADP]). Gran parte del gasto basal se destina a la Na⁺/K⁺-ATPasa y a las bombas de Ca²⁺ (SERCA y PMCA), además de la síntesis de proteínas y tráfico vesicular.',
      'Si la producción de ATP cae (por hipoxia, isquemia o desacoplantes mitocondriales), se disipa el gradiente de Na⁺, el potencial de membrana se despolariza, se eleva el Ca²⁺ citosólico y la célula sufre edema osmótico e incluso activación de enzimas destructivas.',
    ],
  ],
  table: {
    caption: 'Comparación entre metabolismo anaeróbico, aeróbico acoplado y desacople mitocondrial',
    rows: [
      ['Condición bioenergética', 'Rendimiento aproximado ATP/glucosa', 'Consecuencia fisiológica principal'],
      ['Glucólisis anaeróbica', '2 ATP netos + lactato', 'Rápida pero insostenible a largo plazo; riesgo de acidosis'],
      ['Respiración aeróbica acoplada', '~30–32 ATP', 'Sostiene bombas iónicas, síntesis y reserva energética'],
      ['Desacople de protones', 'Muy bajo (energía disipada como calor)', 'Aumento de consumo de O₂ con caída crítica de ATP y estrés'],
    ],
  },
  examples: [
    [
      'Comparación del número de moléculas de glucosa requeridas para un mismo trabajo de bombeo',
      [
        'Supuesto educativo: una célula requiere 300 nmol de ATP para restaurar gradientes tras un periodo de actividad intensa.',
        'En respiración aeróbica acoplada (≈ 30 ATP/glucosa): se necesitan 300 / 30 = 10 nmol de glucosa.',
        'En glucólisis anaeróbica (2 ATP/glucosa): se necesitan 300 / 2 = 150 nmol de glucosa.',
        'Conclusión: en ausencia de oxígeno la célula debe consumir ~15 veces más glucosa para obtener igual ATP, agotando reservas y acumulando lactato.',
      ],
    ],
    [
      'Balance energético aproximado de la bomba Na⁺/K⁺-ATPasa',
      [
        'Estequiometría fija: por cada 1 mol de ATP hidrolizado, la bomba exporta 3 mol de Na⁺ e importa 2 mol de K⁺.',
        'Si durante una ráfaga neuronal entran 6,0 pmol de Na⁺ a un segmento axonal, el costo mínimo para expulsarlos es 6,0 / 3 = 2,0 pmol de ATP.',
        'En paralelo, reingresan 2,0 × 2 = 4,0 pmol de K⁺ hacia el citosol.',
        'Interpretación: la bomba acopla directamente demanda eléctrica (entrada de Na⁺) con consumo metabólico mitocondrial (hidrólisis de ATP).',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: toxicidad por desacople de la fosforilación oxidativa',
    context: 'Una sustancia ionófora experimental ficticia permeabiliza la membrana mitocondrial interna a los protones H⁺ sin inhibir directamente la cadena respiratoria.',
    analysis: 'Los protones regresan a la matriz evitando la ATP sintasa. La célula intenta compensar acelerando la oxidación de sustratos y el consumo de O₂, pero la energía se disipa como calor mientras caen los niveles de ATP.',
    decision: 'Interpretar el consumo de oxígeno siempre junto con la producción neta de ATP y la integridad del gradiente protónico.',
  },
  commonErrors: [
    ['Creer que la célula “almacena” grandes reservas de ATP listo para usar', 'El recambio de ATP es rapidísimo; la célula mantiene una concentración pequeña que se regenera continuamente mediante fosforilación oxidativa y glucólisis.'],
    ['Confundir ΔG°′ estándar con ΔG real intracelular', 'La energía libre disponible dentro de la célula es bastante más negativa (~−50 kJ/mol) porque el cociente [ATP]/([ADP][Pᵢ]) se mantiene alejado del equilibrio.'],
    ['Pensar que detener la ATP sintasa detiene necesariamente el consumo de O₂ en un desacoplante', 'En el desacople, la cadena respiratoria funciona incluso más rápido que en reposo aunque la síntesis de ATP colapse.'],
  ],
  practice: [
    ['Usa el esquema interactivo de disponibilidad de ATP: baja ATP de 100 % a 30 %. ¿Qué sucede con Na⁺/K⁺-ATPasa, SERCA y el riesgo de edema?', 'La actividad de Na⁺/K⁺ y SERCA cae drásticamente, elevando el riesgo de edema celular y pérdida de gradiente electroquímico.'],
    ['Si una neurona necesita expulsar 15 pmol de Na⁺ mediante Na⁺/K⁺-ATPasa, ¿cuántos pmol de ATP se consumen como mínimo y cuántos pmol de K⁺ ingresan?', 'ATP mínimo = 15 / 3 = 5 pmol. K⁺ ingresado = 5 × 2 = 10 pmol.'],
    ['Explica en dos líneas por qué una caída severa de ATP eleva tanto el volumen celular como el Ca²⁺ citosólico.', 'Porque sin ATP fallan la Na⁺/K⁺-ATPasa (se acumulan Na⁺, Cl⁻ y agua osmótica) y las bombas SERCA/PMCA que mantienen bajo el Ca²⁺ citosólico.'],
  ],
  unitSummary: 'El gradiente protónico mitocondrial acopla la oxidación de nutrientes con la síntesis eficiente de ATP, indispensable para sostener bombas iónicas y estabilidad osmótica.',
  takeaway: 'Sin gradiente de protones intacto no hay ATP suficiente; sin ATP no hay gradientes iónicos ni homeostasis.',
  feedback: 'Este vínculo bioenergético explica la vulnerabilidad de neuronas y miocitos ante la isquemia.',
  sources: [SRC_OS_RESP, SRC_ALBERTS_BOOK],
};

const u3c2: Lesson = {
  physioVisual: 'gpcr_signaling_cascade',
  goal: 'Diferenciar receptores de membrana e intracelulares, describir cascadas de segundos mensajeros (AMPc, IP₃/DAG, Ca²⁺, fosforilación) y explicar amplificación y terminación de señales.',
  opening: 'Una célula responde a cientos de señales externas simultáneamente gracias a receptores específicos que traducen la llegada de un ligando en cambios químicos, eléctricos o génicos. La magia fisiológica está en la amplificación en cascada y en la precisión temporal lograda por mecanismos de apagado activo.',
  sections: [
    [
      'Receptores de membrana e intracelulares',
      'Los ligandos hidrofílicos (péptidos, catecolaminas, aminoácidos) actúan sobre receptores de membrana: canales ionotrópicos (milisegundos), receptores acoplados a proteína G (GPCR, segundos a minutos) o receptores con actividad enzimática como tirosina quinasas (RTK, minutos a horas). Los ligandos lipofílicos (esteroides, hormonas tiroideas) difunden a través de la bicapa y activan receptores intracelulares que regulan transcripción génica (horas a días).',
    ],
    [
      'Segundos mensajeros: AMPc, IP₃/DAG, Ca²⁺ y fosforilación',
      'Los GPCR acoplados a Gs estimulan la adenilil ciclasa elevando AMPc, que activa la proteína quinasa A (PKA). Los acoplados a Gi inhiben la adenilil ciclasa reduciendo AMPc y abren canales K⁺ vía subunidades Gβγ. Los acoplados a Gq activan fosfolipasa C-β, generando IP₃ (que libera Ca²⁺ desde el retículo endoplasmático) y DAG (que activa PKC junto con Ca²⁺).',
      'Cada paso enzimático multiplica la señal: un solo receptor activado puede activar múltiples proteínas G, que a su vez producen cientos de moléculas de AMPc o IP₃, fosforilando miles de sustratos proteicos en segundos.',
    ],
    [
      'Terminación, desensibilización e integración farmacológica conceptual',
      'Una señal que nunca se apaga destruye la capacidad de responder a nuevos estímulos. La terminación ocurre en varios niveles: hidrólisis de GTP por la propia subunidad Gα (actividad GTPasa intrínseca), degradación de AMPc por fosfodiesterasas (PDE), recaptación de Ca²⁺ por SERCA/PMCA, desfosforilación por fosfatasas y desensibilización/internalización de receptores fosforilados.',
      'A nivel conceptual farmacéutico, un agonista activa la vía, un antagonista compite bloqueando la activación y un inhibidor de terminación (como un inhibidor de PDE) prolonga la señal endógena del segundo mensajero.',
    ],
  ],
  table: {
    caption: 'Comparación de vías principales de transducción de señal celular',
    rows: [
      ['Familia / vía', 'Segundo mensajero principal', 'Escala temporal y mecanismo de apagado'],
      ['Ionotrópico', 'Flujo directo de iones (Na⁺, K⁺, Cl⁻, Ca²⁺)', 'Milisegundos · Disociación del ligando / desensibilización'],
      ['GPCR (Gs / Gi / Gq)', 'AMPc o IP₃ + DAG + Ca²⁺', 'Segundos–minutos · GTPasa Gα, PDE, SERCA, fosfatasas'],
      ['Receptor intracelular', 'Sin segundo mensajero clásico (complejo en ADN)', 'Horas–días · Recambio del receptor y del ARNm'],
    ],
  },
  examples: [
    [
      'Cálculo esquemático de amplificación en una cascada GPCR',
      [
        'Supuesto didáctico de tres etapas en serie: 1 receptor activado activa 10 proteínas G; cada G activa 1 efector que genera 50 moléculas de AMPc; cada PKA activada (asumiendo 4 AMPc → 2 subunidades catalíticas ≈ 0,5 PKA por AMPc) fosforila 20 enzimas diana.',
        'Etapa 1 (G): 1 × 10 = 10. Etapa 2 (AMPc): 10 × 50 = 500 moléculas.',
        'Etapa 3 (Enzimas fosforiladas): 500 × 0,5 × 20 = 5.000 proteínas modificadas.',
        'Interpretación: unas pocas moléculas de ligando bastan para reorganizar rápidamente el metabolismo celular sin cruzar la membrana.',
      ],
    ],
    [
      'Predicción del efecto neto de inhibir una fosfodiesterasa (PDE)',
      [
        'En estado basal, la concentración de AMPc refleja el balance entre síntesis (adenilil ciclasa) y degradación (PDE → AMP).',
        'Si un compuesto inhibe selectivamente la PDE sin alterar la adenilil ciclasa, cae la tasa de degradación.',
        'Resultado: aumenta [AMPc] intracelular y se prolonga la activación de PKA tras un estímulo Gs.',
        'Nota conceptual: la misma lógica explica por qué un fármaco puede modular la duración de una señal actuando aguas abajo del receptor.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: desensibilización por estimulación sostenida de un GPCR',
    context: 'En un modelo celular expuesto continuamente a un agonista Gs durante varias horas, la producción de AMPc decae progresivamente aunque el ligando siga presente en alta concentración.',
    analysis: 'La exposición prolongada induce fosforilación del receptor, reclutamiento de arrestinas e internalización endocítica (desensibilización homóloga y regulación a la baja), protegiendo a la célula de sobreestimulación.',
    decision: 'Considerar siempre la adaptación del receptor (taquifilaxia/tolerancia) al interpretar respuestas celulares repetidas en el tiempo.',
  },
  commonErrors: [
    ['Pensar que la fosforilación siempre “activa” a la proteína diana', 'Según la proteína, añadir un grupo fosfato puede activarla, inhibirla, cambiar su localización o marcarla para degradación.'],
    ['Confundir las vías Gs y Gi como si produjeran el mismo cambio en AMPc', 'Gs estimula la adenilil ciclasa (↑ AMPc); Gi la inhibe (↓ AMPc). El efecto final depende de la proteína G acoplada.'],
    ['Olvidar el rol esencial del apagado enzimático', 'Sin PDE, fosfatasas ni bombas SERCA, el sistema quedaría bloqueado permanentemente en estado “encendido” y perdería capacidad informativa.'],
  ],
  practice: [
    ['Usa el esquema interactivo de señalización y compara GPCR Gq frente a receptor intracelular.', 'Gq usa PLCβ, IP₃/DAG y Ca²⁺ citosólico para respuestas rápidas de segundos; el receptor intracelular une ligando lipofílico y regula transcripción génica en horas o días.'],
    ['Si una célula sufre un bloqueo de SERCA (bomba del retículo endoplasmático), ¿qué segundo mensajero permanece elevado en el citosol?', 'Calcio (Ca²⁺), porque SERCA es clave para reincorporar el Ca²⁺ citosólico hacia el retículo y terminar la señal.'],
    ['En un sistema donde un agonista se une 1:1 al receptor, ¿cómo puede lograrse la modificación de miles de enzimas en segundos?', 'Mediante amplificación enzimática en cascada (cada proteína G y cada quinasa actúan catalíticamente sobre múltiples copias del siguiente eslabón).'],
  ],
  unitSummary: 'Los receptores traducen señales químicas externas en cascadas amplificadas de segundos mensajeros (AMPc, IP₃/DAG, Ca²⁺) cuyo equilibrio temporal depende de mecanismos precisos de apagado.',
  takeaway: 'En señalización celular, la intensidad depende de la amplificación y la duración depende de la terminación.',
  feedback: 'Comprender Gs, Gi, Gq y receptores nucleares es la llave conceptual de gran parte de la farmacodinamia.',
  sources: [SRC_OS_COMM, SRC_ALBERTS_BOOK],
};

const u4c1: Lesson = {
  goal: 'Explicar la regulación de la expresión génica como respuesta fisiológica, los mecanismos de adaptación celular y estrés (hipoxia, estrés oxidativo, proteostasis), y la diferenciación funcional.',
  opening: 'Aunque casi todas las células del cuerpo comparten el mismo ADN, un hepatocito y una neurona expresan repertorios proteicos radicalmente distintos. La fisiología celular integra señales ambientales y temporales ajustando qué genes se encienden, cómo se pliegan o reciclan proteínas y qué adaptaciones permiten sobrevivir al estrés.',
  sections: [
    [
      'Regulación de la expresión génica y especialización funcional',
      'La expresión génica se regula en múltiples capas: remodelación de cromatina (epigenética), factores de transcripción unidos a promotores y potenciadores, maduración alternativa del ARNm, control traduccional y degradación proteica (sistema ubiquitina-proteasoma y autofagia). Esta plasticidad permite que un mismo genoma genere tejidos con excitabilidad, metabolismo y transporte completamente especializados.',
    ],
    [
      'Adaptación celular y respuestas al estrés',
      'Frente a demandas sostenidas o agresiones subletales, las células activan respuestas adaptativas: hipertrofia (aumento del tamaño celular en células con escasa división), hiperplasia (aumento del número celular cuando conservan capacidad proliferativa), atrofia (reducción de tamaño y gasto metabólico) o metaplasia (reemplazo reversible de un tipo epitelial por otro).',
      'Ante estrés proteotóxico u oxidativo se encienden programas de defensa: proteínas de choque térmico (chaperonas) que repliegan proteínas dañadas, respuesta a proteínas desplegadas (UPR) en el retículo endoplasmático, enzimas antioxidantes (como glutatión peroxidasa y catalasa) y autofagia para reciclar organelos deteriorados.',
    ],
  ],
  table: {
    caption: 'Mecanismos adaptativos y respuestas de estrés frente a perturbaciones del entorno',
    rows: [
      ['Respuesta', 'Estímulo típico', 'Resultado funcional / límite'],
      ['Hipertrofia / hiperplasia', 'Sobrecarga mecánica o señalización trófica', 'Mayor capacidad funcional si se mantiene aporte de O₂'],
      ['Atrofia', 'Desuso, denervación o menor nutrición', 'Ahorro energético mediante autofagia y proteasoma'],
      ['Respuesta antioxidante / chaperonas', 'Especies reactivas de oxígeno o estrés térmico', 'Preserva proteostasis; si se supera, deriva en daño o apoptosis'],
    ],
  },
  examples: [
    [
      'Cinética simple de recambio proteico (vida media)',
      [
        'Supuesto educativo: una enzima de defensa antioxidante se sintetiza a nueva tasa inducida pero se degrada con vida media t½ = 6 h. Al detenerse la inducción, ¿cuánto queda tras 18 h?',
        'Número de vidas medias transcurridas: n = 18 / 6 = 3.',
        'Fracción remanente: (1/2)³ = 1/8 = 0,125 (12,5 %).',
        'Interpretación: el tiempo de apagado de una respuesta génica depende tanto de dejar de transcribir como de la vida media del ARNm y de la proteína.',
      ],
    ],
    [
      'Comparación conceptual entre regulación alostérica y génica',
      [
        'Al enfrentar un descenso transitorio de glucosa, una enzima alostérica responde en segundos sin cambiar la cantidad total de proteína.',
        'Si la condición persiste durante días, factores de transcripción inducen síntesis adicional de transportadores y enzimas (cambios en V_max).',
        'Interpretación: la célula combina respuestas rápidas de baja inversión con remodelación génica lenta para cambios sostenidos.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: inducción metabólica hepática y cambio de capacidad funcional',
    context: 'Un modelo de hepatocito expuesto repetidamente a una molécula lipofílica aumenta su expresión génica de enzimas de biotransformación (retículo endoplasmático liso más abundante) en el transcurso de varios días.',
    analysis: 'La adaptación mediada por receptores intracelulares eleva la cantidad total de enzima (mayor capacidad de procesamiento), modificando la velocidad con que el hepatocito transforma otras moléculas que comparten esa vía.',
    decision: 'Reconocer que las respuestas génicas inducidas ocurren en escala de días y persisten hasta que las proteínas nuevas se recambian.',
  },
  commonErrors: [
    ['Pensar que la diferenciación celular ocurre eliminando los genes que no se usan', 'Salvo excepciones puntuales, las células conservan el genoma completo y especializan su función controlando selectivamente la expresión génica.'],
    ['Confundir hipertrofia con hiperplasia', 'Hipertrofia aumenta el tamaño de cada célula; hiperplasia incrementa el número de células mediante división.'],
    ['Asumir que la respuesta al estrés oxidativo solo consiste en “consumir antioxidantes”', 'Las células coordinan enzimas regeneradoras (glutatión, catalasa, SOD) y autofagia para evitar la acumulación tóxica de moléculas oxidadas.'],
  ],
  practice: [
    ['Si una proteína inducida tiene vida media t½ = 12 h y cesa su síntesis nueva, ¿qué porcentaje aproximado permanece tras 24 h?', 'Han pasado 2 vidas medias (24 / 12 = 2): permanece (1/2)² = 1/4 = 25 %.'],
    ['¿Qué organelo coordina la respuesta UPR cuando se acumulan proteínas mal plegadas destinadas a secreción?', 'El retículo endoplasmático rugoso, que frena temporalmente la traducción general e induce chaperonas para restaurar el plegamiento.'],
    ['¿Por qué una célula adaptada a alta carga oxidativa puede entrar en apoptosis si el daño supera su capacidad compensatoria?', 'Porque la preservación de la integridad tisular exige eliminar ordenadamente células con daño irreversible antes de que liberen contenido proinflamatorio por necrosis.'],
  ],
  unitSummary: 'La expresión génica escalonada, las adaptaciones estructurales y la proteostasis permiten responder de forma proporcional a cambios prolongados del entorno.',
  takeaway: 'Las células responden primero modificando proteínas existentes y, si el estímulo persiste, remodelando su expresión génica.',
  feedback: 'Esta perspectiva temporal ayuda a entender tanto la fisiología del estrés como las respuestas farmacológicas sostenidas.',
  sources: [SRC_ALBERTS_COMP, SRC_ALBERTS_BOOK, SRC_UCHILE],
};

const u4c2: Lesson = {
  goal: 'Integrar apoptosis frente a necrosis en la homeostasis tisular, vincular alteraciones celulares con enfermedad y analizar cómo actúan los medicamentos desde mecanismos fisiológicos generales.',
  opening: 'Cerrar el curso de Fisiología Celular exige mirar la célula dentro del tejido completo: cuándo debe vivir, cuándo renovarse y cuándo autodestruirse de manera ordenada. Cuando los sistemas de homeostasis, excitabilidad, bioenergética o señalización fallan, aparecen los patrones fundamentales de enfermedad sobre los que intervienen los medicamentos.',
  sections: [
    [
      'Apoptosis frente a necrosis y homeostasis tisular',
      'La apoptosis es una muerte celular programada, dependiente de ATP y mediada por una cascada proteolítica de caspasas (vía intrínseca mitocondrial con citocromo c y regulación Bcl-2, o vía extrínseca por receptores de muerte). Conserva la membrana plasmática intacta y forma cuerpos apoptóticos que son fagocitados sin inflamación.',
      'La necrosis ocurre típicamente tras daño agudo severo o colapso total de ATP: hay edema osmótico, ruptura de membrana y liberación de contenido intracelular al intersticio, desencadenando inflamación local. La homeostasis tisular depende del equilibrio continuo entre proliferación, diferenciación y apoptosis.',
    ],
    [
      'Integración de mecanismos celulares de enfermedad y acción farmacológica',
      'Las enfermedades suelen reflejar fallas en nodos fisiológicos concretos que estudiaste durante el semestre: canalopatías (mutaciones en Na⁺v/K⁺v/Cl⁻), desregulación osmótica/iónica, disfunción mitocondrial, señalización persistente o falla de la apoptosis (proliferación descontrolada).',
      'Desde una perspectiva conceptual general, los medicamentos restauran o modulan dichos nodos mediante cinco blancos principales: canales iónicos, transportadores/bombas, enzimas metabólicas o de apagado, receptores de membrana/nucleares y rutas de estabilidad génica o proteica.',
    ],
  ],
  table: {
    caption: 'Comparación integral entre apoptosis y necrosis',
    rows: [
      ['Característica', 'Apoptosis', 'Necrosis'],
      ['Requerimiento de ATP', 'Sí (proceso activo regulado)', 'No (consecuencia de falla aguda)'],
      ['Membrana y volumen', 'Retracción celular; membrana íntegra', 'Edema celular; ruptura de membrana'],
      ['Impacto tisular', 'Fagocitosis limpia sin inflamación', 'Liberación de contenido e inflamación'],
    ],
  },
  examples: [
    [
      'Equilibrio dinámico de una población epitelial (tasa de renovación)',
      [
        'Supuesto educativo: un tejido epitelial contiene 10⁶ células en estado estacionario y cada día se eliminan 5 × 10⁴ células por apoptosis.',
        'Para mantener homeostasis tisular sin hiperplasia ni atrofia, deben generarse exactamente 5 × 10⁴ células nuevas diarias por división/diferenciación.',
        'Fracción renovada por día: (5 × 10⁴) / 10⁶ = 0,05 (5 %/día), lo que equivale a un tiempo medio de recambio conceptual de 20 días.',
        'Interpretación: si la apoptosis cae a la mitad manteniendo la proliferación, el tejido crece progresivamente.',
      ],
    ],
    [
      'Clasificación mecanística de un caso integrado ficticio',
      [
        'Una célula excitable expuesta a hipoxia severa sufre caída de ATP al 15 %, despolarización sostenida, edema osmótico y aumento de Ca²⁺ citosólico.',
        'Eslabón 1 (Energía): cae la fosforilación oxidativa. Eslabón 2 (Transporte): falla Na⁺/K⁺-ATPasa y SERCA.',
        'Eslabón 3 (Electrofisiología y volumen): entra Na⁺ y agua (riesgo de necrosis) y se despolariza V_m.',
        'Conclusión: los cuatro ejes del curso (homeostasis, bioelectricidad, bioenergética y señalización) operan acoplados en la misma célula.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: análisis crítico de un fármaco que modula una vía de supervivencia',
    context: 'Un estudio preclínico ficticio describe un compuesto que bloquea una proteína antiapoptótica sobreexpresada en células dañadas. Sin embargo, el reporte omite evaluar el impacto sobre tejidos sanos de alta renovación.',
    analysis: 'La misma vía molecular (regulación Bcl-2 / caspasas) mantiene el equilibrio en tejidos normales. Reducir indiscriminadamente el umbral apoptótico podría dañar células fisiológicas sanas junto con las alteradas.',
    decision: 'Interpretar todo mecanismo farmacológico considerando tanto la restauración del defecto fisiopatológico como la selectividad sobre tejidos sanos.',
  },
  commonErrors: [
    ['Asumir que la apoptosis es siempre perjudicial', 'Es indispensable para el desarrollo, el recambio epitelial, la maduración inmunitaria y la eliminación de células con daño irreversible.'],
    ['Creer que la apoptosis puede completarse normalmente sin ATP', 'Al ser un proceso activo que involucra caspasas y empaquetamiento ordenado, la depleción extrema de ATP desvía la célula hacia muerte necrótica.'],
    ['Analizar una vía farmacológica aislada sin considerar su papel fisiológico en otros tejidos', 'Un mismo receptor o canal cumple funciones diversas según el tipo celular, explicando tanto el efecto buscado como las reacciones adversas.'],
  ],
  practice: [
    ['Diferencia en una frase el estado de la membrana plasmática y la presencia de inflamación entre apoptosis y necrosis.', 'En apoptosis la membrana permanece íntegra y no hay inflamación; en necrosis la membrana se rompe y se desencadena inflamación tisular.'],
    ['En un tejido estable de 2 × 10⁶ células donde se renuevan 1 × 10⁵ células por día, ¿cuál es el porcentaje diario de recambio?', '(1 × 10⁵) / (2 × 10⁶) = 0,05 = 5,0 % diario (tiempo medio aproximado de recambio: 20 días).'],
    ['Elige un tipo de blanco celular (canal, bomba, receptor o enzima) y explica brevemente cómo su modulación restaura una homeostasis alterada.', 'Ejemplo: modular un canal iónico corrige la fuerza impulsora o el umbral de disparo en células hiperexcitables; inhibir una PDE prolonga el AMPc donde la señalización basal es insuficiente.'],
  ],
  unitSummary: 'La salud tisular exige equilibrio entre renovación, adaptación y apoptosis; comprender las fallas integradas en transporte, voltaje, ATP y señalización fundamenta la farmacología racional.',
  takeaway: 'Cada célula es un circuito acoplado: un cambio en energía, iones, señales o muerte programada repercute en todo el tejido.',
  feedback: 'Has completado QF-304 — Fisiología Celular y el 100 % del Semestre III de Química y Farmacia.',
  sources: [SRC_ALBERTS_APOP, SRC_ALBERTS_BOOK, SRC_UCHILE],
};

export const QF304_UNITS: UniversityUnit[] = [
  {
    unitNumber: 1,
    weeks: 'Semanas 1–4',
    title: 'Homeostasis y transporte celular',
    summary: 'Balance de agua y solutos, osmolaridad vs. tonicidad, regulación de volumen (RVD/RVI), potencial de Nernst, fuerza impulsora y transporte activo/pasivo.',
    chapters: [
      { title: 'Homeostasis, balance hídrico, tonicidad y regulación del volumen celular', lesson: u1c1 },
      { title: 'Gradientes electroquímicos, Nernst, bombas, canales y transportadores', lesson: u1c2 },
    ],
    evaluation: [
      {
        id: 'qf304-u1-q1',
        domain: 'Conocimiento',
        question: '¿Qué propiedad diferencia a la tonicidad respecto de la osmolaridad total?',
        options: ['La tonicidad depende exclusivamente de solutos no penetrantes y su efecto real sobre el volumen celular', 'La tonicidad solo se mide en soluciones gaseosas', 'La osmolaridad siempre considera la permeabilidad de la membrana', 'Son conceptos idénticos en todos los casos'],
        correct: 0,
        explanation: 'Un soluto permeable (ej. urea) eleva la osmolaridad total pero no sostiene un gradiente osmótico permanente, por lo que no determina tonicidad efectiva.',
      },
      {
        id: 'qf304-u1-q2',
        domain: 'Cálculo',
        question: '¿Cuál es la osmolaridad teórica ideal de una solución de NaCl 0,9 % p/v (9,0 g/L; masa molar 58,44 g/mol; i = 2)?',
        options: ['154 mOsm/L', '250 mOsm/L', '308 mOsm/L', '616 mOsm/L'],
        correct: 2,
        explanation: 'M = 9,0 / 58,44 = 0,154 mol/L; multiplicando por i = 2 y por 1.000 se obtiene 308 mOsm/L.',
      },
      {
        id: 'qf304-u1-q3',
        domain: 'Interpretación',
        question: 'En el esquema de balance osmótico, al exponer una célula a un medio hipotónico de 200 mOsm/L, ¿qué compensación ejecuta?',
        options: ['Aumento regulado de volumen (RVI)', 'Disminución regulada de volumen (RVD) expulsando K⁺, Cl⁻ y osmolitos', 'Entrada activa masiva de Na⁺', 'Inhibición completa de canales de fuga'],
        correct: 1,
        explanation: 'Frente a la entrada osmótica de agua, la célula reduce su contenido de solutos intracelulares (RVD) para restablecer el volumen.',
      },
      {
        id: 'qf304-u1-q4',
        domain: 'Cálculo',
        question: 'A 37 °C, si [Na⁺]_e = 145 mM y [Na⁺]_i = 12 mM, ¿cuál es aproximadamente E_Na según la ecuación de Nernst?',
        options: ['−95,0 mV', '−64,0 mV', '+66,6 mV', '+130,8 mV'],
        correct: 2,
        explanation: 'E_Na = 61,5 × log₁₀(145 / 12) = 61,5 × 1,0822 ≈ +66,6 mV.',
      },
      {
        id: 'qf304-u1-q5',
        domain: 'Caso aplicado',
        question: 'Si se bloquea la Na⁺/K⁺-ATPasa basolateral de un epitelio, ¿por qué se frena también la absorción de glucosa mediada por SGLT?',
        options: ['Porque SGLT hidroliza ATP directamente', 'Porque desaparece el gradiente entrante de Na⁺ que impulsa el transporte activo secundario', 'Porque la glucosa se convierte en Cl⁻', 'Porque SGLT es un canal de voltaje'],
        correct: 1,
        explanation: 'SGLT acopla el ingreso cuesta arriba de glucosa a la energía del gradiente electroquímico de Na⁺ sostenido por la bomba Na⁺/K⁺.',
      },
    ],
  },
  {
    unitNumber: 2,
    weeks: 'Semanas 5–8',
    title: 'Bioelectricidad y excitabilidad celular',
    summary: 'Potencial de membrana en reposo (GHK), canales dependientes de voltaje, potencial de acción, refractariedad y transmisión sináptica.',
    chapters: [
      { title: 'Potencial de membrana en reposo y ecuación de Goldman-Hodgkin-Katz', lesson: u2c1 },
      { title: 'Potencial de acción, refractariedad y comunicación sináptica', lesson: u2c2 },
    ],
    evaluation: [
      {
        id: 'qf304-u2-q1',
        domain: 'Conocimiento',
        question: 'Según la ecuación de Goldman-Hodgkin-Katz (GHK), ¿por qué el potencial de reposo (−69 mV) se acerca a E_K (−95 mV)?',
        options: ['Porque [K⁺]_e es mayor que [Na⁺]_e', 'Porque la permeabilidad de reposo al K⁺ es mucho mayor que al Na⁺', 'Porque la bomba exporta 3 K⁺', 'Porque Cl⁻ tiene carga positiva'],
        correct: 1,
        explanation: 'GHK pondera cada ion por su permeabilidad relativa; en reposo P_K domina ampliamente sobre P_Na.',
      },
      {
        id: 'qf304-u2-q2',
        domain: 'Interpretación',
        question: 'En el simulador GHK, al elevar [K⁺]_e de 4,0 mM a 8,0 mM (hiperpotasemia didáctica), ¿qué sucede con V_m?',
        options: ['Se hiperpolariza a −95 mV', 'Permanece exactamente igual', 'Se despolariza (pasa de −69,1 mV a −62,5 mV)', 'Salta a +51 mV'],
        correct: 2,
        explanation: 'Aumentar [K⁺]_e reduce el cociente de salida química del potasio, desplazando E_K y V_m hacia valores menos negativos.',
      },
      {
        id: 'qf304-u2-q3',
        domain: 'Conocimiento',
        question: '¿Qué evento explica directamente el periodo refractario absoluto de un potencial de acción?',
        options: ['La inactivación de los canales Na⁺v (compuerta h cerrada)', 'El agotamiento de ATP en el axón', 'La pérdida de mielina', 'La apertura de bombas de Ca²⁺'],
        correct: 0,
        explanation: 'Mientras los Na⁺v permanecen inactivados no pueden reabrirse ni ante estímulos muy intensos, asegurando propagación unidireccional.',
      },
      {
        id: 'qf304-u2-q4',
        domain: 'Caso aplicado',
        question: 'Si una neurona llega al terminal presináptico pero el medio carece completamente de Ca²⁺ extracelular, ¿qué falla?',
        options: ['La repolarización axonal por K⁺v', 'La fusión vesicular y exocitosis del neurotransmisor', 'El potencial de reposo basal', 'La difusión de la mielina'],
        correct: 1,
        explanation: 'El ingreso rápido de Ca²⁺ por canales Ca²⁺v es la señal indispensable que dispara la exocitosis de vesículas sinápticas.',
      },
      {
        id: 'qf304-u2-q5',
        domain: 'Cálculo',
        question: 'Un axón de 0,50 m conduce a 1,0 m/s sin mielina y a 50 m/s con mielina. ¿Cuánto tiempo ahorra la conducción saltatoria?',
        options: ['10 ms', '50 ms', '490 ms', '500 ms'],
        correct: 2,
        explanation: 'Sin mielina: 0,50 / 1,0 = 500 ms. Con mielina: 0,50 / 50 = 10 ms. Ahorro: 500 − 10 = 490 ms.',
      },
    ],
  },
  {
    unitNumber: 3,
    weeks: 'Semanas 9–12',
    title: 'Metabolismo energético y señalización',
    summary: 'Bioenergética mitocondrial, disponibilidad de ATP, acoplamiento con bombas, receptores de membrana/intracelulares y segundos mensajeros.',
    chapters: [
      { title: 'Producción de ATP, acoplamiento mitocondrial y función celular', lesson: u3c1 },
      { title: 'Receptores, segundos mensajeros, amplificación y terminación de señales', lesson: u3c2 },
    ],
    evaluation: [
      {
        id: 'qf304-u3-q1',
        domain: 'Conocimiento',
        question: '¿Qué fuerza impulsa directamente a la ATP sintasa en la membrana mitocondrial interna?',
        options: ['El gradiente de Na⁺ extracelular', 'La fuerza protón-motriz (gradiente electroquímico de H⁺)', 'La difusión simple de glucosa', 'La fosforilación por PKA'],
        correct: 1,
        explanation: 'La cadena respiratoria bombea protones al espacio intermembrana y su retorno controlado a través de la ATP sintasa impulsa la síntesis de ATP.',
      },
      {
        id: 'qf304-u3-q2',
        domain: 'Cálculo',
        question: 'Según la estequiometría de la Na⁺/K⁺-ATPasa (3 Na⁺ fuera / 2 K⁺ dentro / 1 ATP), ¿cuál es el costo mínimo de ATP para expulsar 15 pmol de Na⁺?',
        options: ['3 pmol', '5 pmol', '10 pmol', '15 pmol'],
        correct: 1,
        explanation: 'Dividiendo 15 pmol de Na⁺ entre 3 Na⁺ por ATP se requieren como mínimo 5 pmol de ATP (y se ingresan 10 pmol de K⁺).',
      },
      {
        id: 'qf304-u3-q3',
        domain: 'Interpretación',
        question: '¿Qué efecto característico produce un desacoplante que permeabiliza la membrana mitocondrial interna a protones?',
        options: ['Disminuye el consumo de O₂ y aumenta ATP', 'Aumenta el consumo de O₂ disipando energía como calor mientras cae la síntesis de ATP', 'Detiene la glucólisis anaeróbica', 'Incrementa el gradiente de H⁺'],
        correct: 1,
        explanation: 'Al fugarse los protones sin pasar por la ATP sintasa, la cadena respiratoria se acelera para compensar, pero casi no se forma ATP.',
      },
      {
        id: 'qf304-u3-q4',
        domain: 'Conocimiento',
        question: 'En la vía GPCR acoplada a Gq, ¿cuáles son los segundos mensajeros generados por fosfolipasa C-β?',
        options: ['AMPc y GTP', 'IP₃ (libera Ca²⁺) y DAG (activa PKC)', 'ATP y ADP', 'Glucosa y lactato'],
        correct: 1,
        explanation: 'PLCβ hidroliza fosfatidilinositol bisfosfato produciendo IP₃ (moviliza Ca²⁺ desde el retículo) y DAG (activa PKC en la membrana).',
      },
      {
        id: 'qf304-u3-q5',
        domain: 'Caso aplicado',
        question: 'Si un compuesto inhibe selectivamente la fosfodiesterasa (PDE) que degrada AMPc, ¿qué ocurre tras un estímulo Gs?',
        options: ['Se anula completamente el AMPc', 'Se bloquea la proteína Gq', 'Se eleva y prolonga la señal de AMPc y PKA', 'Se destruye la membrana plasmática'],
        correct: 2,
        explanation: 'Las PDE son un mecanismo clave de terminación de señal (AMPc → AMP); inhibirlas prolonga la respuesta mediada por AMPc.',
      },
    ],
  },
  {
    unitNumber: 4,
    weeks: 'Semanas 13–16',
    title: 'Respuestas celulares e integración fisiológica',
    summary: 'Regulación génica, adaptación y estrés celular, apoptosis vs. necrosis, homeostasis tisular y mecanismos farmacológicos generales.',
    chapters: [
      { title: 'Expresión génica, adaptación celular, estrés y diferenciación funcional', lesson: u4c1 },
      { title: 'Apoptosis, homeostasis tisular, enfermedad y respuesta a medicamentos', lesson: u4c2 },
    ],
    evaluation: [
      {
        id: 'qf304-u4-q1',
        domain: 'Conocimiento',
        question: '¿Cómo se denomina el aumento adaptativo del tamaño de células que tienen escasa capacidad de división?',
        options: ['Hiperplasia', 'Hipertrofia', 'Atrofia', 'Apoptosis'],
        correct: 1,
        explanation: 'La hipertrofia aumenta el volumen y contenido proteico de cada célula; la hiperplasia incrementa el número total de células.',
      },
      {
        id: 'qf304-u4-q2',
        domain: 'Cálculo',
        question: 'Una proteína inducida por estrés tiene vida media t½ = 12 h. Si cesa su síntesis nueva, ¿qué fracción queda tras 24 h?',
        options: ['50 %', '25 %', '12,5 %', '0 %'],
        correct: 1,
        explanation: 'En 24 h transcurren 2 vidas medias: (1/2)² = 1/4 = 25 %.',
      },
      {
        id: 'qf304-u4-q3',
        domain: 'Interpretación',
        question: '¿Qué rasgo distingue claramente a la apoptosis de la necrosis?',
        options: ['La necrosis requiere ATP y no produce inflamación', 'La apoptosis es un proceso activo dependiente de ATP que preserva la integridad de la membrana sin inflamación', 'Ambas rompen siempre la membrana plasmática', 'La apoptosis nunca involucra caspasas'],
        correct: 1,
        explanation: 'La apoptosis empaqueta los restos celulares en cuerpos apoptóticos fagocitados limpiamente, evitando el daño inflamatorio típico de la necrosis.',
      },
      {
        id: 'qf304-u4-q4',
        domain: 'Cálculo',
        question: 'Un tejido epitelial mantiene 2 × 10⁶ células en equilibrio y elimina 1 × 10⁵ células por día mediante apoptosis. ¿Cuál es su tasa diaria de renovación?',
        options: ['0,5 %/día', '5,0 %/día', '10,0 %/día', '20,0 %/día'],
        correct: 1,
        explanation: '(1 × 10⁵) / (2 × 10⁶) = 0,05 = 5,0 % diario para sostener el estado estacionario tisular.',
      },
      {
        id: 'qf304-u4-q5',
        domain: 'Caso aplicado',
        question: 'Al evaluar un fármaco que reduce el umbral apoptótico en un tejido enfermo, ¿qué aspecto crítico debe analizarse siempre?',
        options: ['Su color comercial', 'La selectividad respecto de tejidos sanos con alta tasa de renovación fisiológica', 'Ignorar los efectos sobre la mitocondria', 'Evaluar solo un parámetro osmótico'],
        correct: 1,
        explanation: 'La misma maquinaria apoptótica sostiene el equilibrio de tejidos sanos; falta de selectividad genera toxicidad relevante.',
      },
    ],
  },
];

export const QF304_FINAL_EXAM: EvalQuestion[] = [
  {
    id: 'qf304-ex-01',
    domain: 'Conocimiento',
    question: '¿Cuál es el papel osmótico fundamental de la Na⁺/K⁺-ATPasa frente al efecto Gibbs-Donnan?',
    options: ['Permite que entre agua ilimitadamente', 'Exporta 3 Na⁺ por 2 K⁺ para contrarrestar la entrada pasiva de Na⁺ y agua atraídos por aniones proteicos intracelulares', 'Convierte glucosa en proteínas', 'Elimina la bicapa lipídica'],
    correct: 1,
    explanation: 'Al mantener bajo [Na⁺]_i, la bomba compensa el desequilibrio osmótico generado por las proteínas intracelulares cargadas negativamente.',
  },
  {
    id: 'qf304-ex-02',
    domain: 'Cálculo',
    question: 'Si una solución contiene 0,10 mol/L de MgCl₂ (asumiendo disociación completa, i = 3), ¿cuál es su osmolaridad teórica ideal?',
    options: ['100 mOsm/L', '200 mOsm/L', '300 mOsm/L', '450 mOsm/L'],
    correct: 2,
    explanation: 'Osm = i × M × 1.000 = 3 × 0,10 × 1.000 = 300 mOsm/L.',
  },
  {
    id: 'qf304-ex-03',
    domain: 'Interpretación',
    question: 'En el esquema de fuerza impulsora electroquímica (V_m = −70 mV), ¿por qué el Ca²⁺ experimenta una entrada pasiva masiva cuando se abren sus canales?',
    options: ['Porque z = +2 y existe un gradiente químico ~18.000× en la misma dirección que la atracción eléctrica negativa', 'Porque E_Ca es negativo (−95 mV)', 'Porque Ca²⁺ no posee carga eléctrica', 'Porque la bomba SERCA empuja Ca²⁺ hacia el citosol'],
    correct: 0,
    explanation: 'E_Ca ronda +131 mV, generando una fuerza impulsora entrante superior a 200 mV en reposo.',
  },
  {
    id: 'qf304-ex-04',
    domain: 'Cálculo',
    question: 'A 37 °C, con [Cl⁻]_e = 110 mM y [Cl⁻]_i = 10 mM (z = −1), ¿cuál es E_Cl?',
    options: ['+64,0 mV', '−64,0 mV', '−95,0 mV', '0,0 mV'],
    correct: 1,
    explanation: 'E_Cl = (61,5 / −1) × log₁₀(110 / 10) = −61,5 × 1,0414 = −64,0 mV.',
  },
  {
    id: 'qf304-ex-05',
    domain: 'Interpretación',
    question: 'En la ecuación GHK, ¿qué sucede con V_m durante la fase de despolarización rápida cuando P_Na / P_K salta de 0,04 a 20?',
    options: ['Se vuelve más negativo que E_K', 'Permanece fijo en −70 mV', 'Salta rápidamente hacia valores positivos acercándose a E_Na', 'Se hace indefinido'],
    correct: 2,
    explanation: 'Cuando domina P_Na, el voltaje ponderado por permeabilidad se aproxima al equilibrio de Nernst del sodio (+66,6 mV).',
  },
  {
    id: 'qf304-ex-06',
    domain: 'Conocimiento',
    question: '¿Cuál es la diferencia clave entre un canal Na⁺v cerrado y uno inactivado?',
    options: ['No existe diferencia funcional', 'El cerrado puede abrirse de inmediato ante despolarización; el inactivado no puede reabrirse hasta repolarizarse', 'El inactivado deja pasar K⁺ libremente', 'El cerrado solo existe en neuronas sensoriales'],
    correct: 1,
    explanation: 'La compuerta h bloquea el poro durante la inactivación y origina el periodo refractario absoluto.',
  },
  {
    id: 'qf304-ex-07',
    domain: 'Caso aplicado',
    question: '¿Qué consecuencia inmediata tiene la inhibición rápida de la acetilcolinesterasa en una sinapsis colinérgica?',
    options: ['Se impide la síntesis de ATP', 'Prolonga la presencia y acción del neurotransmisor en la hendidura sináptica al bloquear su terminación enzimática', 'Bloquea los canales Ca²⁺v presinápticos', 'Transforma la sinapsis en eléctrica'],
    correct: 1,
    explanation: 'Al retrasar la degradación enzimática del neurotransmisor, la señal postsináptica se intensifica y extiende en el tiempo.',
  },
  {
    id: 'qf304-ex-08',
    domain: 'Cálculo',
    question: 'Para producir 300 nmol de ATP, ¿cuánto más glucosa consume una célula en glucólisis anaeróbica (2 ATP/glucosa) respecto a aeróbica (30 ATP/glucosa)?',
    options: ['2 veces más', '5 veces más', '15 veces más', '30 veces más'],
    correct: 2,
    explanation: 'Aeróbica: 300 / 30 = 10 nmol. Anaeróbica: 300 / 2 = 150 nmol. Razón: 150 / 10 = 15 veces.',
  },
  {
    id: 'qf304-ex-09',
    domain: 'Interpretación',
    question: 'En el esquema de disponibilidad de ATP, ¿qué ocurre al caer ATP al 10 % durante una hipoxia severa?',
    options: ['Aumenta la actividad de SERCA', 'Se mantiene intacto el gradiente de Na⁺', 'Fallan Na⁺/K⁺-ATPasa y SERCA, elevando el riesgo de edema osmótico y sobrecarga de Ca²⁺', 'Disminuye la permeabilidad pasiva'],
    correct: 2,
    explanation: 'La pérdida de bombeo activo primario desestabiliza simultáneamente el voltaje, el Ca²⁺ citosólico y el volumen celular.',
  },
  {
    id: 'qf304-ex-10',
    domain: 'Conocimiento',
    question: '¿Cuál vía de señalización suele producir respuestas más lentas (horas a días) mediante regulación directa de la transcripción génica?',
    options: ['Receptor ionotrópico', 'GPCR Gs', 'GPCR Gq', 'Receptor intracelular (nuclear o citosólico)'],
    correct: 3,
    explanation: 'Los ligandos lipofílicos activan receptores intracelulares que se unen al ADN modificando la síntesis de nuevas proteínas.',
  },
  {
    id: 'qf304-ex-11',
    domain: 'Conocimiento',
    question: '¿Qué programa celular ayuda a refoldar proteínas dañadas y reciclar organelos deteriorados ante estrés subletal?',
    options: ['Necrosis osmótica', 'Chaperonas y autofagia', 'Retroalimentación positiva de Na⁺v', 'Desacople protónico'],
    correct: 1,
    explanation: 'Chaperonas (proteínas de choque térmico) y autofagia preservan la proteostasis celular antes de que el daño sea irreversible.',
  },
  {
    id: 'qf304-ex-12',
    domain: 'Caso aplicado',
    question: '¿Por qué un mismo medicamento que modula un canal o receptor produce tanto efectos terapéuticos deseados como efectos adversos?',
    options: ['Porque no existen receptores específicos', 'Porque el mismo tipo de receptor, canal o vía de señalización suele expresarse con funciones fisiológicas en múltiples tejidos', 'Porque la apoptosis siempre lo destruye', 'Porque GHK no aplica a tejidos humanos'],
    correct: 1,
    explanation: 'La fisiología celular compartida entre distintos órganos explica que modular un blanco molecular repercuta más allá del tejido objetivo.',
  },
];

export const QF304_ALL_LESSONS: Lesson[] = QF304_UNITS.flatMap(u => u.chapters.map(c => c.lesson));
