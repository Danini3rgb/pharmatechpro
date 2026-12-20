import { getCourseAssessment } from './assessment';

export interface EvalQuestion {
  id: string;
  domain: 'Conocimiento' | 'Interpretación' | 'Cálculo' | 'Caso aplicado';
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface SemesterExam {
  semester: number;
  title: string;
  description: string;
  questions: EvalQuestion[];
}

/**
 * Evaluaciones integradoras por semestre (escala chilena referencial 1.0 a 7.0, 60 % aprobación = 4.0).
 * Complementan y NO reemplazan getCourseAssessment(courseId) ni los registros históricos.
 */
export const SEMESTER_EXAMS: Record<number, SemesterExam> = {
  1: {
    semester: 1,
    title: 'Evaluación integradora · Semestre 1',
    description: 'Integra ciencias básicas, cálculos, anatomía, ética, comunicación, inglés técnico y farmacología básica.',
    questions: [
      {
        id: 's1-1',
        domain: 'Conocimiento',
        question: 'Si una solución acuosa ideal pasa de pH 6 a pH 4, ¿cómo cambia la concentración de iones hidrógeno [H+]?',
        options: ['Aumenta 2 veces', 'Aumenta 100 veces', 'Disminuye 100 veces', 'Permanece constante'],
        correct: 1,
        explanation: 'La escala de pH es logarítmica decimal negativa: cada unidad de descenso multiplica [H+] por 10; bajar dos unidades equivale a 10² = 100 veces más [H+].',
      },
      {
        id: 's1-2',
        domain: 'Cálculo',
        question: 'Un frasco oral declara 250 mg / 5 mL. ¿Qué volumen contiene una dosis exacta de 175 mg?',
        options: ['2,5 mL', '3,5 mL', '4,0 mL', '5,5 mL'],
        correct: 1,
        explanation: 'Concentración = 250 / 5 = 50 mg/mL. Volumen = 175 mg / 50 mg/mL = 3,5 mL.',
      },
      {
        id: 's1-3',
        domain: 'Conocimiento',
        question: 'En farmacocinética, ¿qué define el efecto de primer paso hepático?',
        options: ['Excreción directa por el glomérulo renal', 'Metabolización previa a alcanzar la circulación sistémica', 'Unión reversible a receptores musculares', 'Eliminación exclusivamente biliar tras vía IV'],
        correct: 1,
        explanation: 'Tras absorción intestinal, la sangre portal llega al hígado donde parte del fármaco puede metabolizarse antes de llegar a la circulación sistémica, reduciendo biodisponibilidad oral.',
      },
      {
        id: 's1-4',
        domain: 'Cálculo',
        question: 'Un modelo de primer orden parte con 120 mg y tiene vida media (t½) de 6 horas. ¿Cuánto queda tras 12 horas?',
        options: ['60 mg', '30 mg', '15 mg', '0 mg'],
        correct: 1,
        explanation: '12 horas equivalen a 2 vidas medias: 120 → 60 mg (6 h) → 30 mg (12 h).',
      },
      {
        id: 's1-5',
        domain: 'Interpretación',
        question: '¿Qué proceso renal mueve sustancias desde la sangre peritubular hacia el lumen tubular?',
        options: ['Reabsorción tubular', 'Filtración glomerular', 'Secreción tubular activa', 'Difusión alveolar'],
        correct: 2,
        explanation: 'La secreción tubular transporta compuestos desde los capilares peritubulares hacia la orina en formación.',
      },
      {
        id: 's1-6',
        domain: 'Caso aplicado',
        question: 'En una etiqueta en inglés se lee «Protect from moisture. Store below 25 °C». ¿Qué condición exige?',
        options: ['Refrigerar entre 2 °C y 8 °C', 'Proteger de la humedad y almacenar bajo 25 °C', 'Agitar antes de usar', 'Usar solo por vía tópica'],
        correct: 1,
        explanation: '«Moisture» significa humedad y «below 25 °C» indica no superar dicha temperatura ambiente controlada.',
      },
      {
        id: 's1-7',
        domain: 'Caso aplicado',
        question: 'Se detecta un error de digitación en una planilla de inventario. ¿Cuál es la conducta ética y trazable?',
        options: ['Borrar la fila sin dejar rastro', 'Mantener el registro original y documentar la corrección con motivo, fecha y responsable', 'Reemplazar el número por un promedio', 'Ocultar el archivo y crear uno nuevo'],
        correct: 1,
        explanation: 'La trazabilidad exige correcciones visibles, fechadas y atribuidas para preservar integridad documental.',
      },
      {
        id: 's1-8',
        domain: 'Interpretación',
        question: 'Una muestra de 20 registros muestra 15 completos. ¿Qué porcentaje de completitud representa?',
        options: ['60 %', '70 %', '75 %', '80 %'],
        correct: 2,
        explanation: '(15 / 20) × 100 = 75 %.',
      },
    ],
  },
  2: {
    semester: 2,
    title: 'Evaluación integradora · Semestre 2',
    description: 'Integra fisiopatología, dispensación, toxicología inicial, formulario nacional, legislación, IAAS, primeros auxilios y calidad.',
    questions: [
      {
        id: 's2-1',
        domain: 'Interpretación',
        question: '¿Por qué la combinación simultánea de AINE, IECA y diurético se vigila especialmente?',
        options: ['Porque anula el efecto analgésico', 'Porque puede reducir la presión de filtración y aumentar el riesgo de lesión renal aguda', 'Porque siempre causa hipoglucemia severa', 'Porque inactiva todos los antibióticos'],
        correct: 1,
        explanation: 'El AINE contrae la arteriola aferente, el IECA dilata la eferente y el diurético puede reducir volemia; juntos elevan el riesgo de lesión renal aguda.',
      },
      {
        id: 's2-2',
        domain: 'Conocimiento',
        question: 'En Chile, ¿qué incentivos prohíbe el artículo 100 del Código Sanitario en el contexto farmacéutico?',
        options: ['Incentivos académicos de capacitación', 'Incentivos económicos que induzcan a privilegiar determinados productos', 'Encuestas anónimas de satisfacción', 'Protocolos internos de bioseguridad'],
        correct: 1,
        explanation: 'El artículo 100 prohíbe los incentivos económicos que distorsionen el criterio sanitario en favor de marcas específicas.',
      },
      {
        id: 's2-3',
        domain: 'Caso aplicado',
        question: 'Un padre llama porque su hijo pudo haber ingerido parte de un jarabe desconocido hace 10 minutos. ¿Qué conducta inicial corresponde?',
        options: ['Inducir el vómito inmediatamente', 'Administrar leche y esperar 2 horas', 'Activar urgencia/CITUC de inmediato conservando el envase y declarando la incertidumbre de cantidad', 'Esperar a que aparezcan síntomas antes de consultar'],
        correct: 2,
        explanation: 'Nunca se induce el vómito ni se demora la orientación especializada; se conserva el envase y se reportan hechos e incertidumbres.',
      },
      {
        id: 's2-4',
        domain: 'Conocimiento',
        question: '¿Qué diferencia a la antisepsia de la desinfección?',
        options: ['La antisepsia se aplica en superficies metálicas y la desinfección en piel', 'La antisepsia emplea agentes apropiados en tejidos vivos y la desinfección en objetos inanimados', 'Ambas destruyen siempre esporas bacterianas', 'No existe diferencia normativa ni práctica'],
        correct: 1,
        explanation: 'Los antisépticos son seguros para tejidos vivos; los desinfectantes se destinan a superficies u objetos inanimados.',
      },
      {
        id: 's2-5',
        domain: 'Caso aplicado',
        question: 'Durante el control final se detecta que se había seleccionado una caja de 20 mg en vez de 10 mg antes de entregarla al paciente. ¿Cómo se gestiona?',
        options: ['Se ignora porque no llegó al paciente', 'Se cambia la caja y se registra el cuasi-error describiendo el hecho y la barrera que lo detectó', 'Se sanciona públicamente al funcionario', 'Se entrega la de 20 mg partida por la mitad sin consultar'],
        correct: 1,
        explanation: 'Los cuasi-errores revelan debilidades latentes del sistema (ej. cajas LASA contiguas) y permiten reforzar barreras antes de causar daño.',
      },
      {
        id: 's2-6',
        domain: 'Interpretación',
        question: '¿Qué indica que dos medicamentos compartan los primeros 5 caracteres (nivel 4) de su código ATC?',
        options: ['Son obligatoriamente bioequivalentes', 'Pertenecen al mismo subgrupo químico/farmacológico, alertando posible duplicidad', 'Tienen el mismo número de registro ISP', 'Deben refrigerarse a −20 °C'],
        correct: 1,
        explanation: 'Compartir nivel 4 ATC advierte similitud terapéutica y química, útil para detectar duplicidades en conciliación.',
      },
      {
        id: 's2-7',
        domain: 'Cálculo',
        question: 'En un servicio se detectan 3 discrepancias en 75 recetas despachadas. ¿Cuál es la tasa de discrepancia?',
        options: ['2 %', '3 %', '4 %', '5 %'],
        correct: 2,
        explanation: '(3 / 75) × 100 = 4 %.',
      },
      {
        id: 's2-8',
        domain: 'Caso aplicado',
        question: 'Una persona en farmacia comienza con asimetría facial y dificultad súbita para hablar. ¿Qué acción es prioritaria?',
        options: ['Ofrecer un vaso de agua y esperar 30 minutos', 'Activar SAMU 131 de inmediato y anotar la hora exacta de inicio de los síntomas', 'Sugerir un analgésico de venta libre', 'Tomar la presión arterial y enviarla caminando a casa'],
        correct: 1,
        explanation: 'Son señales compatibles con ACV tiempo-dependiente: no se administra nada por vía oral, se activa 131 y se registra la hora exacta.',
      },
    ],
  },
  3: {
    semester: 3,
    title: 'Evaluación integradora · Semestre 3',
    description: 'Integra logística, cadena de frío, recetario magistral, insumos clínicos, administración y farmacología complementaria.',
    questions: [
      {
        id: 's3-1',
        domain: 'Cálculo',
        question: 'Un insumo se consume a 14 unidades/día, el proveedor tarda 5 días en entregar y el stock de seguridad es 30 unidades. ¿Cuál es el punto de reposición (ROP)?',
        options: ['70 unidades', '90 unidades', '100 unidades', '140 unidades'],
        correct: 2,
        explanation: 'ROP = (14 × 5) + 30 = 70 + 30 = 100 unidades.',
      },
      {
        id: 's3-2',
        domain: 'Cálculo',
        question: '¿Cuántos gramos de principio activo y cuántos de base se necesitan para preparar 80 g de crema al 2,5 % p/p?',
        options: ['2,5 g de activo y 77,5 g de base', '2,0 g de activo y 78,0 g de base', '2,0 g de activo y 80,0 g de base', '20 g de activo y 60 g de base'],
        correct: 1,
        explanation: 'Activo = (2,5 / 100) × 80 = 2,0 g. Base c.s.p. 80 g = 80 − 2,0 = 78,0 g.',
      },
      {
        id: 's3-3',
        domain: 'Caso aplicado',
        question: 'Al abrir el turno, el termómetro máxima/mínima del refrigerador de vacunas marca 5 °C actual, 11 °C máxima y 3 °C mínima. ¿Qué corresponde?',
        options: ['Resetear el termómetro porque ahora está en rango', 'Segregar lotes en cuarentena refrigerada, registrar valores y solicitar evaluación según norma', 'Descartar todas las vacunas a basura común de inmediato', 'Colocar las vacunas en el congelador para compensar'],
        correct: 1,
        explanation: 'El registro confirma una excursión sobre 8 °C; debe conservarse la evidencia, mantener cuarentena y evaluar estabilidad con el responsable.',
      },
      {
        id: 's3-4',
        domain: 'Conocimiento',
        question: '¿Qué principio de rotación de stock prioriza siempre los lotes aptos con vencimiento más cercano?',
        options: ['LIFO', 'FIFO', 'FEFO', 'ABC'],
        correct: 2,
        explanation: 'FEFO (First Expired, First Out) aplica a unidades liberadas y aptas para minimizar caducidad.',
      },
      {
        id: 's3-5',
        domain: 'Conocimiento',
        question: 'En dispositivos médicos con escala Gauge (G), ¿qué aguja tiene mayor diámetro?',
        options: ['27G', '25G', '22G', '18G'],
        correct: 3,
        explanation: 'La escala Gauge es inversa: a menor número G, mayor diámetro de la aguja o catéter.',
      },
      {
        id: 's3-6',
        domain: 'Cálculo',
        question: 'Un producto cuesta $2.000 y se vende a $2.500. ¿Cuál es el margen sobre el precio de venta?',
        options: ['20 %', '25 %', '30 %', '50 %'],
        correct: 0,
        explanation: 'Margen sobre venta = (2.500 − 2.000) / 2.500 × 100 = 500 / 2.500 × 100 = 20 %. (25 % sería el recargo sobre costo).',
      },
      {
        id: 's3-7',
        domain: 'Interpretación',
        question: '¿Qué ocurre con un profármaco (como codeína) en un metabolizador lento de CYP2D6?',
        options: ['Siempre se activa al doble', 'Se activa de forma insuficiente y puede reducir su eficacia', 'No sufre ningún metabolismo', 'Se transforma automáticamente en antibiótico'],
        correct: 1,
        explanation: 'Los profármacos requieren activación enzimática; menor actividad CYP reduce formación del metabolito activo.',
      },
      {
        id: 's3-8',
        domain: 'Caso aplicado',
        question: 'Un usuario en tratamiento crónico con simvastatina recibe una receta nueva de claritromicina. ¿Qué riesgo principal alerta al equipo?',
        options: ['Pérdida de efecto antibiótico por quelación', 'Inhibición de CYP3A4 con mayor exposición a estatina y riesgo de miopatía/rabdomiólisis', 'Cierre prematuro de ductus arterioso', 'Hiperglucemia inmediata'],
        correct: 1,
        explanation: 'Claritromicina inhibe CYP3A4 elevando los niveles plasmáticos de simvastatina y el riesgo muscular grave.',
      },
    ],
  },
  4: {
    semester: 4,
    title: 'Evaluación integradora · Semestre 4',
    description: 'Integra farmacoterapia aplicada, proyectos de mejora, ética metodológica de titulación e integración de práctica.',
    questions: [
      {
        id: 's4-1',
        domain: 'Caso aplicado',
        question: 'Un paciente con dificultad para tragar solicita triturar un comprimido de liberación prolongada (XR). ¿Qué procede?',
        options: ['Triturarlo y mezclarlo con agua tibia', 'No triturarlo por riesgo de dose dumping y consultar ficha oficial y alternativa con QF/prescriptor', 'Disolverlo en jugo ácido', 'Partirlo solo en dos mitades'],
        correct: 1,
        explanation: 'Triturar formas de liberación prolongada puede liberar la dosis total de golpe provocando toxicidad aguda.',
      },
      {
        id: 's4-2',
        domain: 'Interpretación',
        question: 'En un ensayo clínico, un evento baja de 4 % a 2 %. ¿Cuál es la reducción absoluta del riesgo y el NNT?',
        options: ['Reducción absoluta 50 %; NNT 2', 'Reducción absoluta 2 %; NNT 50', 'Reducción absoluta 2 %; NNT 25', 'Reducción absoluta 4 %; NNT 100'],
        correct: 1,
        explanation: 'RAR = 4 % − 2 % = 2 % (0,02). NNT = 1 / 0,02 = 50 pacientes tratados para evitar 1 evento.',
      },
      {
        id: 's4-3',
        domain: 'Caso aplicado',
        question: 'Una mujer embarazada de 32 semanas solicita un AINE de venta libre por dolor lumbar. ¿Cuál es la conducta segura?',
        options: ['Entregar dosis mínima por 3 días', 'No recomendarlo ni dispensarlo y derivar a médico/matrona por riesgo fetal en tercer trimestre', 'Sustituirlo por otro AINE tópico fuerte', 'Recomendar infusiones herbales concentradas'],
        correct: 1,
        explanation: 'Los AINE en tercer trimestre se asocian a cierre prematuro del ductus arterioso y oligohidramnios.',
      },
      {
        id: 's4-4',
        domain: 'Conocimiento',
        question: 'En gestión de proyectos de mejora (ciclo PDSA), ¿qué función cumple un indicador de equilibrio?',
        options: ['Medir únicamente el presupuesto total', 'Detectar efectos no deseados introducidos por el cambio en otra parte del proceso', 'Reemplazar los objetivos específicos', 'Eliminar el análisis de datos'],
        correct: 1,
        explanation: 'Los indicadores de equilibrio (ej. tiempo de espera) vigilan que una mejora en seguridad no deteriore otra dimensión crítica.',
      },
      {
        id: 's4-5',
        domain: 'Interpretación',
        question: '¿Qué marcadores reflejan mejor la capacidad sintética hepática que AST/ALT aisladas?',
        options: ['Creatinina y urea', 'Albúmina, bilirrubina e INR', 'PCR y VHS', 'Sodio y cloro'],
        correct: 1,
        explanation: 'AST y ALT indican lesión hepatocelular; albúmina, bilirrubina e INR evalúan reserva funcional y síntesis.',
      },
      {
        id: 's4-6',
        domain: 'Caso aplicado',
        question: 'En un informe de titulación sobre recetas retenidas, un anexo incluye fotografías donde se leen nombres y RUT reales. ¿Qué falta ética ocurre?',
        options: ['Ninguna si es uso universitario', 'Vulneración de confidencialidad de datos personales sensibles de salud (Ley 20.584)', 'Falta de formato de fuente únicamente', 'Exceso de evidencia'],
        correct: 1,
        explanation: 'Todo dato identificable debe anonimizarse y tratarse bajo autorización y resguardo ético-legal.',
      },
      {
        id: 's4-7',
        domain: 'Interpretación',
        question: 'Un adulto mayor inicia un fármaco y semanas después recibe un segundo medicamento para tratar el edema que causó el primero. ¿Cómo se llama este fenómeno?',
        options: ['Bioequivalencia cruzada', 'Cascada de prescripción', 'Taquifilaxia', 'Fenoconversión'],
        correct: 1,
        explanation: 'Una cascada de prescripción ocurre cuando un efecto adverso se interpreta como enfermedad nueva y se trata con otro fármaco.',
      },
      {
        id: 's4-8',
        domain: 'Cálculo',
        question: 'De 50 lotes recibidos en un proyecto piloto, 45 cumplieron trazabilidad completa al primer chequeo. ¿Cuál fue el porcentaje de cumplimiento?',
        options: ['85 %', '88 %', '90 %', '95 %'],
        correct: 2,
        explanation: '(45 / 50) × 100 = 90 %.',
      },
    ],
  },
};

export const ADVANCED_MODULE_EXAMS: Record<string, EvalQuestion[]> = {
  'ONC-402': [
    {
      id: 'onc-1',
      domain: 'Conocimiento',
      question: '¿Qué diferencia el peligro intrínseco del riesgo ocupacional en medicamentos peligrosos?',
      options: ['Son sinónimos exactos', 'El peligro es la capacidad de causar daño; el riesgo depende además de la exposición real y los controles', 'El riesgo solo existe en medicamentos inyectables', 'El peligro solo depende del precio'],
      correct: 1,
      explanation: 'Peligro es una propiedad del fármaco; riesgo resulta de la probabilidad e intensidad de exposición.',
    },
    {
      id: 'onc-2',
      domain: 'Conocimiento',
      question: 'Bajo el reglamento chileno REAS (D.S. 6), ¿cómo se gestionan los residuos citotóxicos?',
      options: ['Como basura domiciliaria común', 'Se vierten diluidos al desagüe', 'Se segregan como residuos peligrosos en contenedores autorizados con cadena documental', 'Se mezclan con papel reciclable'],
      correct: 2,
      explanation: 'El D.S. 6 exige segregación específica, rotulación y entrega trazable a gestor autorizado.',
    },
    {
      id: 'onc-3',
      domain: 'Caso aplicado',
      question: 'Un diferencial de presión de una cabina de seguridad biológica sale fuera de rango durante el turno. ¿Qué corresponde?',
      options: ['Continuar porque el motor sigue funcionando', 'Suspender la actividad afectada, conservar el registro de alarma y escalar al responsable técnico', 'Apagar y encender hasta que desaparezca el aviso', 'Ignorar si solo falta un frasco'],
      correct: 1,
      explanation: 'Una alarma de presión compromete la contención aerodinámica y exige evaluación competente antes de reanudar.',
    },
    {
      id: 'onc-4',
      domain: 'Cálculo',
      question: 'En un retiro de lote peligroso se recibieron 24 viales; se localizan 15 en bodega y 6 usados documentados. ¿Cuántos quedan pendientes de rastrear?',
      options: ['0 viales', '3 viales', '6 viales', '9 viales'],
      correct: 1,
      explanation: '24 − (15 + 6) = 3 viales aún sin ubicar; la auditoría no puede cerrarse hasta resolverlos.',
    },
  ],
  'FTE-301': [
    {
      id: 'fte-1',
      domain: 'Conocimiento',
      question: '¿Qué norma técnica chilena regula la elaboración y calidad de la nutrición parenteral como medicamento?',
      options: ['Ley 20.584', 'Norma Técnica 206 (Decreto Exento 39/2019)', 'Código de Aguas', 'Solo un manual interno de cocina'],
      correct: 1,
      explanation: 'La Norma Técnica 206 establece estándares para nutrición parenteral como medicamento estéril en Chile.',
    },
    {
      id: 'fte-2',
      domain: 'Cálculo',
      question: 'Una solución ficticia contiene 0,06 mol de soluto en 0,3 L de volumen final. ¿Cuál es su molaridad?',
      options: ['0,02 mol/L', '0,18 mol/L', '0,20 mol/L', '0,50 mol/L'],
      correct: 2,
      explanation: 'M = 0,06 mol / 0,3 L = 0,20 mol/L.',
    },
    {
      id: 'fte-3',
      domain: 'Interpretación',
      question: '¿Por qué la ausencia de turbidez o precipitado visible NO garantiza la compatibilidad ni esterilidad de una NP?',
      options: ['Porque puede haber degradación química, microcristales o contaminación microbiana no visibles', 'Porque todas las mezclas son estériles por defecto', 'Porque la luz elimina bacterias', 'Porque solo los lípidos se contaminan'],
      correct: 0,
      explanation: 'La inspección visual no descarta reacciones químicas ocultas, microprecipitados ni carga microbiana.',
    },
    {
      id: 'fte-4',
      domain: 'Caso aplicado',
      question: 'Durante el traslado de una NP ocurre una brecha de 25 minutos sin registro térmico. ¿Qué significa?',
      options: ['Confirma que la bolsa se calentó a 30 °C', 'Indica falta de datos que requiere documentarse y evaluarse antes de liberar', 'Autoriza su uso automático sin aviso', 'No necesita anotarse'],
      correct: 1,
      explanation: 'Una brecha de registro no prueba una excursión, pero impide confirmar condiciones y obliga a evaluación autorizada.',
    },
  ],
  'HOS-403': [
    {
      id: 'hos-1',
      domain: 'Conocimiento',
      question: '¿Cuál es la fuente inequívoca para identificar el contenido de un cilindro de gas medicinal?',
      options: ['Únicamente el color de pintura del cilindro', 'La etiqueta oficial y documentación vinculada al lote', 'El peso estimado a mano', 'El tamaño de la tapa'],
      correct: 1,
      explanation: 'Los esquemas de color pueden variar entre proveedores o normas; siempre manda la etiqueta y documentación oficial.',
    },
    {
      id: 'hos-2',
      domain: 'Interpretación',
      question: '¿Por qué se prohíbe aplicar aceites o grasas sobre válvulas de oxígeno medicinal?',
      options: ['Porque manchan la etiqueta', 'Porque el oxígeno favorece la combustión y puede provocar ignición violenta con grasas bajo presión', 'Porque enfrían demasiado el gas', 'Porque cambian el color del cilindro'],
      correct: 1,
      explanation: 'Las atmósferas enriquecidas en oxígeno reaccionan violentamente con hidrocarburos, aceites y grasas.',
    },
    {
      id: 'hos-3',
      domain: 'Cálculo',
      question: 'Estimación académica: un cilindro ficticio de 5 L a 120 bar suministra 4 L/min. ¿Cuál es la duración teórica total (antes de restar reserva de seguridad)?',
      options: ['60 minutos', '120 minutos', '150 minutos', '240 minutos'],
      correct: 2,
      explanation: 'Volumen teórico = 5 × 120 = 600 L. Duración total = 600 / 4 = 150 minutos (siempre se debe planificar recambio antes según margen residual).',
    },
    {
      id: 'hos-4',
      domain: 'Caso aplicado',
      question: 'Se percibe posible fuga en una sala de almacenamiento de gases. ¿Cuál es la conducta inmediata?',
      options: ['Intentar apretar válvulas con llave inglesa sin capacitación', 'Comunicar ubicación y hechos por el canal de emergencia y dejar la intervención al personal técnico autorizado', 'Usar un encendedor para revisar de dónde sale aire', 'Cerrar las ventanas y seguir trabajando'],
      correct: 1,
      explanation: 'El manejo de fugas y redes de presión corresponde únicamente a personal técnico autorizado siguiendo el plan de contingencia.',
    },
  ],
};

/**
 * Obtiene preguntas específicas para una unidad de un ramo, reutilizando preguntas
 * verificadas del banco oficial del ramo sin alterar getCourseAssessment.
 */
export function getUnitAssessment(courseId: string, indices: number[]): EvalQuestion[] {
  const full = getCourseAssessment(courseId);
  return indices
    .map((chapterIdx, pos) => {
      const item = full[chapterIdx];
      if (!item) return null;
      return {
        id: `${courseId}-u-${chapterIdx}`,
        domain: (pos % 2 === 0 ? 'Conocimiento' : 'Caso aplicado') as EvalQuestion['domain'],
        question: item.question,
        options: item.options,
        correct: item.correct,
        explanation: item.feedback,
      };
    })
    .filter((q): q is EvalQuestion => Boolean(q));
}

export function calculateChileanReferenceGrade(correctCount: number, totalQuestions: number): number {
  if (totalQuestions <= 0) return 1.0;
  const minPass = Math.max(1, Math.round(totalQuestions * 0.6));
  if (correctCount < minPass) {
    return Number((1.0 + 3.0 * (correctCount / minPass)).toFixed(1));
  }
  const denom = Math.max(1, totalQuestions - minPass);
  return Number((4.0 + 3.0 * ((correctCount - minPass) / denom)).toFixed(1));
}
