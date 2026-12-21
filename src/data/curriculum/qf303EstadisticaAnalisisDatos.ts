import type { Lesson } from './lessons';
import type { EvalQuestion } from './unitSemesterAssessments';
import type { UniversityUnit } from './quimicaFarmaciaTrack';

const SRC_NIST = ['NIST/SEMATECH e-Handbook of Statistical Methods', 'https://www.itl.nist.gov/div898/handbook/'] as [string, string];
const SRC_NIST_EDA = ['NIST/SEMATECH e-Handbook — Exploratory Data Analysis', 'https://www.itl.nist.gov/div898/handbook/eda/eda.htm'] as [string, string];
const SRC_OS_PREF = ['OpenStax Introductory Statistics 2e — Preface', 'https://openstax.org/books/introductory-statistics-2e/pages/preface'] as [string, string];
const SRC_OS_CH2 = ['OpenStax Introductory Statistics 2e — Ch. 2: Descriptive Statistics', 'https://openstax.org/books/introductory-statistics-2e/pages/2-introduction'] as [string, string];
const SRC_OS_CH3 = ['OpenStax Introductory Statistics 2e — Ch. 3: Probability Topics', 'https://openstax.org/books/introductory-statistics-2e/pages/3-introduction'] as [string, string];
const SRC_OS_CH6 = ['OpenStax Introductory Statistics 2e — Ch. 6: The Normal Distribution', 'https://openstax.org/books/introductory-statistics-2e/pages/6-introduction'] as [string, string];
const SRC_OS_CH8 = ['OpenStax Introductory Statistics 2e — Ch. 8: Confidence Intervals', 'https://openstax.org/books/introductory-statistics-2e/pages/8-introduction'] as [string, string];
const SRC_OS_CH12 = ['OpenStax Introductory Statistics 2e — Ch. 12: Linear Regression and Correlation', 'https://openstax.org/books/introductory-statistics-2e/pages/12-introduction'] as [string, string];
const SRC_OS_CH13 = ['OpenStax Introductory Statistics 2e — Ch. 13: F Distribution and One-Way ANOVA', 'https://openstax.org/books/introductory-statistics-2e/pages/13-introduction'] as [string, string];
const SRC_UCHILE = ['Universidad de Chile — Química y Farmacia', 'https://quimica.uchile.cl/carreras/4977/quimica-y-farmacia'] as [string, string];

