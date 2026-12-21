import type { UniversityUnit } from './quimicaFarmaciaTrack';
import type { Lesson } from './lessons';
import type { EvalQuestion } from './unitSemesterAssessments';
import type { FarmacoquimicaVisualKey } from './farmacoquimicaVisuals';
import { QF601_DEEPENING } from './qf601Profundizacion';
import { QF601_READINGS } from './qf601Lecturas';

// Material docente original. Los datos de ejemplos y casos son ficticios.
const chapters = [
  {
    "title": "Relación estructura-actividad y farmacóforo",
    "goal": "Distinguir los rasgos estructurales de un ligando de las hipótesis sobre su reconocimiento molecular.",
    "opening": "La farmacoquímica examina cómo la estructura de una molécula se relaciona con sus propiedades y actividad. Una relación observada en una serie orienta hipótesis que necesitan contrastación experimental.",
    "sections": [
      [
        "Estructura y actividad",
        "Una serie de análogos comparte un núcleo y varía en uno o varios sustituyentes. Comparar compuestos medidos en el mismo ensayo ayuda a identificar tendencias. Un cambio puede modificar simultáneamente la forma, la solubilidad y la unión a proteínas, por lo que la actividad observada integra varios efectos.",
        "La actividad depende del sistema de medición. Una concentración inhibitoria obtenida en células incorpora barreras de acceso y respuestas celulares que un ensayo bioquímico aislado no reproduce. Registrar la diana, el protocolo y las unidades es esencial para comparar resultados."
      ],
      [
        "Farmacóforo y reconocimiento",
        "Un farmacóforo representa rasgos espaciales relevantes para una interacción, como donadores y aceptores de enlaces de hidrógeno, centros ionizables y regiones hidrofóbicas. Distintas estructuras pueden compartir esa disposición sin poseer idéntico comportamiento farmacológico.",
        "Una hipótesis farmacofórica necesita considerar conformaciones accesibles y estados de protonación. Un dibujo bidimensional no informa por sí solo si los rasgos pueden adoptar la geometría requerida en la diana."
      ],
      [
        "Diseño y evidencia",
        "En un análisis retrospectivo conviene ordenar los datos por serie química, ensayo y precisión. Una diferencia pequeña puede quedar dentro de la variabilidad experimental. Un compuesto de referencia repetido permite detectar cambios entre ensayos.",
        "La selección de un candidato depende de varias propiedades. Una mayor potencia aislada puede acompañarse de menor solubilidad o peor selectividad. La decisión educativa consiste en expresar el compromiso y proponer qué evidencia falta."
      ]
    ],
    "table": [
      [
        "Concepto",
        "Qué describe",
        "Límite"
      ],
      [
        "SAR",
        "Tendencia entre estructura y actividad",
        "Depende del ensayo"
      ],
      [
        "Farmacóforo",
        "Disposición de rasgos de reconocimiento",
        "No prueba eficacia clínica"
      ],
      [
        "Análogo",
        "Molécula relacionada estructuralmente",
        "Puede cambiar varias propiedades"
      ]
    ],
    "examples": [
      [
        "Comparación de potencia",
        [
          "Dos análogos ficticios presentan IC₅₀ de 40 y 10 nM en el mismo ensayo.",
          "La razón 40/10 = 4 indica una concentración inhibitoria cuatro veces menor para el segundo.",
          "La comparación requiere condiciones equivalentes y no establece eficacia clínica."
        ]
      ],
      [
        "Identificación de rasgos",
        [
          "Un modelo contiene un aceptor y una región aromática separados por una cadena flexible.",
          "Se registran ambos rasgos y las conformaciones plausibles.",
          "La coincidencia con un farmacóforo es una hipótesis que debe contrastarse con datos."
        ]
      ]
    ],
    "case": [
      "Serie con resultados discordantes",
      "Dos laboratorios informan actividad diferente para el mismo análogo ficticio.",
      "Se revisan concentración, método, unidades y controles antes de atribuir el cambio a la estructura.",
      "Documentar la discrepancia y comparar ensayos equivalentes."
    ],
    "errors": [
      [
        "Confundir potencia con eficacia",
        "Revisar si se informa concentración o respuesta máxima."
      ],
      [
        "Comparar ensayos incompatibles",
        "Comprobar diana, condiciones y unidad de medida."
      ],
      [
        "Tratar el farmacóforo como estructura única",
        "Reconocer que distintas moléculas pueden compartir rasgos espaciales."
      ]
    ],
    "practice": [
      [
        "¿Qué información acompaña una IC₅₀?",
        "La diana, el ensayo, las condiciones y la unidad permiten interpretarla."
      ],
      [
        "Una IC₅₀ pasa de 80 a 20 nM. ¿Cuál es la razón?",
        "80/20 = 4; la segunda es cuatro veces menor en concentración."
      ],
      [
        "¿Una coincidencia farmacofórica demuestra eficacia clínica?",
        "No. Es una hipótesis de reconocimiento que requiere evidencia adicional."
      ]
    ],
    "summary": "La SAR relaciona cambios químicos con resultados medidos bajo condiciones definidas. Un farmacóforo organiza rasgos espaciales y permite formular hipótesis contrastables."
  },
  {
    "title": "Ionización, lipofilia y solubilidad",
    "goal": "Calcular fracciones de ionización de ácidos y bases débiles y distinguir logP de logD.",
    "opening": "La ionización cambia con el pH y modifica la distribución aparente de una sustancia entre fases. Los modelos simples ayudan a razonar sobre solubilidad y transporte con supuestos explícitos.",
    "sections": [
      [
        "Equilibrio ácido-base",
        "Para un ácido monoprótico HA, pH = pKa + log₁₀([A⁻]/[HA]) en la aproximación de actividades ideales. La fracción ionizada es 1/(1 + 10^(pKa−pH)). Para una base B cuyo ácido conjugado es BH⁺, la fracción protonada es 1/(1 + 10^(pH−pKa)).",
        "El pKa corresponde a un equilibrio concreto y depende de las condiciones del medio. En moléculas con varios centros ionizables se requieren varios equilibrios. El pH de un tejido y su microambiente pueden diferir del valor usado en una simulación."
      ],
      [
        "Partición y distribución",
        "En un sistema agua/octanol, logP describe el logaritmo decimal de la razón de concentraciones de la forma neutra en ambas fases. logD considera las formas presentes a un pH especificado. Las dos magnitudes son adimensionales y su interpretación exige conocer las fases y condiciones.",
        "En un modelo de ácido monoprótico cuya forma ionizada permanece en agua, logD = logP − log₁₀(1 + 10^(pH−pKa)). La ecuación es una aproximación y puede fallar si hay partición de iones, pares iónicos o comportamiento no ideal."
      ],
      [
        "Solubilidad y permeabilidad",
        "La solubilidad aparente de un ácido monoprótico ideal puede aproximarse por S = S₀(1 + 10^(pH−pKa)) cuando la fase sólida neutra controla el equilibrio. La forma cristalina, las sales y la temperatura pueden modificar la medición.",
        "La permeabilidad depende también del tamaño, los enlaces de hidrógeno, transportadores y características de la barrera. Una lipofilia elevada puede limitar la solubilidad acuosa y aumentar la unión inespecífica."
      ]
    ],
    "table": [
      [
        "Magnitud",
        "Definición",
        "Condición"
      ],
      [
        "pKa",
        "Equilibrio ácido-base",
        "Especificar centro ionizable"
      ],
      [
        "logP",
        "Partición de forma neutra",
        "Indicar fases"
      ],
      [
        "logD",
        "Distribución de todas las formas",
        "Indicar pH"
      ]
    ],
    "examples": [
      [
        "Fracción ionizada",
        [
          "Ácido ficticio con pKa 4 y pH 5.",
          "[A⁻]/[HA] = 10¹ = 10.",
          "La fracción ionizada es 10/11 = 90,9 %."
        ]
      ],
      [
        "Distribución ideal",
        [
          "Ácido con logP 2 y pH = pKa.",
          "logD = 2 − log₁₀(2) = 1,699.",
          "El resultado supone que la forma ionizada queda en agua."
        ]
      ]
    ],
    "case": [
      "Cambio de pH en un ensayo",
      "Una muestra ficticia presenta distinta señal en dos medios de pH diferente.",
      "La ionización puede influir en la señal y en la solubilidad. Se revisan también concentración y estabilidad.",
      "Registrar pH y controles antes de comparar valores."
    ],
    "errors": [
      [
        "Invertir ácido y base",
        "Comprobar cuál especie lleva carga."
      ],
      [
        "Usar logP como logD",
        "Verificar si hay ionización y a qué pH."
      ],
      [
        "Inferir absorción desde logD",
        "Considerar solubilidad, transporte y barreras."
      ]
    ],
    "practice": [
      [
        "Una base tiene pKa 8 y pH 8. ¿Fracción protonada?",
        "1/(1+10⁰) = 0,5, es decir 50 %."
      ],
      [
        "Ácido con pH − pKa = −1. ¿Fracción ionizada?",
        "La razón ionizada/neutra es 0,1; la fracción es 0,1/1,1 = 9,09 %."
      ],
      [
        "Si logP = 3 y pH = pKa en el modelo ácido ideal, ¿logD?",
        "3 − log₁₀(2) ≈ 2,70."
      ]
    ],
    "summary": "El pH controla la distribución de especies ionizadas. logP caracteriza la forma neutra y logD depende del pH y del modelo de distribución."
  },
  {
    "title": "Interacciones moleculares y termodinámica",
    "goal": "Relacionar interacciones no covalentes y energía libre con constantes de disociación.",
    "opening": "La unión reversible de un ligando a una diana resulta de cambios en energía libre del sistema completo, incluido el disolvente. Los diagramas de contacto son representaciones simplificadas.",
    "sections": [
      [
        "Tipos de contacto",
        "Los puentes de hidrógeno requieren una geometría compatible entre donador y aceptor. Las interacciones electrostáticas dependen de cargas, distancia y medio. Las fuerzas de dispersión pueden contribuir cuando superficies moleculares se aproximan de manera favorable.",
        "Una interacción dibujada no garantiza una contribución energética neta favorable. Al unirse, tanto el ligando como la diana pueden perder contactos con agua y cambiar su conformación."
      ],
      [
        "Equilibrio de unión",
        "Para una unión reversible 1:1, Kd = [L][R]/[LR] bajo aproximación ideal. Si la concentración libre de ligando es conocida y no hay cooperatividad, la ocupación es θ = [L]/(Kd + [L]). El Kd se expresa en unidades de concentración.",
        "La energía libre estándar puede expresarse como ΔG° = RT ln(Kd/C°), con C° = 1 mol/L para una convención de concentración ideal. Un Kd menor corresponde a una energía de unión más favorable bajo condiciones comparables."
      ],
      [
        "Desolvatación y entropía",
        "La unión puede restringir movimientos del ligando y de la proteína, mientras que la liberación de agua ordenada puede contribuir favorablemente a la entropía. El balance depende del sistema y no se obtiene contando contactos.",
        "La selectividad requiere comparar dianas y concentraciones libres. La ocupación no es equivalente a respuesta biológica, porque la señal depende de la actividad intrínseca y de procesos posteriores."
      ]
    ],
    "table": [
      [
        "Interacción",
        "Factor importante",
        "Precaución"
      ],
      [
        "Puente de H",
        "Geometría y solvente",
        "No sumar energías aisladas"
      ],
      [
        "Electrostática",
        "Carga y medio",
        "Influye el apantallamiento"
      ],
      [
        "Dispersión",
        "Proximidad y superficie",
        "Depende del ajuste"
      ]
    ],
    "examples": [
      [
        "Ocupación de receptor",
        [
          "Kd = 20 nM y ligando libre = 60 nM.",
          "θ = 60/(20+60) = 0,75.",
          "El modelo predice 75 % de ocupación."
        ]
      ],
      [
        "Cambio de afinidad",
        [
          "Kd cambia de 100 a 10 nM a 298 K.",
          "ΔΔG° = RT ln(10/100) = 8,314 × 298 × ln(0,1) ≈ −5,71 kJ/mol.",
          "La diferencia supone equilibrio y condiciones comparables."
        ]
      ]
    ],
    "case": [
      "Contacto aparente en un esquema",
      "Un esquema muestra tres contactos para A y dos para B.",
      "No es posible ordenar afinidades solo por el número de contactos; se necesitan mediciones y considerar desolvatación.",
      "Solicitar Kd en condiciones comunes."
    ],
    "errors": [
      [
        "Sumar contactos como energías",
        "Revisar solvente y cambios conformacionales."
      ],
      [
        "Usar Kd sin unidades",
        "Convertir la concentración respecto al estado estándar."
      ],
      [
        "Equiparar ocupación y efecto",
        "Distinguir unión de señalización."
      ]
    ],
    "practice": [
      [
        "Kd = 10 nM y L libre = 10 nM. ¿Ocupación?",
        "10/(10+10) = 0,5."
      ],
      [
        "¿Qué indica un Kd menor en el mismo modelo?",
        "Mayor afinidad de equilibrio."
      ],
      [
        "¿Por qué importa la desolvatación?",
        "Romper contactos con el agua puede compensar interacciones nuevas."
      ]
    ],
    "summary": "La afinidad refleja un balance termodinámico. La ocupación depende de la concentración libre y del Kd bajo los supuestos del modelo."
  },
  {
    "title": "Estereoquímica, conformación y bioisostería",
    "goal": "Explicar cómo la geometría y las sustituciones bioisostéricas pueden modificar propiedades sin garantizar actividad.",
    "opening": "Las macromoléculas biológicas tienen geometrías tridimensionales definidas. Dos moléculas con igual fórmula pueden presentar patrones de reconocimiento diferentes.",
    "sections": [
      [
        "Configuración y conformación",
        "Los enantiómeros son imágenes especulares no superponibles. Los diastereómeros no son imágenes especulares entre sí. Las configuraciones R y S se asignan por reglas de prioridad y no indican por sí solas el signo de rotación óptica.",
        "Las conformaciones se interconvierten mediante rotaciones alrededor de enlaces cuando la barrera lo permite. La conformación de unión puede ser poco poblada en solución y tener un costo energético."
      ],
      [
        "Reconocimiento estereoselectivo",
        "Una diana quiral puede distinguir enantiómeros por la orientación de sus grupos. También pueden diferir transporte y metabolismo. La comparación exige muestras de identidad y pureza estereoquímica conocidas.",
        "Un ejemplo conceptual son dos ligandos espejo con el mismo conjunto de grupos. Un entorno asimétrico puede permitir contactos simultáneos para uno y restringirlos para otro. Esta representación no predice por sí sola la respuesta."
      ],
      [
        "Bioisosterismo",
        "Una sustitución bioisostérica busca conservar algunos rasgos relevantes mientras cambia propiedades como acidez, tamaño o estabilidad. La similitud es contextual y la sustitución puede modificar la distribución electrónica.",
        "En un análisis académico, se comparan propiedades medidas antes y después de la sustitución. La conclusión debe especificar qué se conservó, qué cambió y cuánta incertidumbre acompaña la observación."
      ]
    ],
    "table": [
      [
        "Término",
        "Relación",
        "Ejemplo conceptual"
      ],
      [
        "Enantiómero",
        "Espejo no superponible",
        "Par R/S de un centro"
      ],
      [
        "Diastereómero",
        "Estereoisómero no espejo",
        "Dos centros, uno cambia"
      ],
      [
        "Conformación",
        "Rotación accesible",
        "Conformaciones de una cadena"
      ]
    ],
    "examples": [
      [
        "Clasificar dos centros",
        [
          "A tiene configuración R,S y B tiene S,R.",
          "Si no existe simetría interna que los haga idénticos, son enantiómeros.",
          "Antes de concluir se revisa la simetría de la estructura."
        ]
      ],
      [
        "Exceso enantiomérico",
        [
          "Una mezcla ficticia contiene 70 % R y 30 % S.",
          "ee = |70−30| = 40 %.",
          "Se informa 40 % ee a favor de R."
        ]
      ]
    ],
    "case": [
      "Cambio de grupo funcional",
      "Dos análogos ficticios difieren en un grupo ácido y un sustituyente bioisostérico.",
      "Se comparan pKa y solubilidad medidos; una similitud geométrica no demuestra equivalencia biológica.",
      "Solicitar datos comparables de actividad y estabilidad."
    ],
    "errors": [
      [
        "Confundir R con dextrógiro",
        "La configuración y la rotación son propiedades distintas."
      ],
      [
        "Ignorar simetría",
        "Comprobar si existe una forma meso."
      ],
      [
        "Suponer equivalencia bioisostérica",
        "Revisar las propiedades medidas."
      ]
    ],
    "practice": [
      [
        "Una mezcla 50:50, ¿qué ee presenta?",
        "0 %, bajo la definición habitual."
      ],
      [
        "¿Dos estructuras espejo superponibles son enantiómeros?",
        "No. Representan la misma configuración."
      ],
      [
        "¿Qué cambia al rotar un enlace simple?",
        "La conformación, cuando la rotación es accesible."
      ]
    ],
    "summary": "La configuración, la conformación y la simetría condicionan el reconocimiento. Las sustituciones bioisostéricas se evalúan con datos."
  },
  {
    "title": "Lectura crítica de relaciones estructura-actividad",
    "goal": "Interpretar series SAR con controles y reconocer incertidumbre y actividad dependiente del ensayo.",
    "opening": "La comparación de pares moleculares relacionados permite formular hipótesis sobre el efecto de una modificación. Es necesario separar cambios estructurales, condiciones experimentales y variabilidad.",
    "sections": [
      [
        "Pares comparables",
        "Un par molecular comparable cambia un fragmento definido dentro de un contexto estructural. La diferencia de actividad puede depender de la conformación, ionización o solubilidad. Un cambio en otra región puede alterar el efecto observado."
      ],
      [
        "Escalas y controles",
        "pIC₅₀ = −log₁₀(IC₅₀ en mol/L). Una diferencia de una unidad representa un factor diez en concentración bajo condiciones equivalentes. Las mediciones censuradas, por ejemplo > 10 µM, conservan su desigualdad al transformar."
      ],
      [
        "Incertidumbre",
        "Las réplicas permiten estimar dispersión. Un resultado aislado no permite estimar precisión. Comparar lotes, pureza y controles ayuda a distinguir cambios químicos de artefactos de medición."
      ]
    ],
    "table": [
      [
        "Dato",
        "Uso",
        "Precaución"
      ],
      [
        "IC₅₀",
        "Concentración inhibitoria",
        "Depende del ensayo"
      ],
      [
        "pIC₅₀",
        "Escala logarítmica",
        "Convertir a mol/L"
      ],
      [
        "Réplicas",
        "Estimar variación",
        "Distinguir réplicas técnicas"
      ]
    ],
    "examples": [
      [
        "Conversión a pIC50",
        [
          "IC₅₀ = 100 nM = 10⁻⁷ mol/L.",
          "pIC₅₀ = −log₁₀(10⁻⁷) = 7.",
          "El valor es adimensional."
        ]
      ],
      [
        "Diferencia logarítmica",
        [
          "A tiene pIC₅₀ 6 y B tiene 7.",
          "La diferencia es 1 unidad.",
          "B requiere diez veces menos concentración en el ensayo comparable."
        ]
      ]
    ],
    "case": [
      "Serie con censura",
      "Un informe ficticio comunica IC₅₀ > 10 µM para A y 1 µM para B.",
      "Para A, pIC₅₀ < 5; B tiene pIC₅₀ = 6. La diferencia supera una unidad.",
      "Conservar la desigualdad y revisar el rango experimental."
    ],
    "errors": [
      [
        "Usar nM directamente en el logaritmo",
        "Convertir primero a mol/L."
      ],
      [
        "Ignorar censura",
        "Mantener el signo de la desigualdad."
      ],
      [
        "Atribuir causalidad a una tendencia",
        "Revisar controles y variables confundentes."
      ]
    ],
    "practice": [
      [
        "¿pIC₅₀ para 1 µM?",
        "1 µM = 10⁻⁶ M; pIC₅₀ = 6."
      ],
      [
        "¿Qué implica un aumento de 2 unidades?",
        "Una concentración cien veces menor si el ensayo es comparable."
      ],
      [
        "¿Por qué repetir un control?",
        "Permite detectar variación entre ensayos."
      ]
    ],
    "summary": "La SAR exige comparar mediciones equivalentes y conservar límites e incertidumbre al transformar datos."
  },
  {
    "title": "Fundamentos y validación de QSAR",
    "goal": "Interpretar un modelo lineal sencillo y evaluar su error y dominio de aplicabilidad.",
    "opening": "QSAR relaciona descriptores moleculares con una respuesta cuantitativa. Un modelo ajustado puede describir los datos conocidos y fallar ante moléculas diferentes.",
    "sections": [
      [
        "Descriptores y ajuste",
        "Los descriptores resumen características como masa molecular, área polar o lipofilia. Un modelo lineal y = b₀ + b₁x se ajusta minimizando la suma de residuos al cuadrado. La unidad del coeficiente depende de la escala de las variables."
      ],
      [
        "Validación",
        "Separar entrenamiento y prueba permite estimar el error fuera del ajuste. RMSE = raíz de la media de (observado − predicho)². La selección de variables debe realizarse dentro del procedimiento de validación para evitar fuga de información."
      ],
      [
        "Dominio y sobreajuste",
        "Un modelo con demasiados parámetros puede aprender ruido. Un conjunto externo y la validación cruzada ayudan a detectar sobreajuste. Una predicción fuera del rango químico conocido requiere advertencias explícitas."
      ]
    ],
    "table": [
      [
        "Medida",
        "Interpretación",
        "Límite"
      ],
      [
        "Residuo",
        "Observado − predicho",
        "Depende de la escala"
      ],
      [
        "RMSE",
        "Error cuadrático medio en raíz",
        "Sensible a extremos"
      ],
      [
        "Dominio",
        "Región respaldada por datos",
        "No garantiza exactitud"
      ]
    ],
    "examples": [
      [
        "Residuo",
        [
          "Predicción 6,2 y observación 6,7.",
          "e = 6,7 − 6,2 = 0,5.",
          "El modelo subestima en 0,5 unidades."
        ]
      ],
      [
        "RMSE",
        [
          "Tres residuos son 1, 0 y −1.",
          "RMSE = √((1+0+1)/3).",
          "El resultado es aproximadamente 0,816 unidades de respuesta."
        ]
      ]
    ],
    "case": [
      "Modelo fuera de dominio",
      "Un modelo ficticio se entrenó con moléculas de masa 150–350 Da y se evalúa una de 700 Da.",
      "El nuevo punto se encuentra fuera del rango de masa; además deben revisarse otros descriptores.",
      "Marcar la extrapolación y solicitar validación independiente."
    ],
    "errors": [
      [
        "Evaluar solo entrenamiento",
        "Reservar datos externos."
      ],
      [
        "Confundir R² con certeza",
        "Examinar residuos y error en prueba."
      ],
      [
        "Filtrar información del conjunto de prueba",
        "Realizar selección de variables con entrenamiento."
      ]
    ],
    "practice": [
      [
        "Residuos 0 y 2: ¿RMSE?",
        "√(4/2) = √2 ≈ 1,414."
      ],
      [
        "¿Un R² alto garantiza generalización?",
        "No. Se necesita evaluar datos independientes."
      ],
      [
        "¿Qué es extrapolar?",
        "Predecir fuera del dominio representado en el entrenamiento."
      ]
    ],
    "summary": "La validación y el dominio determinan cómo interpretar las predicciones QSAR y sus límites."
  },
  {
    "title": "Propiedades, exposición y metabolismo",
    "goal": "Relacionar propiedades fisicoquímicas con exposición y metabolismo mediante modelos educativos.",
    "opening": "La exposición a una molécula depende de su formulación, absorción, distribución y eliminación. Los descriptores químicos contribuyen a explicar tendencias con numerosas excepciones.",
    "sections": [
      [
        "Solubilidad y barreras",
        "La solubilidad intrínseca describe la forma neutra en equilibrio con su sólido. El pH puede cambiar la solubilidad aparente. La permeabilidad depende de la barrera, transportadores y estado de ionización."
      ],
      [
        "Distribución y unión",
        "La fracción libre se define como concentración libre dividida por concentración total. Una unión intensa a proteínas no determina por sí sola la exposición libre, pues el aclaramiento y la distribución pueden cambiar."
      ],
      [
        "Metabolismo y estabilidad",
        "Las transformaciones metabólicas pueden cambiar polaridad y actividad. La estabilidad en un ensayo in vitro no equivale a vida media clínica. Comparar condiciones y controles ayuda a interpretar datos de desaparición."
      ]
    ],
    "table": [
      [
        "Propiedad",
        "Descripción",
        "Límite"
      ],
      [
        "S₀",
        "Solubilidad intrínseca",
        "Depende del sólido"
      ],
      [
        "fᵤ",
        "Fracción libre",
        "Depende del medio"
      ],
      [
        "t½ in vitro",
        "Tiempo para reducir concentración a mitad",
        "No equivale a t½ clínica"
      ]
    ],
    "examples": [
      [
        "Fracción libre",
        [
          "Concentración total 10 mg/L y libre 2 mg/L.",
          "fᵤ = 2/10 = 0,2.",
          "La fracción libre es 20 % en esas condiciones."
        ]
      ],
      [
        "Estabilidad de primer orden",
        [
          "Un modelo tiene k = 0,1 h⁻¹.",
          "t½ = ln(2)/k = 6,93 h.",
          "El resultado supone desaparición de primer orden constante."
        ]
      ]
    ],
    "case": [
      "Estabilidad en dos medios",
      "Dos ensayos ficticios informan vidas medias distintas en tampón y matriz biológica.",
      "Las matrices tienen componentes diferentes; se revisan recuperación y controles.",
      "Evitar extrapolar directamente a una persona."
    ],
    "errors": [
      [
        "Equiparar logP y permeabilidad",
        "Revisar ionización y transportadores."
      ],
      [
        "Ignorar la matriz",
        "Comparar condiciones de ensayo."
      ],
      [
        "Interpretar t½ in vitro como clínica",
        "Distinguir modelos y sistemas."
      ]
    ],
    "practice": [
      [
        "Si libre 3 y total 12 mg/L, ¿fᵤ?",
        "3/12 = 0,25 o 25 %."
      ],
      [
        "Con k = 0,2 h⁻¹, ¿t½?",
        "ln(2)/0,2 ≈ 3,47 h."
      ],
      [
        "¿Qué puede cambiar un metabolito?",
        "Su actividad, polaridad y eliminación pueden diferir del compuesto original."
      ]
    ],
    "summary": "La exposición resulta de procesos múltiples. Las propiedades químicas requieren interpretación junto a datos de matriz y sistema."
  },
  {
    "title": "Integración de evidencia farmacoquímica",
    "goal": "Integrar propiedades y resultados experimentales para justificar hipótesis con incertidumbre explícita.",
    "opening": "La evaluación de una serie química combina identidad, medición de actividad, propiedades y calidad de evidencia. Una conclusión útil distingue observaciones, inferencias y preguntas abiertas.",
    "sections": [
      [
        "Comparación multicriterio",
        "Una serie puede mostrar mayor potencia y menor solubilidad al mismo tiempo. El análisis debe definir el objetivo y documentar compromisos. Una puntuación compuesta depende de las ponderaciones elegidas."
      ],
      [
        "Evidencia y reproducibilidad",
        "Los resultados de laboratorio necesitan controles, métodos y unidades. Un modelo predictivo aporta evidencia indirecta. La eficacia y seguridad clínicas requieren estudios diseñados para esas preguntas."
      ],
      [
        "Comunicación de incertidumbre",
        "Una conclusión puede incluir intervalos, tamaño muestral y limitaciones. Cuando faltan datos, se registra la incertidumbre y se propone una comprobación pertinente."
      ]
    ],
    "table": [
      [
        "Evidencia",
        "Permite",
        "No establece"
      ],
      [
        "Predicción",
        "Priorizar hipótesis",
        "Eficacia clínica"
      ],
      [
        "Ensayo bioquímico",
        "Medir actividad en condiciones definidas",
        "Respuesta en pacientes"
      ],
      [
        "Estudio clínico",
        "Evaluar desenlaces definidos",
        "Todas las poblaciones"
      ]
    ],
    "examples": [
      [
        "Comparación de intervalos",
        [
          "A: 10 ± 2 nM y B: 11 ± 3 nM, como media y DE.",
          "Las dispersiones se solapan.",
          "Sin tamaño muestral y diseño no se concluye diferencia estadística."
        ]
      ],
      [
        "Puntuación transparente",
        [
          "Un índice ficticio pondera dos criterios normalizados 0,6 y 0,4.",
          "Con valores 0,8 y 0,5, el índice = 0,6×0,8 + 0,4×0,5 = 0,68.",
          "La clasificación depende de las ponderaciones."
        ]
      ]
    ],
    "case": [
      "Informe de candidatos",
      "Un informe ficticio prioriza A por una predicción de potencia sin datos de estabilidad.",
      "Se identifica la predicción como tal y se registran incertidumbre y datos faltantes.",
      "Solicitar mediciones comparables antes de concluir superioridad."
    ],
    "errors": [
      [
        "Confundir predicción y medición",
        "Etiquetar el origen de cada valor."
      ],
      [
        "Omitir ponderaciones",
        "Publicar criterios y sensibilidad."
      ],
      [
        "Generalizar a eficacia clínica",
        "Precisar el nivel de evidencia."
      ]
    ],
    "practice": [
      [
        "¿Índice con pesos 0,5 y valores 0,4 y 0,8?",
        "0,5×0,4 + 0,5×0,8 = 0,6."
      ],
      [
        "¿Qué significa evidencia insuficiente?",
        "Los datos disponibles no permiten sostener la conclusión."
      ],
      [
        "¿Qué revisar antes de comparar IC₅₀?",
        "Diana, ensayo, unidades, condiciones y variabilidad."
      ]
    ],
    "summary": "La integración responsable distingue datos e hipótesis y comunica los compromisos y límites de cada conclusión."
  }
] as const;

