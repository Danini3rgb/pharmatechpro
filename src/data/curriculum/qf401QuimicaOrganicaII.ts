import type { Lesson } from './lessons';
import type { EvalQuestion } from './unitSemesterAssessments';
import type { UniversityUnit } from './quimicaFarmaciaTrack';

const SRC_STEREO = [
  'OpenStax — Organic Chemistry, Cap. 5: Stereochemistry',
  'https://openstax.org/books/organic-chemistry/pages/5-why-this-chapter',
] as [string, string];

const SRC_MS_IR = [
  'OpenStax — Organic Chemistry, Cap. 12: Structure Determination (MS & IR)',
  'https://openstax.org/books/organic-chemistry/pages/12-why-this-chapter',
] as [string, string];

const SRC_NMR = [
  'OpenStax — Organic Chemistry, Cap. 13: Structure Determination (NMR)',
  'https://openstax.org/books/organic-chemistry/pages/13-why-this-chapter',
] as [string, string];

const SRC_AROM = [
  'OpenStax — Organic Chemistry, Cap. 15: Benzene and Aromaticity',
  'https://openstax.org/books/organic-chemistry/pages/15-why-this-chapter',
] as [string, string];

const SRC_EAS = [
  'OpenStax — Organic Chemistry, Cap. 16: Chemistry of Benzene (EAS)',
  'https://openstax.org/books/organic-chemistry/pages/16-why-this-chapter',
] as [string, string];

const SRC_ALD_KET = [
  'OpenStax — Organic Chemistry, Cap. 19: Aldehydes and Ketones',
  'https://openstax.org/books/organic-chemistry/pages/19-why-this-chapter',
] as [string, string];

const SRC_ACIDS = [
  'OpenStax — Organic Chemistry, Cap. 20: Carboxylic Acids and Nitriles',
  'https://openstax.org/books/organic-chemistry/pages/20-why-this-chapter',
] as [string, string];

const SRC_DERIV = [
  'OpenStax — Organic Chemistry, Cap. 21: Carboxylic Acid Derivatives',
  'https://openstax.org/books/organic-chemistry/pages/21-why-this-chapter',
] as [string, string];

const SRC_AMINES = [
  'OpenStax — Organic Chemistry, Cap. 24: Amines and Heterocycles',
  'https://openstax.org/books/organic-chemistry/pages/24-why-this-chapter',
] as [string, string];

const SRC_UCHILE = [
  'Universidad de Chile — Carrera de Química y Farmacia',
  'https://quimica.uchile.cl/carreras/4977/quimica-y-farmacia',
] as [string, string];

// ---------------------------------------------------------------------------
// UNIDAD 1 — AROMATICIDAD (Semanas 1–4)
// ---------------------------------------------------------------------------

