import type { Lesson } from './lessons';
import type { EvalQuestion } from './unitSemesterAssessments';
import type { UniversityUnit } from './quimicaFarmaciaTrack';

const SRC_IUPAC_MU = [
  'IUPAC Gold Book — Chemical Potential (C01032)',
  'https://goldbook.iupac.org/terms/view/C01032',
] as [string, string];

const SRC_FLEMING_MU = [
  'Chemistry LibreTexts (Fleming) — Physical Chemistry, 9.2: Chemical Potential',
  'https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_(Fleming)/09%3A_Chemical_Equilibria/9.02%3A_Chemical_Potential',
] as [string, string];

const SRC_UCI_131C = [
  'UC Irvine Open — Chem 131C, Lecture 16: The Chemical Potential',
  'https://open.uci.edu/lectures/chem_131c_lec_16_thermodynamics_and_chemical_dynamics_the_chemical_potential.html',
] as [string, string];

const SRC_LIBRE_PCHEM = [
  'Chemistry LibreTexts — Physical & Theoretical Chemistry Textbook Maps',
  'https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps',
] as [string, string];

const SRC_UCHILE = [
  'Universidad de Chile — Carrera de Química y Farmacia',
  'https://quimica.uchile.cl/carreras/4977/quimica-y-farmacia',
] as [string, string];

// ---------------------------------------------------------------------------
// UNIDAD 1 — TERMODINÁMICA Y POTENCIALES TERMODINÁMICOS (Semanas 1–4)
// ---------------------------------------------------------------------------

