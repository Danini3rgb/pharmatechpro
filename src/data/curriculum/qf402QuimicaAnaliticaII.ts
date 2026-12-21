import type { Lesson } from './lessons';
import type { EvalQuestion } from './unitSemesterAssessments';
import type { UniversityUnit } from './quimicaFarmaciaTrack';

const SRC_ICH_Q2 = [
  'ICH Q2(R2) — Validation of Analytical Procedures',
  'https://www.ich.org/page/q2r2-validation-of-analytical-procedures',
] as [string, string];

const SRC_ICH_Q14 = [
  'ICH Q14 — Analytical Procedure Development',
  'https://www.ich.org/page/q14-analytical-procedure-development',
] as [string, string];

const SRC_ICH_TRAIN = [
  'ICH Q2(R2) / Q14 — Training Material',
  'https://www.ich.org/page/q2r2q14-training-material',
] as [string, string];

const SRC_NIST_CHEM = [
  'NIST — Chemical Metrology',
  'https://www.nist.gov/mml/csd/primary-focus-areas/chemical-metrology',
] as [string, string];

const SRC_NIST_TRACE = [
  'NIST — Metrological Traceability Policy',
  'https://www.nist.gov/metrology/metrological-traceability',
] as [string, string];

const SRC_LIBRE_HARVEY = [
  'Chemistry LibreTexts — Analytical Chemistry 2.1 (David Harvey)',
  'https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Analytical_Chemistry_2.1_(Harvey)',
] as [string, string];

const SRC_FDA_OOS = [
  'FDA — Investigating Out-of-Specification (OOS) Test Results',
  'https://www.fda.gov/regulatory-information/search-fda-guidance-documents/investigating-out-of-specification-oos-test-results-pharmaceutical-production',
] as [string, string];

const SRC_UCHILE = [
  'Universidad de Chile — Carrera de Química y Farmacia',
  'https://quimica.uchile.cl/carreras/4977/quimica-y-farmacia',
] as [string, string];

// ---------------------------------------------------------------------------
// UNIDAD 1 — FUNDAMENTOS AVANZADOS DE MEDICIÓN Y CALIBRACIÓN (Semanas 1–4)
// ---------------------------------------------------------------------------

