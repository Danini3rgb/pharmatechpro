import type { UniversityUnit } from './quimicaFarmaciaTrack';
import type { Lesson } from './lessons';
import type { EvalQuestion } from './unitSemesterAssessments';

const SRC_OPENSTAX: [string, string] = [
  'OpenStax — Pharmacology for Nurses (Sección 2.2: Pharmacokinetics and Pharmacodynamics)',
  'https://openstax.org/books/pharmacology/pages/2-2-pharmacokinetics-and-pharmacodynamics',
];
const SRC_NCBI_PK: [string, string] = [
  'NCBI Bookshelf / StatPearls — Pharmacokinetics (Grogan & Preuss, NBK557744)',
  'https://www.ncbi.nlm.nih.gov/books/NBK557744/',
];
const SRC_ISP: [string, string] = [
  'Instituto de Salud Pública de Chile (ISP / ANAMED) — Farmacovigilancia y normativa',
  'https://www.ispch.gob.cl/',
];
const SRC_WHO_RUM: [string, string] = [
  'OMS — Promoting Rational Use of Medicines',
  'https://www.who.int/activities/promoting-rational-use-of-medicines',
];
const SRC_WHO_PV: [string, string] = [
  'OMS — Regulation and Safety: Pharmacovigilance',
  'https://www.who.int/teams/regulation-prequalification/regulation-and-safety/pharmacovigilance',
];

