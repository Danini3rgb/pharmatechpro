import type { Lesson } from './lessons';
import type { EvalQuestion } from './unitSemesterAssessments';
import type { UniversityUnit } from './quimicaFarmaciaTrack';

const SRC_OPENSTAX_BIO = [
  'OpenStax — Biology 2e (Rice University, CC BY 4.0)',
  'https://openstax.org/books/biology-2e/pages/preface',
] as [string, string];

const SRC_OPENSTAX_CARB = [
  'OpenStax — Anatomy and Physiology 2e, 24.2: Carbohydrate Metabolism (CC BY 4.0)',
  'https://openstax.org/books/anatomy-and-physiology-2e/pages/24-2-carbohydrate-metabolism',
] as [string, string];

const SRC_EBI_BLOCKS = [
  'EMBL-EBI Training — Molecular Building Blocks of Life',
  'https://www.ebi.ac.uk/training/online/courses/molecular-building-blocks-life/',
] as [string, string];

const SRC_NCBI_GLYCOLYSIS = [
  'NCBI StatPearls — Biochemistry, Glycolysis (NBK482303)',
  'https://www.ncbi.nlm.nih.gov/books/NBK482303/',
] as [string, string];

const SRC_NCBI_CAC = [
  'NCBI StatPearls — Biochemistry, Citric Acid Cycle (NBK541072)',
  'https://www.ncbi.nlm.nih.gov/books/NBK541072/',
] as [string, string];

const SRC_NCBI_OXPHOS = [
  'NCBI StatPearls — Biochemistry, Oxidative Phosphorylation (NBK553192)',
  'https://www.ncbi.nlm.nih.gov/books/NBK553192/',
] as [string, string];

const SRC_NCBI_UREA = [
  'NCBI StatPearls — Biochemistry, Urea Cycle (NBK482363)',
  'https://www.ncbi.nlm.nih.gov/books/NBK482363/',
] as [string, string];

const SRC_UCHILE_QF = [
  'Universidad de Chile — Carrera de Química y Farmacia (referencia curricular)',
  'https://quimica.uchile.cl/carreras/4977/quimica-y-farmacia',
] as [string, string];

// ---------------------------------------------------------------------------
// UNIDAD 1 — Semanas 1–4: Biomoléculas y estructura molecular
// ---------------------------------------------------------------------------

