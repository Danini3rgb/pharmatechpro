import { STUDY_COURSES } from './index';
import { PHARMACOLOGY } from './pharmacology';
import { PHARMACOLOGY_EXAM } from './pharmacologyExam';
import { ASSESSMENT_CASES } from './assessmentCases';
import { REMAINING_ASSESSMENTS } from './remainingAssessments';

// Independent synthesis questions complement the formative exercises in each chapter.
const synthesis: Record<string, [string, string, string, string, string, string, string, string, string, string]> = {
  farmacoterapia: ['Un producto de liberación modificada se quiere triturar. ¿Qué se verifica?', 'Instrucciones específicas del producto', 'Solo la marca', 'Una regla universal', 'La manipulación puede alterar la liberación.', 'Una persona usa anticoagulante y AINE. ¿Qué se reconoce?', 'Posible aumento del riesgo de sangrado', 'Sangrado confirmado', 'Ausencia de interacción', 'La combinación requiere valoración profesional.'],
  tic: ['Una planilla tiene una fecha válida asociada al lote equivocado. ¿Qué control falta?', 'Contraste con el documento original', 'Solo formato de fecha', 'Cambiar el color', 'Un formato válido puede contener datos incorrectos.', 'Saldo 25, entrada 10 y salida 8. ¿Saldo final?', '27', '43', '17', '25 + 10 - 8 = 27.'],
  calidad: ['Hay 2 incidentes en 50 entregas. ¿Qué tasa representan?', '4 %', '2 %', '25 %', '2/50 × 100 = 4 %.', 'Se detecta una discrepancia antes de entregar. ¿Qué se registra?', 'El hecho y la barrera que lo detectó', 'Daño confirmado', 'Una causa supuesta como certeza', 'El registro distingue hechos y daño.'],
  titulacion: ['¿Qué elemento hace reproducible un indicador?', 'Definición de numerador y denominador', 'Solo un título llamativo', 'Omitir período', 'Las definiciones permiten contar consistentemente.', 'Una tasa cambia tras una intervención sin grupo de comparación. ¿Qué se observa?', 'Un cambio que requiere análisis', 'Causalidad demostrada', 'Ausencia de sesgos', 'Otros factores pueden explicar el cambio.'],
  quimica: ['Un átomo neutro tiene 17 protones y gana un electrón. ¿Cuál es su carga?', '-1', '+1', '0', 'Ganar un electrón agrega una carga negativa.', 'Una solución pasa de pH 7 a 5 en un modelo ideal. ¿Qué ocurre con la actividad de protones?', 'Aumenta 100 veces', 'Aumenta dos veces', 'Disminuye 100 veces', 'Cada unidad de pH representa un factor diez.'],
  matematica: ['En datos 2, 3, 4, 11, ¿cuál es la media?', '5', '3,5', '20', 'La suma es 20 y hay cuatro datos.', 'En un grupo hay 6 de 24 registros completos. ¿Qué porcentaje es?', '25 %', '6 %', '40 %', 'Se divide 6 entre 24 y se multiplica por cien.'],
  anatomia: ['¿Qué ocurre en el circuito pulmonar?', 'La sangre viaja del corazón a pulmones y vuelve', 'La sangre pasa directamente al intestino', 'El aire circula por arterias', 'El circuito conecta el corazón con los pulmones.', '¿Qué describe la secreción tubular?', 'Paso de sustancias hacia el túbulo', 'Retorno del túbulo a sangre', 'Intercambio alveolar', 'La secreción mueve sustancias desde la sangre hacia el lumen tubular.'],
  fisiopatologia: ['Un síntoma tiene varias causas posibles. ¿Qué conclusión corresponde?', 'Requiere contexto y evaluación', 'Confirma una causa única', 'Define una dosis', 'Una manifestación aislada tiene especificidad limitada.', 'La creatinina cambia rápidamente. ¿Qué supuesto de algunas estimaciones puede fallar?', 'La estabilidad', 'La existencia de unidades', 'La presencia de sangre', 'Las estimaciones pueden suponer una función estable.'],
  'farmacologia-basica': ['En un modelo quedan 80 unidades y la vida media es 4 horas. ¿Cuánto queda tras 8 horas?', '20 unidades', '40 unidades', '0 unidades', 'Dos vidas medias reducen 80 a 40 y luego a 20.', 'La concentración no cambia pero aumenta la sedación al combinar dos productos. ¿Qué tipo de interacción ilustra?', 'Farmacodinámica', 'Necesariamente farmacocinética', 'Una equivalencia terapéutica', 'El efecto conjunto puede cambiar sin modificar concentración.'],
  'farmacologia-profunda': ['En un modelo quedan 80 unidades y la vida media es 4 horas. ¿Cuánto queda tras 8 horas?', '20 unidades', '40 unidades', '0 unidades', 'Dos vidas medias reducen 80 a 40 y luego a 20.', 'La concentración no cambia pero aumenta la sedación al combinar dos productos. ¿Qué tipo de interacción ilustra?', 'Farmacodinámica', 'Necesariamente farmacocinética', 'Una equivalencia terapéutica', 'El efecto conjunto puede cambiar sin modificar concentración.'],
  dispensacion: ['Una receta presenta una dosis sin unidad. ¿Qué corresponde?', 'Solicitar aclaración autorizada', 'Inferir la unidad más común', 'Despachar sin aclarar', 'Una unidad ausente impide interpretar la cantidad.', 'En una sospecha de intoxicación se desconoce cantidad. ¿Qué se comunica?', 'La incertidumbre y los datos disponibles al activar ayuda', 'Una cantidad inventada', 'Esperar a conocerla antes de pedir ayuda', 'La atención no debe demorarse para obtener un dato faltante.'],
  formulario: ['Dos productos comparten marca y tienen distinta concentración. ¿Qué se consulta?', 'El registro de cada presentación', 'Solo la marca', 'Una ficha indistinta', 'La información autorizada corresponde a cada producto.', 'Un folleto extranjero difiere del chileno. ¿Qué guía la verificación local?', 'El registro autorizado en Chile', 'La publicidad extranjera', 'El precio', 'Las autorizaciones pueden diferir entre países.'],
  legislacion: ['¿Qué fuente permite comprobar un artículo vigente?', 'El texto oficial actualizado', 'Un resumen sin fecha', 'Una captura informal', 'La vigencia debe verificarse en una fuente oficial.', 'Una comisión condiciona privilegiar un producto. ¿Qué norma se consulta?', 'Artículo 100 del Código Sanitario', 'Solo el horario local', 'Una ficha de inventario', 'El artículo 100 aborda incentivos económicos que induzcan a privilegiar productos.'],
  logistica: ['A vence antes que B, pero está retenido. ¿Qué corresponde?', 'Evaluar su estado antes de liberar', 'Despachar A siempre', 'Cambiar su fecha', 'FEFO se aplica a unidades aptas.', 'Consumo 7 por día, entrega 4 días y reserva 8. ¿Punto estimado?', '36 unidades', '19 unidades', '28 unidades', '7 × 4 + 8 = 36 unidades.'],
  magistral: ['Una muestra cumple sin plan representativo. ¿Qué se concluye?', 'Cumple la muestra evaluada', 'Cumple todo el lote', 'No hace falta registrar', 'La inferencia al lote depende del muestreo.', 'Falta el lote de una materia prima. ¿Qué se necesita?', 'Completar la trazabilidad con respaldo', 'Inventar el lote', 'Eliminar el registro', 'La trazabilidad exige identificadores verificables.'],
  insumos: ['Un empaque estéril está abierto. ¿Qué indica?', 'Posible pérdida de la barrera', 'Esterilidad garantizada', 'Vencimiento automático de todos los lotes', 'La integridad del empaque es parte de la protección.', 'Una alerta identifica un modelo y lote. ¿Qué se coteja?', 'Modelo y lote exactos', 'Solo el color', 'Todos los modelos sin revisar', 'La alerta tiene un alcance definido.'],
  administracion: ['Pedido 30 y recepción 27. ¿Cuál es la diferencia?', '3 unidades', '57 unidades', '7 unidades', '30 menos 27 es 3.', 'Un costo total de 1500 para 5 unidades equivale a', '300 por unidad', '7500 por unidad', '150 por unidad', 'El costo unitario es 1500 dividido por 5.'],
  salud: ["Una respuesta del hospital solicita control local y deja un examen a cargo de especialidad. ¿Cómo registrar el seguimiento?","Por tarea, equipo y fecha","Como cierre de ambas tareas","Como cancelación del examen","La contrarreferencia puede distribuir actividades entre varios equipos.","Una persona muestra una boleta y una noticia sobre GES. ¿Qué se comprueba para orientar sobre cobertura?","Prestación, etapa y red aplicables","Únicamente el valor de la boleta","Que la noticia mencione la enfermedad","Una compra particular no acredita por sí sola cobertura o reembolso."],
  comunicacion: ['¿Cómo comprobar comprensión de una unidad?', 'Pedir una explicación con palabras propias', 'Suponer que se entendió', 'Evitar preguntas', 'La explicación permite detectar confusiones.', 'Al comunicar una discrepancia, ¿qué se distingue?', 'Hechos e hipótesis', 'Personas culpables sin evidencia', 'Rumores y certezas como equivalentes', 'La separación evita afirmar causas no verificadas.'],
  iaas: ['Un microbio aparece en una muestra. ¿Qué demuestra por sí solo?', 'Su presencia en esa muestra', 'Una infección confirmada', 'Una pauta de tratamiento', 'La interpretación requiere contexto y calidad de muestra.', '¿Qué distingue la antisepsia?', 'Uso de agentes apropiados en tejidos vivos', 'Uso de cualquier desinfectante en piel', 'Ausencia de indicaciones', 'El producto debe ser apropiado para el tejido.'],
  auxilios: ['Una escena presenta un peligro desconocido. ¿Qué prioridad corresponde?', 'Solicitar ayuda especializada desde un lugar seguro', 'Entrar sin evaluar', 'Ignorar el riesgo', 'La seguridad de la escena condiciona la respuesta.', 'Al entregar el caso al equipo, ¿qué se comunica?', 'Hechos y cronología observados', 'Un diagnóstico inventado', 'Solo una opinión', 'La información factual facilita continuidad.'],
  ingles: ["La etiqueta indica «10 mg per tablet» y «24 tablets». ¿Qué verifica «How many tablets are in the pack?»?","Las 24 unidades","La cantidad de 10 mg por unidad","La vía de administración","How many pregunta por el recuento de comprimidos del envase.","En «Protect from …», la palabra final es ilegible. ¿Qué mensaje describe bien el problema?","The last word is missing. Could you check the label?","Protect from light, confirmed.","The label says keep dry.","La primera frase explica la limitación y pide una comprobación. Las otras agregan condiciones que no se ven."],
  etica: ['Una comisión personal influye en la elección. ¿Qué riesgo existe?', 'Conflicto de interés', 'Garantía de calidad', 'Equivalencia terapéutica', 'El interés personal puede interferir con el juicio.', '¿Cómo se corrige un registro erróneo?', 'Dejando constancia y motivo', 'Borrándolo sin rastro', 'Inventando un dato', 'La trazabilidad permite revisar la corrección.'],
  integracion: ['Un lote está retenido por temperatura. ¿Qué procede?', 'Solicitar evaluación documentada', 'Despacharlo de inmediato', 'Cambiar su fecha', 'La calidad requiere evaluación.', 'Hay 9 discrepancias en 60 recepciones. ¿Qué proporción es?', '15 %', '9 %', '60 %', '9/60 × 100 = 15 %.'],
  proyectos: ['Hay 8 registros incompletos de 40. ¿Cuál es la proporción?', '20 %', '8 %', '40 %', '8/40 × 100 = 20 %.', 'Una mejora coincide con un cambio de volumen. ¿Qué se concluye?', 'La asociación requiere análisis', 'Se probó causalidad', 'El volumen nunca influye', 'Otros cambios pueden explicar parte del resultado.'],
};

