import type { Lesson } from './lessons';
import type { EvalQuestion } from './unitSemesterAssessments';
import { QF102_UNITS, QF102_FINAL_EXAM, QF102_ALL_LESSONS } from './qf102AlgebraCalculo';
import { QF103_UNITS, QF103_FINAL_EXAM, QF103_ALL_LESSONS } from './qf103LaboratorioQuimico';
import { QF104_UNITS, QF104_FINAL_EXAM, QF104_ALL_LESSONS } from './qf104OrientacionFarmaceutica';
import { QF201_UNITS, QF201_FINAL_EXAM, QF201_ALL_LESSONS } from './qf201QuimicaGeneralII';
import { QF202_UNITS, QF202_FINAL_EXAM, QF202_ALL_LESSONS } from './qf202CalculoDiferencialIntegral';
import { QF203_UNITS, QF203_FINAL_EXAM, QF203_ALL_LESSONS } from './qf203FisicaGeneral';
import { QF204_UNITS, QF204_FINAL_EXAM, QF204_ALL_LESSONS } from './qf204BiologiaCelular';
import { QF303_UNITS, QF303_FINAL_EXAM, QF303_ALL_LESSONS } from './qf303EstadisticaAnalisisDatos';
import { QF304_UNITS, QF304_FINAL_EXAM, QF304_ALL_LESSONS } from './qf304FisiologiaCelular';
import { QF401_UNITS, QF401_FINAL_EXAM, QF401_ALL_LESSONS } from './qf401QuimicaOrganicaII';
import { QF402_UNITS, QF402_FINAL_EXAM, QF402_ALL_LESSONS } from './qf402QuimicaAnaliticaII';
import { QF403_UNITS, QF403_FINAL_EXAM, QF403_ALL_LESSONS } from './qf403FisicoquimicaI';
import { QF404_UNITS, QF404_FINAL_EXAM, QF404_ALL_LESSONS } from './qf404FisiologiaSistemas';
import { QF501_UNITS, QF501_FINAL_EXAM, QF501_ALL_LESSONS } from './qf501Bioquimica';
import { QF502_UNITS, QF502_FINAL_EXAM, QF502_ALL_LESSONS } from './qf502EspectroscopiaHeterociclos';
import { QF503_UNITS, QF503_FINAL_EXAM, QF503_ALL_LESSONS } from './qf503FarmacologiaGeneral';
import { QF504_UNITS, QF504_FINAL_EXAM, QF504_ALL_LESSONS } from './qf504BotanicaFarmacognosia';
import { QF602_UNITS, QF602_FINAL_EXAM, QF602_ALL_LESSONS } from './qf602FarmacologiaSistemasI';

export type UniversitySubjectStatus = 'desarrollado' | 'indice';

export interface UniversityUnit {
  unitNumber: number;
  weeks: string;
  title: string;
  summary: string;
  chapters: { title: string; lesson: Lesson }[];
  evaluation: EvalQuestion[];
}

export interface UniversitySubject {
  code: string;
  title: string;
  area:
    | 'Ciencias Básicas'
    | 'Química Orgánica'
    | 'Química Analítica'
    | 'Fisicoquímica'
    | 'Bioquímica y Ciencias Biológicas'
    | 'Farmacología y Toxicología'
    | 'Farmacocinética y Biofarmacia'
    | 'Tecnología Farmacéutica'
    | 'Farmacoterapia y Farmacia Clínica'
    | 'Salud Pública y Legislación'
    | 'Gestión y Calidad'
    | 'Investigación y Titulación';
  status: UniversitySubjectStatus;
  summary: string;
  objectives: string[];
  topics: string[];
  lessons?: Lesson[];
  quiz?: EvalQuestion[];
  units?: UniversityUnit[];
  finalExam?: EvalQuestion[];
}

export interface UniversitySemester {
  semester: number;
  label: string;
  cycle: 'Básico / Bachiller' | 'Ciencias Preclínicas' | 'Profesional' | 'Integración y Titulación';
  subjects: UniversitySubject[];
}

export const UNIVERSITY_TRACK_META = {
  title: 'Química y Farmacia',
  subtitle: 'Ruta universitaria independiente · 11 semestres referenciales',
  referenceNote:
    'Estructura académica referencial inspirada en la malla pública de Química y Farmacia de la Universidad de Chile (11 semestres). Todos los contenidos desarrollados son originales y complementarios; no reemplazan docencia universitaria ni otorgan título profesional.',
  referenceUrl: 'https://quimica.uchile.cl/carreras/4977/quimica-y-farmacia',
};