const u1c1: Lesson = {
  statChart: 'histogram_bins',
  goal: 'Distinguir población, muestra, variables y escalas de medición, y construir distribuciones de frecuencia e histogramas interpretando el efecto del ancho de intervalo en datos farmacéuticos ficticios.',
  opening: 'Todo estudio farmacéutico —desde verificar la masa media de comprimidos en producción hasta estimar la adherencia a un antihipertensivo— parte de datos con variabilidad natural. Antes de aplicar cualquier fórmula inferencial, debemos definir con exactitud qué es la población, qué representa la muestra, qué escala de medición posee cada variable y cómo organizar las observaciones sin distorsionar su forma.',
  sections: [
    [
      'Población, muestra, parámetro y estadístico',
      'La población es el conjunto completo de unidades de interés (por ejemplo, los 100.000 comprimidos de un lote o todos los adultos con diabetes tipo 2 atendidos en una red asistencial). El parámetro es una medida numérica fija pero habitualmente desconocida que resume a la población (μ, σ, p). Como medir a toda la población suele ser destructivo, costoso o imposible, extraemos una muestra de tamaño n y calculamos estadísticos (x̄, s, p̂) para describirla e inferir sobre la población.',
      'Esta distinción gobierna el lenguaje técnico: afirmar que “el promedio de la muestra fue 500,2 mg” es un hecho descriptivo exacto; concluir que “el lote completo cumple especificación” exige controlar la representatividad del muestreo y cuantificar la incertidumbre.',
    ],
    [
      'Variables y escalas de medición',
      'Las variables cualitativas o categóricas clasifican atributos. En escala nominal (grupo sanguíneo, marca comercial, presencia de exantema) no existe orden intrínseco. En escala ordinal (intensidad del dolor: leve, moderado, grave; estadio tumoral) sí existe jerarquía, pero no es seguro que la distancia entre niveles consecutivos sea igual. Promediar códigos ordinales como si fueran metros o miligramos induce interpretaciones falsas.',
      'Las variables cuantitativas miden cantidades numéricas, ya sean discretas (número de comprimidos defectuosos, número de reacciones adversas por paciente) o continuas (concentración plasmática, pH, tiempo de desintegración). En escala de intervalo el cero es convencional (temperatura en °C, donde 20 °C no es “el doble de caliente” que 10 °C). En escala de razón existe un cero absoluto que indica ausencia de la magnitud (masa en mg, concentración en μg/mL, aclaramiento renal en mL/min), lo que permite comparar cocientes y razones.',
    ],
    [
      'Distribuciones de frecuencia, clases y lectura del histograma',
      'Una distribución de frecuencia resume un conjunto de n datos mediante la frecuencia absoluta fᵢ (conteo en la categoría o clase i), la frecuencia relativa hᵢ = fᵢ / n (proporción que suma 1, o 100 % expresada en porcentaje) y las frecuencias acumuladas Fᵢ y Hᵢ. Supuesto clave para datos continuos agrupados: los intervalos [aᵢ, bᵢ) deben ser mutuamente excluyentes y exhaustivos, sin huecos ni solapamientos.',
      'Al construir un histograma, el ancho de intervalo w = (máx − mín) / k determina cuánto detalle se muestra. Un ancho demasiado grande aplana rasgos relevantes como la bimodalidad (por ejemplo, dos máquinas mezcladoras trabajando a medias distintas). Un ancho demasiado pequeño fragmenta el gráfico en barras de altura 0 o 1 dominadas por el azar muestral. En la práctica exploratoria conviene probar varios anchos y reportar n junto con las unidades del eje horizontal.',
      'Además de la forma (simétrica, asimétrica positiva o negativa, unimodal o multimodal), el analista debe verificar si existen saltos bruscos, acumulación en un dígito por redondeo excesivo o valores fuera de rango físico. Esta inspección visual temprana evita propagar errores de digitación hacia cálculos posteriores.',
    ],
  ],
  table: {
    caption: 'Escalas de medición, operaciones válidas y ejemplos farmacéuticos',
    rows: [
      ['Escala', 'Operaciones y resumen adecuados', 'Ejemplo en farmacia'],
      ['Nominal', 'Conteo, proporción, moda; sin orden ni promedio', 'Forma farmacéutica (comprimido, cápsula, jarabe)'],
      ['Ordinal', 'Conteo, proporción, mediana, percentiles; orden sin distancias iguales', 'Adherencia autoreportada (baja, media, alta)'],
      ['Intervalo', 'Sumas, restas, media, DE; cero arbitrario (sin cocientes reales)', 'Temperatura de almacenamiento en °C'],
      ['Razón', 'Todas las anteriores más cocientes y CV; cero absoluto real', 'Dosis en mg, concentración en ng/mL, volumen en mL'],
    ],
  },
  examples: [
    [
      'Construir una tabla de frecuencias para defectos visuales en un muestreo piloto (ficticio)',
      [
        'En un ejercicio docente se inspeccionan n = 40 blísteres ficticios y se registra el tipo de observación: íntegros = 28, sello desplazado = 7, impresión borrosa = 3 y cavidad abollada = 2.',
        'Calculamos las frecuencias relativas hᵢ = fᵢ / 40: íntegros = 28/40 = 0,700 (70,0 %); sello desplazado = 7/40 = 0,175 (17,5 %); impresión borrosa = 3/40 = 0,075 (7,5 %); cavidad abollada = 2/40 = 0,050 (5,0 %).',
        'Verificamos el cierre: 28 + 7 + 3 + 2 = 40 y 70,0 % + 17,5 % + 7,5 % + 5,0 % = 100,0 %.',
        'Interpretación: la variable es cualitativa nominal. El 30,0 % (12/40) presentó alguna observación visual; entre los defectos, el sello desplazado concentra más de la mitad (7/12 = 58,3 %).',
      ],
    ],
    [
      'Media ponderada a partir de frecuencias por tamaño de sublote (ficticio)',
      [
        'Un laboratorio educativo consolida tres sublotes ficticios de un mismo principio activo: sublote A (n₁ = 20 envases, media 99,5 %), sublote B (n₂ = 30 envases, media 100,2 %) y sublote C (n₃ = 50 envases, media 99,8 %).',
        'Fórmula: x̄_p = (Σ nᵢ·x̄ᵢ) / (Σ nᵢ), donde nᵢ es el número de unidades en cada sublote y x̄ᵢ su media. Supuesto: todos los sublotes miden el mismo analito en idéntica escala y unidad (%).',
        'Numerador: 20(99,5) + 30(100,2) + 50(99,8) = 1.990,0 + 3.006,0 + 4.990,0 = 9.986,0. Denominador: 20 + 30 + 50 = 100.',
        'Resultado: x̄_p = 9.986,0 / 100 = 99,86 %. Si se hubiera promediado sin ponderar (99,5 + 100,2 + 99,8)/3 = 99,83 %, el sublote pequeño habría tenido el mismo peso indebido que el grande.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: dos máquinas encapsuladoras ocultas por un histograma muy ancho (datos ficticios)',
    context: 'Un equipo estudiantil analiza la masa de 60 cápsulas ficticias usando un único histograma con intervalos de 25 mg y concluye que el proceso parece “uniforme y centrado en 500 mg”. Al reducir el ancho de clase a 5 mg, aparecen claramente dos picos: uno alrededor de 485 mg y otro cerca de 515 mg.',
    analysis: 'La variable masa está en escala de razón (mg). El agrupamiento excesivo fusionó dos subpoblaciones provenientes de dos tolvas calibradas de forma distinta (sesgo sistemático entre líneas).',
    decision: 'Inspeccionar siempre al menos dos anchos de intervalo y estratificar el histograma por variable de proceso (máquina, turno o proveedor) antes de resumir con una sola media.',
  },
  commonErrors: [
    ['Promediar códigos numéricos asignados a categorías nominales u ordinales', 'Si codificas “farmacia A = 1, B = 2, C = 3”, calcular una media “1,8” carece de sentido físico o clínico. Revisa la escala antes de elegir el estadístico.'],
    ['Confundir temperatura en °C con escala de razón', 'Decir que 40 °C es “el doble de calor” que 20 °C ignora que el cero Celsius es arbitrario; solo Kelvin posee cero absoluto termodinámico.'],
    ['Sacar conclusiones sobre la forma usando un solo ancho de clase', 'Cambia el ancho del intervalo en el gráfico interactivo (2, 4, 5 y 10 mg) y comprueba cómo desaparecen o surgen picos aparentes.'],
  ],
  practice: [
    ['Con n = 20 mediciones ficticias agrupadas en 5 clases con frecuencias [3, 5, 7, 4, 1], calcula las frecuencias relativas (%) y acumuladas (%) y señala la clase modal.', 'Frecuencias relativas: 3/20 = 15 %, 5/20 = 25 %, 7/20 = 35 %, 4/20 = 20 % y 1/20 = 5 % (suma = 100 %). Frecuencias acumuladas: 15 %, 40 %, 75 %, 95 % y 100 %. La clase modal es la tercera (7 datos, 35 %).'],
    ['Clasifica en escala nominal, ordinal, intervalo o razón: (a) pH de una suspensión, (b) grupo ATC de un fármaco, (c) grado de náusea leve/moderada/intensa, (d) aclaramiento de creatinina en mL/min.', '(a) Intervalo (el cero de pH es convencional, representa [H⁺] = 1 mol/L, no ausencia de acidez ni de protones). (b) Nominal. (c) Ordinal. (d) Razón (cero absoluto real).'],
    ['Un estudio mide 120 pacientes de una clínica específica y reporta que el 62 % presenta buena adherencia. ¿Es 62 % un parámetro o un estadístico? ¿Qué condición se requiere para extrapolarlo a todo el país?', 'Es un estadístico muestral (p̂ = 0,62). Extrapolarlo a nivel nacional exige que la muestra sea probabilística y representativa de la población objetivo, además de reportar el margen de incertidumbre.'],
  ],
  unitSummary: 'Una descripción estadística válida empieza por distinguir población y muestra, respetar la escala de medición y elegir anchos de intervalo apropiados al construir frecuencias e histogramas.',
  takeaway: 'Antes de calcular promedios o pruebas p, confirma qué escala tienen tus datos y explora visualmente su distribución.',
  feedback: 'Dominar la estructura y calidad inicial de los datos evita errores graves en los modelos inferenciales posteriores.',
  sources: [SRC_OS_CH2, SRC_NIST_EDA, SRC_UCHILE],
};

const u1c2: Lesson = {
  statChart: 'boxplot_outliers',
  goal: 'Calcular e interpretar media, mediana, moda, varianza, desviación estándar, coeficiente de variación, cuartiles y regla de Tukey para detectar valores atípicos y evaluar calidad de datos.',
  opening: 'Una medida de tendencia central aislada es insuficiente: dos lotes pueden compartir exactamente una media de 100 %, pero uno concentrarse entre 99 % y 101 % mientras el otro oscila entre 88 % y 112 %. Describir bien exige combinar ubicación (centro), dispersión (variabilidad) y robustez frente a datos extremos o errores de registro.',
  sections: [
    [
      'Medidas de tendencia central y simetría',
      'La media aritmética x̄ = (Σ xᵢ) / n es el centro de gravedad de los datos y utiliza toda la información numérica, pero es muy sensible a valores extremos. La mediana (Me) es el valor central que deja al 50 % de los datos ordenados por debajo y al 50 % por encima; por ello es robusta frente a asimetría y atípicos. La moda es el valor o clase de mayor frecuencia y la única medida aplicable a datos nominales.',
      'En distribuciones aproximadamente simétricas y unimodales, media ≈ mediana ≈ moda. En distribuciones con asimetría positiva (cola derecha larga, típica de costos hospitalarios o tiempos de estancia), la media es arrastrada hacia valores mayores que la mediana.',
    ],
    [
      'Varianza, desviación estándar y coeficiente de variación',
      'La varianza muestral s² = Σ (xᵢ − x̄)² / (n − 1) divide por (n − 1) grados de libertad (corrección de Bessel) para ser un estimador insesgado de la varianza poblacional σ². La desviación estándar muestral s = √s² devuelve la dispersión a las mismas unidades originales de la variable (mg, %, min). Supuesto y precaución: s y x̄ describen bien distribuciones simétricas sin atípicos severos.',
      'El coeficiente de variación CV = (s / |x̄|) × 100 % es adimensional y permite comparar dispersión relativa entre variables con distintas unidades o escalas. Solo debe usarse en escalas de razón con media estrictamente positiva y alejada de cero; jamás en °C ni en diferencias que crucen cero.',
    ],
    [
      'Cuartiles, percentiles, diagrama de caja y calidad de datos',
      'Al ordenar los n datos de menor a mayor, Q1 (percentil 25), Q2 = Me (percentil 50) y Q3 (percentil 75) dividen el conjunto en cuatro partes iguales. El rango intercuartílico RIC = Q3 − Q1 mide la dispersión del 50 % central y es resistente a extremos. En un diagrama de caja (boxplot), la regla educativa de Tukey traza cercas en LF = Q1 − 1,5·RIC y UF = Q3 + 1,5·RIC: todo valor fuera de [LF, UF] se marca como candidato a valor atípico (outlier).',
      'Un valor atípico no se elimina automáticamente: primero debe investigarse su causa en el protocolo de calidad de datos. Puede ser un error de transcripción (coma desplazada, unidad incorrecta), un problema real del instrumento o un fenómeno biológico genuino relevante para seguridad del paciente. Lo ético y reproducible es documentar cualquier criterio de exclusión y reportar análisis de sensibilidad (con y sin el dato).',
    ],
  ],
  table: {
    caption: 'Pares recomendados de resumen según la forma de la distribución',
    rows: [
      ['Tipo de distribución', 'Centro + dispersión preferidos', 'Justificación técnica'],
      ['Simétrica sin atípicos', 'Media (x̄) + desviación estándar (s)', 'Aprovechan toda la información cuantitativa y conectan con modelos normales'],
      ['Asimétrica o con atípicos', 'Mediana (Me) + RIC (Q3 − Q1)', 'Resisten el arrastre de valores extremos y representan al paciente o lote típico'],
      ['Categórica nominal', 'Moda + frecuencias relativas (%)', 'No existen distancias numéricas ni orden entre categorías'],
    ],
  },
  examples: [
    [
      'Cálculo completo de media, varianza, desviación estándar y CV en disolución (ficticio)',
      [
        'Porcentaje disuelto a 30 min en n = 7 tabletas ficticias: [82, 84, 85, 86, 87, 88, 90] (%).',
        'Media: x̄ = (82 + 84 + 85 + 86 + 87 + 88 + 90) / 7 = 602 / 7 = 86,00 %. Mediana = 86,00 % (dato en posición 4).',
        'Desviaciones (xᵢ − 86): −4, −2, −1, 0, +1, +2, +4. Cuadrados: 16, 4, 1, 0, 1, 4, 16 → suma = 42.',
        'Varianza muestral: s² = 42 / (7 − 1) = 42 / 6 = 7,0000 (%)². Desviación estándar: s = √7 ≈ 2,6458 % (2,65 %).',
        'Coeficiente de variación: CV = (2,6458 / 86,00) × 100 % = 3,08 %. Interpretación: dispersión relativa baja en escala de razón; la coincidencia de media y mediana respalda simetría.',
      ],
    ],
    [
      'Cuartiles, cercas de Tukey y efecto de un atípico en valoración de potencia (ficticio)',
      [
        'Conjunto ordenado de n = 9 determinaciones ficticias (%): [96,0 ; 98,2 ; 98,6 ; 99,0 ; 99,4 ; 99,8 ; 100,2 ; 100,6 ; 106,5].',
        'Mediana (posición 5): Q2 = 99,4 %. Mitad inferior [96,0 ; 98,2 ; 98,6 ; 99,0] → Q1 = (98,2 + 98,6) / 2 = 98,4 %. Mitad superior [99,8 ; 100,2 ; 100,6 ; 106,5] → Q3 = (100,2 + 100,6) / 2 = 100,4 %.',
        'RIC = 100,4 − 98,4 = 2,0 %. Cercas de Tukey: LF = 98,4 − 1,5(2,0) = 95,4 %; UF = 100,4 + 1,5(2,0) = 103,4 %.',
        'Evaluación: 96,0 % está dentro de [95,4 ; 103,4] (no es atípico), mientras 106,5 % > 103,4 % sí es candidato a valor atípico.',
        'Comparación de robustez: la media muestral es 898,3 / 9 = 99,81 % (DE = 2,85 %), claramente desplazada sobre la mediana 99,40 % por el único valor de 106,5 %.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: control de calidad de datos ante un pico anómalo de potasio sérico (ficticio)',
    context: 'Una base docente de 150 determinaciones ficticias de potasio sérico (mmol/L) presenta media 4,3 y DE 0,9, pero un boxplot detecta un dato aislado de 12,4 mmol/L (inviable fisiológicamente). Al auditar la hoja de laboratorio se descubre un error de digitación: el valor real registrado en el analizador era 4,2 mmol/L (no 12,4).',
    analysis: 'La revisión de datos crudos permitió distinguir un error tipográfico de un evento clínico real. Borrar datos extremos sin verificación habría violado la trazabilidad; dejar el error habría inflado artificialmente la varianza y la media.',
    decision: 'Mantener el registro original archivado, documentar la corrección con fecha/motivo en la bitácora de auditoría y volver a calcular media, DE y gráficos exploratorios.',
  },
  commonErrors: [
    ['Dividir la varianza muestral por n en lugar de n − 1', 'Cuando trabajas con una muestra para estimar σ², dividir por n subestima sistemáticamente la variabilidad, especialmente con muestras pequeñas (n < 30).'],
    ['Eliminar valores atípicos automáticamente sin investigar su origen', 'Descartar datos incómodos sesga el estudio y oculta fallas de estabilidad, subgrupos sensibles o errores de proceso.'],
    ['Aplicar el coeficiente de variación a escalas de intervalo como °C', 'Si un refrigerador oscila en torno a 0 °C o 4 °C, CV produce valores absurdos o infinitos porque el cero Celsius no es absoluto.'],
  ],
  practice: [
    ['Con el conjunto ficticio [12, 14, 15, 16, 18] (mg), calcula media, varianza muestral y desviación estándar.', 'Media = 75/5 = 15,0 mg. Desviaciones: −3, −1, 0, +1, +3. Suma de cuadrados = 9 + 1 + 0 + 1 + 9 = 20. Varianza muestral s² = 20 / 4 = 5,0 mg². Desviación estándar s = √5 ≈ 2,24 mg.'],
    ['Usa el gráfico interactivo de caja: ¿qué ocurre con la mediana y con la media al cambiar el 11.º dato de 99,8 % a 112,0 %?', 'La mediana apenas se mueve (resiste extremos), mientras la media sube drásticamente y 112,0 % queda señalado fuera de la cerca superior de Tukey (Q3 + 1,5·RIC).'],
    ['Un ensayo reporta tiempos de estancia hospitalaria con mediana 4 días (RIC: 3–6) y media 7,8 días. ¿Qué forma tiene la distribución y cuál medida describe mejor al paciente típico?', 'Presenta asimetría positiva marcada (cola derecha de pacientes con estancias muy largas). La mediana (4 días) junto con el RIC (3–6) describe mucho mejor al paciente típico.'],
  ],
  unitSummary: 'Combinar medidas robustas (mediana, RIC) con medidas paramétricas (media, DE, CV) y revisar valores atípicos con trazabilidad garantiza diagnósticos descriptivos honestos antes de inferir.',
  takeaway: 'Si la media y la mediana se separan mucho, busca asimetría o valores atípicos antes de interpretar cualquier resumen.',
  feedback: 'Los gráficos de caja y las cercas de Tukey son herramientas rápidas para detectar problemas de calidad de datos.',
  sources: [SRC_OS_CH2, SRC_NIST_EDA],
};

const u2c1: Lesson = {
  goal: 'Aplicar probabilidad condicional, independencia y teorema de Bayes en escenarios de tamizaje y farmacovigilancia, y calcular esperanza y varianza de variables aleatorias discretas.',
  opening: 'En clínica y laboratorio casi nunca interpretamos eventos aislados: nos preguntamos cuál es la probabilidad de una reacción adversa dado un genotipo, o cuál es la probabilidad real de enfermedad dado un resultado positivo de tamizaje. Aquí el teorema de Bayes suele sorprender incluso a profesionales experimentados porque exige ponderar siempre la prevalencia base.',
  sections: [
    [
      'Probabilidad condicional, regla del producto e independencia',
      'La probabilidad condicional P(A | B) = P(A ∩ B) / P(B) (válida si P(B) > 0) actualiza el espacio muestral al restringirlo a la ocurrencia de B. Dos eventos A y B son estadísticamente independientes cuando saber que ocurrió B no altera la probabilidad de A: P(A | B) = P(A), equivalente a P(A ∩ B) = P(A)·P(B).',
      'Error clásico: confundir eventos mutuamente excluyentes (disjuntos, P(A ∩ B) = 0) con independientes. Si dos eventos no nulos son disjuntos, saber que ocurrió A vuelve imposible B (P(B | A) = 0 ≠ P(B)), por lo que son fuertemente dependientes.',
    ],
    [
      'Teorema de Bayes y falacia de la tasa base',
      'Cuando conocemos la sensibilidad P(+ | E), la especificidad P(− | ¬E) y la prevalencia previa P(E), el teorema de Bayes permite invertir el condicionamiento para calcular el valor predictivo positivo VPP = P(E | +):',
      'VPP = [P(E)·P(+ | E)] / [P(E)·P(+ | E) + P(¬E)·P(+ | ¬E)], donde P(+ | ¬E) = 1 − especificidad es la tasa de falsos positivos. Incluso pruebas muy sensibles y específicas arrojan muchos falsos positivos cuando la prevalencia P(E) es baja.',
    ],
    [
      'Variables aleatorias discretas, esperanza y varianza',
      'Una variable aleatoria X asigna un número real a cada resultado de un experimento aleatorio. Si X es discreta, su distribución de masa p(x) = P(X = x) satisface p(x) ≥ 0 y Σ p(x) = 1. La esperanza o valor esperado E(X) = Σ x·p(x) representa el promedio teórico a largo plazo. La varianza Var(X) = Σ (x − μ)²·p(x) y la desviación estándar DE(X) = √Var(X) cuantifican la dispersión esperada.',
      'Propiedades lineales útiles: E(aX + b) = a·E(X) + b y Var(aX + b) = a²·Var(X). Notemos que sumar una constante b desplaza la media pero no modifica la variabilidad, mientras que multiplicar por a escala la varianza por a².',
    ],
  ],
  table: {
    caption: 'Métricas clave en pruebas diagnósticas y su interpretación probabilística',
    rows: [
      ['Métrica', 'Expresión condicional', 'Significado práctico'],
      ['Sensibilidad', 'P(+ | enfermedad)', 'Capacidad de detectar correctamente a quienes sí tienen la condición'],
      ['Especificidad', 'P(− | sin enfermedad)', 'Capacidad de descartar correctamente a quienes no tienen la condición'],
      ['Valor predictivo positivo (VPP)', 'P(enfermedad | +)', 'Depende fuertemente de la prevalencia previa (teorema de Bayes)'],
    ],
  },
  examples: [
    [
      'Teorema de Bayes en un tamizaje ficticio de baja prevalencia',
      [
        'Supuesto educativo: una condición poco frecuente tiene prevalencia P(E) = 0,02 (2 %). Una prueba rápida ficticia posee sensibilidad P(+ | E) = 0,90 y especificidad P(− | ¬E) = 0,95 (falsos positivos = 0,05).',
        'Probabilidad total de positivo: P(+) = P(E)·P(+ | E) + P(¬E)·P(+ | ¬E) = 0,02(0,90) + 0,98(0,05) = 0,0180 + 0,0490 = 0,0670.',
        'Bayes: VPP = P(E | +) = 0,0180 / 0,0670 = 0,2687 (26,87 %).',
        'Interpretación: de cada 100 resultados positivos, solo ~27 corresponden a casos verdaderos y ~73 son falsos positivos. Por eso un tamizaje positivo en baja prevalencia exige confirmación.',
      ],
    ],
    [
      'Esperanza y varianza del número de eventos adversos leves por cohorte (ficticio)',
      [
        'Distribución discreta ficticia de X = número de eventos adversos leves reportados por paciente en 1 mes: P(0)=0,60; P(1)=0,25; P(2)=0,10; P(3)=0,05. Suma = 1,00.',
        'Esperanza: E(X) = 0(0,60) + 1(0,25) + 2(0,10) + 3(0,05) = 0 + 0,25 + 0,20 + 0,15 = 0,60 eventos/paciente.',
        'Varianza: Var(X) = (0−0,6)²(0,60) + (1−0,6)²(0,25) + (2−0,6)²(0,10) + (3−0,6)²(0,05) = 0,216 + 0,040 + 0,196 + 0,288 = 0,7400.',
        'Desviación estándar: DE(X) = √0,7400 = 0,8602 (≈ 0,86 eventos). Interpretación: aunque el promedio esperado sea 0,60 eventos, la dispersión relativa alrededor de él es alta.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: interpretación de un test de sensibilidad en una población hospitalaria (ficticio)',
    context: 'Un servicio docente compara dos escenarios para una misma prueba ficticia (sensibilidad 90 %, especificidad 95 %): tamizaje masivo comunitario (prevalencia 2 %) frente a confirmación en clínica especializada (prevalencia 20 %).',
    analysis: 'La sensibilidad y especificidad son propiedades intrínsecas del ensayo (no cambian con la prevalencia), pero el VPP se multiplica al pasar de 2 % (VPP ≈ 26,9 %) a 20 % (VPP ≈ 81,8 %).',
    decision: 'Reportar siempre la prevalencia del contexto junto con sensibilidad y especificidad, y evitar diagnosticar o iniciar tratamientos de alto riesgo basándose únicamente en un tamizaje en baja prevalencia.',
  },
  commonErrors: [
    ['Igualar sensibilidad P(+ | E) con VPP P(E | +)', 'Invertir una probabilidad condicional sin considerar la prevalencia genera la falacia del fiscal o de la tasa base.'],
    ['Confundir eventos mutuamente excluyentes con independientes', 'Si A y B no pueden ocurrir juntos y ambos tienen probabilidad > 0, saber que ocurrió A cambia P(B) a cero: son dependientes.'],
    ['Usar E(X) como si siempre fuera un valor observable posible', 'La esperanza puede ser 0,60 eventos aunque X solo tome enteros (0, 1, 2, 3), porque representa un promedio a largo plazo.'],
  ],
  practice: [
    ['Con prevalencia 10 %, sensibilidad 92 % y especificidad 90 % (datos ficticios), calcula el VPP mediante el teorema de Bayes.', 'P(+) = 0,10(0,92) + 0,90(0,10) = 0,092 + 0,090 = 0,182. VPP = 0,092 / 0,182 = 0,5055 (50,55 %).'],
    ['Si una variable discreta Y representa el costo diario en miles de pesos con E(Y) = 12 y DE(Y) = 3, calcula E(2Y + 5) y DE(2Y + 5).', 'E(2Y + 5) = 2(12) + 5 = 29 mil pesos. Var(2Y + 5) = 2²·Var(Y) = 4·9 = 36, por lo que DE(2Y + 5) = 6 mil pesos (el +5 no agrega variabilidad).'],
    ['En un ensayo, P(dolor de cabeza) = 0,15 y P(náusea) = 0,10. ¿Es correcto afirmar que P(ambos) = 0,015 sin más información?', 'No. Multiplicar probabilidades solo es válido si ambos eventos son independientes; si comparten predisposición o dosis, P(ambos) diferirá del producto.'],
  ],
  unitSummary: 'La probabilidad condicional y Bayes permiten actualizar creencias ante evidencia nueva respetando la prevalencia, mientras E(X) y Var(X) sintetizan el comportamiento esperado de variables aleatorias.',
  takeaway: 'Pregunta siempre en qué dirección está condicionada la probabilidad antes de interpretar un resultado positivo.',
  feedback: 'Dominar Bayes prepara el terreno para comprender por qué existen falsos positivos tanto en diagnóstico como en pruebas de hipótesis.',
  sources: [SRC_OS_CH3, SRC_OS_PREF],
};

const u2c2: Lesson = {
  statChart: 'normal_area',
  goal: 'Modelar conteos mediante distribuciones binomial y de Poisson, y calcular probabilidades y percentiles en distribuciones normales mediante estandarización z.',
  opening: 'Cuando un proceso aleatorio cumple ciertos supuestos estructurales, no hace falta estimar cada probabilidad desde cero: usamos modelos teóricos. En farmacia, la binomial modela éxitos o fallas en n ensayos fijos; Poisson modela eventos raros en tiempo o volumen; y la normal describe errores aleatorios de medición y variables biológicas aproximadamente simétricas.',
  sections: [
    [
      'Distribución binomial B(n, p)',
      'Modela el número de éxitos X en n ensayos independientes con probabilidad constante p de éxito en cada uno (variable dicotómica: cumple/no cumple, responde/no responde). Su función de probabilidad es P(X = k) = C(n, k)·pᵏ·(1 − p)ⁿ⁻ᵏ para k = 0, 1, …, n, donde C(n, k) = n! / [k!(n − k)!]. Sus momentos son E(X) = n·p y Var(X) = n·p·(1 − p).',
      'Supuesto crítico: independencia y p constante. Si los comprimidos evaluados provienen de dos lotes con distinta tasa de defectos, el modelo binomial único deja de cumplirse.',
    ],
    [
      'Distribución de Poisson Pois(λ)',
      'Modela el número de eventos discretos ocurridos en un intervalo fijo de tiempo, área o volumen (por ejemplo, errores de dispensación por turno o partículas detectadas por mL), cuando los eventos ocurren de manera independiente y a tasa promedio constante λ > 0. Su fórmula es P(X = k) = (λᵏ·e⁻λ) / k!, con una propiedad distintiva: E(X) = Var(X) = λ.',
      'Si en datos reales la varianza muestral es mucho mayor que la media (sobredispersión), el modelo Poisson simple subestimará la frecuencia de valores extremos.',
    ],
    [
      'Distribución normal N(μ, σ²) y estandarización z',
      'La distribución normal es continua, simétrica y unimodal, definida por su media μ (ubicación) y su desviación estándar σ (escala). La probabilidad entre dos valores a y b corresponde al área bajo la curva de densidad (una probabilidad puntual P(X = c) en una variable continua es exactamente 0).',
      'Para usar una única tabla o algoritmo universal, estandarizamos mediante z = (x − μ) / σ, que transforma X ~ N(μ, σ²) en Z ~ N(0, 1). Así, z mide a cuántas desviaciones estándar se encuentra x de la media. Referencias útiles: ~68,3 % cae en μ ± 1σ, ~95,4 % en μ ± 2σ (y exactamente 95,0 % en μ ± 1,96σ) y ~99,7 % en μ ± 3σ.',
    ],
  ],
  table: {
    caption: 'Comparación rápida entre binomial, Poisson y normal',
    rows: [
      ['Modelo', 'Tipo y soporte', 'Media y varianza / uso farmacéutico típico'],
      ['Binomial B(n, p)', 'Discreta: 0, 1, …, n', 'μ = np, σ² = np(1−p) · Proporción de unidades defectuosas o respuesta clínica'],
      ['Poisson Pois(λ)', 'Discreta: 0, 1, 2, …', 'μ = λ, σ² = λ · Conteo de eventos raros por turno, mes o volumen'],
      ['Normal N(μ, σ²)', 'Continua: (−∞, +∞)', 'μ y σ independientes · Errores de pesada, masas, bioequivalencia (en escala log)'],
    ],
  },
  examples: [
    [
      'Probabilidad binomial en un muestreo piloto de adherencia (ficticio)',
      [
        'Supuesto educativo: en una población ficticia la probabilidad de respuesta favorable es p = 0,20 y se seleccionan n = 10 pacientes independientes. X ~ B(10; 0,20).',
        'Probabilidad exacta de observar exactamente 2 respuestas: P(X = 2) = C(10, 2)·(0,20)²·(0,80)⁸ = 45 × 0,04 × 0,167772 = 0,3020 (30,20 %).',
        'Probabilidad acumulada P(X ≤ 1) = P(X = 0) + P(X = 1) = (0,80)¹⁰ + 10(0,20)(0,80)⁹ = 0,10737 + 0,26844 = 0,3758 (37,58 %).',
        'Esperanza y dispersión: E(X) = 10(0,20) = 2,0 pacientes; DE(X) = √(10 × 0,20 × 0,80) = √1,60 = 1,2649 pacientes.',
      ],
    ],
    [
      'Estandarización normal en masa de comprimidos (ficticio)',
      [
        'Supuesto educativo: la masa X de comprimidos ficticios sigue N(μ = 500 mg, σ = 4 mg). Se desea conocer P(X > 506 mg) y P(492 ≤ X ≤ 508).',
        'Para 506 mg: z = (506 − 500) / 4 = +1,50. Usando el gráfico interactivo (cola acumulada Z ≤ 1,50): P(Z ≤ 1,50) = 0,9332.',
        'Por complemento: P(X > 506) = 1 − 0,9332 = 0,0668 (6,68 %).',
        'Para el intervalo [492 ; 508]: z₁ = (492 − 500)/4 = −2,00 y z₂ = (508 − 500)/4 = +2,00. Así P(−2 ≤ Z ≤ 2) = 0,9545 (95,45 %).',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: límites de control de llenado frente a especificación (datos ficticios)',
    context: 'Una línea ficticia de cápsulas de 500 mg tiene media ajustada a 500 mg y desviación estándar de 4 mg bajo comportamiento aproximadamente normal. Un estudiante afirma que basta con mantener μ = 500 mg para garantizar que casi ninguna cápsula supere los 506 mg.',
    analysis: 'Como acabamos de calcular, con σ = 4 mg el 6,68 % de las cápsulas superaría 506 mg (y otro 6,68 % quedaría bajo 494 mg: 13,36 % fuera de ese rango). La centración por sí sola no controla la variabilidad.',
    decision: 'Reducir σ o ampliar el margen de seguridad de proceso (índice de capacidad Cp/Cpk) antes de liberar un lote con tolerancias estrechas.',
  },
  commonErrors: [
    ['Usar probabilidad puntual P(X = 500) en una variable normal continua', 'En modelos continuos la probabilidad de un punto exacto es cero; siempre calcula áreas sobre intervalos [a, b] o colas.'],
    ['Aplicar Poisson sin comprobar si la varianza se parece a la media', 'Si los conteos muestran ráfagas o agrupamiento, la varianza supera ampliamente a la media (sobredispersión) y Poisson falla.'],
    ['Olvidar el complemento 1 − P(Z ≤ z) al buscar una cola derecha', 'El valor tabular de P(Z ≤ +1,50) = 0,9332 corresponde al área izquierda, no a P(Z > 1,50) = 0,0668.'],
  ],
  practice: [
    ['Una farmacia hospitalaria ficticia registra en promedio λ = 3 interconsultas urgentes por turno siguiendo Pois(3). Calcula P(X = 0), P(X ≥ 1) y P(X = 2).', 'P(X = 0) = e⁻³ ≈ 0,0498 (4,98 %). P(X ≥ 1) = 1 − 0,0498 = 0,9502 (95,02 %). P(X = 2) = (3²·e⁻³) / 2! = 9(0,049787)/2 ≈ 0,2240 (22,40 %).'],
    ['Un proceso Poisson tiene tasa λ = 2 eventos/semana (ficticio). Calcula P(X ≥ 2) usando el complemento.', 'P(X = 0) = e⁻² ≈ 0,1353; P(X = 1) = 2e⁻² ≈ 0,2707. Entonces P(X ≥ 2) = 1 − (0,1353 + 0,2707) = 0,5940 (59,40 %).'],
    ['En el gráfico interactivo de la normal estándar, compara el área central para z = 1,645, z = 1,96 y z = 2,576.', 'z = 1,645 encierra ~90,00 % central; z = 1,96 encierra ~95,00 % central; z = 2,576 encierra ~99,00 % central (son los valores críticos habituales de intervalos de confianza).'],
  ],
  unitSummary: 'Binomial y Poisson describen conteos discretos bajo supuestos de independencia y tasa estable; la normal y la estandarización z permiten calcular áreas universales de probabilidad continua.',
  takeaway: 'Antes de aplicar binomial, Poisson o normal, verifica sus supuestos de independencia, soporte y forma.',
  feedback: 'La puntuación z conecta directamente la probabilidad con el error estándar y los intervalos de confianza.',
  sources: [SRC_OS_CH6, SRC_NIST],
};

const u3c1: Lesson = {
  goal: 'Diferenciar diseños de muestreo y sesgos, explicar la distribución muestral y el teorema central del límite (TCL), y calcular el error estándar de la media.',
  opening: 'No todas las muestras grandes son buenas: un millón de encuestas voluntarias en redes sociales puede estar más sesgado que una muestra aleatoria bien diseñada de 400 personas. La inferencia estadística requiere tanto un muestreo libre de sesgo sistemático como comprender cómo fluctúan los estadísticos de una muestra a otra.',
  sections: [
    [
      'Diseños de muestreo y principales sesgos',
      'En el muestreo aleatorio simple (MAS), cada unidad de la población tiene igual probabilidad de ser elegida. El muestreo estratificado divide la población en subgrupos homogéneos (estratos como sexo, edad o nivel de atención) y muestrea aleatoriamente dentro de cada uno para asegurar representación proporcional. El muestreo por conglomerados selecciona grupos completos (hospitales o cursos) y suele resultar logísticamente viable, aunque incrementa la varianza si las unidades dentro del grupo se parecen entre sí.',
      'El sesgo de selección ocurre cuando el método de reclutamiento excluye sistemáticamente a ciertos perfiles (por ejemplo, encuestar solo a quienes acuden en horario matinal). El sesgo de no respuesta surge cuando quienes omiten responder difieren en salud o adherencia de quienes sí responden. Ningún tamaño muestral ni ajuste p corrige mágicamente un sesgo de diseño.',
    ],
    [
      'Distribución muestral y teorema central del límite (TCL)',
      'Si extraemos repetidamente muestras aleatorias de tamaño n de una población con media μ y desviación estándar σ, cada muestra produce una media x̄ diferente. La distribución teórica de todas esas posibles medias muestrales se llama distribución muestral de x̄.',
      'El teorema central del límite (TCL) establece que, para muestras aleatorias independientes de tamaño suficientemente grande (como guía didáctica, n ≥ 30 cuando la población no presenta asimetría extrema o colas muy pesadas), la distribución muestral de x̄ se aproxima a una normal N(μ, σ² / n), incluso si la variable individual original no es normal.',
    ],
    [
      'Error estándar (EE) frente a desviación estándar (DE)',
      'La desviación estándar (s o σ) mide cuánto varían los datos individuales entre sí. El error estándar de la media, EE = σ / √n (estimado como s / √n cuando σ es desconocida), mide con qué precisión la media muestral x̄ estima a la media poblacional μ.',
      'Nótese la ley de la raíz cuadrada: para reducir el error estándar a la mitad no basta duplicar n, se necesita cuadruplicarlo (√4 = 2). Confundir DE con EE en gráficos o artículos es frecuente y hace parecer los datos mucho menos variables de lo que realmente son.',
    ],
  ],
  table: {
    caption: 'Comparación de diseños de muestreo probabilístico y riesgos de sesgo',
    rows: [
      ['Diseño', 'Mecanismo de selección', 'Ventaja / precaución principal'],
      ['Aleatorio simple (MAS)', 'Igual probabilidad para cada individuo del marco', 'Base teórica más limpia / requiere listado completo'],
      ['Estratificado', 'MAS dentro de cada estrato (ej. rango etario)', 'Asegura precisión en subgrupos / exige conocer tamaños de estrato'],
      ['Por conglomerados', 'Selección aleatoria de grupos enteros (ej. clínicas)', 'Reduce costos de terreno / menor precisión que MAS de igual n'],
    ],
  },
  examples: [
    [
      'Asignación proporcional en un muestreo estratificado ficticio',
      [
        'Un programa ficticio atiende 1.000 pacientes: 600 adultos mayores, 300 adultos y 100 jóvenes. Se desea una muestra estratificada proporcional de n = 100.',
        'Fracción de muestreo f = n / N = 100 / 1.000 = 0,10 (10 %).',
        'Por estrato: 600 × 0,10 = 60 adultos mayores; 300 × 0,10 = 30 adultos; 100 × 0,10 = 10 jóvenes.',
        'Verificación: 60 + 30 + 10 = 100 pacientes. Dentro de cada estrato se realiza un sorteo aleatorio independiente para evitar sesgo de conveniencia.',
      ],
    ],
    [
      'Aplicación del teorema central del límite (TCL) en medias muestrales (ficticio)',
      [
        'Supuesto educativo: el tiempo de atención farmacéutica en una población ficticia tiene media μ = 100 s y desviación estándar σ = 12 s (distribución ligeramente asimétrica). Se extrae una muestra aleatoria de n = 36 atenciones.',
        'Por TCL (n = 36 ≥ 30), x̄ ≈ N(100, EE²). Calculamos el error estándar: EE = σ / √n = 12 / √36 = 12 / 6 = 2,0 s.',
        'Pregunta: ¿cuál es P(x̄ ≥ 103 s)? Estandarizamos: z = (103 − 100) / 2,0 = +1,50.',
        'P(Z ≥ 1,50) = 1 − P(Z ≤ 1,50) = 1 − 0,9332 = 0,0668 (6,68 %). Observar una media muestral ≥ 103 s ocurre ~1 de cada 15 muestras por puro azar.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: encuesta voluntaria en farmacia vs. representatividad (ficticio)',
    context: 'Una encuesta digital opcional sobre efectos adversos de un suplemento ficticio reúne n = 1.200 respuestas y reporta 48 % de molestias digestivas. Sin embargo, el enlace se difundió únicamente en un foro de personas que buscaban alternativas tras presentar síntomas.',
    analysis: 'Se produjo un sesgo de autoselección severo. El tamaño muestral alto reduce el error estándar (alta precisión), pero no reduce el sesgo sistemático (baja exactitud).',
    decision: 'No inferir prevalencia poblacional desde encuestas de conveniencia ni confiar solo en el valor de n; exigir descripción explícita del marco muestral y tasa de respuesta.',
  },
  commonErrors: [
    ['Reportar error estándar (EE) para describir la dispersión de los pacientes', 'EE se encoge hacia cero al aumentar n aunque la variabilidad biológica entre pacientes siga siendo enorme. Para describir individuos usa DE o RIC.'],
    ['Creer que el TCL convierte los datos individuales en normales', 'El TCL aplica a la distribución de la media muestral x̄ (y otros estadísticos suma/proporción), no a las observaciones crudas individuales.'],
    ['Suponer que duplicar n reduce el error estándar a la mitad', 'Como EE = σ / √n, duplicar n solo divide el error por √2 ≈ 1,41; para dividirlo por 2 se requiere cuadruplicar n.'],
  ],
  practice: [
    ['Una variable ficticia tiene σ = 16 unidades. Calcula el error estándar para n = 16 y para n = 64, y explica el cambio.', 'Para n = 16: EE = 16 / √16 = 4,0. Para n = 64: EE = 16 / √64 = 2,0. Cuadruplicar el tamaño muestral redujo el error estándar exactamente a la mitad.'],
    ['Un estudio reporta media = 120 mg/dL, EE = 2 mg/dL con n = 100. ¿Cuál es la desviación estándar muestral aproximada?', 'Dado que EE = s / √n, despejamos s = EE × √n = 2 × √100 = 20 mg/dL. La dispersión individual entre sujetos es diez veces mayor que el error de la media.'],
    ['¿Qué sesgo predomina si un estudio de adherencia excluye a pacientes que dejaron de retirar su receta el segundo mes?', 'Sesgo de selección / supervivencia (o pérdida diferencial de seguimiento): los pacientes restantes tienden a ser más adherentes, sobreestimando artificialmente el resultado.'],
  ],
  unitSummary: 'La calidad inferencial depende primero del muestreo probabilístico sin sesgos; el TCL explica la normalidad aproximada de x̄ y el error estándar σ/√n cuantifica su precisión.',
  takeaway: 'Distingue siempre entre precisión (EE pequeño por n grande) y validez (ausencia de sesgo en el muestreo).',
  feedback: 'Conocer el error estándar permite construir intervalos de confianza y pruebas de hipótesis correctamente interpretados.',
  sources: [SRC_OS_PREF, SRC_NIST],
};

const u3c2: Lesson = {
  statChart: 'ci_sample_size',
  goal: 'Construir e interpretar intervalos de confianza, formular pruebas de hipótesis, entender valor p, nivel α, errores tipo I y II, y distinguir significación estadística de relevancia clínica.',
  opening: 'Al contrastar un tratamiento nuevo contra un estándar o placebo enfrentamos una pregunta inevitable: ¿la diferencia observada refleja un efecto real o simple fluctuación del muestreo? Los intervalos de confianza y las pruebas de hipótesis formalizan esa respuesta, siempre que sepamos leer sus límites y no convirtamos “p < 0,05” en un sello mecánico de verdad.',
  sections: [
    [
      'Intervalos de confianza (IC) y su interpretación correcta',
      'Un intervalo de confianza para la media con σ conocida tiene la forma x̄ ± z*·(σ / √n), donde z* = 1,96 para 95 % y 2,576 para 99 %. Cuando σ es desconocida (el caso habitual en la práctica), se reemplaza σ por s y z* por el valor crítico t* de la distribución t de Student con gl = n − 1 grados de libertad.',
      'Interpretación frecuentista correcta: “Si repitiéramos el estudio infinitas veces con el mismo diseño, aproximadamente el 95 % de los intervalos calculados contendría al verdadero parámetro μ”. Interpretación incorrecta: afirmar que “el parámetro μ varía con 95 % de probabilidad dentro de este intervalo particular”. Mayor nivel de confianza (99 % vs 95 %) produce intervalos más anchos; mayor n los estrecha.',
    ],
    [
      'Pruebas de hipótesis, valor p y errores tipo I y II',
      'Definimos una hipótesis nula H₀ (ausencia de efecto o diferencia, ej. μ = μ₀) y una hipótesis alternativa H₁ (ej. μ ≠ μ₀ bilateral o unilateral fijada antes de ver los datos). El nivel de significación α (habitualmente 0,05) es la máxima probabilidad aceptada de cometer un error tipo I: rechazar H₀ siendo verdadera (falso positivo). El error tipo II (probabilidad β) consiste en no rechazar H₀ cuando es falsa (falso negativo); la potencia estadística es 1 − β.',
      'El valor p es la probabilidad de obtener un estadístico tan extremo o más extremo que el observado, suponiendo que H₀ y todos los supuestos del modelo son verdaderos. No es la probabilidad de que H₀ sea cierta ni mide el tamaño o la importancia clínica del efecto.',
    ],
    [
      'Significación estadística, magnitud del efecto y relevancia clínica',
      'Con muestras muy grandes, incluso diferencias minúsculas e intrascendentes (por ejemplo, bajar la presión sistólica 0,5 mmHg) pueden arrojar p < 0,001 porque el error estándar tiende a cero. Inversamente, con muestras muy pequeñas, un efecto clínicamente valioso puede resultar “no significativo” (p > 0,05) por baja potencia.',
      'Por ello una lectura crítica madura reporta siempre tres piezas: estimación puntual de la magnitud del efecto (diferencia de medias, d de Cohen, ARR/NNT), su intervalo de confianza del 95 % y una evaluación de relevancia clínica frente al umbral mínimo importante para el paciente.',
    ],
  ],
  table: {
    caption: 'Matriz de decisiones y errores en una prueba de hipótesis',
    rows: [
      ['Decisión del analista', 'H₀ verdadera (sin efecto real)', 'H₀ falsa (existe efecto real)'],
      ['No rechazar H₀', 'Decisión correcta (1 − α)', 'Error tipo II / falso negativo (β)'],
      ['Rechazar H₀', 'Error tipo I / falso positivo (α)', 'Decisión correcta / potencia (1 − β)'],
    ],
  },
  examples: [
    [
      'Intervalo de confianza del 95 % para la media (σ conocida, ficticio)',
      [
        'Supuesto educativo: en n = 25 adultos ficticios se mide presión arterial sistólica media x̄ = 128,0 mmHg, con σ conocida = 15,0 mmHg.',
        'Error estándar: EE = σ / √n = 15,0 / √25 = 3,0 mmHg.',
        'Margen de error al 95 % (z* = 1,96): ME = 1,96 × 3,0 = 5,88 mmHg.',
        'IC 95 % = [128,0 − 5,88 ; 128,0 + 5,88] = [122,12 ; 133,88] mmHg. Interpretación: los datos son compatibles con medias poblacionales entre ~122,1 y 133,9 mmHg bajo el modelo normal.',
      ],
    ],
    [
      'Prueba z bilateral de masa media de lote frente a 500 mg (ficticio)',
      [
        'H₀: μ = 500 mg frente a H₁: μ ≠ 500 mg (α = 0,05). Muestra ficticia de n = 64 comprimidos con x̄ = 497,6 mg y σ histórica = 8,0 mg.',
        'Error estándar: EE = 8,0 / √64 = 1,0 mg. Estadístico z = (497,6 − 500) / 1,0 = −2,40.',
        'Valor p bilateral: 2 × P(Z ≤ −2,40) = 2 × 0,0082 = 0,0164.',
        'Decisión estadística: como p = 0,0164 < 0,05, se rechaza H₀. Lectura práctica: la diferencia estimada es −2,4 mg (−0,48 % de 500 mg). Aunque estadísticamente significativa, su relevancia tecnológica dependerá de la tolerancia farmacopeica del producto.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: un p < 0,01 con impacto clínico mínimo (datos ficticios)',
    context: 'Un ensayo ficticio masivo (n = 10.000 pacientes) evalúa un fármaco y reporta una reducción de presión arterial sistólica media de −0,8 mmHg (IC 95 %: −1,3 a −0,3 mmHg; p = 0,002) con un costo elevado y efectos adversos frecuentes.',
    analysis: 'Como muestra el gráfico interactivo al aumentar n, un error estándar muy pequeño hace que intervalos estrechos excluyan el cero fácilmente. El resultado es estadísticamente significativo pero la magnitud (−0,8 mmHg) es clínicamente irrelevante para la mayoría de los pacientes.',
    decision: 'Evaluar siempre la magnitud del efecto y ambos extremos del IC 95 % en relación con el beneficio clínico mínimo relevante, no solo si p < 0,05.',
  },
  commonErrors: [
    ['Interpretar p = 0,02 como “hay 2 % de probabilidad de que H₀ sea cierta”', 'El valor p asume desde el inicio que H₀ es cierta; no cuantifica la probabilidad posterior de H₀ ni de H₁.'],
    ['Confundir “p > 0,05” con “se demostró que no hay efecto”', 'No rechazar H₀ puede deberse simplemente a una muestra pequeña (baja potencia, error tipo II). Revisa el ancho del IC 95 %.'],
    ['Tratar la significación estadística como sinónimo de importancia clínica', 'Un resultado puede ser estadísticamente real pero demasiado pequeño en magnitud para justificar un cambio terapéutico.'],
  ],
  practice: [
    ['Con n = 100, σ = 20 y x̄ = 74 (datos ficticios), calcula el IC 95 % con z* = 1,96.', 'EE = 20 / √100 = 2,0. ME = 1,96 × 2,0 = 3,92. IC 95 % = [74 − 3,92 ; 74 + 3,92] = [70,08 ; 77,92].'],
    ['Usa el gráfico interactivo de IC (x̄ = −6,0 mmHg, σ = 12, confianza 95 %). ¿Con qué tamaño muestral de los botones (16, 25, 36, 64, 144) el IC deja de incluir el 0?', 'Con n = 16: EE = 3,0, ME = 5,88 → [−11,88 ; −0,12], ya excluye 0; compáralo con σ = 16 y n = 16 (EE = 4,0, ME = 7,84 → [−13,84 ; +1,84], que sí incluye 0).'],
    ['Un estudio no encuentra diferencia significativa entre dos analgésicos (p = 0,18), pero su IC 95 % para la diferencia de dolor va de −2,5 a +0,5 puntos en escala 0–10. ¿Qué concluyes?', 'El estudio no es concluyente: tanto la ausencia de efecto (0) como una ventaja clínicamente relevante de hasta −2,5 puntos siguen siendo compatibles con los datos (probable baja potencia).'],
  ],
  unitSummary: 'Los intervalos de confianza informan magnitud e incertidumbre simultáneamente; el valor p mide compatibilidad con H₀, pero nunca reemplaza el juicio sobre relevancia clínica y potencia.',
  takeaway: 'Reporta siempre efecto estimado, intervalo de confianza y significación clínica junto con el valor p.',
  feedback: 'Distinguir error tipo I, tipo II y magnitud del efecto es esencial para evaluar literatura biomédica con criterio.',
  sources: [SRC_OS_CH8, SRC_NIST],
};

const u4c1: Lesson = {
  statChart: 'regression_scatter',
  goal: 'Calcular e interpretar correlación de Pearson y Spearman, ajustar una regresión lineal simple por mínimos cuadrados, evaluar residuos y evitar confundir asociación con causalidad.',
  opening: 'En análisis instrumental y farmacia clínica frecuentemente estudiamos si dos variables numéricas cambian juntas: concentración vs. señal cromatográfica, dosis vs. respuesta, o adherencia vs. hemoglobina glicosilada. Medir esa relación exige empezar con un diagrama de dispersión, distinguir asociación lineal de monótona y comprobar los supuestos sobre los residuos.',
  sections: [
    [
      'Correlación de Pearson (r) y de Spearman (ρ)',
      'El coeficiente de Pearson r = S_xy / √(S_xx·S_yy) oscila entre −1 y +1 y cuantifica la fuerza y dirección de una asociación exclusivamente lineal entre dos variables continuas. Es sensible a valores atípicos y puede ser cercano a cero incluso ante una relación curva fuerte (por ejemplo, una parábola perfecta).',
      'El coeficiente de Spearman (ρ) calcula la correlación sobre los rangos ordenados de ambas variables (fórmula sin empates: ρ = 1 − [6·Σ dᵢ²] / [n(n² − 1)]). Evalúa cualquier relación monótona (creciente o decreciente, aunque no sea recta) y es mucho más robusto frente a atípicos y datos ordinales.',
    ],
    [
      'Regresión lineal simple, R² y análisis de residuos',
      'El modelo de mínimos cuadrados ajusta la recta ŷ = b₀ + b₁·x minimizando la suma de cuadrados de los residuos eᵢ = yᵢ − ŷᵢ. La pendiente b₁ = S_xy / S_xx indica el cambio medio esperado en Y por cada unidad adicional en X; el intercepto b₀ = ȳ − b₁·x̄ es el valor predicho en x = 0 (solo interpretable si x = 0 está dentro del rango estudiado). El coeficiente de determinación R² = r² expresa qué proporción de la variabilidad total de Y explica el modelo lineal.',
      'Los supuestos clave (LINE) son: linealidad, independencia de los errores, normalidad aproximada de residuos y homocedasticidad (varianza constante de los residuos a lo largo de x). Un gráfico de residuos frente a ŷ con forma de curva o embudo alerta que el modelo lineal es inadecuado aunque R² sea alto.',
    ],
    [
      'Asociación frente a causalidad y límites de extrapolación',
      'Dos variables pueden correlacionarse intensamente por confusión (una tercera variable causa ambas), causalidad inversa o simple coincidencia. Afirmar causalidad requiere diseño adecuado (por ejemplo, ensayo aleatorizado o control riguroso de confusores), temporalidad y plausibilidad biológica. Tampoco es válido extrapolar predicciones ŷ fuera del intervalo de valores x medidos.',
    ],
  ],
  table: {
    caption: 'Pearson vs. Spearman vs. regresión lineal simple',
    rows: [
      ['Técnica', 'Qué evalúa', 'Limitación principal'],
      ['Pearson (r)', 'Asociación lineal y simétrica entre X e Y continuas', 'Sensible a outliers y ciego a relaciones curvas'],
      ['Spearman (ρ)', 'Asociación monótona por rangos (ordinales o continuas)', 'No genera ecuación predictiva en unidades originales'],
      ['Regresión lineal', 'Predicción de Y dado X mediante ŷ = b₀ + b₁·x', 'Requiere residuos LINE y prohíbe extrapolar fuera del rango'],
    ],
  },
  examples: [
    [
      'Regresión lineal simple y r en calibración analítica (ficticio)',
      [
        'Cinco puntos ficticios (concentración x en μg/mL, señal y en unidades): (1; 2,1), (2; 4,0), (3; 5,9), (4; 8,2), (5; 9,8).',
        'Medias: x̄ = 3,0 y ȳ = 30,0 / 5 = 6,0. Sumas centradas: S_xx = (−2)²+(−1)²+0²+1²+2² = 10,0; S_yy = (−3,9)²+(−2,0)²+(−0,1)²+(2,2)²+(3,8)² = 38,50; S_xy = (−2)(−3,9)+(−1)(−2,0)+0+(1)(2,2)+(2)(3,8) = 19,60.',
        'Pendiente e intercepto: b₁ = 19,60 / 10,0 = 1,960; b₀ = 6,0 − 1,960(3,0) = 0,120 → ŷ = 0,120 + 1,960·x.',
        'Correlación y ajuste: r = 19,60 / √(10,0 × 38,50) = 0,9989; R² = r² = 0,9978 (99,78 % de varianza explicada). Predicción interpolada en x = 3,5 μg/mL: ŷ = 0,120 + 1,960(3,5) = 6,980.',
      ],
    ],
    [
      'Correlación de Spearman sin empates (ficticio)',
      [
        'En n = 6 pacientes ficticios se ordenan dos variables (rango X: 1, 2, 3, 4, 5, 6; rango Y: 1, 3, 2, 4, 6, 5).',
        'Diferencias dᵢ = R(X) − R(Y): 0, −1, +1, 0, −1, +1. Cuadrados dᵢ²: 0, 1, 1, 0, 1, 1 → Σ dᵢ² = 4.',
        'Fórmula: ρ = 1 − [6(4)] / [6(36 − 1)] = 1 − 24 / 210 = 1 − 0,1143 = 0,8857.',
        'Interpretación: asociación monótona positiva fuerte (ρ = 0,89) sin asumir linealidad estricta entre las escalas.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: punto influyente en una curva de calibración (datos ficticios)',
    context: 'En el gráfico interactivo de calibración (rango 2–12 μg/mL), el estándar superior de 12 μg/mL sufre saturación del detector ficticio y cae de 60,2 a 44,0 unidades.',
    analysis: 'Al activar el punto atípico (12; 44,0), la pendiente b₁ disminuye bruscamente, el intercepto se eleva y los residuos dejan de distribuirse aleatoriamente alrededor de cero. Si se cuantifican muestras reales con esa recta sesgada, se distorsionarán las concentraciones bajas y altas.',
    decision: 'Inspeccionar siempre el gráfico de dispersión y los residuos antes de aceptar un R²; repetir el estándar saturado o restringir el rango lineal validado.',
  },
  commonErrors: [
    ['Afirmar causalidad solo porque r = 0,85 y p < 0,001', 'Variables de confusión (ej. edad, severidad basal o acceso sanitario) pueden producir correlaciones fuertes sin relación causal directa.'],
    ['Confiar únicamente en R² sin mirar el gráfico de residuos', 'Un R² de 0,96 puede esconder una curvatura sistemática o un patrón de abanico (heterocedasticidad) que invalida las predicciones.'],
    ['Extrapolar la recta de calibración muy lejos de los datos medidos', 'Fuera del intervalo analizado, fenómenos como saturación o degradación rompen la linealidad.'],
  ],
  practice: [
    ['En el ejemplo resuelto ŷ = 0,120 + 1,960·x, calcula el residuo del punto observado (4; 8,2).', 'Valor predicho: ŷ(4) = 0,120 + 1,960(4) = 7,960. Residuo: e = y − ŷ = 8,200 − 7,960 = +0,240 unidades (el punto queda ligeramente sobre la recta).'],
    ['Un estudio halla una correlación de r = 0,05 entre concentración de fármaco y respuesta, pero el gráfico muestra una curva en U invertida perfecta. ¿Qué falló?', 'Pearson solo detecta relaciones lineales; en una relación no monótona curvilínea, las pendientes positiva y negativa se cancelan y r se acerca a cero.'],
    ['Activa el punto atípico en el gráfico interactivo de regresión. ¿Qué ocurre con R² y con la predicción en x₀ = 7 μg/mL?', 'Al añadir (12; 44,0), tanto la pendiente como R² caen drásticamente y los residuos crecen, desplazando también las predicciones en el centro del rango.'],
  ],
  unitSummary: 'Pearson y Spearman resumen dirección y fuerza de asociación (lineal vs. monótona); la regresión lineal permite predecir dentro del rango medido solo si los residuos respaldan los supuestos.',
  takeaway: 'Una recta con R² alto no reemplaza nunca la revisión de residuos ni demuestra causalidad.',
  feedback: 'La disciplina de verificar residuos protege contra modelos lineales engañosos en control de calidad y clínica.',
  sources: [SRC_OS_CH12, SRC_NIST],
};

const u4c2: Lesson = {
  statChart: 'anova_groups',
  goal: 'Comparar múltiples grupos mediante ANOVA de una vía, evaluar variables categóricas con ji-cuadrado (χ²), y redactar conclusiones críticas, reproducibles y honestas en estudios farmacéuticos.',
  opening: 'Cuando un estudio compara tres o más formulaciones, o contrasta proporciones de respuesta entre dos grupos de pacientes, elegir bien la prueba evita inflar los falsos positivos. Más importante aún: interpretar críticamente un artículo farmacéutico requiere comprobar transparencia de datos, reproducibilidad, tamaño del efecto y posibles sesgos.',
  sections: [
    [
      'Comparación de grupos e introducción a ANOVA de una vía',
      'Si comparamos tres medias (A, B, C) aplicando múltiples pruebas t pareadas a α = 0,05, la probabilidad acumulada de cometer al menos un error tipo I sube por encima del 5 %. El análisis de varianza (ANOVA) de una vía resuelve esto contrastando simultáneamente H₀: μ₁ = μ₂ = … = μ_k frente a H₁: al menos una media difiere.',
      'Su lógica descompone la variabilidad total en varianza entre grupos (CM_E = SC_E / [k − 1]) y varianza dentro de grupos (CM_D = SC_D / [N − k]), calculando F = CM_E / CM_D. Supuestos: independencia de observaciones, normalidad aproximada dentro de cada grupo y homocedasticidad (varianzas similares). Si F es significativo, se requieren comparaciones post hoc ajustadas (ej. Tukey) para identificar qué pares difieren.',
    ],
    [
      'Pruebas para variables categóricas (χ² de independencia)',
      'Cuando ambas variables son categóricas (por ejemplo, tratamiento vs. éxito/fracaso terapéutico), se organizan en una tabla de contingencia. La prueba ji-cuadrado compara frecuencias observadas (O) con las esperadas bajo independencia (E = [total fila × total columna] / N): χ² = Σ (O − E)² / E, con gl = (filas − 1)(columnas − 1). Supuesto clave: todas las frecuencias esperadas deben ser suficientemente grandes (regla habitual: E ≥ 5).',
      'Además de χ² y el valor p, en tablas 2×2 es esencial reportar medidas clínicas comprensibles: diferencia de proporciones (reducción absoluta del riesgo, ARR) y número necesario a tratar (NNT = 1 / |ARR|), que traducen la estadística a beneficio práctico.',
    ],
    [
      'Lectura crítica, reproducibilidad y comunicación científica',
      'Un análisis estadístico reproducible documenta la fuente de datos, los criterios de inclusión/exclusión, el manejo de valores faltantes o atípicos, el software y versión utilizados, y los supuestos verificados. Comunicar resultados con rigor implica evitar exageraciones causales en estudios observacionales, mostrar gráficos con ejes claros (sin truncar escalas para inflar diferencias) y reportar tanto hallazgos nulos como limitaciones.',
    ],
  ],
  table: {
    caption: 'Guía rápida para elegir prueba según variables y número de grupos',
    rows: [
      ['Tipo de comparación', 'Prueba introductoria típica', 'Medida complementaria de efecto'],
      ['2 medias independientes', 'Prueba t de Student / Welch', 'Diferencia de medias + IC 95 %'],
      ['3 o más medias independientes', 'ANOVA de una vía + post hoc', 'Diferencias por par + IC 95 % / η²'],
      ['2 variables categóricas', 'Ji-cuadrado (χ²) de independencia', 'Diferencia de proporciones, RR/OR, NNT'],
    ],
  },
  examples: [
    [
      'ANOVA de una vía con tres formulaciones ficticias (n = 4 réplicas c/u)',
      [
        'Datos ficticios de porcentaje disuelto: A = [96, 97, 98, 97] (media 97); B = [99, 100, 101, 100] (media 100); C = [102, 103, 104, 103] (media 103). Total N = 12, k = 3, media global = 100.',
        'Suma de cuadrados entre grupos: SC_E = 4[(97−100)² + (100−100)² + (103−100)²] = 4(9 + 0 + 9) = 72,0. gl_E = 3 − 1 = 2 → CM_E = 72,0 / 2 = 36,0.',
        'Suma de cuadrados dentro de grupos: cada grupo aporta (−1)² + 0² + 1² + 0² = 2,0 → SC_D = 2 + 2 + 2 = 6,0. gl_D = 12 − 3 = 9 → CM_D = 6,0 / 9 = 0,6667.',
        'Estadístico F = 36,0 / 0,6667 = 54,00. Como supera ampliamente el valor crítico F(2; 9; 0,05) ≈ 4,26, se rechaza H₀: al menos una formulación difiere en su media.',
      ],
    ],
    [
      'Prueba χ² en tabla 2×2 con ARR y NNT (datos ficticios)',
      [
        'Ensayo docente ficticio (N = 100): Grupo Intervención (n = 50): 30 mejoran, 20 no mejoran (60 %). Grupo Control (n = 50): 15 mejoran, 35 no mejoran (30 %). Totales columna: 45 mejoran, 55 no mejoran.',
        'Frecuencias esperadas bajo H₀: E(mejora) = (50×45)/100 = 22,5 y E(no mejora) = (50×55)/100 = 27,5 en ambos grupos (todas ≥ 5).',
        'Estadístico χ² = (30−22,5)²/22,5 + (20−27,5)²/27,5 + (15−22,5)²/22,5 + (35−27,5)²/27,5 = 2,50 + 2,0455 + 2,50 + 2,0455 = 9,0909 (gl = 1).',
        'Decisión y magnitud: χ² = 9,09 > 3,84 (crítico α = 0,05), se rechaza independencia. Beneficio absoluto: 0,60 − 0,30 = 0,30 (30 puntos porcentuales); NNT ≈ 1 / 0,30 = 3,3 pacientes.',
      ],
    ],
  ],
  applicationCase: {
    title: 'Caso educativo: reproducibilidad y lectura crítica de un reporte comparativo (ficticio)',
    context: 'Un folleto ficticio muestra un gráfico de barras con el eje Y cortado entre 88 % y 93 %, asegura “diferencia altamente significativa entre tres preparados (p < 0,01)”, pero no informa el tamaño muestral, las desviaciones estándar, el método estadístico ni qué pares difirieron.',
    analysis: 'Truncar el eje visual exagera diferencias pequeñas; omitir n, dispersión, IC 95 % y código/criterio de análisis impide verificar si los supuestos de ANOVA se cumplieron o si existe relevancia clínica.',
    decision: 'Exigir reportes completos y reproducibles: eje con origen claro, n por grupo, medias/DE o medianas/RIC, prueba declarada, ajuste por comparaciones múltiples y magnitud del efecto.',
  },
  commonErrors: [
    ['Hacer múltiples pruebas t pareadas sin corrección en lugar de ANOVA', 'Comparar 4 grupos exige 6 pruebas t; aun bajo H₀ verdadera, la probabilidad de hallar al menos un falso positivo supera ampliamente 5 %.'],
    ['Aplicar χ² cuando hay celdas esperadas muy pequeñas (E < 5)', 'Con conteos esperados bajos, la aproximación χ² pierde validez; corresponde usar pruebas exactas (como Fisher en 2×2).'],
    ['Concluir “todos los grupos difieren entre sí” tras un ANOVA significativo', 'F significativo solo indica que al menos una media difiere; identificar cuáles pares difieren requiere pruebas post hoc ajustadas.'],
  ],
  practice: [
    ['En la tabla 2×2 ficticia [[24, 16], [16, 24]] (n = 40 por grupo, N = 80), calcula χ² de independencia y concluye al 5 % (χ² crítico gl = 1 es 3,84).', 'Las frecuencias esperadas son todas (40×40)/80 = 20. χ² = 4 × [(4²)/20] = 4 × 0,80 = 3,20. Como 3,20 < 3,84, no se rechaza independencia al 5 %.'],
    ['En el gráfico interactivo de ANOVA, fija separación = 0,0 y mueve la dispersión interna. ¿Por qué F vale 0,00?', 'Porque todas las medias grupales coinciden con la media global (SC_E = 0 y CM_E = 0), independientemente de cuán dispersos estén los datos dentro de cada grupo.'],
    ['¿Qué información mínima pedirías para auditar la reproducibilidad de un análisis farmacéutico publicado?', 'Datos o diccionario de variables, criterios de inclusión/exclusión y manejo de atípicos/faltantes, supuestos verificados, prueba/software usado, tamaños muestrales, tamaños del efecto con IC 95 % y código o protocolo documentado.'],
  ],
  unitSummary: 'ANOVA y χ² extienden la inferencia a múltiples medias y variables categóricas, pero la validez final exige revisar supuestos, magnitud práctica y transparencia reproducible.',
  takeaway: 'Las conclusiones sólidas unen diseño limpio, prueba correcta, tamaño del efecto comprensible y reporte reproducible.',
  feedback: 'Has completado los cuatro bloques formativos de Estadística y Análisis de Datos en nivel universitario.',
  sources: [SRC_OS_CH13, SRC_NIST, SRC_UCHILE],
};

export const QF303_UNITS: UniversityUnit[] = [
  {
    unitNumber: 1,
    weeks: 'Semanas 1–4',
    title: 'Estadística descriptiva y análisis de datos',
    summary: 'Población y muestra, escalas de medición, frecuencias, tendencia central, dispersión, cuartiles, diagramas de caja y calidad de datos.',
    chapters: [
      { title: 'Población, muestra, escalas de medición y distribuciones de frecuencia', lesson: u1c1 },
      { title: 'Tendencia central, dispersión, cuartiles, valores atípicos y calidad de datos', lesson: u1c2 },
    ],
    evaluation: [
      {
        id: 'qf303-u1-q1',
        domain: 'Conocimiento',
        question: '¿Cuál de las siguientes variables está medida en escala de razón?',
        options: ['Temperatura de almacenamiento en °C', 'Grupo terapéutico ATC', 'Concentración plasmática en μg/mL', 'Severidad del dolor (leve, moderado, grave)'],
        correct: 2,
        explanation: 'La concentración plasmática posee un cero absoluto real (ausencia de analito), lo que permite comparar cocientes; °C es de intervalo, ATC es nominal y el dolor categorizado es ordinal.',
      },
      {
        id: 'qf303-u1-q2',
        domain: 'Interpretación',
        question: 'En un conjunto con asimetría positiva marcada y algunos valores extremos altos, ¿qué par resume mejor al paciente típico?',
        options: ['Mediana y rango intercuartílico (RIC)', 'Media y desviación estándar', 'Moda y rango total', 'Coeficiente de variación y varianza'],
        correct: 0,
        explanation: 'Tanto la mediana como el RIC (Q3 − Q1) son medidas robustas que no se distorsionan por la cola derecha ni por valores atípicos.',
      },
      {
        id: 'qf303-u1-q3',
        domain: 'Cálculo',
        question: 'En el conjunto [82, 84, 85, 86, 87, 88, 90] (%), ¿cuál es la varianza muestral s²?',
        options: ['6,00', '7,00', '2,65', '42,00'],
        correct: 1,
        explanation: 'La media es 86 y la suma de cuadrados Σ(xᵢ − 86)² es 42. Dividiendo por n − 1 = 6 se obtiene s² = 42 / 6 = 7,00 (y DE = √7 ≈ 2,65).',
      },
      {
        id: 'qf303-u1-q4',
        domain: 'Caso aplicado',
        question: 'Un diagrama de caja muestra Q1 = 98,4 %, Q3 = 100,4 % y un dato en 106,5 %. Según la regla de Tukey (1,5·RIC), ¿cómo se clasifica 106,5 %?',
        options: ['Dentro de las cercas normales', 'Debe borrarse sin documentar', 'Representa siempre un error de fórmula', 'Candidato a valor atípico (supera 103,4 %)'],
        correct: 3,
        explanation: 'RIC = 2,0 %, por lo que la cerca superior es 100,4 + 1,5(2,0) = 103,4 %. Como 106,5 > 103,4, se marca como candidato a atípico y debe investigarse su causa antes de decidir.',
      },
      {
        id: 'qf303-u1-q5',
        domain: 'Interpretación',
        question: '¿Qué ocurre típicamente si construyes un histograma con intervalos excesivamente anchos?',
        options: ['Aumenta la probabilidad de errores tipo I', 'Se pueden ocultar subpoblaciones o bimodalidad', 'La mediana se vuelve igual a la moda', 'Elimina los valores atípicos de la base'],
        correct: 1,
        explanation: 'Un ancho de clase demasiado grande promedia y fusiona picos distintos, enmascarando estructuras relevantes de los datos.',
      },
    ],
  },
  {
    unitNumber: 2,
    weeks: 'Semanas 5–8',
    title: 'Probabilidad y distribuciones',
    summary: 'Probabilidad condicional, independencia, teorema de Bayes, variables aleatorias, binomial, Poisson, normal y estandarización z.',
    chapters: [
      { title: 'Probabilidad condicional, independencia, Bayes y variables aleatorias', lesson: u2c1 },
      { title: 'Distribuciones binomial, Poisson, normal y estandarización z', lesson: u2c2 },
    ],
    evaluation: [
      {
        id: 'qf303-u2-q1',
        domain: 'Conocimiento',
        question: 'Dos eventos A y B con P(A) > 0 y P(B) > 0 son mutuamente excluyentes (no pueden ocurrir juntos). ¿Son independientes?',
        options: ['No, porque P(B | A) = 0 ≠ P(B)', 'Sí, siempre', 'Solo si P(A) = P(B)', 'Solo en distribuciones normales'],
        correct: 0,
        explanation: 'Si son disjuntos, la ocurrencia de A impide B, alterando su probabilidad a cero; por lo tanto son fuertemente dependientes.',
      },
      {
        id: 'qf303-u2-q2',
        domain: 'Caso aplicado',
        question: 'En un tamizaje de baja prevalencia (2 %) con sensibilidad 90 % y especificidad 95 %, ¿por qué el VPP es cercano al 26,9 %?',
        options: ['Porque la sensibilidad es incorrecta', 'Porque el 98 % sin enfermedad genera un volumen absoluto alto de falsos positivos', 'Porque Bayes no aplica a pruebas rápidas', 'Porque el 5 % de falsos positivos es mayor que el 90 %'],
        correct: 1,
        explanation: 'El 5 % de falsos positivos aplicado a una mayoría sana (98 %) produce 0,0490, cifra mayor que los verdaderos positivos (0,02 × 0,90 = 0,0180).',
      },
      {
        id: 'qf303-u2-q3',
        domain: 'Conocimiento',
        question: 'Para una variable aleatoria X ~ Pois(λ = 3), ¿cuál es la relación entre esperanza y varianza?',
        options: ['E(X) = 3 y Var(X) = 9', 'E(X) = 3 y Var(X) = √3', 'Depende de un tamaño n adicional', 'E(X) = 3 y Var(X) = 3'],
        correct: 3,
        explanation: 'Una propiedad característica del modelo de Poisson es la igualdad entre su media y su varianza: E(X) = Var(X) = λ = 3.',
      },
      {
        id: 'qf303-u2-q4',
        domain: 'Cálculo',
        question: 'Un lote sigue aproximadamente N(μ = 500 mg, σ = 4 mg). ¿Cuál es el valor estandarizado z de un comprimido de 506 mg?',
        options: ['+0,67', '+1,50', '+2,00', '+6,00'],
        correct: 1,
        explanation: 'z = (x − μ) / σ = (506 − 500) / 4 = +1,50 desviaciones estándar por encima de la media.',
      },
      {
        id: 'qf303-u2-q5',
        domain: 'Conocimiento',
        question: 'En una distribución normal continua, ¿cuál es la probabilidad exacta de observar P(X = 500,0000…)?',
        options: ['0,5000', '0,3989', '0', 'Depende de σ'],
        correct: 2,
        explanation: 'En toda variable aleatoria continua la probabilidad corresponde al área bajo la curva; un único punto sin ancho tiene área y probabilidad iguales a 0.',
      },
    ],
  },
  {
    unitNumber: 3,
    weeks: 'Semanas 9–12',
    title: 'Muestreo e inferencia estadística',
    summary: 'Diseños de muestreo y sesgos, distribución muestral, teorema central del límite, error estándar, intervalos de confianza y pruebas de hipótesis.',
    chapters: [
      { title: 'Diseños de muestreo, sesgos, distribución muestral y teorema central del límite', lesson: u3c1 },
      { title: 'Intervalos de confianza, pruebas de hipótesis, valor p y errores tipo I y II', lesson: u3c2 },
    ],
    evaluation: [
      {
        id: 'qf303-u3-q1',
        domain: 'Caso aplicado',
        question: '¿Por qué un muestreo voluntario de 1.500 personas en un foro de pacientes puede seguir dando una estimación errónea?',
        options: ['Porque n debe ser mayor que 10.000', 'Porque el TCL solo funciona con n < 50', 'Porque los datos digitales no tienen varianza', 'Porque un tamaño muestral grande reduce el error estándar pero no elimina el sesgo de selección'],
        correct: 3,
        explanation: 'Aumentar n mejora la precisión (estrecha el error estándar), pero si la muestra no representa a la población objetivo, el sesgo sistemático persiste.',
      },
      {
        id: 'qf303-u3-q2',
        domain: 'Cálculo',
        question: 'Si deseas reducir el error estándar de la media a la mitad manteniendo σ constante, ¿cómo debe cambiar el tamaño muestral n?',
        options: ['Duplicarse (2n)', 'Triplicarse (3n)', 'Cuadruplicarse (4n)', 'Aumentar en 10 unidades'],
        correct: 2,
        explanation: 'Como EE = σ / √n, se necesita √4 = 2 en el denominador para dividir el error estándar entre 2.',
      },
      {
        id: 'qf303-u3-q3',
        domain: 'Interpretación',
        question: '¿Cuál es una interpretación correcta del valor p = 0,03 en una prueba bilateral?',
        options: ['Bajo el supuesto de que H₀ y el modelo son ciertos, la probabilidad de observar un dato tan extremo o más es 3 %', 'Hay 3 % de probabilidad de que H₀ sea verdadera', 'El efecto es clínicamente grande en un 97 % de pacientes', 'Solo el 3 % de la muestra mejoró'],
        correct: 0,
        explanation: 'El valor p cuantifica la compatibilidad de los datos con H₀ suponiendo que H₀ es verdadera; no es la probabilidad de que H₀ sea cierta.',
      },
      {
        id: 'qf303-u3-q4',
        domain: 'Conocimiento',
        question: '¿En qué consiste un error tipo II (β)?',
        options: ['Rechazar H₀ cuando es verdadera', 'No rechazar H₀ cuando existe un efecto real (H₀ falsa)', 'Usar una muestra estratificada', 'Calcular una desviación estándar en vez de varianza'],
        correct: 1,
        explanation: 'El error tipo II es un falso negativo: la prueba no detecta un efecto real existente, frecuentemente por baja potencia (n pequeño).',
      },
      {
        id: 'qf303-u3-q5',
        domain: 'Caso aplicado',
        question: 'Un ensayo masivo (n = 10.000) muestra una diferencia de −0,8 mmHg (IC 95 %: −1,3 a −0,3; p = 0,002). ¿Qué conclusión es más rigurosa?',
        options: ['Es un avance clínico mayor por tener p = 0,002', 'Hay significación estadística, pero la magnitud del efecto es muy pequeña para juzgarla clínicamente relevante por sí sola', 'El resultado es falso porque el IC no incluye 0', 'No hubo diferencia alguna'],
        correct: 1,
        explanation: 'Con n enorme diferencias minúsculas alcanzan p muy pequeños; siempre debe evaluarse la magnitud del efecto y sus límites de confianza frente a la relevancia clínica.',
      },
    ],
  },
  {
    unitNumber: 4,
    weeks: 'Semanas 13–16',
    title: 'Relaciones entre variables y análisis aplicado',
    summary: 'Correlación de Pearson y Spearman, regresión lineal simple, residuos, asociación vs. causalidad, ANOVA, χ² y lectura crítica reproducible.',
    chapters: [
      { title: 'Correlación de Pearson y Spearman, regresión lineal y análisis de residuos', lesson: u4c1 },
      { title: 'Comparación de grupos, ANOVA, pruebas categóricas y lectura crítica reproducible', lesson: u4c2 },
    ],
    evaluation: [
      {
        id: 'qf303-u4-q1',
        domain: 'Conocimiento',
        question: '¿Cuándo es preferible la correlación de Spearman (ρ) frente a la de Pearson (r)?',
        options: ['Cuando la relación es monótona no lineal, existen datos ordinales o valores atípicos influyentes', 'Cuando se desea obtener el intercepto b₀ de la recta', 'Cuando las dos variables son nominales sin orden', 'Solo cuando R² = 1'],
        correct: 0,
        explanation: 'Spearman trabaja sobre rangos ordenados, por lo que detecta relaciones monótonas curvas y resiste atípicos mucho mejor que Pearson.',
      },
      {
        id: 'qf303-u4-q2',
        domain: 'Interpretación',
        question: 'En una regresión lineal, ¿qué alerta un gráfico de residuos con patrón de curva en U invertida?',
        options: ['Que el tamaño muestral es demasiado grande', 'Que se viola el supuesto de linealidad aunque R² sea alto', 'Que los residuos son perfectamente independientes', 'Que la pendiente b₁ es necesariamente cero'],
        correct: 1,
        explanation: 'Si los residuos forman una curva sistemática, una recta no captura adecuadamente la forma real de la relación entre X e Y.',
      },
      {
        id: 'qf303-u4-q3',
        domain: 'Conocimiento',
        question: '¿Por qué se prefiere ANOVA de una vía en lugar de múltiples pruebas t pareadas al comparar cuatro formulaciones?',
        options: ['Porque ANOVA no requiere ningún supuesto', 'Porque permite usar variables nominales', 'Porque siempre entrega un valor p más pequeño', 'Porque controla la inflación de la tasa global de error tipo I (falsos positivos)'],
        correct: 3,
        explanation: 'Hacer 6 pruebas t independientes al 5 % eleva la probabilidad acumulada de falso positivo muy por encima del 5 %; ANOVA realiza una prueba global única.',
      },
      {
        id: 'qf303-u4-q4',
        domain: 'Cálculo',
        question: 'En una tabla 2×2 donde 60 % mejora con intervención y 30 % con control (χ² = 9,09; p < 0,05), ¿qué indican ARR = 0,30 y NNT ≈ 3,3?',
        options: ['Que el 3,3 % de los pacientes tuvo efectos adversos', 'La magnitud práctica del beneficio absoluto y cuántos pacientes habría que tratar para lograr una mejora adicional', 'El número mínimo de muestras para usar χ²', 'Que la correlación de Pearson vale 0,30'],
        correct: 1,
        explanation: 'ARR y NNT traducen el contraste estadístico a impacto clínico cuantificable y comprensible para la toma de decisiones.',
      },
      {
        id: 'qf303-u4-q5',
        domain: 'Caso aplicado',
        question: '¿Qué práctica compromete directamente la reproducibilidad y la honestidad visual de un estudio farmacéutico?',
        options: ['Publicar el criterio documentado de manejo de datos atípicos', 'Reportar IC 95 % junto con el valor p', 'Truncar el eje Y del gráfico de barras y omitir n, dispersión y método estadístico', 'Mostrar análisis de sensibilidad con y sin datos faltantes'],
        correct: 2,
        explanation: 'Truncar ejes exagera diferencias visuales y omitir información metodológica básica impide auditar o reproducir las conclusiones.',
      },
    ],
  },
];

export const QF303_FINAL_EXAM: EvalQuestion[] = [
  {
    id: 'qf303-ex-01',
    domain: 'Interpretación',
    question: 'Un lote ficticio de 80 cápsulas tiene media 499 mg y mediana 502 mg, con dos valores muy bajos de 455 mg y 460 mg. ¿Cuál describe la forma?',
    options: ['Simétrica perfecta', 'Asimétrica negativa (cola izquierda)', 'Asimétrica positiva (cola derecha)', 'Uniforme'],
    correct: 1,
    explanation: 'Los valores extremadamente bajos arrastran la media por debajo de la mediana (x̄ < Me), patrón típico de asimetría negativa.',
  },
  {
    id: 'qf303-ex-02',
    domain: 'Conocimiento',
    question: '¿En qué situación es inválido calcular el coeficiente de variación (CV = s / |x̄| × 100 %)?',
    options: ['Al evaluar temperaturas medidas en °C alrededor de 4 °C', 'Al comparar la dispersión de masas en mg y volúmenes en mL', 'En concentraciones de fármaco en ng/mL', 'En tiempos de desintegración en minutos'],
    correct: 0,
    explanation: 'El CV requiere escala de razón con cero absoluto real; °C es escala de intervalo con cero convencional.',
  },
  {
    id: 'qf303-ex-03',
    domain: 'Interpretación',
    question: 'En el gráfico interactivo de histograma, ¿por qué conviene probar al menos dos anchos de intervalo?',
    options: ['Para maximizar el número de barras siempre', 'Para cambiar el valor de la media muestral', 'Para comprobar que la forma aparente (p. ej. unimodal vs. bimodal) no sea un artefacto del agrupamiento', 'Porque reduce el error estándar automáticamente'],
    correct: 2,
    explanation: 'El ancho de intervalo no altera los datos crudos ni su media, pero sí cambia sustancialmente la lectura visual de picos y simetría.',
  },
  {
    id: 'qf303-ex-04',
    domain: 'Caso aplicado',
    question: 'En una prueba de tamizaje con sensibilidad 92 % y especificidad 90 % aplicada a una condición con prevalencia 10 %, el VPP es ~50,5 %. ¿Qué significa esto?',
    options: ['La prueba falla casi la mitad de las veces en enfermos', 'Aproximadamente la mitad de quienes obtienen un resultado positivo realmente tienen la condición', 'La especificidad real bajó a 50,5 %', 'El 50,5 % de la población está enferma'],
    correct: 1,
    explanation: 'El VPP es P(enfermedad | +): incluso con buena sensibilidad/especificidad, la tasa base (10 %) hace que ~49,5 % de los positivos sean falsos positivos.',
  },
  {
    id: 'qf303-ex-05',
    domain: 'Cálculo',
    question: 'Si una línea de envasado sigue Pois(λ = 2 eventos/semana), ¿cuál es aproximadamente la probabilidad de que no ocurra ningún evento en una semana?',
    options: ['0,0000', '0,2707', '0,5000', '0,1353'],
    correct: 3,
    explanation: 'P(X = 0) = (2⁰·e⁻²) / 0! = e⁻² ≈ 0,1353 (13,53 %).',
  },
  {
    id: 'qf303-ex-06',
    domain: 'Cálculo',
    question: 'Según el teorema central del límite (TCL), si extraes muestras aleatorias de tamaño n = 64 de una población con σ = 16, ¿cuál es el error estándar de la media?',
    options: ['0,25', '2,00', '4,00', '16,00'],
    correct: 1,
    explanation: 'EE = σ / √n = 16 / √64 = 16 / 8 = 2,00.',
  },
  {
    id: 'qf303-ex-07',
    domain: 'Cálculo',
    question: 'Una prueba z bilateral arroja z = −2,50 con valor p = 0,0124. Al nivel α = 0,05, ¿qué decisión corresponde?',
    options: ['Rechazar H₀ porque p = 0,0124 < 0,05', 'No rechazar H₀ porque z es negativo', 'Concluir que la probabilidad de que H₀ sea cierta es 1,24 %', 'Confirmar relevancia clínica automática'],
    correct: 0,
    explanation: 'En una prueba bilateral interesa |z| y el valor p = 0,0124 < 0,05, por lo que se rechaza H₀; aún se requiere evaluar la magnitud del efecto.',
  },
  {
    id: 'qf303-ex-08',
    domain: 'Caso aplicado',
    question: 'Un estudio nuevo muestra que el fármaco B reduce un biomarcador en 1,2 unidades frente a placebo (IC 95 %: 0,4 a 2,0; p = 0,004). El umbral mínimo clínicamente relevante es 5,0 unidades. ¿Cómo evalúas el hallazgo?',
    options: ['Clínicamente indispensable porque p = 0,004', 'Inconcluso por tener valor p bajo', 'Estadísticamente significativo, pero incluso el límite superior del IC (2,0) queda bajo el umbral clínico de 5,0', 'Error tipo II confirmado'],
    correct: 2,
    explanation: 'Distinguir significación estadística de relevancia clínica es clave: aquí la evidencia descarta el efecto nulo (0) pero también descarta un beneficio clínicamente relevante (≥ 5,0).',
  },
  {
    id: 'qf303-ex-09',
    domain: 'Interpretación',
    question: 'Al activar un punto atípico influyente en el gráfico de regresión lineal, ¿qué efecto principal suele observarse?',
    options: ['La recta nunca cambia porque usa promedios', 'La pendiente, el intercepto y R² pueden alterarse sustancialmente y aparecer residuos grandes', 'El residuo del punto atípico es siempre 0', 'La relación se vuelve causal'],
    correct: 1,
    explanation: 'Mínimos cuadrados penaliza los errores al cuadrado, por lo que un punto extremo en el borde del rango ejerce gran palanca sobre la recta.',
  },
  {
    id: 'qf303-ex-10',
    domain: 'Caso aplicado',
    question: 'Un estudio observacional halla r = 0,78 (p < 0,001) entre el consumo de un suplemento y menor incidencia de gripe. ¿Es válido concluir que el suplemento causa menos gripe?',
    options: ['Sí, porque r > 0,7 y p < 0,001', 'Sí, si la muestra supera 500 personas', 'Solo si usamos Spearman en vez de Pearson', 'No, porque correlación observacional no descarta variables de confusión como hábitos saludables o vacunación'],
    correct: 3,
    explanation: 'Asociación estadística no prueba causalidad; se requiere controlar confusores y preferiblemente evidencia de diseño experimental aleatorizado.',
  },
  {
    id: 'qf303-ex-11',
    domain: 'Interpretación',
    question: 'En el gráfico interactivo de ANOVA de una vía, ¿qué cambio numérico eleva el estadístico F = CM_E / CM_D?',
    options: ['Aumentar la separación entre medias grupales y/o reducir la dispersión dentro de cada grupo', 'Aumentar la dispersión interna manteniendo medias iguales', 'Reducir la media global a cero', 'Aumentar solo el número de etiquetas del eje'],
    correct: 0,
    explanation: 'F es la razón entre señal (varianza entre grupos) y ruido (varianza dentro de grupos); mayor señal o menor ruido aumenta F.',
  },
  {
    id: 'qf303-ex-12',
    domain: 'Conocimiento',
    question: 'Al evaluar un estudio comparativo de tres terapias para tomar una decisión sanitaria, ¿qué conjunto de elementos exige una lectura crítica completa?',
    options: ['Solo el valor p y un gráfico de barras truncado', 'Únicamente el R² global', 'Tamaño muestral, diseño/sesgos, supuestos verificados, magnitud del efecto con IC 95 %, relevancia clínica y transparencia reproducible', 'La opinión de un solo paciente aislado'],
    correct: 2,
    explanation: 'La estadística aplicada rigurosa integra diseño, incertidumbre, magnitud del efecto, relevancia clínica y reproducibilidad del análisis.',
  },
];

export const QF303_ALL_LESSONS: Lesson[] = QF303_UNITS.flatMap(u => u.chapters.map(c => c.lesson));