const u1Ch1: Lesson = {
  organicVisual: 'huckel_aromaticity',
  goal: 'Explicar la estabilidad termodinámica del benceno mediante hibridación sp², resonancia y teoría de orbitales moleculares, y aplicar los cuatro criterios de la regla de Hückel (4n + 2) para clasificar anillos neutros, iones y sistemas policíclicos.',
  opening:
    'La mayoría de los principios activos farmacéuticos —desde analgésicos como el ácido acetilsalicílico y el ibuprofeno hasta anestésicos locales como la lidocaína— incorporan al menos un anillo aromático. Esta ubicuidad no es casual: la aromaticidad aporta rigidez geométrica, estabilidad frente a la oxidación o adición inespecífica y superficies planas capaces de establecer interacciones π-π con receptores biológicos.',
  sections: [
    [
      '1. Evidencia experimental y estructura electrónica del benceno',
      'Si el benceno (C₆H₆) fuese un 1,3,5-ciclohexatrieno clásico con dobles y simples enlaces alternados, mostraría tres enlaces cortos (~1,34 Å) y tres largos (~1,54 Å), y sufriría adición rápida de Br₂ en ausencia de catalizador. Sin embargo, la difracción de rayos X demuestra que los seis enlaces carbono-carbono tienen exactamente la misma longitud (~1,39 Å), intermedia entre un enlace sencillo y uno doble, con ángulos internos de 120° correspondientes a hibridación sp² en los seis carbonos.',
      'Desde la perspectiva de la energía de hidrogenación, saturar el doble enlace de un ciclohexeno libera aproximadamente −120 kJ/mol. Por aditividad simple, un ciclohexatrieno hipotético liberaría 3 × (−120) = −360 kJ/mol. Experimentalmente, la hidrogenación completa del benceno a ciclohexano libera solo −208 kJ/mol. La diferencia (~152 kJ/mol, cercana a 36 kcal/mol) constituye la energía de estabilización por resonancia o energía aromática: un pozo termodinámico que explica por qué el benceno prefiere sustituir un hidrógeno (conservando el sexteto π) antes que aceptar una adición que rompería su conjugación.',
      'En el modelo de orbitales moleculares, los seis orbitales p paralelos y perpendiculares al plano del anillo se combinan para generar seis orbitales moleculares π (círculo de Frost): tres enlazantes (uno fuertemente estabilizado y un par degenerado) y tres antienlazantes (un par degenerado y uno de mayor energía). Los seis electrones π del benceno llenan completamente los tres orbitales enlazantes con espines apareados, produciendo una capa electrónica cerrada.',
    ],
    [
      '2. Los cuatro criterios de la regla de Hückel',
      'Para determinar si una especie es aromática deben cumplirse cuatro condiciones de manera simultánea; fallar una sola descarta la aromaticidad. Primero, la molécula debe ser cíclica. Segundo, debe ser esencialmente plana para maximizar el solapamiento lateral de los orbitales p. Tercero, debe estar completamente conjugada, es decir, cada átomo del ciclo debe aportar un orbital p disponible (sin interrupciones por carbonos sp³ saturados).',
      'Cuarto, el número total de electrones π deslocalizados debe satisfacer la ecuación 4n + 2 (con n = 0, 1, 2, 3…), lo que corresponde a 2, 6, 10, 14… electrones π. En contraste, una molécula cíclica, plana y totalmente conjugada que posee exactamente 4n electrones π (4, 8, 12…) resulta anti-aromática: sus dos orbitales moleculares de frontera quedan semiocupados como dirradical, generando marcada desestabilización. Si un ciclo incumple la planitud o la conjugación continua —como el ciclooctatetraeno en conformación de tina o el ciclohexadieno con un carbono sp³—, se clasifica como no aromático.',
    ],
    [
      '3. Iones aromáticos y heterociclos fundamentales en química medicinal',
      'La regla de Hückel no se restringe a hidrocarburos neutros. El catión ciclopropenilo (C₃H₃⁺) tiene un orbital p vacío en el carbono positivo y 2 electrones π (n = 0), siendo aromático. El anión ciclopentadienilo (C₅H₅⁻) alberga un par libre en un orbital p junto a dos dobles enlaces, sumando 6 electrones π (n = 1); por eso el ciclopentadieno posee un pKₐ cercano a 16, extraordinariamente ácido para un hidrocarburo alifático. De forma análoga, el catión tropilio (C₇H₇⁺) completa 6 electrones π con una carga positiva deslocalizada sobre siete carbonos.',
      'Entre los heterociclos, la piridina (6 miembros, 1 nitrógeno) utiliza su par libre en un orbital sp² perpendicular al sistema π, por lo que aporta solo 1 electrón al sexteto (como un carbono sp²). En cambio, el pirrol y el furano (5 miembros) incorporan un par libre del heteroátomo al orbital p del anillo para completar los 6 electrones π. Este contraste explica diferencias drásticas en basicidad, estabilidad y capacidad de formar puentes de hidrógeno en fármacos como la niacina, el omeprazol o los alcaloides naturales.',
    ],
  ],
  table: {
    caption: 'Comparación estructural y electrónica según la regla de Hückel',
    rows: [
      ['Especie', 'Electrones π / Geometría', 'Clasificación y efecto químico'],
      ['Benceno (C₆H₆)', '6 e⁻ π (n = 1) · Cíclico, plano, conjugado', 'Aromático · Enlaces iguales (~1,39 Å); energía de resonancia ≈ 152 kJ/mol.'],
      ['Catión ciclopropenilo (C₃H₃⁺)', '2 e⁻ π (n = 0) · Cíclico, plano, orbital p vacío', 'Aromático · Estabilizado pese a la elevada tensión angular del anillo de 3 miembros.'],
      ['Ciclobutadieno (C₄H₄)', '4 e⁻ π (4n, n = 1) · Cíclico, plano, conjugado', 'Anti-aromático · Altamente inestable; tiende a dimerizarse con rapidez.'],
      ['Anión ciclopentadienilo (C₅H₅⁻)', '6 e⁻ π (n = 1) · Par libre en orbital p', 'Aromático · Explica la acidez anómala del ciclopentadieno (pKₐ ≈ 16).'],
      ['Ciclooctatetraeno (C₈H₈)', '8 e⁻ π · Adopta conformación en “tina” no plana', 'No aromático · Evita la anti-aromaticidad perdiendo planitud y solapamiento.'],
    ],
  },
  examples: [
    [
      'Ejemplo 1: Estimación de la energía de estabilización del benceno y cálculo de IDH',
      [
        'Se analiza el benceno (C₆H₆). Primero se calcula el índice de deficiencia de hidrógeno (IDH): IDH = (2C + 2 + N − H − X)/2 = (2·6 + 2 − 6)/2 = 8/2 = 4. Esto concuerda con 1 anillo más 3 insaturaciones π.',
        'Segundo, se estima la entalpía teórica de hidrogenación de un ciclohexatrieno sin resonancia usando ΔH° del ciclohexeno (−120 kJ/mol): ΔH° teórico = 3 × (−120 kJ/mol) = −360 kJ/mol.',
        'Tercero, se compara con el valor experimental del benceno (−208 kJ/mol): Energía de resonancia = |−360 − (−208)| = 152 kJ/mol.',
        'Conclusión: el benceno es ~152 kJ/mol más estable de lo que predice una estructura con dobles enlaces localizados; por ello resiste reacciones de adición en condiciones suaves.',
      ],
    ],
    [
      'Ejemplo 2: Clasificación de la piridina frente al pirrol mediante conteo de electrones π',
      [
        'Piridina (C₅H₅N): posee 3 enlaces dobles endocíclicos (6 e⁻ π) y un nitrógeno sp² cuyo par libre está orientado en el plano del anillo, perpendicular a los orbitales p.',
        'Al no participar en el sistema π, el conteo es exactamente 6 e⁻ π (n = 1). La piridina es aromática y su par libre queda disponible para actuar como base o aceptor de enlace de hidrógeno.',
        'Pirrol (C₄H₅N): posee solo 2 enlaces dobles (4 e⁻ π) y un nitrógeno con un par libre. Para completar el sexteto aromático, el nitrógeno adopta hibridación sp² y aloja su par libre en el orbital p paralelo al sistema π.',
        'Conteo total del pirrol: 4 + 2 = 6 e⁻ π (n = 1). Es aromático, pero al estar comprometido su par libre en la resonancia pierde casi toda su basicidad.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Anillo bencénico como módulo farmacofórico en antiinflamatorios no esteroidales (AINE)',
    context:
      'En el diseño de fármacos como ibuprofeno, naproxeno y diclofenaco, los núcleos aromáticos (benceno o naftaleno) ocupan cavidades hidrofóbicas de la enzima ciclooxigenasa (COX). Un estudiante propone reemplazar el anillo aromático por un ciclohexadieno conjugado para “mejorar la flexibilidad molecular”.',
    analysis:
      'Un ciclohexadieno posee un carbono sp³ que interrumpe la conjugación continua (es no aromático), pierde la energía de estabilización de ~152 kJ/mol y exhibe mayor vulnerabilidad a oxidación metabólica y polimerización. Además, su geometría alabeada altera el acoplamiento π-π y la orientación precisa del grupo ácido carboxílico en el sitio activo.',
    decision:
      'Conservar la planaridad aromática o considerar bioisósteros igualmente aromáticos (como tiofeno o piridina) verificando siempre estabilidad química, solubilidad y perfil metabólico en etapas de evaluación preclínica.',
  },
  commonErrors: [
    [
      'Suponer que cualquier molécula con 4n electrones π es automáticamente anti-aromática.',
      'Verifica primero la planitud y la conjugación total. El ciclooctatetraeno tiene 8 e⁻ π, pero es no aromático porque se pliega en conformación de tina para evitar el solapamiento desestabilizante.',
    ],
    [
      'Sumar todos los pares libres de un heteroátomo al conteo de Hückel.',
      'Cada átomo aporta como máximo un orbital p (y hasta 2 e⁻) al anillo. En el furano solo uno de los dos pares libres del oxígeno entra en conjugación; en la piridina ninguno.',
    ],
    [
      'Representar el benceno como dos isómeros distintos que “oscilan” rápidamente en equilibrio.',
      'Las estructuras de Kekulé no existen por separado: no se usa flecha de equilibrio (⇌) sino flecha de resonancia (↔) para describir un único híbrido simétrico con enlaces de ~1,39 Å.',
    ],
  ],
  practice: [
    [
      'Aplica los cuatro criterios de Hückel al catión tropilio (C₇H₇⁺) y justifica su estabilidad relativa.',
      'Es cíclico (7 carbonos), plano, completamente conjugado (6 carbonos sp² con enlaces dobles y 1 carbono sp² con orbital p vacío) y contiene 6 e⁻ π (4·1 + 2 = 6). Por tanto es aromático y puede aislarse en sales estables como el bromuro de tropilio.',
    ],
    [
      'Explica por qué el 1,3-ciclopentadieno presenta un pKₐ cercano a 16, mucho menor que el de un alcano típico (~50).',
      'Al perder un protón del carbono sp³, el par de electrones generado permite rehibridar ese carbono a sp², creando un anión cíclico, plano y conjugado de 6 e⁻ π (aromático). La gran estabilización de la base conjugada desplaza favorablemente el equilibrio ácido-base.',
    ],
    [
      'Calcula el IDH del ibuprofeno (C₁₃H₁₈O₂) y asigna las insaturaciones a sus rasgos estructurales principales.',
      'IDH = (2·13 + 2 − 18)/2 = 10/2 = 5. El ibuprofeno contiene un anillo bencénico (1 anillo + 3 enlaces π = 4 insaturaciones) más un grupo ácido carboxílico (−COOH, 1 enlace π C=O), sumando exactamente 5.',
    ],
  ],
  unitSummary:
    'La aromaticidad emerge de la conjugación cíclica plana de 4n + 2 electrones π (regla de Hückel), que llena completamente los orbitales enlazantes del anillo y confiere ~152 kJ/mol de estabilización al benceno, diferenciando sistemas aromáticos, anti-aromáticos (4n) y no aromáticos.',
  takeaway:
    'Un buen análisis aromático comprueba cuatro filtros en orden: ciclo, planitud, conjugación ininterrumpida y conteo exacto de electrones π.',
  feedback:
    'Si puedes distinguir en segundos el papel del par libre en piridina versus pirrol y justificar el caso del ciclooctatetraeno, dominas la base electrónica de la química aromática.',
  sources: [SRC_AROM, SRC_UCHILE],
};

const u1Ch2: Lesson = {
  organicVisual: 'eas_substituent_map',
  goal: 'Describir el mecanismo general de sustitución aromática electrofílica (SEAr), predecir velocidad relativa y orientación (orto/para vs. meta) según efectos inductivos y resonantes, y diseñar secuencias sencillas de síntesis aromática.',
  opening:
    'Como el anillo aromático actúa como un nucleófilo rico en electrones π pero resiste perder su aromaticidad, su reacción característica es la sustitución aromática electrofílica (SEAr): un electrófilo fuerte (E⁺) reemplaza a un hidrógeno del anillo sin destruir el sexteto final. Esta estrategia permite construir esqueletos de fármacos como el paracetamol, las sulfonamidas y los anestésicos tipo éster.',
  sections: [
    [
      '1. Mecanismo en dos etapas y el intermediario arenio (complejo σ)',
      'La SEAr procede en dos pasos principales. En la primera etapa —determinante de la velocidad—, el anillo aromático ataca al electrófilo fuerte E⁺ formando un enlace σ C–E y generando un carbocatión estabilizado por resonancia llamado ion arenio o complejo σ. Esta etapa es endotérmica y tiene una barrera de activación elevada porque rompe temporalmente la aromaticidad del benceno.',
      'En la segunda etapa, una base presente en el medio extrae el protón unido al mismo carbono sp³ que capturó al electrófilo, devolviendo el par electrónico al sistema π y restaurando la aromaticidad. Al ser fuertemente exotérmica y rápida, explica por qué las reacciones clásicas —bromación (Br₂/FeBr₃), nitración (HNO₃/H₂SO₄), sulfonación (SO₃/H₂SO₄), alquilación y acilación de Friedel-Crafts (RCl o RCOCl / AlCl₃)— terminan en sustitución y no en adición.',
    ],
    [
      '2. Efectos inductivo y resonante: activantes, desactivantes y orientación',
      'Cuando el anillo ya posee un sustituyente, este modifica tanto la velocidad de reacción como la regioselectividad según dos fuerzas electrónicas. El efecto inductivo (I) opera a través de enlaces σ según la electronegatividad: −I retira densidad electrónica (ej. −NO₂, −CF₃, −Cl) y +I la dona levemente (ej. −CH₃). El efecto resonante o mesomérico (M) opera mediante orbitales p: +M dona un par libre hacia el anillo (ej. −OH, −NH₂, −OCH₃, −NHCOCH₃) y −M extrae densidad π hacia un enlace múltiple electronegativo (ej. −NO₂, −CHO, −COOH, −CN).',
      'Los sustituyentes activantes (+M dominante o +I/hiperconjugación) estabilizan la carga positiva del complejo σ, bajan la energía de activación y orientan el ataque a las posiciones orto y para, donde una estructura resonante adicional aloja la carga directamente sobre el carbono unido al grupo donador. Los desactivantes fuertes (−I y −M, como −NO₂ o −SO₃H) desestabilizan el anillo y orientan a meta porque las vías orto y para generan una forma resonante muy desfavorable con carga positiva adyacente al sustituyente atractor.',
      'Los halógenos (−F, −Cl, −Br, −I) constituyen el caso pedagógico clave: su elevada electronegatividad (−I) frena la velocidad global respecto al benceno (son desactivantes débiles), pero sus pares libres (+M débil) estabilizan selectivamente los complejos σ orto y para. Por eso dirigen orto/para siendo desactivantes.',
    ],
    [
      '3. Síntesis secuencial, acilación de Friedel-Crafts y limitaciones',
      'El orden en que se introducen los sustituyentes define el isómero mayoritario. Por ejemplo, para obtener ácido m-nitrobenzoico desde tolueno se oxida primero el metilo a −COOH (director meta) y luego se nitra; si se invierte el orden, el −CH₃ orientaría el nitro a orto/para. Asimismo, la alquilación de Friedel-Crafts padece polialquilaciones (el producto alquilo es más reactivo que el benceno de partida) y reordenamientos de carbocatión.',
      'La acilación de Friedel-Crafts resuelve ambos problemas: el grupo acilo (R−C=O) es desactivante (evita polisustituciones) y el ion acilio no se reordena. Tras la acilación, el carbonilo puede reducirse selectivamente al grupo alquilo lineal deseado (por ejemplo, mediante reducción de Clemmensen o Wolff-Kishner), una estrategia recurrente en la preparación de intermedios farmacéuticos.',
    ],
  ],
  table: {
    caption: 'Clasificación de sustituyentes aromáticos en SEAr',
    rows: [
      ['Grupo funcional', 'Balance electrónico y velocidad', 'Orientación predominante'],
      ['−OH, −NH₂, −OR', '+M fuerte domina sobre −I · Activante fuerte', 'Orto y para (riesgo de polisustitución si no se atenúa).'],
      ['−NHCOCH₃, −OCOR', '+M moderado (atenuado por el carbonilo) · Activante moderado', 'Orto y para (mayor control estérico en para).'],
      ['−CH₃, −R (alquilo)', '+I e hiperconjugación · Activante débil', 'Orto y para (más rápido que benceno).'],
      ['−Cl, −Br, −F, −I', '−I fuerte supera a +M débil · Desactivante débil', 'Orto y para (excepción clásica velocidad vs. orientación).'],
      ['−NO₂, −CN, −COOH, −CHO', '−I y −M fuertes · Desactivante fuerte', 'Meta (no proceden en Friedel-Crafts).'],
    ],
  },
  examples: [
    [
      'Ejemplo 1: Síntesis dirigida de p-nitroacetanilida sin polisustitución ni mezcla caótica',
      [
        'Se parte de anilina (−NH₂). Si se nitra directamente en medio ácido fuerte, ocurren dos problemas: oxidación de la anilina y protonación del grupo amino a anilinio (−NH₃⁺), que es fuertemente desactivante y orienta a meta.',
        'Solución sintética: proteger y modular el grupo amino mediante acetilación con anhídrido acético para formar acetanilida (−NHCOCH₃).',
        'El par libre del nitrógeno queda parcialmente comprometido en resonancia con el carbonilo: el anillo sigue siendo activante moderado y director orto/para, y el volumen estérico del grupo acetamido favorece ampliamente la posición para.',
        'Finalmente se nitra con HNO₃/H₂SO₄ obteniendo p-nitroacetanilida de forma limpia; si se requiere p-nitroanilina, se hidroliza la amida en el paso final.',
      ],
    ],
    [
      'Ejemplo 2: Comparación de rutas para preparar ácido m-bromobenzoico vs. ácido p-bromobenzoico desde tolueno',
      [
        'Objetivo A — ácido p-bromobenzoico: primero se broma el tolueno (Br₂/FeBr₃). Como −CH₃ es director orto/para, se separa el isómero p-bromotolueno. Luego se oxida el metilo (KMnO₄ caliente) a −COOH.',
        'Objetivo B — ácido m-bromobenzoico: se invierte el orden. Primero se oxida el tolueno a ácido benzoico; el grupo −COOH es desactivante y director meta.',
        'Al bromar después el ácido benzoico (en condiciones más enérgicas por la desactivación), el bromo ingresa predominantemente en la posición meta.',
        'Lección: en síntesis aromática, la secuencia de transformaciones determina la conectividad final del anillo.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Diseño de la ruta industrial del paracetamol (N-acetil-p-aminofenol)',
    context:
      'El paracetamol posee un anillo bencénico 1,4-disustituido con un grupo fenólico (−OH) y una amida (−NHCOCH₃). En una propuesta académica se plantea obtener el patrón para nitrando fenol y luego reduciendo y acetilando el grupo nitro.',
    analysis:
      'El fenol es un activante tan potente (+M muy intenso) que al nitrarse forma una mezcla apreciable de isómeros orto y para, además de posibles productos polinitrados u oxidados. Controlar selectividad estéreo y electrónica es clave para minimizar impurezas tóxicas como el 4-aminofenol residual o derivados orto.',
    decision:
      'En procesos reales se prefieren rutas selectivas de alta pureza (p. ej., acilación de fenol seguida de oxima/transposición de Beckmann o nitración controlada con separación estricta), verificando pureza e identidad cromatográfica y espectroscópica según farmacopea.',
  },
  commonErrors: [
    [
      'Clasificar a los halógenos (−Cl, −Br) como orientadores meta por ser desactivantes.',
      'Recuerda separar velocidad (gobernada por −I global) de orientación (gobernada por estabilización +M en el complejo σ orto/para).',
    ],
    [
      'Intentar realizar una alquilación o acilación de Friedel-Crafts sobre nitrobenceno.',
      'Los anillos fuertemente desactivados (con −NO₂, −CF₃, −NR₃⁺ o −SO₃H) no reaccionan en condiciones de Friedel-Crafts; requieren primero reducir o transformar el grupo atractor.',
    ],
    [
      'Olvidar que en medio ácido fuerte las aminas aromáticas (−NH₂) se protonan a −NH₃⁺.',
      'El grupo amonio pierde su par libre y se vuelve atractor fuerte (−I), cambiando la orientación de orto/para a meta.',
    ],
  ],
  practice: [
    [
      'Ordena de mayor a menor velocidad frente a la nitración (HNO₃/H₂SO₄): anisol, benceno, clorobenceno y nitrobenceno.',
      'Anisol (−OCH₃, activante fuerte +M) > benceno (referencia) > clorobenceno (−Cl, desactivante débil −I) > nitrobenceno (−NO₂, desactivante fuerte −I/−M).',
    ],
    [
      'Explica por qué la bromación del tolueno ocurre con mayor facilidad que la del benceno, pero la alquilación directa de benceno con 1-cloropropano produce mayoritariamente isopropilbenceno.',
      'El −CH₃ dona densidad (+I/hiperconjugación) y estabiliza el complejo σ del tolueno. En la alquilación de Friedel-Crafts, el carbocatión primario (1-propilo) se reordena rápidamente mediante migración de hidruro hacia el carbocatión secundario (isopropilo), mucho más estable.',
    ],
    [
      'Indica cuál es la posición preferente de una nueva nitración en el 4-metoxibenzonitrilo (anillo con −OCH₃ en C1 y −CN en C4) y justifícalo.',
      'Cuando compiten un activante fuerte y un desactivante, domina el activante: −OCH₃ dirige orto/para respecto a C1. Como la posición para (C4) ya está ocupada por −CN, el grupo nitro ingresa mayoritariamente en C2 (orto al −OCH₃ y meta al −CN, reforzando ambas directrices).',
    ],
  ],
  unitSummary:
    'La SEAr sustituye un hidrógeno por un electrófilo pasando por un complejo σ catiónico; los grupos +M/+I activan y orientan orto/para, −I/−M desactivan y orientan meta, y los halógenos constituyen la excepción desactivante-orto/para.',
  takeaway:
    'Antes de proponer una reacción aromática, pregunta siempre: ¿qué grupo domina la velocidad?, ¿dónde estabiliza mejor el complejo σ? y ¿hay grupos protonables o compatibles con el reactivo?',
  feedback:
    'Al dominar el balance entre efecto inductivo y resonante, puedes planificar rutas aromáticas sin contradicciones mecanísticas ni mezclas indeseadas.',
  sources: [SRC_EAS, SRC_AROM],
};

// ---------------------------------------------------------------------------
// UNIDAD 2 — CARBONILOS (Semanas 5–8)
// ---------------------------------------------------------------------------

const u2Ch1: Lesson = {
  organicVisual: 'carbonyl_reactivity',
  goal: 'Explicar la polaridad electrónica del grupo carbonilo (C=O), comparar la reactividad de aldehídos y cetonas, y aplicar los mecanismos de adición nucleofílica (hidratación, hemiacetales/acetales, iminas y reducción con hidruros).',
  opening:
    'El doble enlace carbono-oxígeno (C=O) es el eje de la reactividad orgánica moderna. Por la mayor electronegatividad del oxígeno, el carbono carbonílico presenta geometría trigonal plana (sp²) y marcada densidad de carga positiva (δ⁺), convirtiéndose en un blanco electrófilo accesible tanto para nucleófilos de laboratorio como para cofactores biológicos (NADH, lisinas enzimáticas).',
  sections: [
    [
      '1. Estructura polar y por qué los aldehídos superan a las cetonas en reactividad',
      'En aldehídos (R–CHO) y cetonas (R–CO–R’), el ataque de un nucleófilo (Nu⁻) sobre el carbono C=O desplaza el par electrónico π hacia el oxígeno, formando un intermediario tetraédrico alcóxido (sp³) que se protona en un paso posterior. A diferencia de los derivados de ácido, ni el hidruro (H⁻) ni un carbanión (R⁻) son buenos grupos salientes; por eso aldehídos y cetonas experimentan adición nucleofílica neta en lugar de sustitución.',
      'Dos factores explican que un aldehído reaccione más rápido que una cetona análoga. Primero, el factor estérico: pasar de un entorno sp² (120°) a un intermediario tetraédrico sp³ (109,5°) acerca los sustituyentes; el pequeño átomo de hidrógeno genera menos repulsión que un segundo grupo alquilo. Segundo, el factor electrónico: los grupos alquilo ejercen donación inductiva (+I) que atenúa ligeramente la carga δ⁺ del carbono carbonílico y reduce su electrofilia.',
    ],
    [
      '2. Adiciones clave con oxígeno y nitrógeno: acetales, iminas y estabilidad',
      'Con agua en medio ácido o básico, el equilibrio genera hidratos (dioles geminales), muy favorecido en aldehídos pequeños o con grupos fuertemente atractores (como el cloral). Con alcoholes en catálisis ácida, un aldehído o cetona forma primero un hemiacetal y luego, tras pérdida reversible de agua, un acetal (C(OR)₂). Esta química explica la ciclación intramolecular de monosacáridos como la glucosa y la función de los acetales como grupos protectores estables frente a bases y nucleófilos fuertes.',
      'Con aminas primarias (RNH₂) bajo pH levemente ácido (≈4–5), el intermediario carbinolamina pierde agua para formar una imina (base de Schiff, C=N−R). El control del pH es delicado: demasiado ácido protona la amina anulando su nucleofilia; demasiado básico impide protonar el −OH saliente. En bioquímica y farmacia, la formación reversible de iminas gobierna procesos como la unión de piridoxal fosfato (vitamina B₆) a enzimas y la glicación no enzimática de proteínas.',
    ],
    [
      '3. Reducción con hidruros y condensación aldólica',
      'La adición de equivalentes de hidruro transforma aldehídos en alcoholes primarios y cetonas en alcoholes secundarios. El borohidruro de sodio (NaBH₄) es un reductor suave y quimioselectivo que reduce aldehídos y cetonas sin afectar ésteres ni amidas; en contraste, el hidruro de litio y aluminio (LiAlH₄) es mucho más reactivo y reduce casi todos los grupos carbonílicos (exigiendo disolvente anhidro).',
      'Además de actuar como electrófilos, los aldehídos y cetonas con hidrógenos α son débilmente ácidos (pKₐ ≈ 19–20 para cetonas simples) porque el anión enolato resultante se estabiliza por resonancia entre carbono y oxígeno. En presencia de base o ácido, un enolato ataca al carbonilo de otra molécula en la condensación aldólica, formando enlaces carbono-carbono esenciales para la síntesis de esqueletos complejos.',
    ],
  ],
  table: {
    caption: 'Comparación mecanística entre aldehídos, cetonas y principales reacciones de adición',
    rows: [
      ['Tipo de reacción', 'Reactivos y condición', 'Producto e importancia'],
      ['Formación de hemiacetal / acetal', 'ROH (exceso) / H⁺ anhidro', 'Acetal estable en base; ciclación de azúcares y protección temporal de C=O.'],
      ['Formación de imina', 'RNH₂ / pH controlado (~4–5)', 'Enlace C=N reversible; base de Schiff en enzimas y profármacos lábiles al pH.'],
      ['Reducción selectiva', 'NaBH₄ en MeOH/EtOH', 'Alcohol 1° (desde aldehído) o 2° (desde cetona) sin reducir ésteres ni amidas.'],
      ['Reducción fuerte', 'LiAlH₄ en éter anhidro, luego H₃O⁺', 'Reduce aldehídos, cetonas, ésteres, ácidos y amidas (no selectivo).'],
      ['Adición aldólica', 'Base (NaOH dil.) + H en carbono α', 'β-hidroxialdehído/cetona que deshidrata a sistema α,β-insaturado.'],
    ],
  },
  examples: [
    [
      'Ejemplo 1: Selección de reductor quimioselectivo para un β-cetoéster',
      [
        'Se desea reducir únicamente la cetona del acetato de 3-oxobutanoato de etilo (CH₃COCH₂COOCH₂CH₃) para obtener un β-hidroxiéster sin tocar el grupo éster.',
        'Evaluación de reactivos: LiAlH₄ atacaría tanto la cetona como el éster, produciendo un diol (butano-1,3-diol).',
        'NaBH₄ en etanol a baja temperatura aporta un hidruro menos nucleofílico y se detiene exclusivamente en la reducción del carbonilo más electrófilo (la cetona).',
        'Resultado: se forma 3-hidroxibutanoato de etilo con alta selectividad, preservando intacta la función éster.',
      ],
    ],
    [
      'Ejemplo 2: Optimización del pH en la síntesis de una imina a partir de benzaldehído y anilina',
      [
        'El mecanismo consta de dos fases sensibles al pH: ataque nucleofílico de la amina al C=O y deshidratación del intermediario carbinolamina.',
        'Si se trabaja a pH = 1, casi toda la anilina (pKₐH ≈ 4,6) se encuentra protonada como PhNH₃⁺ sin par libre, bloqueando la primera etapa.',
        'Si se trabaja a pH = 10, la amina está libre pero el grupo −OH de la carbinolamina no logra protonarse a −OH₂⁺, deteniendo la deshidratación.',
        'Conclusión: la velocidad máxima se alcanza alrededor de pH 4–5 (curva en campana), donde coexiste suficiente amina libre y suficiente catálisis ácida.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Inestabilidad de un profármaco con función acetal frente al pH gástrico',
    context:
      'En el desarrollo de un analgésico experimental se enmascara temporalmente un grupo aldehído como acetal cíclico para mejorar la tolerancia local durante el almacenamiento en solución neutra.',
    analysis:
      'Los acetales son extraordinariamente estables a pH neutro o básico, pero se hidrolizan con rapidez en medio ácido acuoso (H₃O⁺) regenerando el aldehído y el alcohol. En el estómago humano (pH 1–2), la hidrólisis liberaría prematuramente el aldehído antes de la absorción intestinal.',
    decision:
      'Evaluar recubrimiento entérico para proteger el acetal en la fase gástrica o rediseñar el profármaco hacia un grupo funcional de hidrólisis enzimática controlada (esterasas plasmáticas) en lugar de hidrólisis ácida espontánea.',
  },
  commonErrors: [
    [
      'Predecir sustitución nucleofílica desplazando H⁻ o CH₃⁻ desde un aldehído o cetona.',
      'El hidruro (H⁻) y los carbaniones son bases extremadamente fuertes y pésimos grupos salientes; en aldehídos y cetonas el intermediario tetraédrico se protona y queda como producto de adición.',
    ],
    [
      'Confundir un éter con un acetal o hemiacetal.',
      'En un acetal dos átomos de oxígeno están unidos al MISMO carbono central (R₂C(OR’)₂); en un éter simple cada carbono soporta a lo sumo un oxígeno.',
    ],
    [
      'Usar agua o alcoholes como disolvente con LiAlH₄.',
      'El LiAlH₄ reacciona violentamente con protones ácidos liberando H₂ inflamable; exige siempre disolventes apróticos anhidros (THF o éter dietílico seco).',
    ],
  ],
  practice: [
    [
      'Justifica por qué el formaldehído (HCHO) se encuentra casi completamente hidratado en solución acuosa, mientras que la acetona (CH₃COCH₃) apenas lo está (<1%).',
      'En el formaldehído dos hidrógenos pequeños implican mínimo impedimento estérico y nula donación +I, maximizando la electrofilia del C=O y estabilizando el hidrato tetraédrico. En la acetona ambos metilos donan densidad (+I) y aumentan la repulsión estérica en el producto sp³.',
    ],
    [
      '¿Qué reactivo permite transformar exclusivamente un aldehído en alcohol primario en presencia de un éster, y por qué funciona?',
      'NaBH₄ en metanol o etanol. Su reactividad moderada permite transferir hidruro al carbonilo más electrófilo del aldehído sin poseer fuerza suficiente para reducir el éster estabilizado por resonancia.',
    ],
    [
      'Indica si un acetal cíclico es estable en NaOH acuoso (1 M) y en HCl acuoso (1 M), explicando mecanísticamente la diferencia.',
      'Es estable en NaOH acuoso porque el alcóxido (−OR) es mal grupo saliente y no existe catálisis para protonarlo. Se hidroliza rápidamente en HCl acuoso porque la protonación del oxígeno convierte −OR en un buen grupo saliente (−ROH), favoreciendo la formación del ion oxocarbenio intermediario.',
    ],
  ],
  unitSummary:
    'Aldehídos y cetonas sufren adición nucleofílica por carecer de buenos grupos salientes; los aldehídos son más reactivos por razones estéricas y electrónicas, y la formación reversible de acetales e iminas es clave en química biológica y farmacéutica.',
  takeaway:
    'Cuando veas C=O unido solo a H o C, piensa en adición nucleofílica; evalúa primero impedimento estérico, catálisis ácido-base y selectividad del reactivo.',
  feedback:
    'Comprender la geometría del intermediario tetraédrico y la curva de pH en iminas conecta directamente la orgánica sintética con el metabolismo y la estabilidad de fármacos.',
  sources: [SRC_ALD_KET, SRC_UCHILE],
};

const u2Ch2: Lesson = {
  goal: 'Analizar la estructura, acidez y reactividad relativa de ácidos carboxílicos y sus derivados (cloruros de acilo, anhídridos, ésteres y amidas) mediante el mecanismo de adición-eliminación o sustitución nucleofílica acílica.',
  opening:
    'Cuando el carbono carbonílico está unido a un heteroátomo electronegativo (Cl, OCOR, OR, NR₂), el panorama cambia radicalmente: tras la adición del nucleófilo se recupera el doble enlace C=O expulsando al grupo saliente Z⁻. Esta sustitución nucleofílica acílica gobierna desde la síntesis industrial del ácido acetilsalicílico hasta la hidrólisis enzimática de enlaces éster y la excepcional longevidad metabólica de los enlaces amídicos.',
  sections: [
    [
      '1. Acidez de los ácidos carboxílicos y estabilidad por resonancia del carboxilato',
      'Los ácidos carboxílicos (pKₐ ≈ 4–5) son aproximadamente 10¹¹ veces más ácidos que los alcoholes (pKₐ ≈ 16). Aunque ambos desprotonan sobre un átomo de oxígeno, el anión carboxilato (RCOO⁻) deslocaliza exactamente la carga negativa por resonancia entre dos átomos de oxígeno equivalentes. Los sustituyentes inductivamente atractores cercanos al grupo carboxilo (como −Cl o −CF₃) estabilizan aún más el anión y reducen el pKₐ (por ejemplo, ácido tricloroacético pKₐ ≈ 0,7 frente al acético pKₐ ≈ 4,76).',
      'Esta acidez moderada tiene consecuencias biofarmacéuticas inmediatas mediante la ecuación de Henderson-Hasselbalch: en el estómago (pH ~2), un ácido débil tipo benzoico o ibuprofeno (pKₐ ≈ 4,2–4,9) predomina en su forma neutra no ionizada (lipofílica, favorable para difusión pasiva). En plasma (pH 7,4) o duodeno alcalino predomina como anión carboxilato, aumentando notablemente su solubilidad acuosa.',
    ],
    [
      '2. Orden de reactividad y mecanismo de sustitución nucleofílica acílica',
      'La sustitución acílica ocurre en dos pasos: (1) adición del nucleófilo formando un intermediario tetraédrico y (2) colapso del intermediario con expulsión del grupo saliente Z⁻. La velocidad global obedece a la sinergia entre donación resonante (+M) del grupo Z hacia el carbonilo (que estabiliza el sustrato inicial y baja su electrofilia) y la capacidad de Z⁻ como grupo saliente (inversamente proporcional a su basicidad).',
      'De ello emerge una jerarquía fundamental: cloruro de acilo > anhídrido > éster > amida > ion carboxilato. Como regla práctica, cualquier derivado más reactivo puede transformarse directamente en uno menos reactivo (por ejemplo, cloruro de acilo o anhídrido → éster o amida). El camino inverso requiere activación previa (como convertir un ácido carboxílico en cloruro de acilo con SOCl₂ o emplear reactivos de acoplamiento en síntesis de péptidos).',
    ],
    [
      '3. Ésteres frente a amidas en estabilidad farmacéutica e hidrólisis',
      'Los ésteres son susceptibles a hidrólisis ácida reversible (esterificación de Fischer en sentido inverso) y a hidrólisis básica irreversible o saponificación (porque la etapa final convierte el ácido en carboxilato no electrófilo). In vivo, las esterasas plasmáticas los escinden en segundos o minutos, propiedad explotada para diseñar profármacos como el enalapril o anestésicos de acción corta como la procaína.',
      'En las amidas, el nitrógeno (menos electronegativo que el oxígeno) dona intensamente su par libre por resonancia, otorgando carácter parcial de doble enlace C–N (~40%) y restringiendo la libre rotación. Además, R₂N⁻ es un pésimo grupo saliente. Esta estabilidad extraordinaria explica por qué la lidocaína (amida) dura mucho más en circulación y genera menor incidencia de alergias por metabolito PABA que la procaína (éster), y por qué los enlaces peptídicos sostienen la estructura proteica.',
    ],
  ],
  table: {
    caption: 'Comparación de derivados de ácido carboxílico en sustitución nucleofílica acílica',
    rows: [
      ['Derivado (R–CO–Z)', 'Grupo saliente y resonancia', 'Reactividad y ejemplo farmacéutico'],
      ['Cloruro de acilo (Cl)', 'Cl⁻ (excelente) · Mínima resonancia +M', 'Muy alta · Reactivo de síntesis; inestable frente a humedad.'],
      ['Anhídrido (OCOR)', 'RCOO⁻ (muy bueno) · Estabilizado por resonancia', 'Alta · Anhídrido acético en la síntesis de ácido acetilsalicílico.'],
      ['Éster (OR)', 'RO⁻ (pobre/moderado) · Resonancia moderada', 'Moderada · Hidrolizado por esterasas (procaína, profármacos).'],
      ['Amida (NR₂)', 'R₂N⁻ (pésimo) · Resonancia muy fuerte', 'Baja · Alta estabilidad plasmática (lidocaína, paracetamol, péptidos).'],
    ],
  },
  examples: [
    [
      'Ejemplo 1: Estado de ionización del ácido benzoico (pKₐ = 4,2) a pH gástrico (2,0) y plasmático (7,4)',
      [
        'Se emplea la relación pH = pKₐ + log([A⁻]/[HA]). Por tanto, [A⁻]/[HA] = 10^(pH − pKₐ).',
        'A pH gástrico = 2,0: [A⁻]/[HA] = 10^(2,0 − 4,2) = 10^(−2,2) ≈ 0,0063. La fracción no ionizada es 1/(1 + 0,0063) ≈ 99,4%.',
        'A pH plasmático = 7,4: [A⁻]/[HA] = 10^(7,4 − 4,2) = 10^(3,2) ≈ 1585. La fracción ionizada (carboxilato) es 1585/1586 ≈ 99,94%.',
        'Interpretación: en el estómago el ácido se encuentra casi neutro (mayor permeación de membrana); en plasma está ionizado (alta solubilidad acuosa y “atrapamiento iónico”).',
      ],
    ],
    [
      'Ejemplo 2: Comparación de vías sintéticas para preparar una amida a partir de ácido carboxílico',
      [
        'Si se mezcla directamente un ácido carboxílico (RCOOH) con una amina (R’NH₂) a temperatura ambiente, no ocurre sustitución acílica.',
        'En su lugar sucede una reacción ácido-base instantánea: RCOOH + R’NH₂ → RCOO⁻ + R’NH₃⁺, formando una sal inactiva (el carboxilato es pobre electrófilo y el amonio carece de par libre).',
        'Para obtener la amida se activa primero el ácido transformándolo en cloruro de acilo con cloruro de tionilo (SOCl₂) o en anhídrido.',
        'Después se hace reaccionar el derivado activado con la amina (en exceso o con base auxiliar) obteniendo eficientemente la amida buscada.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Anestésicos locales tipo éster (procaína) vs. tipo amida (lidocaína)',
    context:
      'Dos pacientes requieren anestesia local odontológica; uno presenta antecedente de reacción alérgica al ácido p-aminobenzoico (PABA) y ambos necesitan una duración clínica predecible.',
    analysis:
      'La procaína contiene un enlace éster que las pseudocolinesterasas plasmáticas hidrolizan con rapidez liberando PABA (asociado a reacciones de hipersensibilidad). La lidocaína reemplaza el enlace éster por una amida impedida estéricamente por dos metilos orto, lo que reduce drásticamente la hidrólisis hepática/plasmática y evita la formación de PABA.',
    decision:
      'Reconocer la relación estructura-estabilidad: los enlaces éster favorecen depuración rápida (útil en profármacos o acción ultracorta), mientras que los enlaces amida brindan mayor vida media y menor alergenicidad.',
  },
  commonErrors: [
    [
      'Asumir que ácido carboxílico + amina producen espontáneamente una amida en frío.',
      'Primero ocurre la reacción ácido-base más rápida formando la sal carboxilato de amonio; se necesita activación química (SOCl₂ o reactivos de acoplamiento) o calentamiento intenso.',
    ],
    [
      'Pensar que el cloruro de acilo es más reactivo solo por ser un “buen grupo saliente” y olvidar el paso de adición.',
      'La etapa determinante suele ser la adición nucleofílica: el efecto −I del cloro y su débil solapamiento π también hacen que el carbono C=O inicial sea mucho más electrófilo.',
    ],
    [
      'Confundir la hidrólisis ácida reversible de un éster con la saponificación básica.',
      'La saponificación consume un mol estequiométrico de base y se vuelve irreversible al final porque el ácido formado se desprotona instantáneamente a ion carboxilato.',
    ],
  ],
  practice: [
    [
      'Ordena de menor a mayor pKₐ: ácido acético, ácido cloroacético y ácido tricloroacético, explicando el fundamento.',
      'Ácido tricloroacético (~0,7) < ácido cloroacético (~2,9) < ácido acético (~4,76). Cuantos más átomos de cloro electronegativos haya, mayor efecto inductivo −I que estabiliza la carga negativa del anión carboxilato y aumenta la acidez.',
    ],
    [
      '¿Qué reactivos permiten sintetizar ácido acetilsalicílico (aspirina) a partir de ácido salicílico? ¿Por qué reacciona el −OH fenólico y no el −COOH?',
      'Anhídrido acético con catálisis ácida (p. ej. H₃PO₄ o H₂SO₄). El −OH fenólico actúa como nucleófilo sobre el carbonilo electrófilo del anhídrido (sustitución nucleofílica acílica), formando un éster y liberando ácido acético.',
    ],
    [
      'Explica por qué las amidas presentan una barrera rotacional apreciable alrededor del enlace C–N.',
      'La resonancia del par libre del nitrógeno con el carbonilo genera una estructura dipolar con doble enlace C=N y carga negativa en oxígeno. Ese carácter parcial de doble enlace confiere rigidez planar e impide la libre rotación.',
    ],
  ],
  unitSummary:
    'La acidez carboxílica nace de la resonancia del carboxilato; en los derivados de ácido, la reactividad en sustitución nucleofílica acílica disminuye en el orden cloruro de acilo > anhídrido > éster > amida, explicando la labilidad de ésteres y la robustez de amidas.',
  takeaway:
    'La reactividad acílica siempre combina dos preguntas: ¿cuán electrófilo es el carbono C=O inicial? y ¿cuán estable es el grupo Z⁻ que debe salir?',
  feedback:
    'Con este marco entiendes sin memorizar mecánicamente la esterificación, la saponificación, la estabilidad de la lidocaína y el diseño de profármacos.',
  sources: [SRC_ACIDS, SRC_DERIV],
};

// ---------------------------------------------------------------------------
// UNIDAD 3 — ESTEREOQUÍMICA Y HETEROCICLOS (Semanas 9–12)
// ---------------------------------------------------------------------------

const u3Ch1: Lesson = {
  organicVisual: 'stereochemistry_chirality',
  goal: 'Explicar la estructura electrónica y basicidad de aminas alifáticas, aromáticas y heterociclos nitrogenados mediante pKₐH, y relacionar su ionización dependiente del pH con la farmacocinética y la interacción receptorial.',
  opening:
    'Casi tres de cada cuatro medicamentos de uso clínico contienen al menos un átomo de nitrógeno, muchas veces como amina o heterociclo aromático. La disponibilidad del par libre de ese nitrógeno determina simultáneamente su basicidad en agua, su estado de protonación en sangre o intestino y su capacidad para anclarse mediante puentes salinos a receptores adrenérgicos, opioides o antihistamínicos.',
  sections: [
    [
      '1. Aminas y escala cuantitativa de basicidad (pKₐH)',
      'Las aminas derivan formalmente del amoníaco al reemplazar uno, dos o tres hidrógenos por grupos alquilo o arilo (primarias, secundarias y terciarias). Su basicidad se expresa convencionalmente mediante el pKₐ del ácido conjugado (ion amonio, pKₐH): cuanto mayor es el pKₐH, más estable es el catión protonado y más fuerte es la base neutra.',
      'Las aminas alifáticas típicas presentan pKₐH entre 10 y 11 porque los grupos alquilo estabilizan levemente el catión amonio (+I) y el par libre reside localizado en un orbital sp³ disponible. En fase gaseosa el orden de basicidad es 3° > 2° > 1°, pero en solución acuosa la solvatación por puentes de hidrógeno invierte el orden haciendo que las aminas secundarias y primarias (p. ej. dietilamina o etilamina) superen ligeramente a algunas terciarias estéricamente impedidas.',
      'En marcado contraste, la anilina posee un pKₐH ≈ 4,6 (cerca de un millón de veces menos básica que la etilamina). Esto se debe a que el par libre del nitrógeno se deslocaliza por resonancia hacia las posiciones orto y para del anillo bencénico; al protonarse la anilina se pierde toda esa estabilización resonante. Sustituyentes donadores (+M) en para aumentan la basicidad de anilinas, mientras que atractores (−NO₂) la desploman.',
    ],
    [
      '2. Heterociclos aromáticos nitrogenados: piridina frente a pirrol e imidazol',
      'En los heterociclos de 6 miembros como la piridina (pKₐH ≈ 5,2), el nitrógeno es sp² y su par libre ocupa un orbital sp² en el plano del anillo, perpendicular a los orbitales p aromáticos. Por tanto, puede captar un protón sin destruir el sexteto aromático. Es menos básica que una amina alifática (~10,7) porque el mayor carácter s (33% frente a 25% en sp³) retiene el par libre más cerca del núcleo.',
      'En el pirrol (5 miembros, pKₐH ≈ −3,8), el par libre del nitrógeno ES el que completa los 6 electrones π del anillo; protonarlo destruiría la aromaticidad, por lo que prácticamente no es básico en agua. El imidazol (anillo de la histidina y de la histamina, pKₐH ≈ 7,0) combina ambos tipos de nitrógeno en un solo ciclo: un nitrógeno “tipo pirrol” que aporta el par al sexteto y otro “tipo piridina” cuyo par libre queda disponible. Esta arquitectura sitúa su pKₐH casi en pH fisiológico, haciéndolo un tampón y catalizador enzimático excepcional.',
    ],
    [
      '3. Relevancia farmacológica: absorción y selectividad de unión',
      'Muchos fármacos básicos (morfina, propranolol, lidocaína, clorfenamina) tienen valores de pKₐH entre 7,5 y 9,5. En el pH ácido gástrico (1–2) permanecen altamente protonados y solubles en agua, pero con baja difusión pasiva a través de membranas lipídicas. Al llegar al intestino delgado (pH 6–7,5) una fracción mayor se desprotona a base neutra, favoreciendo su absorción.',
      'Una vez en el sitio de acción, la fracción protonada (R₃NH⁺) suele formar un enlace iónico (puente salino) con un residuo de aspartato o glutamato del receptor, mientras que las regiones aromáticas o heterocíclicas aportan interacciones hidrofóbicas y π-π.',
    ],
  ],
  table: {
    caption: 'Basicidad comparada de aminas y heterociclos modelo (en agua, ~25 °C)',
    rows: [
      ['Compuesto', 'Hibridación / Par libre', 'pKₐH aprox. y comportamiento'],
      ['Etilamina (CH₃CH₂NH₂)', 'sp³ · Localizado y disponible', '10,7 · Base moderada; >99,9% protonada a pH 7,4.'],
      ['Imidazol (C₃H₄N₂)', '1 N tipo piridina + 1 N tipo pirrol', '7,0 · Cerca de pH fisiológico; clave en histidina/histamina.'],
      ['Piridina (C₅H₅N)', 'sp² · Orbital perpendicular al sistema π', '5,2 · Aromática y básica moderada; par libre accesible.'],
      ['Anilina (C₆H₅NH₂)', 'sp² parcial · Deslocalizado por resonancia', '4,6 · ~10⁶ veces menos básica que la etilamina.'],
      ['Pirrol (C₄H₅N)', 'sp² · Integrado al sexteto aromático', '−3,8 · No básico; protonarse rompe la aromaticidad.'],
    ],
  },
  examples: [
    [
      'Ejemplo 1: Fracción ionizada de etilamina (pKₐH = 10,7) frente a anilina (pKₐH = 4,6) a pH plasmático 7,4',
      [
        'Para una base B cuyo ácido conjugado es BH⁺: pH = pKₐH + log([B]/[BH⁺]), luego [BH⁺]/[B] = 10^(pKₐH − pH).',
        'Etilamina a pH 7,4: [BH⁺]/[B] = 10^(10,7 − 7,4) = 10^(3,3) ≈ 1995 → fracción protonada = 1995/1996 ≈ 99,95%.',
        'Anilina a pH 7,4: [BH⁺]/[B] = 10^(4,6 − 7,4) = 10^(−2,8) ≈ 0,00158 → fracción protonada ≈ 0,16% (99,84% neutra).',
        'Conclusión: la deslocalización resonante de la anilina invierte por completo el estado de carga dominante a pH fisiológico.',
      ],
    ],
    [
      'Ejemplo 2: Comparación de piridina (pKₐH = 5,2) en pH gástrico (2,0) versus plasma (7,4)',
      [
        'En estómago (pH 2,0): [BH⁺]/[B] = 10^(5,2 − 2,0) = 10^(3,2) ≈ 1585 → 99,94% en forma de catión piridinio (alta solubilidad acuosa, escasa difusión lipídica).',
        'En plasma (pH 7,4): [BH⁺]/[B] = 10^(5,2 − 7,4) = 10^(−2,2) ≈ 0,0063 → 0,63% protonada y 99,37% neutra.',
        'Interpretación: un heterociclo tipo piridina exhibe marcada transición de solubilidad y permeación al pasar del estómago al compartimento intestinal o sanguíneo.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Anillo de pirimidina/benzimidazol en inhibidores de la bomba de protones (omeprazol)',
    context:
      'El omeprazol es una base débil que contiene un anillo piridina y un anillo benzimidazol. Debe permanecer estable en el torrente sanguíneo (pH 7,4), pero acumularse y activarse específicamente dentro del canalículo ácido de la célula parietal gástrica (pH ≈ 1).',
    analysis:
      'A pH 7,4 la molécula circula mayoritariamente neutra, atraviesa con facilidad las membranas lipídicas y alcanza la célula parietal. Al ingresar al medio extremadamente ácido del canalículo se protona rápidamente sobre los nitrógenos básicos, quedando “atrapada” por carga y sufriendo una transposición catalizada por ácido hacia la sulfenamida activa que bloquea la H⁺/K⁺-ATPasa.',
    decision:
      'Explicar el diseño de formulación: dado que la activación prematura en la luz gástrica inactiva al fármaco, se protege con cubierta entérica para garantizar absorción intestinal intacta y llegada selectiva vía circulación sistémica.',
  },
  commonErrors: [
    [
      'Confundir un valor alto de pKₐH con un ácido fuerte.',
      'El pKₐH mide la acidez del catión amonio (BH⁺). Un pKₐH alto (10–11) indica que el ion amonio retiene fuertemente el protón y, por tanto, la amina neutra es una base más fuerte.',
    ],
    [
      'Suponer que en el pirrol o la amida el nitrógeno se protona primero.',
      'En ambos casos el par libre está deslocalizado (en el sexteto aromático o en el carbonilo); la protonación preferente ocurre sobre carbono en el pirrol o sobre oxígeno en las amidas.',
    ],
    [
      'Creer que el imidazol no tiene basicidad por ser un heterociclo de 5 miembros similar al pirrol.',
      'El imidazol posee DOS nitrógenos distintos: solo uno aporta su par al sexteto aromático; el otro mantiene su par libre en un orbital sp² perpendicular, permitiéndole un pKₐH ≈ 7,0.',
    ],
  ],
  practice: [
    [
      'Ordena de menor a mayor basicidad: p-nitroanilina, anilina, p-metoxianilina y ciclohexilamina.',
      'p-nitroanilina (el grupo −NO₂ retira densidad por −I/−M reduciendo más la disponibilidad del par) < anilina < p-metoxianilina (el −OCH₃ dona por +M) < ciclohexilamina (amina alifática sp³ con par localizado).',
    ],
    [
      '¿Cuál de los dos nitrógenos de la histamina se protona primero a pH fisiológico: la amina primaria de la cadena lateral o el anillo imidazol?',
      'La amina primaria alifática (pKₐH ≈ 9,4–9,8), ya que es mucho más básica que el anillo imidazol (pKₐH ≈ 6,0). A pH 7,4 la histamina circula mayoritariamente como monocatión.',
    ],
    [
      'Justifica brevemente por qué la piridina es considerablemente menos básica que la piperidina (su análogo saturado).',
      'En la piridina el nitrógeno tiene hibridación sp² (33% de carácter s), sujetando el par libre más cerca del núcleo y disminuyendo su disponibilidad básica (pKₐH ≈ 5,2). En la piperidina es sp³ (25% de carácter s), mucho más básico (pKₐH ≈ 11,2).',
    ],
  ],
  unitSummary:
    'La basicidad de aminas y heterociclos depende de la hibridación y de si el par libre está localizado (alifáticas), deslocalizado en resonancia (anilina), en un orbital sp² perpendicular (piridina) o comprometido en el sexteto aromático (pirrol).',
  takeaway:
    'Para estimar el pKₐH y el estado de carga a pH fisiológico, localiza primero exactamente qué orbital ocupa el par libre del nitrógeno.',
  feedback:
    'Conecta de inmediato los valores de pKₐH con Henderson-Hasselbalch: en farmacología, saber si una molécula está neutra o cargada a pH 7,4 predice su solubilidad y permeación.',
  sources: [SRC_AMINES, SRC_UCHILE],
};

const u3Ch2: Lesson = {
  goal: 'Asignar configuraciones absolutas R/S según reglas de Cahn-Ingold-Prelog, diferenciar enantiómeros, diastereómeros y compuestos meso, y evaluar la relevancia terapéutica y toxicológica de la quiralidad en medicamentos.',
  opening:
    'Las enzimas, canales iónicos y receptores del organismo humano están construidos con L-aminoácidos y D-azúcares: son intrínsecamente quirales. Por ello, dos moléculas con idéntica fórmula y conectividad pero diferente disposición tridimensional pueden comportarse como llaves distintas frente a una misma cerradura biológica, variando en potencia, metabolismo e incluso seguridad.',
  sections: [
    [
      '1. Quiralidad, centros estereogénicos y reglas de Cahn-Ingold-Prelog (R/S)',
      'Un objeto o molécula es quiral si no es superponible con su imagen especular. La fuente más común en química orgánica es un carbono tetraédrico unido a cuatro sustituyentes diferentes (centro estereogénico o asimétrico). La ausencia de plano de simetría (σ) o centro de inversión (i) confirma globalmente la quiralidad.',
      'Para nombrar sin ambigüedad la configuración absoluta se aplican las reglas de Cahn-Ingold-Prelog (CIP): (1) se asigna prioridad del 1 (mayor número atómico Z) al 4 (menor Z) a los átomos directamente enlazados al centro quiral; (2) si hay empate, se avanza átomo por átomo hacia el exterior siguiendo la rama de mayor Z (enlaces múltiples cuentan como enlaces simples repetidos a átomos fantasma); (3) se orienta el grupo 4 alejándose del observador; y (4) si el recorrido 1→2→3 sigue el sentido horario es R (rectus), y si es antihorario es S (sinister).',
    ],
    [
      '2. Enantiómeros, diastereómeros, compuestos meso y racematos',
      'Dos estereoisómeros que son imágenes especulares no superponibles son enantiómeros: tienen configuraciones opuestas en TODOS sus centros quirales (ej. (R,R) frente a (S,S)). Comparten idénticas propiedades físicas escalares (punto de fusión, solubilidad, densidad, espectros IR/RMN en medios aquirales), pero desvían la luz polarizada en sentidos opuestos (+ o −, sin correlación fija con R o S).',
      'Dos estereoisómeros que NO son imágenes especulares son diastereómeros: coinciden en al menos un centro quiral y difieren en otro (ej. (R,R) frente a (R,S)). Poseen propiedades físicas y químicas distintas, por lo que pueden separarse por cristalización o cromatografía convencional. El máximo teórico de estereoisómeros es 2ⁿ (con n centros quirales), salvo cuando aparece simetría interna: un compuesto meso contiene centros quirales pero es globalmente aquiral gracias a un plano de simetría interno (por ejemplo, el ácido meso-tartárico (2R,3S)), reduciendo el total real.',
    ],
    [
      '3. Importancia farmacéutica: eudísmico, inversión quiral y fármacos de enantiómero único',
      'En una mezcla racémica (50:50), el enantiómero más activo recibe el nombre de eutómero y el menos activo (o tóxico/inerte) de distómero. El ejemplo histórico de la talidomida ilustra por qué no basta purificar solo un isómero sin estudiar su estabilidad metabólica: in vivo ambos enantiómeros se interconvierten (racemización enzimática) en sangre.',
      'Otro caso clásico es el ibuprofeno: el eutómero (S)-ibuprofeno inhibe la COX con alta eficacia, mientras el (R)-ibuprofeno es poco activo in vitro pero el organismo lo convierte parcialmente en (S)-ibuprofeno por vía enzimática. Actualmente, muchos principios activos se desarrollan o comercializan como enantiómeros puros (p. ej. esomeprazol, escitalopram, levocetirizina) cuando aportan ventaja terapéutica, farmacocinética o de seguridad demostrada.',
    ],
  ],
  table: {
    caption: 'Relaciones estereoisoméricas y propiedades físicas/farmacológicas',
    rows: [
      ['Relación / Tipo', 'Comparación de centros quirales', 'Propiedades y relevancia práctica'],
      ['Enantiómeros', 'Inversión en TODOS los centros (ej. R,R vs. S,S)', 'Iguales puntos de fusión y solubilidad aquiral; distinta rotación óptica y afinidad por receptores.'],
      ['Diastereómeros', 'Inversión parcial (ej. R,R vs. R,S)', 'Propiedades físicas diferentes; separables por cromatografía/cristalización estándar.'],
      ['Compuesto meso', '≥2 centros quirales + plano de simetría interno', 'Globalmente aquiral y ópticamente inactivo; reduce el máximo 2ⁿ.'],
      ['Mezcla racémica', 'Proporción exacta 50:50 de enantiómeros', 'Ópticamente inactiva por compensación externa; requiere resolución quiral.'],
    ],
  },
  examples: [
    [
      'Ejemplo 1: Asignación paso a paso de configuración R/S en el gliceraldehído (CHO–CH(OH)–CH₂OH)',
      [
        'Se identifica el centro quiral en C2, unido a cuatro grupos: −OH, −CHO, −CH₂OH y −H.',
        'Prioridades por Z del primer átomo: 1 = −OH (O, Z=8); empate entre −CHO y −CH₂OH (ambos C, Z=6); 4 = −H (Z=1).',
        'Desempate: en −CHO el carbono está unido a (O, O, H) por el doble enlace C=O; en −CH₂OH está unido a (O, H, H). Por tanto 2 = −CHO y 3 = −CH₂OH.',
        'Con −H apuntando hacia atrás, si la secuencia 1 (−OH) → 2 (−CHO) → 3 (−CH₂OH) gira en sentido horario se trata de (R)-gliceraldehído.',
      ],
    ],
    [
      'Ejemplo 2: Conteo real de estereoisómeros en ácido tartárico (HOOC–CH(OH)–CH(OH)–COOH)',
      [
        'La molécula posee n = 2 centros quirales (C2 y C3), por lo que el límite superior teórico es 2² = 4 combinaciones: (2R,3R), (2S,3S), (2R,3S) y (2S,3R).',
        'Al comparar (2R,3S) y (2S,3R) mediante giro de 180° en el plano, resultan superponibles porque la mitad superior de la molécula es la imagen especular de la mitad inferior (plano de simetría interno).',
        'Por tanto (2R,3S) ≡ (2S,3R) es un único compuesto meso, ópticamente inactivo.',
        'Total real: 3 estereoisómeros (1 par de enantiómeros + 1 forma meso diastereomérica respecto a ambos).',
      ],
    ],
  ],
  applicationCase: {
    title: 'Desarrollo de medicamentos enantiopuros vs. racematos en farmacología clínica',
    context:
      'En la síntesis de un antagonista de receptores que contiene un único carbono quiral se evalúa comercializar la mezcla racémica (menor costo de manufactura) frente al eutómero puro aislado mediante resolución quiral.',
    analysis:
      'Si el distómero resulta inerte y se elimina sin carga tóxica ni inhibición enzimática, la mezcla racémica podría ser viable; sin embargo, si inhibe citocromos CYP, produce efectos adversos o reduce a la mitad el margen de seguridad, purificar el eutómero aporta beneficio clínico real. Además, debe verificarse mediante ensayos in vivo que el eutómero no se racemice metabólicamente.',
    decision:
      'Fundamentar cualquier estrategia “chiral switch” o medicamento enantiopuro en evidencia farmacocinética, toxicológica y clínica verificable, tal como exigen las agencias regulatorias internacionales e ISP.',
  },
  commonErrors: [
    [
      'Equiparar automáticamente el descriptor R/S con el signo de rotación óptica (+)/(−).',
      'R/S es una convención geométrica de nomenclatura basada en prioridades Z; (+)/(−) es un dato experimental medido en polarímetro. No existe equivalencia fija entre ambos.',
    ],
    [
      'Asignar prioridad CIP por la masa total del sustituyente en lugar del átomo unido.',
      'Por ejemplo, −OH (O, Z=8) siempre vence a −CH₂CH₂CH₃ (C, Z=6) aunque el grupo propilo pese mucho más.',
    ],
    [
      'Olvidar invertir el resultado R↔S cuando el grupo de prioridad 4 apunta hacia el frente (cuña sólida).',
      'Si no puedes girar mentalmente la molécula, determina primero el sentido con 1→2→3 tal como está dibujada e invierte inmediatamente la letra si el grupo 4 viene hacia ti.',
    ],
  ],
  practice: [
    [
      'En el par de moléculas (2R,3R)-2,3-dibromobutano y (2R,3S)-2,3-dibromobutano, indica su relación estereoisomérica.',
      'Son diastereómeros: coinciden en la configuración de C2 (ambos R) pero difieren en C3 (R frente a S). No son imágenes especulares y además (2R,3S) es una forma meso.',
    ],
    [
      '¿Puede un par de enantiómeros separarse mediante destilación fraccionada o cromatografía en gel de sílice convencional? Justifica.',
      'No. Al tener exactamente las mismas propiedades físicas escalares (punto de ebullición, polaridad, solubilidad), migran y destilan igual. Requieren un entorno quiral (columna quiral o formación temporal de sales diastereoméricas).',
    ],
    [
      'Explica por qué la configuración exacta en un carbono sp² de un doble enlace o en un compuesto aromático no genera enantiomería óptica.',
      'Un carbono sp² es trigonal plano (solo 3 sustituyentes y un plano de simetría local), por lo que no cumple la condición de cuatro grupos distintos en geometría tetraédrica.',
    ],
  ],
  unitSummary:
    'La quiralidad molecular se describe mediante reglas CIP (R/S); los enantiómeros son imágenes especulares idénticas en medios aquirales pero diferenciables por receptores biológicos, mientras diastereómeros y compuestos meso alteran propiedades físicas y el recuento 2ⁿ.',
  takeaway:
    'No memorices solo R/S: verifica simetría interna (meso), revisa si el grupo 4 apunta atrás o adelante, y piensa siempre qué efecto tendrá un entorno biológico quiral.',
  feedback:
    'Dominar estereoquímica te prepara directamente para comprender selectividad fármaco-receptor, metabolismo estereoselectivo y control de calidad quiral.',
  sources: [SRC_STEREO, SRC_AMINES],
};

// ---------------------------------------------------------------------------
// UNIDAD 4 — ESPECTROSCOPÍA (Semanas 13–16)
// ---------------------------------------------------------------------------

const u4Ch1: Lesson = {
  organicVisual: 'ir_spectrum_sim',
  goal: 'Interpretar bandas diagnósticas en espectroscopía infrarroja (IR) según frecuencia, intensidad y forma, y utilizar la espectrometría de masas (MS) para determinar masa molar, regla del nitrógeno, patrones isotópicos y fragmentaciones clave.',
  opening:
    'Antes de confirmar que una síntesis farmacéutica produjo la molécula deseada o descartar impurezas, el químico orgánico consulta dos técnicas rápidas y complementarias: el infrarrojo (IR), que identifica los grupos funcionales según las vibraciones de sus enlaces, y la espectrometría de masas (MS), que pesa la molécula e identifica su esqueleto por fragmentación controlada.',
  sections: [
    [
      '1. Fundamentos de espectroscopía infrarroja (IR) y zonas diagnósticas',
      'La radiación infrarroja excita vibraciones de tensión (stretching) y flexión (bending) únicamente en enlaces que presentan cambio en el momento dipolar durante la vibración. El número de onda (ν̃ en cm⁻¹) sigue cualitativamente la ley de Hooke: aumenta con la fuerza del enlace (triple > doble > simple) y disminuye al aumentar la masa reducida de los átomos unidos.',
      'Con fines analíticos, el espectro (4000–500 cm⁻¹) se divide en la región de grupos funcionales (4000–1500 cm⁻¹) y la región de huella dactilar (1500–500 cm⁻¹), única para cada compuesto. Las señales más diagnósticas incluyen: O–H alcohólico (3200–3550 cm⁻¹, ancha y curva), O–H de ácido carboxílico (2500–3300 cm⁻¹, extremadamente ancha superpuesta a C–H), N–H de amida/amina primaria (dos picos entre 3150–3500 cm⁻¹), C–H sp³ (<3000 cm⁻¹) frente a sp²/aromático (>3000 cm⁻¹), triples enlaces (2100–2260 cm⁻¹) y el intenso pico C=O.',
      'La posición exacta del carbonilo C=O refleja efectos electrónicos: los ésteres aparecen algo más altos (~1735–1750 cm⁻¹) por efecto inductivo −I; aldehídos y cetonas saturadas rondan 1710–1725 cm⁻¹; la conjugación con dobles enlaces o anillos aromáticos reduce la frecuencia (~1680–1695 cm⁻¹); y las amidas bajan hasta ~1640–1670 cm⁻¹ debido a la fuerte resonancia del nitrógeno que debilita el carácter doble de C=O.',
    ],
    [
      '2. Espectrometría de masas (MS): ion molecular, regla del nitrógeno e isótopos',
      'En ionización por impacto electrónico (EI), una molécula gaseosa pierde un electrón formando un catión radical denominado ion molecular (M⁺•), cuya relación masa/carga (m/z) equivale al peso molecular exacto (tomando el isótopo más abundante de cada elemento). La regla del nitrógeno establece que un compuesto orgánico neutro con C, H, O, halógenos y un número IMPAR de átomos de nitrógeno presenta M⁺• impar (p. ej., benzamida C₇H₇NO → M⁺• = 121); con cero o número par de nitrógenos, M⁺• es par.',
      'Los picos isotópicos en la zona del ion molecular aportan información elemental inmediata: la presencia de un átomo de cloro genera picos M y M+2 en proporción aproximada 3:1 (³⁵Cl:³⁷Cl), mientras que un átomo de bromo origina picos M y M+2 de casi igual altura (1:1, ⁷⁹Br:⁸¹Br). Un pico M+1 pequeño (~1,1% por cada carbono) permite estimar aproximadamente el número de átomos de carbono.',
    ],
    [
      '3. Patrones clásicos de fragmentación en fármacos y compuestos carbonílicos',
      'Al disociarse el ion molecular se generan cationes estables y radicales neutros (solo los cationes llegan al detector). La escisión α junto a un carbonilo origina cationes acilio estabilizados por resonancia: por ejemplo, la acetofenona (M⁺• = 120) pierde •CH₃ (15 Da) dando un pico intenso en m/z = 105 (Ph−C≡O⁺) y posteriormente pierde CO (28 Da) para generar el ion fenilo en m/z = 77.',
      'De manera análoga, los compuestos aromáticos bencílicos suelen mostrar el ion tropilio altamente estable en m/z = 91 (C₇H₇⁺), mientras que los alcoholes y aminas rompen el enlace α formando cationes estabilizados por el par libre del heteroátomo.',
    ],
  ],
  table: {
    caption: 'Bandas IR diagnósticas y marcadores rápidos en espectrometría de masas',
    rows: [
      ['Grupo / Indicador', 'Posición característica', 'Cómo reconocerlo con certeza'],
      ['O–H ácido carboxílico', '2500–3300 cm⁻¹ (muy ancha)', 'Cubre la zona C–H + carbonilo intenso en ~1710 cm⁻¹.'],
      ['C=O éster vs. amida', 'Éster ~1740 · Amida ~1655 cm⁻¹', 'Éster suma C–O fuerte (~1240); amida 1° suma 2 bandas N–H.'],
      ['C=O cetona / aldehído', '1710–1725 cm⁻¹ (aguda)', 'Aldehído añade doblete C–H (Fermi) en ~2720 y 2820 cm⁻¹.'],
      ['Pico M / M+2 (MS)', 'Cl ≈ 3:1 · Br ≈ 1:1', 'Firma isotópica inequívoca antes de proponer fórmula.'],
      ['Regla del nitrógeno (MS)', 'M⁺ impar ⇔ N impar', 'Identifica al instante presencia de 1, 3… nitrógenos (CHNO).'],
    ],
  },
  examples: [
    [
      'Ejemplo 1: Interpretación de espectros IR y MS de la acetofenona (C₈H₈O)',
      [
        'Cálculo de IDH: (2·8 + 2 − 8)/2 = 5 (un anillo bencénico + un carbonilo). Masa del ion molecular M⁺• = 8(12) + 8(1) + 16 = 120 (par, compatible con 0 nitrógenos).',
        'Fragmentaciones esperadas en MS: pérdida de •CH₃ (−15) genera catión benzoílo Ph–CO⁺ en m/z = 105; pérdida subsecuente de CO (−28) entrega C₆H₅⁺ en m/z = 77.',
        'Bandas IR esperadas: C–H aromático ligeramente sobre 3000 cm⁻¹, C=O conjugado en ~1685 cm⁻¹ (más bajo que una cetona alifática por resonancia con el anillo), y bandas aromáticas C=C en ~1600 y 1450 cm⁻¹.',
        'Ausencia total de banda ancha O–H (>3200 cm⁻¹) y ausencia de doblete aldehídico (~2720/2820 cm⁻¹).',
      ],
    ],
    [
      'Ejemplo 2: Diagnóstico de halógeno y nitrógeno en un espectro MS desconocido',
      [
        'Un analito muestra dos picos moleculares de igual intensidad en m/z = 171 y m/z = 173 (relación 1:1).',
        'La relación M : M+2 ≈ 1:1 confirma inequívocamente la presencia de un átomo de bromo (⁷⁹Br / ⁸¹Br).',
        'Como el valor m/z de ambos picos moleculares es IMPAR (171/173), la regla del nitrógeno indica que la molécula contiene un número impar de átomos de nitrógeno (probablemente 1).',
        'Si se tratara de una bromoanilina (C₆H₆BrN), su masa exacta nominal con ⁷⁹Br es 72 + 6 + 79 + 14 = 171 (con ⁸¹Br = 173), encajando exactamente.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Control rápido de identidad FTIR en la recepción de materia prima farmacéutica',
    context:
      'En una bodega de control de calidad llegan dos tambores con etiquetas borrosas: uno contiene ácido salicílico y el otro su éster acetilado (ácido acetilsalicílico). Se realiza un barrido rápido FTIR antes de autorizar análisis HPLC.',
    analysis:
      'El ácido salicílico exhibe una banda C=O conjugada del ácido (~1660 cm⁻¹) más una banda O–H fenólica diferenciada y la O–H ácida ancha. El ácido acetilsalicílico incorpora un SEGUNDO carbonilo correspondiente al grupo éster (acetilo) en ~1750 cm⁻¹, perdiendo la banda O–H fenólica libre.',
    decision:
      'Usar la comparación directa en la zona carbonílica (1650–1770 cm⁻¹) y la huella dactilar frente a estándares certificados para segregar rápidamente ambos insumos antes de su confirmación farmacopeica completa.',
  },
  commonErrors: [
    [
      'Confundir una banda O–H ancha de alcohol con una banda O–H de ácido carboxílico.',
      'El alcohol forma una campana redondeada entre 3200–3550 cm⁻¹ sin carbonilo; el ácido se extiende desde 2500 hasta 3300 cm⁻¹ devorando la señal C–H y se acompaña siempre de C=O intenso.',
    ],
    [
      'Pensar que el IR entrega por sí solo la fórmula molecular o el número exacto de carbonos.',
      'El IR identifica grupos funcionales (tipos de enlace), no el conteo atómico. Para la fórmula y conectividad se requiere integrarlo con MS y RMN.',
    ],
    [
      'Ignorar que una molécula simétrica puede ocultar una vibración esperada en el IR.',
      'Un enlace triple simétrico (como en 2-butino) carece de cambio dipolar y puede mostrar una banda C≡C casi ausente o muy débil en IR.',
    ],
  ],
  practice: [
    [
      'Indica cómo distinguir por IR entre ácido propanoico, propanoato de etilo y benzamida.',
      'Ácido propanoico: O–H muy ancha (2500–3300 cm⁻¹) + C=O ~1710 cm⁻¹. Propanoato de etilo: sin O–H/N–H + C=O ~1740 cm⁻¹ + C–O muy intensa ~1200 cm⁻¹. Benzamida: dos picos N–H (3180–3350 cm⁻¹) + C=O baja ~1655 cm⁻¹.',
    ],
    [
      'Un compuesto con fórmula C₇H₇NO muestra un pico molecular M⁺• en m/z = 121. ¿Concuerda con la regla del nitrógeno? ¿Cuántas insaturaciones posee?',
      'Sí: contiene 1 nitrógeno (impar) y su masa nominal es 84 + 7 + 14 + 16 = 121 (impar). IDH = (2·7 + 2 + 1 − 7)/2 = 10/2 = 5 (compatible con anillo bencénico + carbonilo amida).',
    ],
    [
      'Explica por qué el carbonilo de una cetona α,β-insaturada absorbe a menor número de onda (~1680 cm⁻¹) que una cetona saturada (~1715 cm⁻¹).',
      'La resonancia con el doble enlace conjugado confiere menor carácter de doble enlace al C=O, reduciendo su constante de fuerza k en la ley de Hooke y desplazando la absorción hacia menor frecuencia.',
    ],
  ],
  unitSummary:
    'El IR identifica grupos funcionales mediante vibraciones dependientes de la fuerza de enlace y conjugación (C=O, O–H, N–H), mientras la MS revela masa nominal, número par/impar de nitrógenos, halógenos (M+2) y fragmentos diagnósticos como 105, 91 y 77.',
  takeaway:
    'En IR lee primero tres zonas: 3100–3600 (O–H / N–H), ~1700 (C=O) y 2100–2260 (triples enlaces); en MS revisa siempre paridad de M⁺• y picos M+2.',
  feedback:
    'Combinar IR y MS acota de inmediato el universo de candidatos antes de pasar a la confirmación atómica detallada por RMN.',
  sources: [SRC_MS_IR, SRC_UCHILE],
};

const u4Ch2: Lesson = {
  organicVisual: 'nmr_spectrum_sim',
  goal: 'Interpretar espectros simulados de RMN de ¹H (desplazamiento químico δ, integración relativa y multiplicidad n + 1) y RMN de ¹³C, e integrar IDH, IR, MS y RMN para elucidar estructuras orgánicas completas.',
  opening:
    'La resonancia magnética nuclear (RMN) es la herramienta más poderosa para reconstruir la conectividad exacta átomo por átomo de un principio activo. Mientras el IR dice qué piezas funcionales existen y la MS informa cuánto pesa el conjunto, la RMN revela cuántos tipos de carbono e hidrógeno posee la molécula, cuán cerca están de grupos electronegativos y quién es vecino directo de quién.',
  sections: [
    [
      '1. Desplazamiento químico (δ) e integración en RMN de protones (¹H)',
      'Los núcleos ¹H inmersos en un campo magnético externo perciben un campo efectivo ligeramente reducido por la nube electrónica que los rodea (apantallamiento). Los grupos electronegativos (O, N, halógenos) o las corrientes de anillo aromáticas retiran o perturban esa nube (desapantallamiento), desplazando la señal hacia valores más altos de δ (ppm, hacia la izquierda del espectro).',
      'Rangos diagnósticos de referencia: alcanos R–CH₃/CH₂ (0,8–1,8 ppm), protones adyacentes a carbonilo −CH₂–C=O (2,0–2,5 ppm), protones unidos a carbono con oxígeno o halógeno −CH₂–O (3,3–4,5 ppm), alquenos vinílicos (4,5–6,5 ppm), protones aromáticos Ar–H (6,5–8,5 ppm), aldehído −CHO (9,5–10,0 ppm) y ácido carboxílico −COOH (10–13 ppm). Además, el área bajo cada señal (integración) es directamente proporcional al número de protones químicamente equivalentes que la originan.',
    ],
    [
      '2. Acoplamiento espín-espín y regla n + 1',
      'Los protones no equivalentes situados en carbonos vecinos (generalmente a tres enlaces, ³J) se acoplan magnéticamente entre sí, dividiendo la señal de un grupo en n + 1 subpicos, donde n es el número de protones vecinos equivalentes. Así surgen los patrones clásicos: singlete (s, n = 0), doblete (d, n = 1), triplete (t, n = 2) y cuartete (q, n = 3).',
      'Un reconocimiento rápido acelera cualquier elucidación: un grupo etilo (−CH₂CH₃) genera casi siempre un cuartete (2H) y un triplete (3H); un grupo isopropilo (−CH(CH₃)₂) produce un heptete (1H) y un doblete (6H); y un anillo bencénico para-disustituido simétrico muestra un par característico de dobletes aromáticos (2H + 2H). Los protones intercambiables (−OH, −NH) suelen aparecer como singletes anchos que desaparecen al agitar con D₂O.',
    ],
    [
      '3. RMN de ¹³C y protocolo integrado de elucidación estructural',
      'La RMN de ¹³C (habitualmente desacoplada de protones) muestra una línea única por cada tipo de carbono químicamente no equivalente: no ofrece integración cuantitativa confiable ni desdoblamiento simple, pero su rango de desplazamiento es amplísimo (0–220 ppm). Así, los carbonos sp³ aparecen entre 0–55 ppm, unidos a O/N entre 50–90 ppm, aromáticos/alquénicos entre 110–165 ppm, carbonilos de éster/amida/ácido entre 165–185 ppm y cetonas/aldehídos entre 190–220 ppm.',
      'El protocolo profesional sigue cinco pasos ordenados: (1) calcular IDH a partir de la fórmula molecular (o MS); (2) listar grupos funcionales desde el IR; (3) contar señales equivalentes en RMN ¹³C y ¹H; (4) asignar fragmentos locales por δ, integración y multiplicidad n + 1; y (5) ensamblar y verificar la propuesta contra cada señal (incluyendo m/z y número total de H y C).',
    ],
  ],
  table: {
    caption: 'Guía rápida de desplazamientos químicos en RMN ¹H y ¹³C',
    rows: [
      ['Entorno químico', '¹H RMN (δ ppm)', '¹³C RMN (δ ppm)'],
      ['Alquilo simple (C–CH₃ / CH₂)', '0,8–1,8', '10–45'],
      ['Vecino a carbonilo (CH–C=O)', '2,0–2,6', '30–50 (y C=O según familia)'],
      ['Unido a oxígeno (CH–O)', '3,3–4,5', '50–85'],
      ['Anillo aromático (Ar–H / Ar–C)', '6,5–8,5', '110–165'],
      ['Éster / amida / ácido (C=O)', '−COOH: 10–13', '165–185'],
      ['Aldehído / cetona (C=O)', '−CHO: 9,5–10,0', '190–220'],
    ],
  },
  examples: [
    [
      'Ejemplo 1: Elucidación completa de una molécula desconocida C₈H₈O₂',
      [
        'Paso 1 (IDH): (2·8 + 2 − 8)/2 = 5 → sugiere fuertemente un anillo bencénico (4) + un carbonilo (1).',
        'Paso 2 (IR): banda C=O en ~1690 cm⁻¹ (conjugada) y ausencia total de bandas anchas O–H (>3200 cm⁻¹). Descarta ácido carboxílico y alcohol.',
        'Paso 3 (RMN ¹H): 3,88 ppm (s, 3H) → −OCH₃; 7,00 ppm (d, 2H) y 7,84 ppm (d, 2H) → anillo bencénico para-disustituido; 9,88 ppm (s, 1H) → aldehído −CHO.',
        'Paso 4 (Verificación ¹³C y masa): 6 señales en ¹³C (simetría para: 4 carbonos aromáticos distintos + OCH₃ en ~55 ppm + CHO en ~191 ppm) y masa nominal M⁺• = 136. Identidad inequívoca: 4-metoxibenzaldehído.',
      ],
    ],
    [
      'Ejemplo 2: Distinción entre propanoato de etilo y butanoato de metilo (ambos C₅H₁₀O₂, M⁺• = 102)',
      [
        'Ambos comparten IDH = 1 y banda IR de éster (C=O ~1740 cm⁻¹ y C–O ~1240 cm⁻¹); por IR y MS básica podrían confundirse.',
        'En RMN ¹H del propanoato de etilo (CH₃CH₂−COO−CH₂CH₃): aparecen dos tripletes (3H en 1,14 ppm y 3H en 1,25 ppm) y dos cuartetes (2H en 2,32 ppm junto a C=O y 2H en 4,12 ppm junto a O). Total = 10H.',
        'En el butanoato de metilo (CH₃CH₂CH₂−COO−CH₃): aparecería un singlete diagnóstico de 3H cerca de 3,67 ppm (−OCH₃), un triplete 2H (~2,3), un sextete 2H (~1,6) y un triplete 3H (~0,95).',
        'Conclusión: el desplazamiento δ de la señal unida a oxígeno (cuartete 2H en ~4,1 ppm vs. singlete 3H en ~3,7 ppm) distingue inmediatamente ambos isómeros constitucionales.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Confirmación estructural de impurezas en control de calidad de API',
    context:
      'Durante la síntesis de un éster intermediario, un lote muestra un pequeño pico adicional en cromatografía y un cambio leve en el espectro IR (aparece una banda ancha de 2500–3300 cm⁻¹).',
    analysis:
      'La RMN de ¹H permite detectar en minutos si se trata de hidrólisis parcial al ácido carboxílico: desaparece el cuartete/triplete de la porción etoxi (o el singlete −OCH₃ del éster) y emerge una señal muy desapantallada sobre 11 ppm correspondiente al protón ácido −COOH, junto con el desplazamiento de la señal C=O en ¹³C desde ~174 hasta ~178–180 ppm.',
    decision:
      'Integrar RMN ¹H/¹³C con IR y MS para confirmar exactamente la naturaleza de la impureza de degradación y ajustar condiciones de secado o almacenamiento anhidro antes de liberar el lote.',
  },
  commonErrors: [
    [
      'Confundir el número de señales en RMN con el número total de protones o carbonos.',
      'La simetría reduce señales: el benceno (6H, 6C) da una sola señal en ¹H y una en ¹³C; el 4-metoxibenzaldehído (8C) da solo 6 señales en ¹³C.',
    ],
    [
      'Contar al propio grupo de protones dentro de “n” en la regla n + 1.',
      'Los protones equivalentes no se acoplan visiblemente entre sí: n es estrictamente el número de protones vecinos NO equivalentes en carbonos adyacentes.',
    ],
    [
      'Intentar integrar las alturas de pico de un espectro de RMN ¹³C convencional.',
      'Los tiempos de relajación distintos y el efecto Overhauser nuclear impiden que las áreas en ¹³C estándar sean proporcionales al número de carbonos.',
    ],
  ],
  practice: [
    [
      'Predice el número de señales, integración relativa aproximada y multiplicidad en RMN ¹H del 1,4-dimetoxibenceno (CH₃O−C₆H₄−OCH₃).',
      'Por alta simetría presenta solo 2 señales: un singlete (6H) cerca de 3,8 ppm correspondiente a ambos grupos −OCH₃ equivalentes, y un singlete (4H) cerca de 6,8 ppm correspondiente a los cuatro protones aromáticos equivalentes.',
    ],
    [
      'Un compuesto C₄H₈O₂ muestra en ¹H RMN: singlete (3H, 2,05 ppm), cuartete (2H, 4,12 ppm) y triplete (3H, 1,26 ppm). ¿Cuál es su estructura?',
      'IDH = (8+2−8)/2 = 1. El par cuartete (2H, 4,12 ppm) + triplete (3H, 1,26 ppm) identifica un grupo −OCH₂CH₃ unido a oxígeno. El singlete (3H, 2,05 ppm) corresponde a CH₃ unido a C=O. La estructura es acetato de etilo (CH₃COOCH₂CH₃).',
    ],
    [
      'Indica cuántas señales distintas aparecerán en el espectro de RMN ¹³C desacoplado del tolueno (metilbenceno) y en qué región química se ubicará cada conjunto.',
      '5 señales totales: 1 señal alifática (~21 ppm, −CH₃) y 4 señales aromáticas entre 125–138 ppm (C ipso unido al metilo, 2 C orto equivalentes, 2 C meta equivalentes y 1 C para).',
    ],
  ],
  unitSummary:
    'La RMN ¹H determina conectividad mediante δ (entorno electrónico), integración (cantidad de H) y multiplicidad n + 1 (vecinos), mientras la RMN ¹³C mapea simetría y tipos de carbono (especialmente C=O); integrada con IDH, IR y MS permite elucidar estructuras completas.',
  takeaway:
    'Sigue siempre el orden IDH → IR → señales ¹³C → ¹H (δ, integración, multiplicidad) y nunca fuerces un dato aislado: la estructura correcta explica TODOS los espectros a la vez.',
  feedback:
    'Si resuelves el 4-metoxibenzaldehído y distingues ésteres isómeros por el desplazamiento del carbono unido a oxígeno, tienes la base sólida para QF-502 (Análisis Espectroscópico y Heterociclos).',
  sources: [SRC_NMR, SRC_MS_IR],
};

// ---------------------------------------------------------------------------
// EVALUACIONES POR UNIDAD (4 × 5 = 20 preguntas) — índices correct balanceados
// ---------------------------------------------------------------------------

const u1Eval: EvalQuestion[] = [
  {
    id: 'qf401-u1-1',
    domain: 'Conocimiento',
    question: '¿Cuál combinación satisface simultáneamente los cuatro criterios de aromaticidad de la regla de Hückel?',
    options: [
      'Cíclica, plana, completamente conjugada y con 4n + 2 electrones π.',
      'Cíclica, con al menos un carbono sp³ y con 4n electrones π.',
      'Acíclica, lineal, conjugada y con 6 electrones π.',
      'Cíclica, no plana y con 8 electrones π.',
    ],
    correct: 0,
    explanation: 'La aromaticidad exige ciclo, planitud, conjugación ininterrumpida y 4n + 2 electrones π (2, 6, 10, 14…).',
  },
  {
    id: 'qf401-u1-2',
    domain: 'Interpretación',
    question: '¿Por qué el ciclooctatetraeno (C₈H₈) se clasifica como no aromático en lugar de anti-aromático?',
    options: [
      'Porque posee solo 6 electrones π en total.',
      'Porque adopta una conformación en “tina” no plana que evita la conjugación desestabilizante de 8 electrones π.',
      'Porque carece de enlaces dobles en su estructura.',
      'Porque cumple 4n + 2 con n = 2.',
    ],
    correct: 1,
    explanation: 'Si fuera plano tendría 4n = 8 e⁻ π (anti-aromático). Evita esa desestabilización perdiendo planitud.',
  },
  {
    id: 'qf401-u1-3',
    domain: 'Conocimiento',
    question: 'En la sustitución aromática electrofílica (SEAr), los halógenos (−Cl, −Br) se comportan como:',
    options: [
      'Activantes fuertes y orientadores meta.',
      'Desactivantes fuertes y orientadores meta.',
      'Desactivantes débiles y orientadores orto/para.',
      'Activantes moderados y orientadores exclusivamente meta.',
    ],
    correct: 2,
    explanation: 'Su efecto inductivo (−I) frena la reacción global, pero sus pares libres (+M débil) estabilizan el complejo σ en posiciones orto y para.',
  },
  {
    id: 'qf401-u1-4',
    domain: 'Caso aplicado',
    question: '¿Por qué se acetila la anilina a acetanilida antes de efectuar una nitración orientada a la posición para?',
    options: [
      'Para transformar el anillo en un sistema no aromático.',
      'Para eliminar el átomo de nitrógeno del producto.',
      'Para facilitar una reacción de Friedel-Crafts posterior.',
      'Para evitar oxidación, protonación desactivante (−NH₃⁺) y polisustitución, modulando el efecto +M y favoreciendo para por tamaño estérico.',
    ],
    correct: 3,
    explanation: 'La acetilación atenúa la activación del grupo amino, evita la conversión masiva a anilinio director meta y aporta selectividad estérica para.',
  },
  {
    id: 'qf401-u1-5',
    domain: 'Cálculo',
    question: 'Si la hidrogenación de un doble enlace de ciclohexeno libera −120 kJ/mol y la del benceno real libera −208 kJ/mol, ¿cuál es la energía de estabilización aproximada del benceno?',
    options: [
      '152 kJ/mol',
      '88 kJ/mol',
      '208 kJ/mol',
      '360 kJ/mol',
    ],
    correct: 0,
    explanation: 'El ciclohexatrieno hipotético liberaría 3 × (−120) = −360 kJ/mol. La diferencia frente a −208 kJ/mol es 152 kJ/mol.',
  },
];

const u2Eval: EvalQuestion[] = [
  {
    id: 'qf401-u2-1',
    domain: 'Interpretación',
    question: '¿Por qué los aldehídos suelen ser más reactivos que las cetonas frente a la adición nucleofílica?',
    options: [
      'Porque los aldehídos contienen un buen grupo saliente H⁻.',
      'Por menor impedimento estérico y menor donación inductiva (+I) hacia el carbono C=O.',
      'Porque el oxígeno de las cetonas carece de electronegatividad.',
      'Porque las cetonas son sistemas aromáticos estables.',
    ],
    correct: 1,
    explanation: 'Un hidrógeno ocupa menos volumen que un alquilo y no dona densidad inductiva +I, manteniendo mayor electrofilia en el aldehído.',
  },
  {
    id: 'qf401-u2-2',
    domain: 'Conocimiento',
    question: '¿Cuál es el orden decreciente correcto de reactividad en sustitución nucleofílica acílica?',
    options: [
      'Amida > éster > anhídrido > cloruro de acilo.',
      'Éster > cloruro de acilo > amida > anhídrido.',
      'Cloruro de acilo > anhídrido > éster > amida.',
      'Anhídrido > amida > cloruro de acilo > éster.',
    ],
    correct: 2,
    explanation: 'La reactividad sigue la capacidad de grupo saliente y la menor estabilización resonante +M del sustituyente Z.',
  },
  {
    id: 'qf401-u2-3',
    domain: 'Caso aplicado',
    question: 'Para reducir selectivamente una cetona sin alterar un grupo éster presente en la misma molécula, ¿qué reactivo es más adecuado?',
    options: [
      'LiAlH₄ en éter anhidro.',
      'HCl concentrado en agua.',
      'Anhídrido acético con piridina.',
      'NaBH₄ en metanol o etanol.',
    ],
    correct: 3,
    explanation: 'NaBH₄ es un reductor más suave y quimioselectivo que reduce aldehídos y cetonas sin atacar ésteres ni amidas.',
  },
  {
    id: 'qf401-u2-4',
    domain: 'Cálculo',
    question: 'Para el ácido benzoico (pKₐ = 4,2), ¿qué forma predomina en el plasma sanguíneo (pH = 7,4)?',
    options: [
      'Aproximadamente 99,9% en forma ionizada (carboxilato, A⁻).',
      'Aproximadamente 99,9% en forma neutra (HA).',
      'Exactamente 50% neutra y 50% ionizada.',
      'Exclusivamente como alcohol primario.',
    ],
    correct: 0,
    explanation: 'Con [A⁻]/[HA] = 10^(7,4 − 4,2) = 10^3,2 ≈ 1585, la fracción ionizada es 1585/1586 ≈ 99,94%.',
  },
  {
    id: 'qf401-u2-5',
    domain: 'Caso aplicado',
    question: '¿Qué propiedad estructural explica la mayor duración en sangre y menor alergenicidad de la lidocaína frente a la procaína?',
    options: [
      'La lidocaína contiene un cloruro de acilo lábil.',
      'La lidocaína reemplaza el enlace éster por un enlace amida, estabilizado por resonancia y resistente a esterasas.',
      'La procaína no posee ningún anillo aromático.',
      'Las amidas se hidrolizan instantáneamente en agua neutra.',
    ],
    correct: 1,
    explanation: 'La resonancia del nitrógeno confiere carácter parcial de doble enlace C–N, haciendo a las amidas mucho más resistentes a la hidrólisis.',
  },
];

const u3Eval: EvalQuestion[] = [
  {
    id: 'qf401-u3-1',
    domain: 'Interpretación',
    question: '¿Por qué la piridina (pKₐH ≈ 5,2) es mucho más básica que el pirrol (pKₐH ≈ −3,8)?',
    options: [
      'Porque el pirrol carece de átomos de nitrógeno.',
      'Porque la piridina no es un compuesto aromático.',
      'Porque el par libre de la piridina está en un orbital sp² perpendicular al sistema π, mientras que en el pirrol integra el sexteto aromático.',
      'Porque el pirrol posee dos carbonos más en el anillo.',
    ],
    correct: 2,
    explanation: 'Protonar el pirrol destruiría su aromaticidad; la piridina capta un protón manteniendo intactos sus 6 electrones π.',
  },
  {
    id: 'qf401-u3-2',
    domain: 'Cálculo',
    question: '¿Cuál es el porcentaje aproximado de forma protonada de la etilamina (pKₐH = 10,7) a pH fisiológico 7,4?',
    options: [
      '0,05%',
      '25%',
      '50%',
      '99,95%',
    ],
    correct: 3,
    explanation: '[BH⁺]/[B] = 10^(10,7 − 7,4) = 10^3,3 ≈ 1995, por lo que 1995/1996 ≈ 99,95% está protonada.',
  },
  {
    id: 'qf401-u3-3',
    domain: 'Conocimiento',
    question: 'Dos estereoisómeros con configuraciones (2R,3R) y (2R,3S) mantienen entre sí una relación de:',
    options: [
      'Diastereómeros.',
      'Enantiómeros.',
      'Isómeros conformacionales.',
      'Compuestos idénticos en cualquier molécula.',
    ],
    correct: 0,
    explanation: 'Al coincidir en C2 y diferir en C3 no son imágenes especulares: son diastereómeros.',
  },
  {
    id: 'qf401-u3-4',
    domain: 'Conocimiento',
    question: '¿Cuántos estereoisómeros reales presenta el ácido tartárico (2 centros quirales con plano interno en la forma R,S)?',
    options: [
      '2 estereoisómeros.',
      '3 estereoisómeros (1 par de enantiómeros + 1 forma meso).',
      '4 estereoisómeros ópticamente activos.',
      '6 estereoisómeros.',
    ],
    correct: 1,
    explanation: 'La simetría interna hace que (2R,3S) y (2S,3R) sean la misma molécula meso, reduciendo el máximo 2² = 4 a 3.',
  },
  {
    id: 'qf401-u3-5',
    domain: 'Interpretación',
    question: 'Respecto a la nomenclatura R/S y el signo óptico (+)/(−), ¿cuál afirmación es correcta?',
    options: [
      'Todo enantiómero R es obligatoriamente dextrógiro (+).',
      'Todo enantiómero S es inactivo frente a receptores biológicos.',
      'R/S es una regla geométrica CIP y no tiene correspondencia fija con el signo experimental (+)/(−).',
      'Un racemato presenta el doble de rotación óptica que un enantiómero puro.',
    ],
    correct: 2,
    explanation: 'El descriptor R/S deriva de las prioridades CIP; el signo (+)/(−) se mide experimentalmente en un polarímetro.',
  },
];

const u4Eval: EvalQuestion[] = [
  {
    id: 'qf401-u4-1',
    domain: 'Interpretación',
    question: 'En espectroscopía IR, ¿qué conjunto de señales identifica sin ambigüedad a un ácido carboxílico?',
    options: [
      'Dos picos agudos en 3350 y 3180 cm⁻¹ más C=O en ~1655 cm⁻¹.',
      'Ausencia de bandas sobre 3000 cm⁻¹ y C=O en ~1740 cm⁻¹.',
      'Una sola banda en 2250 cm⁻¹.',
      'Banda O–H extremadamente ancha (2500–3300 cm⁻¹) junto a un C=O intenso (~1710 cm⁻¹).',
    ],
    correct: 3,
    explanation: 'La absorción O–H ácida muy ancha superpuesta a C–H más el carbonilo intenso es la firma clásica de los ácidos carboxílicos.',
  },
  {
    id: 'qf401-u4-2',
    domain: 'Interpretación',
    question: 'En espectrometría de masas, un compuesto muestra picos moleculares M y M+2 en proporción aproximada 1:1 y con valor m/z impar. Esto sugiere:',
    options: [
      'Presencia de 1 átomo de bromo y un número impar de átomos de nitrógeno.',
      'Presencia de 1 átomo de cloro y 0 nitrógenos.',
      'Presencia exclusiva de carbono, hidrógeno y oxígeno.',
      'Un éster alifático simétrico sin heteroátomos.',
    ],
    correct: 0,
    explanation: 'La relación 1:1 en M:M+2 corresponde a ⁷⁹Br/⁸¹Br, y M⁺ impar indica un número impar de nitrógenos.',
  },
  {
    id: 'qf401-u4-3',
    domain: 'Cálculo',
    question: '¿Cuál es el índice de deficiencia de hidrógeno (IDH) del 4-metoxibenzaldehído (C₈H₈O₂)?',
    options: [
      '3',
      '5',
      '6',
      '4',
    ],
    correct: 1,
    explanation: 'IDH = (2·8 + 2 − 8)/2 = 10/2 = 5 (un anillo bencénico = 4 más un carbonilo aldehídico = 1).',
  },
  {
    id: 'qf401-u4-4',
    domain: 'Interpretación',
    question: 'En un espectro RMN ¹H, un grupo etoxi (−OCH₂CH₃) se reconoce característicamente por:',
    options: [
      'Dos singletes de 3H cada uno cerca de 7,5 ppm.',
      'Un doblete de 6H y un heptete de 1H.',
      'Un triplete (3H, ~1,2 ppm) y un cuartete desapantallado (2H, ~3,7–4,2 ppm).',
      'Una sola señal ancha en 12 ppm.',
    ],
    correct: 2,
    explanation: 'Por la regla n + 1, el CH₃ con 2 vecinos es triplete (3H) y el CH₂ unido a oxígeno con 3 vecinos es cuartete (2H) desapantallado.',
  },
  {
    id: 'qf401-u4-5',
    domain: 'Conocimiento',
    question: '¿Por qué un espectro estándar de RMN ¹³C desacoplado resulta útil para evaluar la simetría molecular?',
    options: [
      'Porque el área bajo cada pico entrega siempre la cantidad exacta de átomos de carbono.',
      'Porque los átomos de cloro se observan como dobletes de igual altura.',
      'Porque solo muestra carbonos unidos a nitrógeno.',
      'Porque cada tipo de carbono químicamente no equivalente origina una señal única, permitiendo contar entornos distintos.',
    ],
    correct: 3,
    explanation: 'La simetría reduce el número de señales en ¹³C; por ejemplo, el benceno da 1 señal y el tolueno da 5.',
  },
];

// ---------------------------------------------------------------------------
// EXAMEN SEMESTRAL (12 preguntas) — índices correct balanceados (3 c/u)
// ---------------------------------------------------------------------------

export const QF401_FINAL_EXAM: EvalQuestion[] = [
  {
    id: 'qf401-final-1',
    domain: 'Interpretación',
    question: '¿Qué explicación mecanística justifica que el benceno experimente sustitución en lugar de adición rápida frente a Br₂/FeBr₃?',
    options: [
      'Conservar la energía de estabilización aromática (~152 kJ/mol) restaurando el sexteto π en la segunda etapa.',
      'Carecer de electrones π disponibles para atacar electrófilos.',
      'Ser más inestable que el ciclobutadieno plano.',
      'Contener enlaces carbono-carbono exclusivamente simples de 1,54 Å.',
    ],
    correct: 0,
    explanation: 'La desprotonación del complejo σ regenera la aromaticidad, haciendo la sustitución mucho más favorable que la adición.',
  },
  {
    id: 'qf401-final-2',
    domain: 'Cálculo',
    question: 'Al calcular el IDH de un principio activo de fórmula C₈H₉NO₂ (paracetamol), se obtiene:',
    options: [
      '4',
      '5',
      '6',
      '3',
    ],
    correct: 1,
    explanation: 'IDH = (2·8 + 2 + 1 − 9)/2 = 10/2 = 5 (anillo bencénico = 4 + enlace C=O amida = 1).',
  },
  {
    id: 'qf401-final-3',
    domain: 'Caso aplicado',
    question: 'Si se parte de tolueno y se desea sintetizar ácido m-bromobenzoico como producto mayoritario, ¿cuál es el orden correcto de etapas?',
    options: [
      'Bromar primero y luego oxidar con KMnO₄.',
      'Nitración seguida de reducción.',
      'Oxidar primero el metilo a −COOH (director meta) y luego bromar.',
      'Aplicar directamente alquilación de Friedel-Crafts.',
    ],
    correct: 2,
    explanation: 'Invertir la secuencia colocando primero −COOH convierte el sustituyente en atractor y orientador meta.',
  },
  {
    id: 'qf401-final-4',
    domain: 'Conocimiento',
    question: '¿Qué diferencia esencial separa a una reacción de adición nucleofílica (cetonas) de una sustitución nucleofílica acílica (derivados de ácido)?',
    options: [
      'Las cetonas no tienen momento dipolar en el enlace C=O.',
      'Las amidas y ésteres reaccionan únicamente por radicales libres.',
      'Los aldehídos expulsan fácilmente el ion hidruro H⁻.',
      'Los derivados de ácido poseen un grupo saliente Z⁻ que se expulsa regenerando el doble enlace C=O.',
    ],
    correct: 3,
    explanation: 'El colapso del intermediario tetraédrico en derivados de ácido expulsa Z⁻ (Cl⁻, RCOO⁻, RO⁻ o R₂N⁻) y restaura el carbonilo.',
  },
  {
    id: 'qf401-final-5',
    domain: 'Caso aplicado',
    question: '¿Por qué la mezcla directa de ácido benzoico y metilamina a temperatura ambiente no produce N-metilbenzamida?',
    options: [
      'Porque la reacción ácido-base forma instantáneamente la sal benzoato de metilamonio no reactiva.',
      'Porque las aminas no reaccionan nunca con cloruros de acilo.',
      'Porque el ácido benzoico es más básico que la metilamina.',
      'Porque la benzamida es inestable y explota en agua.',
    ],
    correct: 0,
    explanation: 'Primero se produce la transferencia protónica ácido-base; se requiere activar el ácido (p. ej. SOCl₂) para formar la amida.',
  },
  {
    id: 'qf401-final-6',
    domain: 'Interpretación',
    question: 'Un profármaco protegido como acetal será administrado por vía oral sin cubierta entérica. ¿Qué comportamiento cabe esperar en el estómago (pH ≈ 1,5)?',
    options: [
      'Total estabilidad indefinida, igual que a pH 10.',
      'Hidrólisis ácida rápida que regenera el compuesto carbonílico original antes de llegar al intestino.',
      'Reducción espontánea hacia un alcano.',
      'Conversión irreversible hacia un anillo aromático.',
    ],
    correct: 1,
    explanation: 'Los acetales resisten medios básicos pero se hidrolizan con facilidad frente a catálisis ácida acuosa.',
  },
  {
    id: 'qf401-final-7',
    domain: 'Interpretación',
    question: '¿Cuál es el orden creciente correcto de basicidad (menor a mayor pKₐH) entre pirrol, anilina, piridina y etilamina?',
    options: [
      'Etilamina < piridina < anilina < pirrol.',
      'Anilina < pirrol < etilamina < piridina.',
      'Pirrol < anilina < piridina < etilamina.',
      'Piridina < etilamina < pirrol < anilina.',
    ],
    correct: 2,
    explanation: 'Pirrol (−3,8) < anilina (4,6) < piridina (5,2) < etilamina (10,7) según disponibilidad del par libre.',
  },
  {
    id: 'qf401-final-8',
    domain: 'Caso aplicado',
    question: 'El fármaco omeprazol contiene nitrógenos heterocíclicos tipo piridina y benzimidazol que permiten su activación en el canalículo gástrico (pH ≈ 1). ¿Por qué se formula con recubrimiento entérico?',
    options: [
      'Porque el omeprazol solo se disuelve en aceites minerales.',
      'Porque la piridina se comporta como ácido fuerte a pH 7,4.',
      'Para impedir la formación de estereoisómeros meso en la boca.',
      'Para evitar su protonación y activación prematura en la luz gástrica, protegiendo la absorción intestinal.',
    ],
    correct: 3,
    explanation: 'Al protegerlo en la luz gástrica se absorbe intacto en intestino y se acumula/activa selectivamente en el canalículo parietal ácido.',
  },
  {
    id: 'qf401-final-9',
    domain: 'Conocimiento',
    question: '¿Qué propiedad distingue inequívocamente a un par de diastereómeros frente a un par de enantiómeros?',
    options: [
      'Los diastereómeros poseen propiedades físicas distintas (punto de fusión, solubilidad) y pueden separarse por métodos aquirales.',
      'Los diastereómeros siempre giran la luz polarizada con idéntica magnitud y signo opuesto.',
      'Los enantiómeros nunca tienen la misma fórmula molecular.',
      'Los enantiómeros siempre tienen distintos espectros IR en fase gaseosa.',
    ],
    correct: 0,
    explanation: 'Solo los enantiómeros comparten todas las propiedades físicas escalares; los diastereómeros no son imágenes especulares y difieren físicamente.',
  },
  {
    id: 'qf401-final-10',
    domain: 'Interpretación',
    question: 'En espectroscopía IR, una amida primaria presenta su banda C=O cerca de 1655 cm⁻¹ mientras un éster la exhibe cerca de 1740 cm⁻¹. ¿A qué se debe esta diferencia?',
    options: [
      'Al mayor peso atómico del oxígeno frente al nitrógeno.',
      'A que la fuerte resonancia del nitrógeno debilita el carácter doble del enlace C=O en la amida.',
      'A que las amidas no tienen cambio dipolar al vibrar.',
      'A la presencia de acoplamiento n + 1 en el infrarrojo.',
    ],
    correct: 1,
    explanation: 'Menor constante de fuerza del enlace C=O en la amida por mayor donación resonante del nitrógeno reduce el número de onda.',
  },
  {
    id: 'qf401-final-11',
    domain: 'Cálculo',
    question: 'La acetofenona (M⁺• = 120) sufre escisión α junto al carbonilo generando un fragmento muy intenso en m/z = 105. ¿Qué ion corresponde a ese pico?',
    options: [
      'Catión fenilo (C₆H₅⁺).',
      'Catión tropilio (C₇H₇⁺).',
      'Catión benzoílo (C₆H₅–C≡O⁺) tras pérdida de •CH₃ (15 Da).',
      'Ion molecular con un átomo de bromo adicional.',
    ],
    correct: 2,
    explanation: '120 − 15 = 105 (pérdida de radical metilo). La posterior pérdida de CO (−28) origina el ion fenilo en m/z = 77.',
  },
  {
    id: 'qf401-final-12',
    domain: 'Interpretación',
    question: 'Un compuesto aromático presenta en RMN ¹H dos dobletes aromáticos (2H + 2H), un singlete (3H en 3,88 ppm) y un singlete (1H en 9,88 ppm). ¿Qué patrón estructural confirma?',
    options: [
      'Un benceno monosustituido con un grupo etilo.',
      'Una amina alifática saturada.',
      'Un compuesto meso alifático.',
      'Un anillo bencénico para-disustituido con un grupo metoxi (−OCH₃) y un aldehído (−CHO).',
    ],
    correct: 3,
    explanation: 'Los dos dobletes aromáticos (2H + 2H) indican sustitución para; 3,88 ppm (3H) es −OCH₃ y 9,88 ppm (1H) es −CHO (4-metoxibenzaldehído).',
  },
];

// ---------------------------------------------------------------------------
// UNIDADES Y EXPORTACIÓN PRINCIPAL
// ---------------------------------------------------------------------------

export const QF401_UNITS: UniversityUnit[] = [
  {
    unitNumber: 1,
    weeks: 'Semanas 1–4',
    title: 'Aromaticidad y reactividad electrofílica',
    summary: 'Estructura electrónica del benceno, regla de Hückel, resonancia, mecanismo de SEAr y efectos directores/activantes de sustituyentes.',
    chapters: [
      { title: 'Estructura electrónica, resonancia y regla de Hückel', lesson: u1Ch1 },
      { title: 'Sustitución aromática electrofílica (SEAr) y efectos de sustituyentes', lesson: u1Ch2 },
    ],
    evaluation: u1Eval,
  },
  {
    unitNumber: 2,
    weeks: 'Semanas 5–8',
    title: 'Compuestos carbonílicos y derivados de ácido',
    summary: 'Adición nucleofílica en aldehídos y cetonas, acidez carboxílica y sustitución nucleofílica acílica en ésteres, anhídridos y amidas.',
    chapters: [
      { title: 'Aldehídos, cetonas y mecanismos de adición nucleofílica', lesson: u2Ch1 },
      { title: 'Ácidos carboxílicos, ésteres, amidas y sustitución acílica', lesson: u2Ch2 },
    ],
    evaluation: u2Eval,
  },
  {
    unitNumber: 3,
    weeks: 'Semanas 9–12',
    title: 'Aminas, heterociclos y estereoquímica farmacéutica',
    summary: 'Basicidad de aminas y heterociclos nitrogenados (pKₐH), quiralidad, reglas R/S, enantiómeros, diastereómeros e impacto farmacológico.',
    chapters: [
      { title: 'Aminas, basicidad y heterociclos de interés farmacológico', lesson: u3Ch1 },
      { title: 'Estereoquímica: enantiómeros, diastereómeros y quiralidad en fármacos', lesson: u3Ch2 },
    ],
    evaluation: u3Eval,
  },
  {
    unitNumber: 4,
    weeks: 'Semanas 13–16',
    title: 'Espectroscopía y elucidación estructural integrada',
    summary: 'Espectroscopía infrarroja (IR), espectrometría de masas (MS) y RMN de ¹H y ¹³C aplicadas a moléculas orgánicas de interés farmacéutico.',
    chapters: [
      { title: 'Espectroscopía infrarroja (IR) y espectrometría de masas (MS)', lesson: u4Ch1 },
      { title: 'RMN de ¹H y ¹³C e interpretación integrada de espectros', lesson: u4Ch2 },
    ],
    evaluation: u4Eval,
  },
];

export const QF401_ALL_LESSONS: Lesson[] = QF401_UNITS.flatMap(u => u.chapters.map(c => c.lesson));
