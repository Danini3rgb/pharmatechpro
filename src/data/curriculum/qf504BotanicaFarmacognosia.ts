import type { UniversityUnit } from './quimicaFarmaciaTrack';
import type { Lesson } from './lessons';
import type { EvalQuestion } from './unitSemesterAssessments';

const SRC_WHO_HERBAL: [string, string] = [
  'OMS — Quality control methods for herbal materials (2011, ISBN 9789241500739)',
  'https://www.who.int/publications/i/item/9789241500739',
];
const SRC_OPENSTAX_PLANT: [string, string] = [
  'OpenStax Biology 2e — Section 30.1: The Plant Body',
  'https://openstax.org/books/biology-2e/pages/30-1-the-plant-body',
];
const SRC_KEW_POWO: [string, string] = [
  'Royal Botanic Gardens, Kew — Plants of the World Online (POWO)',
  'https://powo.science.kew.org/',
];
const SRC_ISP_PORTAL: [string, string] = [
  'Instituto de Salud Pública de Chile (ISP / ANAMED) — Portal oficial',
  'https://www.ispch.gob.cl/',
];
const SRC_ISP_NORM: [string, string] = [
  'ISP Chile — Normativa ANAMED',
  'https://ispch.cl/normativa-anamed/',
];
const SRC_ISP_NT133: [string, string] = [
  'ISP Chile — Norma Técnica N° 133: Listado de Medicamentos Herbarios Tradicionales',
  'https://www.ispch.cl/wp-content/uploads/2024/08/NT-133-Listado-Medicamentos-Herbarios.pdf',
];

