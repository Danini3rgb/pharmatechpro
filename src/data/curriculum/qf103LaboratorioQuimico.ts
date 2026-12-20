import type { Lesson } from './lessons';
import type { EvalQuestion } from './unitSemesterAssessments';
import type { UniversityUnit } from './quimicaFarmaciaTrack';

export const QF103_UNITS: UniversityUnit[] = [
  // =========================================================================
  // UNIDAD 1 · SEMANAS 1–4
  // =========================================================================
  {
    unitNumber: 1,
    weeks: 'Semanas 1–4',
    title: 'Seguridad química, normativa SGA/FDS y gestión de residuos',
    summary:
      'Establece la cultura preventiva de un laboratorio universitario de química y farmacia: jerarquía de controles, equipos de protección personal, lectura operativa de Hojas de Datos de Seguridad (HDS/FDS bajo D.S. 57/2019 y SGA), incompatibilidades químicas y segregación de residuos peligrosos.',
    chapters: [
      {
        title: 'Bioseguridad química, jerarquía de controles y equipos de protección personal',
        lesson: {
          goal: 'Aplicar la jerarquía de controles frente a riesgos químicos y físicos, seleccionar equipos de protección personal (EPP) compatibles con cada agente y ejecutar protocolos de respuesta inicial ante derrames y salpicaduras.',
          opening:
            'Ninguna técnica analítica posee valor formativo si compromete la integridad del operador o del entorno. La seguridad química profesional no se improvisa al ocurrir un incidente: se diseña antes de destapar el primer frasco evaluando peligros intrínsecos, vías de exposición y barreras efectivas.',
          sections: [
            [
              'Peligro, riesgo y vías de exposición en el laboratorio químico',
              'Un peligro es la propiedad intrínseca de una sustancia o proceso para causar daño (inflamabilidad, corrosividad, toxicidad aguda, reactividad). El riesgo, en cambio, estima la probabilidad y severidad de que ese daño ocurra bajo condiciones reales de uso y exposición: riesgo = f(peligro, exposición). Un solvente inflamable manipulado en 5 mL dentro de campana extractora lejos de fuentes de ignición representa un riesgo mucho menor que el mismo volumen abierto junto a una llama.',
              'Las cuatro vías principales de exposición ocupacional en química son: (1) inhalatoria (gases, vapores orgánicos, aerosoles ácidos o polvos finos), (2) dérmica y ocular (salpicaduras directas o contacto con superficies contaminadas), (3) ingestión accidental (pipeteo bucal —estrictamente prohibido—, manos sin lavar o alimentos en el mesón) y (4) parenteral (cortes con vidrio roto o agujas contaminadas).',
            ],
            [
              'Jerarquía de controles de exposición',
              'La ingeniería preventiva ordena las barreras de mayor a menor eficacia en cinco niveles: (1) Eliminación (prescindir del reactivo peligroso); (2) Sustitución (reemplazar un solvente carcinógeno o altamente tóxico por una alternativa de menor peligrosidad); (3) Controles de ingeniería (campanas de extracción de gases con velocidad frontal calibrada, vitrinas, duchas y lavaojos operativos, gabinetes ignífugos); (4) Controles administrativos (procedimientos operativos estandarizados SOP, señalización, rotación, capacitación, inventario actualizado); y (5) Equipos de protección personal (EPP), que constituyen la última línea de defensa.',
              'Confiar exclusivamente en guantes o mascarillas sin operar dentro de campana de extracción constituye una falla metodológica grave: el EPP no elimina el peligro ambiental ni protege a terceros presentes en la sala.',
            ],
            [
              'Selección técnica de EPP y límites de permeación',
              'La protección básica obligatoria incluye bata de laboratorio de algodón o retardante de llama (abotonada, manga larga), gafas de seguridad selladas o con protección lateral (o careta facial sobre gafas en trasvases corrosivos) y calzado cerrado antideslizante. Quedan excluidos pantalones cortos, sandalias, cabello suelto y lentes de contacto sin protección hermética ante vapores corrosivos.',
              'En guantes descartables no existe un material universal: los de nitrilo resisten adecuadamente aceites, soluciones acuosas diluidas y ciertos ácidos débiles, pero se degradan o permean rápidamente frente a cetonas puras (acetona) o solventes clorados (diclorometano). Siempre debe verificarse la tabla de compatibilidad y tiempo de ruptura (breakthrough time) antes de manipular solventes puros.',
            ],
            [
              'Normas críticas de operación y respuesta primaria ante emergencias',
              'Entre las reglas innegociables figuran: jamás pipetear con la boca (usar propipetas o micropipetas), agregar SIEMPRE el ácido concentrado lentamente sobre el agua con agitación y enfriamiento (nunca agua sobre ácido concentrado, por la exotermia violenta y proyección de vapor), identificar la ubicación exacta de lavaojos, ducha de seguridad, manta ignífuga y extintores (clase ABC o CO₂ para equipos eléctricos) antes de iniciar cada sesión.',
              'Ante salpicadura ocular o cutánea con corrosivos, el lavado continuo con agua potable abundante durante al menos 15 minutos en lavaojos o ducha (retirando ropa contaminada) es la primera acción inmediata mientras se activa el protocolo institucional y la derivación médica. Este contenido es formativo y no sustituye las inducciones ni los reglamentos internos de cada universidad.',
            ],
          ],
          table: {
            caption: 'Jerarquía de controles aplicada a tareas típicas de laboratorio químico',
            rows: [
              ['Nivel de control', 'Estrategia general', 'Ejemplo concreto en laboratorio universitario'],
              ['1. Eliminación / 2. Sustitución', 'Suprimir o cambiar la sustancia peligrosa', 'Reemplazar benceno por etanol o ciclohexano en prácticas docentes'],
              ['3. Ingeniería', 'Aislar o capturar el contaminante en la fuente', 'Operar ácidos fumantes y solventes volátiles bajo campana extractora'],
              ['4. Administrativo', 'Organizar procedimientos y conductas seguras', 'SOP de trasvase, prohibición de comida/bebida e inventario de compatibilidad'],
              ['5. EPP (última barrera)', 'Proteger directamente al operador expuesto', 'Bata abotonada, antiparras herméticas y guantes compatibles con el reactivo'],
            ],
          },
          examples: [
            [
              'Evaluación semicuantitativa de riesgo antes y después de aplicar controles',
              [
                'Se asignan puntajes de 1 a 5 a probabilidad (P) y severidad (S) en la preparación de HCl diluido a partir de HCl 37 % fumante.',
                'Sin controles (trasvase en mesón abierto sin gafas): P = 4 (alta exposición a vapores/salpicadura), S = 3 (lesión química moderada-grave). Índice inicial R₀ = P × S = 4 × 3 = 12 (riesgo alto/inaceptable).',
                'Aplicando campana extractora calibrada (control de ingeniería), SOP de adición de ácido sobre agua (administrativo) y gafas + guantes adecuados + bata (EPP): P desciende a 1, mientras que la severidad intrínseca del ácido permanece en S = 3. Índice residual R₁ = 1 × 3 = 3.',
                'Reducción relativa del índice de riesgo: [(12 − 3) / 12] × 100 = 75 %. El control reduce la probabilidad de exposición, no la peligrosidad intrínseca del HCl.',
              ],
            ],
            [
              'Fundamento térmico de por qué agregar ácido sobre agua y no al revés',
              [
                'Suponga que la disolución de una pequeña porción de ácido concentrado libera Q = 4,184 kJ de calor.',
                'Si el ácido cae sobre m = 100 g de agua (capacidad calorífica específica c = 4,184 J/(g·°C)), el aumento teórico máximo de temperatura es ΔT = Q / (m·c) = 4184 J / (100 g × 4,184 J/(g·°C)) = 10,0 °C (calentamiento controlado).',
                'En cambio, si unas gotas de agua (m = 10 g) caen sobre ácido concentrado, la misma energía térmica concentrada en una masa mucho menor eleva bruscamente ΔT ≈ 100 °C en la interfase, provocando ebullición instantánea y proyección violenta de gotas ácidas.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Trasvase de diclorometano con guantes inadecuados',
            context:
              'Un estudiante intenta medir 20 mL de diclorometano (CH₂Cl₂) sobre el mesón general utilizando guantes descartables de nitrilo y sin campana extractora.',
            analysis:
              'El diclorometano es altamente volátil, de riesgo inhalatorio y permea con rapidez los guantes de nitrilo delgados en pocos segundos/minutos, exponiendo la piel y las vías respiratorias del curso.',
            decision:
              'Detener la operación, trasladar el procedimiento al interior de la campana extractora encendida, usar guantes con resistencia química validada (p. ej., laminado tipo PVA/Viton según HDS) y desechar los guantes contaminados en el contenedor de residuos halogenados.',
          },
          commonErrors: [
            [
              'Considerar que los guantes de nitrilo protegen contra cualquier solvente orgánico',
              'Los guantes descartables finos protegen contra salpicaduras breves; varios solventes clorados, cetonas y éteres los atraviesan por permeación sin romperlos visiblemente.',
            ],
            [
              'Trabajar con la guillotina de la campana completamente levantada',
              'Subir el vidrio por sobre la marca de seguridad destruye la velocidad de captura facial y permite que vapores tóxicos escapen hacia la zona respiratoria.',
            ],
            [
              'Agregar agua sobre ácido sulfúrico o clorhídrico concentrado',
              'La elevada entalpía de disolución concentrada en un pequeño volumen de agua genera ebullición localizada y proyecciones corrosivas graves.',
            ],
          ],
          practice: [
            [
              'Ordene de mayor a menor eficacia los siguientes controles para manipular amoníaco concentrado: bata y antiparras, campana de extracción, reemplazar por solución diluida comercial, procedimiento escrito.',
              'De mayor a menor eficacia: (1) Sustitución (reemplazar por solución diluida), (2) Ingeniería (campana de extracción), (3) Administrativo (procedimiento escrito) y (4) EPP (bata y antiparras).',
            ],
            [
              '¿Qué diferencia conceptual existe entre peligro y riesgo al almacenar etanol al 96 % en el laboratorio?',
              'El peligro es la propiedad intrínseca del etanol (líquido altamente inflamable). El riesgo evalúa la probabilidad y severidad de incendio según volumen, ventilación, envase y presencia de fuentes de ignición.',
            ],
            [
              'Describa las tres acciones inmediatas ante salpicadura accidental de hidróxido de sodio 1 M en el ojo.',
              '(1) Acudir de inmediato al lavaojos y enjuagar manteniendo el párpado abierto durante al menos 15 minutos continuos; (2) avisar al docente o encargado para activar ayuda médica; (3) llevar la HDS/FDS del reactivo al servicio de atención.',
            ],
          ],
          unitSummary:
            'La bioseguridad química integra evaluación de peligro/exposición, aplicación prioritaria de controles de eliminación, sustitución e ingeniería por sobre el EPP, compatibilidad de materiales y respuesta rápida ante emergencias.',
          takeaway: 'El EPP es la última línea de defensa; la campana extractora y el hábito de verter ácido sobre agua previenen la mayoría de los accidentes graves.',
          feedback: 'Antes de cada práctico identifica la ubicación del lavaojos, la ducha de emergencia, el extintor y la salida más cercana.',
          sources: [
            ['UNECE · Sistema Globalmente Armonizado (SGA / GHS)', 'https://unece.org/about-ghs'],
            ['OSHA · Hazard Communication Standard', 'https://www.osha.gov/hazcom'],
            ['U. de Chile · Química y Farmacia', 'https://quimica.uchile.cl/carreras/4977/quimica-y-farmacia'],
          ],
        },
      },
      {
        title: 'Sistema Globalmente Armonizado (SGA), Hojas de Datos de Seguridad y residuos',
        lesson: {
          goal: 'Interpretar etiquetas SGA (pictogramas, palabras de advertencia, frases H y P), localizar información crítica en las 16 secciones de una HDS/FDS bajo el D.S. 57/2019 de Chile y segregar reactivos incompatibles y residuos peligrosos.',
          opening:
            'Antes de usar un reactivo desconocido, la etiqueta y su Hoja de Datos de Seguridad (HDS o FDS) funcionan como su documento técnico obligatorio: comunican peligros físicos, para la salud y ambientales en un lenguaje estandarizado internacionalmente.',
          sections: [
            [
              'Marco chileno: D.S. N° 57/2019 (MINSAL), NCh 2245 y SGA',
              'En Chile, el Decreto Supremo N° 57 de 2019 del Ministerio de Salud aprueba el Reglamento de Clasificación, Etiquetado y Notificación de Sustancias Químicas y Mezclas Peligrosas, alineando el país con el Sistema Globalmente Armonizado (SGA / GHS) de Naciones Unidas. La estructura de las 16 secciones obligatorias de la Hoja de Datos de Seguridad (HDS) se apoya en la norma chilena NCh 2245.',
              'Una etiqueta conforme al SGA contiene seis elementos mínimos: identificador del producto, pictogramas de peligro (rombo de borde rojo con fondo blanco), palabra de advertencia («Peligro» para severidad mayor o «Atención» para severidad menor), indicaciones de peligro (códigos H: H2xx físicos, H3xx salud, H4xx ambiente), consejos de prudencia (códigos P: prevención, respuesta, almacenamiento, eliminación) e identificación del proveedor.',
            ],
            [
              'Navegación práctica de las 16 secciones de la HDS/FDS',
              'En la rutina de laboratorio conviene distinguir las secciones de consulta inmediata: Sección 1 (identificación y teléfonos de emergencia), Sección 2 (identificación de peligros, pictogramas, frases H y P), Sección 3 (composición e ingredientes / número CAS), Sección 4 (primeros auxilios), Sección 5 (extinción de incendios), Sección 6 (medidas en caso de vertido accidental), Sección 7 (manipulación y almacenamiento), Sección 8 (límites de exposición y EPP recomendado), Sección 9 (propiedades físicas y químicas como punto de inflamación y pH), Sección 10 (estabilidad e incompatibilidades), Sección 11 (información toxicológica), Sección 12 (información ecotoxicológica) y Sección 13 (consideraciones para eliminación/residuos).',
              'Las secciones 14 (transporte), 15 (información reglamentaria) y 16 (otras informaciones, fecha de revisión) completan el documento y resultan indispensables para gestión logística y auditorías de seguridad.',
            ],
            [
              'Almacenamiento seguro por compatibilidad química (no alfabético)',
              'Ordenar frascos por estricto orden alfabético es peligroso porque puede juntar agentes incompatibles (por ejemplo, ácido acético con ácido nítrico u oxidantes fuertes con compuestos orgánicos). El almacenamiento debe regirse por matriz de compatibilidad: inflamables en gabinetes ignífugos ventilados; ácidos inorgánicos separados de bases fuertes y de ácidos orgánicos; oxidantes aislados de inflamables y reductores; reactivos sensibles al agua en ambientes secos.',
              'Adicionalmente, los líquidos peligrosos deben disponerse sobre bandejas de contención secundaria capaces de retener eventuales fugas o roturas de envases.',
            ],
            [
              'Segregación y etiquetado de residuos peligrosos',
              'Ningún solvente orgánico, metal pesado, solución ácida concentrada o resto de fármaco debe verterse al desagüe común. Los residuos se segregan desde el origen en bidones compatibles y debidamente rotulados: (a) solventes orgánicos no halogenados (etanol, acetona, hexano); (b) solventes orgánicos halogenados (diclorometano, cloroformo —encarecen drásticamente la incineración y no deben mezclarse con los no halogenados—); (c) soluciones acuosas ácidas; (d) soluciones acuosas básicas; y (e) sales de metales pesados u otros residuos especiales (p. ej., cromo, plomo, mercurio, plata).',
              'Los envases jamás se llenan al 100 % (suele dejarse al menos 15–20 % de espacio de cabeza para expansión térmica) y deben permanecer cerrados salvo durante el vertido controlado.',
            ],
          ],
          table: {
            caption: 'Secciones de consulta prioritaria en una HDS/FDS (estructura de 16 secciones)',
            rows: [
              ['Sección HDS', 'Contenido clave', 'Pregunta operativa que responde'],
              ['Sección 2', 'Pictogramas, palabra de advertencia, H y P', '¿Qué peligros posee y qué advertencia rige?'],
              ['Sección 4 y 6', 'Primeros auxilios y derrames accidentales', '¿Qué hago si ocurre salpicadura o vertido?'],
              ['Sección 7 y 10', 'Almacenamiento, estabilidad e incompatibilidades', '¿Junto a qué sustancias NO puede guardarse?'],
              ['Sección 8 y 13', 'EPP, límites ocupacionales y disposición final', '¿Qué protección uso y en qué bidón descarto el residuo?'],
            ],
          },
          examples: [
            [
              'Decodificación de una etiqueta SGA de metanol analítico',
              [
                'Pictogramas: llama (inflamable), calavera con tibias cruzadas (toxicidad aguda grave) y peligro para la salud (daño específico de órganos).',
                'Palabra de advertencia: «Peligro» (categoría más severa del SGA).',
                'Indicaciones H típicas: H225 (líquido y vapores muy inflamables), H301/H311/H331 (tóxico por ingestión, piel e inhalación), H370 (provoca daños en órganos, p. ej., nervio óptico).',
                'Decisión práctica: manipular en campana alejado de chispas, usar protección dérmica/ocular compatible y descartar en bidón de solventes orgánicos NO halogenados.',
              ],
            ],
            [
              'Cálculo de volumen mínimo de bandeja de contención secundaria',
              [
                'Un gabinete almacena 1 bidón de etanol de 20 L y 4 frascos de solvente de 2,5 L cada uno. Volumen total almacenado = 20 + 4(2,5) = 30 L.',
                'Un criterio estándar de contención secundaria exige retener el mayor valor entre el 110 % del recipiente más grande o el 10 % del volumen total almacenado.',
                'Comparación: 110 % × 20 L = 22 L; 10 % × 30 L = 3 L.',
                'La bandeja debe tener una capacidad mínima útil de 22 L para contener íntegramente una eventual rotura del bidón mayor.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Prevención de reacción violenta al segregar residuos de síntesis',
            context:
              'Al terminar dos prácticas simultáneas, un estudiante propone vaciar los restos de ácido nítrico diluido en el mismo bidón donde otro grupo descartó acetona y etanol.',
            analysis:
              'El ácido nítrico es un oxidante fuerte; mezclado con solventes orgánicos inflamables como acetona o etanol puede desencadenar reacciones altamente exotérmicas, liberación de vapores nitrosos tóxicos e incluso sobrepresión o explosión en un bidón cerrado.',
            decision:
              'Prohibir la mezcla, consultar las Secciones 10 y 13 de ambas HDS, enviar los solventes al bidón de orgánicos no halogenados y el ácido nítrico al contenedor separado de ácidos/oxidantes inorgánicos (previa evaluación de neutralización autorizada por el laboratorio).',
          },
          commonErrors: [
            [
              'Mezclar residuos orgánicos halogenados con no halogenados',
              'Incluso una pequeña fracción de cloroformo o diclorometano contamina todo el bidón y obliga a tratarlo como residuo halogenado de alto costo y riesgo ambiental.',
            ],
            [
              'Confundir las series de códigos H y P del SGA',
              'Las frases H describen peligros intrínsecos (Hazard: H2xx físicos, H3xx salud, H4xx ambiente); las frases P indican medidas de precaución (Precautionary).',
            ],
            [
              'Reutilizar envases de alimentos o agua para guardar soluciones químicas',
              'Práctica gravemente prohibida: origina intoxicaciones por ingestión accidental. Todo frasco o alícuota debe rotularse con nombre, concentración, fecha y peligros.',
            ],
          ],
          practice: [
            [
              '¿En qué sección de la HDS verificaría usted si el peróxido de hidrógeno es incompatible con metales en polvo o reductores?',
              'En la Sección 10 (Estabilidad y reactividad), que detalla materiales incompatibles, condiciones a evitar y productos de descomposición peligrosos.',
            ],
            [
              'Un estante contiene 2 garrafas de 10 L y 10 frascos de 1 L (total 30 L). Aplicando el criterio mayor entre 110 % del envase mayor y 10 % del total, ¿cuánto debe retener la contención secundaria?',
              '110 % × 10 L = 11 L; 10 % × 30 L = 3 L. Debe retener como mínimo 11 L.',
            ],
            [
              '¿Por qué el almacenamiento químico NO debe organizarse por orden alfabético general?',
              'Porque agrupa sustancias químicamente incompatibles cuyos nombres empiezan con la misma letra (ej., ácido acético y ácido nítrico, o cianuros junto a cloruros/ácidos), elevando el riesgo de reacción ante derrames o incendios.',
            ],
          ],
          unitSummary:
            'El SGA, el D.S. 57/2019 y las HDS de 16 secciones estandarizan la comunicación del peligro químico; cruzar Secciones 2, 7, 8, 10 y 13 garantiza almacenamiento compatible y segregación responsable de residuos.',
          takeaway: 'Almacena por compatibilidad química (nunca por alfabeto) y jamás mezcles oxidantes, ácidos o solventes halogenados en un mismo bidón.',
          feedback: 'Acostúmbrate a leer siempre las Secciones 2, 8, 10 y 13 de la HDS antes de abrir un reactivo nuevo.',
          sources: [
            ['BCN Ley Chile · D.S. N° 57/2019 (MINSAL)', 'https://www.bcn.cl/leychile/navegar?idNorma=1155986'],
            ['UNECE · Sistema Globalmente Armonizado (SGA / GHS)', 'https://unece.org/about-ghs'],
            ['OSHA · Hazard Communication Standard', 'https://www.osha.gov/hazcom'],
          ],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf103-u1-q1',
        domain: 'Conocimiento',
        question: 'En la jerarquía de controles de exposición química, ¿cuál barrera ocupa la última línea de defensa (menor eficacia preventiva)?',
        options: [
          'Controles de ingeniería (campana extractora)',
          'Sustitución del reactivo peligroso',
          'Equipos de protección personal (EPP)',
          'Eliminación de la sustancia',
        ],
        correct: 2,
        explanation: 'Los EPP no eliminan el peligro ambiental ni protegen a terceros; se aplican siempre como complemento final después de eliminación, sustitución, ingeniería y controles administrativos.',
      },
      {
        id: 'qf103-u1-q2',
        domain: 'Interpretación',
        question: 'Según el formato estandarizado SGA / NCh 2245 de 16 secciones, ¿qué sección informa las incompatibilidades químicas y condiciones a evitar?',
        options: ['Sección 3', 'Sección 10', 'Sección 12', 'Sección 14'],
        correct: 1,
        explanation: 'La Sección 10 (Estabilidad y reactividad) especifica materiales incompatibles, estabilidad química y reacciones peligrosas.',
      },
      {
        id: 'qf103-u1-q3',
        domain: 'Cálculo',
        question: 'Un armario guarda 1 bidón de 20 L y 4 frascos de 2,5 L. Si se exige retener el mayor valor entre 110 % del recipiente mayor y 10 % del total, ¿cuál es la capacidad mínima de contención secundaria?',
        options: ['3 L', '11 L', '20 L', '22 L'],
        correct: 3,
        explanation: 'El total es 30 L (10 % = 3 L), mientras que 110 % del envase mayor (20 L) equivale a 22 L. Se adopta el mayor: 22 L.',
      },
      {
        id: 'qf103-u1-q4',
        domain: 'Conocimiento',
        question: 'En las etiquetas del Sistema Globalmente Armonizado (SGA), las indicaciones H3xx se refieren a:',
        options: [
          'Peligros físicos (inflamabilidad o explosión)',
          'Peligros para la salud humana',
          'Consejos de prudencia de almacenamiento',
          'Peligros para el medio ambiente acuático únicamente',
        ],
        correct: 1,
        explanation: 'Las frases H se dividen en H2xx (peligros físicos), H3xx (peligros para la salud) y H4xx (peligros ambientales).',
      },
      {
        id: 'qf103-u1-q5',
        domain: 'Caso aplicado',
        question: 'Para preparar una dilución de ácido sulfúrico concentrado en el laboratorio, ¿cuál es la técnica segura y por qué?',
        options: [
          'Agregar agua lentamente sobre el ácido para disolver primero los iones',
          'Agregar el ácido lentamente sobre el agua con agitación, para disipar la exotermia en una mayor masa de agua',
          'Mezclar ambos de golpe dentro de un matraz aforado cerrado',
          'Calentar previamente el ácido antes de verter agua',
        ],
        correct: 1,
        explanation: 'Al verter lentamente el ácido sobre un volumen mayor de agua con agitación, el calor liberado se absorbe en toda la masa acuosa, evitando ebullición instantánea y proyecciones corrosivas.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 2 · SEMANAS 5–8
  // =========================================================================
  {
    unitNumber: 2,
    weeks: 'Semanas 5–8',
    title: 'Metrología, material volumétrico, balanzas y preparación de soluciones',
    summary:
      'Domina las operaciones cuantitativas básicas de todo laboratorio químico: uso y verificación gravimétrica de balanzas y material volumétrico Clase A/B, lectura correcta del menisco y cálculos rigurosos de preparación y dilución de soluciones.',
    chapters: [
      {
        title: 'Balanzas analíticas, material volumétrico Clase A/B y calibración gravimétrica',
        lesson: {
          goal: 'Diferenciar material volumétrico graduado de aforado y marcas TD/TC, operar correctamente balanzas analíticas evitando errores por convección o humedad, y verificar el volumen real de una pipeta o matraz mediante calibración gravimétrica.',
          opening:
            'Un resultado analítico jamás es más confiable que la pesada o la medición de volumen que lo originó. Antes de culpar a un método químico o a un reactivo, el analista verifica la precisión real de sus balanzas, pipetas y matraces aforados.',
          sections: [
            [
              'Balanzas granatarias versus balanzas analíticas',
              'La balanza granataria (precisión típica ±0,01 g a ±0,1 g) sirve para pesadas preparativas donde no se exige exactitud analítica. La balanza analítica (resolución habitual 0,1 mg = 0,0001 g) se emplea para patrones primarios, muestras gravimétricas y preparaciones de concentración exacta.',
              'Para obtener lecturas fiables en balanza analítica se exige: nivelación mediante burbuja de aire, mesa antivibratoria, puertas laterales cerradas durante la lectura, pesada siempre por diferencia o tarando un recipiente limpio y seco (nunca sobre el platillo desnudo), temperatura de equilibrio (los objetos calientes generan corrientes de convección ascendentes que hacen subestimar la masa aparente) y uso de pinzas o papel para evitar transferir grasa o humedad de los dedos.',
            ],
            [
              'Material volumétrico: clasificación TD vs TC y Clase A vs Clase B',
              'El material de vidrio volumétrico se fabrica para dos usos distintos: «TC» (To Contain / Contener, marcado habitualmente como «In»): contiene exactamente el volumen nominal, como el matraz aforado; y «TD» (To Deliver / Verter, marcado como «Ex»): entrega exactamente el volumen nominal dejando una fina película adherida a la pared interna, como pipetas aforadas y buretas. Por eso, la última gota retenida en la punta de una pipeta aforada TD jamás debe soplarse.',
              'La Clase A garantiza tolerancias aproximadamente la mitad de estrechas que la Clase B y suele incluir certificado o número de lote trazable. En cambio, vasos precipitados, matraces Erlenmeyer y probetas son instrumentos de volumen aproximado y NO sustituyen a pipetas aforadas ni matraces aforados en análisis cuantitativo.',
            ],
            [
              'Lectura de menisco, error de paralaje y temperatura de referencia',
              'La mayoría del material volumétrico está calibrado a 20 °C. Los líquidos acuosos forman un menisco cóncavo debido a la adhesión al vidrio: la lectura correcta se realiza ubicando la línea de los ojos EXACTAMENTE a la altura horizontal de la base inferior del menisco (en líquidos oscuros opacos puede leerse el borde superior con criterio consistente). Mirar desde arriba o desde abajo introduce error de paralaje.',
              'Nunca debe calentarse un matraz aforado ni una pipeta calibrada en estufa a alta temperatura: la dilatación térmica permanente altera el volumen calibrado del vidrio borosilicatado.',
            ],
            [
              'Verificación gravimétrica de material volumétrico',
              'La exactitud de una pipeta o bureta se verifica midiendo la masa m de agua ultrapura entregada a temperatura conocida T y convirtiendo con la densidad real del agua ρ(T): V_real = m / ρ(T). A 20,0 °C, la densidad del agua líquida pura es aproximadamente 0,9982 g/mL (en metrología de alta precisión también se corrige por empuje del aire).',
            ],
          ],
          table: {
            caption: 'Comparación operativa del material volumétrico habitual de laboratorio',
            rows: [
              ['Instrumento', 'Marca / Tipo', 'Exactitud y uso correcto'],
              ['Matraz aforado', 'TC (In) · Clase A/B', 'Alta exactitud; prepara soluciones de volumen final fijo'],
              ['Pipeta aforada (volumétrica)', 'TD (Ex) · Clase A/B', 'Alta exactitud para transferir un único volumen fijo (no soplar)'],
              ['Bureta', 'TD (Ex) · Clase A/B', 'Alta exactitud; entrega volúmenes variables en titulaciones'],
              ['Probeta / Vaso precipitado', 'Aproximado / Referencial', 'Baja exactitud; trasvases preliminares y preparación no crítica'],
            ],
          },
          examples: [
            [
              'Verificación gravimétrica de una pipeta aforada de 10,00 mL Clase A',
              [
                'Se transfiere una descarga de agua ultrapura a 20,0 °C (ρ = 0,9982 g/mL) dentro de un pesafiltro tarado. Masa registrada: m = 9,968 g.',
                'Calculamos el volumen real entregado: V_real = m / ρ = 9,968 g / 0,9982 g/mL = 9,986 mL.',
                'Error sistemático (sesgo): V_real − V_nominal = 9,986 − 10,000 = −0,014 mL (error relativo −0,14 %).',
                'Como la tolerancia típica Clase A para pipetas de 10 mL es ±0,02 mL y |−0,014| ≤ 0,020, la pipeta cumple la especificación.',
              ],
            ],
            [
              'Estimación orientativa de la masa mínima en balanza analítica',
              [
                'Una balanza analítica presenta desviación estándar de repetibilidad s = 0,10 mg (0,00010 g) determinada con una pesa de prueba.',
                'Para mantener una incertidumbre relativa aproximada 2s / m ≤ 0,1 % (0,001), despejamos m ≥ (2s) / 0,001 = 2000 × s.',
                'Sustituyendo: m_min = 2000 × 0,10 mg = 200 mg = 0,2000 g.',
                'Interpretación: pesar 5 mg de patrón en esa balanza dispararía la incertidumbre relativa al 4 %, comprometiendo toda la estandarización.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Error por pesar un crisol recién retirado de la estufa',
            context:
              'Un analista retira un crisol a 105 °C de la estufa y lo coloca directamente en la balanza analítica sin enfriarlo en desecador, observando que la lectura aumenta progresivamente durante dos minutos.',
            analysis:
              'El aire caliente alrededor del crisol asciende creando una corriente de convección que empuja ligeramente el platillo hacia arriba, reduciendo la masa aparente. Al enfriarse el crisol, la corriente disminuye y la lectura deriva al alza.',
            decision:
              'Permitir siempre que los crisoles y pesafiltros alcancen temperatura ambiente dentro de un desecador con agente desecante antes de registrar su masa.',
          },
          commonErrors: [
            [
              'Soplar la gota remanente en la punta de una pipeta aforada TD',
              'La calibración TD (Ex) ya descuenta esa gota retenida. Soplarla introduce un volumen adicional en exceso (error sistemático positivo).',
            ],
            [
              'Usar una probeta o vaso precipitado para aforar un patrón primario',
              'Los vasos de precipitado tienen errores de ±5 % o más; las soluciones patrón requieren matraz aforado Clase A.',
            ],
            [
              'Enrasar mirando el menisco en ángulo oblicuo',
              'Produce error de paralaje: mirar desde arriba lee un volumen mayor al real; mirar desde abajo lee un volumen menor.',
            ],
          ],
          practice: [
            [
              'Una pipeta aforada de 25,00 mL descarga 24,915 g de agua a 20,0 °C (ρ = 0,9982 g/mL). Calcule su volumen real y error relativo.',
              'V_real = 24,915 / 0,9982 = 24,960 mL. Error absoluto = −0,040 mL; error relativo = (−0,040 / 25,00) × 100 = −0,16 %.',
            ],
            [
              '¿Qué significa que un matraz aforado tenga impresa la marca «TC 20 °C» o «In 20 °C»?',
              'Significa «To Contain» (para contener): el matraz contiene exactamente su volumen nominal cuando el menisco toca la línea de aforo a 20 °C.',
            ],
            [
              '¿Por qué no debe secarse material volumétrico Clase A en estufa a 120 °C?',
              'El calentamiento elevado produce expansión e histéresis térmica del vidrio borosilicatado, pudiendo desplazar permanentemente su volumen calibrado fuera de tolerancia.',
            ],
          ],
          unitSummary:
            'La confiabilidad cuantitativa nace de usar correctamente balanzas analíticas equilibradas y material volumétrico Clase A respetando las marcas TC/TD, la lectura del menisco y la verificación gravimétrica.',
          takeaway: 'Las pipetas TD nunca se soplan, los objetos nunca se pesan calientes y el volumen real siempre puede verificarse con m / ρ(T).',
          feedback: 'Asegúrate de verificar siempre la marca «In» (TC) o «Ex» (TD) y la tolerancia ±mL grabada en el vidrio.',
          sources: [
            ['OpenStax · Chemistry 2e (Cap. 3 Soluciones y composición)', 'https://openstax.org/books/chemistry-2e/pages/3-composition-of-substances-and-solutions'],
            ['NIST · Technical Note 1297 (Measurement Uncertainty)', 'https://www.nist.gov/pml/nist-technical-note-1297'],
          ],
        },
      },
      {
        title: 'Preparación y dilución de soluciones analíticas y ácidos concentrados',
        lesson: {
          goal: 'Calcular masas y volúmenes exactos para preparar soluciones en molaridad (M), porcentajes (% m/m, % m/v, % v/v) y ppm considerando pureza comercial y densidad, y ejecutar diluciones seriadas aplicando C₁V₁ = C₂V₂.',
          opening:
            'Preparar una solución de concentración exacta —ya sea NaOH 0,1 M, una solución fisiológica 0,9 % m/v o una curva patrón en ppm— exige integrar estequiometría, pureza de la etiqueta, densidad de ácidos concentrados y técnica de aforo.',
          sections: [
            [
              'Unidades de concentración de uso cotidiano en química y farmacia',
              'La molaridad (M = mol de soluto / L de solución) es la unidad predilecta para estequiometría y titulaciones. En análisis de trazas y control ambiental/farmacéutico abundan las partes por millón (ppm ≈ mg de soluto / L de solución acuosa diluida, equivalente a μg/mL).',
              'En farmacia galénica y clínica son ubicuos los porcentajes: % m/m (g soluto / 100 g solución), % m/v (g soluto / 100 mL solución) y % v/v (mL soluto / 100 mL solución). El volumen siempre se refiere al total de la SOLUCIÓN final, jamás al volumen de solvente añadido antes de disolver.',
            ],
            [
              'Cálculo desde reactivos sólidos considerando pureza e hidratación',
              'Cuando un reactivo sólido tiene pureza comercial P (expresada como fracción decimal, por ejemplo 0,980 para 98,0 %), la masa comercial que debe pesarse se obtiene dividiendo la masa pura teórica entre la pureza: m_comercial = m_pura / P.',
              'Si el sólido es un hidrato (por ejemplo, CuSO₄·5H₂O), debe utilizarse obligatoriamente la masa molar completa de la sal hidratada en el cálculo de moles. Si el reactivo es higroscópico (como NaOH en lentejas), absorbe humedad y CO₂ atmosférico, por lo que no es patrón primario y su solución debe estandarizarse posteriormente.',
            ],
            [
              'Preparación de soluciones a partir de ácidos concentrados',
              'Los ácidos minerales comerciales (HCl, H₂SO₄, HNO₃) se venden en concentración % m/m con densidad ρ conocida. Su molaridad aproximada se calcula como: C_conc = (% m/m × ρ_g/mL × 10) / MM, donde el factor 10 proviene de convertir (g/100 g) × (1000 mL/L).',
              'Para preparar un volumen V₂ a concentración deseada C₂ se aplica la conservación de moles C₁V₁ = C₂V₂. En la técnica práctica se coloca primero agua destilada en el matraz (aprox. la mitad del volumen), se añade lentamente el ácido concentrado medido bajo campana, se agita, se deja ENFRIAR hasta temperatura ambiente (20 °C) y recién entonces se enrasa hasta la marca de aforo.',
            ],
            [
              'Diluciones seriadas y buena práctica de aforo',
              'Cuando el volumen V₁ calculado resulta demasiado pequeño para medirse con exactitud (por ejemplo, 0,05 mL con pipeta convencional), se realiza una dilución en etapas (dilución seriada), preparando primero una solución intermedia. Antes de enrasar un matraz aforado, el sólido debe estar completamente disuelto; luego se añade solvente hasta casi la marca, se ajusta gota a gota con pipeta Pasteur sin mojar el cuello superior, se tapa y se invierte repetidamente (≥ 15 veces) para homogeneizar.',
            ],
          ],
          table: {
            caption: 'Unidades de concentración y relación operativa para preparar un volumen V (L o mL)',
            rows: [
              ['Unidad', 'Definición exacta', 'Fórmula práctica de preparación'],
              ['Molaridad (M)', 'mol soluto / L solución', 'm (g) = (M × V_L × MM) / pureza_frac'],
              ['% m/v', 'g soluto / 100 mL solución', 'm (g) = (% m/v × V_mL) / 100'],
              ['ppm (acuoso diluido)', 'mg soluto / L solución (μg/mL)', 'm (mg) = ppm × V_L'],
              ['Dilución (C₁ → C₂)', 'Moles o masa de soluto constantes', 'V₁ = (C₂ × V₂) / C₁ (mismas unidades)'],
            ],
          },
          examples: [
            [
              'Preparación de NaOH 0,1000 M corrigiendo por pureza comercial',
              [
                'Calcular la masa necesaria para preparar 250,0 mL de NaOH 0,1000 M a partir de lentejas de pureza 98,0 % (MM = 40,00 g/mol).',
                'Moles requeridos: n = 0,1000 mol/L × 0,2500 L = 0,02500 mol.',
                'Masa pura de NaOH: m_pura = 0,02500 mol × 40,00 g/mol = 1,000 g.',
                'Corrección por pureza: m_comercial = 1,000 g / 0,980 = 1,0204 g ≈ 1,020 g. Nota analítica: esta solución será aproximada y requerirá estandarización frente a patrón primario (KHP).',
              ],
            ],
            [
              'Preparación de 500,0 mL de HCl 0,200 M desde HCl concentrado',
              [
                'Datos de etiqueta: HCl 37,0 % m/m, densidad ρ = 1,18 g/mL, MM = 36,46 g/mol.',
                'Molaridad del ácido concentrado: C₁ = (37,0 × 1,18 × 10) / 36,46 = 436,6 / 36,46 = 11,975 M ≈ 12,0 M.',
                'Aplicamos C₁V₁ = C₂V₂: V₁ = (0,200 M × 500,0 mL) / 11,975 M = 100,0 / 11,975 = 8,35 mL.',
                'Procedimiento seguro: bajo campana extractora, verter lentamente 8,35 mL de HCl concentrado sobre ~250 mL de agua destilada en el matraz, agitar, enfriar a 20 °C, enrasar a 500,0 mL y homogeneizar.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Error de aforar antes de disolver y sin homogeneizar',
            context:
              'Un grupo prepara 100,0 mL de solución patrón de KCl pesando el sólido en vaso, transfiriéndolo al matraz aforado, completando con agua hasta la línea de enrase y tomando una alícuota inmediata del cuello sin invertir el matraz.',
            analysis:
              'La concentración tomada de la parte superior será drásticamente inferior a la nominal debido a la estratificación de densidad. Además, si el sólido se disuelve después del enrase o si hubo efecto térmico, el volumen final cambia.',
            decision:
              'Disolver completamente el sólido antes de alcanzar el cuello, dejar equilibrar a 20 °C, ajustar el menisco exactamente a la línea y tapar e invertir el matraz suavemente unas 15–20 veces antes de tomar cualquier alícuota.',
          },
          commonErrors: [
            [
              'Multiplicar por la pureza en vez de dividir por la pureza',
              'Si un reactivo tiene 98 % de pureza necesitas MÁS masa comercial, no menos. Siempre divide la masa pura teórica entre la pureza en fracción decimal (0,98).',
            ],
            [
              'Interpretar «500 mL de solución» como «agregar 500 mL de agua al sólido»',
              'El sólido ocupa volumen; debe disolverse primero en menos volumen y luego aforarse hasta completar exactamente 500,0 mL de solución.',
            ],
            [
              'Mezclar unidades en C₁V₁ = C₂V₂ (por ejemplo mL con L)',
              'Verifica que C₁ y C₂ compartan la misma unidad de concentración y que V₁ y V₂ compartan la misma unidad de volumen.',
            ],
          ],
          practice: [
            [
              '¿Cuántos gramos de NaCl puro (MM = 58,44 g/mol) se requieren para preparar 500,0 mL de solución salina 0,9 % m/v, y cuál es su molaridad aproximada?',
              'Masa: (0,9 g / 100 mL) × 500,0 mL = 4,50 g. Molaridad: (4,50 / 58,44) / 0,5000 = 0,07700 / 0,5000 = 0,154 M.',
            ],
            [
              '¿Qué volumen de una solución madre de 1000 ppm debe pipetearse para preparar 100,0 mL de estándar de 25,0 ppm?',
              'Por C₁V₁ = C₂V₂: V₁ = (25,0 × 100,0) / 1000 = 2,50 mL.',
            ],
            [
              'Calcule la molaridad del ácido sulfúrico comercial (96,0 % m/m, ρ = 1,84 g/mL, MM = 98,08 g/mol).',
              'C = (96,0 × 1,84 × 10) / 98,08 = 1766,4 / 98,08 = 18,01 M ≈ 18,0 M.',
            ],
          ],
          unitSummary:
            'Preparar soluciones analíticas requiere convertir con rigor entre molaridad, porcentajes y ppm, corregir por pureza y densidad comercial, enfriar tras reacciones exotérmicas y homogeneizar siempre el matraz aforado.',
          takeaway: 'Para corregir pureza divide la masa teórica por la pureza decimal; en diluciones usa C₁V₁ = C₂V₂ con unidades homogéneas.',
          feedback: 'Revisa siempre si tu etiqueta indica sal anhidra o hidratada antes de buscar la masa molar.',
          sources: [
            ['OpenStax · Chemistry 2e (Cap. 3 Soluciones)', 'https://openstax.org/books/chemistry-2e/pages/3-composition-of-substances-and-solutions'],
            ['OpenStax · Chemistry 2e (4.3 Estequiometría)', 'https://openstax.org/books/chemistry-2e/pages/4-3-reaction-stoichiometry'],
          ],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf103-u2-q1',
        domain: 'Conocimiento',
        question: '¿Cómo debe tratarse la última gota retenida en la punta de una pipeta aforada marcada como TD (Ex)?',
        options: [
          'Debe soplarse siempre con la propipeta',
          'No debe soplarse porque la calibración TD ya la descuenta',
          'Debe enjuagarse con agua caliente dentro del matraz',
          'Solo se sopla si se trabaja a 25 °C',
        ],
        correct: 1,
        explanation: 'Las pipetas TD (To Deliver / Ex) están calibradas para verter el volumen nominal dejando una película y gota remanente en la punta.',
      },
      {
        id: 'qf103-u2-q2',
        domain: 'Cálculo',
        question: 'Una pipeta de 10,00 mL entrega 9,968 g de agua a 20,0 °C (ρ = 0,9982 g/mL). ¿Cuál es el volumen real entregado?',
        options: ['9,950 mL', '9,968 mL', '9,986 mL', '10,018 mL'],
        correct: 2,
        explanation: 'V_real = m / ρ = 9,968 / 0,9982 = 9,986 mL (sesgo de −0,014 mL, dentro de tolerancia Clase A ±0,02 mL).',
      },
      {
        id: 'qf103-u2-q3',
        domain: 'Cálculo',
        question: 'Para preparar 250,0 mL de NaOH 0,1000 M (MM = 40,00 g/mol) con lentejas al 98,0 % de pureza, ¿qué masa comercial debe pesarse aproximadamente?',
        options: ['0,980 g', '1,000 g', '1,020 g', '1,050 g'],
        correct: 2,
        explanation: 'Masa pura = 0,1000 × 0,2500 × 40,00 = 1,000 g. Dividiendo por la pureza decimal: 1,000 / 0,980 = 1,020 g.',
      },
      {
        id: 'qf103-u2-q4',
        domain: 'Cálculo',
        question: '¿Qué volumen de un estándar de 1000 ppm se necesita para preparar 100,0 mL de solución de 25,0 ppm?',
        options: ['0,25 mL', '2,50 mL', '4,00 mL', '25,0 mL'],
        correct: 1,
        explanation: 'Por conservación de masa C₁V₁ = C₂V₂: V₁ = (25,0 × 100,0) / 1000 = 2,50 mL.',
      },
      {
        id: 'qf103-u2-q5',
        domain: 'Caso aplicado',
        question: '¿Por qué un crisol caliente recién salido de estufa muestra una masa aparente inferior a su masa real en la balanza analítica?',
        options: [
          'Porque la gravedad disminuye al aumentar la temperatura',
          'Porque las corrientes ascendentes de convección empujan el platillo hacia arriba',
          'Porque la porcelana se descompone a 105 °C',
          'Porque la balanza cambia automáticamente a unidades de volumen',
        ],
        correct: 1,
        explanation: 'El aire caliente alrededor del objeto sube generando una fuerza ascendente de convección que subestima la masa real; se debe enfriar en desecador.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 3 · SEMANAS 9–12
  // =========================================================================
  {
    unitNumber: 3,
    weeks: 'Semanas 9–12',
    title: 'Análisis gravimétrico y volumétrico clásico (titulaciones)',
    summary:
      'Desarrolla los dos pilares del análisis químico cuantitativo clásico: gravimetría (precipitación, digestión, secado a peso constante y factor gravimétrico) y volumetría (patrones primarios, estandarización, punto de equivalencia, indicadores y retrovaloraciones).',
    chapters: [
      {
        title: 'Análisis gravimétrico por precipitación y volatilización',
        lesson: {
          goal: 'Describir las etapas críticas de la gravimetría por precipitación para obtener cristales puros y filtrables, aplicar el criterio de peso constante y calcular porcentajes de analito mediante el factor gravimétrico.',
          opening:
            'La gravimetría es uno de los métodos más exactos de la química analítica porque mide directamente una propiedad absoluta —la masa— sin requerir curvas de calibración instrumentales. Su éxito depende de la pureza estequiométrica del sólido pesado.',
          sections: [
            [
              'Gravimetría por precipitación versus volatilización',
              'En gravimetría por precipitación el analito en solución se convierte cuantitativamente en un compuesto poco soluble, puro y de estequiometría conocida, el cual se separa, lava, seca o calcina y pesa. En gravimetría por volatilización el componente de interés (habitualmente agua de humedad o CO₂) se elimina mediante calentamiento controlado y se cuantifica por pérdida de masa de la muestra o ganancia de masa en un absorbedor.',
            ],
            [
              'Control de sobresaturación relativa y digestión del precipitado',
              'La morfología cristalina del precipitado depende de la sobresaturación relativa de von Weimarn: SSR = (Q − S) / S, donde Q es la concentración instantánea del reactivo mezclado y S la solubilidad en equilibrio. Valores altos de SSR favorecen la nucleación masiva produciendo precipitados coloidales difíciles de filtrar; valores bajos favorecen el crecimiento cristalino.',
              'Para reducir SSR se precipita en soluciones diluidas, calientes, agregando el precipitante lentamente con agitación constante y controlando el pH. Posteriormente se realiza la digestión (envejecimiento en el licor madre caliente), que disuelve microcristales más solubles y recristaliza partículas mayores y más puras (maduración de Ostwald), minimizando oclusiones y adsorción superficial (coprecipitación).',
            ],
            [
              'Filtración, lavado y secado/calcinación a peso constante',
              'El precipitado se separa mediante papel filtro sin cenizas o crisol de vidrio sinterizado/Gooch, se lava con pequeñas porciones de solución diluida (a menudo con electrolito volátil para evitar peptización de coloides) y se seca en estufa (105–130 °C) o se calcina en mufla (600–1000 °C). El secado se repite alternando ciclos de enfriamiento en desecador y pesada hasta lograr «peso constante»: habitualmente dos pesadas consecutivas difieren en ≤ 0,5 mg (o ≤ 0,0005 g).',
            ],
            [
              'Cálculo mediante factor gravimétrico (FG)',
              'El factor gravimétrico relaciona la masa de analito buscado con la masa del precipitado pesado manteniendo el balance estequiométrico exacto del elemento común: FG = (a × MM_analito) / (b × MM_precipitado), donde a y b igualan los moles del elemento común en ambos compuestos. Así, m_analito = m_precipitado × FG, y % analito = (m_analito / m_muestra) × 100.',
            ],
          ],
          table: {
            caption: 'Factores gravimétricos clásicos de uso frecuente en análisis químico',
            rows: [
              ['Analito buscado', 'Forma pesada', 'Relación estequiométrica / Factor gravimétrico (FG)'],
              ['Cl⁻ (35,453 g/mol)', 'AgCl (143,32 g/mol)', '1 : 1 → 35,453 / 143,32 = 0,24737'],
              ['SO₄²⁻ (96,06 g/mol)', 'BaSO₄ (233,39 g/mol)', '1 : 1 → 96,06 / 233,39 = 0,41159'],
              ['Fe (55,845 g/mol)', 'Fe₂O₃ (159,69 g/mol)', '2 : 1 → (2 × 55,845) / 159,69 = 0,69942'],
            ],
          },
          examples: [
            [
              'Determinación gravimétrica de sulfato como BaSO₄',
              [
                'Una muestra de 0,5000 g se trata con exceso de BaCl₂, obteniéndose tras digestión, filtrado, lavado y calcinación a peso constante 0,6418 g de BaSO₄ puro (MM = 233,39 g/mol). Calcular el % de SO₄²⁻ (MM = 96,06 g/mol).',
                'Factor gravimétrico: FG = 96,06 / 233,39 = 0,41159 g SO₄²⁻ / g BaSO₄.',
                'Masa de analito: m(SO₄²⁻) = 0,6418 g × 0,41159 = 0,26416 g.',
                'Porcentaje en la muestra: % SO₄²⁻ = (0,26416 / 0,5000) × 100 = 52,83 % m/m.',
              ],
            ],
            [
              'Pérdida por secado (gravimetría por volatilización)',
              [
                'Un crisol seco y vacío pesa 21,4520 g. Con muestra farmacéutica húmeda pesa 23,9520 g. Tras secado a 105 °C hasta peso constante y enfriamiento en desecador pesa 23,7145 g.',
                'Masa de muestra húmeda: m_muestra = 23,9520 − 21,4520 = 2,5000 g.',
                'Masa de agua perdida: m_agua = 23,9520 − 23,7145 = 0,2375 g.',
                'Porcentaje de humedad: % H = (0,2375 / 2,5000) × 100 = 9,50 % m/m.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Coprecipitación en determinación gravimétrica de sulfato',
            context:
              'Un estudiante vierte todo el reactivo BaCl₂ concentrado de una sola vez sobre una solución fría de sulfato, filtra inmediatamente sin digestión y obtiene un filtrado turbio y resultados erróneamente altos.',
            analysis:
              'El vertido rápido en frío eleva la sobresaturación relativa SSR, produciendo microcristales que atraviesan el filtro (pérdida de masa) y atrapan impurezas como BaCl₂ u otros iones (oclusión, exceso de masa).',
            decision:
              'Repetir agregando BaCl₂ diluido gota a gota sobre la solución caliente ácida con agitación vigorosa, digerir en caliente para promover crecimiento cristalino y comprobar con unas gotas adicionales que la precipitación fue completa.',
          },
          commonErrors: [
            [
              'Omitir el coeficiente estequiométrico en el factor gravimétrico',
              'Al determinar Fe desde Fe₂O₃, cada mol de Fe₂O₃ contiene 2 mol de Fe: olvidar el factor 2 divide el resultado real a la mitad.',
            ],
            [
              'Concluir que un sólido está seco tras una sola pesada',
              'La única evidencia operativa de secado completo es alcanzar peso constante (diferencia ≤ 0,5 mg entre ciclos sucesivos de calentamiento y enfriamiento en desecador).',
            ],
            [
              'Lavar un precipitado coloidal únicamente con agua pura',
              'El agua pura puede remover los contraiones estabilizantes y redispersar el precipitado en forma coloidal (peptización), haciendo que atraviese el papel filtro.',
            ],
          ],
          practice: [
            [
              'Una muestra de 0,4000 g genera 0,2866 g de AgCl seco (MM = 143,32 g/mol). Calcule el % de Cl⁻ (MM = 35,453 g/mol) en la muestra.',
              'FG = 35,453 / 143,32 = 0,24737. m(Cl⁻) = 0,2866 × 0,24737 = 0,07090 g. % Cl⁻ = (0,07090 / 0,4000) × 100 = 17,72 %.',
            ],
            [
              'En dos secados consecutivos, un crisol con muestra pesa 23,7152 g y luego 23,7145 g. ¿Se cumple el criterio clásico de peso constante Δm ≤ 0,5 mg?',
              'Δm = |23,7152 − 23,7145| = 0,0007 g = 0,7 mg. Como 0,7 mg > 0,5 mg, NO se cumple aún: se requiere al menos un ciclo adicional de secado y enfriamiento en desecador.',
            ],
            [
              'Escriba el factor gravimétrico para calcular Fe (MM = 55,845) a partir de Fe₂O₃ (MM = 159,69).',
              'FG = (2 × 55,845) / 159,69 = 111,69 / 159,69 = 0,69942 g Fe / g Fe₂O₃.',
            ],
          ],
          unitSummary:
            'La gravimetría alcanza exactitud primaria controlando la sobresaturación relativa, la digestión cristalina, el secado a peso constante en desecador y el factor gravimétrico estequiométricamente balanceado.',
          takeaway: 'En gravimetría la pureza cristalina manda: precipita caliente y lento, digiere, seca hasta Δm ≤ 0,5 mg y balancea el factor gravimétrico.',
          feedback: 'Verifica siempre en el factor gravimétrico que el átomo común aparezca con el mismo número de moles arriba y abajo.',
          sources: [
            ['LibreTexts · Analytical Chemistry 2.1 (Harvey) — Gravimetric Methods', 'https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Analytical_Chemistry_2.1_by_David_Harvey/Analytical_Chemistry_2.1_(Harvey)/08%3A_Gravimetric_Methods'],
            ['OpenStax · Chemistry 2e (4.5 Quantitative Chemical Analysis)', 'https://openstax.org/books/chemistry-2e/pages/4-5-quantitative-chemical-analysis'],
          ],
        },
      },
      {
        title: 'Volumetría ácido-base: patrones primarios, estandarización e indicadores',
        lesson: {
          goal: 'Diferenciar patrones primarios de secundarios, ejecutar el cálculo de estandarización de soluciones titulantes, distinguir punto de equivalencia de punto final, seleccionar indicadores ácido-base apropiados y resolver retrovaloraciones.',
          opening:
            'La volumetría (titulación) cuantifica un analito midiendo el volumen exacto de un reactivo valorante de concentración conocida que reacciona estequiométricamente con él. Es rápida, reproducible y central en el control de calidad de materias primas farmacéuticas.',
          sections: [
            [
              'Requisitos de una reacción volumétrica y de un patrón primario',
              'Para servir en titulación, una reacción debe ser rápida, completa (constante de equilibrio grande), de estequiometría definida sin reacciones secundarias y contar con un método claro de detección del punto final. Un patrón primario (como ftalato ácido de potasio KHP o carbonato de sodio anhidro Na₂CO₃) debe poseer alta pureza (≥ 99,9 %), estabilidad frente al aire y la humedad, no ser higroscópico, tener masa molar elevada (minimiza el error relativo de pesada) y ser soluble en el medio de titulación.',
              'El NaOH sólido absorbe agua y CO₂ atmosféricos (formando Na₂CO₃), y el HCl concentrado pierde vapor de HCl; por tanto ninguno es patrón primario y sus soluciones deben estandarizarse antes de cada serie analítica.',
            ],
            [
              'Punto de equivalencia versus punto final y error de titulación',
              'El punto de equivalencia es el instante teórico donde los moles de titulante añadidos igualan estequiométricamente los moles de analito presentes. El punto final es el instante experimental en que se observa el cambio físico (viraje de color de un indicador o salto de potencial en un pH-metro). La diferencia entre ambos volúmenes (V_final − V_equivalencia) define el error de titulación, el cual se controla mediante selección adecuada del indicador y una titulación de blanco.',
            ],
            [
              'Selección de indicadores ácido-base según la curva de titulación',
              'Un indicador ácido-base es un ácido o base orgánico débil cuya forma protonada y desprotonada exhiben colores distintos. Su intervalo de viraje útil se ubica aproximadamente en pK_In ± 1. En una titulación ácido fuerte–base fuerte el salto de pH es amplio (pH ≈ 4–10), admitiendo tanto fenolftaleína como anaranjado de metilo.',
              'En cambio, en ácido débil + base fuerte (por ejemplo, ácido acético con NaOH), la sal formada es básica y el punto de equivalencia se sitúa sobre pH 7 (≈ 8,7); por tanto se requiere fenolftaleína (viraje 8,2–10,0). Para base débil + ácido fuerte (p. ej. NH₃ o Na₂CO₃ con HCl), el punto de equivalencia es ácido y se emplea un indicador ácido como anaranjado de metilo (3,1–4,4) o verde de bromocresol.',
            ],
            [
              'Técnica en bureta y retrovaloraciones (titulación por retorno)',
              'Antes de cargar la bureta, esta se acondiciona (purga) con pequeñas porciones del valorante, se llena eliminando completamente las burbujas de aire en la punta y se registra el menisco inicial al 0,01 mL más cercano. Cerca del punto final se añade gota a gota (o fracciones de gota lavando la pared del Erlenmeyer con agua destilada). Cuando la reacción directa es lenta o el analito es insoluble (como antiácidos de CaCO₃), se emplea retrovaloración: se agrega un exceso conocido de titulante y se valora el remanente con un segundo valorante estandarizado.',
            ],
          ],
          table: {
            caption: 'Criterio de selección de indicador ácido-base según tipo de titulación',
            rows: [
              ['Sistema de titulación', 'pH en equivalencia', 'Indicador apropiado (rango de viraje)'],
              ['Ácido fuerte + Base fuerte', 'pH = 7,0', 'Azul de bromotimol (6,0–7,6) o fenolftaleína (8,2–10,0)'],
              ['Ácido débil + Base fuerte', 'pH > 7 (ej. ~8,7)', 'Fenolftaleína (8,2–10,0)'],
              ['Base débil + Ácido fuerte', 'pH < 7 (ej. ~4–5)', 'Anaranjado de metilo (3,1–4,4) o rojo de metilo (4,4–6,2)'],
            ],
          },
          examples: [
            [
              'Estandarización de NaOH frente a ftalato ácido de potasio (KHP)',
              [
                'Se pesan 0,5106 g de KHP seco (patrón primario monoprótico, MM = 204,22 g/mol) y se titulan hasta el primer tono rosa pálido persistente consumiendo 24,80 mL de NaOH.',
                'Moles de KHP: n(KHP) = 0,5106 g / 204,22 g/mol = 0,0025002 mol.',
                'Como la reacción es 1:1, n(NaOH) = 0,0025002 mol.',
                'Molaridad exacta: M(NaOH) = 0,0025002 mol / 0,02480 L = 0,1008 M.',
              ],
            ],
            [
              'Cuantificación de ácido acético en vinagre comercial',
              [
                'Una alícuota de 5,00 mL de vinagre se titula con el NaOH 0,1008 M recién estandarizado, gastando 33,20 mL hasta punto final con fenolftaleína.',
                'Moles de CH₃COOH (reacción 1:1): n = 0,03320 L × 0,1008 mol/L = 0,0033466 mol.',
                'Masa de ácido acético (MM = 60,05 g/mol): m = 0,0033466 × 60,05 = 0,20096 g.',
                'Concentración % m/v: (0,20096 g / 5,00 mL) × 100 = 4,02 % m/v.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Burbuja de aire atrapada en la punta de la bureta durante el ensayo',
            context:
              'Un analista inicia una titulación con una burbuja de aire visible bajo la llave de la bureta. Durante la adición, la burbuja se desprende y sale por la punta.',
            analysis:
              'El menisco desciende ocupando el volumen vacío que antes contenía aire, registrándose un volumen leído V_final falsamente ALTO sin que ese volumen real de titulante haya reaccionado con el analito. Como consecuencia, se sobrestima la masa de analito (o se subestima la molaridad al estandarizar).',
            decision:
              'Descartar esa réplica, purgar la bureta dejando fluir un chorro rápido para eliminar toda burbuja antes de anotar el volumen inicial, y repetir al menos por triplicado.',
          },
          commonErrors: [
            [
              'Elegir anaranjado de metilo para titular un ácido débil con NaOH',
              'Virará prematuramente a pH ~4 mucho antes del punto de equivalencia (~8,7), generando un error sistemático enorme por defecto.',
            ],
            [
              'Olvidar la relación estequiométrica 2:1 al estandarizar HCl con Na₂CO₃',
              'Un mol de Na₂CO₃ consume DOS moles de HCl (Na₂CO₃ + 2 HCl → 2 NaCl + H₂O + CO₂). Omitir el factor 2 reduce a la mitad la molaridad calculada.',
            ],
            [
              'Enrasar la bureta exactamente en 0,00 mL arriesgando derrames innecesarios',
              'No es obligatorio partir de 0,00 mL; basta leer con exactitud el menisco inicial en cualquier marca calibrada y restar V_final − V_inicial.',
            ],
          ],
          practice: [
            [
              '¿Qué volumen de HCl 0,1000 M se requiere para titular completamente 0,2120 g de Na₂CO₃ anhidro (MM = 105,99 g/mol, relación 2 HCl : 1 Na₂CO₃)?',
              'n(Na₂CO₃) = 0,2120 / 105,99 = 0,002000 mol. Moles de HCl = 2 × 0,002000 = 0,004000 mol. Volumen = 0,004000 / 0,1000 = 0,04000 L = 40,00 mL.',
            ],
            [
              'En una retrovaloración se agregan 50,00 mL de HCl 0,1000 M a una muestra y el exceso se titula con 18,40 mL de NaOH 0,1000 M. ¿Cuántos mmol de HCl consumió la muestra?',
              'Total HCl agregado = 50,00 × 0,1000 = 5,000 mmol. HCl en exceso = 18,40 × 0,1000 = 1,840 mmol. HCl consumido por la muestra = 5,000 − 1,840 = 3,160 mmol.',
            ],
            [
              '¿Por qué el hidróxido de sodio (NaOH) en lentejas NO califica como patrón primario?',
              'Porque es altamente higroscópico (absorbe agua atmosférica) y reacciona con el CO₂ ambiental formando carbonato de sodio, impidiendo conocer su masa pura exacta por simple pesada.',
            ],
          ],
          unitSummary:
            'La volumetría clásica exige estandarizar valorantes secundarios con patrones primarios, alinear el rango de viraje del indicador con el pH del punto de equivalencia y controlar rigurosamente la estequiometría y el purgado de la bureta.',
          takeaway: 'Usa fenolftaleína para ácido débil + base fuerte, verifica siempre la estequiometría (1:1 vs 2:1) y purga las burbujas antes de leer.',
          feedback: 'En retrovaloraciones escribe primero un balance claro de mmol totales = mmol consumidos + mmol en exceso.',
          sources: [
            ['OpenStax · Chemistry 2e (4.5 Quantitative Chemical Analysis)', 'https://openstax.org/books/chemistry-2e/pages/4-5-quantitative-chemical-analysis'],
            ['LibreTexts · Analytical Chemistry (Propagation & Titrations)', 'https://chem.libretexts.org/Ancillary_Materials/Worksheets/Worksheets%3A_Analytical_Chemistry_II/Propagation_of_Uncertainty_and_Titrations'],
          ],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf103-u3-q1',
        domain: 'Cálculo',
        question: 'El factor gravimétrico (FG) para expresar hierro (Fe = 55,845 g/mol) a partir de Fe₂O₃ (159,69 g/mol) es:',
        options: ['0,3497', '0,6994', '1,4298', '2,8595'],
        correct: 1,
        explanation: 'Cada mol de Fe₂O₃ aporta 2 moles de Fe: FG = (2 × 55,845) / 159,69 = 111,69 / 159,69 = 0,6994.',
      },
      {
        id: 'qf103-u3-q2',
        domain: 'Conocimiento',
        question: '¿Cuál de las siguientes condiciones favorece obtener precipitados cristalinos grandes y puros en gravimetría?',
        options: [
          'Precipitar en frío y de golpe para aumentar la sobresaturación relativa',
          'Agregar reactivo precipitante diluido lentamente en caliente y realizar digestión posterior',
          'Lavar el precipitado únicamente con agua fría sin electrólito',
          'Filtrar inmediatamente tras la primera turbidez',
        ],
        correct: 1,
        explanation: 'Bajar la sobresaturación relativa (solución diluida, caliente, adición lenta) y digerir el precipitado favorece el crecimiento cristalino y reduce la coprecipitación.',
      },
      {
        id: 'qf103-u3-q3',
        domain: 'Cálculo',
        question: 'Se valoran 0,5106 g de KHP (MM = 204,22 g/mol, 1:1) consumiendo 24,80 mL de NaOH. La molaridad exacta del NaOH es:',
        options: ['0,0984 M', '0,1008 M', '0,1025 M', '0,2016 M'],
        correct: 1,
        explanation: 'n(KHP) = 0,5106 / 204,22 = 0,0025002 mol. M(NaOH) = 0,0025002 / 0,02480 = 0,1008 M.',
      },
      {
        id: 'qf103-u3-q4',
        domain: 'Interpretación',
        question: 'Al titular ácido acético (ácido débil) con NaOH (base fuerte), ¿qué indicador es el más adecuado y por qué?',
        options: [
          'Anaranjado de metilo (3,1–4,4), porque el punto de equivalencia es ácido',
          'Fenolftaleína (8,2–10,0), porque la sal formada es básica y la equivalencia supera pH 7',
          'Cualquier indicador sirve porque todas las titulaciones equivalen a pH 7,0',
          'Ninguno, solo funciona con gravimetría',
        ],
        correct: 1,
        explanation: 'El acetato formado hidroliza dando un pH alcalino (~8,7) en el punto de equivalencia, coincidiendo con el rango de viraje de la fenolftaleína.',
      },
      {
        id: 'qf103-u3-q5',
        domain: 'Caso aplicado',
        question: 'En una retrovaloración se agregan 50,00 mL de HCl 0,1000 M a una muestra antiácida y el exceso consume 18,40 mL de NaOH 0,1000 M. ¿Cuántos mmol de HCl reaccionaron con la muestra?',
        options: ['1,840 mmol', '3,160 mmol', '5,000 mmol', '6,840 mmol'],
        correct: 1,
        explanation: 'HCl total = 5,000 mmol; HCl sobrante = 1,840 mmol; HCl consumido por la muestra = 5,000 − 1,840 = 3,160 mmol.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 4 · SEMANAS 13–16
  // =========================================================================
  {
    unitNumber: 4,
    weeks: 'Semanas 13–16',
    title: 'Cifras significativas, estadística básica y propagación de incertidumbre',
    summary:
      'Cierra el semestre transformando datos crudos en resultados científicamente reportables: exactitud y precisión, cifras significativas, desviación estándar, criterio Q de Dixon, propagación de error e incertidumbre combinada/expandida según GUM y NIST.',
    chapters: [
      {
        title: 'Exactitud, precisión, cifras significativas, estadística descriptiva y prueba Q de Dixon',
        lesson: {
          goal: 'Distinguir errores sistemáticos y aleatorios, aplicar reglas de cifras significativas sin redondeo prematuro, calcular media, desviación estándar muestral (s) y coeficiente de variación (CV%), y evaluar datos atípicos con la prueba Q de Dixon.',
          opening:
            'Un número sin unidades ni indicación de dispersión o incertidumbre es incompleto en ciencias experimentales. Dos estudiantes pueden obtener el mismo promedio y diferir drásticamente en la confiabilidad de sus mediciones.',
          sections: [
            [
              'Exactitud versus precisión y clasificación de errores',
              'La exactitud (veracidad) indica cuán cerca se ubica una medición o promedio respecto al valor verdadero o certificado; está afectada por errores sistemáticos (sesgo), que desplazan todos los resultados en la misma dirección (por ejemplo, balanza descalibrada, blanco omitido o indicador mal elegido) y suelen detectarse con estándares certificados o métodos independientes.',
              'La precisión (repetibilidad/reproducibilidad) mide la concordancia o cercanía entre réplicas independientes bajo las mismas condiciones; refleja los errores aleatorios (fluctuaciones inevitables de lectura, ruido instrumental, pequeñas variaciones ambientales), que se reducen en su efecto sobre la media promediando más réplicas (s / √n).',
            ],
            [
              'Reglas de cifras significativas y redondeo diferido',
              'Las cifras significativas incluyen todos los dígitos ciertos más el primer dígito estimado. Los ceros a la izquierda nunca son significativos (0,0042 tiene 2 c.s.); los ceros intermedios y los ceros finales tras coma decimal sí lo son (2,50 tiene 3 c.s.).',
              'En sumas y restas el resultado conserva el menor número de DECIMALES; en multiplicaciones y divisiones conserva el menor número de CIFRAS SIGNIFICATIVAS. Regla de oro en laboratorio: durante cálculos intermedios conserva al menos 1 o 2 dígitos extra (guard digits) y redondea únicamente el resultado final.',
            ],
            [
              'Estadísticos de tendencia central y dispersión en réplicas',
              'Para n mediciones x₁, x₂, …, xₙ, la media muestral es x̄ = (∑ xᵢ) / n. La desviación estándar muestral mide la dispersión con n − 1 grados de libertad (corrección de Bessel): s = √[∑(xᵢ − x̄)² / (n − 1)]. La desviación estándar relativa o coeficiente de variación es CV% = (s / |x̄|) × 100 %.',
              'El error absoluto frente a un valor de referencia μ es e_abs = x̄ − μ y el error relativo porcentual es e_rel = [(x̄ − μ) / μ] × 100 %.',
            ],
            [
              'Detección responsable de valores atípicos: prueba Q de Dixon',
              'Para muestras pequeñas (3 ≤ n ≤ 10), la prueba Q de Dixon evalúa si el valor extremo sospechoso (x_s) difiere significativamente del resto. Tras ordenar los datos de menor a mayor, Q_calc = |x_s − x_vecino| / (x_max − x_min). Si Q_calc > Q_crítico (tabla al 95 % de confianza, p. ej. 0,710 para n = 5), existe evidencia estadística para rechazar el dato.',
              'Advertencia científica fundamental: un criterio estadístico jamás reemplaza el cuaderno de laboratorio. Si existe una causa física comprobada (derrame, burbuja), el dato se descarta y se documenta; jamás se eliminan réplicas únicamente para mejorar el CV%.',
            ],
          ],
          table: {
            caption: 'Comparación entre error sistemático y error aleatorio en química analítica',
            rows: [
              ['Característica', 'Error sistemático (sesgo)', 'Error aleatorio (dispersión)'],
              ['Propiedad afectada', 'Exactitud / veracidad', 'Precisión / repetibilidad'],
              ['Signo y comportamiento', 'Magnitud y signo reproducibles', 'Oscila al azar (positivo/negativo)'],
              ['Cómo detectarlo', 'Estándar certificado, blanco o calibración', 'Réplicas independientes (s, CV%)'],
              ['Cómo reducirlo', 'Calibrar equipos y corregir el método', 'Promediar mayor número de réplicas (s/√n)'],
            ],
          },
          examples: [
            [
              'Cálculo completo de media, desviación estándar muestral y CV%',
              [
                'Cinco alícuotas de una pipeta entregan: 10,02; 9,98; 10,05; 9,95 y 10,00 mL.',
                'Media: x̄ = (10,02 + 9,98 + 10,05 + 9,95 + 10,00) / 5 = 50,00 / 5 = 10,00 mL.',
                'Cuadrados de desviaciones (xᵢ − 10,00)²: 0,0004 + 0,0004 + 0,0025 + 0,0025 + 0 = 0,0058 mL².',
                'Varianza muestral (n − 1 = 4): s² = 0,0058 / 4 = 0,00145 mL² ⇒ s = √0,00145 = 0,03808 ≈ 0,038 mL.',
                'Coeficiente de variación: CV% = (0,03808 / 10,00) × 100 = 0,38 %.',
              ],
            ],
            [
              'Aplicación de la prueba Q de Dixon (n = 5, 95 % de confianza)',
              [
                'Valores ordenados de una valoración: [10,12; 10,15; 10,17; 10,18; 10,36] mL. Sospechoso: 10,36 mL.',
                'Rango total: x_max − x_min = 10,36 − 10,12 = 0,24 mL.',
                'Brecha al vecino más cercano: |10,36 − 10,18| = 0,18 mL.',
                'Q_calc = 0,18 / 0,24 = 0,750. Comparando con Q_crítico (n = 5, 95 %) = 0,710: como 0,750 > 0,710, el dato 10,36 mL es estadísticamente atípico; se revisa el cuaderno y se documenta su rechazo.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Resultados muy precisos pero inexactos por error sistemático',
            context:
              'Un equipo valora una solución certificada de HCl 0,1000 M obteniendo 0,0942; 0,0941; 0,0943 y 0,0942 M (CV% ≈ 0,09 %).',
            analysis:
              'La altísima concordancia entre réplicas indica precisión excelente (error aleatorio mínimo). Sin embargo, la media (0,0942 M) presenta un error relativo de −5,80 % respecto a 0,1000 M, evidenciando un sesgo sistemático significativo (por ejemplo, una bureta mal graduada, un factor de pureza omitido o una solución contaminada con CO₂).',
            decision:
              'No confiar únicamente en un CV% bajo: auditar los estándares primarios, revisar la calibración del material volumétrico y correr una titulación de blanco antes de emitir un informe analítico.',
          },
          commonErrors: [
            [
              'Dividir por n en lugar de n − 1 al calcular desviación estándar de una muestra pequeña',
              'Para muestras experimentales se utiliza s con denominador n − 1 (grados de libertad); usar n subestima sistemáticamente la variabilidad real.',
            ],
            [
              'Redondear en cada paso intermedio de una secuencia de cálculos',
              'Introduce errores de redondeo acumulativos. Mantén dígitos adicionales en memoria y redondea únicamente al informar.',
            ],
            [
              'Confundir alta precisión (bajo CV%) con alta exactitud',
              'Se puede repetir un mismo error sistemático con enorme consistencia sin acercarse al valor verdadero.',
            ],
          ],
          practice: [
            [
              'Informe el resultado con cifras significativas correctas para: (a) 12,45 + 0,8; y (b) 2,50 × 0,0042.',
              '(a) 12,45 + 0,8 = 13,25 → 13,3 (menor cantidad de decimales: 1). (b) 2,50 × 0,0042 = 0,0105 → 0,011 (menor cantidad de cifras significativas: 2).',
            ],
            [
              'Una valoración entrega promedio 0,0992 M para un patrón certificado de 0,1000 M. Calcule el error absoluto y el error relativo porcentual.',
              'e_abs = 0,0992 − 0,1000 = −0,0008 M. e_rel = (−0,0008 / 0,1000) × 100 = −0,80 %.',
            ],
            [
              'Explique por qué una muestra de 3 réplicas muy cercanas puede seguir teniendo un sesgo importante.',
              'Porque las réplicas solo detectan dispersión aleatoria (precisión), no los sesgos constantes del método o equipo (exactitud).',
            ],
          ],
          unitSummary:
            'Reportar datos experimentales exige diferenciar exactitud de precisión, respetar cifras significativas con redondeo diferido, cuantificar dispersión con s y CV%, y aplicar pruebas de atípicos como Dixon con respaldo documental.',
          takeaway: 'Alta precisión no garantiza exactitud; conserva dígitos extra en el cálculo intermedio y documenta siempre cualquier dato descartado.',
          feedback: 'Antes de descartar una réplica sospechosa busca primero una causa experimental anotada en tu cuaderno.',
          sources: [
            ['LibreTexts · Propagation of Error & Significant Digits', 'https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Supplemental_Modules_(Analytical_Chemistry)/Quantifying_Nature/Significant_Digits/Propagation_of_Error'],
            ['NIST · Technical Note 1297', 'https://www.nist.gov/pml/nist-technical-note-1297'],
          ],
        },
      },
      {
        title: 'Propagación de incertidumbre (GUM Tipo A y Tipo B) e informe analítico',
        lesson: {
          goal: 'Evaluar componentes de incertidumbre Tipo A y Tipo B, propagar incertidumbres en sumas/restas, productos/cocientes y potencias mediante cuadratura, calcular la incertidumbre expandida U = k·u_c y redactar informes analíticos coherentes.',
          opening:
            'Cada operación de un análisis —pesar, diluir, titular— aporta una pequeña incertidumbre. La propagación de incertidumbre permite responder con rigor matemático cuál es el margen real de confianza del resultado final y qué paso conviene mejorar primero.',
          sections: [
            [
              'Concepto de incertidumbre: Tipo A versus Tipo B (GUM / NIST)',
              'De acuerdo con la Guía para la Expresión de la Incertidumbre de Medida (JCGM 100 / GUM) y NIST TN 1297, la incertidumbre estándar se clasifica por su método de evaluación: Tipo A proviene del análisis estadístico de mediciones repetidas (por ejemplo, desviación estándar de la media u_A = s / √n); Tipo B proviene de fuentes no estadísticas como certificados de calibración, tolerancias del fabricante de vidrio Clase A o constantes físicas tabuladas.',
              'Si un fabricante reporta una tolerancia límite ±a sin especificar nivel de confianza (distribución rectangular o uniforme), su incertidumbre estándar Tipo B es u_B = a / √3; si la distribución es triangular se divide por √6; y si el certificado entrega una incertidumbre expandida con k = 2 se divide por 2.',
            ],
            [
              'Reglas de propagación en cuadratura para magnitudes independientes',
              'Para variables independientes x, y con incertidumbres estándar u_x, u_y, las incertidumbres NO se suman linealmente (eso asume el peor caso simultáneo); se combinan en cuadratura (raíz de la suma de cuadrados):',
              '(1) Suma o resta (z = x ± y): se suman varianzas absolutas → u_z = √(u_x² + u_y²). (2) Producto o cociente (z = x·y o z = x/y): se suman varianzas relativas → u_z / |z| = √[(u_x/x)² + (u_y/y)²]. (3) Potencia (z = xⁿ): u_z / |z| = |n|·(u_x / |x|). En general, para cualquier función diferenciable z = f(x₁, …, xₖ), u_z² = ∑[(∂f/∂xᵢ)·uᵢ]² (enlace directo con las derivadas de QF-102 y QF-202).',
            ],
            [
              'Incertidumbre combinada, expandida y reglas de reporte',
              'Una vez obtenida la incertidumbre estándar combinada u_c, suele reportarse la incertidumbre expandida U = k·u_c. El factor de cobertura habitual k = 2 corresponde aproximadamente a un nivel de confianza del 95 % para distribución normal con suficientes grados de libertad.',
              'Al informar el resultado final (x ± U) se redondea la incertidumbre U a 1 o 2 cifras significativas y el valor medido x se redondea a la MISMA posición decimal que la última cifra de U, indicando siempre las unidades y el factor k utilizado (por ejemplo, «C = (0,1008 ± 0,0008) M; k = 2, ~95 %»).',
            ],
          ],
          table: {
            caption: 'Fórmulas fundamentales de propagación de incertidumbre (variables independientes)',
            rows: [
              ['Operación matemática', 'Expresión propagada', 'Magnitud que se combina'],
              ['Suma / Resta (z = x ± y)', 'u_z = √(u_x² + u_y²)', 'Incertidumbres absolutas (mismas unidades)'],
              ['Producto / Cociente (x·y o x/y)', 'u_z/|z| = √[(u_x/x)² + (u_y/y)²]', 'Incertidumbres relativas (adimensionales)'],
              ['Potencia (z = xⁿ)', 'u_z/|z| = |n|·(u_x/|x|)', 'Incertidumbre relativa multiplicada por |n|'],
              ['Multiplicar por constante c (z = c·x)', 'u_z = |c|·u_x', 'La constante exacta escala u linealmente'],
            ],
          },
          examples: [
            [
              'Propagación en volumen entregado por bureta y cálculo de densidad',
              [
                'Parte A (Resta en bureta): V_inicial = (0,15 ± 0,02) mL y V_final = (24,85 ± 0,02) mL. Volumen entregado V = 24,85 − 0,15 = 24,70 mL. Incertidumbre: u_V = √(0,02² + 0,02²) = √0,0008 = 0,0283 ≈ 0,03 mL ⇒ (24,70 ± 0,03) mL.',
                'Parte B (Cociente densidad ρ = m / V): m = (10,000 ± 0,002) g y V = (10,00 ± 0,02) mL ⇒ ρ = 1,000 g/mL.',
                'Relativas: u_m/m = 0,002/10,000 = 0,0002 (0,02 %); u_V/V = 0,02/10,00 = 0,0020 (0,20 %).',
                'Combinada: u_ρ/ρ = √(0,0002² + 0,0020²) = √(4,04×10⁻⁶) = 0,00201 ⇒ u_ρ ≈ 0,002 g/mL. Nota clave: la medición de volumen aporta el 99 % de la varianza total.',
              ],
            ],
            [
              'Construcción del informe final con incertidumbre expandida (k = 2)',
              [
                'Una estandarización entrega M = 0,1008 M con incertidumbre estándar combinada u_c = 0,00038 M.',
                'Multiplicamos por el factor de cobertura k = 2 (~95 % de confianza): U = 2 × 0,00038 = 0,00076 M.',
                'Redondeando U a 1 cifra significativa obtenemos 0,0008 M (cuarto decimal). El valor central 0,1008 ya llega al cuarto decimal.',
                'Informe correcto: «Concentración de NaOH = (0,1008 ± 0,0008) mol/L (k = 2, nivel de confianza aproximado 95 %)».',
              ],
            ],
          ],
          applicationCase: {
            title: 'Identificación del cuello de botella de incertidumbre en un presupuesto metrológico',
            context:
              'Un laboratorio intenta reducir la incertidumbre en el cálculo de densidad ρ = m / V invirtiendo en una microbalanza mucho más cara, manteniendo una pipeta vieja de ±0,02 mL para medir 10,00 mL.',
            analysis:
              'Al analizar las contribuciones al cuadrado en la propagación, la varianza relativa de la masa es (0,0002)² = 4 × 10⁻⁸, mientras que la del volumen es (0,0020)² = 4 × 10⁻⁶ (100 veces mayor).',
            decision:
              'La microbalanza no mejorará perceptiblemente la incertidumbre total de ρ. La inversión eficiente consiste en mejorar la etapa limitante (reemplazar o calibrar el material volumétrico o aumentar el volumen medido).',
          },
          commonErrors: [
            [
              'Sumar linealmente las incertidumbres en vez de combinarlas en cuadratura',
              'Para variables independientes, u_z = √(u_x² + u_y²), nunca u_x + u_y (salvo que estén completamente correlacionadas en el mismo sentido).',
            ],
            [
              'Reportar exceso de decimales incoherentes entre valor central e incertidumbre',
              'Escribir «12,3456 ± 0,02» carece de sentido metrológico: si el segundo decimal ya es incierto, el tercero y cuarto no son confiables. Informe «12,35 ± 0,02».',
            ],
            [
              'Aplicar la regla de suma a un producto o viceversa',
              'Sumas/restas propagan incertidumbres ABSOLUTAS; productos/cocientes propagan incertidumbres RELATIVAS.',
            ],
          ],
          practice: [
            [
              'Si el lado de un cubo es L = (2,00 ± 0,02) cm, calcule el volumen V = L³ y su incertidumbre propagada u_V.',
              'V = 2,00³ = 8,00 cm³. Error relativo de L = 0,02 / 2,00 = 0,01 (1 %). Por regla de potencia: u_V / V = 3 × 0,01 = 0,03 (3 %) ⇒ u_V = 8,00 × 0,03 = 0,24 cm³. Resultado: (8,00 ± 0,24) cm³.',
            ],
            [
              'Clasifique como incertidumbre Tipo A o Tipo B: (a) desviación estándar de la media de 5 titulaciones; (b) tolerancia ±0,02 mL del certificado del fabricante.',
              '(a) Tipo A (evaluación estadística de mediciones repetidas). (b) Tipo B (información técnica externa / certificado; con distribución rectangular se usa u = 0,02 / √3 ≈ 0,012 mL).',
            ],
            [
              'Redondee correctamente el informe «12,3456 ± 0,0234» primero a 2 cifras significativas en U y luego a 1 cifra significativa en U.',
              'Con 2 c.s. en U: 12,346 ± 0,023. Con 1 c.s. en U: 12,35 ± 0,02.',
            ],
          ],
          unitSummary:
            'El análisis moderno de datos integra incertidumbres Tipo A y Tipo B propagadas en cuadratura, priorizando la variable dominante y reportando siempre valor central, incertidumbre expandida, unidades y factor de cobertura k.',
          takeaway: 'En productos/cocientes domina la mayor incertidumbre relativa al cuadrado; alinea siempre los decimales del resultado con su incertidumbre.',
          feedback: 'Construir un presupuesto sencillo de contribuciones cuadráticas te mostrará de inmediato qué instrumento conviene mejorar.',
          sources: [
            ['BIPM / JCGM 100 · Guide to the Expression of Uncertainty in Measurement (GUM)', 'https://www.bipm.org/en/committees/jc/jcgm/publications'],
            ['LibreTexts · Analytical Chemistry II (Harvey) — Propagation of Uncertainty', 'https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Analytical_Chemistry_Volume_II_(Harvey)/7%3A_Appendix/7.2%3A_Propagation_of_Uncertainty'],
            ['NIST · Technical Note 1297', 'https://www.nist.gov/pml/nist-technical-note-1297'],
          ],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf103-u4-q1',
        domain: 'Cálculo',
        question: 'Cinco descargas de pipeta registran 10,02; 9,98; 10,05; 9,95 y 10,00 mL. ¿Cuál es aproximadamente la desviación estándar muestral (s) y el CV%?',
        options: [
          's ≈ 0,038 mL; CV% ≈ 0,38 %',
          's ≈ 0,034 mL; CV% ≈ 0,34 %',
          's ≈ 0,050 mL; CV% ≈ 0,50 %',
          's ≈ 0,0015 mL; CV% ≈ 0,015 %',
        ],
        correct: 0,
        explanation: 'Media = 10,00 mL; suma de cuadrados = 0,0058; varianza (n−1 = 4) = 0,00145; s = √0,00145 ≈ 0,038 mL; CV% = 0,38 %.',
      },
      {
        id: 'qf103-u4-q2',
        domain: 'Cálculo',
        question: 'En los datos ordenados [10,12; 10,15; 10,17; 10,18; 10,36] (n = 5, Q_crítico 95 % = 0,710), ¿cuál es Q_calc para el valor 10,36?',
        options: ['0,500 (se conserva)', '0,750 (es atípico estadístico)', '0,625 (se conserva)', '0,833 (es atípico)'],
        correct: 1,
        explanation: 'Q_calc = |10,36 − 10,18| / (10,36 − 10,12) = 0,18 / 0,24 = 0,750 > 0,710, indicando dato atípico al 95 %.',
      },
      {
        id: 'qf103-u4-q3',
        domain: 'Cálculo',
        question: 'Una bureta registra V_inicial = (0,15 ± 0,02) mL y V_final = (24,85 ± 0,02) mL. ¿Cuál es el volumen entregado y su incertidumbre propagada en cuadratura?',
        options: ['(24,70 ± 0,04) mL', '(24,70 ± 0,03) mL', '(24,70 ± 0,02) mL', '(25,00 ± 0,03) mL'],
        correct: 1,
        explanation: 'V = 24,85 − 0,15 = 24,70 mL. En cuadratura: u_V = √(0,02² + 0,02²) = 0,0283 ≈ 0,03 mL.',
      },
      {
        id: 'qf103-u4-q4',
        domain: 'Interpretación',
        question: 'Al calcular ρ = m / V con m = (10,000 ± 0,002) g y V = (10,00 ± 0,02) mL, ¿qué etapa controla la incertidumbre de ρ?',
        options: [
          'Ambas contribuyen exactamente igual',
          'La masa m controla el 99 % de la varianza',
          'El volumen V controla cerca del 99 % de la varianza total',
          'Ninguna, porque ρ es adimensional',
        ],
        correct: 2,
        explanation: 'La incertidumbre relativa de V (0,20 %) es 10 veces mayor que la de m (0,02 %), por lo que su cuadrado es 100 veces mayor.',
      },
      {
        id: 'qf103-u4-q5',
        domain: 'Conocimiento',
        question: '¿Cómo se expresa correctamente la medición «12,3456 ± 0,0234» redondeando la incertidumbre a una sola cifra significativa?',
        options: ['12,346 ± 0,02', '12,35 ± 0,02', '12,3 ± 0,02', '12,3456 ± 0,02'],
        correct: 1,
        explanation: 'Con una cifra significativa U = 0,02 (centésimas), por lo que el valor central también debe redondearse a las centésimas: 12,35 ± 0,02.',
      },
    ],
  },
];

// =========================================================================
// EVALUACIÓN FINAL SEMESTRAL · QF-103 (12 preguntas integradoras)
// =========================================================================
export const QF103_FINAL_EXAM: EvalQuestion[] = [
  {
    id: 'qf103-final-q1',
    domain: 'Conocimiento',
    question: 'En la jerarquía de controles de laboratorio químico, ¿qué orden va de MAYOR a MENOR eficacia preventiva?',
    options: [
      'EPP → Ingeniería → Administrativo → Sustitución',
      'Eliminación → Sustitución → Ingeniería → Administrativo → EPP',
      'Administrativo → EPP → Ingeniería → Eliminación',
      'Sustitución → EPP → Eliminación → Ingeniería',
    ],
    correct: 1,
    explanation: 'La jerarquía prioriza suprimir o reemplazar el peligro en la fuente antes de aislarlo (ingeniería), normarlo (administrativo) y proteger al individuo (EPP).',
  },
  {
    id: 'qf103-final-q2',
    domain: 'Caso aplicado',
    question: '¿Por qué jamás se deben mezclar restos de diclorometano (halogenado) con etanol y acetona (no halogenados) en un mismo bidón de residuos?',
    options: [
      'Porque se forma sal de mesa instantáneamente',
      'Porque contamina toda la partida como residuo halogenado especial de alto riesgo y costo de eliminación',
      'Porque el etanol disuelve el vidrio borosilicatado',
      'Porque los solventes halogenados se desechan en el desagüe común',
    ],
    correct: 1,
    explanation: 'Los residuos halogenados generan subproductos ácidos/tóxicos durante la incineración y deben segregarse estrictamente desde el origen.',
  },
  {
    id: 'qf103-final-q3',
    domain: 'Interpretación',
    question: 'Según la estructura de 16 secciones del SGA / D.S. 57/2019, ¿qué secciones consultaría para conocer primeros auxilios (1) y disposición de residuos (2)?',
    options: ['Sección 1 y Sección 9', 'Sección 4 y Sección 13', 'Sección 2 y Sección 10', 'Sección 5 y Sección 14'],
    correct: 1,
    explanation: 'La Sección 4 detalla primeros auxilios y la Sección 13 establece consideraciones para eliminación/disposición de residuos.',
  },
  {
    id: 'qf103-final-q4',
    domain: 'Cálculo',
    question: 'Si una balanza analítica tiene repetibilidad s = 0,10 mg, ¿qué masa mínima aproximada evita exceder 2s/m ≤ 0,1 %?',
    options: ['20 mg', '100 mg', '200 mg', '1000 mg'],
    correct: 2,
    explanation: 'Despejando m ≥ 2000 × s = 2000 × 0,10 mg = 200 mg (0,2000 g).',
  },
  {
    id: 'qf103-final-q5',
    domain: 'Cálculo',
    question: 'Calcule la molaridad del ácido clorhídrico concentrado comercial (37,0 % m/m, ρ = 1,18 g/mL, MM = 36,46 g/mol).',
    options: ['6,0 M', '10,1 M', '12,0 M', '18,0 M'],
    correct: 2,
    explanation: 'C = (37,0 × 1,18 × 10) / 36,46 = 436,6 / 36,46 = 11,975 M ≈ 12,0 M.',
  },
  {
    id: 'qf103-final-q6',
    domain: 'Cálculo',
    question: 'Para preparar 500,0 mL de HCl 0,200 M usando HCl concentrado (11,975 M), ¿qué volumen de ácido concentrado debe medirse aproximadamente?',
    options: ['4,18 mL', '8,35 mL', '12,0 mL', '16,7 mL'],
    correct: 1,
    explanation: 'Por C₁V₁ = C₂V₂: V₁ = (0,200 × 500,0) / 11,975 = 100 / 11,975 = 8,35 mL (agregado siempre sobre agua bajo campana).',
  },
  {
    id: 'qf103-final-q7',
    domain: 'Cálculo',
    question: 'Una muestra de 0,5000 g produce 0,6418 g de BaSO₄ puro (MM = 233,39 g/mol). ¿Cuál es el % de SO₄²⁻ (MM = 96,06 g/mol)?',
    options: ['26,42 %', '41,16 %', '52,83 %', '64,18 %'],
    correct: 2,
    explanation: 'FG = 96,06 / 233,39 = 0,41159. m(SO₄²⁻) = 0,6418 × 0,41159 = 0,26416 g. % SO₄²⁻ = (0,26416 / 0,5000) × 100 = 52,83 %.',
  },
  {
    id: 'qf103-final-q8',
    domain: 'Cálculo',
    question: 'Una alícuota de 5,00 mL de vinagre consume 33,20 mL de NaOH 0,1008 M. ¿Cuál es el % m/v de ácido acético (MM = 60,05 g/mol)?',
    options: ['2,01 % m/v', '3,35 % m/v', '4,02 % m/v', '5,00 % m/v'],
    correct: 2,
    explanation: 'n = 0,03320 × 0,1008 = 0,0033466 mol. m = 0,0033466 × 60,05 = 0,20096 g. % m/v = (0,20096 / 5,00) × 100 = 4,02 %.',
  },
  {
    id: 'qf103-final-q9',
    domain: 'Caso aplicado',
    question: 'Si queda una burbuja de aire en la punta de la bureta y se libera durante una estandarización de NaOH con KHP, ¿cómo afecta el cálculo?',
    options: [
      'Se lee un volumen mayor al real y la molaridad calculada del NaOH resulta falsamente baja',
      'Se lee un volumen menor al real y la molaridad resulta falsamente alta',
      'No afecta porque el aire reacciona con el indicador',
      'Solo afecta a la gravimetría por volatilización',
    ],
    correct: 0,
    explanation: 'El volumen fantasma de la burbuja se suma al volumen leído en el denominador (M = n / V), subestimando la molaridad real del NaOH.',
  },
  {
    id: 'qf103-final-q10',
    domain: 'Cálculo',
    question: 'Expresando con cifras significativas correctas el producto 2,50 × 0,0042, el resultado es:',
    options: ['0,01', '0,011', '0,0105', '0,01050'],
    correct: 1,
    explanation: '0,0042 posee 2 cifras significativas y 2,50 posee 3. El producto exacto es 0,0105; redondeado a 2 c.s. queda 0,011.',
  },
  {
    id: 'qf103-final-q11',
    domain: 'Cálculo',
    question: 'Un cubo tiene lado L = (2,00 ± 0,02) cm. Propagando el error en V = L³, ¿cuál es su volumen e incertidumbre?',
    options: ['(8,00 ± 0,02) cm³', '(8,00 ± 0,08) cm³', '(8,00 ± 0,24) cm³', '(8,00 ± 0,60) cm³'],
    correct: 2,
    explanation: 'El error relativo en L es 1 %; por potencia 3, u_V / V = 3 × 1 % = 3 %. Como V = 8,00 cm³, u_V = 0,24 cm³.',
  },
  {
    id: 'qf103-final-q12',
    domain: 'Interpretación',
    question: '¿Qué diferencia a una incertidumbre Tipo A de una Tipo B según la guía GUM / NIST?',
    options: [
      'Tipo A solo aplica a masas y Tipo B solo a volúmenes',
      'Tipo A se obtiene estadísticamente de mediciones repetidas; Tipo B proviene de fuentes externas como certificados o tolerancias',
      'Tipo A representa errores graves y Tipo B errores aleatorios',
      'Tipo B siempre es mayor que Tipo A',
    ],
    correct: 1,
    explanation: 'Según JCGM 100 (GUM), la incertidumbre Tipo A se evalúa por métodos estadísticos (repetibilidad), mientras la Tipo B usa información previa o certificados.',
  },
];

export const QF103_ALL_LESSONS: Lesson[] = QF103_UNITS.flatMap(u =>
  u.chapters.map(c => c.lesson),
);