const QF_GENERAL_CHEM_LESSON: Lesson = {
  goal: 'Relacionar estructura electrónica, equilibrio ácido-base y ecuación de Henderson-Hasselbalch con la ionización de fármacos débiles.',
  opening: 'La absorción intestinal, la unión a proteínas plasmáticas y la excreción renal de numerosos principios activos dependen directamente del equilibrio ácido-base y del grado de ionización molecular.',
  sections: [
    [
      'Equilibrio químico, Ka y escala pKa',
      'En disolución acuosa, un ácido débil (HA) se disocia parcialmente en protón (H+) y base conjugada (A−). La constante de disociación ácida Ka cuantifica la magnitud de ese equilibrio, y su logaritmo negativo (pKa = −log10 Ka) permite comparar fuerzas ácidas en una escala manejable.',
      'Para los fármacos, el pKa no indica si la molécula es «fuerte» o «segura», sino el valor de pH exacto al cual el 50 % de las moléculas se encuentran ionizadas y el 50 % no ionizadas.',
    ],
    [
      'Ecuación de Henderson-Hasselbalch en ciencias farmacéuticas',
      'Para un ácido débil: pH = pKa + log([A−] / [HA]). Para una base débil (BH+ ⇌ B + H+): pH = pKa + log([B] / [BH+]). En general, la forma no ionizada (neutra) suele ser más lipofílica y atraviesa con mayor facilidad membranas lipídicas por difusión pasiva, mientras que la forma ionizada suele ser más hidrosoluble.',
    ],
  ],
  table: {
    caption: 'Predominio de especie según relación pH y pKa',
    rows: [
      ['Condición', 'Ácido débil (HA / A−)', 'Base débil (BH+ / B)'],
      ['pH < pKa', 'Predomina forma no ionizada (HA, más lipofílica)', 'Predomina forma ionizada (BH+, más hidrosoluble)'],
      ['pH = pKa', '50 % HA y 50 % A−', '50 % BH+ y 50 % B'],
      ['pH > pKa', 'Predomina forma ionizada (A−, más hidrosoluble)', 'Predomina forma no ionizada (B, más lipofílica)'],
    ],
  },
  examples: [
    [
      'Cálculo de proporción ionizado / no ionizado para ácido débil',
      [
        'Un ácido débil modelo tiene pKa = 4,0 y se encuentra en un medio con pH = 6,0.',
        'pH − pKa = 6,0 − 4,0 = +2,0 → log([A−]/[HA]) = 2,0.',
        'Por tanto [A−]/[HA] = 10² = 100 : 1. Cerca del 99 % del fármaco estará ionizado en ese medio.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Influencia del pH urinario en eliminación de ácidos débiles',
    context: 'Un análisis teórico evalúa el efecto de modificar el pH del filtrado tubular en la excreción de un ácido débil.',
    analysis: 'Al alcalinizar el medio (pH > pKa), aumenta la fracción ionizada (A−), lo que dificulta su reabsorción pasiva a través del epitelio tubular (fenómeno de «atrapamiento iónico»).',
    decision: 'Reconocer cómo la fisicoquímica ácido-base fundamenta principios toxicológicos; en la práctica clínica cualquier intervención exige indicación médica especializada.',
  },
  commonErrors: [
    ['Asumir que un pKa bajo significa que un fármaco es siempre un ácido', 'Una base débil también puede poseer pKa bajo (ej. piridina ≈ 5,2); identifica primero el grupo funcional ácido o básico.'],
    ['Invertir la razón del logaritmo en Henderson-Hasselbalch', 'Recuerda: para ácidos el numerador es la forma ionizada [A−]; para bases el numerador es la forma neutra [B].'],
  ],
  practice: [
    ['Para una base débil de pKa 8,0 en plasma (pH 7,4), ¿predomina la forma ionizada o la no ionizada?', 'Como pH (7,4) < pKa (8,0), predomina la forma protonada/ionizada (BH+).'],
    ['¿Qué porcentaje se encuentra ionizado cuando pH = pKa?', 'Exactamente el 50 % (razón 1:1).'],
  ],
  unitSummary: 'Dominar pKa y Henderson-Hasselbalch conecta directamente la química general con la solubilidad, absorción y eliminación renal de fármacos.',
  takeaway: 'La especie no ionizada favorece la difusión por membranas; la relación pH − pKa determina su proporción exacta.',
  feedback: 'Verifica siempre si la molécula se comporta como ácido o base débil antes de aplicar Henderson-Hasselbalch.',
  sources: [
    ['NCBI Bookshelf · Ionization and Henderson-Hasselbalch', 'https://www.ncbi.nlm.nih.gov/books/NBK507807/'],
    ['U. de Chile · Química y Farmacia', 'https://quimica.uchile.cl/carreras/4977/quimica-y-farmacia'],
  ],
};

const QF_ORGANIC_CHEM_LESSON: Lesson = {
  goal: 'Identificar grupos funcionales farmacéuticos, estereoisomería (enantiómeros) y su repercusión sobre afinidad y seguridad biológica.',
  opening: 'Dos moléculas con la misma fórmula molecular y conectividad idéntica pueden exhibir potencias o toxicidades completamente distintas si difieren en su orientación tridimensional.',
  sections: [
    [
      'Quiralidad y receptores biológicos',
      'Un carbono unido a cuatro sustituyentes distintos constituye un centro quiral (estereocentro). Los enantiómeros son imágenes especulares no superponibles que poseen iguales propiedades físicas escalares (punto de fusión, solubilidad en solventes aquirales), pero pueden interactuar de manera muy distinta con enzimas y receptores proteicos (que también son quirales).',
      'En farmacología se distingue el eutómero (enantiómero más activo para la diana deseada) del distómero (menos activo o responsable de efectos adversos o interacciones diferentes).',
    ],
    [
      'Grupos funcionales y propiedades ADME',
      'Hidroxilos (−OH) y aminas aumentan polaridad e interacción por puentes de hidrógeno; ésteres son susceptibles a hidrólisis enzimática (esterasas) y se emplean a menudo en profármacos; amidas ofrecen mayor estabilidad metabólica; anillos aromáticos halogenados incrementan lipofilia y pueden prolongar vida media.',
    ],
  ],
  table: {
    caption: 'Impacto estructural de grupos funcionales comunes en fármacos',
    rows: [
      ['Grupo funcional', 'Propiedad dominante', 'Relevancia farmacéutica'],
      ['Éster', 'Susceptible a hidrólisis rápida', 'Útil en profármacos y fármacos de acción breve'],
      ['Amida', 'Mayor estabilidad frente a hidrólisis', 'Mayor duración frente a análogos éster'],
      ['Centro quiral', 'Estereoselectividad frente a receptores', 'Diferencias de potencia, metabolismo o toxicidad'],
    ],
  },
  examples: [
    [
      'Comparación conceptual entre racemato y enantiómero puro',
      [
        'Un medicamento racémico contiene mezcla 50:50 de enantiómeros (R) y (S).',
        'Si la diana terapéutica reconoce preferentemente al isómero (S), la mitad de la masa administrada aporta menor actividad o metabolismo diferenciado.',
        'Por ello la industria farmacéutica estudia tanto la separación enantiomérica como la síntesis asimétrica.',
      ],
    ],
  ],
  commonErrors: [
    ['Confundir isómeros constitucionales con enantiómeros', 'Los enantiómeros tienen la misma conectividad pero configuración opuesta en todos sus centros quirales.'],
    ['Suponer que dos enantiómeros siempre tienen igual velocidad de metabolismo', 'Las enzimas CYP también son quirales y pueden metabolizar un isómero más rápido que el otro.'],
  ],
  practice: [
    ['¿Qué condición convierte a un átomo de carbono en un centro quiral clásico?', 'Estar unido mediante enlaces simples a cuatro grupos o sustituyentes diferentes.'],
    ['¿Por qué una amida suele resistir mejor la hidrólisis plasmática que un éster?', 'Porque el enlace amida presenta mayor estabilización por resonancia y menor susceptibilidad nucleofílica.'],
  ],
  unitSummary: 'La estructura tridimensional y los grupos funcionales explican afinidad al receptor, estabilidad química y comportamiento metabólico.',
  takeaway: 'En un entorno biológico quiral, la estereoquímica modifica potencia, farmacocinética y seguridad.',
  feedback: 'Evalúa siempre polaridad, reactividad de grupos funcionales y centros quirales.',
  sources: [
    ['NCBI Bookshelf · Stereochemistry in Drug Action', 'https://www.ncbi.nlm.nih.gov/books/'],
    ['U. de Chile · Química y Farmacia', 'https://quimica.uchile.cl/carreras/4977/quimica-y-farmacia'],
  ],
};

const QF_ANALYTICAL_LESSON: Lesson = {
  goal: 'Comprender curvas de calibración, linealidad, límite de detección (LD) y cuantificación (LC) en control analítico de medicamentos.',
  opening: 'Asegurar que un comprimido contiene realmente la potencia declarada exige métodos analíticos validados (HPLC, espectrofotometría UV-Vis, titulación) con incertidumbre conocida.',
  sections: [
    [
      'Ley de Beer-Lambert y calibración cuantitativa',
      'En espectrofotometría UV-Vis, la absorbancia (A) es proporcional a la concentración (c) en el rango lineal: A = ε · b · c, donde ε es la absortividad molar y b el paso óptico de la cubeta. Una curva de calibración relaciona señales medidas con estándares certificados de concentración conocida para cuantificar una muestra problema.',
    ],
    [
      'Validación analítica: exactitud, precisión, LD y LC',
      'Exactitud mide qué tan cerca está el promedio obtenido del valor verdadero; precisión mide la dispersión entre mediciones repetidas (repetibilidad/reproducibilidad). Un método puede ser muy preciso (resultados agrupados) pero inexacto (sesgado por mala calibración). El límite de detección (LD) indica la menor cantidad detectable; el límite de cuantificación (LC) indica la menor cantidad medible con exactitud y precisión aceptables.',
    ],
  ],
  table: {
    caption: 'Parámetros esenciales de desempeño analítico',
    rows: [
      ['Parámetro', 'Pregunta que responde', 'Señal de falla'],
      ['Exactitud', '¿Coincide el promedio con el estándar real?', 'Sesgo sistemático por balanza o dilución errónea'],
      ['Precisión', '¿Qué tan repetibles son las réplicas?', 'Desviación estándar relativa (RSD) excesiva'],
      ['Linealidad', '¿La respuesta es proporcional al rango evaluado?', 'Curvatura a altas absorbancias o saturación'],
    ],
  },
  examples: [
    [
      'Cálculo mediante curva lineal y = 0,020x + 0,010',
      [
        'Se obtiene una absorbancia de muestra y = 0,410 (dentro del rango calibrado).',
        'Despejando x = (0,410 − 0,010) / 0,020 = 0,400 / 0,020 = 20,0 µg/mL.',
        'Si la muestra fue diluida 1:10 previamente, la concentración original es 200 µg/mL.',
      ],
    ],
  ],
  commonErrors: [
    ['Extrapolar concentraciones fuera del rango lineal calibrado', 'Más allá del estándar superior, la respuesta puede desviarse de la linealidad.'],
    ['Olvidar el factor de dilución al reportar el resultado final', 'Subestima drásticamente la potencia real de la muestra.'],
  ],
  practice: [
    ['¿Qué diferencia exactitud de precisión en control de calidad?', 'Exactitud refleja cercanía al valor verdadero; precisión refleja concordancia entre réplicas.'],
    ['¿Por qué no debe cuantificarse un analito en su LD en lugar de su LC?', 'Porque en el LD se detecta su presencia, pero la incertidumbre aún es demasiado alta para cuantificar con exactitud y precisión válidas.'],
  ],
  unitSummary: 'El control de calidad químico se sostiene en calibración dentro de rango lineal, factores de dilución exactos y verificación simultánea de exactitud y precisión.',
  takeaway: 'Una medición analítica confiable exige exactitud, precisión, linealidad y respeto estricto de los límites del método.',
  feedback: 'Verifica rango calibrado y factor de dilución antes de concluir la concentración.',
  sources: [
    ['OMS · International Pharmacopoeia', 'https://www.who.int/teams/health-product-policy-and-standards/standards-and-specifications/norms-and-standards/pharmacopoeia'],
  ],
};

const QF_PK_LESSON: Lesson = {
  goal: 'Relacionar depuración (CL), volumen de distribución (Vd), vida media (t½) y estado estacionario en farmacocinética cuantitativa.',
  opening: 'En el ámbito universitario, la farmacocinética pasa de conceptos cualitativos a relaciones matemáticas que explican cómo el organismo gobierna la concentración plasmática en el tiempo.',
  sections: [
    [
      'Relación fundamental entre t½, Vd y CL',
      'En cinética lineal de primer orden con modelo monocompartimental: t½ = (0,693 × Vd) / CL. Esta ecuación muestra que la vida media es una variable secundaria dependiente de dos parámetros fisiológicos primarios: el volumen de distribución (Vd, que refleja qué tanto se reparte el fármaco hacia tejidos) y el aclaramiento o depuración (CL, volumen de plasma depurado por unidad de tiempo).',
      'Por ejemplo, si la insuficiencia renal reduce CL a la mitad sin modificar Vd, la vida media se duplica. En cambio, cambios de Vd también modifican t½ aun con depuración constante.',
    ],
    [
      'Biodisponibilidad (F) y concentración media en estado estacionario',
      'La concentración promedio en estado estacionario tras dosis múltiples repetidas depende de la tasa de entrada efectiva frente a la depuración: Css,prom = (F × Dosis) / (CL × τ), donde τ es el intervalo de dosificación. El estado estacionario se alcanza aproximadamente tras 4 a 5 vidas medias.',
    ],
  ],
  table: {
    caption: 'Parámetros farmacocinéticos primarios y secundarios',
    rows: [
      ['Parámetro', 'Tipo', 'Interpretación fisiológica'],
      ['Volumen de distribución (Vd)', 'Primario', 'Relación entre cantidad total en el cuerpo y concentración plasmática'],
      ['Depuración / Clearance (CL)', 'Primario', 'Capacidad total de eliminación orgánica (L/h o mL/min)'],
      ['Vida media (t½)', 'Secundario', 'Tiempo requerido para reducir la concentración plasmática en 50 %'],
    ],
  },
  examples: [
    [
      'Estimación académica de t½ a partir de Vd y CL',
      [
        'Un fármaco modelo tiene Vd = 40 L y CL = 4 L/h.',
        't½ = (0,693 × 40) / 4 = 27,72 / 4 ≈ 6,93 h.',
        'El estado estacionario aproximado se alcanza en ~5 × 6,93 h ≈ 34,7 h.',
      ],
    ],
  ],
  commonErrors: [
    ['Creer que t½ depende exclusivamente de la función hepática o renal', 't½ también aumenta cuando aumenta Vd (ej. obesidad en fármacos muy lipofílicos).'],
    ['Mezclar unidades (Vd en L y CL en mL/min)', 'Convierte siempre a unidades compatibles antes de dividir.'],
  ],
  practice: [
    ['Si CL cae a la mitad manteniendo Vd constante, ¿qué ocurre con t½?', 't½ se duplica según t½ = 0,693 × Vd / CL.'],
    ['¿Cuántas vidas medias se requieren aproximadamente para alcanzar el estado estacionario?', 'Entre 4 y 5 vidas medias (~94–97 % del equilibrio).'],
  ],
  unitSummary: 'Entender Vd y CL como determinantes primarios permite predecir cómo la insuficiencia orgánica o la composición corporal modifican t½ y Css.',
  takeaway: 't½ es un parámetro derivado: cambia siempre que cambie Vd o CL.',
  feedback: 'Homologa unidades de volumen y tiempo antes de aplicar ecuaciones farmacocinéticas.',
  sources: [
    ['NCBI Bookshelf · Pharmacokinetics Basics', 'https://www.ncbi.nlm.nih.gov/books/NBK557744/'],
  ],
};

export const UNIVERSITY_SEMESTERS: UniversitySemester[] = [
  {
    semester: 1,
    label: 'Semestre I',
    cycle: 'Básico / Bachiller',
    subjects: [
      {
        code: 'QF-101',
        title: 'Química General I',
        area: 'Ciencias Básicas',
        status: 'desarrollado',
        summary: 'Estructura atómica, enlace químico, estequiometría y equilibrios ácido-base aplicados a fármacos.',
        objectives: [
          'Relacionar estructura electrónica y enlace con propiedades fisicoquímicas de moléculas activas.',
          'Aplicar pKa y la ecuación de Henderson-Hasselbalch a equilibrios de ionización farmacéutica.',
        ],
        topics: ['Estructura atómica y enlace', 'Equilibrio químico y ácido-base', 'Ecuación de Henderson-Hasselbalch'],
        lessons: [QF_GENERAL_CHEM_LESSON],
        quiz: [
          {
            id: 'qf101-q1',
            domain: 'Cálculo',
            question: 'Para un ácido débil con pKa = 5,0 en un medio de pH = 7,0, ¿cuál es la razón [A−] / [HA]?',
            options: ['1 : 1', '10 : 1', '100 : 1', '1 : 100'],
            correct: 2,
            explanation: 'pH − pKa = 2,0, por lo que log([A−]/[HA]) = 2,0 → [A−]/[HA] = 100 : 1.',
          },
          {
            id: 'qf101-q2',
            domain: 'Interpretación',
            question: 'Para una base débil en un medio ácido (pH < pKa), ¿qué especie predomina?',
            options: ['La base neutra (B)', 'La forma protonada/ionizada (BH+)', 'Ambas en 50 % exacto', 'No se ioniza'],
            correct: 1,
            explanation: 'Al disminuir el pH por debajo del pKa de una base débil, el equilibrio se desplaza hacia la especie protonada BH+ (más hidrosoluble).',
          },
        ],
      },
      {
        code: 'QF-102',
        title: 'Introducción al Álgebra y Cálculo',
        area: 'Ciencias Básicas',
        status: 'desarrollado',
        summary:
          'Curso semestral universitario de 16 semanas (4 unidades, 8 capítulos): lógica, demostraciones, números reales, polinomios, complejos, matrices, sistemas lineales, funciones exponenciales/logarítmicas/trigonométricas, límites, continuidad e introducción a la derivada aplicados a ciencias químicas y farmacéuticas.',
        objectives: [
          'Construir y evaluar proposiciones lógicas, contrarrecíprocas, negaciones con cuantificadores y pruebas por inducción matemática.',
          'Resolver desigualdades racionales y con valor absoluto, sumatorias geométricas y desarrollos binomiales.',
          'Factorizar polinomios, operar números complejos (De Moivre) y resolver sistemas lineales con matrices y determinantes.',
          'Modelar cinética de primer orden, pH/pKa, saturación enzimática y tasas de cambio instantáneas mediante funciones, límites, continuidad y derivada inicial.',
        ],
        topics: [
          'Unidad 1 (Sem 1–4): Lógica, conjuntos, ℝ, desigualdades y sumatorias',
          'Unidad 2 (Sem 5–8): Polinomios, complejos, matrices y sistemas lineales',
          'Unidad 3 (Sem 9–12): Funciones, exponenciales, logaritmos y trigonometría',
          'Unidad 4 (Sem 13–16): Límites, continuidad y derivada inicial',
        ],
        units: QF102_UNITS,
        finalExam: QF102_FINAL_EXAM,
        lessons: QF102_ALL_LESSONS,
        quiz: QF102_FINAL_EXAM,
      },
      {
        code: 'QF-103',
        title: 'Técnicas de Laboratorio Químico',
        area: 'Ciencias Básicas',
        status: 'desarrollado',
        summary:
          'Curso semestral universitario de 16 semanas (4 unidades, 8 capítulos): bioseguridad química, normativa SGA/FDS (D.S. 57/2019), gestión de residuos, balanzas y material volumétrico Clase A/B, preparación y dilución de soluciones, gravimetría, volumetría ácido-base, cifras significativas, estadística básica y propagación de incertidumbre (GUM/NIST).',
        objectives: [
          'Aplicar la jerarquía de controles, seleccionar EPP compatibles y leer etiquetas SGA y HDS de 16 secciones (D.S. 57/2019) para almacenar reactivos y segregar residuos peligrosos.',
          'Operar balanzas analíticas y material volumétrico Clase A (TD/TC), verificar volúmenes gravimétricamente y preparar soluciones y diluciones exactas.',
          'Ejecutar y calcular análisis gravimétricos (peso constante y factor gravimétrico) y volumétricos (patrones primarios, estandarización, indicadores y retrovaloración).',
          'Reportar resultados experimentales con cifras significativas, desviación estándar, prueba Q de Dixon e incertidumbre combinada/expandida según GUM y NIST.',
        ],
        topics: [
          'Unidad 1 (Sem 1–4): Bioseguridad, SGA/HDS (D.S. 57/2019) y residuos',
          'Unidad 2 (Sem 5–8): Balanzas, material volumétrico y soluciones',
          'Unidad 3 (Sem 9–12): Gravimetría y volumetría ácido-base',
          'Unidad 4 (Sem 13–16): Cifras significativas, estadística e incertidumbre',
        ],
        units: QF103_UNITS,
        finalExam: QF103_FINAL_EXAM,
        lessons: QF103_ALL_LESSONS,
        quiz: QF103_FINAL_EXAM,
      },
      {
        code: 'QF-104',
        title: 'Orientación Farmacéutica',
        area: 'Salud Pública y Legislación',
        status: 'desarrollado',
        summary:
          'Curso semestral universitario de 16 semanas (4 unidades, 8 capítulos): evolución histórica y paradigma de atención farmacéutica, perfil del QF e interdisciplinariedad, arquitectura del sistema de salud chileno, establecimientos (D.S. 466) y Ley 20.724, bioética, Ley 20.584, Art. 100 del Código Sanitario, comunicación teach-back, farmacovigilancia (SVI), industria, salud pública e integración del Semestre I.',
        objectives: [
          'Explicar la evolución histórica de la farmacia y diferenciar las competencias legales del QF frente a otros integrantes del equipo de salud (incluido TENS).',
          'Distinguir las funciones de MINSAL, ISP/ANAMED, SEREMI, CENABAST, FONASA/ISAPRE y Superintendencia de Salud, junto con la tipología de establecimientos del D.S. 466.',
          'Aplicar principios bioéticos, la Ley 20.584, la prohibición de incentivos económicos (Art. 100), la técnica teach-back y la notificación de RAM en el SVI.',
          'Describir los campos profesionales en industria (QC/QA, regulatorios, I+D), salud pública, farmacia clínica y su articulación con los 11 semestres.',
        ],
        topics: [
          'Unidad 1 (Sem 1–4): Historia, ciencias farmacéuticas y campo profesional',
          'Unidad 2 (Sem 5–8): Sistema de salud chileno y establecimientos (D.S. 466)',
          'Unidad 3 (Sem 9–12): Ética, comunicación, SVI y seguridad del medicamento',
          'Unidad 4 (Sem 13–16): Industria, salud pública e integración formativa',
        ],
        units: QF104_UNITS,
        finalExam: QF104_FINAL_EXAM,
        lessons: QF104_ALL_LESSONS,
        quiz: QF104_FINAL_EXAM,
      },
    ],
  },
  {
    semester: 2,
    label: 'Semestre II',
    cycle: 'Básico / Bachiller',
    subjects: [
      {
        code: 'QF-201',
        title: 'Química General II',
        area: 'Ciencias Básicas',
        status: 'desarrollado',
        summary:
          'Asignatura universitaria de 16 semanas organizada en cuatro unidades: termodinámica química y espontaneidad, equilibrio químico y principio de Le Chatelier, equilibrio ácido-base, amortiguadores, solubilidad y electroquímica, y cinética química con catálisis e integración farmacéutica.',
        objectives: [
          'Aplicar el primer y segundo principio de la termodinámica para predecir calor de reacción, entropía, energía libre de Gibbs y temperaturas de inversión de espontaneidad.',
          'Plantear constantes de equilibrio (Kc, Kp, Q) y tablas ICE para determinar composiciones de equilibrio y analizar perturbaciones mediante Le Chatelier y van ’t Hoff.',
          'Calcular pH de ácidos y bases débiles, sistemas amortiguadores con Henderson-Hasselbalch, solubilidad molar (Kps) y potenciales de celda mediante la ecuación de Nernst.',
          'Determinar leyes de velocidad, vidas medias, tiempos de vida útil (t90), energía de activación (Arrhenius) y efecto catalítico en estabilidad y formulación farmacéutica.',
        ],
        topics: [
          'Entalpía, calorimetría y ley de Hess',
          'Entropía, energía libre de Gibbs y espontaneidad',
          'Constantes Kc/Kp, cociente Q y tablas ICE',
          'Le Chatelier y ecuación de van ’t Hoff',
          'Equilibrio ácido-base y soluciones amortiguadoras',
          'Producto de solubilidad (Kps) y ecuación de Nernst',
          'Cinética química de orden 0, 1 y 2 y vida útil (t90)',
          'Ecuación de Arrhenius, catálisis e integración farmacéutica',
        ],
        units: QF201_UNITS,
        finalExam: QF201_FINAL_EXAM,
        lessons: QF201_ALL_LESSONS,
        quiz: QF201_FINAL_EXAM,
      },
      {
        code: 'QF-202',
        title: 'Cálculo Diferencial e Integral',
        area: 'Ciencias Básicas',
        status: 'desarrollado',
        summary:
          'Asignatura universitaria de 16 semanas organizada en cuatro unidades: límites, continuidad y fundamentos del cálculo diferencial; regla de la cadena, derivación implícita, extremos, optimización y tasas relacionadas; antiderivadas, sumas de Riemann, TFC, sustitución y partes; e integrales impropias, métodos numéricos y ecuaciones diferenciales de primer orden aplicadas a farmacia.',
        objectives: [
          'Evaluar límites finitos, laterales, infinitos y al infinito, clasificar discontinuidades y calcular derivadas por definición y reglas algebraicas.',
          'Aplicar regla de la cadena, derivación implícita, criterios de primera y segunda derivada, optimización y tasas relacionadas a modelos de concentración y respuesta.',
          'Construir antiderivadas, sumas de Riemann e integrales definidas mediante el teorema fundamental del cálculo, sustitución u e integración por partes.',
          'Resolver integrales impropias (AUC₀→∞), fracciones parciales, aproximaciones numéricas (trapecios y Simpson 1/3) y ecuaciones diferenciales de primer orden.',
        ],
        topics: [
          'Límites laterales, infinitos y continuidad',
          'Derivada como razón de cambio y reglas básicas',
          'Regla de la cadena y derivación implícita',
          'Máximos, mínimos, optimización y tasas relacionadas',
          'Antiderivadas, sumas de Riemann y TFC',
          'Sustitución u e integración por partes',
          'Integrales impropias, trapecios y Simpson 1/3',
          'Ecuaciones diferenciales de primer orden (eliminación e infusión)',
        ],
        units: QF202_UNITS,
        finalExam: QF202_FINAL_EXAM,
        lessons: QF202_ALL_LESSONS,
        quiz: QF202_FINAL_EXAM,
      },
      {
        code: 'QF-203',
        title: 'Física General',
        area: 'Ciencias Básicas',
        status: 'desarrollado',
        summary:
          'Asignatura universitaria de 16 semanas organizada en cuatro unidades con cinco gráficos interactivos en unidades SI: mecánica clásica (conversión de unidades, cinemática, Newton, trabajo y energía), fluidos y transporte (hidrostática, Pascal, Arquímedes, continuidad, Bernoulli y Poiseuille), termodinámica física y ondas (calor, Fourier, enfriamiento de Newton, MAS y fotones), y electricidad y óptica instrumental (Coulomb, ley de Ohm, Snell y Beer–Lambert).',
        objectives: [
          'Convertir magnitudes al Sistema Internacional, validar ecuaciones mediante análisis dimensional y aplicar cinemática, leyes de Newton y conservación de la energía.',
          'Calcular presión hidrostática, empuje, velocidad y caída de presión (continuidad y Bernoulli), y caudal laminar (Poiseuille) verificando el número de Reynolds.',
          'Cuantificar calor sensible/latente, transferencia térmica (Fourier y Newton), parámetros ondulatorios y energía fotónica UV-Vis/IR.',
          'Analizar fuerzas electrostáticas, potencial de membrana, circuitos CC (ley de Ohm y potencia), ley de Snell y espectrofotometría Beer–Lambert.',
        ],
        topics: [
          'Unidades SI, análisis dimensional, vectores y MRUA',
          'Leyes de Newton, fricción, trabajo, energía y potencia',
          'Hidrostática, Pascal y principio de Arquímedes',
          'Continuidad, Bernoulli, viscosidad y Poiseuille',
          'Calor, leyes termodinámicas, Fourier y enfriamiento de Newton',
          'Oscilaciones, ondas y energía del espectro electromagnético',
          'Carga, campo y potencial eléctrico (bioelectricidad)',
          'Ley de Ohm, circuitos CC, Snell y Beer–Lambert',
        ],
        units: QF203_UNITS,
        finalExam: QF203_FINAL_EXAM,
        lessons: QF203_ALL_LESSONS,
        quiz: QF203_FINAL_EXAM,
      },
      {
        code: 'QF-204',
        title: 'Biología Celular',
        area: 'Bioquímica y Ciencias Biológicas',
        status: 'desarrollado',
        summary:
          'Asignatura universitaria de 16 semanas organizada en cuatro unidades con cinco esquemas y modelos interactivos originales: organización celular y microscopía, membranas y transporte transmembrana (incluyendo ósmosis interactiva), información genética y señalización por receptores, y ciclo celular, apoptosis, diferenciación y fundamentos del cáncer.',
        objectives: [
          'Comparar células procariotas y eucariotas, relacionar compartimentación y citoesqueleto con función celular e interpretar imágenes de microscopía óptica y electrónica.',
          'Explicar el modelo de mosaico fluido y los mecanismos de difusión, ósmosis, transporte facilitado, transporte activo y tráfico vesicular en absorción de fármacos.',
          'Integrar el flujo ADN–ARN–proteína, la regulación génica y las cuatro familias de receptores con la señalización intracelular y la biotecnología farmacéutica.',
          'Analizar fases y controles del ciclo celular, mitosis/meiosis, apoptosis frente a necrosis, homeostasis tisular y bases celulares del cáncer.',
        ],
        topics: [
          'Teoría celular, procariotas vs. eucariotas y organelos',
          'Citoesqueleto e interpretación de microscopía',
          'Bicapa lipídica, mosaico fluido y proteínas de membrana',
          'Difusión, ósmosis, transporte activo y tráfico vesicular',
          'ADN, ARN, replicación, transcripción, traducción y destino proteico',
          'Señalización celular, GPCR, ionotrópicos, RTK y nucleares',
          'Ciclo celular (CDK/ciclinas), mitosis y meiosis',
          'Apoptosis, diferenciación y fundamentos del cáncer',
        ],
        units: QF204_UNITS,
        finalExam: QF204_FINAL_EXAM,
        lessons: QF204_ALL_LESSONS,
        quiz: QF204_FINAL_EXAM,
      },
    ],
  },
  {
    semester: 3,
    label: 'Semestre III',
    cycle: 'Básico / Bachiller',
    subjects: [
      {
        code: 'QF-301',
        title: 'Química Orgánica I',
        area: 'Química Orgánica',
        status: 'desarrollado',
        summary: 'Hibridación, grupos funcionales, estereoisomería, quiralidad y reactividad orgánica aplicada.',
        objectives: [
          'Distinguir grupos funcionales clave y predecir polaridad e interacciones con receptores.',
          'Analizar estereoquímica y quiralidad en moléculas con actividad biológica.',
        ],
        topics: ['Estereoquímica y quiralidad', 'Grupos funcionales farmacéuticos', 'Sustitución y eliminación'],
        lessons: [QF_ORGANIC_CHEM_LESSON],
        quiz: [
          {
            id: 'qf301-q1',
            domain: 'Conocimiento',
            question: '¿Qué caracteriza a un par de enantiómeros?',
            options: ['Distinta fórmula molecular', 'Imágenes especulares no superponibles', 'Igual efecto biológico en todos los receptores', 'Enlaces diferentes'],
            correct: 1,
            explanation: 'Los enantiómeros comparten fórmula y conectividad, pero son imágenes especulares no superponibles que pueden interactuar distinto con receptores quirales.',
          },
        ],
      },
      {
        code: 'QF-302',
        title: 'Química Analítica I',
        area: 'Química Analítica',
        status: 'desarrollado',
        summary: 'Equilibrios analíticos, validación cuantitativa, calibración lineal, LD/LC y espectrofotometría.',
        objectives: [
          'Diferenciar exactitud, precisión, linealidad, límite de detección y límite de cuantificación.',
          'Aplicar curvas de calibración lineal y factores de dilución en control de calidad.',
        ],
        topics: ['Ley de Beer-Lambert', 'Curvas de calibración', 'Validación analítica'],
        lessons: [QF_ANALYTICAL_LESSON],
        quiz: [
          {
            id: 'qf302-q1',
            domain: 'Interpretación',
            question: 'Un método analítico obtiene 98,1 %, 98,0 % y 98,2 % frente a un valor real certificado de 100,0 %. ¿Cómo se describe?',
            options: ['Alta exactitud y baja precisión', 'Alta precisión pero con sesgo sistemático (menor exactitud)', 'Ni preciso ni exacto', 'Fuera de escala siempre'],
            correct: 1,
            explanation: 'Las réplicas están muy agrupadas entre sí (alta precisión), pero desplazadas casi 2 % respecto al valor verdadero (sesgo).',
          },
        ],
      },
      {
        code: 'QF-303',
        title: 'Estadística y Análisis de Datos',
        area: 'Ciencias Básicas',
        status: 'desarrollado',
        summary: 'Curso semestral de 16 semanas: estadística descriptiva, probabilidad, inferencia estadística, correlación, regresión lineal, ANOVA y lectura crítica reproducible.',
        objectives: [
          'Organizar y resumir datos farmacéuticos respetando escalas de medición, forma de la distribución y control de valores atípicos.',
          'Aplicar probabilidad condicional, Bayes, binomial, Poisson y normal con estandarización z.',
          'Construir intervalos de confianza y contrastes de hipótesis distinguiendo significación estadística, magnitud del efecto y relevancia clínica.',
          'Modelar relaciones mediante correlación, regresión lineal, ANOVA y χ² con verificación de supuestos y reporte reproducible.',
        ],
        topics: [
          'Estadística descriptiva, histogramas y diagramas de caja',
          'Probabilidad condicional, Bayes y distribuciones',
          'Muestreo, TCL, intervalos de confianza y pruebas de hipótesis',
          'Correlación, regresión lineal, ANOVA y χ²',
        ],
        units: QF303_UNITS,
        lessons: QF303_ALL_LESSONS,
        quiz: QF303_FINAL_EXAM,
        finalExam: QF303_FINAL_EXAM,
      },
      {
        code: 'QF-304',
        title: 'Fisiología Celular',
        area: 'Bioquímica y Ciencias Biológicas',
        status: 'desarrollado',
        summary: 'Curso semestral de 16 semanas: homeostasis y volumen celular, gradientes electroquímicos, Nernst y GHK, potencial de acción, sinapsis, bioenergética ATP, señalización y respuestas celulares.',
        objectives: [
          'Analizar balance hídrico, tonicidad, regulación de volumen (RVD/RVI) y transporte activo/pasivo.',
          'Aplicar las ecuaciones de Nernst y Goldman-Hodgkin-Katz para interpretar excitabilidad, potencial de acción y sinapsis.',
          'Relacionar la producción mitocondrial de ATP con bombas iónicas y cascadas de segundos mensajeros (AMPc, IP₃/DAG, Ca²⁺).',
          'Integrar regulación génica, estrés celular, apoptosis vs. necrosis y mecanismos generales de acción farmacológica.',
        ],
        topics: [
          'Homeostasis, tonicidad y gradientes electroquímicos',
          'Nernst, GHK, potencial de acción y sinapsis',
          'Bioenergética mitocondrial y señalización intracelular',
          'Estrés celular, apoptosis e integración farmacológica',
        ],
        units: QF304_UNITS,
        lessons: QF304_ALL_LESSONS,
        quiz: QF304_FINAL_EXAM,
        finalExam: QF304_FINAL_EXAM,
      },
    ],
  },
  {
    semester: 4,
    label: 'Semestre IV',
    cycle: 'Básico / Bachiller',
    subjects: [
      {
        code: 'QF-401',
        title: 'Química Orgánica II',
        area: 'Química Orgánica',
        status: 'desarrollado',
        summary: 'Aromaticidad, sustitución aromática electrofílica, reactividad carbonílica, aminas, heterociclos, estereoquímica y espectroscopía orgánica aplicada a farmacia.',
        objectives: [
          'Evaluar aromaticidad mediante hibridación sp², resonancia y regla de Hückel, y predecir velocidad y orientación en reacciones de SEAr.',
          'Comparar mecanismos de adición nucleofílica en aldehídos/cetonas frente a sustitución nucleofílica acílica en derivados de ácido carboxílico.',
          'Analizar basicidad de aminas y heterociclos (pKₐH), configuración R/S, enantiómeros, diastereómeros e impacto terapéutico de la quiralidad.',
          'Integrar IDH, IR, espectrometría de masas y RMN de ¹H y ¹³C para elucidar estructuras orgánicas de interés farmacéutico.',
        ],
        topics: [
          'Aromaticidad, regla de Hückel y SEAr',
          'Carbonilos, ácidos carboxílicos y derivados acílicos',
          'Aminas, heterociclos y estereoquímica (R/S)',
          'Espectroscopía IR, MS y RMN ¹H/¹³C',
        ],
        units: QF401_UNITS,
        lessons: QF401_ALL_LESSONS,
        quiz: QF401_FINAL_EXAM,
        finalExam: QF401_FINAL_EXAM,
      },
      {
        code: 'QF-402',
        title: 'Química Analítica II',
        area: 'Química Analítica',
        status: 'desarrollado',
        summary: 'Calibración OLS, residuos, incertidumbre y trazabilidad metrológica, volumetría/UV-Vis, cromatografía (HPLC/GC), validación ICH Q2(R2)/Q14, OOS e integridad de datos.',
        objectives: [
          'Construir y diagnosticar curvas de calibración por OLS (residuos, LOD/LOQ, efecto de matriz) y cuantificar sesgo, precisión e incertidumbre combinada (CRM).',
          'Aplicar fundamentos estequiométricos de gravimetría, volumetría ácido-base/EDTA con corrección de blancos y espectrofotometría UV-Vis (Beer-Lambert y desviaciones).',
          'Interpretar parámetros cromatográficos (k, α, N, Rₛ, ecuación de Purnell) y seleccionar racionalmente entre HPLC, GC y técnicas electroanalíticas.',
          'Evaluar validación de métodos según ICH Q2(R2) y enfoque Q14 (ATP, robustez, SST), investigación de resultados OOS e integridad de datos ALCOA+.',
        ],
        topics: [
          'Calibración, residuos, LOD/LOQ e incertidumbre',
          'Gravimetría, volumetría/EDTA, blancos y UV-Vis',
          'Cromatografía (HPLC/GC), Purnell y electroquímica',
          'Validación ICH Q2(R2)/Q14, OOS y ALCOA+',
        ],
        units: QF402_UNITS,
        lessons: QF402_ALL_LESSONS,
        quiz: QF402_FINAL_EXAM,
        finalExam: QF402_FINAL_EXAM,
      },
      {
        code: 'QF-403',
        title: 'Fisicoquímica I',
        area: 'Fisicoquímica',
        status: 'desarrollado',
        summary: 'Termodinámica diferencial (A, G, Maxwell, μᵢ), soluciones no ideales, equilibrio de fases, Clausius-Clapeyron, Debye-Hückel, electroquímica/Nernst, cinética/Arrhenius y leyes de Fick.',
        objectives: [
          'Aplicar las leyes termodinámicas, potenciales A y G, relaciones de Maxwell y potencial químico μᵢ a procesos reversibles, irreversibles y estabilidad.',
          'Analizar gases reales, actividad, leyes de Raoult y Henry, regla de las fases de Gibbs, Clausius-Clapeyron y regla de la palanca en diagramas binarios.',
          'Conectar Δ_r G° con K en términos de actividades, fuerza iónica (Debye-Hückel) y potencial de celda mediante la ecuación de Nernst.',
          'Integrar leyes cinéticas (órdenes 0, 1 y 2), Arrhenius, catálisis y leyes de difusión de Fick en estabilidad y liberación farmacéutica.',
        ],
        topics: [
          'Potenciales A y G, Maxwell y potencial químico μᵢ',
          'Raoult, Henry, fases y Clausius-Clapeyron',
          'Actividades, Debye-Hückel y ecuación de Nernst',
          'Cinética integrada, Arrhenius y leyes de Fick',
        ],
        units: QF403_UNITS,
        lessons: QF403_ALL_LESSONS,
        quiz: QF403_FINAL_EXAM,
        finalExam: QF403_FINAL_EXAM,
      },
      {
        code: 'QF-404',
        title: 'Fisiología de Sistemas',
        area: 'Bioquímica y Ciencias Biológicas',
        status: 'desarrollado',
        summary: 'Fisiología cardiovascular y respiratoria, renal y equilibrio hidroelectrolítico/ácido-base, nerviosa y endocrina, digestiva, metabólica e integración sistémica.',
        objectives: [
          'Integrar conducción cardíaca, ciclo cardíaco, gasto cardíaco, hemodinámica, barorreceptores, ventilación alveolar e intercambio/transporte de gases (V/Q).',
          'Explicar la filtración glomerular (Starling), el manejo tubular, el aclaramiento renal, el eje SRAA, la ADH y la regulación ácido-base (Henderson-Hasselbalch).',
          'Relacionar la organización del sistema nervioso, la sinapsis química, el SNA simpático/parasimpático y los ejes neuroendocrinos hipotálamo-hipófisis.',
          'Conectar motilidad/secreciones digestivas, primer paso hepático, homeostasis glucosa–insulina, termorregulación y ejercicio con la farmacología general.',
        ],
        topics: [
          'Hemodinámica, gasto cardíaco y relación V/Q',
          'Filtración glomerular, aclaramiento, SRAA y pH',
          'SNA, sinapsis química y ejes neuroendocrinos',
          'Digestión, primer paso, metabolismo e integración',
        ],
        units: QF404_UNITS,
        lessons: QF404_ALL_LESSONS,
        quiz: QF404_FINAL_EXAM,
        finalExam: QF404_FINAL_EXAM,
      },
    ],
  },
  {
    semester: 5,
    label: 'Semestre V',
    cycle: 'Ciencias Preclínicas',
    subjects: [
      {
        code: 'QF-501',
        title: 'Bioquímica',
        area: 'Bioquímica y Ciencias Biológicas',
        status: 'desarrollado',
        summary: 'Biomoléculas y estructura proteica, enzimología/Michaelis-Menten, bioenergética del ATP, metabolismo de carbohidratos/lípidos, ciclo de la urea, estrés oxidativo e integración hormonal.',
        objectives: [
          'Relacionar interacciones no covalentes, ionización/pI de aminoácidos y estructura de proteínas, carbohidratos, lípidos y ácidos nucleicos con su función biológica.',
          'Aplicar la cinética de Michaelis-Menten, patrones de inhibición reversible (α, α′), regulación alostérica, coenzimas vitamínicas y acoplamiento bioenergético del ATP.',
          'Integrar glucólisis, piruvato, ciclo del ácido cítrico, cadena respiratoria (30–32 ATP), gluconeogénesis, glucógeno, β-oxidación (106 ATP) y cetogénesis.',
          'Conectar transaminación, ciclo de la urea (4 ATP-eq), nucleótidos, estrés oxidativo/GSH, regulación hormonal interorgánica, CYP450 y biomarcadores.',
        ],
        topics: [
          'Aminoácidos, pI, proteínas y biomoléculas',
          'Michaelis-Menten, inhibición reversible y ATP',
          'Glucólisis, CAC, CTE y β-oxidación',
          'Urea, estrés oxidativo e integración hormonal',
        ],
        units: QF501_UNITS,
        lessons: QF501_ALL_LESSONS,
        quiz: QF501_FINAL_EXAM,
        finalExam: QF501_FINAL_EXAM,
      },
      {
        code: 'QF-502',
        title: 'Análisis Espectroscópico y Heterociclos',
        area: 'Química Orgánica',
        status: 'desarrollado',
        summary: 'Aromaticidad y basicidad en heterociclos, sistemas fusionados y tautomería farmacéutica, IR, UV-Vis, espectrometría de masas, RMN ¹H/¹³C y elucidación estructural integrada con espectros simulados.',
        objectives: [
          'Explicar nomenclatura, aromaticidad de Hückel, ubicación de pares solitarios (p vs. sp²) y basicidad/protonación en piridina, pirrol, furano, tiofeno e imidazol.',
          'Analizar heterociclos fusionados de interés farmacéutico (indol, quinolina, purinas y pirimidinas), tautomería, ionización y relación estructura-propiedades.',
          'Interpretar bandas IR, cromóforos UV-Vis (ley de Beer-Lambert) y espectros de masas simulados (m/z, regla del nitrógeno, patrones isotópicos de Cl/Br y aductos ESI⁺).',
          'Integrar RMN ¹H y ¹³C (δ, integración, multiplicidad, constantes ³J y simetría) con IR, UV-Vis y MS para formular hipótesis estructurales y reconocer sus límites.',
        ],
        topics: [
          'Heterociclos aromáticos, pares libres y basicidad',
          'Indol, quinolina, purinas, pirimidinas y tautomería',
          'IR, UV-Vis (Beer-Lambert) y espectrometría de masas',
          'RMN ¹H/¹³C e identificación estructural integrada',
        ],
        units: QF502_UNITS,
        lessons: QF502_ALL_LESSONS,
        quiz: QF502_FINAL_EXAM,
        finalExam: QF502_FINAL_EXAM,
      },
      {
        code: 'QF-503',
        title: 'Farmacología General',
        area: 'Farmacología y Toxicología',
        status: 'desarrollado',
        summary: 'Farmacocinética (ADME, F, V_d, CL, t½, AUC y estado estacionario), farmacodinámica (receptores, EC₅₀, E_max, agonismo y antagonismo), variabilidad CYP/farmacogenética, RAM, farmacovigilancia ISP y uso racional.',
        objectives: [
          'Distinguir fármaco, principio activo y medicamento; analizar vías de administración, biodisponibilidad (F, F_rel), distribución, V_d, aclaramiento (CL) y vida media (t½).',
          'Aplicar modelos compartimentales, cinética lineal vs. saturable, acumulación (R_ac), estado estacionario y curvas concentración-respuesta de Hill (EC₅₀, pEC₅₀, E_max).',
          'Explicar biotransformación fase I/II, inhibición e inducción CYP, farmacogenética, reacciones adversas (A–F), margen terapéutico y farmacovigilancia nacional en Chile (ISP/ANAMED/SVI).',
          'Integrar PK-PD con agonismo/antagonismo, selección racional OMS (evidencia, NNT, adherencia, poblaciones especiales) y comunicación ética de riesgos.',
        ],
        topics: [
          'ADME, biodisponibilidad, V_d, CL y t½',
          'Estado estacionario, EC₅₀, E_max y receptores',
          'CYP, farmacogenética, RAM y farmacovigilancia ISP',
          'Uso racional OMS e integración PK-PD',
        ],
        units: QF503_UNITS,
        lessons: QF503_ALL_LESSONS,
        quiz: QF503_FINAL_EXAM,
        finalExam: QF503_FINAL_EXAM,
      },
      {
        code: 'QF-504',
        title: 'Botánica y Farmacognosia',
        area: 'Bioquímica y Ciencias Biológicas',
        status: 'desarrollado',
        summary: 'Taxonomía y anatomía vegetal diagnóstica, metabolitos secundarios, control de calidad OMS, huellas cromatográficas simuladas, evidencia clínica vs. tradición y marco regulatorio chileno (NT-133, NT-128 e ISP/ANAMED).',
        objectives: [
          'Aplicar nomenclatura binomial (ICN), consulta taxonómica (POWO/Kew) y trazabilidad de identidad botánica en drogas vegetales.',
          'Diferenciar tejidos vegetales, caracteres macroscópicos y microscópicos (estomas, tricomas, cristales, xilema) y familias de metabolitos secundarios.',
          'Evaluar parámetros de calidad OMS (materia extraña, humedad, cenizas, contaminantes), variabilidad entre lotes (DE/RSD%) y cromatogramas simulados.',
          'Distinguir uso tradicional, evidencia preclínica y eficacia clínica, e integrar el marco regulatorio chileno de MHT (NT-133 / NT-128) y fitoterapéuticos ISP.',
        ],
        topics: [
          'Taxonomía, órganos y anatomía vegetal microscópica',
          'Flavonoides, terpenos, alcaloides, taninos y heterósidos',
          'Control de calidad OMS, lotes y huellas cromatográficas',
          'Evidencia herbaria y regulación chilena MHT / ISP',
        ],
        units: QF504_UNITS,
        lessons: QF504_ALL_LESSONS,
        quiz: QF504_FINAL_EXAM,
        finalExam: QF504_FINAL_EXAM,
      },
    ],
  },
  {
    semester: 6,
    label: 'Semestre VI',
    cycle: 'Ciencias Preclínicas',
    subjects: [
      { code: 'QF-601', title: 'Farmacoquímica I', area: 'Química Orgánica', status: 'indice', summary: 'Relación estructura-actividad (SAR), diseño racional y optimización de moléculas líder.', objectives: ['Relacionar modificaciones químicas con afinidad, selectividad y metabolismo.'], topics: ['Bioisostería', 'Diseño de profármacos', 'Fármacos del SNC y SNA'] },
      {
        code: 'QF-602',
        title: 'Farmacología de Sistemas I',
        area: 'Farmacología y Toxicología',
        status: 'desarrollado',
        summary: 'Farmacología del sistema nervioso autónomo, cardiovascular (SRAA, hipertensión, IC, angina, arritmias), renal y del medio interno (diuréticos, K⁺ y ácido-base), hemostasia e interacciones multisistémicas.',
        objectives: [
          'Relacionar los receptores adrenérgicos y colinérgicos (GPCR y canales iónicos) con sus efectos orgánicos, curvas concentración-respuesta y seguridad.',
          'Explicar los mecanismos, precauciones y sinergias hemodinámicas de antihipertensivos, fármacos del SRAA, antianginosos, terapias para IC y antiarrítmicos.',
          'Ubicar las cinco familias de diuréticos en la nefrona, prediciendo cambios electrolíticos (Na⁺, K⁺, Ca²⁺, Mg²⁺) y alteraciones ácido-base.',
          'Diferenciar antiagregantes, anticoagulantes y fibrinolíticos en la cascada de coagulación, e integrar interacciones PK/PD y farmacovigilancia en casos complejos.',
        ],
        topics: [
          'Receptores autonómicos, señalización y curvas PD',
          'SRAA, hipertensión, IC, antianginosos y antiarrítmicos',
          'Diuréticos, transporte tubular, potasio y ácido-base',
          'Hemostasia, antitrombóticos y seguridad cardiovascular',
        ],
        units: QF602_UNITS,
        lessons: QF602_ALL_LESSONS,
        quiz: QF602_FINAL_EXAM,
        finalExam: QF602_FINAL_EXAM,
      },
      { code: 'QF-603', title: 'Fisicoquímica Farmacéutica', area: 'Fisicoquímica', status: 'indice', summary: 'Fenómenos interfaciales, reología, solubilización, cinética de degradación y estabilidad.', objectives: ['Predecir estabilidad y vida útil de formulaciones farmacéuticas.'], topics: ['Ecuación de Arrhenius', 'Emulsiones y coloides', 'Reología'] },
      { code: 'QF-604', title: 'Microbiología y Legislación Farmacéutica', area: 'Salud Pública y Legislación', status: 'indice', summary: 'Bacteriología, virología, esterilidad y marco sanitario/regulatorio chileno.', objectives: ['Articular microbiología aplicada con control de calidad y normativa vigente.'], topics: ['Control microbiológico', 'Esterilización', 'Código Sanitario y D.S. 3 / 466'] },
    ],
  },
  {
    semester: 7,
    label: 'Semestre VII',
    cycle: 'Profesional',
    subjects: [
      { code: 'QF-701', title: 'Tecnología Farmacéutica I', area: 'Tecnología Farmacéutica', status: 'indice', summary: 'Preformulación, formas farmacéuticas sólidas, granulación, compresión y recubrimiento.', objectives: ['Diseñar y evaluar operaciones de manufactura sólida y control en proceso.'], topics: ['Polvos y mezclas', 'Comprimidos y cápsulas', 'Control de disolución'] },
      { code: 'QF-702', title: 'Farmacoquímica II', area: 'Química Orgánica', status: 'indice', summary: 'Diseño y SAR de antimicrobianos, antivirales, antineoplásicos y endocrinos.', objectives: ['Vincular estructura química con mecanismos de acción y resistencia.'], topics: ['Betalactámicos y quinolonas', 'Antineoplásicos', 'Esteroides'] },
      { code: 'QF-703', title: 'Farmacología de Sistemas II', area: 'Farmacología y Toxicología', status: 'indice', summary: 'Quimioterapia antimicrobiana, endocrina, respiratoria y del dolor/inflamación.', objectives: ['Integrar eficacia, espectro, resistencia y toxicidad por sistema.'], topics: ['Antimicrobianos', 'Endocrino', 'Dolor e inflamación'] },
      { code: 'QF-704', title: 'Salud Pública', area: 'Salud Pública y Legislación', status: 'indice', summary: 'Epidemiología, farmacoepidemiología, políticas de medicamentos y acceso.', objectives: ['Analizar indicadores sanitarios poblacionales y determinantes del acceso.'], topics: ['Medidas de frecuencia', 'Estudios epidemiológicos', 'Políticas de medicamentos'] },
    ],
  },
  {
    semester: 8,
    label: 'Semestre VIII',
    cycle: 'Profesional',
    subjects: [
      {
        code: 'QF-801',
        title: 'Biofarmacia y Farmacocinética',
        area: 'Farmacocinética y Biofarmacia',
        status: 'desarrollado',
        summary: 'Modelamiento compartimental, depuración, Vd, vida media, bioequivalencia y ajuste posológico conceptual.',
        objectives: [
          'Relacionar Vd y CL con t½ y concentración en estado estacionario.',
          'Evaluar impacto de la biodisponibilidad y función orgánica sobre la exposición.',
        ],
        topics: ['Modelo monocompartimental', 'Depuración y Vd', 'Bioequivalencia y estado estacionario'],
        lessons: [QF_PK_LESSON],
        quiz: [
          {
            id: 'qf801-q1',
            domain: 'Cálculo',
            question: 'Un fármaco ficticio tiene Vd = 30 L y CL = 3 L/h. ¿Cuál es su vida media aproximada?',
            options: ['3,5 h', '6,9 h', '10,0 h', '20,8 h'],
            correct: 1,
            explanation: 't½ = (0,693 × 30) / 3 = 6,93 h (aprox. 6,9 h).',
          },
        ],
      },
      { code: 'QF-802', title: 'Tecnología Farmacéutica II', area: 'Tecnología Farmacéutica', status: 'indice', summary: 'Formas líquidas, semisólidas, estériles, parenterales y sistemas de liberación controlada.', objectives: ['Comprender fundamentos de esterilidad industrial y liberación modificada.'], topics: ['Preparaciones estériles', 'Sistemas transdérmicos', 'Liberación prolongada'] },
      { code: 'QF-803', title: 'Análisis de Medicamentos y Drogas', area: 'Química Analítica', status: 'indice', summary: 'Control de calidad compendial, impurezas, disolución y toxicología analítica.', objectives: ['Interpretar especificaciones de farmacopeas y métodos validados.'], topics: ['Impurezas y degradación', 'Estudios de estabilidad', 'Análisis forense/doping'] },
      { code: 'QF-804', title: 'Administración y Gestión Farmacéutica', area: 'Gestión y Calidad', status: 'indice', summary: 'Gestión de operaciones, farmacoeconomía, logística avanzada y aseguramiento de calidad GMP/BPL.', objectives: ['Aplicar criterios económicos y sistemas de calidad a servicios farmacéuticos.'], topics: ['GMP y sistemas de calidad', 'Evaluación económica', 'Indicadores de desempeño'] },
    ],
  },
  {
    semester: 9,
    label: 'Semestre IX',
    cycle: 'Profesional',
    subjects: [
      { code: 'QF-901', title: 'Farmacología Clínica', area: 'Farmacoterapia y Farmacia Clínica', status: 'indice', summary: 'Individualización terapéutica, monitoreo terapéutico de fármacos (TDM) y poblaciones especiales.', objectives: ['Analizar evidencia clínica para optimizar eficacia y seguridad individual.'], topics: ['TDM', 'Farmacogenómica clínica', 'Ajustes orgánicos'] },
      { code: 'QF-902', title: 'Toxicología', area: 'Farmacología y Toxicología', status: 'indice', summary: 'Mecanismos de toxicidad, dosis-respuesta tóxica, antídotos y toxicología ambiental/ocupacional.', objectives: ['Explicar fisiopatología de intoxicaciones agudas y crónicas.'], topics: ['Toxicocinética', 'Antídotos', 'Evaluación de riesgo'] },
      { code: 'QF-903', title: 'Farmacia Asistencial', area: 'Farmacoterapia y Farmacia Clínica', status: 'indice', summary: 'Gestión clínica hospitalaria, farmacovigilancia intensiva, mezclas estériles y seguridad.', objectives: ['Integrar el rol clínico y logístico en atención secundaria y terciaria.'], topics: ['Unidosis y conciliación', 'PROA', 'Seguridad hospitalaria'] },
      { code: 'QF-904', title: 'Economía en Salud', area: 'Gestión y Calidad', status: 'indice', summary: 'Evaluación de tecnologías sanitarias (ETESA), costo-efectividad y financiamiento.', objectives: ['Interpretar razones incrementales costo-efectividad en decisiones sanitarias.'], topics: ['Costo-efectividad', 'QALY/AVAC', 'Políticas de cobertura'] },
    ],
  },
  {
    semester: 10,
    label: 'Semestre X',
    cycle: 'Integración y Titulación',
    subjects: [
      { code: 'QF-1001', title: 'Farmacia Clínica', area: 'Farmacoterapia y Farmacia Clínica', status: 'indice', summary: 'Seguimiento farmacoterapéutico, prevención de PRM y trabajo interdisciplinario.', objectives: ['Aplicar razonamiento clínico farmacéutico basado en evidencia.'], topics: ['Seguimiento farmacoterapéutico', 'Interacciones complejas', 'Educación clínica'] },
      { code: 'QF-1002', title: 'Biotecnología Farmacéutica', area: 'Tecnología Farmacéutica', status: 'indice', summary: 'Proteínas recombinantes, anticuerpos monoclonales, vacunas modernas y biosimilares.', objectives: ['Distinguir medicamentos biológicos, biosimilares y sus exigencias de calidad.'], topics: ['ADN recombinante', 'Anticuerpos monoclonales', 'Biosimilares'] },
      { code: 'QF-1003', title: 'Innovación y Proyectos', area: 'Investigación y Titulación', status: 'indice', summary: 'Diseño metodológico, propiedad intelectual, transferencia tecnológica y regulación.', objectives: ['Formular proyectos viables de investigación o innovación farmacéutica.'], topics: ['Diseño de proyectos', 'Patentes y regulación', 'Evaluación técnica'] },
      { code: 'QF-1004', title: 'Práctica Profesional', area: 'Farmacoterapia y Farmacia Clínica', status: 'indice', summary: 'Desempeño supervisado en farmacia comunitaria, asistencial o industria.', objectives: ['Integrar competencias científicas, éticas y regulatorias en entorno real.'], topics: ['Supervisión profesional', 'Resolución de casos', 'Auditoría práctica'] },
    ],
  },
  {
    semester: 11,
    label: 'Semestre XI',
    cycle: 'Integración y Titulación',
    subjects: [
      { code: 'QF-1101', title: 'Actividad Final de Titulación / Memoria', area: 'Investigación y Titulación', status: 'indice', summary: 'Trabajo original de investigación experimental, clínica, regulatoria o de gestión.', objectives: ['Ejecutar y defender un trabajo de investigación con rigor metodológico y ético.'], topics: ['Revisión sistemática / experimental', 'Análisis estadístico', 'Defensa de tesis'] },
    ],
  },
];