export const QF503_UNITS: UniversityUnit[] = [
  // =========================================================================
  // UNIDAD 1 — Semanas 1–4: Fundamentos y farmacocinética
  // =========================================================================
  {
    unitNumber: 1,
    weeks: 'Semanas 1–4',
    title: 'Fundamentos y farmacocinética',
    summary:
      'Terminología farmacéutica esencial, vías de administración, biodisponibilidad, absorción, distribución, unión a proteínas, volumen de distribución, metabolismo, eliminación y aclaramiento.',
    chapters: [
      {
        title: 'Cap. 1: Fármaco, medicamento, principio activo, vías de administración, biodisponibilidad y absorción',
        lesson: {
          pharmacologyVisual: 'bioavailability_auc',
          goal: 'Diferenciar fármaco, principio activo y medicamento; evaluar cómo la vía de administración y el efecto de primer paso determinan la velocidad y extensión de absorción; y calcular biodisponibilidad absoluta y relativa con sus supuestos.',
          opening:
            'La farmacología general integra la fisicoquímica del equilibrio (QF-403), la biología de membranas (QF-204, QF-304) y la fisiología de sistemas (QF-404) para explicar el trayecto de una molécula desde su forma farmacéutica hasta su sitio de acción. Todos los modelos numéricos de esta asignatura son simulaciones educativas y no sustituyen guías clínicas ni decisiones de dosificación individual.',
          sections: [
            [
              '1.1 Precisión terminológica: fármaco, principio activo, excipiente y medicamento',
              'En ciencias farmacéuticas conviene distinguir con rigor cuatro conceptos que en el lenguaje cotidiano suelen confundirse. Un fármaco es una sustancia química definida capaz de interactuar con un sistema biológico e inducir una modificación cuantificable (sea terapéutica, diagnóstica o experimental). Un principio activo (o ingrediente farmacéutico activo, IFA) es la entidad molecular responsable de la actividad farmacológica dentro de un producto formulado.',
              'Los excipientes son componentes farmacéuticamente inactivos en la indicación buscada, incorporados para conferir estabilidad, disolución adecuada, aceptabilidad, conservación o liberación controlada (aunque algunos excipientes pueden provocar intolerancias específicas, como lactosa o sulfitos). Finalmente, un medicamento es el producto terminado —principio activo más excipientes en una forma farmacéutica específica (comprimido, cápsula, solución parenteral, inhalador)— elaborado bajo buenas prácticas y autorizado sanitariamente para su uso en humanos.',
            ],
            [
              '1.2 Vías de administración, barreras biológicas y efecto de primer paso',
              'El proceso de absorción comprende el paso inalterado del principio activo desde el sitio de administración hasta la circulación sistémica. Su velocidad y magnitud dependen tanto de las propiedades fisicoquímicas del fármaco (solubilidad acuosa, lipofilia, grado de ionización según Henderson-Hasselbalch y peso molecular) como de la fisiología del sitio de absorción (área superficial, perfusión sanguínea, vaciamiento gástrico, pH luminal y transportadores de influjo o eflujo como la glucoproteína P).',
              'En la administración intravenosa (IV) se omite la etapa de absorción y la biodisponibilidad es, por definición, del 100 % (F = 1,0). En cambio, la vía oral (VO) atraviesa la mucosa gastrointestinal —donde pueden ocurrir degradación ácida o enzimática, metabolismo intestinal (p. ej., CYP3A4) y eflujo— y luego ingresa a la circulación portal hacia el hígado antes de alcanzar la vena cava. Esa pérdida presistémica combinada se denomina efecto de primer paso hepático e intestinal, y explica por qué F = f_a · f_g · f_h suele ser menor que la unidad.',
            ],
            [
              '1.3 Biodisponibilidad absoluta y relativa: ecuaciones y condiciones de validez',
              'La biodisponibilidad absoluta (F) compara la exposición sistémica —medida mediante el área bajo la curva concentración plasmática-tiempo (AUC₀₋∞, en mg·h/L)— de una vía extravascular frente a una referencia IV, ajustada por las dosis administradas: F = (AUC_EV · D_IV) / (AUC_IV · D_EV), donde F es adimensional (0 ≤ F ≤ 1). Para que la ecuación sea válida se requiere farmacocinética lineal (aclaramiento CL constante entre ambas administraciones), muestreo temporal suficiente para estimar adecuadamente AUC₀₋∞ y la misma matriz biológica.',
              'La biodisponibilidad relativa (F_rel) compara dos formulaciones no intravenosas (por ejemplo, un comprimido multifuente frente a un referente oral): F_rel = (AUC_prueba · D_ref) / (AUC_ref · D_prueba). En el modelo extravascular monocompartimental de Bateman, la concentración plasmática se expresa como C(t) = [F · D · k_a / (V_d · (k_a − k_e))] · (e^(−k_e·t) − e^(−k_a·t)), válida cuando k_a ≠ k_e, la absorción y eliminación siguen primer orden y el volumen de distribución V_d es constante.',
            ],
            [
              '1.4 Velocidad de absorción (C_max, t_max) y cinética flip-flop',
              'Mientras F determina cuánto fármaco llega intacto a sangre (AUC), la constante de velocidad de absorción k_a (h⁻¹) modula qué tan rápido lo hace. Al diferenciar la ecuación de Bateman se obtiene t_max = ln(k_a / k_e) / (k_a − k_e). Una observación fundamental es que t_max depende exclusivamente de k_a y k_e, NO de la dosis ni de F en un modelo lineal. En formulaciones de liberación prolongada puede ocurrir la cinética flip-flop (k_a < k_e), donde la pendiente terminal refleja la absorción lenta y no la eliminación intrínseca.',
            ],
          ],
          table: {
            caption: 'Comparación educativa de vías de administración frecuentes',
            rows: [
              ['Vía', 'Biodisponibilidad y primer paso', 'Ventajas y limitaciones clave'],
              ['Intravenosa (IV)', 'F = 100 % (1,0); omite primer paso.', 'Inicio inmediato y control de exposición; requiere técnica aséptica e implica riesgo de picos tóxicos rápidos.'],
              ['Oral (VO)', 'F variable (0–100 %); sujeta a primer paso intestinal y hepático.', 'No invasiva y adecuada para uso crónico; influida por alimentos, pH gástrico, motilidad y adherencia.'],
              ['Sublingual (SL)', 'Evita primer paso hepático inicial (drenaje directo a vena cava superior).', 'Absorción rápida en fármacos muy lipofílicos; limitada a dosis pequeñas y molesta si se deglute.'],
              ['Intramuscular / Subcutánea', 'F generalmente alta (75–100 %); sin primer paso hepático.', 'Útil para péptidos o formas de depósito; dependiente de perfusión tisular y con riesgo de dolor local.'],
              ['Inhalatoria', 'Acción local pulmonar; fracción absorbida sistémica variable.', 'Dosis locales bajas con menores efectos sistémicos; depende críticamente de la técnica del dispositivo.'],
            ],
          },
          examples: [
            [
              'Cálculo de biodisponibilidad absoluta (F) con dosis distintas',
              [
                'Datos ficticios de un estudio farmacocinético lineal: referencia IV de 200 mg produce AUC₀₋∞ = 50 mg·h/L; dosis oral de 400 mg produce AUC₀₋∞ = 50 mg·h/L.',
                'Aplicamos F = (AUC_EV · D_IV) / (AUC_IV · D_EV) = (50 · 200) / (50 · 400) = 10 000 / 20 000 = 0,50.',
                'Interpretación: solo el 50 % de la dosis oral alcanza la circulación sistémica intacta (F = 50 %). Las condiciones de validez exigen que CL = 200/50 = 4 L/h haya permanecido idéntico en ambas sesiones.',
                'Comprobación: el simulador interactivo arriba con D_EV = 400 mg y F = 0,50 reproduce exactamente AUC_IV = 50 mg·h/L y AUC_EV = 50 mg·h/L.',
              ],
            ],
            [
              'Cálculo de t_max y C_max en el modelo de Bateman',
              [
                'Supongamos un fármaco ficticio con F = 0,50, D = 400 mg, V_d = 40 L, CL = 4 L/h (k_e = 0,10 h⁻¹) y k_a = 1,2 h⁻¹.',
                'Calculamos t_max = ln(1,2 / 0,10) / (1,2 − 0,10) = ln(12) / 1,10 ≈ 2,4849 / 1,10 ≈ 2,26 h.',
                'Evaluamos C(2,26) = [(0,50 · 400 · 1,2) / (40 · 1,10)] · (e^(−0,10·2,26) − e^(−1,2·2,26)) = 5,4545 · (0,7977 − 0,0664) ≈ 3,99 mg/L.',
                'Conclusión: si se duplica la dosis (800 mg) manteniendo linealidad, C_max se duplica (~7,98 mg/L), pero t_max permanece en 2,26 h.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Caso educativo: cambio de vía y pérdida de exposición con alimentos',
            context:
              'Un fármaco modelo hipotético "compuesto A" (base débil lipofílica) muestra en voluntarios sanos un AUC oral de 36 mg·h/L en ayuno y 18 mg·h/L tras una comida rica en lípidos que retrasa el vaciamiento gástrico y quela parcialmente el fármaco. La referencia IV de 100 mg genera AUC = 60 mg·h/L.',
            analysis:
              'En ayuno, F = (36 · 100) / (60 · 100) = 0,60 (60 %). Con comida, F cae a 0,30 (30 %), lo que reduce a la mitad la exposición sistémica total (AUC) y podría comprometer la eficacia. Además, k_a disminuye, desplazando t_max hacia la derecha.',
            decision:
              'Desde un punto de vista formativo, toda comparación de biodisponibilidad debe controlar la matriz alimentaria, diferenciar cambios en extensión (F/AUC) frente a cambios en velocidad (t_max/C_max) y revisar la información técnica oficial del ISP antes de aconsejar su administración con o sin alimentos.',
          },
          commonErrors: [
            [
              'Confundir absorción incompleta (f_a) con baja biodisponibilidad absoluta (F).',
              'Cómo detectarlo: un fármaco puede absorberse en un 95 % desde el intestino (f_a = 0,95) y aun así exhibir F = 0,20 si sufre un intenso metabolismo de primer paso hepático (f_h ≈ 0,21).',
            ],
            [
              'Comparar AUC crudas sin normalizar por dosis cuando D_EV ≠ D_IV.',
              'Cómo detectarlo: si AUC_EV = AUC_IV con una dosis oral doble, F no es 100 %, sino 50 %; siempre debe incluirse la razón D_IV / D_EV en la fórmula.',
            ],
            [
              'Asumir que un t_max más largo significa siempre peor absorción total.',
              'Cómo detectarlo: los alimentos grasos o una cubierta de liberación prolongada pueden retrasar t_max sin reducir AUC (F constante).',
            ],
          ],
          practice: [
            [
              'En un estudio lineal ficticio, 150 mg IV generan AUC = 75 mg·h/L y 300 mg VO generan AUC = 90 mg·h/L. Calcula F y explica si se puede inferir si la pérdida fue intestinal o hepática.',
              'F = (90 · 150) / (75 · 300) = 13 500 / 22 500 = 0,60 (60 %). Solo con datos plasmáticos de AUC no puede separarse la fracción no absorbida (1 − f_a) de la metabolizada en pared intestinal (1 − f_g) o hígado (1 − f_h).',
            ],
            [
              'Una formulación prueba oral de 250 mg logra AUC = 44 mg·h/L frente a un referente oral de 250 mg con AUC = 50 mg·h/L. Determina F_rel y explica qué significa en estudios comparativos.',
              'F_rel = (44 · 250) / (50 · 250) = 0,88 (88 %). Indica menor exposición promedio respecto al referente en ese escenario ficticio; en bioequivalencia regulatoria se evalúan intervalos de confianza estadísticos del 90 % para razones geométricas de AUC y C_max, no solo una media puntual.',
            ],
            [
              'En el modelo de Bateman (k_a = 0,8 h⁻¹, k_e = 0,2 h⁻¹), ¿cambia t_max si se administra el doble de dosis manteniendo linealidad?',
              'No. t_max = ln(0,8 / 0,2) / (0,8 − 0,2) = ln(4) / 0,6 ≈ 2,31 h. En cinética lineal, duplicar la dosis duplica C_max y AUC, pero deja t_max invariable.',
            ],
          ],
          unitSummary:
            'En este capítulo se distinguió fármaco, principio activo y medicamento, se analizaron las barreras fisiológicas y el primer paso presistémico según la vía de administración, y se aplicaron las ecuaciones de biodisponibilidad (F, F_rel) y Bateman reconociendo sus supuestos de linealidad.',
          takeaway:
            'F cuantifica la fracción intacta que llega a circulación sistémica (AUC normalizada por dosis), mientras k_a define la velocidad hacia t_max.',
          feedback:
            'En el simulador verifica que aumentar k_a adelanta t_max y eleva C_max sin alterar el AUC total cuando F permanece constante.',
          sources: [SRC_OPENSTAX, SRC_NCBI_PK, SRC_ISP],
        },
      },
      {
        title: 'Cap. 2: Distribución, unión a proteínas, volumen de distribución, metabolismo, eliminación y aclaramiento',
        lesson: {
          pharmacologyVisual: 'pk_one_compartment',
          goal: 'Analizar los determinantes fisiológicos de la distribución tisular, unión proteica y volumen aparente de distribución (V_d); y relacionar aclaramiento (CL), constante de eliminación (k_e) y vida media (t½) en un modelo monocompartimental lineal.',
          opening:
            'Una vez en la circulación sistémica, la molécula se distribuye entre sangre y tejidos mientras los órganos depuradores la transforman y excretan simultáneamente. Entender que V_d y CL son parámetros fisiológicos primarios —y que t½ es un parámetro secundario derivado de ambos— evita los errores más comunes de interpretación farmacocinética.',
          sections: [
            [
              '2.1 Distribución tisular y unión a proteínas plasmáticas',
              'La distribución es el desplazamiento reversible del fármaco entre el compartimento intravascular y los líquidos intersticial e intracelular. Está gobernada por el gasto cardíaco y la perfusión regional (órganos altamente perfundidos como hígado, riñón y cerebro equilibran antes que tejido adiposo o músculo en reposo), la permeabilidad de barreras endoteliales (como la barrera hematoencefálica con uniones estrechas y transportadores de eflujo) y la unión a macromoléculas.',
              'Solo la fracción libre no unida a proteínas (f_u = C_libre / C_total) difunde libremente a través de las membranas, interactúa con receptores y está disponible para filtración glomerular. Los fármacos ácidos suelen unirse a albúmina, mientras que los básicos se fijan con frecuencia a la α₁-glucoproteína ácida. Un desplazamiento proteico relevante solo suele ser transitorio en fármacos de baja extracción hepática, porque el organismo aumenta temporalmente la fracción libre disponible para aclaramiento hasta restablecer una concentración libre media similar.',
            ],
            [
              '2.2 Volumen aparente de distribución (V_d): significado físico y ecuación',
              'El volumen aparente de distribución (V_d, en L o L/kg) es una constante de proporcionalidad que relaciona la cantidad total de fármaco en el organismo (A) con la concentración plasmática medida (C): V_d = A / C (en un bolo IV inicial, V_d = D / C₀). No corresponde necesariamente a un volumen anatómico real.',
              'Un fármaco hidrófilo muy unido a proteínas plasmáticas (p. ej., warfarina en su rango referencial) puede presentar V_d ≈ 8–10 L, cercano al volumen plasmático y extracelular. En contraste, moléculas muy lipofílicas o con gran afinidad tisular exhiben V_d aparentes de cientos de litros porque la mayor parte de la masa farmacológica reside fuera del plasma, dejando una concentración plasmática muy baja. Fisiológicamente, el modelo de Øie-Tozer/Gillette relaciona V_d ≈ V_p + V_t · (f_u / f_u,t).',
            ],
            [
              '2.3 Metabolismo, excreción y concepto de aclaramiento (CL)',
              'El metabolismo (biotransformación, principalmente hepática) convierte moléculas lipofílicas en metabolitos más polares para facilitar su excreción. La excreción renal integra filtración glomerular (solo fracción libre), secreción tubular activa (transportadores OAT/OCT) y reabsorción pasiva dependiente de pH urinario y lipofilia. Otras rutas incluyen excreción biliar-fecal (con posible circulación enterohepática), pulmonar y láctea.',
              'El aclaramiento total (CL, en L/h o mL/min) cuantifica el volumen de plasma completamente depurado de fármaco por unidad de tiempo: CL_total = CL_hepático + CL_renal + CL_otros. Por balance de masa en cinética lineal, CL = D_IV / AUC₀₋∞ = tasa de eliminación / C. Es un parámetro aditivo e independiente del volumen de distribución.',
            ],
            [
              '2.4 Cinética de primer orden, k_e y vida media (t½)',
              'En cinética lineal de primer orden (cuando las enzimas y transportadores no están saturados), la velocidad de eliminación es proporcional a la concentración: dC/dt = −k_e · C, cuya solución para un bolo IV monocompartimental es C(t) = C₀ · e^(−k_e·t). Aquí k_e = CL / V_d (h⁻¹) es la constante fraccional de eliminación.',
              'La vida media de eliminación (t½, en h) es el tiempo necesario para reducir la concentración plasmática a la mitad: t½ = ln(2) / k_e = (0,693 · V_d) / CL. Esta ecuación muestra su dependencia dual: t½ aumenta si se incrementa V_d O si disminuye CL. Condición de validez: cinética de primer orden, distribución instantánea y ausencia de saturación (cinética de orden cero).',
            ],
          ],
          table: {
            caption: 'Parámetros farmacocinéticos primarios vs. secundarios (modelo monocompartimental lineal)',
            rows: [
              ['Parámetro', 'Ecuación y unidades', 'Determinantes fisiológicos e interpretación'],
              ['Fracción libre (f_u)', 'C_libre / C_total (adimensional)', 'Concentración de albúmina, α₁-glucoproteína ácida y competencia por unión.'],
              ['Volumen de distribución (V_d)', 'D / C₀ o A / C (L)', 'Primario: depende de f_u/f_u,t, lipofilia y afinidad tisular.'],
              ['Aclaramiento total (CL)', 'D_IV / AUC₀₋∞ (L/h)', 'Primario: flujo sanguíneo orgánico, actividad enzimática y función renal.'],
              ['Constante de eliminación (k_e)', 'CL / V_d (h⁻¹)', 'Secundario: fracción del compartimento eliminada por hora.'],
              ['Vida media (t½)', '0,693 · V_d / CL (h)', 'Secundario: gobierna tiempo para eliminación (~97 % en 5t½) y estado estacionario.'],
            ],
          },
          examples: [
            [
              'Estimación de C₀, k_e, t½ y AUC en un bolo IV monocompartimental',
              [
                'Datos simulados: se administra D = 200 mg por bolo IV a un fármaco modelo con V_d = 40 L y CL = 4 L/h.',
                'Concentración inicial extrapolada: C₀ = D / V_d = 200 / 40 = 5,0 mg/L.',
                'Constante de eliminación: k_e = CL / V_d = 4 / 40 = 0,10 h⁻¹. Vida media: t½ = ln(2) / 0,10 ≈ 6,93 h.',
                'Exposición total: AUC₀₋∞ = D / CL = 200 / 4 = 50 mg·h/L. Tras 2 vidas medias (13,86 h), C(2t½) = 5,0 · 0,25 = 1,25 mg/L.',
              ],
            ],
            [
              'Efecto aislado de aumentar V_d manteniendo CL constante',
              [
                'Supongamos el fármaco ficticio anterior (D = 200 mg IV, CL = 4 L/h), pero en un escenario de edema que eleva V_d de 40 L a 60 L.',
                'El nuevo C₀ baja a 200 / 60 ≈ 3,33 mg/L y k_e cae a 4 / 60 ≈ 0,0667 h⁻¹.',
                'La vida media se prolonga a t½ = ln(2) / 0,0667 ≈ 10,4 h (un 50 % más larga).',
                'Sin embargo, AUC₀₋∞ = D / CL = 200 / 4 = 50 mg·h/L NO cambia porque CL permaneció constante.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Caso educativo: hipoalbuminemia y lectura crítica de niveles totales',
            context:
              'Un fármaco ácido hipotético "Z" presenta normalmente 95 % de unión a albúmina (f_u = 0,05), baja extracción hepática y una concentración plasmática total de referencia de 10 mg/L (C_libre = 0,50 mg/L). Un paciente ficticio desarrolla hipoalbuminemia severa que duplica f_u a 0,10.',
            analysis:
              'De manera transitoria aumenta C_libre, lo cual incrementa la fracción disponible para metabolismo hepático (CL aumenta proporcionalmente a f_u en fármacos de baja extracción). En el nuevo equilibrio estacionario, C_total desciende aproximadamente a 5 mg/L mientras que C_libre retorna cerca de 0,50 mg/L.',
            decision:
              'Formativo: en moléculas altamente unidas a albúmina, interpretar solo la concentración total puede inducir a errores graves (creer que existe infradosificación cuando la fracción libre activa está normal). La evaluación real requiere considerar la clínica, la fracción libre si está disponible y los protocolos institucionales.',
          },
          commonErrors: [
            [
              'Afirmar que t½ determina el AUC₀₋∞ por sí sola.',
              'Cómo detectarlo: si V_d aumenta con CL constante, t½ se alarga pero AUC = D/CL permanece exactamente igual.',
            ],
            [
              'Creer que un V_d de 300 L significa un error matemático porque excede el agua corporal (~42 L).',
              'Cómo detectarlo: V_d es un volumen aparente; valores altos indican intensa acumulación o fijación extravascular en tejidos.',
            ],
            [
              'Suponer que el aclaramiento representa masa de fármaco eliminada (mg/h).',
              'Cómo detectarlo: la masa eliminada por hora es la tasa de eliminación (CL · C, en mg/h), mientras que CL tiene unidades de volumen/tiempo (L/h o mL/min).',
            ],
          ],
          practice: [
            [
              'Un fármaco ficticio se administra como bolo IV de 300 mg y produce C₀ = 6 mg/L y t½ = 4 h. Calcula V_d, k_e, CL y AUC₀₋∞.',
              'V_d = 300 / 6 = 50 L. k_e = 0,693 / 4 ≈ 0,1733 h⁻¹. CL = k_e · V_d ≈ 8,66 L/h. AUC₀₋∞ = 300 / 8,66 ≈ 34,6 mg·h/L.',
            ],
            [
              'Si un fármaco presenta CL_hepático = 6 L/h y CL_renal = 4 L/h en un modelo lineal, ¿qué ocurre con el CL total y con t½ si el aclaramiento renal cae a la mitad?',
              'CL_total inicial = 10 L/h; al caer CL_renal a 2 L/h, el nuevo CL_total es 8 L/h (baja 20 %). Si V_d no cambia, t½ = 0,693 · V_d / CL aumenta por un factor 10/8 = 1,25 (+25 %).',
            ],
            [
              'Explica en qué circunstancia cambia la proporción de un fármaco básico débil reabsorbido en los túbulos renales.',
              'La fracción no ionizada es la más permeable para reabsorción pasiva. Si la orina se alcaliniza, aumenta la fracción no ionizada de una base débil, lo que favorece su reabsorción y reduce su aclaramiento renal; la acidificación favorece su ionización y excreción.',
            ],
          ],
          unitSummary:
            'Se explicó la distribución tisular, la unión a proteínas plasmáticas (f_u), el significado físico del V_d aparente, las rutas de metabolismo/excreción y el cálculo cuantitativo de CL, k_e y t½ en el modelo monocompartimental IV.',
          takeaway:
            'V_d y CL son los parámetros primarios independientes; k_e = CL/V_d y t½ = 0,693·V_d/CL derivan de ellos.',
          feedback:
            'Prueba la vista semilogarítmica en el simulador IV: una línea recta perfecta confirma cinética de primer orden en un solo compartimento.',
          sources: [SRC_OPENSTAX, SRC_NCBI_PK],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf503-u1-1',
        domain: 'Conocimiento',
        question: '¿Qué diferencia correctamente un principio activo de un medicamento terminado?',
        options: [
          'El principio activo es la entidad molecular responsable del efecto; el medicamento incluye además excipientes en una forma farmacéutica autorizada.',
          'El principio activo corresponde únicamente a los excipientes y el medicamento es el reactivo analítico puro.',
          'Ambos términos son estrictamente sinónimos en normativa sanitaria y farmacología.',
          'El medicamento carece de principio activo hasta sufrir biotransformación hepática de fase I.',
        ],
        correct: 0,
        explanation:
          'El principio activo (IFA) confiere la actividad farmacológica, mientras que el medicamento combina el IFA con excipientes en una forma farmacéutica elaborada y autorizada.',
      },
      {
        id: 'qf503-u1-2',
        domain: 'Cálculo',
        question: 'Un estudio lineal ficticio reporta AUC₀₋∞ = 80 mg·h/L tras 200 mg IV y AUC₀₋∞ = 60 mg·h/L tras 300 mg VO. ¿Cuál es la biodisponibilidad absoluta (F)?',
        options: ['75 %', '50 %', '33 %', '100 %'],
        correct: 1,
        explanation:
          'F = (AUC_EV · D_IV) / (AUC_IV · D_EV) = (60 · 200) / (80 · 300) = 12 000 / 24 000 = 0,50 (50 %).',
      },
      {
        id: 'qf503-u1-3',
        domain: 'Interpretación',
        question: 'En un fármaco ficticio con cinética lineal, el edema duplica V_d pero el aclaramiento CL se mantiene constante. ¿Qué ocurre con t½ y AUC₀₋∞?',
        options: [
          'Ambas se duplican.',
          't½ se reduce a la mitad y AUC₀₋∞ permanece constante.',
          't½ se duplica y AUC₀₋∞ permanece constante.',
          'Ambas permanecen exactamente constantes.',
        ],
        correct: 2,
        explanation:
          'Como t½ = 0,693·V_d/CL, duplicar V_d duplica t½; sin embargo, AUC₀₋∞ = D/CL depende solo de dosis y CL, por lo que no cambia.',
      },
      {
        id: 'qf503-u1-4',
        domain: 'Cálculo',
        question: 'Se administra un bolo IV de 400 mg en un modelo monocompartimental con V_d = 50 L y CL = 5 L/h. ¿Cuál es el valor aproximado de t½?',
        options: ['4,00 h', '10,0 h', '2,50 h', '6,93 h'],
        correct: 3,
        explanation:
          'k_e = CL / V_d = 5 / 50 = 0,10 h⁻¹; por tanto t½ = ln(2) / 0,10 ≈ 6,93 h.',
      },
      {
        id: 'qf503-u1-5',
        domain: 'Caso aplicado',
        question: 'Un fármaco oral presenta f_a = 0,90 (90 % absorbido en intestino), pero su biodisponibilidad absoluta es F = 0,18. ¿Qué explicación mecanística es más coherente?',
        options: [
          'Intenso efecto de primer paso presistémico (intestinal y/o hepático) que degrada gran parte de la fracción absorbida.',
          'Error de cálculo porque F nunca puede ser menor que f_a.',
          'Falta de unión a albúmina plasmática que impide medir el fármaco.',
          'Ausencia total de filtración glomerular renal.',
        ],
        correct: 0,
        explanation:
          'F = f_a · f_g · f_h. Si f_a = 0,90 y F = 0,18, entonces el producto f_g·f_h = 0,20, lo que indica un fuerte metabolismo presistémico (80 % perdido antes de llegar a sangre sistémica).',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 2 — Semanas 5–8: Modelos farmacocinéticos y farmacodinámica
  // =========================================================================
  {
    unitNumber: 2,
    weeks: 'Semanas 5–8',
    title: 'Modelos farmacocinéticos y farmacodinámica',
    summary:
      'Modelos mono y bicompartimentales, AUC, acumulación y estado estacionario; interacción fármaco-receptor, afinidad, eficacia, potencia, agonismo, antagonismo y curvas EC₅₀/E_max.',
    chapters: [
      {
        title: 'Cap. 3: Modelos compartimentales, vida media, exposición AUC, acumulación y estado estacionario',
        lesson: {
          pharmacologyVisual: 'accumulation_steady_state',
          goal: 'Diferenciar modelos mono y bicompartimentales, calcular AUC por métodos analíticos y trapezoidales, estimar el índice de acumulación (R_ac) y el tiempo al estado estacionario, y reconocer las limitaciones matemáticas de la cinética lineal.',
          opening:
            'En la práctica hospitalaria y en el desarrollo farmacéutico rara vez se administra una única dosis aislada. Comprender cómo se superponen las curvas plasmáticas sucesivas permite anticipar por qué el estado estacionario depende de t½, cómo se cuantifica la acumulación y en qué escenarios colapsa la suposición de linealidad.',
          sections: [
            [
              '3.1 Modelos monocompartimentales, bicompartimentales y límites matemáticos',
              'El modelo monocompartimental supone que el fármaco se mezcla instantáneamente en todo su volumen de distribución, generando un descenso monoexponencial en escala semilogarítmica. Sin embargo, muchos fármacos lipofílicos exhiben una fase rápida de distribución inicial (α) desde el plasma hacia tejidos bien perfundidos y luego una fase terminal más lenta de eliminación (β): C(t) = A·e^(−α·t) + B·e^(−β·t). Este comportamiento se describe mediante un modelo bicompartimental.',
              'Los modelos no compartimentales (NCA) evitan asumir un número fijo de compartimentos y estiman AUC mediante la regla trapezoidal numérica: AUC_(t₁→t₂) = [(C₁ + C₂)/2]·(t₂ − t₁), sumando el área residual extrapolada C_última / k_e. Sus principales limitaciones incluyen errores por muestreo escaso alrededor de C_max, sensibilidad a valores bajo el límite de cuantificación y pérdida de validez cuando existen cinéticas saturables (Michaelis-Menten) o dependientes del tiempo.',
            ],
            [
              '3.2 Cinética lineal frente a no lineal (saturable)',
              'En cinética lineal, doblar la dosis duplica AUC y C_ss,avg manteniendo t½ y CL constantes. En cinética no lineal o de capacidad limitada (modelada por la ecuación de Michaelis-Menten: v = V_max·C / (K_m + C)), cuando C ≫ K_m las enzimas se saturan, la velocidad se vuelve aproximadamente constante (orden cero aparente), CL aparente disminuye y aumentos modestos de dosis pueden provocar incrementos desproporcionados de concentración y toxicidad.',
            ],
            [
              '3.3 Dosis múltiples, índice de acumulación (R_ac) y estado estacionario',
              'Cuando se administran bolos IV repetidos e idénticos a intervalos fijos τ, cada dosis se superpone sobre el remanente de las anteriores (principio de superposición lineal). Al igualarse la tasa media de entrada con la tasa media de eliminación se alcanza el estado estacionario (steady state, SS). El tiempo para alcanzar el equilibrio depende únicamente de t½: 1 t½ → 50 %, 2 t½ → 75 %, 3 t½ → 87,5 %, 4 t½ → 93,75 % y 5 t½ → 96,9 % (~97 % práctico).',
              'La concentración media en estado estacionario cumple C_ss,avg = (F · D) / (CL · τ), válida para cualquier vía en cinética lineal. El índice de acumulación para bolos IV repetidos es R_ac = C_ss,max / C₀ = 1 / (1 − e^(−k_e·τ)). Cuando τ = t½, R_ac = 2,0 y la relación pico/valle (C_ss,max / C_ss,min) es exactamente 2. Cuando τ ≫ t½ casi no hay acumulación (R_ac ≈ 1), pero la fluctuación entre pico y valle es enorme.',
            ],
            [
              '3.4 Relación conceptual entre dosis de carga y mantenimiento',
              'En escenarios teóricos donde un fármaco posee una t½ muy larga (p. ej., > 24 h), esperar 5·t½ para llegar al estado estacionario puede tardar días. Conceptualmente, la farmacocinética ilustra que la magnitud de equilibrio la controla la tasa de entrada frente al aclaramiento (D_m / τ = CL · C_ss,avg / F), mientras que una eventual dosis de carga busca llenar rápidamente el volumen de distribución (D_c ≈ V_d · C_obj / F). Este principio es estrictamente conceptual en el aula; en clínica depende del margen terapéutico, tolerabilidad y protocolos vigentes.',
            ],
          ],
          table: {
            caption: 'Relación entre intervalo τ / t½, acumulación y fluctuación en estado estacionario (IV lineal)',
            rows: [
              ['Relación τ / t½', 'Índice R_ac', 'Interpretación cinética educativa'],
              ['τ = 0,5 · t½', '≈ 3,41×', 'Acumulación alta y oscilación pico/valle suave (~1,41×).'],
              ['τ = 1,0 · t½', '2,00×', 'La concentración pico en SS duplica la inicial; relación pico/valle = 2,0.'],
              ['τ = 2,0 · t½', '1,33×', 'Acumulación moderada-baja; oscilación pico/valle de 4,0×.'],
              ['τ = 3,32 · t½', '1,11×', 'Acumulación mínima (< 11 %); gran oscilación pico/valle (~10×).'],
              ['τ ≥ 5 · t½', '≈ 1,03×', 'Cada dosis actúa casi como dosis única independiente.'],
            ],
          },
          examples: [
            [
              'Acumulación y estado estacionario cuando τ = t½',
              [
                'Datos simulados: D = 200 mg IV cada τ = 8 h, V_d = 40 L, t½ = 8 h.',
                'k_e = ln(2) / 8 ≈ 0,0866 h⁻¹; CL = k_e · V_d ≈ 3,47 L/h; C₀ (primera dosis) = 200 / 40 = 5,00 mg/L.',
                'R_ac = 1 / (1 − e^(−0,6931)) = 1 / (1 − 0,5) = 2,00. Así C_ss,max = 10,00 mg/L y C_ss,min = 5,00 mg/L.',
                'C_ss,avg = 200 / (3,466 · 8) ≈ 7,21 mg/L. Tras 3 dosis (24 h = 3t½), se alcanza 1 − e^(−3·0,6931) = 87,5 % del SS.',
              ],
            ],
            [
              'Estimación trapezoidal de AUC₀₋₈ h con datos ficticios',
              [
                'Concentraciones medidas tras una dosis: (t = 0 h, 10 mg/L), (t = 2 h, 7,5 mg/L), (t = 4 h, 5,6 mg/L), (t = 8 h, 3,2 mg/L).',
                'Trapecio 1 (0–2 h): [(10 + 7,5)/2] · 2 = 17,5 mg·h/L.',
                'Trapecio 2 (2–4 h): [(7,5 + 5,6)/2] · 2 = 13,1 mg·h/L.',
                'Trapecio 3 (4–8 h): [(5,6 + 3,2)/2] · 4 = 17,6 mg·h/L. Total AUC₀₋₈ ≈ 48,2 mg·h/L (sin incluir cola residual 8→∞).',
              ],
            ],
          ],
          applicationCase: {
            title: 'Caso educativo: transición no lineal al incrementar la dosis',
            context:
              'Un fármaco anticonvulsivante modelo ficticio presenta metabolismo hepático saturable con K_m = 10 mg/L y V_max = 500 mg/día. A una tasa de entrada diaria de 250 mg/día, la concentración promedio de equilibrio es 10 mg/L (igual a K_m).',
            analysis:
              'Si por un razonamiento lineal erróneo se incrementa la entrada en solo un 40 % (a 350 mg/día), la ecuación de Michaelis-Menten invertida C_ss = (K_m · R) / (V_max − R) arroja C_ss = (10 · 350) / (500 − 350) = 23,3 mg/L: un aumento del 133 % en exposición.',
            decision:
              'Lección formativa: en fármacos con cinética saturable (no lineal), la regla proporcional de tres falla de forma peligrosa. Siempre debe verificarse la linealidad en la literatura oficial y no extrapolar dosis sin monitoreo especializado.',
          },
          commonErrors: [
            [
              'Pensar que aumentar la dosis acelera el tiempo hasta alcanzar el estado estacionario.',
              'Cómo detectarlo: en cinética lineal, el tiempo al SS (~5·t½) depende exclusivamente de t½; subir la dosis solo escala verticalmente la meseta.',
            ],
            [
              'Calcular C_ss,avg como el promedio aritmético simple (C_ss,max + C_ss,min) / 2.',
              'Cómo detectarlo: el decaimiento es exponencial, no lineal; en el ejemplo de 10 y 5 mg/L, el promedio aritmético da 7,50 mg/L, pero la verdadera C_ss,avg = AUC_τ / τ es 7,21 mg/L.',
            ],
            [
              'Ignorar la cola extrapolada C_última / k_e al comparar AUC parciales frente a AUC₀₋∞.',
              'Cómo detectarlo: si el último muestreo aún conserva una fracción alta de C_max (p. ej., > 20 %), AUC₀₋t subestima fuertemente la exposición total.',
            ],
          ],
          practice: [
            [
              'Un fármaco modelo tiene t½ = 12 h y se administra por vía IV cada 24 h (D = 150 mg, V_d = 30 L). Calcula R_ac y el tiempo aproximado hasta ~97 % del SS.',
              'k_e·τ = 0,6931 · (24/12) = 1,3863. R_ac = 1 / (1 − e^(−1,3863)) = 1 / (1 − 0,25) = 1,33×. Tiempo al ~97 % del SS = 5 · 12 = 60 h (2,5 días).',
            ],
            [
              '¿Qué cambio experimenta C_ss,avg si se duplica el intervalo τ manteniendo fija cada dosis D (cinética lineal)?',
              'C_ss,avg = (F·D) / (CL·τ). Duplicar τ manteniendo D reduce C_ss,avg exactamente a la mitad, además de aumentar la oscilación pico/valle.',
            ],
            [
              '¿Por qué el método trapezoidal lineal suele sobreestimar ligeramente el AUC en la fase de descenso exponencial?',
              'Porque la recta que une dos puntos sucesivos de una curva cóncava hacia arriba (exponencial decreciente) queda ligeramente por encima de la curva real.',
            ],
          ],
          unitSummary:
            'Se diferenciaron modelos mono/bicompartimentales y no compartimentales, se contrastó la cinética lineal frente a la saturable de Michaelis-Menten y se calculó la acumulación (R_ac), C_ss,avg y el tiempo al estado estacionario.',
          takeaway:
            'El tiempo al estado estacionario depende de t½ (~5·t½); la altura de la meseta depende de (F·D)/(CL·τ) en cinética lineal.',
          feedback:
            'En el simulador de acumulación, fija t½ = 12 h y compara τ = 6 h frente a τ = 24 h para visualizar el compromiso entre R_ac y amplitud pico/valle.',
          sources: [SRC_NCBI_PK, SRC_OPENSTAX],
        },
      },
      {
        title: 'Cap. 4: Receptores, afinidad, eficacia, potencia, agonistas, antagonistas, EC₅₀ y E_max',
        lesson: {
          pharmacologyVisual: 'concentration_response_ec50',
          goal: 'Explicar la interacción fármaco-receptor mediante la teoría de ocupación clásica y la ecuación de Hill; distinguir afinidad, potencia (EC₅₀/pEC₅₀) y eficacia máxima (E_max); y clasificar agonistas totales, parciales, inversos y antagonistas.',
          opening:
            'Mientras la farmacocinética estudia qué le hace el organismo al fármaco, la farmacodinámica cuantifica qué le hace el fármaco al organismo. A nivel molecular, un fármaco casi nunca crea una función celular nueva: modula receptores, enzimas, canales iónicos o transportadores preexistentes.',
          sections: [
            [
              '4.1 Familias de dianas farmacológicas y conceptos de afinidad y actividad intrínseca',
              'Las principales dianas proteicas incluyen receptores acoplados a proteína G (GPCR), canales iónicos dependientes de ligando o voltaje, receptores con actividad enzimática (p. ej., tirosina quinasa), receptores nucleares reguladores de transcripción, enzimas y transportadores (conectando directamente con QF-304 y QF-501).',
              'La afinidad describe la tendencia del ligando a unirse al receptor, cuantificada por la constante de disociación en equilibrio K_d = [D][R]/[DR] (a menor K_d, mayor afinidad). La eficacia (o actividad intrínseca, α) refleja la capacidad del complejo [DR] para estabilizar la conformación activa y generar una respuesta biológica. Afinidad y eficacia son independientes: un antagonista puro puede exhibir muy alta afinidad (bajo K_d) y eficacia intrínseca nula (α = 0).',
            ],
            [
              '4.2 Ecuación de Hill (modelo E_max): EC₅₀, E_max y pendiente n',
              'La curva graduada concentración-efecto suele representarse en eje logarítmico de concentración mediante la ecuación de Hill: E(C) = (E_max · C^n) / (EC₅₀^n + C^n), donde E es el efecto observado (%), E_max es el efecto máximo alcanzable (eficacia), EC₅₀ es la concentración que produce el 50 % de E_max (potencia) y n es el coeficiente de Hill (cooperatividad o pendiente). Cuando n = 1, la ecuación coincide con la hipérbola de Langmuir-Clark.',
              'Para comparar potencias a través de varios órdenes de magnitud se usa pEC₅₀ = −log₁₀(EC₅₀ en M). Por ejemplo, EC₅₀ = 10 nM (10⁻⁸ M) equivale a pEC₅₀ = 8,0. A mayor pEC₅₀ (menor EC₅₀), mayor potencia relativa. Condiciones de validez: sistema en equilibrio, reversibilidad, ausencia de desensibilización rápida y respuesta estrictamente monótona.',
            ],
            [
              '4.3 Agonistas totales, parciales, inversos y receptores de reserva',
              'Un agonista total produce la respuesta máxima del tejido (E_max = 100 % del estándar de referencia). Un agonista parcial genera un E_max submáximo aun ocupando el 100 % de los receptores; si coexiste con un agonista total en alta concentración, compite por el sitio ortostérico y reduce el efecto neto (antagonismo funcional/competitivo parcial). Un agonista inverso actúa sobre receptores con actividad basal constitutiva, desplazando el equilibrio hacia el estado inactivo y reduciendo la señal por debajo del basal.',
              'Además, en tejidos con receptores de reserva (spare receptors), se puede alcanzar el 100 % del efecto máximo ocupando solo una fracción de los receptores disponibles; en ese caso EC₅₀ es menor que K_d.',
            ],
            [
              '4.4 Curvas graduadas frente a cuantales (ED₅₀, TD₅₀, LD₅₀ e índice terapéutico)',
              'Una curva graduada mide la intensidad continua del efecto en un solo sistema biológico (EC₅₀, E_max). Una curva cuantal mide el porcentaje de individuos de una población que alcanzan un criterio binario todo-o-nada (p. ej., analgesia definida, toxicidad o letalidad en modelos preclínicos), permitiendo estimar ED₅₀, TD₅₀ o LD₅₀. El cociente TI = TD₅₀ / ED₅₀ (o LD₅₀ / ED₅₀ en preclínica) se conoce como índice terapéutico y orienta sobre la amplitud del margen de seguridad, aunque resulta insuficiente si las pendientes difieren (donde se prefiere el margen de seguridad estandarizado).',
            ],
          ],
          table: {
            caption: 'Clasificación de ligandos de receptores según afinidad, eficacia y perfil de curva',
            rows: [
              ['Tipo de ligando', 'Afinidad y eficacia', 'Firma en la curva concentración-respuesta'],
              ['Agonista total', 'Alta afinidad; α = 1 (máxima).', 'Alcanza el techo E_max del sistema biológico.'],
              ['Agonista parcial', 'Afinidad variable; 0 < α < 1.', 'Meseta submáxima (E_max < 100 %); bloquea parcialmente al agonista total.'],
              ['Agonista inverso', 'Afinidad por estado inactivo; α < 0.', 'Reduce la actividad constitutiva por debajo del nivel basal.'],
              ['Antagonista competitivo reversible', 'Afinidad; α = 0.', 'Desplaza la curva del agonista a la derecha (↑ EC₅₀,ap) sin reducir E_max.'],
              ['Antagonista no competitivo / irreversible', 'Unión alostérica o covalente; α = 0.', 'Disminuye E_max,ap; dosis crecientes de agonista no superan el techo reducido.'],
            ],
          },
          examples: [
            [
              'Evaluación del modelo de Hill y cálculo de pEC₅₀',
              [
                'Un agonista simulado tiene E_max = 100 %, EC₅₀ = 10 nM y n = 1.',
                'pEC₅₀ = −log₁₀(10 × 10⁻⁹ M) = −log₁₀(10⁻⁸) = 8,00.',
                'Si la concentración alcanza C = 40 nM (4 × EC₅₀), E(40) = (100 · 40) / (10 + 40) = 4000 / 50 = 80 %.',
                'Si otro fármaco tiene E_max = 80 %, EC₅₀ = 5 nM y n = 2, en C = 25 nM: E = (80 · 625) / (25 + 625) = 50 000 / 650 ≈ 76,9 %. Es más potente (menor EC₅₀), pero menos eficaz (menor E_max).',
              ],
            ],
            [
              'Interpretación comparativa de potencia vs. eficacia',
              [
                'Comparamos Fármaco X (EC₅₀ = 2 nM, E_max = 55 %) frente a Fármaco Y (EC₅₀ = 50 nM, E_max = 100 %).',
                'El cociente de potencia es EC₅₀,Y / EC₅₀,X = 50 / 2 = 25: X es 25 veces más potente que Y.',
                'Sin embargo, si la necesidad terapéutica exige un efecto del 80 %, X nunca podrá alcanzarlo por más que se aumente la concentración (techo = 55 %).',
                'Conclusión: la potencia solo indica "cuánta concentración" se necesita; la eficacia define "cuán intenso" es el efecto máximo lograble.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Caso educativo: selección teórica basada en eficacia y pendiente Hill',
            context:
              'Se evalúan dos analgésicos experimentales ficticios en un ensayo receptorial: compuesto Alfa (EC₅₀ = 1 nM, E_max = 60 %, n = 1,0) y compuesto Beta (EC₅₀ = 20 nM, E_max = 95 %, n = 2,5).',
            analysis:
              'Alfa requiere dosis/concentraciones mucho menores (mayor potencia), pero posee un efecto techo moderado (agonista parcial). Beta alcanza una respuesta casi completa, pero su coeficiente de Hill elevado (n = 2,5) produce una curva muy empinada donde pequeñas fluctuaciones de concentración alrededor de EC₅₀ generan saltos abruptos de efecto.',
            decision:
              'Desde la farmacología básica, mayor potencia no implica superioridad clínica automática: debe considerarse el E_max requerido, la pendiente de la curva (margen frente a toxicidad) y la seguridad demostrada en ensayos controlados.',
          },
          commonErrors: [
            [
              'Usar "potente" como sinónimo de "más eficaz" o "más fuerte".',
              'Cómo detectarlo: un fármaco de alta potencia (EC₅₀ baja) puede ser un agonista parcial con menor E_max que un fármaco menos potente.',
            ],
            [
              'Confundir el EC₅₀ de un agonista parcial con el 50 % del efecto del agonista total.',
              'Cómo detectarlo: EC₅₀ siempre se define respecto al 50 % del PROPIO E_max del ligando, no del 50 % absoluto de la escala.',
            ],
            [
              'Interpretar un índice terapéutico alto basado solo en medias (TD₅₀/ED₅₀) ignorando curvas de distinta pendiente.',
              'Cómo detectarlo: si la curva tóxica es muy plana (pendiente baja), su cola izquierda puede solaparse con el rango eficaz incluso con TD₅₀/ED₅₀ aparentemente amplio.',
            ],
          ],
          practice: [
            [
              'Calcula pEC₅₀ para un fármaco con EC₅₀ = 100 nM y otro con EC₅₀ = 1 nM. ¿Cuál es más potente y por qué factor?',
              '100 nM = 10⁻⁷ M → pEC₅₀ = 7,0; 1 nM = 10⁻⁹ M → pEC₅₀ = 9,0. El segundo es 100 veces más potente (diferencia de 2 unidades en pEC₅₀).',
            ],
            [
              'En el modelo de Hill con n = 1, ¿qué concentración en múltiplos de EC₅₀ se requiere para alcanzar el 90 % de E_max?',
              '0,90 = C / (EC₅₀ + C) → 0,90·EC₅₀ + 0,90·C = C → 0,10·C = 0,90·EC₅₀ → C = 9 · EC₅₀.',
            ],
            [
              '¿En qué se diferencia un antagonista químico o fisiológico de un antagonista competitivo de receptor?',
              'El antagonista químico neutraliza directamente al agonista en solución sin unirse al receptor; el fisiológico actúa en un receptor distinto produciendo el efecto opuesto; el competitivo compite por el mismo sitio ortostérico del receptor.',
            ],
          ],
          unitSummary:
            'Se conectó afinidad (K_d), eficacia intrínseca (E_max) y potencia (EC₅₀/pEC₅₀) mediante la ecuación de Hill, diferenciando agonistas totales, parciales, inversos y curvas graduadas frente a cuantales.',
          takeaway:
            'EC₅₀ mide potencia (posición horizontal en el eje log); E_max mide eficacia máxima (altura de la meseta).',
          feedback:
            'En el simulador de Hill, sube la pendiente n de 1,0 a 2,5 y observa cómo se estrecha el rango de concentraciones entre el 20 % y el 80 % del efecto.',
          sources: [SRC_OPENSTAX, SRC_NCBI_PK],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf503-u2-1',
        domain: 'Conocimiento',
        question: 'En un modelo monocompartimental con cinética lineal, ¿de qué parámetro depende el tiempo necesario para alcanzar ~97 % del estado estacionario (5t½)?',
        options: [
          'Del tamaño absoluto de la dosis administrada.',
          'Exclusivamente de la vida media de eliminación (t½).',
          'De la biodisponibilidad oral (F).',
          'Del coeficiente de Hill del receptor diana.',
        ],
        correct: 1,
        explanation:
          'En cinética lineal, alcanzar 96,9 % del SS requiere 5 vidas medias (~5·t½) con independencia de la dosis o F; la dosis solo modifica la altura de la meseta.',
      },
      {
        id: 'qf503-u2-2',
        domain: 'Cálculo',
        question: 'Se administra un fármaco IV cada τ = 8 h y su t½ también es 8 h (C₀ inicial = 5 mg/L). ¿Cuál es el índice de acumulación (R_ac) y C_ss,max?',
        options: ['1,00× y 5 mg/L', '1,50× y 7,5 mg/L', '2,00× y 10 mg/L', '4,00× y 20 mg/L'],
        correct: 2,
        explanation:
          'Con τ = t½, e^(−k_e·τ) = 0,5; R_ac = 1 / (1 − 0,5) = 2,00. Por ello C_ss,max = C₀ · R_ac = 5 · 2 = 10 mg/L.',
      },
      {
        id: 'qf503-u2-3',
        domain: 'Interpretación',
        question: 'El Fármaco A presenta EC₅₀ = 5 nM y E_max = 60 %; el Fármaco B presenta EC₅₀ = 50 nM y E_max = 100 %. ¿Qué afirmación es correcta?',
        options: [
          'B es más potente que A.',
          'A es más eficaz que B.',
          'Ambos son necesariamente antagonistas no competitivos.',
          'A es 10 veces más potente que B, pero B tiene mayor eficacia máxima.',
        ],
        correct: 3,
        explanation:
          'Menor EC₅₀ indica mayor potencia (50/5 = 10× más potente). Mayor E_max (100 % vs. 60 %) indica mayor eficacia máxima.',
      },
      {
        id: 'qf503-u2-4',
        domain: 'Cálculo',
        question: 'Según la ecuación de Hill con n = 1, E_max = 100 % y EC₅₀ = 10 nM, ¿qué efecto se obtiene en C = 40 nM?',
        options: ['80 %', '50 %', '40 %', '95 %'],
        correct: 0,
        explanation:
          'E(40) = (100 · 40) / (10 + 40) = 4000 / 50 = 80 %.',
      },
      {
        id: 'qf503-u2-5',
        domain: 'Caso aplicado',
        question: 'En un fármaco ficticio de cinética saturable (Michaelis-Menten), aumentar la tasa diaria de dosis en 25 % duplica la concentración en equilibrio. ¿Qué implica esto?',
        options: [
          'El fármaco perdió su afinidad por el receptor.',
          'El sistema metabólico opera cerca de la saturación enzimática (orden cero aparente), por lo que la proporcionalidad lineal falla.',
          'La vida media se redujo automáticamente a la mitad.',
          'El intervalo de dosificación dejó de ser relevante.',
        ],
        correct: 1,
        explanation:
          'En cinética saturable, cuando C se aproxima o supera K_m, el aclaramiento aparente disminuye y pequeños aumentos de dosis producen alzas desproporcionadas de exposición.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 3 — Semanas 9–12: Variabilidad y seguridad farmacológica
  // =========================================================================
  {
    unitNumber: 3,
    weeks: 'Semanas 9–12',
    title: 'Variabilidad y seguridad farmacológica',
    summary:
      'Metabolismo de fase I y II, isoenzimas CYP, inducción e inhibición, farmacogenética, reacciones adversas, interacciones, margen terapéutico, tolerancia y farmacovigilancia en Chile (ISP/ANAMED).',
    chapters: [
      {
        title: 'Cap. 5: Metabolismo de fase I y II, enzimas CYP, inducción, inhibición, farmacogenética y variabilidad interindividual',
        lesson: {
          pharmacologyVisual: 'pk_variability_interactions',
          goal: 'Distinguir reacciones de fase I y fase II, explicar los mecanismos y escalas temporales de inhibición e inducción de enzimas CYP, y relacionar polimorfismos farmacogenéticos y disfunción orgánica con la variabilidad en AUC y t½.',
          opening:
            'Dos personas que reciben exactamente la misma dosis pueden experimentar exposiciones plasmáticas separadas por un orden de magnitud. Gran parte de esta variabilidad surge en el hígado —especialmente en la superfamilia del citocromo P450 (CYP)—, en la función renal y en la dotación genética individual.',
          sections: [
            [
              '5.1 Reacciones de fase I (funcionalización) y fase II (conjugación)',
              'El metabolismo de fase I introduce o expone grupos polares (–OH, –NH₂, –SH, –COOH) mediante oxidación, reducción o hidrólisis, habitualmente catalizadas por la superfamilia microsomal CYP (monooxigenasas dependientes de NADPH y O₂), además de flavín monooxigenasas y esterasas. Estos metabolitos pueden ser inactivos, conservar actividad o, en el caso de los profármacos, ser la especie terapéuticamente activa.',
              'El metabolismo de fase II acopla sustratos endógenos muy hidrosolubles —ácido glucurónico (UGT), sulfato (SULT), glutatión (GST), acetilo (NAT) o metilo— favoreciendo la excreción urinaria o biliar. Generalmente inactiva al compuesto, aunque existen excepciones (como metabolitos conjugados activos o reactivos). No siempre ocurre fase I antes que fase II: algunos fármacos con grupos –OH o –COOH se conjugan directamente.',
            ],
            [
              '5.2 Inhibición e inducción de enzimas CYP: mecanismos y cinética temporal',
              'La inhibición enzimática reduce CL_hepático y eleva AUC y t½ del sustrato (mayor riesgo de toxicidad; o menor eficacia si se trataba de un profármaco). Suele instaurarse con rapidez —desde las primeras dosis del inhibidor— y puede ser reversible (competitiva/no competitiva) o dependiente del tiempo / basada en mecanismo (inactivación covalente que requiere síntesis de nueva enzima para revertirse).',
              'La inducción enzimática incrementa la transcripción génica de isoenzimas CYP (vía receptores nucleares como PXR o CAR), aumentando CL_hepático y reduciendo AUC y t½ del sustrato (riesgo de falla terapéutica o toxicidad por metabolitos reactivos). A diferencia de la inhibición, la inducción es lenta: requiere días o semanas para expresarse plenamente y para revertirse una vez retirado el inductor.',
            ],
            [
              '5.3 Farmacogenética y fenotipos metabólicos',
              'Los polimorfismos genéticos en enzimas como CYP2D6, CYP2C19, CYP2C9, UGT1A1 o TPMT dan lugar a fenotipos clásicos: metabolizadores lentos (PM), intermedios (IM), normales/extensivos (NM) y ultrarrápidos (UM). En un fármaco activo eliminado por una enzima polimórfica, un PM acumula mayor exposición (AUC elevada), mientras que en un profármaco dependiente de bioactivación por esa misma enzima un PM presenta falla terapéutica y un UM puede generar niveles tóxicos del metabolito activo.',
            ],
            [
              '5.4 Ecuación de aclaramiento hepático y variabilidad fisiológica',
              'En el modelo hepático bien agitado, CL_h = Q_h · [f_u · CL_int / (Q_h + f_u · CL_int)], donde Q_h es el flujo sanguíneo hepático (~1,5 L/min) y CL_int es la capacidad enzimática intrínseca. En fármacos de baja extracción hepática (f_u·CL_int ≪ Q_h), CL_h ≈ f_u · CL_int (sensible a inhibición/inducción y f_u). En fármacos de alta extracción (f_u·CL_int ≫ Q_h), CL_h ≈ Q_h (limitado por el flujo sanguíneo hepático).',
            ],
          ],
          table: {
            caption: 'Comparación entre inhibición enzimática, inducción enzimática y polimorfismo farmacogenético',
            rows: [
              ['Mecanismo', 'Inicio y reversión temporal', 'Impacto esperado en fármaco activo (vs. profármaco)'],
              ['Inhibición CYP reversible', 'Rápido (horas); cede al eliminar al inhibidor.', '↑ AUC y ↑ t½ del sustrato activo (en profármaco: ↓ metabolito activo).'],
              ['Inhibición dependiente de mecanismo', 'Rápido/acumulativo; lenta reversión (síntesis proteica).', '↑ persistente de exposición hasta recambio enzimático.'],
              ['Inducción CYP (PXR/CAR)', 'Lento (días a 1–2 semanas) al iniciar y al suspender.', '↓ AUC y ↓ t½ del sustrato activo (en profármaco: posible ↑ activación).'],
              ['Metabolizador lento (PM)', 'Constitutivo (genético, permanente).', '↓ CL crónico y ↑ AUC (falla terapéutica si es profármaco).'],
              ['Metabolizador ultrarrápido (UM)', 'Constitutivo (genético, copias extra).', '↑ CL crónico y ↓ AUC (riesgo de toxicidad si es profármaco).'],
            ],
          },
          examples: [
            [
              'Impacto de inhibición e inducción CYP sobre AUC y C_ss,avg',
              [
                'Fármaco modelo ficticio (base): D = 100 mg IV cada τ = 12 h, V_d = 40 L, CL = 5,0 L/h → AUC₀₋∞ = 20,0 mg·h/L, t½ = 5,55 h, C_ss,avg = 1,67 mg/L.',
                'Inhibición CYP simulada (CL cae un 60 % a 2,0 L/h): AUC = 100 / 2,0 = 50,0 mg·h/L (2,50×), t½ = 13,86 h, C_ss,avg = 4,17 mg/L.',
                'Inducción CYP simulada (CL sube un 80 % a 9,0 L/h): AUC = 100 / 9,0 = 11,1 mg·h/L (0,56×), t½ = 3,08 h, C_ss,avg = 0,93 mg/L.',
                'Interpretación: un mismo esquema posológico puede pasar de rango eficaz a tóxico (inhibición) o subterapéutico (inducción) sin cambiar la dosis.',
              ],
            ],
            [
              'Contraste entre fármaco de alta y baja extracción hepática',
              [
                'Supongamos Q_h = 90 L/h (1,5 L/min).',
                'Fármaco M (baja extracción): f_u·CL_int = 5 L/h → CL_h = 90 · 5 / 95 ≈ 4,74 L/h. Si un inhibidor reduce CL_int a la mitad (2,5 L/h), CL_h cae a ~2,43 L/h (baja ~49 %).',
                'Fármaco N (alta extracción): f_u·CL_int = 900 L/h → CL_h = 90 · 900 / 990 ≈ 81,8 L/h. Si CL_int cae a la mitad (450 L/h), CL_h baja solo a 75,0 L/h (~8 %).',
                'Conclusión: los fármacos de alta extracción dependen principalmente del flujo hepático (insuficiencia cardíaca, shock) en la depuración sistémica, aunque su primer paso oral sí puede elevarse mucho si disminuye CL_int.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Caso educativo: interacción inhibidora de inicio rápido con profármaco',
            context:
              'Un escenario ficticio analiza un profármaco antiplaquetario modelo "P" que requiere bioactivación por una isoenzima hepática polimórfica y se coadministra con un inhibidor potente de esa misma enzima.',
            analysis:
              'A diferencia de un fármaco activo clásico (donde la inhibición causa acumulación y toxicidad), al bloquear la bioactivación de un profármaco cae bruscamente la concentración del metabolito activo, simulando un escenario de falta de eficacia terapéutica aunque el fármaco original circule en sangre.',
            decision:
              'En la formación farmacéutica debe distinguirse siempre si el sustrato es un fármaco activo o un profármaco antes de predecir la dirección clínica de una interacción enzimática o un genotipo PM.',
          },
          commonErrors: [
            [
              'Asumir que la inducción CYP alcanza su efecto máximo tras la primera dosis.',
              'Cómo detectarlo: la inducción requiere síntesis de novo de ARNm y proteína enzimática; tarda varios días a semanas en consolidarse.',
            ],
            [
              'Generalizar que toda inhibición CYP siempre genera toxicidad.',
              'Cómo detectarlo: si la molécula es un profármaco dependiente de activación CYP, la inhibición produce disminución del metabolito activo y riesgo de falla terapéutica.',
            ],
            [
              'Suponer que todas las reacciones de fase II van obligatoriamente precedidas por fase I.',
              'Cómo detectarlo: compuestos que ya poseen grupos –OH o –COOH expuestos pueden sufrir glucuronidación o sulfatación directa.',
            ],
          ],
          practice: [
            [
              'En el modelo simulado (D = 100 mg, V_d = 40 L, CL base = 5 L/h, τ = 12 h), calcula AUC, t½ y razón de exposición para un metabolizador lento cuyo CL cae 65 %.',
              'CL = 5 · 0,35 = 1,75 L/h. AUC = 100 / 1,75 ≈ 57,1 mg·h/L (razón = 57,1 / 20 = 2,86×). t½ = 0,693 · 40 / 1,75 ≈ 15,84 h.',
            ],
            [
              '¿Qué ventaja tiene conocer el fenotipo farmacogenético antes de iniciar un fármaco de estrecho margen dependiente de una sola enzima polimórfica?',
              'Permite anticipar individuos en los extremos PM o UM que presentarían exposiciones marcadamente distintas a la media poblacional y orientar selección alternativa o monitoreo, siempre bajo guías validadas.',
            ],
            [
              'Explica por qué la coadministración de un inhibidor de CYP3A4 en un fármaco oral de alto primer paso hepático puede aumentar AUC en una proporción mucho mayor que en vía IV.',
              'Porque por vía IV solo altera CL_h sistémico (limitado por flujo), mientras que por vía oral aumenta simultáneamente la biodisponibilidad presistémica (F) y puede disminuir el aclaramiento.',
            ],
          ],
          unitSummary:
            'Se revisaron las biotransformaciones de fase I y II, la cinética temporal de inhibición e inducción CYP, la farmacogenética (PM/UM) y el modelo hepático bien agitado para explicar la variabilidad interindividual.',
          takeaway:
            'La inhibición enzimática suele ser rápida; la inducción es lenta; y en profármacos ambas invierten la dirección de la respuesta esperada.',
          feedback:
            'En el simulador de variabilidad, compara "Inhibición CYP intensa" y "Mayor V_d" para comprobar visualmente cómo ambos alargan t½ pero solo el primero multiplica AUC.',
          sources: [SRC_NCBI_PK, SRC_OPENSTAX],
        },
      },
      {
        title: 'Cap. 6: Reacciones adversas, interacciones farmacológicas, margen terapéutico, tolerancia y farmacovigilancia en Chile',
        lesson: {
          goal: 'Clasificar reacciones adversas a medicamentos (RAM), distinguir interacciones farmacocinéticas y farmacodinámicas, diferenciar tolerancia/taquifilaxia/dependencia y describir el funcionamiento del sistema nacional de farmacovigilancia coordinado por el ISP en Chile.',
          opening:
            'Los ensayos clínicos previos a la autorización involucran muestras acotadas, duraciones limitadas y criterios de exclusión estrictos. Por ello, detectar riesgos raros, tardíos o derivados de la polifarmacia real exige un sistema continuo de farmacovigilancia una vez que el medicamento llega a la población.',
          sections: [
            [
              '6.1 Reacciones adversas a medicamentos (RAM): clasificación de Rawlins y Thompson',
              'La OMS define una RAM como toda respuesta nociva y no intencionada a un medicamento que ocurre a dosis normalmente utilizadas en humanos. Tradicionalmente se clasifican en tipo A (aumentadas: predecibles, dependientes de la dosis, vinculadas al mecanismo farmacológico, más frecuentes y rara vez mortales) y tipo B (bizarras o idiosincráticas: no predecibles por el mecanismo principal, menos dependientes de dosis, p. ej., reacciones de hipersensibilidad inmune o idiosincrasia genética).',
              'Complementariamente, la clasificación extendida incorpora tipo C (crónicas, por uso prolongado), tipo D (diferidas, como carcinogénesis o teratogénesis), tipo E (por retirada/end of use, como efecto rebote) y tipo F (falla inesperada de eficacia terapéutica, relevante en problemas de calidad o interacciones).',
            ],
            [
              '6.2 Interacciones farmacológicas y margen terapéutico estrecho',
              'Las interacciones farmacocinéticas alteran absorción (quelación, pH), distribución (desplazamiento proteico), metabolismo (inhibición/inducción CYP) o excreción (competencia tubular renal). Las interacciones farmacodinámicas modifican el efecto en el sitio de acción o en sistemas fisiológicos: pueden ser aditivas, sinérgicas (efecto mayor que la suma) o antagónicas.',
              'Los fármacos de margen terapéutico estrecho (MTE) —donde pequeñas variaciones de concentración plasmática pueden pasar de falla terapéutica a toxicidad grave— resultan especialmente vulnerables a interacciones, cambios de formulación y alteraciones renales o hepáticas. El índice terapéutico (IT = TD₅₀/ED₅₀) resume conceptualmente esta ventana, aunque la seguridad real exige vigilancia clínica y, cuando procede, monitoreo terapéutico de concentraciones.',
            ],
            [
              '6.3 Tolerancia, taquifilaxia, desensibilización y dependencia',
              'La tolerancia es la disminución gradual de la respuesta a un fármaco tras exposiciones repetidas, requiriendo mayor concentración para reproducir el efecto inicial (puede ser farmacodinámica por regulación a la baja de receptores o farmacocinética por autoinducción metabólica). Cuando esa pérdida ocurre en minutos u horas (aguda) se denomina taquifilaxia (p. ej., agotamiento rápido de neurotransmisor o fosforilación/internalización rápida de receptores). La dependencia física se caracteriza por aparición de síndrome de abstinencia al suspender abruptamente la exposición.',
            ],
            [
              '6.4 Farmacovigilancia en Chile (ISP / ANAMED y SVI)',
              'En Chile, el Programa Nacional de Farmacovigilancia está coordinado por el Instituto de Salud Pública (ISP) a través de la Agencia Nacional de Medicamentos (ANAMED) y su Subdepartamento de Farmacovigilancia. Su objetivo es detectar, evaluar, comprender y prevenir efectos adversos y cualquier problema relacionado con medicamentos (incluidas sospechas de RAM, falta de eficacia, abuso o mal uso) una vez comercializados.',
              'La notificación oficial se canaliza mediante el Sistema de Vigilancia Integrada (SVI) del ISP. Profesionales de la salud, establecimientos asistenciales, farmacias y titulares de registro sanitario tienen responsabilidad regulatoria de notificar sospechas —sin esperar certeza causal absoluta—, y los pacientes también cuentan con mecanismos de reporte ciudadano. A escala global, estas señales se articulan con los estándares de la OMS y el análisis continuo de notas informativas de seguridad.',
            ],
          ],
          table: {
            caption: 'Clasificación educativa de reacciones adversas a medicamentos (RAM)',
            rows: [
              ['Tipo de RAM', 'Relación con la dosis y mecanismo', 'Ejemplo conceptual educativo'],
              ['Tipo A (Aumentada)', 'Predecible y dependiente de dosis; extensión del mecanismo.', 'Exceso de sangrado o hipotensión por sobreexposición farmacológica.'],
              ['Tipo B (Bizarra)', 'No predecible por dosis; inmunológica o idiosincrática.', 'Anafilaxia o reacción cutánea grave mediada por inmunidad.'],
              ['Tipo C (Crónica)', 'Relacionada con dosis acumulada y tiempo de uso.', 'Efectos endocrinos o tisulares tras exposición prolongada.'],
              ['Tipo D (Diferida)', 'Aparece mucho después de la exposición.', 'Teratogenicidad o riesgo carcinogénico tardío.'],
              ['Tipo E (Retirada)', 'Asociada a suspensión brusca.', 'Efecto rebote cardiovascular o síndrome de abstinencia.'],
              ['Tipo F (Falla terapéutica)', 'Pérdida inesperada de eficacia.', 'Interacción inductora o problema de calidad/conservación.'],
            ],
          },
          examples: [
            [
              'Diferenciación entre interacción farmacocinética y farmacodinámica',
              [
                'Escenario 1 (PK): un antibiótico inhibe la enzima hepática que depura un anticoagulante oral modelo; sube la concentración plasmática (AUC) y aparece sangrado.',
                'Escenario 2 (PD): se combinan dos depresores del sistema nervioso central con mecanismos distintos (sin alterar concentraciones plasmáticas); la sedación combinada supera la de cada uno por separado (sinergia/adición PD).',
                'Evaluación: en el escenario 1 la medición plasmática evidencia sobreexposición; en el escenario 2 los niveles plasmáticos pueden ser normales y aun así existir toxicidad.',
                'Ambos requieren detección temprana y evaluación profesional de riesgo-beneficio.',
              ],
            ],
            [
              'Estructura mínima de una notificación de sospecha de RAM (SVI / ISP)',
              [
                'Paso 1 (Identificación): paciente anonimizado/iniciales, edad, sexo y datos del notificador.',
                'Paso 2 (Sospecha): descripción clínica del evento adverso, fecha de inicio, gravedad y desenlace.',
                'Paso 3 (Exposición): medicamento sospechoso (nombre, dosis, vía, lote si está disponible, fechas) y medicación concomitante.',
                'Paso 4 (Principio rector): la sospecha razonable basta para notificar; no se exige haber demostrado causalidad definitiva antes de reportar al ISP.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Caso educativo: sospecha de falta de eficacia y reporte de farmacovigilancia',
            context:
              'Una farmacia comunitaria ficticia recibe dos consultas en un mes de usuarios estables que perciben menor efecto de un medicamento hipotético "X" (sustrato CYP3A4) poco después de iniciar un producto fitoterapéutico de venta libre con efecto inductor enzimático.',
            analysis:
              'Este evento podría corresponder a una RAM tipo F (falla terapéutica inesperada) secundaria a una interacción farmacocinética inductora, y no necesariamente a un defecto de fabricación del medicamento X. Sin embargo, también deben descartarse problemas de adherencia y conservación.',
            decision:
              'La conducta formativa correcta consiste en orientar al usuario a consultar al prescriptor (sin suspender abruptamente tratamientos crónicos), evaluar la lista completa de productos consumidos (incluidos fitoterapéuticos y suplementos) y generar el reporte de sospecha correspondiente en el SVI del ISP Chile.',
          },
          commonErrors: [
            [
              'No notificar una sospecha de RAM por no estar "100 % seguro" de la causalidad.',
              'Cómo detectarlo: la farmacovigilancia pasiva se alimenta de sospechas; la evaluación formal de causalidad corresponde a los equipos técnicos del ISP/ANAMED.',
            ],
            [
              'Confundir tolerancia farmacodinámica con falta de adherencia sin revisar historial de uso.',
              'Cómo detectarlo: la tolerancia implica exposición continua demostrada con respuesta decreciente; la baja adherencia implica pausas u omisiones.',
            ],
            [
              'Creer que los productos naturales o fitoterapéuticos carecen de interacciones farmacológicas.',
              'Cómo detectarlo: numerosos extractos vegetales contienen moduladores potentes de enzimas CYP o transportadores P-gp.',
            ],
          ],
          practice: [
            [
              'Clasifica según Rawlins y Thompson extendida: (a) hipoglicemia por exceso de efecto, (b) anafilaxia imprevista en la primera dosis, (c) rebote hipertensivo tras suspensión súbita.',
              '(a) Tipo A (aumentada, dependiente de dosis/mecanismo); (b) Tipo B (bizarra, inmunológica); (c) Tipo E (retirada o end of use).',
            ],
            [
              'Un fármaco vasodilatador pierde eficacia hemodinámica a las 4 horas de infusión continua por adaptación rápida del receptor y reflejos compensadores. ¿Es tolerancia crónica o taquifilaxia?',
              'Corresponde a taquifilaxia (desarrollo rápido en minutos u horas ante exposición continua o muy repetida).',
            ],
            [
              '¿Qué entidad coordina la farmacovigilancia nacional en Chile y qué plataforma oficial centraliza los reportes?',
              'El Instituto de Salud Pública de Chile (ISP), mediante ANAMED / Subdepartamento de Farmacovigilancia, a través del Sistema de Vigilancia Integrada (SVI).',
            ],
          ],
          unitSummary:
            'Se clasificaron las RAM (A–F), se diferenciaron interacciones PK y PD, se explicó la tolerancia/taquifilaxia y se describió la operación del sistema chileno de farmacovigilancia (ISP/ANAMED/SVI) alineado con la OMS.',
          takeaway:
            'Una sospecha razonable basta para notificar en farmacovigilancia; la detección temprana protege a la población.',
          feedback:
            'Revisa el portal oficial del ISP Chile para familiarizarte con las alertas y notas informativas de seguridad vigentes.',
          sources: [SRC_ISP, SRC_WHO_PV, SRC_OPENSTAX],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf503-u3-1',
        domain: 'Conocimiento',
        question: '¿Qué diferencia temporal caracteriza a la inducción enzimática CYP frente a la inhibición enzimática reversible?',
        options: [
          'La inducción dura solo unos minutos y la inhibición tarda meses.',
          'Ambas actúan instantáneamente al absorberse la primera dosis.',
          'La inhibición suele instaurarse rápidamente, mientras que la inducción tarda días o semanas por requerir síntesis proteica.',
          'Ninguna de las dos afecta el aclaramiento hepático (CL_h).',
        ],
        correct: 2,
        explanation:
          'La inhibición reversible bloquea directamente la enzima ya presente (inicio rápido). La inducción activa la transcripción nuclear (PXR/CAR) y exige síntesis de nueva enzima (inicio y reversión lentos).',
      },
      {
        id: 'qf503-u3-2',
        domain: 'Cálculo',
        question: 'Un fármaco modelo tiene AUC basal = 20 mg·h/L (CL = 5 L/h). Una interacción inhibidora reduce CL a 2 L/h manteniendo dosis y F constantes. ¿Cuál es el nuevo AUC y su factor de aumento?',
        options: ['10 mg·h/L (0,5×)', '25 mg·h/L (1,25×)', '40 mg·h/L (2,0×)', '50 mg·h/L (2,5×)'],
        correct: 3,
        explanation:
          'D = AUC · CL = 20 · 5 = 100 mg. Con CL = 2 L/h, AUC = 100 / 2 = 50 mg·h/L, equivalente a 50 / 20 = 2,5×.',
      },
      {
        id: 'qf503-u3-3',
        domain: 'Interpretación',
        question: 'En un profármaco que requiere activación por CYP2D6, ¿qué riesgo clínico prevalece en un metabolizador lento (PM)?',
        options: [
          'Falla terapéutica por baja formación del metabolito activo.',
          'Toxicidad inmediata por exceso del metabolito activo.',
          'Aumento automático de la biodisponibilidad del metabolito activo.',
          'Eliminación total de la necesidad de metabolismo hepático.',
        ],
        correct: 0,
        explanation:
          'Al no bioactivarse eficientemente, un PM produce menos metabolito activo y enfrenta riesgo de respuesta terapéutica insuficiente.',
      },
      {
        id: 'qf503-u3-4',
        domain: 'Conocimiento',
        question: 'En Chile, ¿qué organismo coordina el Programa Nacional de Farmacovigilancia y cuál es su plataforma oficial de notificación?',
        options: [
          'La OMS directamente mediante un formulario impreso local.',
          'El Instituto de Salud Pública de Chile (ISP / ANAMED) mediante el Sistema de Vigilancia Integrada (SVI).',
          'Exclusivamente cada farmacia privada sin reporte centralizado.',
          'El Ministerio de Educación mediante registros académicos.',
        ],
        correct: 1,
        explanation:
          'En Chile, el ISP (a través de ANAMED y su Subdepartamento de Farmacovigilancia) coordina la vigilancia nacional y recibe reportes mediante el SVI.',
      },
      {
        id: 'qf503-u3-5',
        domain: 'Caso aplicado',
        question: 'Una reacción alérgica grave imprevista que ocurre tras la primera exposición a dosis habitual corresponde, según Rawlins y Thompson, a:',
        options: [
          'RAM tipo A (aumentada).',
          'RAM tipo E (por retirada).',
          'RAM tipo B (bizarra o idiosincrática).',
          'RAM tipo C (uso crónico acumulado).',
        ],
        correct: 2,
        explanation:
          'Las RAM tipo B son impredecibles a partir del mecanismo farmacológico principal, suelen tener base inmune o genética y no dependen de forma lineal de la dosis.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 4 — Semanas 13–16: Uso racional e integración
  // =========================================================================
  {
    unitNumber: 4,
    weeks: 'Semanas 13–16',
    title: 'Uso racional e integración',
    summary:
      'Selección racional basada en evidencia, eficacia/seguridad/costo-efectividad, adherencia, poblaciones especiales, integración PK-PD con agonismo/antagonismo y comunicación ética de riesgos.',
    chapters: [
      {
        title: 'Cap. 7: Principios de selección racional de medicamentos, evidencia, eficacia, seguridad, adherencia y poblaciones especiales',
        lesson: {
          goal: 'Aplicar los criterios de la OMS para el uso racional de medicamentos (eficacia, seguridad, conveniencia y costo), distinguir evidencia de alta calidad frente a sesgos y reconocer los principales cambios fisiológicos en poblaciones especiales.',
          opening:
            'Disponer de un arsenal farmacológico creciente no garantiza mejores resultados sanitarios. La OMS estima que más de la mitad de los medicamentos en el mundo se prescriben, dispensan o venden de forma inadecuada. Seleccionar racionalmente significa integrar farmacología, evidencia científica, adherencia y realidad socioeconómica.',
          sections: [
            [
              '7.1 Marco OMS de uso racional y criterios de selección (modelo de 4 pilares)',
              'La OMS define el uso racional de medicamentos cuando las personas reciben la terapia apropiada a sus necesidades clínicas, en dosis ajustadas a sus requerimientos individuales, por un período adecuado y al menor costo posible para ellas y la comunidad. El proceso clásico de selección evalúa secuencialmente cuatro criterios jerárquicos: (1) eficacia demostrada con desenlaces clínicos relevantes, (2) seguridad y perfil de RAM, (3) conveniencia (vía, frecuencia, contraindicaciones, adherencia) y (4) costo comparativo/sostenibilidad.',
              'La Guía de Medicamentos Esenciales de la OMS y los arsenales terapéuticos nacionales operacionalizan este enfoque priorizando alternativas con mejor balance beneficio-riesgo y costo-efectividad.',
            ],
            [
              '7.2 Lectura crítica de evidencia: eficacia ideal vs. efectividad real',
              'Los ensayos clínicos aleatorizados controlados (ECAC) reducen sesgos de selección y confusión, pero miden eficacia en condiciones controladas. La efectividad evalúa el desempeño en práctica real, donde coexisten comorbilidades, polifarmacia y adherencia imperfecta. También debe distinguirse un desenlace subrogado (biomarcador de laboratorio) de un desenlace clínico duro (mortalidad, hospitalización o calidad de vida), así como el riesgo relativo frente al riesgo absoluto (y el número necesario a tratar, NNT = 1 / RRA).',
            ],
            [
              '7.3 Adherencia terapéutica y barreras prácticas',
              'La adherencia abarca tanto el cumplimiento de la posología (toma correcta y oportuna) como la persistencia en el tiempo. No es un defecto exclusivamente del paciente: intervienen factores del régimen (complejidad, número de dosis diarias, RAM), del sistema sanitario (acceso, costos, continuidad de recetas), socioeconómicos y comunicacionales. Simplificar esquemas, verificar la comprensión con la técnica de devolución (teach-back) y educar sobre expectativas realistas mejoran la adherencia.',
            ],
            [
              '7.4 Poblaciones especiales: pediatría, personas mayores, embarazo/lactancia y falla orgánica',
              'En neonatos y pediatría maduran progresivamente el agua corporal total (mayor V_d para hidrófilos), la filtración glomerular y ciertas isoenzimas CYP/UGT; nunca deben tratarse como "adultos pequeños". En personas mayores suelen coexistir menor masa magra, mayor proporción de tejido adiposo (↑ V_d de lipofílicos), menor aclaramiento renal fisiológico y mayor sensibilidad farmacodinámica (p. ej., SNC), además de polifarmacia.',
              'En embarazo se modifica el gasto cardíaco, el volumen plasmático y el aclaramiento renal, y debe evaluarse el riesgo de teratogénesis o paso placentario (según trimestre y evidencia). En insuficiencia renal o hepática cambia CL y/o f_u, exigiendo cautela extrema y referencia a guías especializadas actualizadas (nunca reglas simplistas sin evaluación integral).',
            ],
          ],
          table: {
            caption: 'Cambios fisiológicos orientativos en poblaciones especiales e impacto farmacológico',
            rows: [
              ['Población', 'Cambios fisiológicos relevantes', 'Consecuencia farmacológica educativa'],
              ['Neonatos / lactantes', 'Mayor agua corporal total; menor filtración y maduración CYP/UGT variable.', 'V_d elevado en hidrófilos; t½ prolongada de fármacos dependientes de vías inmaduras.'],
              ['Personas mayores', '↓ función renal estimada, ↓ albúmina (variable), ↑ grasa corporal y polifarmacia.', 'Mayor sensibilidad PD, ↑ riesgo de interacciones y acumulación renal/lipofílica.'],
              ['Embarazo', '↑ volumen plasmático, ↑ filtración glomerular, cambios CYP y barrera placentaria.', 'Puede requerirse vigilancia de exposición materna y evaluación rigurosa de riesgo fetal.'],
              ['Insuficiencia renal', '↓ filtración glomerular y secreción tubular; posible acumulación de metabolitos activos.', '↓ CL_renal → ↑ AUC y ↑ t½ en fármacos eliminados por vía renal.'],
              ['Insuficiencia hepática', '↓ masa hepatocitaria, ↓ síntesis de albúmina y derivaciones portosistémicas.', '↓ extracción hepática, posible ↑ F oral y ↑ f_u.'],
            ],
          },
          examples: [
            [
              'Cálculo del NNT (Número Necesario a Tratar) para evaluar relevancia clínica',
              [
                'Un ensayo ficticio compara un fármaco nuevo frente a placebo durante 2 años: incidencia de evento en placebo = 10 % (0,10) y en tratado = 8 % (0,08).',
                'Reducción relativa del riesgo (RRR) = (0,10 − 0,08) / 0,10 = 20 % (cifra llamativa en publicidad).',
                'Reducción absoluta del riesgo (RRA) = 0,10 − 0,08 = 0,02 (2 puntos porcentuales).',
                'NNT = 1 / 0,02 = 50: se necesita tratar a 50 personas ficticias durante 2 años para prevenir 1 evento adicional. Siempre debe contrastarse con el NNH (daño) y el costo.',
              ],
            ],
            [
              'Comparación de criterios OMS entre dos alternativas terapéuticas ficticias',
              [
                'Alternativa A: igual eficacia clínica dura, 1 toma diaria, perfil de RAM conocido y menor costo mensual.',
                'Alternativa B: igual eficacia clínica dura, 3 tomas diarias, menos años de vigilancia postcomercialización y 4× mayor costo.',
                'Evaluación secuencial: ante eficacia equivalente, A supera a B en seguridad conocida (menor incertidumbre postcomercialización), conveniencia (adherencia) y costo.',
                'Este análisis ejemplifica por qué "más nuevo" o "más caro" no equivale a "mejor".',
              ],
            ],
          ],
          applicationCase: {
            title: 'Caso educativo: evaluación de un régimen complejo en una persona mayor',
            context:
              'Un caso ficticio presenta a un adulto mayor de 78 años con 7 medicamentos diarios, función renal moderadamente disminuida y olvidos frecuentes de la dosis vespertina. Aparecen mareos leves y fatiga.',
            analysis:
              'Coexisten tres factores de riesgo clásicos: (1) polifarmacia con riesgo de interacciones PK y PD, (2) posible acumulación de fármacos de eliminación renal y (3) baja adherencia por complejidad del horario.',
            decision:
              'La conducta formativa consiste en revisar la pertinencia de cada medicamento frente a evidencia vigente (desprescripción evaluada por el equipo tratante), verificar duplicidades e interacciones, simplificar horarios cuando sea viable y comunicar señales de alerta en lenguaje claro.',
          },
          commonErrors: [
            [
              'Interpretar una reducción relativa del riesgo (RRR) de 50 % como si garantizara un gran beneficio absoluto sin conocer el riesgo basal.',
              'Cómo detectarlo: si el evento basal cae de 0,2 % a 0,1 %, la RRR es 50 % pero la RRA es solo 0,1 % (NNT = 1000).',
            ],
            [
              'Calcular dosis pediátricas aplicando únicamente una fracción proporcional del peso adulto.',
              'Cómo detectarlo: la maduración de órganos y el agua corporal total cambian de forma no lineal durante el desarrollo neonatal e infantil.',
            ],
            [
              'Equiparar un desenlace subrogado favorable (p. ej., cambio en un biomarcador) con beneficio clínico demostrado en mortalidad o calidad de vida.',
              'Cómo detectarlo: un marcador de laboratorio no siempre se traduce en eventos clínicos duros; algunos fármacos mejoran marcadores sin reducir mortalidad.',
            ],
          ],
          practice: [
            [
              'En un ensayo ficticio el riesgo baja de 25 % a 20 %. Calcula RRR, RRA y NNT.',
              'RRR = (25 − 20) / 25 = 20 %. RRA = 0,25 − 0,20 = 0,05 (5 %). NNT = 1 / 0,05 = 20.',
            ],
            [
              '¿Qué ventaja ofrece la estrategia teach-back al educar sobre el uso racional de un medicamento?',
              'Permite verificar que la persona comprendió correctamente cómo, cuándo y por qué usar la terapia (pidiendo que lo explique con sus propias palabras), reduciendo errores de administración.',
            ],
            [
              '¿Por qué las personas mayores suelen presentar mayor sensibilidad farmacodinámica a sedantes incluso a concentraciones plasmáticas comparables?',
              'Por cambios en densidad/sensibilidad de receptores del SNC, menor reserva homeostática (barorreceptores, equilibrio postural) y mayor vulnerabilidad a efectos adversos combinados.',
            ],
          ],
          unitSummary:
            'Se integraron los cuatro criterios OMS de selección racional, lectura crítica de evidencia (RRR vs. RRA/NNT, desenlaces duros vs. subrogados), determinantes de adherencia y particularidades PK/PD en poblaciones especiales.',
          takeaway:
            'La selección racional equilibra eficacia clínica real, seguridad documentada, conveniencia y costo, colocando la comprensión del paciente en el centro.',
          feedback:
            'Contrasta siempre cifras relativas (RRR) con absolutas (RRA/NNT) antes de sacar conclusiones sobre la magnitud de un beneficio terapéutico.',
          sources: [SRC_WHO_RUM, SRC_ISP, SRC_OPENSTAX],
        },
      },
      {
        title: 'Cap. 8: Integración PK-PD mediante casos educativos, modelos de antagonismo y comunicación de riesgos',
        lesson: {
          pharmacologyVisual: 'agonism_antagonism_compare',
          goal: 'Integrar farmacocinética (exposición plasmática) y farmacodinámica (agonismo/antagonismo, EC₅₀ y E_max) en modelos educativos completos; resolver escenarios ficticios con evidencia explícita; y comunicar beneficios, riesgos e incertidumbres con rigor ético.',
          opening:
            'Ningún fármaco actúa en un vacío matemático: la curva concentración-tiempo (PK) alimenta continuamente a la curva concentración-efecto (PD). Este capítulo integrador une todo el semestre usando el comparador de agonismo y antagonismo para interpretar mecanismos, límites de evidencia y comunicación responsable de riesgos.',
          sections: [
            [
              '8.1 Acoplamiento PK-PD directo e indirecto',
              'En un modelo PK-PD directo, la concentración plasmática libre C(t) determina de forma instantánea el efecto E(t) al sustituirse en la ecuación de Hill: E(t) = [E_max · C(t)^n] / [EC₅₀^n + C(t)^n]. Una consecuencia crítica es que, cuando C(t) ≫ EC₅₀ (zona de meseta), la caída plasmática inicial reduce poco el efecto hasta acercarse nuevamente a EC₅₀; así, la duración del efecto puede superar varias vidas medias.',
              'En cambio, muchos fármacos exhiben histéresis (retraso entre pico plasmático y pico de efecto) debido a distribución lenta hacia el sitio efector (biofase) o a mecanismos indirectos (inhibición de síntesis o degradación de mediadores fisiológicos, p. ej., cascada de coagulación o transcripción génica).',
            ],
            [
              '8.2 Comparación cuantitativa de antagonistas y agonistas parciales',
              'En un antagonista competitivo reversible (modelo de Schild), el inhibidor compite por el mismo sitio que el agonista, incrementando la concentración aparente necesaria: EC₅₀,ap = EC₅₀ · (1 + [I]/K_i), mientras E_max permanece constante. La razón de dosis (DR = EC₅₀,ap / EC₅₀) crece linealmente con [I]/K_i.',
              'En un antagonista no competitivo o irreversible, el inhibidor impide la activación o reduce el número de receptores funcionales: E_max,ap = E_max / (1 + [I]/K_i), manteniendo constante EC₅₀. Finalmente, un agonista parcial mezclado con un agonista total exhibe un efecto intermedio determinado por E = (E_max·[A]/K_A + E_p·[P]/K_P) / (1 + [A]/K_A + [P]/K_P), comportándose como activador a bajas dosis del agonista total y como antagonista funcional a altas concentraciones.',
            ],
            [
              '8.3 Límites entre modelos educativos y decisiones clínicas reales',
              'Los simuladores y ejemplos de esta asignatura operan bajo supuestos idealizados (un compartimento, equilibrio instantáneo, ausencia de comorbilidades, adherencia perfecta y parámetros fijos). En la práctica clínica real existen variabilidad genética, interacciones múltiples, tolerancia, cambios orgánicos dinámicos y preferencias del paciente. Por ello, los modelos académicos sirven para comprender principios mecanísticos y formular preguntas pertinentes, nunca para prescribir o ajustar dosis individuales.',
            ],
            [
              '8.4 Comunicación ética y transparente de riesgos y beneficios',
              'Comunicar farmacología de manera responsable exige traducir números complejos a información comprensible y equilibrada: expresar frecuencias naturales ("2 de cada 100" en vez de solo porcentajes relativos), distinguir señales tempranas o incertidumbre frente a evidencia consolidada, explicar qué hacer ante posibles RAM y evitar promesas absolutas de "eficacia garantizada" o "sin efectos adversos".',
            ],
          ],
          table: {
            caption: 'Matriz de integración PK-PD para interpretar cambios observados en casos educativos',
            rows: [
              ['Escenario observado', 'Hipótesis PK vs. PD prioritaria', 'Verificación conceptual requerida'],
              ['Menor efecto con AUC normal', 'PD (tolerancia, antagonismo o receptor mutado) o biofase alterada.', 'Revisar coadministración de antagonistas, progresión clínica o curva E_max.'],
              ['Menor efecto con AUC baja', 'PK (baja F, inducción CYP, mala adherencia).', 'Verificar horarios, alimentos, inductores CYP/fitoterapéuticos y adherencia.'],
              ['Mayor toxicidad con AUC alta', 'PK (inhibición CYP, falla renal, PM genético, saturación).', 'Evaluar CL, creatinina, interacciones inhibidoras y margen terapéutico.'],
              ['Mayor toxicidad con AUC normal', 'PD (sinergia con otro depresor/fármaco, mayor sensibilidad en mayor).', 'Revisar polifarmacia de efecto aditivo o sinérgico y estado basal.'],
              ['Efecto máximo retrasado respecto a C_max', 'Histéresis PK-PD (equilibrio lento en biofase o efecto indirecto).', 'Considerar vida media del mediador fisiológico y distribución tisular.'],
            ],
          },
          examples: [
            [
              'Cálculo comparativo de antagonismo competitivo vs. no competitivo ([I]/K_i = 3)',
              [
                'Agonista base: E_max = 100 %, EC₅₀ = 10 nM (n = 1). Razón [I]/K_i = 3.',
                'Antagonista competitivo reversible: EC₅₀,ap = 10 · (1 + 3) = 40 nM; E_max,ap = 100 %. En [A] = 40 nM, efecto = 50 %.',
                'Antagonista no competitivo: E_max,ap = 100 / (1 + 3) = 25 %; EC₅₀,ap = 10 nM. En [A] = 10 nM, efecto = 12,5 % (y nunca superará 25 %).',
                'Conclusión: la diferencia práctica clave radica en si elevar la concentración de agonista permite o no superar el bloqueo.',
              ],
            ],
            [
              'Duración de efecto PK-PD directo al caer por debajo de la meseta',
              [
                'Supongamos un fármaco ficticio con C₀ = 80 nM, t½ = 4 h, EC₅₀ = 10 nM y E_max = 100 % (n = 1).',
                'En t = 0 h (C = 80 nM): E = 80 / 90 = 88,9 %.',
                'En t = 4 h (1t½, C = 40 nM): E = 40 / 50 = 80,0 % (la concentración cayó 50 %, pero el efecto solo bajó 8,9 puntos).',
                'En t = 12 h (3t½, C = 10 nM): E = 10 / 20 = 50,0 %. Esto ilustra por qué en la zona alta de la curva sigmoidea la caída del efecto es mucho más lenta que la caída plasmática.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Caso educativo integrador: diseño conceptual de análisis de un nuevo fármaco ficticio',
            context:
              'Un equipo de estudiantes analiza el perfil ficticio de un antagonista competitivo reversible "R" con t½ = 6 h frente a un análogo irreversible "S" con t½ plasmática corta de 2 h que inactiva covalentemente su receptor (requiriendo 48 h para sintetizar nuevos receptores).',
            analysis:
              'En el fármaco R, la duración de acción sigue aproximadamente la caída plasmática (PK-PD directo reversible). En el fármaco S, aunque el fármaco desaparezca de la sangre en ~10 h (5·t½), la recuperación del efecto biológico depende de la tasa de resíntesis proteica del receptor (disociación PK-PD).',
            decision:
              'Al comunicar este hallazgo debe evitarse asumir que "vida media corta = efecto corto". La duración real integra PK, tipo de unión receptorial (reversible vs. covalente) y fisiología tisular.',
          },
          commonErrors: [
            [
              'Suponer que un fármaco irreversible pierde su efecto tras 5 vidas medias plasmáticas.',
              'Cómo detectarlo: si la unión es covalente (o la modulación es génica), el efecto persiste hasta la regeneración biológica de la diana proteica.',
            ],
            [
              'Confundir un antagonista competitivo con un agonista parcial al observar solo la curva del agonista en presencia de dosis crecientes.',
              'Cómo detectarlo: un agonista parcial por sí solo sí produce una respuesta positiva (> 0 % hasta su E_max submáximo), mientras que un antagonista puro no produce señal por sí solo.',
            ],
            [
              'Comunicar frecuencias relativas sin denominador ni incertidumbre en la orientación al usuario.',
              'Cómo detectarlo: una comunicación ética explicita riesgo absoluto/frecuencias naturales, alternativas, signos de alarma y límites de la evidencia.',
            ],
          ],
          practice: [
            [
              'Con EC₅₀ base = 10 nM y E_max = 100 %, si un antagonista competitivo está en [I]/K_i = 4, ¿qué concentración de agonista produce el 50 % del efecto máximo?',
              'EC₅₀,ap = 10 · (1 + 4) = 50 nM. Como E_max se mantiene en 100 %, se necesitan 50 nM para alcanzar 50 % de efecto.',
            ],
            [
              'En el mismo escenario pero con un antagonista no competitivo ([I]/K_i = 4), ¿cuál es el máximo efecto alcanzable teóricamente?',
              'E_max,ap = 100 / (1 + 4) = 20 %. Aun elevando la concentración de agonista a niveles muy altos, el efecto no supera 20 %.',
            ],
            [
              '¿Qué distingue un efecto de meseta PK-PD de la cinética de orden cero?',
              'La cinética de orden cero es un fenómeno farmacocinético (saturación de eliminación). La meseta PK-PD es farmacodinámica (saturación de receptores/respuesta), donde el fármaco puede seguir eliminándose por primer orden.',
            ],
          ],
          unitSummary:
            'Se integró exposición plasmática (PK) con respuesta receptorial (PD), se comparó cuantitativamente antagonismo competitivo, no competitivo y agonismo parcial, y se establecieron principios éticos de comunicación de riesgos y límites de los modelos educativos.',
          takeaway:
            'Los modelos PK-PD iluminan el mecanismo —por qué un efecto dura más que t½ o por qué un bloqueo es superable o no—, pero las decisiones clínicas exigen evidencia y contexto individual.',
          feedback:
            'En el simulador, cambia [modulador]/K_i de 0 a 10 y observa la diferencia geométrica entre desplazamiento paralelo (competitivo) y abatimiento de techo (no competitivo).',
          sources: [SRC_OPENSTAX, SRC_NCBI_PK, SRC_WHO_RUM, SRC_ISP],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf503-u4-1',
        domain: 'Conocimiento',
        question: 'Según la OMS, ¿cuál es el orden conceptual de los cuatro criterios clásicos para seleccionar racionalmente un medicamento?',
        options: [
          'Publicidad, novedad tecnológica, precio y forma farmacéutica.',
          'Únicamente precio más bajo sin considerar evidencia clínica.',
          'Aprobación informal, disponibilidad comercial y preferencia de marca.',
          'Eficacia demostrada, seguridad, conveniencia/adherencia y costo comparativo.',
        ],
        correct: 3,
        explanation:
          'La selección racional OMS prioriza eficacia en desenlaces relevantes, perfil de seguridad, conveniencia (que favorece adherencia) y costo-efectividad.',
      },
      {
        id: 'qf503-u4-2',
        domain: 'Cálculo',
        question: 'En un ensayo ficticio el evento disminuye de 20 % (control) a 15 % (tratamiento). ¿Cuál es el NNT?',
        options: ['20', '5', '15', '25'],
        correct: 0,
        explanation:
          'RRA = 0,20 − 0,15 = 0,05. Por tanto, NNT = 1 / 0,05 = 20 personas tratadas para evitar 1 evento adicional.',
      },
      {
        id: 'qf503-u4-3',
        domain: 'Cálculo',
        question: 'Un agonista base tiene EC₅₀ = 10 nM y E_max = 100 %. En presencia de un antagonista competitivo reversible con [I]/K_i = 3, ¿cuáles son EC₅₀,ap y E_max,ap?',
        options: [
          'EC₅₀,ap = 10 nM y E_max,ap = 25 %.',
          'EC₅₀,ap = 40 nM y E_max,ap = 100 %.',
          'EC₅₀,ap = 30 nM y E_max,ap = 75 %.',
          'EC₅₀,ap = 10 nM y E_max,ap = 100 %.',
        ],
        correct: 1,
        explanation:
          'En antagonismo competitivo reversible, EC₅₀,ap = EC₅₀ · (1 + [I]/K_i) = 10 · 4 = 40 nM y E_max permanece intacto (100 %).',
      },
      {
        id: 'qf503-u4-4',
        domain: 'Interpretación',
        question: 'Un fármaco ficticio tiene t½ plasmática corta (2 h), pero inhibe covalentemente su diana enzimática cuya resíntesis tarda 48 h. ¿Qué explica su duración prolongada?',
        options: [
          'Imposibilidad física de filtración glomerular.',
          'Error en la escala del eje de concentraciones.',
          'Disociación PK-PD por unión irreversible: el efecto persiste hasta la síntesis de nueva proteína diana.',
          'Presencia de una curva concentración-respuesta de Hill igual a cero.',
        ],
        correct: 2,
        explanation:
          'Cuando el ligando inactiva covalentemente el receptor o enzima, la duración del efecto la gobierna el recambio biológico de la diana, no la eliminación plasmática del fármaco libre.',
      },
      {
        id: 'qf503-u4-5',
        domain: 'Caso aplicado',
        question: '¿Qué práctica mejora la comunicación ética de riesgos y beneficios en farmacia?',
        options: [
          'Usar únicamente porcentajes relativos elevados sin mencionar el riesgo basal ni eventos adversos.',
          'Garantizar oralmente que un medicamento aprobado no produce efectos secundarios.',
          'Sustituir las guías oficiales por resultados de simulaciones educativas.',
          'Explicar frecuencias absolutas/naturales, incertidumbre, signos de alarma y confirmar comprensión con el paciente.',
        ],
        correct: 3,
        explanation:
          'La comunicación transparente utiliza riesgos absolutos comprensibles, explicita incertidumbres y señales de alarma y verifica la comprensión mediante estrategias como teach-back.',
      },
    ],
  },
];

export const QF503_ALL_LESSONS: Lesson[] = QF503_UNITS.flatMap(u => u.chapters.map(c => c.lesson));

export const QF503_FINAL_EXAM: EvalQuestion[] = [
  {
    id: 'qf503-final-1',
    domain: 'Cálculo',
    question: 'Tras 250 mg IV se obtiene AUC₀₋∞ = 100 mg·h/L, y tras 500 mg VO (cinética lineal) se obtiene AUC₀₋∞ = 120 mg·h/L. ¿Cuál es F?',
    options: ['60 %', '120 %', '40 %', '83 %'],
    correct: 0,
    explanation:
      'F = (AUC_EV · D_IV) / (AUC_IV · D_EV) = (120 · 250) / (100 · 500) = 30 000 / 50 000 = 0,60 (60 %).',
  },
  {
    id: 'qf503-final-2',
    domain: 'Interpretación',
    question: '¿Qué parámetro farmacocinético es un parámetro PRIMARIO independiente en el modelo monocompartimental?',
    options: ['Vida media (t½).', 'Aclaramiento total (CL).', 'Constante k_e.', 'Tiempo máximo (t_max).'],
    correct: 1,
    explanation:
      'V_d y CL son parámetros fisiológicos primarios; k_e = CL/V_d y t½ = 0,693·V_d/CL derivan secundariamente de ellos.',
  },
  {
    id: 'qf503-final-3',
    domain: 'Cálculo',
    question: 'Un fármaco ficticio tiene V_d = 40 L y CL = 4 L/h. Si se administra un bolo IV de 200 mg, ¿cuál es AUC₀₋∞?',
    options: ['5 mg·h/L', '20 mg·h/L', '50 mg·h/L', '80 mg·h/L'],
    correct: 2,
    explanation: 'En un modelo IV lineal, AUC₀₋∞ = D / CL = 200 / 4 = 50 mg·h/L.',
  },
  {
    id: 'qf503-final-4',
    domain: 'Conocimiento',
    question: '¿Por qué un fármaco muy unido a albúmina puede mostrar V_d aparente cercano a 10 L mientras otro muy lipofílico alcanza > 300 L?',
    options: [
      'Porque el fármaco lipofílico destruye físicamente los glóbulos rojos.',
      'Porque el V_d equivale exactamente al volumen urinario diario.',
      'Porque los fármacos hidrófilos no existen en el plasma.',
      'Porque V_d es una constante aparente A/C: la fuerte retención tisular extravascular reduce C en plasma y eleva V_d.',
    ],
    correct: 3,
    explanation:
      'V_d refleja la distribución relativa plasma vs. tejidos; cuanto más fármaco secuestran los tejidos, menor es C y mayor resulta V_d = A/C.',
  },
  {
    id: 'qf503-final-5',
    domain: 'Cálculo',
    question: 'Si un fármaco de cinética lineal se administra cada τ = t½ (bolos IV repetidos), ¿qué porcentaje aproximado del estado estacionario se alcanza tras 3 dosis?',
    options: ['87,5 %', '50,0 %', '99,9 %', '25,0 %'],
    correct: 0,
    explanation:
      'Tras 3 intervalos iguales a t½: 1 − (0,5)³ = 1 − 0,125 = 0,875 (87,5 % del estado estacionario).',
  },
  {
    id: 'qf503-final-6',
    domain: 'Interpretación',
    question: 'En farmacodinámica, ¿cómo se identifica un antagonista no competitivo en una curva log-concentración frente a respuesta?',
    options: [
      'Desplaza la curva a la derecha manteniendo E_max igual al 100 %.',
      'Reduce el efecto máximo alcanzable (E_max,ap) sin desplazar EC₅₀.',
      'Aumenta simultáneamente potencia y eficacia máxima.',
      'Invierte siempre el signo de la respuesta a valores negativos.',
    ],
    correct: 1,
    explanation:
      'El antagonismo no competitivo/irreversible reduce el techo funcional (E_max,ap = E_max/(1+[I]/K_i)), de modo que elevar el agonista no restaura el máximo original.',
  },
  {
    id: 'qf503-final-7',
    domain: 'Cálculo',
    question: 'Un ligando presenta EC₅₀ = 10 nM (10⁻⁸ M). ¿Cuál es su valor de pEC₅₀?',
    options: ['6,0', '7,0', '8,0', '9,0'],
    correct: 2,
    explanation: 'pEC₅₀ = −log₁₀(EC₅₀ en M) = −log₁₀(10⁻⁸) = 8,0.',
  },
  {
    id: 'qf503-final-8',
    domain: 'Caso aplicado',
    question: 'Una persona inicia un inductor potente de CYP3A4 mientras recibe un fármaco activo metabolizado por dicha vía. ¿Qué cambio y curso temporal son más plausibles?',
    options: [
      'Aumento inmediato de AUC a las 2 horas.',
      'Ausencia de cambios en el aclaramiento hepático.',
      'Destrucción permanente de los receptores diana.',
      'Disminución gradual de AUC y t½ a lo largo de varios días, con riesgo de falla terapéutica.',
    ],
    correct: 3,
    explanation:
      'La inducción enzimática incrementa la transcripción y síntesis de CYP durante días/semanas, elevando CL_h y reduciendo la exposición plasmática.',
  },
  {
    id: 'qf503-final-9',
    domain: 'Conocimiento',
    question: '¿Qué describe una RAM tipo F según la clasificación extendida de farmacovigilancia?',
    options: [
      'Falla inesperada de eficacia terapéutica.',
      'Reacción alérgica anafiláctica inmediata.',
      'Síndrome de abstinencia tras retiro brusco.',
      'Daño fetal diferido años después del nacimiento.',
    ],
    correct: 0,
    explanation:
      'Tipo F corresponde a fallo terapéutico inesperado (p. ej., interacciones inductoras, problemas de calidad o bioequivalencia).',
  },
  {
    id: 'qf503-final-10',
    domain: 'Conocimiento',
    question: '¿Cuál es el papel del Sistema de Vigilancia Integrada (SVI) del ISP en Chile?',
    options: [
      'Fijar precios minoristas de medicamentos en farmacias.',
      'Centralizar notificaciones de sospechas de RAM, falta de eficacia y otros problemas de seguridad para análisis regulatorio.',
      'Reemplazar por completo los ensayos clínicos de fase III.',
      'Emitir recetas médicas automatizadas sin evaluación profesional.',
    ],
    correct: 1,
    explanation:
      'El SVI es la plataforma oficial del ISP (ANAMED) para recopilar y gestionar reportes de farmacovigilancia de profesionales, establecimientos, titulares y ciudadanos.',
  },
  {
    id: 'qf503-final-11',
    domain: 'Cálculo',
    question: 'En un fármaco ficticio con riesgo basal de evento de 12 % y riesgo tratado de 8 %, ¿cuál es el NNT?',
    options: ['4', '12', '25', '50'],
    correct: 2,
    explanation: 'RRA = 0,12 − 0,08 = 0,04; NNT = 1 / 0,04 = 25.',
  },
  {
    id: 'qf503-final-12',
    domain: 'Caso aplicado',
    question: 'Un simulador PK muestra que C_ss,avg sube 2,5× por una inhibición CYP simulada. ¿Cuál es la interpretación correcta de este resultado?',
    options: [
      'Autoriza a dividir automáticamente por 2,5 la dosis de cualquier paciente real.',
      'Demuestra que la inhibición enzimática nunca causa toxicidad.',
      'Prueba que la vida media del fármaco disminuyó 2,5 veces.',
      'Ilustra teóricamente un aumento sustancial de exposición que, en la práctica real, exige evaluación clínica, monitoreo y revisión de guías oficiales.',
    ],
    correct: 3,
    explanation:
      'Los simuladores educativos ilustran tendencias bajo supuestos simplificados; cualquier decisión terapéutica real depende del paciente, guías oficiales y criterio profesional.',
  },
];
