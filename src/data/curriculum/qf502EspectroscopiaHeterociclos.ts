import type { Lesson } from './lessons';
import type { EvalQuestion } from './unitSemesterAssessments';
import type { UniversityUnit } from './quimicaFarmaciaTrack';

const SRC_IUPAC_GOLD = [
  'IUPAC Compendium of Chemical Terminology (Gold Book)',
  'https://goldbook.iupac.org/',
] as [string, string];

const SRC_NIST_WEBBOOK = [
  'NIST Chemistry WebBook (SRD 69) — IR, MS & UV-Vis Reference Data',
  'https://webbook.nist.gov/chemistry/',
] as [string, string];

const SRC_LIBRE_ORG = [
  'Chemistry LibreTexts — Organic Chemistry (Heterocycles & Spectroscopy)',
  'https://chem.libretexts.org/Bookshelves/Organic_Chemistry',
] as [string, string];

const SRC_LIBRE_ANAL = [
  'Chemistry LibreTexts — Analytical Chemistry (Beer-Lambert & Spectroscopy)',
  'https://chem.libretexts.org/Bookshelves/Analytical_Chemistry',
] as [string, string];

const SRC_OPENSTAX_CHEM = [
  'OpenStax — Chemistry 2e (Rice University, CC BY 4.0)',
  'https://openstax.org/books/chemistry-2e/pages/preface',
] as [string, string];

const SRC_UCHILE_QF = [
  'Universidad de Chile — Carrera de Química y Farmacia (referencia curricular)',
  'https://quimica.uchile.cl/carreras/4977/quimica-y-farmacia',
] as [string, string];

// ---------------------------------------------------------------------------
// UNIDAD 1 — Semanas 1–4: Fundamentos de heterociclos y aromaticidad
// ---------------------------------------------------------------------------

