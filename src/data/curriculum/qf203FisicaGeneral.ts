import type { Lesson } from './lessons';
import type { EvalQuestion } from './unitSemesterAssessments';
import type { UniversityUnit } from './quimicaFarmaciaTrack';

export const QF203_UNITS: UniversityUnit[] = [
  // =========================================================================
  // UNIDAD 1 · SEMANAS 1–4
  // =========================================================================
  {
    unitNumber: 1,
    weeks: 'Semanas 1–4',
    title: 'Mecánica y fundamentos físicos',
    summary:
      'Establece el lenguaje cuantitativo de la física clásica: magnitudes del Sistema Internacional (SI), análisis dimensional, vectores y cinemática, leyes de Newton con fricción, trabajo, energía mecánica y potencia, conectados con operaciones y equipos farmacéuticos.',
    chapters: [
      {
        title: 'Magnitudes, unidades SI, análisis dimensional, vectores y cinemática',
        lesson: {
          physicsChart: 'kinematics',
          goal: 'Convertir magnitudes entre unidades derivadas y el Sistema Internacional (SI), validar ecuaciones mediante análisis dimensional, descomponer vectores y resolver problemas de cinemática en una dimensión (MRU y MRUA).',
          opening:
            'Un error de unidades en un laboratorio o planta farmacéutica —como confundir gramos por centímetro cúbico con kilogramos por metro cúbico, o mmHg con pascales— invalida desde la calibración de una bomba hasta el control de estabilidad de un medicamento.',
          sections: [
            [
              'Sistema Internacional (SI), prefijos y análisis dimensional',
              'Toda magnitud física se expresa mediante un valor numérico y una unidad. El Sistema Internacional (SI) se fundamenta en siete unidades base; para mecánica, fluidos, termodinámica y electricidad emplearemos principalmente metro (m), kilogramo (kg), segundo (s), kelvin (K), amperio (A) y mol (mol). De ellas surgen unidades derivadas como newton (1 N = 1 kg·m/s²), pascal (1 Pa = 1 N/m²), julio (1 J = 1 N·m), vatio (1 W = 1 J/s) y ohmio (1 Ω = 1 V/A).',
              'El análisis dimensional verifica la coherencia física de toda ecuación usando dimensiones fundamentales: longitud [L], masa [M], tiempo [T]. Dos términos solo pueden sumarse o igualarse si comparten exactamente las mismas dimensiones. Por ejemplo, en x = v₀·t + ½·a·t², los tres términos poseen dimensión [L]: [L/T]·[T] = [L] y [L/T²]·[T²] = [L]. Aunque la coherencia dimensional no garantiza que una constante numérica sea correcta, su incumplimiento detecta al instante un error de despeje.',
            ],
            [
              'Escalares, vectores y cinemática en una dimensión',
              'Una magnitud escalar queda determinada por un número y su unidad (masa, densidad, temperatura, energía). Una magnitud vectorial requiere además dirección y sentido (posición, desplazamiento, velocidad, aceleración, fuerza). En dos dimensiones, un vector de módulo F que forma un ángulo θ respecto al eje horizontal se descompone en F_x = F·cos θ y F_y = F·sin θ, recuperando su magnitud por F = √(F_x² + F_y²).',
              'La cinemática describe el movimiento sin atender a las causas que lo producen. En una dimensión, la velocidad instantánea es v = dx/dt (m/s) y la aceleración es a = dv/dt = d²x/dt² (m/s²). Cuando la aceleración es constante (MRUA) se cumplen las ecuaciones integradas v(t) = v₀ + a·t, x(t) = x₀ + v₀·t + ½·a·t² y la relación independiente del tiempo v² = v₀² + 2·a·(x − x₀). Usa el gráfico interactivo inferior para modificar v₀, a y t y comprobar cómo la curvatura de x(t) depende del signo de la aceleración.',
            ],
          ],
          table: {
            caption: 'Magnitudes, unidades SI, dimensiones y equivalencias de uso frecuente en farmacia',
            rows: [
              ['Magnitud', 'Unidad SI (símbolo)', 'Dimensión / conversión útil'],
              ['Longitud / diámetro', 'metro (m)', '[L]; 1 mm = 10⁻³ m; 1 nm = 10⁻⁹ m'],
              ['Velocidad', 'metro por segundo (m/s)', '[L·T⁻¹]; 1 m/s = 3,6 km/h'],
              ['Densidad', 'kg/m³', '[M·L⁻³]; 1 g/cm³ = 1000 kg/m³'],
              ['Presión', 'pascal (Pa = N/m²)', '[M·L⁻¹·T⁻²]; 1 mmHg ≈ 133,322 Pa; 1 atm = 101 325 Pa'],
              ['Aceleración', 'm/s²', '[L·T⁻²]; g ≈ 9,81 m/s²'],
            ],
          },
          examples: [
            [
              'Conversiones críticas de laboratorio al Sistema Internacional',
              [
                'Convierta al SI: (a) 72 km/h, (b) densidad de una solución ρ = 1,25 g/cm³ y (c) presión arterial o de línea P = 150 mmHg.',
                'Velocidad: 72 km/h × (1000 m / 1 km) × (1 h / 3600 s) = 72 / 3,6 = 20,0 m/s.',
                'Densidad: 1,25 g/cm³ × (1 kg / 1000 g) × (10⁶ cm³ / 1 m³) = 1,25 × 1000 = 1250 kg/m³.',
                'Presión: 150 mmHg × (133,322 Pa / 1 mmHg) = 19 998 Pa ≈ 20,0 kPa. Interpretación: trabajar en unidades SI antes de sustituir en ρ·g·h o Bernoulli evita errores de un factor 1000.',
              ],
            ],
            [
              'Cinemática de una bandeja en una línea automatizada de envasado (MRUA)',
              [
                'Un carro portaviales entra a un tramo recto con velocidad inicial v₀ = 2,0 m/s y acelera uniformemente a a = 0,50 m/s² durante t = 4,0 s. Calcule su desplazamiento x y velocidad final v.',
                'Verificamos coherencia: con x₀ = 0, usamos x(t) = v₀·t + ½·a·t² = (2,0)(4,0) + ½(0,50)(4,0)² = 8,0 + 4,0 = 12,0 m.',
                'Velocidad final: v(4,0) = v₀ + a·t = 2,0 + (0,50)(4,0) = 4,0 m/s.',
                'Comprobación con ecuación sin tiempo: v² = 2² + 2(0,50)(12,0) = 4 + 12 = 16 ⇒ v = 4,0 m/s. Puedes reproducir exactamente estos valores en el gráfico interactivo superior (v₀ = 2, a = 0,5, t = 4).',
              ],
            ],
          ],
          applicationCase: {
            title: 'Prevención de error por factor 1000 en densidad de un excipiente líquido',
            context:
              'Un protocolo de ingeniería farmacéutica pide calcular la presión hidrostática de una columna de 1,2 m de solución de densidad 1,25 g/cm³. Un operador introduce 1,25 directamente en P = ρ·g·h.',
            analysis:
              'Al mezclar g/cm³ con m/s² y m, obtiene 14,7 Pa en lugar de 14 715 Pa (14,72 kPa), subestimando la presión real por un factor exacto de 1000 y arriesgando una selección incorrecta de válvulas y empaques.',
            decision:
              'Aplicar siempre el método de factores de conversión para llevar cada entrada a unidades base SI (kg/m³, m, s) antes de evaluar cualquier fórmula física y verificar la unidad resultante.',
          },
          commonErrors: [
            ['Asumir que 1 g/cm³ equivale a 1 kg/m³ en lugar de 1000 kg/m³.', 'Escribe ambos factores de conversión: g→kg (10⁻³) y cm³→m³ (10⁻⁶); su cociente es 10³.'],
            ['Sumar v₀·t y a·t² olvidando el factor ½ en la ecuación de posición del MRUA.', 'La posición resulta de integrar v(t) = v₀ + a·t; la integral de t es ½·t².'],
            ['Mezclar velocidad escalar (rapidez) con desplazamiento vectorial.', 'En un recorrido cerrado de ida y vuelta, la distancia es positiva pero el desplazamiento neto es cero.'],
          ],
          practice: [
            ['Convierta 36 km/h a m/s y 0,80 g/cm³ a kg/m³.', '36 / 3,6 = 10,0 m/s. Densidad: 0,80 × 1000 = 800 kg/m³.'],
            ['Compruebe mediante análisis dimensional si la relación v = √(2·a·x) es coherente.', 'Lado izquierdo: [v] = L·T⁻¹. Lado derecho: √([L·T⁻²]·[L]) = √(L²·T⁻²) = L·T⁻¹. Coincide exactamente.'],
            ['Un carro parte del reposo (v₀ = 0) y acelera a 1,5 m/s² durante 4 s. Halle x(4) y v(4).', 'x(4) = 0 + ½(1,5)(4²) = 12,0 m; v(4) = 0 + (1,5)(4) = 6,0 m/s.'],
          ],
          unitSummary:
            'El rigor dimensional y la conversión sistemática al SI sustentan todo cálculo en física. Los vectores permiten descomponer magnitudes direccionales, y las ecuaciones del MRUA vinculan posición x(t), velocidad v(t) y aceleración constante a.',
          takeaway: 'Convierte todo al SI antes de operar; el análisis dimensional detecta errores antes de dañar un equipo o un lote.',
          feedback: 'En el siguiente capítulo conectarás el movimiento con las fuerzas que lo producen y con la conservación de la energía.',
          sources: [
            ['OpenStax University Physics Volume 1 — Chapter 1: Units and Measurement', 'https://openstax.org/books/university-physics-volume-1/pages/1-introduction'],
            ['Universidad de Chile — Química y Farmacia (malla curricular)', 'https://quimica.uchile.cl/carreras/4977/quimica-y-farmacia'],
          ],
        },
      },
      {
        title: 'Leyes de Newton, fricción, trabajo, energía mecánica y potencia',
        lesson: {
          goal: 'Aplicar las tres leyes de Newton mediante diagramas de cuerpo libre considerando fuerza normal y fricción, calcular trabajo mecánico y potencia, y resolver problemas mediante el teorema trabajo–energía y conservación de la energía mecánica.',
          opening:
            'Desde la fuerza necesaria para desplazar un carro de medicamentos en un pasillo hospitalario hasta la potencia eléctrica que requiere una bomba para elevar agua purificada a un tanque elevado, la dinámica y la energía explican cuánto cuesta mover o sostener la materia.',
          sections: [
            [
              'Las tres leyes de Newton y el diagrama de cuerpo libre',
              'Primera ley (inercia): si la fuerza neta externa ∑F sobre un cuerpo es nula, su velocidad permanece constante (equilibrio estático si v = 0 o MRU si v ≠ 0). Segunda ley: la aceleración de un cuerpo de masa constante m es directamente proporcional a la fuerza neta e inversamente proporcional a su masa: ∑F = m·a (en newtons, 1 N = 1 kg·m/s²). Tercera ley (acción y reacción): cuando un cuerpo A ejerce una fuerza sobre B, B ejerce sobre A una fuerza de igual magnitud y dirección opuesta, pero aplicada sobre cuerpos distintos.',
              'Sobre una superficie horizontal, la fuerza normal N equilibra al peso P = m·g cuando no hay fuerzas verticales extra. La fuerza de fricción cinética se opone al deslizamiento relativo y cumple f_k = μ_k·N, donde μ_k es el coeficiente de fricción cinético (adimensional). La fricción estática máxima es f_s,max = μ_s·N.',
            ],
            [
              'Trabajo, energía cinética, potencial y conservación de la energía',
              'El trabajo realizado por una fuerza constante F que produce un desplazamiento d formando un ángulo θ entre ambos vectores es W = F·d·cos θ (J = N·m). Si θ = 0° el trabajo es máximo y positivo; si θ = 90° es nulo (como el peso o la normal en un desplazamiento horizontal); si θ = 180° es negativo (como la fricción).',
              'La energía cinética es K = ½·m·v² (J) y la energía potencial gravitatoria es U_g = m·g·h (J). El teorema trabajo–energía establece W_neto = ΔK. Cuando solo actúan fuerzas conservativas (gravedad, resorte ideal), la energía mecánica total se conserva: K_i + U_i = K_f + U_f. La potencia media mide la rapidez de transferencia energética: P = W/t (W = J/s).',
            ],
          ],
          table: {
            caption: 'Fórmulas esenciales de dinámica, trabajo, energía y potencia (unidades SI)',
            rows: [
              ['Ley / magnitud', 'Ecuación', 'Unidades SI y condición'],
              ['Segunda ley de Newton', '∑F = m·a', 'F en N, m en kg, a en m/s²'],
              ['Fricción cinética', 'f_k = μ_k·N', 'μ_k adimensional; se opone al movimiento'],
              ['Trabajo mecánico', 'W = F·d·cos θ', 'J = N·m (nulo si F ⊥ d)'],
              ['Energía cinética / potencial', 'K = ½mv² | U_g = mgh', 'J (kg·m²/s²)'],
              ['Potencia media', 'P = W / t = F·v (colineal)', 'W = J/s (1 kW = 1000 W)'],
            ],
          },
          examples: [
            [
              'Segunda ley de Newton con fricción al desplazar un contenedor de insumos',
              [
                'Una caja de m = 12,0 kg se empuja horizontalmente con F = 48,0 N sobre un piso con μ_k = 0,25 (g = 9,81 m/s²). Calcule la fuerza de fricción f_k, la fuerza neta y la aceleración a.',
                'En el eje vertical no hay movimiento: N = m·g = 12,0 × 9,81 = 117,72 N.',
                'Fricción cinética: f_k = μ_k·N = 0,25 × 117,72 = 29,43 N (opuesta al avance).',
                'Fuerza neta horizontal: F_neta = 48,0 − 29,43 = 18,57 N.',
                'Aceleración: a = F_neta / m = 18,57 / 12,0 ≈ 1,55 m/s². Interpretación: cerca del 61 % de la fuerza aplicada se destina solo a vencer la fricción.',
              ],
            ],
            [
              'Conservación de la energía mecánica y potencia mínima de bombeo',
              [
                'Parte A: Un objeto de m = 2,0 kg desciende desde el reposo por una rampa lisa (sin fricción) de altura h = 5,0 m. Halle el trabajo del peso y la velocidad al llegar abajo.',
                'Trabajo gravitatorio: W_g = m·g·h = 2,0 × 9,81 × 5,0 = 98,1 J.',
                'Por conservación (U_i = K_f): m·g·h = ½·m·v² ⇒ v = √(2·g·h) = √(2 × 9,81 × 5,0) = √98,1 ≈ 9,91 m/s (independiente de la masa).',
                'Parte B: Una bomba eleva m = 100 kg de agua purificada una altura h = 4,0 m en t = 8,0 s. Trabajo mínimo: W = 100 × 9,81 × 4,0 = 3924 J. Potencia útil mínima: P = 3924 / 8,0 = 490,5 W (en la práctica se dimensiona mayor por pérdidas).',
              ],
            ],
          ],
          applicationCase: {
            title: 'Dimensionamiento energético preliminar de una bomba de agua purificada',
            context:
              'Un área de producción necesita elevar 100 L de agua (≈ 100 kg) a un estanque ubicado 4,0 m más arriba en 8,0 s. Se evalúa instalar una bomba cuya potencia útil en placa es de 300 W.',
            analysis:
              'El requerimiento ideal mínimo sin contar pérdidas por fricción ni codos es P = m·g·h/t = 490,5 W. Una bomba de 300 W no alcanza la potencia teórica mínima para cumplir el caudal exigido a esa altura.',
            decision:
              'Descartar el equipo de 300 W y especificar una bomba con potencia útil superior a 490,5 W incorporando además un margen de seguridad para las pérdidas viscosas y la eficiencia electromecánica del motor.',
          },
          commonErrors: [
            ['Confundir masa (kg) con peso (N = m·g).', 'En fórmulas de fuerzas y fricción usa siempre el peso en newtons (N); solo usa kg en m·a o ½mv².'],
            ['Creer que las fuerzas de acción y reacción se cancelan entre sí.', 'Actúan sobre cuerpos distintos; en un diagrama de cuerpo libre solo se dibujan las fuerzas que actúan SOBRE el objeto analizado.'],
            ['Aplicar conservación de la energía mecánica ignorando la fricción presente.', 'Si hay rozamiento no despreciable, usa K_i + U_i + W_nc = K_f + U_f (con W_nc < 0 para la fricción).'],
          ],
          practice: [
            ['Una fuerza horizontal de 20 N empuja una caja de 5 kg sin fricción desde el reposo durante 3 s. Halle a y v(3).', 'a = F/m = 20/5 = 4,0 m/s². Velocidad: v(3) = 4,0 × 3 = 12,0 m/s.'],
            ['¿Qué trabajo realiza una persona que sostiene una caja de 10 kg inmóvil a 1,2 m del suelo?', 'Al ser el desplazamiento d = 0 m, el trabajo mecánico físico W = F·d·cos θ es exactamente 0 J (aunque los músculos consuman energía química interna).'],
            ['Un motor entrega 200 W útiles durante 15 s. ¿Cuánta energía mecánica transfiere?', 'W = P·t = 200 W × 15 s = 3000 J = 3,0 kJ.'],
          ],
          unitSummary:
            'Las leyes de Newton vinculan la fuerza neta con la aceleración. La fricción cinética f_k = μ_k·N se opone al movimiento y disipa energía. El trabajo W = F·d·cos θ, el teorema W_neto = ΔK, la conservación de energía mecánica y la potencia P = W/t permiten evaluar sistemas de transporte y bombeo.',
          takeaway: 'Diferencia siempre masa (kg) de peso (N), y trabajo útil (J) de potencia (W = J/s).',
          feedback: 'En la Unidad 2 extenderás la presión, la energía y el movimiento al comportamiento de líquidos y fluidos en tuberías.',
          sources: [
            ['OpenStax University Physics Volume 1 — Chapter 5: Newton\'s Laws of Motion', 'https://openstax.org/books/university-physics-volume-1/pages/5-introduction'],
            ['OpenStax University Physics Volume 1 — Chapter 7: Work and Kinetic Energy', 'https://openstax.org/books/university-physics-volume-1/pages/7-introduction'],
          ],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf203-u1-q1',
        domain: 'Cálculo',
        question: 'Una densidad de 1,25 g/cm³ expresada en unidades del Sistema Internacional (kg/m³) equivale a:',
        options: ['1,25 kg/m³', '12,5 kg/m³', '125 kg/m³', '1250 kg/m³'],
        correct: 3,
        explanation: '1 g/cm³ = 1000 kg/m³, por lo que 1,25 g/cm³ × 1000 = 1250 kg/m³.',
      },
      {
        id: 'qf203-u1-q2',
        domain: 'Conocimiento',
        question: '¿Qué magnitud física tiene dimensiones [M·L⁻¹·T⁻²] en el Sistema Internacional?',
        options: ['Energía (J)', 'Fuerza (N)', 'Presión (Pa)', 'Potencia (W)'],
        correct: 2,
        explanation: 'Presión = Fuerza / Área = (M·L·T⁻²) / L² = M·L⁻¹·T⁻² (pascal, Pa = N/m²).',
      },
      {
        id: 'qf203-u1-q3',
        domain: 'Cálculo',
        question: 'Una caja de 12 kg es empujada con 48 N sobre una superficie horizontal con μ_k = 0,25 (g = 9,81 m/s²). Su aceleración aproximada es:',
        options: ['1,55 m/s²', '2,45 m/s²', '4,00 m/s²', '0,55 m/s²'],
        correct: 0,
        explanation: 'f_k = 0,25 × 12 × 9,81 = 29,43 N. Luego F_neta = 48 − 29,43 = 18,57 N y a = 18,57/12 ≈ 1,55 m/s².',
      },
      {
        id: 'qf203-u1-q4',
        domain: 'Cálculo',
        question: 'La potencia útil mínima para elevar 100 kg de agua a 4,0 m de altura en 8,0 s (g = 9,81 m/s²) es:',
        options: ['49,1 W', '245,3 W', '490,5 W', '3924 W'],
        correct: 2,
        explanation: 'W = m·g·h = 100 × 9,81 × 4,0 = 3924 J; P = W/t = 3924 / 8,0 = 490,5 W.',
      },
      {
        id: 'qf203-u1-q5',
        domain: 'Interpretación',
        question: 'Si una fuerza constante es perpendicular al desplazamiento (θ = 90°), el trabajo mecánico que realiza es:',
        options: ['Máximo positivo', 'Igual a m·g·h', 'Cero', 'Negativo igual a −F·d'],
        correct: 2,
        explanation: 'W = F·d·cos(90°) = 0 J porque no existe componente de la fuerza en la dirección del desplazamiento.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 2 · SEMANAS 5–8
  // =========================================================================
  {
    unitNumber: 2,
    weeks: 'Semanas 5–8',
    title: 'Fluidos y transporte',
    summary:
      'Analiza el comportamiento estático y dinámico de líquidos y gases: densidad, presión hidrostática, principios de Pascal y Arquímedes, ecuación de continuidad, ecuación de Bernoulli y sus límites, viscosidad, ley de Poiseuille y número de Reynolds.',
    chapters: [
      {
        title: 'Densidad, presión hidrostática, principio de Pascal y principio de Arquímedes',
        lesson: {
          physicsChart: 'hydrostatic',
          goal: 'Calcular presiones absolutas y manométricas en función de la profundidad y la densidad del fluido, aplicar el principio de Pascal a sistemas hidráulicos y determinar el empuje de flotación mediante el principio de Arquímedes.',
          opening:
            'La presión hidrostática explica por qué se cuelga un matraz de infusión por gravedad a cierta altura sobre el paciente, por qué los densímetros flotan a distinto nivel según la concentración de un jarabe y cómo operan las prensas hidráulicas en tableteado.',
          sections: [
            [
              'Densidad, presión y variación hidrostática con la profundidad',
              'La densidad ρ = m/V (kg/m³) mide la masa por unidad de volumen de un fluido. La presión es la fuerza normal por unidad de área P = F_⊥/A (Pa = N/m²). En un fluido incompresible en reposo sujeto a gravedad uniforme, la presión aumenta linealmente con la profundidad h: P(h) = P₀ + ρ·g·h, donde P₀ es la presión en la superficie libre (p. ej., P_atm = 101 325 Pa = 101,33 kPa).',
              'Se distingue la presión absoluta P_abs = P₀ + ρ·g·h de la presión manométrica (relativa) P_man = ρ·g·h. El gráfico interactivo inferior permite cambiar entre etanol (789 kg/m³), agua (1000 kg/m³) y glicerina (1260 kg/m³) y verificar que la pendiente de P(h) es exactamente ρ·g.',
            ],
            [
              'Principio de Pascal y principio de Arquímedes',
              'El principio de Pascal establece que un cambio de presión aplicado en un punto de un fluido confinado e incompresible se transmite íntegramente a todos los puntos del fluido y a las paredes del recipiente: ΔP₁ = ΔP₂ ⇒ F₁/A₁ = F₂/A₂. Así, en una prensa hidráulica con A₂ ≫ A₁ se multiplica la fuerza (F₂ = F₁·A₂/A₁), manteniendo invariable el trabajo ideal (F₁·d₁ = F₂·d₂).',
              'El principio de Arquímedes afirma que todo cuerpo total o parcialmente sumergido en un fluido experimenta una fuerza vertical ascendente (empuje) igual al peso del fluido desalojado: E = ρ_fluido·V_sumergido·g. Un sólido flota si su densidad media es menor que la del fluido y se hunde si es mayor.',
            ],
          ],
          table: {
            caption: 'Ecuaciones fundamentales de estática de fluidos y valores de referencia',
            rows: [
              ['Concepto', 'Ecuación', 'Unidades / valores típicos (20 °C)'],
              ['Presión hidrostática', 'P_abs = P₀ + ρ·g·h', 'Pa; P₀ = 101 325 Pa; agua ρ = 1000 kg/m³'],
              ['Presión manométrica', 'P_man = ρ·g·h', 'kPa o mmHg (1 kPa ≈ 7,50 mmHg)'],
              ['Principio de Pascal', 'F₁/A₁ = F₂/A₂', 'A en m² (o ambas en cm² por cociente)'],
              ['Empuje de Arquímedes', 'E = ρ_f·V_sum·g', 'E en N, V_sum en m³'],
              ['Densidades de referencia', 'Etanol / Agua / Glicerina', '789 / 1000 / 1260 kg/m³'],
            ],
          },
          examples: [
            [
              'Presión hidrostática de agua y glicerina a distinta altura',
              [
                'Parte A: Calcule la presión manométrica y absoluta a h = 2,0 m de profundidad en agua (ρ = 1000 kg/m³, g = 9,81 m/s², P₀ = 101 325 Pa).',
                'P_man = 1000 × 9,81 × 2,0 = 19 620 Pa = 19,62 kPa.',
                'P_abs = 101 325 + 19 620 = 120 945 Pa ≈ 120,95 kPa (coincide con el gráfico interactivo).',
                'Parte B: Para una columna de glicerina (ρ = 1260 kg/m³) de altura h = 1,2 m: P_man = 1260 × 9,81 × 1,2 = 14 832,7 Pa ≈ 14,83 kPa (un 26 % mayor que el agua a igual altura).',
              ],
            ],
            [
              'Prensa hidráulica de Pascal y empuje de Arquímedes',
              [
                'Parte A (Pascal): Un sistema hidráulico tiene émbolos de área A₁ = 2,0 cm² y A₂ = 40,0 cm². Si se aplica F₁ = 50 N en el pistón pequeño, halle F₂.',
                'Como A₂/A₁ es adimensional: F₂ = F₁·(A₂/A₁) = 50 × (40,0 / 2,0) = 1000 N (ganancia mecánica de 20×).',
                'Parte B (Arquímedes): Un objeto rígido de volumen V = 500 cm³ (= 5,0 × 10⁻⁴ m³) se sumerge por completo en agua. Calcule el empuje E.',
                'E = ρ_agua·V·g = 1000 × 5,0 × 10⁻⁴ × 9,81 = 4,905 N.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Control de densidad mediante densímetro de flotación en preparación de jarabes',
            context:
              'Un operario debe verificar si un jarabe simple alcanzó su densidad objetivo (> 1200 kg/m³) usando un densímetro calibrado, y además estima la presión de descarga por gravedad desde un estanque elevado de 1,2 m.',
            analysis:
              'Por Arquímedes, un fluido más denso requiere menor volumen sumergido para igualar el peso del densímetro (el instrumento flota más alto). Al mismo tiempo, por hidrostática, la mayor densidad incrementa la presión manométrica en la base del estanque en proporción directa a ρ.',
            decision:
              'Registrar la lectura del densímetro a la temperatura calibrada (la densidad varía con T) y recalcular la presión de línea con el ρ real del jarabe en kg/m³, no con la densidad del agua.',
          },
          commonErrors: [
            ['Confundir presión absoluta con presión manométrica.', 'Si el problema pide P_abs, suma siempre P₀ = 101,33 kPa; si pide presión debida a la columna líquida o manométrica, usa solo ρ·g·h.'],
            ['Creer que la presión en el fondo depende de la forma o del volumen total del recipiente.', 'Para un líquido en reposo conectado, la presión solo depende de ρ, g y la altura vertical h (paradoja hidrostática).'],
            ['En Arquímedes, usar la densidad del sólido en lugar de la densidad del fluido desalojado.', 'El empuje siempre depende de ρ_fluido y del volumen sumergido V_sum.'],
          ],
          practice: [
            ['¿A qué profundidad en agua la presión manométrica iguala 1 atm (101 325 Pa)?', 'h = P_man/(ρ·g) = 101 325 / (1000 × 9,81) ≈ 10,33 m.'],
            ['Compare P_man a h = 2,0 m en etanol (789 kg/m³) y agua (1000 kg/m³).', 'Etanol: 789 × 9,81 × 2 = 15,48 kPa. Agua: 19,62 kPa. La glicerina (1260 kg/m³) alcanzaría 24,72 kPa.'],
            ['Un bloque de 600 cm³ y peso 4,0 N se sumerge totalmente en agua. ¿Flota o se hunde al soltarlo?', 'Empuje máximo E = 1000 × 6×10⁻⁴ × 9,81 = 5,89 N. Como E > peso (4,0 N), sube y flota parcialmente sumergido.'],
          ],
          unitSummary:
            'La presión hidrostática crece linealmente con la profundidad y la densidad (P = P₀ + ρgh). Pascal explica la multiplicación de fuerza en prensas hidráulicas (F₁/A₁ = F₂/A₂), y Arquímedes cuantifica la flotación mediante el empuje E = ρ_f·V_sum·g.',
          takeaway: 'En hidrostática importa la altura vertical h y la densidad ρ, nunca la forma geométrica del envase.',
          feedback: 'En el siguiente capítulo pondrás el fluido en movimiento con continuidad, Bernoulli, viscosidad y flujo laminar.',
          sources: [
            ['OpenStax University Physics Volume 1 — Chapter 14: Fluid Mechanics', 'https://openstax.org/books/university-physics-volume-1/pages/14-introduction'],
            ['Universidad de Chile — Química y Farmacia (malla curricular)', 'https://quimica.uchile.cl/carreras/4977/quimica-y-farmacia'],
          ],
        },
      },
      {
        title: 'Continuidad, ecuación de Bernoulli, viscosidad y flujo laminar (Poiseuille)',
        lesson: {
          physicsChart: 'continuity',
          goal: 'Aplicar la ecuación de continuidad y Bernoulli en fluidos ideales explicando sus límites de validez, y calcular caudal laminar con la ley de Hagen–Poiseuille comprobando el régimen mediante el número de Reynolds.',
          opening:
            '¿Por qué se acelera un líquido al atravesar una boquilla estrecha, por qué cae su presión en el estrechamiento y por qué en una aguja delgada la viscosidad domina tanto que reducir el radio a la mitad multiplica la resistencia por 16?',
          sections: [
            [
              'Ecuación de continuidad y ecuación de Bernoulli',
              'Para un flujo estacionario e incompresible sin fugas, la conservación de la masa implica que el caudal volumétrico Q (m³/s) permanece constante: Q = A₁·v₁ = A₂·v₂. Si la tubería se estrecha (A₂ < A₁), la velocidad aumenta en proporción inversa al área (inversa cuadrática al diámetro d). Explora este comportamiento en el gráfico interactivo inferior.',
              'Para un fluido ideal (incompresible, no viscoso, flujo estacionario e irrotacional), la conservación de energía por unidad de volumen produce la ecuación de Bernoulli: P₁ + ½·ρ·v₁² + ρ·g·y₁ = P₂ + ½·ρ·v₂² + ρ·g·y₂. En un tramo horizontal (y₁ = y₂), donde la velocidad aumenta, la presión estática disminuye (efecto Venturi). Límite crucial: Bernoulli NO incluye pérdidas por fricción viscosa ni turbulencia.',
            ],
            [
              'Viscosidad, ley de Hagen–Poiseuille y número de Reynolds',
              'Los fluidos reales presentan rozamiento interno llamado viscosidad dinámica η (Pa·s; agua a 20 °C ≈ 1,0 × 10⁻³ Pa·s, mucho menor que jarabes o glicerina). En un tubo cilíndrico recto de radio r y longitud L bajo flujo laminar estacionario, el caudal sigue la ley de Hagen–Poiseuille: Q = (π·r⁴·ΔP) / (8·η·L). La dependencia r⁴ revela por qué pequeñas obstrucciones o cambios de calibre de una aguja/catéter alteran drásticamente el flujo.',
              'La validez de Poiseuille requiere flujo laminar, lo cual se evalúa con el número adimensional de Reynolds: Re = (ρ·v·d) / η, donde d = 2r es el diámetro interno. Como regla clásica en tuberías circulares, Re < 2300 indica flujo laminar y Re > 4000 indica flujo turbulento (entre ambos existe régimen de transición).',
            ],
          ],
          table: {
            caption: 'Comparación entre modelos de flujo ideal (Bernoulli) y real viscoso (Poiseuille)',
            rows: [
              ['Ecuación / parámetro', 'Expresión matemática', 'Límite / interpretación'],
              ['Continuidad', 'Q = A₁·v₁ = A₂·v₂', 'Fluido incompresible sin pérdidas de masa'],
              ['Bernoulli', 'P + ½ρv² + ρgy = cte', 'Ideal: sin viscosidad ni turbulencia'],
              ['Hagen–Poiseuille', 'Q = π·r⁴·ΔP / (8·η·L)', 'Flujo laminar en tubo cilíndrico rígido'],
              ['Número de Reynolds', 'Re = ρ·v·d / η', 'Re < 2300 laminar; > 4000 turbulento'],
              ['Viscosidad agua (20 °C)', 'η ≈ 1,0 × 10⁻³ Pa·s', '1 cP (centipoise) = 10⁻³ Pa·s'],
            ],
          },
          examples: [
            [
              'Continuidad y caída de presión por Bernoulli en un estrechamiento horizontal',
              [
                'Por una tubería horizontal circula agua (ρ = 1000 kg/m³) con caudal Q = 2,0 L/s (= 2,0 × 10⁻³ m³/s). El diámetro interno se reduce de d₁ = 4,0 cm (r₁ = 0,02 m) a d₂ = 2,0 cm (r₂ = 0,01 m). Halle v₁, v₂ y ΔP = P₁ − P₂.',
                'Áreas: A₁ = π(0,02)² = 1,257 × 10⁻³ m²; A₂ = π(0,01)² = 3,142 × 10⁻⁴ m² (4 veces menor).',
                'Velocidades: v₁ = Q/A₁ = 1,59 m/s; v₂ = Q/A₂ = 6,37 m/s (4 veces mayor).',
                'Bernoulli horizontal: P₁ − P₂ = ½·ρ·(v₂² − v₁²) = 500 × (6,366² − 1,592²) = 500 × (40,53 − 2,53) = 19 000 Pa = 19,0 kPa. Interpretación: la presión estática es 19,0 kPa menor en la sección angosta.',
              ],
            ],
            [
              'Caudal laminar por Poiseuille y verificación del número de Reynolds',
              [
                'Un conducto fino o aguja de radio r = 0,50 mm (= 5,0 × 10⁻⁴ m) y longitud L = 5,0 cm (= 0,05 m) transporta agua (η = 1,0 × 10⁻³ Pa·s, ρ = 1000 kg/m³) con ΔP = 2000 Pa. Calcule Q, v y Re.',
                'Poiseuille: Q = π·(5,0×10⁻⁴)⁴·2000 / (8 × 1,0×10⁻³ × 0,05) = 9,82 × 10⁻⁷ m³/s ≈ 0,982 mL/s.',
                'Velocidad media: v = Q / (π·r²) = 9,82×10⁻⁷ / (7,854×10⁻⁷) ≈ 1,25 m/s.',
                'Número de Reynolds (d = 2r = 1,0 × 10⁻³ m): Re = (1000 × 1,25 × 1,0×10⁻³) / 1,0×10⁻³ = 1250.',
                'Conclusión: como Re = 1250 < 2300, el flujo es laminar y el modelo de Poiseuille resulta plenamente válido.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Elección de calibre en jeringas y vías de infusión para soluciones viscosas',
            context:
              'Un estudiante intenta inyectar una formulación oleosa muy viscosa usando una aguja de la mitad del radio esperando que solo requiera el doble de presión para mantener el mismo caudal.',
            analysis:
              'Según Poiseuille (ΔP = 8ηLQ / (πr⁴)), al reducir el radio r a la mitad, r⁴ disminuye por un factor de 2⁴ = 16. Para igualar el caudal se necesita dieciséis veces más presión (o 16× más si además la viscosidad η es alta).',
            decision:
              'Para fluidos de alta viscosidad, seleccionar calibres de mayor diámetro interno o reducir la longitud de línea, y verificar con Re si el régimen sigue siendo laminar antes de aplicar Poiseuille.',
          },
          commonErrors: [
            ['Suponer que al reducir el diámetro a la mitad la velocidad solo se duplica.', 'El área depende de d²; reducir d a la mitad divide A por 4 y multiplica la velocidad v por 4.'],
            ['Aplicar Bernoulli a agujas finas o fluidos muy viscosos esperando exactitud.', 'Bernoulli omite la fricción viscosa (η); en conductos estrechos usa Hagen–Poiseuille y comprueba Re.'],
            ['Elevar el radio al cuadrado en lugar de la cuarta potencia en la ley de Poiseuille.', 'En Q = π·r⁴·ΔP/(8ηL), r va a la cuarta potencia (r⁴) en SI (metros).'],
          ],
          practice: [
            ['Si un tubo de diámetro 40 mm lleva Q = 2,0 L/s, ¿qué diámetro se necesita para que la velocidad se cuadruplique?', 'Como v ∝ 1/d², para cuadruplicar v debemos reducir d a la mitad: d₂ = 20 mm.'],
            ['En Poiseuille, si se duplica el radio r manteniendo η, L y ΔP constantes, ¿en qué factor cambia Q?', 'Q₂/Q₁ = 2⁴ = 16 veces mayor.'],
            ['Un fluido con ρ = 1000 kg/m³ y η = 2,0×10⁻³ Pa·s fluye a v = 0,5 m/s por un tubo de d = 4 mm. Calcule Re y clasifique el régimen.', 'Re = (1000 × 0,5 × 0,004) / 0,002 = 1000 < 2300 ⇒ flujo laminar.'],
          ],
          unitSummary:
            'Continuidad (Q = A·v) conserva la masa en flujos incompresibles. Bernoulli relaciona presión, velocidad y altura en ausencia de viscosidad. Para fluidos reales en conductos estrechos rige la ley de Poiseuille (Q ∝ r⁴·ΔP/ηL), válida cuando el número de Reynolds confirma régimen laminar (Re < 2300).',
          takeaway: 'En un conducto estrecho manda r⁴: un pequeño cambio de calibre produce un cambio enorme en el caudal o la presión requerida.',
          feedback: 'En la Unidad 3 pasarás de los fluidos al calor, la termodinámica física y las ondas empleadas en instrumentación.',
          sources: [
            ['OpenStax University Physics Volume 1 — Chapter 14: Fluid Mechanics', 'https://openstax.org/books/university-physics-volume-1/pages/14-introduction'],
            ['MIT OpenCourseWare / Referencia curricular — Universidad de Chile', 'https://quimica.uchile.cl/carreras/4977/quimica-y-farmacia'],
          ],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf203-u2-q1',
        domain: 'Cálculo',
        question: 'La presión manométrica a 2,0 m de profundidad en agua (ρ = 1000 kg/m³, g = 9,81 m/s²) es:',
        options: ['9,81 kPa', '19,62 kPa', '101,33 kPa', '120,95 kPa'],
        correct: 1,
        explanation: 'P_man = ρ·g·h = 1000 × 9,81 × 2,0 = 19 620 Pa = 19,62 kPa (120,95 kPa es la presión absoluta).',
      },
      {
        id: 'qf203-u2-q2',
        domain: 'Cálculo',
        question: 'En una prensa hidráulica con A₁ = 2 cm² y A₂ = 40 cm², una fuerza F₁ = 50 N genera en el pistón mayor una fuerza F₂ de:',
        options: ['25 N', '100 N', '500 N', '1000 N'],
        correct: 3,
        explanation: 'Por el principio de Pascal, F₂ = F₁·(A₂/A₁) = 50 × (40/2) = 1000 N.',
      },
      {
        id: 'qf203-u2-q3',
        domain: 'Interpretación',
        question: 'Según la ecuación de continuidad, si el diámetro de una tubería horizontal se reduce a la mitad manteniendo caudal constante, la velocidad del fluido:',
        options: ['Se reduce a la mitad', 'Se mantiene igual', 'Se duplica', 'Se cuadruplica'],
        correct: 3,
        explanation: 'El área es proporcional a d². Al dividir d por 2, el área cae por 4, por lo que v = Q/A se multiplica por 4.',
      },
      {
        id: 'qf203-u2-q4',
        domain: 'Caso aplicado',
        question: 'En una aguja cilíndrica rígida con flujo laminar (Poiseuille), si el radio interno se reduce a la mitad manteniendo igual caudal Q y viscosidad η, la diferencia de presión ΔP requerida:',
        options: ['Se duplica', 'Se cuadruplica', 'Se multiplica por 8', 'Se multiplica por 16'],
        correct: 3,
        explanation: 'ΔP = 8ηLQ/(πr⁴); reducir r por 2 disminuye r⁴ por 2⁴ = 16, exigiendo 16 veces mayor presión.',
      },
      {
        id: 'qf203-u2-q5',
        domain: 'Conocimiento',
        question: '¿Qué condición física impide aplicar directamente la ecuación ideal de Bernoulli sin correcciones?',
        options: [
          'Que la tubería sea horizontal',
          'Que exista fuerte fricción viscosa y turbulencia significativa',
          'Que el fluido sea agua pura',
          'Que la presión se mida en pascales',
        ],
        correct: 1,
        explanation: 'Bernoulli supone fluido ideal no viscoso y flujo laminar estacionario; las pérdidas viscosas disipan energía mecánica en calor.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 3 · SEMANAS 9–12
  // =========================================================================
  {
    unitNumber: 3,
    weeks: 'Semanas 9–12',
    title: 'Termodinámica física y ondas',
    summary:
      'Aborda temperatura, calor sensible y latente, primera y segunda ley de la termodinámica, mecanismos de transferencia de calor (conducción, convección, radiación y enfriamiento de Newton), oscilaciones armónicas, ondas y energía del espectro electromagnético aplicada a instrumentación.',
    chapters: [
      {
        title: 'Temperatura, calor, primera y segunda ley, y transferencia térmica',
        lesson: {
          physicsChart: 'cooling',
          goal: 'Calcular calor sensible y latente, aplicar la primera y segunda ley de la termodinámica en sistemas físicos, cuantificar conducción térmica (ley de Fourier) e interpretar curvas de enfriamiento exponencial de Newton.',
          opening:
            'Mantener la cadena de frío (2–8 °C) de vacunas y biológicos, diseñar un ciclo de liofilización o estimar cuánto tarda una ampolla recién esterilizada en volver a temperatura ambiente depende directamente de las leyes físicas del calor y la temperatura.',
          sections: [
            [
              'Temperatura, calor sensible, calor latente y primera ley',
              'La temperatura mide el estado térmico relacionado con la energía cinética promedio de las partículas (escala absoluta SI: T[K] = T[°C] + 273,15; variaciones ΔT coinciden en K y °C). El calor Q (J) es energía en tránsito debida a una diferencia térmica. El calor sensible cambia la temperatura sin cambio de fase: Q = m·c·ΔT. El calor latente impulsa un cambio de fase a temperatura constante: Q = ±m·L (fusión L_f o vaporización L_v).',
              'En física, la primera ley se escribe frecuentemente ΔU = Q − W, donde Q > 0 es calor agregado al sistema y W > 0 es trabajo realizado POR el sistema (nota: en química se usa ΔU = q + w con w definido SOBRE el sistema; ambas expresan exactamente la misma conservación energética). La segunda ley establece que la entropía total de un sistema aislado nunca disminuye (ΔS_univ ≥ 0), lo que impide que el calor fluya espontáneamente de un cuerpo frío a uno caliente sin aporte de trabajo (refrigerador o bomba de calor).',
            ],
            [
              'Mecanismos de transferencia de calor y enfriamiento de Newton',
              'El calor se transfiere por conducción (contacto sólido), convección (movimiento de fluidos) y radiación (ondas electromagnéticas). En conducción unidimensional estacionaria rige la ley de Fourier: H = Q/t = k·A·ΔT/L (W), donde k es la conductividad térmica (W/(m·K)), A el área y L el espesor.',
              'Cuando un objeto caliente se enfría en un entorno a temperatura constante T_amb, la ley empírica de enfriamiento de Newton aproxima T(t) = T_amb + (T₀ − T_amb)·e^{−k·t}. En el gráfico interactivo inferior puedes ajustar T₀, T_amb y la constante k para observar cómo disminuye el tiempo medio térmico t₁/₂ = ln(2)/k.',
            ],
          ],
          table: {
            caption: 'Magnitudes y ecuaciones de calor, leyes termodinámicas y transferencia térmica',
            rows: [
              ['Concepto', 'Ecuación', 'Unidades SI y referencia'],
              ['Calor sensible', 'Q = m·c·ΔT', 'J; agua c ≈ 4184 J/(kg·K)'],
              ['Calor latente', 'Q = m·L', 'J; hielo→agua L_f ≈ 334 kJ/kg'],
              ['Primera ley (física)', 'ΔU = Q − W', 'W = trabajo hecho POR el sistema'],
              ['Conducción (Fourier)', 'H = k·A·ΔT / L', 'W = J/s; vidrio k ≈ 0,8 W/(m·K)'],
              ['Enfriamiento de Newton', 'T(t) = T_amb + (T₀ − T_amb)·e^{−kt}', 'T en °C o K; k en min⁻¹ o s⁻¹'],
            ],
          },
          examples: [
            [
              'Calor sensible, calor latente y primera ley de la termodinámica',
              [
                'Parte A: ¿Cuánto calor se requiere para calentar 500 g (0,50 kg) de agua desde 20 °C hasta 80 °C (c = 4184 J/(kg·K))? Q = 0,50 × 4184 × (80 − 20) = 125 520 J = 125,52 kJ.',
                'Parte B: ¿Cuánto calor absorbe 0,20 kg de hielo a 0 °C para fundirse completamente (L_f = 334 000 J/kg)? Q = 0,20 × 334 000 = 66 800 J = 66,8 kJ (sin cambiar la temperatura de 0 °C).',
                'Parte C (Primera ley): Un gas recibe Q = 500 J de calor y realiza un trabajo de expansión W = 180 J. Su cambio de energía interna es ΔU = 500 − 180 = +320 J.',
              ],
            ],
            [
              'Pérdida térmica por conducción (Fourier) y enfriamiento de un vial',
              [
                'Parte A: Una lámina de vidrio de área A = 0,020 m² y espesor L = 0,004 m (k = 0,80 W/(m·K)) separa un ambiente interior a 22 °C de uno a 2 °C (ΔT = 20 K). Flujo térmico: H = 0,80 × 0,020 × 20 / 0,004 = 80,0 W.',
                'Parte B: Un vial recién esterilizado a T₀ = 70 °C se enfría en una sala a T_amb = 20 °C con constante k = 0,05 min⁻¹. Halle su temperatura a los t = 20 min.',
                'T(20) = 20 + (70 − 20)·e^{−0,05×20} = 20 + 50·e⁻¹ ≈ 20 + 18,39 = 38,39 °C. Comprueba este punto en el gráfico interactivo superior.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Protección de cadena de frío durante el traslado de biológicos (2–8 °C)',
            context:
              'Un lote termosensible debe permanecer entre 2 °C y 8 °C durante el transporte. Un técnico duplica el espesor L del aislante térmico (poliestireno expandido) alrededor de la caja refrigerada.',
            analysis:
              'Según la ley de Fourier H = k·A·ΔT/L, duplicar el espesor L reduce exactamente a la mitad la tasa de entrada de calor H desde el exterior, alargando la autonomía de los acumuladores de frío (packs de hielo que absorben calor latente L_f a temperatura constante).',
            decision:
              'Combinar materiales de baja conductividad k, suficiente espesor L y packs de cambio de fase (calor latente), verificando con registrador continuo que la excursión térmica no supere 8 °C.',
          },
          commonErrors: [
            ['Confundir la convención de signo de W entre libros de física (ΔU = Q − W) y química (ΔU = q + w).', 'Anota siempre si W representa el trabajo hecho POR el sistema o SOBRE el sistema antes de reemplazar signos.'],
            ['Intentar usar Q = m·c·ΔT durante la fusión o ebullición a temperatura constante.', 'En un cambio de fase ΔT = 0, por lo que toda la energía absorbida se calcula con calor latente Q = m·L.'],
            ['Sustituir temperatura en °C cuando la ecuación exige escala absoluta kelvin (como en gases ideales o radiación T⁴).', 'En cocientes o potencias absolutas convierte siempre con T[K] = T[°C] + 273,15.'],
          ],
          practice: [
            ['Exprese 25 °C en kelvin y verifique el valor de ΔT al subir de 2 °C a 8 °C en ambas escalas.', '25 + 273,15 = 298,15 K. El intervalo es ΔT = 8 − 2 = 6 °C = 6 K.'],
            ['Si un envase de vidrio a 70 °C se deja en un cuarto a 20 °C con k = 0,05 min⁻¹, ¿cuánto tarda en bajar a 45 °C?', '45 = 20 + 50·e^{−0,05t} ⇒ 0,5 = e^{−0,05t} ⇒ t = ln(2)/0,05 ≈ 13,86 min (exactamente un tiempo medio térmico).'],
            ['¿Qué ocurre con la tasa de conducción H si el espesor L de una pared aislante se triplica?', 'Al ser H inversamente proporcional a L, la pérdida de calor se reduce a un tercio (H/3).'],
          ],
          unitSummary:
            'El calor sensible (mcΔT) varía la temperatura y el latente (mL) produce cambios de fase. La primera ley conserva la energía (ΔU = Q − W) y la segunda fija la dirección natural de los procesos (ΔS_univ ≥ 0). Fourier cuantifica la conducción y la ley de enfriamiento de Newton describe la aproximación exponencial a T_amb.',
          takeaway: 'En un cambio de fase, el calor añadido no sube la temperatura: mantiene meseta térmica mientras rompe interacciones.',
          feedback: 'En el próximo capítulo conectarás oscilaciones y ondas con la energía de los fotones en espectroscopia farmacéutica.',
          sources: [
            ['OpenStax University Physics Volume 2 — Chapter 1: Temperature and Heat', 'https://openstax.org/books/university-physics-volume-2/pages/1-introduction'],
            ['OpenStax University Physics Volume 2 — Chapter 3: The First Law of Thermodynamics', 'https://openstax.org/books/university-physics-volume-2/pages/3-introduction'],
          ],
        },
      },
      {
        title: 'Oscilaciones, ondas, frecuencia, longitud de onda y energía fotónica',
        lesson: {
          goal: 'Relacionar período, frecuencia y frecuencia angular en oscilaciones armónicas simples, aplicar la ecuación fundamental de ondas v = λ·f y calcular la energía de fotones E = h·f en el espectro UV-Vis e IR.',
          opening:
            'La mayoría de los métodos instrumentales modernos del control de calidad farmacéutico —espectrofotometría UV-Vis, espectroscopía infrarroja (IR), ultrasonido de limpieza— descansan en las relaciones universales entre frecuencia, longitud de onda y energía.',
          sections: [
            [
              'Movimiento armónico simple (MAS) y parámetros ondulatorios',
              'Un sistema masa–resorte ideal sometido a una fuerza restauradora F = −k·x oscila con frecuencia angular ω = √(k/m) (rad/s), período T = 2π/ω = 2π√(m/k) (s) y frecuencia f = 1/T (Hz = s⁻¹). La posición sigue x(t) = A·cos(ωt + φ), donde A es la amplitud (m).',
              'Una onda propaga energía sin transportar materia neta. Toda onda periódica cumple la relación fundamental v = λ·f, donde v es la rapidez de propagación (m/s), λ es la longitud de onda (m) y f es la frecuencia (Hz). En el vacío, todas las ondas electromagnéticas viajan a c ≈ 3,00 × 10⁸ m/s.',
            ],
            [
              'Espectro electromagnético, cuantización y energía del fotón',
              'Planck y Einstein establecieron que la energía de un fotón es proporcional a su frecuencia e inversamente proporcional a su longitud de onda: E = h·f = h·c/λ, con h ≈ 6,626 × 10⁻³⁴ J·s. En espectroscopia se expresa a menudo en electronvoltios (1 eV ≈ 1,602 × 10⁻¹⁹ J).',
              'La radiación ultravioleta (UV, ~200–400 nm) posee mayor energía por fotón que la visible (~400–700 nm) y la infrarroja (IR, >700 nm): por eso el UV excita electrones moleculares (e incluso puede degradar fármacos fotosensibles o esterilizar superficies a 254 nm), mientras que el IR excita vibraciones de enlace útiles para identificar grupos funcionales.',
            ],
          ],
          table: {
            caption: 'Relación entre regiones espectrales, longitud de onda y efecto instrumental',
            rows: [
              ['Región', 'Longitud de onda típica', 'Interacción / uso farmacéutico'],
              ['UV germicida / analítico', '200–400 nm (254 nm típico)', 'Transiciones electrónicas; esterilización y HPLC-UV'],
              ['Visible (Vis)', '400–700 nm', 'Colorimetría y espectrofotometría UV-Vis'],
              ['Infrarrojo (IR)', '2,5–25 μm (4000–400 cm⁻¹)', 'Vibraciones de enlace; identificación de API'],
              ['Ultrasonido (mecánica)', 'f > 20 kHz (requiere medio)', 'Cavitación y limpieza de material de vidrio'],
            ],
          },
          examples: [
            [
              'Período y frecuencia de un sistema masa–resorte ideal',
              [
                'Un sensor vibratorio se modela con una masa m = 0,10 kg unida a un resorte de constante k = 40,0 N/m. Calcule ω, T y f.',
                'Frecuencia angular: ω = √(k/m) = √(40,0 / 0,10) = √400 = 20,0 rad/s.',
                'Período: T = 2π/ω = 2π/20,0 ≈ 0,314 s.',
                'Frecuencia: f = 1/T ≈ 3,18 Hz. Interpretación: si la masa aumenta, oscila más lento (mayor T); si aumenta la rigidez k, oscila más rápido.',
              ],
            ],
            [
              'Frecuencia y energía fotónica de una lámpara UV de 254 nm',
              [
                'Una lámpara de vapor de mercurio usada para control microbiológico superficial emite a λ = 254 nm (= 2,54 × 10⁻⁷ m). Calcule f y E en julios y en electronvoltios (c = 3,00 × 10⁸ m/s, h = 6,626 × 10⁻³⁴ J·s).',
                'Frecuencia: f = c/λ = (3,00×10⁸) / (2,54×10⁻⁷) ≈ 1,181 × 10¹⁵ Hz.',
                'Energía en julios: E = h·f = (6,626×10⁻³⁴)(1,181×10¹⁵) ≈ 7,83 × 10⁻¹⁹ J.',
                'Conversión a eV: E = 7,83×10⁻¹⁹ / 1,602×10⁻¹⁹ ≈ 4,89 eV. Interpretación: energía suficiente para alterar enlaces en ácidos nucleicos (acción germicida) y degradar principios activos fotosensibles.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Protección fotolítica de soluciones inyectables mediante envase ámbar',
            context:
              'Un principio activo presenta fuerte absorción en la banda UV (λ ≈ 254–360 nm) y sufre degradación fotoquímica cuando se envasa en vidrio transparente bajo luz blanca.',
            analysis:
              'Como E = h·c/λ, los fotones UV de menor longitud de onda transportan mucha mayor energía por cuanto que la luz roja o infrarroja. Reducir la energía incidente por encima del umbral electrónico del compuesto frena la fotólisis.',
            decision:
              'Utilizar envases de vidrio ámbar certificado (que absorben UV y parte del azul) y conservar los productos fotosensibles en su estuche secundario hasta su administración.',
          },
          commonErrors: [
            ['Introducir λ en nanómetros (nm) en c/λ sin convertir a metros (1 nm = 10⁻⁹ m).', 'Convierte siempre nm a m (×10⁻⁹) o μm a m (×10⁻⁶) antes de dividir c = 3,0×10⁸ m/s.'],
            ['Creer que a mayor longitud de onda λ corresponde mayor energía del fotón.', 'E y λ son inversamente proporcionales (E = hc/λ): menor λ implica mayor f y mayor energía.'],
            ['Confundir ondas mecánicas (sonido/ultrasonido) con ondas electromagnéticas (UV/IR).', 'Las mecánicas necesitan un medio material; las electromagnéticas se propagan incluso en el vacío.'],
          ],
          practice: [
            ['Una onda electromagnética tiene frecuencia f = 6,0 × 10¹⁴ Hz en el vacío. Calcule λ en nm.', 'λ = c/f = (3,0×10⁸)/(6,0×10¹⁴) = 5,0×10⁻⁷ m = 500 nm (luz verde-cian visible).'],
            ['¿Cuál tiene mayor energía por fotón: radiación de 250 nm (UV) o de 500 nm (visible)? ¿En qué factor?', 'La de 250 nm tiene exactamente el doble de energía por fotón, pues E ∝ 1/λ.'],
            ['Un péndulo o vibrador completa 120 oscilaciones en 60 s. Determine f y T.', 'f = 120 / 60 = 2,0 Hz; período T = 1/f = 0,50 s.'],
          ],
          unitSummary:
            'El MAS queda caracterizado por T = 1/f = 2π/ω. Toda onda satisface v = λ·f. En radiación electromagnética, E = h·f = h·c/λ explica por qué el UV es más energético que el visible y el IR, fundamentando la espectroscopia UV-Vis, la espectroscopia IR y la fotoprotección farmacéutica.',
          takeaway: 'Menor longitud de onda (λ) significa mayor frecuencia (f) y mayor energía por fotón (E).',
          feedback: 'En la Unidad 4 abordarás electricidad, circuitos de sensores y óptica aplicada (Snell y Beer–Lambert).',
          sources: [
            ['OpenStax University Physics Volume 1 — Chapter 16: Waves', 'https://openstax.org/books/university-physics-volume-1/pages/16-introduction'],
            ['OpenStax University Physics Volume 3 — Chapter 1: The Nature of Light', 'https://openstax.org/books/university-physics-volume-3/pages/1-introduction'],
          ],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf203-u3-q1',
        domain: 'Cálculo',
        question: 'El calor necesario para elevar la temperatura de 0,50 kg de agua desde 20 °C hasta 80 °C (c = 4184 J/(kg·K)) es:',
        options: ['25,1 kJ', '66,8 kJ', '125,5 kJ', '251,0 kJ'],
        correct: 2,
        explanation: 'Q = m·c·ΔT = 0,50 × 4184 × 60 = 125 520 J ≈ 125,5 kJ.',
      },
      {
        id: 'qf203-u3-q2',
        domain: 'Cálculo',
        question: 'Un gas absorbe Q = 500 J de calor y realiza un trabajo de expansión W = 180 J. Según ΔU = Q − W, su energía interna cambia en:',
        options: ['+680 J', '+320 J', '−320 J', '+180 J'],
        correct: 1,
        explanation: 'Bajo la convención física (W hecho por el sistema), ΔU = 500 − 180 = +320 J.',
      },
      {
        id: 'qf203-u3-q3',
        domain: 'Conocimiento',
        question: 'Según la ley de Fourier H = k·A·ΔT/L, si se duplica el espesor L del material aislante manteniendo k, A y ΔT constantes, la tasa de conducción H:',
        options: ['Se duplica', 'Se cuadruplica', 'Se reduce a la mitad', 'No cambia'],
        correct: 2,
        explanation: 'H es inversamente proporcional al espesor L; duplicar L reduce la transferencia de calor a la mitad.',
      },
      {
        id: 'qf203-u3-q4',
        domain: 'Cálculo',
        question: 'La energía aproximada de un fotón UV de λ = 254 nm (c = 3,00×10⁸ m/s, h = 6,626×10⁻³⁴ J·s) en electronvoltios es:',
        options: ['1,2 eV', '2,4 eV', '4,89 eV', '12,4 eV'],
        correct: 2,
        explanation: 'E = hc/λ ≈ 7,83×10⁻¹⁹ J; dividiendo por 1,602×10⁻¹⁹ J/eV resulta ≈ 4,89 eV.',
      },
      {
        id: 'qf203-u3-q5',
        domain: 'Interpretación',
        question: '¿Cuál de las siguientes radiaciones posee mayor energía por fotón?',
        options: ['Infrarrojo (1000 nm)', 'Luz roja (650 nm)', 'Luz verde (520 nm)', 'Ultravioleta (254 nm)'],
        correct: 3,
        explanation: 'Dado que E = hc/λ, la longitud de onda más corta (254 nm) transporta la mayor energía por fotón.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 4 · SEMANAS 13–16
  // =========================================================================
  {
    unitNumber: 4,
    weeks: 'Semanas 13–16',
    title: 'Electricidad, óptica y aplicaciones instrumentales',
    summary:
      'Conecta electrostática (ley de Coulomb, campo y potencial eléctrico), circuitos de corriente continua (ley de Ohm, potencia y asociaciones serie/paralelo) y fundamentos de óptica (refracción de Snell y ley de Beer–Lambert) con detectores y equipos analíticos farmacéuticos.',
    chapters: [
      {
        title: 'Carga eléctrica, campo eléctrico, potencial y fundamentos de bioelectricidad',
        lesson: {
          goal: 'Calcular fuerzas electrostáticas mediante la ley de Coulomb, relacionar campo y potencial eléctrico con el trabajo sobre cargas y aplicar la energía en eV al transporte de iones a través de membranas celulares.',
          opening:
            'Desde la atracción electrostática entre grupos funcionales cargados de un fármaco y su receptor proteico hasta la diferencia de potencial de unos 70 mV que mantiene viva una membrana celular, la electrostática opera en el corazón de la farmacología molecular.',
          sections: [
            [
              'Carga eléctrica, ley de Coulomb y campo eléctrico',
              'La carga eléctrica (SI: culombio, C) está cuantizada en múltiplos de la carga elemental e ≈ 1,602 × 10⁻¹⁹ C y se conserva en todo proceso. Dos cargas puntuales q₁ y q₂ separadas por una distancia r en el vacío interactúan mediante la ley de Coulomb: F = k_e·|q₁·q₂|/r² (N), con k_e ≈ 8,99 × 10⁹ N·m²/C². Cargas de igual signo se repelen; de signo opuesto se atraen.',
              'El campo eléctrico E = F/q₀ (N/C o V/m) describe la influencia eléctrica por unidad de carga de prueba positiva. Para una carga puntual, E = k_e·|q|/r² apuntando radialmente hacia afuera si q > 0 y hacia adentro si q < 0.',
            ],
            [
              'Potencial eléctrico, diferencia de potencial y energía de un ion',
              'El potencial eléctrico V = U_e/q (SI: voltio, 1 V = 1 J/C) es la energía potencial eléctrica por unidad de carga. Al mover una carga q a través de una diferencia de potencial ΔV, el cambio de energía potencial es ΔU_e = q·ΔV (J). Si la carga es elemental (q = e = 1,602 × 10⁻¹⁹ C) y ΔV = 1 V, la energía es exactamente 1 eV.',
              'En medios fisiológicos o soluciones acuosas, la alta permitividad dieléctrica del agua (ε_r ≈ 80) reduce considerablemente la fuerza electrostática entre iones comparada con el vacío, permitiendo que las sales se disocien. A escala de membrana, un ion monovalente que cruza ΔV = 70 mV experimenta un cambio energético de 0,070 eV (70 meV).',
            ],
          ],
          table: {
            caption: 'Magnitudes electrostáticas, ecuaciones y unidades del Sistema Internacional',
            rows: [
              ['Magnitud', 'Ecuación', 'Unidad SI'],
              ['Fuerza de Coulomb', 'F = k_e·|q₁·q₂| / r²', 'N (k_e ≈ 8,99×10⁹ N·m²/C²)'],
              ['Campo eléctrico', 'E = F / q₀ = k_e·|q| / r²', 'N/C = V/m'],
              ['Potencial eléctrico', 'V = U_e / q', 'V = J/C'],
              ['Trabajo / energía eléctrica', 'ΔU_e = q·ΔV', 'J (o eV para q = e)'],
              ['Carga elemental', 'e = 1,602 × 10⁻¹⁹ C', '1 eV = 1,602 × 10⁻¹⁹ J'],
            ],
          },
          examples: [
            [
              'Fuerza de Coulomb entre dos cargas puntuales en el vacío',
              [
                'Dos cargas iguales q₁ = q₂ = 2,0 μC (= 2,0 × 10⁻⁶ C) se encuentran separadas por r = 0,10 m en el vacío. Calcule la fuerza electrostática F.',
                'F = (8,99×10⁹) × (2,0×10⁻⁶)² / (0,10)² = (8,99×10⁹ × 4,0×10⁻¹²) / 0,01.',
                'F = 0,03596 / 0,01 = 3,596 N (fuerza repulsiva por tener igual signo).',
                'Observación: si se duplica la distancia r a 0,20 m, la fuerza cae por 4 (≈ 0,90 N) por la ley del inverso del cuadrado.',
              ],
            ],
            [
              'Energía de un ion monovalente que atraviesa una diferencia de potencial de membrana',
              [
                'Un ion Na⁺ (carga q = +1e = 1,602 × 10⁻¹⁹ C) cruza una membrana celular con diferencia de potencial |ΔV| = 70 mV (= 0,070 V). Halle el cambio energético en eV y en J.',
                'En electronvoltios: ΔU = (1e)·(0,070 V) = 0,070 eV = 70 meV.',
                'En julios: ΔU = (1,602×10⁻¹⁹ C) × (0,070 V) ≈ 1,12 × 10⁻²⁰ J.',
                'Si un electrón atraviesa en cambio ΔV = 100 V en un detector instrumental, adquiere 100 eV = 1,602 × 10⁻¹⁷ J.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Acondicionamiento de polvo farmacéutico y control de carga estática en tamizado',
            context:
              'Durante la molienda y tamizado de un principio activo seco en baja humedad ambiental, las partículas finas se cargan electrostáticamente y se adhieren a las paredes plásticas de la tolva, alterando la uniformidad de dosis.',
            analysis:
              'En aire seco no existe pantalla dieléctrica ni conducción superficial para disipar la carga acumulada, por lo que las fuerzas de Coulomb entre partículas y paredes superan localmente al peso del polvo fino.',
            decision:
              'Conectar a tierra los equipos metálicos, controlar la humedad relativa de sala dentro del rango validado y utilizar materiales disipativos para evitar pérdidas de rendimiento y variabilidad de llenado.',
          },
          commonErrors: [
            ['Introducir cargas en microculombios (μC) o distancia en cm directamente en Coulomb.', 'Convierte siempre q a culombios (1 μC = 10⁻⁶ C) y r a metros (1 cm = 10⁻² m).'],
            ['Olvidar elevar al cuadrado la distancia r en F = k_e·|q₁q₂|/r².', 'La fuerza cae como 1/r², mientras que el potencial puntual cae como 1/r.'],
            ['Confundir campo eléctrico E (vector, V/m) con potencial eléctrico V (escalar, V).', 'El potencial es una magnitud escalar relacionada con energía por carga; el campo apunta hacia donde disminuye el potencial.'],
          ],
          practice: [
            ['Si la distancia entre dos cargas se triplica, ¿en qué factor cambia la fuerza de Coulomb?', 'Cambia por un factor 1/3² = 1/9 (nueve veces menor).'],
            ['Calcule el trabajo eléctrico para mover una carga de 0,50 C a través de una diferencia de potencial de 12 V.', 'W = q·ΔV = 0,50 × 12 = 6,0 J.'],
            ['Exprese 1 V/m en unidades equivalentes de fuerza por unidad de carga.', '1 V/m = 1 (J/C)/m = 1 (N·m/C)/m = 1 N/C.'],
          ],
          unitSummary:
            'La ley de Coulomb (F = k_e|q₁q₂|/r²) describe la interacción electrostática. El campo E = F/q es vectorial y el potencial V = U_e/q es escalar (en voltios). La energía eléctrica ΔU_e = q·ΔV conecta la bioelectricidad de membranas con detectores analíticos.',
          takeaway: 'En el SI, el voltio (V) es simplemente julio por culombio (J/C): potencial es energía por unidad de carga.',
          feedback: 'En el capítulo final integrarás la ley de Ohm, circuitos CC, óptica de Snell y espectrofotometría Beer–Lambert.',
          sources: [
            ['OpenStax University Physics Volume 2 — Chapter 5: Electric Charges and Fields', 'https://openstax.org/books/university-physics-volume-2/pages/5-introduction'],
            ['OpenStax University Physics Volume 2 — Chapter 7: Electric Potential', 'https://openstax.org/books/university-physics-volume-2/pages/7-introduction'],
          ],
        },
      },
      {
        title: 'Corriente, resistencia, ley de Ohm, potencia, óptica e integración farmacéutica',
        lesson: {
          physicsChart: 'ohm',
          goal: 'Aplicar la ley de Ohm, potencia eléctrica y equivalencia de resistencias en serie y paralelo; aplicar la ley de Snell y Beer–Lambert para integrar los modelos físicos en sensores y espectrofotómetros farmacéuticos.',
          opening:
            'Un espectrofotómetro UV-Vis o un fotómetro de control de calidad reúne toda esta asignatura en un solo equipo: una fuente de ondas electromagnéticas (Unidad 3), lentes y cubetas ópticas (ley de Snell y Beer–Lambert), un fotodiodo que convierte luz en corriente eléctrica y un circuito CC regido por la ley de Ohm.',
          sections: [
            [
              'Corriente eléctrica, resistencia, ley de Ohm y circuitos CC',
              'La corriente eléctrica es la carga que atraviesa una sección por unidad de tiempo: I = ΔQ/Δt (SI: amperio, 1 A = 1 C/s). En un conductor óhmico, la corriente es proporcional al voltaje aplicado: V = I·R (ley de Ohm), donde R es la resistencia eléctrica en ohmios (1 Ω = 1 V/A). La potencia eléctrica disipada o entregada es P = V·I = I²·R = V²/R (W).',
              'En serie, la misma corriente recorre todas las resistencias y se suman: R_eq = R₁ + R₂ + …. En paralelo, todas comparten el mismo voltaje y se suman los inversos: 1/R_eq = 1/R₁ + 1/R₂ + …. Explora en el gráfico interactivo inferior cómo al aumentar R disminuye la pendiente 1/R de la recta I(V) y cae la potencia P.',
            ],
            [
              'Óptica geométrica (ley de Snell) e integración analítica (Beer–Lambert)',
              'Al pasar un rayo de luz entre dos medios transparentes con índices de refracción n₁ y n₂ (n = c/v ≥ 1), el ángulo respecto a la normal cambia según la ley de Snell: n₁·sin θ₁ = n₂·sin θ₂. El paso de aire (n ≈ 1,00) a agua (n ≈ 1,33) o vidrio (n ≈ 1,50) desvía el haz acercándolo a la normal, principio de lentes, refractómetros y fibras ópticas.',
              'En espectrofotometría UV-Vis, la atenuación de luz monocromática al atravesar una cubeta de camino óptico b (cm) con concentración molar c (mol/L) sigue la ley de Beer–Lambert: A = −log₁₀(I/I₀) = ε·b·c, donde T = I/I₀ = 10^{−A} es la transmitancia y ε el coeficiente de absortividad molar (L/(mol·cm)). A continuación, un fotodiodo convierte esa intensidad luminosa en una señal eléctrica I_f que atraviesa una resistencia de carga R_L generando un voltaje medible V = I_f·R_L.',
            ],
          ],
          table: {
            caption: 'Ecuaciones integradoras de circuitos CC, óptica e instrumentación farmacéutica',
            rows: [
              ['Ley / relación', 'Fórmula', 'Unidades / aplicación'],
              ['Ley de Ohm', 'V = I·R', 'V (V), I (A), R (Ω)'],
              ['Potencia eléctrica', 'P = V·I = I²·R = V²/R', 'W = J/s (calentamiento Joule en equipos)'],
              ['Serie / Paralelo', 'R_s = R₁ + R₂ | 1/R_p = 1/R₁ + 1/R₂', 'Ω (R_p siempre < menor resistencia)'],
              ['Ley de Snell', 'n₁·sin θ₁ = n₂·sin θ₂', 'θ medido desde la normal al plano'],
              ['Ley de Beer–Lambert', 'A = −log₁₀(I/I₀) = ε·b·c', 'A adimensional; c en mol/L, b en cm'],
            ],
          },
          examples: [
            [
              'Ley de Ohm, potencia y comparación de resistencias en serie y paralelo',
              [
                'Parte A: Un calefactor o sensor se alimenta con V = 12 V y presenta R = 24 Ω. Halle I y P: I = V/R = 12/24 = 0,50 A (500 mA); P = V·I = 12 × 0,50 = 6,0 W. (Verifica en el gráfico interactivo).',
                'Parte B: Con dos resistencias R₁ = 10 Ω y R₂ = 20 Ω conectadas a 12 V:',
                'En serie: R_eq = 10 + 20 = 30 Ω ⇒ I = 12/30 = 0,40 A.',
                'En paralelo: R_eq = (10 × 20)/(10 + 20) = 200/30 ≈ 6,67 Ω ⇒ I_total = 12/6,67 = 1,80 A.',
              ],
            ],
            [
              'Ley de Snell y lectura integrada en un espectrofotómetro UV-Vis',
              [
                'Parte A (Snell): Un haz incide desde aire (n₁ = 1,00) hacia agua (n₂ = 1,33) con ángulo θ₁ = 30° respecto a la normal. Halle θ₂.',
                'sin θ₂ = (1,00 × sin 30°)/1,33 = 0,500/1,33 = 0,3759 ⇒ θ₂ = arcsin(0,3759) ≈ 22,08° (se acerca a la normal).',
                'Parte B (Beer–Lambert + Ohm): Una muestra mide A = 0,60 en cubeta de b = 1,0 cm con ε = 15 000 L/(mol·cm). Concentración: c = A/(ε·b) = 0,60/15 000 = 4,0 × 10⁻⁵ mol/L = 40 μM. (Nota: si A = 0,301, T = 10^{−0,301} = 50 % de transmitancia).',
                'El fotodiodo produce I = 0,20 mA (= 2,0×10⁻⁴ A) a través de una resistencia de carga R_L = 10 kΩ (= 1,0×10⁴ Ω): voltaje medido V = (2,0×10⁻⁴)(1,0×10⁴) = 2,0 V.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Verificación de la cadena física completa en un control UV-Vis de laboratorio',
            context:
              'Un analista mide una solución concentrada cuya absorbancia marca A = 2,5 en el espectrofotómetro y obtiene un valor no lineal respecto a la curva de calibración.',
            analysis:
              'Con A = 2,5, la transmitancia es T = 10^{−2,5} ≈ 0,32 %: casi no llega luz al fotodiodo, por lo que la fotocorriente I = V/R cae al nivel del ruido electrónico del circuito de lectura y la ley de Beer–Lambert pierde linealidad.',
            decision:
              'Diluir la muestra de forma cuantitativa para ubicar la absorbancia dentro del rango lineal óptimo del instrumento (habitualmente A ≈ 0,2–0,8, donde T ≈ 16 %–63 %), evitando saturación óptica o ruido eléctrico.',
          },
          commonErrors: [
            ['Sumar directamente las resistencias en paralelo como R₁ + R₂.', 'En paralelo se suman los inversos: 1/R_eq = 1/R₁ + 1/R₂; la equivalente siempre es menor que la menor resistencia individual.'],
            ['Medir los ángulos de la ley de Snell respecto a la superficie en vez de respecto a la normal.', 'Tanto θ₁ como θ₂ se miden siempre desde la línea perpendicular (normal) a la interfaz.'],
            ['Confundir absorbancia (A) con transmitancia (T = I/I₀).', 'Están ligadas logarítmicamente por A = −log₁₀(T): A = 0 equivale a 100 % T; A = 1 equivale a 10 % T.'],
          ],
          practice: [
            ['¿Qué corriente circula y qué potencia se disipa en una resistencia de 20 Ω conectada a 10 V?', 'I = 10/20 = 0,50 A; P = V·I = 10 × 0,50 = 5,0 W.'],
            ['Calcule la resistencia equivalente en paralelo de dos resistencias iguales de 10 Ω.', '1/R_eq = 1/10 + 1/10 = 2/10 ⇒ R_eq = 5,0 Ω.'],
            ['Si la absorbancia medida en una cubeta es A = 1,0, ¿qué porcentaje de luz incidente se transmite?', 'T = 10^{−1,0} = 0,10 = 10 % de transmitancia.'],
          ],
          unitSummary:
            'La ley de Ohm (V = I·R) y la potencia (P = V·I) gobiernan circuitos de sensores CC. La ley de Snell explica la refracción en lentes y cubetas ópticas, y Beer–Lambert (A = εbc) vincula absorción de luz con concentración. En instrumentación farmacéutica todas las unidades de la física operan en conjunto.',
          takeaway: 'En un instrumento analítico, luz, óptica y señal eléctrica forman una única cadena de medición cuantitativa.',
          feedback: 'Completaste QF-203: cuentas con la base física esencial para Fisicoquímica, Tecnología Farmacéutica y Análisis Instrumental.',
          sources: [
            ['OpenStax University Physics Volume 2 — Chapter 9: Current and Resistance', 'https://openstax.org/books/university-physics-volume-2/pages/9-introduction'],
            ['OpenStax University Physics Volume 2 — Chapter 10: Direct-Current Circuits', 'https://openstax.org/books/university-physics-volume-2/pages/10-introduction'],
            ['OpenStax University Physics Volume 3 — Chapter 1: The Nature of Light', 'https://openstax.org/books/university-physics-volume-3/pages/1-introduction'],
          ],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf203-u4-q1',
        domain: 'Cálculo',
        question: 'Si la distancia r entre dos cargas puntuales se duplica, la magnitud de la fuerza electrostática de Coulomb:',
        options: ['Se duplica', 'Se reduce a la mitad', 'Se reduce a la cuarta parte', 'No varía'],
        correct: 2,
        explanation: 'Según F = k_e|q₁q₂|/r², al duplicar r el denominador aumenta 2² = 4 veces, por lo que F se divide por 4.',
      },
      {
        id: 'qf203-u4-q2',
        domain: 'Cálculo',
        question: 'Conectando V = 12 V a una resistencia R = 24 Ω, la corriente I y la potencia P son:',
        options: ['0,50 A y 6,0 W', '2,0 A y 24 W', '0,50 A y 12 W', '2,0 A y 6,0 W'],
        correct: 0,
        explanation: 'I = V/R = 12/24 = 0,50 A; P = V·I = 12 × 0,50 = 6,0 W.',
      },
      {
        id: 'qf203-u4-q3',
        domain: 'Cálculo',
        question: 'La resistencia equivalente de R₁ = 10 Ω y R₂ = 20 Ω conectadas en paralelo es aproximadamente:',
        options: ['30,0 Ω', '15,0 Ω', '6,67 Ω', '0,15 Ω'],
        correct: 2,
        explanation: '1/R_eq = 1/10 + 1/20 = 3/20 ⇒ R_eq = 20/3 ≈ 6,67 Ω (siempre menor que 10 Ω).',
      },
      {
        id: 'qf203-u4-q4',
        domain: 'Cálculo',
        question: 'Una solución en cubeta de 1,0 cm mide absorbancia A = 0,60 con ε = 15 000 L/(mol·cm). Su concentración molar es:',
        options: ['4,0 μM', '40 μM', '400 μM', '9,0 mM'],
        correct: 1,
        explanation: 'Por Beer–Lambert, c = A/(ε·b) = 0,60/15 000 = 4,0 × 10⁻⁵ mol/L = 40 μM.',
      },
      {
        id: 'qf203-u4-q5',
        domain: 'Caso aplicado',
        question: '¿Por qué se recomienda diluir una muestra cuya absorbancia UV-Vis marca A = 2,5?',
        options: [
          'Porque A = 2,5 significa que pasa 100 % de la luz',
          'Porque solo pasa ~0,32 % de la luz (T = 10⁻²·⁵), lo que degrada la relación señal/ruido del fotodiodo y la linealidad',
          'Porque aumenta la resistencia del cable de alimentación',
          'Porque cambia la ley de Snell del aire',
        ],
        correct: 1,
        explanation: 'A absorbancias muy altas la transmitancia es mínima, el detector eléctrico recibe señal casi nula y se pierde linealidad.',
      },
    ],
  },
];

// =========================================================================
// EXAMEN SEMESTRAL INTEGRADOR · 12 PREGUNTAS (4 DOMINIOS)
// =========================================================================
export const QF203_FINAL_EXAM: EvalQuestion[] = [
  {
    id: 'qf203-ex-q1',
    domain: 'Cálculo',
    question: 'Convierta una velocidad de 72 km/h y una densidad de 1,25 g/cm³ al SI:',
    options: [
      '20 m/s y 1250 kg/m³',
      '20 m/s y 1,25 kg/m³',
      '72 m/s y 125 kg/m³',
      '10 m/s y 1250 kg/m³',
    ],
    correct: 0,
    explanation: '72 / 3,6 = 20 m/s y 1,25 × 1000 = 1250 kg/m³.',
  },
  {
    id: 'qf203-ex-q2',
    domain: 'Cálculo',
    question: 'Un carro con v₀ = 2,0 m/s acelera a a = 0,50 m/s² durante 4,0 s. Su posición x(4) y velocidad v(4) son:',
    options: ['8,0 m y 4,0 m/s', '12,0 m y 4,0 m/s', '12,0 m y 6,0 m/s', '16,0 m y 4,0 m/s'],
    correct: 1,
    explanation: 'x = 2(4) + ½(0,5)(16) = 12,0 m; v = 2 + 0,5(4) = 4,0 m/s.',
  },
  {
    id: 'qf203-ex-q3',
    domain: 'Conocimiento',
    question: 'Según la segunda y tercera ley de Newton, es correcto afirmar que:',
    options: [
      'Acción y reacción se cancelan en el mismo diagrama de cuerpo libre',
      'La aceleración es proporcional a la fuerza neta dividida por la masa (a = ∑F/m)',
      'Un objeto en movimiento siempre requiere una fuerza neta distinta de cero',
      'Masa (kg) y peso (N) son exactamente la misma magnitud',
    ],
    correct: 1,
    explanation: '∑F = m·a resume la segunda ley; acción y reacción actúan sobre cuerpos distintos y no se cancelan entre sí.',
  },
  {
    id: 'qf203-ex-q4',
    domain: 'Cálculo',
    question: 'Una bomba eleva 100 kg de agua una altura de 4,0 m en 8,0 s (g = 9,81 m/s²). La energía potencial ganada y la potencia mínima son:',
    options: ['3924 J y 490,5 W', '392,4 J y 49,1 W', '981 J y 122,6 W', '3924 J y 31 392 W'],
    correct: 0,
    explanation: 'U = mgh = 3924 J; P = U/t = 3924 / 8 = 490,5 W.',
  },
  {
    id: 'qf203-ex-q5',
    domain: 'Cálculo',
    question: 'A h = 2,0 m bajo agua (ρ = 1000 kg/m³, P₀ = 101,33 kPa, g = 9,81 m/s²), la presión absoluta es aproximadamente:',
    options: ['19,62 kPa', '101,33 kPa', '120,95 kPa', '202,65 kPa'],
    correct: 2,
    explanation: 'P_abs = P₀ + ρgh = 101,33 + 19,62 = 120,95 kPa.',
  },
  {
    id: 'qf203-ex-q6',
    domain: 'Caso aplicado',
    question: 'En una tubería horizontal por donde circula agua ideal, al pasar de d₁ = 4 cm a d₂ = 2 cm ocurre que:',
    options: [
      'La velocidad baja y la presión sube',
      'La velocidad se cuadruplica y la presión estática disminuye',
      'El caudal se multiplica por 4',
      'Tanto velocidad como presión se mantienen constantes',
    ],
    correct: 1,
    explanation: 'Por continuidad v ∝ 1/d² (se cuadruplica), y por Bernoulli horizontal mayor velocidad implica menor presión estática.',
  },
  {
    id: 'qf203-ex-q7',
    domain: 'Interpretación',
    question: '¿Qué parámetro confirma si la ley de Hagen–Poiseuille es válida en un conducto cilíndrico?',
    options: [
      'La conductividad térmica k',
      'El número adimensional de Reynolds (laminar si Re < 2300)',
      'El índice de refracción n',
      'La constante de Coulomb k_e',
    ],
    correct: 1,
    explanation: 'Poiseuille describe estrictamente flujo laminar; Re = ρvd/η < 2300 confirma dicho régimen.',
  },
  {
    id: 'qf203-ex-q8',
    domain: 'Cálculo',
    question: 'Un vial a 70 °C se enfría en una sala a 20 °C con constante k = 0,05 min⁻¹ (ley de Newton). A los 20 min su temperatura aproximada es:',
    options: ['20,0 °C', '38,4 °C', '45,0 °C', '50,0 °C'],
    correct: 1,
    explanation: 'T(20) = 20 + 50·e⁻¹ ≈ 20 + 18,39 = 38,4 °C.',
  },
  {
    id: 'qf203-ex-q9',
    domain: 'Conocimiento',
    question: 'Durante el derretimiento del hielo a 0 °C dentro de un contenedor de cadena de frío, el calor absorbido corresponde a:',
    options: [
      'Calor sensible que eleva rápidamente la temperatura',
      'Calor latente de fusión a temperatura constante',
      'Trabajo de expansión del vidrio',
      'Radiación ultravioleta',
    ],
    correct: 1,
    explanation: 'El cambio de fase sólido→líquido consume calor latente Q = m·L_f manteniendo la temperatura estable en 0 °C.',
  },
  {
    id: 'qf203-ex-q10',
    domain: 'Interpretación',
    question: '¿Por qué un vidrio ámbar protege mejor a un fármaco fotosensible que un vidrio transparente?',
    options: [
      'Porque aumenta la presión hidrostática del líquido',
      'Porque absorbe fotones UV de menor λ y mayor energía (E = hc/λ) evitando fotólisis',
      'Porque elimina la resistencia eléctrica del medicamento',
      'Porque reduce la masa molar del principio activo',
    ],
    correct: 1,
    explanation: 'Los fotones UV tienen mayor frecuencia y energía; al bloquearlos se impide la degradación fotoquímica.',
  },
  {
    id: 'qf203-ex-q11',
    domain: 'Cálculo',
    question: 'Un detector fotodiodo entrega I = 0,20 mA a través de una resistencia R_L = 10 kΩ. El voltaje de salida V es:',
    options: ['0,02 V', '0,20 V', '2,0 V', '20,0 V'],
    correct: 2,
    explanation: 'Por ley de Ohm, V = I·R = (0,20×10⁻³ A) × (10×10³ Ω) = 2,0 V.',
  },
  {
    id: 'qf203-ex-q12',
    domain: 'Caso aplicado',
    question: 'Si la absorbancia de una muestra pasa de A = 0 a A = 1,0 en un espectrofotómetro UV-Vis, la transmitancia T = I/I₀ cambia de:',
    options: ['100 % a 50 %', '100 % a 10 %', '10 % a 1 %', '0 % a 100 %'],
    correct: 1,
    explanation: 'T = 10^{−A}: para A = 0, T = 10⁰ = 100 %; para A = 1,0, T = 10⁻¹ = 10 %.',
  },
];

export const QF203_ALL_LESSONS: Lesson[] = QF203_UNITS.flatMap(u =>
  u.chapters.map(c => c.lesson),
);
