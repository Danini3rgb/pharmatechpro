import type { Lesson } from './lessons';
import type { EvalQuestion } from './unitSemesterAssessments';
import type { UniversityUnit } from './quimicaFarmaciaTrack';

export const QF204_UNITS: UniversityUnit[] = [
  // =========================================================================
  // UNIDAD 1 · SEMANAS 1–4
  // =========================================================================
  {
    unitNumber: 1,
    weeks: 'Semanas 1–4',
    title: 'Organización y estructura celular',
    summary:
      'Establece la teoría celular y los principios de organización biológica: comparación entre células procariotas y eucariotas, compartimentación en organelos membranosos, arquitectura dinámica del citoesqueleto y fundamentos para interpretar imágenes de microscopía óptica y electrónica.',
    chapters: [
      {
        title: 'Teoría celular, células procariotas y eucariotas, y compartimentación en organelos',
        lesson: {
          cellVisual: 'cell_compare',
          goal: 'Explicar los postulados de la teoría celular, diferenciar estructural y funcionalmente células procariotas y eucariotas, y relacionar la compartimentación en organelos membranosos con la eficiencia metabólica y la selectividad farmacológica.',
          opening:
            'Todo medicamento actúa sobre sistemas vivos cuya unidad mínima autónoma es la célula. Entender por qué una bacteria carece de núcleo y posee ribosomas 70S —mientras una célula humana compartmentaliza enzimas en mitocondrias, lisosomas y retículo endoplasmático— es la base conceptual de la selectividad terapéutica y la toxicología.',
          sections: [
            [
              'Postulados de la teoría celular y escalas biológicas',
              'La teoría celular moderna sostiene tres principios centrales: todos los seres vivos están formados por una o más células; la célula es la unidad estructural y funcional fundamental de la vida; y toda célula proviene de otra célula preexistente mediante división, transmitiendo su información genética hereditaria (ADN).',
              'La relación superficie/volumen impone un límite físico al tamaño celular. A medida que aumenta el diámetro de una esfera, su volumen (que determina la demanda metabólica) crece proporcionalmente al cubo (r³), mientras que su superficie de membrana (que controla el intercambio de nutrientes y desechos) solo crece al cuadrado (r²). Por eso las células eucariotas requieren sistemas internos de membranas y plegamientos que amplíen el área funcional.',
            ],
            [
              'Células procariotas frente a eucariotas',
              'Las células procariotas (bacterias y arqueas, típicamente de 1 a 5 μm) carecen de núcleo delimitado por membrana: su ADN circular se concentra en el nucleoide. No poseen organelos membranosos internos complejos, presentan ribosomas 70S y, en la mayoría de las bacterias, una pared celular rígida de peptidoglucano que aporta soporte osmótico. Usa el esquema interactivo superior para contrastar cada componente.',
              'Las células eucariotas (animales, vegetales y hongos, ~10 a 100 μm) albergan su ADN lineal asociado a histonas dentro de un núcleo rodeado por doble membrana con poros nucleares. Sus ribosomas citosólicos son 80S, mientras que las mitocondrias (y cloroplastos en plantas) conservan genoma propio y ribosomas 70S, rasgo clave de su origen endosimbiótico y también relevante para explicar ciertos efectos adversos de antibióticos que inhiben síntesis proteica.',
            ],
            [
              'Sistema endomembranoso y organelos energéticos y degradativos',
              'La compartimentación separa reacciones químicas incompatibles (por ejemplo, síntesis proteica en pH neutro citosólico frente a digestión ácida en lisosomas a pH ~4,5–5,0) y concentra sustratos y enzimas. El sistema endomembranoso agrupa la envoltura nuclear, el retículo endoplasmático rugoso (RER, síntesis y glicosilación inicial de proteínas de membrana o secreción), el retículo endoplasmático liso (REL, síntesis lipídica, reserva de Ca²⁺ y biotransformación oxidativa en hepatocitos), el aparato de Golgi (maduración, empaquetamiento y etiquetado molecular) y los lisosomas (hidrólisis enzimática ácida).',
              'Por fuera del sistema endomembranoso destacan las mitocondrias (doble membrana cuya membrana interna plegada en crestas sostiene la fosforilación oxidativa productora de ATP) y los peroxisomas (oxidación de ácidos grasos de cadena muy larga y detoxificación de peróxido de hidrógeno mediante catalasa).',
            ],
          ],
          table: {
            caption: 'Comparación estructural y relevancia farmacéutica de organelos y tipos celulares',
            rows: [
              ['Estructura / organelo', 'Característica clave', 'Relevancia conceptual en farmacia'],
              ['Nucleoide / pared (procariota)', 'ADN circular sin membrana; peptidoglucano', 'Blanco selectivo de antibacterianos de pared (p. ej., betalactámicos)'],
              ['RER y aparato de Golgi', 'Síntesis, glicosilación y secreción proteica', 'Producción celular de proteínas terapéuticas y anticuerpos'],
              ['REL (hepatocitos)', 'Enzimas oxidativas y síntesis de lípidos', 'Metabolismo de fase I de xenobióticos (p. ej., citocromos)'],
              ['Lisosomas (pH ~4,5–5,0)', 'Hidrolasas ácidas en lumen aislado', 'Degradación controlada y atrapamiento iónico de bases débiles'],
              ['Mitocondrias', 'Doble membrana, ATP y ribosomas 70S', 'Sensibilidad a toxicidad energética o inhibición ribosomal'],
            ],
          },
          examples: [
            [
              'Análisis paso a paso de selectividad celular frente a un agente antimicrobiano',
              [
                'Paso 1: Identificar la estructura blanco. Un antibacteriano conceptual se diseña para inhibir la síntesis del polímero de peptidoglucano.',
                'Paso 2: Comparar procariotas y eucariotas. Las bacterias poseen peptidoglucano externo a su membrana plasmática; las células animales humanas carecen de pared celular de peptidoglucano.',
                'Paso 3: Deducir la consecuencia fisiológica. El fármaco debilita la resistencia mecánica bacteriana y favorece la lisis osmótica sin afectar estructuralmente la membrana de las células humanas (base de la toxicidad selectiva).',
              ],
            ],
            [
              'Consecuencia de la relación superficie/volumen y compartimentación en un hepatocito',
              [
                'Paso 1: Comparar dos células esféricas ideales: radio r₁ = 1 μm (bacteria) frente a r₂ = 10 μm (célula eucariota).',
                'Paso 2: Calcular el cociente área/volumen (3/r). Para r₁ = 1 μm vale 3 μm⁻¹; para r₂ = 10 μm vale 0,3 μm⁻¹ (diez veces menor).',
                'Paso 3: Interpretar biológicamente. La célula grande no puede depender solo de su membrana plasmática para todas sus reacciones; compensa multiplicando membranas internas (REL, RER, crestas mitocondriales) que aportan gran superficie catalítica.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Por qué los lisosomas acumulan fármacos básicos débiles (atrapamiento lisosomal)',
            context:
              'Un estudiante observa en estudios de cultivo celular que un compuesto lipofílico con carácter de base débil se concentra mucho más dentro de los lisosomas que en el citosol.',
            analysis:
              'La compartimentación mantiene el lumen lisosomal ácido (pH ~4,5–5,0) mediante bombas de protones, frente al citosol cercano a pH ~7,2. La forma neutra lipofílica atraviesa la membrana del lisosoma, allí se protona adquiriendo carga positiva y queda atrapada al perder permeabilidad pasiva.',
            decision:
              'Considerar siempre el microambiente de pH de cada organelo al interpretar distribución intracelular, eficacia en blancos citosólicos o posibles fenómenos de acumulación tisular.',
          },
          commonErrors: [
            ['Creer que las células procariotas carecen de membrana plasmática o ribosomas.', 'Toda célula viva posee membrana plasmática y ribosomas; lo que falta en procariotas es envoltura nuclear y organelos membranosos.'],
            ['Pensar que los lisosomas funcionan bien al pH neutro del citosol.', 'Las hidrolasas lisosomales están optimizadas para pH ácido; esa compartimentación protege al resto de la célula en caso de rotura menor.'],
            ['Ignorar que las mitocondrias contienen ribosomas propios de tipo 70S.', 'Su origen endosimbiótico explica similitudes parciales con bacterias y posibles efectos adversos mitocondriales de ciertos antibióticos.'],
          ],
          practice: [
            ['¿Por qué la envoltura nuclear cuenta con complejos de poro nuclear altamente regulados?', 'Porque separa espacialmente la transcripción (núcleo) de la traducción (citosol) permitiendo un tráfico selectivo de ARNm, proteínas nucleares y subunidades ribosomales.'],
            ['Explique la relación funcional entre RER y aparato de Golgi en una célula secretora.', 'El RER sintetiza y pliega inicialmente proteínas destinadas a secreción o membrana; el Golgi las modifica (p. ej., glicosilación), clasifica y empaqueta en vesículas hacia su destino final.'],
            ['Un compuesto es capaz de inhibir la síntesis proteica en ribosomas 70S. ¿Qué estructura eucariota podría verse afectada secundariamente?', 'Las mitocondrias, ya que poseen genoma propio y ribosomas de tipo 70S distintos de los citosólicos 80S.'],
          ],
          unitSummary:
            'La teoría celular define la célula como unidad vital. Las procariotas carecen de núcleo y organelos membranosos, con ribosomas 70S y pared bacteriana; las eucariotas compensan su menor relación superficie/volumen mediante compartimentación (núcleo, RER, REL, Golgi, lisosomas, peroxisomas y mitocondrias), clave para el metabolismo y la selectividad terapéutica.',
          takeaway: 'La compartimentación separa pH, enzimas y reacciones incompatibles; entender esas diferencias explica la selectividad de muchos fármacos.',
          feedback: 'En el siguiente capítulo estudiarás el citoesqueleto y los fundamentos para interpretar imágenes microscópicas.',
          sources: [
            ['NCBI Bookshelf — Alberts et al., The Compartmentalization of Cells', 'https://www.ncbi.nlm.nih.gov/books/NBK26907/'],
            ['OpenStax Biology 2e — Chapter 4: Cell Structure', 'https://openstax.org/books/biology-2e/pages/4-introduction'],
            ['Universidad de Chile — Química y Farmacia', 'https://quimica.uchile.cl/carreras/4977/quimica-y-farmacia'],
          ],
        },
      },
      {
        title: 'Citoesqueleto, organización intracelular e interpretación de imágenes microscópicas',
        lesson: {
          goal: 'Diferenciar los tres sistemas del citoesqueleto (microfilamentos, filamentos intermedios y microtúbulos) según estructura y función, y elegir e interpretar adecuadamente imágenes de microscopía óptica, de fluorescencia y electrónica.',
          opening:
            'Lejos de ser una bolsa pasiva de líquido, el citosol está cruzado por una red dinámica de rieles y soportes mecánicos que dan forma a la célula, mueven vesículas y reparten cromosomas. Además, para estudiar todo ello necesitamos saber qué revela —y qué no puede resolver— cada tipo de microscopio.',
          sections: [
            [
              'Arquitectura de los tres sistemas del citoesqueleto',
              'Los microfilamentos de actina (~7 nm de diámetro) son polímeros flexibles y polarizados concentrados bajo la membrana plasmática (córtex celular). Participan en forma celular, migración, endocitosis y formación del anillo contráctil durante la citocinesis, interactuando con miosina.',
              'Los filamentos intermedios (~10 nm, p. ej., queratinas en epitelios, vimentina en mesénquima, láminas nucleares) son cuerdas fibrosas no polarizadas altamente resistentes a la tensión mecánica; protegen a tejidos sometidos a estrés como la epidermis y refuerzan la envoltura nuclear. Los microtúbulos (~25 nm) son cilindros huecos polarizados compuestos por dímeros de α- y β-tubulina que nacen del centrosoma. Funcionan como autopistas para motores moleculares (quinesinas hacia extremo + periférico y dineínas hacia extremo − central), estructuran cilios/flagelos y ensamblan el huso mitótico.',
            ],
            [
              'Inestabilidad dinámica y relevancia farmacológica de los microtúbulos',
              'Tanto la actina como los microtúbulos se polimerizan y despolimerizan continuamente (en microtúbulos, un proceso llamado inestabilidad dinámica regulado por hidrólisis de GTP). Cuando un agente bloquea la polimerización o estabiliza en exceso los microtúbulos, paraliza el ensamblaje funcional del huso mitótico e impide la segregación cromosómica durante la división celular.',
            ],
            [
              'Fundamentos e interpretación de microscopía óptica, fluorescencia y electrónica',
              'Dos conceptos definen la calidad de una imagen: aumento (cuántas veces más grande se ve la muestra) y poder de resolución (distancia mínima entre dos puntos que todavía se distinguen por separado). Aumentar sin mejorar la resolución solo genera «aumento vacío» borroso. La microscopía óptica de campo claro alcanza resolución cercana a ~200 nm (útil para células enteras, núcleos y bacterias grandes, pero incapaz de distinguir ribosomas o detalles finos de membrana).',
              'La microscopía de fluorescencia utiliza fluoróforos y anticuerpos marcados para localizar selectivamente proteínas específicas (p. ej., tubulina en verde, ADN en azul) incluso en células vivas o fijadas. La microscopía electrónica de transmisión (MET) emplea haces de electrones en vacío y ofrece resolución nanométrica/subnanométrica para cortes ultrafinos de crestas mitocondriales o bicapas; la de barrido (MEB) ofrece topografía tridimensional de superficies celulares.',
            ],
          ],
          table: {
            caption: 'Comparación de componentes del citoesqueleto y técnicas microscópicas principales',
            rows: [
              ['Sistema / técnica', 'Diámetro / resolución típica', 'Función o aplicación principal'],
              ['Microfilamentos (actina)', '~7 nm (polarizado)', 'Córtex, migración, endocitosis y citocinesis'],
              ['Filamentos intermedios', '~10 nm (no polarizado)', 'Resistencia mecánica tisular y lámina nuclear'],
              ['Microtúbulos (tubulina)', '~25 nm (polarizado)', 'Huso mitótico, tráfico vesicular, cilios/flagelos'],
              ['Microscopía óptica / fluorescencia', 'Resolución ~200 nm', 'Células vivas, localización específica con fluoróforos'],
              ['Electrónica (MET / MEB)', 'Resolución ~0,2–5 nm', 'Ultraestructura interna (MET) y superficie 3D (MEB)'],
            ],
          },
          examples: [
            [
              'Selección razonada de microscopía para observar distintos objetivos celulares',
              [
                'Paso 1: Objetivo A — evaluar la migración en tiempo real de células vivas en cultivo y localizar una proteína de membrana. Elección: microscopía de fluorescencia en vivo, porque permite contraste específico sin someter la muestra al vacío.',
                'Paso 2: Objetivo B — visualizar crestas mitocondriales internas y el grosor de una bicapa lipídica (~5 nm). Elección: MET, ya que la resolución óptica (~200 nm) es insuficiente para estructuras de escala nanométrica.',
                'Paso 3: Objetivo C — examinar la textura tridimensional de microvellosidades intestinales. Elección: MEB.',
              ],
            ],
            [
              'Interpretación paso a paso de un bloqueo del tráfico intracelular en microtúbulos',
              [
                'Paso 1: Identificar la polaridad del riel. Los microtúbulos tienen extremo (−) anclado en el centrosoma cercano al núcleo y extremo (+) orientado hacia la periferia.',
                'Paso 2: Asociar cada motor molecular. Las quinesinas transportan vesículas secretoras hacia la periferia (+); las dineínas retornan compartimentos endocíticos hacia el centro (−).',
                'Paso 3: Predecir el efecto de despolimerizar microtúbulos. Se interrumpe tanto el transporte vesicular de larga distancia como la separación de cromosomas en el huso mitótico.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Lectura correcta de barras de escala y artefactos de fijación en reportes celulares',
            context:
              'Un informe preclínico muestra una imagen etiquetada como «microscopía óptica 4000×» donde se afirma observar directamente la bicapa fosfolipídica de 5 nm de espesor como una doble línea nítida.',
            analysis:
              'Por el límite de difracción de la luz visible (~200 nm), ningún microscopio óptico convencional puede resolver una estructura de 5 nm por mucho que se amplíe digitalmente la fotografía. Ampliar más allá del límite físico produce aumento vacío sin detalle real.',
            decision:
              'Exigir siempre la barra de escala en μm o nm, confirmar qué técnica produjo la imagen (MET para bicapas o ultraestructura) y evaluar posibles artefactos derivados de la fijación química o deshidratación.',
          },
          commonErrors: [
            ['Confundir aumento total con poder de resolución en microscopía.', 'Recuerda que la resolución depende de la longitud de onda y la apertura numérica; no basta con agrandar una imagen borrosa.'],
            ['Asumir que los filamentos intermedios actúan como rieles para motores moleculares.', 'No son polarizados ni usan ATP/GTP para motores direccionales; actúan como cables estructurales de resistencia mecánica.'],
            ['Creer que la microscopía electrónica permite observar células vivas nadando normalmente.', 'El alto vacío y la preparación de muestra (fijación/deshidratación/recubrimiento) hacen incompatibles la MET y MEB convencionales con células vivas.'],
          ],
          practice: [
            ['Si se bloquea la polimerización de actina pero los microtúbulos permanecen intactos, ¿qué etapa final de la división se afecta principalmente?', 'La citocinesis (separación física del citoplasma), pues el anillo contráctil depende de actina y miosina.'],
            ['¿Qué motor molecular traslada una vesícula recién salida del Golgi hacia la membrana plasmática periférica?', 'La quinesina, que avanza hacia el extremo (+) de los microtúbulos.'],
            ['¿Qué microscopio elegiría para comprobar si un fármaco altera las crestas internas de las mitocondrias?', 'Microscopía electrónica de transmisión (MET), ya que su resolución permite visualizar membranas internas de escala nanométrica.'],
          ],
          unitSummary:
            'El citoesqueleto integra actina (dinámica cortical y citocinesis), filamentos intermedios (resistencia mecánica) y microtúbulos (huso mitótico y transporte con quinesinas/dineínas). Interpretar imágenes exige distinguir aumento de resolución y reconocer el alcance propio de óptica, fluorescencia, MET y MEB.',
          takeaway: 'En microscopía manda la resolución, no el zoom: la barra de escala y la técnica dicen qué es real y qué es artefacto.',
          feedback: 'En la Unidad 2 estudiarás la membrana plasmática y cómo moléculas y fármacos logran atravesarla.',
          sources: [
            ['OpenStax Biology 2e — Chapter 4: Cell Structure', 'https://openstax.org/books/biology-2e/pages/4-introduction'],
            ['NCBI Bookshelf — Alberts et al., The Compartmentalization of Cells', 'https://www.ncbi.nlm.nih.gov/books/NBK26907/'],
          ],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf204-u1-q1',
        domain: 'Conocimiento',
        question: '¿Cuál de las siguientes estructuras está presente tanto en bacterias (procariotas) como en células humanas (eucariotas)?',
        options: ['Envoltura nuclear', 'Aparato de Golgi', 'Membrana plasmática y ribosomas', 'Pared de peptidoglucano'],
        correct: 2,
        explanation: 'Todas las células vivas poseen membrana plasmática y ribosomas; en cambio, las bacterias carecen de núcleo y Golgi, y las humanas carecen de pared de peptidoglucano.',
      },
      {
        id: 'qf204-u1-q2',
        domain: 'Interpretación',
        question: 'En un hepatocito, ¿por qué un fármaco lipofílico con carácter de base débil puede acumularse selectivamente en los lisosomas?',
        options: [
          'Porque los lisosomas tienen pH más alcalino que el citosol',
          'Porque al ingresar al lumen ácido (pH ~4,5–5,0) se protona y queda atrapado por perder permeabilidad pasiva',
          'Porque los lisosomas carecen de membrana lipídica',
          'Porque la bomba de sodio expulsa el fármaco hacia el interior lisosomal',
        ],
        correct: 1,
        explanation: 'El gradiente de pH mantenido por bombas de protones ioniza a la base débil dentro del lisosoma, dificultando su difusión de regreso al citosol.',
      },
      {
        id: 'qf204-u1-q3',
        domain: 'Conocimiento',
        question: '¿Qué componente del citoesqueleto forma el huso mitótico y sirve de riel polarizado para quinesinas y dineínas?',
        options: ['Microfilamentos de actina', 'Filamentos intermedios de queratina', 'Microtúbulos de α/β-tubulina', 'Colágeno extracelular'],
        correct: 2,
        explanation: 'Los microtúbulos (~25 nm) son cilindros polarizados de tubulina que organizan el huso mitótico y permiten el transporte direccional con motores moleculares.',
      },
      {
        id: 'qf204-u1-q4',
        domain: 'Caso aplicado',
        question: 'Un investigador necesita observar directamente las crestas internas de una mitocondria (< 20 nm de espesor). La técnica adecuada es:',
        options: [
          'Microscopía óptica de campo claro con zoom digital',
          'Microscopía electrónica de transmisión (MET)',
          'Lupa estereoscópica',
          'Observación a simple vista con tinción azul',
        ],
        correct: 1,
        explanation: 'La microscopía óptica está limitada a ~200 nm por difracción; solo la MET ofrece resolución nanométrica para cortes internos ultraestructurales.',
      },
      {
        id: 'qf204-u1-q5',
        domain: 'Interpretación',
        question: 'Cuando aumenta el radio de una célula esférica sin compartimentación interna, su relación superficie/volumen (3/r):',
        options: ['Aumenta proporcionalmente a r²', 'Se mantiene constante', 'Disminuye, dificultando el intercambio con el entorno', 'Se vuelve negativa'],
        correct: 2,
        explanation: 'El volumen crece más rápido (r³) que el área (r²), reduciendo la relación 3/r y motivando el desarrollo de membranas internas en eucariotas.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 2 · SEMANAS 5–8
  // =========================================================================
  {
    unitNumber: 2,
    weeks: 'Semanas 5–8',
    title: 'Membranas y transporte celular',
    summary:
      'Explora la arquitectura de la bicapa lipídica y las proteínas de membrana bajo el modelo de mosaico fluido, distingue difusión simple, ósmosis, transporte facilitado, transporte activo y tráfico vesicular, y conecta estos mecanismos con la absorción conceptual de medicamentos.',
    chapters: [
      {
        title: 'Estructura de la membrana plasmática, bicapa lipídica y proteínas de membrana',
        lesson: {
          cellVisual: 'membrane_transport',
          goal: 'Describir el modelo de mosaico fluido de la membrana plasmática, explicar el papel de fosfolípidos, colesterol y proteínas integrales/periféricas, y relacionar su asimetría y permeabilidad selectiva con el cruce de solutos y fármacos.',
          opening:
            'La membrana plasmática es simultáneamente una barrera hidrofóbica que resguarda la identidad química de la célula y una plataforma inteligente de canales, transportadores, bombas y receptores. Prácticamente todo medicamento que debe actuar dentro de una célula necesita cruzar o interactuar con ella.',
          sections: [
            [
              'Bicapa fosfolipídica, carácter anfipático y fluidez',
              'Los fosfolípidos son moléculas anfipáticas con una cabeza polar hidrofílica (fosfato y grupo variable) y dos colas apolares hidrofóbicas de ácidos grasos. En medio acuoso se autoensamblan espontáneamente en una bicapa de ~4–5 nm cuyo núcleo hidrofóbico excluye iones y solutos muy polares, mientras permite el paso de gases (O₂, CO₂) y moléculas pequeñas lipofílicas.',
              'Según el modelo de mosaico fluido, los lípidos y muchas proteínas difunden lateralmente en el plano de la bicapa (rara vez hacen flip-flop espontáneo entre monocapas sin enzimas llamadas flipasas). El colesterol se intercala entre fosfolípidos y actúa como amortiguador de fluidez: reduce la movilidad excesiva a temperaturas altas y evita la solidificación rígida a temperaturas bajas. Las cadenas insaturadas (con dobleces cis) también aumentan la fluidez.',
            ],
            [
              'Asimetría de membrana y proteínas integrales frente a periféricas',
              'Las dos monocapas no son idénticas: los glucolípidos y cadenas oligosacáridas de glucoproteínas (glucocálix) miran hacia el exterior celular participando en reconocimiento y protección, mientras ciertos fosfolípidos con carga negativa (como fosfatidilserina) permanecen normalmente en la cara citosólica (su exposición externa actúa como señal temprana de apoptosis).',
              'Las proteínas integrales (transmembrana) atraviesan el núcleo hidrofóbico mediante segmentos α-hélice apolares (o barriles β en bacterias/mitocondrias) y cumplen funciones de canales, transportadores, bombas ATPasas y receptores. Las proteínas periféricas se asocian mediante interacciones no covalentes a las superficies polares o al citoesqueleto cortical.',
            ],
          ],
          table: {
            caption: 'Componentes de la membrana plasmática y su relación con permeabilidad y fármacos',
            rows: [
              ['Componente', 'Ubicación / propiedad', 'Función clave'],
              ['Fosfolípidos anfipáticos', 'Bicapa con núcleo apolar (~4–5 nm)', 'Barrera selectiva que restringe iones y moléculas polares grandes'],
              ['Colesterol', 'Intercalado en el núcleo lipídico', 'Modula fluidez térmica y estabilidad mecánica'],
              ['Glucocálix (carbohidratos)', 'Solo cara externa (asimetría)', 'Reconocimiento celular y protección química superficial'],
              ['Proteínas transmembrana', 'Dominios apolares en la bicapa', 'Canales, transportadores, bombas y receptores farmacológicos'],
              ['Proteínas periféricas', 'Superficie interna/externa', 'Anclaje al citoesqueleto y señalización intracelular'],
            ],
          },
          examples: [
            [
              'Predicción cualitativa de permeabilidad pasiva a través de la bicapa',
              [
                'Paso 1: Comparar una molécula pequeña no ionizada y lipofílica frente a un ion con carga neta (+1 o −1).',
                'Paso 2: Evaluar su afinidad por el núcleo hidrofóbico. La especie no ionizada atraviesa la bicapa con facilidad por difusión simple; el ion está rodeado por una capa de hidratación polar cuya energía de desolvatación impide el cruce libre.',
                'Paso 3: Conectar con fármacos ácidos y bases débiles. Su fracción no ionizada (dependiente del pH local y el pK_a) es la que cruza preferentemente por difusión pasiva.',
              ],
            ],
            [
              'Interpretación paso a paso del efecto de la composición lipídica sobre la fluidez',
              [
                'Paso 1: Comparar una membrana rica en ácidos grasos saturados largos frente a otra rica en insaturados cis cortos.',
                'Paso 2: Analizar el empaquetamiento. Las colas saturadas rectas se compactan densamente (mayor rigidez y mayor punto de transición); las colas insaturadas con dobleces impiden el empaquetamiento estrecho (mayor fluidez).',
                'Paso 3: Evaluar la adición de colesterol. Modera ambos extremos, manteniendo una fluidez intermedia funcional compatible con la actividad de receptores y canales.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Influencia del pH gástrico e intestinal en la difusión pasiva de fármacos ionizables',
            context:
              'Un estudiante analiza por qué un ácido débil administrado por vía oral se encuentra mayormente en forma no ionizada en medio ácido, mientras se ioniza progresivamente en medio más alcalino.',
            analysis:
              'Solo la fracción neutra (no ionizada) es suficientemente lipofílica para disolverse en el núcleo hidrofóbico de la bicapa lipídica y cruzar por difusión simple. Sin embargo, la absorción intestinal global también depende decisivamente de la enorme superficie de microvellosidades del intestino delgado.',
            decision:
              'Integrar siempre dos factores al explicar absorción oral: el equilibrio de ionización (pK_a/pH) para permeabilidad de membrana y el área superficial/vascularización del segmento digestivo.',
          },
          commonErrors: [
            ['Imaginar la bicapa lipídica como un muro rígido y estático.', 'Es un mosaico fluido donde lípidos y proteínas migran lateralmente de modo continuo.'],
            ['Creer que el colesterol siempre endurece la membrana a cualquier temperatura.', 'A bajas temperaturas dificulta el empaquetamiento cristalino, actuando como amortiguador bidireccional de fluidez.'],
            ['Suponer que las dos caras (interna y externa) de la membrana tienen igual composición.', 'La membrana es marcadamente asimétrica; el glucocálix es exclusivamente extracelular y la fosfatidilserina es normalmente intracelular.'],
          ],
          practice: [
            ['¿Por qué una proteína integral de canal requiere una cara exterior hidrofóbica y un poro interior polar?', 'La cara externa interactúa con las colas apolares de los fosfolípidos para anclarse en la bicapa, mientras el interior polar permite el paso hidratado de iones o moléculas hidrofílicas.'],
            ['¿Qué evento celular se señala cuando la fosfatidilserina pasa anormalmente de la cara interna a la externa?', 'Actúa como una señal clásica de reconocimiento («cómeme») para fagocitosis durante la apoptosis (muerte celular programada).'],
            ['Explique por qué el O₂ cruza la membrana mucho más rápido que un ion Na⁺.', 'El O₂ es pequeño y apolar (se disuelve en el centro lipídico), mientras el Na⁺ posee carga y fuerte hidratación acuosa que requiere canales proteicos específicos.'],
          ],
          unitSummary:
            'La membrana plasmática es un mosaico fluido y asimétrico de fosfolípidos anfipáticos, colesterol amortiguador de fluidez, glucolípidos externos y proteínas integrales/periféricas. Su núcleo apolar confiere permeabilidad selectiva y hace que los transportadores y canales sean indispensables para iones y moléculas polares.',
          takeaway: 'En la bicapa lipídica, la forma neutra lipofílica cruza por difusión simple; la carga eléctrica exige una proteína de transporte.',
          feedback: 'En el siguiente capítulo cuantificarás gradientes, ósmosis, transporte activo y tráfico vesicular.',
          sources: [
            ['NCBI Bookshelf — Alberts et al., Membrane Structure', 'https://www.ncbi.nlm.nih.gov/books/NBK21055/'],
            ['OpenStax Biology 2e — Chapter 5: Structure and Function of Plasma Membranes', 'https://openstax.org/books/biology-2e/pages/5-introduction'],
          ],
        },
      },
      {
        title: 'Difusión, ósmosis, transporte facilitado y activo, y tráfico vesicular',
        lesson: {
          cellVisual: 'gradient_osmosis',
          goal: 'Predecir el sentido del flujo en difusión, ósmosis y transporte facilitado, distinguir transporte activo primario y secundario (gradientes electroquímicos), y explicar los mecanismos de endocitosis/exocitosis aplicados a absorción y formulaciones farmacéuticas.',
          opening:
            'Cada minuto tus células gastan una fracción sustancial de su ATP en bombear Na⁺ hacia afuera y K⁺ hacia adentro para sostener el gradiente electroquímico que impulsa la captación de glucosa, la señalización nerviosa y el equilibrio osmótico del organismo.',
          sections: [
            [
              'Difusión simple, ley de Fick, ósmosis y tonicidad',
              'La difusión simple mueve solutos sin gasto de ATP desde zonas de mayor concentración hacia zonas de menor concentración (a favor del gradiente). Conceptualmente, la tasa de flujo sigue la primera ley de Fick: es proporcional al área de membrana A, a la permeabilidad P y a la diferencia de concentración ΔC, e inversamente proporcional al espesor de la bicapa.',
              'La ósmosis es el desplazamiento neto de agua a través de una membrana semipermeable (facilitado en muchas células por canales llamados acuaporinas) hacia la región de mayor concentración de solutos no permeables. Frente a una osmolaridad intracelular referencial de ~300 mOsm/L, un medio isotónico mantiene el volumen; uno hipotónico provoca entrada de agua e hinchamiento (riesgo de hemólisis); uno hipertónico induce salida de agua y crenación. Prueba estos tres escenarios en el deslizador interactivo superior.',
            ],
            [
              'Transporte facilitado y transporte activo (primario y secundario)',
              'El transporte facilitado también ocurre a favor del gradiente (sin ATP directo), pero emplea canales proteicos (rápidos, selectivos) o transportadores/carriers (sufren cambio conformacional y muestran saturación a altas concentraciones, similar a cinética enzimática).',
              'El transporte activo mueve solutos EN CONTRA de su gradiente electroquímico. El activo primario consume energía directamente (p. ej., ATPasa Na⁺/K⁺, que extrae 3 Na⁺ e introduce 2 K⁺ por cada ATP hidrolizado, manteniendo el potencial negativo interno; o bombas ABC como la glicoproteína P que expulsan xenobióticos). El activo secundario (simporte o antiporte) aprovecha la energía almacenada en el gradiente de Na⁺ o H⁺ creado por una bomba primaria (p. ej., cotransporte Na⁺/glucosa en epitelio intestinal).',
            ],
            [
              'Transporte vesicular y relación conceptual con medicamentos',
              'Las macromoléculas y partículas grandes no atraviesan canales ni bicapas directamente; ingresan o salen mediante vesículas membranosas con gasto de energía. La endocitosis (fagocitosis, pinocitosis o endocitosis mediada por receptor dependiente de clatrina) internaliza material extracelular. La exocitosis fusiona vesículas internas con la membrana plasmática para secretar hormonas, neurotransmisores o enzimas.',
            ],
          ],
          table: {
            caption: 'Comparación integral de mecanismos de transporte transmembrana',
            rows: [
              ['Mecanismo', 'Requerimiento energético', 'Dirección / rasgo distintivo'],
              ['Difusión simple', 'Pasivo (sin ATP)', 'A favor de ΔC; no saturable; gases y lipofílicos pequeños'],
              ['Transporte facilitado', 'Pasivo (sin ATP)', 'A favor del gradiente; saturable (carriers) o muy rápido (canales)'],
              ['Activo primario', 'ATP directo', 'Contra gradiente; p. ej., Na⁺/K⁺-ATPasa y bombas de eflujo ABC'],
              ['Activo secundario', 'Gradiente iónico previo', 'Simporte/antiporte acoplado (p. ej., Na⁺/glucosa)'],
              ['Endocitosis / exocitosis', 'ATP y citoesqueleto', 'Tráfico de vesículas para macromoléculas y secreción'],
            ],
          },
          examples: [
            [
              'Evaluación paso a paso de tonicidad en soluciones intravenosas educativas',
              [
                'Paso 1: Tomar como referencia fisiológica una osmolaridad intracelular de eritrocitos de ~300 mOsm/L.',
                'Paso 2: Comparar tres medios en el simulador interactivo: 150 mOsm/L (hipotónico, Δ = −150), 300 mOsm/L (isotónico, Δ = 0) y 500 mOsm/L (hipertónico, Δ = +200).',
                'Paso 3: Deducir el flujo de agua. En 150 mOsm/L entra agua (riesgo de hemólisis); en 300 mOsm/L el volumen se conserva estable; en 500 mOsm/L sale agua produciendo crenación. Por eso los vehículos IV convencionales se formulan cercanos a la isotonicidad.',
              ],
            ],
            [
              'Acoplamiento entre transporte activo primario y secundario en el enterocito',
              [
                'Paso 1: En la membrana basolateral, la bomba Na⁺/K⁺ (activo primario) hidroliza ATP para sacar 3 Na⁺ e ingresar 2 K⁺, manteniendo bajo el Na⁺ intracelular.',
                'Paso 2: En la membrana apical, el cotransportador Na⁺/glucosa (activo secundario, simporte) aprovecha la entrada espontánea de Na⁺ para arrastrar glucosa dentro del enterocito incluso en contra de su gradiente.',
                'Paso 3: Finalmente, transportadores facilitados basolaterales entregan la glucosa hacia la circulación portal.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Bombas de eflujo ABC (glicoproteína P) como barrera funcional de absorción',
            context:
              'Un fármaco lipofílico atraviesa fácilmente la bicapa del epitelio intestinal por difusión simple, pero su biodisponibilidad oral resulta inesperadamente baja en los estudios.',
            analysis:
              'El epitelio intestinal y la barrera hematoencefálica expresan bombas de eflujo de transporte activo primario dependientes de ATP (familia ABC, como la glicoproteína P), capaces de capturar sustratos y expulsarlos activamente de regreso hacia el lumen intestinal.',
            decision:
              'No asumir que lipofilia alta garantiza alta biodisponibilidad: evaluar si el fármaco es sustrato o inhibidor de transportadores de eflujo y considerar posibles interacciones cuando dos medicamentos comparten la misma bomba.',
          },
          commonErrors: [
            ['Creer que la ósmosis mueve solutos desde el lado más concentrado al más diluido.', 'La ósmosis es específicamente el movimiento neto de agua hacia el lado con mayor concentración de solutos impermeables.'],
            ['Pensar que el transporte activo secundario no gasta energía celular.', 'Aunque no hidroliza ATP en el mismo transportador, depende del gradiente iónico sostenido por una bomba primaria que sí consume ATP.'],
            ['Confundir difusión simple con transporte facilitado respecto a la saturación.', 'Solo las proteínas transportadoras (carriers) presentan un número finito de sitios y se saturan al elevar la concentración de sustrato.'],
          ],
          practice: [
            ['¿Qué ocurre con un eritrocito colocado en un medio de 150 mOsm/L?', 'Al ser hipotónico respecto a los ~300 mOsm/L intracelulares, entra agua neta por ósmosis y la célula se hincha con riesgo de lisis.'],
            ['¿Qué propiedad cinética distingue a un transportador facilitado (carrier) de la difusión simple?', 'La saturabilidad (alcanza una velocidad máxima V_max cuando todos los sitios transportadores están ocupados) y la especificidad/competencia por sustrato.'],
            ['Clasifique el ingreso de anticuerpos o nanopartículas unidas a receptores de membrana.', 'Endocitosis mediada por receptor (transporte vesicular dependiente de energía y remodelación de membrana).'],
          ],
          unitSummary:
            'Difusión simple, canales y carriers operan pasivamente a favor del gradiente; la ósmosis equilibra osmolaridad moviendo agua. El transporte activo (primario con ATP y secundario acoplado a gradientes) bombea en contra del gradiente, y el tráfico vesicular moviliza macromoléculas.',
          takeaway: 'En farmacia, la absorción no depende solo de difusión pasiva: bombas de eflujo, transportadores y tonicidad son igualmente decisivos.',
          feedback: 'En la Unidad 3 avanzarás hacia el flujo de información genética, la expresión de proteínas y la señalización por receptores.',
          sources: [
            ['NCBI Bookshelf — Alberts et al., Membrane Structure', 'https://www.ncbi.nlm.nih.gov/books/NBK21055/'],
            ['OpenStax Biology 2e — Chapter 5: Structure and Function of Plasma Membranes', 'https://openstax.org/books/biology-2e/pages/5-introduction'],
          ],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf204-u2-q1',
        domain: 'Conocimiento',
        question: 'En la membrana plasmática, ¿qué función principal cumple el colesterol intercalado entre los fosfolípidos?',
        options: [
          'Actuar como enzima que sintetiza ATP directamente',
          'Amortiguar la fluidez de la bicapa evitando tanto rigidez excesiva como fluidez desordenada',
          'Formar la pared rígida de peptidoglucano',
          'Transmitir impulsos nerviosos por sí solo',
        ],
        correct: 1,
        explanation: 'El colesterol regula bidireccionalmente la fluidez de la membrana ante variaciones térmicas y aporta estabilidad mecánica.',
      },
      {
        id: 'qf204-u2-q2',
        domain: 'Interpretación',
        question: 'Una célula con osmolaridad interna de 300 mOsm/L se sumerge en una solución de 500 mOsm/L de soluto impermeable. El resultado esperado es:',
        options: [
          'Entrada neta de agua e hinchamiento (hipotónica)',
          'Salida neta de agua y pérdida de volumen celular (hipertónica)',
          'Equilibrio sin cambios (isotónica)',
          'Ruptura inmediata por exceso de ATP',
        ],
        correct: 1,
        explanation: 'El medio externo tiene mayor osmolaridad (hipertónico), por lo que el agua sale por ósmosis reduciendo el volumen celular (crenación).',
      },
      {
        id: 'qf204-u2-q3',
        domain: 'Conocimiento',
        question: 'La bomba Na⁺/K⁺-ATPasa constituye un ejemplo clásico de:',
        options: ['Difusión simple', 'Transporte facilitado pasivo', 'Transporte activo primario', 'Ósmosis mediada por acuaporinas'],
        correct: 2,
        explanation: 'Hidroliza ATP directamente para transportar 3 Na⁺ hacia afuera y 2 K⁺ hacia adentro en contra de sus gradientes electroquímicos.',
      },
      {
        id: 'qf204-u2-q4',
        domain: 'Caso aplicado',
        question: '¿Por qué un fármaco muy lipofílico puede mostrar baja biodisponibilidad oral pese a cruzar bien por difusión simple?',
        options: [
          'Porque es demasiado pequeño para entrar a las células',
          'Porque puede ser expulsado activamente hacia el lumen por bombas de eflujo ABC como la glicoproteína P',
          'Porque la bicapa carece de regiones apolares',
          'Porque el intestino no presenta superficie absortiva',
        ],
        correct: 1,
        explanation: 'Las bombas de eflujo dependientes de ATP limitan la absorción neta devolviendo el fármaco al lumen intestinal.',
      },
      {
        id: 'qf204-u2-q5',
        domain: 'Interpretación',
        question: '¿Qué rasgo diferencia al transporte facilitado por transportador (carrier) de la difusión simple?',
        options: [
          'El transporte facilitado requiere ATP directo',
          'El transportador es saturable (llega a V_max) y muestra especificidad/competencia',
          'La difusión simple solo ocurre en bacterias',
          'El transportador mueve siempre en contra del gradiente',
        ],
        correct: 1,
        explanation: 'Como el número de proteínas transportadoras en la membrana es limitado, el flujo alcanza un techo (V_max) al saturarse los sitios de unión.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 3 · SEMANAS 9–12
  // =========================================================================
  {
    unitNumber: 3,
    weeks: 'Semanas 9–12',
    title: 'Información genética, síntesis proteica y señalización celular',
    summary:
      'Conecta el flujo conceptual ADN → ARN → proteína (replicación, transcripción, maduración, traducción y tráfico de proteínas) y la regulación génica con los mecanismos generales de receptores y transducción de señales intracelulares relevantes en farmacología.',
    chapters: [
      {
        title: 'Material genético, flujo ADN–ARN–proteína, regulación génica y destino proteico',
        lesson: {
          cellVisual: 'central_dogma',
          goal: 'Describir la organización de ADN y ARN, explicar conceptualmente replicación, transcripción, procesamiento del ARNm y traducción ribosomal, y relacionar la regulación génica y el destino de proteínas con blancos y biotecnología farmacéutica.',
          opening:
            'Casi todos los blancos terapéuticos —enzimas, canales, receptores, transportadores— y también los biofármacos modernos como la insulina recombinante y los anticuerpos monoclonales nacen del flujo ordenado de información genética desde el ADN hasta proteínas correctamente plegadas y localizadas.',
          sections: [
            [
              'ADN, ARN y organización cromatínica',
              'El ADN es una doble hélice antiparalela formada por nucleótidos con desoxirribosa, grupo fosfato y bases nitrogenadas complementarias (A–T con dos puentes de hidrógeno, G–C con tres). En eucariotas se compacta alrededor de histonas formando nucleosomas y cromatina; la eucromatina está más laxa y accesible a transcripción, mientras la heterocromatina permanece compacta y silenciosa.',
              'El ARN es generalmente monocatenario, contiene ribosa y sustituye timina por uracilo (U). Cumple funciones múltiples: ARNm (portador del mensaje), ARNt (adaptador que aporta aminoácidos), ARNr (componente estructural y catalítico del ribosoma) y ARN no codificantes reguladores.',
            ],
            [
              'Replicación, transcripción, maduración y traducción conceptual',
              'En la replicación (fase S), el ADN se duplica de forma semiconservativa (cada doble hélice hija conserva una hebra parental y una nueva) en sentido 5′→3′. En la transcripción, la ARN polimerasa copia un gen desde una hebra molde hacia un transcrito de ARN. En eucariotas este pre-ARNm madura mediante casquete 5′, cola poli-A y empalme (splicing) que elimina intrones y une exones.',
              'Ya en el citosol, la traducción lee el código genético (tripletes llamados codones, casi universal y degenerado) en los ribosomas para ensamblar aminoácidos en orden preciso. Posteriormente, chaperonas asisten el plegamiento tridimensional y el sistema RER–Golgi añade modificaciones postraduccionales (como puentes disulfuro o glicosilación) y dirige cada proteína al organelo, membrana o secreción. Explora cada etapa en el esquema interactivo superior.',
            ],
            [
              'Regulación de la expresión génica',
              'Todas las células nucleadas de un organismo comparten casi el mismo ADN, pero difieren radicalmente (una neurona frente a un hepatocito) porque expresan conjuntos distintos de genes. La regulación opera en múltiples niveles: accesibilidad de la cromatina (epigenética), factores de transcripción en promotores y potenciadores, empalme alternativo, vida media del ARNm y degradación controlada de proteínas (p. ej., proteasoma).',
            ],
          ],
          table: {
            caption: 'Etapas del flujo de información genética y sus diferencias clave',
            rows: [
              ['Proceso', 'Compartimento eucariota', 'Producto / relevancia'],
              ['Replicación', 'Núcleo (fase S)', 'Dos copias idénticas de ADN (semiconservativa)'],
              ['Transcripción', 'Núcleo', 'Pre-ARNm complementario al molde'],
              ['Maduración (splicing)', 'Núcleo', 'ARNm maduro (sin intrones); isoformas'],
              ['Traducción', 'Citosol / RER (ribosomas 80S)', 'Polipéptido ensamblado por codones'],
              ['Plegamiento y destino', 'RER → aparato de Golgi', 'Proteína funcional en membrana, citosol o secreción'],
            ],
          },
          examples: [
            [
              'Lectura conceptual del código genético desde una secuencia molde de ADN',
              [
                'Paso 1: Partir de un fragmento molde de ADN 3′-TAC–GGA–ATT-5′.',
                'Paso 2: Transcribir a ARNm complementario en sentido 5′→3′ (sustituyendo T por U): 5′-AUG–CCU–UAA-3′.',
                'Paso 3: Traducir codones: AUG codifica metionina (inicio), CCU codifica prolina y UAA es codón de término que detiene la síntesis.',
              ],
            ],
            [
              'Ruta biosintética de un anticuerpo terapéutico en una célula eucariota',
              [
                'Paso 1: Transcripción en el núcleo de los genes de cadenas pesada y ligera y maduración del ARNm.',
                'Paso 2: Traducción en ribosomas asociados al RER, ingreso al lumen para plegamiento y formación de puentes disulfuro.',
                'Paso 3: Paso por aparato de Golgi para glicosilación controlada, empaquetamiento vesicular y secreción por exocitosis.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Importancia del plegamiento y glicosilación en proteínas terapéuticas recombinantes',
            context:
              'Un equipo de biotecnología intenta producir una glucoproteína humana compleja en bacterias simples en vez de células eucariotas en cultivo.',
            analysis:
              'Aunque el código genético es casi universal y la bacteria puede traducir la secuencia primaria de aminoácidos, los procariotas carecen del sistema RER–Golgi necesario para realizar los patrones humanos de glicosilación y plegamiento complejo.',
            decision:
              'Seleccionar sistemas de expresión acordes a la complejidad postraduccional exigida por la proteína (p. ej., bacterias para moléculas simples no glicosiladas y células eucariotas para anticuerpos monoclonales).',
          },
          commonErrors: [
            ['Creer que la traducción ocurre dentro del núcleo en células eucariotas.', 'En eucariotas, transcripción y maduración suceden en el núcleo, pero la traducción siempre ocurre en ribosomas fuera del núcleo (citosol o RER).'],
            ['Pensar que mutación silenciosa o cambio en un nucleótido siempre destruye la proteína.', 'Al ser degenerado el código genético, varios codones distintos especifican el mismo aminoácido.'],
            ['Confundir la hebra de ADN con timina (T) con el ARNm que usa uracilo (U).', 'El ARN nunca incorpora timina en su secuencia codificante estándar; empareja A con U.'],
          ],
          practice: [
            ['¿Qué significa que la replicación del ADN sea «semiconservativa»?', 'Cada molécula hija de doble hélice conserva una hebra original (parental) y contiene una hebra recién sintetizada.'],
            ['¿Qué ventaja regulatoria ofrece el empalme (splicing) alternativo en eucariotas?', 'Permite producir distintas isoformas proteicas relacionadas a partir de un único gen combinando exones de diferentes maneras.'],
            ['¿Por qué los hepatocitos y las neuronas tienen funciones distintas si comparten igual ADN?', 'Por la expresión génica diferencial regulada por cromatina, factores de transcripción y control postranscripcional.'],
          ],
          unitSummary:
            'El flujo ADN → ARN → proteína organiza la herencia y la síntesis celular. En eucariotas separa transcripción/maduración nuclear de traducción ribosomal citosólica o en RER, seguida de plegamiento y destino vía Golgi. La regulación multinivel y el splicing alternativo explican la especialización celular y sustentan la biotecnología farmacéutica.',
          takeaway: 'La secuencia lineal de ADN solo cobra función cuando se transcribe, madura, traduce, pliega y llega al compartimento correcto.',
          feedback: 'En el siguiente capítulo descubrirás cómo las señales extracelulares y los receptores controlan estas respuestas celulares.',
          sources: [
            ['OpenStax Biology 2e — Chapter 15: Genes and Proteins', 'https://openstax.org/books/biology-2e/pages/15-introduction'],
            ['EMBL-EBI Training — Molecular Building Blocks of Life', 'https://www.ebi.ac.uk/training/online/courses/molecular-building-blocks-life/'],
          ],
        },
      },
      {
        title: 'Señalización celular, tipos de receptores y transducción de señales',
        lesson: {
          goal: 'Clasificar los mecanismos de comunicación celular (autocrina, paracrina, endocrina y yuxtacrina), diferenciar los cuatro grandes tipos de receptores y explicar cómo la transducción amplifica y apaga las señales intracelulares.',
          opening:
            'Las células de un tejido deben coordinarse permanentemente. Prácticamente todo medicamento que imita (agonista) o bloquea (antagonista) a un mensajero endógeno actúa acoplándose a un receptor y modificando una cascada de transducción de señales.',
          sections: [
            [
              'Modos de comunicación intercelular y especificidad del receptor',
              'La comunicación celular comprende señalización endocrina (hormonas transportadas por sangre a distancia), paracrina (mediadores locales que actúan en células vecinas), autocrina (la misma célula responde a su señal) y yuxtacrina (contacto directo célula–célula o con matriz). Solo las células que expresan el receptor específico responden al ligando.',
              'Las señales hidrofílicas (péptidos, neurotransmisores) no atraviesan libremente la bicapa y se unen a receptores de superficie celular. Las señales lipofílicas pequeñas (p. ej., hormonas esteroidales o tiroideas) cruzan la membrana y activan receptores intracelulares (citosólicos o nucleares).',
            ],
            [
              'Las cuatro familias principales de receptores farmacológicos',
              '(1) Canales iónicos activados por ligando (ionotrópicos): se abren o cierran en milisegundos alterando el flujo iónico y el potencial de membrana. (2) Receptores acoplados a proteínas G (GPCR, metabotrópicos): proteínas de siete pasos transmembrana que activan segundos mensajeros intracelulares (p. ej., AMPc, IP₃/Ca²⁺) en segundos. (3) Receptores con actividad enzimática (p. ej., tirosina quinasa): al dimerizarse y autofosforilarse activan cascadas proliferativas o metabólicas (minutos). (4) Receptores intracelulares/nucleares: actúan como factores de transcripción regulando la expresión génica (horas).',
            ],
            [
              'Amplificación, especificidad y terminación de la señal',
              'Las cascadas de fosforilación mediadas por quinasas multiplican exponencialmente una señal inicial: pocos receptores activados generan miles de segundos mensajeros y millones de moléculas efectoras. Para evitar sobreestimulación existen mecanismos de apagado rápido: fosfatasas que retiran fosfatos, degradación del segundo mensajero (p. ej., fosfodiesterasas degradan AMPc), desensibilización e internalización del receptor por endocitosis.',
            ],
          ],
          table: {
            caption: 'Familias de receptores celulares, ubicación, mecanismo y escala temporal',
            rows: [
              ['Familia de receptor', 'Ubicación / mecanismo', 'Escala temporal típica'],
              ['Ionotrópico (canal)', 'Membrana; flujo rápido de iones', 'Milisegundos'],
              ['GPCR (proteína G)', 'Membrana; segundos mensajeros (AMPc, Ca²⁺)', 'Segundos a minutos'],
              ['Asociado a enzima (RTK)', 'Membrana; cascadas de fosforilación', 'Minutos a horas'],
              ['Nuclear / intracelular', 'Citosol o núcleo; transcripción génica', 'Horas (efecto prolongado)'],
            ],
          },
          examples: [
            [
              'Diferencia temporal paso a paso entre un receptor ionotrópico y uno nuclear',
              [
                'Paso 1: Señal en canal ionotrópico. El ligando cambia de inmediato la conformación del poro, entra o sale un ion y varía el potencial eléctrico en milisegundos.',
                'Paso 2: Señal en receptor nuclear. El ligando lipofílico cruza la bicapa, se une al receptor, el complejo ingresa al núcleo, se fija al ADN y promueve transcripción y síntesis proteica nueva.',
                'Paso 3: Interpretar clínicamente. Por eso los efectos transcripcionales tardan horas en manifestarse, pero pueden perdurar incluso tras bajar el nivel plasmático del ligando.',
              ],
            ],
            [
              'Cascada de amplificación y apagado en un receptor GPCR clásico',
              [
                'Paso 1: Un ligando agonista activa al GPCR, el cual facilita el intercambio GDP→GTP en la proteína G.',
                'Paso 2: La subunidad activa estimula una enzima efectora (p. ej., adenilato ciclasa), produciendo muchas moléculas de segundo mensajero AMPc que activan proteína quinasa A.',
                'Paso 3: Apagado. La fosfodiesterasa degrada AMPc, la proteína G hidroliza GTP a GDP y el receptor puede fosforilarse y endocitarse para desensibilizar la respuesta.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Desensibilización y tolerancia por exposición continua a un agonista de superficie',
            context:
              'Un estudiante observa en cultivo que tras exponer células de forma prolongada a un agonista de un receptor GPCR, la intensidad de la respuesta celular disminuye gradualmente.',
            analysis:
              'La estimulación sostenida activa mecanismos fisiológicos de protección: fosforilación del receptor, desacoplamiento de la proteína G y retiro del receptor de la superficie mediante endocitosis (regulación a la baja o down-regulation).',
            decision:
              'Distinguir entre el efecto inmediato de la unión ligando–receptor y la adaptación homeostática de la célula ante exposición crónica, clave para comprender tolerancia y necesidad de esquemas posológicos adecuados.',
          },
          commonErrors: [
            ['Pensar que todos los ligandos deben entrar al núcleo para actuar.', 'La mayoría de las señales hidrofílicas actúan desde la superficie celular mediante receptores transmembrana y segundos mensajeros.'],
            ['Creer que la señalización termina solo cuando el ligando se elimina del cuerpo.', 'Las células apagan activamente las cascadas con fosfatasas, hidrólisis de GTP, fosfodiesterasas e internalización de receptores.'],
            ['Confundir un antagonista con un fármaco que «destruye» el receptor.', 'Un antagonista competitivo ocupa el sitio sin activarlo, impidiendo que el ligando endógeno o agonista desencadene la señal.'],
          ],
          practice: [
            ['¿Por qué una cascada mediada por AMPc y quinasas amplifica tanto una señal pequeña?', 'Porque cada molécula enzimática activada (adenilato ciclasa o quinasa) transforma múltiples sustratos secuencialmente antes de apagarse.'],
            ['¿Qué característica físico-química permite a una hormona esteroidal alcanzar un receptor intracelular?', 'Su naturaleza lipofílica y tamaño moderado le permiten difundir a través del núcleo hidrofóbico de la bicapa plasmática.'],
            ['Si una fosfodiesterasa que degrada AMPc se inhibe, ¿cómo cambia la señal intracelular?', 'El AMPc permanece elevado por más tiempo, prolongando o intensificando la respuesta intracelular dependiente de ese segundo mensajero.'],
          ],
          unitSummary:
            'La señalización celular coordina tejidos mediante receptores ionotrópicos (ms), GPCR (s–min), enzimáticos (min–h) y nucleares (h). La amplificación enzimática multiplica la señal inicial, mientras fosfatasas, degradación de segundos mensajeros y desensibilización evitan la sobreestimulación.',
          takeaway: 'La velocidad del efecto celular depende directamente del tipo de receptor: desde milisegundos en canales hasta horas en receptores nucleares.',
          feedback: 'En la Unidad 4 integrarás ciclo celular, división, apoptosis, diferenciación y bases celulares del cáncer.',
          sources: [
            ['OpenStax Biology 2e — Chapter 9: Cell Communication', 'https://openstax.org/books/biology-2e/pages/9-introduction'],
            ['EMBL-EBI Training — Molecular Building Blocks of Life', 'https://www.ebi.ac.uk/training/online/courses/molecular-building-blocks-life/'],
          ],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf204-u3-q1',
        domain: 'Conocimiento',
        question: 'En una célula eucariota, ¿en qué compartimento ocurre la maduración (splicing) del pre-ARNm y en cuál la traducción?',
        options: [
          'Ambas ocurren dentro de las mitocondrias',
          'Maduración en el núcleo; traducción en ribosomas (citosol / RER)',
          'Maduración en el citosol; traducción en el núcleo',
          'Ambas ocurren en los lisosomas',
        ],
        correct: 1,
        explanation: 'El splicing elimina intrones en el núcleo antes de exportar el ARNm maduro hacia los ribosomas citosólicos o del RER.',
      },
      {
        id: 'qf204-u3-q2',
        domain: 'Interpretación',
        question: '¿Qué secuencia de ARNm complementaria (5′→3′) resulta de transcribir la hebra molde de ADN 3′-TAC–GGA-5′?',
        options: ['5′-ATG–CCT-3′', '5′-AUG–CCU-3′', '5′-UAC–GGA-3′', '5′-AUG–GGU-3′'],
        correct: 1,
        explanation: 'La ARN polimerasa empareja A→U, T→A, C→G y G→C, generando 5′-AUG–CCU-3′.',
      },
      {
        id: 'qf204-u3-q3',
        domain: 'Conocimiento',
        question: '¿Qué familia de receptores produce las respuestas celulares más rápidas (en escala de milisegundos)?',
        options: ['Receptores nucleares', 'Receptores tirosina quinasa', 'Canales iónicos activados por ligando (ionotrópicos)', 'Factores de empalme'],
        correct: 2,
        explanation: 'Al abrirse un canal por unión del ligando, los iones cruzan de inmediato modificando el potencial de membrana en milisegundos.',
      },
      {
        id: 'qf204-u3-q4',
        domain: 'Caso aplicado',
        question: 'Tras la exposición continua a un agonista de un GPCR, la célula disminuye su respuesta retirando receptores de la superficie. Este fenómeno corresponde a:',
        options: ['Replicación semiconservativa', 'Desensibilización e internalización (down-regulation)', 'Lisis osmótica', 'Splicing alternativo'],
        correct: 1,
        explanation: 'Es un mecanismo homeostático de apagado y adaptación que protege a la célula de la sobreestimulación crónica.',
      },
      {
        id: 'qf204-u3-q5',
        domain: 'Interpretación',
        question: '¿Por qué un anticuerpo monoclonal terapéutico suele producirse en células eucariotas en lugar de bacterias simples?',
        options: [
          'Porque las bacterias no tienen código genético',
          'Porque requiere plegamiento complejo, puentes disulfuro y glicosilación propia del sistema RER–Golgi eucariota',
          'Porque las células eucariotas carecen de ribosomas',
          'Porque las bacterias no pueden transcribir ARN',
        ],
        correct: 1,
        explanation: 'Las modificaciones postraduccionales humanas (como la glicosilación adecuada) exigen la maquinaria compartimentada RER–Golgi.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 4 · SEMANAS 13–16
  // =========================================================================
  {
    unitNumber: 4,
    weeks: 'Semanas 13–16',
    title: 'Ciclo celular, diferenciación, apoptosis y fundamentos del cáncer',
    summary:
      'Cierra el semestre integrando control del ciclo celular (ciclinas/CDK y puntos de control), mitosis y meiosis, apoptosis frente a necrosis, diferenciación y homeostasis tisular, alteraciones celulares en oncogénesis y su vínculo conceptual con la farmacología moderna.',
    chapters: [
      {
        title: 'Fases y puntos de control del ciclo celular, mitosis y fundamentos de meiosis',
        lesson: {
          cellVisual: 'cell_cycle',
          goal: 'Identificar las fases G1, S, G2, M y G0 del ciclo celular y sus puntos de control mediados por ciclinas/CDK, y diferenciar los propósitos y resultados genéticos de la mitosis y la meiosis.',
          opening:
            'Cada segundo millones de células en la médula ósea y el epitelio intestinal se dividen para renovar tejidos, mientras neuronas adultas permanecen en reposo. Que la proliferación ocurra en el momento exacto —ni demasiado lento ni sin freno— depende de un reloj bioquímico vigilado por puntos de control estrictos.',
          sections: [
            [
              'Fases del ciclo celular y regulación por ciclinas y CDK',
              'El ciclo celular eucariota consta de interfase (G1 de crecimiento y preparación metabólica, S de replicación completa del ADN y G2 de verificación y síntesis de proteínas mitóticas) seguida de la fase M (mitosis y citocinesis). Muchas células especializadas salen de forma reversible o permanente hacia el estado quiescente G0. Usa el esquema interactivo superior para revisar cada fase.',
              'La progresión está dirigida por complejos de quinasas dependientes de ciclina (CDK) y subunidades reguladoras llamadas ciclinas, cuyas concentraciones oscilan rítmicamente. Tres puntos de control esenciales garantizan fidelidad: G1/S (restricción: verifica nutrientes, tamaño, señales mitogénicas e integridad del ADN), G2/M (confirma replicación completa sin daño antes de dividir) y control del huso mitótico en metafase (comprueba el anclaje bilateral de cada cromosoma).',
            ],
            [
              'Mitosis frente a meiosis: estabilidad frente a diversidad',
              'La mitosis comprende profase, prometafase, metafase, anafase y telofase (más citocinesis) y produce dos células hijas genéticamente equivalentes a la célula madre (2n → 2n), base del crecimiento y la reparación tisular.',
              'La meiosis ocurre en células germinales mediante dos divisiones consecutivas precedidas por una sola replicación del ADN, generando cuatro células haploides (2n → n) genéticamente distintas gracias al entrecruzamiento (crossing-over) en profase I y la segregación independiente de cromosomas homólogos.',
            ],
          ],
          table: {
            caption: 'Comparación entre mitosis y meiosis en células eucariotas diploides',
            rows: [
              ['Criterio', 'Mitosis', 'Meiosis'],
              ['Función biológica', 'Crecimiento, renovación y reparación tisular', 'Formación de gametos (reproducción sexual)'],
              ['Número de divisiones', 'Una división nuclear', 'Dos divisiones sucesivas (I y II)'],
              ['Resultado cromosómico', '2 células hijas diploides (2n)', '4 células hijas haploides (n)'],
              ['Variabilidad genética', 'Mantiene identidad genética', 'Alta (entrecruzamiento y segregación independiente)'],
            ],
          },
          examples: [
            [
              'Consecuencia paso a paso de un fallo en el punto de control del huso mitótico',
              [
                'Paso 1: En metafase normal, cada par de cromátidas hermanas debe anclarse a microtúbulos procedentes de polos opuestos.',
                'Paso 2: Si el control del huso falla y se permite iniciar la anafase prematuramente, ambas cromátidas pueden migrar hacia el mismo polo.',
                'Paso 3: Resultado: células hijas aneuploides (con exceso o déficit de cromosomas), alteración frecuente en procesos tumorales.',
              ],
            ],
            [
              'Explicación conceptual de por qué tejidos de rápida renovación muestran mayor sensibilidad a citostáticos',
              [
                'Paso 1: Comparar la proporción de células activamente en fase S o M entre el epitelio intestinal/médula ósea (alta proliferación) y neuronas diferenciadas (estado G0).',
                'Paso 2: Un fármaco que interfiere con la replicación (fase S) o el huso mitótico (fase M) daña principalmente células que atraviesan activamente esas fases.',
                'Paso 3: Esto explica conceptualmente efectos adversos clásicos como mielosupresión, mucositis y alopecia en esquemas citotóxicos convencionales.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Función protectora de los puntos de control ante daño del ADN',
            context:
              'Un lote de células en cultivo sufre roturas de doble cadena en el ADN por radiación durante la fase G1.',
            analysis:
              'En condiciones normales, las vías sensoras de daño detienen el ciclo en el punto de control G1/S (inhibiendo complejos ciclina/CDK mediante proteínas como p21 regulada por p53), dando tiempo a reparar el genoma. Si el daño es irreparable, la célula se desvía hacia muerte programada (apoptosis).',
            decision:
              'Comprender que la detención del ciclo celular protege al organismo frente a la acumulación de mutaciones heredables y que su pérdida favorece la inestabilidad genómica.',
          },
          commonErrors: [
            ['Creer que el ADN se replica tanto antes de la meiosis I como antes de la meiosis II.', 'La replicación ocurre una sola vez (fase S previa a meiosis I); por eso el número cromosómico se reduce a la mitad (n).'],
            ['Pensar que la interfase (G1, S, G2) es una etapa de «descanso pasivo».', 'En interfase la célula es metabólicamente muy activa: crece, transcribe, traduce y duplica íntegramente su ADN.'],
            ['Asumir que las CDK están siempre activas sin necesidad de ciclinas.', 'Una CDK aislada es inactiva; necesita unirse a su ciclina específica y recibir las fosforilaciones regulatorias adecuadas.'],
          ],
          practice: [
            ['¿Qué evento garantiza el punto de control G2/M antes de permitir la entrada en mitosis?', 'Que todo el ADN se haya replicado completamente y sin daños graves pendientes de reparación.'],
            ['Si una célula diploide (2n = 46 en humanos) completa meiosis, ¿cuántos cromosomas tendrá cada gameto normal?', 'Tendrá n = 23 cromosomas (número haploide).'],
            ['¿Qué caracteriza a una célula en estado G0 respecto a una en fase S?', 'En G0 salió del ciclo proliferativo cumpliendo su función especializada en reposo; en fase S está duplicando activamente su ADN.'],
          ],
          unitSummary:
            'El ciclo celular (G1, S, G2, M y G0) está gobernado por complejos ciclina/CDK y vigilado por puntos de control (G1/S, G2/M y huso). La mitosis preserva la diploidía (2n → 2n) para renovación tisular, mientras la meiosis genera gametos haploides diversos (2n → n).',
          takeaway: 'Los puntos de control son los frenos de seguridad que impiden heredar errores genéticos en cada división.',
          feedback: 'En el capítulo final conectarás apoptosis, diferenciación, homeostasis y fundamentos celulares del cáncer.',
          sources: [
            ['NCBI Bookshelf — Alberts et al., An Overview of the Cell Cycle', 'https://www.ncbi.nlm.nih.gov/books/NBK26869/'],
            ['OpenStax Biology 2e — Chapter 10: Cell Reproduction', 'https://openstax.org/books/biology-2e/pages/10-introduction'],
          ],
        },
      },
      {
        title: 'Apoptosis, diferenciación, homeostasis y fundamentos celulares del cáncer',
        lesson: {
          goal: 'Diferenciar apoptosis y necrosis, explicar cómo la diferenciación y el equilibrio proliferación/muerte sostienen la homeostasis tisular, y describir conceptualmente protooncogenes, genes supresores de tumores y blancos generales de la farmacología moderna.',
          opening:
            'La salud de un tejido adulto depende de un balance fino: producir tantas células nuevas como las que se pierden de forma ordenada. Cuando las señales de proliferación se quedan encendidas o los frenos de reparación y apoptosis fallan, aparece la transformación neoplásica.',
          sections: [
            [
              'Apoptosis (muerte programada) frente a necrosis',
              'La apoptosis es una muerte celular ordenada y dependiente de energía mediada por proteasas llamadas caspasas. La célula se encoge, condensa su cromatina, expone fosfatidilserina en la superficie externa y se fragmenta en cuerpos apoptóticos rodeados de membrana que los macrófagos retiran limpiamente, sin desencadenar inflamación tisular dañina. Puede activarse por vía extrínseca (receptores de muerte en membrana) o intrínseca (mitocondrial, liberación de citocromo c ante estrés o daño grave al ADN).',
              'En contraste, la necrosis es una muerte accidental provocada por lesión aguda severa (isquemia, tóxicos extremos, daño físico): la célula pierde su control osmótico, se hincha y estalla liberando su contenido al medio extracelular, lo que provoca intensa respuesta inflamatoria.',
            ],
            [
              'Diferenciación celular, homeostasis y alteraciones neoplásicas',
              'La diferenciación es el proceso por el cual células progenitoras adquieren morfología y expresión génica especializadas para formar tejidos (epitelial, muscular, nervioso, sanguíneo). La homeostasis tisular equilibra división, diferenciación y apoptosis.',
              'El cáncer surge por la acumulación escalonada de alteraciones genéticas y epigenéticas que confieren ventajas proliferativas. Conceptualmete intervienen dos tipos de genes reguladores: (1) protooncogenes (aceleradores fisiológicos del crecimiento), cuya ganancia de función los convierte en oncogenes hiperactivos; y (2) genes supresores de tumores (frenos como RB o TP53/p53), cuya pérdida de función elimina la detención del ciclo y la apoptosis protectora.',
            ],
            [
              'Integración conceptual de mecanismos celulares en farmacología',
              'Este cierre integra todo el semestre: los fármacos pueden modular la pared bacteriana (Unidad 1), transportadores, bombas de eflujo o canales (Unidad 2), receptores, segundos mensajeros o expresión génica (Unidad 3), y fases del ciclo celular, quinasas señalizadoras o vías de apoptosis (Unidad 4). Así, las terapias modernas buscan mayor especificidad molecular hacia alteraciones celulares concretas manteniendo la seguridad en tejidos sanos.',
            ],
          ],
          table: {
            caption: 'Contraste entre apoptosis/necrosis y entre protooncogenes/genes supresores',
            rows: [
              ['Concepto', 'Rasgos principales', 'Consecuencia tisular'],
              ['Apoptosis', 'Activa, caspasas, membrana intacta, cuerpos apoptóticos', 'Sin inflamación; mantiene homeostasis'],
              ['Necrosis', 'Accidental, hinchamiento osmótico y rotura de membrana', 'Libera contenido e induce inflamación'],
              ['Protooncogén → oncogén', 'Acelerador fisiológico con ganancia de función', 'Señal proliferativa excesiva (efecto dominante)'],
              ['Gen supresor de tumores', 'Freno del ciclo / inductor de apoptosis (p53, RB)', 'Su pérdida de función elimina controles de daño'],
            ],
          },
          examples: [
            [
              'Evaluación comparativa de una respuesta tóxica frente a un estímulo fisiológico de muerte',
              [
                'Paso 1: En un tejido en remodelación se observan células encogidas con membrana íntegra y fagocitadas rápidamente sin edema ni neutrófilos. Interpretación: apoptosis programada.',
                'Paso 2: En una zona de hipoxia severa se ven células hinchadas, con membranas rotas, liberación de enzimas intracelulares e infiltrado inflamatorio marcado. Interpretación: necrosis.',
                'Paso 3: Relevancia práctica: distinguir ambos mecanismos permite evaluar seguridad celular en estudios toxicológicos.',
              ],
            ],
            [
              'Analogía cuantitativa conceptual de la pérdida simultánea de acelerador y freno',
              [
                'Paso 1: Suponga una mutación activadora en un protooncogén que mantiene encendida una vía de señalización mitogénica (acelerador atascado).',
                'Paso 2: Mientras el gen supresor p53 siga funcional, puede detectar el estrés proliferativo, frenar el ciclo en G1 o inducir apoptosis protectora.',
                'Paso 3: Si posteriormente también se pierde la función del supresor, la célula acumula mutaciones sin freno y evade la muerte programada, favoreciendo expansión clonal descontrolada.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Diferencia conceptual entre citotoxicidad inespecífica y terapia dirigida molecularmente',
            context:
              'Un seminario universitario compara un citostático clásico que actúa sobre microtúbulos frente a un inhibidor selectivo de una tirosina quinasa sobreexpresada por un tumor.',
            analysis:
              'El agente clásico afecta el huso mitótico de toda célula en división (tanto neoplásicas como epitelio intestinal y médula ósea). La terapia dirigida busca bloquear específicamente la cascada de señalización alterada, aunque también puede presentar efectos adversos si tejidos sanos dependen parcialmente de esa vía o desarrollan resistencia por mutaciones secundarias.',
            decision:
              'Explicar siempre la acción terapéutica y las reacciones adversas integrando compartimento celular, mecanismo de transporte, blanco molecular y estado proliferativo del tejido sano frente al enfermo.',
          },
          commonErrors: [
            ['Asumir que toda muerte celular provoca inflamación.', 'La apoptosis fisiológica es un proceso limpio y silencioso inmunológicamente; la inflamación intensa es característica de la necrosis.'],
            ['Creer que una sola mutación genética basta habitualmente para desarrollar un cáncer.', 'La oncogénesis es típicamente un proceso escalonado que requiere múltiples alteraciones en proliferación, reparación, apoptosis y microambiente.'],
            ['Confundir oncogenes (ganancia de función) con genes supresores de tumores (pérdida de función).', 'El oncogén actúa como acelerador pegado; el supresor actúa como freno roto.'],
          ],
          practice: [
            ['¿Qué proteína ejecutora caracteriza a las vías clásicas de apoptosis y qué papel cumple la exposición de fosfatidilserina?', 'Las caspasas ejecutan el desensamble ordenado interno; la fosfatidilserina en la cara externa señala a los macrófagos para fagocitar los cuerpos apoptóticos sin inflamación.'],
            ['¿Por qué la necrosis provoca inflamación mientras la apoptosis no?', 'Porque en la necrosis se rompe la membrana plasmática liberando contenido intracelular que activa células inmunes, mientras en apoptosis la membrana permanece íntegra.'],
            ['Explique en una frase la diferencia entre protooncogén y gen supresor de tumores.', 'El protooncogén estimula la división controlada (y mutado en exceso acelera sin freno), mientras el supresor detiene el ciclo o induce apoptosis ante daño (y su pérdida quita los controles).'],
          ],
          unitSummary:
            'La homeostasis tisular equilibra división, diferenciación y apoptosis mediada por caspasas (ordenada y no inflamatoria frente a la necrosis). La alteración progresiva de protooncogenes y genes supresores sustenta la oncogénesis. Integrar estructura, transporte, señalización y ciclo celular es la base de la farmacología moderna.',
          takeaway: 'La biología celular es el puente indispensable entre química/física y farmacología: todo fármaco termina modificando un sistema celular integrado.',
          feedback: 'Completaste QF-204 y el 100 % del Semestre II de Química y Farmacia.',
          sources: [
            ['NCBI Bookshelf — Alberts et al., An Overview of the Cell Cycle', 'https://www.ncbi.nlm.nih.gov/books/NBK26869/'],
            ['OpenStax Biology 2e — Chapter 10: Cell Reproduction', 'https://openstax.org/books/biology-2e/pages/10-introduction'],
            ['Universidad de Chile — Química y Farmacia', 'https://quimica.uchile.cl/carreras/4977/quimica-y-farmacia'],
          ],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf204-u4-q1',
        domain: 'Conocimiento',
        question: '¿En qué fase del ciclo celular ocurre la replicación completa del ADN nuclear?',
        options: ['Fase G1', 'Fase S', 'Fase G2', 'Estado G0'],
        correct: 1,
        explanation: 'Durante la fase S (síntesis) se duplica de forma semiconservativa el ADN para preparar la segregación en mitosis.',
      },
      {
        id: 'qf204-u4-q2',
        domain: 'Interpretación',
        question: '¿Cuál es el resultado cromosómico normal de la mitosis frente a la meiosis a partir de una célula diploide (2n)?',
        options: [
          'Mitosis: 4 células n; Meiosis: 2 células 2n',
          'Mitosis: 2 células 2n; Meiosis: 4 células n genéticamente diversas',
          'Ambas producen 2 células n idénticas',
          'Ambas producen 4 células 2n idénticas',
        ],
        correct: 1,
        explanation: 'La mitosis conserva la ploidía (2n → 2n) en una división; la meiosis reduce la ploidía a la mitad (2n → n) en dos divisiones con recombinación.',
      },
      {
        id: 'qf204-u4-q3',
        domain: 'Conocimiento',
        question: 'Una célula encogida, con membrana plasmática íntegra, activación de caspasas y retiro limpio por macrófagos sin inflamación describe a:',
        options: ['Necrosis', 'Apoptosis', 'Hemólisis hipotónica', 'Difusión simple'],
        correct: 1,
        explanation: 'Son los rasgos característicos de la muerte celular programada (apoptosis), que preserva el entorno tisular sin respuesta inflamatoria.',
      },
      {
        id: 'qf204-u4-q4',
        domain: 'Interpretación',
        question: 'En el control del ciclo celular y el cáncer, ¿qué distingue a un gen supresor de tumores (como TP53) de un protooncogén?',
        options: [
          'El supresor frena la división o induce apoptosis y su pérdida de función favorece el cáncer',
          'El supresor siempre acelera el crecimiento al activarse',
          'El protooncogén solo existe en bacterias',
          'No existe relación con el ciclo celular',
        ],
        correct: 0,
        explanation: 'Los supresores actúan como frenos moleculares; perder ambos alelos funcionales elimina controles de daño y apoptosis.',
      },
      {
        id: 'qf204-u4-q5',
        domain: 'Caso aplicado',
        question: '¿Por qué los citostáticos clásicos que actúan en fase S o sobre el huso mitótico suelen afectar la médula ósea y el epitelio intestinal?',
        options: [
          'Porque esos tejidos no tienen membrana plasmática',
          'Porque son tejidos sanos con alta tasa de división celular activa',
          'Porque carecen de mitocondrias',
          'Porque permanecen permanentemente en estado G0',
        ],
        correct: 1,
        explanation: 'Los tejidos de rápida renovación atraviesan continuamente las fases S y M, compartiendo susceptibilidad con células proliferativas.',
      },
    ],
  },
];

// =========================================================================
// EXAMEN SEMESTRAL INTEGRADOR · 12 PREGUNTAS (4 DOMINIOS)
// =========================================================================
export const QF204_FINAL_EXAM: EvalQuestion[] = [
  {
    id: 'qf204-ex-q1',
    domain: 'Conocimiento',
    question: '¿Qué combinación de rasgos es exclusiva de células eucariotas respecto de bacterias procariotas?',
    options: [
      'Membrana plasmática y ribosomas',
      'Envoltura nuclear, organelos membranosos (RER, Golgi, lisosomas) y ribosomas citosólicos 80S',
      'ADN circular y pared de peptidoglucano',
      'Capacidad de realizar síntesis proteica',
    ],
    correct: 1,
    explanation: 'La compartimentación nuclear y organelar junto a ribosomas citosólicos 80S distingue a las células eucariotas.',
  },
  {
    id: 'qf204-ex-q2',
    domain: 'Interpretación',
    question: 'Al interpretar una imagen de microscopía, ¿por qué un zoom digital elevado sobre una foto óptica no permite ver una bicapa de 5 nm?',
    options: [
      'Porque el límite de resolución óptica (~200 nm) está impuesto por difracción de la luz visible',
      'Porque la bicapa es totalmente transparente al vacío electrónico',
      'Porque la barra de escala siempre mide en milímetros',
      'Porque los fosfolípidos se mueven demasiado rápido para la MET',
    ],
    correct: 0,
    explanation: 'Ampliar más allá del poder de resolución produce aumento vacío; se requiere MET para resolver escalas nanométricas.',
  },
  {
    id: 'qf204-ex-q3',
    domain: 'Caso aplicado',
    question: '¿Por qué una base débil lipofílica puede concentrarse dentro de los lisosomas celulares?',
    options: [
      'Por el pH ácido del lumen lisosomal que la protona y reduce su difusión de salida',
      'Porque los lisosomas carecen de fosfolípidos',
      'Porque el colesterol la expulsa hacia el núcleo',
      'Porque los filamentos intermedios la anclan allí',
    ],
    correct: 0,
    explanation: 'El atrapamiento iónico por gradiente de pH (citosol neutro vs. lisosoma ácido) favorece la retención intralisosomal.',
  },
  {
    id: 'qf204-ex-q4',
    domain: 'Interpretación',
    question: 'En el esquema de membrana plasmática, ¿qué mecanismo mueve un soluto EN CONTRA de su gradiente usando ATP directamente?',
    options: ['Difusión simple', 'Canal iónico pasivo', 'Transporte activo primario', 'Ósmosis'],
    correct: 2,
    explanation: 'El transporte activo primario (como Na⁺/K⁺-ATPasa y bombas ABC) hidroliza ATP para bombear en contra del gradiente.',
  },
  {
    id: 'qf204-ex-q5',
    domain: 'Cálculo',
    question: 'Una célula con osmolaridad interna de 300 mOsm/L se expone a un medio de 150 mOsm/L de soluto impermeable. El gradiente (C_ext − C_int) y la tonicidad son:',
    options: [
      '+150 mOsm/L; hipertónica (pierde agua)',
      '−150 mOsm/L; hipotónica (gana agua)',
      '0 mOsm/L; isotónica (sin flujo neto)',
      '−300 mOsm/L; hipertónica',
    ],
    correct: 1,
    explanation: '150 − 300 = −150 mOsm/L: medio hipotónico, con entrada neta de agua e hinchamiento celular.',
  },
  {
    id: 'qf204-ex-q6',
    domain: 'Caso aplicado',
    question: 'Una bomba de eflujo ABC (glicoproteína P) en el epitelio intestinal tiende a:',
    options: [
      'Incrementar pasivamente la difusión simple hacia la sangre',
      'Expulsar ciertos fármacos sustratos de vuelta hacia el lumen reduciendo su biodisponibilidad oral',
      'Convertir proteínas en lípidos',
      'Detener la traducción ribosomal 80S',
    ],
    correct: 1,
    explanation: 'Es un mecanismo de transporte activo primario que limita la absorción neta de sus sustratos.',
  },
  {
    id: 'qf204-ex-q7',
    domain: 'Cálculo',
    question: 'Si una hebra molde de ADN tiene la secuencia 3′-TAC–GGA–ATT-5′, el ARNm transcrito (5′→3′) es:',
    options: [
      '5′-ATG–CCT–TAA-3′',
      '5′-AUG–CCU–UAA-3′',
      '5′-UAC–GGA–AUU-3′',
      '5′-UAG–CCU–UAA-3′',
    ],
    correct: 1,
    explanation: 'Por complementariedad A–U, T–A, C–G y G–C se obtiene 5′-AUG–CCU–UAA-3′ (inicio, prolina, término).',
  },
  {
    id: 'qf204-ex-q8',
    domain: 'Conocimiento',
    question: 'El orden correcto del tráfico de una proteína de secreción (p. ej., anticuerpo) en eucariotas es:',
    options: [
      'Lisosoma → núcleo → mitocondria',
      'RER → aparato de Golgi → vesícula secretora → exocitosis',
      'Membrana plasmática → peroxisoma → ribosoma',
      'Núcleo → filamento intermedio → nucleoide',
    ],
    correct: 1,
    explanation: 'La vía secretora clásica transita por RER (síntesis/plegamiento), Golgi (glicosilación/empaque) y exocitosis.',
  },
  {
    id: 'qf204-ex-q9',
    domain: 'Interpretación',
    question: 'En señalización celular, una respuesta que tarda horas en aparecer porque regula transcripción génica corresponde típicamente a:',
    options: [
      'Un canal ionotrópico de membrana',
      'Un receptor intracelular / nuclear',
      'Un filamento de actina',
      'Una acuaporina',
    ],
    correct: 1,
    explanation: 'Los receptores nucleares actúan como factores de transcripción; sintetizar nuevas proteínas requiere escala de horas.',
  },
  {
    id: 'qf204-ex-q10',
    domain: 'Interpretación',
    question: 'En el esquema del ciclo celular, el punto de control del huso mitótico en metafase previene principalmente:',
    options: [
      'La síntesis de lípidos en el REL',
      'La segregación desigual de cromátidas y la generación de aneuploidías',
      'La salida de agua por ósmosis',
      'La formación de puentes de hidrógeno A–T',
    ],
    correct: 1,
    explanation: 'Asegura que cada cromosoma esté correctamente anclado a microtúbulos de polos opuestos antes de entrar en anafase.',
  },
  {
    id: 'qf204-ex-q11',
    domain: 'Conocimiento',
    question: 'La principal diferencia entre apoptosis y necrosis respecto a su impacto en el tejido circundante es que:',
    options: [
      'La apoptosis es ordenada, mantiene la membrana íntegra y no induce inflamación; la necrosis lisa la célula e inflama el tejido',
      'La necrosis ocurre sin daño y con caspasas',
      'La apoptosis solo ocurre en procariotas',
      'Ambas producen siempre el mismo edema inflamatorio',
    ],
    correct: 0,
    explanation: 'Los cuerpos apoptóticos son fagocitados limpiamente, evitando liberar enzimas y señales proinflamatorias.',
  },
  {
    id: 'qf204-ex-q12',
    domain: 'Caso aplicado',
    question: 'En la oncogénesis escalonada, combinar un oncogén activado (acelerador) con pérdida de un gen supresor como TP53 (freno) produce:',
    options: [
      'Detención inmediata en G0 y reparación completa',
      'Proliferación sostenida con menor capacidad de frenar el ciclo o inducir apoptosis ante daño del ADN',
      'Transformación de la célula eucariota en bacteria',
      'Aumento de la selectividad por peptidoglucano',
    ],
    correct: 1,
    explanation: 'La ganancia de señal mitogénica sumada a la pérdida de puntos de control y apoptosis impulsa la expansión clonal inestable.',
  },
];

export const QF204_ALL_LESSONS: Lesson[] = QF204_UNITS.flatMap(u =>
  u.chapters.map(c => c.lesson),
);