const U1_C1: Lesson = {
  spectroVisual: 'heterocycle_aromaticity',
  goal:
    'Aplicar las reglas básicas de nomenclatura de Hantzsch-Widman, analizar la hibridación y ubicación de pares solitarios (orbital p vs. sp²) en heterociclos, y evaluar criterios de aromaticidad según la regla de Hückel.',
  opening:
    'Más del 70 % de los fármacos orgánicos modernos contienen al menos un anillo heterocíclico. Retomando el concepto de aromaticidad de QF-401, en este capítulo explicamos cómo sustituir un átomo de carbono del anillo por nitrógeno, oxígeno o azufre altera drásticamente la distribución electrónica, la polaridad y el comportamiento ácido-base sin perder necesariamente el sexteto aromático. El enfoque es estrictamente estructural y analítico (sin protocolos de síntesis).',
  sections: [
    [
      '1. Definición IUPAC y nomenclatura sistemática de Hantzsch-Widman',
      'Según el *Gold Book* de la IUPAC, un compuesto heterocíclico es un sistema cíclico cuyos átomos de anillo pertenecen al menos a dos elementos distintos (generalmente C junto con N, O o S). Aunque muchos heterociclos conservan nombres triviales históricos aprobados (piridina, pirrol, furano, tiofeno, imidazol, indol, quinolina), la nomenclatura sistemática de Hantzsch-Widman combina: (a) prefijo del heteroátomo (*aza-* para N, *oxa-* para O, *tia-* para S, con prioridad O > S > N para numerar desde la posición 1); (b) raíz del tamaño del anillo (*-ir-* 3, *-et-* 4, *-ol-* 5, *-in-* 6); y (c) sufijo según saturación y presencia de nitrógeno.',
      'Por ejemplo, la piridina es *azina* (6 miembros, insaturado con N), el oxazol es 1,3-oxazol y la piperidina es el análogo saturado de 6 miembros con N. En anillos con dos o más heteroátomos la numeración busca siempre asignar los localizadores más bajos posibles respetando el orden de prioridad O > S > N.',
    ],
    [
      '2. Criterios de aromaticidad y regla de Hückel (4n + 2)',
      'Para que un heterociclo monocíclico sea aromático debe cumplir cuatro requisitos simultáneos: (1) ser cíclico; (2) poseer una geometría esencialmente planar; (3) contar con conjugación continua (cada átomo del anillo debe aportar un orbital p perpendicular al plano); y (4) alojar **4n + 2 electrones π** deslocalizados (n = 0, 1, 2… → 2, 6, 10 e⁻ π).',
      'A diferencia del benceno (C₆H₆), la presencia de heteroátomos introduce una diferencia clave: un mismo átomo (como N, O o S) puede tener pares electrónicos solitarios ubicados en un orbital **p** (paralelo al sistema π, por lo que *sí* cuentan para completar 4n + 2) o en un orbital **sp²** (en el plano del anillo, perpendicular al sistema π, por lo que *no* cuentan en la regla de Hückel y quedan disponibles como bases de Lewis o aceptores de puente de hidrógeno).',
    ],
    [
      '3. Heterociclos π-deficientes frente a π-excedentes',
      'En la **piridina** (C₅H₅N, 6 átomos), el nitrógeno con hibridación sp² aporta **1 electrón** al sistema π mediante su orbital p (como un carbono sp² del benceno) y aloja su par solitario en un orbital sp² externo. Como el N es más electronegativo que el C, retira densidad electrónica por efecto inductivo y mesomérico: el anillo resulta **π-deficiente** (posiciones C2, C4 y C6 parcialmente positivas).',
      'En contraste, en el **pirrol** (C₄H₅N), **furano** (C₄H₄O) y **tiofeno** (C₄H₄S) —anillos de 5 miembros con solo 2 dobles enlaces formales (4 e⁻ π)—, el heteroátomo debe aportar **un par solitario completo (2 e⁻) desde un orbital p** para alcanzar el sexteto aromático (4 + 2 = 6 e⁻ π). Al repartirse 6 electrones π entre 5 átomos, la densidad electrónica media supera a la del benceno (1,2 e⁻/átomo frente a 1,0): son heterociclos **π-excedentes**.',
    ],
  ],
  table: {
    caption: 'Conteo de electrones π y orientación del par solitario en heterociclos aromáticos fundamentales',
    rows: [
      ['Heterociclo (fórmula)', 'Aporte del heteroátomo al sistema π', 'Ubicación de pares no enlazantes'],
      ['Piridina (C₅H₅N, 6 miembros)', '1 e⁻ (orbital p del N sp²)', '1 par en orbital sp² (en el plano, básico).'],
      ['Pirrol (C₄H₅N, 5 miembros)', '2 e⁻ (par solitario en orbital p)', 'Ningún par libre fuera del sexteto π (no básico).'],
      ['Furano (C₄H₄O, 5 miembros)', '2 e⁻ (1 par en orbital p)', '1 par libre en orbital sp² (plano del anillo).'],
      ['Tiofeno (C₄H₄S, 5 miembros)', '2 e⁻ (1 par en orbital p)', '1 par libre en orbital sp² (menor electronegatividad → más aromático).'],
      ['Imidazol (C₃H₄N₂, 5 miembros)', 'N1: 2 e⁻ (p) · N3: 1 e⁻ (p)', 'N3 conserva 1 par libre en orbital sp² (básico y nucleofílico).'],
    ],
  },
  examples: [
    [
      'Determinación paso a paso de aromaticidad y basicidad en el imidazol (C₃H₄N₂)',
      [
        'Paso 1: identificar los dos átomos de nitrógeno. N1 está unido a H (tipo «pirrólico», tres enlaces σ) y N3 forma un doble enlace C=N (tipo «piridínico»).',
        'Paso 2: contar electrones π. Hay dos dobles enlaces formales (C4=C5 y C2=N3) = 4 e⁻ π. Para llegar al sexteto de Hückel (6 e⁻ π, n = 1), el par solitario de N1 ocupa un orbital p y aporta 2 e⁻ π.',
        'Paso 3: ubicar el par de N3. Como N3 ya participa en el doble enlace C=N con su orbital p, su par solitario queda en un orbital **sp²** perpendicular al sistema π.',
        'Conclusión: el imidazol es **aromático (6 e⁻ π)** y **básico/nucleofílico específicamente en N3**, nunca en N1.',
      ],
    ],
    [
      'Conteo de índice de deficiencia de hidrógeno (IDH) en heterociclos nitrogenados',
      [
        'Fórmula general: IDH = (2C + 2 + N − H − X) / 2, donde X = halógenos (F, Cl, Br, I) y el oxígeno/azufre no modifican el conteo.',
        'Piridina (C₅H₅N): IDH = (2×5 + 2 + 1 − 5) / 2 = 8 / 2 = **4** (1 anillo + 3 dobles enlaces formales).',
        'Pirrol (C₄H₅N): IDH = (2×4 + 2 + 1 − 5) / 2 = 6 / 2 = **3** (1 anillo + 2 dobles enlaces formales).',
        'Indol (C₈H₇N): IDH = (2×8 + 2 + 1 − 7) / 2 = 12 / 2 = **6** (2 anillos + 4 dobles enlaces formales).',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: comparación de anillos aromáticos bioisostéricos (benceno vs. tiofeno vs. piridina)',
    context:
      'En una revisión académica de química medicinal se evalúan tres fragmentos aromáticos hipotéticos: un anillo fenilo (benceno), un anillo tiofeno y un anillo piridina como posibles sustitutos estructurales en una molécula modelo.',
    analysis:
      'El tiofeno conserva un carácter aromático elevado y baja basicidad, comportándose como un bioisóstero clásico del fenilo con ligera variación de polaridad y metabolismo oxidativo. La piridina, en cambio, introduce un par solitario sp² capaz de actuar como aceptor de puente de hidrógeno y protonarse a pH ácido, alterando drásticamente la solubilidad acuosa y la capacidad de unión a sitios activos polares.',
    decision:
      'La elección conceptual de un heterociclo nunca se basa solo en su tamaño de anillo, sino en su perfil π-deficiente/π-excedente y en la geometría de sus pares solitarios. Ejemplo meramente académico.',
  },
  commonErrors: [
    [
      'Sumar ambos pares solitarios del oxígeno del furano al conteo de Hückel',
      'Si sumaras los 2 pares (4 e⁻) más los 2 dobles enlaces (4 e⁻) obtendrías 8 e⁻ π (antiaromático). Solo **un** par ocupa el orbital p paralelo; el segundo permanece ortogonal en sp².',
    ],
    [
      'Creer que todos los nitrógenos aromáticos se comportan como bases similares a la piridina',
      'El nitrógeno «pirrólico» (par en orbital p) no tiene electrones disponibles sin destruir la aromaticidad; solo el nitrógeno «piridínico» (par en sp²) es significativamente básico en agua.',
    ],
    [
      'Aplicar el índice IDH sumando el oxígeno o restando el azufre',
      'Por su divalencia estándar, O y S no alteran la relación máxima de hidrógenos de un alcano y se omiten en la fórmula IDH = (2C + 2 + N − H − X)/2.',
    ],
  ],
  practice: [
    [
      'Calcula el IDH de la quinolina (C₉H₇N) y explica su origen estructural.',
      'IDH = (18 + 2 + 1 − 7) / 2 = 14 / 2 = 7 (2 anillos fusionados + 5 dobles enlaces formales, sistema aromático de 10 e⁻ π).',
    ],
    [
      '¿Por qué el oxazol (anillo de 5 miembros con O en 1 y N en 3) es básico en el N y no en el O?',
      'El N3 es tipo piridínico con su par solitario en orbital sp² fuera del sexteto π, mucho menos electronegativo que el O, por lo que acepta un protón sin perder la aromaticidad.',
    ],
    [
      'Utiliza el comparador interactivo para verificar qué dos heterociclos poseen 10 electrones π (n = 2 en la regla de Hückel).',
      'Indol (C₈H₇N, fusión 6+5) y quinolina (C₉H₇N, fusión 6+6).',
    ],
  ],
  unitSummary:
    'La aromaticidad heterocíclica se rige por la regla de Hückel (4n+2 e⁻ π) y por la distinción geométrica entre pares en orbitales p (parte del sexteto π) y pares en sp² (libres y básicos). Esta arquitectura divide los heterociclos en π-deficientes (piridina) y π-excedentes (pirrol, furano, tiofeno).',
  takeaway:
    'Ante cualquier heteroátomo en un anillo aromático, haz una sola pregunta primero: ¿su par solitario está en un orbital p (aromático) o en un orbital sp² (disponible)?',
  feedback:
    'Revisa cada ficha del comparador de aromaticidad antes de avanzar al Capítulo 2, donde cuantificamos la protonación según pH y pK_aH.',
  sources: [SRC_IUPAC_GOLD, SRC_LIBRE_ORG, SRC_UCHILE_QF],
};

const U1_C2: Lesson = {
  spectroVisual: 'heterocycle_protonation',
  goal:
    'Comparar la reactividad electrónica, aromaticidad relativa y basicidad de piridina, pirrol, furano, tiofeno e imidazol, y calcular el porcentaje protonado/neutro en función del pH y pK_aH mediante Henderson-Hasselbalch.',
  opening:
    'Sabiendo dónde reside el par solitario de cada heteroátomo, ahora damos un paso cuantitativo clave para Química y Farmacia: predecir qué fracción de un heterociclo estará protonada (catiónica, más hidrosoluble) o neutra (más permeable a membranas) en el estómago (pH ~2), el plasma (pH 7,4) o un tampón analítico.',
  sections: [
    [
      '1. Escala comparativa de basicidad: por qué difieren tanto los valores de pK_aH',
      'La basicidad de un heterociclo nitrogenado en agua se expresa con el **pK_aH** de su ácido conjugado (BH⁺ ⇌ B + H⁺): cuanto **mayor** es el pK_aH, más fuerte es la base. Compare la serie clásica: piperidina (amina secundaria sp³, pK_aH ≈ 11,2) > imidazol (N3 sp² con catión resonante simétrico, pK_aH ≈ 6,99) > piridina (N sp², mayor carácter s = 33 %, pK_aH ≈ 5,23) ≫ pirrol (par deslocalizado en p, pK_aH ≈ −3,8).',
      '¿Por qué la piridina es menos básica que una amina alifática como la piperidina? Porque su par libre ocupa un orbital **sp²** (33 % carácter s) retenido más cerca del núcleo que en un orbital **sp³** (25 % carácter s). ¿Por qué el imidazol es casi 60 veces más básico que la piridina? Porque al protonarse en N3, el catión imidazolio reparte la carga positiva de forma exactamente equivalente entre **dos nitrógenos** por resonancia (y además está presente en la cadena lateral de la histidina, actuando como tampón biológico).',
    ],
    [
      '2. Aromaticidad relativa y tendencia de reactividad en pirrol, furano y tiofeno',
      'En los heterociclos de 5 miembros, el grado de estabilización aromática sigue el orden **benceno > tiofeno > pirrol > furano**. El oxígeno del furano es tan electronegativo que retiene con fuerza sus electrones, reduciendo la deslocalización cíclica (por lo que el furano incluso participa en reacciones tipo dieno Diels-Alder). El azufre del tiofeno posee menor electronegatividad y mayor polarizabilidad, ofreciendo el mejor solapamiento electrónico relativo del trío.',
      'En sustitución electrofílica aromática (enfoque conceptual), los anillos π-excedentes reaccionan mucho más rápido que el benceno (preferentemente en C2, pues el intermedio carbocatiónico tiene más estructuras resonantes). Por el contrario, la piridina es π-deficiente y sumamente poco reactiva frente a electrófilos (y si ocurriese en medio ácido, la protonación la desactivaría aún más), pero resulta susceptible a sustitución nucleofílica aromática en C2 y C4.',
    ],
    [
      '3. Ecuación de Henderson-Hasselbalch para bases heterocíclicas',
      'Para un equilibrio monoprótico ideal en solución acuosa diluida a 25 °C (BH⁺ ⇌ B + H⁺): **pH = pK_aH + log₁₀([B] / [BH⁺])**. Despejando la fracción neutra [B] y protonada [BH⁺]: %B = 100 · 10^(pH−pK_aH) / [1 + 10^(pH−pK_aH)] y %BH⁺ = 100 − %B.',
      'Condiciones y límites explícitos: este modelo asume fuerza iónica baja, ausencia de múltiples sitios ionizables acoplados, ausencia de tautomería dependiente de solvente y temperatura cercana a 25 °C. En solventes orgánicos o mezclas agua/etanol los pK_aH aparentes se desplazan significativamente.',
    ],
  ],
  table: {
    caption: 'Comparación de aromaticidad relativa, basicidad (pK_aH) y carácter electrónico',
    rows: [
      ['Heterociclo', 'pK_aH aproximado (agua, 25 °C)', 'Estado predominante a pH 7,4 y rasgo clave'],
      ['Piridina (6 miembros)', '5,23', '> 99 % neutra (B); base débil aromática π-deficiente.'],
      ['Imidazol (5 miembros, 2 N)', '6,99', '~72 % neutra / ~28 % BH⁺; estabilizado por resonancia simétrica.'],
      ['Pirrol (5 miembros, N)', '−3,8', 'Prácticamente 100 % neutro; protonar destruye aromaticidad.'],
      ['Furano (5 miembros, O)', 'No básico en agua', 'Menor aromaticidad del trío; carácter parcialmente diénico.'],
      ['Tiofeno (5 miembros, S)', 'No básico en agua', 'Mayor aromaticidad del trío; bioisóstero frecuente del fenilo.'],
    ],
  },
  examples: [
    [
      'Porcentaje protonado de piridina (pK_aH = 5,23) a pH 2,0 y pH 7,4',
      [
        'A pH 2,0 (ambiente gástrico simulado): pH − pK_aH = 2,0 − 5,23 = −3,23 → [B]/[BH⁺] = 10^(−3,23) = 0,000589.',
        '%B = (0,000589 / 1,000589) × 100 % = 0,06 % neutra → **99,94 % protonada (BH⁺)** (muy hidrosoluble).',
        'A pH 7,4 (plasma simulado): pH − pK_aH = 7,4 − 5,23 = +2,17 → [B]/[BH⁺] = 10^(+2,17) = 147,9.',
        '%B = (147,9 / 148,9) × 100 % = **99,3 % neutra (B)** y **0,7 % protonada (BH⁺)**.',
      ],
    ],
    [
      'Especiación del imidazol (pK_aH = 6,99) a pH fisiológico (7,4) y en su pK_aH',
      [
        'A pH = 6,99 (= pK_aH): pH − pK_aH = 0 → [B]/[BH⁺] = 1,00 → **50,0 % neutra y 50,0 % protonada** (máxima capacidad amortiguadora).',
        'A pH = 7,4: pH − pK_aH = +0,41 → [B]/[BH⁺] = 10^(0,41) = 2,57.',
        '%B = (2,57 / 3,57) × 100 % = **72,0 % neutra** y **28,0 % protonada**. Esta coexistencia equilibrada explica el rol insustituible del anillo imidazol de la histidina en catálisis enzimática ácido-base.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: partición pH-dependiente conceptual de un heterociclo tipo piridina vs. imidazol',
    context:
      'En una práctica de preformulación teórica se evalúa la fracción neutra (más apta para difusión pasiva a través de bicapas) de dos bases modelo ficticias: Base P (pK_aH = 5,23, tipo piridina) y Base I (pK_aH = 6,99, tipo imidazol), a pH 2,0 y pH 6,5.',
    analysis:
      'A pH 2,0 ambas están prácticamente 100 % protonadas (>99,9 %). Al elevar el pH a 6,5 (entorno intestinal proximal simulado), la Base P ya se encuentra ~94,9 % neutra (pH − pK_aH = +1,27), mientras la Base I permanece ~75,6 % protonada (pH − pK_aH = −0,49). Así, solo 1,76 unidades de pK_aH modifican por completo la razón ionizada/no ionizada y el coeficiente de distribución aparente log D.',
    decision:
      'El cálculo de especiación pH–pK_aH es una herramienta predictiva fundamental, pero debe complementarse con solubilidad intrínseca, área superficial intestinal y posibles transportadores activos. Ejemplo estrictamente académico.',
  },
  commonErrors: [
    [
      'Creer que un pK_aH más bajo significa una base más fuerte',
      'Al revés: pK_aH mide la fuerza del *ácido conjugado* (BH⁺). Un ácido conjugado débil (pK_aH alto) implica que la base B retiene con fuerza al protón y es una base **más fuerte**.',
    ],
    [
      'Suponer que la piridina sufre fácilmente nitración o bromación aromática',
      'Su anillo π-deficiente (y además protonado en medios ácidos) desactiva severamente la sustitución electrofílica aromática frente al benceno.',
    ],
    [
      'Extrapolar Henderson-Hasselbalch acuoso directamente a solventes apolares sin advertencia',
      'En solventes no acuosos (como CDCl₃ o DMSO) la estabilización relativa de iones cambia por completo y los pK_aH pueden desplazarse varias unidades.',
    ],
  ],
  practice: [
    [
      'Calcula %B y %BH⁺ de la quinolina (pK_aH = 4,90) a pH 4,90 y a pH 6,90.',
      'A pH 4,90: 50,0 % B y 50,0 % BH⁺. A pH 6,90 (2 unidades arriba del pK_aH): [B]/[BH⁺] = 10² = 100 → 99,0 % neutra (B) y 1,0 % protonada (BH⁺).',
    ],
    [
      'Ordena de menor a mayor basicidad en agua: pirrol, piridina, imidazol, piperidina.',
      'Pirrol (−3,8) < piridina (5,23) < imidazol (6,99) < piperidina (~11,2).',
    ],
    [
      'En el gráfico de protonación, selecciona «Pirrol (límite)» y observa qué ocurre incluso a pH 1,0. Explica químicamente el resultado.',
      'Permanece ~100 % neutro porque protonar el N del pirrol rompería su sexteto aromático de 6 e⁻ π, lo cual es energéticamente muy desfavorable.',
    ],
  ],
  unitSummary:
    'La basicidad de los heterociclos depende de la hibridación del par solitario (sp³ > sp² > p) y la estabilización por resonancia del catión (imidazolio). La ecuación de Henderson-Hasselbalch permite cuantificar %BH⁺ y %B en agua diluida como base para entender solubilidad y permeabilidad pH-dependiente.',
  takeaway:
    'Regla práctica rápida: cada unidad de pH por encima del pK_aH multiplica por 10 la razón [B]/[BH⁺]; a ±2 unidades ya domina ~99 % una sola especie.',
  feedback:
    'Con los monociclos dominados, la Unidad 2 explora anillos fusionados de relevancia farmacéutica (indol, quinolina, purinas, pirimidinas) y tautomería.',
  sources: [SRC_IUPAC_GOLD, SRC_LIBRE_ORG, SRC_OPENSTAX_CHEM, SRC_UCHILE_QF],
};

// ---------------------------------------------------------------------------
// UNIDAD 2 — Semanas 5–8: Heterociclos de interés farmacéutico
// ---------------------------------------------------------------------------

const U2_C1: Lesson = {
  goal:
    'Reconocer la arquitectura electrónica, numeración y propiedades clave de los heterociclos fusionados (indol, quinolina, isoquinolina, purinas) y diazinas (pirimidinas) presentes en biomoléculas y fármacos.',
  opening:
    'Los esqueletos bicíclicos fusionados amplían la conjugación π, crean geometrías rígidas ideales para encajar en bolsillos proteicos y permiten combinar anillos π-excedentes y π-deficientes en una sola molécula. En este capítulo analizamos su estructura y numeración oficial sin abordar síntesis experimental.',
  sections: [
    [
      '1. Indol (benzo[b]pirrol): núcleo de triptófano y serotonina',
      'El indol (C₈H₇N) fusiona un anillo bencénico con un anillo pirrólico formando un sistema planar aromático de **10 electrones π** (n = 2 en Hückel). Al igual que el pirrol, el par solitario del N1 forma parte del sistema aromático (no es básico en agua, pK_aH ≈ −3,5) y confiere carácter donador de puente de hidrógeno al enlace N–H.',
      'En reactividad conceptual, el indol es altamente rico en electrones y prefiere reaccionar en la posición **C3** (a diferencia del pirrol en C2) porque la carga positiva del intermedio se estabiliza sobre el nitrógeno sin interrumpir la aromaticidad del anillo bencénico fusionado.',
    ],
    [
      '2. Quinolina e isoquinolina: sistemas piridínicos fusionados (10 e⁻ π)',
      'La quinolina (1-azanftaleno, C₉H₇N) y su isómero posicional isoquinolina (2-azanftaleno) fusionan un anillo bencénico con una piridina. Ambas mantienen el par solitario del N en un orbital **sp²** disponible para protonación (quinolina pK_aH ≈ 4,90; isoquinolina ≈ 5,40).',
      'La fusión produce dos mitades con carácter opuesto: el anillo bencénico es relativamente rico en electrones y el anillo piridínico es π-deficiente. Numeración oficial: en quinolina el N ocupa la posición 1 y el anillo carbocíclico se numera 5–8; en isoquinolina el N ocupa la posición 2. Numerosos alcaloides y agentes antimaláricos clásicos incorporan estos núcleos.',
    ],
    [
      '3. Pirimidinas y purinas: arquitectura de bases nitrogenadas y metilxantinas',
      'Las **pirimidinas** (1,3-diazina, C₄H₄N₂) contienen dos nitrógenos tipo piridínico en posición relativa *meta* (1 y 3), generando un anillo aún más π-deficiente que la piridina y menos básico (pK_aH ≈ 1,3, pues el segundo N ejerce fuerte efecto atractor inductivo). Son la base de citosina, timina y uracilo.',
      'Las **purinas** (C₅H₄N₄) fusionan un anillo de **pirimidina** con uno de **imidazol** (10 e⁻ π). Su numeración histórica sigue un sentido antihorario en el hexágono (1–6) y horario en el pentágono (7–9). Ejemplos farmacéuticos y fisiológicos incluyen adenina, guanina, ácido úrico y las metilxantinas (como cafeína y teofilina).',
    ],
  ],
  table: {
    caption: 'Comparación estructural y electrónica de heterociclos fusionados y diazinas clave',
    rows: [
      ['Sistema (fórmula)', 'Anillos fusionados / e⁻ π', 'Basicidad y presencia biológica / farmacéutica'],
      ['Indol (C₈H₇N)', 'Benceno + pirrol (10 e⁻ π)', 'No básico (N1 en p); núcleo de triptófano, serotonina y melatonina.'],
      ['Quinolina (C₉H₇N)', 'Benceno + piridina (10 e⁻ π)', 'pK_aH ≈ 4,90 (N1 sp²); presente en alcaloides y fármacos antipalúdicos.'],
      ['Pirimidina (C₄H₄N₂)', 'Monociclo 1,3-diazina (6 e⁻ π)', 'pK_aH ≈ 1,3 (muy π-deficiente); citosina, timina, uracilo.'],
      ['Purina (C₅H₄N₄)', 'Pirimidina + imidazol (10 e⁻ π)', 'Base de adenina, guanina, ATP y derivados de xantina.'],
    ],
  },
  examples: [
    [
      'Por qué la pirimidina (pK_aH ≈ 1,3) es ~8.000 veces menos básica que la piridina (pK_aH ≈ 5,23)',
      [
        'Paso 1: calcular ΔpK_aH = 5,23 − 1,30 = 3,93 unidades.',
        'Paso 2: relación de constantes de basicidad K_b(piridina)/K_b(pirimidina) = 10^(3,93) ≈ 8.510.',
        'Paso 3: causa electrónica. En la pirimidina, el segundo átomo de nitrógeno electronegativo (en posición 3) retira densidad electrónica tanto inductiva como por resonancia del par solitario del N1, desestabilizando el catión pirimidinio protonado.',
      ],
    ],
    [
      'Comparación del sitio de ataque electrofílico en indol (C3) vs. pirrol (C2)',
      [
        'En el pirrol (monociclo), el ataque en C2 permite tres estructuras resonantes del catión intermedio frente a solo dos en C3.',
        'En el indol (fusionado), un ataque en C2 obliga a romper la aromaticidad del anillo bencénico para deslocalizar la carga positiva en el nitrógeno.',
        'En cambio, el ataque en **C3** estabiliza directamente la carga positiva mediante el par solitario del N1 **manteniendo intacto el sexteto bencénico** (~150 kJ/mol de estabilidad conservada).',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: diferenciación entre nitrógeno donador y aceptor de puente de hidrógeno en el indol y la purina',
    context:
      'Al estudiar el reconocimiento molecular de un derivado indólico ficticio frente a un derivado de purina en un bolsillo proteico, se mapean los sitios que pueden donar (D) o aceptar (A) puentes de hidrógeno.',
    analysis:
      'El indol presenta un único sitio **donador (N1–H)** en el heterociclo y ninguna capacidad aceptora de puente de H en N1 (su par está en el sistema π). En contraste, una purina neutra combina un donador (N9–H o N7–H según tautómero) con **tres nitrógenos sp² aceptores** de puente de H, multiplicando su potencial de anclaje polar selectivo en receptores o enzimas.',
    decision:
      'Mapear donadores y aceptores de puente de hidrógeno es esencial en Química Farmacéutica (regla de Lipinski y farmacóforos) para anticipar afinidad y permeabilidad. Ejemplo puramente educativo.',
  },
  commonErrors: [
    [
      'Confundir quinolina (N en posición 1) con isoquinolina (N en posición 2)',
      'Ambos son isómeros C₉H₇N de 10 e⁻ π, pero su distinta ubicación del N cambia la polaridad de las posiciones reactivas y la numeración oficial.',
    ],
    [
      'Pensar que el indol protona fácilmente en N1 por contener un átomo de nitrógeno',
      'Al igual que en el pirrol, el par solitario del N1 integra los 10 electrones π de Hückel; su pK_aH ≈ −3,5 lo hace esencialmente no básico en agua.',
    ],
    [
      'Olvidar que la adición de un segundo N sp² en un anillo de 6 miembros *disminuye* la basicidad',
      'Aunque hay más átomos de N, cada N adicional actúa como fuerte atractor electrónico sobre el otro, reduciendo drásticamente el pK_aH de pirimidina, piridazina y pirazina frente a la piridina.',
    ],
  ],
  practice: [
    [
      'Calcula el IDH de la purina (C₅H₄N₄) y comprueba que coincide con su esqueleto bicíclico.',
      'IDH = (2×5 + 2 + 4 − 4) / 2 = 12 / 2 = 6 (2 anillos fusionados + 4 dobles enlaces formales = 6).',
    ],
    [
      '¿Qué dos monociclos componen estructuralmente el núcleo de la purina?',
      'Un anillo de pirimidina (6 miembros, 2 N) fusionado a un anillo de imidazol (5 miembros, 2 N).',
    ],
    [
      '¿En qué posición del anillo indólico se produce preferentemente la sustitución electrofílica aromática y por qué?',
      'En C3, porque el par solitario del N1 estabiliza el catión intermedio sin destruir la aromaticidad del anillo bencénico fusionado.',
    ],
  ],
  unitSummary:
    'Indol, quinolina, isoquinolina y purinas combinan sistemas de 10 e⁻ π (Hückel n = 2) con roles contrastantes para cada nitrógeno. Mientras el par p del indol permite donar puentes de H sin basicidad, las diazinas (pirimidinas) reducen fuertemente el pK_aH por efecto atractor inductivo mutuo.',
  takeaway:
    'En sistemas fusionados verifica primero si los 10 e⁻ π conservan el sexteto bencénico al deslocalizar cargas o protones.',
  feedback:
    'Pasemos ahora al Capítulo 4 para estudiar tautomería prototrópica y cómo la ionización altera la solubilidad, lipofilia y lectura espectroscópica.',
  sources: [SRC_IUPAC_GOLD, SRC_LIBRE_ORG, SRC_UCHILE_QF],
};

const U2_C2: Lesson = {
  goal:
    'Explicar la tautomería prototrópica (ceto-enólica y lactama-lactima/amida-imidol) en heterociclos, distinguir tautómeros de resonancia y relacionar ionización con lipofilia aparente (log D) en ejemplos farmacéuticos educativos.',
  opening:
    'Un error frecuente al mirar la fórmula dibujada de una base nitrogenada o de un heterociclo oxigenado es asumir que permanece inmóvil en una sola forma. La tautomería prototrópica permite que los heterociclos interconviertan enlaces y protones en equilibrio dinámico, modificando radicalmente sus puentes de hidrógeno, su banda IR carbonílica, su espectro UV y su afinidad por receptores.',
  sections: [
    [
      '1. Tautomería frente a resonancia: una distinción innegociable',
      'Las **estructuras resonantes** NO son moléculas distintas ni están en equilibrio: son representaciones mentales de una única estructura híbrida donde solo se redistribuyen electrones (los núcleos atómicos no se mueven; flecha doble `↔`).',
      'En cambio, los **tautómeros** son **isómeros constitucionales reales** en equilibrio químico dinámico (`⇌`) que difieren en la posición de un átomo (generalmente H⁺, tautomería prototrópica) y en la ubicación de un doble enlace. Pueden interconvertirse rápidamente en solución, poseen energías distintas y exhiben **espectros IR, UV y RMN diferentes**.',
    ],
    [
      '2. Tautomería en heterociclos: 2-hidroxipiridina / 2-piridona y bases nucleicas',
      'Un ejemplo clásico es el equilibrio **2-hidroxipiridina (lactima) ⇌ 2-piridona (lactama)**. En fase gaseosa o solventes muy apolares predomina la forma enólica aromática; sin embargo, en **agua y estado sólido** predomina abrumadoramente la forma **2-piridona (lactama)** porque forma fuertes enlaces C=O y dímeros estabilizados por puentes de hidrógeno y polarización dipolar.',
      'El mismo principio gobierna el apareamiento de Watson-Crick del ADN: timina, uracilo y guanina predominan en sus formas **ceto (lactama)** en agua fisiológica, mientras citosina y adenina predominan en forma **amino**. Un desplazamiento raro hacia el tautómero minoritario enol/imino altera el patrón donador-aceptor de puentes de hidrógeno.',
    ],
    [
      '3. Ionización, log P, log D y propiedades farmacéuticas educativas',
      'El coeficiente de reparto **log P** mide la lipofilia de la especie **neutra** entre 1-octanol y agua. Para un heterociclo ionizable (base monoprótica B), la lipofilia aparente a un pH dado viene dada por el coeficiente de distribución **log D(pH) = log P − log₁₀(1 + 10^(pK_aH − pH))**. A pH muy ácido (pH ≪ pK_aH), casi toda la molécula está protonada y log D cae bruscamente (alta solubilidad acuosa, baja partición en octanol).',
      'También existen moléculas **anfóteras/zwitteriónicas** (como un ácido nicotínico con grupo −COOH y nitrógeno piridínico): cerca de su punto isoeléctrico la polaridad neta alcanza un mínimo y la solubilidad acuosa suele disminuir.',
    ],
  ],
  table: {
    caption: 'Comparación entre tautomería prototrópica, resonancia e isomería ácido-base',
    rows: [
      ['Concepto', '¿Se mueven átomos/núcleos?', 'Consecuencia analítica y energética'],
      ['Resonancia (↔)', 'No (solo electrones π y pares libres)', 'Una única molécula real; un solo espectro promedio.'],
      ['Tautomería (⇌)', 'Sí (migración de H y cambio de enlace)', 'Isómeros reales en equilibrio; cambian bandas IR (O–H vs. C=O) y UV.'],
      ['Ionización ácido-base (BH⁺ ⇌ B + H⁺)', 'Sí (transferencia con el solvente)', 'Cambia carga neta, solubilidad acuosa y log D según el pH.'],
    ],
  },
  examples: [
    [
      'Cálculo de log D(pH) para una base heterocíclica modelo (log P = 2,50, pK_aH = 6,50)',
      [
        'Fórmula para base monoprótica: log D(pH) = log P − log₁₀(1 + 10^(pK_aH − pH)).',
        'A pH 7,4 (plasma): pK_aH − pH = −0,90 → 10^(−0,90) = 0,126 → log₁₀(1,126) = 0,052 → **log D(7,4) = 2,50 − 0,05 = 2,45** (predomina especie neutra, lipofilia casi intacta).',
        'A pH 4,5 (medio ácido): pK_aH − pH = +2,00 → 10² = 100 → log₁₀(101) = 2,004 → **log D(4,5) = 2,50 − 2,00 = 0,50** (cae 100 veces su partición lipofílica aparente).',
      ],
    ],
    [
      'Distinción espectroscópica conceptual entre 2-hidroxipiridina y 2-piridona',
      [
        'Si predominara 2-hidroxipiridina (enólica), el IR mostraría estiramiento **O–H** (~3200–3500 cm⁻¹) y ausencia de banda carbonilo fuerte.',
        'Como en sólido y agua predomina **2-piridona (lactama)**, el IR exhibe una banda **C=O intensa (~1650–1660 cm⁻¹)** y un estiramiento **N–H** asociado por puente de hidrógeno (~2800–3200 cm⁻¹).',
        'Conclusión: la espectroscopía vibracional confirma qué tautómero domina realmente bajo las condiciones de medición.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: cómo un cambio de solvente altera el equilibrio tautomérico y el perfil UV/IR',
    context:
      'En un control analítico académico, un heterociclo tipo piridona muestra una intensa banda en ~1655 cm⁻¹ en estado sólido (ATR) y un desplazamiento batocrómico en UV-Vis al cambiar de hexano a agua.',
    analysis:
      'La forma lactama (2-piridona) tiene un momento dipolar significativamente mayor que la forma lactima (2-hidroxipiridina), por lo que los solventes polares próticos como el agua estabilizan selectivamente al tautómero lactama mediante solvatación y puentes de hidrógeno. Ignorar este equilibrio llevaría a asignar erróneamente la estructura predominante o a construir curvas de calibración inconsistentes si varía la composición del solvente.',
    decision:
      'Siempre reporta solvente, pH y estado físico al comparar espectros IR o UV de heterociclos tautoméricos (tal como exige el NIST Chemistry WebBook). Ejemplo estrictamente educativo.',
  },
  commonErrors: [
    [
      'Dibujar flecha de resonancia (↔) entre tautómeros ceto y enol',
      'Como cambia la conectividad de un átomo de hidrógeno, debe usarse estrictamente flecha de equilibrio químico (`⇌`), nunca de resonancia.',
    ],
    [
      'Suponer que el tautómero más «aromático en papel» siempre domina en agua',
      'En la 2-piridona, la energía de formación del doble enlace C=O tipo amida y la estabilización dipolar/puentes de hidrógeno en agua superan la ventaja aparente de la forma hidroxipiridina.',
    ],
    [
      'Confundir log P con log D cuando la molécula posee nitrógenos ionizables',
      'log P solo describe la forma neutra; log D incorpora el grado real de protonación a un pH específico y es la magnitud relevante para describir la partición fisiológica.',
    ],
  ],
  practice: [
    [
      'Una base heterocíclica tiene log P = 3,00 y pK_aH = 7,50. Estima su log D a pH 5,50.',
      'log D = 3,00 − log₁₀(1 + 10^(7,50 − 5,50)) = 3,00 − log₁₀(101) = 3,00 − 2,00 = **1,00**.',
    ],
    [
      '¿Qué forma tautomérica predomina para el uracilo y la timina en medio acuoso fisiológico?',
      'La forma diceto (dilactama), clave para formar los puentes de hidrógeno específicos de Watson-Crick con la adenina.',
    ],
    [
      'Explica qué banda IR permitiría distinguir rápidamente un equilibrio desplazado hacia la forma lactama respecto de la forma lactima.',
      'La aparición de una banda intensa de estiramiento carbonilo amida (C=O, ~1650–1670 cm⁻¹) junto con bandas N–H asociadas.',
    ],
  ],
  unitSummary:
    'La tautomería prototrópica genera isómeros constitucionales reales dependientes del solvente (como 2-piridona en agua), distintos de la resonancia. A su vez, log D(pH) cuantifica cómo la protonación de heterociclos modula su lipofilia aparente y comportamiento de partición.',
  takeaway:
    'Resonancia mueve electrones; tautomería mueve un protón; ionización mueve carga neta con el solvente. Verifica siempre el pH y el medio antes de interpretar propiedades.',
  feedback:
    'Iniciamos la Unidad 3: interpretación espectroscópica simulada en IR, UV-Vis y espectrometría de masas.',
  sources: [SRC_IUPAC_GOLD, SRC_NIST_WEBBOOK, SRC_LIBRE_ORG, SRC_UCHILE_QF],
};

// ---------------------------------------------------------------------------
// UNIDAD 3 — Semanas 9–12: Interpretación espectroscópica
// ---------------------------------------------------------------------------

const U3_C1: Lesson = {
  spectroVisual: 'ir_simulated_bands',
  goal:
    'Interpretar bandas diagnósticas en espectroscopía infrarroja (IR) y transiciones electrónicas en UV-Vis (π→π*, n→π*, desplazamientos batocrómico/hipsocrómico), aplicando la ley de Beer-Lambert y reconociendo las limitaciones de ambas técnicas.',
  opening:
    'La espectroscopía infrarroja y ultravioleta-visible actúan como dos «lentes» complementarias: el IR revela vibraciones de enlaces polares (grupos funcionales como O–H, N–H, C=O, C=N), mientras el UV-Vis sondea el tamaño del sistema conjugado y los cromóforos. Ninguna identifica por sí sola una molécula completa, pero juntas descartan rápidamente hipótesis erróneas.',
  sections: [
    [
      '1. Fundamentos de espectroscopía IR y ley de Hooke',
      'La radiación IR media (4000–400 cm⁻¹) excita vibraciones moleculares siempre que exista un **cambio en el momento dipolar** durante la vibración. La frecuencia aproximada (número de onda ν̄) sigue el modelo del oscilador armónico (ley de Hooke): ν̄ = (1 / 2πc)·√(k / μ), donde **k** es la constante de fuerza del enlace (triple > doble > simple) y **μ** la masa reducida de los dos átomos (enlaces con H vibran a frecuencias altas > 2800 cm⁻¹).',
      'Se distinguen dos grandes regiones: la **región de grupos funcionales (4000–1500 cm⁻¹)** —con estiramientos O–H ancho (3200–3600 cm⁻¹; más ancho en ácidos 3300–2500 cm⁻¹), N–H (3300–3500 cm⁻¹), =C–H aromático (3000–3100 cm⁻¹), C–H sp³ (2850–2980 cm⁻¹), C≡N (~2250 cm⁻¹) y C=O (1650–1750 cm⁻¹)— y la **región de huella dactilar (1500–400 cm⁻¹)**, compleja y única para cada compuesto pero sensible a la fase y solapamientos.',
    ],
    [
      '2. IR en heterociclos: efectos de conjugación y puentes de hidrógeno',
      'En heterociclos aromáticos aparecen bandas C=C/C=N características entre 1600 y 1430 cm⁻¹, junto con flexiones fuera del plano C–H (900–650 cm⁻¹). El enlace N–H indólico/pirrólico suele aparecer agudo (~3400 cm⁻¹) en solución diluida, pero se ensancha y corre a menores números de onda en estado sólido por puentes de hidrógeno.',
      'La **conjugación** deslocaliza electrones y reduce el carácter de doble enlace de un carbonilo, bajando su frecuencia (p. ej., éster alifático ~1740 cm⁻¹ → éster piridínico conjugado ~1715–1725 cm⁻¹ → amida/piridona ~1650–1670 cm⁻¹).',
    ],
    [
      '3. Espectroscopía UV-Vis, transiciones y cromóforos',
      'El UV-Vis (200–800 nm) promueve electrones entre orbitales moleculares: en heterociclos dominan las transiciones **π→π*** (intensas, ε ≈ 10³–10⁵ L/[mol·cm]) y **n→π*** (más débiles y prohibidas parcialmente por simetría, ε ≈ 10–100). A mayor extensión de la conjugación π, menor es la brecha energética HOMO–LUMO y la absorción se desplaza hacia mayores longitudes de onda (**desplazamiento batocrómico** o al rojo).',
      'La protonación de un cromóforo básico (p. ej., piridina o quinolina) elimina el par libre n, suprime la banda n→π* y puede desplazar el máximo π→π* según estabilice más el estado fundamental o el excitado.',
    ],
    [
      '4. Ley de Beer-Lambert y limitaciones combinadas de IR y UV-Vis',
      'Cuantitativamente, **A = ε · b · c**, donde A es la absorbancia (adimensional), ε el coeficiente de absortividad molar (L/[mol·cm] a λmax), b el paso óptico (cm) y c la concentración (mol/L). La transmitancia se relaciona por A = −log₁₀(T) = 2 − log₁₀(%T). Esta ley falla ante altas concentraciones (>0,01 M), equilibrios ácido-base/dimerización no controlados, luz policromática o luz parásita (típicamente A > 1,2–1,5).',
    ],
  ],
  table: {
    caption: 'Bandas IR diagnósticas y regiones típicas para el análisis preliminar de heterociclos',
    rows: [
      ['Grupo / vibración', 'Región típica (cm⁻¹)', 'Apariencia y precaución interpretativa'],
      ['O–H ácido carboxílico', '3300–2500', 'Muy ancha por dímeros de H; puede ocultar C–H.'],
      ['N–H (pirrol, indol, amida)', '3500–3200', 'Aguda en solución diluida; ancha y corrida en sólido.'],
      ['=C–H aromático / heterocíclico', '3100–3000', 'Baja intensidad relativa; justo a la izquierda de 3000 cm⁻¹.'],
      ['C=O (éster / ácido / piridona)', '1740–1650', 'Muy intensa; amida/piridona baja a ~1650–1670 cm⁻¹ por resonancia.'],
      ['C=C / C=N de anillo aromático', '1600–1430', 'Múltiples bandas medias; confirma sistema aromático, no el isómero exacto.'],
    ],
  },
  examples: [
    [
      'Cálculo cuantitativo UV-Vis con la ley de Beer-Lambert',
      [
        'Se mide una muestra diluida de indol (simulado) a λmax = 270 nm con ε = 5600 L/(mol·cm), cubeta b = 1,0 cm y c = 1,0 × 10⁻⁴ M (0,10 mM).',
        'Absorbancia: A = 5600 × 1,0 × 0,0001 = **0,560 UA** (dentro del rango fotométrico lineal óptimo 0,05–1,2).',
        'Transmitancia: %T = 10^(−0,560) × 100 = **27,5 %**.',
        'Si se preparase una muestra diez veces más concentrada (1,0 mM), el cálculo teórico daría A = 5,60 (fuera de linealidad real por luz parásita): se requiere diluir.',
      ],
    ],
    [
      'Diferenciación por IR simulado entre nicotinato de etilo y ácido nicotínico',
      [
        'Ambos compuestos contienen el mismo anillo de piridina 3-sustituido y un grupo carbonilo conjugado.',
        'En el **ácido nicotínico simulado**: banda C=O en ~1712 cm⁻¹ acompañada de una **banda O–H sumamente ancha (3300–2500 cm⁻¹)**.',
        'En el **nicotinato de etilo simulado**: banda C=O en ~1725 cm⁻¹, **ausencia total de O–H**, aparición de C–H alifáticos (2980–2870 cm⁻¹) y banda C–O intensa (~1280 cm⁻¹).',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: verificación de identidad preliminar con IR + UV-Vis antes de RMN',
    context:
      'En una evaluación académica se comparan tres frascos ficticios etiquetados como «Compuesto A, B y C» (todos heterociclos nitrogenados). El espectro IR simulado del frasco seleccionado muestra banda aguda en 3405 cm⁻¹, ausencia de C=O entre 1650 y 1750 cm⁻¹, y flexión fuera de plano en 740 cm⁻¹; en UV-Vis presenta λmax = 270 nm.',
    analysis:
      'La ausencia de C=O descarta ácidos, ésteres y piridonas. La banda aguda ~3405 cm⁻¹ junto con el máximo UV ~270 nm (sistema fusionado 10 e⁻ π) es compatible con un núcleo indólico no carbonílico. Sin embargo, el IR y UV-Vis **no permiten descartar** un indol alquilado en posición 2 o 3 ni confirmar sustituyentes pequeños sin masa ni RMN.',
    decision:
      'Regla de oro del análisis espectroscópico: IR y UV-Vis confirman presencia/ausencia de grupos funcionales y cromóforos, pero no asignan la conectividad completa. Datos simulados educativos.',
  },
  commonErrors: [
    [
      'Concluir que una banda ausente en 1700 cm⁻¹ prueba la inexistencia de heterociclos con nitrógeno',
      'Solo descarta grupos **carbonilo** (C=O). Anillos como piridina, pirrol, indol y quinolina carecen de carbonilo y no absorben cerca de 1700 cm⁻¹.',
    ],
    [
      'Confundir un enlace C=C/C=N fuerte con una banda C=O en 1650 cm⁻¹',
      'Las amidas y piridonas sí aparecen cerca de 1650 cm⁻¹ (muy intensas), por lo que deben cotejarse con la banda N–H y con una señal carbonilo en RMN ¹³C (160–180 ppm).',
    ],
    [
      'Suponer que A = 2,5 sigue siendo tan preciso como A = 0,5 en UV-Vis',
      'Una absorbancia de 2,5 deja pasar apenas 0,3 % de luz (%T = 0,32 %), región donde la luz parásita y el ruido del detector destruyen la linealidad.',
    ],
  ],
  practice: [
    [
      'Calcula A y %T para una solución de piridina simulada (ε = 2750 L/[mol·cm], λmax = 257 nm) con c = 0,20 mM y b = 1,0 cm.',
      'A = 2750 × 1,0 × 0,0002 = **0,550 UA**. %T = 10^(−0,550) × 100 = **28,2 %**.',
    ],
    [
      '¿Por qué el desplazamiento de λmax desde piridina (257 nm) hasta quinolina (313 nm) es batocrómico?',
      'Porque el anillo fusionado extiende la conjugación π (de 6 a 10 e⁻ π), estrechando la diferencia de energía HOMO–LUMO y permitiendo absorber fotones de menor energía (mayor λ).',
    ],
    [
      'En el espectro IR simulado interactivo, selecciona «Ácido nicotínico modelo» y explica por qué su banda O–H es mucho más ancha que la banda N–H del indol.',
      'Los ácidos carboxílicos forman dímeros muy fuertes por dobles puentes de hidrógeno intermoleculares que distribuyen las fuerzas de enlace en un rango vibracional amplísimo (3300–2500 cm⁻¹).',
    ],
  ],
  unitSummary:
    'El IR identifica enlaces polares y grupos funcionales mediante frecuencias vibracionales (ley de Hooke), mientras el UV-Vis cuantifica conjugación π y concentración (A = ε·b·c). Ambas técnicas se complementan con rapidez, pero exigen MS y RMN para resolver isómeros.',
  takeaway:
    'Mira el IR de izquierda a derecha en tres preguntas: (1) ¿hay O–H/N–H (>3200)?, (2) ¿hay =C–H (>3000)?, (3) ¿hay C=O (~1700)?',
  feedback:
    'Explora las tres curvas del simulador IR antes de avanzar al Capítulo 6 sobre espectrometría de masas, isótopos y aductos.',
  sources: [SRC_NIST_WEBBOOK, SRC_LIBRE_ANAL, SRC_IUPAC_GOLD, SRC_UCHILE_QF],
};

const U3_C2: Lesson = {
  spectroVisual: 'ms_isotope_pattern',
  goal:
    'Interpretar espectros de masas simulados en EI y ESI⁺ aplicando la regla del nitrógeno, patrones isotópicos característicos (¹³C, ³⁵Cl/³⁷Cl, ⁷⁹Br/⁸¹Br), pérdidas neutras diagnósticas y formación de aductos ([M+H]⁺, [M+Na]⁺, [M+K]⁺).',
  opening:
    'La espectrometría de masas (MS) no mide absorción de luz, sino la relación masa/carga (**m/z**) de iones en fase gaseosa. Permite determinar la masa molecular exacta o nominal, detectar heteroátomos clave (N, Cl, Br) en segundos y proponer fragmentos que corroboran la estructura del esqueleto heterocíclico.',
  sections: [
    [
      '1. Ionización electrónica (EI) frente a electrospray (ESI⁺)',
      'En **EI (70 eV)** —estándar de las bibliotecas del NIST Chemistry WebBook—, un haz de electrones arranca un electrón a la molécula neutra formando el catión radical molecular **M⁺•**, que se fragmenta extensamente produciendo patrones reproducibles de huella dactilar.',
      'En **ESI⁺** (ionización suave muy usada en análisis farmacéutico LC-MS), la molécula permanece prácticamente intacta formando **aductos ionizados**: [M+H]⁺ (m/z = M + 1), [M+Na]⁺ (m/z = M + 23) y [M+K]⁺ (m/z = M + 39). Las separaciones fijas Δ = 22 y Δ = 38 permiten confirmar que los picos pertenecen a la misma masa neutra M.',
    ],
    [
      '2. Regla del nitrógeno y masa nominal monoisotópica',
      'La **regla del nitrógeno** establece que toda molécula orgánica neutra compuesta de C, H, N, O, S y halógenos con un número **impar** de átomos de nitrógeno posee una masa molecular nominal **impar**; si contiene 0 o un número **par** de nitrógenos, su masa nominal es **par**. (Cuidado: en ESI⁺ el aducto [M+H]⁺ añade +1 Da, invirtiendo la paridad respecto a la molécula neutra M).',
    ],
    [
      '3. Patrones isotópicos diagnósticos (¹³C, Cl y Br)',
      'El pico **M+1** proviene principalmente del ¹³C (abundancia natural ≈ 1,1 % por cada átomo de carbono): así, M+1/M ≈ n_C × 1,1 % ofrece una estimación aproximada del número de carbonos.',
      'Los halógenos producen firmas inconfundibles en **M+2** (y M+4 si hay varios): **1 Cl** (³⁵Cl 75,8 % / ³⁷Cl 24,2 %) produce **M : M+2 ≈ 3 : 1** (100 : 32); **1 Br** (⁷⁹Br 50,7 % / ⁸¹Br 49,3 %) produce **M : M+2 ≈ 1 : 1** (100 : 97); y **2 Cl** generan **M : M+2 : M+4 ≈ 9 : 6 : 1** (exacto ~100 : 64 : 10,2). En heterociclos nitrogenados aromáticos, además, es típica la pérdida neutra de **27 Da (HCN)**.',
    ],
  ],
  table: {
    caption: 'Firmas isotópicas y aductos frecuentes en espectrometría de masas educativa',
    rows: [
      ['Patrón o señal', 'Relación aproximada o salto Δm/z', 'Interpretación y precaución'],
      ['Pico M+1 (¹³C)', '≈ n_C × 1,1 % respecto de M', 'Estima carbonos (puede recibir pequeño aporte de ¹⁵N).'],
      ['1 Cloro (³⁵Cl / ³⁷Cl)', 'M : M+2 ≈ 3 : 1 (100 : 32)', 'Confirma 1 Cl; no indica la posición en el anillo.'],
      ['1 Bromo (⁷⁹Br / ⁸¹Br)', 'M : M+2 ≈ 1 : 1 (100 : 97)', 'Firma inequívoca de 1 Br; fácil pérdida de 79/81 Da.'],
      ['2 Cloros', 'M : M+2 : M+4 ≈ 9 : 6 : 1 (100 : 64 : 10,2)', 'Confirma 2 Cl; no distingue isómeros orto/meta/para.'],
      ['Aductos ESI⁺', '[M+H]⁺ (+1), [M+Na]⁺ (+23), [M+K]⁺ (+39)', 'Separaciones +22 y +38 confirman misma masa neutra M.'],
    ],
  },
  examples: [
    [
      'Aplicación de la regla del nitrógeno y pérdida de HCN en cloropiridina (EI simulado)',
      [
        'Se observa un ion molecular en **m/z 113** (100 %), un pico **M+2 en m/z 115** (32,5 %) y un fragmento intenso en **m/z 78** (68 %).',
        'Paso 1 (isótopo): la razón 100 : 32,5 (~3 : 1) separada por 2 Da confirma **1 átomo de Cl**.',
        'Paso 2 (regla del nitrógeno): M = 113 es **impar** → la molécula contiene un número impar de átomos de N (consistentemente 1 N).',
        'Paso 3 (fragmentación): 113 − 78 = 35 Da (pérdida de ³⁵Cl• formando catión piridilo). Compatible con C₅H₄ClN (requiere RMN para determinar si es 2-, 3- o 4-cloropiridina).',
      ],
    ],
    [
      'Deducción de masa neutra M a partir de un espectro ESI⁺ con múltiples aductos',
      [
        'Un compuesto modelo muestra en ESI⁺ tres picos dominantes: **m/z 181** (100 %), **m/z 203** (45 %) y **m/z 219** (18 %).',
        'Diferencias respecto del pico menor: 203 − 181 = **22 Da** (diferencia Na − H) y 219 − 181 = **38 Da** (diferencia K − H).',
        'Por tanto, los tres picos corresponden al mismo analito neutro: **M = 181 − 1 = 180 Da** (masa par → 0 o número par de N).',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: control de impureza halogenada simulada mediante patrón isotópico M+2',
    context:
      'En una revisión académica de perfiles LC-MS ficticios de un derivado heterocíclico (pico principal M⁺• = 147), se detecta además un pico en m/z 149 (65 %) y otro en m/z 151 (10,6 %).',
    analysis:
      'La relación 100 : 65 : 10,6 (~9 : 6 : 1) corresponde al patrón binomial teórico de **dos átomos de cloro** (exactamente 100 : 64,0 : 10,2 para p = 0,7577 y q = 0,2423). Al mismo tiempo, m/z 147 impar confirma un número impar de átomos de nitrógeno (compatible con dicloropiridina C₅H₃Cl₂N). No obstante, el espectro MS no puede decidir entre los isómeros 2,6-, 2,3- o 3,5-dicloropiridina.',
    decision:
      'El patrón isotópico agiliza la detección de halógenos en control de calidad conceptual, pero la identificación posicional definitiva exige cotejar contra estándar de referencia o RMN. Ejemplo puramente educativo.',
  },
  commonErrors: [
    [
      'Aplicar la regla del nitrógeno directamente a [M+H]⁺ sin restar el protón añadido',
      'En ESI⁺, una molécula con 1 N (masa neutra impar, p. ej. 79) aparece en [M+H]⁺ = 80 (par). Resta siempre 1 Da antes de aplicar la regla del nitrógeno.',
    ],
    [
      'Confundir el pico [M+Na]⁺ (M+23) con una impureza distinta de mayor peso molecular',
      'Los iones de sodio del vidrio o solventes forman aductos [M+Na]⁺ omnipresentes en ESI⁺; busca siempre la diferencia característica Δ = 22 Da respecto de [M+H]⁺.',
    ],
    [
      'Afirmar la posición exacta de un Cl o Br en el anillo únicamente por el espectro M+2',
      'Los isótopos responden a la *fórmula molecular* (cuántos Cl/Br hay), no a la conectividad posicional entre regioisómeros.',
    ],
  ],
  practice: [
    [
      'Un espectro EI simulado muestra M⁺• en m/z 157 (100 %) y M+2 en m/z 159 (97,3 %). ¿Qué heteroátomos sugiere?',
      'La relación 1 : 1 separada por 2 Da confirma **1 átomo de bromo (Br)**. Como 157 es impar, sugiere además un **número impar de átomos de nitrógeno** (p. ej., 1 N en C₅H₄BrN).',
    ],
    [
      'En ESI⁺ se observan picos en m/z 252 (100 %) y m/z 274 (30 %). Estima la masa neutra M y aplica la regla del nitrógeno.',
      '274 − 252 = 22 Da → son [M+H]⁺ y [M+Na]⁺. Por ende, M = 252 − 1 = **251 Da (impar)**, lo que indica un número impar de átomos de nitrógeno.',
    ],
    [
      'En el espectro simulado de la piridina (M = 79), ¿qué fragmento neutro corresponde al salto hasta m/z 52?',
      '79 − 52 = **27 Da**, correspondiente a la pérdida neutra de ácido cianhídrico (**HCN**), muy característica de heterociclos nitrogenados aromáticos.',
    ],
  ],
  unitSummary:
    'La espectrometría de masas aporta la masa molecular (M⁺• en EI o aductos en ESI⁺), verifica paridad nitrogenada (regla del nitrógeno) y delata halógenos mediante los patrones M+2/M+4 (Cl 3:1, Br 1:1, Cl₂ 9:6:1). Combinada con IR y UV-Vis restringe drásticamente la fórmula molecular.',
  takeaway:
    'Secuencia rápida en MS: (1) distingue EI (M⁺•) vs. ESI⁺ (resta 1 al [M+H]⁺), (2) mira M+2 (Cl/Br), (3) verifica paridad de N, (4) lee pérdidas neutras como 27 Da (HCN).',
  feedback:
    'Revisa los cinco espectros simulados en el visor MS antes de entrar a la Unidad 4, dedicada a RMN de ¹H/¹³C y elucidación integrada.',
  sources: [SRC_NIST_WEBBOOK, SRC_LIBRE_ORG, SRC_IUPAC_GOLD, SRC_UCHILE_QF],
};

// ---------------------------------------------------------------------------
// UNIDAD 4 — Semanas 13–16: RMN e identificación integrada
// ---------------------------------------------------------------------------

const U4_C1: Lesson = {
  spectroVisual: 'nmr_simulated_spectrum',
  goal:
    'Interpretar espectros de RMN de ¹H y ¹³C mediante desplazamiento químico (δ), simetría e integración relativa, multiplicidad (regla n+1), constante de acoplamiento (³J) y efectos anisotrópicos en heterociclos aromáticos.',
  opening:
    'Si IR muestra grupos funcionales y MS entrega el peso molecular y los halógenos, la Resonancia Magnética Nuclear (RMN) revela el **esqueleto exacto de carbonos e hidrógenos**: cuántos entornos equivalentes existen, cuántos protones aporta cada señal y quién es vecino de quién.',
  sections: [
    [
      '1. Desplazamiento químico (δ) en RMN de ¹H y efecto del heteroátomo',
      'Según el *Gold Book* de la IUPAC, el desplazamiento químico **δ** (en ppm, referido al tetrametilsilano TMS = 0,00 ppm) mide la variación fraccional de la frecuencia de resonancia causada por el entorno magnético local. Dos fenómenos dominan en heterociclos: la **anisotropía diamagnética** del anillo aromático (corre protones aromáticos a 6,5–9,0 ppm) y el **efecto inductivo/mesomérico del heteroátomo**.',
      'En la **piridina** (π-deficiente), los protones α contiguos al N (H2/H6) se desapantallan severamente (~8,5 ppm), los γ (~7,5 ppm) y los β (~7,1 ppm). En contraste, en heterociclos **π-excedentes** (pirrol, furano, tiofeno), los protones aromáticos resuenan a campo ligeramente más alto (6,0–7,4 ppm). Los protones N–H indólicos/pirrólicos suelen aparecer como singuletes anchos intercambiables con D₂O.',
    ],
    [
      '2. Integración y simetría molecular',
      'El área bajo cada señal de ¹H es directamente proporcional al número de protones químicamente equivalentes que la originan. Al dividir todas las áreas experimentales por el mínimo valor común se obtienen proporciones simples (p. ej., 12 : 12 : 18 → **2 : 2 : 3** → multiplicando por el factor adecuado según la fórmula molecular, 2H : 2H : 3H). La **simetría** simplifica drásticamente tanto ¹H como ¹³C.',
    ],
    [
      '3. Multiplicidad (regla n + 1) y constantes de acoplamiento (³J)',
      'En espectros ideales de primer orden, un grupo de protones equivalentes acoplado a **n** protones vecinos no equivalentes a tres enlaces (³J) se divide en **n + 1** subpicos con intensidades del triángulo de Pascal (singulete s [1], doblete d [1:1], triplete t [1:2:1], cuadruplete q [1:3:3:1]). Por ejemplo, un grupo etilo (-OCH₂CH₃) produce siempre el patrón diagnóstico **q (2H) + t (3H)**.',
      'En heterociclos aromáticos las constantes ³J dependen del ángulo y del heteroátomo: en piridina, **³J₂,₃ (α–β) ≈ 4,5–5,5 Hz** es notablemente más pequeña que **³J₃,₄ (β–γ) ≈ 7,5–8,5 Hz**, una pista valiosísima para distinguir protones vecinos al nitrógeno.',
    ],
    [
      '4. RMN de ¹³C desacoplada de protones',
      'Debido a la baja abundancia del ¹³C (~1,1 %), en RMN rutinaria de ¹³C desacoplada cada carbono químicamente distinto produce un único singulete estrecho en una ventana amplia (0–220 ppm): alifáticos (0–55 ppm), C–O/C–N sp³ (50–85 ppm), aromáticos/heteroarúmicos (105–160 ppm; C2 de piridina ~150 ppm) y carbonilos (160–220 ppm: éster/amida ~165–175 ppm, cetona/aldehído ~195–210 ppm). **Contar el número de señales de ¹³C** es el camino más rápido para distinguir regioisómeros de distinta simetría.',
    ],
  ],
  table: {
    caption: 'Rangos aproximados de desplazamiento químico (δ, ppm) en RMN de ¹H y ¹³C para heterociclos',
    rows: [
      ['Entorno químico', '¹H δ referencial (ppm)', '¹³C δ referencial (ppm)'],
      ['Metilo/alquilo unido a anillo aromático', '2,2–2,7 (s si es Ar–CH₃)', '15–25'],
      ['O–CH₂– (éster/éter alifático)', '3,7–4,5 (q si es –OCH₂CH₃)', '50–70'],
      ['Anillos π-excedentes (pirrol, furano, tiofeno)', '6,0–7,4', '105–145'],
      ['Piridina β (H3/H5) y α (H2/H6)', '7,1–7,6 (β/γ) · 8,4–8,9 (α)', '120–125 (C3/5) · 149–158 (C2/6)'],
      ['Carbonilo éster / amida / ácido', '— (O–H ácido ~10–13 ppm)', '162–180'],
    ],
  },
  examples: [
    [
      'Diferenciación entre 2-metilpiridina y 4-metilpiridina mediante simetría e integración',
      [
        'Ambos isómeros comparten la fórmula C₆H₇N (IDH = 4) y un singulete de 3H cerca de 2,3–2,6 ppm (Ar–CH₃).',
        '**4-Metilpiridina (simetría alta)**: en ¹H muestra solo **3 señales** (doblete 2H en 8,46 ppm, doblete 2H en 7,10 ppm y singulete 3H en 2,34 ppm). En ¹³C muestra apenas **4 señales**.',
        '**2-Metilpiridina (sin plano simétrico entre C2–C6)**: en ¹H muestra **4 regiones aromáticas** distintas (1H + 1H + 2H solapados) más el CH₃ (3H). En ¹³C muestra las **6 señales** individuales.',
      ],
    ],
    [
      'Normalización de integraciones crudas en un espectro ¹H simulado',
      [
        'Supongamos áreas electrónicas medidas en el integrador: señal A (8,46 ppm) = **12 mm**, señal B (7,10 ppm) = **12 mm**, señal C (2,34 ppm) = **18 mm**.',
        'Dividimos entre la menor área (12 mm): A = 1,00 · B = 1,00 · C = 1,50.',
        'Como los protones son enteros, multiplicamos por 2 → **2H : 2H : 3H** (total = 7H, coherente con C₆H₇N).',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: identificación del fragmento éster etílico en un derivado piridínico simulado',
    context:
      'En una práctica guiada se entrega un espectro ¹H simulado de un compuesto C₈H₉NO₂ (IDH = 5) con cuatro señales aromáticas de 1H cada una (9,22 s; 8,76 d; 8,29 d; 7,39 dd), un cuadruplete de 2H en 4,41 ppm y un triplete de 3H en 1,40 ppm.',
    analysis:
      'El par **4,41 ppm (q, 2H) + 1,40 ppm (t, 3H)** confirma el fragmento **–OCH₂CH₃** (éster etílico, corroborado por C=O en ¹³C ~165 ppm). En la zona aromática, la presencia de 4 señales separadas (sin pares equivalentes 2H:2H) descarta la sustitución 4-; la señal muy desapantallada en **9,22 ppm como singulete** corresponde a un protón H2 aislado entre el N1 y el grupo éster en C3, compatible con **nicotinato de etilo**.',
    decision:
      'La RMN permite proponer la conectividad posicional más coherente, que siempre debe confirmarse contra IR (C=O ~1725 sin O–H ancho) y MS (M⁺• = 151 impar). Ejemplo simulado educativo.',
  },
  commonErrors: [
    [
      'Suponer que la altura visual del pico equivale a la integración de protones',
      'La integración corresponde al **área bajo la curva**, no a la altura; un singulete agudo suele verse mucho más alto que un cuadruplete de igual número de protones.',
    ],
    [
      'Aplicar la regla n+1 a protones químicamente equivalentes entre sí o sin considerar solapamiento',
      'Los protones equivalentes no se desdoblan entre sí (por ejemplo, en el etano todos son 1 singulete). Además, señales aromáticas cercanas pueden solaparse en multipletes complejos (segundo orden).',
    ],
    [
      'Intentar integrar rutinariamente un espectro de RMN de ¹³C estándar',
      'En ¹³C desacoplado de rutina las intensidades de los carbonos cuaternarios suelen verse muy atenuadas por tiempos largos de relajación T₁ y menor efecto NOE; usa ¹³C para **contar entornos y leer δ**, no para integrar.',
    ],
  ],
  practice: [
    [
      '¿Cuántas señales de RMN de ¹³C esperas para (a) piridina sin sustituir y (b) 4-metilpiridina?',
      '(a) **3 señales** (C2/C6, C3/C5, C4). (b) **4 señales** (C2/C6, C3/C5, C4 cuaternario y CH₃).',
    ],
    [
      'Las áreas de integración de un espectro ¹H resultan 8,0 : 8,0 : 12,0. Si la fórmula contiene 14 H, ¿cuántos H representa cada señal?',
      'Proporción mínima: 1 : 1 : 1,5 → 2 : 2 : 3 (suma 7). Multiplicando por 2 para igualar 14 H → **4H : 4H : 6H**.',
    ],
    [
      'En el visor RMN simulado, compara las señales de «2-Metilpiridina» y «4-Metilpiridina». ¿Por qué el protón H2/H6 aparece en ~8,5 ppm?',
      'Por doble desapantallamiento: corriente de anillo aromática diamagnética y efecto inductivo electronegativo directo del átomo de nitrógeno piridínico adyacente.',
    ],
  ],
  unitSummary:
    'La RMN de ¹H combina desplazamiento químico (entorno y anisotropía), integración (conteo de protones por área) y multiplicidad/³J (vecinos próximos). La RMN de ¹³C completa el mapa estructural contando carbonos distintos y revelando carbonilos y simetría molecular.',
  takeaway:
    'Cuenta simetría en ¹³C primero, normaliza áreas en ¹H después y lee multiplicidad n+1 al final: nunca saltes directamente a dibujar una estructura.',
  feedback:
    'En el Capítulo 8 cerramos la asignatura integrando UV-Vis, IR, MS y RMN en un flujo de elucidación riguroso con análisis de ambigüedades.',
  sources: [SRC_IUPAC_GOLD, SRC_LIBRE_ORG, SRC_NIST_WEBBOOK, SRC_UCHILE_QF],
};

const U4_C2: Lesson = {
  spectroVisual: 'uv_vis_beer_lambert',
  goal:
    'Ejecutar un flujo lógico integrado de elucidación estructural combinando IDH, MS, IR, UV-Vis (Beer-Lambert) y RMN de ¹H/¹³C sobre datos simulados, formulando hipótesis alternativas y reconociendo los límites de identificación.',
  opening:
    'En el trabajo analítico real ningún espectro resuelve por sí solo un problema complejo. En este capítulo integrador construimos un protocolo de razonamiento en seis pasos para pasar de datos numéricos simulados (fórmula/MS, IR, UV-Vis y RMN) a hipótesis estructurales defendibles, explícitas sobre lo que **sí** prueban los datos y lo que **todavía permanece ambiguo**.',
  sections: [
    [
      '1. Flujo sistemático de elucidación en seis pasos',
      'Paso 1 — **Fórmula y regla del nitrógeno (MS)**: determina M neutra (resta 1 si es ESI⁺ [M+H]⁺), verifica paridad de N y revisa patrones isotópicos (Cl/Br). Paso 2 — **Grados de insaturación (IDH)**: cuantifica anillos + enlaces π (piridina = 4, indol = 6, quinolina = 7).',
      'Paso 3 — **Grupos funcionales (IR)** y **cromóforo (UV-Vis)**: confirma ausencia o presencia de O–H, N–H, C=O y extensión de la conjugación π (cuantificable en soluciones diluidas con A = ε·b·c). Paso 4 — **Entornos y simetría (RMN ¹³C)**: cuenta carbonos distintos y detecta C=O/C–O/aromáticos. Paso 5 — **Conectividad e integración (RMN ¹H)**: arma fragmentos (etilo q+t, metilo aromático s, patrones de sustitución 2H:2H). Paso 6 — **Verificación cruzada y límites**: comprueba si existe otro regioisómero o tautómero también compatible.',
    ],
    [
      '2. Hipótesis alternativas y límites de identificación',
      'Incluso con cuatro espectros concordantes pueden persistir ambigüedades: por ejemplo, (a) distinguir regioisómeros de sustitución en un anillo de 5 o 6 miembros con poca simetría requiere a menudo RMN 2D (**COSY, HSQC, HMBC**); (b) diferenciar enantiómeros resulta **imposible** con espectros IR, UV, MS o RMN aquirales estándar (se requiere polarimetría o técnicas quirales); y (c) el estado de protonación o tautomería puede variar entre fase sólida (IR ATR) y solución (UV-Vis acuoso / RMN en CDCl₃).',
    ],
    [
      '3. Control cuantitativo UV-Vis y validación conceptual de identidad',
      'Al cuantificar un heterociclo ya identificado por UV-Vis (por ejemplo, en ensayos educativos de disolución o pureza relativa), debe verificarse que la concentración seleccionada genere una absorbancia dentro del rango lineal (típicamente 0,05–1,2 UA), elegir λmax en una meseta del espectro libre de interferencia de solvente y confirmar estabilidad del pH cuando el cromóforo es ionizable (piridina/quinolina/imidazol).',
    ],
  ],
  table: {
    caption: 'Matriz de aporte y limitaciones de cada técnica en la identificación integrada',
    rows: [
      ['Técnica', 'Pregunta principal que responde', 'Qué NO resuelve por sí sola'],
      ['MS (EI / ESI⁺)', 'Masa molecular, paridad de N, presencia de Cl/Br', 'Conectividad entre isómeros ni quiralidad.'],
      ['IR (FTIR)', 'Grupos funcionales polares (O–H, N–H, C=O)', 'Número de carbonos ni simetría de anillos.'],
      ['UV-Vis (Beer-Lambert)', 'Conjugación π y cuantificación en rango lineal', 'Esqueleto saturado ni grupos no cromóforos.'],
      ['RMN ¹H / ¹³C', 'Simetría, vecinos (³J), proporción H y conectividad', 'Enantiómeros (en medio aquiral); a veces exige 2D (HMBC).'],
    ],
  },
  examples: [
    [
      'Resolución integrada completa de una incógnita simulada (C₆H₆ClN)',
      [
        'Datos simulados: MS EI con **M⁺• = 127** (100 %), **M+2 = 129** (32 %) → M impar (1 N) y 1 Cl (3:1). Fórmula compatible: C₅H₄ClN tiene M=113; con un CH₃ extra: C₆H₆ClN → **IDH = (12 + 2 + 1 − 7)/2 = 4** (1 anillo aromático de 6).',
        'IR simulado: bandas >3000 cm⁻¹ (=C–H), 1590–1450 cm⁻¹ (anillo), **sin O–H, N–H ni C=O**.',
        'RMN ¹H simulado: **3 señales** aromáticas de 1H (8,40 s; 7,52 d; 7,15 d) y **1 singulete de 3H** en 2,42 ppm (Ar–CH₃). En ¹³C: **6 señales**.',
        'Conclusión crítica: es una **clorometilpiridina** (1 Cl + 1 CH₃ en piridina). El singulete aromático a 8,40 ppm sugiere un H2 flanqueado o aislado, pero para distinguir con certeza entre regioisómeros cercanos (p. ej. 2-cloro-5-metil vs. 5-cloro-2-metil) **se requiere RMN 2D (HMBC/NOESY) o patrón certificado**.',
      ],
    ],
    [
      'Verificación de rango lineal UV-Vis para cuantificar un cromóforo conjugado',
      [
        'En el visor UV-Vis, selecciona «Heterociclo conjugado» (λmax = 360 nm, ε = 14.000 L/[mol·cm]).',
        'Con b = 1,0 cm y c = 0,10 mM (1,0×10⁻⁴ M): A = 14.000 × 1,0 × 0,0001 = **1,40 UA** (> 1,2 UA: alerta de desviación fotométrica).',
        'Ajuste educativo: diluir 1:2 hasta c = 0,05 mM → A = **0,70 UA** (%T = 20,0 %), plenamente dentro de la ventana lineal óptima.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo final: auditoría de consistencia espectral en un control de identidad simulado',
    context:
      'Una muestra ficticia declarada como «4-metilpiridina pura» (C₆H₇N) se somete a verificación simulada. Su MS muestra M⁺• = 93 (correcto para C₆H₇N), pero el espectro ¹³C exhibe **6 señales** en lugar de 4, y el IR presenta una banda ancha inesperada en 1710 cm⁻¹.',
    analysis:
      'El desacuerdo es inmediato: la 4-metilpiridina pura posee simetría C₂v y **debe mostrar exactamente 4 señales en ¹³C** y ninguna banda carbonilo en 1710 cm⁻¹. El hallazgo de 6 señales sugiere un regioisómero asimétrico (2- o 3-metilpiridina) o una mezcla, mientras la banda en 1710 cm⁻¹ indica además una impureza carbonílica no declarada.',
    decision:
      'Ningún veredicto de identidad es válido si una sola técnica contradice al conjunto: debe documentarse la discrepancia y no liberar el material hasta esclarecer el origen. Ejemplo estrictamente educativo.',
  },
  commonErrors: [
    [
      'Declarar «estructura inequívocamente confirmada» cuando aún existen regioisómeros compatibles',
      'Siempre enumera qué alternativas quedaron descartadas y cuáles siguen siendo plausibles sin experimentos adicionales (HMBC, estándar certificado o difracción).',
    ],
    [
      'Asumir que los espectros RMN/IR/UV distinguen un par de enantiómeros',
      'En medios y solventes aquirales, dos enantiómeros tienen exactamente los mismos espectros escalares; diferenciarlos requiere quiralidad externa (polarimetría, HPLC quiral o reactivos quirales).',
    ],
    [
      'Usar valores ε publicados a distinto pH o solvente en un cálculo de Beer-Lambert',
      'En heterociclos ionizables (piridina, quinolina, imidazol), cambiar el pH altera la protonación del cromóforo y modifica tanto λmax como ε.',
    ],
  ],
  practice: [
    [
      'Un compuesto desconocido muestra [M+H]⁺ = 152 en ESI⁺, banda C=O en 1725 cm⁻¹ (sin O–H ancho), q (2H) + t (3H) en ¹H y 8 señales en ¹³C. ¿Con qué molécula del curso concuerda?',
      'M neutra = 151 Da (impar → 1 N). Concuerda con el **nicotinato de etilo** (C₈H₉NO₂, IDH = 5, M = 151), aunque su isómero 2- o 4-sustituido requeriría revisar la simetría aromática en ¹H y ¹³C.',
    ],
    [
      'Si un cromóforo tiene ε = 3100 L/(mol·cm) y se busca medir A ≈ 0,62 en cubeta de 1,0 cm, ¿qué concentración molar se necesita?',
      'c = A / (ε · b) = 0,62 / (3100 × 1,0) = **2,0 × 10⁻⁴ M** (0,20 mM).',
    ],
    [
      '¿Qué técnica espectroscópica básica resulta más rápida para confirmar que un supuesto «isómero 4-sustituido» simétrico en piridina realmente posee plano de simetría?',
      'La RMN de ¹³C (contar 4 señales en lugar de 6) y el patrón de dos dobletes 2H:2H en RMN de ¹H.',
    ],
  ],
  unitSummary:
    'La identificación rigurosa integra MS (masa, N, Cl/Br), IDH, IR (grupos funcionales), UV-Vis (conjugación y cuantificación Beer-Lambert) y RMN ¹H/¹³C (simetría y conectividad). Un análisis universitario declara siempre los límites y ambigüedades remanentes.',
  takeaway:
    'Una sola técnica propone; cuatro técnicas concordantes sustentan; solo el criterio crítico evita sobreinterpretar datos insuficientes.',
  feedback:
    'Has completado los 8 capítulos de QF-502 — Análisis Espectroscópico y Heterociclos. Revisa los 6 simuladores interactivos y rinde las evaluaciones de unidad y el examen final.',
  sources: [SRC_IUPAC_GOLD, SRC_NIST_WEBBOOK, SRC_LIBRE_ORG, SRC_LIBRE_ANAL, SRC_UCHILE_QF],
};

// ---------------------------------------------------------------------------
// Evaluaciones de unidad (4 × 5 = 20 Q, balanceadas exactamente [5,5,5,5])
// ---------------------------------------------------------------------------

const U1_EVAL: EvalQuestion[] = [
  {
    id: 'qf502-u1-q1',
    domain: 'Conocimiento',
    question: '¿En qué orbital se aloja el par solitario responsable de la basicidad en la piridina?',
    options: [
      'En un orbital híbrido sp² en el plano del anillo, fuera del sexteto π.',
      'En un orbital p perpendicular formando parte del sexteto aromático.',
      'En un orbital s puro del carbono C4.',
      'En un orbital d vacío del nitrógeno.',
    ],
    correct: 0,
    explanation: 'En la piridina el N aporta 1 e⁻ desde su orbital p al sistema π y deja el par solitario libre en un orbital sp².',
  },
  {
    id: 'qf502-u1-q2',
    domain: 'Interpretación',
    question: '¿Por qué el pirrol (pK_aH ≈ −3,8) es esencialmente no básico en agua frente a la piridina (5,23)?',
    options: [
      'Porque carece de átomos de nitrógeno en el anillo.',
      'Porque su par solitario participa en el sexteto aromático (orbital p) y protonarlo destruye la aromaticidad.',
      'Porque tiene un peso molecular demasiado bajo para solvatarse.',
      'Porque solo posee enlaces simples saturados.',
    ],
    correct: 1,
    explanation: 'Protonar el N del pirrol fija el par en un enlace N–H sp³ rompiendo la conjugación cíclica de 6 e⁻ π.',
  },
  {
    id: 'qf502-u1-q3',
    domain: 'Cálculo',
    question: '¿Cuál es el índice de deficiencia de hidrógeno (IDH) de la piridina (C₅H₅N)?',
    options: ['2', '3', '4', '6'],
    correct: 2,
    explanation: 'IDH = (2×5 + 2 + 1 − 5) / 2 = 8 / 2 = 4 (1 anillo + 3 dobles enlaces formales).',
  },
  {
    id: 'qf502-u1-q4',
    domain: 'Cálculo',
    question: 'Para el imidazol (pK_aH = 6,99), a pH = 6,99 en solución acuosa diluida se cumple:',
    options: [
      '100 % en forma neutra (B).',
      '99 % protonado (BH⁺).',
      'Relación [B]/[BH⁺] = 10.',
      '50,0 % en forma neutra (B) y 50,0 % protonado (BH⁺).',
    ],
    correct: 3,
    explanation: 'Cuando pH = pK_aH, log₁₀([B]/[BH⁺]) = 0, de modo que [B] = [BH⁺] (50 % cada especie).',
  },
  {
    id: 'qf502-u1-q5',
    domain: 'Caso aplicado',
    question: 'Una base heterocíclica tipo piridina (pK_aH = 5,23) evaluada en un medio gástrico simulado (pH = 2,0) estará:',
    options: [
      'Mayormente protonada (~99,9 % BH⁺, más hidrosoluble).',
      'Mayormente neutra (~99 % B).',
      'En equilibrio exacto 50:50.',
      'Destruida por pérdida de su anillo aromático.',
    ],
    correct: 0,
    explanation: 'Al estar 3,23 unidades por debajo del pK_aH, domina abrumadoramente la forma catiónica BH⁺.',
  },
];

const U2_EVAL: EvalQuestion[] = [
  {
    id: 'qf502-u2-q1',
    domain: 'Conocimiento',
    question: '¿Cuántos electrones π deslocalizados (Hückel) poseen el indol y la quinolina?',
    options: ['6 e⁻ π (n = 1)', '10 e⁻ π (n = 2)', '8 e⁻ π (antiaromáticos)', '12 e⁻ π'],
    correct: 1,
    explanation: 'Ambos sistemas bicíclicos fusionados conjugan 10 electrones π planares, cumpliendo 4n + 2 con n = 2.',
  },
  {
    id: 'qf502-u2-q2',
    domain: 'Interpretación',
    question: '¿Por qué la pirimidina (pK_aH ≈ 1,3) es mucho menos básica que la piridina (5,23)?',
    options: [
      'Porque el segundo nitrógeno genera un anillo alifático saturado.',
      'Porque la pirimidina es insoluble en todo solvente.',
      'Porque el segundo N electronegativo retira densidad electrónica y desestabiliza la protonación.',
      'Porque su par solitario está en un orbital p del sexteto.',
    ],
    correct: 2,
    explanation: 'El efecto atractor mutuo de ambos nitrógenos sp² reduce la disponibilidad electrónica y desestabiliza al catión pirimidinio.',
  },
  {
    id: 'qf502-u2-q3',
    domain: 'Conocimiento',
    question: 'La principal diferencia conceptual entre tautomería (⇌) y resonancia (↔) es que:',
    options: [
      'La resonancia mueve protones entre oxígeno y nitrógeno.',
      'Los tautómeros son siempre enantiómeros ópticos.',
      'No existe ninguna diferencia: ambas usan la misma flecha.',
      'Los tautómeros son isómeros constitucionales reales en equilibrio con espectros distintos; la resonancia describe un solo híbrido.',
    ],
    correct: 3,
    explanation: 'En tautomería cambia la posición de un átomo (p. ej. H⁺) y de un enlace; en resonancia los núcleos permanecen fijos.',
  },
  {
    id: 'qf502-u2-q4',
    domain: 'Cálculo',
    question: 'Una base monoprótica tiene log P = 3,00 y pK_aH = 7,50. ¿Cuál es su log D aproximado a pH = 5,50?',
    options: ['1,00', '3,00', '5,00', '−1,00'],
    correct: 0,
    explanation: 'log D = 3,00 − log₁₀(1 + 10^(7,50 − 5,50)) = 3,00 − log₁₀(101) ≈ 1,00.',
  },
  {
    id: 'qf502-u2-q5',
    domain: 'Caso aplicado',
    question: 'En agua y estado sólido, el equilibrio 2-hidroxipiridina ⇌ 2-piridona se desplaza fuertemente hacia la forma lactama (2-piridona), lo cual en IR se evidencia por:',
    options: [
      'Desaparición total de toda banda entre 1600 y 1750 cm⁻¹.',
      'Presencia de banda intensa C=O (~1650–1660 cm⁻¹) y N–H asociado.',
      'Exclusivamente una señal de enlace C–Br en 600 cm⁻¹.',
      'Una banda O–H aislada y ausencia absoluta de N–H.',
    ],
    correct: 1,
    explanation: 'La forma lactama contiene un grupo carbonilo amida y un enlace N–H estabilizados por puentes de hidrógeno.',
  },
];

const U3_EVAL: EvalQuestion[] = [
  {
    id: 'qf502-u3-q1',
    domain: 'Conocimiento',
    question: 'En espectroscopía IR, ¿qué condición física debe cumplir una vibración molecular para ser activa?',
    options: [
      'Absorber fotones en la región de 200–400 nm.',
      'Poseer al menos un átomo de bromo.',
      'Producir un cambio en el momento dipolar durante la vibración.',
      'Contener exclusivamente enlaces simples C–C.',
    ],
    correct: 2,
    explanation: 'Solo las vibraciones que modulan el momento dipolar acoplándose con la radiación electromagnética IR absorben energía.',
  },
  {
    id: 'qf502-u3-q2',
    domain: 'Cálculo',
    question: 'Una solución diluida de piridina simulada (ε = 2750 L/[mol·cm], b = 1,0 cm, c = 2,0×10⁻⁴ M) tiene absorbancia A igual a:',
    options: ['0,055 UA', '1,375 UA', '2,750 UA', '0,550 UA'],
    correct: 3,
    explanation: 'A = ε·b·c = 2750 × 1,0 × 0,0002 = 0,550 UA (dentro del rango fotométrico lineal).',
  },
  {
    id: 'qf502-u3-q3',
    domain: 'Interpretación',
    question: 'En un espectro de masas EI simulado, un doblete molecular M : M+2 ≈ 1 : 1 separado por 2 Da (ej. 157 y 159) indica:',
    options: ['1 átomo de bromo (⁷⁹Br / ⁸¹Br).', '1 átomo de cloro.', '2 átomos de cloro.', 'Ausencia total de halógenos.'],
    correct: 0,
    explanation: 'La abundancia natural casi idéntica de ⁷⁹Br (50,7 %) y ⁸¹Br (49,3 %) genera la firma 1:1 característica en M+2.',
  },
  {
    id: 'qf502-u3-q4',
    domain: 'Cálculo',
    question: 'Un espectro ESI⁺ muestra picos dominantes en m/z 181 ([M+H]⁺), 203 ([M+Na]⁺) y 219 ([M+K]⁺). La masa neutra M es:',
    options: ['181 Da', '180 Da', '202 Da', '219 Da'],
    correct: 1,
    explanation: 'Restando 1 Da al pico protonado [M+H]⁺ (y comprobando Δ = +22 para Na y +38 para K), M = 180 Da.',
  },
  {
    id: 'qf502-u3-q5',
    domain: 'Caso aplicado',
    question: 'Un espectro IR simulado muestra ausencia de C=O entre 1650–1750 cm⁻¹, banda N–H aguda en 3405 cm⁻¹ y UV λmax = 270 nm. La conclusión correcta es:',
    options: [
      'Identifica de forma única e inequívoca un único isómero indólico.',
      'Confirma la presencia de un ácido carboxílico conjugado.',
      'Es compatible con un núcleo indólico sin carbonilo, pero no basta para distinguir isómeros posicionales sin MS y RMN.',
      'Prueba que la molécula contiene dos átomos de cloro.',
    ],
    correct: 2,
    explanation: 'IR + UV-Vis descartan grupos funcionales y orientan el cromóforo, pero no determinan por sí solos la conectividad exacta.',
  },
];

const U4_EVAL: EvalQuestion[] = [
  {
    id: 'qf502-u4-q1',
    domain: 'Conocimiento',
    question: 'En RMN de ¹H, los protones α (H2/H6) contiguos al nitrógeno de la piridina resuenan característicamente cerca de:',
    options: ['1,2 ppm', '3,5 ppm', '5,0 ppm', '8,5 ppm (fuertemente desapantallados)'],
    correct: 3,
    explanation: 'Combinan anisotropía diamagnética del anillo aromático y desapantallamiento electronegativo directo del N.',
  },
  {
    id: 'qf502-u4-q2',
    domain: 'Interpretación',
    question: '¿Cuántas señales de RMN de ¹³C se esperan para la 4-metilpiridina (simétrica) frente a la 2-metilpiridina (asimétrica)?',
    options: [
      '4 señales (4-metil) frente a 6 señales (2-metil).',
      '6 señales en ambos isómeros.',
      '2 señales (4-metil) frente a 3 señales (2-metil).',
      '7 señales (4-metil) frente a 4 señales (2-metil).',
    ],
    correct: 0,
    explanation: 'El plano de simetría de la 4-metilpiridina hace equivalentes C2/C6 y C3/C5, reduciendo de 6 a 4 las señales de ¹³C.',
  },
  {
    id: 'qf502-u4-q3',
    domain: 'Cálculo',
    question: 'Un espectro ¹H de un compuesto con 7 H totales muestra áreas integradas de 12 mm, 12 mm y 18 mm. La proporción correcta de protones es:',
    options: ['1H : 1H : 5H', '2H : 2H : 3H', '3H : 3H : 1H', '1H : 2H : 4H'],
    correct: 1,
    explanation: 'Dividiendo entre 12 se obtiene 1 : 1 : 1,5; multiplicando por 2 da números enteros 2 : 2 : 3 (suma = 7H).',
  },
  {
    id: 'qf502-u4-q4',
    domain: 'Interpretación',
    question: 'El patrón simultáneo de un cuadruplete (2H) en ~4,4 ppm y un triplete (3H) en ~1,4 ppm en RMN ¹H sugiere:',
    options: [
      'Un anillo de piridina sin sustituir.',
      'Un grupo metilo aislado sin vecinos.',
      'Un fragmento etoxi/éster etílico (–OCH₂CH₃).',
      'Un enlace triple alquino terminal.',
    ],
    correct: 2,
    explanation: 'El CH₂ vecino a un O y a 3 H resuena ~4,4 ppm como cuadruplete (n+1 = 4); el CH₃ vecino a 2 H aparece ~1,4 ppm como triplete.',
  },
  {
    id: 'qf502-u4-q5',
    domain: 'Caso aplicado',
    question: 'Una muestra declarada como 4-metilpiridina pura presenta M⁺• = 93 (correcto), pero 6 señales en ¹³C y una banda en 1710 cm⁻¹ en IR. Esto indica:',
    options: [
      'Conformidad total con el estándar de 4-metilpiridina.',
      'Error inevitable de la ecuación de Beer-Lambert.',
      'Que el equipo de masas no mide la regla del nitrógeno.',
      'Inconsistencia estructural: posible isómero asimétrico o mezcla con impureza carbonílica que requiere investigación antes de identificar.',
    ],
    correct: 3,
    explanation: 'La 4-metilpiridina pura exige 4 señales en ¹³C y carece de banda carbonilo en 1710 cm⁻¹.',
  },
];

// ---------------------------------------------------------------------------
// Examen final semestral (12 Q, balanceadas exactamente [3,3,3,3])
// ---------------------------------------------------------------------------

export const QF502_FINAL_EXAM: EvalQuestion[] = [
  {
    id: 'qf502-final-q1',
    domain: 'Conocimiento',
    question: 'En el heterociclo imidazol (C₃H₄N₂), ¿cuál de los dos nitrógenos aporta su par solitario al sexteto aromático?',
    options: [
      'El nitrógeno tipo pirrólico (N1–H), cuyo par ocupa un orbital p.',
      'El nitrógeno tipo piridínico (N3), cuyo par ocupa un orbital sp².',
      'Ambos nitrógenos aportan 2 e⁻ cada uno (total 8 e⁻ π).',
      'Ningún nitrógeno participa en la aromaticidad.',
    ],
    correct: 0,
    explanation: 'N1 aporta 2 e⁻ en orbital p para completar los 6 e⁻ π; N3 conserva su par en sp², siendo el sitio básico.',
  },
  {
    id: 'qf502-final-q2',
    domain: 'Cálculo',
    question: 'Para la quinolina (pK_aH = 4,90) en solución acuosa a pH = 6,90, el porcentaje aproximado de especie neutra [B] es:',
    options: ['50,0 %', '99,0 %', '1,0 %', '10,0 %'],
    correct: 1,
    explanation: 'pH − pK_aH = +2,0 → [B]/[BH⁺] = 100 → %B = (100/101)×100 ≈ 99,0 % neutra.',
  },
  {
    id: 'qf502-final-q3',
    domain: 'Conocimiento',
    question: 'En la serie de heterociclos aromáticos de 5 miembros, el orden creciente de aromaticidad relativa suele ser:',
    options: [
      'Tiofeno < pirrol < furano.',
      'Pirrol < tiofeno < furano.',
      'Furano < pirrol < tiofeno.',
      'Los tres son idénticos al benceno.',
    ],
    correct: 2,
    explanation: 'La alta electronegatividad del oxígeno reduce la deslocalización en furano; el tiofeno posee la mayor aromaticidad relativa del trío.',
  },
  {
    id: 'qf502-final-q4',
    domain: 'Interpretación',
    question: '¿Por qué el indol experimenta preferentemente sustitución electrofílica en C3 y no en C2?',
    options: [
      'Porque C3 contiene un átomo de oxígeno.',
      'Porque C2 no tiene ningún hidrógeno.',
      'Porque el indol es completamente antiaromático.',
      'Porque el ataque en C3 estabiliza la carga con el N1 sin perder la aromaticidad del anillo bencénico fusionado.',
    ],
    correct: 3,
    explanation: 'Preservar el sexteto bencénico otorga una gran ventaja energética al intermedio formado por ataque en C3.',
  },
  {
    id: 'qf502-final-q5',
    domain: 'Cálculo',
    question: 'Una base heterocíclica (log P = 2,50, pK_aH = 6,50) a pH = 4,50 presenta un coeficiente de distribución log D cercano a:',
    options: ['0,50', '2,50', '4,50', '1,50'],
    correct: 0,
    explanation: 'log D = 2,50 − log₁₀(1 + 10^(6,50 − 4,50)) = 2,50 − log₁₀(101) ≈ 0,50.',
  },
  {
    id: 'qf502-final-q6',
    domain: 'Conocimiento',
    question: '¿Qué diferencia a una banda O–H de ácido carboxílico de una banda N–H indólica diluida en el IR?',
    options: [
      'El N–H aparece en 1000 cm⁻¹ y el O–H en 1700 cm⁻¹.',
      'El O–H ácido es sumamente ancho (3300–2500 cm⁻¹) por dímeros de H y suele acompañar a C=O (~1710 cm⁻¹).',
      'El ácido carboxílico carece de cualquier señal sobre 2000 cm⁻¹.',
      'El indol presenta una banda C=O mucho más fuerte.',
    ],
    correct: 1,
    explanation: 'Los dímeros carboxílicos generan una banda muy ancha característica que contrasta con el pico N–H agudo ~3400 cm⁻¹.',
  },
  {
    id: 'qf502-final-q7',
    domain: 'Cálculo',
    question: 'En UV-Vis, un cromóforo con ε = 14.000 L/(mol·cm) en cubeta b = 1,0 cm y c = 0,10 mM produce A = 1,40 UA. Para llevar la lectura a A = 0,70 UA se requiere:',
    options: [
      'Duplicar la concentración a 0,20 mM.',
      'Mantener la concentración y usar una cubeta de 2,0 cm.',
      'Diluir la muestra 1:2 hasta 0,05 mM.',
      'Eliminar completamente el solvente.',
    ],
    correct: 2,
    explanation: 'Como A es proporcional a c (Beer-Lambert), reducir c a la mitad baja A de 1,40 a 0,70 UA dentro de la zona lineal óptima.',
  },
  {
    id: 'qf502-final-q8',
    domain: 'Interpretación',
    question: 'Un espectro EI simulado muestra M⁺• = 147 (100 %), M+2 = 149 (65 %) y M+4 = 151 (10,6 %). ¿Qué combinación sugiere?',
    options: [
      '1 átomo de bromo y 0 nitrógenos.',
      'Ausencia de halógenos y 2 nitrógenos.',
      '3 átomos de flúor y 1 oxígeno.',
      '2 átomos de cloro (patrón ~9:6:1) y un número impar de átomos de nitrógeno (masa impar).',
    ],
    correct: 3,
    explanation: 'La relación 100 : 65 : 10,6 coincide con 2 Cl (~100 : 64 : 10,2) y 147 impar cumple la regla del nitrógeno para N impar.',
  },
  {
    id: 'qf502-final-q9',
    domain: 'Interpretación',
    question: 'Según la regla del nitrógeno aplicada a espectros ESI⁺, si el aducto [M+H]⁺ aparece en m/z 152 (par), entonces la molécula neutra M:',
    options: [
      'Tiene masa M = 151 (impar) y contiene un número impar de átomos de nitrógeno.',
      'Tiene masa M = 152 (par) y carece de nitrógeno.',
      'Contiene obligatoriamente 2 átomos de bromo.',
      'No puede ser analizada por RMN.',
    ],
    correct: 0,
    explanation: 'Debe restarse 1 Da al aducto protonado antes de aplicar la regla: 152 − 1 = 151 (impar → N impar).',
  },
  {
    id: 'qf502-final-q10',
    domain: 'Cálculo',
    question: '¿Cuál es el índice de deficiencia de hidrógeno (IDH) del nicotinato de etilo (C₈H₉NO₂)?',
    options: ['3', '5', '6', '7'],
    correct: 1,
    explanation: 'IDH = (2×8 + 2 + 1 − 9) / 2 = 10 / 2 = 5 (anillo piridínico [4] + grupo C=O éster [1]).',
  },
  {
    id: 'qf502-final-q11',
    domain: 'Caso aplicado',
    question: 'Para distinguir inequívocamente la 4-metilpiridina de la 2-metilpiridina a partir de espectros simulados, la prueba más directa es:',
    options: [
      'Comparar el peso molecular en MS (son distintos).',
      'Medir únicamente la absorbancia a 257 nm.',
      'Observar el número de señales de ¹³C (4 en la 4-metil frente a 6 en la 2-metil) y el patrón de simetría 2H:2H en ¹H.',
      'Buscar una banda O–H de ácido carboxílico en IR.',
    ],
    correct: 2,
    explanation: 'Ambos isómeros comparten fórmula y masa (M = 93); su simetría distinta se refleja de inmediato en ¹³C y ¹H.',
  },
  {
    id: 'qf502-final-q12',
    domain: 'Caso aplicado',
    question: '¿Qué limitación fundamental persiste cuando se analizan únicamente espectros IR, UV-Vis, MS y RMN estándar en solventes aquirales?',
    options: [
      'No es posible detectar la presencia de átomos de cloro.',
      'No se pueden contar grados de insaturación.',
      'Es imposible distinguir entre un ácido carboxílico y una piridina pura.',
      'No permiten distinguir un par de enantiómeros entre sí (se requieren técnicas o medios quirales).',
    ],
    correct: 3,
    explanation: 'Los enantiómeros poseen propiedades escalares idénticas en ambientes aquirales, por lo que sus espectros convencionales coinciden.',
  },
];

// ---------------------------------------------------------------------------
// Exportación principal de unidades y lecciones QF-502
// ---------------------------------------------------------------------------

export const QF502_UNITS: UniversityUnit[] = [
  {
    unitNumber: 1,
    weeks: 'Semanas 1–4',
    title: 'Fundamentos de heterociclos y aromaticidad',
    summary:
      'Nomenclatura sistemática, estructura electrónica, regla de Hückel, pares p vs. sp², propiedades comparadas de piridina, pirrol, furano, tiofeno e imidazol, basicidad y protonación.',
    chapters: [
      {
        title: 'Nomenclatura, estructura electrónica, aromaticidad y pares electrónicos en heterociclos',
        lesson: U1_C1,
      },
      {
        title: 'Propiedades de piridina, pirrol, furano, tiofeno e imidazol; basicidad y protonación',
        lesson: U1_C2,
      },
    ],
    evaluation: U1_EVAL,
  },
  {
    unitNumber: 2,
    weeks: 'Semanas 5–8',
    title: 'Heterociclos de interés farmacéutico',
    summary:
      'Heterociclos fusionados (indol, quinolina, isoquinolina, purinas) y diazinas (pirimidinas), tautomería prototrópica, ionización y relación estructura–propiedades (log D).',
    chapters: [
      {
        title: 'Heterociclos fusionados: indol, quinolina, purinas y pirimidinas',
        lesson: U2_C1,
      },
      {
        title: 'Tautomería, ionización y relación estructura–propiedades en ejemplos farmacéuticos educativos',
        lesson: U2_C2,
      },
    ],
    evaluation: U2_EVAL,
  },
  {
    unitNumber: 3,
    weeks: 'Semanas 9–12',
    title: 'Interpretación espectroscópica',
    summary:
      'Espectroscopía IR (bandas y limitaciones), UV-Vis (cromóforos y ley de Beer-Lambert) y espectrometría de masas (EI/ESI⁺, regla del nitrógeno, isótopos Cl/Br y aductos).',
    chapters: [
      {
        title: 'Espectroscopía IR y UV-Vis: bandas, cromóforos y limitaciones',
        lesson: U3_C1,
      },
      {
        title: 'Espectrometría de masas: m/z, patrones isotópicos, fragmentación y aductos',
        lesson: U3_C2,
      },
    ],
    evaluation: U3_EVAL,
  },
  {
    unitNumber: 4,
    weeks: 'Semanas 13–16',
    title: 'RMN e identificación integrada',
    summary:
      'RMN de ¹H y ¹³C (desplazamiento químico, integración, multiplicidad, ³J y simetría) e interpretación conjunta de espectros simulados con análisis de ambigüedades.',
    chapters: [
      {
        title: 'RMN de ¹H y ¹³C: desplazamiento químico, integración, multiplicidad y acoplamiento',
        lesson: U4_C1,
      },
      {
        title: 'Interpretación conjunta de espectros simulados, hipótesis estructurales y límites',
        lesson: U4_C2,
      },
    ],
    evaluation: U4_EVAL,
  },
];

export const QF502_ALL_LESSONS: Lesson[] = QF502_UNITS.flatMap(u => u.chapters.map(c => c.lesson));
