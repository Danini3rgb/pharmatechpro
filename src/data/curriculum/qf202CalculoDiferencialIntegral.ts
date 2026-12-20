import type { Lesson } from './lessons';
import type { EvalQuestion } from './unitSemesterAssessments';
import type { UniversityUnit } from './quimicaFarmaciaTrack';

export const QF202_UNITS: UniversityUnit[] = [
  // =========================================================================
  // UNIDAD 1 · SEMANAS 1–4
  // =========================================================================
  {
    unitNumber: 1,
    weeks: 'Semanas 1–4',
    title: 'Límites, continuidad y fundamentos del cálculo diferencial',
    summary:
      'Construye la base analítica del cálculo en una variable: noción intuitiva y formal de límite, límites laterales e infinitos, continuidad y clasificación de discontinuidades (incluyendo dosis repetidas), y definición y reglas de derivación como razón instantánea de cambio.',
    chapters: [
      {
        title: 'Límites, límites laterales e infinitos, continuidad y discontinuidades',
        lesson: {
          curve: 'decay',
          goal: 'Evaluar límites finitos, laterales, infinitos y al infinito mediante métodos algebraicos y análisis gráfico, y clasificar discontinuidades (evitable, de salto e infinita) relacionándolas con perfiles de concentración plasmática.',
          opening:
            'El límite responde una pregunta fundamental para las ciencias farmacéuticas: ¿hacia qué valor se aproxima una magnitud cuando una variable se acerca arbitrariamente a un instante crítico o crece sin cota, aunque en ese punto exacto exista un salto de dosificación o una indeterminación algebraica?',
          sections: [
            [
              'Definición intuitiva y condición de existencia del límite',
              'Decimos que lim_{x→a} f(x) = L si los valores de f(x) pueden hacerse arbitrariamente cercanos al número real L tomando x suficientemente próximo a a, pero distinto de a (x ≠ a). En términos formales (ε–δ): para todo ε > 0 existe δ > 0 tal que si 0 < |x − a| < δ, entonces |f(x) − L| < ε. Una propiedad esencial es que el valor puntual f(a) no determina el límite: puede no estar definido o diferir de L.',
              'Para que el límite bilateral exista se requiere que los dos límites laterales existan y coincidan: lim_{x→a⁻} f(x) = lim_{x→a⁺} f(x) = L. Cuando los laterales difieren (por ejemplo, justo antes y justo después de administrar un bolo intravenoso), el límite bilateral no existe, aunque ambos laterales tienen interpretación física clara.',
            ],
            [
              'Límites indeterminados, límites infinitos y comportamiento asintótico',
              'Al sustituir directamente x = a suelen aparecer formas indeterminadas como 0/0 o ∞/∞, que no indican un resultado sino la necesidad de reescribir la expresión mediante factorización, racionalización con conjugado o división por la mayor potencia de x. El límite trigonométrico notable lim_{x→0} sin(x)/x = 1 (con x en radianes) permite resolver razones trigonométricas cercanas al origen.',
              'Si f(x) crece o decrece sin cota al acercarse x a a, hablamos de límites infinitos (x = a es asíntota vertical). En cambio, cuando x → ±∞ y f(x) → L, la recta y = L es una asíntota horizontal; en farmacocinética, por ejemplo, lim_{t→∞} C(t) = 0 describe la depuración completa tras una dosis única, mientras que durante una infusión continua lim_{t→∞} C(t) = C_ss representa el estado estacionario.',
            ],
            [
              'Continuidad puntual, en un intervalo y tipos de discontinuidad',
              'Una función f es continua en x = a si y solo si cumple tres condiciones simultáneas: (1) f(a) está definida; (2) existe el límite lim_{x→a} f(x); y (3) lim_{x→a} f(x) = f(a). Cuando falla al menos una condición, existe una discontinuidad: evitable (o removible) si el límite existe pero difiere de f(a) o f(a) no está definida; de salto finito si ambos laterales existen pero son distintos; o infinita (esencial) si algún lateral tiende a ±∞.',
              'En el gráfico interactivo inferior («Una entrada frente a entradas repetidas») puedes observar el contraste exacto entre una función continua (entrada única que decae exponencialmente desde 64 unidades con t₁/₂ = 2 h) y una función continua por tramos con discontinuidades de salto en t = 2, 4, 6 y 8 h cada vez que ingresa una nueva dosis.',
            ],
            [
              'Teorema del valor intermedio (TVI) y sus condiciones de aplicación',
              'Si f es continua en el intervalo cerrado [a, b] y K es cualquier valor estrictamente comprendido entre f(a) y f(b), existe al menos un número c ∈ (a, b) tal que f(c) = K. En un perfil continuo de concentración plasmática que asciende desde 0 mg/L hasta 8 mg/L, el TVI garantiza que el fármaco atraviesa la concentración mínima efectiva (p. ej., 3 mg/L) en al menos un instante exacto.',
            ],
          ],
          table: {
            caption: 'Fórmulas clave, variables, unidades y criterios de clasificación en límites y continuidad',
            rows: [
              ['Concepto / expresión', 'Definición / condición', 'Interpretación y unidades'],
              ['Límite bilateral', 'lim_{x→a⁻} f(x) = lim_{x→a⁺} f(x) = L', 'L comparte las unidades de f(x) (p. ej., mg/L)'],
              ['Continuidad en x = a', 'f(a) definida, lim existe y lim = f(a)', 'Sin saltos, huecos ni asíntotas en x = a'],
              ['Discontinuidad de salto', 'L⁻ ≠ L⁺ (ambos finitos)', 'Modela bolos repetidos en t = k·τ (h)'],
              ['Asíntota horizontal', 'lim_{t→∞} C(t) = L (finito)', 'Depuración (L = 0) o C_ss en infusión continua'],
              ['Límite notable', 'lim_{u→0} sin(u)/u = 1 (u en radianes)', 'No válido si u se mide en grados sexagesimales'],
            ],
          },
          examples: [
            [
              'Resolución de indeterminaciones 0/0 por factorización y racionalización',
              [
                'Parte A: Evalúe lim_{x→2} (x² − 4)/(x − 2). Al sustituir x = 2 se obtiene 0/0. Factorizamos el numerador como diferencia de cuadrados: (x − 2)(x + 2)/(x − 2). Para x ≠ 2 se cancela (x − 2), quedando lim_{x→2} (x + 2) = 4. Como la función no está definida en x = 2, presenta una discontinuidad evitable en (2, 4).',
                'Parte B: Evalúe lim_{x→3} (√(x + 1) − 2)/(x − 3). Sustituir x = 3 produce 0/0. Multiplicamos numerador y denominador por el conjugado (√(x + 1) + 2): numerador = (x + 1) − 4 = x − 3.',
                'Cancelamos (x − 3) para x ≠ 3: lim_{x→3} 1/(√(x + 1) + 2) = 1/(√4 + 2) = 1/4 = 0,25.',
              ],
            ],
            [
              'Límites laterales en un esquema de dosificación repetida y ajuste de continuidad',
              [
                'Considere el perfil del gráfico interactivo con entrada repetida en t = 2 h: antes de la segunda dosis la cantidad decae según Q(t) = 64·0,5^(t/2) unidades para 0 ≤ t < 2; en t = 2 h se administran 64 unidades adicionales.',
                'Límite lateral izquierdo: lim_{t→2⁻} Q(t) = 64·0,5^(2/2) = 32 unidades (valle previo a la dosis).',
                'Límite lateral derecho (y valor justo tras el bolo): lim_{t→2⁺} Q(t) = 32 + 64 = 96 unidades (pico post-dosis). Como L⁻ = 32 ≠ 96 = L⁺, no existe límite bilateral en t = 2 h y la discontinuidad es de salto finito (magnitud del salto = 64 unidades).',
                'Verificación de ajuste continuo: si un modelo por tramos define g(x) = k·x + 2 para x < 2 y g(x) = x² para x ≥ 2, para que sea continua en x = 2 exigimos 2k + 2 = 2² = 4 ⇒ k = 1.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Control de saltos plasmáticos en administración intravenosa en bolo cada 2 horas',
            context:
              'En una simulación educativa con t₁/₂ = 2 h, un medicamento se administra en bolos de 64 unidades cada 2 horas. Un estudiante afirma que «la concentración en t = 2 h es un único valor continuo igual al promedio (64 unidades)».',
            analysis:
              'El límite por la izquierda (32 unidades) representa la concentración residual justo antes de administrar la segunda dosis, mientras que el límite por la derecha (96 unidades) representa el pico inmediatamente posterior al bolo. El promedio no describe ni el riesgo de toxicidad (pico) ni el riesgo de ineficacia (valle).',
            decision:
              'Modelar cada intervalo [2k, 2(k+1)) como una función continua por tramos y reportar explícitamente ambos laterales (C_valle = lim⁻ y C_pico = lim⁺) para verificar que ambos permanezcan dentro de la ventana terapéutica.',
          },
          commonErrors: [
            ['Asumir que 0/0 equivale a 0 o a «no existe» sin simplificar.', 'Revisa si puedes factorizar, racionalizar o usar un límite notable antes de concluir inexistencia.'],
            ['Concluir que si f(a) existe, automáticamente es continua en a.', 'Comprueba siempre las tres condiciones: f(a) definida, límites laterales iguales y coincidencia exacta con f(a).'],
            ['Evaluar límites trigonométricos como sin(3x)/x usando grados en la calculadora.', 'La razón fundamental lim_{u→0} sin(u)/u = 1 solo se cumple cuando el argumento está expresado en radianes.'],
          ],
          practice: [
            ['Calcule lim_{x→0} sin(3x)/x (x en radianes) justificando el cambio de variable.', 'Definimos u = 3x, entonces x = u/3 y u → 0 cuando x → 0. Reescribimos: lim_{u→0} sin(u)/(u/3) = 3·lim_{u→0} sin(u)/u = 3·1 = 3.'],
            ['Determine lim_{x→∞} (4x² + 1)/(2x² − x) e identifique la asíntota horizontal.', 'Dividiendo numerador y denominador por x² (x > 0): (4 + 1/x²)/(2 − 1/x). Al tender x → ∞, 1/x → 0 y 1/x² → 0, por lo que el límite es 4/2 = 2. Asíntota horizontal: y = 2.'],
            ['Clasifique las discontinuidades de h(x) = (x − 1)/(x² − 1) en x = 1 y x = −1.', 'Factorizamos h(x) = (x − 1)/[(x − 1)(x + 1)]. En x = 1 existe el límite lim_{x→1} 1/(x + 1) = 1/2 aunque h(1) no está definida: discontinuidad evitable. En x = −1 el denominador se anula y el numerador tiende a −2: los laterales tienden a ±∞, discontinuidad infinita (asíntota vertical x = −1).'],
          ],
          unitSummary:
            'El límite bilateral existe cuando ambos límites laterales coinciden. Las indeterminaciones 0/0 y ∞/∞ se resuelven manipulando algebraicamente la expresión. Una función es continua en a si f(a) existe y coincide con el límite. En farmacocinética, las funciones continuas describen absorción/depuración suaves y los saltos finitos modelan dosis repetidas en bolo.',
          takeaway: 'Diferencia siempre entre el valor en el punto, el límite por la izquierda y el límite por la derecha.',
          feedback: 'Dominar límites y discontinuidades evita errores graves al modelar dosis repetidas y asíntotas de equilibrio.',
          sources: [
            ['OpenStax Calculus Volume 1 — Chapter 2: Limits', 'https://openstax.org/books/calculus-volume-1/pages/2-introduction'],
            ['MIT OpenCourseWare 18.01SC — Single Variable Calculus', 'https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/'],
            ['Universidad de Chile — Química y Farmacia (malla curricular)', 'https://quimica.uchile.cl/carreras/4977/quimica-y-farmacia'],
          ],
        },
      },
      {
        title: 'La derivada como razón de cambio y reglas básicas de derivación',
        lesson: {
          goal: 'Interpretar la derivada como pendiente de la recta tangente y razón instantánea de cambio con sus unidades correctas, calcularla por definición y aplicar con rigor las reglas de linealidad, producto y cociente.',
          opening:
            'Mientras la velocidad promedio de una reacción o de eliminación plasmática mide cuánto cambia la concentración en un intervalo finito Δt, la derivada captura la tasa instantánea en un momento preciso t, fundamento directo de las ecuaciones de cinética química y farmacocinética.',
          sections: [
            [
              'Razón de cambio promedio, recta secante y definición de derivada',
              'Para una función y = f(t), la razón de cambio promedio en [t, t + h] es el cociente incremental Δf/Δt = [f(t + h) − f(t)]/h, que geométricamente representa la pendiente de la recta secante entre (t, f(t)) y (t + h, f(t + h)). Sus unidades son [unidades de f] / [unidades de t] (p. ej., mg/(L·h) si C(t) está en mg/L y t en h).',
              'La derivada f′(t) (notación de Leibniz: df/dt) se define como el límite de ese cociente cuando h → 0, siempre que el límite exista: f′(t) = lim_{h→0} [f(t + h) − f(t)]/h. Geométricamente es la pendiente de la recta tangente en (t, f(t)). Si f es derivable en a, necesariamente es continua en a; el recíproco es falso (p. ej., f(x) = |x| es continua en 0, pero no derivable por presentar un vértice donde las derivadas laterales difieren).',
            ],
            [
              'Reglas elementales, linealidad y derivadas de funciones frecuentes',
              'Calcular cada derivada desde la definición resulta laborioso, por lo que se emplean reglas demostradas a partir del límite: constante d/dx[c] = 0; potencia d/dx[xⁿ] = n·xⁿ⁻¹ (para todo n ∈ ℝ donde tenga sentido); exponencial natural d/dx[eˣ] = eˣ (y con constante d/dt[e^{kt}] = k·e^{kt}); logaritmo natural d/dx[ln x] = 1/x (x > 0); y trigonométricas d/dx[sin x] = cos x, d/dx[cos x] = −sin x (en radianes).',
              'La derivación es un operador lineal: d/dx[c·f(x)] = c·f′(x) y d/dx[f(x) ± g(x)] = f′(x) ± g′(x).',
            ],
            [
              'Reglas del producto y del cociente',
              'La derivada de un producto NO es el producto de las derivadas. Se aplica la regla del producto: (f·g)′ = f′·g + f·g′. Para un cociente con g(x) ≠ 0, se aplica la regla del cociente: (f/g)′ = (f′·g − f·g′) / g². En farmacología estas reglas aparecen con frecuencia al derivar modelos racionales como C(t) = a·t/(t² + b) o productos del tipo t·e^{−kt}.',
            ],
          ],
          table: {
            caption: 'Reglas de derivación fundamentales, condiciones y errores comunes a evitar',
            rows: [
              ['Función / operación', 'Derivada', 'Condición / observación'],
              ['Constante c', '0', 'La tasa de cambio de una magnitud constante es nula'],
              ['Potencia xⁿ', 'n·xⁿ⁻¹', 'Reescribir raíces como x^{1/2} y fracciones como x⁻ⁿ'],
              ['Exponencial e^{kt}', 'k·e^{kt}', 'Si k < 0 (eliminación), la tasa siempre es negativa'],
              ['Producto f(x)·g(x)', 'f′(x)·g(x) + f(x)·g′(x)', 'No olvidar la suma cruzada de ambos términos'],
              ['Cociente f(x)/g(x)', '[f′(x)·g(x) − f(x)·g′(x)] / [g(x)]²', 'Exige g(x) ≠ 0; respetar el signo menos'],
            ],
          },
          examples: [
            [
              'Razón promedio frente a razón instantánea por definición en decaimiento térmico',
              [
                'Sea la concentración de un compuesto lábil C(t) = 20 − 2t² (mg/L) para 0 ≤ t ≤ 3 h. Compare la razón promedio en [2, 3] con la razón instantánea en t = 2 h usando la definición de derivada.',
                'Valores: C(2) = 20 − 2(4) = 12 mg/L y C(3) = 20 − 2(9) = 2 mg/L.',
                'Razón promedio (secante): [C(3) − C(2)]/(3 − 2) = (2 − 12)/1 = −10 mg/(L·h).',
                'Definición en t = 2: C(2 + h) = 20 − 2(4 + 4h + h²) = 12 − 8h − 2h². Luego [C(2 + h) − C(2)]/h = (−8h − 2h²)/h = −8 − 2h.',
                'Al tomar lim_{h→0} (−8 − 2h) = −8 mg/(L·h). La degradación se acelera con el tiempo: en t = 2 h baja a 8 mg/(L·h) y en el promedio hasta t = 3 h ya alcanza −10 mg/(L·h).',
              ],
            ],
            [
              'Regla del cociente en una curva racional de concentración plasmática',
              [
                'Un perfil educativo simplificado sigue C(t) = 12t / (t² + 4) (mg/L) para t ≥ 0 h. Halle C′(t) y evalúe el signo de la pendiente en t = 1, 2 y 4 h.',
                'Definimos f(t) = 12t ⇒ f′(t) = 12; g(t) = t² + 4 ⇒ g′(t) = 2t.',
                'Regla del cociente: C′(t) = [12(t² + 4) − 12t(2t)] / (t² + 4)² = (12t² + 48 − 24t²) / (t² + 4)² = 12(4 − t²) / (t² + 4)².',
                'Evaluación: C′(1) = 12(3)/25 = +1,44 mg/(L·h) (fase de absorción predominante); C′(2) = 0 mg/(L·h) (instante de pico máximo); C′(4) = 12(−12)/400 = −0,36 mg/(L·h) (fase de eliminación predominante).',
              ],
            ],
          ],
          applicationCase: {
            title: 'Interpretación de la pendiente en la monitorización inicial de una infusión o bolo',
            context:
              'Un informe de laboratorio muestra que la concentración de un antimicrobiano cayó de 12 mg/L a las 2 h a 2 mg/L a las 3 h según un perfil cuadrático educativo C(t) = 20 − 2t². El analista debe decidir si usar la tasa promedio (−10 mg/(L·h)) para predecir la caída exacta alrededor de t = 2 h.',
            analysis:
              'La derivada instantánea C′(2) = −8 mg/(L·h) difiere en un 20 % respecto de la tasa promedio en [2, 3] h porque la curvatura del proceso hace que la pérdida se acelere al aumentar t.',
            decision:
              'Cuando la curva es no lineal, emplear C′(t) para estimar variaciones locales (Δt pequeños) y reportar siempre la unidad compuesta mg/(L·h) junto con el intervalo de validez del modelo.',
          },
          commonErrors: [
            ['Derivar un producto como (f·g)′ = f′·g′ o un cociente como f′/g′.', 'Escribe explícitamente f, f′, g y g′ en una lista antes de sustituir en la regla del producto o del cociente.'],
            ['Invertir el orden en el numerador de la regla del cociente (f·g′ − f′·g).', 'El primer término siempre lleva derivada en el numerador original: f′·g − f·g′.'],
            ['Omitir las unidades compuestas al interpretar una derivada en contexto.', 'Si C está en mg/L y t en h, C′(t) siempre tiene unidades mg/(L·h), no mg/L.'],
          ],
          practice: [
            ['Calcule la derivada de g(t) = 5e^{−0,2t} + 3t² y evalúe g′(0).', 'Por linealidad, g′(t) = 5(−0,2)e^{−0,2t} + 6t = −e^{−0,2t} + 6t. En t = 0: g′(0) = −e⁰ + 0 = −1 (mismas unidades de g por unidad de t).'],
            ['Use la regla del producto para derivar p(t) = t·e^{−0,5t} y determine cuándo p′(t) = 0.', 'Sean f = t (f′ = 1) y g = e^{−0,5t} (g′ = −0,5e^{−0,5t}). Entonces p′(t) = e^{−0,5t} − 0,5t·e^{−0,5t} = e^{−0,5t}(1 − 0,5t). Como e^{−0,5t} > 0 siempre, p′(t) = 0 ⇔ 1 − 0,5t = 0 ⇔ t = 2.'],
            ['Determine la ecuación de la recta tangente a f(x) = x² + 3x en x = 1.', 'f(1) = 4. La derivada es f′(x) = 2x + 3, así que la pendiente en x = 1 es m = f′(1) = 5. Recta tangente: y − 4 = 5(x − 1) ⇒ y = 5x − 1.'],
          ],
          unitSummary:
            'La derivada mide la razón instantánea de cambio y la pendiente de la recta tangente mediante lim_{h→0} [f(t+h)−f(t)]/h. Derivabilidad implica continuidad. Las reglas de linealidad, potencia, exponencial, producto y cociente permiten analizar cuándo una concentración crece (C′ > 0), alcanza un extremo (C′ = 0) o decrece (C′ < 0).',
          takeaway: 'En una curva de concentración-tiempo, el signo de C′(t) distingue absorción neta (+) de eliminación neta (−).',
          feedback: 'Dominar la regla del producto y del cociente te prepara para derivar modelos compuestos y optimizar formulaciones.',
          sources: [
            ['OpenStax Calculus Volume 1 — Chapter 3: Derivatives', 'https://openstax.org/books/calculus-volume-1/pages/3-introduction'],
            ['MIT OpenCourseWare 18.01SC — Single Variable Calculus', 'https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/'],
          ],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf202-u1-q1',
        domain: 'Cálculo',
        question: 'El valor de lim_{x→2} (x² − 4)/(x − 2) es:',
        options: ['0', '2', '4', 'No existe'],
        correct: 2,
        explanation:
          'Al factorizar x² − 4 = (x − 2)(x + 2) y cancelar (x − 2) para x ≠ 2, queda lim_{x→2} (x + 2) = 4. Hay una discontinuidad evitable en x = 2.',
      },
      {
        id: 'qf202-u1-q2',
        domain: 'Interpretación',
        question: 'En un esquema de bolos IV repetidos cada 2 horas, justo antes de la segunda dosis quedan 32 unidades y justo después hay 96 unidades. Respecto a t = 2 h:',
        options: [
          'La función es continua porque tiene valor definido',
          'Existe una discontinuidad evitable',
          'Existe una discontinuidad de salto finito de 64 unidades',
          'La concentración tiende a infinito',
        ],
        correct: 2,
        explanation:
          'Los límites laterales son finitos pero diferentes (lim⁻ = 32 y lim⁺ = 96), lo que define una discontinuidad de salto de magnitud 96 − 32 = 64 unidades.',
      },
      {
        id: 'qf202-u1-q3',
        domain: 'Conocimiento',
        question: '¿Qué condición adicional garantiza que una función f sea continua en x = a, sabiendo que f(a) y lim_{x→a} f(x) existen?',
        options: [
          'Que f sea lineal en todo ℝ',
          'Que lim_{x→a} f(x) = f(a)',
          'Que f′(a) = 0',
          'Que f(a) > 0',
        ],
        correct: 1,
        explanation:
          'La continuidad en a exige tres condiciones: existencia de f(a), existencia del límite bilateral y coincidencia entre ambos valores: lim_{x→a} f(x) = f(a).',
      },
      {
        id: 'qf202-u1-q4',
        domain: 'Cálculo',
        question: 'Para C(t) = 12t/(t² + 4) (mg/L, t en h), el valor de C′(1) es:',
        options: ['+0,72 mg/(L·h)', '+1,44 mg/(L·h)', '0 mg/(L·h)', '−0,36 mg/(L·h)'],
        correct: 1,
        explanation:
          'Por regla del cociente, C′(t) = 12(4 − t²)/(t² + 4)². En t = 1: C′(1) = 12·3 / 25 = 36/25 = +1,44 mg/(L·h).',
      },
      {
        id: 'qf202-u1-q5',
        domain: 'Caso aplicado',
        question: 'Si una función continua de concentración plasmática sube de 0 mg/L (t = 0 h) a 8 mg/L (t = 2 h), ¿qué teorema asegura que cruzó exactamente 3 mg/L en algún t ∈ (0, 2)?',
        options: [
          'Regla del cociente',
          'Teorema del valor intermedio (TVI)',
          'Teorema de Pitágoras',
          'Condición de asíntota horizontal',
        ],
        correct: 1,
        explanation:
          'El TVI establece que toda función continua en [a, b] toma todos los valores intermedios entre f(a) y f(b) al menos una vez en (a, b).',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 2 · SEMANAS 5–8
  // =========================================================================
  {
    unitNumber: 2,
    weeks: 'Semanas 5–8',
    title: 'Derivación avanzada y aplicaciones: cadena, implícita, extremos y tasas relacionadas',
    summary:
      'Extiende el cálculo diferencial a funciones compuestas e implícitas, criterios de primera y segunda derivada para máximos y mínimos, optimización de procesos y envases farmacéuticos, tasas relacionadas y análisis de curvas de concentración plasmática.',
    chapters: [
      {
        title: 'Regla de la cadena y derivación implícita',
        lesson: {
          curve: 'response',
          goal: 'Derivar funciones compuestas mediante la regla de la cadena (en notación de Lagrange y Leibniz), aplicar derivación implícita en relaciones no despejables y conectar ambas técnicas con modelos dosis-respuesta–tiempo.',
          opening:
            'En farmacología raramente una variable depende de otra de manera directa: el efecto terapéutico E depende de la concentración C, y la concentración C depende del tiempo t. La regla de la cadena cuantifica exactamente cómo se propaga el cambio a través de esa composición.',
          sections: [
            [
              'Regla de la cadena y propagación de tasas',
              'Si y = f(u) es derivable en u = g(x) y g es derivable en x, la función compuesta (f ∘ g)(x) = f(g(x)) es derivable y cumple: d/dx[f(g(x))] = f′(g(x))·g′(x). En notación de Leibniz: dy/dx = (dy/du)·(du/dx), donde el producto dimensional de las derivadas coincide exactamente con la unidad de dy/dx.',
              'Al combinar la cadena con funciones trascendentes aparecen las reglas generalizadas más usadas en ciencias básicas: d/dx[e^{u(x)}] = e^{u(x)}·u′(x); d/dx[ln(u(x))] = u′(x)/u(x) (para u(x) > 0); y d/dx[(u(x))ⁿ] = n·(u(x))ⁿ⁻¹·u′(x).',
            ],
            [
              'Aplicación al gráfico interactivo respuesta–concentración',
              'El gráfico interactivo «Una respuesta, dos concentraciones» representa el modelo hiperbólico E(C) = 100·C / (K + C) con K = 2 para el agonista A y K = 8 para el agonista B. Al derivar respecto a C se obtiene E′(C) = 100·K / (K + C)². A concentraciones muy bajas (C ≪ K) la pendiente es alta y casi constante (≈ 100/K); a concentraciones altas (C ≫ K) la curva se satura y E′(C) → 0.',
              'Si además la concentración plasmática cambia con el tiempo C = C(t), la tasa de variación del efecto en el tiempo es dE/dt = E′(C(t))·C′(t). Así, incluso cuando C cae rápidamente, cerca de la saturación el efecto farmacológico puede caer con lentitud al inicio.',
            ],
            [
              'Derivación implícita en ecuaciones algebraicas y de equilibrio',
              'Cuando dos variables se vinculan mediante una ecuación F(x, y) = 0 que no es posible o práctico despejar explícitamente como y = f(x), se asume que y es localmente una función derivable de x y se derivan ambos miembros respecto a x aplicando la regla de la cadena a cada término que contenga y (añadiendo el factor dy/dx o y′). Luego se agrupan los términos con y′ y se despeja.',
              'La derivación implícita exige que el denominador que acompaña a dy/dx sea distinto de cero en el punto evaluado (puntos donde ese denominador se anula corresponden típicamente a tangentes verticales).',
            ],
          ],
          table: {
            caption: 'Patrones frecuentes de regla de la cadena y derivación implícita',
            rows: [
              ['Expresión', 'Derivada', 'Unidades / condición'],
              ['f(g(t))', 'f′(g(t))·g′(t)', 'Unidades: (df/dg)·(dg/dt) = df/dt'],
              ['e^{u(t)}', 'e^{u(t)}·u′(t)', 'u(t) adimensional; u′(t) en t⁻¹'],
              ['ln(u(t))', 'u′(t) / u(t)', 'Requiere u(t) > 0 en el dominio'],
              ['E(C) = 100·C/(K + C)', 'E′(C) = 100·K/(K + C)²', 'K > 0; máxima pendiente en C = 0'],
              ['F(x, y) = c', 'dy/dx = −F_x / F_y', 'Requiere F_y ≠ 0 en el punto (x, y)'],
            ],
          },
          examples: [
            [
              'Propagación temporal de un efecto farmacológico (E ∘ C) mediante regla de la cadena',
              [
                'Considere el agonista A del gráfico: E(C) = 100·C / (2 + C) (unidades de efecto) y suponga que tras un bolo la concentración decae como C(t) = 6·e^{−0,25t} (unidades). Calcule dE/dt en t = 0 h.',
                'Derivada externa: E′(C) = [100(2 + C) − 100C] / (2 + C)² = 200 / (2 + C)².',
                'En t = 0 h: C(0) = 6 unidades ⇒ E′(6) = 200 / (2 + 6)² = 200 / 64 = 3,125 unidades de efecto por unidad de concentración.',
                'Derivada interna: C′(t) = 6·(−0,25)·e^{−0,25t} = −1,5·e^{−0,25t} ⇒ C′(0) = −1,5 unidades/h.',
                'Regla de la cadena: dE/dt|_{t=0} = E′(6)·C′(0) = 3,125 × (−1,5) = −4,6875 unidades de efecto/h.',
              ],
            ],
            [
              'Derivación implícita en la curva x² + xy + y² = 7',
              [
                'Encuentre la pendiente dy/dx de la curva implícita x² + xy + y² = 7 en el punto (1, 2). Primero verificamos pertenencia: 1² + 1·2 + 2² = 7 (correcto).',
                'Derivamos término a término respecto a x (aplicando regla del producto en xy y cadena en y²): 2x + (1·y + x·dy/dx) + 2y·dy/dx = 0.',
                'Agrupamos dy/dx: (x + 2y)·dy/dx = −(2x + y) ⇒ dy/dx = −(2x + y) / (x + 2y) (válido si x + 2y ≠ 0).',
                'Evaluamos en (1, 2): dy/dx = −(2·1 + 2) / (1 + 2·2) = −4/5 = −0,8.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Disociación entre caída de concentración y caída de respuesta en meseta de eficacia',
            context:
              'Un estudiante analiza el agonista A (K = 2) del gráfico interactivo y observa que a concentraciones altas (C = 20), la concentración plasmática desciende a −1,5 unidades/h, pero la respuesta terapéutica apenas disminuye en el monitor.',
            analysis:
              'Por la regla de la cadena, dE/dt = [200/(2 + C)²]·C′(t). Cuando C = 20, el factor de sensibilidad E′(20) = 200/484 ≈ 0,41 es casi 8 veces menor que en C = 6 (3,125). La meseta de saturación amortigua temporalmente la pérdida de efecto hasta que C se aproxima a K = 2.',
            decision:
              'No estimar la duración del efecto clínico únicamente a partir de C′(t); incorporar siempre la pendiente local E′(C) de la curva dosis-respuesta para distinguir fases saturadas de fases altamente sensibles.',
          },
          commonErrors: [
            ['Olvidar multiplicar por la derivada interna g′(t) al aplicar la regla de la cadena.', 'Lee la expresión de afuera hacia adentro y verifica que cada «capa» funcional aporte su propio factor derivado.'],
            ['En derivación implícita, derivar y² como 2y omitiendo dy/dx.', 'Recuerda que y depende de x: siempre escribe dy/dx cada vez que derives un término que contenga y.'],
            ['Evaluar d/dx[ln(u(x))] sin verificar que u(x) > 0.', 'Comprueba siempre el dominio del logaritmo antes de derivar o sustituir puntos numéricos.'],
          ],
          practice: [
            ['Derive f(t) = ln(1 + 2t²) y evalúe f′(1).', 'Por regla de la cadena con u(t) = 1 + 2t² (siempre > 0): f′(t) = u′(t)/u(t) = 4t / (1 + 2t²). En t = 1: f′(1) = 4/3 ≈ 1,333.'],
            ['Obtenga dy/dx por derivación implícita en x³ + y³ = 9 en el punto (1, 2).', 'Verificación: 1 + 8 = 9. Derivando: 3x² + 3y²·(dy/dx) = 0 ⇒ dy/dx = −x²/y². En (1, 2): dy/dx = −1/4 = −0,25.'],
            ['Compare E′(C) en C = 2 para el agonista A (K = 2) y en C = 8 para el agonista B (K = 8) del gráfico interactivo.', 'Para A: E′_A(2) = 200/(2+2)² = 200/16 = 12,5. Para B: E′_B(8) = 800/(8+8)² = 800/256 = 3,125. En su respectiva EC₅₀ (respuesta = 50), A es cuatro veces más sensible a cambios unitarios de concentración que B.'],
          ],
          unitSummary:
            'La regla de la cadena deriva composiciones mediante dy/dt = (dy/du)·(du/dt) y permite vincular cinética plasmática C(t) con dinámica de respuesta E(C). La derivación implícita halla pendientes dy/dx cuando la relación entre variables no está despejada, manteniendo siempre el factor dy/dx en cada término en y.',
          takeaway: 'En un modelo compuesto E(C(t)), una pendiente plana en E′(C) explica por qué el efecto cae lento aunque C caiga rápido.',
          feedback: 'Dominar la cadena y la derivación implícita habilita los problemas de optimización y tasas relacionadas del siguiente capítulo.',
          sources: [
            ['OpenStax Calculus Volume 1 — Chapter 3: Derivatives', 'https://openstax.org/books/calculus-volume-1/pages/3-introduction'],
            ['MIT OpenCourseWare 18.01SC — Single Variable Calculus', 'https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/'],
          ],
        },
      },
      {
        title: 'Máximos y mínimos, optimización, tasas relacionadas y perfiles temporales',
        lesson: {
          goal: 'Localizar y clasificar puntos críticos mediante los criterios de la primera y segunda derivada, resolver problemas de optimización con restricciones y tasas relacionadas, y calcular t_max y C_max en modelos farmacéuticos de concentración temporal.',
          opening:
            'En química y farmacia, los valores extremos responden preguntas concretas: ¿a qué hora ocurre la concentración máxima plasmática (t_max, C_max)?, ¿qué dimensiones de un frasco ampolla minimizan el gasto de vidrio para un volumen dado?, ¿qué tan rápido se encoge el radio de una microcápsula al disolverse?',
          sections: [
            [
              'Puntos críticos, extremos locales/absolutos y criterios de derivada',
              'Un punto crítico de f en su dominio ocurre donde f′(c) = 0 o donde f′(c) no existe. Por el teorema del valor extremo, toda función continua en un intervalo cerrado [a, b] alcanza un máximo y un mínimo absolutos, que solo pueden ubicarse en puntos críticos interiores o en los extremos a y b.',
              'Para clasificar un punto crítico c: con el criterio de la primera derivada, si f′ cambia de + a − hay máximo local; si cambia de − a + hay mínimo local; si no cambia signo, no es extremo. Con el criterio de la segunda derivada (cuando f′(c) = 0 y f″ es continua cerca de c): f″(c) < 0 indica concavidad hacia abajo (máximo local) y f″(c) > 0 indica concavidad hacia arriba (mínimo local). Los puntos de inflexión ocurren donde cambia la concavidad (f″ cambia de signo).',
            ],
            [
              'Metodología de optimización y tasas relacionadas',
              'Un problema de optimización busca extremar una función objetivo (área, costo, rendimiento, concentración) sujeta a una ecuación de restricción (p. ej., volumen constante V = πr²h). Se despeja una variable en la restricción, se sustituye en el objetivo para obtener una función de una sola variable en su dominio físico, se derivan los puntos críticos y se confirma que corresponden a un mínimo o máximo real.',
              'En tasas relacionadas, dos o más magnitudes dependen del tiempo t y se vinculan mediante una ecuación geométrica o física (p. ej., V(t) = (4/3)πr(t)³). Al derivar implícitamente respecto al tiempo t surge la relación entre sus velocidades de cambio (dV/dt y dr/dt), que se evalúa recién después de derivar.',
            ],
            [
              'Modelo de Bateman: t_max y C_max en administración extravasal',
              'En un modelo farmacocinético educativo monocompartimental por vía oral con absorción y eliminación de primer orden (k_a > k_e > 0), la concentración plasmática sigue la ecuación de Bateman: C(t) = A·(e^{−k_e·t} − e^{−k_a·t}), con A = (F·D·k_a)/[V_d·(k_a − k_e)] en mg/L. El instante de pico t_max se halla imponiendo C′(t) = 0: t_max = ln(k_a / k_e) / (k_a − k_e).',
            ],
          ],
          table: {
            caption: 'Criterios analíticos para extremos, concavidad y análisis de curvas C(t)',
            rows: [
              ['Condición', 'Interpretación geométrica', 'Significado en curva C(t)'],
              ['C′(t) > 0', 'Función creciente', 'La velocidad de absorción supera a la de eliminación'],
              ['C′(t) < 0', 'Función decreciente', 'La eliminación predomina sobre la absorción'],
              ['C′(t_max) = 0 y C″(t_max) < 0', 'Máximo local (cóncava abajo)', 'Pico plasmático C_max en t_max'],
              ['C″(t) = 0 con cambio de signo', 'Punto de inflexión', 'Instante de máxima rapidez de caída o ascenso'],
              ['dV/dt = 4πr²·dr/dt', 'Tasa relacionada esférica', 'Disolución superficial a tasa volumétrica dada'],
            ],
          },
          examples: [
            [
              'Cálculo exacto de t_max y C_max en un modelo educativo de Bateman',
              [
                'Considere C(t) = 20·(e^{−0,2t} − e^{−1,0t}) (mg/L) para t ≥ 0 h, con k_e = 0,2 h⁻¹ y k_a = 1,0 h⁻¹.',
                'Derivamos: C′(t) = 20·(−0,2e^{−0,2t} + 1,0e^{−1,0t}).',
                'Igualamos a cero: 0,2e^{−0,2t} = e^{−1,0t} ⇒ e^{0,8t} = 1,0/0,2 = 5 ⇒ t_max = ln(5)/0,8 ≈ 1,6094 / 0,8 ≈ 2,01 h.',
                'Verificamos máximo con la segunda derivada: C″(t) = 20·(0,04e^{−0,2t} − e^{−1,0t}). En t_max, e^{−1,0t} = 0,2e^{−0,2t}, luego C″(t_max) = 20·(0,04 − 0,2)e^{−0,2t_max} < 0 (máximo confirmado).',
                'Evaluamos C_max: C(2,0118) = 20·(e^{−0,4024} − e^{−2,0118}) ≈ 20·(0,6687 − 0,1337) ≈ 10,70 mg/L.',
              ],
            ],
            [
              'Optimización de un vial cilíndrico y tasa relacionada en microcápsula esférica',
              [
                'Parte A (Optimización): Un vial cilíndrico cerrado debe contener V = 16π cm³ (≈ 50,3 mL). Minimice su superficie de material S = 2πr² + 2πrh (cm²). De la restricción, h = 16π/(πr²) = 16/r². Sustituimos: S(r) = 2πr² + 32π/r (r > 0).',
                'Derivamos: S′(r) = 4πr − 32π/r² = 0 ⇒ r³ = 8 ⇒ r = 2 cm, luego h = 16/4 = 4 cm. Como S″(r) = 4π + 64π/r³ > 0 para todo r > 0, es mínimo global: S_min = 2π(4) + 2π(2)(4) = 24π ≈ 75,40 cm².',
                'Parte B (Tasas relacionadas): Una microcápsula esférica se disuelve perdiendo volumen a dV/dt = −4π cm³/min. Halle dr/dt cuando r = 2 cm. Derivamos V = (4/3)πr³ respecto a t: dV/dt = 4πr²·(dr/dt).',
                'Despejamos recién ahora: dr/dt = (−4π) / (4π·2²) = −1/4 = −0,25 cm/min.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Evaluación del tiempo al pico (t_max) al formular una tableta de liberación modificada',
            context:
              'Un equipo de desarrollo farmacéutico reduce la constante de absorción aparente k_a desde 1,0 h⁻¹ hasta valores menores manteniendo k_e = 0,2 h⁻¹ en un modelo monocompartimental de dos términos exponenciales.',
            analysis:
              'Como t_max = ln(k_a / k_e) / (k_a − k_e) no depende de la dosis D (factor lineal A), reducir k_a retrasa t_max y aplana C_max manteniendo una exposición total proporcional a la dosis absorbida.',
            decision:
              'Ajustar la dosis y la constante k_a de forma independiente: usar t_max para programar cuándo tomar la muestra de pico y validar que C_max no supere el umbral de toxicidad antes de escalar el lote.',
          },
          commonErrors: [
            ['Sustituir el valor instantáneo r = 2 antes de derivar en problemas de tasas relacionadas.', 'Primero deriva la ecuación general en función del tiempo t; solo sustituye los valores numéricos después de derivar.'],
            ['Asumir que todo punto con f′(c) = 0 es un máximo o mínimo.', 'Aplica siempre el criterio de primera o segunda derivada (o evalúa los extremos del intervalo cerrado) para clasificarlo.'],
            ['Confundir t_max con el tiempo en que el fármaco se elimina totalmente.', 'En t_max la concentración alcanza su máximo (C′ = 0); la eliminación completa corresponde al comportamiento asintótico t → ∞.'],
          ],
          practice: [
            ['Halle el máximo absoluto de C(t) = t·e^{−0,5t} en [0, ∞) y compruebe que es máximo global.', 'C′(t) = e^{−0,5t}(1 − 0,5t) = 0 ⇒ t = 2. Para t < 2, C′ > 0 (crece); para t > 2, C′ < 0 (decrece). Como C(0) = 0 y lim_{t→∞} C(t) = 0, el máximo absoluto es C(2) = 2e⁻¹ ≈ 0,736.'],
            ['Optimice el área de un blíster rectangular cuyo perímetro total de borde es 20 cm.', 'Restricción: 2x + 2y = 20 ⇒ y = 10 − x. Área: A(x) = x(10 − x) = 10x − x² en (0, 10). A′(x) = 10 − 2x = 0 ⇒ x = 5 cm, y = 5 cm. Como A″(x) = −2 < 0, el área máxima es 25 cm².'],
            ['Si un derrame circular de disolución aumenta su radio a dr/dt = 0,5 cm/s, ¿con qué rapidez crece su área A = πr² cuando r = 4 cm?', 'Derivando implícitamente: dA/dt = 2πr·(dr/dt) = 2π(4)(0,5) = 4π ≈ 12,57 cm²/s.'],
          ],
          unitSummary:
            'Los puntos críticos (f′ = 0 o no definida) junto con los extremos del intervalo permiten hallar máximos y mínimos mediante criterios de primera y segunda derivada. En farmacia, estas herramientas cuantifican t_max y C_max en el modelo de Bateman, optimizan envases y calculan tasas relacionadas en disolución.',
          takeaway: 'En un modelo extravasal, C′(t_max) = 0 marca el equilibrio instantáneo entre entrada y salida del fármaco.',
          feedback: 'Dominar el análisis de curvas con derivadas conecta directamente con la acumulación e integración de la Unidad 3.',
          sources: [
            ['OpenStax Calculus Volume 1 — Chapter 4: Applications of Derivatives', 'https://openstax.org/books/calculus-volume-1/pages/4-introduction'],
            ['MIT OpenCourseWare 18.01SC — Single Variable Calculus', 'https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/'],
          ],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf202-u2-q1',
        domain: 'Cálculo',
        question: 'Si f(t) = ln(1 + 2t²), el valor de f′(1) es:',
        options: ['1/3', '2/3', '4/3', '2'],
        correct: 2,
        explanation:
          'Aplicando la regla de la cadena, f′(t) = 4t/(1 + 2t²). Al evaluar en t = 1 se obtiene 4/(1 + 2) = 4/3.',
      },
      {
        id: 'qf202-u2-q2',
        domain: 'Cálculo',
        question: 'Para la curva implícita x² + xy + y² = 7, la pendiente dy/dx en el punto (1, 2) es:',
        options: ['−0,8', '+0,8', '−1,25', '−0,5'],
        correct: 0,
        explanation:
          'Derivando implícitamente: 2x + y + x·y′ + 2y·y′ = 0 ⇒ y′ = −(2x + y)/(x + 2y). En (1, 2): −4/5 = −0,8.',
      },
      {
        id: 'qf202-u2-q3',
        domain: 'Caso aplicado',
        question: 'En el modelo educativo C(t) = 20·(e^{−0,2t} − e^{−1,0t}) (t en h), ¿en qué instante se alcanza la concentración máxima C_max?',
        options: ['0,80 h', '1,61 h', '2,01 h', '5,00 h'],
        correct: 2,
        explanation:
          'Imponiendo C′(t) = 0 se obtiene e^{0,8t} = 5, de modo que t_max = ln(5)/0,8 ≈ 2,01 h.',
      },
      {
        id: 'qf202-u2-q4',
        domain: 'Interpretación',
        question: 'En una curva dosis-respuesta hiperbólica E(C) = 100·C/(2 + C), ¿por qué la respuesta cae lentamente al inicio aunque C disminuya rápido cuando C = 20?',
        options: [
          'Porque C′(t) es positiva',
          'Porque la derivada E′(C) es muy pequeña en la zona de saturación',
          'Porque el fármaco no se elimina',
          'Porque la regla de la cadena solo vale para funciones lineales',
        ],
        correct: 1,
        explanation:
          'Por regla de la cadena, dE/dt = E′(C)·C′(t). Al estar C muy por encima de K = 2, E′(C) = 200/(2+C)² es pequeña y atenúa el descenso de E.',
      },
      {
        id: 'qf202-u2-q5',
        domain: 'Conocimiento',
        question: 'Si en un punto crítico c se cumple f′(c) = 0 y f″(c) > 0, el criterio de la segunda derivada concluye que en c existe:',
        options: [
          'Un máximo local',
          'Un mínimo local',
          'Una discontinuidad de salto',
          'Una asíntota vertical',
        ],
        correct: 1,
        explanation:
          'f″(c) > 0 implica concavidad hacia arriba alrededor de c, por lo que una tangente horizontal en c corresponde a un mínimo local.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 3 · SEMANAS 9–12
  // =========================================================================
  {
    unitNumber: 3,
    weeks: 'Semanas 9–12',
    title: 'Integración: antiderivadas, sumas de Riemann, TFC y técnicas básicas',
    summary:
      'Desarrolla el cálculo integral desde la antiderivación y las sumas de Riemann hasta el teorema fundamental del cálculo (TFC), la sustitución y la integración por partes, conectando cada integral definida con áreas bajo la curva (AUC), valores promedio y acumulación neta.',
    chapters: [
      {
        title: 'Antiderivadas, sumas de Riemann, integral definida y teorema fundamental del cálculo',
        lesson: {
          goal: 'Obtener antiderivadas con constante de integración, aproximar áreas con sumas de Riemann (izquierda, derecha y punto medio), evaluar integrales definidas mediante el teorema fundamental del cálculo (TFC) e interpretar su significado dimensional y promedio.',
          opening:
            'Si la derivada permite pasar de la cantidad acumulada a la tasa instantánea (como de volumen infundido a velocidad de bomba), la integral realiza el recorrido inverso: reconstruye la acumulación total y el área bajo la curva (AUC) a partir de una función de tasa o concentración.',
          sections: [
            [
              'Antiderivadas (primitivas) e integral indefinida',
              'Una función F es antiderivada de f en un intervalo I si F′(x) = f(x) para todo x ∈ I. Como la derivada de una constante es cero, la familia completa de antiderivadas se escribe ∫ f(x) dx = F(x) + C, donde C ∈ ℝ es la constante de integración (que se fija al conocer una condición inicial, como C(0) o masa inicial).',
              'Reglas elementales: ∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C (n ≠ −1); ∫ (1/x) dx = ln|x| + C; ∫ e^{kx} dx = (1/k)·e^{kx} + C (k ≠ 0); ∫ sin(x) dx = −cos(x) + C; ∫ cos(x) dx = sin(x) + C.',
            ],
            [
              'Sumas de Riemann e integral definida',
              'Para una función continua f en [a, b], dividimos el intervalo en n subintervalos iguales de ancho Δx = (b − a)/n. Al elegir un punto muestra x_i* en cada subintervalo se forma la suma de Riemann S_n = ∑_{i=1}^n f(x_i*)·Δx. Según el punto elegido obtenemos la suma izquierda (L_n), derecha (R_n) o de punto medio (M_n).',
              'La integral definida ∫_a^b f(x) dx se define como el límite lim_{n→∞} ∑_{i=1}^n f(x_i*)·Δx cuando existe. Cuando f(x) ≥ 0, equivale al área bajo la curva; si f cambia de signo, mide el área neta con signo. Sus unidades son [unidades de f] × [unidades de x] (por ejemplo, si C(t) está en mg/L y t en h, el AUC tiene unidades mg·h/L).',
            ],
            [
              'Teorema fundamental del cálculo (TFC) y valor promedio',
              'El TFC unifica derivación e integración en dos partes. Parte 1: si f es continua en [a, b] y g(x) = ∫_a^x f(t) dt, entonces g′(x) = f(x). Parte 2 (regla de Barrow): si F es cualquier antiderivada de f continua en [a, b], entonces ∫_a^b f(x) dx = F(b) − F(a).',
              'A partir del TFC se define el valor promedio de una función continua en [a, b]: f_prom = [1/(b − a)]·∫_a^b f(x) dx. En farmacocinética, C_avg,τ = AUC_{0→τ}/τ representa la concentración plasmática promedio durante un intervalo de dosificación τ.',
            ],
          ],
          table: {
            caption: 'Comparación de sumas de Riemann, integral definida y valor promedio',
            rows: [
              ['Método / concepto', 'Expresión matemática', 'Comportamiento / unidades'],
              ['Suma izquierda (L_n)', 'Δx·∑_{i=0}^{n−1} f(x_i)', 'Subestima si f es creciente; sobrestima si es decreciente'],
              ['Suma derecha (R_n)', 'Δx·∑_{i=1}^{n} f(x_i)', 'Sobrestima si f es creciente; subestima si es decreciente'],
              ['Punto medio (M_n)', 'Δx·∑ f((x_{i−1}+x_i)/2)', 'Compensa errores lineales; suele ser más precisa'],
              ['Integral definida (TFC 2)', '∫_a^b f(t) dt = F(b) − F(a)', 'Unidades: [f]·[t] (p. ej., mg·h/L para AUC)'],
              ['Valor promedio', 'f_prom = [1/(b − a)]·∫_a^b f(t) dt', 'Mismas unidades que f (p. ej., mg/L)'],
            ],
          },
          examples: [
            [
              'Comparación numérica de sumas de Riemann (L₄, R₄, M₄) frente al TFC exacto',
              [
                'Sea f(t) = t² en [0, 4] con n = 4 subintervalos. El ancho es Δt = (4 − 0)/4 = 1 y la partición es {0, 1, 2, 3, 4}.',
                'Suma izquierda: L₄ = 1·[f(0) + f(1) + f(2) + f(3)] = 0 + 1 + 4 + 9 = 14.',
                'Suma derecha: R₄ = 1·[f(1) + f(2) + f(3) + f(4)] = 1 + 4 + 9 + 16 = 30.',
                'Suma de punto medio: M₄ = 1·[f(0,5) + f(1,5) + f(2,5) + f(3,5)] = 0,25 + 2,25 + 6,25 + 12,25 = 21.',
                'Valor exacto por TFC: ∫_0^4 t² dt = [t³/3]_0^4 = 64/3 ≈ 21,33. Como t² es estrictamente creciente en [0, 4], se verifica L₄ < M₄ < exacto < R₄.',
              ],
            ],
            [
              'Cálculo exacto de exposición parcial AUC_{0→4} mediante el TFC',
              [
                'Considere la función exponencial C(t) = 12·e^{−0,3t} (mg/L) en el intervalo [0, 4] h. Calcule AUC_{0→4} = ∫_0^4 12·e^{−0,3t} dt.',
                'Buscamos una antiderivada: F(t) = (12/−0,3)·e^{−0,3t} = −40·e^{−0,3t}. Comprobamos derivando: F′(t) = −40(−0,3)e^{−0,3t} = 12e^{−0,3t}.',
                'Evaluamos por TFC Parte 2: F(4) − F(0) = −40·e^{−1,2} − (−40·e⁰) = 40·(1 − e^{−1,2}).',
                'Con e^{−1,2} ≈ 0,3012: AUC_{0→4} ≈ 40 × 0,6988 ≈ 27,95 mg·h/L.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Determinación de la concentración promedio (C_avg) durante un intervalo posológico',
            context:
              'Un protocolo de farmacocinética educativa entrega el perfil C(t) = 40·e^{−0,5t} (mg/L) tras una dosis IV y solicita la concentración media durante las primeras 4 horas.',
            analysis:
              'El promedio aritmético simple [C(0) + C(4)]/2 = (40 + 5,41)/2 = 22,71 mg/L sobreestima la exposición porque la curva es cóncava hacia arriba (decae más rápido al inicio). La forma correcta exige el valor promedio integral.',
            decision:
              'Calcular AUC_{0→4} = ∫_0^4 40·e^{−0,5t} dt = 80(1 − e⁻²) ≈ 69,17 mg·h/L y dividir por τ = 4 h para obtener C_avg = 17,29 mg/L.',
          },
          commonErrors: [
            ['Omitir la constante +C en integrales indefinidas.', 'Recuerda que toda integral indefinida representa una familia de curvas paralelas; solo la integral definida cancela C.'],
            ['Evaluar la regla de Barrow en orden inverso: F(a) − F(b).', 'Aplica siempre límite superior menos límite inferior: F(b) − F(a).'],
            ['Reportar el área bajo la curva (AUC) en mg/L en vez de mg·h/L.', 'Multiplica siempre la unidad del eje vertical por la unidad del eje horizontal.'],
          ],
          practice: [
            ['Calcule ∫ (3x² − 4x + 5) dx y determine la antiderivada que pasa por (1, 6).', 'F(x) = x³ − 2x² + 5x + C. Condición F(1) = 6: 1 − 2 + 5 + C = 6 ⇒ C = 2. Respuesta: F(x) = x³ − 2x² + 5x + 2.'],
            ['Use el TFC Parte 1 para hallar g′(x) si g(x) = ∫_2^x √(t³ + 1) dt.', 'Dado que el integrando es continuo para t ≥ −1, por el TFC Parte 1 se cumple directamente g′(x) = √(x³ + 1).'],
            ['Para C(t) = 40·e^{−0,5t} mg/L, halle el valor promedio C_avg en [0, 4] h.', 'AUC_{0→4} = [−80e^{−0,5t}]_0^4 = 80(1 − e⁻²) ≈ 69,17 mg·h/L. Entonces C_avg = 69,17 / 4 = 20(1 − e⁻²) ≈ 17,29 mg/L.'],
          ],
          unitSummary:
            'La antiderivada revierte la derivación salvo una constante +C. Las sumas de Riemann aproximan la integral definida, que el TFC evalúa de forma exacta como F(b) − F(a). El resultado acumula producto dimensional [f]·[x], clave para calcular exposición (AUC) y concentración media (C_avg).',
          takeaway: 'Toda curva convexa de eliminación tiene un C_avg menor que el promedio simple de sus extremos.',
          feedback: 'Con el TFC claro, en el siguiente capítulo aprenderás a transformar integrales compuestas y productos mediante sustitución y partes.',
          sources: [
            ['OpenStax Calculus Volume 1 — Chapter 5: Integration', 'https://openstax.org/books/calculus-volume-1/pages/5-introduction'],
            ['OpenStax Calculus Volume 2 — Chapter 1: Integration', 'https://openstax.org/books/calculus-volume-2/pages/1-introduction'],
          ],
        },
      },
      {
        title: 'Métodos de sustitución e integración por partes e interpretación de áreas',
        lesson: {
          goal: 'Reconocer y aplicar correctamente la sustitución u (reversa de la regla de la cadena) y la integración por partes (reversa de la regla del producto), cuidando el cambio de límites e interpretando áreas entre curvas y momentos temporales.',
          opening:
            'Cuando un integrando incluye el producto de una función compuesta por la derivada de su argumento, o el producto de un polinomio por una exponencial como t·e^{−kt} (típico del área bajo la curva de primer momento, AUMC), las reglas inmediatas no bastan.',
          sections: [
            [
              'Método de sustitución (cambio de variable u)',
              'La sustitución u invierte la regla de la cadena: ∫ f(g(x))·g′(x) dx = ∫ f(u) du, haciendo u = g(x) y du = g′(x) dx. En integrales definidas hay dos caminos equivalentes y seguros: (a) cambiar también los límites de integración de x = a, b a u = g(a), g(b) y no volver a x; o (b) calcular la primitiva indefinida, restituir u = g(x) y evaluar en los límites originales a y b.',
              'Jamás mezcles la variable u con los límites originales de x: es una de las causas más frecuentes de error numérico en exámenes de cálculo.',
            ],
            [
              'Integración por partes',
              'Al integrar la regla del producto d(u·v) = u dv + v du se obtiene la fórmula de integración por partes: ∫ u dv = u·v − ∫ v du (y en integral definida: ∫_a^b u dv = [u·v]_a^b − ∫_a^b v du). La elección de u busca simplificar la nueva integral ∫ v du.',
              'Una guía práctica (no rígida) para elegir u es el orden de prioridad LIATE (Logarítmicas, Inversas trigonométricas, Algebraicas/polinomios, Trigonométricas, Exponenciales). Por ejemplo, en ∫ t·e^{−0,5t} dt se elige u = t (al derivar baja a 1) y dv = e^{−0,5t} dt (se integra fácilmente).',
            ],
            [
              'Área entre curvas y primer momento temporal (AUMC)',
              'Para dos curvas continuas f(x) ≥ g(x) en [a, b], el área comprendida es ∫_a^b [f(x) − g(x)] dx; si se cruzan, es obligatorio dividir el intervalo en los puntos de intersección. En farmacocinética, la integral ∫_0^∞ t·C(t) dt (llamada AUMC, en mg·h²/L) se resuelve precisamente por partes cuando C(t) es exponencial y permite estimar el tiempo medio de residencia MRT = AUMC / AUC.',
            ],
          ],
          table: {
            caption: 'Guía de decisión entre sustitución u e integración por partes',
            rows: [
              ['Estructura del integrando', 'Técnica indicada', 'Ejemplo típico'],
              ['f(g(x))·g′(x)', 'Sustitución u = g(x)', '6t·e^{−0,5t²} con u = −0,5t²'],
              ['g′(x) / g(x)', 'Sustitución u = g(x)', '2t / (1 + t²) → ln(1 + t²)'],
              ['Polinomio × Exponencial', 'Partes (u = polinomio)', 't·e^{−kt} (cálculo de AUMC)'],
              ['Polinomio × Logaritmo / ln(x)', 'Partes (u = ln x)', '∫ ln(x) dx = x·ln(x) − x + C'],
              ['Dos curvas que se cruzan', 'Partir en el cruce', '∫ |C_A(t) − C_B(t)| dt'],
            ],
          },
          examples: [
            [
              'Integral definida por sustitución u con cambio de límites',
              [
                'Evalúe I = ∫_0^2 6t·e^{−0,5t²} dt.',
                'Definimos u = −0,5t², entonces du = −t dt ⇒ t dt = −du.',
                'Cambiamos los límites: cuando t = 0 ⇒ u = 0; cuando t = 2 ⇒ u = −0,5(4) = −2.',
                'Reescribimos íntegramente en u: I = ∫_0^{−2} 6·e^u·(−du) = 6·∫_{−2}^0 e^u du = 6·[e⁰ − e^{−2}] = 6·(1 − e^{−2}) ≈ 6 × 0,8647 ≈ 5,19.',
              ],
            ],
            [
              'Integración por partes para un primer momento temporal parcial',
              [
                'Calcule J = ∫_0^4 t·e^{−0,5t} dt (base para AUMC_{0→4}).',
                'Elegimos u = t ⇒ du = dt, y dv = e^{−0,5t} dt ⇒ v = −2e^{−0,5t}.',
                'Aplicamos partes: J = [−2t·e^{−0,5t}]_0^4 − ∫_0^4 (−2e^{−0,5t}) dt = [−2t·e^{−0,5t}]_0^4 + 2·[−2e^{−0,5t}]_0^4.',
                'Unificamos la primitiva: F(t) = −2t·e^{−0,5t} − 4e^{−0,5t} = −2e^{−0,5t}(t + 2).',
                'Evaluamos: F(4) − F(0) = −2e^{−2}(6) − [−2(1)(2)] = 4 − 12e^{−2} ≈ 4 − 1,6240 ≈ 2,38.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Diferencia neta frente a área total entre dos formulaciones bioequivalentes',
            context:
              'Un informe compara dos perfiles de concentración C_A(t) y C_B(t) en [0, 6] h que se cruzan en t = 3 h (primero domina A y luego domina B). Un analista integra ∫_0^6 [C_A(t) − C_B(t)] dt y concluye que las curvas son «casi idénticas» porque el resultado es cercano a 0.',
            analysis:
              'La integral con signo cancela las diferencias positivas (en [0, 3]) con las negativas (en [3, 6]). Un valor neto cercano a cero indica áreas totales parecidas (AUC similares), pero NO que las curvas coincidan instante a instante.',
            decision:
              'Para medir discrepancia punto a punto, calcular el área absoluta ∫_0^6 |C_A(t) − C_B(t)| dt dividiendo la integral en el cruce t = 3 h, y comparar además C_max y t_max por separado.',
          },
          commonErrors: [
            ['Dejar los límites de integración de x después de cambiar la variable a u.', 'O bien conviertes ambos límites usando u = g(x), o bien regresas a la variable x antes de evaluar.'],
            ['Olvidar el signo negativo en −∫ v du al aplicar integración por partes.', 'Anota explícitamente la plantilla u·v − ∫ v du antes de reemplazar u, v y du, y cuida los signos de v cuando v es negativa.'],
            ['Invertir el orden f − g al calcular área entre curvas que se cruzan.', 'Halla los cruces resolviendo f(x) = g(x) e integra cada subtramo con la curva superior menos la inferior.'],
          ],
          practice: [
            ['Calcule ∫_0^1 [2x / (1 + x²)] dx usando sustitución u.', 'Sea u = 1 + x², du = 2x dx. Límites: x = 0 → u = 1; x = 1 → u = 2. Integral: ∫_1^2 (1/u) du = [ln|u|]_1^2 = ln(2) − ln(1) = ln(2) ≈ 0,693.'],
            ['Halle la antiderivada ∫ ln(x) dx (x > 0) por integración por partes.', 'Elegimos u = ln(x) (du = dx/x) y dv = dx (v = x). Luego ∫ ln(x) dx = x·ln(x) − ∫ x·(1/x) dx = x·ln(x) − x + C. Verificación: d/dx[x ln x − x] = ln x + 1 − 1 = ln x.'],
            ['Calcule el área encerrada entre f(x) = 4 − x² y g(x) = x² en el intervalo [−√2, √2].', 'Cortes: 4 − x² = x² ⇒ 2x² = 4 ⇒ x = ±√2. En (−√2, √2), f(x) ≥ g(x). Área = ∫_{−√2}^{√2} (4 − 2x²) dx = 2·[4x − (2/3)x³]_0^{√2} = 2·[4√2 − (4/3)√2] = (16√2)/3 ≈ 7,54.'],
          ],
          unitSummary:
            'La sustitución u revierte la regla de la cadena y exige coherencia entre diferencial y límites. La integración por partes (∫ u dv = uv − ∫ v du) resuelve productos como t·e^{−kt}, esenciales para calcular AUMC. Al comparar dos curvas de concentración, se debe distinguir el área neta con signo del área absoluta entre ellas.',
          takeaway: 'En un cambio de variable definido, actualiza siempre los límites o vuelve a la variable original antes de evaluar.',
          feedback: 'Estas técnicas te permiten abordar integrales impropias, fracciones parciales y ecuaciones diferenciales en la Unidad 4.',
          sources: [
            ['OpenStax Calculus Volume 1 — Chapter 6: Applications of Integration', 'https://openstax.org/books/calculus-volume-1/pages/6-introduction'],
            ['OpenStax Calculus Volume 2 — Chapter 3: Techniques of Integration', 'https://openstax.org/books/calculus-volume-2/pages/3-introduction'],
          ],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf202-u3-q1',
        domain: 'Cálculo',
        question: 'Para f(t) = t² en [0, 4] con n = 4 subintervalos (Δt = 1), la suma de Riemann izquierda L₄ vale:',
        options: ['14', '21', '21,33', '30'],
        correct: 0,
        explanation:
          'L₄ = 1·[0² + 1² + 2² + 3²] = 0 + 1 + 4 + 9 = 14. Subestima la integral exacta (64/3 ≈ 21,33) porque t² es creciente.',
      },
      {
        id: 'qf202-u3-q2',
        domain: 'Conocimiento',
        question: 'Si g(x) = ∫_2^x √(t³ + 1) dt, por el Teorema Fundamental del Cálculo (Parte 1) su derivada g′(x) es:',
        options: ['√(x³ + 1) − 3', '√(x³ + 1)', '3x² / [2√(x³ + 1)]', '0'],
        correct: 1,
        explanation:
          'La Parte 1 del TFC establece directamente que d/dx [∫_a^x f(t) dt] = f(x) cuando f es continua.',
      },
      {
        id: 'qf202-u3-q3',
        domain: 'Cálculo',
        question: 'La integral definida ∫_0^1 [2x/(1 + x²)] dx es igual a:',
        options: ['1/2', 'ln(2)', '1', '2·ln(2)'],
        correct: 1,
        explanation:
          'Haciendo u = 1 + x² (du = 2x dx), los límites pasan de [0, 1] a [1, 2], dando ∫_1^2 (1/u) du = ln(2) − ln(1) = ln(2).',
      },
      {
        id: 'qf202-u3-q4',
        domain: 'Interpretación',
        question: 'En farmacocinética, si C(t) está en mg/L y el tiempo t en horas, las unidades del área bajo la curva AUC = ∫ C(t) dt son:',
        options: ['mg/L', 'mg/(L·h)', 'mg·h/L', 'L/h'],
        correct: 2,
        explanation:
          'La integral acumula el producto dimensional de la ordenada por la abscisa: (mg/L) × h = mg·h/L.',
      },
      {
        id: 'qf202-u3-q5',
        domain: 'Caso aplicado',
        question: 'Al comparar dos curvas de concentración que se cruzan en t = 3 h, ∫_0^6 [C_A(t) − C_B(t)] dt ≈ 0 significa que:',
        options: [
          'Las dos curvas son idénticas en cada instante',
          'Las áreas totales bajo ambas curvas en [0, 6] son similares, aunque pudieron diferir en signo antes y después de t = 3 h',
          'C_A y C_B tienen necesariamente la misma C_max',
          'Hubo un error de cálculo imposible de evitar',
        ],
        correct: 1,
        explanation:
          'La integral neta cancela regiones donde C_A > C_B con regiones donde C_B > C_A; para medir la discrepancia total punto a punto se integra |C_A − C_B|.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 4 · SEMANAS 13–16
  // =========================================================================
  {
    unitNumber: 4,
    weeks: 'Semanas 13–16',
    title: 'Aplicaciones e integración farmacéutica: impropias, métodos numéricos y EDO',
    summary:
      'Integra las herramientas del semestre en problemas reales de modelación científica y farmacéutica: integrales impropias para AUC_{0→∞}, fracciones parciales, aproximación numérica (trapecios y Simpson 1/3) sobre datos experimentales discretos, e introducción a las ecuaciones diferenciales ordinarias de primer orden.',
    chapters: [
      {
        title: 'Integrales impropias, fracciones parciales y aproximación numérica (trapecios y Simpson)',
        lesson: {
          curve: 'exposure',
          goal: 'Evaluar integrales impropias mediante límites determinando convergencia o divergencia, descomponer funciones racionales en fracciones parciales y estimar AUC sobre datos experimentales discretos usando las reglas de los trapecios y de Simpson 1/3.',
          opening:
            'En la práctica clínica y de laboratorio rara vez disponemos de una fórmula analítica cerrada para C(t) ni medimos hasta el infinito: tomamos muestras discretas cada cierto tiempo y debemos estimar tanto el área medida como la cola remanente hasta t → ∞.',
          sections: [
            [
              'Integrales impropias y convergencia',
              'Una integral impropia de tipo I posee al menos un límite de integración infinito y se define siempre como un límite: ∫_a^∞ f(x) dx = lim_{b→∞} ∫_a^b f(x) dx. Si el límite existe y es un número real finito, la integral converge; en caso contrario (∞, −∞ o no existe), diverge. Las p-integrales ∫_1^∞ (1/xᵖ) dx son referencia clásica: convergen si y solo si p > 1.',
              'En farmacocinética, la exposición total desde la administración hasta la eliminación completa es una integral impropia: AUC_{0→∞} = ∫_0^∞ C(t) dt. Para una eliminación exponencial C(t) = C₀·e^{−k_e·t} (k_e > 0), la integral converge a C₀/k_e (mg·h/L), y el aclaramiento plasmático (clearance) tras un bolo IV se relaciona directamente mediante CL = Dosis / AUC_{0→∞} (L/h).',
            ],
            [
              'Descomposición en fracciones parciales',
              'Para integrar funciones racionales propias P(x)/Q(x) (grado(P) < grado(Q)) cuyo denominador se factoriza en factores lineales distintos (x − r₁)(x − r₂), se descompone en suma de fracciones simples: A/(x − r₁) + B/(x − r₂). Los coeficientes se obtienen reduciendo a común denominador y evaluando o igualando coeficientes, transformando una integral compleja en suma directa de logaritmos naturales.',
            ],
            [
              'Aproximación numérica: regla de los trapecios y regla de Simpson 1/3',
              'Cuando solo conocemos valores discretos (t_i, C_i) espaciados uniformemente con paso h = Δt (como en el gráfico interactivo «Dos perfiles de concentración» con t = 0, 1, 2, 3, 4, 5, 6 h), la regla compuesta de los trapecios aproxima cada tramo por una recta: T_n = (h/2)·[y₀ + 2y₁ + 2y₂ + … + 2y_{n−1} + y_n]. Es exactamente el algoritmo estándar de AUC trapezoidal lineal en farmacocinética.',
              'La regla de Simpson 1/3 requiere un número par de subintervalos iguales (n par) y ajusta arcos de parábola por cada par de subintervalos: S_n = (h/3)·[y₀ + 4y₁ + 2y₂ + 4y₃ + … + 4y_{n−1} + y_n]. Para funciones suaves suele ofrecer mayor exactitud que los trapecios con el mismo paso h.',
            ],
          ],
          table: {
            caption: 'Comparación de técnicas avanzadas de integración y estimación numérica de AUC',
            rows: [
              ['Método', 'Fórmula / criterio', 'Requisito / aplicación principal'],
              ['Impropia tipo I', 'lim_{b→∞} ∫_a^b f(t) dt', 'AUC_{0→∞} = C₀/k_e para k_e > 0'],
              ['Fracciones parciales', 'A/(t − r₁) + B/(t − r₂)', 'Funciones racionales propias; da logaritmos'],
              ['Trapecios compuestos', '(h/2)·[y₀ + 2∑y_interm + y_n]', 'Cualquier n ≥ 1; estándar en datos de C(t)'],
              ['Simpson 1/3', '(h/3)·[y₀ + 4∑y_impar + 2∑y_par + y_n]', 'Requiere n PAR y paso h uniforme'],
              ['Aclaramiento IV', 'CL = Dosis / AUC_{0→∞}', 'Unidades: mg / (mg·h/L) = L/h'],
            ],
          },
          examples: [
            [
              'Integral impropia AUC_{0→∞} y estimación de aclaramiento (CL)',
              [
                'Tras un bolo IV de D = 500 mg, un modelo educativo monoexponencial arroja C(t) = 25·e^{−0,25t} (mg/L, t en h). Calcule AUC_{0→∞} y CL.',
                'Escribimos el límite: AUC_{0→∞} = lim_{b→∞} ∫_0^b 25·e^{−0,25t} dt = lim_{b→∞} [−100·e^{−0,25t}]_0^b = lim_{b→∞} 100·(1 − e^{−0,25b}).',
                'Como 0,25 > 0, e^{−0,25b} → 0 cuando b → ∞, por lo que la integral converge a AUC_{0→∞} = 100 mg·h/L.',
                'Aclaramiento: CL = 500 mg / (100 mg·h/L) = 5,0 L/h.',
              ],
            ],
            [
              'Fracciones parciales y cálculo numérico (trapecios y Simpson 1/3) en el gráfico interactivo',
              [
                'Parte A (Fracciones parciales): Evalúe ∫_0^2 1/[(t + 1)(t + 2)] dt. Escribimos 1/[(t+1)(t+2)] = A/(t+1) + B/(t+2) ⇒ 1 = A(t+2) + B(t+1). Con t = −1 ⇒ A = 1; con t = −2 ⇒ B = −1. Integramos: [ln(t+1) − ln(t+2)]_0^2 = [ln((t+1)/(t+2))]_0^2 = ln(3/4) − ln(1/2) = ln(1,5) ≈ 0,4055.',
                'Parte B (Numérico sobre Perfil A del gráfico): puntos (0,0), (1,4), (2,8), (3,4), (4,2), (5,1), (6,0), con h = 1 h y n = 6 (par).',
                'Trapecios: T₆ = (1/2)·[0 + 2(4 + 8 + 4 + 2 + 1) + 0] = (1/2)·[38] = 19,0 mg·h/L.',
                'Simpson 1/3: S₆ = (1/3)·[0 + 4(4) + 2(8) + 4(4) + 2(2) + 4(1) + 0] = (1/3)·[16 + 16 + 16 + 4 + 4] = 56/3 ≈ 18,67 mg·h/L.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Comparación de dos perfiles de concentración del gráfico con igual AUC trapezoidal',
            context:
              'En el gráfico interactivo «Dos perfiles de concentración», el Perfil A [0, 4, 8, 4, 2, 1, 0] y el Perfil B [0, 2, 3, 4, 5, 4, 2] tienen exactamente la misma AUC trapezoidal en [0, 6] h (T₆,A = 19,0 mg·h/L y T₆,B = 19,0 mg·h/L), pero el Perfil B aún vale 2 mg/L en t = 6 h.',
            analysis:
              'Aunque ambos perfiles acumulan igual exposición parcial en [0, 6] h por trapecios, sus formas difieren drásticamente: A alcanza un pico alto (8 mg/L a las 2 h) y cae a 0 mg/L; B tiene un pico menor (5 mg/L a las 4 h) y mantiene cola pendiente por encima de 0 después de las 6 h (por Simpson, S₆,A = 18,67 frente a S₆,B = 19,33 mg·h/L).',
            decision:
              'No reportar únicamente AUC_{0→6} para concluir equivalencia: reportar siempre C_max, t_max, la regla numérica empleada y estimar la cola residual más allá del último muestreo (AUC_{t_últ→∞}) cuando C(t_últ) > 0.',
          },
          commonErrors: [
            ['Evaluar ∫_a^∞ f(x) dx sustituyendo el símbolo ∞ como si fuera un número real.', 'Siempre reescribe la integral como lim_{b→∞} ∫_a^b f(x) dx y verifica la existencia finita del límite.'],
            ['Aplicar la regla de Simpson 1/3 cuando el número de subintervalos n es impar o el paso h no es uniforme.', 'Verifica antes que h sea constante y n sea par; si no lo es, utiliza trapecios o combina tramos adecuadamente.'],
            ['Olvidar el factor 2 en los puntos interiores de trapecios o intercambiar los pesos 4 y 2 en Simpson.', 'Recuerda: trapecios es 1, 2, 2, …, 2, 1; Simpson empieza y termina en 1 y alterna 4, 2, 4, …, 4.'],
          ],
          practice: [
            ['Determine si converge ∫_1^∞ (1/t²) dt y calcule su valor si converge.', 'lim_{b→∞} [−1/t]_1^b = lim_{b→∞} (−1/b + 1) = 1. Converge a 1 (coincide con criterio p = 2 > 1).'],
            ['Calcule AUC_{0→∞} y CL si se administran 400 mg IV y C(t) = 20·e^{−0,25t} mg/L.', 'AUC_{0→∞} = 20/0,25 = 80 mg·h/L. Aclaramiento CL = 400 mg / (80 mg·h/L) = 5,0 L/h.'],
            ['Aplique la regla de los trapecios y Simpson 1/3 al Perfil B [0, 2, 3, 4, 5, 4, 2] en [0, 6] h (h = 1 h).', 'Trapecios: T₆ = (1/2)[0 + 2(2+3+4+5+4) + 2] = (1/2)[38] = 19,0 mg·h/L. Simpson: S₆ = (1/3)[0 + 4(2) + 2(3) + 4(4) + 2(5) + 4(4) + 2] = (1/3)[58] ≈ 19,33 mg·h/L.'],
          ],
          unitSummary:
            'Las integrales impropias tipo I se evalúan mediante límites y fundamentan AUC_{0→∞} y el aclaramiento CL. Las fracciones parciales descomponen cocientes racionales en logaritmos. Sobre datos discretos experimentales, trapecios (cualquier n) y Simpson 1/3 (n par y paso uniforme) permiten estimar AUC con rigor numérico.',
          takeaway: 'Dos curvas pueden compartir la misma AUC_{0→6} trapezoidal y diferir por completo en C_max, t_max y cola residual.',
          feedback: 'En el capítulo final integrarás derivadas e integrales en ecuaciones diferenciales de primer orden para modelar eliminación e infusión.',
          sources: [
            ['OpenStax Calculus Volume 2 — Chapter 3: Techniques of Integration', 'https://openstax.org/books/calculus-volume-2/pages/3-introduction'],
            ['MIT OpenCourseWare 18.01SC — Single Variable Calculus', 'https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/'],
          ],
        },
      },
      {
        title: 'Introducción a ecuaciones diferenciales y modelos educativos de eliminación y exposición',
        lesson: {
          goal: 'Clasificar y resolver ecuaciones diferenciales ordinarias (EDO) de primer orden separables y lineales con condición inicial, y aplicar los modelos resultantes a eliminación exponencial, infusión intravenosa continua y tiempo al estado estacionario.',
          opening:
            'Una ecuación diferencial traduce directamente una ley física o farmacológica: «la rapidez de eliminación de un fármaco es proporcional a la cantidad presente». Al resolverla se obtienen las curvas exponenciales que recorrieron todo este semestre.',
          sections: [
            [
              'Concepto de EDO de primer orden, problema de valor inicial y variables separables',
              'Una ecuación diferencial ordinaria (EDO) de primer orden vincula una función incógnita y(t), su primera derivada dy/dt y la variable independiente t. Un problema de valor inicial (PVI) agrega una condición puntual y(t₀) = y₀ que fija una única solución particular a partir de la familia general (fijando la constante de integración).',
              'Una EDO es separable si puede escribirse como dy/dt = g(t)·h(y). Para h(y) ≠ 0 se agrupan variables (1/h(y)) dy = g(t) dt y se integran ambos miembros por separado, despejando y(t) si es posible y aplicando la condición inicial y(t₀) = y₀.',
            ],
            [
              'Eliminación de orden 0 frente a orden 1',
              'Cuando la tasa de pérdida es constante, dC/dt = −k₀ (orden 0, típico de procesos saturados), integrar produce un descenso lineal: C(t) = C₀ − k₀·t (válido mientras C ≥ 0). Cuando la tasa es proporcional a la concentración presente, dC/dt = −k_e·C (orden 1, el modelo lineal estándar), separar variables (1/C) dC = −k_e dt conduce a ln(C/C₀) = −k_e·t ⇒ C(t) = C₀·e^{−k_e·t}, con vida media constante t₁/₂ = ln(2)/k_e independiente de C₀.',
            ],
            [
              'EDO lineal de primer orden: modelo de infusión IV continua',
              'Una EDO lineal de primer orden tiene la forma dy/dt + P(t)·y = Q(t) y se resuelve mediante el factor integrante μ(t) = e^{∫ P(t) dt}, multiplicando toda la ecuación para reconocer la derivada de un producto d/dt[μ(t)·y] = μ(t)·Q(t).',
              'En una infusión intravenosa a velocidad constante R₀ (mg/h) con volumen de distribución V_d (L) y constante de eliminación k_e (h⁻¹), el balance de masa es dC/dt = R₀/V_d − k_e·C, es decir dC/dt + k_e·C = R₀/V_d. Con condición inicial C(0) = 0, el factor integrante μ(t) = e^{k_e·t} arroja la solución exacta: C(t) = C_ss·(1 − e^{−k_e·t}), donde C_ss = R₀/(V_d·k_e) = R₀/CL es la concentración en estado estacionario (alcanzada asintóticamente cuando t → ∞: en 1 t₁/₂ se alcanza 50 %, en 4 t₁/₂ el 93,75 % y en 5 t₁/₂ el 96,88 %).',
            ],
          ],
          table: {
            caption: 'Modelos fundamentales de EDO de primer orden en farmacocinética educativa',
            rows: [
              ['Modelo', 'Ecuación diferencial (PVI)', 'Solución analítica y propiedad clave'],
              ['Eliminación orden 0', 'dC/dt = −k₀, C(0) = C₀', 'C(t) = C₀ − k₀·t (descenso lineal; t₁/₂ = C₀/(2k₀))'],
              ['Eliminación orden 1', 'dC/dt = −k_e·C, C(0) = C₀', 'C(t) = C₀·e^{−k_e·t} (t₁/₂ = ln(2)/k_e constante)'],
              ['Infusión IV continua', 'dC/dt + k_e·C = R₀/V_d, C(0) = 0', 'C(t) = C_ss(1 − e^{−k_e·t}), C_ss = R₀/CL'],
              ['Factor integrante lineal', 'y′ + P(t)y = Q(t)', 'μ(t) = e^{∫ P(t) dt}; d(μy)/dt = μQ'],
              ['Estado estacionario', 't = n·t₁/₂ (infusión IV)', 'n=1: 50 %; n=4: 93,75 %; n=5: 96,88 % de C_ss'],
            ],
          },
          examples: [
            [
              'Resolución paso a paso de una EDO de infusión intravenosa continua',
              [
                'Considere una infusión educativa con R₀ = 40 mg/h, V_d = 20 L, k_e = 0,2 h⁻¹ y C(0) = 0 mg/L. Modele y resuelva C(t), y calcule C_ss, t₁/₂, C(5 h) y C(4·t₁/₂).',
                'Planteamiento: dC/dt + 0,2·C = 40/20 = 2 (mg/(L·h)).',
                'Factor integrante: μ(t) = e^{∫ 0,2 dt} = e^{0,2t}. Multiplicando: d/dt[C·e^{0,2t}] = 2·e^{0,2t}.',
                'Integramos: C(t)·e^{0,2t} = 10·e^{0,2t} + K ⇒ C(t) = 10 + K·e^{−0,2t}. Con C(0) = 0 ⇒ 0 = 10 + K ⇒ K = −10.',
                'Solución particular: C(t) = 10·(1 − e^{−0,2t}) mg/L. Por tanto C_ss = 10 mg/L y t₁/₂ = ln(2)/0,2 ≈ 3,47 h.',
                'Evaluación: C(5) = 10(1 − e⁻¹) ≈ 6,32 mg/L; C(4·t₁/₂) = 10(1 − 0,5⁴) = 10(0,9375) = 9,375 mg/L (93,75 % de C_ss).',
              ],
            ],
            [
              'Solución de una EDO separable con condición inicial',
              [
                'Resuelva dy/dt = −0,25·y con y(0) = 80 unidades y determine el instante t en que y(t) = 20 unidades.',
                'Separamos variables (y > 0): (1/y) dy = −0,25 dt.',
                'Integramos ambos lados: ln(y) = −0,25t + K₁ ⇒ y(t) = C·e^{−0,25t}.',
                'Aplicamos y(0) = 80 ⇒ C = 80, de modo que y(t) = 80·e^{−0,25t}.',
                'Buscamos y(t) = 20: 20/80 = 0,25 = e^{−0,25t} ⇒ −0,25t = ln(0,25) = −2·ln(2) ⇒ t = 8·ln(2) ≈ 5,55 unidades de tiempo (equivalente a 2 vidas medias).',
              ],
            ],
          ],
          applicationCase: {
            title: 'Integración del cálculo en una infusión continua: tiempo para alcanzar meseta sin dosis de carga',
            context:
              'Un modelo educativo de infusión IV (R₀ = 40 mg/h, CL = 4 L/h, t₁/₂ = 3,47 h) se inicia sin dosis de carga. Se espera evaluar si en t = 5 h ya se ha alcanzado la concentración objetivo estacionaria C_ss = 10 mg/L.',
            analysis:
              'La solución de la EDO lineal muestra que a las 5 h apenas se alcanza C(5) = 6,32 mg/L (63,2 % de C_ss). Se requieren entre 4 y 5 vidas medias (13,9 a 17,3 h) para acercarse a >93 % de la meseta únicamente por infusión constante.',
            decision:
              'Usar la solución analítica C(t) = C_ss(1 − e^{−k_e·t}) para distinguir entre el valor asintótico (lim_{t→∞} C(t) = C_ss) y la fracción realmente alcanzada a un tiempo t dado. Nota educativa: los modelos clínicos reales requieren supervisión profesional.',
          },
          commonErrors: [
            ['Integrar dC/dt = −k_e·C como C(t) = −(k_e/2)·C² + K tratando C como variable independiente.', 'Separa variables correctamente: el término k_e·C depende de C, por lo que pasa dividiendo como (1/C) dC = −k_e dt.'],
            ['Olvidar multiplicar el lado derecho Q(t) por el factor integrante μ(t).', 'Multiplica absolutamente todos los términos de la EDO normalizada por μ(t) antes de integrar.'],
            ['Afirmar que C(t) alcanza exactamente C_ss en tiempo finito en una infusión de primer orden.', 'La curva se aproxima asintóticamente a C_ss; en la práctica se emplea el criterio de 4 a 5 vidas medias (≈ 94 % a 97 %).'],
          ],
          practice: [
            ['En dC/dt + 0,2C = 2 con C(0) = 0, compruebe por sustitución directa que C(t) = 10(1 − e^{−0,2t}) satisface tanto la EDO como la condición inicial.', 'Derivando: C′(t) = 2e^{−0,2t}. Sustituyendo en el lado izquierdo: 2e^{−0,2t} + 0,2·10(1 − e^{−0,2t}) = 2e^{−0,2t} + 2 − 2e^{−0,2t} = 2 (coincide). Además C(0) = 10(1 − 1) = 0 (coincide).'],
            ['Para un fármaco con R₀ = 60 mg/h y CL = 4 L/h en infusión IV continua (C(0) = 0), calcule C_ss y la concentración tras 1 vida media.', 'C_ss = R₀/CL = 60/4 = 15 mg/L. Tras 1 vida media (e^{−k_e·t₁/₂} = 0,5): C(t₁/₂) = 15(1 − 0,5) = 7,5 mg/L.'],
            ['Dada la EDO de orden 0 dC/dt = −2 mg/(L·h) con C(0) = 12 mg/L, halle C(t) e indique cuándo llega a 0.', 'Integrando directamente: C(t) = 12 − 2t mg/L. Llega a 0 cuando 12 − 2t = 0 ⇒ t = 6 h (dominio físico válido: 0 ≤ t ≤ 6 h).'],
          ],
          unitSummary:
            'Las EDO de primer orden conectan todo el cálculo diferencial e integral con la modelación científica: separación de variables genera el decaimiento exponencial de orden 1, el factor integrante resuelve la infusión IV continua C(t) = C_ss(1 − e^{−k_e·t}) y los límites al infinito confirman la meseta C_ss = R₀/CL.',
          takeaway: 'En una infusión IV lineal, el tiempo para acercarse al estado estacionario depende exclusivamente de t₁/₂, no de R₀.',
          feedback: 'Completaste QF-202: ahora posees las bases analíticas para Física General, Fisicoquímica y Farmacocinética.',
          sources: [
            ['OpenStax Calculus Volume 2 — Chapter 4: Introduction to Differential Equations', 'https://openstax.org/books/calculus-volume-2/pages/4-introduction'],
            ['MIT OpenCourseWare 18.01SC — Single Variable Calculus', 'https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/'],
            ['Universidad de Chile — Química y Farmacia (malla curricular)', 'https://quimica.uchile.cl/carreras/4977/quimica-y-farmacia'],
          ],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf202-u4-q1',
        domain: 'Cálculo',
        question: 'El valor de la integral impropia ∫_0^∞ 25·e^{−0,25t} dt es:',
        options: ['6,25', '25', '100', 'Diverge'],
        correct: 2,
        explanation:
          'lim_{b→∞} [−100·e^{−0,25t}]_0^b = lim_{b→∞} 100(1 − e^{−0,25b}) = 100. Converge porque el exponente tiene coeficiente negativo.',
      },
      {
        id: 'qf202-u4-q2',
        domain: 'Cálculo',
        question: 'Para el perfil discreto t = [0, 1, 2, 3, 4, 5, 6] h y C = [0, 4, 8, 4, 2, 1, 0] mg/L, la regla de los trapecios entrega AUC_{0→6} igual a:',
        options: ['15,0 mg·h/L', '18,67 mg·h/L', '19,0 mg·h/L', '38,0 mg·h/L'],
        correct: 2,
        explanation:
          'Con h = 1 h: T₆ = (1/2)[0 + 2(4 + 8 + 4 + 2 + 1) + 0] = 38/2 = 19,0 mg·h/L.',
      },
      {
        id: 'qf202-u4-q3',
        domain: 'Conocimiento',
        question: '¿Qué requisito adicional exige la regla compuesta de Simpson 1/3 respecto de la regla de los trapecios?',
        options: [
          'Que la función sea lineal en todo el intervalo',
          'Que el número de subintervalos n sea par (además de paso uniforme h)',
          'Que la integral sea impropia',
          'Que todos los valores de y sean negativos',
        ],
        correct: 1,
        explanation:
          'Simpson 1/3 ajusta parábolas sobre pares consecutivos de subintervalos, por lo que requiere n par y espaciado uniforme h.',
      },
      {
        id: 'qf202-u4-q4',
        domain: 'Cálculo',
        question: 'En la infusión IV continua dC/dt = R₀/V_d − k_e·C con C(0) = 0, si R₀ = 60 mg/h y CL = 4 L/h, la concentración estacionaria C_ss y C(t₁/₂) son:',
        options: [
          'C_ss = 15 mg/L y C(t₁/₂) = 7,5 mg/L',
          'C_ss = 240 mg/L y C(t₁/₂) = 120 mg/L',
          'C_ss = 15 mg/L y C(t₁/₂) = 15 mg/L',
          'C_ss = 4 mg/L y C(t₁/₂) = 2 mg/L',
        ],
        correct: 0,
        explanation:
          'C_ss = R₀/CL = 60/4 = 15 mg/L. Tras una vida media, e^{−k_e·t₁/₂} = 0,5, por lo que C(t₁/₂) = 15(1 − 0,5) = 7,5 mg/L.',
      },
      {
        id: 'qf202-u4-q5',
        domain: 'Interpretación',
        question: 'En un modelo de infusión IV de primer orden sin dosis de carga, ¿de qué parámetro depende el tiempo necesario para alcanzar ~94 % (4 t₁/₂) del estado estacionario C_ss?',
        options: [
          'Solo de la velocidad de infusión R₀',
          'De la vida media t₁/₂ (inversamente proporcional a k_e)',
          'Del número de gotas del matraz',
          'De si la concentración inicial es 0 o no únicamente por R₀',
        ],
        correct: 1,
        explanation:
          'La fracción alcanzada es 1 − e^{−k_e·t} = 1 − 0,5^{t/t₁/₂}, que depende únicamente de cuántas vidas medias han transcurrido.',
      },
    ],
  },
];

// =========================================================================
// EXAMEN SEMESTRAL INTEGRADOR · 12 PREGUNTAS (4 DOMINIOS)
// =========================================================================
export const QF202_FINAL_EXAM: EvalQuestion[] = [
  {
    id: 'qf202-ex-q1',
    domain: 'Cálculo',
    question: 'Evalúe lim_{x→2} (x² − 5x + 6)/(x − 2):',
    options: ['−1', '0', '1', 'No existe'],
    correct: 0,
    explanation:
      'Factorizando x² − 5x + 6 = (x − 2)(x − 3) y cancelando (x − 2) para x ≠ 2, queda lim_{x→2} (x − 3) = −1.',
  },
  {
    id: 'qf202-ex-q2',
    domain: 'Conocimiento',
    question: '¿Cuál de las siguientes afirmaciones sobre continuidad y derivabilidad es siempre verdadera?',
    options: [
      'Toda función continua en a es derivable en a',
      'Toda función derivable en a es continua en a',
      'Si f(a) existe, f es continua en a',
      'Un vértice como |x| en x = 0 tiene derivada igual a 0',
    ],
    correct: 1,
    explanation:
      'Derivabilidad en a implica necesariamente continuidad en a. El recíproco es falso (contraejemplo clásico: |x| en x = 0).',
  },
  {
    id: 'qf202-ex-q3',
    domain: 'Interpretación',
    question: 'En el gráfico de dosis repetidas cada 2 h, la discontinuidad en t = 2 h es de tipo:',
    options: ['Evitable', 'De salto finito', 'Infinita (asíntota vertical)', 'Continua por ambos lados'],
    correct: 1,
    explanation:
      'El límite por la izquierda (valle) y por la derecha (pico tras la dosis) son ambos finitos pero distintos, lo que define una discontinuidad de salto.',
  },
  {
    id: 'qf202-ex-q4',
    domain: 'Cálculo',
    question: 'Si C(t) = 16·e^{−0,25t} (mg/L, t en h), la tasa instantánea inicial C′(0) es:',
    options: ['−16 mg/(L·h)', '−4 mg/(L·h)', '+4 mg/(L·h)', '−0,25 mg/(L·h)'],
    correct: 1,
    explanation:
      'C′(t) = 16·(−0,25)·e^{−0,25t} = −4·e^{−0,25t}. Al evaluar en t = 0: C′(0) = −4 mg/(L·h).',
  },
  {
    id: 'qf202-ex-q5',
    domain: 'Interpretación',
    question: 'Según la regla de la cadena dE/dt = E′(C)·C′(t), cuando C está muy por encima de K en la curva hiperbólica E = 100C/(K + C):',
    options: [
      'dE/dt es máxima en magnitud',
      'E′(C) es pequeña y la respuesta cambia lentamente aunque C decaiga',
      'E(C) se vuelve negativa',
      'C′(t) debe ser necesariamente cero',
    ],
    correct: 1,
    explanation:
      'E′(C) = 100K/(K + C)² decrece cuadráticamente al crecer C; en la meseta de saturación atenúa el efecto de C′(t).',
  },
  {
    id: 'qf202-ex-q6',
    domain: 'Caso aplicado',
    question: 'En el modelo extravasal C(t) = 10·(e^{−0,1t} − e^{−0,5t}) (t en h), ¿en qué tiempo aproximado ocurre el pico C_max?',
    options: ['1,61 h', '2,50 h', '4,02 h', '10,0 h'],
    correct: 2,
    explanation:
      'C′(t) = 10(−0,1e^{−0,1t} + 0,5e^{−0,5t}) = 0 ⇒ e^{0,4t} = 5 ⇒ t_max = ln(5)/0,4 ≈ 4,02 h.',
  },
  {
    id: 'qf202-ex-q7',
    domain: 'Conocimiento',
    question: 'En un problema de optimización con restricción geométrica (p. ej., volumen fijo de un vial), ¿por qué se comprueba el signo de la segunda derivada?',
    options: [
      'Para asegurarse de que el punto crítico hallado sea realmente un mínimo o máximo y no el extremo opuesto',
      'Para cambiar las unidades a radianes',
      'Para eliminar la constante de integración',
      'Para evitar dividir por cero en las integrales impropias',
    ],
    correct: 0,
    explanation:
      'Resolver f′(x) = 0 solo detecta puntos críticos estacionarios; f″(x) > 0 confirma mínimo local y f″(x) < 0 confirma máximo local.',
  },
  {
    id: 'qf202-ex-q8',
    domain: 'Cálculo',
    question: 'El valor exacto de ∫_0^2 3t² dt usando el Teorema Fundamental del Cálculo es:',
    options: ['4', '6', '8', '12'],
    correct: 2,
    explanation:
      'Una primitiva es F(t) = t³. Evaluando en [0, 2]: F(2) − F(0) = 2³ − 0³ = 8.',
  },
  {
    id: 'qf202-ex-q9',
    domain: 'Caso aplicado',
    question: 'Si una concentración plasmática sigue C(t) = 12·e^{−0,2t} mg/L tras un bolo IV, su AUC_{0→∞} es:',
    options: ['2,4 mg·h/L', '12 mg·h/L', '60 mg·h/L', 'Diverge'],
    correct: 2,
    explanation:
      '∫_0^∞ 12e^{−0,2t} dt = lim_{b→∞} [−60e^{−0,2t}]_0^b = 60(1 − 0) = 60 mg·h/L.',
  },
  {
    id: 'qf202-ex-q10',
    domain: 'Cálculo',
    question: 'Con los datos discretos t = [0, 2, 4] h y C = [0, 6, 2] mg/L, el AUC_{0→4} por la regla de los trapecios es:',
    options: ['8 mg·h/L', '14 mg·h/L', '16 mg·h/L', '28 mg·h/L'],
    correct: 1,
    explanation:
      'Trapecio 1: 0,5·(0 + 6)·2 = 6. Trapecio 2: 0,5·(6 + 2)·2 = 8. Total: 6 + 8 = 14 mg·h/L.',
  },
  {
    id: 'qf202-ex-q11',
    domain: 'Caso aplicado',
    question: 'Una infusión IV continua opera a R₀ = 60 mg/h en un modelo con CL = 4 L/h y C(0) = 0. ¿A qué valor tiende C(t) cuando t → ∞?',
    options: ['4 mg/L', '7,5 mg/L', '15 mg/L', '240 mg/L'],
    correct: 2,
    explanation:
      'C(t) = C_ss(1 − e^{−k_e·t}), donde C_ss = R₀/CL = 60/4 = 15 mg/L es el límite asintótico de estado estacionario.',
  },
  {
    id: 'qf202-ex-q12',
    domain: 'Conocimiento',
    question: '¿Qué técnica es la más adecuada para calcular una integral definida del tipo ∫_0^∞ t·e^{−k_e·t} dt (primer momento AUMC)?',
    options: [
      'Derivación implícita',
      'Integración por partes combinada con límite impropio b → ∞',
      'Regla de la cadena únicamente',
      'Teorema del valor intermedio',
    ],
    correct: 1,
    explanation:
      'El producto polinomio × exponencial se integra por partes (u = t, dv = e^{−k_e·t} dt) y el límite superior infinito se evalúa como límite lim_{b→∞}.',
  },
];

export const QF202_ALL_LESSONS: Lesson[] = QF202_UNITS.flatMap(u =>
  u.chapters.map(c => c.lesson),
);