const sources: [string, string][] = [
  ['IUPAC Gold Book — razón de partición', 'https://goldbook.iupac.org/terms/view/P04440'],
  ['IUPAC — bioisóstero', 'https://old.goldbook.iupac.org/plain/BT06798-plain.html'],
  ['Fundamentos de diseño de fármacos', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9212230/'],
  ['EMBL-EBI — ChEMBL', 'https://www.ebi.ac.uk/chembl/'],
  ['Validación y dominio de modelos QSAR', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3317594/'],
  ['DailyMed — Enalapril, ejemplo de profármaco', 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=898b36d6-320f-4d6c-9734-0be8363dc3d7'],
  ['Distribución de fármacos en el sistema nervioso central', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1201314/'],
];
const visuals: Record<number, FarmacoquimicaVisualKey> = { 1: 'binding', 2: 'ionization', 3: 'binding', 4: 'stereochemistry', 5: 'partition', 6: 'qsar', 7: 'partition', 8: 'evidence' };
const lessons: Lesson[] = chapters.map((c, i) => ({
  goal: c.goal, opening: c.opening,
  sections: [...c.sections.map(s => [...s]), [...QF601_DEEPENING[i]], ...QF601_READINGS[i]] as Lesson['sections'],
  table: { caption: 'Comparación · ' + c.title, rows: c.table.map(r => [...r]) as [string, string, string][] },
  examples: c.examples.map(([title, steps]) => [title, [...steps]]) as Lesson['examples'],
  applicationCase: { title: c.case[0], context: c.case[1], analysis: c.case[2], decision: c.case[3] },
  commonErrors: c.errors.map(([a,b]) => [a,b]) as NonNullable<Lesson['commonErrors']>,
  practice: c.practice.map(([a,b]) => [a,b]) as Lesson['practice'],
  unitSummary: c.summary, takeaway: c.summary, feedback: c.summary,
  sources: sources.slice(), farmacoquimicaVisual: visuals[i+1],
}));
const questions: EvalQuestion[] = [
  {
    "id": "qf601-u1-1",
    "domain": "Conocimiento",
    "question": "Una serie muestra menor IC50 en el mismo ensayo. ¿Qué indica?",
    "options": [
      "Mayor potencia aparente en ese ensayo",
      "Mayor eficacia clínica demostrada",
      "Menor afinidad siempre",
      "Ausencia de toxicidad"
    ],
    "correct": 0,
    "explanation": "Una IC50 menor indica menor concentración necesaria para inhibir 50 % bajo esas condiciones."
  },
  {
    "id": "qf601-u1-2",
    "domain": "Interpretación",
    "question": "¿Qué describe un farmacóforo?",
    "options": [
      "Una marca comercial",
      "Una disposición de rasgos de reconocimiento",
      "Una dosis clínica",
      "Una estructura molecular única"
    ],
    "correct": 1,
    "explanation": "El farmacóforo describe rasgos espaciales, y varias estructuras pueden compartirlos."
  },
  {
    "id": "qf601-u1-3",
    "domain": "Cálculo",
    "question": "Para un ácido monoprótico con pH=pKa, ¿qué fracción está ionizada?",
    "options": [
      "1 %",
      "10 %",
      "50 %",
      "99 %"
    ],
    "correct": 2,
    "explanation": "En un ácido monoprótico la razón A−/HA es 1 cuando pH=pKa."
  },
  {
    "id": "qf601-u1-4",
    "domain": "Caso aplicado",
    "question": "Una base tiene pKa 8 y pH 7. ¿Qué fracción está protonada aproximadamente?",
    "options": [
      "9,1 %",
      "50 %",
      "99,99 %",
      "90,9 %"
    ],
    "correct": 3,
    "explanation": "Para una base, BH+/B=10^(pKa−pH)=10; la fracción protonada es 10/11."
  },
  {
    "id": "qf601-u1-5",
    "domain": "Conocimiento",
    "question": "¿Qué magnitud considera la distribución de especies a un pH definido?",
    "options": [
      "logD",
      "logP de la forma neutra",
      "Masa molecular",
      "Número de enlaces"
    ],
    "correct": 0,
    "explanation": "D suma las especies distribuidas entre fases a un pH especificado."
  },
  {
    "id": "qf601-u2-1",
    "domain": "Interpretación",
    "question": "En un modelo 1:1, Kd=20 nM y L libre=60 nM. ¿Ocupación?",
    "options": [
      "25 %",
      "75 %",
      "33 %",
      "80 %"
    ],
    "correct": 1,
    "explanation": "θ=60/(20+60)=0,75 con ligando libre y unión 1:1."
  },
  {
    "id": "qf601-u2-2",
    "domain": "Cálculo",
    "question": "A 298 K, Kd baja diez veces. ¿ΔΔG° aproximada?",
    "options": [
      "+5,71 kJ/mol",
      "−0,57 kJ/mol",
      "−5,71 kJ/mol",
      "0 kJ/mol"
    ],
    "correct": 2,
    "explanation": "ΔΔG°=RT ln(0,1)≈−5,71 kJ/mol a 298 K."
  },
  {
    "id": "qf601-u2-3",
    "domain": "Caso aplicado",
    "question": "¿Qué puede compensar un puente de hidrógeno al unirse un ligando?",
    "options": [
      "La masa atómica",
      "El número de protones nucleares",
      "La identidad del ensayo",
      "El costo de desolvatación"
    ],
    "correct": 3,
    "explanation": "La pérdida de contactos con el disolvente puede compensar la interacción nueva."
  },
  {
    "id": "qf601-u2-4",
    "domain": "Conocimiento",
    "question": "¿Qué son dos estructuras espejo no superponibles?",
    "options": [
      "Enantiómeros",
      "Conformaciones idénticas",
      "Isómeros constitucionales",
      "Siempre diastereómeros"
    ],
    "correct": 0,
    "explanation": "Los enantiómeros son imágenes especulares no superponibles."
  },
  {
    "id": "qf601-u2-5",
    "domain": "Interpretación",
    "question": "Una mezcla 70:30 de dos enantiómeros tiene un exceso de",
    "options": [
      "70 %",
      "40 %",
      "30 %",
      "100 %"
    ],
    "correct": 1,
    "explanation": "El exceso enantiomérico es |70−30|=40 %."
  },
  {
    "id": "qf601-u3-1",
    "domain": "Cálculo",
    "question": "Una sustitución bioisostérica permite afirmar",
    "options": [
      "Equivalencia clínica automática",
      "Identidad química",
      "Una hipótesis de propiedades comparables que requiere datos",
      "Ausencia de metabolismo"
    ],
    "correct": 2,
    "explanation": "La sustitución es una hipótesis cuyo resultado depende de propiedades medidas."
  },
  {
    "id": "qf601-u3-2",
    "domain": "Caso aplicado",
    "question": "pIC50 de 1 µM expresado en mol/L es",
    "options": [
      "3",
      "9",
      "1",
      "6"
    ],
    "correct": 3,
    "explanation": "1 µM equivale a 10⁻⁶ M y −log10(10⁻⁶)=6."
  },
  {
    "id": "qf601-u3-3",
    "domain": "Conocimiento",
    "question": "IC50 >10 µM implica",
    "options": [
      "pIC50 <5",
      "pIC50 >5",
      "pIC50 =5",
      "pIC50 <10"
    ],
    "correct": 0,
    "explanation": "10 µM equivale a 10⁻⁵ M y la transformación invierte la desigualdad."
  },
  {
    "id": "qf601-u3-4",
    "domain": "Interpretación",
    "question": "Residuos 1, 0 y −1. ¿RMSE?",
    "options": [
      "0",
      "0,816",
      "1",
      "2"
    ],
    "correct": 1,
    "explanation": "RMSE=√((1+0+1)/3)≈0,816."
  },
  {
    "id": "qf601-u3-5",
    "domain": "Cálculo",
    "question": "¿Qué conjunto permite evaluar generalización?",
    "options": [
      "Solo entrenamiento",
      "Solo el mejor ajuste",
      "Prueba independiente",
      "Datos duplicados del entrenamiento"
    ],
    "correct": 2,
    "explanation": "Una prueba independiente estima el error en datos no usados al ajustar."
  },
  {
    "id": "qf601-u4-1",
    "domain": "Caso aplicado",
    "question": "¿Qué significa extrapolar un QSAR?",
    "options": [
      "Calcular un promedio",
      "Medir una muestra",
      "Validar clínicamente",
      "Predecir fuera del dominio representado"
    ],
    "correct": 3,
    "explanation": "Extrapolar significa predecir fuera de la región representada."
  },
  {
    "id": "qf601-u4-2",
    "domain": "Conocimiento",
    "question": "Libre 2 mg/L y total 10 mg/L. ¿Fracción libre?",
    "options": [
      "0,2",
      "0,02",
      "5",
      "2"
    ],
    "correct": 0,
    "explanation": "La fracción libre es 2/10=0,2."
  },
  {
    "id": "qf601-u4-3",
    "domain": "Interpretación",
    "question": "k=0,2 h⁻¹ en primer orden. ¿Vida media?",
    "options": [
      "0,14 h",
      "3,47 h",
      "5 h",
      "13,9 h"
    ],
    "correct": 1,
    "explanation": "t½=ln(2)/0,2≈3,47 h para primer orden."
  },
  {
    "id": "qf601-u4-4",
    "domain": "Cálculo",
    "question": "¿Qué limita inferir permeabilidad desde logP?",
    "options": [
      "Solo el color",
      "La unidad de tiempo",
      "Ionización y transportadores",
      "La rotación óptica únicamente"
    ],
    "correct": 2,
    "explanation": "El transporte y la ionización también afectan permeabilidad."
  },
  {
    "id": "qf601-u4-5",
    "domain": "Caso aplicado",
    "question": "Un metabolito puede diferir del compuesto original en",
    "options": [
      "Número de dimensiones espaciales",
      "Unidades de pH siempre",
      "Identidad necesariamente",
      "Actividad y polaridad"
    ],
    "correct": 3,
    "explanation": "La transformación puede alterar estructura, polaridad y actividad."
  },
  {
    "id": "qf601-final-1",
    "domain": "Conocimiento",
    "question": "¿Qué evidencia aporta una predicción QSAR?",
    "options": [
      "Una hipótesis dependiente del modelo",
      "Eficacia clínica demostrada",
      "Seguridad garantizada",
      "Un ensayo clínico"
    ],
    "correct": 0,
    "explanation": "Un modelo produce una predicción cuya validez depende de los datos y supuestos."
  },
  {
    "id": "qf601-final-2",
    "domain": "Interpretación",
    "question": "Con pesos 0,6 y 0,4 y valores 0,8 y 0,5, ¿índice?",
    "options": [
      "0,65",
      "0,68",
      "0,80",
      "0,30"
    ],
    "correct": 1,
    "explanation": "0,6×0,8+0,4×0,5=0,68."
  },
  {
    "id": "qf601-final-3",
    "domain": "Cálculo",
    "question": "Dos IC50 provienen de ensayos distintos. ¿Qué revisar primero?",
    "options": [
      "Solo el nombre",
      "La posición en la tabla",
      "Método, unidades y condiciones",
      "El precio"
    ],
    "correct": 2,
    "explanation": "La comparabilidad depende del método, las unidades y las condiciones."
  },
  {
    "id": "qf601-final-4",
    "domain": "Caso aplicado",
    "question": "¿Qué ocurre si faltan controles?",
    "options": [
      "Se demuestra causalidad",
      "Desaparece el sesgo",
      "Se confirma eficacia",
      "Aumenta la incertidumbre de la interpretación"
    ],
    "correct": 3,
    "explanation": "Sin controles resulta más difícil separar señal y sesgo."
  },
  {
    "id": "qf601-final-5",
    "domain": "Conocimiento",
    "question": "¿Qué describe logP en el modelo habitual?",
    "options": [
      "Partición de la forma neutra",
      "Distribución de todas las especies a cualquier pH",
      "Potencia clínica",
      "Tiempo de vida"
    ],
    "correct": 0,
    "explanation": "logP caracteriza la partición de la forma neutra entre fases definidas."
  },
  {
    "id": "qf601-final-6",
    "domain": "Interpretación",
    "question": "¿Qué depende de la concentración libre en el modelo 1:1?",
    "options": [
      "Masa molecular",
      "Ocupación del receptor",
      "Configuración absoluta",
      "Número de átomos"
    ],
    "correct": 1,
    "explanation": "En el modelo 1:1 θ=[L]libre/(Kd+[L]libre)."
  },
  {
    "id": "qf601-final-7",
    "domain": "Cálculo",
    "question": "Una pIC50 aumenta de 6 a 7. ¿Cambio de concentración?",
    "options": [
      "Diez veces mayor",
      "Dos veces menor",
      "Diez veces menor",
      "Igual"
    ],
    "correct": 2,
    "explanation": "Una unidad logarítmica representa un factor diez."
  },
  {
    "id": "qf601-final-8",
    "domain": "Caso aplicado",
    "question": "¿Por qué separar datos de prueba?",
    "options": [
      "Para aumentar artificialmente R²",
      "Para eliminar unidades",
      "Para garantizar causalidad",
      "Para estimar error fuera del ajuste"
    ],
    "correct": 3,
    "explanation": "La prueba independiente evita evaluar únicamente el ajuste."
  },
  {
    "id": "qf601-final-9",
    "domain": "Conocimiento",
    "question": "¿Qué distingue configuración y rotación óptica?",
    "options": [
      "R/S no determina por sí solo el signo de rotación",
      "R siempre es positivo",
      "S siempre es negativo",
      "Son equivalentes"
    ],
    "correct": 0,
    "explanation": "R/S describe configuración y no el signo de rotación óptica."
  },
  {
    "id": "qf601-final-10",
    "domain": "Interpretación",
    "question": "Un ácido con pH=pKa+1 tiene fracción ionizada aproximada",
    "options": [
      "9,1 %",
      "90,9 %",
      "50 %",
      "99,99 %"
    ],
    "correct": 1,
    "explanation": "La razón A−/HA es 10 y la fracción ionizada 10/11."
  },
  {
    "id": "qf601-final-11",
    "domain": "Cálculo",
    "question": "¿Qué informa un intervalo de incertidumbre?",
    "options": [
      "Una garantía de eficacia",
      "Una estructura única",
      "La precisión estimada bajo un método",
      "Un valor sin supuestos"
    ],
    "correct": 2,
    "explanation": "Un intervalo expresa incertidumbre según un método y sus supuestos."
  },
  {
    "id": "qf601-final-12",
    "domain": "Caso aplicado",
    "question": "¿Qué conclusión es válida ante un modelo fuera de dominio?",
    "options": [
      "Aceptar la predicción como hecho",
      "Descartar toda medición",
      "Afirmar eficacia clínica",
      "Advertir extrapolación y buscar validación"
    ],
    "correct": 3,
    "explanation": "Una predicción fuera del dominio requiere advertencia y validación."
  }
];
export const QF601_ALL_LESSONS = lessons;
export const QF601_UNITS: UniversityUnit[] = Array.from({length: 4}, (_, i) => ({
  unitNumber: i+1, weeks: ['Semanas 1–4','Semanas 5–8','Semanas 9–12','Semanas 13–16'][i],
  title: ['Fundamentos de farmacoquímica','Interacciones y reconocimiento','SAR y modelos cuantitativos','Integración de evidencia'][i],
  summary: ['Estructura y propiedades fisicoquímicas.','Reconocimiento molecular y estereoquímica.','Comparación de series y validación QSAR.','Exposición e interpretación crítica.'][i],
  chapters: lessons.slice(i*2,i*2+2).map((lesson,j) => ({title: chapters[i*2+j].title, lesson})),
  evaluation: questions.slice(i*5,i*5+5),
}));
export const QF601_FINAL_EXAM = questions.slice(20);
