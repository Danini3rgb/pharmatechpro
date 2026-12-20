import type { Lesson } from './lessons';
import type { EvalQuestion } from './unitSemesterAssessments';
import type { UniversityUnit } from './quimicaFarmaciaTrack';

export const QF104_UNITS: UniversityUnit[] = [
  // =========================================================================
  // UNIDAD 1 · SEMANAS 1–4
  // =========================================================================
  {
    unitNumber: 1,
    weeks: 'Semanas 1–4',
    title: 'Fundamentos de las ciencias farmacéuticas, historia y campo profesional',
    summary:
      'Traza la evolución desde la botica artesanal hasta las ciencias farmacéuticas modernas y define la identidad, el objeto de estudio y la articulación interdisciplinaria del químico farmacéutico en el cuidado contemporáneo de la salud.',
    chapters: [
      {
        title: 'Evolución histórica de la farmacia y paradigma contemporáneo centrado en el paciente',
        lesson: {
          goal: 'Analizar las etapas históricas que transformaron el oficio boticario en una ciencia sanitaria regulada y explicar el tránsito desde un enfoque centrado únicamente en el producto hacia la atención farmacéutica centrada en la persona.',
          opening:
            'El medicamento no es un bien de consumo ordinario: resume milenios de observación empírica, química experimental, bioestadística y regulación pública. Comprender de dónde nace la profesión farmacéutica permite valorar por qué la sociedad exige criterio científico independiente a quien custodia y dispensa terapias.',
          sections: [
            [
              'De la empírica antigua y la botica medieval a la síntesis científica',
              'Desde las recopilaciones antiguas (como el Papiro de Ebers en Egipto o los tratados de Dioscórides y Galeno en la Antigüedad clásica), la preparación de remedios de origen vegetal, mineral y animal constituyó el núcleo del saber terapéutico. Durante la Edad Media, las culturas árabe y europea institucionalizaron las primeras boticas separadas de la práctica médica —hito frecuentemente asociado al Edicto de Salerno (siglo XIII) de Federico II, que buscó evitar conflictos de interés entre prescribir y preparar remedios.',
              'Entre los siglos XVIII y XIX, el aislamiento de principios activos puros (como la morfina, la quinina o los salicilatos) y el nacimiento de la química orgánica sintética desplazaron el empirismo artesanal. En el siglo XX, la industrialización farmacéutica, el descubrimiento de los antibióticos, la farmacología molecular y el desarrollo de ensayos clínicos controlados aleatorizados (ECA) transformaron radicalmente la seguridad, la eficacia demostrada y el control regulatorio.',
            ],
            [
              'Hitos regulatorios modernos y nacimiento de la farmacovigilancia',
              'La historia de la regulación farmacéutica moderna estuvo impulsada por crisis sanitarias evitables. La intoxicación con dietilenglicol en un elixir de sulfanilamida (1937) reforzó la exigencia de seguridad preclínica, y la tragedia de la talidomida (1957–1961) —que causó malformaciones congénitas graves a escala global— dio origen a los sistemas modernos de registro sanitario estricto, estudios teratogénicos, notificación espontánea de reacciones adversas a medicamentos (RAM) y al programa internacional de farmacovigilancia de la OMS.',
              'Cada vez que un químico farmacéutico cuestiona la estabilidad de un lote, valida la trazabilidad de una receta o reporta una sospecha de RAM, participa de esa memoria histórica construida para prevenir daños colectivos.',
            ],
            [
              'Transición paradigmática: del producto a la atención farmacéutica',
              'Durante la segunda mitad del siglo XX la fabricación masiva redujo la preparación magistral cotidiana en farmacias comunitarias, generando la pregunta por el valor distintivo del farmacéutico. La respuesta fue la farmacia clínica (años sesenta) y, posteriormente, la Atención Farmacéutica (Hepler y Strand, 1990), definida como la provisión responsable de farmacoterapia orientada a alcanzar resultados concretos que mejoren la calidad de vida del paciente.',
              'El marco conjunto FIP/OMS de Buenas Prácticas de Farmacia (GPP) consolida cuatro grandes funciones: preparar, obtener, almacenar y distribuir medicamentos de calidad; gestionar eficazmente la terapia farmacológica; mantener y mejorar el desempeño profesional; y contribuir a mejorar la efectividad del sistema sanitario y la salud pública.',
            ],
            [
              'Desarrollo de la farmacia académica y sanitaria en Chile',
              'En Chile, la profesionalización formal de la farmacia se consolidó tempranamente durante los siglos XIX y XX en torno a las universidades tradicionales, evolucionando desde la formación en botica y química analítica hacia el actual grado de licenciado y título profesional de Químico Farmacéutico (malla referencial de 11 semestres). La disciplina se expandió hacia la docencia, la industria nacional, el Instituto de Salud Pública (ISP), la farmacia hospitalaria y las políticas de acceso y bioequivalencia.',
            ],
          ],
          table: {
            caption: 'Evolución histórica del rol profesional farmacéutico',
            rows: [
              ['Etapa histórica', 'Objeto central', 'Competencia dominante del farmacéutico'],
              ['Botica clásica / artesanal', 'Materia médica natural y fórmulas magistrales', 'Reconocimiento botánico, extracción y preparación manual'],
              ['Era industrial temprana (s. XX)', 'Especialidad farmacéutica fabricada en masa', 'Control fisicoquímico, conservación y dispensación legal'],
              ['Farmacia clínica (desde 1960)', 'Terapia individualizada en el entorno asistencial', 'Farmacocinética, detección de interacciones y optimización'],
              ['Atención farmacéutica actual (GPP)', 'Resultados en salud del paciente y la población', 'Seguimiento farmacoterapéutico, seguridad, educación y salud pública'],
            ],
          },
          examples: [
            [
              'Razonamiento histórico-regulatorio: por qué se exige eficacia y seguridad antes de comercializar',
              [
                'Pregunta: ¿qué diferencia el enfoque regulatorio posterior a la crisis de la talidomida respecto del siglo XIX?',
                'Paso 1 (Evidencia previa): antes de la regulación moderna, bastaba con demostrar ausencia de toxicidad aguda evidente o tradición de uso para vender un compuesto.',
                'Paso 2 (Estándar moderno): tras crisis graves como la talidomida, las agencias exigen estudios preclínicos exhaustivos (incluida toxicidad reproductiva) y ensayos clínicos en fases I, II y III que demuestren balance beneficio-riesgo favorable y calidad reproducible.',
                'Conclusión: la farmacovigilancia poscomercialización (fase IV) continúa detectando eventos raros no visibles en ensayos previos, cerrando el ciclo de seguridad.',
              ],
            ],
            [
              'Diferenciación entre despacho comercial y atención farmacéutica centrada en la persona',
              [
                'Escenario: una persona solicita un analgésico de venta directa mencionando acidez estomacal persistente y uso reciente de un anticoagulante.',
                'Enfoque centrado solo en el producto: entregar el envase solicitado, informar el precio y despedir al usuario.',
                'Enfoque de atención farmacéutica (GPP): indagar síntomas de alarma, reconocer la interacción potencial entre AINE y anticoagulante (riesgo de sangrado gastrointestinal), abstenerse de fomentar automedicación riesgosa, orientar claramente y derivar a evaluación médica oportuna.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Identidad profesional frente a la automatización del despacho',
            context:
              'En un centro de salud piloto se instala un sistema automatizado que dispensa cajas de medicamentos con código de barras en menos de 20 segundos. La dirección pregunta si ello reduce la necesidad de contar con químicos farmacéuticos.',
            analysis:
              'La automatización mejora la trazabilidad logística y reduce ciertos errores de selección mecánica, pero no evalúa si la dosis es apropiada para la función renal, no concilia medicación crónica tras un alta, no resuelve dudas de adherencia ni reporta sospechas de reacciones adversas.',
            decision:
              'Reasignar el tiempo liberado por la tecnología hacia actividades clínicas de alto valor: validación farmacéutica de prescripciones, conciliación terapéutica, educación personalizada y farmacovigilancia activa.',
          },
          commonErrors: [
            [
              'Creer que el químico farmacéutico «solo entrega cajas detrás de un mesón»',
              'La dispensación informada es apenas una faceta visible; la profesión abarca diseño, síntesis, análisis de calidad, regulación, farmacoterapia clínica, toxicología y salud pública.',
            ],
            [
              'Asumir que «natural o tradicional» equivale automáticamente a seguro',
              'Muchos principios activos potentes y tóxicos (ej. digoxina, colchicina, alcaloides) provienen de plantas. Todo producto con efecto biológico requiere evidencia de calidad, dosis y seguridad.',
            ],
            [
              'Pensar que los ensayos clínicos fase III detectan el 100 % de las reacciones adversas',
              'Por su tamaño muestral y duración finita, los ensayos previos no siempre capturan eventos raros o de aparición tardía; de allí la importancia permanente de la farmacovigilancia.',
            ],
          ],
          practice: [
            [
              'Explique con dos argumentos por qué la separación histórica entre prescripción médica y dispensación farmacéutica protege al paciente.',
              '(1) Evita conflictos de interés económico al impedir que quien indica el tratamiento obtenga ganancia directa por vender un producto específico; (2) establece un doble control sanitario independiente sobre dosis, interacciones y contraindicaciones.',
            ],
            [
              'Nombre y ejemplifique dos funciones definidas en las directrices conjuntas FIP/OMS de Buenas Prácticas de Farmacia (GPP).',
              'Ejemplo 1: garantizar el acceso y custodia de medicamentos de calidad (ej. verificar cadena de frío y vigencia de registro sanitario). Ejemplo 2: gestionar eficazmente la farmacoterapia (ej. detectar duplicidades terapéuticas y orientar la adherencia).',
            ],
            [
              '¿Qué lección regulatoria estructural dejó la tragedia de la talidomida para el ejercicio farmacéutico contemporáneo?',
              'Impulsó la obligatoriedad de evidencia preclínica y clínica rigurosa antes del registro sanitario (incluida seguridad en embarazo) y la creación de sistemas formales de notificación y vigilancia poscomercialización de RAM.',
            ],
          ],
          unitSummary:
            'Las ciencias farmacéuticas evolucionaron desde la preparación artesanal hasta un sistema científico y regulatorio centrado en el bienestar del paciente, donde la historia fundamenta el doble control profesional, las Buenas Prácticas de Farmacia y la farmacovigilancia.',
          takeaway: 'La automatización agiliza la logística, pero el juicio clínico, ético y regulatorio del químico farmacéutico es insustituible.',
          feedback: 'Relaciona cada norma sanitaria actual con el problema real o histórico que buscó resolver.',
          sources: [
            ['FIP · International Pharmaceutical Federation', 'https://www.fip.org'],
            ['OMS · Medication Without Harm', 'https://www.who.int/initiatives/medication-without-harm'],
            ['U. de Chile · Química y Farmacia', 'https://quimica.uchile.cl/carreras/4977/quimica-y-farmacia'],
          ],
        },
      },
      {
        title: 'Perfil profesional del químico farmacéutico en Chile y trabajo interdisciplinario',
        lesson: {
          goal: 'Distinguir el objeto de estudio de las ciencias farmacéuticas, diferenciar las competencias y responsabilidades legales del químico farmacéutico frente a otros integrantes del equipo de salud (incluido TENS en farmacia) y reconocer la integración curricular.',
          opening:
            'En un equipo sanitario moderno nadie trabaja aislado. La seguridad del paciente depende de que cada profesión conozca con claridad el alcance de su propia competencia, respete el aporte complementario de los demás y derive oportunamente cuando un problema excede su ámbito.',
          sections: [
            [
              'Naturaleza multidisciplinaria de las ciencias farmacéuticas',
              'La formación en Química y Farmacia articula tres grandes ejes complementarios: (1) ciencias básicas y químicas (química general, orgánica, analítica, fisicoquímica, matemática y física), que explican estructura, estabilidad y cuantificación de moléculas; (2) ciencias biológicas y biomédicas (biología celular, fisiología, bioquímica, microbiología, farmacología y toxicología), que explican qué hace el fármaco en el organismo y qué hace el organismo al fármaco; y (3) ciencias profesionales y sanitarias (tecnología farmacéutica, biofarmacia, farmacoterapia, legislación, salud pública y gestión), que integran el medicamento con el paciente y la comunidad.',
              'El objeto de estudio integrador es el medicamento a lo largo de todo su ciclo de vida: desde el diseño molecular y el control de calidad hasta el uso racional, el seguimiento clínico y la disposición final segura.',
            ],
            [
              'Roles diferenciados dentro del equipo de salud',
              'Médicos, odontólogos y matronas/otros profesionales habilitados según normativa realizan diagnóstico y prescripción en sus ámbitos legales. El profesional de enfermería lidera cuidados, administración segura y monitoreo clínico. El nutricionista optimiza soporte nutricional e interacciones alimento-fármaco. El químico farmacéutico actúa como especialista del medicamento, validando la farmacoterapia, asegurando calidad galénica y regulatoria, y asesorando tanto al equipo como al paciente.',
              'Dentro del propio establecimiento farmacéutico es esencial distinguir el rol del Químico Farmacéutico (título profesional universitario, Director Técnico legalmente responsable, validación clínica, control de psicotrópicos y estupefacientes, atención farmacéutica y aprobación de preparados magistrales) frente al Técnico en Farmacia / TENS (título técnico de nivel superior o habilitación normativa, apoyo operativo en recepción, almacenamiento, cadena de frío, control de inventario, preparación de despacho y orientación básica bajo supervisión técnica del QF).',
            ],
            [
              'Competencias transversales de un estudiante de primer año',
              'Desde el primer semestre se cultivan hábitos que acompañarán toda la carrera: pensamiento crítico basado en evidencia científica (distinguir estudios sólidos de información promocional), integridad académica y profesional, lectura técnica en inglés, rigor cuantitativo (como se practica en QF-102 y QF-103), comunicación clara adaptada al interlocutor y respeto estricto por la confidencialidad y el marco regulatorio.',
            ],
          ],
          table: {
            caption: 'Diferenciación funcional entre el Químico Farmacéutico (QF) y el Técnico en Farmacia (TENS)',
            rows: [
              ['Dimensión', 'Químico Farmacéutico (QF)', 'Técnico en Farmacia (TENS)'],
              ['Formación y título', 'Universitaria (grado académico y título profesional)', 'Técnico de nivel superior (o habilitación específica)'],
              ['Responsabilidad sanitaria', 'Asume la Dirección Técnica legal del establecimiento', 'Ejecuta funciones técnicas bajo supervisión del QF'],
              ['Medicamentos controlados', 'Custodia legal, balance y visado de recetas retenidas/cheque', 'Apoyo de inventario y registro sin autonomía legal de firma'],
              ['Ámbito clínico y analítico', 'Validación farmacoterapéutica, seguimiento, I+D y calidad', 'Soporte logístico, cadena de frío, fraccionamiento supervisado'],
            ],
          },
          examples: [
            [
              'Resolución colaborativa de una prescripción con duda de dosis pediátrica',
              [
                'Situación: en un CESFAM, un TENS observa una receta pediátrica cuya concentración escrita parece inconsistente con la dosis en mg indicada.',
                'Paso 1 (Detección temprana): el TENS no modifica ni entrega el medicamento por cuenta propia; retiene temporalmente el despacho y alerta de inmediato al químico farmacéutico.',
                'Paso 2 (Evaluación técnica): el QF revisa ficha/peso del paciente, confirma la inconsistencia de dosis y contacta directamente al prescriptor para aclarar la intención clínica y documentar la corrección.',
                'Paso 3 (Cierre seguro): aclarada y corregida formalmente la receta, se dispensa con jeringa dosificadora adecuada y se verifica comprensión del cuidador mediante pregunta de retorno (teach-back).',
              ],
            ],
            [
              'Mapeo del rol de las asignaturas del Semestre I en el futuro ejercicio profesional',
              [
                'QF-101 (Química General I): predice ionización (pKa/pH) y solubilidad de principios activos.',
                'QF-102 (Introducción al Álgebra y Cálculo): modela funciones exponenciales de vida media, pH y tasas instantáneas.',
                'QF-103 (Técnicas de Laboratorio Químico): garantiza seguridad química, volumetría/gravimetría y estimación de incertidumbre.',
                'QF-104 (Orientación Farmacéutica): conecta todas esas ciencias con la responsabilidad ética, normativa y social frente al paciente.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Límites de competencia en consulta comunitaria por lesión cutánea aguda',
            context:
              'Una persona acude a la farmacia solicitando «una crema con corticoide y antibiótico fuerte» para una lesión rojiza y dolorosa en el rostro que lleva dos días extendiéndose.',
            analysis:
              'El diagnóstico diferencial de una lesión cutánea aguda facial (bacteriana, viral, fúngica o inflamatoria) excede las atribuciones farmacéuticas, y el uso empírico de corticoides tópicos puede agravar severamente infecciones virales o fúngicas.',
            decision:
              'No recomendar ni dispensar medicamentos sujetos a receta sin prescripción; explicar con empatía por qué un tratamiento inadecuado puede enmascarar o empeorar la lesión, e indicar consulta médica prioritaria.',
          },
          commonErrors: [
            [
              'Confundir las atribuciones legales del QF con las del médico o las del TENS',
              'El QF es el experto del medicamento, pero no realiza diagnóstico médico ni prescribe medicamentos bajo receta; a la vez, la Dirección Técnica legal no es delegable en personal técnico.',
            ],
            [
              'Creer que las ciencias básicas del primer año están desconectadas de la clínica',
              'El equilibrio ácido-base, los logaritmos y la propagación de error son los mismos fundamentos detrás del ajuste farmacocinético, la estabilidad de fórmulas y la validación analítica.',
            ],
            [
              'Usar folletos promocionales de laboratorios como única fuente de evidencia',
              'La decisión sanitaria debe apoyarse en guías clínicas independientes, folletos aprobados por ISP y literatura revisada por pares.',
            ],
          ],
          practice: [
            [
              'Mencione dos funciones que son responsabilidad exclusiva o indelegable del Químico Farmacéutico como Director Técnico frente al personal técnico.',
              'La asunción legal de la Dirección Técnica (incluida la firma de libros/balances de estupefacientes y psicotrópicos) y la validación farmacoterapéutica o autorización de preparados magistrales y decisiones sanitarias críticas.',
            ],
            [
              '¿Qué diferencia hay entre la educación técnica en farmacia (TENS) y la formación universitaria en Química y Farmacia respecto al ciclo de vida del medicamento?',
              'El TENS se enfoca en apoyo operativo de almacenamiento, logística y dispensación supervisada; el QF abarca además diseño/síntesis, control analítico, asuntos regulatorios, farmacoterapia clínica, toxicología y salud pública.',
            ],
            [
              '¿Por qué el uso del método científico y la lectura crítica son competencias transversales desde el primer semestre?',
              'Porque permiten evaluar objetivamente la validez de estudios, detectar sesgos comerciales o errores metodológicos y sustentar recomendaciones que afectan directamente la salud de personas reales.',
            ],
          ],
          unitSummary:
            'El químico farmacéutico integra ciencias químicas, biológicas y sanitarias alrededor de todo el ciclo de vida del medicamento, liderando su uso seguro dentro de un equipo interdisciplinario con roles y límites claramente definidos.',
          takeaway: 'Trabajar en equipo significa colaborar activamente respetando las fronteras legales y técnicas de cada profesión.',
          feedback: 'Observa en tu vida diaria cómo las ciencias de primer año (QF-101 a QF-103) construyen las herramientas del QF profesional.',
          sources: [
            ['Colegio de Químicos Farmacéuticos y Bioquímicos de Chile A.G.', 'https://www.quimicofarmaceuticos.cl'],
            ['FIP · International Pharmaceutical Federation', 'https://www.fip.org'],
            ['U. de Chile · Química y Farmacia', 'https://quimica.uchile.cl/carreras/4977/quimica-y-farmacia'],
          ],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf104-u1-q1',
        domain: 'Conocimiento',
        question: '¿Qué crisis sanitaria internacional del siglo XX impulsó decisivamente los sistemas modernos de seguridad preclínica, teratogenicidad y farmacovigilancia poscomercialización?',
        options: [
          'La aparición de la penicilina',
          'La tragedia de la talidomida (1957–1961)',
          'La invención de las cápsulas de gelatina',
          'La publicación del Papiro de Ebers',
        ],
        correct: 1,
        explanation: 'Las malformaciones congénitas asociadas a la talidomida llevaron a exigir ensayos estrictos de seguridad y eficacia previos al registro y sistemas permanentes de notificación de RAM.',
      },
      {
        id: 'qf104-u1-q2',
        domain: 'Interpretación',
        question: '¿Cuál enunciado refleja mejor el paradigma de Atención Farmacéutica (Hepler y Strand / GPP FIP-OMS)?',
        options: [
          'Priorizar únicamente el volumen mensual de unidades dispensadas',
          'Asumir responsabilidad profesional sobre los resultados de la farmacoterapia para mejorar la calidad de vida del paciente',
          'Reemplazar por completo la evaluación diagnóstica médica',
          'Limitar la labor del químico farmacéutico a la preparación artesanal de plantas medicinales',
        ],
        correct: 1,
        explanation: 'La Atención Farmacéutica traslada el foco desde el producto físico hacia los resultados clínicos, la seguridad y la calidad de vida de la persona.',
      },
      {
        id: 'qf104-u1-q3',
        domain: 'Conocimiento',
        question: 'Respecto a las funciones dentro de una farmacia en Chile, ¿cuál afirmación distingue correctamente al QF del TENS en farmacia?',
        options: [
          'Ambos pueden asumir indistintamente la Dirección Técnica legal',
          'Solo el QF tiene responsabilidad legal como Director Técnico y supervisa las tareas técnicas del equipo',
          'El TENS valida de forma autónoma el balance legal de psicotrópicos',
          'El QF no participa en la orientación ni seguimiento del paciente',
        ],
        correct: 1,
        explanation: 'La Dirección Técnica y la responsabilidad legal sobre medicamentos controlados, validación clínica y supervisión recaen en el químico farmacéutico.',
      },
      {
        id: 'qf104-u1-q4',
        domain: 'Caso aplicado',
        question: 'Un robot dispensador reduce errores mecánicos de selección en un hospital. ¿Cómo debería reorientarse la labor del equipo de químicos farmacéuticos?',
        options: [
          'Eliminando la validación de prescripciones porque el robot ya la realiza',
          'Fortaleciendo validación farmacoterapéutica, conciliación al alta, educación y farmacovigilancia',
          'Delegando el registro de errores en los proveedores del robot',
          'Restringiendo el acceso de los farmacéuticos a las salas clínicas',
        ],
        correct: 1,
        explanation: 'La automatización optimiza logística y selección física, liberando tiempo profesional para funciones clínicas y de seguridad que requieren criterio humano experto.',
      },
      {
        id: 'qf104-u1-q5',
        domain: 'Caso aplicado',
        question: 'Un usuario solicita «un corticoide tópico potente» para una lesión facial en expansión sin diagnóstico médico. ¿Cuál es la conducta profesional adecuada?',
        options: [
          'Venderlo recomendando aplicarlo tres veces al día durante dos semanas',
          'Explicar el riesgo de empeorar o enmascarar una posible infección y derivar a evaluación médica',
          'Entregar una muestra gratuita para probar tolerancia',
          'Reemplazarlo por un antibiótico oral sin receta',
        ],
        correct: 1,
        explanation: 'Diagnosticar lesiones cutáneas y prescribir medicamentos sujetos a receta excede las atribuciones farmacéuticas; los corticoides tópicos pueden agravar infecciones virales o fúngicas.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 2 · SEMANAS 5–8
  // =========================================================================
  {
    unitNumber: 2,
    weeks: 'Semanas 5–8',
    title: 'Sistema de salud chileno, establecimientos farmacéuticos y funciones profesionales',
    summary:
      'Explica la arquitectura institucional del sistema de salud en Chile (MINSAL, ISP/ANAMED, SEREMI, CENABAST, FONASA/ISAPRE y Superintendencia), la tipología de establecimientos del D.S. 466 y la cadena regulatoria del medicamento bajo el Código Sanitario y la Ley 20.724.',
    chapters: [
      {
        title: 'Arquitectura del sistema de salud chileno e instituciones reguladoras del medicamento',
        lesson: {
          goal: 'Distinguir las funciones rectoras, reguladoras, fiscalizadoras, de abastecimiento y de financiamiento en el sistema de salud chileno, ubicando con precisión el rol de ISP/ANAMED, SEREMI de Salud, CENABAST, FONASA, ISAPRE y la Superintendencia de Salud.',
          opening:
            'Un medicamento autorizado para su venta en Chile ha recorrido una red institucional precisa: quién fija políticas públicas, quién otorga el registro sanitario, quién fiscaliza cada farmacia regional, quién compra centralizadamente para la red pública y quién asegura la cobertura financiera de la población.',
          sections: [
            [
              'Estructura mixta del sistema de salud en Chile',
              'Chile posee un sistema de salud mixto (público y privado) liderado por el Ministerio de Salud (MINSAL) como autoridad rectora y normativa. En el plano financiero conviven el seguro público FONASA (Fondo Nacional de Salud, que cubre a la mayoría de la población mediante modalidades institucional y de libre elección) y los seguros privados ISAPRE (Instituciones de Salud Previsional), además de regímenes institucionales específicos (Fuerzas Armadas y de Orden).',
              'La Superintendencia de Salud fiscaliza a aseguradores (FONASA e ISAPRE) y prestadores respecto de las garantías explícitas en salud (GES), calidad y acreditación institucional, y derechos de los usuarios. En el ámbito prestador público, los Servicios de Salud articulan hospitales de distinta complejidad y la Atención Primaria de Salud (APS: CESFAM, CECOSF, postas rurales).',
            ],
            [
              'Autoridades sanitarias sobre el medicamento: ISP/ANAMED y SEREMI de Salud',
              'El Instituto de Salud Pública de Chile (ISP), a través de su Agencia Nacional de Medicamentos (ANAMED), ejerce la función reguladora nacional sobre productos farmacéuticos: otorga el registro sanitario (evaluando calidad, seguridad y eficacia), fiscaliza plantas farmacéuticas y buenas prácticas de manufactura (BPM/GMP), evalúa y exige estudios de bioequivalencia, controla liberación de lotes biológicos/vacunas y lidera la farmacovigilancia nacional mediante el Sistema de Vigilancia Integrada (SVI).',
              'Las Secretarías Regionales Ministeriales (SEREMI) de Salud cumplen un papel territorial descentralizado: autorizan la instalación y funcionamiento de farmacias privadas, droguerías, almacenes farmacéuticos, botiquines y depósitos, fiscalizan la presencia del Director Técnico, condiciones de almacenamiento, libros de controlados y cumplimiento sanitario en terreno.',
            ],
            [
              'Abastecimiento público y acceso: CENABAST y Ley Cenabast',
              'La Central de Abastecimiento del Sistema Nacional de Servicios de Salud (CENABAST) gestiona compras centralizadas y distribución estratégica de medicamentos e insumos para hospitales y la red de atención primaria, obteniendo economías de escala que protegen el presupuesto público.',
              'Mediante la denominada Ley Cenabast, esta institución también puede intermediar la adquisición de medicamentos para farmacias privadas independientes adheridas, fijando un precio máximo de venta al público para mejorar la equidad y reducir el gasto de bolsillo de los pacientes.',
            ],
          ],
          table: {
            caption: 'Distribución de competencias de las principales instituciones sanitarias en Chile',
            rows: [
              ['Institución', 'Función principal', 'Impacto directo en el ámbito farmacéutico'],
              ['MINSAL', 'Rectoría, políticas y reglamentos nacionales', 'Dicta normas técnicas, decretos (D.S. 3, D.S. 466) y políticas de acceso'],
              ['ISP / ANAMED', 'Regulación nacional de medicamentos y calidad', 'Registro sanitario, bioequivalencia, BPM y farmacovigilancia (SVI)'],
              ['SEREMI de Salud', 'Autorización y fiscalización regional', 'Inspecciona farmacias, droguerías, bodegas y Director Técnico'],
              ['CENABAST', 'Abastecimiento centralizado e intermediación', 'Provee a red pública y farmacias adheridas con precio máximo'],
              ['FONASA / Superdesalud', 'Financiamiento público / fiscalización de seguros', 'Cobertura financiera, GES y acreditación de prestadores'],
            ],
          },
          examples: [
            [
              'Trazado institucional de una sospecha de falsificación versus un evento adverso',
              [
                'Caso A: un hospital detecta un aumento inusual de reacciones alérgicas asociadas a un lote específico de antibiótico inyectable → corresponde notificar en el Sistema de Vigilancia Integrada (SVI) del ISP/ANAMED y seguir indicaciones de cuarentena preventiva si se instruye.',
                'Caso B: un vecino denuncia que una farmacia comercial funciona de forma habitual sin químico farmacéutico presente → la competencia de fiscalización en terreno recae en la SEREMI de Salud regional.',
                'Caso C: un paciente reclama incumplimiento de cobertura GES para un medicamento garantizado → corresponde revisar la red del seguro y, de persistir incumplimiento, acudir a la Superintendencia de Salud.',
              ],
            ],
            [
              'Análisis cuantitativo básico de cobertura de inventario en abastecimiento público',
              [
                'Escenario ficticio: un CESFAM consume en promedio 45 envases mensuales de un antihipertensivo y su inventario vigente en bodega es de 90 envases.',
                'Cálculo de meses de cobertura: 90 envases / (45 envases/mes) = 2,0 meses de cobertura.',
                'Interpretación sanitaria: si el tiempo de reposición de CENABAST o proveedor es de 1,5 meses, se dispone de un margen de seguridad de solo 0,5 meses; debe programarse el pedido oportunamente para evitar quiebre de stock e interrupción terapéutica.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Interrupción de tratamiento por quiebre de stock en atención primaria',
            context:
              'Un CESFAM proyecta quedarse sin su único inhalador controlador de asma en 15 días debido a un retraso del proveedor local.',
            analysis:
              'En salud pública, un quiebre de stock en patologías crónicas descompensa pacientes, eleva consultas de urgencia y aumenta el gasto global del sistema. La solución combina gestión logística temprana (proyección de consumo, stock de seguridad) y coordinación con la red del Servicio de Salud y CENABAST.',
            decision:
              'Activar alerta temprana de abastecimiento, verificar stock disponible en establecimientos vecinos de la red, solicitar compra/traspaso autorizado y coordinar con el equipo médico alternativas terapéuticas seguras si fuera necesario.',
          },
          commonErrors: [
            [
              'Confundir las funciones del ISP con las de la SEREMI de Salud',
              'El ISP/ANAMED regula el PRODUCTO a nivel nacional (registro, BPM, bioequivalencia, farmacovigilancia); la SEREMI autoriza y fiscaliza principalmente el ESTABLECIMIENTO minorista/regional en terreno.',
            ],
            [
              'Pensar que la Superintendencia de Salud realiza el registro sanitario de fármacos',
              'La Superintendencia fiscaliza aseguradores y prestadores (GES, derechos, acreditación); el registro de medicamentos es competencia exclusiva del ISP.',
            ],
            [
              'Creer que CENABAST fabrica los medicamentos que distribuye',
              'CENABAST es una central estatal de abastecimiento, compra e intermediación logística, no un laboratorio productor industrial.',
            ],
          ],
          practice: [
            [
              'Indique qué institución chilena corresponde contactar para: (a) registrar un nuevo medicamento; (b) fiscalizar una farmacia sin Director Técnico; (c) notificar una reacción adversa grave.',
              '(a) ISP / ANAMED; (b) SEREMI de Salud regional; (c) ISP / ANAMED a través del Sistema de Vigilancia Integrada (SVI).',
            ],
            [
              'Explique en qué consiste la intermediación de la Ley Cenabast para farmacias privadas independientes.',
              'Permite que farmacias privadas independientes adheridas adquieran medicamentos a través de las compras consolidadas de CENABAST comprometiéndose a venderlos respetando un precio máximo fijado al público.',
            ],
            [
              'Si un botiquín hospitalario consume 60 frascos/mes y mantiene 150 frascos en stock, ¿cuántos meses de cobertura posee?',
              'Cobertura = 150 / 60 = 2,5 meses.',
            ],
          ],
          unitSummary:
            'El sistema de salud chileno articula rectoría (MINSAL), regulación de productos (ISP/ANAMED), fiscalización territorial (SEREMI), abastecimiento (CENABAST), financiamiento (FONASA/ISAPRE) y protección de derechos y garantías (Superintendencia de Salud).',
          takeaway: 'Recuerda la regla clara: ISP regula el producto a nivel nacional; SEREMI fiscaliza los establecimientos en cada región.',
          feedback: 'Al estudiar cualquier problema de medicamentos en Chile, identifica primero qué organismo tiene competencia legal sobre él.',
          sources: [
            ['ISP Chile · Agencia Nacional de Medicamentos (ANAMED)', 'https://www.ispch.gob.cl/anamed/'],
            ['CENABAST · Central Nacional de Abastecimiento', 'https://www.cenabast.cl'],
            ['FONASA · Fondo Nacional de Salud', 'https://www.fonasa.gob.cl'],
            ['Superintendencia de Salud de Chile', 'https://www.superdesalud.gob.cl'],
          ],
        },
      },
      {
        title: 'Establecimientos farmacéuticos (D.S. 466), Dirección Técnica y cadena legal',
        lesson: {
          goal: 'Clasificar los establecimientos farmacéuticos regulados por el D.S. N° 466/1984, explicar las obligaciones de la Dirección Técnica y relacionar el Código Sanitario (DFL 725), el D.S. N° 3/2010 y la Ley N° 20.724 con la dispensación cotidiana.',
          opening:
            'No todos los lugares donde se almacenan o entregan medicamentos cumplen la misma función ni tienen las mismas atribuciones legales. Conocer el marco normativo que rige cada establecimiento evita faltas sanitarias graves y protege la integridad de la cadena de suministro.',
          sections: [
            [
              'Tipología de establecimientos farmacéuticos (D.S. N° 466/1984)',
              'El Reglamento de Farmacias, Droguerías, Almacenes Farmacéuticos, Botiquines y Depósitos Autorizados (D.S. N° 466) distingue: (1) Farmacia (establecimiento autorizado para expender al público cualquier medicamento con registro vigente, preparar fórmulas magistrales si cuenta con recetario autorizado y brindar atención farmacéutica, dirigida por un QF); (2) Droguería (importación, almacenamiento y distribución al por mayor hacia farmacias, hospitales o clínicas, sin venta directa al público general); (3) Almacén farmacéutico (venta al detalle en comunas/sectores con acceso limitado, dirigido por un práctico de farmacia, restringido únicamente al arsenal aprobado sin controlados de lista compleja); (4) Botiquín (recinto de almacenamiento y administración para uso interno en clínicas, postas o establecimientos autorizados, sin venta al público externo); y (5) Depósito de productos farmacéuticos (uso dental o veterinario específico).',
            ],
            [
              'Registro sanitario y condiciones de venta (D.S. N° 3/2010 MINSAL)',
              'El Reglamento del Sistema Nacional de Control de los Productos Farmacéuticos de Uso Humano (D.S. N° 3/2010) regula el registro sanitario, la calidad, la publicidad y las condiciones de venta autorizadas en Chile: venta directa (sin receta, OTC), receta simple, receta médica retenida (utilizada para determinados medicamentos sujetos a control, como ciertos psicotrópicos) y receta cheque (reservada a estupefacientes y psicotrópicos de control más estricto conforme a D.S. 404 y 405).',
              'Todo medicamento comercializado legalmente debe exhibir su número de registro ISP vigente, lote, fecha de vencimiento y condiciones de almacenamiento. Las temperaturas controladas (por ejemplo, cadena de frío entre 2 °C y 8 °C para vacunas o insulinas antes de abrir) requieren monitoreo continuo documentado.',
            ],
            [
              'Aportes estructurales de la Ley N° 20.724 («Ley de Fármacos»)',
              'Promulgada en 2014 para modificar el Código Sanitario (DFL N° 725), la Ley N° 20.724 introdujo cambios relevantes: obligación de prescribir indicando la Denominación Común Internacional (DCI o principio activo) junto con la eventual marca comercial; derecho del paciente a conocer y optar por alternativas bioequivalentes certificadas (sello amarillo con franja roja); prohibición de incentivos económicos asociados a la venta o recomendación de determinados productos (Art. 100 del Código Sanitario); normas para fraccionamiento autorizado; y disponibilidad de medicamentos de venta directa en góndolas bajo condiciones de supervisión y orientación farmacéutica.',
            ],
            [
              'Responsabilidad de la Dirección Técnica del Químico Farmacéutico',
              'El Director Técnico (QF) representa la garantía sanitaria presencial del establecimiento. Entre sus deberes destacan velar por la legitimidad de procedencia y conservación de los productos, supervisar el correcto despacho según condición de venta, mantener actualizados los registros oficiales de estupefacientes y psicotrópicos, asegurar el cumplimiento de la cadena de frío, gestionar alertas sanitarias y retiros de lote del ISP y promover el uso racional de medicamentos.',
            ],
          ],
          table: {
            caption: 'Establecimientos farmacéuticos regulados en Chile (D.S. N° 466)',
            rows: [
              ['Establecimiento', 'Venta / Destino autorizado', 'Dirección responsable / Restricción clave'],
              ['Farmacia (comunitaria / asistencial)', 'Expendio al público o pacientes del recinto', 'Químico Farmacéutico (Director Técnico)'],
              ['Droguería', 'Distribución mayorista (B2B)', 'Químico Farmacéutico; no vende al público general'],
              ['Almacén farmacéutico', 'Venta minorista de listado restringido', 'Práctico de farmacia; sin acceso a arsenal completo'],
              ['Botiquín', 'Uso interno de institución autorizada', 'Responsable autorizado según recinto; sin venta externa'],
            ],
          },
          examples: [
            [
              'Cálculo educativo del ahorro potencial mediante sustitución bioequivalente autorizada',
              [
                'Escenario ficticio: una receta crónica prescribe por DCI y marca un fármaco cuyo envase innovador cuesta $42.000 CLP; el establecimiento dispone de su alternativa genérica bioequivalente certificada por ISP a $6.300 CLP.',
                'Ahorro absoluto por caja: $42.000 − $6.300 = $35.700 CLP.',
                'Porcentaje de reducción del gasto de bolsillo: ($35.700 / $42.000) × 100 = 85,0 %.',
                'Interpretación sanitaria: informar la existencia del bioequivalente certificado (mismo principio activo, concentración, forma farmacéutica y equivalencia terapéutica demostrada) favorece la adherencia económica y cumple la Ley 20.724.',
              ],
            ],
            [
              'Selección del tipo de receta según condición de venta regulatoria',
              [
                'Situación 1: medicamento OTC autorizado → venta directa, igualmente con orientación de seguridad disponible.',
                'Situación 2: antibiótico sistémico sujeto a receta retenida/simple según resolución vigente → nunca debe dispensarse sin prescripción médica válida; la automedicación favorece resistencia antimicrobiana.',
                'Situación 3: estupefaciente o psicotrópico controlado bajo receta retenida con control de saldo o receta cheque → exige verificación estricta de formalidades legales, registro en libros oficiales y custodia bajo llave.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Distribución irregular desde una droguería hacia el público general',
            context:
              'Un paciente acude a una droguería farmacéutica solicitando comprar una caja de medicamento para ahorrar el margen minorista.',
            analysis:
              'Conforme al D.S. N° 466, una droguería está autorizada únicamente para importar, almacenar y distribuir al por mayor a otros establecimientos autorizados (farmacias, hospitales, clínicas). Carece de autorización para el expendio al detalle al público general.',
            decision:
              'Rechazar cordialmente la venta minorista, explicar que el canal legal de dispensación al paciente es la farmacia autorizada (donde cuenta con orientación del QF y trazabilidad minorista) y resguardar la separación de canales de la cadena de suministro.',
          },
          commonErrors: [
            [
              'Equiparar cualquier «medicamento genérico» con un «bioequivalente certificado»',
              'Todo bioequivalente tiene estudios aprobados por ISP que demuestran igual velocidad y magnitud de absorción respecto al referente; no todo genérico aún los posee si no está exigido o certificado.',
            ],
            [
              'Confundir el D.S. N° 3/2010 (productos farmacéuticos) con el D.S. N° 3/1984 (licencias médicas)',
              'En normativa sanitaria chilena ambos llevan el número 3 pero regulan materias completamente distintas; siempre indica el año del decreto.',
            ],
            [
              'Considerar que un almacén farmacéutico tiene las mismas atribuciones que una farmacia',
              'El almacén farmacéutico solo puede comercializar un listado acotado y no reemplaza la gama ni la Dirección Técnica universitaria de una farmacia.',
            ],
          ],
          practice: [
            [
              '¿Qué diferencia funcional existe entre una farmacia comunitaria y una droguería según el D.S. N° 466?',
              'La farmacia expende medicamentos al detalle directamente al paciente y puede brindar atención farmacéutica o preparados magistrales (si tiene recetario); la droguería distribuye al por mayor exclusivamente a establecimientos autorizados.',
            ],
            [
              'Mencione dos obligaciones o derechos clave incorporados al Código Sanitario por la Ley N° 20.724.',
              'Ejemplo 1: prescripción por Denominación Común Internacional (DCI) junto con la eventual marca comercial y deber de informar alternativas bioequivalentes certificadas. Ejemplo 2: prohibición de incentivos económicos asociados a la venta o prescripción de determinados productos (Art. 100).',
            ],
            [
              '¿Qué verificación básica debe realizarse sobre un envase antes de su dispensación para asegurar legitimidad y calidad?',
              'Comprobar integridad del envase, número de registro sanitario ISP vigente, fecha de vencimiento no expirada, número de lote legible y cumplimiento de condiciones de almacenamiento (incluyendo cadena de frío si aplica).',
            ],
          ],
          unitSummary:
            'El Código Sanitario (DFL 725), el D.S. 466/1984, el D.S. 3/2010 y la Ley 20.724 conforman el esqueleto legal que ordena los establecimientos farmacéuticos, las condiciones de venta, la bioequivalencia y la responsabilidad técnica del QF en Chile.',
          takeaway: 'En legislación chilena cita siempre el año del decreto (D.S. 3/2010 para fármacos) y resguarda la cadena legal desde droguería hasta farmacia.',
          feedback: 'Revisa los textos vigentes en Ley Chile (BCN) porque las resoluciones complementarias y listados de bioequivalentes se actualizan periódicamente.',
          sources: [
            ['BCN Ley Chile · DFL N° 725 (Código Sanitario)', 'https://www.bcn.cl/leychile/navegar?i=5850'],
            ['BCN Ley Chile · Ley N° 20.724 (Ley de Fármacos)', 'https://www.bcn.cl/leychile/navegar?i=1058373'],
            ['BCN Ley Chile · D.S. N° 466 (Reglamento de Farmacias)', 'https://www.bcn.cl/leychile/navegar?i=53934'],
            ['BCN Ley Chile · D.S. N° 3/2010 (Control de Productos Farmacéuticos)', 'https://www.leychile.cl/Navegar?idNorma=1026651'],
          ],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf104-u2-q1',
        domain: 'Conocimiento',
        question: '¿Qué institución chilena otorga el registro sanitario de medicamentos, certifica bioequivalencia y gestiona la farmacovigilancia nacional?',
        options: [
          'Superintendencia de Salud',
          'Instituto de Salud Pública (ISP) a través de ANAMED',
          'FONASA',
          'CENABAST',
        ],
        correct: 1,
        explanation: 'El ISP/ANAMED es la autoridad regulatoria nacional encargada del registro sanitario, calidad BPM, bioequivalencia y farmacovigilancia (SVI).',
      },
      {
        id: 'qf104-u2-q2',
        domain: 'Conocimiento',
        question: 'Según el D.S. N° 466, una droguería farmacéutica está autorizada principalmente para:',
        options: [
          'Vender medicamentos al detalle directamente a pacientes',
          'Importar, almacenar y distribuir productos farmacéuticos al por mayor hacia establecimientos autorizados',
          'Emitir recetas médicas retenidas',
          'Reemplazar a la SEREMI de Salud en fiscalizaciones',
        ],
        correct: 1,
        explanation: 'La droguería opera en el canal mayorista (B2B) hacia farmacias, hospitales o clínicas y no realiza expendio minorista al público general.',
      },
      {
        id: 'qf104-u2-q3',
        domain: 'Interpretación',
        question: 'Un hospital consume en promedio 45 cajas mensuales de un fármaco y mantiene 90 cajas en stock. ¿Cuál es su cobertura estimada?',
        options: ['0,5 meses', '1,5 meses', '2,0 meses', '4,5 meses'],
        correct: 2,
        explanation: 'Cobertura = 90 cajas / (45 cajas/mes) = 2,0 meses de consumo estimado.',
      },
      {
        id: 'qf104-u2-q4',
        domain: 'Cálculo',
        question: 'Si una alternativa innovadora cuesta $42.000 CLP y su bioequivalente certificado cuesta $6.300 CLP, ¿qué porcentaje de ahorro representa elegir el bioequivalente?',
        options: ['15,0 %', '50,0 %', '75,0 %', '85,0 %'],
        correct: 3,
        explanation: 'Ahorro absoluto = $42.000 − $6.300 = $35.700. Porcentaje = ($35.700 / $42.000) × 100 = 85,0 %.',
      },
      {
        id: 'qf104-u2-q5',
        domain: 'Caso aplicado',
        question: 'Un ciudadano desea denunciar que una farmacia comercial atiende habitualmente sin presencia de químico farmacéutico. ¿Qué organismo fiscaliza ese establecimiento en terreno?',
        options: [
          'La SEREMI de Salud regional',
          'CENABAST',
          'FONASA',
          'El colegio profesional internacional FIP',
        ],
        correct: 0,
        explanation: 'Las SEREMI de Salud ejercen la autorización y fiscalización territorial de farmacias, incluyendo la presencia del Director Técnico.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 3 · SEMANAS 9–12
  // =========================================================================
  {
    unitNumber: 3,
    weeks: 'Semanas 9–12',
    title: 'Ética, responsabilidad sanitaria, comunicación y seguridad del medicamento',
    summary:
      'Integra los principios de la bioética clínica, la Ley N° 20.584 de derechos del paciente, la prohibición de incentivos económicos (Art. 100 del Código Sanitario), la comunicación empática con el usuario, la farmacovigilancia (SVI) y el desafío global OMS de seguridad del medicamento.',
    chapters: [
      {
        title: 'Bioética farmacéutica, Ley 20.584, conflictos de interés y Art. 100 del Código Sanitario',
        lesson: {
          goal: 'Aplicar los cuatro principios de la bioética clásica a dilemas farmacéuticos, identificar los deberes de confidencialidad y trato digno de la Ley N° 20.584 y explicar el fundamento ético y legal que prohíbe los incentivos económicos en el Art. 100 del Código Sanitario.',
          opening:
            'La confianza pública en el farmacéutico no se sostiene solo con títulos ni tecnología: descansa en la convicción de que el profesional antepondrá siempre la salud y la dignidad de la persona frente a intereses comerciales, presiones externas o prejuicios personales.',
          sections: [
            [
              'Los cuatro principios de la bioética aplicados al ejercicio farmacéutico',
              'La bioética biomédica (Beauchamp y Childress) ofrece cuatro pilares orientadores: (1) Beneficencia (actuar activamente en favor del bienestar y resultado terapéutico del paciente); (2) No maleficencia (evitar daños evitables, como omitir la verificación de una alergia grave o fomentar automedicación riesgosa); (3) Autonomía (respetar la capacidad de la persona informada para decidir sobre su tratamiento sin coerción); y (4) Justicia (promover acceso equitativo y uso eficiente de recursos sanitarios limitados).',
              'En la práctica diaria estos principios pueden tensionarse: por ejemplo, respetar la autonomía de un usuario que solicita suspender un medicamento crónico frente al deber de beneficencia del profesional. El diálogo honesto, la información comprensible basada en evidencia y el acompañamiento respetuoso permiten resolver la tensión sin paternalismo ni abandono.',
            ],
            [
              'Derechos y deberes de los pacientes: Ley N° 20.584 en Chile',
              'La Ley N° 20.584 garantiza en Chile derechos fundamentales aplicables a todo contacto sanitario (público o privado): trato digno y respetuoso con pertinencia cultural, acceso oportuno e igualitario, privacidad y confidencialidad estricta de la información clínica y de las prescripciones, derecho a recibir información clara y comprensible sobre diagnóstico, alternativas y riesgos, y derecho a consentimiento informado cuando corresponde.',
              'Para el químico farmacéutico esto se traduce en prácticas concretas: no leer en voz alta diagnósticos sensibles o fármacos estigmatizados frente a otros clientes en la fila, resguardar recetas y fichas clínicas contra miradas de terceros, proteger datos personales digitales y ofrecer un espacio de consulta privada cuando la situación lo requiere.',
            ],
            [
              'Conflictos de interés e incentivos económicos (Art. 100 del Código Sanitario)',
              'Un conflicto de interés surge cuando un beneficio financiero o personal secundario amenaza (o aparenta amenazar) la objetividad del juicio profesional primario. En el ámbito farmacéutico chileno, el artículo 100 del Código Sanitario (modificado por la Ley N° 20.724) prohíbe expresamente los incentivos económicos —comisiones, bonos o regalos dirigidos— destinados a privilegiar la prescripción, recomendación o venta de determinados productos farmacéuticos en el contexto regulado por la ley (práctica coloquialmente conocida como «canela»).',
              'El objetivo ético y sanitario de esta norma es proteger la independencia profesional del farmacéutico y asegurar que la recomendación de una alternativa (por ejemplo, un bioequivalente) responda exclusivamente a evidencia clínica, calidad, seguridad y conveniencia para el paciente.',
            ],
          ],
          table: {
            caption: 'Aplicación operativa de los cuatro principios de la bioética en farmacia',
            rows: [
              ['Principio bioético', 'Exigencia concreta al químico farmacéutico', 'Ejemplo de transgresión'],
              ['Beneficencia', 'Orientar correctamente para optimizar eficacia y adherencia', 'Entregar un inhalador sin verificar técnica de uso'],
              ['No maleficencia', 'Prevenir errores de dosis, interacciones o daños evitables', 'Omitir una alerta conocida de alergia medicamentosa'],
              ['Autonomía', 'Informar alternativas (incl. bioequivalentes) para decidir', 'Ocultar opciones más económicas disponibles'],
              ['Justicia', 'Promover uso racional y equidad de recursos sanitarios', 'Favorecer desabastecimiento o acaparamiento injustificado'],
            ],
          },
          examples: [
            [
              'Análisis bioético de una oferta de comisión por venta de una marca específica',
              [
                'Situación ficticia: una jefatura comercial propone un bono mensual adicional al equipo si impulsa preferentemente una marca de analgésicos por sobre opciones bioequivalentes de menor costo.',
                'Análisis legal: vulnera la prohibición de incentivos económicos del artículo 100 del Código Sanitario en el contexto de promoción/dispensación de productos farmacéuticos.',
                'Análisis bioético: lesiona la autonomía del paciente (se oculta información imparcial), la justicia (encarece injustificadamente el gasto de bolsillo) y la integridad profesional.',
                'Conducta correcta: rechazar el esquema de incentivos económicos sobre marcas específicas, informar objetivamente todas las alternativas autorizadas y escalar la situación por canales formales de cumplimiento ético y sanitario.',
              ],
            ],
            [
              'Resguardo de confidencialidad en atención de mostrador (Ley N° 20.584)',
              [
                'Escenario: un paciente acude por una receta de tratamiento antirretroviral o psiquiátrico mientras hay tres personas detrás en la fila.',
                'Riesgo: mencionar en voz alta el nombre del fármaco, el diagnóstico o preguntar abiertamente detalles íntimos vulnera la privacidad garantizada por la Ley N° 20.584.',
                'Acción correcta: usar tono de voz moderado, invitar discretamente a un módulo o zona de atención privada si se requiere consejería detallada y guardar la receta fuera de la vista de terceros.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Familiar que solicita información sobre la receta de un paciente adulto competente',
            context:
              'Un cónyuge acude a la farmacia preguntando qué medicamentos retira regularmente una paciente adulta plenamente capaz, alegando que «en la casa todos deben saberlo».',
            analysis:
              'Según la Ley N° 20.584 y el deber de secreto profesional, la información farmacoterapéutica pertenece exclusivamente al titular adulto competente. Sin autorización explícita del paciente (o mandato legal pertinente), divulgar el historial farmacológico constituye una vulneración de confidencialidad.',
            decision:
              'Explicar con respeto y neutralidad que los datos clínicos son confidenciales y no pueden entregarse a terceros sin consentimiento del paciente o autorización legal correspondiente.',
          },
          commonErrors: [
            [
              'Creer que el Art. 100 prohíbe cualquier remuneración salarial fija del farmacéutico',
              'Lo prohibido en ese contexto son los incentivos ECONÓMICOS ligados a privilegiar o empujar la venta/prescripción de productos específicos, no el sueldo profesional independiente.',
            ],
            [
              'Supeditar la confidencialidad a la «buena intención» de familiares o colegas curiosos',
              'Solo se accede o comparte información clínica con autorización del paciente, necesidad asistencial directa o mandato legal expreso.',
            ],
            [
              'Confundir autonomía con abandonar al paciente a una mala decisión sin información',
              'Respetar la autonomía implica educar claramente sobre riesgos, beneficios y alternativas antes de aceptar la decisión informada del usuario.',
            ],
          ],
          practice: [
            [
              'Identifique qué principio bioético se vulnera principalmente si un profesional omite informar deliberadamente una alternativa bioequivalente más económica.',
              'Se vulneran la autonomía (impide una decisión plenamente informada del paciente) y la justicia (afecta equidad y gasto de bolsillo innecesario).',
            ],
            [
              'Explique con precisión qué prohíbe el artículo 100 del Código Sanitario en el ámbito de la farmacia chilena.',
              'Prohíbe los incentivos económicos orientados a promover o privilegiar la prescripción o dispensación de determinados productos farmacéuticos en el contexto regulado por el Código Sanitario, resguardando la independencia clínica.',
            ],
            [
              '¿Qué medida práctica sencilla protege la privacidad garantizada por la Ley N° 20.584 al consejar sobre tratamientos sensibles en una farmacia comunitaria?',
              'Disponer de un área de atención confidencial o box de consulta, mantener un tono de voz discreto y no exponer recetas ni datos identificatorios sobre el mesón.',
            ],
          ],
          unitSummary:
            'La bioética (beneficencia, no maleficencia, autonomía, justicia), la Ley 20.584 y la prohibición de incentivos económicos del Art. 100 del Código Sanitario garantizan un ejercicio farmacéutico íntegro, confidencial y libre de presiones comerciales.',
          takeaway: 'La recomendación farmacéutica se fundamenta en evidencia y necesidad del paciente, jamás en incentivos económicos ni presión comercial.',
          feedback: 'Ante un dilema ético, pregúntate: ¿qué haría el máximo bien al paciente respetando su dignidad, su privacidad y la ley?',
          sources: [
            ['BCN Ley Chile · Ley N° 20.584 (Derechos y Deberes del Paciente)', 'https://www.leychile.cl/Navegar?idNorma=1039348'],
            ['BCN Ley Chile · DFL N° 725 (Código Sanitario, Art. 100)', 'https://www.bcn.cl/leychile/navegar?i=5850'],
            ['Colegio de Químicos Farmacéuticos y Bioquímicos de Chile A.G.', 'https://www.quimicofarmaceuticos.cl'],
          ],
        },
      },
      {
        title: 'Comunicación terapéutica, farmacovigilancia (SVI) y cultura de seguridad',
        lesson: {
          goal: 'Aplicar estrategias de comunicación clara y técnica teach-back para fortalecer la alfabetización en salud, reconocer y notificar sospechas de reacciones adversas y fallas de calidad mediante el SVI del ISP, y explicar el enfoque sistémico de seguridad del medicamento.',
          opening:
            'Incluso el medicamento mejor formulado y prescrito puede fallar o causar daño si el paciente no comprende cómo utilizarlo, si una alerta temprana de seguridad no se notifica o si el equipo oculta errores por miedo punitivo.',
          sections: [
            [
              'Comunicación terapéutica, empatía y alfabetización en salud',
              'La alfabetización en salud es el grado en que una persona puede obtener, comprender y aplicar información básica para tomar decisiones sanitarias acertadas. Usar jerga técnica innecesaria («posología», «cronotropismo», «dispepsia») genera confusión y baja adherencia.',
              'La comunicación efectiva en farmacia combina escucha activa, lenguaje sencillo sin infantilizar, apoyo visual cuando es útil (por ejemplo, pictogramas horarios o jeringas marcadas) y la técnica de verificación de comprensión (teach-back): pedir con respeto al usuario que explique con sus propias palabras cómo tomará el medicamento («para asegurarme de que me expliqué bien, ¿me podría contar en qué momentos del día lo va a tomar?»).',
            ],
            [
              'Farmacovigilancia y Sistema de Vigilancia Integrada (SVI) del ISP',
              'La farmacovigilancia es la ciencia y las actividades relativas a la detección, evaluación, comprensión y prevención de los efectos adversos o cualquier otro problema relacionado con medicamentos. En Chile, profesionales de la salud, titulares de registro y también pacientes pueden reportar sospechas de reacciones adversas a medicamentos (RAM), eventos supuestamente atribuibles a vacunación o inmunización (ESAVI) y defectos de calidad a través del Sistema de Vigilancia Integrada (SVI: svi.ispch.gob.cl).',
              'Para notificar una sospecha NO se exige demostrar causalidad absoluta: basta una sospecha razonable. Los cuatro datos mínimos de un reporte válido son: (1) paciente identificable (iniciales/edad/sexo, resguardando privacidad); (2) medicamento sospechoso (nombre, dosis, lote si se dispone); (3) descripción de la reacción o evento; y (4) notificador contactable.',
            ],
            [
              'Seguridad del medicamento: Medication Without Harm y cultura justa',
              'El tercer desafío global de la OMS, «Medication Without Harm» (Medicación sin Daño), busca reducir los daños graves y evitables relacionados con medicamentos poniendo énfasis en tres áreas de alto riesgo: situaciones de alto riesgo (medicamentos de estrecho margen terapéutico o similitud LASA —Look-Alike, Sound-Alike—), polimedicación y transiciones de cuidado (ingreso y alta hospitalaria).',
              'La cultura justa reemplaza el enfoque de culpar al individuo ante errores humanos involuntarios por el análisis sistémico (como el modelo del queso suizo de Reason): identificar fallas de etiquetado, sobrecarga laboral, almacenamiento confuso o falta de doble chequeo para diseñar barreras que protejan al próximo paciente. El reporte no punitivo de cuasi-errores permite aprender antes de que ocurra un daño.',
            ],
          ],
          table: {
            caption: 'Enfoque punitivo tradicional versus cultura justa de seguridad del medicamento',
            rows: [
              ['Dimensión', 'Enfoque punitivo tradicional', 'Cultura justa y enfoque sistémico (OMS)'],
              ['Causa supuesta del error', 'Descuido individual aislado', 'Interacción entre factores humanos y fallas del sistema'],
              ['Respuesta ante cuasi-errores', 'Ocultamiento por temor a sanción', 'Reporte abierto y análisis de barreras preventivas'],
              ['Medidas correctivas', 'Reprimenda o cambio de turno', 'Separación LASA, alertas, doble chequeo y rediseño de flujo'],
              ['Resultado en seguridad', 'El error se repite en otro operador', 'Mejora continua institucional y reducción del daño'],
            ],
          },
          examples: [
            [
              'Cálculo básico de adherencia estimada (proporción de días cubiertos, PDC)',
              [
                'Escenario ficticio: una persona en tratamiento antihipertensivo diario retira una caja de 24 comprimidos que cubre 24 días dentro de un mes de 30 días, quedando 6 días sin medicación.',
                'Cálculo referencial: PDC = (24 días cubiertos / 30 días observados) × 100 = 80,0 %.',
                'Interpretación: aunque alcanza el umbral orientativo clásico de 80 %, un desfase recurrente de 6 días cada mes sugiere indagar barreras (olvido, costo, efectos adversos o dificultad de retiro) mediante entrevista empática.',
              ],
            ],
            [
              'Indicador cuantitativo de seguridad: tasa de errores interceptados por 1000 recetas',
              [
                'Un servicio farmacéutico ficticio procesa 1200 prescripciones en una semana y detecta 6 cuasi-errores de selección LASA interceptados antes de llegar al paciente.',
                'Cálculo de tasa: (6 / 1200) × 1000 = 5,0 eventos interceptados por cada 1000 recetas.',
                'Utilidad operativa: este indicador no busca castigar al personal, sino justificar medidas sistémicas (separación física en estantería, etiquetas diferenciadas de «alto riesgo» y lectura por código de barras).',
              ],
            ],
          ],
          applicationCase: {
            title: 'Confusión entre dos medicamentos LASA durante un turno de alta demanda',
            context:
              'Dos cajas de distinta potencia y principio activo poseen envases casi idénticos (apariencia similar, LASA) y están almacenadas lado a lado en la estantería de una farmacia hospitalaria. Un profesional detecta la confusión justo antes de entregar la bandeja.',
            analysis:
              'Es un cuasi-error clásico originado por diseño de envase semejante, almacenamiento adyacente y alta presión asistencial. Si no se modifica el sistema, el mismo error volverá a ocurrir.',
            decision:
              'Separar físicamente ambos productos en ubicaciones distintas, colocar advertencia visual «LASA / verificar potencia», reportar el cuasi-error en el sistema interno de seguridad e implementar doble verificación independiente.',
          },
          commonErrors: [
            [
              'Esperar a tener certeza absoluta de causalidad para notificar una RAM al ISP',
              'La farmacovigilancia exige reportar SOSPECHAS razonables; la evaluación formal de causalidad la realiza el equipo técnico de farmacovigilancia.',
            ],
            [
              'Preguntar «¿entendió todo?» esperando un sí real del paciente',
              'Por cortesía o vergüenza la mayoría responde que sí. La técnica teach-back solicita amablemente que la persona repita con sus palabras los puntos clave.',
            ],
            [
              'Creer que «cultura justa» significa impunidad frente a cualquier conducta',
              'Cultura justa diferencia el error humano involuntario (que se apoya y rediseña el sistema) de la conducta temeraria o negligencia deliberada (que sí conlleva responsabilidad profesional).',
            ],
          ],
          practice: [
            [
              '¿Cuáles son los cuatro datos mínimos que permiten que una notificación de sospecha de RAM sea válida para farmacovigilancia?',
              '(1) Paciente identificable (iniciales/edad/sexo sin exponer innecesariamente su identidad); (2) medicamento sospechoso; (3) descripción de la reacción adversa o evento; y (4) datos del notificador.',
            ],
            [
              'En una unidad que dispensa 1500 recetas en un mes y detecta 3 cuasi-errores antes de la entrega, calcule la tasa por cada 1000 recetas.',
              'Tasa = (3 / 1500) × 1000 = 2,0 cuasi-errores interceptados por cada 1000 recetas.',
            ],
            [
              'Redacte una pregunta respetuosa utilizando técnica teach-back para verificar que un cuidador comprendió cómo administrar una suspensión oral pediátrica.',
              '«Para asegurarme de que le di bien las indicaciones, ¿me podría mostrar hasta qué marca de la jeringa cargará y cada cuántas horas la dará durante el día?»',
            ],
          ],
          unitSummary:
            'Una comunicación clara verificada con teach-back, la notificación oportuna de sospechas de RAM en el SVI del ISP y una cultura justa enfocada en riesgos sistémicos (LASA, polimedicación y transiciones) son pilares para lograr medicación sin daño.',
          takeaway: 'Cambia «¿entendió todo?» por teach-back y reporta las sospechas de RAM: la seguridad mejora diseñando mejores sistemas, no ocultando errores.',
          feedback: 'Familiarízate con el portal oficial SVI del ISP (svi.ispch.gob.cl) para saber qué datos registrar ante una sospecha real.',
          sources: [
            ['ISP Chile · Sistema de Vigilancia Integrada (SVI)', 'https://svi.ispch.gob.cl'],
            ['OMS · Medication Without Harm', 'https://www.who.int/initiatives/medication-without-harm'],
            ['OPS / OMS Chile', 'https://www.paho.org/es/chile'],
          ],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf104-u3-q1',
        domain: 'Conocimiento',
        question: '¿Qué prohíbe específicamente el artículo 100 del Código Sanitario en el contexto de promoción y dispensación de productos farmacéuticos en Chile?',
        options: [
          'La publicación de listas de precios al público',
          'Los incentivos económicos destinados a privilegiar la prescripción o dispensación de determinados productos',
          'La existencia de farmacias independientes',
          'La orientación educativa sobre adherencia terapéutica',
        ],
        correct: 1,
        explanation: 'El Art. 100 prohíbe incentivos económicos orientados a empujar o privilegiar marcas o productos determinados, resguardando la independencia clínica.',
      },
      {
        id: 'qf104-u3-q2',
        domain: 'Caso aplicado',
        question: 'Un cónyuge exige conocer qué medicamentos retira regularmente una paciente adulta competente sin autorización de ella. ¿Cuál es la decisión correcta conforme a la Ley N° 20.584?',
        options: [
          'Entregarle el historial completo por tratarse de un familiar directo',
          'Resguardar la confidencialidad y no divulgar datos sin consentimiento del paciente o mandato legal',
          'Imprimir las recetas y dejarlas con el portero',
          'Publicar la consulta en redes sociales profesionales',
        ],
        correct: 1,
        explanation: 'La Ley N° 20.584 protege la privacidad de los datos sanitarios de toda persona adulta competente; no deben divulgarse a terceros sin autorización.',
      },
      {
        id: 'qf104-u3-q3',
        domain: 'Interpretación',
        question: '¿Cuál de las siguientes preguntas aplica correctamente la técnica de comunicación teach-back?',
        options: [
          '«¿Le quedó todo perfectamente claro?»',
          '«¿Tiene alguna pregunta técnica?»',
          '«Para asegurarme de haberle explicado bien, ¿me puede contar con sus palabras cómo y cuándo tomará este medicamento?»',
          '«Lea el folleto completo en su casa»',
        ],
        correct: 2,
        explanation: 'La técnica teach-back pide amablemente al paciente parafrasear las indicaciones clave, permitiendo detectar malentendidos reales al instante.',
      },
      {
        id: 'qf104-u3-q4',
        domain: 'Conocimiento',
        question: 'Respecto a la notificación de sospechas de RAM en el Sistema de Vigilancia Integrada (SVI) del ISP, ¿cuál afirmación es correcta?',
        options: [
          'Solo se notifica si existe certeza absoluta del 100 % de causalidad',
          'Basta una sospecha razonable con los datos mínimos: paciente identificable, fármaco sospechoso, evento y notificador',
          'Solo pueden reportar los laboratorios fabricantes extranjeros',
          'Está prohibido notificar fallas de calidad del envase',
        ],
        correct: 1,
        explanation: 'La farmacovigilancia se sustenta en sospechas razonables notificadas por profesionales, titulares o pacientes a través de svi.ispch.gob.cl.',
      },
      {
        id: 'qf104-u3-q5',
        domain: 'Cálculo',
        question: 'En una farmacia hospitalaria se procesan 1200 recetas en una semana y se interceptan 6 cuasi-errores LASA antes de llegar al paciente. ¿Cuál es la tasa por cada 1000 recetas?',
        options: ['0,5 por 1000', '2,0 por 1000', '5,0 por 1000', '6,0 por 1000'],
        correct: 2,
        explanation: 'Tasa = (6 / 1200) × 1000 = 5,0 cuasi-errores interceptados por cada 1000 recetas.',
      },
    ],
  },

  // =========================================================================
  // UNIDAD 4 · SEMANAS 13–16
  // =========================================================================
  {
    unitNumber: 4,
    weeks: 'Semanas 13–16',
    title: 'Áreas de ejercicio profesional, investigación, industria, salud pública e integración',
    summary:
      'Explora el abanico completo de campos laborales del químico farmacéutico —industria, asuntos regulatorios, I+D, biotecnología, salud pública, farmacia clínica/asistencial y academia— e integra los aprendizajes del Semestre I con la ruta formativa completa de 11 semestres.',
    chapters: [
      {
        title: 'Industria farmacéutica, aseguramiento de la calidad, asuntos regulatorios e I+D',
        lesson: {
          goal: 'Diferenciar las áreas técnicas de la industria farmacéutica (producción, control y aseguramiento de calidad, asuntos regulatorios, validación, farmacovigilancia industrial e investigación/desarrollo) y describir el recorrido científico desde el descubrimiento molecular hasta la autorización comercial.',
          opening:
            'Detrás de cada comprimido, vacuna o anticuerpo monoclonal que llega a una farmacia existe una cadena industrial y científica altamente regulada donde los químicos farmacéuticos diseñan formulaciones, validan métodos analíticos, aseguran buenas prácticas de manufactura y gestionan expedientes ante agencias sanitarias.',
          sections: [
            [
              'Control de calidad (QC) versus aseguramiento de la calidad (QA)',
              'En la industria farmacéutica es indispensable diferenciar dos funciones complementarias. El Control de Calidad (QC, Quality Control) ejecuta ensayos físicos, químicos y microbiológicos sobre materias primas, material de envase, productos intermedios y lotes terminados (por ejemplo, valoraciones HPLC, disolución, uniformidad de contenido, esterilidad) para verificar que cumplan especificaciones.',
              'El Aseguramiento de la Calidad (QA, Quality Assurance) gestiona el sistema completo de calidad bajo Buenas Prácticas de Manufactura (BPM/GMP): documentación controlada, validación de procesos y limpieza, auditorías internas y a proveedores, gestión de desviaciones/CAPA (acciones correctivas y preventivas) y liberación final de lotes. La calidad no se «analiza al final»: se construye dentro del proceso.',
            ],
            [
              'Investigación, desarrollo galénico (I+D) y biotecnología',
              'En I+D farmacéutico los profesionales trabajan en diseño racional de moléculas, preformulación (solubilidad, estabilidad, polimorfismo), desarrollo de formas farmacéuticas (liberación modificada, nanopartículas, liofilizados) y estudios de estabilidad acelerada y a largo plazo. La biotecnología farmacéutica amplía este horizonte a medicamentos biológicos y biosimilares (insulinas recombinantes, vacunas, anticuerpos monoclonales), donde el control de procesos vivos y la cadena de frío exigen máxima especialización.',
            ],
            [
              'Asuntos regulatorios y farmacovigilancia en la industria',
              'El químico farmacéutico de asuntos regulatorios actúa como puente técnico entre el laboratorio y la autoridad sanitaria (ISP/ANAMED en Chile; agencias de referencia como FDA o EMA a nivel internacional): prepara dossiers técnicos de registro sanitario (formato CTD: calidad, seguridad y eficacia), tramita variaciones de fórmula o envase, coordina estudios de bioequivalencia y vigila el cumplimiento de rotulados y publicidad.',
              'Por su parte, la farmacovigilancia industrial (persona cualificada / unidad de FV) recopila reportes de seguridad, elabora informes periódicos de actualización de seguridad (PSUR/PBRER) y ejecuta planes de minimización de riesgos.',
            ],
            [
              'Fases generales del desarrollo de un nuevo medicamento',
              'El ciclo de desarrollo comprende descubrimiento e investigación preclínica (modelos in vitro e in vivo), seguido por las fases clínicas en humanos: Fase I (seguridad, tolerabilidad y farmacocinética en grupos pequeños, frecuentemente voluntarios sanos); Fase II (prueba de concepto, eficacia preliminar y búsqueda de dosis en pacientes); Fase III (ensayos controlados a gran escala que confirman eficacia y seguridad frente a placebo o estándar de cuidado); registro sanitario; y Fase IV (farmacovigilancia y efectividad en vida real tras la comercialización).',
            ],
          ],
          table: {
            caption: 'Comparación de áreas técnicas clave en la industria farmacéutica',
            rows: [
              ['Área industrial', 'Enfoque operativo', 'Entregable típico del QF'],
              ['Control de Calidad (QC)', 'Ensayos analíticos y microbiológicos por lote', 'Certificado analítico (CoA) de materia prima o lote'],
              ['Aseguramiento de Calidad (QA)', 'Sistema BPM/GMP, auditorías y CAPA', 'Aprobación de procedimientos y liberación de lote'],
              ['I+D / Formulación', 'Diseño galénico y estabilidad', 'Prototipo optimizado y protocolo de estabilidad'],
              ['Asuntos Regulatorios', 'Normativa sanitaria y comunicación con agencias', 'Expediente CTD de registro o variación ante ISP'],
            ],
          },
          examples: [
            [
              'Razonamiento técnico QA/QC ante una desviación de disolución de un lote',
              [
                'Hallazgo: en el laboratorio de Control de Calidad (QC), una muestra de comprimidos no alcanza el porcentaje de disolución especificado a los 30 minutos.',
                'Paso 1 (Contención QA): Aseguramiento de la Calidad bloquea el lote en cuarentena impidiendo su distribución hasta esclarecer la causa raíz.',
                'Paso 2 (Investigación estructurada): primero se descarta un error analítico de laboratorio (OOS fase I: calibración del equipo, medio de disolución, cálculos); si no hay error de laboratorio, se investiga el proceso productivo (OOS fase II: dureza excesiva, humedad de granulación, tamaño de partícula).',
                'Paso 3 (Decisión): documentar evidencia, definir acciones CAPA y decidir rechazo o reproceso solo cuando las BPM y el registro lo autoricen; jamás repetir análisis hasta que «salga bien» sin justificación (testing into compliance).',
              ],
            ],
            [
              'Ubicación de objetivos en las fases clínicas I a IV',
              [
                'Evaluar farmacocinética y dosis máxima tolerada inicial → Fase I.',
                'Determinar eficacia preliminar y rango óptimo de dosis en pacientes → Fase II.',
                'Confirmar balance beneficio-riesgo frente al estándar en muestras amplias → Fase III.',
                'Detectar reacciones adversas raras y efectividad en población real diversa → Fase IV.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Propuesta inadecuada de «repetir ensayos hasta aprobar» un lote fuera de especificación',
            context:
              'Un área comercial presiona para despachar con urgencia un lote cuyo ensayo de potencia arrojó 88 % (rango permitido 95–105 %), sugiriendo repetir el análisis cinco veces y elegir el promedio más cercano a 95 %.',
            analysis:
              'Repetir ensayos sin investigar una causa raíz analítica comprobable («testing into compliance») viola gravemente las BPM, la ética profesional y el D.S. N° 3/2010, exponiendo a pacientes reales a fallas terapéuticas (subdosificación).',
            decision:
              'Mantener el lote en cuarentena, ejecutar formalmente la investigación de resultado fuera de especificación (OOS) liderada por QA/QC y rechazar el lote si se confirma el incumplimiento real de calidad.',
          },
          commonErrors: [
            [
              'Usar Control de Calidad (QC) y Aseguramiento de la Calidad (QA) como sinónimos exactos',
              'QC realiza las pruebas de laboratorio sobre muestras; QA gobierna todo el sistema preventivo de calidad, documentación, validaciones y liberación.',
            ],
            [
              'Pensar que el estudio de bioequivalencia reemplaza el registro sanitario completo',
              'La bioequivalencia demuestra intercambiabilidad farmacocinética respecto a un referente ya aprobado; no sustituye los controles de calidad, BPM ni estabilidad exigidos por el ISP.',
            ],
            [
              'Ignorar que las fases clínicas no garantizan seguridad absoluta perpetua',
              'Incluso medicamentos aprobados tras Fase III pueden recibir nuevas advertencias o retiros si la vigilancia Fase IV revela riesgos raros o a largo plazo.',
            ],
          ],
          practice: [
            [
              'Explique en dos líneas la diferencia práctica entre QC y QA ante la fabricación de un lote de comprimidos.',
              'QC analiza muestras en laboratorio (ej. valoración y disolución) para verificar especificaciones; QA gestiona el sistema preventivo BPM, revisa desviaciones/CAPA y aprueba o rechaza la liberación del lote.',
            ],
            [
              '¿En qué fase de desarrollo clínico se confirma la eficacia y seguridad a gran escala comparando con placebo o tratamiento estándar antes del registro?',
              'En la Fase III de los ensayos clínicos.',
            ],
            [
              '¿Por qué la práctica de repetir análisis fuera de especificación hasta obtener un valor aprobatorio es inaceptable bajo BPM?',
              'Porque oculta defectos reales de fabricación o formulación, falsifica la confiabilidad estadística del control y expone a los pacientes a medicamentos subpotentes, ineficaces o inseguros.',
            ],
          ],
          unitSummary:
            'La industria farmacéutica ofrece campos de alta especialización —QC, QA, I+D, biotecnología, asuntos regulatorios y farmacovigilancia industrial— gobernados por las BPM y la evidencia de las fases clínicas I a IV.',
          takeaway: 'La calidad farmacéutica no se logra «seleccionando el mejor análisis»: se diseña en el proceso y se protege con investigación honesta de cada desviación.',
          feedback: 'Observa qué área industrial conecta más con tus intereses: análisis químico (QC), gestión sistémica (QA), diseño (I+D) o normativa (Regulatorios).',
          sources: [
            ['ISP Chile · Agencia Nacional de Medicamentos (ANAMED)', 'https://www.ispch.gob.cl/anamed/'],
            ['BCN Ley Chile · D.S. N° 3/2010 (Control de Productos Farmacéuticos)', 'https://www.leychile.cl/Navegar?idNorma=1026651'],
            ['FIP · International Pharmaceutical Federation', 'https://www.fip.org'],
          ],
        },
      },
      {
        title: 'Salud pública, farmacia asistencial/clínica e integración del itinerario formativo',
        lesson: {
          goal: 'Valorar la contribución del químico farmacéutico en salud pública, farmacia asistencial/hospitalaria, toxicología e investigación académica, y proyectar cómo las asignaturas del Semestre I se integran en la ruta universitaria de 11 semestres.',
          opening:
            'Más allá de las paredes de la farmacia o del laboratorio industrial, la salud pública y la farmacia clínica colocan al químico farmacéutico frente a grandes desafíos colectivos: resistencia antimicrobiana, envejecimiento poblacional, polimedicación, equidad en el acceso y emergencias sanitarias.',
          sections: [
            [
              'Farmacia asistencial, clínica y programas de salud pública',
              'En atención primaria (APS) y hospitales, el químico farmacéutico participa en comités de farmacia y terapéutica (selección de arsenales farmacológicos basados en evidencia y costo-efectividad), gestión de cadena de suministro, dispensación por dosis unitaria, preparación de mezclas intravenosas y citostáticos, programas de optimización de antimicrobianos (PROA) y atención farmacéutica clínica en unidades críticas, oncología, geriatría o salud mental.',
              'En salud pública nacional e internacional (MINSAL, ISP, OPS/OMS), el QF contribuye a políticas de medicamentos esenciales, acceso equitativo, vacunación, prevención de intoxicaciones (toxicología) y alfabetización sanitaria comunitaria.',
            ],
            [
              'Investigación académica, docencia y nuevos horizontes profesionales',
              'La carrera ofrece además campos en toxicología forense y ambiental, cosmética y dispositivos médicos, farmacia veterinaria, economía de la salud (evaluación de tecnologías sanitarias), informática biomédica/salud digital (receta electrónica, trazabilidad) y docencia e investigación universitaria. La formación continua resulta indispensable: el conocimiento farmacoterapéutico y la normativa evolucionan permanentemente.',
            ],
            [
              'Integración del Semestre I en la malla referencial de 11 semestres',
              'Al cierre del Semestre I, el estudiante dispone de cuatro cimientos conectados: la estructura molecular y equilibrio ácido-base (QF-101), el lenguaje matemático de funciones, matrices y derivada inicial (QF-102), la cultura de seguridad, metrología e incertidumbre experimental (QF-103) y la identidad ética, sanitaria y legal de la profesión (QF-104). Estos pilares alimentan el ciclo preclínico (química orgánica, analítica, fisicoquímica, biología, farmacología), el ciclo profesional (tecnología farmacéutica, biofarmacia, farmacoquímica, farmacoterapia y salud pública) y la etapa de integración y titulación.',
            ],
          ],
          table: {
            caption: 'Panorama comparativo de campos de ejercicio del químico farmacéutico en Chile',
            rows: [
              ['Campo profesional', 'Entorno principal', 'Contribución sanitaria distintiva'],
              ['Farmacia comunitaria', 'Farmacias privadas o comunales', 'Dispensación informada, bioequivalencia, educación y FV'],
              ['Farmacia asistencial / clínica', 'CESFAM, clínicas y hospitales', 'PROA, validación clínica, dosis unitaria y conciliación'],
              ['Industria y regulatorios', 'Laboratorios, droguerías, consultoras', 'BPM, QC/QA, I+D, registros CTD y estudios clínicos'],
              ['Salud pública / Academia', 'MINSAL, ISP, CENABAST, universidades', 'Políticas de acceso, fiscalización, toxicología e investigación'],
            ],
          },
          examples: [
            [
              'Diseño de un mapa integrador del Semestre I frente a un problema real de salud pública',
              [
                'Problema: asegurar acceso, calidad y uso correcto de un antibiótico pediátrico en la red pública chilena.',
                'Aporte desde QF-101: comprender estabilidad química e ionización (pH/pKa) del principio activo en suspensión.',
                'Aporte desde QF-102: modelar decaimiento exponencial y vida media para sustentar intervalos posológicos.',
                'Aporte desde QF-103: verificar cuantitativamente concentración e incertidumbre analítica en control de calidad.',
                'Aporte desde QF-104: articular compras CENABAST, registro ISP, educación contra automedicación y vigilancia SVI.',
              ],
            ],
            [
              'Evaluación crítica del rol del QF en un programa de optimización de antimicrobianos (PROA)',
              [
                'Meta sanitaria: frenar la resistencia bacteriana manteniendo eficacia terapéutica.',
                'Intervenciones farmacéuticas clave: revisar indicación y duración total, evaluar ajuste por función renal/peso, fomentar paso oportuno de vía intravenosa a oral (switch IV→VO) y educar sobre adherencia al curso completo.',
                'Impacto: menos eventos adversos, menor estadía hospitalaria, ahorro de recursos públicos y preservación de antibióticos efectivos para futuras generaciones.',
              ],
            ],
          ],
          applicationCase: {
            title: 'Polimedicación en adulto mayor con transición desde hospital hacia atención primaria',
            context:
              'Un paciente de 74 años recibe alta hospitalaria con 8 medicamentos (entre ellos 2 nuevos) y acude a su CESFAM con confusión respecto a cuáles debe mantener y cuáles fueron suspendidos.',
            analysis:
              'Las transiciones de cuidado son uno de los tres focos prioritarios del desafío global «Medication Without Harm» de la OMS. Sin conciliación terapéutica, existe alto riesgo de duplicidad, omisión o interacción farmacológica grave.',
            decision:
              'Realizar conciliación de medicación contrastando la epicrisis de alta con el historial de APS, coordinar con el médico cualquier discrepancia, entregar un plan horario visual simple validado con teach-back y programar seguimiento farmacéutico.',
          },
          commonErrors: [
            [
              'Pensar que el futuro profesional está limitado a una sola salida laboral',
              'Química y Farmacia es una de las profesiones científicas con mayor versatilidad: abarca salud comunitaria, hospitalaria, industrial, regulatoria, ambiental, forense, pública y académica.',
            ],
            [
              'Creer que al titularse concluye la necesidad de estudiar',
              'Nuevas terapias biológicas, guías clínicas y cambios normativos exigen educación continua y actualización basada en evidencia durante toda la vida laboral.',
            ],
            [
              'Desconectar el uso de un medicamento de sus determinantes sociales y económicos',
              'La eficacia teórica de un ensayo clínico no se materializa si el paciente no puede costear, comprender o retirar oportunamente su terapia.',
            ],
          ],
          practice: [
            [
              'Explique brevemente dos funciones de un químico farmacéutico dentro de un Programa de Optimización de Antimicrobianos (PROA).',
              'Validar la pertinencia, dosis y duración del antimicrobiano según evidencia y función orgánica, y promover el ajuste o desescalada oportuna (incluyendo transición IV→VO) reduciendo toxicidad y resistencia.',
            ],
            [
              '¿Qué es la conciliación de la medicación y por qué es crítica en el alta hospitalaria?',
              'Es la comparación formal de la lista completa de medicamentos que el paciente usaba antes con la prescrita al alta para detectar y resolver discrepancias, duplicidades u omisiones peligrosas en transiciones de cuidado.',
            ],
            [
              'Indique una relación concreta entre cada una de las 4 asignaturas del Semestre I (QF-101, QF-102, QF-103, QF-104) y la farmacia clínica o industrial.',
              'QF-101 explica ionización y estabilidad molecular; QF-102 modela cinética y funciones de dosis; QF-103 asegura metrología, seguridad e incertidumbre analítica; QF-104 integra ética, normativa chilena, comunicación y salud pública.',
            ],
          ],
          unitSummary:
            'El químico farmacéutico ejerce un rol versátil y estratégico tanto en salud pública y farmacia clínica como en industria, regulación e investigación; las cuatro asignaturas del Semestre I constituyen los cimientos integrados de los 11 semestres.',
          takeaway: 'Cuidar la salud con medicamentos combina ciencia rigurosa, sensibilidad social, trabajo en equipo y formación continua.',
          feedback: 'Proyecta tu propio mapa de intereses hacia los próximos semestres sin perder de vista la base común ética y científica.',
          sources: [
            ['OPS / OMS Chile', 'https://www.paho.org/es/chile'],
            ['OMS · Medication Without Harm', 'https://www.who.int/initiatives/medication-without-harm'],
            ['Colegio de Químicos Farmacéuticos y Bioquímicos de Chile A.G.', 'https://www.quimicofarmaceuticos.cl'],
            ['U. de Chile · Química y Farmacia', 'https://quimica.uchile.cl/carreras/4977/quimica-y-farmacia'],
          ],
        },
      },
    ],
    evaluation: [
      {
        id: 'qf104-u4-q1',
        domain: 'Conocimiento',
        question: 'En la industria farmacéutica, ¿qué distingue principalmente a Aseguramiento de la Calidad (QA) de Control de Calidad (QC)?',
        options: [
          'QA fabrica los comprimidos y QC realiza las ventas comerciales',
          'QC ejecuta análisis de laboratorio sobre muestras; QA gestiona el sistema preventivo BPM, auditorías, desviaciones y liberación de lotes',
          'Son exactamente el mismo departamento con dos nombres distintos',
          'QA solo aplica a farmacias comunitarias',
        ],
        correct: 1,
        explanation: 'QC verifica especificaciones mediante ensayos analíticos y microbiológicos; QA lidera todo el sistema de calidad BPM/GMP.',
      },
      {
        id: 'qf104-u4-q2',
        domain: 'Conocimiento',
        question: '¿En qué fase de la investigación clínica se busca principalmente confirmar eficacia y seguridad en muestras amplias de pacientes antes del registro sanitario?',
        options: ['Fase I', 'Fase II', 'Fase III', 'Fase IV'],
        correct: 2,
        explanation: 'La Fase III evalúa eficacia y seguridad confirmatorias frente a placebo o estándar en cohortes amplias para respaldar la solicitud de registro.',
      },
      {
        id: 'qf104-u4-q3',
        domain: 'Caso aplicado',
        question: 'Un ensayo de potencia resulta 88 % (rango 95–105 %). ¿Por qué es inaceptable repetir análisis hasta obtener 95 % sin investigar la causa?',
        options: [
          'Porque es más caro que distribuir el lote',
          'Porque constituye «testing into compliance», viola las BPM y expone al paciente a subdosificación y falla terapéutica',
          'Porque las normas prohíben cualquier segundo análisis incluso con error de laboratorio comprobado',
          'Porque solo el área de marketing puede rechazar lotes',
        ],
        correct: 1,
        explanation: 'Toda desviación OOS exige investigación formal de causa raíz antes de cualquier reensayo; repetir pruebas para aprobar artificialmente vulnera las BPM y la ética.',
      },
      {
        id: 'qf104-u4-q4',
        domain: 'Interpretación',
        question: '¿Cuál es el propósito principal de la conciliación de la medicación al alta hospitalaria?',
        options: [
          'Aumentar el número de fármacos indicados por receta',
          'Comparar terapias previas y actuales para detectar y resolver discrepancias, omisiones o duplicidades peligrosas',
          'Evitar que el paciente consulte en su CESFAM',
          'Sustituir los estudios de bioequivalencia',
        ],
        correct: 1,
        explanation: 'Las transiciones de cuidado son focos críticos de error (OMS); la conciliación previene daños por discrepancias terapéuticas.',
      },
      {
        id: 'qf104-u4-q5',
        domain: 'Interpretación',
        question: 'En un programa PROA (optimización de antimicrobianos), ¿qué acción farmacéutica contribuye directamente a frenar la resistencia bacteriana?',
        options: [
          'Fomentar la venta libre de antibióticos sin receta',
          'Revisar indicación, dosis, duración y transición oportuna de vía IV a oral según evolución clínica',
          'Prolongar todos los esquemas antibióticos por defecto a 30 días',
          'Sustituir el seguimiento clínico por publicidad comercial',
        ],
        correct: 1,
        explanation: 'Ajustar indicación, espectro, dosis y duración basada en evidencia optimiza eficacia clínica y reduce presión selectiva de resistencia.',
      },
    ],
  },
];

// =========================================================================
// EVALUACIÓN FINAL SEMESTRAL · QF-104 (12 preguntas integradoras)
// =========================================================================
export const QF104_FINAL_EXAM: EvalQuestion[] = [
  {
    id: 'qf104-final-q1',
    domain: 'Conocimiento',
    question: '¿Cuál es el principio central de las directrices conjuntas FIP/OMS de Buenas Prácticas de Farmacia (GPP)?',
    options: [
      'Maximizar únicamente el volumen de dispensación comercial',
      'Orientar el ejercicio profesional hacia el bienestar, la seguridad y los resultados en salud del paciente y la comunidad',
      'Reemplazar la regulación sanitaria nacional de cada país',
      'Limitar la farmacia exclusivamente al área industrial',
    ],
    correct: 1,
    explanation: 'Las GPP establecen estándares para que el servicio farmacéutico promueva uso racional, calidad del medicamento y resultados clínicos en las personas.',
  },
  {
    id: 'qf104-final-q2',
    domain: 'Interpretación',
    question: '¿Por qué la historia regulatoria moderna exige estudios de seguridad reproductiva y farmacovigilancia poscomercialización?',
    options: [
      'Como consecuencia directa de crisis graves evitables como la talidomida (1957–1961)',
      'Solo para aumentar el tamaño de los folletos informativos',
      'Porque antes de 1960 no existían medicamentos de síntesis química',
      'Para eliminar la necesidad de ensayos clínicos previos al registro',
    ],
    correct: 0,
    explanation: 'La tragedia de la talidomida consolidó requisitos estrictos preclínicos/clínicos y vigilancia continua de RAM tras la autorización.',
  },
  {
    id: 'qf104-final-q3',
    domain: 'Conocimiento',
    question: 'En Chile, ¿qué organismo público tiene competencia exclusiva sobre el registro sanitario y la certificación de bioequivalencia de medicamentos?',
    options: ['SEREMI de Salud', 'Superintendencia de Salud', 'ISP / ANAMED', 'CENABAST'],
    correct: 2,
    explanation: 'El Instituto de Salud Pública (ISP), mediante ANAMED, evalúa y otorga registros sanitarios, BPM y bioequivalencia a nivel nacional.',
  },
  {
    id: 'qf104-final-q4',
    domain: 'Conocimiento',
    question: '¿Qué decreto del Ministerio de Salud regula en Chile el funcionamiento de farmacias, droguerías, almacenes farmacéuticos y botiquines?',
    options: ['D.S. N° 3/1984', 'D.S. N° 466/1984', 'D.S. N° 57/2019', 'Ley N° 20.584'],
    correct: 1,
    explanation: 'El D.S. N° 466/1984 aprueba el Reglamento de Farmacias, Droguerías, Almacenes Farmacéuticos, Botiquines y Depósitos Autorizados.',
  },
  {
    id: 'qf104-final-q5',
    domain: 'Caso aplicado',
    question: 'Una droguería recibe la solicitud de un particular que quiere comprar una caja individual de antihipertensivo. ¿Cuál es la conducta legal correcta?',
    options: [
      'Vender la caja emitiendo boleta simple',
      'Negar la venta minorista y orientar al usuario hacia una farmacia autorizada, pues la droguería distribuye solo al por mayor',
      'Entregarla como muestra médica gratuita',
      'Venderla únicamente si el cliente presenta cédula de identidad',
    ],
    correct: 1,
    explanation: 'Según el D.S. N° 466, las droguerías solo distribuyen al por mayor hacia establecimientos autorizados, sin venta directa al público general.',
  },
  {
    id: 'qf104-final-q6',
    domain: 'Cálculo',
    question: 'Si una receta prescribe un fármaco innovador de $42.000 CLP y existe un bioequivalente certificado de $6.300 CLP, el ahorro porcentual es:',
    options: ['15,0 %', '63,0 %', '80,0 %', '85,0 %'],
    correct: 3,
    explanation: '($42.000 − $6.300) / $42.000 × 100 = $35.700 / $42.000 × 100 = 85,0 % de ahorro directo.',
  },
  {
    id: 'qf104-final-q7',
    domain: 'Conocimiento',
    question: 'Según el artículo 100 del Código Sanitario, ¿qué práctica está expresamente prohibida para resguardar la independencia profesional?',
    options: [
      'La existencia de medicamentos bioequivalentes',
      'Los incentivos económicos dirigidos a privilegiar la prescripción o dispensación de productos determinados',
      'La dispensación con orientación educativa',
      'La supervisión del Director Técnico en farmacias',
    ],
    correct: 1,
    explanation: 'La norma prohíbe incentivos económicos asociados a empujar o privilegiar marcas o productos específicos en ese contexto sanitario.',
  },
  {
    id: 'qf104-final-q8',
    domain: 'Caso aplicado',
    question: 'En una farmacia comunitaria se detecta una sospecha de reacción adversa no descrita asociada a un medicamento nuevo. ¿Qué canal oficial corresponde utilizar en Chile?',
    options: [
      'Publicarla en un foro abierto sin avisar a la autoridad',
      'Notificarla en el Sistema de Vigilancia Integrada (SVI) del ISP (svi.ispch.gob.cl)',
      'Esperar diez años a confirmar causalidad absoluta antes de avisar',
      'Comunicarla únicamente al vendedor comercial',
    ],
    correct: 1,
    explanation: 'El SVI del ISP es el canal oficial para notificar sospechas de RAM, ESAVI y defectos de calidad en Chile.',
  },
  {
    id: 'qf104-final-q9',
    domain: 'Interpretación',
    question: 'Según la cultura justa y el desafío OMS «Medication Without Harm», ¿qué debe hacerse tras detectar un cuasi-error con envases LASA?',
    options: [
      'Ocultarlo para no afectar los indicadores del turno',
      'Sancionar inmediatamente a quien detectó el error',
      'Reportar el evento y rediseñar el sistema (separación física, etiquetado diferenciado y doble chequeo)',
      'Seguir almacenando los envases lado a lado sin cambios',
    ],
    correct: 2,
    explanation: 'Los cuasi-errores revelan debilidades sistémicas que permiten actuar preventivamente antes de dañar a un paciente.',
  },
  {
    id: 'qf104-final-q10',
    domain: 'Cálculo',
    question: 'Un paciente crónico retira comprimidos que cubren 24 de los 30 días de un mes. Su proporción de días cubiertos (PDC) referencial es:',
    options: ['60,0 %', '72,0 %', '80,0 %', '90,0 %'],
    correct: 2,
    explanation: 'PDC = (24 / 30) × 100 = 80,0 %. Conviene indagar de forma empática la causa del desfase de 6 días.',
  },
  {
    id: 'qf104-final-q11',
    domain: 'Conocimiento',
    question: 'En la industria farmacéutica, la elaboración de expedientes técnicos de registro (CTD) y la interlocución normativa con el ISP corresponden principalmente a:',
    options: ['Control de Calidad (QC)', 'Asuntos Regulatorios', 'Mantenimiento eléctrico', 'Despacho minorista'],
    correct: 1,
    explanation: 'El químico farmacéutico de Asuntos Regulatorios gestiona dossiers CTD, variaciones de fórmula/envase y cumplimiento ante agencias sanitarias.',
  },
  {
    id: 'qf104-final-q12',
    domain: 'Interpretación',
    question: '¿Cómo se integran las cuatro asignaturas del Semestre I (QF-101, QF-102, QF-103 y QF-104) en el perfil del químico farmacéutico?',
    options: [
      'No tienen relación entre sí y se olvidan al pasar a Semestre II',
      'Articulan estructura química (QF-101), modelamiento matemático (QF-102), rigor/seguridad experimental (QF-103) y marco ético, legal y sanitario (QF-104)',
      'Solo preparan para la venta comercial de productos de consumo',
      'Reemplazan por completo el ciclo clínico y profesional',
    ],
    correct: 1,
    explanation: 'El primer semestre construye simultáneamente los pilares químicos, cuantitativos, experimentales y socio-sanitarios sobre los que se edifican los 11 semestres.',
  },
];

export const QF104_ALL_LESSONS: Lesson[] = QF104_UNITS.flatMap(u =>
  u.chapters.map(c => c.lesson),
);
