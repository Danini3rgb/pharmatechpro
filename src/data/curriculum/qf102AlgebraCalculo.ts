import type { Lesson } from './lessons';
import type { EvalQuestion } from './unitSemesterAssessments';

export interface QF102UnitDef {
  unitNumber: number;
  weeks: string;
  title: string;
  summary: string;
  chapters: { title: string; lesson: Lesson }[];
  evaluation: EvalQuestion[];
}

export const QF102_UNITS: QF102UnitDef[] = [
  // =========================================================================
  // UNIDAD 1 · SEMANAS 1–4
  // =========================================================================
  {
    unitNumber: 1,
    weeks: 'Semanas 1–4',
    title: 'Lógica, conjuntos, números reales y álgebra elemental',
    summary:
      'Construye el lenguaje formal de las matemáticas universitarias: proposiciones, métodos de demostración, axiomas de ℝ, desigualdades con valor absoluto, sumatorias y binomio de Newton aplicados al control analítico.',
    chapters: [
      {
        title: 'Lógica proposicional, demostración y teoría de conjuntos',
        lesson: {
          goal: 'Analizar proposiciones compuestas, construir su contrarrecíproca y negación con cuantificadores, aplicar el principio de inducción matemática y operar conjuntos mediante diagramas y cardinalidad.',
          opening:
            'En ciencias farmacéuticas, una especificación de calidad, un criterio de exclusión clínica o una hipótesis experimental son proposiciones lógicas: si se confunde una condición necesaria con una suficiente, o se niega mal un cuantificador, se invalida la conclusión completa del ensayo.',
          sections: [
            [
              'Conectivos lógicos, implicación y equivalencias fundamentales',
              'Una proposición es un enunciado declarativo al que puede asignarse de forma inequívoca exactamente un valor de verdad: verdadero (V) o falso (F). A partir de proposiciones simples p y q se construyen proposiciones compuestas mediante negación (¬p), conjunción (p ∧ q, verdadera solo cuando ambas lo son), disyunción inclusiva (p ∨ q, falsa solo cuando ambas son falsas), implicación material (p → q, falsa únicamente cuando p es V y q es F) y bicondicional (p ↔ q, verdadera cuando p y q comparten el mismo valor de verdad).',
              'Dos fórmulas proposicionales son lógicamente equivalentes (≡) si poseen idéntica tabla de verdad en todas las valuaciones. Resultan indispensables en lectura de protocolos las leyes de De Morgan: ¬(p ∧ q) ≡ ¬p ∨ ¬q y ¬(p ∨ q) ≡ ¬p ∧ ¬q. Asimismo, toda implicación p → q es equivalente a su contrarrecíproca ¬q → ¬p, pero NO es equivalente ni a su recíproca (q → p) ni a su inversa (¬p → ¬q). En términos de hipótesis, p es condición suficiente para q, mientras que q es condición necesaria para p.',
            ],
            [
              'Cuantificadores y negación rigurosa',
              'En expresiones con variables (predicados P(x) sobre un universo U), el cuantificador universal ∀x ∈ U, P(x) afirma que P(x) se cumple para todo elemento del universo; el cuantificador existencial ∃x ∈ U, P(x) afirma que existe al menos un elemento que cumple P(x).',
              'Para refutar una afirmación universal basta un único contraejemplo, lo cual traduce exactamente la regla de negación: ¬(∀x ∈ U, P(x)) ≡ ∃x ∈ U, ¬P(x). De forma dual, ¬(∃x ∈ U, P(x)) ≡ ∀x ∈ U, ¬P(x). Esta regla es crucial en control de calidad: la afirmación «todas las unidades del lote cumplen entre 95 % y 105 %» se niega demostrando que «existe al menos una unidad cuya potencia es menor que 95 % o mayor que 105 %».',
            ],
            [
              'Métodos de demostración e inducción matemática',
              'En álgebra y cálculo universitarios se emplean cuatro esquemas principales: (1) demostración directa (asumir p y deducir q); (2) por contrarrecíproca (asumir ¬q y deducir ¬p); (3) por reducción al absurdo (asumir p ∧ ¬q y derivar una contradicción); y (4) inducción matemática para proposiciones P(n) sobre los naturales n ∈ ℕ.',
              'El principio de inducción matemática exige dos pasos inseparables: verificar el caso base P(n₀) (habitualmente n₀ = 1) y demostrar el paso inductivo: para todo k ≥ n₀, suponer verdadera la hipótesis inductiva P(k) y probar P(k + 1). Ambos pasos son necesarios; omitir el caso base permite «demostrar» falsedades aritméticas como n = n + 1.',
            ],
            [
              'Teoría de conjuntos y principio de inclusión-exclusión',
              'Un conjunto reúne elementos bien definidos. Si A, B ⊆ U, definimos unión A ∪ B = {x : x ∈ A ∨ x ∈ B}, intersección A ∩ B = {x : x ∈ A ∧ x ∈ B}, diferencia A \\ B = {x : x ∈ A ∧ x ∉ B} y complemento Aᶜ = U \\ A. Las identidades de conjuntos reflejan fielmente las de la lógica proposicional: (A ∩ B)ᶜ = Aᶜ ∪ Bᶜ y (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ.',
              'Para conjuntos finitos, la cardinalidad satisface el principio de inclusión-exclusión: |A ∪ B| = |A| + |B| − |A ∩ B|. Si se analizan tres criterios simultáneos (A, B, C), se extiende a |A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C| + |A ∩ B ∩ C|.',
            ],
          ],
          table: {
            caption: 'Equivalencias entre lógica proposicional, condiciones y operaciones de conjuntos',
            rows: [
              ['Concepto lógico', 'Expresión / Equivalencia', 'Lectura en conjuntos o protocolo'],
              ['Implicación (p → q)', 'Equivalente a ¬q → ¬p (contrarrecíproca)', 'Inclusión A ⊆ B: todo elemento de A está en B'],
              ['Conjunción (p ∧ q)', 'Negación: ¬p ∨ ¬q (De Morgan)', 'Intersección A ∩ B; complemento Aᶜ ∪ Bᶜ'],
              ['Disyunción (p ∨ q)', 'Negación: ¬p ∧ ¬q (De Morgan)', 'Unión A ∪ B; complemento Aᶜ ∩ Bᶜ'],
              ['Universal (∀x, P(x))', 'Negación: ∃x, ¬P(x)', 'Se refuta con un solo contraejemplo observado'],
            ],
          },
          examples: [
            [
              'Construcción de contrarrecíproca y verificación de validez en un criterio de estabilidad',
              [
                'Considere la regla: «Si el lote se degrada fuera de rango (p), entonces el ensayo de potencia resulta menor a 90 % (q)».',
                'Su forma lógica es p → q. La contrarrecíproca ¬q → ¬p establece: «Si el ensayo de potencia NO es menor a 90 % (es ≥ 90 %), entonces el lote NO se ha degradado fuera de rango». Esta proposición tiene exactamente el mismo valor de verdad que la original.',
                'En cambio, la recíproca q → p diría: «Si el ensayo resulta < 90 %, entonces el lote se degradó». Esto NO se deduce lógicamente de p → q, porque la potencia baja podría provenir de un error de pesada o dilución analítica.',
              ],
            ],
            [
              'Demostración por inducción matemática de la suma de los primeros n números impares',
              [
                'Proposición P(n): para todo n ∈ ℕ, ∑(k=1 hasta n) (2k − 1) = n².',
                'Caso base (n = 1): lado izquierdo = 2(1) − 1 = 1; lado derecho = 1² = 1. P(1) es verdadera.',
                'Hipótesis inductiva: asumimos verdadero que ∑(k=1 hasta m) (2k − 1) = m² para un entero m ≥ 1.',
                'Paso inductivo (n = m + 1): sumamos el término (m + 1)-ésimo, que es 2(m + 1) − 1 = 2m + 1. Entonces ∑(k=1 hasta m+1) (2k − 1) = m² + (2m + 1) = (m + 1)².',
                'Conclusión: por el principio de inducción matemática, P(n) se cumple para todo n ∈ ℕ. Ejemplo numérico n = 5: 1 + 3 + 5 + 7 + 9 = 25 = 5².',
              ],
            ],
          ],
          applicationCase: {
            title: 'Clasificación de muestras con no conformidades múltiples',
            context:
              'Un laboratorio de control revisa 120 registros de comprimidos: 40 presentan desviación de masa (conjunto A), 28 presentan desviación de dureza (conjunto B) y 12 muestran ambas desviaciones simultáneamente (A ∩ B).',
            analysis:
              'Por inclusión-exclusión, |A ∪ B| = |A| + |B| − |A ∩ B| = 40 + 28 − 12 = 56 registros con al menos una no conformidad. Los 12 registros en A ∩ B fueron contados en A y en B, por eso deben restarse una vez. Los registros conformes en ambos criterios son |U| − |A ∪ B| = 120 − 56 = 64.',
            decision:
              'Documentar siempre intersecciones antes de sumar frecuencias marginales para evitar sobreestimar tasas de rechazo o sobredimensionar medidas correctivas.',
          },
          commonErrors: [
            [
              'Confundir la recíproca (q → p) con la contrarrecíproca (¬q → ¬p)',
              'La implicación p → q jamás garantiza q → p. Verifica invirtiendo el orden y negando ambas proposiciones simultáneamente.',
            ],
            [
              'Negar «∀x, a ≤ x ≤ b» escribiendo «∀x, x < a ∧ x > b»',
              'Es imposible que un número real sea menor que a y mayor que b a la vez (si a < b). La negación correcta cambia ∀ por ∃ y ∧ por ∨: ∃x tal que x < a ∨ x > b.',
            ],
            [
              'Omitir el caso base en una prueba por inducción',
              'Comprueba explícitamente que P(n₀) sea verdadera sustituyendo n₀ en ambos lados antes de asumir la hipótesis inductiva.',
            ],
          ],
          practice: [
            [
              'Escriba la negación lógica de: «Para todo comprimido x del lote L, su contenido C(x) cumple 95 % ≤ C(x) ≤ 105 %».',
              'La condición compuesta es C(x) ≥ 95 % ∧ C(x) ≤ 105 %. Al negar el cuantificador universal y aplicar De Morgan se obtiene: «Existe al menos un comprimido x ∈ L tal que C(x) < 95 % o C(x) > 105 %».',
            ],
            [
              'En una cohorte de pacientes en seguimiento farmacoterapéutico, 40 toman el fármaco A, 28 el fármaco B y 12 ambos. ¿Cuántos toman al menos uno de los dos y cuántos solo A?',
              'Al menos uno: |A ∪ B| = 40 + 28 − 12 = 56 pacientes. Solo A: |A \\ B| = |A| − |A ∩ B| = 40 − 12 = 28 pacientes.',
            ],
            [
              'Explique por qué el razonamiento «Si la enzima está inhibida entonces aumenta [S]; observo aumento de [S]; luego la enzima está inhibida» es inválido.',
              'Corresponde a la falacia de afirmar el consecuente (p → q y q no implican p). El sustrato [S] podría haber aumentado por mayor síntesis, menor excreción u otra vía metabólica distinta.',
            ],
          ],
          unitSummary:
            'La lógica proposicional, los cuantificadores, la inducción matemática y las operaciones de conjuntos establecen la sintaxis rigurosa que sustenta todo razonamiento deductivo, demostración y análisis de especificaciones en ciencias farmacéuticas.',
          takeaway: 'Toda implicación p → q equivale a ¬q → ¬p, y negar un «para todo» siempre exige exhibir un contraejemplo.',
          feedback: 'Antes de responder preguntas de lógica, simboliza p y q por separado y aplica De Morgan paso a paso.',
          sources: [
            ['Richard Hammack · Book of Proof (VCU)', 'https://richardhammack.github.io/BookOfProof/'],
            ['U. de Chile · Química y Farmacia', 'https://quimica.uchile.cl/carreras/4977/quimica-y-farmacia'],
          ],
        },
      },
      {
        title: 'Números reales, desigualdades, valor absoluto, sumatorias y binomio',
        lesson: {
          goal: 'Resolver desigualdades algebraicas, racionales y con valor absoluto expresando la solución en intervalos, calcular sumatorias telescópicas y geométricas y desarrollar potencias mediante el teorema del binomio.',
          opening:
            'Cada rango terapéutico, tolerancia gravimétrica, límite de detección o dosificación múltiple repetida se escribe en el cuerpo ordenado de los números reales (ℝ) mediante desigualdades, distancias |x − c| ≤ δ y sumas finitas.',
          sections: [
            [
              'Estructura de cuerpo ordenado de ℝ e intervalos',
              'El conjunto ℝ posee dos operaciones (suma y producto) con axiomas de cuerpo y una relación de orden total compatible: si a < b entonces a + c < b + c para todo c ∈ ℝ; si además c > 0, entonces ac < bc; pero si c < 0, la desigualdad SE INVIERTE: ac > bc. Además, ℝ satisface el axioma del supremo (completitud): todo subconjunto no vacío y acotado superiormente posee un supremo en ℝ, propiedad esencial que diferencia a ℝ de ℚ y permite definir límites y números como √2, e o π.',
              'Al resolver inecuaciones racionales del tipo P(x)/Q(x) ≤ 0, nunca se multiplica por Q(x) si su signo depende de x. Se factorizan numerador y denominador, se ubican los puntos críticos (ceros y restricciones Q(x) = 0) y se analiza el signo en cada subintervalo respetando que los ceros del denominador siempre quedan excluidos (paréntesis abierto).',
            ],
            [
              'Valor absoluto y noción de tolerancia o distancia',
              'Para todo x ∈ ℝ, |x| = x si x ≥ 0 y |x| = −x si x < 0. Geométricamente, |x − c| mide la distancia entre x y el centro c sobre la recta real. Por ello, las especificaciones de tolerancia ±δ alrededor de un valor nominal c se modelan como |x − c| ≤ δ ⇔ c − δ ≤ x ≤ c + δ.',
              'Las dos equivalencias clave para δ > 0 son: |u| ≤ δ ⇔ −δ ≤ u ≤ δ (intersección) y |u| ≥ δ ⇔ u ≤ −δ ∨ u ≥ δ (unión). Asimismo, la desigualdad triangular |a + b| ≤ |a| + |b| constituye la base del análisis de propagación de errores absolutos y de las demostraciones ε–δ de límites.',
            ],
            [
              'Sumatorias, progresión geométrica y acumulación de dosis',
              'La notación sigma ∑(k=m hasta n) aₖ abrevia sumas extensas y es lineal: ∑(α aₖ + β bₖ) = α∑aₖ + β∑bₖ. Entre las sumas fundamentales destacan ∑(k=1..n) k = n(n+1)/2, ∑(k=1..n) k² = n(n+1)(2n+1)/6 y la suma geométrica finita para r ≠ 1: ∑(k=0..n) a·rᵏ = a·(1 − rⁿ⁺¹)/(1 − r).',
              'En farmacocinética de dosis múltiples, si tras cada intervalo queda una fracción residual r = e^(−kτ) (con 0 < r < 1) de la dosis anterior, la cantidad acumulada justo tras la dosis n + 1 es una suma geométrica exacta cuya razón r determina el factor de acumulación.',
            ],
            [
              'Factoriales, coeficientes binomiales y teorema del binomio',
              'Para enteros 0 ≤ k ≤ n, el coeficiente binomial C(n, k) = n! / [k!(n − k)!] (con 0! = 1) cuenta de cuántas formas se eligen k elementos sin orden entre n. El teorema del binomio establece que (a + b)ⁿ = ∑(k=0 hasta n) C(n, k)·aⁿ⁻ᵏ·bᵏ.',
              'En probabilidad biomédica (distribución binomial) y aproximaciones de error, identificar un término específico sin expandir toda la potencia ahorra tiempo y previene errores algebraicos.',
            ],
          ],
          table: {
            caption: 'Propiedades clave de desigualdades, valor absoluto y sumas finitas',
            rows: [
              ['Expresión', 'Equivalencia / Fórmula', 'Restricción esencial'],
              ['|x − c| ≤ δ', 'c − δ ≤ x ≤ c + δ  (intervalo [c−δ, c+δ])', 'Requiere δ ≥ 0; si δ < 0 es conjunto vacío ∅'],
              ['|x − c| > δ', 'x < c − δ  ∨  x > c + δ', 'Para δ > 0 genera unión de dos semirrectas'],
              ['∑(k=0..n) a·rᵏ', 'a · (1 − rⁿ⁺¹) / (1 − r)', 'Exige r ≠ 1; si r = 1 la suma vale a·(n + 1)'],
              ['(a + b)ⁿ', '∑(k=0..n) C(n, k)·aⁿ⁻ᵏ·bᵏ', 'n ∈ ℕ₀; existen n + 1 términos en el desarrollo'],
            ],
          },
          examples: [
            [
              'Resolución de desigualdad racional por tabla de signos',
              [
                'Resolver (x − 2) / (x + 3) ≤ 0.',
                'Puntos críticos: numerador cero en x = 2 (incluido por ≤); denominador cero en x = −3 (excluido siempre).',
                'Signo en (−∞, −3): (−)/(−) = + (no cumple). Signo en (−3, 2): (−)/(+) = − (cumple). Signo en (2, +∞): (+)/(+) = + (no cumple).',
                'Solución en notación de intervalo: S = (−3, 2]. Comprobación rápida: para x = 0, (0−2)/(0+3) = −2/3 ≤ 0 (V); para x = 3, 1/6 > 0 (F).',
              ],
            ],
            [
              'Especificación farmacéutica de contenido con valor absoluto',
              [
                'Un comprimido nominal de 500 mg tolera ±5 % respecto al nominal. Exprese la condición como desigualdad con valor absoluto y determine el intervalo aceptable.',
                'Tolerancia absoluta: δ = 0,05 × 500 = 25 mg. Condición: |C − 500| ≤ 25.',
                'Equivalencia: −25 ≤ C − 500 ≤ 25 ⇒ 475 ≤ C ≤ 525. Intervalo aceptable: [475, 525] mg.',
                'Para contrastar, la condición de rechazo exterior |x − 3| > 5 equivale a x − 3 < −5 ∨ x − 3 > 5 ⇒ (−∞, −2) ∪ (8, +∞).',
              ],
            ],
          ],
          applicationCase: {
            title: 'Cálculo de acumulación en administración repetida mediante serie geométrica',
            context:
              'Un protocolo teórico administra 100 mg cada intervalo de vida media (t₁/₂). Si justo antes de la siguiente toma permanece la mitad (r = 0,5) de la cantidad previa en el organismo, se desea conocer la cantidad total inmediatamente después de la cuarta dosis.',
            analysis:
              'Las contribuciones remanentes de las 4 dosis corresponden a k = 0, 1, 2, 3: 100·(0,5)⁰ + 100·(0,5)¹ + 100·(0,5)² + 100·(0,5)³. Aplicando la suma geométrica finita con a = 100, r = 0,5 y n = 3: S₄ = 100·(1 − 0,5⁴)/(1 − 0,5) = 100·(1 − 0,0625)/0,5 = 100·1,875 = 187,5 mg.',
            decision:
              'Verificar con suma directa (100 + 50 + 25 + 12,5 = 187,5 mg) y reconocer que a medida que n crece la cantidad se aproxima a 100/(1 − 0,5) = 200 mg (estado estacionario teórico).',
          },
          commonErrors: [
            [
              'Multiplicar ambos lados de una inecuación racional por el denominador (x + 3)',
              'Como x + 3 cambia de signo en x = −3, no sabes si debes invertir la desigualdad. Usa siempre tabla de signos o multiplica por (x + 3)² > 0.',
            ],
            [
              'Creer que √(x²) = x para todo x ∈ ℝ',
              'La raíz principal siempre es no negativa: √(x²) = |x|. Por ejemplo, √((−4)²) = 4 = |−4|, no −4.',
            ],
            [
              'Descontar mal el número de términos en ∑(k=0..n) rᵏ',
              'Desde k = 0 hasta k = n hay n + 1 términos, por eso el exponente en el numerador de la fórmula geométrica es n + 1.',
            ],
          ],
          practice: [
            [
              'Resuelva la inecuación |2x − 1| ≤ 7 y escriba el conjunto solución como intervalo.',
              'Equivale a −7 ≤ 2x − 1 ≤ 7. Sumamos 1: −6 ≤ 2x ≤ 8. Dividimos por 2 (positivo, no invierte): −3 ≤ x ≤ 4. Solución: [−3, 4].',
            ],
            [
              'Calcule ∑(k=0 hasta 3) 100·(0,5)ᵏ usando la fórmula geométrica y verifique término a término.',
              'S = 100·(1 − 0,5⁴)/(1 − 0,5) = 100·(0,9375/0,5) = 187,5. Verificación: 100 + 50 + 25 + 12,5 = 187,5.',
            ],
            [
              'Encuentre el coeficiente de x² en el desarrollo binomial de (1 + 2x)⁴.',
              'El término general es C(4, k)·1⁴⁻ᵏ·(2x)ᵏ. Para k = 2: C(4, 2)·1·(2x)² = 6·4x² = 24x². El coeficiente es 24.',
            ],
          ],
          unitSummary:
            'El orden en ℝ, la interpretación métrica del valor absoluto, las sumatorias geométricas y el binomio de Newton constituyen herramientas operativas directas para expresar tolerancias analíticas, intervalos válidos y acumulación farmacológica.',
          takeaway: 'En inecuaciones, todo punto que anula un denominador se excluye y todo factor negativo invierte el sentido de la desigualdad.',
          feedback: 'Sustituye un valor de prueba en cada subintervalo para confirmar el signo de tu solución antes de concluir.',
          sources: [
            ['OpenStax · Algebra and Trigonometry 2e (Cap. 1)', 'https://openstax.org/books/algebra-and-trigonometry-2e/pages/1-introduction-to-prerequisites'],
            ['OpenStax · Algebra and Trigonometry 2e (Inicio)', 'https://openstax.org/details/books/algebra-and-trigonometry-2e'],
          ],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf102-u1-q1',
        domain: 'Conocimiento',
        question: '¿Cuál proposición es lógicamente equivalente a la implicación p → q?',
        options: ['q → p (recíproca)', '¬p → ¬q (inversa)', '¬q → ¬p (contrarrecíproca)', 'p ∧ ¬q'],
        correct: 2,
        explanation: 'Toda implicación p → q tiene exactamente la misma tabla de verdad que su contrarrecíproca ¬q → ¬p. La recíproca y la inversa no son equivalentes a p → q.',
      },
      {
        id: 'qf102-u1-q2',
        domain: 'Interpretación',
        question: '¿Cuál es la negación lógica correcta de «∀x ∈ L, 95 % ≤ C(x) ≤ 105 %»?',
        options: [
          '∀x ∈ L, C(x) < 95 % ∧ C(x) > 105 %',
          '∃x ∈ L, C(x) < 95 % ∨ C(x) > 105 %',
          '∃x ∈ L, C(x) < 95 % ∧ C(x) > 105 %',
          '∀x ∈ L, C(x) ≤ 95 % ∨ C(x) ≥ 105 %',
        ],
        correct: 1,
        explanation: 'Al negar el cuantificador universal se obtiene ∃x ∈ L, y por De Morgan la negación de la conjunción (C(x) ≥ 95 % ∧ C(x) ≤ 105 %) es la disyunción (C(x) < 95 % ∨ C(x) > 105 %).',
      },
      {
        id: 'qf102-u1-q3',
        domain: 'Cálculo',
        question: 'El conjunto solución de la inecuación racional (x − 2)/(x + 3) ≤ 0 es:',
        options: ['[−3, 2]', '(−3, 2]', '(−∞, −3) ∪ [2, +∞)', '(−3, 2)'],
        correct: 1,
        explanation: 'Los puntos críticos son x = −3 (excluido porque anula el denominador) y x = 2 (incluido por ≤). El cociente es negativo únicamente en (−3, 2) y nulo en x = 2.',
      },
      {
        id: 'qf102-u1-q4',
        domain: 'Cálculo',
        question: '¿Cuál es el coeficiente de x² en el desarrollo de (1 + 2x)⁴?',
        options: ['6', '12', '24', '32'],
        correct: 2,
        explanation: 'El término para k = 2 es C(4, 2)·1²·(2x)² = 6·4x² = 24x². El coeficiente solicitado es 24.',
      },
      {
        id: 'qf102-u1-q5',
        domain: 'Caso aplicado',
        question: 'En un lote de 120 muestras, 40 fallan masa (A), 28 fallan dureza (B) y 12 fallan ambos criterios. ¿Cuántas muestras cumplen simultáneamente masa y dureza?',
        options: ['52', '56', '64', '68'],
        correct: 2,
        explanation: 'Por inclusión-exclusión, |A ∪ B| = 40 + 28 − 12 = 56 muestras con al menos una falla. Por tanto, 120 − 56 = 64 muestras cumplen ambos criterios.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 2 · SEMANAS 5–8
  // =========================================================================
  {
    unitNumber: 2,
    weeks: 'Semanas 5–8',
    title: 'Polinomios, números complejos, matrices y sistemas lineales',
    summary:
      'Desarrolla las herramientas algebraicas estructurales: factorización y raíces de polinomios, aritmética compleja en forma binomial y polar, álgebra matricial, determinantes y sistemas lineales aplicados a mezclas y estequiometría.',
    chapters: [
      {
        title: 'Polinomios, teorema del resto y números complejos',
        lesson: {
          goal: 'Factorizar polinomios aplicando el teorema del resto, el teorema del factor y la división sintética, y operar números complejos en formas binomial y trigonométrica (polar) usando la fórmula de De Moivre.',
          opening:
            'Los polinomios aparecen en curvas de calibración no lineales, equilibrios de disociación polipróticos y ecuaciones características de sistemas dinámicos. Cuando el discriminante se hace negativo, el cuerpo de los complejos (ℂ) garantiza que todo polinomio de grado n posea exactamente n raíces (contando multiplicidades).',
          sections: [
            [
              'Álgebra de polinomios, teorema del resto y teorema del factor',
              'Un polinomio real de grado n tiene la forma P(x) = aₙxⁿ + aₙ₋₁xⁿ⁻¹ + … + a₁x + a₀ con aₙ ≠ 0. Por el algoritmo de división, al dividir P(x) por un polinomio lineal (x − r) se obtiene un cociente único Q(x) de grado n − 1 y un resto constante R: P(x) = (x − r)·Q(x) + R.',
              'Evaluando en x = r resulta el teorema del resto: R = P(r). Como corolario inmediato, el teorema del factor afirma que (x − r) divide exactamente a P(x) si y solo si P(r) = 0. Para coeficientes enteros, el teorema de la raíz racional restringe las posibles raíces racionales p/q a divisores p de a₀ sobre divisores q de aₙ.',
            ],
            [
              'El cuerpo de los números complejos ℂ',
              'Para dar solución a x² + 1 = 0 se define la unidad imaginaria i con i² = −1. Todo número complejo se escribe en forma binomial z = a + bi (a = Re(z), b = Im(z) ∈ ℝ). El conjugado es z̄ = a − bi y su módulo es |z| = √(a² + b²) = √(z·z̄).',
              'Para dividir dos complejos z₁ / z₂ (z₂ ≠ 0) se multiplica numerador y denominador por el conjugado z̄₂, transformando el denominador en el número real positivo |z₂|²: (a + bi)/(c + di) = [(a + bi)(c − di)] / (c² + d²).',
            ],
            [
              'Forma trigonométrica (polar) y teorema de De Moivre',
              'En el plano complejo (plano de Argand), z = a + bi se representa por su módulo r = |z| y un argumento θ tal que cos θ = a/r y sen θ = b/r (con cuidado al elegir el cuadrante correcto). Así z = r(cos θ + i sen θ) = r cis θ.',
              'Esta forma simplifica multiplicaciones y potencias: si z₁ = r₁ cis θ₁ y z₂ = r₂ cis θ₂, entonces z₁·z₂ = r₁r₂ cis(θ₁ + θ₂). Por inducción se obtiene el teorema de De Moivre: para todo entero n, zⁿ = rⁿ(cos(nθ) + i sen(nθ)). Las raíces n-ésimas de z se hallan evaluando r^(1/n) cis[(θ + 2kπ)/n] para k = 0, 1, …, n − 1.',
            ],
            [
              'Relevancia en ciencias químicas y farmacéuticas',
              'El teorema fundamental del álgebra asegura que los polinomios característicos que gobiernan modelos farmacocinéticos bicompartimentales o circuitos de espectroscopia de impedancia electroquímica (EIS) siempre admiten factorización en ℂ. En impedancia, el componente imaginario j = √(−1) separa la resistencia real de la reactancia capacitiva de membranas y recubrimientos.',
            ],
          ],
          table: {
            caption: 'Comparación entre formas binomial y polar de un número complejo z = a + bi',
            rows: [
              ['Operación', 'Forma binomial (a + bi)', 'Forma polar r(cos θ + i sen θ)'],
              ['Suma / Resta', 'Directa: (a±c) + (b±d)i', 'No directa; conviene pasar a binomial'],
              ['Producto / Cociente', 'Distributiva y conjugado', 'Multiplica/divide módulos; suma/resta ángulos'],
              ['Potencia zⁿ', 'Expansión binomial costosa', 'De Moivre: rⁿ cis(nθ)'],
              ['Módulo y conjugado', '|z| = √(a²+b²); z̄ = a − bi', '|z| = r; z̄ = r cis(−θ)'],
            ],
          },
          examples: [
            [
              'Factorización completa de un polinomio cúbico mediante raíces racionales y Ruffini',
              [
                'Factorizar P(x) = x³ − 6x² + 11x − 6.',
                'Las posibles raíces racionales son los divisores de −6: ±1, ±2, ±3, ±6.',
                'Probamos x = 1: P(1) = 1 − 6 + 11 − 6 = 0, por tanto (x − 1) es factor.',
                'Por división sintética (Ruffini) con r = 1, los coeficientes [1, −6, 11, −6] entregan el cociente Q(x) = x² − 5x + 6 y resto 0.',
                'Factorizamos la cuadrática: x² − 5x + 6 = (x − 2)(x − 3). Por ende, P(x) = (x − 1)(x − 2)(x − 3), con raíces 1, 2 y 3.',
              ],
            ],
            [
              'Cálculo de potencia compleja mediante el teorema de De Moivre',
              [
                'Calcular z³ para z = 1 + i√3 y verificar en forma binomial.',
                'Módulo: r = √(1² + (√3)²) = √(1 + 3) = 2. Como a = 1 > 0 y b = √3 > 0 (primer cuadrante), cos θ = 1/2 y sen θ = √3/2 ⇒ θ = π/3.',
                'Por De Moivre: z³ = 2³[cos(3·π/3) + i sen(3·π/3)] = 8(cos π + i sen π) = 8(−1 + 0i) = −8.',
                'Verificación binomial: (1 + i√3)² = 1 + 2i√3 − 3 = −2 + 2i√3; multiplicando por (1 + i√3): −2 − 2i√3 + 2i√3 − 6 = −8.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Interpretación física de raíces polinomiales en equilibrios químicos',
            context:
              'Un problema de equilibrio de solubilidad o disociación genera una ecuación cuadrática para la concentración x = [H⁺] en mol/L. El modelo entrega una raíz positiva y otra negativa o compleja cuando los parámetros de entrada son inconsistentes.',
            analysis:
              'Matemáticamente, toda cuadrática real con discriminante Δ = b² − 4ac < 0 posee un par de raíces complejas conjugadas. Sin embargo, las concentraciones molares son magnitudes reales no negativas (x ≥ 0).',
            decision:
              'Descartar raíces negativas o no reales por restricción física del dominio; si ambas raíces resultan complejas en un modelo de equilibrio real, revisar la estequiometría o el signo planteado en la tabla ICE.',
          },
          commonErrors: [
            [
              'Calcular θ = arctan(b/a) sin corregir el cuadrante',
              'arctan solo entrega valores en (−π/2, π/2). Para z = −1 − i, b/a = 1 daría π/4, pero z está en el tercer cuadrante (θ = 5π/4 o −3π/4).',
            ],
            [
              'Aplicar el teorema del resto con signo invertido',
              'Al dividir por (x + 2) = (x − (−2)), el resto es P(−2), NO P(2).',
            ],
            [
              'Confundir √(−2)·√(−2) con √((−2)(−2))',
              'La propiedad √a·√b = √(ab) falla cuando ambos son negativos. Debe escribirse (i√2)(i√2) = i²·2 = −2.',
            ],
          ],
          practice: [
            [
              'Determine el resto al dividir Q(x) = 2x³ − 3x + 5 entre (x + 2).',
              'Por teorema del resto, evaluamos en r = −2: Q(−2) = 2(−8) − 3(−2) + 5 = −16 + 6 + 5 = −5.',
            ],
            [
              'Calcule y exprese en forma binomial el cociente (3 + 4i) / (1 − 2i).',
              'Multiplicamos por el conjugado (1 + 2i): [(3 + 4i)(1 + 2i)] / (1² + 2²) = (3 + 6i + 4i − 8) / 5 = (−5 + 10i) / 5 = −1 + 2i. Comprobación: (−1 + 2i)(1 − 2i) = 3 + 4i.',
            ],
            [
              'Encuentre las raíces complejas de x² + 2x + 5 = 0.',
              'Discriminante Δ = 2² − 4(1)(5) = −16. Por fórmula cuadrática: x = (−2 ± √(−16)) / 2 = (−2 ± 4i) / 2 = −1 ± 2i.',
            ],
          ],
          unitSummary:
            'El teorema del resto y del factor sistematizan la factorización polinomial, mientras que ℂ y el teorema de De Moivre completan el álgebra de raíces y simplifican potencias y fenómenos periódicos o de impedancia.',
          takeaway: 'En forma polar, multiplicar escala módulos y suma ángulos; siempre verifica el cuadrante antes de asignar θ.',
          feedback: 'Tras hallar una raíz r de un polinomio, compruébala sustituyendo P(r) = 0 o reconstruyendo el producto de factores.',
          sources: [
            ['OpenStax · Algebra and Trigonometry 2e (2.4 Complex Numbers)', 'https://openstax.org/books/algebra-and-trigonometry-2e/pages/2-4-complex-numbers'],
            ['MIT OCW 18.06SC · Linear Algebra', 'https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/'],
          ],
        },
      },
      {
        title: 'Matrices, determinantes y sistemas lineales en estequiometría y mezclas',
        lesson: {
          goal: 'Ejecutar operaciones matriciales, calcular determinantes 2×2 y 3×3, obtener la matriz inversa y resolver sistemas lineales mediante eliminación gaussiana relacionándolos con balances de materia y estequiometría.',
          opening:
            'Preparar una mezcla con concentración objetivo a partir de dos soluciones madre, balancear una ecuación química o ajustar un modelo de regresión lineal múltiple en espectrofotometría son todos problemas de sistemas lineales A·x = b.',
          sections: [
            [
              'Álgebra de matrices y no conmutatividad del producto',
              'Una matriz A de orden m × n ordena números reales en m filas y n columnas. La suma A + B y la multiplicación por escalar αA requieren igual dimensión. El producto A·B solo existe cuando las columnas de A coinciden con las filas de B: si A es m × p y B es p × n, la entrada (i, j) de C = A·B es ∑(k=1..p) aᵢₖ·bₖⱼ.',
              'El producto matricial es asociativo y distributivo, pero NO conmutativo en general (A·B ≠ B·A). La matriz identidad Iₙ actúa como neutro multiplicativo, y la traspuesta Aᵀ intercambia filas por columnas satisfaciendo (A·B)ᵀ = Bᵀ·Aᵀ.',
            ],
            [
              'Determinantes y matriz inversa',
              'Solo las matrices cuadradas poseen determinante. Para A = [[a, b], [c, d]], det(A) = ad − bc. Para una matriz 3×3, el desarrollo por cofactores a lo largo de la fila 1 es a₁₁(a₂₂a₃₃ − a₂₃a₃₂) − a₁₂(a₂₁a₃₃ − a₂₃a₃₁) + a₁₃(a₂₁a₃₂ − a₂₂a₃₁).',
              'Una matriz cuadrada A es invertible (no singular) si y solo si det(A) ≠ 0. En el caso 2×2, A⁻¹ = [1 / (ad − bc)]·[[d, −b], [−c, a]]. Si det(A) = 0, el sistema lineal A·x = b NO tiene solución única: o es incompatible (sin solución) o compatible indeterminado (infinitas soluciones).',
            ],
            [
              'Eliminación gaussiana y clasificación de sistemas',
              'La forma matricial aumentada [A | b] permite resolver sistemas de cualquier tamaño aplicando tres operaciones elementales de fila (no alteran el conjunto solución): intercambiar dos filas, multiplicar una fila por un escalar no nulo y sumar a una fila un múltiplo escalar de otra.',
              'Al reducir a forma escalonada (Gauss) o escalonada reducida (Gauss-Jordan), una fila del tipo [0 0 … 0 | c] con c ≠ 0 revela inconsistencia. Si el rango de A iguala al rango de [A | b] y al número de incógnitas n, existe solución única; si es menor que n, hay variables libres e infinitas soluciones.',
            ],
            [
              'Aplicaciones químicas: mezclas, diluciones y balanceo estequiométrico',
              'En formulación magistral e industrial, mezclar volúmenes desconocidos V₁ y V₂ de dos soluciones de concentraciones C₁ y C₂ para obtener un volumen final V_f a concentración C_f produce el sistema lineal 2×2: V₁ + V₂ = V_f y C₁V₁ + C₂V₂ = C_fV_f. En estequiometría, imponer conservación de cada átomo (C, H, O, N) produce un sistema lineal homogéneo A·x = 0 con infinitas soluciones proporcionales; fijar un coeficiente en 1 selecciona la solución estequiométrica entera mínima.',
            ],
          ],
          table: {
            caption: 'Diagnóstico del sistema lineal cuadrado A·x = b (n ecuaciones, n incógnitas)',
            rows: [
              ['Condición sobre det(A) y rangos', 'Tipo de sistema', 'Interpretación geométrica (2D)'],
              ['det(A) ≠ 0 (rango A = n)', 'Compatible determinado (solución única)', 'Dos rectas que se cortan en un punto'],
              ['det(A) = 0 y rango A = rango [A|b] < n', 'Compatible indeterminado (∞ soluciones)', 'Dos rectas coincidentes'],
              ['det(A) = 0 y rango A < rango [A|b]', 'Incompatible (sin solución)', 'Dos rectas paralelas distintas'],
            ],
          },
          examples: [
            [
              'Sistema lineal aplicado a preparación de alcohol al 70 % v/v',
              [
                'Se requiere preparar 500 mL de solución hidroalcohólica al 70 % v/v mezclando alcohol al 96 % v/v (x mL) y solución al 40 % v/v (y mL), asumiendo volúmenes aditivos para el ejercicio teórico.',
                'Sistema: (1) x + y = 500; (2) 0,96x + 0,40y = 0,70 × 500 = 350.',
                'Despejamos y = 500 − x y sustituimos en (2): 0,96x + 0,40(500 − x) = 350 ⇒ 0,56x + 200 = 350 ⇒ 0,56x = 150.',
                'Por tanto x = 150 / 0,56 ≈ 267,9 mL de alcohol al 96 %, e y = 500 − 267,9 = 232,1 mL de solución al 40 %.',
                'Verificación de soluto: 0,96(267,857) + 0,40(232,143) = 257,143 + 92,857 = 350,0 mL de etanol puro (exactamente 70 % de 500 mL).',
              ],
            ],
            [
              'Determinante e inversa de una matriz 2×2',
              [
                'Sea A = [[2, 1], [5, 3]]. Calcular det(A) y A⁻¹.',
                'det(A) = (2)(3) − (1)(5) = 6 − 5 = 1 ≠ 0, luego A es invertible.',
                'Aplicamos la fórmula 2×2: A⁻¹ = (1/1)·[[3, −1], [−5, 2]] = [[3, −1], [−5, 2]].',
                'Comprobación A·A⁻¹: [[2·3+1·(−5), 2·(−1)+1·2], [5·3+3·(−5), 5·(−1)+3·2]] = [[1, 0], [0, 1]] = I₂.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Balanceo de combustión completa mediante álgebra lineal',
            context:
              'Se desea balancear la ecuación química a·C₃H₈ + b·O₂ → c·CO₂ + d·H₂O utilizando ecuaciones lineales de conservación atómica.',
            analysis:
              'Carbono: 3a = c. Hidrógeno: 8a = 2d ⇒ d = 4a. Oxígeno: 2b = 2c + d. Fijando la variable libre a = 1: c = 3, d = 4, y 2b = 2(3) + 4 = 10 ⇒ b = 5.',
            decision:
              'Verificar conservación de cada elemento: C (3=3), H (8=8), O (10=6+4). El resultado es 1 C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O.',
          },
          commonErrors: [
            [
              'Asumir que A·B = B·A en matrices cuadradas',
              'Salvo casos especiales (como Iₙ o matrices diagonales iguales), cambiar el orden altera el resultado. Respeta el orden de premultiplicación A⁻¹·A·x = A⁻¹·b.',
            ],
            [
              'Invertir el signo del cofactor central en un determinante 3×3',
              'El desarrollo por la primera fila alterna signos (+, −, +). Olvidar el signo menos delante de a₁₂ cambia todo el valor.',
            ],
            [
              'Redondear demasiado temprano en sistemas lineales mal condicionados',
              'Conserva al menos 4 decimales intermedios (o fracciones exactas) hasta obtener la solución final y luego redondea según material volumétrico.',
            ],
          ],
          practice: [
            [
              'Calcule el determinante de la matriz 3×3: M = [[1, 0, 2], [−1, 3, 1], [2, 1, 0]].',
              'Desarrollando por fila 1: det(M) = 1·(3·0 − 1·1) − 0 + 2·((−1)·1 − 3·2) = 1(−1) + 2(−7) = −1 − 14 = −15.',
            ],
            [
              '¿Para qué valor de k la matriz A = [[k, 2], [3, 6]] NO tiene inversa?',
              'Una matriz no es invertible cuando det(A) = 0. Aquí det(A) = 6k − 6 = 0 ⇒ k = 1.',
            ],
            [
              'Resuelva por Gauss el sistema: x + 2y = 8; 2x − y = 1.',
              'Operación F₂ ← F₂ − 2F₁: [1, 2 | 8] y [0, −5 | −15]. De la fila 2: y = 3. Sustituyendo en F₁: x + 2(3) = 8 ⇒ x = 2. Comprobación: 2(2) − 3 = 1.',
            ],
          ],
          unitSummary:
            'El álgebra matricial, el determinante como criterio de invertibilidad y la eliminación gaussiana resuelven de forma sistemática problemas de mezclas, balances de masa y sistemas estequiométricos con verificación exacta.',
          takeaway: 'Una matriz cuadrada es invertible si y solo si det(A) ≠ 0; el producto matricial no es conmutativo.',
          feedback: 'Sustituye siempre la solución (x, y, z) obtenida en todas las ecuaciones originales del sistema para descartar errores aritméticos.',
          sources: [
            ['OpenStax · Algebra and Trigonometry 2e (11.6 Gaussian Elimination)', 'https://openstax.org/books/algebra-and-trigonometry-2e/pages/11-6-solving-systems-with-gaussian-elimination'],
            ['MIT OCW 18.06SC · Linear Algebra', 'https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/'],
          ],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf102-u2-q1',
        domain: 'Cálculo',
        question: '¿Cuál es el resto al dividir Q(x) = 2x³ − 3x + 5 entre (x + 2)?',
        options: ['−15', '−5', '15', '27'],
        correct: 1,
        explanation: 'Por el teorema del resto, evaluamos en x = −2: Q(−2) = 2(−8) − 3(−2) + 5 = −16 + 6 + 5 = −5.',
      },
      {
        id: 'qf102-u2-q2',
        domain: 'Cálculo',
        question: 'El resultado en forma binomial del cociente (3 + 4i)/(1 − 2i) es:',
        options: ['−1 + 2i', '1 − 2i', '−5 + 10i', '3 − 2i'],
        correct: 0,
        explanation: 'Multiplicando por el conjugado (1 + 2i): (3 + 6i + 4i − 8)/(1 + 4) = (−5 + 10i)/5 = −1 + 2i.',
      },
      {
        id: 'qf102-u2-q3',
        domain: 'Interpretación',
        question: 'Si una matriz cuadrada A cumple det(A) = 0, ¿qué se puede asegurar sobre A·x = b?',
        options: [
          'Tiene exactamente una solución real',
          'Siempre es incompatible',
          'No posee solución única (es incompatible o tiene infinitas soluciones)',
          'Su inversa existe y es traspuesta',
        ],
        correct: 2,
        explanation: 'Cuando det(A) = 0 la matriz es singular (no invertible). El sistema jamás tiene solución única: carece de solución o posee infinitas soluciones.',
      },
      {
        id: 'qf102-u2-q4',
        domain: 'Cálculo',
        question: 'El determinante de M = [[1, 0, 2], [−1, 3, 1], [2, 1, 0]] vale:',
        options: ['−15', '−13', '13', '15'],
        correct: 0,
        explanation: 'Por cofactores en fila 1: 1(0 − 1) − 0 + 2(−1 − 6) = −1 − 14 = −15.',
      },
      {
        id: 'qf102-u2-q5',
        domain: 'Caso aplicado',
        question: '¿Para qué valor de k el sistema kx + 2y = 5; 3x + 6y = 10 deja de tener solución única?',
        options: ['k = 0', 'k = 1', 'k = 2', 'k = 3'],
        correct: 1,
        explanation: 'El determinante de la matriz de coeficientes es 6k − 6. Se anula cuando k = 1, haciendo que las rectas sean paralelas.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 3 · SEMANAS 9–12
  // =========================================================================
  {
    unitNumber: 3,
    weeks: 'Semanas 9–12',
    title: 'Funciones reales, exponenciales, logaritmos y trigonometría',
    summary:
      'Modela dependencias continuas entre variables experimentales mediante dominio, recorrido, composición e inversa, profundizando en funciones exponenciales y logarítmicas (pH, pKa, cinética de primer orden) y periódicas.',
    chapters: [
      {
        title: 'Funciones reales, dominio, composición, inyectividad e inversa',
        lesson: {
          goal: 'Determinar dominio natural y recorrido de funciones reales, operar composiciones respetando restricciones, evaluar inyectividad y obtener la función inversa de modelos analíticos y de calibración.',
          opening:
            'Cada curva de calibración espectrofotométrica A(C), relación dosis-respuesta E(D) o perfil de concentración plasmática C(t) es una función matemática. Invertir la curva de calibración permite calcular la concentración desconocida a partir de la absorbancia medida.',
          sections: [
            [
              'Definición de función, dominio natural y restricciones',
              'Una función f: A → B asigna a cada elemento x ∈ A exactamente un valor f(x) ∈ B. En ℝ, el dominio natural Dom(f) es el mayor subconjunto de ℝ donde la expresión está bien definida: se excluyen valores que anulan denominadores, hacen negativo el radicando de una raíz de índice par, o hacen no positivo el argumento de un logaritmo.',
              'Además del dominio matemático existe el dominio fisiológico o experimental (por ejemplo, tiempo t ≥ 0, concentración C ≥ 0, absorbancia A ∈ [0, 2] en rango lineal de Beer-Lambert). Distinguir ambos dominios evita extrapolaciones sin sentido biológico.',
            ],
            [
              'Transformaciones gráficas y paridad',
              'Conocer las familias básicas (lineal, cuadrática, potencia, racional, raíz) permite graficar transformaciones: f(x − h) + k traslada h unidades horizontalmente y k verticalmente; a·f(x) escala verticalmente y refleja respecto al eje X si a < 0. Una función es par si f(−x) = f(x) (simétrica al eje Y) e impar si f(−x) = −f(x) (simétrica al origen).',
            ],
            [
              'Álgebra y composición de funciones',
              'Dadas f y g, la composición (f ∘ g)(x) = f(g(x)) evalúa primero g y luego f sobre el resultado. Su dominio requiere simultáneamente x ∈ Dom(g) y g(x) ∈ Dom(f). La composición NO es conmutativa: en general f(g(x)) ≠ g(f(x)).',
            ],
            [
              'Inyectividad, sobreyectividad y función inversa f⁻¹',
              'Una función es inyectiva (uno a uno) si f(x₁) = f(x₂) implica x₁ = x₂ (criterio gráfico de la recta horizontal). Solo las funciones biyectivas (inyectivas y sobreyectivas sobre su recorrido) poseen inversa f⁻¹ tal que (f⁻¹ ∘ f)(x) = x y (f ∘ f⁻¹)(y) = y. Gráficamente, y = f⁻¹(x) es la reflexión de y = f(x) respecto a la recta y = x.',
            ],
          ],
          table: {
            caption: 'Restricciones habituales para determinar el dominio natural en ℝ',
            rows: [
              ['Expresión en f(x)', 'Condición obligatoria', 'Ejemplo de dominio'],
              ['P(x) / Q(x)', 'Q(x) ≠ 0', '1/(x − 5) ⇒ ℝ \\ {5}'],
              ['√(u(x)) (índice par)', 'u(x) ≥ 0', '√(x − 2) ⇒ [2, +∞)'],
              ['logₐ(u(x)) o ln(u(x))', 'u(x) > 0 estricto', 'ln(3 − x) ⇒ (−∞, 3)'],
            ],
          },
          examples: [
            [
              'Dominio natural de una función combinada con raíz y denominador',
              [
                'Hallar Dom(f) para f(x) = √(x − 2) / (x − 5).',
                'Condición 1 (raíz cuadrada en numerador): x − 2 ≥ 0 ⇒ x ≥ 2.',
                'Condición 2 (denominador no nulo): x − 5 ≠ 0 ⇒ x ≠ 5.',
                'Intersección de ambas condiciones: Dom(f) = [2, 5) ∪ (5, +∞).',
              ],
            ],
            [
              'Inversión de una curva de calibración de Beer-Lambert',
              [
                'Una recta de calibración espectrofotométrica entrega A(C) = 0,04·C + 0,02 (donde C está en μg/mL y A es absorbancia adimensional).',
                'La función es lineal con pendiente 0,04 ≠ 0, por tanto es biyectiva sobre ℝ y admite inversa.',
                'Despejamos C: A − 0,02 = 0,04·C ⇒ C(A) = (A − 0,02) / 0,04.',
                'Si una muestra arroja A = 0,34 (dentro del rango calibrado), su concentración interpolada es C = (0,34 − 0,02) / 0,04 = 0,32 / 0,04 = 8,0 μg/mL.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Restricción de dominio al invertir un modelo cuadrático',
            context:
              'Un sensor térmico responde según una parábola V(T) = aT² + bT + c sobre un rango de operación.',
            analysis:
              'En todo ℝ una parábola NO es inyectiva (dos temperaturas distintas pueden producir igual voltaje V), por lo que no tiene inversa global. Sin embargo, al restringirla al tramo monótono creciente o decreciente del rango de trabajo, sí resulta inyectiva.',
            decision:
              'Asegurar siempre la monotonía (inyectividad) y permanecer dentro del rango calibrado antes de invertir cualquier curva analítica.',
          },
          commonErrors: [
            [
              'Confundir la inversa funcional f⁻¹(x) con el recíproco 1/f(x)',
              'En cálculo, f⁻¹ denota la función que deshace la acción de f (f⁻¹(f(x)) = x), jamás 1/f(x). Para f(x) = 3x, f⁻¹(x) = x/3.',
            ],
            [
              'Evaluar la composición (f ∘ g)(x) en el orden inverso',
              'Se lee de derecha a izquierda: en f(g(x)), g actúa primero sobre x y f actúa sobre la salida de g.',
            ],
            [
              'Incluir x = 0 en el dominio de ln(x) o confundir ≥ 0 con > 0',
              '√0 = 0 sí existe en ℝ, pero ln(0) no está definido (asíntota vertical).',
            ],
          ],
          practice: [
            [
              'Si f(x) = 3x − 1 y g(x) = x² + 2, calcule (f ∘ g)(2) y (g ∘ f)(2).',
              'g(2) = 4 + 2 = 6 ⇒ (f ∘ g)(2) = f(6) = 3(6) − 1 = 17. En cambio f(2) = 5 ⇒ (g ∘ f)(2) = g(5) = 25 + 2 = 27. Se confirma la no conmutatividad.',
            ],
            [
              'Encuentre la función inversa y su dominio para h(x) = (2x + 1)/(x − 3), x ≠ 3.',
              'Sea y = (2x + 1)/(x − 3). Multiplicamos: yx − 3y = 2x + 1 ⇒ x(y − 2) = 3y + 1 ⇒ x = (3y + 1)/(y − 2). Luego h⁻¹(x) = (3x + 1)/(x − 2) con Dom(h⁻¹) = ℝ \\ {2}. Verificación: h(4) = 9 y h⁻¹(9) = 28/7 = 4.',
            ],
            [
              'Explique cómo restringir f(x) = x² para que admita inversa y escriba dicha inversa.',
              'En ℝ no es inyectiva porque f(−2) = f(2) = 4. Restringiendo el dominio a [0, +∞) resulta biyectiva sobre [0, +∞), con inversa f⁻¹(x) = √x.',
            ],
          ],
          unitSummary:
            'El estudio del dominio natural, la composición y la inyectividad sustenta tanto la modelación rigurosa de variables experimentales como el despeje correcto en curvas de calibración analíticas.',
          takeaway: 'Una función tiene inversa solo si es inyectiva; f⁻¹(x) deshace f(x) y no equivale a 1/f(x).',
          feedback: 'Comprueba siempre tu inversa calculando f(f⁻¹(x)) y verificando que se simplifica exactamente a x.',
          sources: [
            ['OpenStax · Precalculus 2e (Cap. 1 Functions)', 'https://openstax.org/books/precalculus-2e/pages/1-introduction-to-functions'],
            ['U. de Chile · Química y Farmacia', 'https://quimica.uchile.cl/carreras/4977/quimica-y-farmacia'],
          ],
        },
      },
      {
        title: 'Funciones exponenciales, logarítmicas y trigonométricas en ciencias farmacéuticas',
        lesson: {
          goal: 'Aplicar propiedades algebraicas de exponenciales y logaritmos para resolver ecuaciones de cinética de primer orden, vida media, pH y Henderson-Hasselbalch, y describir fenómenos periódicos mediante funciones trigonométricas.',
          opening:
            'Pocas familias de funciones impactan tanto la farmacia como las exponenciales y logaritmos: gobiernan la degradación térmica de principios activos, la eliminación plasmática, la escala de pH/pKa, la transmitancia-absorbancia y la ecuación de Arrhenius.',
          sections: [
            [
              'Función exponencial natural eˣ y modelos de primer orden',
              'Para a > 0 y a ≠ 1, f(x) = aˣ tiene dominio ℝ, recorrido (0, +∞), punto fijo (0, 1) y asíntota horizontal y = 0. La base natural e ≈ 2,71828 produce f(x) = eˣ. En cinética química y farmacocinética de primer orden, el decaimiento obedece a C(t) = C₀·e^(−kt), donde k > 0 es la constante de velocidad o eliminación.',
              'La vida media t₁/₂ es el tiempo requerido para que C(t) se reduzca a la mitad de C₀: C₀/2 = C₀·e^(−kt₁/₂) ⇒ 1/2 = e^(−kt₁/₂) ⇒ t₁/₂ = ln(2) / k ≈ 0,6931 / k. Observa que t₁/₂ es independiente de la dosis inicial en cinética de primer orden.',
            ],
            [
              'Función logarítmica, linealización y escalas pH / pKa',
              'El logaritmo en base a (logₐ x) es la inversa exacta de aˣ: logₐ(x) = y ⇔ aʸ = x, con dominio (0, +∞) y recorrido ℝ. Sus tres propiedades operativas son: logₐ(MN) = logₐ M + logₐ N, logₐ(M/N) = logₐ M − logₐ N y logₐ(Mᵖ) = p·logₐ M. Además, el cambio de base relaciona ln y log₁₀: log₁₀(x) = ln(x) / ln(10).',
              'Tomar logaritmos linealiza modelos exponenciales: ln C(t) = ln C₀ − kt es una recta de pendiente −k. En equilibrio ácido-base, pH = −log₁₀[H⁺] y la ecuación de Henderson-Hasselbalch para un ácido débil es pH = pKa + log₁₀([A⁻]/[HA]). Cada unidad de pH cambia la razón [A⁻]/[HA] por un factor de 10.',
            ],
            [
              'Funciones trigonométricas, radianes y fenómenos periódicos',
              'En cálculo universitario los ángulos se miden obligatoriamente en radianes (2π rad = 360°). Sobre la circunferencia unitaria, sen(θ) y cos(θ) poseen dominio ℝ, recorrido [−1, 1] y período 2π, cumpliendo la identidad pitagórica fundamental sen²(θ) + cos²(θ) = 1. La función tan(θ) = sen(θ)/cos(θ) tiene período π y asíntotas en θ = π/2 + kπ.',
              'Una señal periódica general y(t) = D + A·cos(ωt − φ) posee línea media D, amplitud |A| y período T = 2π / |ω|. En cronofarmacología y biorritmos, este modelo describe variaciones circadianas de presión arterial o secreción hormonal (por ejemplo, cortisol).',
            ],
          ],
          table: {
            caption: 'Propiedades y aplicaciones farmacéuticas de funciones trascendentes',
            rows: [
              ['Familia funcional', 'Ecuación característica', 'Aplicación directa en farmacia'],
              ['Exponencial decreciente', 'C(t) = C₀·e^(−kt)', 'Eliminación plasmática y estabilidad de primer orden'],
              ['Logaritmo decimal (log₁₀)', 'pH = −log₁₀[H⁺]; pH = pKa + log([A⁻]/[HA])', 'Ionización ácido-base y absorbancia A = −log₁₀(T)'],
              ['Logaritmo natural (ln)', 'ln C = ln C₀ − kt', 'Determinación gráfica de k mediante regresión lineal'],
              ['Trigonométrica sinusoidal', 'y(t) = D + A·cos(2πt / T)', 'Variación circadiana (T = 24 h) y óptica ondulatoria'],
            ],
          },
          examples: [
            [
              'Tiempo de decaimiento en cinética de primer orden',
              [
                'Un modelo teórico sigue C(t) = C₀·e^(−kt) con C₀ = 80 mg/L y k = 0,1386 h⁻¹. Calcular la vida media y el tiempo necesario para descender a 20 mg/L.',
                'Vida media: t₁/₂ = ln(2) / k ≈ 0,69315 / 0,1386 ≈ 5,0 h.',
                'Para C(t) = 20 mg/L: 20 = 80·e^(−0,1386t) ⇒ 0,25 = e^(−0,1386t).',
                'Aplicamos ln a ambos lados: ln(0,25) = −0,1386t ⇒ −1,3863 = −0,1386t ⇒ t ≈ 10,0 h (exactamente dos vidas medias: 80 → 40 → 20).',
              ],
            ],
            [
              'Cálculo de pH y porcentaje ionizado mediante log₁₀',
              [
                'Para un ácido débil con pKa = 4,76 en un tampón a pH = 5,76, determine la razón [A⁻]/[HA] y el porcentaje ionizado.',
                'Por Henderson-Hasselbalch: 5,76 = 4,76 + log₁₀([A⁻]/[HA]) ⇒ log₁₀([A⁻]/[HA]) = 1,0.',
                'Exponenciando en base 10: [A⁻]/[HA] = 10¹ = 10 : 1.',
                'Fracción ionizada = [A⁻] / ([A⁻] + [HA]) = 10 / (10 + 1) = 10/11 ≈ 0,909 ⇒ 90,9 % ionizado.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Modelación de un ritmo circadiano de concentración endógena',
            context:
              'Un estudio teórico ajusta la concentración sérica de un biomarcador a lo largo del día con C(t) = 12 + 4·cos((π/12)t), donde t se expresa en horas desde la medianoche.',
            analysis:
              'Línea media D = 12 unidades, amplitud |A| = 4 unidades, frecuencia angular ω = π/12 rad/h. El período es T = 2π / (π/12) = 24 horas. Como cos varía entre −1 y 1, C(t) oscila entre un valle de 12 − 4 = 8 y un pico de 12 + 4 = 16.',
            decision:
              'Relacionar la fase y el período con la hora de muestreo: comparar muestras obtenidas a las 08:00 y a las 20:00 sin considerar la oscilación circadiana induce errores interpretativos.',
          },
          commonErrors: [
            [
              'Distribuir el logaritmo sobre una suma: ln(a + b) ≠ ln(a) + ln(b)',
              'El logaritmo convierte PRODUCTOS en sumas, nunca sumas en sumas. Comprueba con a = b = 1: ln(2) ≈ 0,69 ≠ ln(1) + ln(1) = 0.',
            ],
            [
              'Confundir log₁₀ con ln al despejar pH o cinética',
              'pH y pKa usan SIEMPRE base 10 (10^(−pH)); la cinética exponencial continua e^(−kt) usa base e (ln). Mezclarlas introduce un factor erróneo de ln(10) ≈ 2,303.',
            ],
            [
              'Evaluar sen(π/6) con la calculadora en modo grados (DEG)',
              'En modo grados la calculadora interpreta π/6 ≈ 0,52 grados en vez de 30°. Verifica que indique RAD al trabajar con radianes.',
            ],
          ],
          practice: [
            [
              'Calcule el pH de una disolución acuosa ideal con [H⁺] = 2,5 × 10⁻⁴ M (dato: log₁₀(2,5) ≈ 0,398).',
              'pH = −log₁₀(2,5 × 10⁻⁴) = −(log₁₀(2,5) + log₁₀(10⁻⁴)) = −(0,398 − 4) = 3,602 ≈ 3,60.',
            ],
            [
              'Expanda y simplifique la expresión ln(e²ˣ / x³) para x > 0.',
              'Aplicando propiedades de cociente, potencia e inversa: ln(e²ˣ) − ln(x³) = 2x − 3 ln(x).',
            ],
            [
              'Determine amplitud, período y rango de la función C(t) = 12 + 4·cos((π/12)t).',
              'Amplitud = 4; período T = 2π / (π/12) = 24; rango = [12 − 4, 12 + 4] = [8, 16].',
            ],
          ],
          unitSummary:
            'Las funciones exponenciales, logarítmicas y trigonométricas traducen procesos químicos y fisiológicos continuos a ecuaciones despejables con precisión, vinculando directamente las escalas de pH, vidas medias y ritmos biológicos.',
          takeaway: 'Usa ln para base e (e^(−kt)) y log₁₀ para pH/pKa y absorbancia; un cambio de 1 unidad de pH multiplica por 10 la razón de especies.',
          feedback: 'Antes de responder, confirma si el problema emplea base e o base 10 y si los ángulos están en radianes.',
          sources: [
            ['OpenStax · Algebra and Trigonometry 2e (Cap. 6 Exponenciales y Logaritmos)', 'https://openstax.org/books/algebra-and-trigonometry-2e/pages/6-introduction-to-exponential-logarithmic-functions'],
            ['OpenStax · Calculus Volume 1 (Cap. 1)', 'https://openstax.org/books/calculus-volume-1/pages/1-introduction'],
          ],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf102-u3-q1',
        domain: 'Cálculo',
        question: 'El dominio natural de la función real f(x) = √(x − 2) / (x − 5) es:',
        options: ['[2, +∞)', '(2, 5) ∪ (5, +∞)', '[2, 5) ∪ (5, +∞)', 'ℝ \\ {5}'],
        correct: 2,
        explanation: 'El radicando exige x − 2 ≥ 0 (x ≥ 2) y el denominador exige x ≠ 5. La intersección es [2, 5) ∪ (5, +∞).',
      },
      {
        id: 'qf102-u3-q2',
        domain: 'Cálculo',
        question: 'Si f(x) = 3x − 1 y g(x) = x² + 2, ¿cuánto vale (f ∘ g)(2)?',
        options: ['11', '17', '25', '27'],
        correct: 1,
        explanation: 'Primero evaluamos g(2) = 2² + 2 = 6; luego f(6) = 3(6) − 1 = 17. (27 corresponde al orden inverso g ∘ f).',
      },
      {
        id: 'qf102-u3-q3',
        domain: 'Cálculo',
        question: 'Para una recta de calibración A(C) = 0,04·C + 0,02, ¿qué concentración C corresponde a A = 0,34?',
        options: ['7,5 μg/mL', '8,0 μg/mL', '8,5 μg/mL', '9,0 μg/mL'],
        correct: 1,
        explanation: 'La inversa es C(A) = (A − 0,02)/0,04 = (0,34 − 0,02)/0,04 = 0,32/0,04 = 8,0 μg/mL.',
      },
      {
        id: 'qf102-u3-q4',
        domain: 'Caso aplicado',
        question: 'En un decaimiento de primer orden con vida media t₁/₂ = 5,0 h y concentración inicial C₀ = 80 mg/L, ¿cuánto tiempo toma bajar a 20 mg/L?',
        options: ['7,5 h', '10,0 h', '15,0 h', '20,0 h'],
        correct: 1,
        explanation: 'De 80 a 40 mg/L transcurre 1 vida media (5,0 h) y de 40 a 20 mg/L otra vida media adicional: en total 2 × 5,0 = 10,0 h.',
      },
      {
        id: 'qf102-u3-q5',
        domain: 'Interpretación',
        question: 'En la ecuación de Henderson-Hasselbalch para un ácido débil, si pH = pKa + 1, entonces el porcentaje de forma ionizada [A⁻] es aproximadamente:',
        options: ['50,0 %', '75,0 %', '90,9 %', '99,0 %'],
        correct: 2,
        explanation: 'Si pH − pKa = 1, entonces [A⁻]/[HA] = 10¹ = 10. La fracción ionizada es 10/(10 + 1) = 10/11 ≈ 90,9 %.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 4 · SEMANAS 13–16
  // =========================================================================
  {
    unitNumber: 4,
    weeks: 'Semanas 13–16',
    title: 'Límites, continuidad e introducción a la derivada',
    summary:
      'Da el salto conceptual al cálculo diferencial: límites laterales e infinitos, formas indeterminadas, definición formal ε–δ, continuidad y Teorema del Valor Intermedio, y la derivada como pendiente tangente y tasa de cambio instantánea.',
    chapters: [
      {
        title: 'Límites, formas indeterminadas, asíntotas y definición ε–δ',
        lesson: {
          goal: 'Evaluar límites finitos, laterales y al infinito resolviendo formas indeterminadas 0/0 e ∞/∞, identificar asíntotas verticales y horizontales, e interpretar y verificar la definición formal ε–δ en funciones lineales.',
          opening:
            'El límite captura lo que ocurre cuando una variable se acerca arbitrariamente a un valor sin necesidad de alcanzarlo. Sin límites no existe una velocidad instantánea de reacción, ni una asíntota de saturación enzimática (Vmax), ni una definición rigurosa de continuidad o derivada.',
          sections: [
            [
              'Concepto de límite, límites laterales y álgebra de límites',
              'Decimos que lim(x→a) f(x) = L cuando los valores de f(x) pueden acercarse arbitrariamente a L tomando x suficientemente cercano a a (con x ≠ a). El límite bilateral existe si y solo si los dos límites laterales existen y coinciden: lim(x→a⁻) f(x) = lim(x→a⁺) f(x) = L.',
              'Las leyes de límites permiten operar sumas, productos y cocientes (siempre que el límite del denominador sea distinto de cero) y evaluar polinomios y funciones continuas por sustitución directa.',
            ],
            [
              'Formas indeterminadas 0/0 y técnicas algebraicas',
              'Cuando la sustitución directa entrega 0/0, el límite NO está determinado y puede resultar cualquier número real o infinito. Para resolverlo se elimina el factor responsable de la anulación mediante: (1) factorización polinomial y cancelación; (2) racionalización multiplicando por el conjugado; o (3) simplificación de fracciones compuestas.',
              'El límite trigonométrico notable lim(x→0) [sen(x)/x] = 1 (con x en radianes) resulta indispensable para derivar posteriormente funciones trigonométricas.',
            ],
            [
              'Límites al infinito, asíntotas y cinética de saturación',
              'El límite lim(x→±∞) f(x) = L define una asíntota horizontal y = L. Para funciones racionales se divide numerador y denominador por la mayor potencia de x del denominador. Si lim(x→a⁺) f(x) = ±∞ o lim(x→a⁻) f(x) = ±∞, la recta x = a es una asíntota vertical.',
              'Un ejemplo farmacéutico clásico es la ecuación de Michaelis-Menten: v(S) = (Vmax·S) / (Km + S). Cuando la concentración de sustrato crece sin límite (S → ∞), lim v(S) = Vmax: la enzima se satura y la velocidad tiende asintóticamente a su máximo teórico.',
            ],
            [
              'Definición formal ε–δ de Cauchy-Weierstrass',
              'Formalmente, lim(x→a) f(x) = L significa: para todo ε > 0 existe un δ > 0 tal que, si 0 < |x − a| < δ, entonces |f(x) − L| < ε. Intuitivamente, ε es la tolerancia exigida en la salida f(x) y δ es el margen de control en la entrada x que garantiza cumplirla.',
            ],
          ],
          table: {
            caption: 'Estrategias para evaluar límites y detectar asíntotas',
            rows: [
              ['Situación al sustituir', 'Técnica indicada', 'Significado geométrico / físico'],
              ['k / 0 (k ≠ 0)', 'Evaluar límites laterales (±∞)', 'Asíntota vertical x = a'],
              ['0 / 0', 'Factorizar, conjugar o límite notable', 'Posible agujero removible o pendiente finita'],
              ['x → ±∞ en cociente racional', 'Dividir por la mayor potencia de x', 'Asíntota horizontal y = L (saturación)'],
              ['Definición ε–δ', 'Acotar |f(x) − L| en términos de |x − a|', 'Tolerancia δ de entrada para asegurar error < ε'],
            ],
          },
          examples: [
            [
              'Resolución de indeterminaciones 0/0 por factorización y racionalización',
              [
                'Caso A: lim(x→3) (x² − 9)/(x − 3). Al sustituir resulta 0/0. Factorizamos: (x − 3)(x + 3)/(x − 3) = x + 3 (para x ≠ 3). Evaluando: lim(x→3) (x + 3) = 6.',
                'Caso B: lim(x→0) [√(x + 4) − 2] / x. Multiplicamos por el conjugado [√(x + 4) + 2] en numerador y denominador.',
                'El numerador queda (x + 4) − 4 = x. Cancelamos x (con x ≠ 0): 1 / [√(x + 4) + 2]. Evaluando en x = 0 se obtiene 1 / (2 + 2) = 1/4.',
              ],
            ],
            [
              'Demostración ε–δ de un límite lineal',
              [
                'Probar formalmente que lim(x→2) (3x − 1) = 5.',
                'Dado cualquier ε > 0, queremos garantizar |(3x − 1) − 5| < ε.',
                'Simplificamos la expresión: |3x − 6| = 3|x − 2|. Para que 3|x − 2| < ε basta exigir |x − 2| < ε/3.',
                'Elegimos δ = ε/3 > 0. Entonces, si 0 < |x − 2| < δ = ε/3, se cumple |(3x − 1) − 5| = 3|x − 2| < 3(ε/3) = ε. Queda demostrado.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Límite de saturación en la ecuación enzimática de Michaelis-Menten',
            context:
              'La velocidad inicial de metabolización hepática de un fármaco modelo responde a v(S) = (Vmax·S) / (Km + S), donde S ≥ 0 es la concentración de sustrato y Vmax, Km > 0 son constantes.',
            analysis:
              'Al evaluar S → 0⁺, v(S) ≈ (Vmax/Km)·S (cinética casi lineal o de primer orden). Al evaluar S → +∞, dividimos numerador y denominador por S: lim(S→∞) Vmax / (Km/S + 1) = Vmax / (0 + 1) = Vmax (cinética de orden cero, saturación).',
            decision:
              'Reconocer esta transición asintótica explica por qué ciertos fármacos de metabolismo saturable exhiben incrementos desproporcionados de concentración plasmática cuando se superan las dosis lineales.',
          },
          commonErrors: [
            [
              'Concluir que 0/0 equivale a 0 o a 1',
              '0/0 es una forma indeterminada, no un número. Por ejemplo, lim(x→0) 5x/x = 5 y lim(x→0) x²/x = 0.',
            ],
            [
              'Olvidar la condición 0 < |x − a| en la definición de límite',
              'El valor f(a) puede no existir o ser diferente de L; el límite depende únicamente de los puntos cercanos pero distintos de a.',
            ],
            [
              'Suponer que una función racional nunca puede cruzar su asíntota horizontal',
              'No puede cruzar una asíntota vertical, pero sí puede cortar una asíntota horizontal en valores finitos de x.',
            ],
          ],
          practice: [
            [
              'Calcule lim(x→2) (x² − 5x + 6) / (x − 2).',
              'Al sustituir da 0/0. Factorizamos: x² − 5x + 6 = (x − 2)(x − 3). Cancelamos (x − 2) y evaluamos en x = 2: 2 − 3 = −1.',
            ],
            [
              '¿Qué valor de δ garantiza |(3x − 1) − 5| < 0,06 en el entorno de x = 2?',
              'Como |(3x − 1) − 5| = 3|x − 2|, exigimos 3|x − 2| < 0,06 ⇒ |x − 2| < 0,02. Basta elegir δ = 0,02.',
            ],
            [
              'Determine las asíntotas verticales y horizontales de f(x) = (2x² + 1) / (x² − 4).',
              'Verticales: x² − 4 = 0 ⇒ x = −2 y x = 2 (el numerador vale 9 ≠ 0). Horizontal: lim(x→±∞) (2 + 1/x²)/(1 − 4/x²) = 2 ⇒ y = 2.',
            ],
          ],
          unitSummary:
            'El concepto de límite y su formulación ε–δ permiten cuantificar tendencias, remover indeterminaciones 0/0 y describir asíntotas de saturación enzimática y comportamientos extremos.',
          takeaway: 'Una forma 0/0 no determina el límite; resuélvela algebraicamente antes de concluir.',
          feedback: 'Revisa siempre si los límites laterales por izquierda y derecha coinciden antes de afirmar que el límite existe.',
          sources: [
            ['OpenStax · Calculus Volume 1 (2.3 Limit Laws)', 'https://openstax.org/books/calculus-volume-1/pages/2-3-the-limit-laws'],
            ['OpenStax · Calculus Volume 1 (2.5 Precise Definition of a Limit)', 'https://openstax.org/books/calculus-volume-1/pages/2-5-the-precise-definition-of-a-limit'],
          ],
        },
      },
      {
        title: 'Continuidad, Teorema del Valor Intermedio e introducción a la derivada',
        lesson: {
          goal: 'Verificar continuidad puntual y clasificar discontinuidades, aplicar el Teorema del Valor Intermedio (Bolzano) para garantizar raíces y calcular derivadas iniciales mediante el límite del cociente incremental interpretándolas como tasas de cambio instantáneas.',
          opening:
            'En farmacología y cinética química no basta saber cuánto cambió la concentración durante dos horas: necesitamos conocer la velocidad exacta en un instante dado. Esa velocidad instantánea es la derivada, construida directamente como un límite.',
          sections: [
            [
              'Continuidad en un punto y tipos de discontinuidad',
              'Una función f es continua en x = a si cumple simultáneamente tres condiciones: (1) f(a) está definida; (2) existe el límite finito lim(x→a) f(x); y (3) lim(x→a) f(x) = f(a). Si falla la condición (1) o (3) pero el límite finito existe, la discontinuidad es removible (evitable); si los límites laterales existen pero difieren, es de salto; si algún límite es ±∞, es infinita (esencial).',
              'Los polinomios, exponenciales, logaritmos (en x > 0) y funciones trigonométricas (en su dominio) son continuas, y las sumas, productos, cocientes (denominador no nulo) y composiciones de funciones continuas conservan la continuidad.',
            ],
            [
              'Teorema del Valor Intermedio (TVI) y Bolzano',
              'Si f es continua en el intervalo cerrado [a, b] y k es cualquier número entre f(a) y f(b), entonces existe al menos un c ∈ (a, b) tal que f(c) = k. Su caso particular más útil es el teorema de Bolzano: si f es continua en [a, b] y f(a)·f(b) < 0 (cambian de signo), existe al menos una raíz c ∈ (a, b) con f(c) = 0.',
              'Este teorema fundamenta el método numérico de bisección para resolver ecuaciones trascendentes (como pH exacto en sistemas polipróticos) que carecen de despeje algebraico simple.',
            ],
            [
              'La derivada como límite del cociente incremental',
              'La tasa de cambio promedio de f entre x y x + h es [f(x + h) − f(x)] / h (pendiente de la recta secante). Al hacer tender h → 0 se obtiene la derivada: f′(x) = lim(h→0) [f(x + h) − f(x)] / h, siempre que este límite finito exista.',
              'Geométricamente, f′(a) es la pendiente de la recta tangente a la curva y = f(x) en el punto (a, f(a)), cuya ecuación es y − f(a) = f′(a)·(x − a). Toda función derivable en a es necesariamente continua en a, pero el recíproco es falso (contraejemplo clásico: f(x) = |x| es continua en 0 pero no derivable en 0).',
            ],
            [
              'Reglas elementales iniciales e interpretación cinética',
              'A partir de la definición se deducen las primeras reglas: (c)′ = 0, (xⁿ)′ = n·xⁿ⁻¹, (c·f)′ = c·f′, (f ± g)′ = f′ ± g′, (eᵃˣ)′ = a·eᵃˣ y (ln x)′ = 1/x (x > 0). En cinética química, si C(t) expresa la concentración en mg/L en función de t en horas, C′(t) entrega la velocidad instantánea de cambio en mg/(L·h): negativa durante la eliminación o degradación y positiva durante la absorción.',
            ],
          ],
          table: {
            caption: 'Diferenciación entre cambio promedio, continuidad y derivabilidad',
            rows: [
              ['Concepto', 'Expresión matemática', 'Interpretación o condición clave'],
              ['Tasa promedio en [a, b]', '[f(b) − f(a)] / (b − a)', 'Pendiente de la recta secante'],
              ['Tasa instantánea en a', 'lim(h→0) [f(a + h) − f(a)] / h', 'Pendiente de la recta tangente y = f(a)+f′(a)(x−a)'],
              ['Continuidad en a', 'lim(x→a) f(x) = f(a)', 'Sin saltos, huecos ni asíntotas en a'],
              ['Relación lógica', 'Derivable ⇒ Continua', 'Continua NO garantiza derivable (ej. |x| en 0)'],
            ],
          },
          examples: [
            [
              'Cálculo de constante para asegurar continuidad en función por tramos',
              [
                'Sea f(x) = kx + 1 si x ≤ 2, y f(x) = x² − 1 si x > 2. Determine k para que f sea continua en x = 2.',
                'Valor y límite izquierdo: f(2) = lim(x→2⁻) (kx + 1) = 2k + 1.',
                'Límite derecho: lim(x→2⁺) (x² − 1) = 2² − 1 = 3.',
                'Igualamos para que exista el límite y coincida con f(2): 2k + 1 = 3 ⇒ 2k = 2 ⇒ k = 1.',
              ],
            ],
            [
              'Derivada por definición y velocidad instantánea de eliminación',
              [
                'Parte A: derivar f(x) = x² en x = 3 por definición. f′(3) = lim(h→0) [(3 + h)² − 9] / h = lim(h→0) (9 + 6h + h² − 9) / h = lim(h→0) (6 + h) = 6.',
                'Parte B: si C(t) = 100·e^(−0,2t) mg/L modela la concentración tras un bolo teórico, C′(t) = 100·(−0,2)·e^(−0,2t) = −20·e^(−0,2t).',
                'En t = 0 h, la velocidad instantánea inicial es C′(0) = −20 mg/(L·h) (el signo negativo indica disminución de concentración).',
              ],
            ],
          ],
          applicationCase: {
            title: 'Unidades y lectura crítica del signo en la derivada cinética',
            context:
              'Un informe experimental grafica la concentración de un reactivo frente al tiempo y reporta en un instante temprano C′(t₁) = −0,35 M/min y en un producto P′(t₁) = +0,35 M/min.',
            analysis:
              'Las unidades de la derivada siempre corresponden a [unidad de salida] / [unidad de entrada]. El signo negativo indica decrecimiento estricto de la concentración del reactivo, mientras que el signo positivo de igual magnitud refleja aparición equimolar del producto.',
            decision:
              'Reportar siempre la derivada con signo e interpretación dimensional explícita; esta base enlaza directamente con el curso siguiente de Cálculo Diferencial e Integral (QF-202).',
          },
          commonErrors: [
            [
              'Afirmar que toda función continua en un punto es derivable allí',
              'Las esquinas o vértices agudos son continuos pero carecen de recta tangente única (por ejemplo, |x| en x = 0 tiene derivadas laterales −1 y +1).',
            ],
            [
              'Aplicar el Teorema de Bolzano a una función discontinua',
              'La función f(x) = 1/x cumple f(−1) = −1 < 0 y f(1) = 1 > 0, pero no tiene raíz en [−1, 1] porque es discontinua en x = 0.',
            ],
            [
              'Olvidar la constante del exponente al derivar eᵃˣ',
              'La derivada de e^(−0,2t) NO es e^(−0,2t), sino −0,2·e^(−0,2t). El factor a siempre baja multiplicando.',
            ],
          ],
          practice: [
            [
              'Demuestre usando el Teorema de Bolzano que g(x) = x³ + x − 3 tiene al menos una raíz real en (1, 2).',
              'Como g es polinomial, es continua en [1, 2]. Evaluando: g(1) = 1 + 1 − 3 = −1 < 0 y g(2) = 8 + 2 − 3 = 7 > 0. Al cambiar de signo, Bolzano garantiza al menos un c ∈ (1, 2) tal que g(c) = 0.',
            ],
            [
              'Halle f′(x) por definición para f(x) = 1/x (x ≠ 0) y evalúe la pendiente en x = 2.',
              'lim(h→0) [1/(x + h) − 1/x] / h = lim(h→0) [−h / (x(x + h)h)] = lim(h→0) −1 / [x(x + h)] = −1/x². En x = 2, la pendiente es f′(2) = −1/4.',
            ],
            [
              'Determine la ecuación de la recta tangente a y = x² + 3x en el punto de abscisa x = 1.',
              'Punto: y(1) = 1 + 3 = 4 ⇒ (1, 4). Pendiente: y′(x) = 2x + 3 ⇒ y′(1) = 5. Recta tangente: y − 4 = 5(x − 1) ⇒ y = 5x − 1.',
            ],
          ],
          unitSummary:
            'La continuidad garantiza comportamientos regulares sin saltos (base de Bolzano), y la derivada como límite del cociente incremental abre la puerta al estudio formal de tasas de cambio instantáneas, optimización y cinética en QF-202.',
          takeaway: 'La derivada f′(a) es la pendiente tangente y mide la tasa instantánea en unidades de [y]/[x]; derivable implica continua.',
          feedback: 'Antes de aplicar el TVI/Bolzano verifica explícitamente la continuidad en todo el intervalo cerrado [a, b].',
          sources: [
            ['OpenStax · Calculus Volume 1 (2.4 Continuity)', 'https://openstax.org/books/calculus-volume-1/pages/2-4-continuity'],
            ['OpenStax · Calculus Volume 1 (3.1 Defining the Derivative)', 'https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative'],
            ['MIT OCW 18.01SC · Single Variable Calculus', 'https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/'],
          ],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf102-u4-q1',
        domain: 'Cálculo',
        question: 'El valor de lim(x→0) [√(x + 4) − 2] / x es:',
        options: ['0', '1/4', '1/2', 'No existe'],
        correct: 1,
        explanation: 'Racionalizando con el conjugado √(x + 4) + 2 se obtiene 1 / [√(x + 4) + 2]. Al evaluar en x = 0 resulta 1/(2 + 2) = 1/4.',
      },
      {
        id: 'qf102-u4-q2',
        domain: 'Interpretación',
        question: 'En el modelo de Michaelis-Menten v(S) = (Vmax·S) / (Km + S), ¿qué representa lim(S→∞) v(S) = Vmax?',
        options: [
          'Una asíntota vertical de concentración mínima',
          'Una asíntota horizontal correspondiente a la saturación enzimática',
          'Una discontinuidad de salto',
          'El valor donde la velocidad se anula',
        ],
        correct: 1,
        explanation: 'Al aumentar indefinidamente la concentración de sustrato, la velocidad tiende a la asíntota horizontal y = Vmax (saturación enzimática).',
      },
      {
        id: 'qf102-u4-q3',
        domain: 'Cálculo',
        question: 'Para que f(x) = kx + 1 (x ≤ 2) y f(x) = x² − 1 (x > 2) sea continua en x = 2, el valor de k debe ser:',
        options: ['0', '1', '2', '3'],
        correct: 1,
        explanation: 'Los límites laterales deben igualarse: 2k + 1 = 2² − 1 = 3 ⇒ 2k = 2 ⇒ k = 1.',
      },
      {
        id: 'qf102-u4-q4',
        domain: 'Conocimiento',
        question: '¿Por qué el Teorema de Bolzano no puede aplicarse a f(x) = 1/x en [−1, 1] aunque f(−1) < 0 y f(1) > 0?',
        options: [
          'Porque la función no es derivable en x = 1',
          'Porque f presenta una discontinuidad infinita en x = 0 ∈ [−1, 1]',
          'Porque el intervalo debe ser abierto',
          'Porque f no es polinomial de grado par',
        ],
        correct: 1,
        explanation: 'Bolzano exige continuidad en todo el intervalo cerrado [a, b]. Como 1/x no está definida ni es continua en x = 0, no garantiza ninguna raíz.',
      },
      {
        id: 'qf102-u4-q5',
        domain: 'Caso aplicado',
        question: 'Si la concentración de un fármaco sigue C(t) = 100·e^(−0,2t) mg/L, su tasa instantánea de cambio inicial C′(0) es:',
        options: ['−20 mg/(L·h)', '−0,2 mg/(L·h)', '+20 mg/(L·h)', '100 mg/(L·h)'],
        correct: 0,
        explanation: 'Derivando: C′(t) = 100·(−0,2)·e^(−0,2t) = −20·e^(−0,2t). En t = 0, e⁰ = 1, por lo que C′(0) = −20 mg/(L·h).',
      },
    ],
  },
];

// =========================================================================
// EVALUACIÓN FINAL SEMESTRAL · QF-102 (12 preguntas integradoras)
// =========================================================================
export const QF102_FINAL_EXAM: EvalQuestion[] = [
  {
    id: 'qf102-final-q1',
    domain: 'Conocimiento',
    question: 'En lógica proposicional, la negación de la afirmación universal «∀x ∈ U, P(x) ∧ Q(x)» es:',
    options: [
      '∀x ∈ U, ¬P(x) ∨ ¬Q(x)',
      '∃x ∈ U, ¬P(x) ∨ ¬Q(x)',
      '∃x ∈ U, ¬P(x) ∧ ¬Q(x)',
      '∀x ∈ U, ¬P(x) ∧ ¬Q(x)',
    ],
    correct: 1,
    explanation: 'Al negar el cuantificador universal se transforma en existencial (∃), y por la ley de De Morgan ¬(P ∧ Q) ≡ ¬P ∨ ¬Q.',
  },
  {
    id: 'qf102-final-q2',
    domain: 'Cálculo',
    question: 'La especificación de un comprimido es |C − 500| ≤ 25 mg. ¿Cuál es el intervalo de aceptación?',
    options: ['[450, 550] mg', '[475, 525] mg', '(475, 525) mg', '[485, 515] mg'],
    correct: 1,
    explanation: 'La desigualdad |C − 500| ≤ 25 equivale a −25 ≤ C − 500 ≤ 25, es decir, 475 ≤ C ≤ 525 (extremos incluidos).',
  },
  {
    id: 'qf102-final-q3',
    domain: 'Caso aplicado',
    question: 'Se administran 100 mg en cada vida media permaneciendo el 50 % de la dosis previa (r = 0,5). ¿Qué cantidad total hay justo después de la cuarta dosis?',
    options: ['150,0 mg', '175,0 mg', '187,5 mg', '200,0 mg'],
    correct: 2,
    explanation: 'Suma geométrica: 100·(1 − 0,5⁴)/(1 − 0,5) = 100·0,9375/0,5 = 187,5 mg (100 + 50 + 25 + 12,5).',
  },
  {
    id: 'qf102-final-q4',
    domain: 'Cálculo',
    question: 'Según el teorema de De Moivre, el valor de (1 + i√3)³ en forma binomial es:',
    options: ['−8', '8', '−8i', '1 + 3i√3'],
    correct: 0,
    explanation: 'El módulo es r = √(1 + 3) = 2 y el argumento es θ = π/3. Entonces z³ = 2³(cos π + i sen π) = 8(−1) = −8.',
  },
  {
    id: 'qf102-final-q5',
    domain: 'Cálculo',
    question: 'Si P(x) = x³ − 6x² + 11x − 6 se divide por (x − 2), ¿cuál es el resto y el cociente?',
    options: [
      'Resto 0; cociente x² − 4x + 3',
      'Resto 2; cociente x² − 5x + 6',
      'Resto 0; cociente x² − 5x + 6',
      'Resto −6; cociente x² − 4x + 3',
    ],
    correct: 0,
    explanation: 'P(2) = 8 − 24 + 22 − 6 = 0, y (x − 2)(x² − 4x + 3) = (x − 2)(x − 1)(x − 3) = x³ − 6x² + 11x − 6.',
  },
  {
    id: 'qf102-final-q6',
    domain: 'Caso aplicado',
    question: 'Para preparar 500 mL de solución al 70 % v/v mezclando alcohol al 96 % (x) y al 40 % (y), ¿qué volumen aproximado de alcohol al 96 % se requiere?',
    options: ['232,1 mL', '250,0 mL', '267,9 mL', '350,0 mL'],
    correct: 2,
    explanation: 'Con x + y = 500 y 0,96x + 0,40y = 350, se obtiene 0,56x = 150 ⇒ x ≈ 267,9 mL (y ≈ 232,1 mL).',
  },
  {
    id: 'qf102-final-q7',
    domain: 'Interpretación',
    question: '¿Cuál es la inversa de la matriz A = [[2, 1], [5, 3]]?',
    options: [
      '[[3, −1], [−5, 2]]',
      '[[−3, 1], [5, −2]]',
      '[[2, −1], [−5, 3]]',
      'No existe porque det(A) = 0',
    ],
    correct: 0,
    explanation: 'det(A) = 2·3 − 1·5 = 1, luego A⁻¹ = [[3, −1], [−5, 2]]. Se verifica que A·A⁻¹ = I₂.',
  },
  {
    id: 'qf102-final-q8',
    domain: 'Cálculo',
    question: 'La función inversa de h(x) = (2x + 1)/(x − 3) (x ≠ 3) es:',
    options: [
      'h⁻¹(x) = (x − 3)/(2x + 1)',
      'h⁻¹(x) = (3x + 1)/(x − 2)',
      'h⁻¹(x) = (2x − 1)/(x + 3)',
      'h⁻¹(x) = (3x − 1)/(x + 2)',
    ],
    correct: 1,
    explanation: 'De y = (2x + 1)/(x − 3) se despeja x(y − 2) = 3y + 1, dando h⁻¹(x) = (3x + 1)/(x − 2) con x ≠ 2.',
  },
  {
    id: 'qf102-final-q9',
    domain: 'Caso aplicado',
    question: 'Con log₁₀(2,5) ≈ 0,398, ¿cuál es el pH de una disolución acuosa ideal con [H⁺] = 2,5 × 10⁻⁴ M?',
    options: ['3,60', '4,00', '4,40', '2,50'],
    correct: 0,
    explanation: 'pH = −log₁₀(2,5 × 10⁻⁴) = 4 − log₁₀(2,5) ≈ 4 − 0,398 = 3,60.',
  },
  {
    id: 'qf102-final-q10',
    domain: 'Interpretación',
    question: 'Para la señal circadiana C(t) = 12 + 4·cos((π/12)t), su amplitud y período son respectivamente:',
    options: ['Amplitud 12 y período 12 h', 'Amplitud 4 y período 24 h', 'Amplitud 4 y período 12 h', 'Amplitud 16 y período 24 h'],
    correct: 1,
    explanation: 'La amplitud es |A| = 4 y el período es T = 2π / ω = 2π / (π/12) = 24 h.',
  },
  {
    id: 'qf102-final-q11',
    domain: 'Cálculo',
    question: 'El límite bilateral lim(x→2) (x² − 5x + 6)/(x − 2) es igual a:',
    options: ['−1', '0', '1', 'No existe'],
    correct: 0,
    explanation: 'Factorizando el numerador como (x − 2)(x − 3) y cancelando (x − 2) queda lim(x→2) (x − 3) = −1.',
  },
  {
    id: 'qf102-final-q12',
    domain: 'Cálculo',
    question: 'La ecuación de la recta tangente a y = x² + 3x en el punto donde x = 1 es:',
    options: ['y = 5x + 1', 'y = 5x − 1', 'y = 4x + 1', 'y = 3x + 1'],
    correct: 1,
    explanation: 'y(1) = 4 y la pendiente es y′(1) = 2(1) + 3 = 5. Entonces y − 4 = 5(x − 1), simplificando a y = 5x − 1.',
  },
];

// Exportaciones de compatibilidad hacia atrás con la vista existente
export const QF102_ALL_LESSONS: Lesson[] = QF102_UNITS.flatMap(u =>
  u.chapters.map(c => c.lesson),
);