export function getCourseAssessment(courseId: string) {
  const course = STUDY_COURSES.find(item => item.id === courseId);
  const row = synthesis[courseId];
  if (!course || !row) return [];
  const [q1, a1, b1, c1, f1, q2, a2, b2, c2, f2] = row;
  const chapterQuestions = course.chapters.map(chapter => {
    if (course.id.startsWith('farmacologia-')) {
      const index = PHARMACOLOGY.chapters.findIndex(item => item.title === chapter.title);
      const item = PHARMACOLOGY_EXAM[index];
      if (!item) throw new Error('Falta pregunta de farmacología: ' + chapter.title);
      const [question, answer, wrong1, wrong2, feedback] = item;
      return { question, answer, wrong: [wrong1, wrong2], feedback };
    }
    const index = course.chapters.indexOf(chapter);
    const item = REMAINING_ASSESSMENTS[course.id]?.[index] ?? ASSESSMENT_CASES[course.id]?.[index];
    if (item) {
      const [question, answer, wrong1, wrong2, feedback] = item;
      return { question, answer, wrong: [wrong1, wrong2], feedback };
    }
    return { question: chapter.exercise.question, answer: chapter.exercise.options[chapter.exercise.correct],
      wrong: chapter.exercise.options.filter((_, index) => index !== chapter.exercise.correct), feedback: chapter.workedExample };
  });
  const raw = [
    ...chapterQuestions,
    { question: q1, answer: a1, wrong: [b1, c1], feedback: f1 },
    { question: q2, answer: a2, wrong: [b2, c2], feedback: f2 },
  ];
  return raw.map((item, index) => {
    const correct = (index + courseId.length) % 3;
    const options = [...item.wrong];
    options.splice(correct, 0, item.answer);
    return { question: item.question, options, correct, feedback: item.feedback };
  });
}