const U1_C1: Lesson = {
  biochemVisual: 'amino_acid_titration',
  goal:
    'Relacionar las propiedades del agua y las interacciones no covalentes con la ionización de aminoácidos, el cálculo del punto isoeléctrico (pI) y los cuatro niveles de estructura, plegamiento y estabilidad de las proteínas.',
  opening:
    'En QF-401 estudiaste grupos funcionales, estereoquímica y enlaces covalentes; en QF-403 analizaste energía libre y entropía. En Bioquímica unimos ambas perspectivas para comprender cómo la geometría molecular del agua y decenas de interacciones débiles coordinadas construyen proteínas capaces de catalizar reacciones, transportar fármacos en plasma y reconocer ligandos con precisión nanomolar.',
  sections: [
    [
      '1. Agua, interacciones no covalentes y efecto hidrofóbico',
      'La molécula de agua (geometría angular ≈ 104,5°, momento dipolar elevado) forma una red dinámica de puentes de hidrógeno (hasta 4 por molécula en estado sólido y ~3,4 en líquido). Aunque cada interacción no covalente individual es mucho más débil que un enlace covalente (~200–450 kJ/mol), su cooperación masiva gobierna el plegamiento macromolecular y la afinidad fármaco–receptor: puentes de hidrógeno (~8–25 kJ/mol), interacciones iónicas o puentes salinos (~10–25 kJ/mol en medio acuoso), fuerzas de van der Waals/dipolo inducido (~0,5–4 kJ/mol) e interacciones π–π/catión–π.',
      'El efecto hidrofóbico no es una atracción directa entre grupos apolares, sino una fuerza entrópica impulsada por el agua: al enterrar cadenas laterales hidrofóbicas en el interior de una proteína plegada se liberan moléculas de agua previamente ordenadas en jaulas de solvatación (↑ ΔS_agua), haciendo termodinámicamente favorable el plegamiento (ΔG = ΔH − TΔS < 0).',
    ],
    [
      '2. Aminoácidos, estereoquímica L, ionización y punto isoeléctrico (pI)',
      'Los 20 aminoácidos proteogénicos comparten un carbono α unido a un grupo amino (-NH₂ / -NH₃⁺), un carboxilo (-COOH / -COO⁻), un hidrógeno y una cadena lateral R variable (excepto glicina, aquiral). En los eucariotas predominan los enantiómeros de configuración L (que corresponden a S en la mayoría, salvo cisteína que es R por prioridad CIP del azufre).',
      'En solución acuosa se comportan como anfolitos. A pH fisiológico (7,4), un aminoácido neutro sin cadena ionizable existe mayoritariamente como zwitterión (+1 y −1, carga neta ≈ 0). El punto isoeléctrico (pI) es el pH exacto donde la carga neta promedio vale cero: para aminoácidos sin R ionizable, pI = (pK_a1 + pK_a2) / 2; para aminoácidos con R ácida (Asp, Glu), pI = promedio de los dos pK_a más bajos; para aminoácidos con R básica (His, Lys, Arg), pI = promedio de los dos pK_a más altos. La histidina (pK_aR ≈ 6,00) destaca como amortiguador intracelular y catalítico ácido-base porque su anillo imidazol se ioniza cerca del pH fisiológico.',
    ],
    [
      '3. Enlace peptídico y niveles estructurales de las proteínas',
      'La unión covalente entre el α-carboxilo de un aminoácido y el α-amino del siguiente forma el enlace peptídico (-CO-NH-), que presenta carácter parcial de doble enlace por resonancia (~40 %). Esto confiere planaridad, restringe la rotación alrededor de C–N (configuración trans predominante, salvo enlaces previos a prolina) y deja disponibles las rotaciones φ (N–Cα) y ψ (Cα–C), cartografiadas en el diagrama de Ramachandran.',
      'La estructura primaria es la secuencia lineal N-terminal → C-terminal que contiene toda la información para el plegamiento. La estructura secundaria se estabiliza por puentes de hidrógeno entre átomos del esqueleto peptídico: α-hélice (3,6 residuos/vuelta, cadenas R hacia afuera) y láminas β paralelas/antiparalelas (cadenas R alternantes). La estructura terciaria es el plegamiento tridimensional global estabilizado por efecto hidrofóbico, puentes salinos, puentes de H, van der Waals y puentes disulfuro covalentes (-S-S- entre cisteínas en ambientes oxidantes/extracelulares). La estructura cuaternaria surge del ensamblaje de dos o más subunidades (p. ej., hemoglobina α₂β₂).',
    ],
    [
      '4. Plegamiento, chaperonas y desnaturalización',
      'El plegamiento proteico avanza a través de un embudo energético evitando una búsqueda aleatoria imposible (paradoja de Levinthal). En el interior celular, las chaperonas moleculares (familias Hsp70 y chaperoninas) impiden la agregación hidrofóbica prematura durante la síntesis o bajo estrés térmico, sin alterar el estado termodinámico final mínimo.',
      'La desnaturalización (por calor, extremos de pH, urea o detergentes como SDS) rompe las interacciones no covalentes y destruye las estructuras secundaria, terciaria y cuaternaria —y con ello la actividad biológica— manteniendo intacta la secuencia primaria. La pérdida de plegamiento correcto puede generar oligómeros insolubles o fibrillas amiloides asociadas a enfermedades neurodegenerativas.',
    ],
  ],
  table: {
    caption: 'Clasificación funcional e iónica de grupos representativos de aminoácidos a pH 7,4',
    rows: [
      ['Clase de cadena lateral R', 'Ejemplos representativos', 'Carga / papel estructural a pH 7,4'],
      ['Apolares alifáticos / aromáticos', 'Gly, Ala, Val, Leu, Ile, Phe, Trp, Pro', 'Sin carga; núcleo hidrofóbico y regiones transmembrana (Pro introduce quiebres rígidos).'],
      ['Polares sin carga', 'Ser, Thr, Cys, Asn, Gln, Tyr', 'Forman puentes de H y sitios de modificación (fosforilación, O/N-glicosilación, puentes -S-S-).'],
      ['Ácidos (aniónicos)', 'Asp (pK_aR ≈ 3,9), Glu (pK_aR ≈ 4,25)', 'Carga neta −1; coordinación de cationes (Mg²⁺/Ca²⁺) y puentes salinos externos.'],
      ['Básicos (catiónicos)', 'His (6,00), Lys (10,53), Arg (12,48)', 'Lys/Arg: carga +1 (unión a ADN/fosfatos). His: neutra/protonada en equilibrio cerca de pH 7.'],
    ],
  },
  examples: [
    [
      'Cálculo de pI y carga neta predominante de glicina, glutamato y lisina',
      [
        'Glicina (pK_a1 = 2,34; pK_a2 = 9,60; sin R ionizable): pI = (2,34 + 9,60) / 2 = 5,97. A pH 7,4 (> pI), la carga neta promedio es ligeramente negativa (−0,01), coexistiendo cerca del 99 % en forma zwitteriónica.',
        'Glutamato (pK_a1 = 2,19; pK_aR = 4,25; pK_a2 = 9,67; cadena ácida): se promedian los dos pK_a más bajos → pI = (2,19 + 4,25) / 2 = 3,22. A pH 7,4, tanto α-COOH como γ-COOH están desprotonados y α-NH₃⁺ protonado → carga neta = −1,00.',
        'Lisina (pK_a1 = 2,18; pK_a2 = 8,95; pK_aR = 10,53; cadena básica): se promedian los dos pK_a más altos → pI = (8,95 + 10,53) / 2 = 9,74. A pH 7,4, α-COOH está como −COO⁻ (−1) y ambos aminos como −NH₃⁺ (+2) → carga neta ≈ +0,97.',
      ],
    ],
    [
      'Identificación del sentido de migración electroforética a pH 6,0',
      [
        'En un campo eléctrico, una especie con carga neta negativa (pH > pI) migra hacia el ánodo (+); una con carga neta positiva (pH < pI) migra hacia el cátodo (−).',
        'A pH 6,0: Glutamato (pI = 3,22 < 6,0) tiene carga neta negativa → migra al ánodo (+).',
        'Glicina (pI = 5,97 ≈ 6,0) posee carga casi nula → permanece cerca del origen.',
        'Histidina (pI = 7,58 > 6,0) y Lisina (pI = 9,74 > 6,0) tienen carga neta positiva → migran al cátodo (−), avanzando más rápido la lisina por mayor densidad de carga (+1 frente a ~+0,5 de la histidina).',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: solubilidad y estabilidad en la formulación conceptual de un péptido terapéutico',
    context:
      'En un taller de biofarmacia molecular se estudia un péptido modelo ficticio con punto isoeléctrico calculado pI = 5,8 que presenta turbidez y precipitación al intentar formularlo en un tampón acuoso de pH 5,8.',
    analysis:
      'Cuando el pH del medio coincide con el pI, la carga neta promedio del péptido se aproxima a cero. Al perderse la repulsión electrostática intermolecular predominan las atracciones hidrofóbicas y dipolares, reduciendo la solubilidad y favoreciendo la agregación. Además, en el diagrama de titulación se comprueba que alejar el pH en ≥ 1,5 unidades del pI aumenta la carga neta y la repulsión coloidal, aunque un pH demasiado extremo puede acelerar reacciones de desamidación o hidrólisis del enlace peptídico.',
    decision:
      'A nivel formativo, la elección de un pH de formulación exige balancear solubilidad (distancia al pI), estabilidad química y compatibilidad fisiológica; nunca debe aplicarse sin estudios experimentales de preformulación.',
  },
  commonErrors: [
    [
      'Promediar los tres pK_a para calcular el pI de aminoácidos ácidos o básicos',
      'Error clásico: en glutamato (2,19; 4,25; 9,67), promediar los tres da 5,37 en vez del pI real 3,22. Siempre debes promediar los dos pK_a que flanquean la especie con carga neta exactamente igual a cero.',
    ],
    [
      'Creer que el efecto hidrofóbico surge de enlaces fuertes entre grupos apolares',
      'La fuerza impulsora dominante es el incremento de entropía del agua circundante al quedar libre de estructuras ordenadas tipo jaula alrededor de los residuos apolares.',
    ],
    [
      'Confundir desnaturalización con hidrólisis de la proteína',
      'La desnaturalización pierde estructura secundaria/terciaria/cuaternaria sin romper enlaces peptídicos; la hidrólisis (ácida, básica o enzimática) corta covalentemente el esqueleto primario en péptidos o aminoácidos libres.',
    ],
  ],
  practice: [
    [
      'Calcula el pI de la histidina (pK_a1 = 1,82; pK_aR = 6,00; pK_a2 = 9,17) y estima su carga predominante a pH 4,0.',
      'Como R es básica, pI = (6,00 + 9,17) / 2 = 7,59 (≈ 7,58). A pH 4,0 (< 6,00 y > 1,82), α-COO⁻ (−1), imidazol protonado (+1) y α-NH₃⁺ (+1), dando una carga neta aproximada de +1.',
    ],
    [
      '¿Por qué la prolina suele desestabilizar el interior de una α-hélice regular?',
      'Su grupo amino forma un anillo cíclico rígido (iminoácido) que bloquea el ángulo φ e impide donar el átomo de hidrógeno necesario para estabilizar el puente de hidrógeno intrahelical.',
    ],
    [
      'Explora el diagrama interactivo y verifica cuál de los cinco aminoácidos ofrece la mayor capacidad amortiguadora en torno a pH 6,0.',
      'La histidina, porque su pK_aR = 6,00 coincide con ese pH (máxima capacidad tampón cuando pH = pK_a ± 1).',
    ],
  ],
  unitSummary:
    'La arquitectura proteica emerge de la cooperación entre enlaces peptídicos planares y fuerzas no covalentes guiadas por el agua. La ecuación de Henderson-Hasselbalch y el punto isoeléctrico determinan la carga neta, solubilidad y migración electroforética de aminoácidos y proteínas, mientras que el plegamiento correcto y la función dependen de la estabilidad terciaria y cuaternaria.',
  takeaway:
    'Para calcular el pI de cualquier aminoácido, escribe la secuencia de cargas (+2/+1 → 0 → −1/−2) y promedia únicamente los dos pK_a que rodean al estado de carga cero.',
  feedback:
    'Comprueba en el simulador cómo la carga neta se anula exactamente en el pI para los cinco aminoácidos antes de avanzar a carbohidratos, lípidos y ácidos nucleicos.',
  sources: [SRC_OPENSTAX_BIO, SRC_EBI_BLOCKS, SRC_UCHILE_QF],
};

const U1_C2: Lesson = {
  goal:
    'Diferenciar la estructura, estereoquímica y función biológica de carbohidratos, lípidos de membrana y ácidos nucleicos, conectando las propiedades moleculares con el reconocimiento celular y el diseño farmacéutico.',
  opening:
    'Las proteínas no actúan solas: almacenamos energía rápida y construimos cubiertas de reconocimiento con carbohidratos; compartimentamos cada célula y modulamos la permeabilidad a fármacos mediante bicapas lipídicas; y resguardamos la información genética y la moneda energética ATP con nucleótidos. Revisemos cómo cambios mínimos en un enlace glucosídico, un doble enlace cis o un hidroxilo 2′ transforman por completo la función biológica.',
  sections: [
    [
      '1. Carbohidratos: estereoquímica, ciclación y enlaces glucosídicos',
      'Los monosacáridos son polihidroxialdehídos (aldosas, p. ej. glucosa, galactosa) o polihidroxicetonas (cetosas, p. ej. fructosa) con fórmula empírica (CH₂O)_n. En medio acuoso las pentosas y hexosas se ciclan formando hemiacetales/hemicetales internos (anillos piranosa de 6 miembros o furanosa de 5), creando un nuevo carbono anomérico (C1 en aldosas) que origina los anómeros α (OH axial/trans respecto a CH₂OH en D-glucosa) y β (OH ecuatorial/cis). La interconversión en solución se denomina mutarrotación.',
      'La condensación entre dos monosacáridos produce un enlace O-glucosídico. Esta geometría determina la arquitectura y digestibilidad de los polisacáridos: los enlaces α(1→4) y ramificaciones α(1→6) del glucógeno y almidón generan hélices flexibles y compactas accesibles a las amilasas humanas, mientras que los enlaces β(1→4) de la celulosa forman cadenas lineales empaquetadas por puentes de H que nuestras enzimas no pueden hidrolizar. Además, los proteoglicanos y glicoproteínas de superficie median adhesión celular y reconocimiento inmunológico.',
    ],
    [
      '2. Lípidos estructurales, anfipatía y organización de membranas',
      'Los lípidos constituyen un conjunto químicamente diverso definido por su baja solubilidad en agua. Los ácidos grasos varían en longitud y saturación: los dobles enlaces naturales en configuración cis introducen quiebres en la cadena hidrocarbonada que dificultan el empaquetamiento y aumentan la fluidez de la membrana (reducen T_m). Los triglicéridos (tres ácidos grasos esterificados al glicerol) son altamente apolares y representan la reserva energética más concentrada (~9 kcal/g frente a ~4 kcal/g de carbohidratos).',
      'Los glicerofosfolípidos (fosfatidilcolina, fosfatidilserina) y esfingolípidos son moléculas anfipáticas que se autoensamblan espontáneamente en bicapas lipídicas —y en vesículas/liposomas utilizados en tecnología farmacéutica— impulsadas por el efecto hidrofóbico. El colesterol intercala su núcleo esteroideo rígido entre los fosfolípidos y actúa como amortiguador de fluidez: evita que la membrana se vuelva demasiado rígida a bajas temperaturas o excesivamente fluida a temperaturas altas.',
    ],
    [
      '3. Nucleótidos, ácidos nucleicos y estabilidad de la doble hélice',
      'Un nucleótido consta de una base nitrogenada (púrica: A, G; pirimídica: C, T, U), una pentosa (ribosa en ARN o 2′-desoxirribosa en ADN) y uno o más grupos fosfato esterificados típicamente en 5′. La ausencia del hidroxilo 2′-OH hace al ADN ~10⁵ veces más resistente a la hidrólisis alcalina que el ARN, explicando por qué evolutivamente el ADN almacena información a largo plazo mientras el ARN actúa como mensajero e intermediario catalítico/estructural.',
      'Los nucleótidos se polimerizan mediante enlaces fosfodiéster 3′→5′ creando un esqueleto hidrofílico con carga negativa (pK_a < 2). En la doble hélice B-ADN antiparalela, las bases se orientan al interior estabilizadas por dos fuerzas complementarias: apareamiento específico de Watson-Crick por puentes de hidrógeno (A=T con 2 puentes; G≡C con 3) e interacciones de apilamiento π–π hidrofóbicas entre planos aromáticos consecutivos (principal contribución energética en medio acuoso). Además, los nucleótidos libres cumplen roles bioenergéticos (ATP, GTP) y de señalización (AMPc, GMPc) o coenzimas (NAD⁺, FAD, CoA).',
    ],
    [
      '4. Relación estructura–función y relevancia farmacéutica',
      'La forma tridimensional y la polaridad de las biomoléculas determinan el transporte, la estabilidad y el blanco farmacológico. Análogos de nucleósidos/nucleótidos modificados en la pentosa o base nitrogenada actúan como terminadores de cadena o antimetabolitos; las formulaciones liposomales aprovechan la autoagregación anfipática para encapsular moléculas hidrofílicas en el núcleo acuoso y lipofílicas en la bicapa; y los excipientes polisacáridos (celulosa microcristalina, almidón, alginatos) se eligen según su enlace glucosídico, hinchamiento y biodegradabilidad.',
    ],
  ],
  table: {
    caption: 'Comparación estructural y funcional entre las cuatro grandes clases de biomoléculas',
    rows: [
      ['Familia molecular', 'Monómero / enlace característico', 'Funciones principales y rasgo distintivo'],
      ['Carbohidratos', 'Monosacáridos / enlace O-glucosídico (α o β)', 'Energía rápida (glucosa/glucógeno), soporte (celulosa) y reconocimiento celular (glicanos).'],
      ['Lípidos de membrana', 'Ácidos grasos + glicerol o esfingosina (no poliméricos)', 'Bicapas anfipáticas, reserva calórica (~9 kcal/g), fluidez regulada por colesterol y señalización.'],
      ['Proteínas', 'Aminoácidos L / enlace peptídico (-CO-NH-)', 'Catálisis enzimática, transporte, receptores, estructura y defensa; plegamiento dictado por secuencia.'],
      ['Ácidos nucleicos', 'Nucleótidos / enlace fosfodiéster 3′→5′', 'ADN (sin 2′-OH, estable) almacena genoma; ARN (con 2′-OH) ejecuta expresión y catálisis.'],
    ],
  },
  examples: [
    [
      'Interpretación de proporciones de bases (reglas de Chargaff) y temperatura de fusión (T_m)',
      [
        'En un ADN de doble hebra (dsDNA) siempre se cumple %A = %T y %G = %C. Si una muestra ficticia posee 22 % de adenina (A), entonces contiene 22 % de timina (T).',
        'La suma restante para citosina y guanina es 100 % − 44 % = 56 %, por lo que %G = 28 % y %C = 28 % (%GC total = 56 %).',
        'Comparando con otro fragmento de igual longitud que tiene 38 % de GC, el fragmento de 56 % GC presentará mayor T_m (requiere mayor temperatura para desnaturalizarse) debido a mayor apilamiento de bases y mayor proporción de pares G≡C (3 puentes de hidrógeno).',
      ],
    ],
    [
      'Predicción cualitativa del efecto del enlace glucosídico y de dobles enlaces cis',
      [
        'Par A (glucógeno vs. celulosa): ambos son homopolímeros de D-glucosa. El glucógeno usa enlaces α(1→4) ramificados α(1→6), permitiendo rápida hidrólisis enzimática; la celulosa usa β(1→4) lineales formando microfibrillas rígidas no digeribles por amilasas humanas.',
        'Par B (ácido esteárico C₁₈:₀ vs. ácido oleico C₁₈:₁ Δ⁹ cis): ambos tienen 18 carbonos, pero el doble enlace cis del oleico introduce un giro ≈ 30° que impide el empaquetamiento estrecho de van der Waals.',
        'Resultado físico: a 25 °C el ácido esteárico es sólido (p. f. ~69 °C) y el oleico es líquido (p. f. ~13 °C), principio aprovechado por la célula para ajustar la fluidez de la membrana plasmática.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: diseño conceptual de una bicapa liposomal según saturación y colesterol',
    context:
      'Un equipo de desarrollo farmacéutico compara dos formulaciones liposomales simuladas: L1 (fosfolípidos saturados largos C₁₈:₀ sin colesterol) y L2 (mezcla de fosfolípidos con cadenas insaturadas cis y proporción moderada de colesterol).',
    analysis:
      'L1 muestra una transición gel→fluido elevada y bicapas más rígidas a temperatura ambiente, lo que reduce la fuga espontánea pero puede dificultar la extrusión y estabilidad coloidal en cambios térmicos. L2, gracias a las insaturaciones cis y al colesterol como amortiguador de fluidez, mantiene una fase intermedia estable (líquida ordenada) a 37 °C, modulando la permeabilidad y la resistencia frente a proteínas plasmáticas.',
    decision:
      'A nivel formativo se evidencia que la química lipídica (longitud, saturación cis/trans y colesterol) determina propiedades macroscópicas de sistemas portadores modernos. Ejemplo puramente conceptual.',
  },
  commonErrors: [
    [
      'Suponer que el ADN es más estable que el ARN solo por tener doble cadena',
      'Aunque la doble hélice protege las bases, una diferencia química crítica es la ausencia del grupo 2′-OH en la desoxirribosa del ADN; en el ARN el 2′-OH actúa como nucleófilo intramolecular que rompe el enlace fosfodiéster.',
    ],
    [
      'Creer que los lípidos son polímeros verdaderos formados por un único monómero repetido',
      'A diferencia de proteínas, polisacáridos y ácidos nucleicos, los lípidos son asociaciones no covalentes de moléculas anfipáticas o apolares de tamaño relativamente pequeño.',
    ],
    [
      'Pensar que el colesterol siempre rigidifica o siempre fluidifica la membrana',
      'Su efecto es bidireccional: por debajo de la temperatura de transición (T_m) interfiere en el empaquetamiento y evita la congelación (fluidifica); por encima de T_m restringe el movimiento de las colas y reduce la permeabilidad (ordena/rigidifica).',
    ],
  ],
  practice: [
    [
      'Si un fragmento de ADN bicatenario contiene 18 % de citosina (C), determina el porcentaje de G, A y T.',
      'Por Chargaff, %G = %C = 18 % (GC = 36 %). El restante 64 % se reparte por igual entre A y T: %A = 32 % y %T = 32 %.',
    ],
    [
      '¿Qué diferencia química separa un nucleósido de un nucleótido?',
      'El nucleósido consta únicamente de base nitrogenada + pentosa (p. ej., adenosina). El nucleótido añade uno o más grupos fosfato esterificados (p. ej., AMP, ADP o ATP).',
    ],
    [
      '¿Por qué el almidón y la celulosa tienen solubilidad y función tan distintas siendo ambos polímeros de D-glucosa?',
      'El almidón presenta enlaces α(1→4)/α(1→6) que adoptan hélices abiertas hidratables y digeribles; la celulosa presenta enlaces β(1→4) que generan hebras extendidas unidas por extensos puentes de hidrógeno intercatenarios.',
    ],
  ],
  unitSummary:
    'La estructura química fina de cada biomolécula gobierna su comportamiento biológico: la estereoquímica α/β de los enlaces glucosídicos define digestibilidad y soporte, la anfipatía lipídica y el colesterol organizan bicapas dinámicas, y el esqueleto fosfodiéster sin 2′-OH estabiliza al ADN como archivo genético.',
  takeaway:
    'Pequeños cambios en un enlace (α vs. β, cis vs. trans, 2′-H vs. 2′-OH) producen diferencias macroscópicas gigantescas en estabilidad, fluidez y reconocimiento.',
  feedback:
    'Con las cuatro clases de biomoléculas dominadas, pasamos en la Unidad 2 a la catálisis enzimática, la cinética de Michaelis-Menten y la bioenergética del ATP.',
  sources: [SRC_OPENSTAX_BIO, SRC_EBI_BLOCKS, SRC_UCHILE_QF],
};

// ---------------------------------------------------------------------------
// UNIDAD 2 — Semanas 5–8: Enzimas y bioenergética
// ---------------------------------------------------------------------------

const U2_C1: Lesson = {
  biochemVisual: 'michaelis_menten_kinetics',
  goal:
    'Analizar cómo las enzimas reducen la energía de activación estabilizando el estado de transición, aplicar el modelo cinético de Michaelis-Menten (v₀, Km, Vmax, k_cat, k_cat/Km) e interpretar sus supuestos y linealizaciones.',
  opening:
    'La mayoría de las reacciones vitales serían millones de veces demasiado lentas para sostener una célula a 37 °C. Las enzimas —proteínas catalíticas (y algunas ribozimas de ARN)— resuelven esta barrera cinética sin violar la termodinámica vista en QF-201 y QF-403: aceleran la velocidad de reacción entre 10⁶ y 10¹⁷ veces manteniendo intactos ΔG° y la constante de equilibrio K_eq.',
  sections: [
    [
      '1. Catálisis enzimática, sitio activo y estado de transición',
      'Una enzima no desplaza el equilibrio químico ni cambia el ΔG entre sustratos (S) y productos (P); únicamente reduce la energía libre de activación (ΔG‡) proporcionando un camino de reacción alternativo con menor barrera energética. El sitio activo es una hendidura tridimensional complementaria sobre todo al estado de transición (TS), no simplemente al sustrato en estado basal (hipótesis del ajuste inducido de Koshland).',
      'Los mecanismos catalíticos más frecuentes incluyen catálisis ácido-base general (a menudo con residuos de histidina), catálisis covalente transitoria (p. ej., serina en proteasas), catálisis por iones metálicos (Mg²⁺, Zn²⁺ estabilizando cargas negativas), efectos de proximidad y orientación, y reducción de la solvatación en el bolsillo catalítico.',
    ],
    [
      '2. Ecuación de Michaelis-Menten y supuestos de Briggs-Haldane',
      'Para una enzima monomérica con un solo sustrato: E + S ⇌[k₁/k₋₁] ES →[k₂] E + P. Bajo los supuestos de velocidad inicial v₀ ([P] ≈ 0), exceso de sustrato ([S] ≫ [E]_T) y estado estacionario (d[ES]/dt ≈ 0, aproximación de Briggs-Haldane), se obtiene la ecuación hiperbólica: v₀ = (Vmax · [S]) / (Km + [S]).',
      'Vmax = k_cat · [E]_T es la velocidad asintótica máxima cuando todos los sitios activos están saturados (en µM/min o mol/[L·s]). Km = (k₋₁ + k₂) / k₁ es la constante de Michaelis (en mM o µM): operativamente equivale a la [S] a la cual v₀ = Vmax / 2. Solo cuando k₂ ≪ k₋₁ (equilibrio rápido), Km coincide numéricamente con la constante de disociación K_d y mide directamente afinidad inversa.',
    ],
    [
      '3. Regímenes cinéticos, k_cat y eficiencia catalítica',
      'Cuando [S] ≪ Km, el denominador se aproxima a Km y v₀ ≈ (Vmax / Km)·[S] (cinética de pseudo-primer orden: muy sensible a cambios de sustrato). Cuando [S] ≫ Km, v₀ ≈ Vmax (orden cero: la enzima está saturada).',
      'El número de recambio k_cat = Vmax / [E]_T (en s⁻¹ o min⁻¹) cuantifica cuántas moléculas de sustrato convierte un solo sitio activo por unidad de tiempo a saturación. La constante de especificidad o eficiencia catalítica es k_cat / Km (M⁻¹·s⁻¹), cuyo límite físico superior viene fijado por la velocidad de difusión en agua (~10⁸–10⁹ M⁻¹·s⁻¹; p. ej., anhidrasa carbónica y acetilcolinesterasa).',
    ],
    [
      '4. Representación de Lineweaver-Burk y sus límites estadísticos',
      'Al invertir ambos lados de la ecuación de Michaelis-Menten se obtiene la recta de Lineweaver-Burk: 1/v₀ = (Km / Vmax)·(1/[S]) + 1/Vmax. La pendiente vale Km/Vmax, el intercepto en el eje Y vale 1/Vmax y el intercepto en el eje X vale −1/Km. Aunque es excelente para visualizar patrones de inhibición, amplifica desproporcionadamente el error experimental de los puntos con baja [S] (valores grandes de 1/[S]), por lo que en investigación moderna los parámetros se ajustan por regresión no lineal directa.',
    ],
  ],
  table: {
    caption: 'Parámetros cinéticos clave de Michaelis-Menten, unidades y significado práctico',
    rows: [
      ['Parámetro', 'Definición / unidades habituales', 'Interpretación y precaución'],
      ['Km', '[S] cuando v₀ = Vmax/2 (mM, µM)', 'Refleja afinidad aparente solo si k₂ ≪ k₋₁; no cambia al variar [E]_T.'],
      ['Vmax', 'Vmax = k_cat · [E]_T (µM/min, µmol/min)', 'Velocidad a saturación; directamente proporcional a la concentración de enzima [E]_T.'],
      ['k_cat', 'Vmax / [E]_T (s⁻¹ o min⁻¹)', 'Número de recambio intrínseco por sitio activo; independiente de [E]_T.'],
      ['k_cat / Km', 'Eficiencia catalítica (M⁻¹·s⁻¹)', 'Permite comparar dos sustratos distintos para la misma enzima (límite difusional ~10⁸–10⁹ M⁻¹·s⁻¹).'],
    ],
  },
  examples: [
    [
      'Cálculo de v₀, % de saturación, k_cat y k_cat/Km',
      [
        'Datos de una enzima ficticia: Vmax = 100 µM/min, Km = 8,0 mM y concentración enzimática total [E]_T = 0,50 µM.',
        'A [S] = 2,0 mM (< Km): v₀ = (100 × 2,0) / (8,0 + 2,0) = 200 / 10 = 20,0 µM/min (20,0 % de Vmax).',
        'A [S] = 8,0 mM (= Km): v₀ = (100 × 8,0) / (8,0 + 8,0) = 50,0 µM/min (50,0 % exacto de Vmax).',
        'A [S] = 32,0 mM (= 4·Km): v₀ = (100 × 32,0) / (8,0 + 32,0) = 80,0 µM/min (80,0 % de Vmax).',
        'Número de recambio: k_cat = Vmax / [E]_T = 100 / 0,50 = 200 min⁻¹ (≈ 3,33 s⁻¹). Eficiencia: k_cat / Km = 200 / 8,0 = 25,0 mM⁻¹·min⁻¹.',
      ],
    ],
    [
      'Comparación metabólica: hexoquinasa (baja Km) vs. glucoquinasa hepática (alta Km)',
      [
        'La hexoquinasa muscular/cerebral presenta Km ≈ 0,1 mM para glucosa; a glucemia basal (~5 mM, equivalente a 50·Km) trabaja casi saturada (~98 % de Vmax), garantizando captación constante incluso en ayuno.',
        'La glucoquinasa hepática (HK IV) presenta Km ≈ 10 mM (además de leve cooperatividad). A glucemia basal de 5 mM opera por debajo de la mitad de su capacidad; tras una comida rica en carbohidratos (~10–12 mM), acelera notablemente su velocidad y secuestra glucosa para síntesis de glucógeno.',
        'Conclusión fisiológica: el diseño evolutivo de distintos valores de Km permite repartir el mismo sustrato entre órganos según el estado nutricional.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: cinética de saturación metabólica y transición de orden 1 a orden 0',
    context:
      'En un modelo académico de biotransformación enzimática hepática, un sustrato X se depura según Michaelis-Menten con Km = 8,0 mM y Vmax = 100 µM/min.',
    analysis:
      'A concentraciones bajas ([S] = 0,8 mM, una décima parte de Km), la velocidad es v₀ = 9,1 µM/min y aumenta casi linealmente si se duplica [S] (pseudo-primer orden). Sin embargo, a concentraciones altas ([S] = 32 mM), la enzima ya opera al 80 % de Vmax: duplicar [S] a 64 mM solo eleva la velocidad a 88,9 µM/min (apenas +11 %), provocando acumulación desproporcionada del sustrato.',
    decision:
      'Este principio explica la cinética no lineal (dependiente de dosis) estudiada luego en Farmacocinética: cuando [S] se acerca o supera a Km, pequeñas alzas en la entrada pueden disparar la concentración estacionaria. Análisis puramente conceptual.',
  },
  commonErrors: [
    [
      'Afirmar que una enzima hace espontánea una reacción termodinámicamente desfavorable (ΔG > 0)',
      'Una enzima solo baja la energía de activación ΔG‡ para acelerar ambas direcciones por igual; para impulsar una reacción endergónica la célula debe acoplarla a otra exergónica (como hidrólisis de ATP).',
    ],
    [
      'Creer que Km varía cuando se duplica la concentración de enzima [E]_T',
      'Duplicar [E]_T duplica Vmax, pero no modifica Km ni k_cat porque estos últimos son propiedades intrínsecas del par enzima–sustrato.',
    ],
    [
      'Utilizar siempre Km como sinónimo exacto de afinidad inversa (K_d)',
      'Solo es estrictamente cierto cuando la velocidad de catálisis k₂ es mucho menor que la disociación k₋₁. En enzimas muy rápidas (k₂ ≫ k₋₁), Km está dominada por k₂/k₁.',
    ],
  ],
  practice: [
    [
      'Una enzima presenta Km = 5,0 mM y Vmax = 60 µM/min. Calcula v₀ a [S] = 15,0 mM.',
      'v₀ = (60 × 15,0) / (5,0 + 15,0) = 900 / 20 = 45,0 µM/min (75 % de Vmax).',
    ],
    [
      'Si una enzima trabaja a v₀ = 0,90 · Vmax, ¿cuántas veces supera [S] a Km?',
      '0,90 = [S] / (Km + [S]) → 0,90 Km + 0,90 [S] = [S] → 0,90 Km = 0,10 [S] → [S] = 9 · Km.',
    ],
    [
      '¿Qué desventaja estadística presenta el gráfico de Lineweaver-Burk (1/v vs. 1/[S]) al estimar parámetros experimentales?',
      'Los puntos medidos a baja [S] —que suelen tener el mayor error relativo— quedan ubicados en el extremo derecho muy alejados y ejercen un peso excesivo sobre la pendiente e intercepto de la recta.',
    ],
  ],
  unitSummary:
    'Las enzimas aceleran reacciones reduciendo ΔG‡ sin alterar el equilibrio termodinámico. El modelo de Michaelis-Menten describe la saturación hiperbólica mediante Vmax y Km, permitiendo derivar k_cat y k_cat/Km y comprender por qué la saturación induce cinética de orden cero.',
  takeaway:
    'En [S] ≪ Km la velocidad escala linealmente con [S]; en [S] = Km alcanzas exactamente 50 % de Vmax; en [S] ≫ Km el sistema está saturado.',
  feedback:
    'Modifica Vmax y Km en el gráfico interactivo y comprueba cómo cambia la eficiencia k_cat/Km antes de estudiar inhibición reversible, alosterismo y bioenergética.',
  sources: [SRC_OPENSTAX_BIO, SRC_EBI_BLOCKS, SRC_UCHILE_QF],
};

const U2_C2: Lesson = {
  biochemVisual: 'enzyme_inhibition_compare',
  goal:
    'Distinguir cinética y estructuralmente los patrones de inhibición reversible (competitiva, no competitiva, acompetitiva y mixta), la regulación alostérica, el papel de cofactores/coenzimas y el acoplamiento bioenergético mediante ATP.',
  opening:
    'La mayoría de los fármacos modernos de pequeño peso molecular ejercen su acción modulando enzimas, receptores o transportadores. Dominar cómo un inhibidor modifica Km,ap y Vmax,ap —y cómo las células gobiernan rutas completas con enzimas alostéricas y el acoplamiento energético del ATP— constituye el puente directo hacia QF-503 (Farmacología General).',
  sections: [
    [
      '1. Patrones de inhibición reversible (ecuación general con α y α′)',
      'La ecuación unificada de Michaelis-Menten con inhibidor reversible es v₀ = (Vmax·[S]) / (α·Km + α′·[S]), donde α = 1 + [I]/K_I mide la unión a la enzima libre (E) y α′ = 1 + [I]/K_I′ mide la unión al complejo ES. Así, Vmax,ap = Vmax / α′ y Km,ap = Km · (α / α′).',
      'En la inhibición competitiva (α > 1, α′ = 1), el inhibidor compite por el sitio activo: Km,ap aumenta, pero Vmax se mantiene invariable porque un exceso de [S] desplaza al inhibidor (en Lineweaver-Burk las rectas se cortan en el eje Y). En la no competitiva pura (α = α′ > 1), se une por igual a E y ES: Vmax,ap disminuye y Km no cambia (corte en eje X). En la acompetitiva (α = 1, α′ > 1), se une solo a ES: bajan por igual Vmax,ap y Km,ap (rectas paralelas). En la mixta (α ≠ α′ > 1), ambos parámetros varían según la afinidad relativa.',
    ],
    [
      '2. Regulación alostérica y modificación covalente reversible',
      'Las enzimas reguladoras clave de las rutas metabólicas suelen ser oligómeros que no siguen una hipérbola michaeliana, sino una curva sigmoidal reflejo de cooperatividad positiva entre subunidades (transición entre estado T tenso/poco activo y estado R relajado/más activo, modelo MWC/KNF). Efectores alostéricos se unen a sitios distintos del sitio activo estabilizando el estado T (inhibidores) o R (activadores).',
      'En paralelo, la regulación covalente reversible —predominantemente fosforilación/desfosforilación de residuos de Ser, Thr o Tyr mediante quinasas y fosfatasas— amplifica señales hormonales (insulina, glucagón, adrenalina) en segundos o minutos, y la escisión proteolítica de zimógenos (p. ej., tripsinógeno, factores de coagulación) ofrece activación irreversible controlada.',
    ],
    [
      '3. Bioenergética del ATP y acoplamiento de reacciones',
      'Retomando la termodinámica de QF-403, una reacción endergónica (ΔG°′ > 0) puede ocurrir espontáneamente en la célula cuando se acopla a una reacción muy exergónica como la hidrólisis del ATP (ATP + H₂O → ADP + P_i, ΔG°′ = −30,5 kJ/mol). En condiciones intracelulares reales (donde [ATP] ≫ [ADP] y [P_i] es bajo), el ΔG real de hidrólisis del ATP ronda −48 a −52 kJ/mol gracias al término RT ln Q.',
      'El alto potencial de transferencia de grupo fosforilo del ATP proviene de tres factores físicos: alivio de la repulsión electrostática entre sus cuatro cargas negativas, mayor estabilización por resonancia del ortofosfato libre (P_i) respecto del enlace fosfoanhídrido y mejor solvatación de los productos. A su vez, el NADH/NADPH y el FADH₂ actúan como transportadores móviles de electrones de alto potencial redox.',
    ],
    [
      '4. Cofactores, coenzimas y vitaminas hidrosolubles',
      'Muchas enzimas (apoenzimas) requieren un componente no proteico para formar la holoenzima activa: iones metálicos (Mg²⁺ en quinasas para quelar ATP, Zn²⁺ en anhidrasa carbónica) o moléculas orgánicas denominadas coenzimas (o grupos prostéticos cuando se unen covalentemente), derivadas en gran parte de vitaminas del complejo B: tiamina (B₁ → TPP), riboflavina (B₂ → FAD/FMN), niacina (B₃ → NAD⁺/NADP⁺), ácido pantoténico (B₅ → CoA), piridoxina (B₆ → PLP en transaminasas), biotina (B₇ → carboxilasas) y ácido fólico (B₉ → THF).',
    ],
  ],
  table: {
    caption: 'Comparación cuantitativa de los cuatro patrones de inhibición reversible',
    rows: [
      ['Tipo de inhibición', 'Efecto en Vmax,ap y Km,ap', 'Intersección en Lineweaver-Burk'],
      ['Competitiva (α > 1, α′ = 1)', 'Vmax igual · Km,ap = α·Km (aumenta)', 'Se cruzan sobre el eje vertical (1/Vmax constante).'],
      ['No competitiva pura (α = α′ > 1)', 'Vmax,ap = Vmax/α (baja) · Km igual', 'Se cruzan sobre el eje horizontal (−1/Km constante).'],
      ['Acompetitiva (α = 1, α′ > 1)', 'Vmax,ap = Vmax/α′ (baja) · Km,ap = Km/α′ (baja)', 'Rectas paralelas (pendiente Km/Vmax constante).'],
      ['Mixta (α ≠ α′ > 1)', 'Vmax,ap baja · Km,ap sube si α > α′ o baja si α′ > α', 'Se cruzan fuera de ambos ejes (en el cuadrante izquierdo).'],
    ],
  },
  examples: [
    [
      'Cálculo de Vmax,ap y Km,ap bajo inhibición competitiva, no competitiva y mixta',
      [
        'Enzima control: Vmax = 100 µM/min, Km = 8,0 mM.',
        'Inhibición competitiva con α = 3,0 (α′ = 1): Vmax,ap = 100 / 1 = 100 µM/min; Km,ap = 8,0 × 3,0 = 24,0 mM.',
        'Inhibición no competitiva pura con α = α′ = 2,0: Vmax,ap = 100 / 2,0 = 50,0 µM/min; Km,ap = 8,0 × (2/2) = 8,0 mM.',
        'Inhibición acompetitiva con α = 1, α′ = 2,0: Vmax,ap = 50,0 µM/min; Km,ap = 8,0 / 2,0 = 4,0 mM.',
        'Inhibición mixta con α = 3,0 y α′ = 2,0: Vmax,ap = 100 / 2,0 = 50,0 µM/min; Km,ap = 8,0 × (3/2) = 12,0 mM.',
      ],
    ],
    [
      'Acoplamiento bioenergético y ΔG real de hidrólisis del ATP',
      [
        'Reacción endergónica (ej. fosforilación de glucosa): glucosa + P_i → G6P + H₂O, ΔG°′ = +14,2 kJ/mol (no espontánea aislada).',
        'Acoplada a ATP + H₂O → ADP + P_i (ΔG°′ = −30,5 kJ/mol): ΔG°′_global = −30,5 + 14,2 = −16,3 kJ/mol. A 298,15 K, K_eq = exp(+16.300 / [8,314 × 298,15]) ≈ 717 (fuertemente favorable hacia G6P).',
        'Cálculo del ΔG real del ATP a 37 °C (310,15 K) con concentraciones celulares ficticias [ATP] = 5,0 mM, [ADP] = 1,0 mM y [P_i] = 5,0 mM: Q = (0,001 × 0,005) / 0,005 = 0,001 → ΔG = −30,5 + (8,314 × 310,15 × ln 0,001)/1000 = −30,5 − 17,8 = −48,3 kJ/mol.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: distinción entre inhibición competitiva y no competitiva en un cribado in vitro',
    context:
      'En un ensayo bioquímico académico se evalúan dos moléculas inhibidoras ficticias (Compuesto A y Compuesto B) sobre una enzima modelo (Vmax = 100 µM/min, Km = 8,0 mM). Con A se mide Vmax,ap = 100 y Km,ap = 24,0 mM; con B se mide Vmax,ap = 50 y Km,ap = 8,0 mM.',
    analysis:
      'El Compuesto A se comporta como inhibidor competitivo reversible (α = 3,0, α′ = 1): al aumentar suficientemente la concentración del sustrato natural se recupera la Vmax, lo cual es útil para entender el efecto de la acumulación metabólica de sustratos endógenos. El Compuesto B exhibe inhibición no competitiva pura (α = α′ = 2,0): reduce el techo catalítico independientemente de cuánto sustrato se añada.',
    decision:
      'El análisis cinético informa el mecanismo de unión molecular y guía el diseño químico temprano; en farmacología aplicada deben evaluarse además selectividad, metabolismo, toxicidad y cinética in vivo. Contenido estrictamente académico.',
  },
  commonErrors: [
    [
      'Decir que la inhibición acompetitiva mejora la afinidad catalítica real de la enzima',
      'Aunque Km,ap disminuye matemáticamente (Km/α′), se debe a que el inhibidor secuestra el complejo ES en una especie improductiva ESI desplazando el equilibrio; la velocidad neta v₀ siempre disminuye.',
    ],
    [
      'Afirmar que el enlace fosfoanhídrido del ATP es «un enlace de alta energía» difícil de romper',
      'Todo enlace requiere energía para romperse; la energía útil se libera porque los productos (ADP + P_i) son mucho más estables (resonancia, menor repulsión y solvatación) que los reactivos.',
    ],
    [
      'Confundir inhibición no competitiva con inhibición irreversible',
      'La inhibición no competitiva reversible forma complejos no covalentes (EI, ESI) que pueden disociarse al diluir el inhibidor; la irreversible modifica covalentemente un residuo del sitio activo de manera permanente.',
    ],
  ],
  practice: [
    [
      'Una enzima con Km = 6,0 mM y Vmax = 120 µM/min es evaluada con un inhibidor donde α = 2,0 y α′ = 3,0. Clasifica el tipo de inhibición y halla Vmax,ap y Km,ap.',
      'Como α ≠ α′ y ambos > 1, es inhibición mixta. Vmax,ap = 120 / 3,0 = 40,0 µM/min; Km,ap = 6,0 × (2,0 / 3,0) = 4,0 mM.',
    ],
    [
      '¿Qué vitamina origina la coenzima piridoxal fosfato (PLP) y en qué tipo de reacción aminoacídica es indispensable?',
      'La vitamina B₆ (piridoxina); PLP es coenzima esencial de las transaminasas (aminotransferasas) y descarboxilasas de aminoácidos.',
    ],
    [
      'En el diagrama de inhibición, activa «Acompetitiva» y explica por qué las rectas en Lineweaver-Burk resultan paralelas.',
      'Porque α = 1 mantiene la pendiente (α·Km/Vmax) idéntica al control, mientras α′ > 1 desplaza el intercepto vertical 1/Vmax hacia arriba.',
    ],
  ],
  unitSummary:
    'La regulación enzimática combina inhibición reversible (α y α′), cooperatividad alostérica (T ↔ R), fosforilación covalente y cofactores vitamínicos. El ATP impulsa reacciones endergónicas gracias a un ΔG real cercano a −48 kJ/mol en condiciones fisiológicas intracelulares.',
  takeaway:
    'Recuerda la regla maestra: α multiplica la pendiente en Lineweaver-Burk (Km) y α′ divide el techo catalítico (Vmax).',
  feedback:
    'Usa el comparador interactivo de inhibición para verificar visualmente las cuatro curvas antes de abordar el metabolismo central de carbohidratos y lípidos.',
  sources: [SRC_OPENSTAX_BIO, SRC_EBI_BLOCKS, SRC_UCHILE_QF],
};

// ---------------------------------------------------------------------------
// UNIDAD 3 — Semanas 9–12: Metabolismo de carbohidratos y lípidos
// ---------------------------------------------------------------------------

const U3_C1: Lesson = {
  biochemVisual: 'glycolysis_cac_integration',
  goal:
    'Integrar la glucólisis y su regulación alostérica/hormonal, los destinos aeróbicos y anaeróbicos del piruvato, el ciclo del ácido cítrico (CAC), la gluconeogénesis y el metabolismo del glucógeno.',
  opening:
    'En QF-404 analizaste el suministro de oxígeno y glucosa a los órganos; ahora entramos al interior del citosol y la matriz mitocondrial para seguir átomo por átomo cómo el piruvato actúa como gran encrucijada metabólica entre glucólisis, ciclo de Krebs, lactato y síntesis de nueva glucosa.',
  sections: [
    [
      '1. Glucólisis: inversión, rendimiento y tres puntos de control',
      'La glucólisis ocurre en el citosol en 10 reacciones que convierten 1 glucosa (C₆) en 2 piruvatos (C₃). La fase de inversión consume 2 ATP (hexoquinasa/glucoquinasa y fosfofructoquinasa-1 PFK-1); la fase de rendimiento produce 4 ATP por fosforilación a nivel de sustrato (fosfoglicerato quinasa y piruvato quinasa PK) y 2 NADH (gliceraldehído-3-fosfato deshidrogenasa). Balance neto: 2 ATP, 2 NADH y 2 piruvatos.',
      'Los tres pasos irreversibles definen el control global: (1) HK (inhibida por G6P) frente a glucoquinasa hepática (alta Km); (2) PFK-1, el marcapasos principal (activada por AMP y fructosa-2,6-bisfosfato [F2,6BP], inhibida por ATP, citrato y pH bajo); y (3) PK (activada por F1,6BP e inhibida por ATP, alanina y fosforilación inducida por glucagón en el hígado).',
    ],
    [
      '2. Destinos metabólicos del piruvato',
      'El destino del piruvato depende de la disponibilidad de O₂, la presencia de mitocondrias y el estado energético: (a) en hipoxia o células anucleadas como eritrocitos, la lactato deshidrogenasa (LDH) reduce piruvato a lactato para regenerar el NAD⁺ imprescindible que sostiene la glucólisis; (b) en condiciones aeróbicas, el piruvato entra a la mitocondria y el complejo piruvato deshidrogenasa (PDH, dependiente de B₁/TPP, B₂/FAD, B₃/NAD⁺, B₅/CoA y lipoato) lo descarboxila irreversiblemente a acetil-CoA + CO₂ + NADH; (c) por acción de la piruvato carboxilasa (biotina/B₇) se convierte en oxalacetato (reacción anaplerótica y primer paso de la gluconeogénesis); y (d) por transaminación forma alanina.',
    ],
    [
      '3. Ciclo del ácido cítrico (CAC / ciclo de Krebs)',
      'En la matriz mitocondrial, el acetil-CoA (C₂) se condensa con oxalacetato (C₄) formando citrato (C₆). A lo largo de 8 reacciones se liberan 2 CO₂ y se conservan electrones de alta energía en 3 NADH, 1 FADH₂ y 1 GTP/ATP por cada acetil-CoA (el doble por cada glucosa). Las tres enzimas clave reguladoras —citrato sintasa, isocitrato deshidrogenasa y α-cetoglutarato deshidrogenasa— se inhiben por alta razón NADH/NAD⁺ y ATP, y se estimulan por ADP y Ca²⁺ (acoplando contracción muscular y producción de ATP).',
      'El CAC es una ruta anfibólica: además de oxidar combustibles (catabolismo), aporta precursores biosintéticos (citrato → ácidos grasos; α-cetoglutarato y oxalacetato → aminoácidos; succinil-CoA → grupo hemo). Sus intermediarios drenados deben reponerse mediante reacciones anapleróticas.',
    ],
    [
      '4. Gluconeogénesis y metabolismo recíproco del glucógeno',
      'La gluconeogénesis sintetiza glucosa a partir de lactato (ciclo de Cori), glicerol y aminoácidos glucogénicos principalmente en el hígado (y en menor medida en la corteza renal). No es la simple inversa de la glucólisis: sortea los tres pasos irreversibles mediante cuatro enzimas exclusivas: piruvato carboxilasa y PEP carboxiquinasa (PEPCK), fructosa-1,6-bisfosfatasa (FBPasa-1, inhibida por F2,6BP y AMP) y glucosa-6-fosfatasa (presente en hígado y riñón, ausente en músculo, razón por la cual el músculo no exporta glucosa libre a la sangre). Su costo energético neto es de 6 equivalentes fosfato de alta energía (4 ATP + 2 GTP) y 2 NADH por glucosa.',
      'El glucógeno se regula de forma recíproca: la insulina (desfosforilación) activa la glucógeno sintasa e inactiva la glucógeno fosforilasa; el glucagón (en hígado) y la adrenalina (en hígado y músculo) elevan AMPc/PKA activando la glucógeno fosforilasa y frenando la síntesis para evitar ciclos fútiles.',
    ],
  ],
  table: {
    caption: 'Regulación recíproca entre glucólisis y gluconeogénesis hepática',
    rows: [
      ['Paso metabólico', 'Enzima glucolítica (alimentado)', 'Bypass gluconeogénico (ayuno)'],
      ['Glucosa ↔ G6P', 'Glucoquinasa (inducida por insulina)', 'Glucosa-6-fosfatasa (RE hepático/renal; ausente en músculo)'],
      ['F6P ↔ F1,6BP', 'PFK-1 (activada por F2,6BP y AMP)', 'FBPasa-1 (inhibida por F2,6BP y AMP; activada por citrato)'],
      ['PEP ↔ Piruvato', 'Piruvato quinasa (activa desfosforilada)', 'Piruvato carboxilasa (activada por acetil-CoA) + PEPCK'],
    ],
  },
  examples: [
    [
      'Rendimiento de cofactores redox desde 1 mol de glucosa hasta el cierre del CAC',
      [
        'Glucólisis (1 glucosa → 2 piruvatos): +2 ATP directos y +2 NADH citosólicos.',
        'Complejo PDH (2 piruvatos → 2 acetil-CoA + 2 CO₂): +2 NADH mitocondriales.',
        'Ciclo del ácido cítrico (2 vueltas por 2 acetil-CoA): +4 CO₂, +2 GTP (= ATP), +6 NADH y +2 FADH₂.',
        'Totales previos a la cadena respiratoria: 6 CO₂ (oxidación completa de los 6 carbonos de la glucosa), 4 ATP/GTP directos, 10 NADH y 2 FADH₂.',
      ],
    ],
    [
      'Comparación energética del ciclo de Cori entre músculo e hígado',
      [
        'En ejercicio anaeróbico intenso, el músculo convierte 1 mol de glucosa en 2 moles de lactato, obteniendo +2 ATP netos rápidamente.',
        'El lactato viaja por sangre al hígado, donde la gluconeogénesis lo reconvierte en 1 mol de glucosa gastando 6 equivalentes fosfato (4 ATP + 2 GTP).',
        'Balance interorgánico neto por cada vuelta completa: +2 − 6 = −4 ATP netos. El ciclo de Cori no crea energía gratuita, sino que traslada la deuda energética anaeróbica del músculo al metabolismo aerobio hepático.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: interpretación de lactato elevado por bloqueo conceptual de la respiración mitocondrial',
    context:
      'En una simulación bioquímica académica se modela una disminución aguda de la disponibilidad de O₂ celular o inhibición parcial del flujo mitocondrial en un tejido con alta demanda de ATP.',
    analysis:
      'Al frenarse la reoxidación de NADH en la mitocondria se acumula NADH, lo que inhibe la PDH y las deshidrogenasas del CAC. Para sostener siquiera 2 ATP por glucosa, la célula acelera la glucólisis (efecto Pasteur: ↑ AMP y menor ATP desinhiben PFK-1) y desvía el piruvato hacia lactato vía LDH para reciclar NAD⁺ citosólico. En consecuencia suben la producción de lactato y la carga ácida local.',
    decision:
      'En ciencias farmacéuticas esta lógica permite interpretar por qué el lactato sérico funciona como marcador indirecto de estrés metabólico/hipoxia tisular, siempre dentro del contexto fisiopatológico global. Análisis meramente académico.',
  },
  commonErrors: [
    [
      'Suponer que la gluconeogénesis revierte exactamente las mismas 10 enzimas de la glucólisis',
      'Siete reacciones son reversibles, pero las tres exergónicas (HK/GK, PFK-1, PK) se sortean con cuatro enzimas distintas; de otro modo el equilibrio termodinámico impediría sintetizar glucosa.',
    ],
    [
      'Creer que el glucógeno muscular puede liberar glucosa libre al torrente sanguíneo',
      'El músculo carece de glucosa-6-fosfatasa, por lo que su glucógeno abastece exclusivamente su propia glucólisis (o exporta lactato/alanina hacia el hígado).',
    ],
    [
      'Olvidar que los mamíferos no pueden convertir acetil-CoA neto en glucosa',
      'En el paso PDH se pierde CO₂ irreversiblemente, y en el CAC entran 2 carbonos como acetil-CoA y salen 2 como CO₂; por eso los ácidos grasos de cadena par no son sustratos glucogénicos netos (salvo el esqueleto de glicerol de los triglicéridos).',
    ],
  ],
  practice: [
    [
      '¿Qué le ocurre a la velocidad glucolítica hepática cuando el glucagón disminuye los niveles de fructosa-2,6-bisfosfato (F2,6BP)?',
      'Se frena la PFK-1 (pierde su activador alostérico más potente) y se libera de inhibición la FBPasa-1, inclinando el flujo neto hacia la gluconeogénesis.',
    ],
    [
      '¿Por qué el eritrocito maduro depende exclusivamente de la fermentación láctica para obtener ATP?',
      'Carece de mitocondrias, por lo que no dispone de PDH, CAC ni cadena respiratoria; reduce piruvato a lactato para regenerar el NAD⁺ requerido por la glucólisis.',
    ],
    [
      'En el esquema interactivo de glucólisis–CAC, identifica qué cinco cofactores necesita el complejo piruvato deshidrogenasa.',
      'TPP (vitamina B₁), FAD (B₂), NAD⁺ (B₃), coenzima A (B₅) y ácido lipoico.',
    ],
  ],
  unitSummary:
    'Glucólisis (citosol) y CAC (mitocondria) se enlazan a través de la encrucijada del piruvato. La regulación recíproca (PFK-1/FBPasa-1 y glucógeno sintasa/fosforilasa) evita ciclos fútiles, mientras la gluconeogénesis sostiene la glucemia usando lactato, glicerol y aminoácidos glucogénicos.',
  takeaway:
    'Si miras la fructosa-2,6-bisfosfato entiendes al hígado: ↑ F2,6BP = modo glucólisis (insulina); ↓ F2,6BP = modo gluconeogénesis (glucagón).',
  feedback:
    'Revisa cada nodo del diagrama interactivo glucólisis–CAC antes de pasar a la cadena respiratoria, la fosforilación oxidativa y el metabolismo lipídico.',
  sources: [SRC_OPENSTAX_CARB, SRC_NCBI_GLYCOLYSIS, SRC_NCBI_CAC, SRC_UCHILE_QF],
};

const U3_C2: Lesson = {
  biochemVisual: 'metabolic_atp_balance',
  goal:
    'Explicar la cadena respiratoria mitocondrial, la teoría quimiosmótica, la fosforilación oxidativa, el balance energético moderno (~30–32 ATP/glucosa y 106 ATP/palmitato), la β-oxidación de ácidos grasos y la cetogénesis.',
  opening:
    'De poco servirían los 10 NADH y 2 FADH₂ reunidos en el capítulo anterior si no existiera un sistema capaz de transformar su energía redox en ATP. En la membrana mitocondrial interna, la fosforilación oxidativa convierte el gradiente de protones en más del 90 % del ATP aerobio, mientras la β-oxidación aporta una reserva de combustible de densidad extraordinaria para el ayuno y el ejercicio sostenido.',
  sections: [
    [
      '1. Cadena respiratoria y fosforilación oxidativa (hipótesis quimiosmótica)',
      'La cadena de transporte de electrones (CTE) ubicada en la membrana mitocondrial interna comprende cuatro complejos principales más dos acarreadores móviles (ubiquinona/CoQ y citocromo c). El NADH entrega electrones al Complejo I (bombea 4 H⁺); el FADH₂ los entrega al Complejo II/succinato deshidrogenasa (0 H⁺ bombeados). Ambos confluyen en CoQ → Complejo III (4 H⁺) → citocromo c → Complejo IV (2 H⁺), donde el O₂ actúa como aceptor final reduciéndose a H₂O.',
      'El gradiente electroquímico de protones (fuerza protón-motriz Δp: diferencia de pH + potencial de membrana) impulsa el retorno de H⁺ a través de la ATP sintasa (Complejo V, motor rotatorio F₀F₁) para sintetizar ATP desde ADP + P_i. Con la estequiometría moderna, cada NADH mitocondrial genera ~2,5 ATP y cada FADH₂ ~1,5 ATP (los valores clásicos de 3 y 2 sobreestimaban el rendimiento real por omitir el costo del transporte de fosfato y ATP/ADP y las fugas protónicas).',
    ],
    [
      '2. Balance energético de la glucosa y límites de los modelos simplificados',
      'La oxidación completa de 1 mol de glucosa suma 4 ATP/GTP directos, 8 NADH mitocondriales (2 PDH + 6 CAC = 20 ATP), 2 FADH₂ del CAC (3 ATP) y 2 NADH citosólicos de la glucólisis. Como la membrana mitocondrial interna es impermeable al NADH, su equivalencia depende de la lanzadera: malato-aspartato (corazón, hígado, riñón) regenera 2 NADH mitocondriales (+5 ATP → **32 ATP netos**); glicerol-3-fosfato (músculo esquelético, cerebro) transfiere los electrones a FAD (+3 ATP → **30 ATP netos**).',
      'Límites: estas cifras son máximos teóricos ideales. En vivo, el rendimiento cae por fuga basal de protones, desacoplantes fisiológicos (UCP1/termogenina en grasa parda que disipa el gradiente como calor) o consumo del gradiente para importar sustratos.',
    ],
    [
      '3. β-Oxidación de ácidos grasos y regulación por malonil-CoA',
      'En el citosol los ácidos grasos se activan a acil-CoA consumiendo **2 equivalentes de ATP** (ATP → AMP + PP_i, cuya hidrólisis impulsa la reacción). Los ácidos grasos de cadena larga ingresan a la matriz mitocondrial mediante la lanzadera de carnitina (enzima marcapasos CPT-I). Cada ciclo de β-oxidación ejecuta cuatro pasos (oxidación dependiente de FAD, hidratación, oxidación dependiente de NAD⁺ y tiólisis), produciendo 1 acetil-CoA, 1 FADH₂ y 1 NADH y acortando la cadena en 2 carbonos.',
      'La síntesis lipídica citosólica (lipogénesis, vía acetil-CoA carboxilasa ACC que produce malonil-CoA a partir de citrato exportado y requiere NADPH de la vía de las pentosas fosfato) se coordina de forma opuesta con la β-oxidación: en estado alimentado, la insulina activa ACC y el **malonil-CoA inhibe alostéricamente a CPT-I**, evitando quemar los mismos ácidos grasos recién sintetizados.',
    ],
    [
      '4. Cetogénesis: combustible alternativo durante el ayuno',
      'Cuando el ayuno prolongado o un déficit insulínico severo disparan la lipólisis, llega un exceso de acetil-CoA a las mitocondrias hepáticas mientras el oxalacetato se desvía hacia la gluconeogénesis. El hígado condensa el acetil-CoA excedente formando cuerpos cetónicos (acetoacetato, β-hidroxibutirato y acetona). Aunque el hígado los fabrica, carece de la enzima tioforasa (SCOT) para oxidarlos; los exporta a cerebro, corazón y músculo. En exceso patológico, estos ácidos orgánicos consumen bicarbonato y causan cetoacidosis.',
    ],
  ],
  table: {
    caption: 'Comparación entre β-oxidación mitocondrial y síntesis citosólica de ácidos grasos',
    rows: [
      ['Característica', 'β-Oxidación (ayuno / demanda)', 'Síntesis / lipogénesis (alimentado)'],
      ['Compartimento celular', 'Matriz mitocondrial (entrada vía CPT-I/carnitina)', 'Citosol (exportación de citrato desde mitocondria)'],
      ['Cofactores redox clave', 'Genera NADH y FADH₂', 'Consume NADPH (vía pentosas fosfato y enzima málica)'],
      ['Regulación principal', 'Inhibida por malonil-CoA sobre CPT-I', 'ACC activada por insulina y citrato; inhibida por glucagón/AMPK'],
    ],
  },
  examples: [
    [
      'Contabilidad exacta de ATP para la β-oxidación completa del ácido palmítico (C₁₆:₀)',
      [
        'Activación citosólica (palmitato → palmitoil-CoA): −2 equivalentes ATP.',
        'Número de vueltas de β-oxidación: (16 / 2) − 1 = 7 vueltas → generan 8 acetil-CoA, 7 NADH y 7 FADH₂.',
        'ATP desde las 7 vueltas: (7 × 2,5) + (7 × 1,5) = 17,5 + 10,5 = 28,0 ATP.',
        'ATP desde los 8 acetil-CoA en el CAC: cada vuelta da 10 ATP equivalentes (1 GTP + 3×2,5 + 1,5) → 8 × 10 = 80,0 ATP.',
        'Balance total neto = 28,0 + 80,0 − 2,0 = **106 ATP netos** por mol de palmitato (frente a 30–32 ATP por mol de glucosa).',
      ],
    ],
    [
      'Diferencia entre desacoplante quimiosmótico e inhibidor directo de la CTE',
      [
        'Un inhibidor del Complejo IV (p. ej., cianuro en un modelo toxicológico) bloquea el transporte de electrones: caen simultáneamente el consumo de O₂ y la síntesis de ATP.',
        'Un agente desacoplante (como la proteína fisiológica termogenina UCP1 en grasa parda) permeabiliza la membrana interna a los protones (H⁺) disipando Δp: la síntesis de ATP se desploma, pero la CTE acelera al máximo intentando restaurar el gradiente, disparando el consumo de O₂ y la liberación de calor.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: distinción entre consumo de O₂ y síntesis de ATP bajo desacoplamiento térmico',
    context:
      'En una práctica conceptual de bioenergética se analizan dos registros ficticios de mitocondrias aisladas: en el Perfil A se detiene tanto la captación de O₂ como la síntesis de ATP; en el Perfil B se dispara la captación de O₂ y la temperatura mientras cae la producción de ATP.',
    analysis:
      'El Perfil A corresponde a un bloqueo directo de la cadena transportadora de electrones o de la ATP sintasa acoplada. El Perfil B ilustra un desacoplamiento quimiosmótico clásico: el gradiente protónico se disipa por una vía paralela no productiva, desvinculando la oxidación de sustratos de la fosforilación del ADP.',
    decision:
      'Comprender la relación P/O y el acoplamiento quimiosmótico permite explicar por qué la respiración celular y la producción de ATP pueden divergir frente a toxinas o proteínas termogénicas. Material estrictamente académico.',
  },
  commonErrors: [
    [
      'Seguir usando los antiguos factores 3 ATP/NADH y 2 ATP/FADH₂ (total 36–38 ATP)',
      'Los libros de bioquímica actualizados emplean 2,5 ATP por NADH y 1,5 ATP por FADH₂, entregando 30–32 ATP por glucosa y 106 ATP netos por palmitato.',
    ],
    [
      'Creer que el hígado consume los cuerpos cetónicos que sintetiza',
      'Los hepatocitos carecen de la enzima succinil-CoA:3-cetoácido CoA transferasa (SCOT/tioforasa), por lo que solo los producen y exportan para tejidos extrahepáticos.',
    ],
    [
      'Suponer que un ácido graso C₁₆ realiza 8 ciclos de β-oxidación',
      'La última tiólisis parte una cadena de 4 carbonos en dos moléculas de acetil-CoA simultáneamente: el número de ciclos es siempre (n/2) − 1 = 7 ciclos.',
    ],
  ],
  practice: [
    [
      'Calcula el ATP neto generado por la oxidación completa del ácido mirístico (C₁₄:₀) usando los factores modernos (2,5 / 1,5).',
      'Activación: −2 ATP. Ciclos: (14/2) − 1 = 6 → 6 NADH (15 ATP) + 6 FADH₂ (9 ATP) = 24 ATP. Produce 7 acetil-CoA × 10 ATP = 70 ATP. Total neto = 24 + 70 − 2 = 92 ATP.',
    ],
    [
      '¿Qué metabolito impide que ocurran simultáneamente lipogénesis y β-oxidación en el hepatocito?',
      'El malonil-CoA (intermediario de la síntesis de ácidos grasos), que inhibe alostéricamente a la carnitina palmitoiltransferasa I (CPT-I) bloqueando la entrada de acil-CoA a la mitocondria.',
    ],
    [
      '¿Por qué el cerebro y el músculo esquelético obtienen ~30 ATP por glucosa mientras hígado y corazón obtienen ~32 ATP?',
      'Porque utilizan principalmente la lanzadera glicerol-3-fosfato para el NADH citosólico (cede electrones a FAD → 1,5 ATP) en lugar de la lanzadera malato-aspartato (regenera NADH mitocondrial → 2,5 ATP), una diferencia de 2 ATP por glucosa.',
    ],
  ],
  unitSummary:
    'La cadena respiratoria bombea protones que mueven la ATP sintasa (2,5 ATP/NADH; 1,5 ATP/FADH₂), generando 30–32 ATP por glucosa y 106 ATP netos por palmitato. Malonil-CoA separa síntesis y β-oxidación, mientras que el exceso hepático de acetil-CoA durante el ayuno abastece cetogénesis.',
  takeaway:
    'En bioenergética moderna verifica siempre dos detalles: la lanzadera citosólica (30 vs. 32 ATP) y la resta de los 2 ATP de activación en la β-oxidación.',
  feedback:
    'Alterna los cuatro modelos del diagrama interactivo de balance ATP antes de avanzar a la Unidad 4 sobre nitrógeno, estrés oxidativo e integración.',
  sources: [SRC_NCBI_OXPHOS, SRC_OPENSTAX_CARB, SRC_NCBI_CAC, SRC_UCHILE_QF],
};

// ---------------------------------------------------------------------------
// UNIDAD 4 — Semanas 13–16: Aminoácidos e integración bioquímica
// ---------------------------------------------------------------------------

const U4_C1: Lesson = {
  goal:
    'Explicar el catabolismo de aminoácidos, el balance de nitrógeno mediante transaminación/desaminación oxidativa, el ciclo de la urea hepático y los fundamentos del metabolismo de nucleótidos.',
  opening:
    'A diferencia de carbohidratos y lípidos, los aminoácidos contienen nitrógeno en su grupo α-amino y no disponemos de una «reserva inerte» dedicada solo a almacenarlos. Cuando degradamos proteínas en exceso o durante el ayuno, el esqueleto carbonado se recicla en energía o glucosa, mientras el grupo amino —tóxico en forma de amoníaco libre (NH₃/NH₄⁺)— debe transportarse de forma segura hasta el hígado para convertirse en urea hidrosoluble.',
  sections: [
    [
      '1. Balance del nitrógeno, transaminación y desaminación oxidativa',
      'El recambio proteico diario moviliza cientos de gramos de aminoácidos. El balance de nitrógeno compara la ingesta proteica con las pérdidas (urea urinaria, heces, sudor): es positivo en crecimiento o recuperación tisular, neutro en el adulto estable y negativo en desnutrición proteica, estrés catabólico o trauma severo.',
      'El primer paso general es la transaminación catalizada por aminotransferasas (ALT/GPT y AST/GOT, dependientes de piridoxal fosfato PLP/vitamina B₆), que transfieren el grupo amino desde un aminoácido hacia el α-cetoglutarato formando glutamato. En la mitocondria hepática, la glutamato deshidrogenasa (GDH) efectúa la desaminación oxidativa liberando NH₄⁺ libre y regenerando α-cetoglutarato (+NADH/NADPH). Desde músculo y otros tejidos periféricos, el nitrógeno viaja sin toxicidad hacia el hígado principalmente como **alanina** (ciclo glucosa–alanina) y **glutamina**.',
    ],
    [
      '2. Ciclo de la urea y acoplamiento con el ciclo del ácido cítrico',
      'El ciclo de la urea (ornitina), localizado exclusivamente en los hepatocitos entre la mitocondria y el citosol, convierte NH₄⁺ y HCO₃⁻ (más el segundo nitrógeno aportado por el **aspartato**) en urea neutra e inocua. Paso limitante mitocondrial: carbamoil fosfato sintetasa I (CPS-I), que requiere **N-acetilglutamato (NAG)** como activador alostérico obligatorio y consume 2 ATP. Luego la ornitina transcarbamilasa (OTC) genera citrulina, que sale al citosol.',
      'En el citosol, la argininosuccinato sintetasa (ASS) condensa citrulina y aspartato consumiendo 1 ATP → AMP + PP_i (equivalente a **2 ATP**). La argininosuccinato liasa libera fumarato —enlazando el ciclo de la urea con el CAC (biciclo de Krebs)— y arginina; finalmente la arginasa rompe arginina en urea y regenera ornitina. Costo global: **4 enlaces fosfato de alta energía** por cada mol de urea excretada.',
    ],
    [
      '3. Esqueletos carbonados y destino glucogénico vs. cetogénico',
      'Una vez retirado el grupo amino, los esqueletos de los 20 aminoácidos convergen en apenas siete intermediarios metabólicos: piruvato, α-cetoglutarato, succinil-CoA, fumarato y oxalacetato (aminoácidos **glucogénicos**, capaces de formar glucosa neta), o acetil-CoA y acetoacetil-CoA (aminoácidos exclusivamente **cetogénicos**: leucina y lisina). Varios aminoácidos aromáticos y de cadena ramificada (Ile, Phe, Trp, Tyr) son mixtos.',
    ],
    [
      '4. Metabolismo de nucleótidos: síntesis de novo, rescate y ácido úrico',
      'Los nucleótidos se obtienen por dos vías: síntesis *de novo* (construcción progresiva a partir de ribosa-5-fosfato activada como PRPP, aminoácidos como glicina, glutamina y aspartato, CO₂ y tetrahidrofolato/B₉) y vías de rescate (recuperación eficiente de bases libres mediante enzimas como HGPRT). Las purinas humanas se catabolizan hasta **ácido úrico** (poco soluble; su exceso predispone a hiperuricemia y gota), mientras las pirimidinas generan productos más solubles como β-alanina y NH₄⁺. Esta arquitectura explica el mecanismo conceptual de inhibidores de síntesis de novo (como análogos de folato) o de xantina oxidasa.',
    ],
  ],
  table: {
    caption: 'Comparación de los principales sistemas de transporte y excreción de nitrógeno',
    rows: [
      ['Molécula / vía', 'Origen o compartimento', 'Función y rasgo bioquímico distintivo'],
      ['Glutamina', 'Músculo, cerebro y casi todos los tejidos', 'Transporta 2 nitrógenos de forma inocua hasta hígado y riñón (tampón ácido-base vía NH₄⁺).'],
      ['Alanina (ciclo glucosa–alanina)', 'Músculo esquelético en ayuno/ejercicio', 'Transporta simultáneamente nitrógeno y esqueleto carbonado (piruvato) al hígado.'],
      ['Ciclo de la urea (hepatocito)', 'Mitocondria (CPS-I/OTC) + citosol (ASS/ASL/ARG1)', 'Elimina 2 N por urea; costo 4 ATP-eq; regulado por N-acetilglutamato (NAG).'],
      ['Ácido úrico (purinas)', 'Catabolismo de AMP y GMP (xantina oxidasa)', 'Producto final poco soluble en humanos; no entra al ciclo de la urea.'],
    ],
  },
  examples: [
    [
      'Estequiometría energética del ciclo de la urea y origen de los dos nitrógenos',
      [
        'Ecuación global: NH₄⁺ + HCO₃⁻ + Aspartato + 3 ATP + H₂O → Urea + Fumarato + 2 ADP + 2 P_i + AMP + PP_i.',
        'Un átomo de nitrógeno proviene directamente del amonio libre mitocondrial (fijado por CPS-I) y el segundo proviene del grupo α-amino del aspartato (condensado en el citosol por ASS).',
        'Conteo de enlaces fosfato consumidos: 2 ATP → 2 ADP (CPS-I) + 1 ATP → AMP + PP_i (equivale a 2 ATP por hidrólisis de PP_i) = **4 equivalentes ATP** por mol de urea producida.',
      ],
    ],
    [
      'Lectura conceptual de una deficiencia enzimática en el ciclo de la urea (OTC)',
      [
        'En un caso genético académico, una caída grave de la actividad de ornitina transcarbamilasa (OTC) bloquea la condensación de carbamoil fosfato y ornitina dentro de la mitocondria.',
        'El carbamoil fosfato acumulado escapa al citosol y alimenta la vía *de novo* de pirimidinas, elevando característicamente el **ácido orótico** en orina junto con **hiperamonemia** severa.',
        'La toxicidad del NH₃ en el SNC se explica en parte porque desplaza el equilibrio hacia glutamato y glutamina, agotando el α-cetoglutarato del ciclo de Krebs neuronal y elevando el estrés osmótico astrocítico.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: relación entre transaminasas séricas (ALT/AST) y daño celular hepático',
    context:
      'En una actividad formativa de interpretación de biomarcadores se presenta el perfil ficticio de un adulto con elevación simultánea de ALT (alanine aminotransferase) y AST, acompañado de urea normal-baja.',
    analysis:
      'ALT y AST son enzimas intracelulares abundantes en los hepatocitos (ALT es más específica del citosol hepático; AST está tanto en citosol como en mitocondria y también en músculo/corazón). Su incremento en plasma no significa que las reacciones de transaminación ocurran «más rápido en la sangre», sino que existe pérdida de integridad de la membrana hepatocítica con liberación de contenido intracelular.',
    decision:
      'La lectura correcta de cualquier biomarcador enzimático requiere contextualizar su localización tisular, vida media y otros indicadores sintéticos (como albúmina o bilirrubina). Análisis puramente educativo sin diagnóstico clínico.',
  },
  commonErrors: [
    [
      'Pensar que el ciclo de la urea es puramente citosólico o puramente mitocondrial',
      'Comienza en la matriz mitocondrial (CPS-I y OTC) y continúa en el citosol (ASS, ASL y arginasa), exigiendo transportadores mitocondriales de citrulina y ornitina.',
    ],
    [
      'Confundir el origen metabólico de la urea con el del ácido úrico',
      'La urea proviene del nitrógeno aminoacídico y proteico; el ácido úrico proviene exclusivamente del catabolismo del anillo de las purinas (adenina y guanina).',
    ],
    [
      'Interpretar el costo energético de la urea como 3 ATP por mirar solo el coeficiente estequiométrico',
      'Como la reacción de ASS escinde ATP hasta AMP + PP_i (y la pirofosfatasa rompe PP_i en 2 P_i), ese único ATP cuenta energéticamente como 2 enlaces de alta energía: total real = 4 ATP equivalentes.',
    ],
  ],
  practice: [
    [
      '¿Qué dos aminoácidos son exclusivamente cetogénicos (incapaces de aportar carbonos netos para gluconeogénesis)?',
      'Leucina y lisina, pues su degradación produce únicamente acetil-CoA y/o acetoacetil-CoA.',
    ],
    [
      '¿Qué papel cumple el N-acetilglutamato (NAG) dentro de la regulación del ciclo de la urea?',
      'Es el activador alostérico indispensable de CPS-I (enzima marcapasos); su síntesis se estimula por arginina y alta disponibilidad proteica, ajustando la excreción de urea a la carga nitrogenada.',
    ],
    [
      '¿Qué intermediario vincula físicamente el ciclo de la urea con el ciclo del ácido cítrico?',
      'El fumarato liberado por la argininosuccinato liasa entra al CAC, se hidrata a malato y se oxida a oxalacetato, que puede transaminarse para regenerar el aspartato requerido por el ciclo de la urea.',
    ],
  ],
  unitSummary:
    'El nitrógeno aminoacídico se canaliza vía transaminasas dependientes de PLP/B₆ hacia glutamato, alanina y glutamina, y se detoxifica en el hígado mediante el ciclo de la urea (costo 4 ATP-eq, activado por NAG). Los nucleótidos combinan síntesis de novo y rescate; en humanos las purinas finalizan en ácido úrico.',
  takeaway:
    'Asocia cada desecho con su fuente: proteínas/aminoácidos → urea (hígado); purinas (A, G) → ácido úrico (xantina oxidasa).',
  feedback:
    'Con el nitrógeno y los nucleótidos integrados, avanza al último capítulo para reunir estrés oxidativo, regulación hormonal interorgánica, fármacos y biomarcadores.',
  sources: [SRC_NCBI_UREA, SRC_EBI_BLOCKS, SRC_OPENSTAX_BIO, SRC_UCHILE_QF],
};

const U4_C2: Lesson = {
  biochemVisual: 'fed_fasting_integration',
  goal:
    'Integrar el estrés oxidativo y las defensas antioxidantes, la coordinación hormonal entre hígado, músculo, tejido adiposo y cerebro, el vínculo entre enzimas, fármacos y metabolismo, y la lectura conceptual de biomarcadores bioquímicos.',
  opening:
    'Cerramos QF-501 uniendo todas las rutas estudiadas en un organismo vivo real: desde cómo el oxígeno genera especies reactivas que deben neutralizarse con glutatión y NADPH, hasta cómo la insulina, el glucagón y la adrenalina sincronizan cuatro órganos clave frente a cada comida o ayuno. Este panorama prepara el terreno directo para QF-503 (Farmacología General) y cursos clínicos superiores.',
  sections: [
    [
      '1. Estrés oxidativo, ROS y sistemas antioxidantes',
      'La reducción incompleta del O₂ en la cadena respiratoria (complejos I y III) y en reacciones enzimáticas como citocromo P450 o xantina oxidasa genera especies reactivas de oxígeno (ROS): anión superóxido (O₂•⁻), peróxido de hidrógeno (H₂O₂) y el altamente reactivo radical hidroxilo (•OH, vía reacción de Fenton con Fe²⁺). En dosis bajas actúan como señales redox; en exceso dañan lípidos de membrana (peroxidación lipídica), proteínas y ADN.',
      'Las defensas enzimáticas actúan en serie: la superóxido dismutasa (SOD) convierte O₂•⁻ en H₂O₂; la catalasa (en peroxisomas) y la **glutatión peroxidasa (GPx, dependiente de selenio)** reducen H₂O₂ a agua. Para reciclar el glutatión oxidado (GSSG → 2 GSH), la glutatión reductasa requiere **NADPH**, suministrado principalmente por la glucosa-6-fosfato deshidrogenasa (**G6PD**) de la vía de las pentosas fosfato (crítica en eritrocitos). Antioxidantes no enzimáticos (vitaminas C y E, carotenoides) complementan esta barrera.',
    ],
    [
      '2. Integración metabólica interorgánica: alimentación, ayuno y ejercicio',
      'El estado metabólico se gobierna por la relación molar insulina/glucagón (más catecolaminas y cortisol en estrés). En el estado alimentado (↑ insulina), hígado, músculo y adipocito almacenan glucógeno, proteínas y triglicéridos. En ayuno temprano (4–12 h, ↓ insulina/glucagón), el hígado libera glucosa por glucogenólisis mientras el adipocito activa la lipasa sensible a hormonas (LSH). En ayuno prolongado (>24 h), el hígado sostiene glucemia vía gluconeogénesis y produce cuerpos cetónicos que reducen el consumo cerebral de glucosa y preservan masa muscular.',
    ],
    [
      '3. Enzimas, fármacos y biotransformación (puente a Farmacología)',
      'Muchos fármacos son inhibidores enzimáticos diseñados racionalmente (p. ej., estatinas sobre HMG-CoA reductasa, alopurinol sobre xantina oxidasa, inhibidores de la anhidrasa carbónica o de proteasas). Al mismo tiempo, las enzimas endógenas transforman a los xenobióticos en el hígado: las oxidasas de función mixta **citocromo P450 (fase I)** utilizan O₂ y NADPH para introducir grupos polares, y las transferasas de **fase II** (glucuronosiltransferasas, glutatión S-transferasas, sulfotransferasas) conjugan metabolitos para facilitar su excreción renal o biliar. Variaciones genéticas, inducción o inhibición de estas enzimas explican numerosas interacciones metabólicas.',
    ],
    [
      '4. Interpretación conceptual de biomarcadores bioquímicos',
      'Los biomarcadores séricos traducen alteraciones bioquímicas celulares en patrones medibles: glucemia y HbA1c (glicación no enzimática de la hemoglobina durante ~120 días de vida eritrocitaria), perfil lipídico (LDL/HDL/triglicéridos), lactato (desbalance redox/hipoxia), creatinina y urea (depuración/carga nitrogenada), ALT/AST (integridad hepatocítica) y cuerpos cetónicos (predominio de oxidación lipídica/déficit insulínico). Su lectura siempre debe integrar el conjunto metabólico y nunca aislar un número fuera de contexto.',
    ],
  ],
  table: {
    caption: 'Principales biomarcadores bioquímicos, origen molecular y significado conceptual',
    rows: [
      ['Biomarcador', 'Origen o mecanismo bioquímico', 'Qué refleja conceptualmente'],
      ['Glucosa / HbA1c', 'Glicación no enzimática de N-terminal β-globina', 'Glucemia puntual vs. exposición promedio acumulada (~2–3 meses).'],
      ['ALT / AST', 'Transaminasas intracelulares (PLP/B₆)', 'Fuga por alteración de membrana hepatocítica (o muscular en el caso de AST).'],
      ['Urea / Creatinina', 'Ciclo de la urea vs. fosfocreatina muscular', 'Carga proteica/función hepática y depuración renal (TFG aproximada).'],
      ['Lactato / Cetonas', 'LDH (NADH/NAD⁺) y cetogénesis hepática', 'Glucólisis anaeróbica o movilización lipídica intensa en ayuno/déficit insulínico.'],
    ],
  },
  examples: [
    [
      'Acoplamiento de la vía de las pentosas fosfato con la protección antioxidante eritrocitaria',
      [
        'En el glóbulo rojo no hay mitocondrias, de modo que la única fuente de NADPH es la fase oxidativa de la vía de las pentosas fosfato (enzima marcapasos: G6PD).',
        'Cuando se genera H₂O₂, la glutatión peroxidasa lo reduce usando glutatión reducido: 2 GSH + H₂O₂ → GSSG + 2 H₂O.',
        'La glutatión reductasa recicla GSSG usando NADPH: GSSG + NADPH + H⁺ → 2 GSH + NADP⁺.',
        'En un déficit genético conceptual de G6PD, cae la regeneración de NADPH y GSH; frente a un estrés oxidativo intenso se forman cuerpos de Heinz (hemoglobina precipitada) y aumenta la hemólisis.',
      ],
    ],
    [
      'Balance de fase I (CYP450) y fase II sobre un xenobiótico lipofílico modelo',
      [
        'Supongamos un compuesto lipofílico RH que, por reabsorción tubular pasiva, casi no puede excretarse en la orina.',
        'Fase I (CYP450, dependiente de O₂ y NADPH): RH + O₂ + NADPH + H⁺ → R–OH + H₂O + NADP⁺ (hidroxilación que incrementa polaridad y expone un grupo funcional).',
        'Fase II (conjugación con ácido glucurónico vía UDP-glucuronosiltransferasa): R–OH + UDP-glucuronato → R–O–glucurónido + UDP.',
        'Resultado bioquímico: el conjugado es mucho más hidrosoluble e ionizado a pH urinario, favoreciendo su excreción renal o biliar y acortando su permanencia en el organismo.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: perfil metabólico simulado de ayuno prolongado vs. estrés oxidativo',
    context:
      'En una evaluación integradora se analizan dos escenarios ficticios: Escenario 1 (ayuno voluntario de 36 horas con glucosa normal-baja, insulina muy baja, ácidos grasos libres altos y cuerpos cetónicos moderadamente elevados) y Escenario 2 (deficiencia simulada de G6PD expuesta a un agente prooxidante con caída de GSH/GSSG y aumento de bilirrubina indirecta).',
    analysis:
      'En el Escenario 1 la respuesta es una adaptación fisiológica esperada: la caída de la razón insulina/glucagón enciende LSH, gluconeogénesis y cetogénesis hepática para proteger al cerebro. En el Escenario 2 la falla específica de la vía de las pentosas fosfato impide sostener NADPH y glutatión reducido, ilustrando cómo un defecto enzimático heredado condiciona la sensibilidad a agentes oxidantes.',
    decision:
      'Este cierre muestra por qué la interpretación bioquímica en Farmacia siempre combina rutas metabólicas, regulación hormonal, enzimas de defensa y variabilidad genética. Contenido estrictamente educativo.',
  },
  commonErrors: [
    [
      'Considerar que todas las especies reactivas de oxígeno (ROS) son exclusivamente dañinas',
      'En concentraciones reguladas, moléculas como H₂O₂ actúan como segundos mensajeros redox en proliferación, defensa fagocítica (estallido respiratorio) y respuesta inmune.',
    ],
    [
      'Creer que el colesterol o las lipoproteínas siempre son el único marcador de riesgo metabólico',
      'Los biomarcadores deben interpretarse en conjunto (perfil glucémico, función hepática/renal, estado inflamatorio y contexto fisiológico) sin reduccionismos.',
    ],
    [
      'Confundir la fase I con la desactivación obligatoria de todos los xenobióticos',
      'Aunque suele facilitar la excreción, en ocasiones la fase I (CYP450) bioactiva un profármaco hacia su forma activa o genera un metabolito reactivo que debe conjugarse rápidamente por fase II.',
    ],
  ],
  practice: [
    [
      '¿Qué coenzima reducida provee la vía de las pentosas fosfato y qué dos procesos biosintéticos/protectores dependen críticamente de ella?',
      'NADPH; sostiene tanto la biosíntesis reductora (ácidos grasos, colesterol, nucleótidos) como la regeneración de glutatión reducido (GSH) para defensa antioxidante y la catálisis de CYP450.',
    ],
    [
      '¿Por qué la HbA1c refleja aproximadamente los últimos 2–3 meses de glucemia media?',
      'Porque se forma por glicación no enzimática progresiva e irreversible de la hemoglobina contenida en los eritrocitos, cuya vida media ronda los 120 días.',
    ],
    [
      'En el panel interactivo alimentación–ayuno, compara la fuente principal de energía del cerebro entre «Ayuno temprano (4–12 h)» y «Ayuno prolongado (>24 h)».',
      'En ayuno temprano depende casi exclusivamente de glucosa (~100–120 g/día); en ayuno prolongado se adapta gradualmente a oxidar cuerpos cetónicos (β-hidroxibutirato y acetoacetato), reduciendo la demanda gluconeogénica proteica.',
    ],
  ],
  unitSummary:
    'La homeostasis bioquímica integra defensa antioxidante (SOD/catalasa/GPx–GSH–NADPH), coordinación hormonal interorgánica (hígado, músculo, tejido adiposo y cerebro), biotransformación hepática (fases I y II) y biomarcadores séricos que resumen el estado metabólico global.',
  takeaway:
    'Una ruta bioquímica nunca opera aislada: la insulina/glucagón, el estado redox (NAD⁺/NADH, NADPH/GSH) y la compartimentación deciden en cada minuto hacia dónde fluyen los átomos.',
  feedback:
    'Has completado los 8 capítulos de QF-501 — Bioquímica. Explora el panel de integración metabólica y rinde las cuatro evaluaciones de unidad y el examen final semestral.',
  sources: [SRC_OPENSTAX_BIO, SRC_OPENSTAX_CARB, SRC_NCBI_OXPHOS, SRC_NCBI_UREA, SRC_UCHILE_QF],
};

// ---------------------------------------------------------------------------
// Evaluaciones de unidad (4 × 5 = 20 Q, balanceadas exactamente [5,5,5,5])
// ---------------------------------------------------------------------------

const U1_EVAL: EvalQuestion[] = [
  {
    id: 'qf501-u1-q1',
    domain: 'Cálculo',
    question: 'Para el glutamato (pK_a1 = 2,19; pK_aR = 4,25; pK_a2 = 9,67), ¿cuál es su punto isoeléctrico (pI)?',
    options: ['3,22', '5,37', '5,93', '6,96'],
    correct: 0,
    explanation: 'Al poseer cadena lateral ácida, el pI es el promedio de los dos pK_a más bajos: (2,19 + 4,25) / 2 = 3,22.',
  },
  {
    id: 'qf501-u1-q2',
    domain: 'Conocimiento',
    question: 'La principal fuerza termodinámica impulsora del efecto hidrofóbico en el plegamiento de una proteína soluble en agua es:',
    options: [
      'La formación de puentes disulfuro entre alaninas vecinas.',
      'El aumento de entropía del agua al liberar moléculas ordenadas en torno a grupos apolares.',
      'La repulsión electrostática entre enlaces peptídicos planares.',
      'La hidrólisis parcial del esqueleto primario en cada giro β.',
    ],
    correct: 1,
    explanation: 'Ocultar residuos hidrofóbicos en el núcleo proteico libera agua de solvatación ordenada (↑ ΔS_agua > 0).',
  },
  {
    id: 'qf501-u1-q3',
    domain: 'Cálculo',
    question: 'Si un ADN bicatenario presenta 22 % de adenina (A), su porcentaje total de GC es:',
    options: ['22 %', '44 %', '56 %', '78 %'],
    correct: 2,
    explanation: 'Por Chargaff, %T = %A = 22 % (AT = 44 %). Por tanto, %GC = 100 % − 44 % = 56 %.',
  },
  {
    id: 'qf501-u1-q4',
    domain: 'Conocimiento',
    question: '¿Qué rasgo químico hace al ADN sustancialmente más resistente a la hidrólisis alcalina que el ARN?',
    options: [
      'Presencia de enlaces glucosídicos α(1→4).',
      'Presencia de uracilo unido a ribosa.',
      'Carácter anfipático idéntico al de un fosfolípido.',
      'Ausencia del grupo hidroxilo 2′-OH en la desoxirribosa.',
    ],
    correct: 3,
    explanation: 'El grupo 2′-OH de la ribosa del ARN actúa como nucleófilo intramolecular capaz de escindir el enlace fosfodiéster.',
  },
  {
    id: 'qf501-u1-q5',
    domain: 'Interpretación',
    question: 'Un péptido con pI = 5,8 tiende a presentar mínima solubilidad acuosa y mayor riesgo de agregación cuando el tampón se fija en:',
    options: ['pH = 5,8 (carga neta ≈ 0)', 'pH = 3,5 (carga neta positiva)', 'pH = 8,2 (carga neta negativa)', 'pH = 10,0 (alta repulsión electrostática)'],
    correct: 0,
    explanation: 'En pH = pI se minimiza la repulsión electrostática neta entre moléculas vecinas, favoreciendo la precipitación.',
  },
];

const U2_EVAL: EvalQuestion[] = [
  {
    id: 'qf501-u2-q1',
    domain: 'Cálculo',
    question: 'Con Vmax = 100 µM/min y Km = 8,0 mM, ¿qué velocidad inicial v₀ se obtiene cuando [S] = 32,0 mM?',
    options: ['50,0 µM/min', '80,0 µM/min', '20,0 µM/min', '95,0 µM/min'],
    correct: 1,
    explanation: 'v₀ = (100 × 32) / (8 + 32) = 3200 / 40 = 80,0 µM/min (80 % de Vmax).',
  },
  {
    id: 'qf501-u2-q2',
    domain: 'Interpretación',
    question: 'En la inhibición competitiva reversible (α > 1, α′ = 1), respecto de la enzima control:',
    options: [
      'Disminuyen tanto Vmax,ap como Km,ap en igual proporción.',
      'Vmax,ap disminuye y Km,ap permanece invariable.',
      'Vmax,ap permanece igual y Km,ap aumenta (las rectas de Lineweaver-Burk se cruzan en el eje Y).',
      'Desaparece la dependencia de la velocidad respecto de [S].',
    ],
    correct: 2,
    explanation: 'Un exceso de sustrato desplaza al inhibidor competitivo del sitio activo: Vmax no cambia, pero se requiere mayor [S] (↑ Km,ap).',
  },
  {
    id: 'qf501-u2-q3',
    domain: 'Conocimiento',
    question: '¿Qué parámetro mide intrínsecamente la cantidad de moléculas de sustrato convertidas por sitio activo por unidad de tiempo a saturación?',
    options: ['Km', 'α′', 'pI', 'k_cat (número de recambio)'],
    correct: 3,
    explanation: 'k_cat = Vmax / [E]_T es independiente de la concentración de enzima e indica la velocidad catalítica por sitio activo.',
  },
  {
    id: 'qf501-u2-q4',
    domain: 'Cálculo',
    question: 'Una reacción con ΔG°′ = +14,2 kJ/mol acoplada a la hidrólisis estándar de ATP (−30,5 kJ/mol) presenta un ΔG°′ global de:',
    options: ['−16,3 kJ/mol (favorable)', '+44,7 kJ/mol (no favorable)', '0,0 kJ/mol (equilibrio exacto)', '−44,7 kJ/mol'],
    correct: 0,
    explanation: 'Por aditividad de funciones de estado: ΔG°′_global = +14,2 − 30,5 = −16,3 kJ/mol.',
  },
  {
    id: 'qf501-u2-q5',
    domain: 'Caso aplicado',
    question: 'En un ensayo cinético, un inhibidor cambia Vmax de 100 a 50 µM/min y mantiene Km en 8,0 mM. El patrón corresponde a:',
    options: [
      'Inhibición competitiva.',
      'Inhibición no competitiva pura (α = α′ = 2).',
      'Activación alostérica cooperativa.',
      'Inhibición acompetitiva pura.',
    ],
    correct: 1,
    explanation: 'Si Km no varía y Vmax se reduce a la mitad, α y α′ son iguales (= 2): patrón no competitivo puro.',
  },
];

const U3_EVAL: EvalQuestion[] = [
  {
    id: 'qf501-u3-q1',
    domain: 'Conocimiento',
    question: '¿Cuál es el principal activador alostérico de la fosfofructoquinasa-1 (PFK-1) hepática en estado alimentado?',
    options: ['Citrato elevado', 'Acetil-CoA mitocondrial', 'Fructosa-2,6-bisfosfato (F2,6BP)', 'Alanina plasmática'],
    correct: 2,
    explanation: 'F2,6BP (elevada por insulina) activa potentemente la PFK-1 e inhibe la FBPasa-1, favoreciendo la glucólisis.',
  },
  {
    id: 'qf501-u3-q2',
    domain: 'Cálculo',
    question: 'Según la estequiometría moderna (2,5 ATP/NADH; 1,5 ATP/FADH₂), la oxidación aeróbica de 1 mol de glucosa vía lanzadera malato-aspartato rinde aproximadamente:',
    options: ['2 ATP', '18 ATP', '30 ATP', '32 ATP'],
    correct: 3,
    explanation: '4 ATP/GTP directos + 10 NADH (25 ATP) + 2 FADH₂ (3 ATP) = 32 ATP netos.',
  },
  {
    id: 'qf501-u3-q3',
    domain: 'Cálculo',
    question: '¿Cuántos ATP netos genera la β-oxidación completa de 1 mol de palmitato (C₁₆:₀)?',
    options: ['106 ATP netos', '32 ATP netos', '129 ATP netos', '64 ATP netos'],
    correct: 0,
    explanation: '7 ciclos (28 ATP) + 8 acetil-CoA en CAC (80 ATP) − 2 equivalentes ATP de activación = 106 ATP netos.',
  },
  {
    id: 'qf501-u3-q4',
    domain: 'Interpretación',
    question: '¿Por qué el malonil-CoA impide que se activen simultáneamente síntesis y β-oxidación de ácidos grasos?',
    options: [
      'Destruye la enzima ATP sintasa.',
      'Inhibe alostéricamente a CPT-I bloqueando la entrada de acil-CoA a la mitocondria.',
      'Impide el ingreso de glucosa por GLUT2.',
      'Convierte lactato directamente en cuerpos cetónicos.',
    ],
    correct: 1,
    explanation: 'En estado alimentado el malonil-CoA sintetizado por ACC frena la lanzadera CPT-I evitando un ciclo fútil.',
  },
  {
    id: 'qf501-u3-q5',
    domain: 'Caso aplicado',
    question: 'En mitocondrias aisladas expuestas a un agente desacoplante quimiosmótico (tipo UCP1), se espera observar:',
    options: [
      'Cese total del consumo de oxígeno y alta síntesis de ATP.',
      'Bloqueo irreversible del ciclo del ácido cítrico con caída del calor.',
      'Aumento del consumo de O₂ y generación de calor con marcada caída en la síntesis de ATP.',
      'Incremento de la fuerza protón-motriz sin paso de protones.',
    ],
    correct: 2,
    explanation: 'Al permitir el retorno de H⁺ fuera de la ATP sintasa, cae la síntesis de ATP mientras la CTE acelera oxidando sustratos y liberando calor.',
  },
];

const U4_EVAL: EvalQuestion[] = [
  {
    id: 'qf501-u4-q1',
    domain: 'Conocimiento',
    question: '¿Cuál es el activador alostérico obligatorio de la carbamoil fosfato sintetasa I (CPS-I), enzima limitante del ciclo de la urea?',
    options: ['Malonil-CoA', 'Fructosa-2,6-bisfosfato', 'Glutatión oxidado', 'N-acetilglutamato (NAG)'],
    correct: 3,
    explanation: 'CPS-I es prácticamente inactiva sin NAG, cuya síntesis refleja la carga nitrogenada del hepatocito.',
  },
  {
    id: 'qf501-u4-q2',
    domain: 'Cálculo',
    question: '¿Cuántos enlaces fosfato de alta energía (equivalentes de ATP) se consumen para sintetizar 1 mol de urea?',
    options: ['4 equivalentes ATP', '1 equivalente ATP', '2 equivalentes ATP', '6 equivalentes ATP'],
    correct: 0,
    explanation: 'CPS-I gasta 2 ATP (→ 2 ADP) y ASS gasta 1 ATP (→ AMP + PP_i, equivalente a 2 enlaces): total 4 ATP-eq.',
  },
  {
    id: 'qf501-u4-q3',
    domain: 'Conocimiento',
    question: 'En humanos, el producto final poco soluble del catabolismo de las purinas (AMP, GMP) es:',
    options: ['Urea', 'Ácido úrico', 'Acetona', 'Alanina'],
    correct: 1,
    explanation: 'La xantina oxidasa convierte las purinas en ácido úrico, cuyo exceso predispone a hiperuricemia.',
  },
  {
    id: 'qf501-u4-q4',
    domain: 'Interpretación',
    question: 'En el eritrocito maduro, la regeneración de glutatión reducido (GSH) para neutralizar H₂O₂ depende de NADPH producido por:',
    options: [
      'La cadena respiratoria mitocondrial.',
      'El ciclo de la urea.',
      'La glucosa-6-fosfato deshidrogenasa (G6PD) de la vía de las pentosas fosfato.',
      'La β-oxidación peroxisomal exclusivamente.',
    ],
    correct: 2,
    explanation: 'Al carecer de mitocondrias, el eritrocito depende de la fase oxidativa de las pentosas fosfato (G6PD) para sostener el NADPH.',
  },
  {
    id: 'qf501-u4-q5',
    domain: 'Caso aplicado',
    question: 'Durante el ayuno prolongado (>24 h), el perfil metabólico coordinado se caracteriza por:',
    options: [
      'Alta relación insulina/glucagón, glucogénesis hepática y lipogénesis.',
      'Cese completo de la lipólisis en tejido adiposo.',
      'Eliminación total de la gluconeogénesis hepática.',
      'Baja relación insulina/glucagón, intensa lipólisis, gluconeogénesis y adaptación cerebral a cuerpos cetónicos.',
    ],
    correct: 3,
    explanation: 'La caída de insulina y el alza de glucagón movilizan lípidos y cetonas para sostener al cerebro y ahorrar proteína muscular.',
  },
];

// ---------------------------------------------------------------------------
// Examen final semestral (12 Q, balanceadas exactamente [3,3,3,3])
// ---------------------------------------------------------------------------

export const QF501_FINAL_EXAM: EvalQuestion[] = [
  {
    id: 'qf501-final-q1',
    domain: 'Cálculo',
    question: '¿Cuál es el punto isoeléctrico (pI) de la lisina (pK_a1 = 2,18; pK_a2 = 8,95; pK_aR = 10,53)?',
    options: ['9,74', '5,57', '7,22', '6,34'],
    correct: 0,
    explanation: 'Por ser aminoácido básico, se promedian los dos pK_a más altos: (8,95 + 10,53) / 2 = 9,74.',
  },
  {
    id: 'qf501-final-q2',
    domain: 'Conocimiento',
    question: 'Respecto de la estructura de los polisacáridos, el ser humano digiere el almidón pero no la celulosa debido a que:',
    options: [
      'La celulosa contiene solo aminoácidos hidrofóbicos.',
      'Las amilasas humanas hidrolizan enlaces α(1→4) pero no los enlaces β(1→4) de la celulosa.',
      'El almidón está formado por ribosa y fosfato.',
      'La celulosa carece de carbonos quirales.',
    ],
    correct: 1,
    explanation: 'La estereoquímica del enlace O-glucosídico (α vs. β) cambia drásticamente la conformación y el reconocimiento enzimático.',
  },
  {
    id: 'qf501-final-q3',
    domain: 'Interpretación',
    question: 'Un aumento en la proporción de ácidos grasos insaturados cis en una bicapa fosfolipídica tiende a:',
    options: [
      'Aumentar el empaquetamiento cristalino y volver rígida la membrana.',
      'Eliminar el carácter anfipático de los fosfolípidos.',
      'Dificultar el empaquetamiento compacto y aumentar la fluidez de la membrana.',
      'Sustituir los enlaces éster por enlaces peptídicos.',
    ],
    correct: 2,
    explanation: 'Los quiebres geométricos de los dobles enlaces cis reducen las interacciones de van der Waals y disminuyen T_m.',
  },
  {
    id: 'qf501-final-q4',
    domain: 'Conocimiento',
    question: '¿Qué efecto ejerce una enzima sobre la constante de equilibrio (K_eq) y la energía libre global (ΔG) de la reacción que cataliza?',
    options: [
      'Incrementa K_eq diez veces y vuelve más negativo a ΔG.',
      'Invierte siempre el signo de ΔG.',
      'Solo reduce la entropía de los productos.',
      'No modifica ni K_eq ni ΔG; únicamente disminuye la energía de activación ΔG‡.',
    ],
    correct: 3,
    explanation: 'Las enzimas alteran la cinética (velocidad), nunca la termodinámica del equilibrio.',
  },
  {
    id: 'qf501-final-q5',
    domain: 'Cálculo',
    question: 'En una enzima con Vmax = 100 µM/min y Km = 8,0 mM, un inhibidor mixto con α = 3,0 y α′ = 2,0 genera:',
    options: [
      'Vmax,ap = 50,0 µM/min y Km,ap = 12,0 mM.',
      'Vmax,ap = 100,0 µM/min y Km,ap = 24,0 mM.',
      'Vmax,ap = 50,0 µM/min y Km,ap = 8,0 mM.',
      'Vmax,ap = 33,3 µM/min y Km,ap = 4,0 mM.',
    ],
    correct: 0,
    explanation: 'Vmax,ap = Vmax/α′ = 100/2 = 50 µM/min; Km,ap = Km·(α/α′) = 8·(3/2) = 12,0 mM.',
  },
  {
    id: 'qf501-final-q6',
    domain: 'Conocimiento',
    question: 'La vitamina B₆ (piridoxina) es precursora de la coenzima PLP, indispensable en:',
    options: [
      'La síntesis directa de ATP en el Complejo V.',
      'Las reacciones de transaminación catalizadas por ALT y AST.',
      'El transporte de O₂ unido al grupo hemo.',
      'La hidrólisis del enlace fosfodiéster del ADN.',
    ],
    correct: 1,
    explanation: 'El piridoxal fosfato forma bases de Schiff transitorias esenciales en aminotransferasas.',
  },
  {
    id: 'qf501-final-q7',
    domain: 'Conocimiento',
    question: '¿Por qué el glucógeno muscular no puede exportar glucosa libre hacia el plasma sanguíneo durante el ayuno?',
    options: [
      'Porque carece de la enzima glucógeno fosforilasa.',
      'Porque los miocitos no contienen ATP.',
      'Porque carece de glucosa-6-fosfatasa.',
      'Porque toda su glucosa se convierte en urea.',
    ],
    correct: 2,
    explanation: 'Solo hígado (y corteza renal) expresan glucosa-6-fosfatasa para desfosforilar G6P y exportar glucosa libre.',
  },
  {
    id: 'qf501-final-q8',
    domain: 'Cálculo',
    question: 'Usando los equivalentes modernos (2,5 ATP/NADH; 1,5 ATP/FADH₂), la lanzadera glicerol-3-fosfato en glucosa aeróbica entrega aproximadamente:',
    options: ['2 ATP', '38 ATP', '106 ATP', '30 ATP'],
    correct: 3,
    explanation: 'Los 2 NADH citosólicos pasan sus electrones a FAD mitocondrial (3 ATP en vez de 5), resultando en 30 ATP netos.',
  },
  {
    id: 'qf501-final-q9',
    domain: 'Interpretación',
    question: '¿Qué destino siguen los átomos de carbono de la acetil-CoA cuando ingresa al ciclo del ácido cítrico en mamíferos?',
    options: [
      'Se oxidan a CO₂ sin producir una ganancia neta de glucosa.',
      'Se convierten directamente en glucógeno mediante la enzima PFK-1.',
      'Se transforman en urea dentro de los lisosomas.',
      'Se almacenan como fosfato inorgánico en el citoplasma.',
    ],
    correct: 0,
    explanation: 'Cada vuelta del ciclo libera 2 CO₂ por cada 2 carbonos ingresados como acetil-CoA, impidiendo la síntesis neta de glucosa desde ácidos grasos pares.',
  },
  {
    id: 'qf501-final-q10',
    domain: 'Interpretación',
    question: '¿Qué par enzimático y molécula intermedia conecta directamente el ciclo de la urea con el ciclo del ácido cítrico?',
    options: [
      'Hexoquinasa y glucosa-6-fosfato.',
      'Argininosuccinato liasa liberando fumarato (que luego se convierte en oxalacetato/aspartato).',
      'Lipasa sensible a hormonas liberando glicerol.',
      'Catalasa liberando peróxido de hidrógeno.',
    ],
    correct: 1,
    explanation: 'El fumarato generado en el ciclo de la urea reingresa al CAC formando el llamado biciclo de Krebs.',
  },
  {
    id: 'qf501-final-q11',
    domain: 'Caso aplicado',
    question: 'En un perfil sérico ficticio con elevación marcada de ALT/AST y bilirrubina normal, la interpretación bioquímica más coherente es:',
    options: [
      'Mayor velocidad de transaminación funcional dentro del plasma.',
      'Ausencia completa de enzimas hepáticas.',
      'Liberación de enzimas intracelulares por alteración de la integridad de la membrana hepatocítica.',
      'Exceso exclusivo de síntesis de purinas.',
    ],
    correct: 2,
    explanation: 'ALT y AST son enzimas intracelulares; su alza en sangre refleja fuga celular, especialmente del parénquima hepático (ALT).',
  },
  {
    id: 'qf501-final-q12',
    domain: 'Caso aplicado',
    question: '¿Por qué un déficit severo de G6PD aumenta la vulnerabilidad del eritrocito frente a compuestos prooxidantes?',
    options: [
      'Porque impide la síntesis de urea en el glóbulo rojo.',
      'Porque bloquea el transporte de O₂ por los ribosomas.',
      'Porque duplica el pI de la hemoglobina fetal.',
      'Porque reduce el suministro de NADPH necesario para reciclar glutatión reducido (GSH) y neutralizar ROS.',
    ],
    correct: 3,
    explanation: 'Sin NADPH suficiente, la glutatión reductasa no regenera GSH y se acumula peróxido que daña la hemoglobina y la membrana eritrocitaria.',
  },
];

// ---------------------------------------------------------------------------
// Exportación principal de unidades y lecciones QF-501
// ---------------------------------------------------------------------------

export const QF501_UNITS: UniversityUnit[] = [
  {
    unitNumber: 1,
    weeks: 'Semanas 1–4',
    title: 'Biomoléculas y estructura molecular',
    summary:
      'Agua e interacciones no covalentes, ionización y pI de aminoácidos, estructura y plegamiento proteico, carbohidratos, lípidos de membrana y ácidos nucleicos.',
    chapters: [
      {
        title: 'Agua, aminoácidos, punto isoeléctrico y estructura proteica',
        lesson: U1_C1,
      },
      {
        title: 'Carbohidratos, lípidos de membrana, nucleótidos y ácidos nucleicos',
        lesson: U1_C2,
      },
    ],
    evaluation: U1_EVAL,
  },
  {
    unitNumber: 2,
    weeks: 'Semanas 5–8',
    title: 'Enzimas y bioenergética',
    summary:
      'Catálisis enzimática y estado de transición, cinética de Michaelis-Menten, inhibición reversible (α, α′), alosterismo, bioenergética del ATP y coenzimas vitamínicas.',
    chapters: [
      {
        title: 'Catálisis enzimática, sitio activo y cinética de Michaelis-Menten',
        lesson: U2_C1,
      },
      {
        title: 'Inhibición enzimática, alosterismo, ATP y coenzimas vitamínicas',
        lesson: U2_C2,
      },
    ],
    evaluation: U2_EVAL,
  },
  {
    unitNumber: 3,
    weeks: 'Semanas 9–12',
    title: 'Metabolismo de carbohidratos y lípidos',
    summary:
      'Glucólisis, destinos del piruvato, ciclo del ácido cítrico, cadena respiratoria y fosforilación oxidativa, gluconeogénesis, glucógeno, β-oxidación, lipogénesis y cetogénesis.',
    chapters: [
      {
        title: 'Glucólisis, piruvato, ciclo del ácido cítrico, gluconeogénesis y glucógeno',
        lesson: U3_C1,
      },
      {
        title: 'Cadena respiratoria, balance ATP, β-oxidación, lipogénesis y cetogénesis',
        lesson: U3_C2,
      },
    ],
    evaluation: U3_EVAL,
  },
  {
    unitNumber: 4,
    weeks: 'Semanas 13–16',
    title: 'Metabolismo de aminoácidos e integración bioquímica',
    summary:
      'Transaminación, balance nitrogenado, ciclo de la urea, nucleótidos, estrés oxidativo/antioxidantes, regulación hormonal interorgánica, CYP450/fármacos y biomarcadores.',
    chapters: [
      {
        title: 'Metabolismo de aminoácidos, ciclo de la urea y nucleótidos',
        lesson: U4_C1,
      },
      {
        title: 'Estrés oxidativo, integración hormonal, enzimas-fármacos y biomarcadores',
        lesson: U4_C2,
      },
    ],
    evaluation: U4_EVAL,
  },
];

export const QF501_ALL_LESSONS: Lesson[] = QF501_UNITS.flatMap(u => u.chapters.map(c => c.lesson));