const u1Ch1: Lesson = {
  analyticalVisual: 'calibration_residuals',
  goal: 'Construir e interpretar curvas de calibración por mínimos cuadrados ordinarios (OLS), diagnosticar no linealidad mediante gráficos de residuos, evaluar sensibilidad, selectividad y efecto de matriz, y calcular LOD y LOQ con coherencia dimensional.',
  opening:
    'Ningún instrumento analítico mide directamente “miligramos de principio activo”: mide absorbancia, área de pico, potencial eléctrico o corriente. La calibración es el puente matemático que convierte una señal instrumental en una concentración confiable y trazable. En control de calidad farmacéutico, confiar ciegamente en un coeficiente R² alto sin examinar los residuos o la matriz puede ocultar errores graves de dosificación.',
  sections: [
    [
      '1. Regresión lineal por mínimos cuadrados ordinarios (OLS) y análisis de residuos',
      'En el intervalo donde la respuesta instrumental y (en unidades de señal, ej. AU o mAU·min) depende linealmente de la concentración x (ej. mg/L o µg/mL), el modelo se expresa como y = m·x + b. La pendiente m representa la sensibilidad de calibración (cambio de señal por unidad de concentración, con unidades de señal/concentración) y el intercepto b estima la señal cuando x = 0.',
      'El método de mínimos cuadrados ordinarios (OLS) determina m = Sₓᵧ / Sₓₓ y b = ȳ − m·x̄, donde Sₓₓ = Σ(xᵢ − x̄)² y Sₓᵧ = Σ(xᵢ − x̄)(yᵢ − ȳ). Este ajuste asume que los errores en x son despreciables frente a los de y, que los errores siguen distribución aproximadamente normal y que su varianza es constante a lo largo del intervalo (homocedasticidad). Cuando la varianza crece con la concentración se recurre a regresión ponderada (por ejemplo, pesos 1/x o 1/x²).',
      'El coeficiente de determinación R² = 1 − SSE/SST resume qué fracción de la varianza de y explica la recta, pero por sí solo nunca prueba linealidad: una ligera parábola puede entregar R² = 0,998. El diagnóstico definitivo es el gráfico de residuos eᵢ = yᵢ − ŷᵢ frente a x: en un modelo adecuado los residuos se distribuyen aleatoriamente alrededor de cero sin patrón sistemático; una forma en U o U invertida delata curvatura no lineal y un “embudo” revela heterocedasticidad.',
    ],
    [
      '2. Sensibilidad, selectividad y efecto de matriz',
      'La sensibilidad analítica (γ = m / sₛ) mejora la comparación entre métodos porque divide la pendiente entre la desviación estándar de la señal sₛ, indicando cuánto cambia la respuesta respecto al ruido instrumental. Por su parte, la selectividad expresa la capacidad de medir el analito en presencia de otros componentes de la matriz (excipientes, sales, conservantes o productos de degradación) sin interferencia significativa.',
      'El efecto de matriz aparece cuando componentes no deseados de la muestra alteran la pendiente o el intercepto respecto a patrones preparados en disolvente puro. Si el efecto es aditivo constante desplaza el intercepto; si es multiplicativo modifica la pendiente. Para detectarlo y compensarlo se emplea ajuste en matriz (matrix-matched standards) o el método de adición estándar (x_muestra = b_ad · V_x / m_ad), aunque la adición estándar solo corrige interferencias multiplicativas y no un sesgo constante de fondo no restado.',
    ],
    [
      '3. Límites de detección (LOD) y cuantificación (LOQ)',
      'Según las guías ICH Q2(R2) y el enfoque basado en la desviación estándar de la respuesta residual s_{y/x} = √[Σ(yᵢ − ŷᵢ)² / (n − 2)] y la pendiente m, el límite de detección se estima como LOD = 3,3 · s_{y/x} / m y el límite de cuantificación como LOQ = 10 · s_{y/x} / m (ambos expresados en las mismas unidades de concentración que x).',
      'El LOD es la menor concentración que puede detectarse con confianza razonable frente al ruido de fondo, pero NO cuantificarse con exactitud y precisión adecuadas. El LOQ es la menor concentración cuantificable con exactitud y precisión verificadas experimentalmente; por ello, las estimaciones basadas en s_{y/x}/m o en relación señal/ruido (3:1 para LOD, 10:1 para LOQ) deben confirmarse siempre inyectando o midiendo réplicas reales al nivel propuesto.',
    ],
  ],
  table: {
    caption: 'Parámetros clave de calibración analítica y criterio interpretativo',
    rows: [
      ['Parámetro', 'Ecuación y unidades', 'Interpretación crítica'],
      ['Pendiente (m)', 'm = Sₓᵧ / Sₓₓ · [señal / conc.]', 'Sensibilidad de calibración; mayor m implica mejor respuesta por unidad de analito.'],
      ['Desv. residual (s_{y/x})', '√[SSE / (n − 2)] · [señal]', 'Dispersión aleatoria de los puntos alrededor de la recta ajustada.'],
      ['Residuos (eᵢ)', 'eᵢ = yᵢ − ŷᵢ · [señal]', 'Detecta curvatura (U/U invertida) y heterocedasticidad (embudo), incluso con R² > 0,998.'],
      ['LOD / LOQ', '3,3·s_{y/x}/m y 10·s_{y/x}/m · [conc.]', 'Valores estimados; el LOQ debe confirmarse experimentalmente en precisión y exactitud.'],
    ],
  },
  examples: [
    [
      'Ejemplo 1: Ajuste OLS, interpolación de muestra y estimación de LOD/LOQ (datos simulados UV-Vis)',
      [
        'Se miden 5 patrones de un analito farmacéutico (mg/L) vs. absorbancia (AU): x = [0, 5, 10, 15, 20] y = [0,015, 0,218, 0,405, 0,612, 0,795].',
        'Medias: x̄ = 10,0 mg/L; ȳ = 0,4090 AU. Sumas: Sₓₓ = 250,0 (mg/L)²; Sₓᵧ = 9,770 AU·mg/L; SST = 0,38196 AU².',
        'Parámetros de la recta: m = 9,770 / 250,0 = 0,0391 AU·L/mg; b = 0,4090 − (0,03908)(10,0) = 0,0182 AU; SSE = 0,000126 AU²; R² = 1 − 0,000126/0,38196 = 0,99967.',
        'Desviación residual: s_{y/x} = √(0,000126 / 3) = 0,00649 AU. Límites estimados: LOD = 3,3 × 0,00649 / 0,03908 = 0,55 mg/L; LOQ = 10 × 0,00649 / 0,03908 = 1,66 mg/L.',
        'Si una muestra diluida entrega y = 0,487 AU: c = (0,487 − 0,0182) / 0,03908 = 12,00 mg/L (dentro del intervalo 1,66–20 mg/L).',
      ],
    ],
    [
      'Ejemplo 2: Comparación dimensional de sensibilidad e interpretación de matriz por adición estándar',
      [
        'Dos laboratorios calibran el mismo fármaco en HPLC: Lab A obtiene m = 42,5 mAU·min/(mg/L) con s_{y/x} = 0,85 mAU·min; Lab B obtiene m = 85,0 mAU·min/(mg/L) con s_{y/x} = 3,40 mAU·min.',
        'Aunque Lab B duplica la pendiente bruta, la sensibilidad analítica es γ_A = 42,5 / 0,85 = 50,0 L/mg frente a γ_B = 85,0 / 3,40 = 25,0 L/mg.',
        'Consecuencia: Lab A posee mejor capacidad de discriminación respecto al ruido y menor LOQ estimado (10/50 = 0,20 mg/L vs. 10/25 = 0,40 mg/L).',
        'Regla práctica: nunca compares métodos únicamente por la pendiente sin considerar el ruido basal.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Detección de una curva no lineal oculta tras un R² = 0,997 en jarabe pediátrico',
    context:
      'En el desarrollo de un método UV-Vis para cuantificar un preservante entre 5 y 60 mg/L, el analista reporta R² = 0,9976 y aprueba la linealidad sin inspeccionar el gráfico de residuos ni la respuesta a concentraciones bajas.',
    analysis:
      'Al graficar los residuos eᵢ = yᵢ − ŷᵢ se observa un patrón en U invertida: negativos en 5 y 60 mg/L (−0,024 AU) y fuertemente positivos en 30 mg/L (+0,031 AU). Además, las muestras del nivel inferior (5 mg/L) arrojan un sesgo cercano al −12%, típico de pérdida de linealidad en la parte alta por luz parásita o autoasociación.',
    decision:
      'Acotar el intervalo lineal superior (ej. 5–40 mg/L con dilución adicional para muestras concentradas) y volver a evaluar residuos, exactitud y LOQ antes de validar según ICH Q2(R2).',
  },
  commonErrors: [
    [
      'Aceptar linealidad únicamente porque R² ≥ 0,99.',
      'Inspecciona siempre el gráfico de residuos eᵢ vs. x; una curva suave claramente no lineal puede superar R² = 0,995.',
    ],
    [
      'Reportar valores cuantitativos por debajo del LOQ (por ejemplo entre LOD y LOQ).',
      'Por debajo del LOQ el error relativo supera límites aceptables; informa “detectado, < LOQ” o ajusta la preparación de muestra.',
    ],
    [
      'Extrapolar la curva de calibración fuera del intervalo medido.',
      'La relación lineal solo está respaldada dentro del dominio de los estándares preparados (desde LOQ hasta el nivel superior).',
    ],
  ],
  practice: [
    [
      'Un método presenta s_{y/x} = 0,0045 AU y pendiente m = 0,030 AU·L/mg. Calcula LOD y LOQ e indica cómo se reportaría una muestra de 0,95 mg/L.',
      'LOD = 3,3 × 0,0045 / 0,030 = 0,495 ≈ 0,50 mg/L. LOQ = 10 × 0,0045 / 0,030 = 1,50 mg/L. Una muestra estimada en 0,95 mg/L está entre LOD y LOQ: debe informarse como “detectada, bajo el LOQ (< 1,50 mg/L)”.',
    ],
    [
      'Explica por qué los residuos con forma de “embudo” (dispersión creciente con x) invalidan el supuesto de OLS simple.',
      'Indican heterocedasticidad: la varianza no es constante a lo largo del intervalo. En ese caso los puntos altos dominan indebidamente el ajuste y se requiere regresión ponderada (1/x o 1/x²) o acotar el rango.',
    ],
    [
      'Un patrón de calibración en disolvente puro da pendiente 0,040 AU·L/mg, pero en extracto de cápsula da 0,032 AU·L/mg (supresión de señal del 20%). ¿Qué error ocurre si se cuantifica usando la curva en disolvente puro?',
      'Se subestima la concentración en un 20% (sesgo negativo multiplicativo por efecto de matriz). Debe corregirse mediante calibración en matriz, extracción/limpieza de muestra o adición estándar.',
    ],
  ],
  unitSummary:
    'La calibración cuantitativa OLS convierte señal en concentración mediante y = mx + b, exige inspección de residuos para confirmar linealidad y homocedasticidad, evalúa sensibilidad analítica frente al ruido y establece LOD/LOQ verificables experimentalmente.',
  takeaway:
    'Un R² alto nunca sustituye al gráfico de residuos, y ninguna concentración debe cuantificarse fuera del intervalo lineal o bajo el LOQ.',
  feedback:
    'Si entiendes cuándo aplicar regresión ponderada, cómo detectar efecto de matriz y por qué γ supera a la pendiente bruta, ya tienes criterio analítico avanzado.',
  sources: [SRC_LIBRE_HARVEY, SRC_ICH_Q2],
};

const u1Ch2: Lesson = {
  analyticalVisual: 'precision_bias_uncertainty',
  goal: 'Distinguir exactitud, veracidad, precisión y sesgo; aplicar los conceptos de trazabilidad metrológica y materiales de referencia certificados (CRM); y combinar fuentes de incertidumbre Tipo A y Tipo B (U = k · u_c).',
  opening:
    'En química analítica moderna, un número sin incertidumbre es una afirmación incompleta. Dos resultados de 98,5 mg y 100,2 mg no pueden compararse frente a una especificación de 95,0–105,0 mg sin conocer su dispersión, su posible sesgo respecto a un patrón trazable y el tamaño de su incertidumbre expandida.',
  sections: [
    [
      '1. Veracidad, precisión, exactitud y sesgo según metrología moderna',
      'Aunque en lenguaje cotidiano se usan como sinónimos, la metrología internacional diferencia tres conceptos complementarios. La veracidad (trueness) mide la concordancia entre el promedio de una serie de resultados y un valor de referencia aceptado; su indicador cuantitativo es el sesgo (δ = x̄ − μ_ref o % de recuperación). La precisión mide la concordancia entre mediciones independientes repetidas bajo condiciones definidas, expresada mediante desviación estándar (s) o desviación estándar relativa (%RSD = 100·s/x̄).',
      'La exactitud (accuracy) integra ambos atributos: un resultado es verdaderamente exacto cuando combina sesgo despreciable y baja dispersión aleatoria. El error aleatorio (que degrada la precisión) puede reducirse aumentando el número de réplicas n, ya que el error estándar de la media decrece como s/√n. En cambio, un error sistemático (sesgo por pipeta descalibrada, blanco omitido o estándar degradado) desplaza todas las mediciones por igual y NO se elimina promediando más réplicas.',
    ],
    [
      '2. Trazabilidad metrológica y materiales de referencia certificados (CRM)',
      'Según NIST, la trazabilidad metrológica es una propiedad de un resultado de medición mediante la cual puede relacionarse con una referencia (idealmente el Sistema Internacional, SI) a través de una cadena ininterrumpida y documentada de calibraciones, cada una contribuyendo a la incertidumbre total.',
      'En laboratorios farmacéuticos, esa cadena se materializa mediante balanzas calibradas con pesas trazables, material volumétrico clase A, termómetros certificados y estándares primarios o materiales de referencia certificados (CRM / estándares farmacopeicos USP, Ph. Eur., o equivalentes NIST). Un CRM aporta un valor de pureza o concentración certificado junto con su propia incertidumbre declarada u_CRM, indispensable para demostrar que el método carece de sesgo no controlado.',
    ],
    [
      '3. Estimación básica de incertidumbre de medición (Tipo A, Tipo B y combinada)',
      'La incertidumbre estándar Tipo A (u_A) se evalúa estadísticamente a partir de mediciones repetidas: u_A = s / √n (con unidades de la magnitud medida). La incertidumbre Tipo B (u_B) proviene de fuentes no repetidas en la misma corrida, como el certificado de pureza del CRM, tolerancias de matraces aforados o resolución de una balanza (ej. para una tolerancia rectangular ±a, u = a/√3).',
      'Cuando las fuentes independientes se expresan en las mismas unidades (o en unidades relativas), se combinan por propagación cuadrática: u_c = √(u_A² + u_B²). Finalmente, la incertidumbre expandida U = k · u_c multiplica por un factor de cobertura k (habitualmente k = 2 para un nivel de confianza aproximado del 95%), permitiendo reportar el resultado como x̄ ± U.',
    ],
  ],
  table: {
    caption: 'Comparación entre error aleatorio, error sistemático e incertidumbre de medición',
    rows: [
      ['Concepto', 'Indicador cuantitativo', 'Cómo se reduce o controla'],
      ['Error aleatorio (precisión)', 's, %RSD = 100·s/x̄, u_A = s/√n', 'Control ambiental, técnica analítica estandarizada y mayor n.'],
      ['Error sistemático (sesgo)', 'Sesgo = x̄ − x_ref · Recuperación (%)', 'Calibración con CRM, blancos adecuados, mantenimiento y verificación de equipos.'],
      ['Incertidumbre Tipo B', 'u_B = a/√3 (rectangular) o u_cert/k', 'Material clase A, estándares de alta pureza y certificados vigentes.'],
      ['Incertidumbre expandida (U)', 'U = k · √(u_A² + u_B²), k ≈ 2', 'Se informa junto al valor medio para evaluar conformidad frente a límites.'],
    ],
  },
  examples: [
    [
      'Ejemplo 1: Sesgo, %RSD e incertidumbre expandida en valoración de un CRM (datos simulados)',
      [
        'Se analiza un material de referencia certificado de 100,0% de pureza mediante 6 preparaciones independientes: [97,4, 98,2, 99,8, 97,9, 100,1, 98,2]%.',
        'Media: x̄ = 591,6 / 6 = 98,60%. Sesgo frente al CRM: δ = 98,60 − 100,0 = −1,40% (recuperación media = 98,6%).',
        'Desviación estándar muestral: s = √[Σ(xᵢ − 98,60)² / 5] = 1,09%. Precisión relativa: %RSD = (1,09 / 98,60) × 100 = 1,11%.',
        'Componentes de incertidumbre: u_A = s / √6 = 1,09 / 2,449 = 0,445%. Si la incertidumbre combinada Tipo B (balanza, matraces y CRM) es u_B = 0,500%, entonces u_c = √(0,445² + 0,500²) = 0,669%.',
        'Incertidumbre expandida (k = 2, ~95%): U = 2 × 0,669 = 1,34%. Reporte: 98,6 ± 1,3% (el intervalo 97,3–99,9% no incluye 100,0%, sugiriendo un leve sesgo negativo que merece revisión).',
      ],
    ],
    [
      'Ejemplo 2: Contribución Tipo B de un matraz aforado clase A',
      [
        'Un matraz aforado de 100,00 mL clase A declara una tolerancia de ±0,08 mL (distribución rectangular asumida cuando no se especifica desviación estándar).',
        'La incertidumbre estándar Tipo B por tolerancia es u_tol = 0,08 / √3 = 0,0462 mL.',
        'En forma relativa: u_tol / V = 0,0462 / 100,00 = 0,046%.',
        'Interpretación: frente a un %RSD instrumental de 1,1%, el matraz aporta apenas una fracción mínima; invertir en un matraz aún más preciso apenas reduciría u_c si no se controla primero la variabilidad dominante.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Discrepancia sistemática de −3,5% en un ensayo interlaboratorio',
    context:
      'Un laboratorio de control de calidad obtiene una excelente repetibilidad (%RSD = 0,4%, n = 6) al cuantificar un comprimido de referencia certificado en 100,0 mg, pero su promedio resulta 96,5 mg.',
    analysis:
      'La baja dispersión indica alta precisión, pero el sesgo de −3,5 mg (más de ocho veces la desviación estándar) descarta fluctuación aleatoria. Al revisar la cadena de trazabilidad se descubre que el estándar secundario había absorbido humedad ambiental por almacenamiento inadecuado, reduciendo su pureza real.',
    decision:
      'Sustituir el estándar por un CRM o estándar primario vigente conservado bajo desecación controlada, repetir la verificación de veracidad y documentar el impacto en lotes analizados previamente.',
  },
  commonErrors: [
    [
      'Creer que realizar 20 réplicas corrige un sesgo de calibración.',
      'Promediar reduce u_A (∝ 1/√n), pero converge exactamente al valor sesgado (μ + sesgo).',
    ],
    [
      'Usar una tolerancia ±a directamente como desviación estándar sin dividir por √3.',
      'Para una distribución rectangular (tolerancia límite sin información interna), la desviación estándar equivalente es a / √3.',
    ],
    [
      'Comparar incertidumbres con distinto factor de cobertura k (ej. k = 1 vs. k = 2).',
      'Toda comparación o combinación cuadrática exige llevar las componentes a incertidumbre estándar (k = 1) antes de expandir al final.',
    ],
  ],
  practice: [
    [
      'Un laboratorio obtiene una media de 49,8 mg con s = 0,60 mg (n = 4) y u_B = 0,25 mg. Calcula u_A, u_c y U (k = 2).',
      'u_A = 0,60 / √4 = 0,300 mg. u_c = √(0,300² + 0,250²) = √(0,09 + 0,0625) = √0,1525 = 0,391 mg. U = 2 × 0,391 = 0,78 mg. Resultado: 49,8 ± 0,8 mg.',
    ],
    [
      '¿Qué sucede con la incertidumbre estándar Tipo A si se cuadruplica el número de réplicas (de n = 3 a n = 12) manteniendo constante s?',
      'Se reduce exactamente a la mitad, porque u_A es inversamente proporcional a √n y √12 / √3 = √4 = 2.',
    ],
    [
      'Un CRM certifica concentración 10,00 ± 0,12 mg/L (k = 2). ¿Cuál es su incertidumbre estándar u_CRM?',
      'Se divide por el factor de cobertura k = 2: u_CRM = 0,12 / 2 = 0,06 mg/L.',
    ],
  ],
  unitSummary:
    'La calidad metrológica exige evaluar simultáneamente veracidad (sesgo) y precisión (s, %RSD), mantener trazabilidad documental mediante CRM y reportar resultados con incertidumbre expandida U = k · √(u_A² + u_B²).',
  takeaway:
    'Primero controla las fuentes sistemáticas mediante trazabilidad y blancos; luego reduce y cuantifica la incertidumbre combinada con k explícito.',
  feedback:
    'Con este marco sabrás evaluar si dos métodos analíticos realmente difieren o si sus intervalos x̄ ± U se solapan.',
  sources: [SRC_NIST_TRACE, SRC_NIST_CHEM],
};

// ---------------------------------------------------------------------------
// UNIDAD 2 — MÉTODOS CLÁSICOS Y ESPECTROSCÓPICOS (Semanas 5–8)
// ---------------------------------------------------------------------------

const u2Ch1: Lesson = {
  analyticalVisual: 'blank_signal_effect',
  goal: 'Explicar los fundamentos estequiométricos de gravimetría y volumetría (ácido-base y complejación con EDTA), identificar interferencias químicas y aplicar corrección de blancos analíticos y de reactivos.',
  opening:
    'Antes de la proliferación de cromatógrafos modernos, los métodos gravimétricos y volumétricos establecieron la columna vertebral de la exactitud farmacéutica —y aún hoy siguen siendo métodos primarios farmacopeicos para estandarizar materias primas y valorar iones metálicos o principios activos en alta pureza— gracias a su trazabilidad estequiométrica directa.',
  sections: [
    [
      '1. Análisis gravimétrico y factor gravimétrico',
      'La gravimetría cuantifica un analito midiendo la masa de un compuesto puro y estequiométrico derivado de él (precipitación, volatilización o termogravimetría). Para lograr exactitud óptima, el precipitado debe ser muy poco soluble, fácil de filtrar (partículas grandes logradas mediante precipitación lenta y digestión térmica), puro (minimizando coprecipitación) y térmicamente estable tras secado o calcinación.',
      'El cálculo conecta la masa del precipitado (m_ppt) con la masa del analito mediante el factor gravimétrico FG = (a/b) · (M_analito / M_precipitado), donde a/b ajusta la estequiometría molar. Así, % analito = 100 · (m_ppt · FG) / m_muestra. Su gran ventaja es la ausencia de curva de calibración instrumental; su principal debilidad son las coprecipitaciones y el tiempo operativo.',
    ],
    [
      '2. Volumetría ácido-base y complejación con EDTA',
      'La volumetría mide el volumen exacto de valorante de concentración estandarizada necesario para alcanzar el punto de equivalencia (relación estequiométrica exacta). En valoraciones ácido-base, la elección del indicador visual o la detección potenciométrica depende del salto de pH alrededor del punto de equivalencia (ej. fenolftaleína en ácido débil con base fuerte, donde pH_eq > 7). En la industria farmacéutica también se emplean titulaciones en medio no acuoso para valorar bases muy débiles.',
      'En volumetría de complejación, el ácido etilendiaminotetraacético (EDTA) actúa como ligando hexadentado que forma quelatos estables 1:1 con casi todos los cationes polivalentes (Ca²⁺, Mg²⁺, Zn²⁺). Debido a que solo la especie completamente desprotonada Y⁴⁻ forma complejos fuertes, la constante de formación condicional K’_f = α_{Y⁴⁻} · K_f depende críticamente del pH: por ejemplo, Ca²⁺ y Mg²⁺ se valoran habitualmente tamponando a pH 10 con indicador Negro de Eriocromo T (o calmagita).',
    ],
    [
      '3. Interferencias y necesidad crítica del blanco analítico',
      'Toda señal medida contiene una contribución potencial del disolvente, los reactivos, el material de vidrio o el indicador: el blanco. En volumetría, el blanco de indicador corrige el pequeño volumen de valorante consumido para producir el cambio de color visible (V_neto = V_muestra − V_blanco). En espectrofotometría o instrumentación, se resta la absorbancia del blanco (A_neta = A_muestra − A_blanco).',
      'El impacto de omitir el blanco crece de forma drástica a bajas concentraciones: un blanco de 0,04 AU apenas representa el 4% cuando la muestra mide 1,00 AU, pero genera un error relativo positivo del +80% cuando la señal neta del analito es 0,05 AU.',
    ],
  ],
  table: {
    caption: 'Comparación de métodos clásicos cuantitativos en farmacia',
    rows: [
      ['Método', 'Base de medición', 'Ventaja principal / Limitación típica'],
      ['Gravimetría', 'Masa de precipitado puro (m_ppt · FG)', 'Alta exactitud intrínseca; sin calibración externa. Lenta y sensible a coprecipitación.'],
      ['Volumetría ácido-base', 'Volumen V de ácido/base estandarizado', 'Rápida, económica y farmacopeica. Sensible a CO₂ disuelto y elección de indicador.'],
      ['Complejación (EDTA)', 'Quelato estequiométrico 1:1 (Ca²⁺, Mg²⁺, Zn²⁺)', 'Determina dureza de agua purificada y sales minerales. Exige control estricto de pH y enmascarantes.'],
      ['Corrección de blanco', 'Señal neta = S_muestra − S_blanco', 'Elimina sesgo positivo aditivo de reactivos; crítico cerca de límites bajos (LOQ).'],
    ],
  },
  examples: [
    [
      'Ejemplo 1: Valoración ácido-base de ácido acetilsalicílico con corrección de blanco',
      [
        'En un ensayo simulado se titula una alícuota equivalente a un comprimido con NaOH 0,1000 M. El punto final de la muestra consume V_muestra = 24,65 mL y el blanco de reactivos/indicador consume V_blanco = 0,15 mL.',
        'Volumen neto corregido: V_neto = 24,65 − 0,15 = 24,50 mL = 0,02450 L.',
        'Estequiometría 1:1 (MM ácido acetilsalicílico = 180,16 g/mol): m_neta = 0,02450 L × 0,1000 mol/L × 180,16 g/mol = 0,44139 g = 441,4 mg.',
        'Si se hubiera omitido el blanco: m_bruta = 0,02465 × 0,1000 × 180,16 = 444,1 mg → sesgo positivo de +0,61% (modesto en alta concentración, pero relevante frente a especificaciones estrechas).',
      ],
    ],
    [
      'Ejemplo 2: Determinación de Ca²⁺ por EDTA y error relativo al omitir un blanco instrumental',
      [
        'Una muestra de 25,00 mL de solución mineral consume 18,40 mL de EDTA 0,0100 M a pH 10 (relación 1:1).',
        'Moles de Ca²⁺ = 0,01840 L × 0,0100 mol/L = 1,840 × 10⁻⁴ mol. Masa = 1,840 × 10⁻⁴ × 40,078 g/mol = 7,374 mg.',
        'Concentración: 7,374 mg / 0,02500 L = 295,0 mg/L de Ca²⁺.',
        'En paralelo, si un método óptico tiene pendiente 0,025 AU·L/mg y blanco 0,040 AU, al medir una muestra real de 2,0 mg/L (A_neta = 0,050 AU; A_bruta = 0,090 AU), omitir el blanco reporta 0,090/0,025 = 3,6 mg/L: un error relativo de +80,0%.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Sesgo positivo sistemático en control de dureza de agua para uso farmacéutico',
    context:
      'En el monitoreo de agua de alimentación para una planta de ablandamiento, el analista prepara una solución de EDTA pero omite añadir el agente enmascarante recomendado y olvida restar el blanco de reactivos de la bureta.',
    analysis:
      'Trazas de Fe³⁺ o Cu²⁺ interfieren uniéndose irreversiblemente al indicador (“bloqueo del indicador”), y el blanco de reactivos infla falsamente el consumo de EDTA en muestras muy diluidas, provocando sobreestimaciones y regeneraciones innecesarias de las resinas de intercambio iónico.',
    decision:
      'Implementar blanco de reactivos en cada corrida, estandarizar el EDTA con CaCO₃ patrón primario y añadir agentes enmascarantes (según protocolo autorizado) cuando exista presencia de metales traza.',
  },
  commonErrors: [
    [
      'Asumir que el blanco analítico se descuenta solo cuando la concentración es alta.',
      'Matemáticamente el error porcentual crece al bajar la señal neta: E(%) = 100 · S_blanco / S_neta.',
    ],
    [
      'Valorar Ca²⁺ con EDTA sin tampón de pH.',
      'A pH bajo domina la forma protonada H₂Y²⁻ y la constante condicional K’_f cae drásticamente, generando un punto final difuso o subestimado.',
    ],
    [
      'Confundir factor gravimétrico usando la masa molar del precipitado en el numerador.',
      'La relación correcta es FG = (a/b) · (M_analito / M_precipitado) para convertir gramos de precipitado en gramos del analito buscado.',
    ],
  ],
  practice: [
    [
      '¿Qué blanco es más completo en una extracción con reactivos químicos: blanco de disolvente puro o blanco de método (reactivos sometidos a todo el proceso)?',
      'El blanco de método, porque incluye tanto la señal del disolvente como posibles trazas aportadas por reactivos, filtros, extracción o digestión térmica.',
    ],
    [
      'En una gravimetría de sulfato (SO₄²⁻, 96,06 g/mol) precipitado como BaSO₄ (233,39 g/mol), calcula el factor gravimétrico y la masa de SO₄²⁻ contenida en 0,4668 g de BaSO₄.',
      'FG = (1/1) × (96,06 / 233,39) = 0,4116. Masa de SO₄²⁻ = 0,4668 × 0,4116 = 0,1921 g.',
    ],
    [
      'Si una valoración de un ácido débil se realiza con fenolftaleína (viraje pH 8,2–10,0) en lugar de azul de bromotimol (6,0–7,6), ¿por qué la fenolftaleína suele ser más apropiada?',
      'En el punto de equivalencia de un ácido débil con base fuerte existe la base conjugada (A⁻), cuyo equilibrio con agua produce un pH básico (>7), coincidiendo mejor con el intervalo de viraje de la fenolftaleína.',
    ],
  ],
  unitSummary:
    'La gravimetría y la volumetría ofrecen cuantificación primaria exacta mediante relaciones estequiométricas y control de pH (especialmente en complejación con EDTA); la sustracción rigurosa del blanco evita sesgos positivos críticos a bajas concentraciones.',
  takeaway:
    'Un blanco pequeño en unidades absolutas puede convertirse en un error enorme en términos porcentuales cuando analizas trazas.',
  feedback:
    'Comprobar el pH condicional en EDTA y la magnitud del blanco frente a la señal neta previene los errores más clásicos del laboratorio cuantitativo.',
  sources: [SRC_LIBRE_HARVEY, SRC_NIST_TRACE],
};

const u2Ch2: Lesson = {
  analyticalVisual: 'beer_lambert_limits',
  goal: 'Aplicar cuantitativamente la ley de Beer-Lambert (A = ε·b·c y A = −log₁₀ T), evaluar sus limitaciones químicas e instrumentales (luz parásita, policromaticidad, concentraciones altas) y diseñar estrategias para minimizar error espectrofotométrico.',
  opening:
    'La espectrofotometría UV-Vis es una de las técnicas más rápidas y extendidas en farmacia para valorar principios activos con cromóforos conjugados, seguir perfiles de disolución y servir como detector en HPLC. Comprender exactamente hasta dónde vale la proporcionalidad lineal evita saturaciones y subestimaciones silenciosas.',
  sections: [
    [
      '1. Transmitancia, absorbancia y ley de Beer-Lambert',
      'Cuando un haz de radiación monocromática de potencia P₀ atraviesa una cubeta de paso óptico b (cm) que contiene una especie absorbente en concentración c (mol/L), la potencia transmitida P define la transmitancia T = P/P₀ (0 ≤ T ≤ 1). La absorbancia es una magnitud adimensional logarítmica: A = −log₁₀(T) = log₁₀(P₀/P).',
      'En condiciones ideales, la ley de Beer-Lambert establece A = ε · b · c, donde ε es la absortividad molar (L·mol⁻¹·cm⁻¹), constante intrínseca de la molécula a una longitud de onda λ determinada (habitualmente se selecciona el máximo de absorción λ_max para maximizar sensibilidad y minimizar errores por leves desajustes de monocromador). Para mezclas de analitos no interactuantes, las absorbancias son aditivas: A_total = Σ εᵢ · b · cᵢ.',
    ],
    [
      '2. Desviaciones reales, químicas e instrumentales',
      'La linealidad de Beer-Lambert falla en tres grandes escenarios. Primero, desviaciones reales a concentraciones elevadas (>0,01 M): las interacciones electrostáticas entre moléculas vecinas alteran su absortividad molar ε y el índice de refracción del medio.',
      'Segundo, desviaciones químicas: disociación ácido-base, hidrólisis o dimerización dependientes de la concentración o del pH (por ejemplo, un fármaco cuya forma neutra y protonada presentan espectros UV distintos exige tamponar siempre la muestra). Tercero, desviaciones instrumentales: radiación policromática (ancho de banda de rendija demasiado grande en un pico estrecho) y luz parásita (stray light, radiación no absorbida que llega al detector), que impone un techo aparente A_ap = −log₁₀[(10⁻ᴬ + f)/(1 + f)] y produce curvatura negativa a absorbancias altas.',
    ],
    [
      '3. Rango óptimo de absorbancia e incertidumbre espectrofotométrica',
      'A absorbancias muy bajas (A < 0,1; T > 79%), una mínima fluctuación basal o burbuja en la cubeta produce un error relativo porcentual grande. A absorbancias muy altas (A > 1,5; T < 3,2%), la escasa luz transmitida amplifica el impacto de la luz parásita y el ruido oscuro del detector.',
      'Por esta razón, la zona óptima de trabajo en espectrofotometría UV-Vis rutinaria se sitúa aproximadamente entre A = 0,2 y 1,0 (con menor error relativo teórico alrededor de A ≈ 0,434 en ruido de transmitancia constante). Cuando una muestra arroja A = 1,8, la solución correcta es diluirla gravimétrica o volumétricamente —nunca medir directamente sobre la región aplanada de la curva.',
    ],
  ],
  table: {
    caption: 'Fuentes de desviación de la ley de Beer-Lambert y medida correctiva',
    rows: [
      ['Tipo de desviación', 'Causa física o química', 'Solución práctica en laboratorio'],
      ['Luz parásita (f)', 'Radiación no deseada alcanza el detector; aplana A alta', 'Diluir la muestra para trabajar en A = 0,2–1,0; mantener óptica limpia.'],
      ['Policromaticidad', 'Haz con ancho de banda grande sobre flanco empinado', 'Medir en λ_max (meseta espectral) y usar rendija estrecha adecuada.'],
      ['Equilibrio químico / pH', 'Cambio en fracción ionizada cambia espectro ε(λ)', 'Tamponar estrictamente estándar y muestra al mismo pH y fuerza iónica.'],
      ['Interacciones / alta conc.', 'Cambios de índice de refracción y asociación molecular', 'Trabajar en soluciones diluidas dentro del intervalo lineal validado.'],
    ],
  },
  examples: [
    [
      'Ejemplo 1: Cálculo de absorbancia, transmitancia y concentración desconocida',
      [
        'Un principio activo con ε = 15 000 L·mol⁻¹·cm⁻¹ se mide en cubeta de cuarzo de b = 1,0 cm a λ_max = 264 nm.',
        'Para c = 4,2 × 10⁻⁵ mol/L (42 µM): A = 15 000 × 1,0 × 4,2 × 10⁻⁵ = 0,630 (adimensional; zona óptima).',
        'Transmitancia correspondiente: T = 10^(−0,630) = 0,2344 → 23,4% de la luz incidente se transmite.',
        'Si una segunda solución del mismo fármaco arroja A = 0,780: c = 0,780 / (15 000 × 1,0) = 5,20 × 10⁻⁵ mol/L = 52,0 µM.',
      ],
    ],
    [
      'Ejemplo 2: Impacto cuantitativo de 1% de luz parásita a absorbancia alta (A_ideal = 2,000)',
      [
        'Si la concentración real debería producir A_ideal = 2,000, la transmitancia ideal es T_ideal = 10⁻² = 0,0100 (1,0%).',
        'Con fracción de luz parásita f = 0,01 (1,0%): T_ap = (0,0100 + 0,0100) / (1 + 0,0100) = 0,0200 / 1,0100 = 0,01980.',
        'Absorbancia aparente medida: A_ap = −log₁₀(0,01980) = 1,703.',
        'Desviación relativa: (1,703 − 2,000) / 2,000 × 100 = −14,8% (subestimación grave si no se diluye la muestra).',
      ],
    ],
  ],
  applicationCase: {
    title: 'Error de lectura en ensayo de disolución UV-Vis por desplazamiento de λ y cubetas',
    context:
      'En una prueba educativa de disolución se utiliza una cubeta de vidrio óptico (en lugar de cuarzo) a 242 nm y además se registra una absorbancia de 1,92 para un lote de alta dosis.',
    analysis:
      'El vidrio estándar absorbe intensamente por debajo de ~320 nm, atenuando el haz de referencia y reduciendo drásticamente el rango dinámico del detector. Sumado a la absorbancia de 1,92, la luz parásita provoca una desviación negativa severa que haría parecer que el comprimido no cumplió el porcentaje de disolución.',
    decision:
      'Reemplazar por cubetas de cuarzo limpias y emparejadas para el rango UV, realizar el blanco con el mismo medio de disolución tamponado y diluir alícuotas para operar cerca de A ≈ 0,4–0,8.',
  },
  commonErrors: [
    [
      'Usar cubetas de plástico o vidrio común para mediciones en el UV lejano (<300 nm).',
      'El vidrio y muchos polímeros absorben fuertemente en UV; exige cuarzo o cubetas UV certificadas.',
    ],
    [
      'Suponer que duplicar la absorbancia siempre duplica la transmitancia.',
      'La relación es inversa y logarítmica: cada incremento de +1,0 en absorbancia reduce la transmitancia por un factor de 10 (A = 1 → 10%; A = 2 → 1%).',
    ],
    [
      'Medir sobre un flanco empinado del espectro en lugar de λ_max.',
      'Un desajuste de apenas 1 nm en la longitud de onda cambia drásticamente ε y rompe tanto exactitud como linealidad.',
    ],
  ],
  practice: [
    [
      'Si una solución tiene absorbancia A = 0,301 en una cubeta de 1,0 cm, ¿cuál es su transmitancia porcentual? ¿Y qué absorbancia tendrá al diluirse 1:2?',
      'T = 10^(−0,301) ≈ 0,500 (50,0%). En el rango lineal de Beer-Lambert, al diluir a la mitad la absorbancia baja a la mitad: A = 0,151.',
    ],
    [
      'Un fármaco posee ε = 8 000 L·mol⁻¹·cm⁻¹. ¿Cuál es la concentración máxima recomendable si deseas mantener A ≤ 1,0 en cubeta de 1,0 cm?',
      'c_max = A / (ε·b) = 1,0 / (8 000 × 1,0) = 1,25 × 10⁻⁴ mol/L = 125 µM.',
    ],
    [
      '¿Por qué el espectro UV de un ácido débil o fenol cambia drásticamente entre pH 2 y pH 10?',
      'La desprotonación altera la conjugación y disponibilidad de pares libres en el cromóforo (efecto batocrómico/hipercrómico), generando especies con distinta absortividad molar ε(λ). Por ello se exige tamponar el medio.',
    ],
  ],
  unitSummary:
    'La ley de Beer-Lambert (A = ε·b·c) vincula señal óptica con concentración en soluciones diluidas y monocromáticas; su exactitud exige elegir λ_max, controlar pH, usar cuarzo en UV y diluir muestras para mantenerse en el intervalo A ≈ 0,2–1,0 evitando desviaciones por luz parásita.',
  takeaway:
    'Absorbancia alta no significa mejor señal: por encima de A ≈ 1,0 la transmitancia cae bajo 10% y la luz parásita empieza a curvar la calibración.',
  feedback:
    'Dominar las limitaciones reales de Beer-Lambert te prepara directamente para interpretar detectores UV/DAD acoplados a HPLC.',
  sources: [SRC_LIBRE_HARVEY, SRC_ICH_Q2],
};

// ---------------------------------------------------------------------------
// UNIDAD 3 — MÉTODOS INSTRUMENTALES Y SEPARACIÓN (Semanas 9–12)
// ---------------------------------------------------------------------------

const u3Ch1: Lesson = {
  analyticalVisual: 'chromatogram_resolution',
  goal: 'Calcular e interpretar tiempo de retención (tR), factor de retención (k), factor de selectividad (α), eficiencia (platos teóricos N) y resolución (Rs), aplicando la ecuación de Purnell para optimizar separaciones cromatográficas.',
  opening:
    'Los medicamentos rara vez llegan al laboratorio como moléculas puras: están mezclados con excipientes, solventes, sales e impurezas estructuralmente parecidas. La cromatografía resuelve esa complejidad separando los componentes según su distribución diferencial entre una fase estacionaria fija y una fase móvil en movimiento antes de que alcancen el detector.',
  sections: [
    [
      '1. Parámetros fundamentales de retención y selectividad',
      'El tiempo muerto (t₀) es el tiempo que tarda un soluto no retenido en atravesar la columna. El tiempo de retención (t_R) es el tiempo total desde la inyección hasta el máximo del pico del analito. Como t_R varía al cambiar el flujo o la longitud de columna, se normaliza mediante el factor de retención (o de capacidad) adimensional: k = (t_R − t₀) / t₀.',
      'Valores de k muy bajos (<1) implican elución demasiado rápida cerca de interferencias del frente de solvente; valores muy altos (>10) alargan excesivamente el análisis y ensanchan los picos. Para dos picos consecutivos (con k₂ > k₁), el factor de selectividad α = k₂ / k₁ = (t_{R2} − t₀) / (t_{R1} − t₀) mide la capacidad termodinámica de la fase estacionaria y móvil para diferenciar ambos analitos (α > 1 es indispensable para separarlos).',
    ],
    [
      '2. Eficiencia (N) y ensanchamiento de banda',
      'Un pico cromatográfico ideal tiene forma gaussiana estrecha. La eficiencia cinética de la columna se cuantifica con el número de platos teóricos N = 16 · (t_R / w_b)² = 5,54 · (t_R / w_{1/2})², donde w_b es la anchura del pico en la base y w_{1/2} la anchura a media altura. A mayor N, más estrecho el pico para un mismo tiempo de retención.',
      'La altura equivalente de plato teórico H = L / N (donde L es la longitud de columna) vincula eficiencia con la ecuación de Van Deemter: H = A + B/u + C·u, que resume tres causas físicas de ensanchamiento en función de la velocidad lineal u de la fase móvil: caminos múltiples (A), difusión longitudinal (B/u) y resistencia a la transferencia de masa (C·u).',
    ],
    [
      '3. Resolución (Rₛ) y ecuación de Purnell para optimización racional',
      'La resolución mide cuantitativamente el grado de separación entre dos picos adyacentes: Rₛ = 2 · (t_{R2} − t_{R1}) / (w₁ + w₂). Para dos picos gaussianos de igual altura, Rₛ = 1,0 deja ~2% de solapamiento; Rₛ ≥ 1,5 garantiza separación basal prácticamente completa (criterio habitual de idoneidad del sistema en farmacopea).',
      'La ecuación de Purnell (aproximación cuando w₁ ≈ w₂) descompone Rₛ en tres palancas independientes: Rₛ ≈ (√N / 4) · [(α − 1) / α] · [k₂ / (1 + k₂)]. Como N actúa bajo raíz cuadrada, duplicar N apenas mejora Rₛ en un factor √2 (≈1,41), mientras que un pequeño cambio en selectividad α (cambiando fase móvil, pH o tipo de columna) produce mejoras espectaculares sin alargar indefinidamente el tiempo de corrida.',
    ],
  ],
  table: {
    caption: 'Palancas cromatográficas en la ecuación de Purnell y efecto práctico',
    rows: [
      ['Término', 'Expresión matemática', 'Estrategia y costo operativo'],
      ['Eficiencia (N)', '√N / 4 · N = 16(t_R/w_b)²', 'Columna más larga o partículas más pequeñas; aumenta presión y/o tiempo (crece como √N).'],
      ['Selectividad (α)', '(α − 1) / α · α = k₂ / k₁', 'Cambiar pH, solvente orgánico o química de columna; es la palanca MÁS potente.'],
      ['Retención (k)', 'k₂ / (1 + k₂) · k = (t_R − t₀)/t₀', 'Ajustar fuerza de fase móvil; mejora rápido entre k = 0,5–3 y luego se satura (k > 5).'],
      ['Resolución basal (Rₛ)', '2(t_{R2} − t_{R1}) / (w₁ + w₂)', 'Objetivo típico ≥ 1,5 (o ≥ 2,0 para holgura de robustez en rutina).'],
    ],
  },
  examples: [
    [
      'Ejemplo 1: Cálculo completo de k, α, N y Rₛ a partir de un cromatograma simulado',
      [
        'Datos medidos: t₀ = 1,20 min; pico 1: t_{R1} = 4,80 min, w₁ = 0,32 min; pico 2: t_{R2} = 5,40 min, w₂ = 0,36 min.',
        'Factores de retención: k₁ = (4,80 − 1,20) / 1,20 = 3,00; k₂ = (5,40 − 1,20) / 1,20 = 3,50 (rango óptimo 2–10).',
        'Selectividad: α = 3,50 / 3,00 = 1,167.',
        'Eficiencia: N₁ = 16 × (4,80 / 0,32)² = 16 × 225 = 3 600 platos; N₂ = 16 × (5,40 / 0,36)² = 16 × 225 = 3 600 platos.',
        'Resolución directa: Rₛ = 2 × (5,40 − 4,80) / (0,32 + 0,36) = 1,20 / 0,68 = 1,76 (separación basal completa). Nota: usando la aproximación de Purnell con w₂ se obtiene 1,67, levemente más conservadora.',
      ],
    ],
    [
      'Ejemplo 2: ¿Cuántos platos teóricos N se requieren para subir Rₛ de 1,67 a 2,00 manteniendo α y k₂?',
      [
        'A partir de la ecuación de Purnell: Rₛ = (√N / 4) · f(α, k₂). En el ejemplo anterior, f(α, k₂) = [(1,167 − 1) / 1,167] × [3,50 / 4,50] = 0,1431 × 0,7778 = 0,1113.',
        'Despejando N para Rₛ = 2,00: √N = (4 × 2,00) / 0,1113 = 71,88 → N ≈ (71,88)² ≈ 5 184 platos.',
        'Comparación: pasar de N = 3 600 a 5 184 exige incrementar la longitud de columna en un +44% (o reducir tamaño de partícula), elevando también la contrapresión.',
        'Conclusión: optimizar α suele ser mucho más eficiente que perseguir valores extremos de N.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Coelución de una impureza de degradación con el pico del principio activo',
    context:
      'Durante un estudio de estabilidad acelerada, el método HPLC de rutina arroja un pico con ligera asimetría y resolución Rₛ = 0,95 entre el API y un degradante ácido recién aparecido.',
    analysis:
      'A Rₛ = 0,95 los picos se solapan visiblemente, invalidando la cuantificación exacta de ambos analitos. Como el API y su impureza tienen distinto pKₐ, aumentar el largo de columna duplicaría el tiempo de corrida y solo subiría Rₛ a ~1,34 (insuficiente).',
    decision:
      'Modificar el pH de la fase móvil tamponada (palanca de selectividad α) para alterar diferencialmente la ionización y retención de ambos compuestos, verificando Rₛ ≥ 2,0 y estabilidad de integración.',
  },
  commonErrors: [
    [
      'Confundir el tiempo de retención t_R con el tiempo corregido t’_R = t_R − t₀.',
      'El factor de retención k y la selectividad α se calculan siempre restando el tiempo muerto t₀.',
    ],
    [
      'Suponer que duplicar la longitud de la columna duplica la resolución Rₛ.',
      'Duplicar L duplica N, pero Rₛ solo aumenta en √2 (≈1,41×), duplicando además el tiempo de análisis y la presión.',
    ],
    [
      'Intentar mejorar la resolución subiendo k desde 6 hasta 20.',
      'El factor k/(1+k) ya vale 0,86 en k = 6 y 0,95 en k = 20: apenas mejora un 10% la resolución mientras triplica el tiempo y el consumo de solventes.',
    ],
  ],
  practice: [
    [
      'Si t₀ = 1,0 min y un analito eluye a t_R = 4,0 min con anchura basal w_b = 0,20 min, calcula k y N.',
      'k = (4,0 − 1,0) / 1,0 = 3,0. N = 16 × (4,0 / 0,20)² = 16 × 400 = 6 400 platos teóricos.',
    ],
    [
      'Dos picos tienen α = 1,00. ¿Cuántos platos teóricos N se necesitan teóricamente para separarlos?',
      'Es imposible separarlos: (α − 1)/α = 0, por lo que Rₛ = 0 independientemente de cuán grande sea N. Debe cambiarse la selectividad del sistema.',
    ],
    [
      '¿Qué indica un pico con asimetría o “cola” pronunciada (tailing factor > 2,0) en un cromatograma farmacéutico?',
      'Interacciones secundarias no ideales (ej. silanoles residuales con bases protonadas), sobrecarga de columna o volumen muerto en conexiones. Compromete precisión de integración y resolución.',
    ],
  ],
  unitSummary:
    'La cromatografía evalúa retención (k), selectividad termodinámica (α), eficiencia cinética (N) y resolución (Rₛ ≥ 1,5); la ecuación de Purnell demuestra que ajustar α es la estrategia más potente para lograr separaciones basales robustas.',
  takeaway:
    'Ante dos picos mal separados, revisa primero k (¿está entre 1 y 10?), luego busca mejorar α (pH/solvente/columna) y solo después recurre a aumentar N.',
  feedback:
    'Calcular rápidamente k, N y Rₛ te permite diagnosticar cualquier cromatograma antes de ajustar el método.',
  sources: [SRC_LIBRE_HARVEY, SRC_ICH_Q14],
};

const u3Ch2: Lesson = {
  goal: 'Comparar los fundamentos instrumentales y ámbitos de aplicación de HPLC en fase reversa, cromatografía de gases (GC) y técnicas electroanalíticas básicas (potenciometría y amperometría), seleccionando conceptualmente el método adecuado según las propiedades del analito.',
  opening:
    'No existe una única técnica instrumental universal. Mientras los fármacos no volátiles, polares o termolábiles se analizan mayoritariamente por cromatografía líquida de alta eficacia (HPLC), los solventes residuales y compuestos volátiles pertenecen al dominio de la cromatografía de gases (GC), y mediciones como el pH o la titulación automática descansan en sensores electroanalíticos.',
  sections: [
    [
      '1. Cromatografía líquida de alta eficacia (HPLC) y fase reversa',
      'El sistema HPLC impulsa una fase móvil líquida a alta presión (mediante bombas binarias/cuaternarias) a través de una columna rellena con partículas micrométricas (habitualmente 1,7–5 µm). La modalidad dominante en farmacia es la fase reversa (RP-HPLC): fase estacionaria apolar (ej. sílice modificada C18 o C8) y fase móvil polar (mezcla agua/tampón + acetonitrilo o metanol).',
      'En RP-HPLC los solutos más polares eluyen primero y los más lipofílicos se retienen más tiempo. Puede operarse en modo isocrático (composición constante, ideal para mezclas sencillas) o en gradiente (aumento progresivo de solvente orgánico para eluir eficientemente analitos de polaridad muy diversa). Entre sus detectores destacan UV-Vis/DAD (versátil para cromóforos), fluorescencia (muy selectivo y sensible), índice de refracción (universal para azúcares sin cromóforo) y espectrometría de masas (LC-MS).',
    ],
    [
      '2. Cromatografía de gases (GC) y criterios de volatilidad',
      'En GC la fase móvil es un gas inerte portador (He, N₂ o H₂) que no interactúa químicamente con los analitos; la separación ocurre en columnas capilares largas (ej. 30 m) alojadas en un horno con temperatura programable. Solo pueden analizarse directamente sustancias volátiles y térmicamente estables hasta la temperatura de inyección/columna.',
      'En control de calidad farmacéutico, la GC es insustituible para cuantificar solventes residuales (etanol, acetona, metanol, diclorometano según ICH Q3C), aceites esenciales y ácidos grasos (a veces mediante derivatización química previa). Sus detectores más comunes son FID (ionización de llama, excelente linealidad para orgánicos), ECD (captura de electrones, ultrasensible a halogenados) y GC-MS para confirmación estructural.',
    ],
    [
      '3. Introducción a técnicas electroanalíticas y matriz de selección',
      'Las técnicas electroanalíticas miden propiedades eléctricas asociadas a una reacción o equilibrio en la interfase electrodo-disolución. La potenciometría (corriente casi nula) relaciona el potencial con la actividad del ion mediante la ecuación de Nernst (ej. electrodo combinado de vidrio para pH y electrodos selectivos de iones ISE para F⁻ o Na⁺). La amperometría/voltamperometría mide la corriente faradaica proporcional a la concentración del analito electroactivo (ej. determinación Karl Fischer coulométrica/volumétrica para trazas de agua y biosensores de glucosa).',
      'La selección racional de técnica sigue cinco filtros del analito y matriz: (1) volatilidad y estabilidad térmica (GC vs. HPLC); (2) presencia de cromóforo UV o grupo ionizable (detector DAD vs. RI/MS); (3) nivel de concentración esperado (trazas vs. valoración); (4) complejidad de la matriz; y (5) propósito regulatorio (identidad, pureza, humedad o ensayo).',
    ],
  ],
  table: {
    caption: 'Selección comparativa entre HPLC, GC y técnicas electroanalíticas',
    rows: [
      ['Técnica', 'Propiedades del analito / Fase móvil', 'Uso típico farmacéutico y detector'],
      ['RP-HPLC', 'No volátil, soluble, termolábil · Líquida polar/tampón', 'Valoración de API, impurezas y disolución · UV/DAD, FLD, MS.'],
      ['GC capilar', 'Volátil, termoestable (baja masa molar) · Gas inerte (He/N₂)', 'Solventes residuales, terpenos, aromas · FID, MS, ECD.'],
      ['Potenciometría', 'Actividad iónica en solución acuosa (corriente ~0)', 'Control de pH, titulaciones automáticas, ISE (F⁻, Cl⁻).'],
      ['Karl Fischer (electroq.)', 'Determinación específica de agua (trazas a %)', 'Control de humedad en API higroscópicos y liofilizados.'],
    ],
  },
  examples: [
    [
      'Ejemplo 1: Selección argumentada de técnica para tres analitos farmacéuticos distintos',
      [
        'Analito A — Ibuprofeno en comprimidos (sólido no volátil, pKₐ ≈ 4,5, absorbe UV ~220–264 nm): elegir RP-HPLC con columna C18, fase móvil tamponada ácida (para mantenerlo neutro y retenido) y detector UV/DAD.',
        'Analito B — Trazas de etanol y acetona residuales en un API en polvo (muy volátiles y sin cromóforo UV útil): elegir GC con inyección headspace (espacio de cabeza) y detector FID.',
        'Analito C — Agua residual (0,2% p/p) en un antibiótico liofilizado sensible al calor: elegir valoración Karl Fischer en lugar de pérdida por secado térmica.',
      ],
    ],
    [
      'Ejemplo 2: Respuesta ideal del electrodo de pH según la ecuación de Nernst (25 °C)',
      [
        'Para un electrodo selectivo a H⁺, E = E_const − 0,05916 · pH (en voltios a 25 °C), es decir una pendiente teórica de −59,16 mV por unidad de pH.',
        'Si un electrodo calibrado en pH 7,00 registra 0 mV y en una solución problema registra +177,5 mV, el pH es aproximadamente 7,00 − (177,5 / 59,16) = 7,00 − 3,00 = 4,00.',
        'Verificación metrológica: en rutina farmacéutica se comprueba que la pendiente real esté habitualmente entre 95% y 105% de la teórica (56,2–62,1 mV/pH) antes de aceptar mediciones.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Elección equivocada de detector en HPLC para cuantificar lactosa/sacarosa',
    context:
      'Un analista intenta cuantificar excipientes de sacarosa y manitol en un jarabe utilizando el mismo método HPLC con detector UV configurado a 254 nm.',
    analysis:
      'Ni la sacarosa ni el manitol poseen dobles enlaces conjugados o anillos aromáticos (carecen de cromóforo UV apreciable), por lo que pasan inadvertidos en el detector a 254 nm aunque estén presentes en alta concentración.',
    decision:
      'Cambiar a un detector compatible con analitos sin cromóforo —índice de refracción (RI, en modo isocrático), dispersión evaporativa de luz (ELSD) o detección electroquímica pulsada— verificando sensibilidad y compatibilidad con la fase móvil.',
  },
  commonErrors: [
    [
      'Inyectar directamente un péptido o antibiótico termolábil en un cromatógrafo de gases (GC).',
      'La temperatura del inyector (200–280 °C) descompone el analito no volátil en lugar de evaporarlo intacto; corresponde HPLC.',
    ],
    [
      'Olvidar que en modo gradiente HPLC no se puede utilizar detector de índice de refracción (RI).',
      'El RI mide cualquier cambio en la composición del solvente; la rampa del gradiente produce una deriva basal enorme que impide integrar picos.',
    ],
    [
      'Calibrar un pH-metro con un único tampón (ej. solo pH 7,0).',
      'Se requieren al menos dos tampones certificados que acoten el pH esperado (ej. pH 4 y 7, o 7 y 10) para verificar tanto intercepto (offset) como pendiente nernstiana.',
    ],
  ],
  practice: [
    [
      'En RP-HPLC (columna C18), si aumentas el porcentaje de acetonitrilo en la fase móvil del 40% al 60%, ¿qué ocurre en general con el tiempo de retención de un fármaco apolar?',
      'Disminuye, porque el acetonitrilo vuelve más apolar (más elutrópica) la fase móvil, compitiendo con mayor eficacia frente a la fase estacionaria C18.',
    ],
    [
      'Menciona dos ventajas de usar GC-headspace frente a inyección líquida directa para solventes residuales en un principio activo sólido.',
      'Evita introducir la matriz no volátil (el API o excipientes) al inyector y columna —protegiendo el equipo y reduciendo interferencias— y mejora la sensibilidad selectiva para los componentes volátiles.',
    ],
    [
      'Un pH-metro entrega pendiente de −52,0 mV/pH a 25 °C (teórica: −59,16 mV/pH). Calcula el porcentaje de pendiente e indica si es apto para rutina.',
      '(52,0 / 59,16) × 100 = 87,9%. No cumple el criterio típico de 95–105%; debe limpiarse/hidratarse la membrana de vidrio, renovar electrolito interno o reemplazar el electrodo.',
    ],
  ],
  unitSummary:
    'HPLC en fase reversa domina el análisis de fármacos no volátiles con cromóforo; GC capilar cuantifica volátiles termoestables y solventes residuales; las técnicas electroanalíticas aportan mediciones directas de pH, iones y agua (Karl Fischer).',
  takeaway:
    'Nunca selecciones la técnica por costumbre: evalúa volatilidad, estabilidad térmica, polaridad, cromóforo y nivel de concentración requerido.',
  feedback:
    'Integrar cromatografía, espectroscopía y electroquímica completa el repertorio instrumental previo a la validación regulatoria.',
  sources: [SRC_LIBRE_HARVEY, SRC_UCHILE],
};

// ---------------------------------------------------------------------------
// UNIDAD 4 — VALIDACIÓN E INTEGRACIÓN FARMACÉUTICA (Semanas 13–16)
// ---------------------------------------------------------------------------

const u4Ch1: Lesson = {
  analyticalVisual: 'validation_ich_checker',
  goal: 'Interpretar los requisitos de validación de procedimientos analíticos de ICH Q2(R2) y el enfoque moderno de desarrollo basado en ciclo de vida de ICH Q14 (ATP, MODR y adecuación al propósito).',
  opening:
    'Un método analítico puede producir picos hermosos en un trabajo académico y aun así no ser apto para liberar medicamentos al mercado. La validación demuestra con evidencia documentada que el procedimiento es adecuado para su uso previsto —identificar, cuantificar pureza o valorar potencia— de forma reproducible en el tiempo.',
  sections: [
    [
      '1. Parámetros de validación según ICH Q2(R2)',
      'La actualización ICH Q2(R2) armoniza la validación tanto para técnicas clásicas (titulación, HPLC-UV) como multivariantes o bioanalíticas. Los atributos fundamentales incluyen: especificidad/selectividad (demostrar ausencia de interferencia de matriz o degradantes mediante estrés forzado si aplica), intervalo (rango entre nivel inferior y superior con exactitud, precisión y linealidad/respuesta demostradas) y respuesta de calibración (linealidad o modelo no lineal justificado).',
      'La exactitud (recuperación %) se evalúa habitualmente en al menos 9 determinaciones (3 niveles × 3 réplicas). La precisión comprende tres niveles: repetibilidad (mismo analista, equipo y día), precisión intermedia (variación intralaboratorio de días, equipos y analistas) y reproducibilidad (entre distintos laboratorios). Para impurezas se exige además demostrar y verificar LOQ (y LOD cuando corresponde a ensayos límite).',
    ],
    [
      '2. Robustez y adecuación al propósito (ICH Q14)',
      'La guía ICH Q14 introduce el desarrollo sistemático y el enfoque de ciclo de vida mediante el Perfil Analítico Objetivo (ATP, Analytical Target Profile): antes de elegir el equipo se define qué debe medir el método y con qué exactitud/precisión máxima permitida.',
      'La robustez evalúa la capacidad del procedimiento para no verse afectado significativamente ante variaciones pequeñas y deliberadas de operación (ej. ±0,1 unidad de pH, ±2 °C de columna, ±2% de fase orgánica). Con el enfoque mejorado de Q14 puede establecerse un Rango Operable del Método (MODR) respaldado por diseño de experimentos (DoE), reduciendo la necesidad de revalidaciones regulatorias ante pequeños ajustes futuros.',
    ],
    [
      '3. Idoneidad del sistema (System Suitability Testing, SST)',
      'Validar un método una sola vez no garantiza que el cromatógrafo funcione igual seis meses después. Por ello, cada corrida analítica incorpora pruebas de idoneidad del sistema (SST) previas a la lectura de muestras: %RSD de inyecciones repetidas del estándar (ej. ≤ 2,0%), resolución mínima entre picos críticos (Rₛ ≥ 1,5–2,0), factor de simetría/cola y platos teóricos mínimos.',
    ],
  ],
  table: {
    caption: 'Matriz resumida de validación según propósito analítico (ICH Q2(R2))',
    rows: [
      ['Atributo', 'Valoración (Assay)', 'Impurezas cuantitativas / Límite'],
      ['Especificidad / Selectividad', 'Requerida', 'Requerida (degradantes y matriz)'],
      ['Exactitud (recuperación)', 'Requerida (típ. 98–102%)', 'Requerida en cuantitativas (no en límite)'],
      ['Precisión (rep. e interm.)', 'Requerida (típ. %RSD ≤ 2%)', 'Requerida en cuantitativas'],
      ['LOQ / LOD', 'No requerido (sobre rango alto)', 'LOQ requerido (cuant.); LOD (límite)'],
      ['Linealidad / Intervalo', 'Típico 80–120% nominal', 'Límite reporte hasta 120% de especificación'],
    ],
  },
  examples: [
    [
      'Ejemplo 1: Evaluación de exactitud (recuperación) y repetibilidad en 6 réplicas al 100%',
      [
        'Se fortifica una matriz placebo con un nivel certificado equivalente al 100,0% de la dosis nominal y se analizan 6 preparaciones independientes: [99,1, 100,4, 99,8, 101,0, 99,5, 100,2]%.',
        'Recuperación media: x̄ = 600,0 / 6 = 100,00% (dentro del rango referencial 98,0–102,0% para valoración).',
        'Desviación estándar muestral: s = √[Σ(xᵢ − 100,00)² / 5] = 0,68%.',
        'Repetibilidad (%RSD) = (0,68 / 100,00) × 100 = 0,68% (cumple holgadamente el criterio habitual ≤ 2,0%).',
      ],
    ],
    [
      'Ejemplo 2: Recuperación en nivel bajo de impureza frente a concentración fortificada',
      [
        'A una matriz de API se le añade exactamente 50,0 µg/mL de una impureza de referencia; la concentración medida (ya restado el nivel basal del blanco) es 49,2 µg/mL.',
        'Recuperación (%) = (49,2 / 50,0) × 100 = 98,4%.',
        'Interpretación: para un nivel de impurezas donde criterios habituales toleran 90–110% (según concentración), un 98,4% respalda excelente exactitud en el método.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Transferencia de un método HPLC validado hacia otro laboratorio',
    context:
      'Un método desarrollado bajo ICH Q14 presenta excelente repetibilidad en el laboratorio de origen (%RSD = 0,5%), pero al transferirse a una planta secundaria el pH del tampón sufre una desviación de +0,2 unidades y la resolución entre API e impureza cae de 2,1 a 1,2.',
    analysis:
      'Durante la evaluación de robustez previa no se caracterizó adecuadamente el borde de fallo por pH porque el pKₐ del analito estaba muy próximo al pH de operación. El procedimiento no es suficientemente robusto frente a variaciones realistas de preparación del tampón.',
    decision:
      'Rediseñar la fase móvil alejando el pH al menos ±1,5 unidades del pKₐ de los analitos (definiendo un MODR robusto bajo ICH Q14) antes de completar la validación de precisión intermedia y transferencia.',
  },
  commonErrors: [
    [
      'Confundir repetibilidad con precisión intermedia.',
      'La repetibilidad usa el mismo analista, equipo y día; la precisión intermedia evalúa intencionalmente días, analistas o equipos diferentes dentro del mismo laboratorio.',
    ],
    [
      'Validar un método de impurezas omitiendo el LOQ experimental.',
      'Para cuantificar impurezas no basta estimar LOQ desde ruido: se exige demostrar exactitud y precisión aceptables a ese nivel.',
    ],
    [
      'Proseguir con la lectura de muestras cuando falla el SST del estándar.',
      'Si el %RSD o la resolución SST no cumplen al inicio de la corrida, el sistema no está apto y los resultados de muestra no son válidos para decisión de calidad.',
    ],
  ],
  practice: [
    [
      '¿Qué aporta el Perfil Analítico Objetivo (ATP) de ICH Q14 frente a la validación tradicional?',
      'Define por adelantado el propósito de la medición y el desempeño requerido independientemente de la técnica, guiando la selección racional, el diseño de robustez y la mejora continua durante todo el ciclo de vida.',
    ],
    [
      'En un ensayo de valoración (80–120%), ¿por qué se incluyen habitualmente al menos 3 niveles de concentración con 3 réplicas cada uno para exactitud?',
      'Porque verificar recuperación solo al 100% no garantiza ausencia de sesgo proporcional o aditivo en los extremos inferior (80%) y superior (120%) del intervalo de reporte.',
    ],
    [
      'Un analista obtiene %RSD = 0,8% en 6 inyecciones del MISMO vial estándar (precisión de sistema), pero 3,4% en 6 preparaciones distintas de comprimidos. ¿Dónde está la variabilidad dominante?',
      'En la preparación de muestra (pesada, extracción, filtración o dilución) o en la uniformidad del producto, no en el cromatógrafo mismo.',
    ],
  ],
  unitSummary:
    'ICH Q2(R2) define los atributos de validación (especificidad, intervalo, exactitud, precisión, LOQ y robustez) según el uso del método, mientras ICH Q14 estructura su desarrollo basado en ATP y robustez de ciclo de vida; el SST confirma aptitud en cada corrida.',
  takeaway:
    'La validación no es un trámite burocrático: es la demostración experimental de que tu incertidumbre, exactitud y robustez protegen la decisión sanitaria.',
  feedback:
    'Saber diferenciar precisión de sistema, repetibilidad y precisión intermedia te prepara para auditar protocolos reales de control de calidad.',
  sources: [SRC_ICH_Q2, SRC_ICH_Q14, SRC_ICH_TRAIN],
};

const u4Ch2: Lesson = {
  goal: 'Comprender el marco conceptual de investigación de resultados fuera de especificación (OOS), los principios de integridad de datos (ALCOA+) y resolver casos integradores de control de calidad farmacéutico.',
  opening:
    'Cuando un análisis de liberación arroja un valor fuera del límite especificado —por ejemplo, 87% frente a una especificación de 90–110%— no está permitido “repetir la inyección hasta que dé bien” ni descartar el dato incómodo sin causa demostrada. El manejo ético, científico y trazable de los resultados OOS e integridad de datos sostiene la seguridad real del paciente.',
  sections: [
    [
      '1. Resultados fuera de especificación (OOS): investigación en dos fases',
      'De acuerdo con guías internacionales como la FDA, un resultado OOS (Out-of-Specification) corresponde a todo dato de ensayo que cae fuera de los criterios de aceptación farmacopeicos o aprobados. Su investigación sigue un flujo estructurado en dos fases antes de descartar un dato o rechazar un lote.',
      'La Fase I (evaluación de laboratorio) revisa primero la integridad del ensayo SIN descartar muestras ni soluciones originales: cálculos, diluciones, estándares vigentes, trazabilidad de balanza, cromatogramas, estado SST y posibles errores operativos asignables y documentados. Solo si se demuestra una causa raíz clara de laboratorio puede invalidarse el resultado original. Si no se encuentra error analítico, el estudio avanza a la Fase II (investigación de manufactura y proceso) evaluando lotes, materias primas y desvíos de planta.',
    ],
    [
      '2. Integridad de datos y principios ALCOA+',
      'La confiabilidad de cualquier expediente farmacéutico depende de la integridad de datos a lo largo de su ciclo de vida (registros en papel y electrónicos en sistemas HPLC/LIMS). El acrónimo internacional ALCOA+ exige datos: Atribuibles (quién y cuándo), Legibles, Contemporáneos (registrados al momento), Originales y Exactos (Accurate), complementados por Completos, Consistentes, Perdurables y Disponibles.',
      'Prácticas prohibidas por constituir riesgo grave de integridad incluyen: “testing into compliance” (repetir ensayos para promediar o esconder un OOS), desactivar o alterar pistas de auditoría (audit trails), compartir contraseñas, realizar integraciones manuales no justificadas o inyectar muestras “de prueba” sin registrar.',
    ],
    [
      '3. Síntesis integradora de QF-402 en control de calidad',
      'En una decisión real de liberación de lote convergen todas las unidades de esta asignatura: calibración validada con residuos aleatorios (U1), blancos controlados y trazabilidad CRM (U1–U2), selección de UV-Vis, HPLC o GC acorde al analito (U2–U3), idoneidad de sistema (Rₛ, %RSD, simetría) e interpretación ICH Q2(R2)/Q14 (U4), respaldadas siempre por investigación OOS honesta e integridad ALCOA+.',
    ],
  ],
  table: {
    caption: 'Principios ALCOA+ e implicancia práctica en el laboratorio analítico',
    rows: [
      ['Principio', 'Qué significa', 'Ejemplo de incumplimiento'],
      ['Atribuible / Contemporáneo', 'Usuario único con fecha/hora al momento del dato', 'Compartir clave de HPLC o anotar pesos al final del día de memoria.'],
      ['Original / Exacto', 'Primer registro raw data preservado sin edición', 'Borrar una corrida fallida o sobrescribir hojas de cálculo.'],
      ['Completo / Consistente', 'Todos los cromatogramas, fallos y reprocesos incluidos', 'Ocultar inyecciones de “prueba” con picos fuera de rango.'],
      ['Perdurable / Disponible', 'Respaldos protegidos y audit trail habilitado', 'Desactivar pista de auditoría o usar papel térmico sin copia.'],
    ],
  },
  examples: [
    [
      'Ejemplo 1: Revisión cuantitativa de una muestra sospechosa de OOS (500 mg nominales)',
      [
        'En un ejercicio simulado de control de calidad, 6 comprimidos individuales arrojan: [488, 495, 492, 470, 490, 491] mg.',
        'Media global: x̄ = 2 926 / 6 = 487,7 mg, equivalente a (487,7 / 500) × 100 = 97,5% de lo declarado.',
        'Sin embargo, el cuarto comprimido registra 470 mg (94,0% de lo declarado), destacando claramente frente al resto (488–495 mg).',
        'Decisión docente: no ocultar el valor de 470 mg promediándolo ciegamente; revisar primero en Fase I el registro original de pesada/dilución de esa unidad y, si no hay error de laboratorio demostrable, escalar a Fase II para investigar uniformidad de mezcla o compresión.',
      ],
    ],
    [
      'Ejemplo 2: Cálculo rápido de trazabilidad ante una dilución mal transcrita en Fase I',
      [
        'Una valoración entrega inicialmente 400 mg (80,0% — OOS respecto a 90–110%) cuando la lectura teórica esperada es ~500 mg.',
        'Durante la revisión Fase I, se verifica en el registro contemporáneo y balanza/pipeta electrónica que el analista transfirió 4,00 mL en vez de 5,00 mL (error de pipeteo documentado y verificable en el audit trail / logbook).',
        'Factor de corrección teórico de la dilución errónea: 5,00 / 4,00 = 1,25 → 400 × 1,25 = 500 mg.',
        'Conducta correcta: NO “corregir a mano” el dato ni borrar el OOS; documentar la causa raíz asignable en el informe de Fase I, invalidar oficialmente la corrida afectada y repetir el análisis completo desde una nueva alícuota conforme al procedimiento aprobado.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Inyecciones “exploratorias” no registradas y promediado indebido frente a un OOS',
    context:
      'En una auditoría educativa simulada, un expediente de liberación muestra dos corridas consecutivas: la primera fue etiquetada como “prueba” (86,2%, OOS) y eliminada del informe final; la segunda registró 96,4% y se utilizó para aprobar el lote.',
    analysis:
      'Eliminar un resultado desfavorable sin investigación documentada de causa raíz viola simultáneamente la guía OOS (invalidación arbitraria) y múltiples principios ALCOA+ (Completo, Original, Consistente). Incluso si existía una burbuja real en la bomba HPLC, debía quedar trazada en la pista de auditoría y justificada formalmente antes de repetir.',
    decision:
      'Preservar el 100% de los datos crudos, mantener habilitado el audit trail, investigar el lote afectado mediante Fase I/II formal y reforzar capacitación en integridad de datos.',
  },
  commonErrors: [
    [
      'Descartar un resultado OOS simplemente porque “el segundo intento dio bien”.',
      'Una segunda corrida normal no anula ni explica la primera; se requiere una causa raíz asignable y documentada para invalidar un OOS.',
    ],
    [
      'Promediar un resultado OOS confirmado con nuevas repeticiones hasta entrar en especificación.',
      'Esta práctica (“testing into compliance”) es inaceptable y enmascara problemas reales de calidad del lote.',
    ],
    [
      'Desechar los matraces y viales originales apenas termina la corrida cromatográfica.',
      'Deben conservarse según procedimiento hasta confirmar la validez de los resultados, pues permiten investigar errores de preparación en Fase I.',
    ],
  ],
  practice: [
    [
      '¿Qué diferencia separa a una investigación OOS Fase I de una Fase II?',
      'La Fase I evalúa rigurosamente el laboratorio (cálculos, diluciones, SST, instrumentos, estándares) sin alterar datos; solo si no aparece causa analítica demostrable se pasa a Fase II, que investiga el proceso de fabricación, mezcla, materias primas y empaque.',
    ],
    [
      'Si un analista reintegra manualmente el área de un pico en HPLC sin dejar nota ni justificación ni conservar el método automático original, ¿qué principios ALCOA+ vulnera?',
      'Principalmente Original, Exacto, Completo y Consistente (y la auditabilidad completa de la revisión). Toda integración manual excepcional requiere justificación científica documentada y aprobación independiente.',
    ],
    [
      'Menciona tres verificaciones rápidas que realizarías en Fase I antes de declarar un OOS genuino de producto.',
      '1) Confirmar cálculos, unidades, pesos y factores de dilución; 2) Verificar cumplimiento de SST (%RSD, Rₛ, simetría) y vigencia de estándares; 3) Inspeccionar cromatogramas (picos fantasma, línea base, volumen inyectado) y estado de las soluciones conservadas.',
    ],
  ],
  unitSummary:
    'El cierre de la cadena analítica combina investigación científica de resultados OOS (Fase I de laboratorio y Fase II de proceso) e integridad de datos bajo principios ALCOA+, garantizando decisiones farmacéuticas trazables, éticas y reproducibles.',
  takeaway:
    'La calidad de un resultado no depende solo de la precisión del equipo: depende de la trazabilidad, la honestidad científica y el respeto estricto a cada dato crudo.',
  feedback:
    'Al integrar calibración, técnicas clásicas, instrumentación, ICH Q2(R2)/Q14, OOS y ALCOA+ estás listo para abordar control de calidad farmacéutico y asignaturas superiores.',
  sources: [SRC_FDA_OOS, SRC_ICH_Q2, SRC_ICH_Q14],
};

// ---------------------------------------------------------------------------
// EVALUACIONES POR UNIDAD (4 × 5 = 20 preguntas) — claves balanceadas [5,5,5,5]
// ---------------------------------------------------------------------------

const u1Eval: EvalQuestion[] = [
  {
    id: 'qf402-u1-1',
    domain: 'Interpretación',
    question: 'Una curva de calibración muestra R² = 0,998, pero el gráfico de residuos eᵢ = yᵢ − ŷᵢ presenta un patrón claro en “U invertida”. ¿Qué conclusión es correcta?',
    options: [
      'Existe pérdida de linealidad (curvatura sistemática) pese al R² elevado.',
      'El modelo lineal es perfecto y no requiere revisión.',
      'Solo hay que multiplicar todas las absorbancias por 2.',
      'El error es puramente aleatorio y homocedástico.',
    ],
    correct: 0,
    explanation: 'Un R² cercano a 1 no descarta curvatura; el patrón sistemático en los residuos demuestra no linealidad.',
  },
  {
    id: 'qf402-u1-2',
    domain: 'Cálculo',
    question: 'Si la desviación estándar residual de una curva lineal es s_{y/x} = 0,0060 AU y la pendiente es m = 0,040 AU·L/mg, ¿cuáles son LOD y LOQ estimados?',
    options: [
      'LOD = 0,15 mg/L y LOQ = 0,45 mg/L.',
      'LOD = 0,50 mg/L y LOQ = 1,50 mg/L.',
      'LOD = 1,50 mg/L y LOQ = 0,50 mg/L.',
      'LOD = 2,20 mg/L y LOQ = 6,60 mg/L.',
    ],
    correct: 1,
    explanation: 'LOD = 3,3 × 0,0060 / 0,040 = 0,495 ≈ 0,50 mg/L; LOQ = 10 × 0,0060 / 0,040 = 1,50 mg/L.',
  },
  {
    id: 'qf402-u1-3',
    domain: 'Conocimiento',
    question: 'Un analista obtiene %RSD = 0,3% (n = 6), pero su promedio está 4,0% por debajo del valor certificado del CRM. Este método presenta:',
    options: [
      'Alta exactitud y baja precisión.',
      'Ausencia de error sistemático y alto error aleatorio.',
      'Alta precisión y sesgo sistemático significativo.',
      'Trazabilidad automática sin necesidad de revisar el estándar.',
    ],
    correct: 2,
    explanation: 'La baja dispersión refleja alta precisión; el desplazamiento de −4,0% frente al CRM refleja sesgo sistemático.',
  },
  {
    id: 'qf402-u1-4',
    domain: 'Cálculo',
    question: 'Si u_A = 0,30 mg y u_B = 0,40 mg (independientes, k = 1), ¿cuál es la incertidumbre expandida U con factor de cobertura k = 2?',
    options: [
      '0,50 mg',
      '0,70 mg',
      '1,40 mg',
      '1,00 mg',
    ],
    correct: 3,
    explanation: 'u_c = √(0,30² + 0,40²) = √0,25 = 0,50 mg. Al expandir con k = 2: U = 2 × 0,50 = 1,00 mg.',
  },
  {
    id: 'qf402-u1-5',
    domain: 'Interpretación',
    question: '¿Qué efecto tiene cuadruplicar el número de réplicas (de n = 3 a n = 12) sobre un sesgo sistemático de calibración?',
    options: [
      'Ninguno: reduce el error estándar aleatorio (s/√n) a la mitad, pero no elimina el sesgo.',
      'Reduce el sesgo exactamente a la cuarta parte.',
      'Convierte automáticamente el sesgo en cero.',
      'Duplica el valor certificado del CRM.',
    ],
    correct: 0,
    explanation: 'Promediar réplicas reduce la incertidumbre aleatoria como 1/√n, pero converge al valor sesgado.',
  },
];

const u2Eval: EvalQuestion[] = [
  {
    id: 'qf402-u2-1',
    domain: 'Cálculo',
    question: 'Una muestra de 25,00 mL consume 18,40 mL de EDTA 0,0100 M a pH 10 (estequiometría 1:1 con Ca²⁺, MM = 40,078 g/mol). ¿Cuál es la concentración aproximada de Ca²⁺?',
    options: [
      '147,5 mg/L',
      '295,0 mg/L',
      '73,7 mg/L',
      '590,0 mg/L',
    ],
    correct: 1,
    explanation: '(0,01840 × 0,0100 × 40,078 × 1000) / 0,02500 = 295,0 mg/L.',
  },
  {
    id: 'qf402-u2-2',
    domain: 'Interpretación',
    question: 'En un análisis óptico, la señal neta del analito es 0,050 AU y la señal del blanco es 0,040 AU. Si se omite restar el blanco, ¿qué error relativo positivo se comete?',
    options: [
      '+0,8%',
      '+4,0%',
      '+80,0%',
      '+20,0%',
    ],
    correct: 2,
    explanation: 'E(%) = (0,040 / 0,050) × 100 = +80,0% (el efecto se dispara cuando la señal neta es baja).',
  },
  {
    id: 'qf402-u2-3',
    domain: 'Cálculo',
    question: 'Una solución ideal presenta absorbancia A = 1,00 en cubeta de 1,0 cm. ¿Qué porcentaje de transmitancia corresponde a ese valor?',
    options: [
      '50%',
      '1%',
      '0,1%',
      '10%',
    ],
    correct: 3,
    explanation: 'T = 10^(−A) = 10^(−1,00) = 0,10, equivalente al 10% de luz transmitida.',
  },
  {
    id: 'qf402-u2-4',
    domain: 'Interpretación',
    question: '¿Qué efecto provoca la luz parásita (stray light) sobre una curva de calibración UV-Vis a absorbancias elevadas (ej. A > 1,5)?',
    options: [
      'Curvatura negativa (la absorbancia aparente es menor que la ideal).',
      'Curvatura positiva infinita.',
      'No afecta jamás la lectura de absorbancia.',
      'Invierte el sentido del paso óptico de la cubeta.',
    ],
    correct: 0,
    explanation: 'La fracción de luz parásita fija un límite superior de absorbancia aparente y subestima muestras concentradas.',
  },
  {
    id: 'qf402-u2-5',
    domain: 'Caso aplicado',
    question: '¿Por qué es obligatorio tamponar a pH 10 una valoración de dureza (Ca²⁺/Mg²⁺) con EDTA?',
    options: [
      'Para precipitar los cationes como hidróxidos antes de titular.',
      'Para aumentar la fracción de especie completamente desprotonada Y⁴⁻ y asegurar una constante condicional K’_f alta.',
      'Para eliminar la necesidad de indicador visual.',
      'Para evaporar el agua de la muestra durante la titulación.',
    ],
    correct: 1,
    explanation: 'El ligando activo Y⁴⁻ predomina a pH básico, haciendo cuantitativa y nítida la formación del quelato 1:1.',
  },
];

const u3Eval: EvalQuestion[] = [
  {
    id: 'qf402-u3-1',
    domain: 'Cálculo',
    question: 'Con t₀ = 1,00 min, un analito eluye en t_R = 4,00 min con anchura basal w_b = 0,20 min. ¿Cuáles son su factor de retención k y platos teóricos N?',
    options: [
      'k = 4,00 y N = 1 600',
      'k = 2,00 y N = 3 200',
      'k = 3,00 y N = 6 400',
      'k = 3,00 y N = 400',
    ],
    correct: 2,
    explanation: 'k = (4,00 − 1,00)/1,00 = 3,00; N = 16 × (4,00/0,20)² = 16 × 400 = 6 400 platos.',
  },
  {
    id: 'qf402-u3-2',
    domain: 'Interpretación',
    question: 'Según la ecuación de Purnell, ¿qué ocurre aproximadamente con la resolución Rₛ si únicamente se duplica el número de platos teóricos N?',
    options: [
      'Se duplica exactamente (2×).',
      'Se cuadruplica (4×).',
      'Se reduce a la mitad.',
      'Aumenta apenas en un factor √2 (≈1,41×).',
    ],
    correct: 3,
    explanation: 'La eficiencia N entra bajo raíz cuadrada (√N / 4), por lo que mejorar α suele ser mucho más eficaz.',
  },
  {
    id: 'qf402-u3-3',
    domain: 'Conocimiento',
    question: '¿Qué valor mínimo de resolución Rₛ se acepta habitualmente como indicativo de separación basal completa entre dos picos gaussianos?',
    options: [
      'Rₛ ≥ 1,5',
      'Rₛ ≥ 0,2',
      'Rₛ = 0,5',
      'Rₛ = 1,0',
    ],
    correct: 0,
    explanation: 'Rₛ = 1,0 aún deja ~2% de solapamiento; Rₛ ≥ 1,5 ofrece separación basal prácticamente completa.',
  },
  {
    id: 'qf402-u3-4',
    domain: 'Caso aplicado',
    question: '¿Qué técnica cromatográfica es la elección más adecuada para cuantificar trazas de etanol y acetona residuales en un API sólido?',
    options: [
      'RP-HPLC con detector de fluorescencia.',
      'Cromatografía de gases (GC-headspace) con detector FID.',
      'Espectrofotometría UV-Vis a 254 nm.',
      'Potenciometría con electrodo de vidrio.',
    ],
    correct: 1,
    explanation: 'Los solventes residuales son volátiles y sin cromóforo UV apreciable: GC con headspace y FID es el estándar ideal.',
  },
  {
    id: 'qf402-u3-5',
    domain: 'Interpretación',
    question: 'En cromatografía líquida en fase reversa (columna C18), si se incrementa la proporción de acetonitrilo en la fase móvil, ¿qué sucede habitualmente con el tiempo de retención de un fármaco lipofílico?',
    options: [
      'Aumenta drásticamente hasta infinito.',
      'No cambia porque el acetonitrilo es inerte.',
      'Disminuye, porque aumenta la fuerza elutrópica de la fase móvil.',
      'Convierte la columna en un detector de masas.',
    ],
    correct: 2,
    explanation: 'Más solvente orgánico reduce la polaridad de la fase móvil, favoreciendo la partición del analito hacia ella y acelerando su elución.',
  },
];

const u4Eval: EvalQuestion[] = [
  {
    id: 'qf402-u4-1',
    domain: 'Conocimiento',
    question: '¿Qué guía ICH introduce el enfoque sistemático de desarrollo basado en ciclo de vida y el Perfil Analítico Objetivo (ATP)?',
    options: [
      'ICH Q3C exclusivamente.',
      'Ninguna guía armonizada internacional.',
      'Únicamente la ley de Beer-Lambert.',
      'ICH Q14 (complementaria a ICH Q2(R2)).',
    ],
    correct: 3,
    explanation: 'ICH Q14 estructura el desarrollo de procedimientos analíticos mediante ATP, robustez y MODR.',
  },
  {
    id: 'qf402-u4-2',
    domain: 'Interpretación',
    question: '¿Cuál es la diferencia fundamental entre repetibilidad y precisión intermedia?',
    options: [
      'La repetibilidad se ejecuta bajo las mismas condiciones (analista, equipo, día), mientras la precisión intermedia varía días, analistas o equipos dentro del mismo laboratorio.',
      'La repetibilidad exige tres países distintos.',
      'La precisión intermedia solo aplica a gravimetría.',
      'Son exactamente sinónimos.',
    ],
    correct: 0,
    explanation: 'La precisión intermedia captura la variabilidad intralaboratorio realista a lo largo del tiempo y operadores.',
  },
  {
    id: 'qf402-u4-3',
    domain: 'Cálculo',
    question: 'Una matriz placebo se fortifica con 50,0 µg/mL de impureza y el método mide 49,2 µg/mL netos. ¿Cuál es el porcentaje de recuperación?',
    options: [
      '101,6%',
      '98,4%',
      '49,2%',
      '90,0%',
    ],
    correct: 1,
    explanation: 'Recuperación = (49,2 / 50,0) × 100 = 98,4%.',
  },
  {
    id: 'qf402-u4-4',
    domain: 'Caso aplicado',
    question: 'Durante una corrida de liberación, el primer resultado cae fuera de especificación (OOS). ¿Cuál es la primera etapa correcta según guías internacionales?',
    options: [
      'Borrar el cromatograma y repetir hasta obtener un valor conforme.',
      'Promediar el resultado OOS con dos nuevas inyecciones.',
      'Iniciar una investigación Fase I en el laboratorio preservando soluciones, datos crudos y audit trail.',
      'Aprobar inmediatamente el lote si el segundo intento entra en rango.',
    ],
    correct: 2,
    explanation: 'La Fase I evalúa exhaustivamente posibles errores de laboratorio sin descartar datos ni muestras originales.',
  },
  {
    id: 'qf402-u4-5',
    domain: 'Conocimiento',
    question: 'En integridad de datos, ocultar inyecciones “exploratorias” desfavorables y compartir credenciales de usuario viola principalmente los principios ALCOA+ de:',
    options: [
      'Solo el color del cromatograma.',
      'Únicamente la velocidad de bomba.',
      'Solo la regla de Purnell.',
      'Atribuible, Completo, Original y Consistente.',
    ],
    correct: 3,
    explanation: 'Los datos deben ser atribuibles a un usuario único, originales, completos (sin omitir fallos) y consistentes.',
  },
];

// ---------------------------------------------------------------------------
// EXAMEN SEMESTRAL (12 preguntas) — claves balanceadas [3, 3, 3, 3]
// ---------------------------------------------------------------------------

export const QF402_FINAL_EXAM: EvalQuestion[] = [
  {
    id: 'qf402-final-1',
    domain: 'Interpretación',
    question: '¿Qué combinación diagnóstica confirma de manera más confiable la linealidad de una curva de calibración OLS?',
    options: [
      'Gráfico de residuos aleatorio sin tendencia junto con R² y pendiente compatibles con el propósito.',
      'Únicamente observar R² > 0,99 sin graficar residuos.',
      'Asegurar que el intercepto sea exactamente igual a 1,0.',
      'Eliminar los puntos extremos que se desvíen sin justificación.',
    ],
    correct: 0,
    explanation: 'El análisis de residuos detecta curvatura no lineal y heterocedasticidad invisibles ante un R² aislado.',
  },
  {
    id: 'qf402-final-2',
    domain: 'Cálculo',
    question: 'Un método presenta s_{y/x} = 0,00649 AU y pendiente m = 0,0391 AU·L/mg. El LOQ estimado y la decisión para una muestra de 1,10 mg/L son:',
    options: [
      'LOQ = 0,55 mg/L; se cuantifica directamente.',
      'LOQ = 1,66 mg/L; la muestra está bajo el LOQ y no debe cuantificarse.',
      'LOQ = 5,50 mg/L; la muestra está sobre el rango.',
      'LOQ = 0,10 mg/L; se reporta exacta.',
    ],
    correct: 1,
    explanation: 'LOQ = 10 × 0,00649 / 0,0391 = 1,66 mg/L; 1,10 mg/L es inferior al límite de cuantificación.',
  },
  {
    id: 'qf402-final-3',
    domain: 'Conocimiento',
    question: '¿Cuál es el propósito principal de utilizar un Material de Referencia Certificado (CRM) en un laboratorio farmacéutico?',
    options: [
      'Reemplazar por completo el mantenimiento de los equipos.',
      'Reducir automáticamente la varianza aleatoria del analista.',
      'Asegurar trazabilidad metrológica y evaluar la veracidad/sesgo del procedimiento.',
      'Evitar el uso de blancos en espectrofotometría.',
    ],
    correct: 2,
    explanation: 'El CRM vincula la medición con una referencia reconocida con incertidumbre declarada para verificar sesgo y trazabilidad.',
  },
  {
    id: 'qf402-final-4',
    domain: 'Cálculo',
    question: 'Un matraz clase A declara tolerancia ±0,08 mL (distribución rectangular). Su incertidumbre estándar Tipo B es aproximadamente:',
    options: [
      '0,080 mL',
      '0,160 mL',
      '0,020 mL',
      '0,046 mL',
    ],
    correct: 3,
    explanation: 'Para distribución rectangular u = a / √3 = 0,08 / 1,732 = 0,0462 mL.',
  },
  {
    id: 'qf402-final-5',
    domain: 'Caso aplicado',
    question: 'Un valorante NaOH 0,1000 M consume 24,65 mL con la muestra y 0,15 mL con el blanco. ¿Cuál es el volumen neto empleado en el cálculo estequiométrico?',
    options: [
      '24,50 mL',
      '24,80 mL',
      '24,65 mL',
      '0,15 mL',
    ],
    correct: 0,
    explanation: 'V_neto = V_muestra − V_blanco = 24,65 − 0,15 = 24,50 mL.',
  },
  {
    id: 'qf402-final-6',
    domain: 'Cálculo',
    question: 'Con ε = 15 000 L·mol⁻¹·cm⁻¹ y b = 1,0 cm, una solución muestra absorbancia A = 0,780 dentro del rango lineal. ¿Cuál es su concentración?',
    options: [
      '11,7 µM',
      '52,0 µM',
      '520 µM',
      '0,52 µM',
    ],
    correct: 1,
    explanation: 'c = A / (ε·b) = 0,780 / 15 000 = 5,20 × 10⁻⁵ mol/L = 52,0 µM.',
  },
  {
    id: 'qf402-final-7',
    domain: 'Interpretación',
    question: '¿Qué combinación operativa ofrece el mejor control de error en espectrofotometría UV-Vis?',
    options: [
      'Trabajar en A = 2,3 en cubetas de plástico.',
      'Medir en un flanco pronunciado lejos de λ_max.',
      'Trabajar entre A ≈ 0,2 y 1,0 en λ_max usando cubeta de cuarzo para la región UV.',
      'Omitir el blanco de disolvente cuando la señal es pequeña.',
    ],
    correct: 2,
    explanation: 'Ese intervalo reduce simultáneamente el impacto del ruido basal y la desviación por luz parásita.',
  },
  {
    id: 'qf402-final-8',
    domain: 'Cálculo',
    question: 'Dos picos tienen t_{R1} = 4,80 min (w₁ = 0,32 min) y t_{R2} = 5,40 min (w₂ = 0,36 min). ¿Cuál es su resolución exacta Rₛ?',
    options: [
      '0,88',
      '1,12',
      '3,50',
      '1,76',
    ],
    correct: 3,
    explanation: 'Rₛ = 2 × (5,40 − 4,80) / (0,32 + 0,36) = 1,20 / 0,68 = 1,76 (separación basal completa).',
  },
  {
    id: 'qf402-final-9',
    domain: 'Caso aplicado',
    question: 'En HPLC, dos picos coeluyen con α = 1,00. ¿Cuál es la intervención racional para lograr separarlos?',
    options: [
      'Cambiar la selectividad α modificando pH, solvente orgánico o tipo de fase estacionaria.',
      'Aumentar únicamente la velocidad de flujo para bajar k.',
      'Inyectar mayor volumen de muestra.',
      'Usar exactamente la misma columna pero con doble de longitud.',
    ],
    correct: 0,
    explanation: 'Si α = 1,00 el término (α − 1)/α vale 0; ningún aumento de N logra separación sin cambiar α.',
  },
  {
    id: 'qf402-final-10',
    domain: 'Caso aplicado',
    question: 'Un excipiente tipo sacarosa o manitol (sin cromóforo UV) debe analizarse en HPLC. ¿Qué decisión de detector es apropiada?',
    options: [
      'Usar UV a 254 nm con lámpara de deuterio.',
      'Emplear índice de refracción (RI en isocrático), ELSD o detección electroquímica adecuada.',
      'Usar GC-FID sin derivatización.',
      'Medir únicamente la absorbancia del blanco.',
    ],
    correct: 1,
    explanation: 'Los azúcares sin cromóforo no absorben en UV de forma útil; requieren detectores universales o especializados compatibles.',
  },
  {
    id: 'qf402-final-11',
    domain: 'Interpretación',
    question: 'Si una corrida HPLC presenta %RSD = 0,6% en el estándar repetido, pero falla la resolución mínima del SST (Rₛ = 1,0 cuando el criterio exige ≥ 1,5), ¿qué debe hacerse?',
    options: [
      'Ignorar el fallo SST porque el %RSD es excelente.',
      'Editar manualmente el tiempo de retención en el informe.',
      'Detener la evaluación de muestras, corregir la causa cromatográfica y repetir SST antes de analizar.',
      'Promediar todas las muestras del lote.',
    ],
    correct: 2,
    explanation: 'Todo criterio de idoneidad del sistema (SST) debe cumplirse para que los resultados analíticos sean válidos.',
  },
  {
    id: 'qf402-final-12',
    domain: 'Caso aplicado',
    question: '¿Qué práctica viola directamente tanto la guía de investigación OOS como los principios de integridad de datos ALCOA+?',
    options: [
      'Conservar las soluciones originales durante la Fase I.',
      'Documentar un error comprobado de pipeteo en el registro contemporáneo.',
      'Mantener habilitado el audit trail del sistema cromatográfico.',
      'Eliminar un resultado desfavorable y reportar solo una repetición conforme sin causa raíz documentada.',
    ],
    correct: 3,
    explanation: 'Descartar datos OOS sin causa asignable destruye integridad (Completo/Original/Consistente) y configura “testing into compliance”.',
  },
];

// ---------------------------------------------------------------------------
// UNIDADES Y EXPORTACIÓN PRINCIPAL
// ---------------------------------------------------------------------------

export const QF402_UNITS: UniversityUnit[] = [
  {
    unitNumber: 1,
    weeks: 'Semanas 1–4',
    title: 'Fundamentos avanzados de medición y calibración analítica',
    summary: 'Regresión OLS, residuos, sensibilidad, efecto de matriz, LOD/LOQ, exactitud, precisión, sesgo, trazabilidad CRM e incertidumbre de medición.',
    chapters: [
      { title: 'Curvas de calibración, residuos, efecto de matriz y límites LOD/LOQ', lesson: u1Ch1 },
      { title: 'Exactitud, precisión, trazabilidad metrológica e incertidumbre', lesson: u1Ch2 },
    ],
    evaluation: u1Eval,
  },
  {
    unitNumber: 2,
    weeks: 'Semanas 5–8',
    title: 'Métodos cuantitativos clásicos y espectroscópicos',
    summary: 'Gravimetría, volumetría ácido-base y complejación (EDTA), interferencias, corrección de blancos, espectrofotometría UV-Vis y ley de Beer-Lambert.',
    chapters: [
      { title: 'Gravimetría, volumetría ácido-base/EDTA y corrección de blancos', lesson: u2Ch1 },
      { title: 'Espectrofotometría UV-Vis, ley de Beer-Lambert y limitaciones', lesson: u2Ch2 },
    ],
    evaluation: u2Eval,
  },
  {
    unitNumber: 3,
    weeks: 'Semanas 9–12',
    title: 'Métodos instrumentales y separación',
    summary: 'Fundamentos cromatográficos (k, α, N, Rₛ, ecuación de Purnell), HPLC en fase reversa, GC capilar, técnicas electroanalíticas y selección de método.',
    chapters: [
      { title: 'Fundamentos de cromatografía: retención, eficiencia y resolución', lesson: u3Ch1 },
      { title: 'HPLC, cromatografía de gases, electroquímica y selección del método', lesson: u3Ch2 },
    ],
    evaluation: u3Eval,
  },
  {
    unitNumber: 4,
    weeks: 'Semanas 13–16',
    title: 'Validación e integración farmacéutica',
    summary: 'Validación según ICH Q2(R2) y enfoque Q14 (ATP, robustez, MODR), idoneidad SST, investigación OOS e integridad de datos ALCOA+.',
    chapters: [
      { title: 'Validación de procedimientos analíticos: ICH Q2(R2) y Q14', lesson: u4Ch1 },
      { title: 'Resultados OOS, integridad de datos (ALCOA+) e integración de calidad', lesson: u4Ch2 },
    ],
    evaluation: u4Eval,
  },
];

export const QF402_ALL_LESSONS: Lesson[] = QF402_UNITS.flatMap(u => u.chapters.map(c => c.lesson));