export const QF504_UNITS: UniversityUnit[] = [
  // =========================================================================
  // UNIDAD 1 — Semanas 1–4: Fundamentos de botánica farmacéutica
  // =========================================================================
  {
    unitNumber: 1,
    weeks: 'Semanas 1–4',
    title: 'Fundamentos de botánica farmacéutica',
    summary:
      'Taxonomía vegetal, nomenclatura binomial científica, familias de interés farmacognóstico, trazabilidad de la identidad, anatomía y morfología macroscópica y microscópica.',
    chapters: [
      {
        title: 'Cap. 1: Taxonomía vegetal, nomenclatura científica, familias botánicas, identificación de especies y trazabilidad de la identidad',
        lesson: {
          botanyVisual: 'plant_organs_compare',
          goal: 'Aplicar las reglas de la nomenclatura binomial científica, reconocer familias botánicas relevantes en farmacognosia y explicar por qué la trazabilidad taxonómica (voucher de herbario y bases de datos vigentes) evita confusiones y sustituciones de riesgo.',
          opening:
            'Toda cadena de calidad en productos naturales comienza con una pregunta aparentemente sencilla pero decisiva: ¿es realmente esta la especie vegetal correcta? Un nombre común puede agrupar varias especies en distintos países —incluso géneros tóxicos diferentes—; por ello la botánica farmacéutica exige precisión taxonómica y trazabilidad documental desde el origen.',
          sections: [
            [
              '1.1 Nomenclatura binomial y jerarquía taxonómica',
              'Siguiendo las reglas del Código Internacional de Nomenclatura para algas, hongos y plantas (ICN), cada especie recibe un nombre científico único compuesto por género (mayúscula inicial) y epíteto específico (minúscula), escritos en cursiva (p. ej., Peumus boldus Molina), seguido de la abreviatura o apellido del autor que describió válidamente el taxón. Incluir el autor resulta indispensable en farmacognosia para resolver homonimias y sinonimias históricas.',
              'Las categorías jerárquicas operativas van desde reino y división/filo hasta clase, orden, familia (terminación típica -aceae), género, especie y categorías infraespecíficas (subespecie, variedad y forma). Además, en química vegetal se emplea el término quimiotipo para distinguir individuos morfológicamente indistinguibles dentro de una misma especie que acumulan perfiles dominantes de metabolitos diferentes.',
            ],
            [
              '1.2 Bases taxonómicas vigentes y resolución de sinónimos',
              'La sistemática vegetal basada en filogenia molecular ha reclasificado numerosos géneros y familias. Herramientas de acceso abierto como Plants of the World Online (POWO) del Royal Botanic Gardens, Kew, permiten verificar si un nombre científico corresponde al nombre aceptado actual o a un sinónimo histórico, así como consultar la distribución nativa e introducida de la especie.',
              'En documentación farmacéutica (etiquetas, especificaciones y registros), citar tanto el nombre aceptado vigente como eventuales sinónimos farmacopeicos evita rechazos documentales o confusiones entre proveedores internacionales.',
            ],
            [
              '1.3 Familias botánicas de alta relevancia en farmacia',
              'Varias familias concentran especies ampliamente estudiadas por su composición química y morfología característica: Lamiaceae (tallos cuadrangulares, hojas opuestas, tricomas glandulares con aceites volátiles), Asteraceae (inflorescencias en capítulo), Fabaceae (fruto legumbre, diversidad de polifenoles y alcaloides), Apiaceae (umbelas, frutos con vitas oleíferas), Solanaceae (diversidad de alcaloides con potencial toxicidad grave) y Monimiaceae (donde se ubica el boldo nativo chileno, Peumus boldus).',
            ],
            [
              '1.4 Trazabilidad de la identidad: de la colecta al lote envasado',
              'La trazabilidad botánica vincula físicamente cada lote comercial con su identidad verificada: ubicación geográfica, altitud/clima, fecha y estado fenológico de cosecha, parte vegetal exacta utilizada (hoja, flor, raíz, corteza) y depósito de un ejemplar testigo de herbario (voucher) cuando se trata de estudios científicos o desarrollo de estándares de referencia.',
            ],
          ],
          table: {
            caption: 'Familias botánicas frecuentes en farmacognosia y rasgos diagnósticos generales',
            rows: [
              ['Familia', 'Caracteres morfológicos distintivos', 'Relevancia farmacognóstica general'],
              ['Lamiaceae', 'Tallo cuadrangular, hojas opuestas decusadas, aroma marcado.', 'Abundantes tricomas glandulares peltados con terpenos volátiles y ácidos fenólicos.'],
              ['Asteraceae', 'Inflorescencia en capítulo con flores liguladas y/o tubulosas.', 'Sesquiterpenos, lactonas sesquiterpénicas (posible alergenicidad) y flavonoides.'],
              ['Apiaceae', 'Inflorescencia en umbela; fruto esquizocarpo con vitas.', 'Aceites volátiles aromáticos; atención a especies altamente tóxicas de aspecto similar.'],
              ['Fabaceae', 'Hojas compuestas frecuentes; fruto en legumbre o vaina.', 'Isoflavonas, taninos, saponósidos y algunos géneros con alcaloides.'],
              ['Solanaceae', 'Corola frecuentemente gamopétala; anteras destacadas.', 'Presencia conocida de alcaloides potentes; exige máximo rigor de identificación y seguridad.'],
            ],
          },
          examples: [
            [
              'Auditoría de nomenclatura científica en una etiqueta ficticia',
              [
                'Un proveedor ficticio etiqueta una bolsa como "Manzanilla dulce, materia prima europea" sin nombre latino ni parte vegetal.',
                'Problema 1: el nombre común "manzanilla" puede referirse a Matricaria chamomilla L. (manzanilla alemana, Asteraceae), Chamaemelum nobile (L.) All. (manzanilla romana) u otras especies distintas.',
                'Problema 2: no indica si corresponde a capítulos florales (droga habitual) o tallos mezclados.',
                'Corrección requerida: exigir binomio latino + autoría verificada en POWO, familia, parte usada, origen, lote y certificado de identidad.',
              ],
            ],
            [
              'Cálculo de proporción de materia extraña en recepción de un lote ficticio',
              [
                'Se muestrean 250 g de hoja seca declarada de una especie modelo. Tras inspección macroscópica se separan 7,5 g de tallos gruesos no declarados y 2,5 g de fragmentos minerales/polvo ajeno.',
                'Masa total de materia extraña = 7,5 + 2,5 = 10,0 g.',
                'Porcentaje de materia extraña = (10,0 / 250) × 100 = 4,0 % m/m.',
                'Interpretación: si la especificación ficticia permite un máximo de 2,0 % m/m, el lote resulta NO conforme y requiere investigación documental/proveedor.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Caso educativo: confusión por nombre común en un mercado internacional',
            context:
              'Un distribuidor ficticio importa bajo el nombre popular "anís estrella" un lote con aroma atípico destinado a evaluación de calidad. La revisión botánica morfológica de los folículos detecta diferencias en forma y número de carpelos respecto al estándar de Illicium verum Hook.f.',
            analysis:
              'La similitud entre nombres comunes y rasgos macroscópicos superficiales ha generado históricamente contaminaciones y sustituciones graves entre especies de Illicium (algunas no comestibles ni seguras). Confiar solo en el nombre comercial impide detectar el peligro.',
            decision:
              'Bloquear el lote en cuarentena educativa, solicitar verificación taxonómica especializada (morfología + cromatografía/referencia), consultar nombres aceptados en Kew POWO y no liberar ni recomendar el producto sin identidad confirmada.',
          },
          commonErrors: [
            [
              'Escribir nombres científicos con mayúscula en el epíteto específico o sin distinguir cursivas.',
              'Cómo detectarlo: la forma correcta es Peumus boldus Molina (género con mayúscula, epíteto en minúscula, binomio en cursiva y autoría en redonda).',
            ],
            [
              'Suponer que dos plantas con el mismo nombre común comparten igual composición química y seguridad.',
              'Cómo detectarlo: un mismo nombre vernacular suele aplicarse a especies de géneros o familias diferentes según el país o región.',
            ],
            [
              'Omitir el estado fenológico o la parte anatómica al documentar la recolección.',
              'Cómo detectarlo: las raíces, hojas y flores de una misma especie presentan perfiles de metabolitos muy distintos e incluso efectos opuestos.',
            ],
          ],
          practice: [
            [
              '¿Qué ventaja científica aporta incluir el autor después del binomio latino en una monografía farmacéutica?',
              'Evita ambigüedades por homónimos (mismo binomio empleado históricamente por autores distintos para especies diferentes) y facilita rastrear la descripción taxonómica válida en bases como POWO.',
            ],
            [
              'En una muestra de 500 g de flores desecadas se hallan 15 g de materia vegetal ajena. Calcula el % m/m de materia extraña y explica su impacto si el límite máximo es 2,0 %.',
              '(15 / 500) × 100 = 3,0 % m/m. Excede el límite de 2,0 %, por lo que incumple la especificación de pureza macroscópica.',
            ],
            [
              'Define quimiotipo y explica por qué resulta relevante aunque la identificación morfológica sea correcta.',
              'Un quimiotipo es una subpoblación químicamente diferenciada dentro de una misma especie botánica. Dos individuos pueden verse idénticos al microscopio y, sin embargo, diferir drásticamente en sus metabolitos dominantes y perfil de seguridad.',
            ],
          ],
          unitSummary:
            'Se establecieron las reglas de nomenclatura binomial (ICN), la consulta en bases taxonómicas vigentes (POWO), los rasgos diagnósticos de familias farmacéuticas clave y la trazabilidad documental desde la especie hasta el lote.',
          takeaway:
            'Sin identidad taxonómica exacta (nombre científico, autoría, parte usada y origen trazable), ningún ensayo químico posterior garantiza la seguridad de un material herbario.',
          feedback:
            'Utiliza el comparador de órganos para asociar cada parte vegetal con los caracteres macroscópicos que deben registrarse en una ficha de recepción.',
          sources: [SRC_KEW_POWO, SRC_WHO_HERBAL, SRC_OPENSTAX_PLANT],
        },
      },
      {
        title: 'Cap. 2: Anatomía y morfología vegetal, tejidos, órganos y caracteres macroscópicos y microscópicos',
        lesson: {
          botanyVisual: 'plant_tissues_micro',
          goal: 'Diferenciar los sistemas de órganos vegetales (vástago y raíz) y tejidos fundamentales, dérmicos, vasculares y de sostén; y emplear caracteres macroscópicos y microscópicos (estomas, tricomas, cristales, xilema) en la autenticación de drogas vegetales.',
          opening:
            'Cuando una droga vegetal llega entera o cortada, la morfología macroscópica permite reconocer la especie; pero cuando se presenta triturada o pulverizada, la microscopía anatómica se vuelve indispensable para detectar adulteraciones, mezclas de órganos o sustituciones.',
          sections: [
            [
              '2.1 Organización del cuerpo vegetal: meristemos y tejidos permanentes',
              'De acuerdo con la organización descrita en OpenStax Biology 2e, las plantas vasculares presentan dos sistemas de órganos (sistema radicular subterráneo y sistema de vástago aéreo con tallos, hojas y estructuras reproductivas) construidos a partir de meristemos apicales (crecimiento primario en longitud) y laterales (crecimiento secundario en grosor).',
              'Los tejidos permanentes se agrupan en tres grandes sistemas: dérmico (epidermis con cutícula, estomas y tricomas en órganos primarios; peridermis en órganos leñosos), fundamental (parénquima fotosintético/de reserva, colénquima de sostén flexible y esclerénquima rígido lignificado) y vascular (xilema conductor de agua/minerales y floema conductor de fotoasimilados).',
            ],
            [
              '2.2 Caracteres macroscópicos de órganos empleados como drogas vegetales',
              'La evaluación organoléptica y macroscópica documenta forma, tamaño, color en ambas caras (adaxial y abaxial), textura, fractura, tipo de venación foliar (reticulada o paralela), márgenes, presencia de nudos/entrenudos (propios del tallo, ausentes en la raíz) y olor o sabor referencial (solo en materiales inocuos y verificados, nunca probando muestras desconocidas).',
            ],
            [
              '2.3 Caracteres microscópicos diagnósticos en polvo vegetal',
              'Los fragmentos anatómicos que sobreviven a la molienda constituyen auténticas huellas microscópicas: (1) tipos de aparatos estomáticos según sus células anexas (anomocítico, anisocítico, diacítico, paracítico), (2) tricomas tectores o glandulares (peltados, capitados, unicelulares o pluricelulares), (3) cristales de oxalato de calcio (drusas, rafidios, prismas, arena cristalina), (4) gránulos de almidón (forma, tamaño, hilio) y (5) elementos vasculares lignificados (espiralados, reticulados, escalariformes).',
            ],
            [
              '2.4 Índices microscópicos cuantitativos (concepto educativo)',
              'En control de calidad según los lineamientos de la OMS, algunos parámetros microscópicos se expresan cuantitativamente para reducir la subjetividad: número e índice de estomas, relación de empalizada (número de células en empalizada situadas bajo una célula epidérmica superior) y número de islotes venosos. Estos índices ayudan a diferenciar especies estrechamente emparentadas dentro del mismo género.',
            ],
          ],
          table: {
            caption: 'Sistemas de tejidos vegetales y claves microscópicas en control de identidad',
            rows: [
              ['Sistema / tejido', 'Estructura y función principal', 'Elemento diagnóstico en polvo vegetal'],
              ['Dérmico (epidermis)', 'Barrera externa con cutícula, estomas y tricomas.', 'Contorno celular, patrón estomático y morfología de tricomas glandulares/tectores.'],
              ['Fundamental (parénquima)', 'Fotosíntesis (empalizada/esponjoso) y almacenamiento.', 'Relación de empalizada, gránulos de almidón e inclusiones cristalinas de oxalato.'],
              ['Sostén (colénquima / esclerénquima)', 'Soporte mecánico flexible o rígido lignificado.', 'Fibras pericíclicas, esclereidas/células pétreas (detectan mezcla de partes leñosas).'],
              ['Vascular (xilema)', 'Transporte de agua y minerales; paredes lignificadas.', 'Vasos anillados, espiralados o punteados; traqueidas características.'],
              ['Vascular (floema)', 'Transporte de azúcares desde fuentes a sumideros.', 'Tubos cribosos y células acompañantes (menor preservación que xilema).'],
            ],
          },
          examples: [
            [
              'Cálculo del índice de estomas en microscopía educativa',
              [
                'Se cuenta en un campo microscópico estándar (ficticio): S = 18 estomas y E = 82 células epidérmicas ordinarias.',
                'La fórmula del índice estomático es IE = [S / (E + S)] × 100.',
                'IE = [18 / (82 + 18)] × 100 = (18 / 100) × 100 = 18,0.',
                'Utilidad: a diferencia del simple conteo por mm², IE es mucho más constante frente a cambios de tamaño celular debidos al ambiente o la edad foliar.',
              ],
            ],
            [
              'Diferenciación rápida entre raíz y rizoma fragmentado',
              [
                'Un lote ficticio etiquetado como "raíz" contiene fragmentos cilíndricos con cicatrices de hojas escamosas, nudos visibles y médula central prominente.',
                'Análisis: las raíces verdaderas carecen de nudos, entrenudos, yemas y hojas escamosas, y suelen mostrar estela radial sin médula amplia en eudicotiledóneas.',
                'Conclusión: el material corresponde anatómicamente a un tallo subterráneo (rizoma) y no a una raíz verdadera.',
                'Implicación de calidad: debe verificarse la parte anatómica exigida en la monografía oficial antes de aceptar el lote.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Caso educativo: detección microscópica de exceso de tallo en polvo foliar',
            context:
              'Se recibe un polvo verde comercializado como "hoja pulverizada" de una especie medicinal modelo. A simple vista luce homogéneo y con olor adecuado, pero la observación microscópica revela abundantes fibras lignificadas gruesas, numerosos vasos xilemáticos anchos y muy pocos fragmentos de parénquima en empalizada o tricomas glandulares.',
            analysis:
              'En una droga foliar genuina predominan tejidos del mesófilo y epidermis con estomas/tricomas. La abundancia desproporcionada de xilema secundario y fibras rígidas sugiere molienda excesiva de tallos gruesos o adición intencional de material leñoso de bajo costo (adulteración por relleno).',
            decision:
              'Rechazar o retener en cuarentena el lote según protocolo de calidad, documentar microfotografías comparativas frente al estándar de referencia y solicitar confirmación cuantitativa de marcadores químicos y cenizas.',
          },
          commonErrors: [
            [
              'Intentar confirmar una especie solo por el olor y color de un polvo molido.',
              'Cómo detectarlo: polvos distintos pueden compartir tonalidades verdes similares y el aroma puede enmascararse o degradarse con el tiempo.',
            ],
            [
              'Confundir el número de estomas por mm² con el índice estomático (IE).',
              'Cómo detectarlo: IE incluye el denominador (E + S), lo que normaliza variaciones causadas por el tamaño de la hoja o disponibilidad de luz.',
            ],
            [
              'Degustar u oler intensamente muestras botánicas desconocidas en el laboratorio.',
              'Cómo detectarlo: por bioseguridad nunca se deben probar muestras sin identidad verificada; pueden contener alcaloides o irritantes graves.',
            ],
          ],
          practice: [
            [
              'En un campo microscópico ficticio se cuentan 15 estomas (S) y 60 células epidérmicas (E). Calcula el índice estomático (IE).',
              'IE = [15 / (60 + 15)] × 100 = (15 / 75) × 100 = 20,0.',
            ],
            [
              '¿Qué característica macroscópica distingue de inmediato un rizoma (tallo subterráneo) de una raíz verdadera?',
              'La presencia de nudos, entrenudos, yemas axilares y cicatrices foliares/escamas identifica al tallo/rizoma; la raíz verdadera carece de estas estructuras y presenta cofia en el ápice.',
            ],
            [
              'Menciona dos estructuras microscópicas que persisten tras la molienda de una hoja y resultan útiles para identificar su familia.',
              'Los aparatos estomáticos/tricomas epidérmicos (glandulares o tectores) y los cristales de oxalato de calcio (drusas, rafidios, prismas) junto con los engrosamientos lignificados del xilema.',
            ],
          ],
          unitSummary:
            'Se conectó la anatomía vegetal (sistemas dérmico, fundamental y vascular) con los caracteres macroscópicos y microscópicos (estomas, tricomas, cristales, fibras) utilizados para autenticar drogas enteras y pulverizadas.',
          takeaway:
            'Cuando se pierde la forma macroscópica por molienda, la microscopía de epidermis, estomas, tricomas, xilema y cristales es la primera línea contra adulteraciones.',
          feedback:
            'Explora cada botón del corte transversal foliar interactivo para vincular función biológica con su utilidad en el control de calidad.',
          sources: [SRC_OPENSTAX_PLANT, SRC_WHO_HERBAL],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf504-u1-1',
        domain: 'Conocimiento',
        question: 'Según las reglas de nomenclatura binomial científica (ICN), ¿cuál de las siguientes escrituras es correcta para el boldo?',
        options: [
          'Peumus boldus Molina (binomio en cursiva, género en mayúscula, epíteto en minúscula y autoría).',
          'peumus Boldus molina (ambos términos en redonda sin autoría).',
          'PEUMUS BOLDUS (todo en mayúsculas porque indica familia).',
          'Boldus peumus (epíteto siempre antes del género).',
        ],
        correct: 0,
        explanation:
          'El nombre científico coloca primero el género (mayúscula inicial), luego el epíteto específico (minúscula), en cursiva, y opcionalmente la autoría en redonda para precisión taxonómica.',
      },
      {
        id: 'qf504-u1-2',
        domain: 'Cálculo',
        question: 'En una muestra de 400 g de hoja desecada se separan 12 g de tallos gruesos no declarados y tierra. ¿Cuál es el porcentaje de materia extraña?',
        options: ['1,5 %', '3,0 %', '4,8 %', '12,0 %'],
        correct: 1,
        explanation:
          'Porcentaje de materia extraña = (12 / 400) × 100 = 3,0 % m/m.',
      },
      {
        id: 'qf504-u1-3',
        domain: 'Interpretación',
        question: 'Al examinar al microscopio una muestra etiquetada como "hoja pulverizada", predominan vasos xilemáticos anchos y abundantes fibras lignificadas gruesas con escaso mesófilo. ¿Qué sugiere este hallazgo?',
        options: [
          'Identidad foliar óptima de máxima pureza.',
          'Exceso de cloroplastos en parénquima en empalizada.',
          'Posible adulteración o exceso de tallos/material leñoso en la molienda.',
          'Presencia exclusiva de polen ornamental.',
        ],
        correct: 2,
        explanation:
          'Un exceso desproporcionado de elementos leñosos (xilema secundario, fibras/esclereidas) respecto al parénquima foliar sugiere inclusión de tallos o relleno leñoso.',
      },
      {
        id: 'qf504-u1-4',
        domain: 'Cálculo',
        question: 'En un campo microscópico se observan 20 estomas (S) y 80 células epidérmicas ordinarias (E). ¿Cuál es el índice estomático (IE)?',
        options: ['25,0', '16,0', '80,0', '20,0'],
        correct: 3,
        explanation:
          'IE = [S / (E + S)] × 100 = [20 / (80 + 20)] × 100 = 20,0.',
      },
      {
        id: 'qf504-u1-5',
        domain: 'Caso aplicado',
        question: '¿Para qué sirve consultar Plants of the World Online (POWO / Kew) al redactar la ficha técnica de una droga vegetal?',
        options: [
          'Verificar el nombre científico aceptado vigente, sinónimos históricos y distribución geográfica de la especie.',
          'Reemplazar por completo los análisis microbiológicos de contaminantes.',
          'Aprobar automáticamente el registro sanitario en Chile sin pasar por el ISP.',
          'Calcular la dosis terapéutica individual para un paciente.',
        ],
        correct: 0,
        explanation:
          'POWO provee la columna vertebral taxonómica actualizada (WCVP/IPNI), fundamental para evitar sinonimias ambiguas y asegurar trazabilidad botánica.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 2 — Semanas 5–8: Farmacognosia y metabolitos naturales
  // =========================================================================
  {
    unitNumber: 2,
    weeks: 'Semanas 5–8',
    title: 'Fundamentos de farmacognosia y metabolitos naturales',
    summary:
      'Concepto de droga vegetal, contraste entre metabolitos primarios y secundarios, variabilidad fitoquímica y familias principales (flavonoides, terpenos, alcaloides, taninos, heterósidos y fenólicos).',
    chapters: [
      {
        title: 'Cap. 3: Drogas vegetales, metabolitos primarios y secundarios, funciones biológicas y variabilidad fitoquímica',
        lesson: {
          goal: 'Definir droga vegetal frente a planta medicinal y principio activo aislado; diferenciar metabolitos primarios y secundarios; y explicar los factores genéticos, ambientales y poscosecha que generan variabilidad fitoquímica entre muestras de una misma especie.',
          opening:
            'A diferencia de un medicamento sintético monocomponente, una droga vegetal es una matriz química extraordinariamente compleja cuya composición cambia según la estación del año, el suelo, la radiación UV, el momento de cosecha y el proceso de secado. Comprender el origen biológico de esos metabolitos es el fundamento de la farmacognosia.',
          sections: [
            [
              '3.1 Planta medicinal, droga vegetal y extracto estandarizado',
              'En farmacognosia se denomina planta medicinal a la especie vegetal completa que posee compuestos con utilidad terapéutica o tradicional documentada. Una droga vegetal es la parte específica de la planta (entera, fragmentada o pulverizada, usualmente desecada) empleada con fines farmacéuticos (p. ej., hoja, flor, corteza, raíz o fruto).',
              'Por su parte, un extracto vegetal es una preparación obtenida a partir de una droga vegetal mediante un procedimiento farmacéutico controlado (no se describen aquí protocolos operativos de extracción o concentración); cuando se ajusta para contener un rango definido de marcadores químicos o activos se denomina extracto estandarizado. No debe confundirse droga vegetal con droga de abuso.',
            ],
            [
              '3.2 Metabolitos primarios frente a metabolitos secundarios',
              'Los metabolitos primarios (carbohidratos, aminoácidos, proteínas, lípidos estructurales y ácidos nucleicos) están universalmente presentes en todas las células vegetales porque son esenciales para el crecimiento, desarrollo, metabolismo energético y reproducción. Algunos cumplen también funciones farmacéuticas importantes (p. ej., almidón, celulosa o mucílagos como excipientes/demulcentes).',
              'Los metabolitos secundarios (o especializados) no resultan indispensables para la supervivencia celular inmediata, pero otorgan ventajas ecológicas cruciales a la planta completa: defensa frente a herbívoros, patógenos y radiación UV, alelopatía, señalización y atracción de polinizadores o dispersores de semillas. Su distribución suele estar restringida a familias, géneros o incluso especies concretas (quimiotaxonomía).',
            ],
            [
              '3.3 Rutas biosintéticas principales (panorama conceptual)',
              'La mayoría de los metabolitos secundarios se origina a partir de unos pocos precursores del metabolismo primario: (1) ruta del shikimato (aminoácidos aromáticos → ácidos fenólicos, cumarinas, lignanos, base aromática de flavonoides), (2) ruta del acetato-malonato (policétidos, anillos A de flavonoides), (3) rutas del mevalonato (MVA) y metileritritol fosfato (MEP) (unidades isopreno C₅ → terpenos y esteroides) y (4) vías derivadas de aminoácidos alifáticos/aromáticos (numerosos alcaloides).',
            ],
            [
              '3.4 Factores de variabilidad fitoquímica (intrínsecos, extrínsecos y poscosecha)',
              'La concentración relativa de metabolitos varía de forma sustancial por: factores intrínsecos (genética, quimiotipo, edad de la planta, estadio fenológico: brotación, floración o fructificación), factores extrínsecos (latitud, altitud, clima, radiación solar, estrés hídrico, nutrientes del suelo, ataque de plagas) y factores poscosecha (hora de corte, método y temperatura de secado, humedad residual, molienda, luz y oxígeno durante el almacenamiento).',
            ],
          ],
          table: {
            caption: 'Comparación entre metabolitos primarios y metabolitos secundarios',
            rows: [
              ['Criterio', 'Metabolitos primarios', 'Metabolitos secundarios (especializados)'],
              ['Distribución taxonómica', 'Universal en todas las plantas.', 'Restringida a familias, géneros, especies o quimiotipos.'],
              ['Función biológica', 'Crecimiento, energía y reproducción básica.', 'Defensa, adaptación ambiental, señalización y polinización.'],
              ['Ejemplos representativos', 'Glucosa, almidón, proteínas, lípidos de membrana.', 'Flavonoides, terpenos, alcaloides, taninos, heterósidos.'],
              ['Variabilidad ambiental', 'Más acotada (conservación homeostática).', 'Alta: sensible a clima, estrés, suelo, época y secado.'],
              ['Interés farmacéutico', 'Excipientes, nutrientes, precursores.', 'Principios bioactivos, marcadores analíticos o compuestos tóxicos.'],
            ],
          },
          examples: [
            [
              'Estimación de pérdida por secado (humedad residual) en una droga vegetal ficticia',
              [
                'Se pesan exactamente 5,00 g de hoja triturada en cápsula tarada. Tras secado analítico en condiciones estandarizadas hasta masa constante se registran 4,55 g.',
                'Pérdida de masa = 5,00 − 4,55 = 0,45 g.',
                'Porcentaje de pérdida por secado = (0,45 / 5,00) × 100 = 9,0 % m/m.',
                'Relevancia: si la especificación ficticia admite ≤ 10 %, el lote cumple; humedades > 12–14 % aceleran hidrólisis enzimática y crecimiento fúngico (posibles micotoxinas).',
              ],
            ],
            [
              'Variabilidad estacional del contenido de marcador en dos cosechas ficticias',
              [
                'Una especie aromática modelo muestra un marcador terpénico de 1,40 % m/m en cosecha invernal temprana y 2,10 % m/m en plena floración estival.',
                'Variación relativa = [(2,10 − 1,40) / 1,40] × 100 = +50 %.',
                'Explicación biológica: el estadio fenológico y la mayor radiación/temperatura modulan la expresión de genes biosintéticos.',
                'Lección de calidad: la época de cosecha debe quedar estandarizada y registrada en la trazabilidad del lote.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Caso educativo: disminución inesperada de compuestos volátiles tras secado inadecuado',
            context:
              'Un productor artesanal ficticio seca hojas de una especie aromática rica en monoterpenos a temperatura excesiva (65 °C con ventilación forzada) para acelerar la entrega. El producto final luce pardo y pierde gran parte de su aroma característico.',
            analysis:
              'El calor excesivo provoca dos alteraciones simultáneas: (1) evaporación de metabolitos volátiles de bajo peso molecular y (2) reacciones oxidativas/enzimáticas que degradan pigmentos (clorofila) y compuestos fenólicos sensibles.',
            decision:
              'Controlar condiciones de secado (temperatura moderada acorde a la especie y protección de la luz), verificar humedad residual conforme a especificación (p. ej., OMS) y conservar evidencia de estabilidad de lotes.',
          },
          commonErrors: [
            [
              'Asumir que una planta de origen "natural" posee siempre la misma potencia química entre distintos proveedores.',
              'Cómo detectarlo: factores genéticos, estacionales y de secado pueden modificar drásticamente el contenido de metabolitos.',
            ],
            [
              'Creer que los metabolitos secundarios son "desechos" celulares sin función biológica.',
              'Cómo detectarlo: desempeñan roles ecológicos críticos en supervivencia, defensa UV/herbivoría y polinización.',
            ],
            [
              'Equiparar el término "droga vegetal" con "sustancia ilícita de abuso".',
              'Cómo detectarlo: en farmacognosia, droga vegetal designa la parte de la planta utilizada con fines medicinales o farmacéuticos.',
            ],
          ],
          practice: [
            [
              'Si 4,00 g de corteza pulverizada pesan 3,52 g tras secado hasta masa constante, calcula la pérdida por secado (% m/m).',
              'Pérdida = 4,00 − 3,52 = 0,48 g. % pérdida = (0,48 / 4,00) × 100 = 12,0 % m/m.',
            ],
            [
              'Nombra las tres grandes rutas metabólicas precursoras de la mayoría de compuestos fenólicos y terpenoides.',
              'Ruta del shikimato (compuestos aromáticos/fenólicos), acetato-malonato (policétidos/anillo A flavonoide) y rutas MVA/MEP (unidades isopreno C₅ de terpenoides).',
            ],
            [
              'Explica por qué una misma especie cosechada antes y después de la floración puede no cumplir la misma especificación de marcador.',
              'Porque la planta redistribuye energía y activa o silencia rutas biosintéticas según su estadio fenológico (desarrollo vegetativo vs. reproductivo).',
            ],
          ],
          unitSummary:
            'Se distinguió planta medicinal, droga vegetal y extracto, se compararon metabolitos primarios y secundarios junto con sus rutas precursoras, y se analizaron las causas genéticas, ambientales y poscosecha de variabilidad fitoquímica.',
          takeaway:
            'La variabilidad química es inherente al mundo vegetal; estandarizar cosecha, secado y almacenamiento es tan esencial como la identidad taxonómica.',
          feedback:
            'En la próxima unidad verás cómo esta variabilidad se cuantifica con lotes ficticios y perfiles cromatográficos.',
          sources: [SRC_WHO_HERBAL, SRC_OPENSTAX_PLANT, SRC_KEW_POWO],
        },
      },
      {
        title: 'Cap. 4: Principales familias de metabolitos: flavonoides, terpenos, alcaloides, taninos, heterósidos y compuestos fenólicos',
        lesson: {
          botanyVisual: 'metabolite_families',
          goal: 'Reconocer los motivos estructurales, propiedades fisicoquímicas generales y roles biológicos de flavonoides, terpenos, alcaloides, taninos, heterósidos y fenólicos simples, identificando los límites de las generalizaciones químicas y farmacológicas.',
          opening:
            'Clasificar los metabolitos secundarios en familias químicas facilita el estudio de la farmacognosia, pero toda generalización tiene excepciones importantes: ni todos los alcaloides son peligrosos en igual medida, ni todos los polifenoles ejercen beneficios clínicos demostrados en humanos.',
          sections: [
            [
              '4.1 Flavonoides y compuestos fenólicos simples',
              'Los compuestos fenólicos comparten al menos un anillo aromático sustituido con grupos hidroxilo (–OH), abarcando ácidos benzoicos/cinámicos, cumarinas, lignanos y estilbenos. Los flavonoides constituyen una subfamilia clave con esqueleto C6–C3–C6 (dos anillos bencénicos unidos por un heterociclo oxigenado de tres carbonos). Su grado de oxidación e hidroxilación origina flavonas, flavonoles, flavanonas, isoflavonas y antocianidinas.',
              'Límite de generalización: la frecuente capacidad antioxidante medida en tubos de ensayo (ensayos químicos colorimétricos in vitro) NO equivale automáticamente a eficacia clínica preventiva o terapéutica en el organismo humano, debido a limitaciones de absorción, metabolismo de fase II rápido y concentraciones tisulares reales.',
            ],
            [
              '4.2 Terpenos y terpenoides',
              'Están formados por el ensamblaje de unidades isopreno de 5 carbonos (C₅): monoterpenos (C₁₀), sesquiterpenos (C₁₅), diterpenos (C₂₀), triterpenos (C₃₀) y tetraterpenos/carotenoides (C₄₀). Cuando incorporan heteroátomos (principalmente oxígeno) se denominan terpenoides. Los monoterpenos y sesquiterpenos suelen predominar en aceites volátiles aromáticos y son sensibles a evaporación y oxidación.',
            ],
            [
              '4.3 Alcaloides y riesgo toxicológico',
              'Los alcaloides son compuestos orgánicos nitrogenados (usualmente en anillos heterocíclicos y con carácter básico variable dependiente del pH) derivados con frecuencia de aminoácidos. Su solubilidad cambia drásticamente según su estado de protonación (forma base libre vs. salina, conectando con QF-502).',
              'Desde el punto de vista de seguridad, muchos alcaloides muestran alta potencia sobre receptores del sistema nervioso o cardiovascular y estrecho margen terapéutico. Por ello esta asignatura aborda exclusivamente su clasificación general y relevancia de seguridad, sin protocolos de extracción, aislamiento ni concentración.',
            ],
            [
              '4.4 Taninos y heterósidos (glicósidos)',
              'Los taninos son polifenoles de alto peso molecular (hidrolizables o condensados) caracterizados por su astringencia y capacidad para unirse a proteínas y cationes metálicos. Pueden reducir la absorción intestinal de hierro y ciertos medicamentos, y provocar falsos positivos inespecíficos en ensayos enzimáticos in vitro.',
              'Los heterósidos (glicósidos) resultan de unir una fracción azucarada (glicona) a una molécula no azucarada (aglicona o genina) mediante enlace O-, C-, N- o S-glicosídico. La glicosilación aumenta la solubilidad acuosa y la estabilidad química, pero una conservación húmeda puede hidrolizar el enlace y alterar el perfil fitoquímico. Algunos grupos (como heterósidos cardiotónicos o cianogénicos) conllevan alta toxicidad.',
            ],
          ],
          table: {
            caption: 'Resumen estructural, solubilidad general y cautelas de interpretación por familia',
            rows: [
              ['Familia', 'Esqueleto / característica clave', 'Cautela científica o de seguridad'],
              ['Flavonoides', 'Esqueleto C6–C3–C6; frecuentes glicósidos.', 'Actividad antioxidante in vitro no demuestra eficacia clínica oral.'],
              ['Terpenos / terpenoides', 'Unidades isopreno (C₅)ₙ (C₁₀–C₄₀).', 'Volatilidad/oxidación en almacenamiento; posibles irritantes dérmicos/mucosos.'],
              ['Alcaloides', 'Heterociclos nitrogenados básicos (según pH).', 'Frecuente alta potencia y toxicidad grave; nunca asumir inocuidad natural.'],
              ['Taninos', 'Polifenoles hidrolizables o condensados.', 'Precipitan proteínas; posibles interacciones de absorción y falsos positivos in vitro.'],
              ['Heterósidos', 'Aglicona unida a azúcar(es).', 'Sensibles a hidrólisis; incluye familias con alto riesgo toxicológico.'],
              ['Fenólicos simples', 'Anillo aromático + –OH (ác. fenólicos, cumarinas).', 'Métodos colorimétricos totales son inespecíficos frente a interferentes reductores.'],
            ],
          },
          examples: [
            [
              'Estimación conceptual de relación de masa entre glicósido y aglicona',
              [
                'Un heterósido modelo ficticio tiene masa molar 450 g/mol, compuesta por una aglicona de 288 g/mol y una hexosa residual de 162 g/mol (450 − 162 = 288).',
                'Fracción másica de la aglicona = (288 / 450) × 100 = 64,0 %.',
                'Interpretación: si se hidroliza completamente 1,00 g del heterósido durante almacenamiento inadecuado, se liberan 0,64 g de aglicona libre (que suele ser mucho menos hidrosoluble).',
                'Lección analítica: al reportar marcadores debe especificarse si se cuantifican como glicósido intacto o como aglicona equivalente.',
              ],
            ],
            [
              'Evaluación crítica de una afirmación publicitaria basada en "polifenoles totales"',
              [
                'Un anuncio ficticio afirma que un extracto es "superior" porque presenta un alto resultado de fenoles totales por colorimetría in vitro.',
                'Pregunta 1 (selectividad): los ensayos colorimétricos reductores reaccionan también con ácido ascórbico y azúcares reductores, sobreestimando el valor.',
                'Pregunta 2 (evidencia): una lectura química alta no sustituye estudios farmacocinéticos ni ensayos clínicos controlados en humanos.',
                'Conclusión: la calidad y la eficacia requieren caracterización selectiva y evidencia clínica apropiada.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Caso educativo: interferencia in vitro de taninos en un ensayo de cribado',
            context:
              'Un grupo de investigación ficticio prueba un extracto acuoso rico en taninos condensados frente a una enzima aislada en microplaca y observa un 95 % de inhibición, concluyendo preliminarmente que encontró un inhibidor terapéutico prometedor.',
            analysis:
              'Los taninos se unen de forma inespecífica a múltiples proteínas y precipitan enzimas en solución acuosa, produciendo falsos positivos frecuentes ("compuestos de interferencia de ensayos"). Antes de postular un mecanismo selectivo deben descartarse estos efectos inespecíficos.',
            decision:
              'Interpretar los resultados experimentales in vitro con extrema cautela, exigir controles de selectividad/especificidad y distinguir claramente un hallazgo de laboratorio preliminar de una eficacia clínica demostrada.',
          },
          commonErrors: [
            [
              'Afirmar que "todos los flavonoides se absorben intactos y son clínicamente eficaces como antioxidantes".',
              'Cómo detectarlo: sufren intensa conjugación intestinal y hepática, con concentraciones plasmáticas libres bajas; la eficacia exige evidencia clínica por indicación.',
            ],
            [
              'Tratar la categoría "alcaloides" como si tuviera un único perfil de seguridad.',
              'Cómo detectarlo: agrupa moléculas estructural y toxicológicamente muy diversas, desde compuestos de uso cotidiano moderado hasta toxinas letales.',
            ],
            [
              'No diferenciar un método químico global (p. ej., polifenoles totales) de una cuantificación selectiva por marcador específico.',
              'Cómo detectarlo: los ensayos totales carecen de resolución cromatográfica y pueden inflarse por compuestos ajenos al marcador de interés.',
            ],
          ],
          practice: [
            [
              'Un heterósido ficticio pesa 464 g/mol y su unidad de azúcar residual aporta 162 g/mol. ¿Qué porcentaje de su masa corresponde a la aglicona?',
              'Masa aglicona = 464 − 162 = 302 g/mol. Porcentaje = (302 / 464) × 100 ≈ 65,1 %.',
            ],
            [
              '¿Qué propiedad química compartida por los taninos explica tanto su sensación astringente como su posible interferencia con la absorción de hierro?',
              'Su capacidad polifenólica para formar complejos estables o precipitados con proteínas (ej. mucinas salivales) y cationes metálicos.',
            ],
            [
              '¿Por qué la solubilidad acuosa de un alcaloide cambia drásticamente al modificar el pH del medio?',
              'En pH ácido el nitrógeno básico se protona formando una sal catiónica más polar e hidrosoluble; en pH básico predomina la forma neutra más lipofílica.',
            ],
          ],
          unitSummary:
            'Se caracterizaron las seis familias principales de metabolitos secundarios (flavonoides, terpenos, alcaloides, taninos, heterósidos y fenólicos), destacando su estructura general, solubilidad, función vegetal y límites críticos frente a generalizaciones.',
          takeaway:
            'La clase química orienta propiedades generales, pero nunca reemplaza el análisis específico de identidad, seguridad y evidencia clínica por especie y extracto.',
          feedback:
            'Recorre las seis tarjetas del comparador de metabolitos poniendo especial atención a los avisos de "Límite de generalización".',
          sources: [SRC_WHO_HERBAL, SRC_KEW_POWO],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf504-u2-1',
        domain: 'Conocimiento',
        question: '¿Qué distingue correctamente a un metabolito secundario de un metabolito primario en las plantas?',
        options: [
          'El primario es indispensable para el crecimiento celular básico y universal; el secundario cumple roles ecológicos y suele restringirse a ciertos taxones.',
          'El secundario solo existe en plantas artificiales y no en la naturaleza.',
          'El primario nunca incluye carbohidratos ni proteínas.',
          'Ambos están presentes exactamente en las mismas concentraciones durante todo el año.',
        ],
        correct: 0,
        explanation:
          'Los metabolitos primarios sostienen funciones vitales universales; los secundarios participan en defensa, adaptación y señalización con distribución más específica.',
      },
      {
        id: 'qf504-u2-2',
        domain: 'Cálculo',
        question: 'Se pesan 6,00 g de hoja triturada y, tras secado hasta masa constante, quedan 5,46 g. ¿Cuál es la pérdida por secado (% m/m)?',
        options: ['6,0 %', '9,0 %', '10,8 %', '12,5 %'],
        correct: 1,
        explanation:
          'Pérdida = 6,00 − 5,46 = 0,54 g. % pérdida = (0,54 / 6,00) × 100 = 9,0 % m/m.',
      },
      {
        id: 'qf504-u2-3',
        domain: 'Interpretación',
        question: '¿Por qué un alto valor de "antioxidante in vitro" obtenido con un ensayo colorimétrico NO demuestra eficacia clínica en personas?',
        options: [
          'Porque los ensayos colorimétricos solo miden agua destilada.',
          'Porque los compuestos fenólicos no poseen anillos aromáticos.',
          'Porque no refleja biodisponibilidad oral, metabolismo de fase II, selectividad ni desenlaces clínicos controlados.',
          'Porque las plantas medicinales no contienen polifenoles.',
        ],
        correct: 2,
        explanation:
          'Los métodos globales in vitro son inespecíficos y no contemplan ADME ni respuesta clínica real en humanos.',
      },
      {
        id: 'qf504-u2-4',
        domain: 'Cálculo',
        question: 'Un heterósido ficticio tiene masa molar de 500 g/mol y su porción glucídica residual aporta 180 g/mol. ¿Qué porcentaje de la masa total representa la aglicona?',
        options: ['36 %', '50 %', '80 %', '64 %'],
        correct: 3,
        explanation:
          'Masa de la aglicona = 500 − 180 = 320 g/mol. (320 / 500) × 100 = 64 %.',
      },
      {
        id: 'qf504-u2-5',
        domain: 'Caso aplicado',
        question: 'Un extracto rico en taninos inhibe una enzima en un 90 % en un ensayo aislado en placa. ¿Cuál es la interpretación científica más prudente?',
        options: [
          'Considerarlo inmediatamente un fármaco curativo aprobado.',
          'Sospechar posible interferencia inespecífica (unión/precipitación de proteínas) y exigir controles adicionales antes de afirmar actividad selectiva.',
          'Asumir que los taninos no interactúan con proteínas ni metales.',
          'Omitir la confirmación botánica del extracto.',
        ],
        correct: 1,
        explanation:
          'Los taninos generan frecuentes falsos positivos en cribados in vitro debido a su interacción polifenólica inespecífica con proteínas.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 3 — Semanas 9–12: Identidad, calidad y evidencia analítica
  // =========================================================================
  {
    unitNumber: 3,
    weeks: 'Semanas 9–12',
    title: 'Identidad, calidad y evidencia',
    summary:
      'Control de calidad de materias primas vegetales (WHO 2011), adulteración, sustitución, contaminantes, variabilidad entre lotes e interpretación de perfiles cromatográficos y espectroscópicos simulados.',
    chapters: [
      {
        title: 'Cap. 5: Control de identidad y calidad de materias primas vegetales, adulteración, sustitución, contaminantes y trazabilidad documental',
        lesson: {
          botanyVisual: 'marker_batch_variability',
          goal: 'Enumerar los ensayos clásicos de calidad de drogas vegetales descritos por la OMS, diferenciar adulteración accidental e intencional, identificar riesgos de contaminantes y analizar estadísticamente la variabilidad de un marcador entre lotes ficticios.',
          opening:
            'La calidad de un producto herbario no puede "añadirse" al final del envasado: debe verificarse desde la materia prima. La guía de la OMS (Quality Control Methods for Herbal Materials) establece un conjunto escalonado de controles de identidad, pureza, contaminantes y consistencia entre lotes.',
          sections: [
            [
              '5.1 Parámetros clásicos de pureza e identidad (enfoque OMS)',
              'El control integral combina: (1) muestreo representativo del lote, (2) examen macroscópico y microscópico, (3) determinación de materia extraña (restos de otras plantas, partes no declaradas o insectos/minerales), (4) pérdida por secado/humedad residual, (5) cenizas totales y cenizas insolubles en ácido (indicadores de contaminación inorgánica/tierra o sílice) y (6) materia extractable en solventes referenciales según monografía.',
            ],
            [
              '5.2 Adulteración, sustitución y falsificación',
              'La sustitución accidental ocurre por errores taxonómicos (nombres comunes ambiguos o colecta silvestre equivocada). La adulteración intencional incluye el agregado de material vegetal de bajo costo, partes leñosas/agotadas, colorantes para simular frescura o, en los casos más graves, adición fraudulenta de fármacos sintéticos no declarados (adulteración ilícita en suplementos para "adelgazar" o "potenciar vigor").',
            ],
            [
              '5.3 Contaminantes relevantes en materias primas vegetales',
              'Las drogas vegetales son vulnerables a contaminación ambiental y biológica: (a) microorganismos patógenos y carga aerobia/fúngica (hongos productores de micotoxinas como aflatoxinas en almacenamiento húmedo), (b) metales pesados y metaloides (plomo, cadmio, mercurio, arsénico) captados desde el suelo o riego, (c) residuos de plaguicidas agrícolas y (d) contaminación cruzada accidental con otras especies.',
            ],
            [
              '5.4 Estadística básica de variabilidad entre lotes (media, DE y RSD%)',
              'Para evaluar si una materia prima o proveedor mantiene consistencia entre lotes se calculan la media aritmética (x̄), la desviación estándar muestral (s) y la desviación estándar relativa o coeficiente de variación porcentual: RSD% = (s / x̄) × 100. Un RSD% bajo con todos los valores dentro de la ventana de especificación refleja buen control agronómico y poscosecha.',
            ],
          ],
          table: {
            caption: 'Ensayos de control de calidad de drogas vegetales según el marco OMS',
            rows: [
              ['Parámetro de calidad', 'Qué detecta o evalúa', 'Riesgo si está fuera de especificación'],
              ['Identidad macro/microscópica', 'Especie y parte anatómica correcta.', 'Sustitución por especie ineficaz o tóxica.'],
              ['Materia extraña', 'Restos vegetales ajenos, insectos, polvo.', 'Dilución del principio/marcador e impurezas.'],
              ['Cenizas totales e insolubles en HCl', 'Contenido mineral y tierra/arena (sílice).', 'Limpieza deficiente o relleno mineral.'],
              ['Pérdida por secado (humedad)', 'Agua y volátiles residuales.', 'Degradación hidrolítica y proliferación de hongos/micotoxinas.'],
              ['Metales pesados y plaguicidas', 'Residuos tóxicos ambientales o agrícolas.', 'Toxicidad crónica o aguda por acumulación.'],
              ['Microbiología / micotoxinas', 'Carga microbiana y patógenos.', 'Infecciones o toxicidad hepática/carcinogénica.'],
            ],
          },
          examples: [
            [
              'Cálculo de cenizas totales e insolubles en ácido en muestra ficticia',
              [
                'Se incineran 2,00 g de droga vegetal seca en crisol tarado, obteniéndose 0,18 g de cenizas totales.',
                'Cenizas totales = (0,18 / 2,00) × 100 = 9,0 % m/m.',
                'Tras tratar las cenizas con HCl diluido según especificación y filtrar/calcinar el residuo silíceo, quedan 0,06 g.',
                'Cenizas insolubles en ácido = (0,06 / 2,00) × 100 = 3,0 % m/m (si el límite ficticio es ≤ 1,5 %, sugiere contaminación por tierra/arena).',
              ],
            ],
            [
              'Evaluación de dispersión entre 6 lotes controlados vs. estacionales',
              [
                'Lotes controlados ficticios (% marcador): [2,05; 2,18; 2,12; 1,98; 2,24; 2,09]. Media = 2,11 %; DE = 0,09 %; RSD% = (0,0925 / 2,11) × 100 ≈ 4,4 %. Cumplen 6/6 en rango 1,80–2,40 %.',
                'Lotes estacionales ficticios: [1,55; 1,92; 2,38; 2,61; 1,78; 2,15]. Media = 2,07 %; DE = 0,39 %; RSD% ≈ 19,0 %. Solo cumplen 3/6.',
                'Conclusión: la media casi idéntica (2,11 vs. 2,07 %) oculta una dispersión 4 veces mayor en los lotes estacionales; por ello siempre se debe reportar DE/RSD% y cumplimiento individual.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Caso educativo: rechazo de lote por cenizas insolubles en ácido elevadas',
            context:
              'Un lote ficticio de raíz medicinal desecada cumple con identidad macroscópica y humedad (8,5 %), pero el informe analítico arroja 14,0 % de cenizas totales y 5,2 % de cenizas insolubles en ácido (límite referencial ficticio: ≤ 2,0 %).',
            analysis:
              'Un exceso marcado de cenizas insolubles en ácido indica presencia de silicatos/tierra adherida por lavado insuficiente en la etapa poscosecha (o adulteración mineral), lo que además incrementa el riesgo de metales pesados y esporas bacterianas del suelo.',
            decision:
              'Mantener el lote en cuarentena, solicitar revisión de limpieza/origen, exigir ensayo de metales pesados y recuento microbiológico, y no liberar hasta cumplir especificaciones de calidad.',
          },
          commonErrors: [
            [
              'Evaluar la calidad de una serie de lotes mirando únicamente el promedio del marcador.',
              'Cómo detectarlo: un promedio dentro de rango puede esconder lotes individuales muy altos (riesgo de toxicidad) y otros muy bajos (riesgo de ineficacia).',
            ],
            [
              'Suponer que "sin pesticidas" equivale automáticamente a "libre de metales pesados y micotoxinas".',
              'Cómo detectarlo: los metales provienen naturalmente del suelo/agua y las micotoxinas surgen por mal secado/almacenamiento húmedo.',
            ],
            [
              'Ignorar el riesgo de adulteración con fármacos sintéticos no declarados en productos informales.',
              'Cómo detectarlo: una promesa de efecto "inmediato y potente" en un producto sin registro sanitario es una señal de alerta clásica de adulteración ilícita.',
            ],
          ],
          practice: [
            [
              'Si 2,50 g de droga seca producen 0,20 g de cenizas totales y 0,05 g de residuo insoluble en ácido, calcula ambos porcentajes.',
              'Cenizas totales = (0,20 / 2,50) × 100 = 8,0 % m/m. Cenizas insolubles en ácido = (0,05 / 2,50) × 100 = 2,0 % m/m.',
            ],
            [
              'Calcula RSD% si un conjunto de lotes presenta media = 2,00 % y desviación estándar = 0,30 %.',
              'RSD% = (0,30 / 2,00) × 100 = 15,0 %.',
            ],
            [
              '¿Qué ventaja ofrece la trazabilidad documental (lote, origen, fecha de cosecha, proveedor) frente a un incidente de contaminación?',
              'Permite rastrear y retirar oportunamente solo los lotes afectados, identificar la causa raíz en la cadena productiva y respaldar acciones de farmacovigilancia o fiscalización sanitaria.',
            ],
          ],
          unitSummary:
            'Se revisaron los ensayos de pureza y contaminantes de la OMS, los tipos de adulteración/sustitución (incluyendo fármacos no declarados) y la evaluación estadística de variabilidad entre lotes (media, DE, RSD%).',
          takeaway:
            'Un promedio aceptable no compensa la dispersión excesiva: la calidad exige identidad verificada, pureza libre de contaminantes y consistencia lote a lote.',
          feedback:
            'En el simulador de lotes, prueba el escenario "Degradación por almacenamiento" y ajusta los límites de especificación para ver cuántos lotes incumplen.',
          sources: [SRC_WHO_HERBAL, SRC_ISP_PORTAL],
        },
      },
      {
        title: 'Cap. 6: Interpretación de perfiles cromatográficos y espectroscópicos simulados, marcadores químicos y limitaciones analíticas',
        lesson: {
          botanyVisual: 'chromatogram_compare',
          goal: 'Interpretar huellas dactilares cromatográficas simuladas (TLC/HPLC) y nociones de detección espectroscópica, distinguir tipos de marcadores químicos (activos vs. analíticos) y reconocer las limitaciones de depender de un único pico o parámetro.',
          opening:
            'En farmacognosia moderna, el concepto de "huella dactilar" (fingerprint) busca capturar la complejidad multicomponente de una droga vegetal comparando el perfil completo del lote frente a un estándar botánico certificado, en lugar de observar una sola señal aislada.',
          sections: [
            [
              '6.1 Marcadores químicos: activos vs. analíticos',
              'Los marcadores activos (o terapéuticos) son constituyentes directamente vinculados a la eficacia clínica conocida. Sin embargo, en muchas plantas el efecto resulta de múltiples compuestos o no existe un único responsable comprobado; en esos casos se emplean marcadores analíticos (compuestos característicos de la especie usados para identidad, estabilidad y consistencia entre lotes, aunque no expliquen por sí solos la actividad).',
            ],
            [
              '6.2 Cromatografía en capa fina (TLC/HPTLC) y HPLC simuladas',
              'La TLC/HPTLC permite comparar visualmente múltiples muestras en paralelo mediante el factor de retardo R_f = distancia recorrida por el analito / distancia recorrida por el frente del solvente (0 ≤ R_f ≤ 1). La HPLC ofrece mayor resolución y cuantificación usando el tiempo de retención (t_R, en min) y el área bajo cada pico. Ambas son herramientas clave en la guía de la OMS.',
            ],
            [
              '6.3 Lectura crítica de coincidencias y discrepancias en huellas',
              'Al superponer un cromatograma problema frente a una referencia certificada deben evaluarse cuatro escenarios: (1) coincidencia en t_R y proporciones relativas (compatible con identidad y calidad), (2) mismos t_R pero intensidad reducida global (sugiere dilución, baja calidad o agotamiento), (3) desaparición de picos clave más aparición de picos extraños (sustitución o adulteración) y (4) pérdida selectiva de picos con surgimiento de señales tempranas/polares (posible hidrólisis u oxidación por almacenamiento).',
            ],
            [
              '6.4 Limitaciones analíticas y complementariedad (UV-Vis / DAD / MS)',
              'Una coincidencia de t_R o R_f por sí sola NO garantiza identidad inequívoca debido a posibles coeluciones de compuestos distintos. Por ello, los métodos robustos combinan cromatografía con detectores espectroscópicos (p. ej., UV-Vis de arreglo de diodos DAD, IR o espectrometría de masas —conectando con QF-502—), además de verificación morfológica o microscópica.',
            ],
          ],
          table: {
            caption: 'Interpretación orientativa de patrones cromatográficos simulados frente a referencia',
            rows: [
              ['Patrón observado', 'Hipótesis analítica prioritaria', 'Confirmación complementaria recomendada'],
              ['Mismos t_R y proporciones similares', 'Perfil compatible con lote conforme.', 'Espectro DAD/MS, pureza y trazabilidad documental.'],
              ['Mismos t_R, área global ~40–50 % menor', 'Dilución, baja riqueza química o agotamiento.', 'Cuantificación con curva calibrada, cenizas y materia extraña.'],
              ['Picos clave ausentes + pico nuevo intenso', 'Posible sustitución de especie o adulteración.', 'Microscopía comparativa, MS y contraste con estándares.'],
              ['Picos tardíos reducidos + pico polar temprano', 'Degradación por oxidación, luz o humedad.', 'Revisar pérdida por secado y condiciones de almacenamiento.'],
            ],
          },
          examples: [
            [
              'Cálculo del factor de retardo (R_f) en TLC educativa',
              [
                'En una placa TLC simulada, el frente del solvente recorre 8,0 cm desde la línea de siembra.',
                'La mancha principal de referencia recorre 5,2 cm; en el lote problema se observa una mancha intensa a 3,6 cm.',
                'R_f (referencia) = 5,2 / 8,0 = 0,65; R_f (lote problema) = 3,6 / 8,0 = 0,45.',
                'Conclusión: una diferencia ΔR_f = 0,20 supera la tolerancia habitual de comparación simultánea en la misma placa e indica discrepancia de identidad.',
              ],
            ],
            [
              'Cuantificación porcentual simulada respecto a pico de referencia',
              [
                'Suponiendo linealidad e inyección idéntica, el pico marcador P2 (t_R = 6,5 min) registra un área de 88 unidades en la referencia (equivalente al 2,20 % m/m del marcador) y 38 unidades en un lote problema.',
                'Contenido estimado ≈ 2,20 % × (38 / 88) ≈ 0,95 % m/m.',
                'Interpretación: aunque los t_R coincidan, la concentración cae a ~43 % del valor referencial (consistente con dilución o baja calidad agronómica).',
              ],
            ],
          ],
          applicationCase: {
            title: 'Caso educativo: falso positivo por coelución en detección UV simple',
            context:
              'Un análisis ficticio de rutina en HPLC con detector UV a una única longitud de onda muestra un pico en t_R = 6,5 min con altura correcta, pero el espectro completo del pico revela un λ_max diferente al del marcador certificado.',
            analysis:
              'Una sustancia ajena (interferente o adulterante) coeluyó accidentalmente al mismo tiempo de retención que el marcador esperado. Un analista que mire solo t_R aprobaría erróneamente el lote.',
            decision:
              'Exigir pureza espectral de pico (DAD o confirmación por MS) ante cualquier sospecha, contrastar la huella completa (P1–P4) y acompañar siempre el análisis químico con verificación botánica.',
          },
          commonErrors: [
            [
              'Aprobar la identidad de un extracto basándose únicamente en un único pico coincidente en t_R.',
              'Cómo detectarlo: la coelución de compuestos ajenos puede imitar un solo tiempo de retención; se requiere huella completa y confirmación espectral.',
            ],
            [
              'Confundir marcador analítico con principio activo clínicamente responsable del efecto.',
              'Cómo detectarlo: un marcador analítico solo sirve para trazabilidad e identidad cuando el activo principal no está completamente definido.',
            ],
            [
              'Comparar valores de R_f entre placas corridas en días distintos sin incluir un estándar en la misma placa.',
              'Cómo detectarlo: pequeñas variaciones de temperatura, humedad o saturación de cámara desplazan los R_f.',
            ],
          ],
          practice: [
            [
              'Si el frente del solvente en TLC avanza 10,0 cm y una banda se ubica a 4,2 cm, calcula R_f.',
              'R_f = 4,2 / 10,0 = 0,42 (adimensional).',
            ],
            [
              '¿Qué diferencia práctica hay entre encontrar un perfil "con mismos t_R pero 40 % de área" frente a un perfil "sin P2 y con pico nuevo en t_R = 8,7 min"?',
              'El primero sugiere dilución, baja calidad o agotamiento de la misma especie; el segundo sugiere sustitución de especie, degradación grave o adulteración con otra sustancia.',
            ],
            [
              '¿Por qué se recomienda combinar microscopía + huella cromatográfica + detección espectral en control de calidad herbario?',
              'Porque cada técnica cubre debilidades de la otra: la microscopía verifica anatomía vegetal, la cromatografía separa la matriz compleja y la espectroscopía/MS confirma estructura química.',
            ],
          ],
          unitSummary:
            'Se diferenciaron marcadores activos y analíticos, se interpretaron R_f (TLC) y huellas HPLC simuladas (conforme, diluido, adulterado, degradado) y se explicaron las limitaciones por coelución y la necesidad de confirmación multitécnica.',
          takeaway:
            'Una huella cromatográfica evalúa el conjunto —presencia, ausencia y proporción de múltiples picos—, pero nunca reemplaza confirmación espectral ni identidad botánica.',
          feedback:
            'Alterna entre los cuatro perfiles del comparador HPLC simulado para entrenar el reconocimiento visual de dilución, adulteración y degradación.',
          sources: [SRC_WHO_HERBAL, SRC_ISP_PORTAL],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf504-u3-1',
        domain: 'Conocimiento',
        question: '¿Qué indica principalmente un resultado elevado de cenizas insolubles en ácido en una droga vegetal?',
        options: [
          'Mayor contenido de vitaminas hidrosolubles.',
          'Nivel óptimo de humedad para secado rápido.',
          'Contaminación inorgánica por tierra, arena o silicatos (limpieza deficiente o relleno mineral).',
          'Alta pureza cromatográfica del marcador principal.',
        ],
        correct: 2,
        explanation:
          'Las cenizas insolubles en ácido cuantifican residuos minerales silíceos (como arena o tierra adherida) que no se disuelven en HCl diluido.',
      },
      {
        id: 'qf504-u3-2',
        domain: 'Cálculo',
        question: 'En un ensayo de 2,00 g de raíz seca se obtienen 0,08 g de cenizas insolubles en ácido. ¿Cuál es su porcentaje m/m?',
        options: ['0,4 %', '1,6 %', '8,0 %', '4,0 %'],
        correct: 3,
        explanation: '(0,08 / 2,00) × 100 = 4,0 % m/m.',
      },
      {
        id: 'qf504-u3-3',
        domain: 'Interpretación',
        question: 'En un cromatograma HPLC simulado desaparecen los picos clave de referencia (P2 y P3) y emerge un pico intenso nuevo en un t_R distinto. ¿Qué hipótesis es más consistente?',
        options: [
          'Posible sustitución de especie o adulteración con sustancia ajena.',
          'Lote perfectamente conforme de mayor concentración.',
          'Variación normal por humedad del aire.',
          'Calibración exacta de la columna sin problema alguno.',
        ],
        correct: 0,
        explanation:
          'La pérdida de los picos diagnósticos junto con la aparición de un pico nuevo ajeno a la huella sugiere sustitución o adulteración.',
      },
      {
        id: 'qf504-u3-4',
        domain: 'Cálculo',
        question: 'En una placa TLC simulada el frente del solvente recorre 8,0 cm y una banda se detiene a 5,6 cm. ¿Cuál es su R_f?',
        options: ['0,56', '0,70', '1,43', '0,24'],
        correct: 1,
        explanation: 'R_f = distancia del analito / distancia del frente = 5,6 / 8,0 = 0,70.',
      },
      {
        id: 'qf504-u3-5',
        domain: 'Caso aplicado',
        question: 'Seis lotes de una droga vegetal muestran una media exacta en el centro de la especificación, pero un RSD% de 22 % con 3 lotes fuera de rango. ¿Cuál es la conclusión correcta?',
        options: [
          'Aprobar todos los lotes porque el promedio cumple.',
          'Eliminar los tres lotes bajos del cálculo sin investigar.',
          'La variabilidad entre lotes es inaceptable: deben investigarse origen, cosecha y secado, y segregar los lotes fuera de especificación.',
          'Duplicar el valor del marcador teórico en la etiqueta.',
        ],
        correct: 2,
        explanation:
          'El promedio puede ocultar lotes fuera de especificación (subpotentes o excesivos); cada lote debe evaluarse individualmente y controlar la causa raíz de dispersión.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 4 — Semanas 13–16: Farmacognosia aplicada y regulación chilena
  // =========================================================================
  {
    unitNumber: 4,
    weeks: 'Semanas 13–16',
    title: 'Farmacognosia aplicada y regulación',
    summary:
      'Evidencia científica en productos herbarios, uso tradicional vs. eficacia clínica demostrada, seguridad, interacciones, farmacovigilancia y marco regulatorio chileno (ISP/ANAMED, NT-133, NT-128 y fitoterapéuticos).',
    chapters: [
      {
        title: 'Cap. 7: Evidencia científica de productos herbarios, uso tradicional vs. eficacia demostrada, seguridad, interacciones y farmacovigilancia',
        lesson: {
          goal: 'Diferenciar uso tradicional documentado, evidencia preclínica (in vitro/animal) y eficacia clínica demostrada (ECAC/revisiones sistemáticas); identificar interacciones herbario-fármaco y riesgos de seguridad; y aplicar el enfoque de farmacovigilancia ante sospechas de eventos adversos.',
          opening:
            'Uno de los sesgos más extendidos en la población es la falacia naturalista: creer que "por ser natural es inofensivo y siempre efectivo". En farmacia profesional, todo producto herbario debe evaluarse con la misma honestidad científica sobre su nivel de evidencia, riesgos e interacciones que un medicamento sintético.',
          sections: [
            [
              '7.1 Uso tradicional, evidencia experimental y eficacia clínica demostrada',
              'La tradición documenta siglos de empleo cultural para aliviar molestias leves y autolimitadas, pero no prueba causalidad ni descarta toxicidad crónica o rara. Los estudios in vitro y en modelos animales generan hipótesis mecanísticas valiosas (pero rara vez se extrapolan directamente a dosis orales humanas). Solo los ensayos clínicos aleatorizados controlados (ECAC) y revisiones sistemáticas de buena calidad metodológica —efectuados sobre extractos bien caracterizados y reproducibles— sustentan afirmaciones de eficacia clínica.',
            ],
            [
              '7.2 Seguridad e interacciones herbario-fármaco',
              'Numerosas especies contienen compuestos capaces de modular enzimas del citocromo P450 (CYP), transportadores como glucoproteína P o sumar efectos farmacodinámicos (sedación, anticoagulación, hepatotoxicidad). Por ejemplo, en la literatura científica se reconocen interacciones relevantes de extractos inductores enzimáticos (riesgo de falla terapéutica de medicamentos concomitantes), efectos antiplaquetarios aditivos y riesgo de hepatotoxicidad idiosincrática o por contaminantes/alcaloides pirrolizidínicos en ciertas especies.',
              'Las poblaciones de mayor vulnerabilidad —embarazo, lactancia, pediatría, personas mayores polimedicadas y pacientes con enfermedad renal o hepática— requieren especial precaución y evaluación profesional antes de utilizar productos herbarios.',
            ],
            [
              '7.3 Farmacovigilancia de productos herbarios',
              'La subnotificación de eventos adversos con productos herbarios es históricamente mayor que con fármacos sintéticos, porque los usuarios a menudo omiten mencionarlos en la entrevista clínica y no los perciben como "medicamentos". La farmacovigilancia exige indagar explícitamente su consumo, identificar nombre científico/lote/envase cuando sea posible y reportar sospechas de reacciones adversas, falta de eficacia o sospechas de adulteración al ISP Chile.',
            ],
          ],
          table: {
            caption: 'Niveles de evidencia para evaluar afirmaciones sobre productos herbarios',
            rows: [
              ['Tipo de respaldo', 'Qué permite concluir', 'Límite principal'],
              ['Uso tradicional histórico', 'Plausibilidad cultural en molestias leves definidas.', 'No demuestra eficacia causal ni seguridad a largo plazo.'],
              ['Estudios in vitro / fitoquímica', 'Presencia de compuestos y mecanismos potenciales.', 'Falta de ADME real; posibles falsos positivos (p. ej., taninos).'],
              ['Estudios en animales', 'Seguridad preclínica inicial y efectos biológicos.', 'Diferencias metabólicas y dosis no extrapolables directamente a humanos.'],
              ['Ensayos clínicos (ECAC) / metaanálisis', 'Eficacia y perfil de RAM en población estudiada.', 'Válido solo para el extracto estandarizado, dosis y condición ensayada.'],
            ],
          },
          examples: [
            [
              'Auditoría crítica de una afirmación terapéutica en un folleto ficticio',
              [
                'Un folleto comercial afirma: "Un extracto vegetal cura la hipertensión porque inhibe una enzima en laboratorio".',
                'Evaluación de evidencia: se extrapola un dato in vitro a una enfermedad crónica grave en humanos sin ECAC ni aprobación sanitaria.',
                'Riesgo: podría inducir a un paciente a abandonar su tratamiento antihipertensivo prescrito.',
                'Respuesta formativa: distinguir claramente hallazgo experimental preliminar de eficacia clínica demostrada y desaconsejar sustituir tratamientos médicos.',
              ],
            ],
            [
              'Revisión estructurada ante sospecha de interacción herbario-fármaco',
              [
                'Caso ficticio: un usuario reporta pérdida de control de un fármaco de estrecho margen terapéutico (sustrato CYP3A4) 2 semanas después de iniciar un suplemento herbario sin registro.',
                'Paso 1: revisar curso temporal compatible con inducción enzimática (días/semanas).',
                'Paso 2: solicitar envase o fotografía de ingredientes completos (verificar nombre científico y posible mezcla no declarada).',
                'Paso 3: derivar al prescriptor sin suspender fármacos crónicos por cuenta propia y considerar reporte de sospecha al sistema de farmacovigilancia.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Caso educativo: omisión de consumo herbario en la anamnesis farmacéutica',
            context:
              'En una consulta ficticia de atención farmacéutica, una usuaria niega tomar "otros medicamentos" además de su terapia crónica, pero al preguntar específicamente por infusiones, gotas o cápsulas de origen natural menciona consumir diariamente dos extractos concentrados adquiridos por internet.',
            analysis:
              'Las personas suelen diferenciar "medicamentos de farmacia" de "productos naturales", ocultando exposiciones biológicamente activas con potencial de interacción PK/PD o toxicidad orgánica.',
            decision:
              'Formular preguntas abiertas y específicas sobre fitoterapéuticos, MHT, suplementos y tés concentrados; contrastar evidencia y seguridad en fuentes oficiales; y fomentar la comunicación transparente con el equipo de salud.',
          },
          commonErrors: [
            [
              'Asumir que "sin efectos adversos reportados por la tradición" equivale a "totalmente seguro".',
              'Cómo detectarlo: la tradición rara vez detecta eventos tardíos, hepatotoxicidad subclínica, teratogenicidad o interacciones con fármacos modernos.',
            ],
            [
              'Extrapolar la evidencia clínica de un extracto estandarizado patentado a cualquier infusión o cápsula genérica de la misma especie.',
              'Cómo detectarlo: distintos métodos de extracción y razones droga/extracto generan perfiles químicos y exposiciones muy diferentes.',
            ],
            [
              'Omitir indagar sobre productos herbarios durante la conciliación de medicamentos.',
              'Cómo detectarlo: muchos usuarios solo los declaran cuando se pregunta explícitamente por "hierbas, gotas, suplementos o remedios naturales".',
            ],
          ],
          practice: [
            [
              'Explica con un ejemplo conceptual por qué un estudio in vitro no basta para respaldar la indicación clínica de un producto herbario.',
              'Un compuesto puede mostrar actividad en tubo de ensayo pero no absorberse por vía oral, degradarse en el intestino/hígado (primer paso) o requerir concentraciones tóxicas in vivo.',
            ],
            [
              '¿Qué información mínima conviene recoger del envase si se sospecha una RAM asociada a un producto herbario?',
              'Nombre comercial y científico declarado, parte usada, fabricante/distribuidor, número de lote, fecha de vencimiento, registro o categoría sanitaria y lista de ingredientes concomitantes.',
            ],
            [
              'Menciona dos razones por las que existe mayor subnotificación de RAM en productos herbarios.',
              '(1) Percepción errónea de inocuidad absoluta por su origen natural; (2) falta de declaración explícita al equipo de salud o ausencia de lote/trazabilidad clara en compras informales.',
            ],
          ],
          unitSummary:
            'Se diferenció uso tradicional, evidencia preclínica y eficacia clínica demostrada; se analizaron interacciones herbario-fármaco y grupos vulnerables; y se destacó la importancia de la entrevista activa y la farmacovigilancia.',
          takeaway:
            'Origen natural no significa ausencia de riesgo ni eficacia automática: el nivel de evidencia define qué puede afirmarse responsablemente.',
          feedback:
            'Aplica la misma rigurosidad crítica al evaluar un producto herbario que al analizar un fármaco sintético de QF-503.',
          sources: [SRC_WHO_HERBAL, SRC_ISP_PORTAL],
        },
      },
      {
        title: 'Cap. 8: Marco regulatorio chileno de Medicamentos Herbarios Tradicionales (MHT), fitoterapéuticos y evaluación documental',
        lesson: {
          botanyVisual: 'evidence_traceability_panel',
          goal: 'Diferenciar el marco regulatorio chileno para Medicamentos Herbarios Tradicionales (MHT, NT N° 133 / NT N° 128) frente a productos fitoterapéuticos con registro sanitario ISP (Decreto Supremo N° 3/2010), y auditar expedientes ficticios de trazabilidad y calidad.',
          opening:
            'La calidad científica de un producto herbario se traduce en seguridad pública mediante regulación sanitaria. En Chile, el Instituto de Salud Pública (ISP) a través de la Agencia Nacional de Medicamentos (ANAMED) diferencia claramente entre preparaciones artesanales tradicionales (MHT) y productos farmacéuticos fitoterapéuticos registrados.',
          sections: [
            [
              '8.1 Medicamentos Herbarios Tradicionales (MHT): NT N° 133 y NT N° 128',
              'De acuerdo con el Reglamento del Sistema Nacional de Control de Productos Farmacéuticos de Uso Humano (D.S. N° 3/2010) y la Norma Técnica N° 133 (aprobada mediante Decreto Exento N° 25/2012), los Medicamentos Herbarios Tradicionales (MHT) corresponden a especies vegetales aisladas (sin mezclas entre sí), frescas o desecadas, enteras o trituradas, envasadas y etiquetadas artesanalmente para uso tradicional como auxiliares sintomáticos.',
              'La NT N° 133 oficializa el listado de 103 especies vegetales reconocidas para uso tradicional en Chile, detallando sus nombres comunes y científicos, partes usadas, propiedades tradicionales reconocidas y precauciones. Su almacenamiento, fraccionamiento y envasado artesanal se rigen por la Norma Técnica N° 128 en Establecimientos de Medicamento Herbario Tradicional (EMHT) autorizados.',
            ],
            [
              '8.2 Productos farmacéuticos fitoterapéuticos (con registro sanitario ISP)',
              'Cuando un producto herbario contiene extractos procesados industrialmente (tinturas, extractos secos estandarizados, cápsulas, comprimidos, jarabes), combina varias especies o declara indicaciones terapéuticas específicas fuera del envasado artesanal, ya NO califica como MHT. Debe tramitar un registro sanitario como producto farmacéutico fitoterapéutico ante el ISP/ANAMED, presentando antecedentes de calidad farmacéutica (identidad, pureza, estabilidad, BPM), seguridad y respaldo de eficacia acorde a su categoría.',
            ],
            [
              '8.3 Diferencia frente a alimentos y suplementos alimentarios',
              'En el mercado también circulan infusiones categorizadas como alimentos o suplementos alimentarios (bajo el Reglamento Sanitario de los Alimentos). Estos productos NO están autorizados para atribuirse propiedades terapéuticas de prevención, tratamiento o curación de enfermedades. Reconocer esta frontera regulatoria es esencial para la orientación farmacéutica ética y el combate contra la publicidad engañosa.',
            ],
            [
              '8.4 Auditoría documental integrada de expedientes ficticios',
              'Al evaluar un expediente o envase ficticio, el químico farmacéutico debe verificar sistemáticamente: (1) identidad botánica completa (binomio, autoría, parte usada), (2) trazabilidad de origen, lote y establecimiento autorizado, (3) respaldos de calidad (microscopía, perfil cromatográfico, contaminantes), (4) coherencia entre nivel de evidencia y texto del rotulado y (5) encuadre regulatorio exacto (MHT NT-133 vs. registro ISP vs. fuera de norma).',
            ],
          ],
          table: {
            caption: 'Comparación regulatoria educativa en Chile: MHT vs. fitoterapéutico registrado',
            rows: [
              ['Criterio', 'Medicamento Herbario Tradicional (MHT)', 'Producto fitoterapéutico (registrado ISP)'],
              ['Normativa clave', 'D.S. N° 3/2010, NT N° 133 (103 especies) y NT N° 128.', 'D.S. N° 3/2010 y exigencias de registro ANAMED/ISP.'],
              ['Presentación y mezcla', 'Planta o parte aislada, entera o triturada; envasado artesanal sin mezclas.', 'Formas farmacéuticas elaboradas (cápsulas, extractos, jarabes); permite mezclas justificadas.'],
              ['Registro sanitario', 'Exento de registro sanitario si se ajusta estrictamente a NT N° 133 y EMHT.', 'Requiere registro sanitario vigente otorgado por ISP/ANAMED.'],
              ['Declaraciones permitidas', 'Solo propiedades de uso tradicional listadas en NT N° 133 (auxiliar sintomático).', 'Indicaciones respaldadas y aprobadas en el registro sanitario.'],
              ['Control y vigilancia', 'Fiscalización de EMHT, calidad e identidad; farmacovigilancia.', 'BPM, control de lotes, estabilidad y farmacovigilancia formal.'],
            ],
          },
          examples: [
            [
              'Clasificación regulatoria de un producto herbario ficticio en cápsulas',
              [
                'Un producto ficticio se vende en cápsulas con extracto seco concentrado estandarizado de una especie incluida en NT N° 133, y asegura "aliviar síntomas digestivos crónicos".',
                'Evaluación: aunque la especie figure en NT N° 133, la presentación en cápsulas de extracto seco procesado industrialmente NO corresponde a un MHT artesanal.',
                'Encuadre correcto: requiere registro sanitario como producto fitoterapéutico ante ISP/ANAMED con respaldo de calidad, seguridad y eficacia.',
                'Acción formativa: verificar siempre el registro sanitario oficial antes de validar su comercialización o recomendar información técnica.',
              ],
            ],
            [
              'Revisión del puntaje documental simulado (panel interactivo)',
              [
                'Expediente MHT modelo (6/6 criterios): 100 / 100 pts (100 %). Identidad, trazabilidad, calidad, contaminantes, evidencia y encuadre claros.',
                'Fitoterapéutico ficticio parcial (3/6 criterios: identidad latina, QC básico y estatus regulatorio): 20 + 20 + 10 = 50 / 100 pts (50 %, 3 brechas críticas).',
                'Producto informal (1/6 criterios: solo advertencia textual): 15 / 100 pts (15 %, riesgo elevado de identidad o seguridad).',
                'Criterio ético: la ausencia de respaldo documental impide asegurar calidad e inocuidad.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Caso educativo integrador: evaluación documental de una mezcla herbaria artesanal',
            context:
              'Un establecimiento ficticio ofrece en bolsas artesanales una mezcla de tres plantas medicinales rotuladas como "Medicamento Herbario Tradicional" con promesa de "bajar la glicemia y reemplazar tratamientos orales".',
            analysis:
              'Se detectan tres incumplimientos simultáneos frente al marco chileno: (1) los MHT de la NT N° 133 son especies individuales aisladas, no mezclas; (2) no se permite declarar acciones terapéuticas que induzcan a reemplazar tratamientos médicos; (3) carece de trazabilidad de lote y evidencia clínica.',
            decision:
              'Clasificar el producto como no conforme desde el punto de vista educativo, explicar al usuario los riesgos de sustituir terapias prescritas y señalar la importancia de verificar los canales oficiales de fiscalización/reporte del ISP Chile.',
          },
          commonErrors: [
            [
              'Pensar que incluir una planta de la NT N° 133 autoriza a vender extractos en cápsulas sin registro sanitario.',
              'Cómo detectarlo: la exención de registro para MHT aplica únicamente a droga entera o triturada aislada, envasada artesanalmente bajo NT N° 128/133.',
            ],
            [
              'Confundir "autorización sanitaria de un establecimiento de alimentos" con "registro farmacéutico ISP".',
              'Cómo detectarlo: un alimento o suplemento no tiene permiso para atribuirse propiedades terapéuticas de prevención o curación de enfermedades.',
            ],
            [
              'Creer que un MHT artesanal puede comercializarse como mezcla de múltiples hierbas bajo la misma etiqueta de exención.',
              'Cómo detectarlo: la definición normativa de MHT en Chile aplica a especies vegetales aisladas, no a formulaciones compuestas.',
            ],
          ],
          practice: [
            [
              '¿Qué dos normas técnicas chilenas clave regulan el listado de especies MHT y los establecimientos de envasado artesanal (EMHT)?',
              'Norma Técnica N° 133 (Listado de Medicamentos Herbarios Tradicionales, 103 especies) y Norma Técnica N° 128 (requisitos para EMHT).',
            ],
            [
              'En el panel de auditoría documental, si un expediente cumple solo "nombre científico" (20 pts) y "trazabilidad" (20 pts), ¿cuál es su puntaje y qué brechas principales presenta?',
              'Puntaje = 40 / 100 (40 %, riesgo elevado). Faltan control de calidad/perfil cromatográfico, contaminantes, distinción de evidencia y encuadre regulatorio/advertencias.',
            ],
            [
              'Explica en una frase por qué la verificación regulatoria (ISP/ANAMED) complementa a la farmacognosia científica.',
              'Asegura que los estándares de identidad botánica, pureza, evidencia y comunicación honesta de riesgos se cumplan efectivamente en los productos que llegan a la población.',
            ],
          ],
          unitSummary:
            'Se integró el marco regulatorio chileno (D.S. N° 3/2010, NT N° 133, NT N° 128 y registro de fitoterapéuticos ante ISP/ANAMED) con la auditoría documental de identidad, calidad, evidencia y comunicación ética.',
          takeaway:
            'Comprender botánica, fitoquímica y evidencia culmina en proteger a la población verificando identidad, calidad, trazabilidad y encuadre regulatorio vigente.',
          feedback:
            'Usa los tres expedientes modelo en el panel interactivo y prueba desmarcar criterios para observar cómo impacta cada brecha en el puntaje documental.',
          sources: [SRC_ISP_NT133, SRC_ISP_NORM, SRC_ISP_PORTAL, SRC_WHO_HERBAL],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf504-u4-1',
        domain: 'Conocimiento',
        question: '¿Cuántas especies vegetales medicinales reconoce oficialmente la Norma Técnica N° 133 (Listado de Medicamentos Herbarios Tradicionales) en Chile?',
        options: ['12 especies.', '25 especies.', '50 especies.', '103 especies.'],
        correct: 3,
        explanation:
          'La NT N° 133 del MINSAL/ISP oficializa un listado de 103 especies vegetales para uso como Medicamento Herbario Tradicional en Chile.',
      },
      {
        id: 'qf504-u4-2',
        domain: 'Interpretación',
        question: 'Una cápsula industrial con extracto seco estandarizado de una especie incluida en la NT N° 133, ¿puede venderse como MHT exento de registro sanitario?',
        options: [
          'No; por ser un extracto procesado en forma farmacéutica industrial (cápsula), requiere registro sanitario como fitoterapéutico ante el ISP/ANAMED.',
          'Sí, cualquier forma farmacéutica queda exenta si menciona una planta chilena.',
          'Sí, siempre que se venda por internet sin etiqueta.',
          'Solo si se mezcla con tres plantas adicionales no listadas.',
        ],
        correct: 0,
        explanation:
          'Los MHT corresponden a partes vegetales aisladas (enteras o trituradas) envasadas artesanalmente; los extractos y formas farmacéuticas elaboradas requieren registro sanitario.',
      },
      {
        id: 'qf504-u4-3',
        domain: 'Cálculo',
        question: 'En la rúbrica educativa de auditoría (100 pts), un expediente cumple nombre científico (20), trazabilidad (20) y control QC (20), pero omite contaminantes (15), evidencia (15) y regulación (10). ¿Cuál es su puntaje?',
        options: ['40 %', '60 %', '75 %', '90 %'],
        correct: 1,
        explanation:
          '20 + 20 + 20 = 60 de 100 puntos (60 %): documentación parcial con brechas críticas que deben subsanarse.',
      },
      {
        id: 'qf504-u4-4',
        domain: 'Conocimiento',
        question: '¿Qué diferencia central existe entre el "uso tradicional documentado" y la "eficacia clínica demostrada"?',
        options: [
          'Son exactamente sinónimos en metodología científica.',
          'El uso tradicional sustituye por completo los ensayos clínicos en enfermedades graves.',
          'El uso tradicional refleja empleo cultural en molestias leves; la eficacia clínica exige ensayos controlados (ECAC) con extracto caracterizado.',
          'La eficacia clínica solo se evalúa con estudios in vitro.',
        ],
        correct: 2,
        explanation:
          'La tradición aporta contexto histórico y cultural, pero no demuestra causalidad ni descarta riesgos crónicos o interacciones; esto exige evidencia clínica rigurosa.',
      },
      {
        id: 'qf504-u4-5',
        domain: 'Caso aplicado',
        question: '¿Cuál es la respuesta adecuada si una bolsa artesanal mezcla tres hierbas y promete "curar la diabetes" bajo el rótulo MHT?',
        options: [
          'Aceptarla porque lleva palabras en latín.',
          'Recomendar suspender la medicación prescrita y probar la mezcla.',
          'Considerarla conforme siempre que no tenga mal olor.',
          'Reconocer el incumplimiento normativo (los MHT son especies aisladas sin promesas curativas) y advertir que no debe reemplazar tratamientos médicos.',
        ],
        correct: 3,
        explanation:
          'Los MHT no pueden ser mezclas ni realizar declaraciones terapéuticas que sustituyan tratamientos médicos indicados.',
      },
    ],
  },
];

export const QF504_ALL_LESSONS: Lesson[] = QF504_UNITS.flatMap(u => u.chapters.map(c => c.lesson));

export const QF504_FINAL_EXAM: EvalQuestion[] = [
  {
    id: 'qf504-final-1',
    domain: 'Conocimiento',
    question: '¿Qué recurso taxonómico internacional del Royal Botanic Gardens, Kew permite verificar nombres científicos aceptados y sinónimos?',
    options: [
      'Plants of the World Online (POWO).',
      'Una tabla de nombres comunes locales sin autoría.',
      'Un recetario gastronómico regional.',
      'Un catálogo comercial de precios mayoristas.',
    ],
    correct: 0,
    explanation:
      'POWO mantiene la base taxonómica global WCVP/IPNI con nombres aceptados, sinónimos y distribuciones.',
  },
  {
    id: 'qf504-final-2',
    domain: 'Cálculo',
    question: 'En un campo microscópico se cuentan 16 estomas (S) y 64 células epidérmicas (E). ¿Cuál es el índice estomático (IE)?',
    options: ['25,0', '20,0', '16,0', '80,0'],
    correct: 1,
    explanation: 'IE = [16 / (64 + 16)] × 100 = (16 / 80) × 100 = 20,0.',
  },
  {
    id: 'qf504-final-3',
    domain: 'Interpretación',
    question: '¿Por qué un rizoma fragmentado puede distinguirse de una raíz verdadera en la inspección macroscópica?',
    options: [
      'Porque el rizoma nunca almacena almidón.',
      'Porque la raíz posee flores y hojas verdes.',
      'Porque el rizoma es un tallo subterráneo con nudos, entrenudos y yemas axilares ausentes en la raíz verdadera.',
      'Porque ambos carecen por completo de tejido vascular.',
    ],
    correct: 2,
    explanation:
      'La presencia de nudos, entrenudos, yemas y cicatrices foliares es característica diagnóstica de los tallos (incluidos rizomas).',
  },
  {
    id: 'qf504-final-4',
    domain: 'Conocimiento',
    question: '¿Qué afirmación describe correctamente a los flavonoides?',
    options: [
      'Son unidades simples de isopreno C₅ volátiles.',
      'Siempre son alcaloides altamente tóxicos sin excepción.',
      'Solo se encuentran en rocas sedimentarias.',
      'Comparten el esqueleto polifenólico C6–C3–C6 y su actividad antioxidante in vitro no demuestra por sí sola eficacia clínica oral.',
    ],
    correct: 3,
    explanation:
      'Los flavonoides presentan estructura C6–C3–C6; su biodisponibilidad y metabolismo limitan extrapolar ensayos químicos in vitro a eficacia clínica.',
  },
  {
    id: 'qf504-final-5',
    domain: 'Cálculo',
    question: 'Una muestra de 500 g de flores desecadas contiene 20 g de materia vegetal ajena. ¿Cuál es el % m/m de materia extraña?',
    options: ['4,0 %', '2,5 %', '10,0 %', '20,0 %'],
    correct: 0,
    explanation: '(20 / 500) × 100 = 4,0 % m/m.',
  },
  {
    id: 'qf504-final-6',
    domain: 'Interpretación',
    question: 'Un perfil cromatográfico simulado conserva todos los tiempos de retención (t_R) de la referencia, pero con áreas reducidas al 43 %. ¿Qué sugiere principalmente?',
    options: [
      'Sustitución por una especie completamente distinta.',
      'Posible dilución, baja riqueza fitoquímica o agotamiento previo de la droga.',
      'Exceso de humedad únicamente en el solvente del detector.',
      'Confirmación de ausencia de cualquier riesgo de calidad.',
    ],
    correct: 1,
    explanation:
      'Mantener t_R y proporciones pero con menor intensidad apunta a concentración reducida (dilución, variabilidad agronómica o agotamiento).',
  },
  {
    id: 'qf504-final-7',
    domain: 'Cálculo',
    question: 'Un lote ficticio muestra media = 2,00 % y desviación estándar = 0,24 % en su marcador analítico. ¿Cuál es la RSD%?',
    options: ['2,4 %', '8,3 %', '12,0 %', '24,0 %'],
    correct: 2,
    explanation: 'RSD% = (0,24 / 2,00) × 100 = 12,0 %.',
  },
  {
    id: 'qf504-final-8',
    domain: 'Conocimiento',
    question: '¿Cuál es el riesgo de evaluar un lote únicamente con el promedio de varios análisis químicos o por un solo pico de t_R?',
    options: [
      'Ninguno; el promedio siempre garantiza uniformidad.',
      'Permite eliminar automáticamente los pesticidas.',
      'Aumenta la solubilidad de los heterósidos.',
      'Un promedio oculta lotes fuera de especificación y un solo t_R puede sufrir coelución con un adulterante.',
    ],
    correct: 3,
    explanation:
      'Se exige evaluar dispersión/conformidad individual por lote y confirmar identidad mediante huella completa, detección espectral y microscopía.',
  },
  {
    id: 'qf504-final-9',
    domain: 'Caso aplicado',
    question: 'Una investigación ficticia reporta que un extracto rico en taninos inhibe una enzima en placa en un 95 %. ¿Qué cautela metodológica es prioritaria?',
    options: [
      'Descartar interferencia inespecífica (precipitación/unión proteica de taninos) antes de postular actividad selectiva.',
      'Declarar que cura enfermedades humanas de inmediato.',
      'Suponer que los taninos jamás interactúan con proteínas.',
      'Omitir la confirmación botánica de la especie.',
    ],
    correct: 0,
    explanation:
      'Los taninos generan frecuentes falsos positivos in vitro al precipitar proteínas de forma inespecífica.',
  },
  {
    id: 'qf504-final-10',
    domain: 'Conocimiento',
    question: 'Según la normativa chilena, ¿qué rol cumple la Norma Técnica N° 128 junto con la NT N° 133?',
    options: [
      'Prohíbe el uso de nombres científicos en etiquetas.',
      'Establece los requisitos sanitarios y de infraestructura para los Establecimientos de Medicamento Herbario Tradicional (EMHT).',
      'Autoriza vender mezclas de hierbas con promesas curativas como alimentos.',
      'Reemplaza la farmacovigilancia del ISP.',
    ],
    correct: 1,
    explanation:
      'La NT N° 133 lista las 103 especies MHT y la NT N° 128 fija los requisitos de los EMHT dedicados a su almacenamiento, fraccionamiento y envasado artesanal.',
  },
  {
    id: 'qf504-final-11',
    domain: 'Cálculo',
    question: 'En un ensayo de pérdida por secado, 4,00 g de droga húmeda disminuyen a 3,64 g tras secado hasta masa constante. ¿Cuál es el porcentaje de pérdida?',
    options: ['3,6 %', '6,4 %', '9,0 %', '12,0 %'],
    correct: 2,
    explanation: '((4,00 − 3,64) / 4,00) × 100 = (0,36 / 4,00) × 100 = 9,0 % m/m.',
  },
  {
    id: 'qf504-final-12',
    domain: 'Caso aplicado',
    question: 'Una persona en tratamiento crónico consulta por empezar a tomar cápsulas herbarias sin registro sanitario adquiridas por internet. ¿Cuál es la conducta farmacéutica formativa adecuada?',
    options: [
      'Recomendarlas porque todo lo natural carece de efectos adversos.',
      'Sugerir reemplazar de inmediato su medicamento prescrito.',
      'Ignorar el consumo herbario por no ser un fármaco sintético.',
      'Advertir sobre falta de trazabilidad/control sanitario y posibles interacciones, distinguir tradición de evidencia clínica y recomendar evaluar junto al prescriptor.',
    ],
    correct: 3,
    explanation:
      'Sin registro ni trazabilidad existe riesgo de adulteración, contaminación o interacciones herbario-fármaco; la orientación responsable prioriza seguridad y evidencia.',
  },
];