const u1Ch1: Lesson = {
  goal: 'Clasificar sistemas termodinámicos y variables/funciones de estado, distinguir calor y trabajo como funciones de trayectoria, y aplicar cuantitativamente la primera, segunda y tercera ley a expansiones reversibles e irreversibles.',
  opening:
    'Mientras en Química General II (QF-201) se usaron entalpías y entropías tabuladas como balances algebraicos, Fisicoquímica I eleva el análisis a un nivel diferencial: energía interna, trabajo reversible, desigualdad de Clausius y dirección universal de los procesos irreversibles que gobiernan desde un liofilizador hasta el calor de disolución de un fármaco.',
  sections: [
    [
      '1. Sistemas, variables y funciones de estado (diferenciales exactas)',
      'Un sistema abierto intercambia materia y energía con el entorno (ej. una célula o un reactor continuo); un sistema cerrado intercambia únicamente energía (ej. una ampolla sellada en autoclave); y un sistema aislado no intercambia ni materia ni energía. Las propiedades intensivas (T, P, densidad, potencial químico μ) no dependen del tamaño del sistema, mientras que las extensivas (V, U, H, S, G, n) escalan proporcionalmente con la masa.',
      'Matemáticamente, una función de estado (U, H, S, A, G) posee una diferencial exacta (dU), lo que significa que su integral cerrada es cero y su cambio ΔU = U₂ − U₁ depende exclusivamente de los estados inicial y final. En contraste, calor (δq) y trabajo (δw) son funciones de trayectoria: sus diferenciales inexactas dependen del camino seguido (reversible infinito en equilibrio vs. irreversible brusco).',
    ],
    [
      '2. Primera ley, entalpía y trabajo reversible vs. irreversible',
      'La primera ley establece dU = δq + δw (convención IUPAC: energía que entra al sistema es positiva). Para trabajo únicamente de expansión-compresión δw = −P_ext dV. En un proceso isocórico (dV = 0), ΔU = q_V. Al definir la entalpía como H = U + PV, su diferencial es dH = dU + PdV + VdP = δq + VdP; por tanto, a presión constante (dP = 0) y sin trabajo no expansivo, ΔH = q_P.',
      'En una expansión isotérmica de n moles de gas ideal desde V₁ hasta V₂: si es reversible (P_ext = P_gas = nRT/V en cada instante), w_rev = −∫ (nRT/V) dV = −nRT ln(V₂/V₁). Si es irreversible contra una presión externa constante P_ext = P₂, w_irrev = −P_ext(V₂ − V₁). Como en el gas ideal ΔU = 0 a T constante, q = −w; el sistema realiza la MÁXIMA magnitud de trabajo útil cuando opera de forma reversible.',
    ],
    [
      '3. Segunda y tercera ley: entropía, irreversibilidad y cero absoluto',
      'La segunda ley define la entropía como función de estado mediante dS = δq_rev / T (J/K). Para cualquier proceso espontáneo irreversible, la desigualdad de Clausius establece dS > δq / T, lo cual equivale en un sistema aislado (sistema + entorno) a ΔS_univ = ΔS_sis + ΔS_ent ≥ 0 (igualdad estricta solo en el límite reversible).',
      'La tercera ley de la termodinámica asigna S = 0 a un cristal perfecto puro en el cero absoluto (T → 0 K), permitiendo calcular entropías molares absolutas S°_m(T) integrando Cp/T desde 0 K más las entropías de transición de fase (ΔH_trans / T_trans). Esto explica por qué las entropías tabuladas son absolutas, a diferencia de ΔH° o ΔG° que requieren estados de referencia.',
    ],
  ],
  table: {
    caption: 'Contraste entre transformaciones reversibles e irreversibles (expansión isotérmica de gas ideal)',
    rows: [
      ['Magnitud', 'Camino reversible', 'Camino irreversible (P_ext = P₂)'],
      ['ΔU y ΔS_sis', '0 y +nR ln(V₂/V₁)', 'Idénticos (son funciones de estado)'],
      ['Trabajo (w)', '−nRT ln(V₂/V₁) (máximo |w|)', '−P₂(V₂ − V₁) (menor magnitud)'],
      ['ΔS_ent = q_ent / T', '−nR ln(V₂/V₁)', 'w_irrev / T (menor en magnitud)'],
      ['ΔS_univ = ΔS_sis + ΔS_ent', '0 J/K (equilibrio continuo)', '> 0 J/K (producción de entropía)'],
    ],
  },
  examples: [
    [
      'Ejemplo 1: Expansión isotérmica reversible vs. irreversible de 1,00 mol de gas ideal (298,15 K)',
      [
        'Estado inicial: V₁ = 10,0 L (0,0100 m³); final: V₂ = 20,0 L (0,0200 m³), T = 298,15 K, R = 8,3145 J/(mol·K). Como es gas ideal isotérmico, ΔU = 0 y ΔH = 0.',
        'Camino reversible: w_rev = −nRT ln(V₂/V₁) = −(1,00)(8,3145)(298,15) ln(2) = −1 718,3 J. Calor absorbido: q_rev = +1 718,3 J. Entropías: ΔS_sis = +5,76 J/K; ΔS_ent = −5,76 J/K; ΔS_univ = 0 J/K.',
        'Camino irreversible contra P_ext = P₂ = nRT/V₂ = 123 948 Pa: w_irrev = −P₂(V₂ − V₁) = −123 948 × 0,0100 = −1 239,5 J (478,8 J menos de trabajo obtenido).',
        'Entropía del entorno e universo (irreversible): q_irrev = +1 239,5 J → ΔS_ent = −1 239,5 / 298,15 = −4,16 J/K. ΔS_univ = 5,763 − 4,157 = +1,61 J/K (> 0, espontáneo e irreversible).',
      ],
    ],
    [
      'Ejemplo 2: Cálculo de cambio de entropía en una transición de fase (fusión/vaporización)',
      [
        'La vaporización reversible del agua en su punto de ebullición normal (T_eb = 373,15 K, P = 1 atm) ocurre con Δ_vap H_m = +40,66 kJ/mol.',
        'Al ser un proceso reversible isotérmico e isobárico, Δ_vap S_m = Δ_vap H_m / T_eb = 40 660 J/mol / 373,15 K = +109,0 J/(mol·K).',
        'Interpretación física: cumple de forma aproximada la regla empírica de Trouton (~85–90 J/(mol·K) para líquidos no asociados); el valor mayor (109 J/(mol·K)) refleja el alto orden previo debido a los puentes de hidrógeno en el agua líquida.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Balance energético en esterilización por vapor saturado en autoclave',
    context:
      'En una unidad de preparación estéril se somete una solución parenteral en frascos herméticos (sistema cerrado) a vapor saturado a 121 °C (394,15 K). Se pregunta si la variación de energía interna del líquido equivale al calor transferido.',
    analysis:
      'Dentro del vial rígido cerrado prácticamente no hay cambio de volumen (V ≈ constante), de modo que el trabajo de expansión es despreciable y ΔU ≈ q_V. En cambio, en la cámara externa donde el vapor condensa a presión constante, la transferencia de calor sensible/latente se rige por la entalpía (q_P = ΔH), liberando gran cantidad de energía por mol condensado.',
    decision:
      'Distinguir con precisión sistemas cerrados isocóricos (ΔU) de procesos isobáricos abiertos o de cambio de fase (ΔH) para dimensionar ciclos de validación térmica y evitar sobrecalentamientos.',
  },
  commonErrors: [
    [
      'Tratar q o w como funciones de estado (“el calor del estado final menos el inicial”).',
      'Solo U, H, S, A y G son funciones de estado; q y w dependen explícitamente del camino (reversible vs. irreversible).',
    ],
    [
      'Calcular ΔS_sis = 0 porque el gas ideal se expande isotérmicamente (ΔU = 0).',
      'A T constante, ΔU = 0 depende solo de T, pero ΔS depende también del volumen disponible (+nR ln(V₂/V₁)).',
    ],
    [
      'Mezclar J y kJ o °C y K dentro de las ecuaciones termodinámicas.',
      'En ΔS = q/T, w = −nRT ln(V₂/V₁) y R = 8,3145 J/(mol·K), la temperatura DEBE expresarse siempre en kelvin (K).',
    ],
  ],
  practice: [
    [
      'Un sistema cerrado absorbe 450 J de calor y realiza 180 J de trabajo de expansión sobre el entorno. Calcula ΔU según la convención IUPAC.',
      'q = +450 J, w = −180 J (trabajo realizado POR el sistema). Por primera ley: ΔU = q + w = 450 − 180 = +270 J.',
    ],
    [
      'Explica por qué la entropía del universo ΔS_univ siempre resulta positiva en una expansión libre al vacío (P_ext = 0) de un gas ideal.',
      'En expansión libre w = 0 y q = 0, por lo que ΔS_ent = 0. Sin embargo, el volumen del gas aumenta, así que ΔS_sis = +nR ln(V₂/V₁) > 0, resultando ΔS_univ = ΔS_sis > 0.',
    ],
    [
      'Calcula el trabajo máximo (reversible) que puede obtenerse de 2,00 mol de gas ideal al duplicar su volumen a 300 K.',
      'w_rev = −nRT ln(2) = −2,00 × 8,3145 × 300 × 0,69315 = −3 457,8 J ≈ −3,46 kJ.',
    ],
  ],
  unitSummary:
    'La primera ley conserva la energía (ΔU = q + w, ΔH = q_P), la segunda fija la dirección espontánea mediante la desigualdad de Clausius y ΔS_univ ≥ 0, y la tercera proporciona la escala absoluta de entropías para conectar física y química.',
  takeaway:
    'Distingue siempre función de estado vs. trayectoria, usa kelvin sin excepción y recuerda que solo el camino reversible extrae el máximo trabajo posible.',
  feedback:
    'Dominar las diferenciales de U, H y S es la llave directa para deducir Gibbs, Helmholtz, relaciones de Maxwell y potencial químico.',
  sources: [SRC_UCI_131C, SRC_LIBRE_PCHEM],
};

const u1Ch2: Lesson = {
  physChemVisual: 'gibbs_equilibrium_composition',
  goal: 'Deducir las diferenciales fundamentales de Helmholtz (A) y Gibbs (G), obtener y aplicar las relaciones de Maxwell, definir formalmente el potencial químico (μᵢ) y formular los criterios de equilibrio y estabilidad material.',
  opening:
    'La energía de Gibbs es el idioma nativo de la fisicoquímica farmacéutica porque casi todos los procesos de interés —disolución, cristalización, unión a receptores y estabilidad en anaquel— transcurren a temperatura y presión aproximadamente constantes. El potencial químico μᵢ generaliza esa idea a mezclas abiertas y define hacia dónde fluirá la materia.',
  sections: [
    [
      '1. Potenciales de Helmholtz (A), Gibbs (G) y relaciones de Maxwell',
      'Combinando la primera y segunda ley para un sistema cerrado reversible (solo trabajo PV) se obtiene la ecuación fundamental dU = TdS − PdV. Mediante transformadas de Legendre se construyen potenciales adaptados a distintas variables controladas: H = U + PV (dH = TdS + VdP), energía libre de Helmholtz A = U − TS (dA = −SdT − PdV, espontaneidad a T, V constantes: dA ≤ 0) y energía libre de Gibbs G = H − TS (dG = −SdT + VdP, espontaneidad a T, P constantes: dG ≤ 0).',
      'Al ser diferenciales exactas, las derivadas cruzadas son iguales (teorema de Schwarz), originando las cuatro relaciones de Maxwell. De dG = −SdT + VdP emerge inmediatamente (∂S/∂P)_T = −(∂V/∂T)_P, extraordinariamente útil porque convierte una variación difícil de medir (entropía con presión) en una observable experimental (coeficiente de expansión térmica). Asimismo, (∂G/∂T)_P = −S y (∂G/∂P)_T = V muestran cómo cambian la estabilidad térmica y bárica de un sólido o líquido.',
    ],
    [
      '2. Potencial químico (μᵢ) y ecuación fundamental para sistemas abiertos',
      'Cuando varía la composición (nᵢ moles de cada especie), la diferencial de Gibbs incorpora un término adicional: dG = −SdT + VdP + Σ μᵢ dnᵢ. Según la definición IUPAC, el potencial químico es la energía libre molar parcial: μᵢ = (∂G / ∂nᵢ)_{T, P, n_{j≠i}} (J/mol o kJ/mol). De manera equivalente, μᵢ = (∂U/∂nᵢ)_{S,V,n} = (∂A/∂nᵢ)_{T,V,n}.',
      'A T y P constantes, dG = Σ μᵢ dnᵢ implica que la materia se transfiere espontáneamente desde regiones o fases con MAYOR potencial químico hacia regiones con MENOR potencial químico hasta igualarse (μᵢ^α = μᵢ^β para equilibrio de fases; Σ νᵢ μᵢ = 0 para equilibrio químico). Además, para una mezcla pura ideal de gases, dμ = V_m dP = (RT/P) dP → μ(T, P) = μ°(T) + RT ln(P/P°).',
    ],
    [
      '3. Mezcla ideal, estabilidad y mínimo de G(ξ)',
      'Al mezclar n_A y n_B moles de dos componentes ideales a T y P constantes, Δ_mix G = nRT Σ xᵢ ln xᵢ < 0 (siempre espontánea), Δ_mix H = 0 y Δ_mix S = −nR Σ xᵢ ln xᵢ > 0. En una reacción reversible A ⇌ B en fase única, el perfil molar g(ξ) = ξ·ΔG° + RT[ξ ln ξ + (1−ξ) ln(1−ξ)] es convexo hacia abajo y alcanza un mínimo único donde (∂g/∂ξ)_{T,P} = μ_B − μ_A = 0, determinando exactamente la fracción de equilibrio ξ_eq.',
    ],
  ],
  table: {
    caption: 'Potenciales termodinámicos, variables naturales y criterio de espontaneidad',
    rows: [
      ['Potencial', 'Diferencial fundamental', 'Criterio espontáneo / Relación de Maxwell'],
      ['U(S, V, n)', 'TdS − PdV + Σ μᵢ dnᵢ', 'dU ≤ 0 (S, V, n const.) · (∂T/∂V)_S = −(∂P/∂S)_V'],
      ['H(S, P, n)', 'TdS + VdP + Σ μᵢ dnᵢ', 'dH ≤ 0 (S, P, n const.) · (∂T/∂P)_S = (∂V/∂S)_P'],
      ['A(T, V, n)', '−SdT − PdV + Σ μᵢ dnᵢ', 'dA ≤ 0 (T, V, n const.) · (∂S/∂V)_T = (∂P/∂T)_V'],
      ['G(T, P, n)', '−SdT + VdP + Σ μᵢ dnᵢ', 'dG ≤ 0 (T, P, n const.) · (∂S/∂P)_T = −(∂V/∂T)_P'],
    ],
  },
  examples: [
    [
      'Ejemplo 1: Energía libre y entropía de mezcla ideal (0,50 mol A + 0,50 mol B a 298,15 K)',
      [
        'Fracciones molares: x_A = 0,50; x_B = 0,50; moles totales n = 1,00 mol; T = 298,15 K.',
        'Energía libre de mezcla: Δ_mix G = nRT (x_A ln x_A + x_B ln x_B) = (1,00)(8,3145)(298,15)[0,5 ln(0,5) + 0,5 ln(0,5)] = 2 479,0 × (−0,69315) = −1 718,3 J.',
        'Entropía de mezcla: Δ_mix S = −Δ_mix G / T = +1 718,3 / 298,15 = +5,76 J/K (Δ_mix H = 0).',
        'Interpretación: la mezcla ideal es puramente entrópica y espontánea porque ambos componentes reducen su potencial químico al diluirse.',
      ],
    ],
    [
      'Ejemplo 2: Cálculo de composición de equilibrio ξ_eq a partir de ΔG° = −3,0 kJ/mol (298,15 K)',
      [
        'Para la isomerización ideal A ⇌ B con ΔG° = −3 000 J/mol a T = 298,15 K: ln K = −ΔG° / (RT) = +3 000 / 2 479,0 = 1,2102.',
        'Constante de equilibrio: K = e^(1,2102) = 3,35.',
        'En el mínimo de Gibbs (μ_A = μ_B), ξ_eq = K / (1 + K) = 3,35 / 4,35 = 0,770 (77,0% B y 23,0% A).',
        'Nota conceptual: aun siendo ΔG° negativo, el equilibrio NO llega al 100% de B debido al término entrópico de mezcla RT ln[ξ/(1−ξ)].',
      ],
    ],
  ],
  applicationCase: {
    title: 'Estabilidad polimórfica de un principio activo sólido frente a la temperatura',
    context:
      'Un API presenta dos polimorfos cristalinos (Forma I metaestable, más soluble, y Forma II termodinámicamente estable, menos soluble) a temperatura ambiente. Durante el almacenamiento a 25 °C en suspensión acuosa aparecen cristales de la Forma II.',
    analysis:
      'Como la Forma I posee mayor energía libre molar (mayor potencial químico μ_I > μ_II), genera una concentración saturada mayor. A través de la fase acuosa las moléculas disueltas migran espontáneamente desde la superficie de la Forma I (μ más alto) hacia los núcleos de la Forma II (μ más bajo), reduciendo globalmente G del sistema.',
    decision:
      'Evaluar la curva G(T) de ambos polimorfos (pendiente −S) para identificar si son monotrópicos o enantiotrópicos y diseñar controles de polimorfismo en formulación y almacenamiento.',
  },
  commonErrors: [
    [
      'Creer que ΔG° < 0 significa conversión exacta del 100% de reactivos a productos.',
      'El mínimo de G(ξ) incluye la entropía de mezcla: el sistema siempre retiene una fracción finita de reactivo cuando ΔG° es moderado.',
    ],
    [
      'Aplicar dG ≤ 0 como criterio universal de espontaneidad en procesos a volumen constante o sistemas aislados.',
      'dG ≤ 0 vale estrictamente a T y P constantes (sin trabajo no PV); a T y V constantes corresponde dA ≤ 0, y en sistema aislado dS ≥ 0.',
    ],
    [
      'Olvidar el signo negativo en la relación de Maxwell (∂S/∂P)_T = −(∂V/∂T)_P.',
      'Deriva cuidadosamente de dG = −SdT + VdP: la derivada de (−S) respecto a P es igual a la derivada de (+V) respecto a T.',
    ],
  ],
  practice: [
    [
      'A partir de dG = −SdT + VdP, explica por qué aumentar la temperatura siempre disminuye la energía libre molar G de una fase pura.',
      'Porque (∂G/∂T)_P = −S y la entropía molar absoluta S > 0 (tercera ley). Además, el gas cae más rápido en G(T) que el líquido, y este más rápido que el sólido (S_gas > S_líq > S_sól).',
    ],
    [
      'Calcula Δ_mix G (en J) al mezclar idealmente 0,25 mol de A con 0,75 mol de B a 300 K.',
      'n = 1,00 mol; Δ_mix G = 8,3145 × 300 × [0,25 ln(0,25) + 0,75 ln(0,75)] = 2 494,35 × (−0,34657 − 0,21576) = −1 402,7 J.',
    ],
    [
      'En el punto exacto de equilibrio entre vapor y líquido de agua pura a 100 °C y 1 atm, ¿qué relación cumplen μ_agua(l) y μ_agua(g)?',
      'Son exactamente iguales: μ_agua(l) = μ_agua(g). Cualquier transferencia infinitesimal dn entre fases produce dG = (μ_g − μ_l)dn = 0.',
    ],
  ],
  unitSummary:
    'Los potenciales A y G adaptan la segunda ley a T,V o T,P constantes; las relaciones de Maxwell conectan derivadas medibles con entropía; y el potencial químico μᵢ = (∂G/∂nᵢ)_{T,P,n} gobierna tanto la difusión como el equilibrio de fases y reacciones.',
  takeaway:
    'Toda transformación espontánea a T y P constantes busca bajar el potencial químico total: la materia siempre viaja desde mayor μ hacia menor μ.',
  feedback:
    'Si comprendes por qué el equilibrio de A ⇌ B ocurre en el mínimo de G(ξ) y no en ξ = 1, acabas de conectar la termodinámica diferencial con el equilibrio químico real.',
  sources: [SRC_IUPAC_MU, SRC_FLEMING_MU, SRC_UCI_131C],
};

// ---------------------------------------------------------------------------
// UNIDAD 2 — SOLUCIONES Y EQUILIBRIO DE FASES (Semanas 5–8)
// ---------------------------------------------------------------------------

const u2Ch1: Lesson = {
  physChemVisual: 'raoult_vapor_pressure',
  goal: 'Explicar fugacidad y actividad como generalizaciones de presión y concentración, aplicar las leyes de Raoult y Henry a mezclas líquidas y gases disueltos, e interpretar desviaciones positivas y negativas de la idealidad.',
  opening:
    'Los gases reales y las soluciones farmacéuticas rara vez se comportan de manera ideal cuando aumentan la presión o la concentración. La fugacidad y la actividad preservan exactamente la forma elegante de las ecuaciones termodinámicas del potencial químico incorporando la interacción molecular real.',
  sections: [
    [
      '1. Gases reales, fugacidad y actividad en mezclas',
      'El factor de compresibilidad Z = PV_m / (RT) cuantifica la desviación de un gas respecto a la idealidad (Z = 1). A presiones bajas predominan fuerzas atractivas (Z < 1); a presiones muy altas domina el volumen excluido repulsivo (Z > 1). Para conservar la estructura μ = μ° + RT ln(f/P°), se define la fugacidad f = φ·P, donde φ es el coeficiente de fugacidad (φ → 1 cuando P → 0).',
      'En fases condensadas (soluciones líquidas y sólidos), el papel equivalente lo cumple la actividad aᵢ = γᵢ · xᵢ (o γᵢ · cᵢ/c° en escala molar), donde γᵢ es el coeficiente de actividad. Así, el potencial químico real de cualquier componente en solución se escribe μᵢ = μᵢ*(T,P) + RT ln(aᵢ) = μᵢ* + RT ln(γᵢ xᵢ).',
    ],
    [
      '2. Ley de Raoult vs. ley de Henry y desviaciones de la idealidad',
      'En una solución ideal (interacciones A–A ≈ B–B ≈ A–B, Δ_mix H = 0, Δ_mix V = 0), la presión parcial de cada componente volátil cumple la ley de Raoult: Pᵢ = xᵢ · Pᵢ*, donde Pᵢ* es la presión de vapor del líquido puro. En soluciones reales diluidas, el disolvente tiende a obedecer Raoult (x_solv → 1, γ_solv → 1), mientras que el soluto rodeado mayoritariamente por moléculas de disolvente obedece la ley de Henry: Pᵢ = xᵢ · K_{H,i} (o c = k_H · P para gases disueltos).',
      'Las desviaciones de Raoult reflejan diferencias intermoleculares: una desviación POSITIVA (P_total > P_ideal, γ > 1, Δ_mix H > 0) ocurre cuando las interacciones A–B son más débiles que A–A y B–B (ej. etanol + agua o etanol + ciclohexano, facilitando el escape al vapor). Una desviación NEGATIVA (P_total < P_ideal, γ < 1, Δ_mix H < 0) surge cuando las atracciones A–B son más fuertes que en los puros (ej. acetona + cloroformo por puente de hidrógeno cruzado), pudiendo formar azeótropos de punto de ebullición máximo.',
    ],
    [
      '3. Composición del vapor y relevancia en formulación',
      'Combinando Raoult con la ley de Dalton (Pᵢ = yᵢ · P_total), la fracción molar en la fase vapor es y_A = P_A / P_total = (x_A P_A*) / (x_A P_A* + x_B P_B*). El vapor siempre se enriquece en el componente más volátil (mayor P*). En farmacia, la ley de Henry rige la solubilidad de oxígeno y CO₂ en inyectables y la desgasificación de soluciones; las desviaciones no ideales explican la codestilación de solventes y la solubilidad aumentada por cosolventes (agua-etanol-propilenglicol).',
    ],
  ],
  table: {
    caption: 'Comparación entre ley de Raoult, ley de Henry y desviaciones reales',
    rows: [
      ['Modelo / Régimen', 'Ecuación', 'Estado de referencia y aplicación'],
      ['Ley de Raoult (ideal)', 'Pᵢ = xᵢ · Pᵢ*', 'Líquido puro (xᵢ → 1) · Disolvente en soluciones diluidas y mezclas similares.'],
      ['Ley de Henry', 'Pᵢ = xᵢ · K_H  (o c = k_H · P)', 'Dilución infinita (xᵢ → 0) · Solubilidad de gases (O₂, CO₂) y solutos volátiles.'],
      ['Desviación positiva (w > 0)', 'P_real > P_ideal (γ > 1)', 'Atracción A–B débil · Riesgo de azeótropo de ebullición mínima.'],
      ['Desviación negativa (w < 0)', 'P_real < P_ideal (γ < 1)', 'Atracción A–B fuerte · Menor volatilidad; azeótropo de ebullición máxima.'],
    ],
  },
  examples: [
    [
      'Ejemplo 1: Presión total y composición de vapor en mezcla binaria ideal (ley de Raoult)',
      [
        'Se prepara una mezcla ideal con x_A = 0,40 y x_B = 0,60 a 50 °C, donde P_A* = 85,0 kPa y P_B* = 32,0 kPa.',
        'Presiones parciales: P_A = 0,40 × 85,0 = 34,0 kPa; P_B = 0,60 × 32,0 = 19,2 kPa.',
        'Presión total: P_total = 34,0 + 19,2 = 53,2 kPa.',
        'Fracción molar en vapor (Dalton): y_A = 34,0 / 53,2 = 0,639 (el vapor tiene 63,9% de A frente al 40,0% del líquido, enriqueciéndose en el componente más volátil).',
      ],
    ],
    [
      'Ejemplo 2: Solubilidad de oxígeno disuelto en agua por ley de Henry (25 °C)',
      [
        'La constante de Henry para O₂ en agua a 25 °C es k_H = 1,30 × 10⁻³ mol/(L·atm). La presión parcial atmosférica de O₂ es P_O2 ≈ 0,21 atm.',
        'Concentración molar de equilibrio: c_O2 = k_H · P_O2 = (1,30 × 10⁻³) × 0,21 = 2,73 × 10⁻⁴ mol/L = 0,273 mM.',
        'En mg/L (MM O₂ = 32,00 g/mol): 0,273 × 32,00 = 8,74 mg/L.',
        'Interpretación farmacéutica: un fármaco fácilmente oxidable (como adrenalina o ácido ascórbico) en solución acuosa queda expuesto a oxígeno disuelto; purgar con N₂ baja P_O2 y reduce proporcionalmente c_O2.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Estabilización de una solución inyectable sensible a oxidación mediante desplazamiento con N₂',
    context:
      'Una formulación acuosa de un principio activo fenólico sufre degradación oxidativa acelerada durante el almacenamiento en viales con espacio de cabeza de aire.',
    analysis:
      'De acuerdo con la ley de Henry, la concentración de O₂ disuelto en el vehículo acuoso es directamente proporcional a P_O2 en el espacio de cabeza del vial. Reducir la presión parcial de oxígeno del 21% (aire) a menos del 1% mediante burbujeo y barrido con nitrógeno gaseoso disminuye más de 20 veces la concentración de oxígeno disuelto disponible para reaccionar.',
    decision:
      'Combinar purga controlada con N₂ (ley de Henry), pH óptimo y antioxidante compatible, verificando oxígeno residual en el espacio de cabeza durante la validación de envasado.',
  },
  commonErrors: [
    [
      'Aplicar la ley de Raoult a un soluto gaseoso poco soluble (como O₂ o CO₂).',
      'La presión de vapor de O₂ líquido puro no existe como estado de referencia estable a 25 °C; corresponde la ley de Henry.',
    ],
    [
      'Confundir fracción molar líquida xᵢ con fracción molar en vapor yᵢ.',
      'En mezclas no azeotrópicas siempre y_A ≠ x_A: el vapor contiene mayor proporción del componente con menor punto de ebullición (mayor P*).',
    ],
    [
      'Suponer que Δ_mix H = 0 en todas las soluciones farmacéuticas acuosas.',
      'Las mezclas reales (ej. agua + etanol) exhiben interacciones intensas, Δ_mix H ≠ 0 y ligera contracción de volumen (Δ_mix V ≠ 0).',
    ],
  ],
  practice: [
    [
      'En una mezcla binaria ideal donde P_A* = 100 kPa y P_B* = 50 kPa, calcula P_total y y_A cuando x_A = 0,20.',
      'P_A = 0,20 × 100 = 20 kPa; P_B = 0,80 × 50 = 40 kPa. P_total = 60 kPa. y_A = 20 / 60 = 0,333 (vapor enriquecido en A).',
    ],
    [
      '¿Qué signo tiene Δ_mix H y si γ_A es mayor o menor que 1 cuando una mezcla exhibe desviación positiva respecto de la ley de Raoult?',
      'Δ_mix H > 0 (endotérmica, porque romper enlaces A–A/B–B cuesta más que formar A–B) y γ_A > 1 (mayor tendencia de escape al vapor).',
    ],
    [
      '¿Por qué el uso de etanol o propilenglicol puede aumentar exponencialmente la solubilidad de un fármaco poco polar en agua?',
      'Los cosolventes disminuyen la polaridad global del medio y los coeficientes de actividad γ del soluto hidrofóbico, haciendo más favorable su transferencia hacia la fase líquida.',
    ],
  ],
  unitSummary:
    'Fugacidad y actividad adaptan μ a sistemas reales; Raoult describe el comportamiento ideal y el disolvente diluido, Henry rige solutos diluidos y gases disueltos, y las desviaciones positivas/negativas (γ ≠ 1) reflejan el balance intermolecular A–B frente a A–A y B–B.',
  takeaway:
    'Usa Raoult para el disolvente (x → 1) y Henry para gases o solutos diluidos (x → 0); en el mundo real, siempre revisa el papel de γ.',
  feedback:
    'La relación entre presión de vapor, actividad y fuerzas intermoleculares te da una intuición directa para destilación, gases disueltos y cosolvencia.',
  sources: [SRC_IUPAC_MU, SRC_LIBRE_PCHEM],
};

const u2Ch2: Lesson = {
  physChemVisual: 'phase_lever_rule',
  goal: 'Aplicar la regla de las fases de Gibbs (F = C − P + 2), deducir y utilizar la ecuación de Clausius-Clapeyron para equilibrio líquido-vapor y emplear la regla de la palanca en diagramas binarios de fases.',
  opening:
    'Comprender un diagrama de fases permite responder preguntas críticas de la tecnología farmacéutica: ¿a qué presión y temperatura sublimar el hielo sin derretirlo en un liofilizador?, ¿qué fracción queda líquida durante una destilación de solventes?, o ¿cuántas variables pueden variarse libremente sin romper un equilibrio multifásico?',
  sections: [
    [
      '1. Regla de las fases de Gibbs',
      'En equilibrio termodinámico de un sistema no reactivo de C componentes distribuidos en P fases, la igualdad de potenciales químicos entre fases impone restricciones que reducen los grados de libertad intensivos F (variables como T, P o composición que pueden modificarse independientemente sin alterar el número de fases): F = C − P + 2.',
      'Para un componente puro (C = 1): en una sola fase (P = 1), F = 2 (T y P libres, región plana); en coexistencia de dos fases como líquido-vapor (P = 2), F = 1 (fijada T queda fijada la presión de vapor P); y en el punto triple (P = 3), F = 0 (sistema invariante: T y P únicas e inalterables).',
    ],
    [
      '2. Ecuación de Clapeyron y Clausius-Clapeyron',
      'A lo largo de cualquier frontera bifásica (dμ_α = dμ_β), igualar −S_m,α dT + V_m,α dP = −S_m,β dT + V_m,β dP conduce a la ecuación exacta de Clapeyron: dP/dT = ΔS_m / ΔV_m = ΔH_m / (T ΔV_m). Para fusión sólido-líquido explica la pendiente negativa anómala del agua (el hielo ocupa más volumen que el agua líquida, ΔV_fus < 0).',
      'Cuando una de las fases es vapor (vaporización o sublimación) a presiones moderadas, se asume V_m,gas ≫ V_m,cond y comportamiento de gas ideal (V_m,gas = RT/P), obteniéndose Clausius-Clapeyron: d(ln P)/dT = ΔH_vap / (RT²). Integrando con ΔH_vap aproximadamente constante en el intervalo [T₁, T₂]: ln(P₂/P₁) = −(ΔH_vap / R) · (1/T₂ − 1/T₁).',
    ],
    [
      '3. Diagramas binarios líquido-vapor y regla de la palanca',
      'En un diagrama T–x–y (a presión constante) de dos líquidos miscibles, la curva inferior (burbuja) muestra la composición líquida x_A y la superior (rocío) la composición vapor y_A. Dentro de la lente bifásica, una línea de reparto horizontal (tie-line) a temperatura T conecta el líquido (x_A) y el vapor (y_A) en equilibrio.',
      'Por balance de materia global (n = n_L + n_V y n·z_A = n_L·x_A + n_V·y_A), la regla de la palanca determina las fracciones molares de ambas fases: n_L / n = (y_A − z_A) / (y_A − x_A) y n_V / n = (z_A − x_A) / (y_A − x_A). El segmento opuesto gobierna la proporción de cada fase.',
    ],
  ],
  table: {
    caption: 'Aplicaciones de la regla de las fases y de las ecuaciones de frontera bifásica',
    rows: [
      ['Ecuación / Región', 'Expresión / Valor', 'Significado físico'],
      ['Regla de fases (C=1, P=1)', 'F = 1 − 1 + 2 = 2', 'Región monofásica (gas, líquido o sólido): T y P libres.'],
      ['Regla de fases (C=1, P=3)', 'F = 1 − 3 + 2 = 0', 'Punto triple (invariante: agua ≈ 0,01 °C, 0,611 kPa).'],
      ['Clausius-Clapeyron', 'ln(P₂/P₁) = −(ΔH_vap/R)(1/T₂ − 1/T₁)', 'Estima P_vap o ΔH_vap (no válida cerca del punto crítico).'],
      ['Regla de la palanca', 'f_L = (y_A − z_A)/(y_A − x_A)', 'Solo aplica dentro de la región bifásica (x_A < z_A < y_A).'],
    ],
  },
  examples: [
    [
      'Ejemplo 1: Presión de vapor del agua a 80 °C mediante Clausius-Clapeyron',
      [
        'Datos: P₁ = 101,3 kPa a T₁ = 373,15 K (100 °C); T₂ = 353,15 K (80 °C); ΔH_vap = 40,7 kJ/mol = 40 700 J/mol.',
        'Término (1/T₂ − 1/T₁) = (1/353,15 − 1/373,15) = 0,0028317 − 0,0026799 = +1,5177 × 10⁻⁴ K⁻¹.',
        'Exponente: −(40 700 / 8,3145) × 1,5177 × 10⁻⁴ = −4 895,1 × 1,5177 × 10⁻⁴ = −0,7429.',
        'P₂ = 101,3 × e^(−0,7429) = 101,3 × 0,4757 = 48,2 kPa (valor experimental cercano a 47,4 kPa; la leve diferencia refleja la variación de ΔH_vap con T).',
      ],
    ],
    [
      'Ejemplo 2: Regla de la palanca en equilibrio líquido-vapor binario',
      [
        'Una mezcla binaria de composición global z_A = 0,50 se mantiene dentro de la región bifásica donde la línea de reparto corta la curva de burbuja en x_A = 0,30 y la de rocío en y_A = 0,65.',
        'Longitud total de la línea de reparto: y_A − x_A = 0,65 − 0,30 = 0,35.',
        'Fracción de líquido: f_L = (y_A − z_A) / (y_A − x_A) = (0,65 − 0,50) / 0,35 = 0,15 / 0,35 = 0,429 (42,9%).',
        'Fracción de vapor: f_V = (z_A − x_A) / (y_A − x_A) = (0,50 − 0,30) / 0,35 = 0,20 / 0,35 = 0,571 (57,1%). Verificación: 42,9% + 57,1% = 100,0%.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Control de vacío en liofilización (secado por sublimación) de un biológico',
    context:
      'Una proteína terapéutica termolábil debe liofilizarse eliminando hielo por sublimación directa sin pasar por fase líquida (evitando desnaturalización y colapso de torta).',
    analysis:
      'En el diagrama de fases del agua pura, la sublimación ocurre exclusivamente por debajo del punto triple (0,01 °C y 0,611 kPa ≈ 4,58 mmHg). Por ello la cámara opera a presiones muy reducidas (ej. 0,01–0,03 kPa) mientras la curva hielo-vapor sigue la ecuación de Clausius-Clapeyron con ΔH_sub ≈ 51 kJ/mol.',
    decision:
      'Mantener presión y temperatura de producto por debajo del punto triple (y de la temperatura eutéctica/colapso de la formulación), monitoreando la presión para evitar fusión accidental.',
  },
  commonErrors: [
    [
      'Invertir los segmentos en la regla de la palanca (asignar (z_A − x_A) a la fase líquida).',
      'Comprueba el sentido físico: cuando z_A está muy cerca de x_A (casi líquido puro), f_L debe tender a 1 → el numerador de f_L es el segmento OPUESTO (y_A − z_A).',
    ],
    [
      'Usar Clausius-Clapeyron en °C o con R en L·atm/(mol·K) frente a ΔH en J/mol.',
      'Mantén consistencia estricta: ΔH en J/mol, R = 8,3145 J/(mol·K) y T en kelvin (K).',
    ],
    [
      'Olvidar que en mezclas con P fija el diagrama T–x ya consume un grado de libertad.',
      'La regla modificada a presión constante es F’ = C − P + 1 (por eso en C = 2, P = 2 queda un solo grado de libertad: al fijar T se fijan x_A e y_A).',
    ],
  ],
  practice: [
    [
      'Calcula los grados de libertad F para un sistema de 2 componentes (C = 2) en 2 fases (P = 2) sin restricciones externas.',
      'F = C − P + 2 = 2 − 2 + 2 = 2 (por ejemplo, fijando T y P quedan determinadas las composiciones de equilibrio).',
    ],
    [
      'En una línea de reparto con x_A = 0,20, y_A = 0,70 y composición global z_A = 0,30, ¿predomina el líquido o el vapor? Calcúlalo.',
      'Predomina el líquido porque z_A está más cerca de x_A. f_L = (0,70 − 0,30) / (0,70 − 0,20) = 0,40 / 0,50 = 80,0% líquido y 20,0% vapor.',
    ],
    [
      '¿Por qué no puede aplicarse Clausius-Clapeyron a la fusión sólido-líquido?',
      'Porque el cambio de volumen molar ΔV_fus es muy pequeño y no existe fase gaseosa ideal con V_m,gas ≫ V_m,sól. Debe usarse la ecuación exacta de Clapeyron.',
    ],
  ],
  unitSummary:
    'La regla de las fases delimita las variables independientes en equilibrio; Clausius-Clapeyron predice presiones de vapor y sublimación a partir de ΔH; y la regla de la palanca cuantifica las proporciones de líquido y vapor en diagramas binarios.',
  takeaway:
    'Siempre verifica si estás en región monofásica o bifásica, y comprueba en la palanca que la fase mayoritaria es la más cercana a z_A.',
  feedback:
    'Dominar punto triple, Clausius-Clapeyron y diagramas T–x–y conecta directamente la termodinámica con destilación, evaporación rotativa y liofilización.',
  sources: [SRC_LIBRE_PCHEM, SRC_UCHILE],
};

// ---------------------------------------------------------------------------
// UNIDAD 3 — EQUILIBRIO QUÍMICO Y ELECTROQUÍMICA (Semanas 9–12)
// ---------------------------------------------------------------------------

const u3Ch1: Lesson = {
  goal: 'Relacionar Δ_r G, Δ_r G°, el cociente de reacción Q y la constante termodinámica K mediante actividades, y cuantificar efectos de fuerza iónica (ley límite de Debye-Hückel) sobre equilibrios ácido-base y de solubilidad.',
  opening:
    'En QF-201 las constantes K se trataban con concentraciones molares ideales; en soluciones electrolíticas reales —como el plasma sanguíneo, sueros fisiológicos o tampones HPLC— las atracciones electrostáticas entre iones apantallan sus cargas, reduciendo su actividad efectiva y desplazando equilibrios de solubilidad y pH.',
  sections: [
    [
      '1. Δ_r G, Δ_r G° y constante termodinámica K',
      'En una reacción general Σ νᵢ Aᵢ = 0 (νᵢ > 0 productos, < 0 reactivos), la energía libre de reacción a una composición dada es Δ_r G = Σ νᵢ μᵢ = Δ_r G° + RT ln Q, donde Q = Π aᵢ^{νᵢ} es el cociente de reacción adimensional formulado en ACTIVIDADES. Cuando Δ_r G < 0 la reacción avanza espontáneamente hacia la derecha; cuando Δ_r G > 0 hacia la izquierda.',
      'En el equilibrio Δ_r G = 0 y Q = K, resultando Δ_r G° = −RT ln K (o K = e^{−Δ_r G°/RT}). La ecuación de van ’t Hoff, d(ln K)/dT = Δ_r H° / (RT²), describe cómo cambia K con la temperatura: procesos endotérmicos (ΔH° > 0) aumentan K al calentar; exotérmicos (ΔH° < 0) disminuyen K.',
    ],
    [
      '2. Fuerza iónica y ley límite de Debye-Hückel',
      'En soluciones electrolíticas la no idealidad crece rápidamente con la carga zᵢ y la concentración cᵢ de TODOS los iones presentes, sintetizados en la fuerza iónica I = ½ Σ cᵢ zᵢ² (mol/L). Para soluciones acuosas muy diluidas (típ. I < 0,01 M a 25 °C), la ley límite de Debye-Hückel predice el coeficiente de actividad iónico medio γ± mediante: log₁₀(γ±) = −A · |z₊ z₋| · √I, donde A ≈ 0,509 L¹/²·mol⁻¹/² en agua a 25 °C.',
      'A mayor carga iónica (ej. MgSO₄, |z₊z₋| = 4 frente a NaCl, |z₊z₋| = 1) o mayor fuerza iónica, γ± disminuye drásticamente por debajo de 1 debido a la atmósfera iónica de carga opuesta que estabiliza cada ion en solución.',
    ],
    [
      '3. Consecuencia sobre solubilidad y equilibrios ácido-base',
      'La solubilidad termodinámica de una sal poco soluble (ej. AgCl o BaSO₄) obedece K_ps = a(Ag⁺)·a(Cl⁻) = γ₊γ₋ [Ag⁺][Cl⁻] = γ±² s². Si se añade una sal inerte (efecto salino / aumento de I), γ± baja y por tanto la solubilidad molar s = √K_ps / γ± AUMENTA para mantener constante el producto de actividades. De manera análoga, el pKₐ aparente medido en concentración difiere ligeramente del pKₐ termodinámico en presencia de electrolitos fisiológicos (I ≈ 0,15 M en plasma).',
    ],
  ],
  table: {
    caption: 'Impacto de la fuerza iónica y la carga sobre γ± (agua, 25 °C, A = 0,509)',
    rows: [
      ['Electrolito (0,010 M)', 'Fuerza iónica I', 'γ± (Debye-Hückel límite) e interpretación'],
      ['NaCl (1:1)', 'I = 0,010 M', 'log₁₀ γ± = −0,0509 → γ± = 0,889 (desviación moderada ~11%).'],
      ['CaCl₂ (2:1)', 'I = 0,030 M', 'Mayor carga y mayor I reducen aún más la actividad efectiva.'],
      ['MgSO₄ (2:2)', 'I = 0,040 M', 'log₁₀ γ± = −0,407 → γ± = 0,392 (estimación límite; exige ecuación extendida en rigor).'],
      ['Solubilidad de sal MX', 's = √K_ps / γ±', 'Al bajar γ± (mayor I) aumenta la solubilidad molar real (efecto salino).'],
    ],
  },
  examples: [
    [
      'Ejemplo 1: Relación entre Δ_r G° y K a 298,15 K',
      [
        'Para un equilibrio de unión receptor-ligando o reacción con K = 100 a T = 298,15 K: ln(100) = 4,6052.',
        'Δ_r G° = −RT ln K = −(8,3145)(298,15)(4,6052) = −11 416 J/mol = −11,42 kJ/mol.',
        'Interpretación termodinámica: cada incremento de un factor 10 en K a 298,15 K corresponde aproximadamente a −5,71 kJ/mol en Δ_r G° (RT ln 10 ≈ 5,708 kJ/mol).',
      ],
    ],
    [
      'Ejemplo 2: Fuerza iónica y γ± para NaCl 0,010 M vs. MgSO₄ 0,010 M (25 °C)',
      [
        'NaCl 0,010 M: I = ½[0,010(1²) + 0,010(−1)²] = 0,010 M. log₁₀ γ± = −0,509 × |1×(−1)| × √0,010 = −0,0509 → γ± = 0,889.',
        'MgSO₄ 0,010 M: I = ½[0,010(2²) + 0,010(−2)²] = 0,040 M. log₁₀ γ± = −0,509 × |2×(−2)| × √0,040 = −0,509 × 4 × 0,200 = −0,4072 → γ± = 0,392.',
        'Nota crítica: en MgSO₄ la fuerza iónica ya supera el límite estricto (<0,01 M) de la ecuación límite; en cálculos de alta precisión se utiliza Debye-Hückel extendida o Davies.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Diferencia entre pH calculado con concentraciones y actividad en solución salina isotónica',
    context:
      'En el diseño de un tampón fosfato isotónico (NaCl 0,15 M) para colirio oftálmico, el pH experimental medido con electrodo resulta ligeramente distinto al estimado con Henderson-Hasselbalch usando el pKₐ termodinámico de tablas (I → 0).',
    analysis:
      'Los electrodos potenciométricos responden a la actividad del ion hidrógeno (a_{H⁺}), no a su concentración molar analítica. A fuerza iónica fisiológica (~0,15 M), los iones divalentes del tampón (HPO₄²⁻) experimentan un fuerte descenso de γᵢ, desplazando el pKₐ aparente varias décimas de unidad.',
    decision:
      'Verificar siempre el pH final con pH-metro calibrado en tampones trazables y considerar coeficientes de actividad (ecuación de Davies/extendida) en el modelamiento de tampones y solubilidad de sales farmacéuticas.',
  },
  commonErrors: [
    [
      'Usar Δ_r G° = 0 para decidir si una reacción está en equilibrio.',
      'El equilibrio corresponde a Δ_r G = 0 (no Δ_r G° = 0). Δ_r G° es una constante a T fija que determina el valor de K.',
    ],
    [
      'Olvidar elevar al cuadrado las cargas zᵢ en el cálculo de fuerza iónica I.',
      'Un ion divalente (z = ±2) contribuye cuatro veces más que un monovalente (z = ±1) a la fuerza iónica a igual concentración.',
    ],
    [
      'Aplicar la ley límite de Debye-Hückel directamente a concentraciones 1 M.',
      'La ley límite solo es cuantitativamente precisa para soluciones muy diluidas (I < 0,01 M); a mayor I se requiere ecuación extendida o Davies.',
    ],
  ],
  practice: [
    [
      'Calcula Δ_r G° (en kJ/mol) a 298,15 K si un proceso tiene K = 1,00 × 10⁻⁴.',
      'Δ_r G° = −RT ln(10⁻⁴) = −8,3145 × 298,15 × (−9,2103) = +22 832 J/mol = +22,8 kJ/mol (reactivos fuertemente favorecidos).',
    ],
    [
      'Calcula la fuerza iónica I de una solución de CaCl₂ 0,010 M asumiendo disociación completa.',
      '[Ca²⁺] = 0,010 M, [Cl⁻] = 0,020 M. I = ½[0,010(2²) + 0,020(1²)] = ½[0,040 + 0,020] = 0,030 M (tres veces la molaridad nominal).',
    ],
    [
      '¿Qué sucede cualitativamente con la solubilidad molar de BaSO₄ si se agrega KNO₃ 0,05 M (sal inerte sin iones comunes)?',
      'Aumenta (efecto salino): mayor fuerza iónica reduce γ± de Ba²⁺ y SO₄²⁻, permitiendo disolver mayor concentración molar para mantener constante K_ps = a(Ba²⁺)·a(SO₄²⁻).',
    ],
  ],
  unitSummary:
    'La relación Δ_r G° = −RT ln K conecta termodinámica y equilibrio mediante actividades; la fuerza iónica I = ½ Σ cᵢ zᵢ² reduce γ± (Debye-Hückel), explicando el efecto salino en solubilidad y las desviaciones aparentes en tampones fisiológicos.',
  takeaway:
    'En soluciones reales, la constante K es constante en actividades, no en concentraciones crudas.',
  feedback:
    'Dominar fuerza iónica y actividades explica al fin por qué la solubilidad de sales y el pH real dependen del entorno salino total.',
  sources: [SRC_FLEMING_MU, SRC_IUPAC_MU],
};

const u3Ch2: Lesson = {
  physChemVisual: 'nernst_cell_potential',
  goal: 'Conectar energía libre y trabajo eléctrico máximo (ΔG = −nFE), deducir y aplicar la ecuación de Nernst a celdas galvánicas y de concentración, y evaluar equilibrio electroquímico y potencial redox en mediciones analíticas.',
  opening:
    'Una celda electroquímica transforma directamente energía libre de Gibbs de una reacción redox en trabajo eléctrico útil (o viceversa en electrólisis). Por eso el potenciómetro se convierte en un termómetro termodinámico: cada milivoltio registrado informa sobre ΔG, actividades iónicas y cuán lejos se encuentra el sistema del equilibrio.',
  sections: [
    [
      '1. Potencial de celda, trabajo eléctrico máximo y ΔG = −nFE',
      'En una celda electroquímica en condiciones reversibles (corriente infinitesimal), el trabajo eléctrico máximo realizado por el sistema equivale a la variación de energía libre de Gibbs: Δ_r G = w_elec,max = −n·F·E, donde n es el número de moles de electrones transferidos por mol de reacción, F = 96 485 C/mol es la constante de Faraday y E es el potencial de celda (V = J/C).',
      'Así, una reacción redox es espontánea cuando E > 0 V (Δ_r G < 0). En condiciones estándar (todas las actividades iguales a 1), Δ_r G° = −n·F·E°. Como E es una propiedad intensiva (diferencia de potencial entre cátodo y ánodo: E_celda = E_red,cátodo − E_red,ánodo), al multiplicar los coeficientes estequiométricos de una semirreacción NUNCA se multiplica E°.',
    ],
    [
      '2. Ecuación de Nernst y determinación electroquímica de K',
      'Sustituyendo Δ_r G = Δ_r G° + RT ln Q y dividiendo ambos lados por −nF se deduce la ecuación de Nernst: E = E° − (RT / nF) ln Q = E° − [(RT ln 10) / nF] log₁₀ Q. A 298,15 K (25 °C), RT ln 10 / F = 0,05916 V (59,16 mV por década de Q para n = 1).',
      'En el equilibrio (batería agotada), Δ_r G = 0 y E = 0 V, mientras Q = K; por tanto log₁₀ K = (n · E°) / 0,05916 (a 25 °C). Incluso celdas de concentración construidas con los mismos electrodos pero distintas actividades (E° = 0 V) generan potencial espontáneo impulsado exclusivamente por la entropía de mezcla: E = −(RT/nF) ln(a_baja / a_alta) > 0.',
    ],
    [
      '3. Interpretación de mediciones electroquímicas y límites',
      'Las mediciones potenciométricas reales (pH-metros, electrodos selectivos ISE y titulaciones redox) operan a corriente casi nula para no perturbar el equilibrio ni inducir sobrepotenciales o polarización. Sin embargo, los potenciales de unión líquida (junction potential) y la sensibilidad a actividades (en lugar de concentraciones) limitan la exactitud si no se calibran con tampones o soluciones estándar de fuerza iónica similar.',
    ],
  ],
  table: {
    caption: 'Signos y relaciones termodinámicas en celdas electroquímicas',
    rows: [
      ['Condición', 'E (V) y Δ_r G', 'Significado físico'],
      ['E > 0 V (Q < K)', 'Δ_r G < 0', 'Espontánea en sentido directo (celda galvánica).'],
      ['E = 0 V (Q = K)', 'Δ_r G = 0', 'Equilibrio termodinámico alcanzado (sin trabajo neto).'],
      ['E < 0 V (Q > K)', 'Δ_r G > 0', 'No espontánea; exige aporte externo (electrólisis).'],
      ['Pendiente Nernst (25 °C)', '−59,16 / n (mV/década)', 'Para n = 2, cada ×10 en Q baja E en 29,58 mV.'],
    ],
  },
  examples: [
    [
      'Ejemplo 1: Potencial de celda Daniell (Zn | Zn²⁺ || Cu²⁺ | Cu) fuera de condiciones estándar',
      [
        'Datos a 298,15 K: E° = +1,100 V, n = 2 mol e⁻, cociente de reacción Q = a(Zn²⁺)/a(Cu²⁺) = 0,010 (es decir, mayor reactivo Cu²⁺ que producto Zn²⁺).',
        'Ecuación de Nernst: E = 1,100 − [8,3145 × 298,15 / (2 × 96 485)] · ln(0,010) = 1,100 − (0,01285) × (−4,6052) = 1,100 + 0,059 = 1,159 V.',
        'Energía libre instantánea: Δ_r G = −nFE = −2 × 96 485 × 1,159 = −223 653 J/mol = −223,7 kJ/mol (frente a Δ_r G° = −212,3 kJ/mol).',
        'Constante de equilibrio: log₁₀ K = (2 × 1,100) / 0,05916 = 37,2 (reacción prácticamente cuantitativa).',
      ],
    ],
    [
      'Ejemplo 2: Celda de concentración e impacto de la temperatura',
      [
        'Dos compartimentos idénticos con electrodo de Ag/Ag⁺ (n = 1, E° = 0 V) tienen actividades a₁ = 0,0010 y a₂ = 0,100 a 25 °C.',
        'El sentido espontáneo busca igualar actividades (transferencia neta desde a₂ hacia a₁), de modo que Q = a₁/a₂ = 0,010.',
        'Potencial generado: E = 0 − (0,05916 / 1) × log₁₀(0,010) = +0,118 V (118 mV).',
        'Nota biofísica: es el mismo principio físico detrás del potencial de equilibrio iónico de Nernst en membranas celulares (QF-304).',
      ],
    ],
  ],
  applicationCase: {
    title: 'Sensores potenciométricos de iones y control de estabilidad redox de formulaciones',
    context:
      'En una formulación líquida que contiene ácido ascórbico se mide el potencial redox (ORP) frente a un electrodo de referencia Ag/AgCl para detectar oxidación temprana durante un estudio de estabilidad.',
    analysis:
      'La relación entre las especies oxidadas y reducidas gobierna el potencial según Nernst; al oxidarse el antioxidante aumenta Q = [ox]/[red] y el potencial se desplaza en sentido positivo. Sin embargo, el potencial solo es rigurosamente cuantitativo si la reacción en el electrodo es reversible, rápida y libre de interferentes.',
    decision:
      'Utilizar el monitoreo electroquímico como indicador rápido de tendencia redox y confirmar cuantitativamente la integridad química del antioxidante mediante método selectivo (ej. HPLC o titulación yodométrica).',
  },
  commonErrors: [
    [
      'Multiplicar E° por 2 cuando se multiplica por 2 una semirreacción para balancear electrones.',
      'El potencial E° es una propiedad intensiva (J/C); se balancean los electrones usando n en ΔG° = −nFE°, nunca escalando E°.',
    ],
    [
      'Confundir logaritmo natural (ln) con logaritmo decimal (log₁₀) en Nernst.',
      '0,02569/n acompaña a ln Q; 0,05916/n acompaña a log₁₀ Q (a 298,15 K). Mezclarlos introduce un error de factor 2,303.',
    ],
    [
      'Olvidar la dependencia de Nernst con la temperatura T.',
      'A 37 °C fisiológico (310,15 K), RT ln 10 / F sube de 59,16 mV a 61,54 mV por década (n = 1).',
    ],
  ],
  practice: [
    [
      'Si una celda electroquímica con n = 2 presenta E° = +0,400 V a 25 °C, calcula Δ_r G° (kJ/mol) y log₁₀ K.',
      'Δ_r G° = −2 × 96 485 × 0,400 = −77 188 J/mol = −77,2 kJ/mol. log₁₀ K = (2 × 0,400) / 0,05916 = 13,5.',
    ],
    [
      'En una celda con n = 2 y E° = +0,800 V a 25 °C, ¿cuánto cambia el potencial E si Q aumenta por un factor de 100?',
      'ΔE = −(0,05916 / 2) × log₁₀(100) = −0,02958 × 2 = −0,0592 V (cae a +0,741 V).',
    ],
    [
      'Explica por qué el pH-metro debe operar con una impedancia de entrada muy alta (corriente casi cero).',
      'Si circulara corriente apreciable, ocurriría electrólisis y polarización en la interfase del electrodo, midiendo un potencial alterado lejos del equilibrio nernstiano.',
    ],
  ],
  unitSummary:
    'La electroquímica traduce directamente energía libre en potencial (ΔG = −nFE); la ecuación de Nernst explica cómo varían E y la espontaneidad con Q y T, vinculando celdas galvánicas, constantes K y sensores analíticos potenciométricos.',
  takeaway:
    'E > 0 siempre equivale a ΔG < 0; revisa siempre n, temperatura T y si la fórmula usa ln o log₁₀.',
  feedback:
    'Esta unidad unifica la termodinámica de QF-403 con la bioelectricidad de QF-304 y la potenciometría de QF-402.',
  sources: [SRC_FLEMING_MU, SRC_LIBRE_PCHEM],
};

// ---------------------------------------------------------------------------
// UNIDAD 4 — CINÉTICA, TRANSPORTE E INTEGRACIÓN FARMACÉUTICA (Semanas 13–16)
// ---------------------------------------------------------------------------

const u4Ch1: Lesson = {
  physChemVisual: 'arrhenius_plot',
  goal: 'Integrar las ecuaciones cinéticas de orden cero, primero y segundo; calcular semivida (t₁/₂) y vida útil (t₉₀); y aplicar la ecuación de Arrhenius para cuantificar dependencia térmica, energía de activación (Eₐ) y efecto catalítico.',
  opening:
    'La termodinámica predice SI un fármaco puede degradarse; la cinética responde CUÁN RÁPIDO ocurrirá. Muchos medicamentos son termodinámicamente inestables en presencia de agua u oxígeno, pero gracias a una energía de activación suficientemente alta conservan más del 90% de potencia durante 24 o 36 meses.',
  sections: [
    [
      '1. Leyes de velocidad integradas: órdenes cero, primero y segundo',
      'Para la descomposición de una especie A, la ley diferencial v = −d[A]/dt = k[A]ᵐ se integra obteniendo tres modelos clave en farmacia. Orden cero (m = 0): [A] = [A]₀ − k₀ t (velocidad constante, típico de suspensiones saturadas o liberación controlada); t₁/₂ = [A]₀/(2k₀) y t₉₀ = 0,10 [A]₀/k₀ (k₀ en mol/(L·s)).',
      'Primer orden (m = 1): ln([A]/[A]₀) = −k₁ t o [A] = [A]₀ e^{−k₁ t} (típico de hidrólisis en solución diluida); su semivida t₁/₂ = ln(2)/k₁ y su tiempo de degradación al 10% (t₉₀ = ln(1/0,9)/k₁ ≈ 0,1054/k₁) son independientes de la concentración inicial (k₁ en s⁻¹). Segundo orden simple (m = 2): 1/[A] = 1/[A]₀ + k₂ t; aquí t₁/₂ = 1/(k₂ [A]₀) aumenta a medida que el reactivo se consume (k₂ en L/(mol·s)).',
    ],
    [
      '2. Dependencia de la temperatura y ecuación de Arrhenius',
      'La ecuación de Arrhenius cuantifica cómo crece la constante cinética k con la temperatura absoluta T: k = A · exp(−Eₐ / RT), donde A es el factor preexponencial (frecuencia de colisiones correctamente orientadas) y Eₐ es la energía de activación (J/mol). En forma linealizada: ln k = ln A − (Eₐ / R)(1/T).',
      'Entre dos temperaturas T₁ y T₂, ln(k₂/k₁) = −(Eₐ / R)(1/T₂ − 1/T₁). En estudios acelerados de estabilidad farmacéutica (p. ej. 40 °C frente a 25 °C), un aumento de temperatura acelera la reacción según Eₐ —una Eₐ típica de hidrólisis ronda 60–90 kJ/mol, duplicando o cuadruplicando la velocidad por cada 10–15 °C.',
    ],
    [
      '3. Catálisis: control cinético sin alterar el equilibrio termodinámico',
      'Un catalizador (ácido/base específica o enzima) abre una ruta de reacción alternativa con menor energía de activación Eₐ, aumentando drásticamente tanto k_directa como k_inversa. Sin embargo, NO altera los estados inicial ni final: Δ_r H°, Δ_r G° y la constante de equilibrio K permanecen exactamente iguales.',
    ],
  ],
  table: {
    caption: 'Comparación de modelos cinéticos integrados (orden 0, 1 y 2)',
    rows: [
      ['Orden', 'Ecuación integrada y gráfico lineal', 'Unidades de k y t₁/₂'],
      ['Orden 0', '[A] = [A]₀ − k₀t · ([A] vs. t)', 'mol/(L·s) · t₁/₂ = [A]₀ / (2k₀)'],
      ['Orden 1', 'ln[A] = ln[A]₀ − k₁t · (ln[A] vs. t)', 's⁻¹ · t₁/₂ = ln(2) / k₁ (indep. de [A]₀)'],
      ['Orden 2', '1/[A] = 1/[A]₀ + k₂t · (1/[A] vs. t)', 'L/(mol·s) · t₁/₂ = 1 / (k₂ [A]₀)'],
    ],
  },
  examples: [
    [
      'Ejemplo 1: Semivida y tiempo de vida útil t₉₀ en primer orden vs. segundo orden',
      [
        'Degradación de primer orden con k₁ = 0,025 día⁻¹: t₁/₂ = ln(2) / 0,025 = 0,6931 / 0,025 = 27,7 días. Vida útil al 90% restante: t₉₀ = ln(1/0,9) / 0,025 = 0,10536 / 0,025 = 4,21 días.',
        'Reacción de segundo orden con k₂ = 0,050 L/(mol·s) y [A]₀ = 0,20 mol/L: primera semivida t₁/₂ = 1 / (0,050 × 0,20) = 100,0 s.',
        'Interpretación: si en segundo orden se duplica [A]₀ a 0,40 mol/L, la semivida cae a la mitad (50,0 s); en primer orden permanece invariable.',
      ],
    ],
    [
      'Ejemplo 2: Factor de aceleración por temperatura (Arrhenius) entre 25 °C y 40 °C',
      [
        'Un medicamento se degrada con Eₐ = 70,0 kJ/mol (70 000 J/mol). Se compara T₁ = 298,15 K (25 °C) frente a T₂ = 313,15 K (40 °C).',
        '1/T₂ − 1/T₁ = (1/313,15) − (1/298,15) = 0,0031934 − 0,0033540 = −1,6066 × 10⁻⁴ K⁻¹.',
        'ln(k₂/k₁) = −(70 000 / 8,3145) × (−1,6066 × 10⁻⁴) = +1,3526.',
        'k₂ / k₁ = e^(1,3526) = 3,87. La degradación ocurre casi cuatro veces más rápido a 40 °C que a 25 °C.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Estabilidad acelerada de un antibiótico en suspensión oral',
    context:
      'En una formulación líquida reconstituida que sufre hidrólisis de primer orden con Eₐ = 70 kJ/mol, un ensayo a 40 °C muestra degradación del 10% en 5 días. Se desea estimar preliminarmente la tendencia a 25 °C.',
    analysis:
      'Si el mecanismo de degradación y el orden se mantienen sin cambios entre 25 °C y 40 °C, el factor de aceleración calculado por Arrhenius (3,87×) sugiere una vida útil estimada cercana a 5 × 3,87 ≈ 19 días a 25 °C. Sin embargo, si ocurren cambios de pH, precipitación o fusión de excipientes a 40 °C, la extrapolación lineal falla.',
    decision:
      'Usar Arrhenius como herramienta de planificación y siempre confirmar las fechas de vencimiento oficiales mediante estudios de estabilidad en tiempo real a temperatura controlada (condiciones ICH Q1A).',
  },
  commonErrors: [
    [
      'Suponer que un catalizador desplaza el equilibrio hacia mayor rendimiento final de producto.',
      'El catalizador baja Eₐ y acelera igualmente la reacción directa e inversa; solo reduce el tiempo para alcanzar el mismo K.',
    ],
    [
      'Extrapolar Arrhenius a través de una transición de fase (ej. congelación o fusión de excipiente).',
      'Al cambiar el estado físico cambia el mecanismo y Eₐ; la gráfica ln k vs. 1/T se quiebra y pierde linealidad.',
    ],
    [
      'Confundir t₁/₂ (50% remanente) con t₉₀ (90% remanente, criterio habitual de vida útil).',
      'En primer orden t₉₀ ≈ 0,152 × t₁/₂ (mucho más corto que la semivida).',
    ],
  ],
  practice: [
    [
      'Si una degradación de orden 1 tiene t₁/₂ = 100 días, calcula k₁ y t₉₀.',
      'k₁ = 0,69315 / 100 = 0,00693 día⁻¹. t₉₀ = 0,10536 / 0,00693 = 15,2 días.',
    ],
    [
      'Una reacción sigue orden cero con [A]₀ = 100 mg/mL y k₀ = 2,0 mg/(mL·mes). ¿Cuánto vale t₉₀ y t₁/₂?',
      't₉₀ = (0,10 × 100) / 2,0 = 5,0 meses. t₁/₂ = (0,50 × 100) / 2,0 = 25,0 meses.',
    ],
    [
      'Explica por qué a mayor energía de activación Eₐ, la constante cinética k es más sensible a los cambios de temperatura.',
      'Porque la pendiente de ln k vs. 1/T es −Eₐ/R: una Eₐ grande implica una curva mucho más empinada y un mayor factor k₂/k₁ ante el mismo ΔT.',
    ],
  ],
  unitSummary:
    'Las leyes integradas (orden 0, 1 y 2) describen la evolución temporal de la concentración y fijan t₉₀; Arrhenius conecta k con T mediante Eₐ y explica la catálisis y las pruebas de estabilidad acelerada.',
  takeaway:
    'Termodinámica fija el destino (K), cinética fija la velocidad (k) y Arrhenius cuantifica el precio térmico de cruzar la barrera Eₐ.',
  feedback:
    'Distinguir con rapidez orden 0, 1 y 2 y calcular factores de aceleración térmica te prepara para biofarmacia y estabilidad farmacéutica.',
  sources: [SRC_LIBRE_PCHEM, SRC_UCHILE],
};

const u4Ch2: Lesson = {
  physChemVisual: 'fick_diffusion_profile',
  goal: 'Aplicar la primera y segunda ley de Fick al transporte difusivo de solutos, interpretar el significado de la longitud característica √(2Dt) y sus límites físicos, e integrar termodinámica, equilibrio y cinética en un marco fisicoquímico coherente.',
  opening:
    'Que un medicamento sea soluble y estable no basta: debe difundir desde la forma farmacéutica, atravesar la capa límite estancada de fluido intestinal y permear membranas biológicas. Las leyes de Fick son el eslabón entre el potencial químico y el transporte real de masa en el organismo y en procesos industriales.',
  sections: [
    [
      '1. Primera ley de Fick y flujo en estado estacionario',
      'Impulsada por gradientes de potencial químico (que en soluciones diluidas equivalen a gradientes de concentración), la difusión neta ocurre espontáneamente desde alta hacia baja concentración. La primera ley de Fick describe el flujo molar J (mol/(m²·s)) en estado estacionario: J = −D · (dC / dx), donde D es el coeficiente de difusión (m²/s) y el signo negativo indica que el flujo apunta en dirección decreciente de concentración.',
      'A través de una membrana plana homogénea de espesor L en régimen estacionario (condiciones sink: C_receptor ≈ 0), el gradiente es lineal y el flujo resulta J = D · K_p · C₀ / L = P_eff · C₀, donde K_p es el coeficiente de reparto membrana/vehículo y P_eff = D·K_p/L es la permeabilidad (m/s). Según la relación de Stokes-Einstein (D = k_B T / (6πηr)), las moléculas pequeñas difunden más rápido que las macromoléculas y la viscosidad η frena la difusión.',
    ],
    [
      '2. Segunda ley de Fick y escala temporal √(2Dt)',
      'Cuando la concentración varía con el tiempo (régimen no estacionario), la conservación de masa conduce a la segunda ley de Fick: ∂C/∂t = D · (∂²C / ∂x²). Para una fuente constante C₀ en un medio semi-infinito inicialmente vacío, la solución analítica es C(x, t) = C₀ · erfc[x / (2√(Dt))].',
      'Una conclusión física universal es que la distancia media recorrida por difusión solo crece como la raíz cuadrada del tiempo: δ ≈ √(2Dt). Por eso la difusión es rapidísima a escala micrométrica (membranas celulares) pero extremadamente lenta a escala de centímetros, explicando por qué el organismo necesita convección sanguínea y agitación en ensayos de disolución.',
    ],
    [
      '3. Integración final: termodinámica, equilibrio y cinética farmacéutica',
      'En cualquier proceso real —como la liberación y estabilidad de un parche transdérmico o un comprimido— convergen los tres pilares de QF-403: (1) Termodinámica (μ, ΔG, actividad): define la fuerza impulsora de partición y estabilidad polimórfica; (2) Equilibrio (Raoult, Henry, fases, K, Nernst): determina solubilidad máxima y estado iónico; y (3) Cinética y transporte (Arrhenius, Fick): establecen la velocidad de degradación y de llegada al sitio de acción.',
    ],
  ],
  table: {
    caption: 'Síntesis integradora de las leyes de transporte difusivo y sus límites',
    rows: [
      ['Modelo', 'Ecuación y unidades', 'Condición de validez / Límite'],
      ['1.ª ley de Fick', 'J = −D (dC/dx) · [mol/(m²·s)]', 'Estado estacionario, solución diluida, D constante, sin convección.'],
      ['2.ª ley de Fick', '∂C/∂t = D (∂²C/∂x²)', 'Régimen transiente; distancia característica √(2Dt).'],
      ['Stokes-Einstein', 'D = k_B T / (6πηr) · [m²/s]', 'Solutos esféricos grandes frente al disolvente; fluido newtoniano.'],
      ['Membrana (permeabilidad)', 'J = (D·K_p / L) · ΔC', 'Homogénea, condiciones sink; ignora capas límite externas.'],
    ],
  },
  examples: [
    [
      'Ejemplo 1: Flujo molar estacionario a través de una membrana polimérica',
      [
        'Un fármaco difunde a través de una lámina de espesor L = 0,20 mm (2,0 × 10⁻⁴ m) con D = 2,0 × 10⁻¹⁰ m²/s y gradiente ΔC = 5,0 mol/m³ (condición sink: C₂ ≈ 0).',
        'Primera ley de Fick: J = D · ΔC / L = (2,0 × 10⁻¹⁰ m²/s × 5,0 mol/m³) / (2,0 × 10⁻⁴ m) = 5,00 × 10⁻⁶ mol/(m²·s).',
        'Comprobación dimensional: (m²/s) · (mol/m³) / m = mol/(m²·s). Correcto.',
        'Interpretación: si se duplica el espesor L de la membrana manteniendo ΔC constante, el flujo de liberación se reduce exactamente a la mitad.',
      ],
    ],
    [
      'Ejemplo 2: Escalado temporal de la distancia difusiva √(2Dt)',
      [
        'Con D = 2,0 × 10⁻¹⁰ m²/s, se evalúa la distancia característica δ = √(2Dt) a t₁ = 100 s y t₂ = 400 s.',
        'A t₁ = 100 s: δ₁ = √(2 × 2,0 × 10⁻¹⁰ × 100) = √(4,0 × 10⁻⁸) = 2,0 × 10⁻⁴ m = 0,200 mm.',
        'A t₂ = 400 s: δ₂ = √(2 × 2,0 × 10⁻¹⁰ × 400) = √(1,6 × 10⁻⁷) = 4,0 × 10⁻⁴ m = 0,400 mm.',
        'Conclusión: para duplicar la distancia recorrida por difusión pura se requiere CUADRUPLICAR el tiempo (t ∝ δ²).',
      ],
    ],
  ],
  applicationCase: {
    title: 'Diseño conceptual de un parche transdérmico de liberación prolongada',
    context:
      'Un equipo de desarrollo formula un parche matricial donde el fármaco debe atravesar el estrato córneo cutáneo durante 24 horas manteniendo flujo terapéutico aproximadamente constante.',
    analysis:
      'El estrato córneo ofrece alta resistencia difusiva (bajo D y gran espesor efectivo relativo). Si el reservorio del parche mantiene actividad termodinámica constante (por ejemplo, una suspensión saturada cercana al equilibrio), ΔC en la interfase se mantiene estable y el flujo J se aproxima a orden cero por primera ley de Fick. Reducir la concentración por debajo de saturación o aumentar la viscosidad del polímero disminuye el flujo.',
    decision:
      'Integrar control de actividad química (reservorio), coeficiente de reparto K_p y espesor de membrana en un modelo Fick/equilibrio validado experimentalmente mediante celdas de difusión (ej. Franz).',
  },
  commonErrors: [
    [
      'Omitir el signo negativo en J = −D (dC/dx) o olvidar convertir mm a m.',
      'Mantén siempre SI (D en m²/s, L en m, C en mol/m³) para obtener J en mol/(m²·s).',
    ],
    [
      'Creer que el tiempo de difusión aumenta linealmente con la distancia.',
      'En difusión pura t ∝ x²/D: duplicar el espesor cuadruplica el tiempo necesario para que el frente alcance la cara opuesta.',
    ],
    [
      'Aplicar Fick con C constante cuando existe convección fuerte o degradación química acoplada.',
      'La convección exige sumar términos advectivos y la degradación simultánea incorpora un término de reacción (reacción-difusión).',
    ],
  ],
  practice: [
    [
      'Una membrana tiene L = 0,10 mm, D = 1,0 × 10⁻¹⁰ m²/s y C₀ = 2,0 mol/m³ (sink en el otro lado). Calcula J.',
      'L = 1,0 × 10⁻⁴ m. J = (1,0 × 10⁻¹⁰ × 2,0) / 1,0 × 10⁻⁴ = 2,0 × 10⁻⁶ mol/(m²·s).',
    ],
    [
      'Según la relación de Stokes-Einstein, si la viscosidad η de un gel tópico se triplica manteniendo constantes T y radio molecular r, ¿qué ocurre con D?',
      'Se reduce a la tercera parte (D ∝ 1/η), frenando proporcionalmente la velocidad difusiva y la liberación del fármaco.',
    ],
    [
      'Si un soluto tarda 50 s en difundir 0,10 mm, ¿cuánto tardará aproximadamente en difundir 0,30 mm en el mismo medio?',
      'Como t ∝ x², al triplicar la distancia el tiempo aumenta por 3² = 9: t ≈ 50 × 9 = 450 s.',
    ],
  ],
  unitSummary:
    'La primera ley de Fick cuantifica el flujo difusivo estacionario (J = −D dC/dx) y la segunda describe su evolución temporal con escala característica √(2Dt); juntas integran termodinámica (μ), equilibrio (K, fases) y cinética (k, Eₐ) en los fenómenos farmacéuticos reales.',
  takeaway:
    'En difusión pura la distancia solo avanza con √t; cuando las distancias crecen, el diseño farmacéutico combina permeación, área superficial y convección.',
  feedback:
    'Has completado la base fisicoquímica integral de QF-403, indispensable para Biofarmacia, Farmacocinética y Tecnología Farmacéutica.',
  sources: [SRC_IUPAC_MU, SRC_LIBRE_PCHEM],
};

// ---------------------------------------------------------------------------
// EVALUACIONES POR UNIDAD (4 × 5 = 20 preguntas) — claves balanceadas [5,5,5,5]
// ---------------------------------------------------------------------------

const u1Eval: EvalQuestion[] = [
  {
    id: 'qf403-u1-1',
    domain: 'Conocimiento',
    question: '¿Cuáles de las siguientes magnitudes son funciones de trayectoria (no funciones de estado)?',
    options: [
      'Calor (q) y trabajo (w).',
      'Energía interna (U) y entalpía (H).',
      'Entropía (S) y energía libre de Gibbs (G).',
      'Temperatura (T) y presión (P).',
    ],
    correct: 0,
    explanation: 'q y w dependen del camino seguido (reversible vs. irreversible); las demás dependen solo de los estados inicial y final.',
  },
  {
    id: 'qf403-u1-2',
    domain: 'Cálculo',
    question: 'Un gas ideal (1,00 mol) duplica su volumen isotérmicamente a 298,15 K. ¿Cuál es el trabajo máximo reversible (convención IUPAC)?',
    options: [
      '+1 718 J',
      '−1 718 J',
      '−1 240 J',
      '0 J',
    ],
    correct: 1,
    explanation: 'w_rev = −nRT ln(2) = −1,00 × 8,3145 × 298,15 × 0,69315 = −1 718,3 J (negativo: trabajo realizado por el sistema).',
  },
  {
    id: 'qf403-u1-3',
    domain: 'Conocimiento',
    question: 'A partir de dG = −SdT + VdP, ¿cuál relación de Maxwell se obtiene directamente?',
    options: [
      '(∂S/∂P)_T = +(∂V/∂T)_P',
      '(∂U/∂T)_V = −(∂P/∂S)_V',
      '(∂S/∂P)_T = −(∂V/∂T)_P',
      '(∂G/∂T)_P = +S',
    ],
    correct: 2,
    explanation: 'Por igualdad de derivadas cruzadas en dG = −SdT + VdP resulta −(∂S/∂P)_T = (∂V/∂T)_P.',
  },
  {
    id: 'qf403-u1-4',
    domain: 'Interpretación',
    question: 'En una reacción ideal A ⇌ B en fase única con ΔG° = −3,0 kJ/mol a 298,15 K, ¿por qué el equilibrio NO alcanza 100% de B?',
    options: [
      'Porque la primera ley prohíbe conversiones superiores al 50%.',
      'Porque el potencial químico no depende de la composición.',
      'Porque ΔG° cambia de signo en el punto medio.',
      'Porque la entropía de mezcla RT[ξ ln ξ + (1−ξ) ln(1−ξ)] desplaza el mínimo de G(ξ) a una composición intermedia (~77% B).',
    ],
    correct: 3,
    explanation: 'El mínimo de Gibbs balancea la caída energética (ξ ΔG°) con la ganancia entrópica de mezcla.',
  },
  {
    id: 'qf403-u1-5',
    domain: 'Caso aplicado',
    question: 'Si una forma polimórfica metaestable (μ_I) coexiste en suspensión con la estable (μ_II < μ_I) a T y P constantes, ¿qué ocurre espontáneamente?',
    options: [
      'Transición neta hacia la forma estable II para disminuir el potencial químico total.',
      'Conversión total de la forma estable hacia la metaestable.',
      'El sistema viola la segunda ley y mantiene ambas indefinidamente sin cambio de energía.',
      'La forma I siempre tiene menor solubilidad.',
    ],
    correct: 0,
    explanation: 'A T y P constantes, la materia fluye espontáneamente desde mayor potencial químico hacia menor potencial químico.',
  },
];

const u2Eval: EvalQuestion[] = [
  {
    id: 'qf403-u2-1',
    domain: 'Interpretación',
    question: '¿Qué describe una desviación POSITIVA respecto de la ley de Raoult en una mezcla binaria líquida?',
    options: [
      'Atracciones A–B más fuertes que A–A y B–B, con γ < 1.',
      'Atracciones A–B más débiles que A–A y B–B, con P_total > P_ideal y γ > 1.',
      'Volumen de mezcla estrictamente cero y presión ideal.',
      'Solubilidad infinita de cualquier gas.',
    ],
    correct: 1,
    explanation: 'Cuando las moléculas prefieren su propio entorno, escapan más fácilmente al vapor elevando P_total sobre la recta ideal.',
  },
  {
    id: 'qf403-u2-2',
    domain: 'Cálculo',
    question: 'En una mezcla ideal con x_A = 0,40, P_A* = 85,0 kPa y P_B* = 32,0 kPa, ¿cuáles son P_total y la fracción molar en vapor y_A?',
    options: [
      'P_total = 117,0 kPa y y_A = 0,400',
      'P_total = 53,2 kPa y y_A = 0,400',
      'P_total = 53,2 kPa y y_A = 0,639',
      'P_total = 34,0 kPa y y_A = 0,639',
    ],
    correct: 2,
    explanation: 'P_A = 34,0 kPa, P_B = 19,2 kPa → P_total = 53,2 kPa; y_A = 34,0 / 53,2 = 0,639.',
  },
  {
    id: 'qf403-u2-3',
    domain: 'Conocimiento',
    question: 'Según la regla de las fases de Gibbs (F = C − P + 2), ¿cuántos grados de libertad posee el agua pura en su punto triple?',
    options: [
      '2',
      '1',
      '3',
      '0 (sistema invariante)',
    ],
    correct: 3,
    explanation: 'C = 1 y P = 3 (sólido, líquido, vapor) → F = 1 − 3 + 2 = 0.',
  },
  {
    id: 'qf403-u2-4',
    domain: 'Cálculo',
    question: 'En un diagrama binario líquido-vapor, una línea de reparto tiene x_A = 0,30 e y_A = 0,65. Si la composición global es z_A = 0,50, ¿qué fracción molar es líquido?',
    options: [
      '42,9%',
      '57,1%',
      '50,0%',
      '30,0%',
    ],
    correct: 0,
    explanation: 'Por regla de la palanca: f_L = (y_A − z_A)/(y_A − x_A) = (0,65 − 0,50)/(0,65 − 0,30) = 0,15/0,35 = 42,9%.',
  },
  {
    id: 'qf403-u2-5',
    domain: 'Caso aplicado',
    question: 'Para evitar fusión durante la liofilización del hielo en un medicamento biológico, las condiciones de operación deben situarse:',
    options: [
      'Por encima del punto crítico del agua.',
      'Por debajo del punto triple (P < 0,611 kPa y T < 0,01 °C, siguiendo equilibrio sólido-vapor).',
      'A 100 °C y 1 atm.',
      'Exactamente a presión atmosférica y 25 °C.',
    ],
    correct: 1,
    explanation: 'La sublimación directa de hielo puro ocurre bajo el punto triple, gobernada por Clausius-Clapeyron.',
  },
];

const u3Eval: EvalQuestion[] = [
  {
    id: 'qf403-u3-1',
    domain: 'Cálculo',
    question: '¿Cuál es el valor de Δ_r G° a 298,15 K para una reacción con constante de equilibrio K = 100?',
    options: [
      '+11,42 kJ/mol',
      '−5,71 kJ/mol',
      '−11,42 kJ/mol',
      '0 kJ/mol',
    ],
    correct: 2,
    explanation: 'Δ_r G° = −RT ln(100) = −8,3145 × 298,15 × 4,6052 = −11,42 kJ/mol.',
  },
  {
    id: 'qf403-u3-2',
    domain: 'Cálculo',
    question: '¿Cuál es la fuerza iónica I de una solución acuosa 0,010 M de MgSO₄ totalmente disociada?',
    options: [
      '0,010 M',
      '0,020 M',
      '0,080 M',
      '0,040 M',
    ],
    correct: 3,
    explanation: 'I = ½[0,010(2²) + 0,010(−2)²] = ½(0,040 + 0,040) = 0,040 M.',
  },
  {
    id: 'qf403-u3-3',
    domain: 'Interpretación',
    question: 'Al agregar una sal inerte (sin ion común) a una solución saturada de una sal poco soluble MX, ¿qué ocurre con su solubilidad molar?',
    options: [
      'Aumenta (efecto salino), porque mayor fuerza iónica reduce γ± y K_ps = γ±² s² permanece constante.',
      'Disminuye hasta cero.',
      'No cambia nunca.',
      'Se vuelve independiente de K_ps.',
    ],
    correct: 0,
    explanation: 'La atmósfera iónica estabiliza a los iones disueltos (baja γ±), elevando s para mantener el producto de actividades.',
  },
  {
    id: 'qf403-u3-4',
    domain: 'Cálculo',
    question: 'Una celda electroquímica con n = 2 tiene E° = +1,100 V y Q = 0,010 a 298,15 K. ¿Cuál es su potencial E según Nernst?',
    options: [
      '+1,041 V',
      '+1,159 V',
      '+2,200 V',
      '+0,550 V',
    ],
    correct: 1,
    explanation: 'E = 1,100 − (0,05916/2)·log₁₀(0,010) = 1,100 − 0,02958 × (−2) = +1,159 V.',
  },
  {
    id: 'qf403-u3-5',
    domain: 'Conocimiento',
    question: '¿Qué relación se cumple en una celda galvánica cuando alcanza exactamente el equilibrio termodinámico?',
    options: [
      'E = E° y Δ_r G = 1',
      'Q = 0 y E → ∞',
      'E = 0 V, Δ_r G = 0 y Q = K',
      'E = 0 V y E° = 0 V obligatoriamente',
    ],
    correct: 2,
    explanation: 'Cuando Q = K se anula la fuerza impulsora (Δ_r G = 0), por lo que E = 0 V independientemente de que E° sea distinto de cero.',
  },
];

const u4Eval: EvalQuestion[] = [
  {
    id: 'qf403-u4-1',
    domain: 'Cálculo',
    question: 'Una degradación de primer orden posee k₁ = 0,025 día⁻¹. ¿Cuáles son sus tiempos t₁/₂ y t₉₀?',
    options: [
      't₁/₂ = 4,21 días y t₉₀ = 27,7 días',
      't₁/₂ = 40,0 días y t₉₀ = 4,0 días',
      't₁/₂ = 20,0 días y t₉₀ = 2,0 días',
      't₁/₂ = 27,7 días y t₉₀ = 4,21 días',
    ],
    correct: 3,
    explanation: 't₁/₂ = ln(2)/0,025 = 27,7 días; t₉₀ = ln(1/0,9)/0,025 = 4,21 días.',
  },
  {
    id: 'qf403-u4-2',
    domain: 'Interpretación',
    question: '¿En qué orden de reacción la semivida t₁/₂ es estrictamente independiente de la concentración inicial [A]₀?',
    options: [
      'Primer orden.',
      'Orden cero.',
      'Segundo orden.',
      'Orden tres.',
    ],
    correct: 0,
    explanation: 'Solo en primer orden t₁/₂ = ln(2)/k₁ carece de dependencia con [A]₀.',
  },
  {
    id: 'qf403-u4-3',
    domain: 'Interpretación',
    question: '¿Cuál es el efecto de añadir un catalizador a una reacción reversible?',
    options: [
      'Aumenta la constante de equilibrio K.',
      'Reduce la energía de activación Eₐ acelerando ambos sentidos sin modificar Δ_r G° ni K.',
      'Vuelve negativa una entalpía positiva.',
      'Impide alcanzar el equilibrio químico.',
    ],
    correct: 1,
    explanation: 'La catálisis actúa exclusivamente sobre la barrera cinética Eₐ, no sobre las funciones de estado de reactivos y productos.',
  },
  {
    id: 'qf403-u4-4',
    domain: 'Cálculo',
    question: 'Un fármaco difunde en estado estacionario a través de una membrana de 0,20 mm (2,0 × 10⁻⁴ m) con D = 2,0 × 10⁻¹⁰ m²/s y ΔC = 5,0 mol/m³. ¿Cuál es el flujo J?',
    options: [
      '2,00 × 10⁻³ mol/(m²·s)',
      '1,00 × 10⁻⁹ mol/(m²·s)',
      '5,00 × 10⁻⁶ mol/(m²·s)',
      '5,00 × 10⁻² mol/(m²·s)',
    ],
    correct: 2,
    explanation: 'J = D·ΔC/L = (2,0×10⁻¹⁰ × 5,0) / (2,0×10⁻⁴) = 5,00 × 10⁻⁶ mol/(m²·s).',
  },
  {
    id: 'qf403-u4-5',
    domain: 'Interpretación',
    question: 'Según la segunda ley de Fick, si se desea duplicar la distancia recorrida por difusión pura √(2Dt), ¿cuánto debe aumentar el tiempo?',
    options: [
      'Mantenerse igual.',
      'Aumentar en √2.',
      'Duplicarse (2×).',
      'Cuadruplicarse (4×).',
    ],
    correct: 3,
    explanation: 'Dado que δ ∝ √t, t ∝ δ²: duplicar δ exige 2² = 4 veces más tiempo.',
  },
];

// ---------------------------------------------------------------------------
// EXAMEN SEMESTRAL (12 preguntas) — claves balanceadas [3, 3, 3, 3]
// ---------------------------------------------------------------------------

export const QF403_FINAL_EXAM: EvalQuestion[] = [
  {
    id: 'qf403-final-1',
    domain: 'Cálculo',
    question: 'En una expansión isotérmica irreversible contra P_ext = P₂ = 123,9 kPa (1,00 mol gas ideal, 298,15 K, de 10,0 a 20,0 L), ¿qué signo tiene ΔS_univ?',
    options: [
      'Positivo (+1,61 J/K), confirmando proceso espontáneo e irreversible.',
      'Cero exacto (0 J/K).',
      'Negativo (−1,61 J/K).',
      'Igual a ΔU.',
    ],
    correct: 0,
    explanation: 'ΔS_sis = +5,76 J/K y ΔS_ent = −4,16 J/K → ΔS_univ = +1,61 J/K > 0.',
  },
  {
    id: 'qf403-final-2',
    domain: 'Conocimiento',
    question: '¿Qué magnitud termodinámica expresa formalmente (∂G / ∂nᵢ)_{T, P, n_{j≠i}} según la IUPAC?',
    options: [
      'Entalpía de combustión.',
      'Potencial químico (μᵢ).',
      'Factor de compresibilidad Z.',
      'Energía de activación Eₐ.',
    ],
    correct: 1,
    explanation: 'El potencial químico es la energía libre molar parcial de cada componente en una mezcla.',
  },
  {
    id: 'qf403-final-3',
    domain: 'Cálculo',
    question: 'Al mezclar idealmente 0,50 mol de A con 0,50 mol de B a 298,15 K, ¿cuál es el cambio de energía libre de mezcla Δ_mix G?',
    options: [
      '0 J',
      '+1 718 J',
      '−1 718 J',
      '−5,76 J',
    ],
    correct: 2,
    explanation: 'Δ_mix G = nRT(0,5 ln 0,5 + 0,5 ln 0,5) = −1 718,3 J (espontánea por ganancia entrópica).',
  },
  {
    id: 'qf403-final-4',
    domain: 'Conocimiento',
    question: 'Para describir cuantitativamente la solubilidad de un gas poco soluble como O₂ en agua a presión moderada se emplea:',
    options: [
      'La tercera ley de la termodinámica.',
      'La ecuación de Arrhenius.',
      'La ecuación de Clapeyron para fusión.',
      'La ley de Henry (c = k_H · P).',
    ],
    correct: 3,
    explanation: 'La ley de Henry relaciona linealmente la concentración disuelta con la presión parcial del gas en el espacio de cabeza.',
  },
  {
    id: 'qf403-final-5',
    domain: 'Cálculo',
    question: 'Estimando con Clausius-Clapeyron (ΔH_vap = 40,7 kJ/mol, P₁ = 101,3 kPa a 373,15 K), ¿cuál es la presión de vapor aproximada del agua a 80 °C (353,15 K)?',
    options: [
      '48,2 kPa',
      '101,3 kPa',
      '185,4 kPa',
      '12,0 kPa',
    ],
    correct: 0,
    explanation: 'P₂ = 101,3 · exp[−(40 700/8,3145)(1/353,15 − 1/373,15)] = 48,2 kPa.',
  },
  {
    id: 'qf403-final-6',
    domain: 'Interpretación',
    question: 'En un diagrama binario T–x–y a presión constante, si la composición global z_A se ubica justo en la curva de burbuja (z_A = x_A), ¿qué fases existen?',
    options: [
      '50% líquido y 50% vapor.',
      'Líquido saturado (prácticamente 100% líquido con la primera burbuja de vapor).',
      '100% vapor sobrecalentado.',
      'Tres fases en el punto triple.',
    ],
    correct: 1,
    explanation: 'Por la regla de la palanca, si z_A = x_A entonces f_L = (y_A − x_A)/(y_A − x_A) = 1.',
  },
  {
    id: 'qf403-final-7',
    domain: 'Interpretación',
    question: '¿Qué condición física hace más severa la caída del coeficiente de actividad γ± según Debye-Hückel límite?',
    options: [
      'Dilución infinita (I → 0).',
      'Presencia exclusiva de solutos neutros no ionizables.',
      'Mayor carga iónica |z₊ z₋| y mayor fuerza iónica I.',
      'Disminuir la temperatura del vapor.',
    ],
    correct: 2,
    explanation: 'log₁₀ γ± = −A·|z₊ z₋|·√I; iones polivalentes y mayor I intensifican el apantallamiento electrostático.',
  },
  {
    id: 'qf403-final-8',
    domain: 'Cálculo',
    question: 'Si una celda redox con n = 2 presenta E° = +1,100 V a 298,15 K, ¿cuál es su Δ_r G° aproximado?',
    options: [
      '−106,1 kJ/mol',
      '+212,3 kJ/mol',
      '−1,10 kJ/mol',
      '−212,3 kJ/mol',
    ],
    correct: 3,
    explanation: 'Δ_r G° = −nFE° = −2 × 96 485 × 1,100 = −212,3 kJ/mol.',
  },
  {
    id: 'qf403-final-9',
    domain: 'Interpretación',
    question: 'Si al balancear una ecuación redox multiplicas por 2 los coeficientes estequiométricos de ambas semirreacciones, ¿qué ocurre con E° y Δ_r G°?',
    options: [
      'E° permanece invariable (intensiva) y Δ_r G° se duplica (extensiva).',
      'Ambos se duplican.',
      'Ambos se dividen por 2.',
      'E° se duplica y Δ_r G° permanece constante.',
    ],
    correct: 0,
    explanation: 'E° es en V (J/C); al duplicar n se duplica Δ_r G° = −nFE°, pero no E°.',
  },
  {
    id: 'qf403-final-10',
    domain: 'Cálculo',
    question: 'Para una reacción con Eₐ = 70,0 kJ/mol, ¿aproximadamente cuántas veces más rápido ocurre a 40 °C (313,15 K) que a 25 °C (298,15 K)?',
    options: [
      '1,1×',
      '3,87×',
      '10,0×',
      '0,26×',
    ],
    correct: 1,
    explanation: 'Por Arrhenius, k₂/k₁ = exp[−(70 000/8,3145)(1/313,15 − 1/298,15)] = 3,87.',
  },
  {
    id: 'qf403-final-11',
    domain: 'Interpretación',
    question: 'En el diseño de un comprimido o parche, ¿qué relaciona la ecuación de Stokes-Einstein (D = k_B T / 6πηr)?',
    options: [
      'Mayor viscosidad η aumenta linealmente D.',
      'El radio molecular no influye en la difusión.',
      'La difusión es mayor a mayor T y menor en medios más viscosos o para moléculas de mayor tamaño.',
      'Solo se aplica a gases ideales a presión cero.',
    ],
    correct: 2,
    explanation: 'D es directamente proporcional a T e inversamente proporcional a la viscosidad η y al radio hidrodinámico r.',
  },
  {
    id: 'qf403-final-12',
    domain: 'Caso aplicado',
    question: 'Al evaluar un medicamento acuoso inyectable sensible a oxidación, ¿qué integración de conceptos de QF-403 describe mejor su estabilización?',
    options: [
      'Aumentar al máximo la presión parcial de O₂ para frenar Arrhenius.',
      'Ignorar el pH porque no influye en el potencial redox.',
      'Aumentar la temperatura de almacenamiento para disminuir la constante cinética.',
      'Reducir O₂ disuelto (ley de Henry), controlar temperatura/Eₐ (Arrhenius) y mantener pH y actividad adecuados (μ, Nernst).',
    ],
    correct: 3,
    explanation: 'La estabilidad real exige integrar equilibrio de fases/gases (Henry), termodinámica redox (μ, Nernst) y cinética (Arrhenius).',
  },
];

// ---------------------------------------------------------------------------
// UNIDADES Y EXPORTACIÓN PRINCIPAL
// ---------------------------------------------------------------------------

export const QF403_UNITS: UniversityUnit[] = [
  {
    unitNumber: 1,
    weeks: 'Semanas 1–4',
    title: 'Termodinámica y potenciales termodinámicos',
    summary: 'Leyes primera, segunda y tercera, trabajo reversible/irreversible, potenciales A y G, relaciones de Maxwell, potencial químico μᵢ y equilibrio/estabilidad.',
    chapters: [
      { title: 'Leyes de la termodinámica, trabajo y entropía', lesson: u1Ch1 },
      { title: 'Gibbs, Helmholtz, relaciones de Maxwell y potencial químico', lesson: u1Ch2 },
    ],
    evaluation: u1Eval,
  },
  {
    unitNumber: 2,
    weeks: 'Semanas 5–8',
    title: 'Soluciones y equilibrio de fases',
    summary: 'Gases reales, fugacidad y actividad, leyes de Raoult y Henry, desviaciones no ideales, regla de las fases, Clausius-Clapeyron y regla de la palanca.',
    chapters: [
      { title: 'Fugacidad, actividad, ley de Raoult y ley de Henry', lesson: u2Ch1 },
      { title: 'Diagramas de fases, regla de las fases y Clausius-Clapeyron', lesson: u2Ch2 },
    ],
    evaluation: u2Eval,
  },
  {
    unitNumber: 3,
    weeks: 'Semanas 9–12',
    title: 'Equilibrio químico y electroquímica',
    summary: 'ΔG°, K y actividades, fuerza iónica y Debye-Hückel, efecto salino en solubilidad, potencial de celda (ΔG = −nFE) y ecuación de Nernst.',
    chapters: [
      { title: 'Equilibrio químico, actividades y fuerza iónica (Debye-Hückel)', lesson: u3Ch1 },
      { title: 'Electroquímica termodinámica y ecuación de Nernst', lesson: u3Ch2 },
    ],
    evaluation: u3Eval,
  },
  {
    unitNumber: 4,
    weeks: 'Semanas 13–16',
    title: 'Cinética, transporte e integración farmacéutica',
    summary: 'Órdenes cero, primero y segundo, Arrhenius, catálisis, primera y segunda ley de Fick, Stokes-Einstein e integración en estabilidad y liberación.',
    chapters: [
      { title: 'Cinética integrada, ecuación de Arrhenius y catálisis', lesson: u4Ch1 },
      { title: 'Difusión, leyes de Fick e integración fisicoquímica farmacéutica', lesson: u4Ch2 },
    ],
    evaluation: u4Eval,
  },
];

export const QF403_ALL_LESSONS: Lesson[] = QF403_UNITS.flatMap(u => u.chapters.map(c => c.lesson));
