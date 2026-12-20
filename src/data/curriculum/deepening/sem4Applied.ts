import type { LessonEnrichment } from './types';

export const SEM4_APPLIED_ENRICHMENT: Record<string, Record<string, LessonEnrichment>> = {
  proyectos: {
    'Problema y objetivo': {
      sections: [
        [
          'Formulación del árbol de problemas y criterios SMART',
          'Un proyecto de mejora en farmacia comienza delimitando un problema medible basado en evidencia local (ej. «12 % de quiebres de stock en medicamentos crónicos durante el último trimestre»), nunca una solución disfrazada («falta comprar otro computador»). Separar causas raíz, problema central y efectos evita invertir recursos en síntomas superficiales.',
          'El objetivo general y los objetivos específicos se redactan con verbos observables y criterios SMART (específico, medible, alcanzable, relevante y acotado en el tiempo).',
        ],
      ],
      table: {
        caption: 'Diferencia entre problema bien planteado y formulación ambigua',
        rows: [
          ['Aspecto', 'Formulación débil', 'Formulación verificable'],
          ['Problema', '«La bodega está desordenada»', '«9 de 60 recepciones (15 %) presentaron discrepancia de lote en 30 días»'],
          ['Objetivo', '«Mejorar la atención»', '«Reducir las discrepancias de recepción desde 15 % a ≤ 5 % en 12 semanas»'],
          ['Alcance', '«Toda la red de salud»', '«Área de recepción de bodega de farmacia ambulatoria»'],
        ],
      },
      examples: [
        ['Conversión de queja general en problema medible', ['Equipo comenta «siempre se pierden recetas retenidas».', 'Se auditan 100 recetas de una semana: 7 carecen de registro de archivo al cierre.', 'Problema formulado: «7 % de extravío o registro tardío en archivo de recetas retenidas durante semana auditada».']],
      ],
      applicationCase: {
        title: 'Confusión entre falta de insumo y causa real de error',
        context: 'Un grupo propone como objetivo «comprar etiquetas de colores» antes de revisar por qué ocurren errores de selección.',
        analysis: 'Elegir la intervención antes del diagnóstico omite causas como interrupciones, iluminación o ausencia de escaneo.',
        decision: 'Realizar primero un diagnóstico basal cuantificado y solo después seleccionar barreras acordes a las causas identificadas.',
      },
      commonErrors: [
        ['Definir el problema como ausencia de una herramienta favorita', 'Pregunta «¿qué consecuencia sanitaria o operativa observo?» antes de elegir la solución.'],
        ['Plantear objetivos sin línea base ni plazo', 'Imposibilita demostrar al cierre si el proyecto logró su meta.'],
      ],
      practice: [
        ['¿Qué significan los criterios SMART al redactar objetivos?', 'Específico, Medible, Alcanzable, Relevante y Temporalmente acotado.'],
        ['¿Qué riesgo ocurre al confundir causa, problema y solución?', 'Se gasta tiempo y presupuesto en medidas que no resuelven la raíz del problema real.'],
      ],
      unitSummary: 'Delimitar problemas con datos basales reales y redactar objetivos SMART guía proyectos factibles, medibles y enfocados en causas raíz.',
      sources: [['WHO · Quality Improvement Methods', 'https://www.who.int/teams/integrated-health-services/quality']],
    },
    'Planificación y riesgos': {
      sections: [
        [
          'Cronograma, responsables y matriz de riesgos',
          'Todo plan operativo desglosa actividades en fases con fechas, dependencias, recursos necesarios y un único responsable principal por tarea (modelo RACI simplificado). Un cronograma tipo carta Gantt permite visualizar cuellos de botella antes de ejecutar.',
          'La gestión preventiva de riesgos clasifica posibles obstáculos según probabilidad e impacto (ej. rotación de personal, caída del sistema informático, retraso de proveedor) y define medidas de mitigación previas.',
        ],
      ],
      table: {
        caption: 'Elementos de una matriz básica de riesgos de proyecto',
        rows: [
          ['Riesgo', 'Probabilidad / Impacto', 'Acción de mitigación'],
          ['Resistencia al cambio del equipo', 'Alta / Media', 'Involucrar al personal en el diseño y capacitar antes del inicio'],
          ['Falta de tiempo para registrar datos', 'Alta / Alta', 'Simplificar plantilla y asignar horario específico'],
          ['Caída del software de inventario', 'Baja / Alta', 'Contar con planilla de contingencia impresa y respaldo'],
        ],
      },
      examples: [
        ['Prevención de falla en implementación de doble chequeo', ['Un piloto fracasa porque en hora punta nadie sabe quién realiza el segundo chequeo.', 'Se asigna rol por turno antes de iniciar y se prueba primero en una franja horaria acotada.', 'El riesgo operativo se detecta y corrige a tiempo.']],
      ],
      applicationCase: {
        title: 'Ausencia de respaldo ante licencia del líder de proyecto',
        context: 'Una única persona maneja la planilla de datos del piloto y se ausenta dos semanas.',
        analysis: 'Concentrar conocimiento y archivos en una persona paraliza la continuidad del proyecto.',
        decision: 'Guardar registros en repositorio institucional compartido y designar un co-responsable informado desde el inicio.',
      },
      commonErrors: [
        ['Asignar una tarea a «todo el equipo» sin responsable nominal', 'Lo que es de todos suele quedar sin seguimiento.'],
        ['No prever un piloto pequeño antes del despliegue total', 'Escalar sin probar multiplica los errores en toda la unidad.'],
      ],
      practice: [
        ['¿Qué dos dimensiones priorizan los riesgos en una matriz preventiva?', 'Probabilidad de ocurrencia e impacto potencial sobre el objetivo o seguridad.'],
        ['¿Por qué ayuda ejecutar un piloto acotado antes de implementar a gran escala?', 'Permite detectar fallas de diseño con bajo costo y ajustar antes de comprometer todo el servicio.'],
      ],
      unitSummary: 'Planificar con hitos claros, responsables únicos, pilotos previos y mitigación de riesgos evita bloqueos y improvisación.',
      sources: [['OPS/OMS · Planificación de Mejora Continua', 'https://www.paho.org/es']],
    },
    'Informe final': {
      sections: [
        [
          'Estructura profesional de cierre y sostenibilidad',
          'Un informe final sintetiza el problema basal, la metodología aplicada, los datos antes y después (con numeradores, denominadores y períodos exactos), las desviaciones respecto al plan original, las limitaciones del análisis y las recomendaciones de sostenibilidad.',
          'Diferenciar con honestidad entre una correlación observada y causalidad demostrada otorga rigor técnico y credibilidad frente a jefaturas y equipos clínicos.',
        ],
      ],
      table: {
        caption: 'Secciones esenciales de un informe de cierre',
        rows: [
          ['Sección', 'Contenido central', 'Error a evitar'],
          ['Resumen ejecutivo', 'Problema, acción, resultado clave y conclusión en 1 página', 'Extenderse en detalles sin mostrar resultado'],
          ['Resultados cuantitativos', 'Tablas con n/N, % y período comparado', 'Presentar porcentajes aislados sin base'],
          ['Limitaciones y lecciones', 'Sesgos, factores externos y barreras encontradas', 'Ocultar resultados negativos o parciales'],
        ],
      },
      examples: [
        ['Presentación honesta de un resultado parcial', ['La meta era bajar errores de 12 % a 4 % y se logró bajar a 7 %.', 'El informe documenta la mejora real (5 puntos porcentuales), analiza por qué no se alcanzó el 4 % y propone el siguiente ciclo PDSA.', 'Los datos incompletos o negativos son tan valiosos como los éxitos.']],
      ],
      applicationCase: {
        title: 'Conclusión exagerada sin grupo control',
        context: 'Tras un taller de capacitación disminuyen las dudas en mesón durante un mes de menor demanda.',
        analysis: 'La caída de volumen estacional puede explicar parte o todo el cambio.',
        decision: 'Señalar explícitamente la limitación temporal y monitorear indicadores normalizados por cada 100 atenciones.',
      },
      commonErrors: [
        ['Omitir los datos negativos o intentos fallidos del piloto', 'Empobrece el aprendizaje organizacional y resta integridad al informe.'],
        ['No definir cómo se mantendrá la mejora tras terminar el proyecto', 'Sin estandarización, el proceso suele volver al hábito antiguo.'],
      ],
      practice: [
        ['¿Por qué debe incluirse el tamaño de la muestra (n/N) al reportar porcentajes?', 'Permite evaluar la estabilidad y relevancia real del cambio observado.'],
        ['¿Qué distingue una recomendación sostenible de una conclusión vaga?', 'Incorporar actualización de procedimiento, capacitación periódica y responsable de monitoreo continuo.'],
      ],
      unitSummary: 'Un informe riguroso comunica hallazgos con numerador/denominador, reconoce limitaciones con transparencia y deja un plan de sostenibilidad.',
      sources: [['SQUIRE · Standards for Quality Improvement Reporting', 'https://www.squire-statement.org/']],
    },
    'Indicadores de mejora': {
      sections: [
        [
          'Indicadores de estructura, proceso, resultado y equilibrio',
          'En calidad sanitaria (modelo Donabedian) se miden tres dominios complementarios: estructura (recursos, normas, equipos), proceso (si el paso clave realmente se cumplió, ej. % de recetas con doble chequeo) y resultado (efecto final, ej. tasa de errores que llegan al paciente). Se añaden indicadores de equilibrio para vigilar efectos secundarios indeseados (ej. tiempo de espera).',
        ],
      ],
      table: {
        caption: 'Familias de indicadores en proyectos de farmacia',
        rows: [
          ['Tipo', 'Ejemplo práctico', 'Pregunta que responde'],
          ['Proceso', '% de lotes recibidos con registro completo', '¿Estamos ejecutando bien la nueva práctica?'],
          ['Resultado', 'N° de discrepancias / 100 entregas', '¿Mejoró realmente el problema?'],
          ['Equilibrio', 'Tiempo promedio de espera en mesón', '¿La mejora generó un problema nuevo en otra área?'],
        ],
      },
      examples: [
        ['Interpretación de indicador de equilibrio', ['Al añadir doble chequeo manual, los errores bajan de 3 % a 0,5 %, pero el tiempo de espera sube de 6 a 18 minutos.', 'El indicador de equilibrio detecta una sobrecarga de flujo.', 'Se rediseña el chequeo para medicamentos de alto riesgo y escaneo automático en el resto.']],
      ],
      applicationCase: {
        title: 'Medición inconsistente entre dos turnos',
        context: 'El turno mañana cuenta solo errores graves y el turno tarde cuenta también cuasi-errores.',
        analysis: 'Sin una definición operativa idéntica, las tasas no son comparables.',
        decision: 'Redactar una ficha técnica única de indicador definiendo exactamente qué cuenta en numerador y denominador.',
      },
      commonErrors: [
        ['Medir solo resultado sin verificar si el proceso se aplicó', 'No permite saber si falló la idea o falló la ejecución.'],
        ['Olvidar indicadores de equilibrio', 'Una mejora local puede deteriorar tiempos de espera o carga laboral en otro punto.'],
      ],
      practice: [
        ['¿Qué aporta un indicador de equilibrio?', 'Detecta consecuencias no deseadas introducidas por el cambio en otras áreas del servicio.'],
        ['En 40 registros, 8 están incompletos. ¿Cuál es el porcentaje de completitud?', '(32 / 40) × 100 = 80 %.'],
      ],
      unitSummary: 'Combinar indicadores de proceso, resultado y equilibrio con definiciones operativas idénticas garantiza evaluaciones justas y completas.',
      sources: [['IHI · Quality Improvement Essentials', 'https://www.ihi.org/resources/Pages/HowtoImprove/default.aspx']],
    },
    'Plan de intervención': {
      sections: [
        [
          'Ciclos PDSA (Planificar–Hacer–Estudiar–Actuar)',
          'Los cambios sostenibles rara vez aciertan al 100 % en el primer intento. El ciclo PDSA permite diseñar una prueba pequeña (Plan), ejecutarla y recopilar datos (Do), comparar lo observado con la predicción (Study) y decidir adoptar, adaptar o abandonar el cambio (Act) antes de escalar.',
        ],
      ],
      table: {
        caption: 'Aplicación de un ciclo PDSA en dispensación',
        rows: [
          ['Etapa', 'Acción concreta', 'Evidencia generada'],
          ['Plan (Planificar)', 'Definir prueba en 1 turno con nueva ficha de verificación', 'Objetivo, responsables y métricas'],
          ['Do (Hacer)', 'Ejecutar durante 5 días y anotar obstáculos reales', 'Datos brutos y observaciones de campo'],
          ['Study / Act', 'Analizar % de cumplimiento y decidir ajuste o adopción', 'Decisión documentada y nuevo ciclo'],
        ],
      },
      examples: [
        ['Adaptación ágil tras prueba piloto', ['Un checklist de 22 ítems toma demasiado tiempo y el equipo lo omite.', 'En la fase Study se reduce a los 6 puntos críticos de mayor riesgo.', 'En el segundo ciclo la adherencia sube del 40 % al 95 %.']],
      ],
      applicationCase: {
        title: 'Escalamiento prematuro sin revisar datos del piloto',
        context: 'Se ordena imponer un nuevo formulario en cinco sucursales sin analizar el resultado de la primera prueba.',
        analysis: 'Replicar un diseño con errores multiplica retrabajo y frustración del equipo.',
        decision: 'Completar la etapa Study, corregir fallas con retroalimentación real y recién entonces planificar el despliegue gradual.',
      },
      commonErrors: [
        ['Saltarse la fase Study («estudiar» los datos) por prisa', 'Sin analizar la evidencia no hay aprendizaje real entre un ciclo y el siguiente.'],
        ['Diseñar listas interminables imposibles de usar bajo presión', 'Simplicidad y foco en puntos críticos elevan el cumplimiento real.'],
      ],
      practice: [
        ['¿Qué tres decisiones posibles siguen a la etapa Study de un ciclo PDSA?', 'Adoptar el cambio, adaptarlo y volver a probarlo, o abandonarlo si no funcionó.'],
        ['¿Por qué una intervención breve y bien integrada en el flujo supera a un manual extenso?', 'Porque disminuye fricción operativa y facilita adherencia sostenida.'],
      ],
      unitSummary: 'Los ciclos PDSA transforman una idea en una intervención probada, ajustada a la realidad local y lista para escalarse con evidencia.',
      sources: [['IHI · Science of Improvement: PDSA', 'https://www.ihi.org/resources/Pages/HowtoImprove/ScienceofImprovementTestingChanges.aspx']],
    },
  },
  titulacion: {
    'Pregunta y alcance': {
      sections: [
        [
          'Del tema amplio a la pregunta estructurada',
          'Un trabajo de titulación sólido acota un tema general («errores de medicación») a una pregunta concreta, factible en el tiempo disponible, éticamente viable y respondible con datos accesibles. Estructuras como PICO (Población, Intervención, Comparación, Resultado) o PCC (Población, Concepto, Contexto) ayudan a evitar objetivos vagos o desmedidos.',
        ],
      ],
      table: {
        caption: 'Ejemplo de acotación progresiva de un tema de titulación',
        rows: [
          ['Nivel', 'Enunciado', 'Viabilidad'],
          ['Tema general', 'Seguridad en farmacias de Chile', 'Demasiado amplio'],
          ['Enfoque intermedio', 'Errores de rotulación en farmacia comunitaria', 'Aún sin población ni periodo'],
          ['Pregunta acotada', '¿Qué tipos de discrepancias de rotulación se registran en las recepciones de la unidad X durante un trimestre?', 'Factible, medible y específica'],
        ],
      },
      examples: [
        ['Chequeo de factibilidad FINER', ['Un estudiante evalúa si cuenta con permiso institucional, acceso a registros anonimizados y tiempo suficiente.', 'Si falta acceso ético o tiempo para datos primarios, replantea a una revisión bibliográfica estructurada.', 'El alcance se ajusta antes de iniciar la redacción.']],
      ],
      applicationCase: {
        title: 'Planteamiento de una intervención clínica fuera del rol TENS',
        context: 'Una propuesta busca modificar dosis de pacientes para evaluar su respuesta clínica.',
        analysis: 'Una modificación terapéutica excede las competencias técnicas y exige protocolos éticos y supervisión médica avanzada.',
        decision: 'Reorientar la pregunta hacia procesos de calidad, trazabilidad, educación informativa o revisión documental dentro del ámbito competencial.',
      },
      commonErrors: [
        ['Elegir una pregunta imposible de responder con los datos disponibles', 'Verifica disponibilidad real de fuentes antes de aprobar el anteproyecto.'],
        ['No declarar explícitamente qué queda fuera del alcance', 'Delimitar exclusiones protege el foco metodológico del trabajo.'],
      ],
      practice: [
        ['¿Qué elementos incluye la estructura PCC para revisiones o estudios descriptivos?', 'Población, Concepto y Contexto.'],
        ['¿Por qué es obligatorio comprobar la factibilidad ética y de datos al inicio?', 'Porque evita proyectos estancados o que vulneren normas de investigación y competencias profesionales.'],
      ],
      unitSummary: 'Una buena pregunta de titulación es clara, acotada, coherente con el perfil técnico y respaldada por acceso ético y real a fuentes.',
      sources: [['NCBI · Formulating Research Questions', 'https://www.ncbi.nlm.nih.gov/books/']],
    },
    'Método y ética': {
      sections: [
        [
          'Coherencia metodológica e integridad científica',
          'El diseño (descriptivo, observacional, mejora de calidad, revisión narrativa o sistemática) debe responder directamente a la pregunta planteada. Toda recolección de información exige criterios claros de inclusión y exclusión, fuentes verificables y resguardo estricto de confidencialidad.',
          'En Chile, la investigación que involucra seres humanos o datos personales de salud requiere observar la Ley 20.120, la Ley 20.584 y la evaluación por Comité Ético Científico cuando corresponda. En trabajos académicos, el plagio, la fabricación de datos o la omisión de fuentes constituyen faltas graves de integridad.',
        ],
      ],
      table: {
        caption: 'Principios éticos y metodológicos obligatorios',
        rows: [
          ['Principio', 'Aplicación en el trabajo de titulación', 'Conducta prohibida'],
          ['Confidencialidad', 'Anonimizar nombres, RUT, fichas o datos identificables', 'Incluir fotos de recetas reales con datos personales'],
          ['Honestidad intelectual', 'Citar todas las fuentes con fecha y referencia verificable', 'Copiar texto sin cita o inventar referencias'],
          ['Trazabilidad de datos', 'Conservar planillas limpias y reglas de cálculo', 'Manipular o borrar datos atípicos sin justificación'],
        ],
      },
      examples: [
        ['Anonimización correcta de una base de recetas', ['Se reemplaza nombre y RUT por códigos correlativos (R-001, R-002).', 'La planilla analizada no permite identificar a ninguna persona.', 'Se conserva respaldo de autorización institucional si se usaron datos reales.']],
      ],
      applicationCase: {
        title: 'Uso responsable de fuentes digitales',
        context: 'Un estudiante encuentra una estadística interesante en un blog sin autor ni referencia original.',
        analysis: 'Citar fuentes secundarias no verificadas propaga errores y debilita el sustento científico del informe.',
        decision: 'Rastrear la publicación primaria oficial (MINSAL, ISP, OMS, artículo revisado por pares); si no existe respaldo verificable, descartar el dato.',
      },
      commonErrors: [
        ['Confundir «revisión informal» con revisión sistemática', 'Una revisión sistemática exige protocolo reproducible, múltiples bases y criterios documentados.'],
        ['No declarar conflictos de interés o limitaciones del muestreo', 'La transparencia ética fortalece la credibilidad del trabajo.'],
      ],
      practice: [
        ['¿Qué tres faltas graves vulneran la integridad científica?', 'Plagio, falsificación/manipulación de resultados y fabricación de datos o referencias inexistentes.'],
        ['¿Por qué no deben aparecer fotografías de recetas reales con RUT o nombre en un anexo?', 'Porque vulnera la confidencialidad legal de los datos sensibles de salud (Ley 20.584).'],
      ],
      unitSummary: 'El método riguroso asegura reproducibilidad, mientras la ética resguarda confidencialidad, citación honesta y trazabilidad real de cada dato.',
      sources: [['BCN · Ley 20.120 Investigación Científica en Seres Humanos', 'https://www.bcn.cl/leychile/navegar?idNorma=253478'], ['BCN · Ley 20.584', 'https://www.bcn.cl/leychile/navegar?idNorma=1039348']],
    },
    'Informe y defensa': {
      sections: [
        [
          'Redacción académica clara y defensa argumentada',
          'Un informe de titulación mantiene hilo conductor entre título, pregunta, objetivos, metodología, resultados, discusión y conclusiones: cada conclusión debe responder exactamente a un objetivo planteado y sustentarse en los resultados mostrados, sin introducir afirmaciones sin respaldo.',
          'Durante la defensa oral, responder con serenidad implica distinguir qué demuestran tus datos, qué permanece como hipótesis y cuáles son las limitaciones reconocidas del trabajo.',
        ],
      ],
      table: {
        caption: 'Verificación de coherencia antes de entregar el informe final',
        rows: [
          ['Cruce lógico', 'Qué comprobar', 'Alerta frecuente'],
          ['Objetivo ↔ Resultado', 'Cada objetivo tiene al menos un dato o hallazgo asociado', 'Objetivos redactados que nunca se midieron'],
          ['Resultado ↔ Conclusión', 'Las conclusiones no exageran el alcance de los datos', 'Afirmar causalidad cuando el diseño fue descriptivo'],
          ['Texto ↔ Bibliografía', 'Todas las citas internas figuran en la lista final y viceversa', 'Referencias inventadas o sin fecha de consulta'],
        ],
      },
      examples: [
        ['Respuesta sólida ante una pregunta difícil de comisión', ['Un evaluador señala una limitación del tamaño muestral.', 'En lugar de ponerse a la defensiva, se reconoce la limitación, se explica qué sí permiten concluir los datos y se propone cómo ampliarlo en un estudio futuro.', 'La honestidad metodológica demuestra madurez profesional.']],
      ],
      applicationCase: {
        title: 'Gráfico engañoso con eje truncado',
        context: 'Una presentación recorta el eje vertical entre 88 % y 92 % haciendo parecer que una variación de 1 % fue un salto enorme.',
        analysis: 'Truncar ejes en gráficos de barras distorsiona la percepción proporcional del lector.',
        decision: 'Ajustar el eje desde cero en gráficos de barras, incluir etiqueta de n/N y describir el cambio real con exactitud.',
      },
      commonErrors: [
        ['Introducir hallazgos nuevos en la sección de conclusiones', 'Toda evidencia debe presentarse primero en Resultados y analizarse en Discusión.'],
        ['Leer textualmente diapositivas saturadas de párrafos durante la defensa', 'Usa apoyos visuales sintéticos y explica las ideas con dominio propio.'],
      ],
      practice: [
        ['¿Qué regla rige la relación entre objetivos específicos y conclusiones?', 'Cada conclusión debe derivarse de resultados que respondan a los objetivos previamente formulados, sin exagerar el alcance.'],
        ['¿Cómo se responde profesionalmente si se desconoce un dato específico en la defensa?', 'Reconociendo con transparencia el límite del alcance del trabajo e indicando cómo se verificaría en fuente oficial.'],
      ],
      unitSummary: 'Una defensa sólida refleja coherencia entre pregunta, método y conclusiones, gráficos honestos y reconocimiento transparente de las limitaciones.',
      sources: [['NCBI · Scientific Writing Guidance', 'https://www.ncbi.nlm.nih.gov/books/']],
    },
  },
  integracion: {
    'Recepción y trazabilidad de un pedido': {
      sections: [
        [
          'Integración de logística, normativa y calidad en un único evento',
          'En la práctica real nunca se aplica una sola asignatura aislada. Recibir un pedido mixto (medicamentos refrigerados, controlados e insumos estériles) exige activar simultáneamente control documental en tres vías, verificación de temperatura (cadena de frío), custodia normativa (D.S. 404/405), revisión de barrera estéril, registro de lotes/vencimientos y segregación en cuarentena ante cualquier anomalía.',
        ],
      ],
      table: {
        caption: 'Mapa integrado de verificaciones según tipo de ítem recibido',
        rows: [
          ['Ítem recibido', 'Control prioritario', 'Normativa / criterio articulado'],
          ['Biológico / vacuna', 'Temperatura continua 2–8 °C y datalogger', 'Norma de cadena de frío MINSAL'],
          ['Psicotrópico / estupefaciente', 'Guía, lote, sellos y libro de control legal', 'D.S. 404 / D.S. 405'],
          ['Insumo estéril', 'Integridad de empaque, vencimiento y modelo', 'ANDID / barrera estéril'],
        ],
      },
      examples: [
        ['Priorización de descarga en entrega mixta', ['Llega simultáneamente un pedido con cajas de algodón y una conservadora con insulinas.', 'Se prioriza inmediatamente el control e ingreso refrigerado de la cadena de frío antes que insumos secos no sensibles.', 'La secuencia protege primero los productos termolábiles críticos.']],
      ],
      applicationCase: {
        title: 'Tres incidencias simultáneas en una misma factura',
        context: 'En un pedido mixto falta una caja de controlados, un insumo estéril llega roto y la conservadora carece de gráfico térmico.',
        analysis: 'Cada hallazgo exige su propia acción de trazabilidad y no debe mezclarse en una sola nota ambigua.',
        decision: 'Documentar por separado cada lote/ítem, mantener refrigerados en cuarentena, segregar insumo roto, reportar faltante de controlado al director técnico y retener pago completo hasta conciliación.',
      },
      commonErrors: [
        ['Desempacar primero los productos grandes y dejar la cadena de frío al final', 'Aumenta innecesariamente el riesgo de excursión térmica.'],
        ['Firmar conformidad global cuando solo una parte del pedido fue conforme', 'Detalla exactamente qué ítems se aprueban y cuáles quedan en observación.'],
      ],
      practice: [
        ['En una recepción mixta con insumos secos y vacunas, ¿qué debe verificarse y almacenarse primero?', 'Los productos de cadena de frío (vacunas/biológicos), para minimizar exposición fuera de rango térmico.'],
        ['¿Qué tres estados posibles asignas al cerrar la revisión de un pedido con discrepancias parciales?', 'Liberado/disponible (conformes), cuarentena (pendientes de verificación térmica o documental) y rechazado (daño confirmado).'],
      ],
      unitSummary: 'Integrar logística, normativa y bioseguridad permite priorizar riesgos críticos y documentar cada anomalía con precisión de lote.',
      sources: [['OMS · Good Storage and Distribution Practices', 'https://www.who.int/publications/i/item/9789240014510'], ['BCN · D.S. 466', 'https://www.bcn.cl/leychile/navegar?idNorma=13613']],
    },
    'Dispensación con discrepancia': {
      sections: [
        [
          'Resolución coordinada entre receta, comunicación y ley',
          'Cuando una receta presenta inconsistencia (dosis atípica, posible interacción, duplicación terapéutica o falta de dato legal), se articulan farmacología, dispensación, ética y comunicación respetuosa. El objetivo es proteger al paciente sin culpar al prescriptor ni alarmar innecesariamente al usuario.',
        ],
      ],
      table: {
        caption: 'Secuencia integrada ante discrepancia en dispensación',
        rows: [
          ['Paso', 'Acción', 'Competencia'],
          ['1. Detener y verificar', 'Revisar receta original, ficha ISP e historial disponible', 'TENS / QF'],
          ['2. Escalar', 'Comunicar hechos precisos al químico farmacéutico', 'TENS → QF'],
          ['3. Resolver y registrar', 'Aclaración documentada con prescriptor y orientación clara al usuario', 'QF / Equipo'],
        ],
      },
      examples: [
        ['Gestión calmada de espera durante aclaración', ['Una receta tiene una concentración poco habitual y se requiere contactar al prescriptor.', 'En vez de despachar por apuro o criticar la receta, se explica con empatía: «Queremos confirmar un detalle con su médico para asegurar que reciba exactamente lo indicado».', 'La transparencia fortalece la confianza del usuario.']],
      ],
      applicationCase: {
        title: 'Duplicidad de principio activo con distinta marca comercial',
        context: 'Un usuario trae una receta nueva que incluye un medicamento idéntico (en principio activo) al que ya retira mensualmente con otro nombre comercial.',
        analysis: 'Despachar ambos sin revisión duplicaría dosis y elevaría el riesgo de toxicidad.',
        decision: 'Cruzar principios activos (no solo marcas), detener entrega y derivar al químico farmacéutico para confirmar si reemplaza o suspende el anterior.',
      },
      commonErrors: [
        ['Hablar mal del prescriptor frente al paciente al detectar una duda', 'Socava la adherencia; comunica de forma neutra y centrada en la seguridad.'],
        ['Despachar una dosis dudosa «para no hacer esperar»', 'La seguridad clínica prevalece siempre sobre la rapidez del mesón.'],
      ],
      practice: [
        ['¿Cómo se explica al paciente una pausa por verificación sin generar desconfianza?', 'Indicando con calma y respeto que se está confirmando un dato para asegurar su seguridad antes de entregar el medicamento.'],
        ['¿Qué nunca debe hacerse si un principio activo aparece duplicado con dos marcas?', 'Entregar ambos sin aclaración y validación del químico farmacéutico / prescriptor.'],
      ],
      unitSummary: 'Resolver discrepancias con calma, revisión técnica y escalamiento oportuno articula farmacología, normativa y trato humano.',
      sources: [['BCN · D.S. 466', 'https://www.bcn.cl/leychile/navegar?idNorma=13613'], ['WHO · Medication Safety', 'https://www.who.int/teams/integrated-health-services/patient-safety']],
    },
    'Cadena de frío y contingencia': {
      sections: [
        [
          'Ejecución integral del plan de contingencia térmica',
          'Ante falla de equipo o corte eléctrico, la respuesta integrada abarca: confirmar si el suministro alternativo (generador) operó, minimizar apertura de puertas, activar cajas térmicas calificadas con unidades refrigerantes acondicionadas (evitando contacto directo que congele), trasladar bajo registro continuo, etiquetar cuarentena si hubo excursión y documentar tiempos exactos para evaluación técnica.',
        ],
      ],
      table: {
        caption: 'Checklist de acción rápida ante corte eléctrico en cadena de frío',
        rows: [
          ['Momento', 'Medida clave', 'Registro obligatorio'],
          ['Inicio del evento', 'Mantener puerta cerrada y verificar autonomía', 'Hora exacta y temperatura inicial'],
          ['Si se prolonga', 'Traspaso ordenado a equipo con respaldo o caja térmica validada', 'Lotes trasladados y ubicación nueva'],
          ['Cierre', 'Evaluar gráfica térmica completa antes de liberar stock', 'Dictamen firmado del responsable'],
        ],
      },
      examples: [
        ['Acondicionamiento seguro de geles refrigerantes', ['Se sacan packs directamente del congelador (−18 °C) y se apoyan contra cajas de vacunas.', 'Eso puede congelar accidentalmente las vacunas adyacentes.', 'Deben seguir el protocolo de acondicionamiento previo y usar separadores físicos conforme a la norma.']],
      ],
      applicationCase: {
        title: 'Reposición automática del servicio sin revisar alerta',
        context: 'La luz volvió durante la madrugada y el refrigerador marca 5 °C en la mañana.',
        analysis: 'Sin leer el historial de máxima/mínima o datalogger no se puede saber cuánto tiempo estuvo sobre 8 °C.',
        decision: 'Descargar e inspeccionar la curva completa, segregar los lotes expuestos si hubo excursión y esperar resolución autorizada.',
      },
      commonErrors: [
        ['Abrir repetidamente el refrigerador «para ver si ya subió la temperatura»', 'Cada apertura acelera drásticamente la pérdida de frío interno.'],
        ['Colocar biológicos en contacto directo con hielo congelado', 'Puede provocar congelación irreversible.'],
      ],
      practice: [
        ['¿Cuál es la primera medida física inmediata en el refrigerador ante un corte de energía?', 'Mantener la puerta cerrada y registrar hora y temperatura antes de decidir el traslado según plan de contingencia.'],
        ['¿Por qué no deben tocar los frascos directamente un pack recién sacado del congelador?', 'Por riesgo de congelación local irreversible del biológico o vacuna.'],
      ],
      unitSummary: 'Un plan de contingencia térmica eficaz se ensaya antes de necesitarlo y combina preservación física, registro continuo y liberación basada en evidencia.',
      sources: [['MINSAL · Cadena de Frío', 'https://www.minsal.cl/']],
    },
    'Seguridad y notificación': {
      sections: [
        [
          'Articulación entre farmacovigilancia, tecnovigilancia y calidad interna',
          'Según la naturaleza del hallazgo corresponde activar canales complementarios: sospecha de RAM → Farmacovigilancia (ISP/ANAMED); falla de dispositivo → Tecnovigilancia (ISP/ANDID); defecto de calidad de lote → Alerta de calidad/retiro; cuasi-error o incidente de proceso → Sistema interno de seguridad del paciente. Todos comparten el mismo estándar: hechos objetivos, confidencialidad, trazabilidad y cultura no punitiva.',
        ],
      ],
      table: {
        caption: 'Ruteo correcto según tipo de evento',
        rows: [
          ['Evento observado', 'Canal principal', 'Dato crítico a preservar'],
          ['Reacción adversa a fármaco', 'Farmacovigilancia (QF → ISP)', 'Producto, lote, cronología y evolución'],
          ['Rotura/falla de dispositivo', 'Tecnovigilancia (ANDID/ISP)', 'Modelo, lote/serie y unidad conservada'],
          ['Error de selección sin daño', 'Reporte interno de incidentes', 'Barrera que detectó y factores del entorno'],
        ],
      },
      examples: [
        ['Separación de eventos simultáneos en un mismo caso', ['Un medicamento presenta precipitado inesperado y un paciente reporta náuseas tras recibirlo.', 'Se conserva el envase con lote para reporte de calidad y se documenta la sospecha clínica para farmacovigilancia.', 'Ambos canales se complementan sin omitir ninguno.']],
      ],
      applicationCase: {
        title: 'Resistencia a reportar por temor a sanción',
        context: 'Un practicante oculta un cuasi-error de pesada porque teme recibir una mala evaluación.',
        analysis: 'El silencio perpetúa el riesgo para futuros pacientes y destruye la cultura de seguridad.',
        decision: 'Reforzar el enfoque de cultura justa, agradecer la detección oportuna y revisar la barrera (ej. calibración o distracción) junto al equipo.',
      },
      commonErrors: [
        ['Mezclar reclamo de atención comercial con reporte sanitario de RAM o calidad', 'Los eventos sanitarios requieren evaluación técnica formal y oportuna.'],
        ['Identificar datos personales completos en un informe interno difundido al equipo', 'Los resúmenes de aprendizaje se anonimizan siempre.'],
      ],
      practice: [
        ['¿Qué canal corresponde activar ante una falla mecánica repetida de un equipo de infusión?', 'Tecnovigilancia (ISP / ANDID) y reporte interno de calidad.'],
        ['¿Qué rasgo comparten una buena notificación de RAM, de tecnovigilancia y de incidente interno?', 'Descripción factual, trazabilidad de producto/lote, confidencialidad y ausencia de juicios culpabilizadores.'],
      ],
      unitSummary: 'Enrutar cada hallazgo al canal correcto (farmacovigilancia, tecnovigilancia, calidad o incidente interno) transforma fallas individuales en protección colectiva.',
      sources: [['ISP Chile · Farmacovigilancia y Tecnovigilancia', 'https://www.ispch.cl/']],
    },
    'Proyecto de mejora integrado': {
      sections: [
        [
          'Síntesis de los cuatro semestres en un proyecto real',
          'El proyecto integrador reúne todas las áreas de la malla: diagnóstico con datos e indicadores, fundamento farmacológico/normativo, planificación de riesgos, intervención PDSA, evaluación de resultados y ética/comunicación en la defensa. Es el puente directo entre el estudio modular y el desempeño responsable en campo clínico o farmacia comunitaria.',
        ],
      ],
      table: {
        caption: 'Checklist de integración curricular',
        rows: [
          ['Dimensión', 'Evidencia esperada en el proyecto', 'Semestres que articula'],
          ['Base científica y legal', 'Sustento técnico actualizado (ISP/MINSAL/BCN)', 'Semestres 1 y 2'],
          ['Gestión y procesos', 'Indicadores, trazabilidad, costos o logística', 'Semestre 3'],
          ['Evaluación y ética', 'Resultados n/N, limitaciones y confidencialidad', 'Semestre 4'],
        ],
      },
      examples: [
        ['Integración de reducción de errores LASA con indicador y normativa', ['Se audita almacenamiento, se separan 12 pares LASA, se mide tasa basal y posterior por cada 100 recetas y se documenta el protocolo según D.S. 466.', 'El proyecto articula calidad, legislación, logística y comunicación en una sola propuesta verificable.']],
      ],
      applicationCase: {
        title: 'Alcance desmedido en el último mes de práctica',
        context: 'Un equipo intenta rediseñar toda la bodega, dispensación y farmacia magistral al mismo tiempo.',
        analysis: 'Dividir esfuerzos impide completar mediciones sólidas y cierra el proyecto sin resultados evaluables.',
        decision: 'Priorizar un único problema de alto impacto, cerrar su ciclo PDSA completo con evidencia y dejar el resto como recomendaciones futuras.',
      },
      commonErrors: [
        ['Presentar solo una propuesta en papel sin haber probado ni medido nada', 'Al menos un ciclo piloto o auditoría basal aporta realismo y rigor técnico.'],
        ['Desconectar las recomendaciones del rol técnico y marco legal real', 'Las propuestas deben ser viables dentro de la normativa sanitaria vigente.'],
      ],
      practice: [
        ['¿Qué distingue un proyecto integrador sólido de un resumen teórico?', 'Que conecta diagnóstico real medido, sustento técnico/legal, acción piloto, indicador evaluado y plan sostenible.'],
        ['¿Qué debe hacerse si el tiempo resulta corto para abordar tres problemas distintos?', 'Acotar a uno prioritario y desarrollarlo con profundidad y evidencia verificable.'],
      ],
      unitSummary: 'El proyecto integrador demuestra capacidad de unir ciencia, normativa, logística, calidad y ética en una mejora tangible, acotada y medible.',
      sources: [['SQUIRE · Reporting Guidelines', 'https://www.squire-statement.org/'], ['WHO · Quality Improvement', 'https://www.who.int/teams/integrated-health-services/quality']],
    },
  },
  farmacoterapia: {
    'Anticoagulantes y antiagregantes': {
      sections: [
        [
          'Diferencia entre anticoagulantes y antiagregantes plaquetarios',
          'Los antiagregantes (ej. ácido acetilsalicílico en baja dosis, clopidogrel) inhiben la activación o agregación de plaquetas (relevantes en trombosis arterial); los anticoagulantes (warfarina, heparinas, anticoagulantes orales directos como apixabán o rivaroxabán) interfieren con la cascada de coagulación (fibrina). Son medicamentos de alto riesgo por hemorragia grave.',
          'La warfarina exige control periódico de INR y presenta interacciones amplias con alimentos ricos en vitamina K, antibióticos, antifúngicos y AINE. Los ACOD no requieren INR rutinario, pero dependen de función renal, peso/edad e interacciones por P-gp/CYP3A4.',
        ],
      ],
      table: {
        caption: 'Alertas prácticas de seguridad en antitrombóticos',
        rows: [
          ['Grupo', 'Ejemplos', 'Señal crítica de vigilancia'],
          ['Antiagregantes', 'AAS, clopidogrel', 'No duplicar con AINE; vigilar sangrado digestivo'],
          ['Antagonista vitamina K', 'Warfarina', 'Control INR; estabilidad de dieta verde e interacciones'],
          ['ACOD', 'Apixabán, rivaroxabán, dabigatrán', 'Adherencia estricta, función renal y signos de sangrado'],
        ],
      },
      examples: [['Reconocimiento de signos de sangrado mayor', ['Un usuario anticoagulado refiere heces negras alquitranadas (melena) y mareo.', 'Son signos compatibles con hemorragia digestiva.', 'Derivación inmediata a servicio de urgencias; jamás indicar esperar o suspender por cuenta propia sin valoración urgente.']]],
      applicationCase: { title: 'Automedicación analgésica en usuario anticoagulado', context: 'Una persona en tratamiento con rivaroxabán solicita ketoprofeno o ibuprofeno de venta libre.', analysis: 'Suma riesgo hemorrágico gastrointestinal y sistémico.', decision: 'No sugerir AINE; advertir el riesgo y derivar al químico farmacéutico o médico tratante.' },
      commonErrors: [['Creer que los ACOD «no tienen interacciones ni requieren control»', 'Pueden interactuar vía P-gp/CYP3A4 y requieren seguimiento renal y clínico periódico.'], ['Indicar eliminar completamente verduras verdes con warfarina', 'Lo clave suele ser mantener una ingesta estable y consistente, no cero vitamina K, según pauta médica.']],
      practice: [['¿Qué diferencia a un antiagregante de un anticoagulante?', 'El antiagregante inhibe plaquetas; el anticoagulante bloquea factores de la cascada de coagulación.'], ['¿Qué signo digestivo constituye bandera roja de sangrado en anticoagulados?', 'Heces negras/alquitranadas (melena), vómitos con sangre o mareo intenso con palidez.']],
      unitSummary: 'Los antitrombóticos exigen vigilancia activa de interacciones (AINE, antibióticos, fitoterapéuticos), adherencia estricta y derivación urgente ante signos de sangrado.',
      sources: [['MedlinePlus · Anticoagulantes', 'https://medlineplus.gov/spanish/bloodthinners.html']],
    },
    Antihistamínicos: {
      sections: [
        ['Primera frente a segunda generación', 'Los antihistamínicos H1 de primera generación (ej. clorfenamina, difenhidramina) atraviesan fácilmente la barrera hematoencefálica y causan sedación marcada y efectos anticolinérgicos (sequedad bucal, retención urinaria, riesgo de caídas en mayores). Los de segunda generación (ej. cetirizina, loratadina, fexofenadina) penetran mínimamente el SNC y ofrecen menor sedación.'],
      ],
      table: {
        caption: 'Comparación práctica entre generaciones de antihistamínicos H1',
        rows: [
          ['Característica', 'Primera generación', 'Segunda generación'],
          ['Sedación / alerta', 'Alta (riesgo al conducir)', 'Baja (variable según molécula y dosis)'],
          ['Efecto anticolinérgico', 'Frecuente', 'Mínimo'],
          ['Uso en personas mayores', 'Evitar en lo posible (criterios de seguridad)', 'Generalmente preferibles si están indicados'],
        ],
      },
      examples: [['Advertencia en conducción de maquinaria', ['Un conductor compra clorfenamina por rinitis alérgica.', 'La somnolencia reduce reflejos incluso antes de percibirse.', 'Advertir el riesgo de sedación y derivar al químico farmacéutico para valorar opciones no sedantes.']]],
      applicationCase: { title: 'Antihistamínico como única medida ante anafilaxia', context: 'Un usuario con ronchas y dificultad para respirar pide un antihistamínico oral.', analysis: 'El antihistamínico tarda en actuar y no revierte broncoespasmo ni hipotensión de anafilaxia.', decision: 'Priorizar activación inmediata de urgencias médicas (131) sin sustituir la atención por un antialérgico oral.' },
      commonErrors: [['Asumir que «alergia grave» se trata solo con antihistamínico', 'La anafilaxia es emergencia vital.'], ['Usar antihistamínicos sedantes como inductor rutinario de sueño en mayores', 'Eleva riesgo de caídas, confusión y retención urinaria.']],
      practice: [['¿Por qué los antihistamínicos de primera generación producen más somnolencia?', 'Porque son más lipofílicos y atraviesan con facilidad la barrera hematoencefálica bloqueando receptores H1 centrales.'], ['¿Qué efecto anticolinérgico preocupa en adultos mayores?', 'Confusión, caídas, visión borrosa, estreñimiento y retención urinaria.']],
      unitSummary: 'Diferenciar primera y segunda generación evita sedación innecesaria, caídas en personas mayores y falsas seguridades frente a urgencias alérgicas.',
      sources: [['MedlinePlus · Antihistamínicos', 'https://medlineplus.gov/spanish/ency/patientinstructions/000549.htm']],
    },
    'Antidepresivos y señales de seguridad': {
      sections: [
        ['Latencia, discontinuación y señales de alarma', 'Los antidepresivos (ISRS, IRSN, tricíclicos) requieren generalmente 2 a 6 semanas para manifestar su respuesta clínica completa, mientras ciertos efectos iniciales (náuseas, inquietud o somnolencia) aparecen en los primeros días. La suspensión brusca puede desencadenar mareos, parestesias, irritabilidad e insomnio.', 'En casos raros o ante interacciones serotoninérgicas (ej. tramadol, triptanes, hierba de San Juan, linezolid) puede aparecer síndrome serotoninérgico (agitación, fiebre, temblor, clonus, rigidez).'],
      ],
      table: {
        caption: 'Señales de seguimiento en terapia antidepresiva',
        rows: [
          ['Señal', 'Posible significado', 'Conducta'],
          ['Sin mejoría a los 4 días', 'Latencia terapéutica habitual', 'Reforzar continuidad según indicación y controles'],
          ['Agitación, fiebre y rigidez', 'Posible síndrome serotoninérgico', 'Derivación urgente inmediata'],
          ['Ideación autolesiva nueva o empeorada', 'Alerta de seguridad prioritaria', 'Atención médica inmediata y acompañamiento'],
        ],
      },
      examples: [['Interacción con suplemento natural', ['Un usuario en tratamiento con sertralina consulta por añadir hierba de San Juan.', 'Ambos elevan serotonina y además la hierba induce enzimas CYP.', 'Se advierte el riesgo y se deriva al químico farmacéutico y médico.']]],
      applicationCase: { title: 'Interrupción por sentirse mejor al mes', context: 'Un paciente decide dejar su antidepresivo de golpe sin consultar.', analysis: 'Riesgo elevado de síndrome de discontinuación y recaída.', decision: 'Orientar a mantener la indicación hasta conversar un eventual ajuste supervisado con su médico.' },
      commonErrors: [['Concluir que el fármaco «no sirve» en la primera semana', 'La eficacia antidepresiva requiere semanas.'], ['Combinar hierba de San Juan con ISRS por ser «natural»', 'Puede precipitar síndrome serotoninérgico o fallas terapéuticas.']],
      practice: [['¿Qué síntomas orientan a sospechar un síndrome serotoninérgico?', 'Agitación, hipertermia/fiebre, sudoración, temblor, hiperreflexia/clonus y diarrea.'], ['¿Cuánto tiempo suele tardar en apreciarse la respuesta clínica de un ISRS?', 'Aproximadamente de 2 a 6 semanas de uso continuo.']],
      unitSummary: 'Acompañar la terapia antidepresiva requiere explicar latencia, evitar suspensiones bruscas y derivar de inmediato ante interacciones serotoninérgicas o señales de alarma.',
      sources: [['NCBI Bookshelf · Serotonin Syndrome', 'https://www.ncbi.nlm.nih.gov/books/NBK482377/']],
    },
    'Tiroides y absorción': {
      sections: [
        ['Condiciones de administración de levotiroxina', 'La levotiroxina posee un índice terapéutico estrecho y absorción intestinal sensible a alimentos, café, fibra, calcio, hierro, aluminio/magnesio (antiácidos) y algunos fármacos gástricos. Por ello suele recomendarse constancia estricta en su horario y separación adecuada respecto de cationes y comidas, según indique el folleto autorizado.'],
      ],
      table: {
        caption: 'Factores que alteran la absorción o demanda de levotiroxina',
        rows: [
          ['Factor', 'Efecto sobre absorción / control', 'Acción educativa'],
          ['Hierro / calcio / antiácidos', 'Formación de complejos insolubles → ↓ absorción', 'Separar horarios según folleto oficial / QF'],
          ['Cambio de marca o formulación', 'Posibles variaciones leves de biodisponibilidad', 'Confirmar estabilidad y seguimiento con médico'],
          ['Embarazo o pérdida/ganancia de peso', 'Puede variar requerimiento hormonal', 'Derivar a control de TSH'],
        ],
      },
      examples: [['Corrección de hábito en desayuno', ['Usuaria con TSH persistente elevada toma levotiroxina junto a café con leche y multivitamínico con hierro.', 'Se detecta posible interferencia de absorción.', 'Se deriva al médico/QF para ajustar rutina y repetir control.']]],
      applicationCase: { title: 'Interrupción al normalizarse la TSH', context: 'Una persona cree que «ya se curó» porque su último examen salió normal.', analysis: 'La TSH normal refleja precisamente que el reemplazo está funcionando.', decision: 'Explicar el concepto y reforzar continuar bajo control médico sin suspender.' },
      commonErrors: [['Tomar levotiroxina junto con hierro o calcio', 'Reduce notablemente la fracción absorbida.'], ['Suspender tratamiento cuando la TSH se normaliza', 'El examen normal se logra gracias al tratamiento continuo.']],
      practice: [['¿Qué significa una TSH normal en una persona que toma levotiroxina hace años?', 'Que la dosis actual logra mantener equilibrio hormonal, no que deba suspender el tratamiento.'], ['¿Por qué el hierro y el calcio reducen la absorción de levotiroxina?', 'Porque forman quelatos o complejos menos absorbibles en el tracto gastrointestinal.']],
      unitSummary: 'La constancia en el horario, separación de cationes/alimentos y seguimiento periódico de TSH sostienen el control seguro de levotiroxina.',
      sources: [['MedlinePlus · Levotiroxina', 'https://medlineplus.gov/spanish/druginfo/meds/a682461-es.html']],
    },
    'Diabetes y riesgo de hipoglucemia': {
      sections: [
        ['Reconocimiento de hipoglucemia y factores precipitantes', 'Los síntomas autonómicos (temblor, sudoración fría, palpitaciones, hambre súbita) suelen anteceder a los neuroglucopénicos (confusión, visión borrosa, lenguaje incoherente, convulsión). Saltarse comidas, ejercicio no planificado, alcohol sin alimentos o error de dosis/concentración de insulina son desencadenantes frecuentes.'],
      ],
      table: {
        caption: 'Clasificación práctica de señales de hipoglucemia',
        rows: [
          ['Tipo de signo', 'Manifestaciones', 'Prioridad'],
          ['Autonómicos tempranos', 'Temblor, sudoración, taquicardia, ansiedad', 'Medir glucemia si es posible y seguir plan médico'],
          ['Neuroglucopénicos', 'Confusión, somnolencia, alteración del habla', 'Emergencia; jamás forzar vía oral si hay compromiso de conciencia'],
          ['Falsos distractores', 'Uso de betabloqueadores', 'Pueden enmascarar taquicardia/temblor (queda sudoración)'],
        ],
      },
      examples: [['Prevención de confusión entre insulinas', ['Una persona maneja dos plumas parecidas: basal y rápida.', 'Intercambiarlas por error causa hipoglucemia severa o descompensación.', 'Diferenciar color/rótulo y confirmar nombre exacto antes de cada uso reduce el error.']]],
      applicationCase: { title: 'Desorientación en usuario de sulfonilurea', context: 'Un adulto mayor que toma glibenclamida luce confuso y muy sudoroso tras no desayunar.', analysis: 'Los síntomas neuroglucopénicos con imposibilidad de deglutir seguro representan urgencia médica.', decision: 'Activar SAMU (131), no dar líquidos por boca si no responde bien y preparar datos de medicamentos para el equipo de urgencia.' },
      commonErrors: [['Dar líquidos o azúcar oral a una persona inconsciente o somnolienta', 'Riesgo elevado de asfixia y aspiración.'], ['Ignorar que los betabloqueadores pueden atenuar alertas de hipoglucemia', 'Suelen enmascarar temblor y palpitaciones.']],
      practice: [['¿Qué efecto producen los betabloqueadores sobre los signos de hipoglucemia?', 'Enmascaran síntomas adrenérgicos como temblor y palpitaciones, manteniéndose habitualmente la sudoración.'], ['¿Por qué se evita dar alimentos orales ante compromiso de conciencia?', 'Por alto riesgo de aspiración pulmonar.']],
      unitSummary: 'Prevenir hipoglucemia exige conciliar dosis, diferenciar insulinas, considerar enmascaramiento por betabloqueadores y activar urgencias ante alteración de conciencia.',
      sources: [['MedlinePlus · Hipoglucemia', 'https://medlineplus.gov/spanish/hypoglycemia.html']],
    },
    'Corticoides sistémicos': {
      sections: [
        ['Beneficio antiinflamatorio frente a efectos acumulativos', 'Los corticoides sistémicos (prednisona, dexametasona, metilprednisolona) son potentes moduladores inflamatorios e inmunitarios, pero su uso prolongado o a dosis altas se asocia a hiperglucemia, hipertensión, retención hidrosalina, gastritis, insomnio, osteoporosis, cataratas, mayor riesgo infeccioso y supresión del eje suprarrenal.'],
      ],
      table: {
        caption: 'Vigilancia según duración de corticoides sistémicos',
        rows: [
          ['Duración', 'Preocupación principal', 'Orientación'],
          ['Ciclo corto (días)', 'Insomnio, hiperglucemia transitoria, irritación gástrica', 'Seguir horario exacto indicado'],
          ['Uso prolongado', 'Supresión del eje HHA, osteoporosis, infecciones', 'Nunca suspender abruptamente sin control médico'],
        ],
      },
      examples: [['Prevención de crisis por retiro brusco', ['Una persona con uso crónico de prednisona planea suspenderla por sentirse hinchada.', 'Se explica el riesgo de insuficiencia suprarrenal y la necesidad de reducción gradual supervisada por el médico.']]],
      applicationCase: { title: 'Automedicación repetida con corticoides inyectables', context: 'Un usuario pide frecuentemente inyección de corticoide de depósito sin evaluación médica por dolor lumbar.', analysis: 'Repite exposición sistémica acumulativa y puede enmascarar cuadros infecciosos o estructurales.', decision: 'Recordar exigencia de receta y derivar a evaluación médica integral.' },
      commonErrors: [['Recomendar suspender corticoides prolongados de un día para otro', 'Puede provocar insuficiencia suprarrenal aguda.'], ['Usar corticoides sistémicos como «analgésico rápido» sin indicación', 'Expone a efectos metabólicos e inmunológicos serios.']],
      practice: [['¿Qué riesgo mayor implica suspender bruscamente un corticoide sistémico usado por meses?', 'Insuficiencia suprarrenal aguda por supresión del eje hipotálamo-hipófisis-adrenal.'], ['¿Qué cambio metabólico es frecuente incluso en ciclos cortos en personas con diabetes?', 'Elevación de la glucemia (hiperglucemia).']],
      unitSummary: 'Los corticoides sistémicos requieren indicación precisa, vigilancia metabólica e infecciosa y retiro gradual supervisado cuando el uso ha sido prolongado.',
      sources: [['MedlinePlus · Corticoides', 'https://medlineplus.gov/spanish/steroids.html']],
    },
    'Antifúngicos e interacciones': {
      sections: [
        ['Inhibición enzimática por antifúngicos azólicos', 'No todos los antifúngicos comparten igual riesgo. Los azoles sistémicos (ketoconazol, itraconazol, voriconazol, fluconazol) inhiben en grado variable enzimas CYP (especialmente CYP3A4 y CYP2C9), pudiendo elevar peligrosamente niveles de estatinas, warfarina, benzodiacepinas, inmunosupresores o fármacos que prolongan QT. En cambio, otros grupos (como terbinafina o equinocandinas) presentan perfiles distintos.'],
      ],
      table: {
        caption: 'Perfiles de interacción orientativos en antifúngicos',
        rows: [
          ['Fármaco', 'Perfil general', 'Atención especial'],
          ['Azoles sistémicos', 'Inhibición CYP variable (potente en itraconazol/ketoconazol)', 'Verificar lista completa de medicación crónica'],
          ['Antifúngicos tópicos', 'Mínima absorción sistémica en piel sana', 'Revisar extensión y mucosas comprometidas'],
        ],
      },
      examples: [['Revisión de receta nueva de itraconazol', ['Un paciente polimedicado recibe itraconazol por onicomicosis.', 'El químico farmacéutico revisa interacciones con estatinas, calcioantagonistas y anticoagulantes antes de liberar.']]],
      applicationCase: { title: 'Hepatotoxicidad y signos de alarma', context: 'Un usuario en tratamiento antifúngico oral refiere orina muy oscura, ictericia y fatiga intensa.', analysis: 'Son señales compatibles con daño hepático medicamentoso.', decision: 'Derivar prioritariamente a evaluación médica y documentar producto/lote/fecha de inicio.' },
      commonErrors: [['Asumir que todo antifúngico oral interactúa igual', 'La potencia inhibidora varía ampliamente entre fluconazol, itraconazol y terbinafina.'], ['Ignorar signos digestivos/hepáticos persistentes', 'Ictericia y coluria requieren evaluación médica inmediata.']],
      practice: [['¿Qué sistema enzimático suelen inhibir los antifúngicos azólicos sistémicos?', 'El citocromo P450 (especialmente CYP3A4 y CYP2C9 según el agente).'], ['¿Qué síntomas sugieren posible toxicidad hepática durante un tratamiento oral?', 'Coloración amarilla de piel u ojos (ictericia), orina oscura, fatiga extrema o dolor en hipocondrio derecho.']],
      unitSummary: 'Cada antifúngico exige verificar su perfil específico de interacciones CYP y educar sobre signos de alarma hepática.',
      sources: [['NCBI Bookshelf · Azole Antifungals', 'https://www.ncbi.nlm.nih.gov/books/']],
    },
    Antiepilépticos: {
      sections: [
        ['Estrecho margen terapéutico y continuidad obligatoria', 'Los fármacos antiepilépticos (fenitoína, carbamazepina, ácido valproico, lamotrigina, levetiracetam) exigen máxima regularidad en tomas y horarios. Muchos presentan interacciones complejas por inducción o inhibición enzimática (carbamazepina/fenitoína son potentes inductores CYP que pueden disminuir la eficacia de anticonceptivos orales o anticoagulantes) y requieren vigilancia especial en embarazo por potencial teratogénico (especialmente ácido valproico).'],
      ],
      table: {
        caption: 'Riesgos transversales en antiepilépticos',
        rows: [
          ['Aspecto', 'Ejemplo', 'Conducta'],
          ['Omisión de dosis', 'Riesgo de crisis de rebote', 'No duplicar por cuenta propia; consultar pauta específica'],
          ['Inducción enzimática', 'Carbamazepina ↓ eficacia de anticonceptivos', 'Escalar al QF para revisión de interacciones'],
          ['Embarazo / edad fértil', 'Ácido valproico (alto riesgo teratogénico)', 'Requiere planificación médica estricta'],
        ],
      },
      examples: [['Manejo correcto de omisión aislada', ['Un usuario olvidó su toma matutina y consulta si debe tomar el doble en la noche.', 'Duplicar puede desencadenar toxicidad aguda (ataxia, diplopía, sedación).', 'Se orienta a consultar folleto oficial o al prescriptor/QF según producto exacto.']]],
      applicationCase: { title: 'Falta de stock de marca habitual', context: 'Un usuario con epilepsia controlada no encuentra su marca habitual.', analysis: 'Interrumpir el tratamiento tiene alto riesgo de crisis; cambiar marca repetidamente también exige prudencia.', decision: 'Escalar de inmediato al químico farmacéutico para asegurar continuidad segura y orientar seguimiento médico.' },
      commonErrors: [['Aconsejar duplicar automáticamente una dosis olvidada', 'Cada antiepiléptico tiene margen y farmacocinética distinta.'], ['Omitir que algunos inductores enzimáticos reducen la eficacia anticonceptiva', 'Debe advertirse siempre para valoración médica.']],
      practice: [['¿Qué efecto produce un inductor enzimático como carbamazepina sobre fármacos metabolizados por CYP?', 'Acelera su metabolismo y puede disminuir su concentración y eficacia clínica.'], ['¿Por qué no debe suspenderse un antiepiléptico por cuenta propia?', 'Porque la retirada brusca eleva significativamente el riesgo de crisis convulsivas graves.']],
      unitSummary: 'La adherencia estricta, la vigilancia de inducción enzimática y la precaución en embarazo son pilares en el manejo seguro de antiepilépticos.',
      sources: [['WHO · Epilepsy Fact Sheet', 'https://www.who.int/news-room/fact-sheets/detail/epilepsy']],
    },
    'Medicamentos y función hepática': {
      sections: [
        [
          'Lesión hepatocelular frente a capacidad metabólica real',
          'En hepatología farmacológica no existe un único indicador equivalente a la TFG renal. Las transaminasas (AST, ALT) reflejan principalmente daño celular hepático; fosfatasa alcalina y GGT se vinculan más con colestasis; mientras albúmina, bilirrubina e INR orientan sobre la función sintética real. Un paciente cirrótico puede tener transaminasas normales y aun así una capacidad metabólica gravemente reducida.',
        ],
      ],
      table: {
        caption: 'Lectura básica de marcadores hepáticos',
        rows: [
          ['Marcador', 'Qué sugiere principalmente', 'Precaución de lectura'],
          ['AST / ALT', 'Lesión hepatocelular', 'No miden por sí solas la reserva funcional'],
          ['FA / GGT', 'Patrón colestásico / biliar', 'Confirmar origen óseo vs hepático (FA)'],
          ['Albúmina / INR / bilirrubina', 'Función de síntesis y depuración', 'Indispensables para valorar severidad crónica'],
        ],
      },
      examples: [['Precaución con paracetamol en hepatopatía crónica', ['Un usuario con cirrosis solicita antigripal con paracetamol.', 'Aunque no esté absolutamente contraindicado en todos los casos, la dosis máxima segura suele reducirse según criterio médico.', 'Se deriva al equipo clínico antes de recomendar.']]],
      applicationCase: { title: 'Enzimas levemente elevadas en control rutinario', context: 'Un paciente quiere suspender todos sus fármacos crónicos por un leve alza de ALT.', analysis: 'Suspender tratamientos esenciales sin valoración médica puede provocar descompensaciones graves.', decision: 'Derivar al médico tratante para interpretar la tendencia y evaluar causas (fármacos, alcohol, hígado graso, virus).' },
      commonErrors: [['Creer que transaminasas normales descartan falla hepática crónica', 'La cirrosis avanzada suele cursar con AST/ALT normales o poco elevadas.'], ['Recomendar suplementos «hepatoprotectores» sin evidencia', 'Muchos productos herbales incluso causan lesión hepática inducida por hierbas (HILI).']],
      practice: [['¿Qué marcadores reflejan mejor la función sintética hepática que las transaminasas?', 'Albúmina sérica, bilirrubina e INR/tiempo de protrombina.'], ['¿Por qué algunos suplementos herbales «para limpiar el hígado» pueden ser riesgosos?', 'Porque carecen de control estricto y se han reportado casos de hepatotoxicidad inducida por hierbas.']],
      unitSummary: 'Interpretar el hígado exige diferenciar daño celular de función sintética y recordar que productos herbales no siempre son inocuos.',
      sources: [['MedlinePlus · Pruebas de función hepática', 'https://medlineplus.gov/spanish/pruebas-de-laboratorio/pruebas-de-funcion-hepatica/']],
    },
    'Embarazo y lactancia': {
      sections: [
        [
          'Balance beneficio–riesgo y ausencia de evidencia',
          'En gestación y lactancia, la exposición depende de propiedades del fármaco (peso molecular, lipofilia, unión a proteínas, ionización), la etapa de desarrollo fetal (organogénesis en primer trimestre vs maduración funcional posterior) y la edad/condición del lactante. La ausencia de estudios en humanos no equivale a seguridad demostrada; asimismo, suspender un tratamiento materno esencial (ej. antiepiléptico, insulina, hormona tiroidea) sin supervisión puede implicar riesgos graves para madre e hijo.',
        ],
      ],
      table: {
        caption: 'Principios de orientación segura en embarazo y lactancia',
        rows: [
          ['Criterio', 'Qué significa', 'Conducta'],
          ['Evidencia actualizada', 'Las antiguas categorías A–X se reemplazaron por información narrativa específica', 'Consultar ficha actualizada / fuente oficial'],
          ['Riesgo de no tratar', 'Enfermedad materna descompensada también daña al feto', 'Derivar siempre antes de suspender'],
          ['Automedicación', 'AINE en tercer trimestre u otros productos OTC pueden ser riesgosos', 'No recomendar fármacos ni hierbas sin evaluación'],
        ],
      },
      examples: [['Consulta por analgésico en tercer trimestre', ['Una gestante de 32 semanas pide ibuprofeno por dolor lumbar.', 'Los AINE en el tercer trimestre pueden provocar cierre prematuro del ductus arterioso y oligohidramnios.', 'No dispensar ni sugerir; derivar inmediatamente a matrona/médico.']]],
      applicationCase: { title: 'Temor a usar medicamento recetado durante lactancia', context: 'Una madre pregunta si debe destetar para tomar un antibiótico compatible con lactancia.', analysis: 'La mayoría de los fármacos compatibles pasan en fracciones mínimas a la leche; suspender lactancia innecesariamente priva de beneficios.', decision: 'Derivar al químico farmacéutico o médico para verificar compatibilidad exacta en fuentes especializadas (ej. LactMed/e-lactancia).' },
      commonErrors: [['Usar «es natural» como sinónimo de seguro en el embarazo', 'Muchas infusiones y aceites esenciales están contraindicados en gestación.'], ['Suspender tratamientos crónicos maternos por miedo sin consultar al médico', 'Exige siempre evaluación individual de riesgo-beneficio.']],
      practice: [['¿Por qué los AINE están contraindicados habitualmente en el tercer trimestre de embarazo?', 'Por riesgo de cierre prematuro del conducto arterioso fetal y disminución del líquido amniótico (oligohidramnios).'], ['¿La ausencia de estudios en embarazadas prueba que un producto es seguro?', 'No. Solo refleja falta de evidencia y obliga a valoración profesional prudente.']],
      unitSummary: 'En embarazo y lactancia se evita la automedicación (incluidas hierbas), no se suspenden crónicos sin valoración y se consulta evidencia narrativa actualizada.',
      sources: [['NCBI · LactMed Database', 'https://www.ncbi.nlm.nih.gov/books/NBK501922/'], ['MedlinePlus · Embarazo y medicamentos', 'https://medlineplus.gov/spanish/pregnancyandmedicines.html']],
    },
    'Farmacoterapia en personas mayores': {
      sections: [
        [
          'Polifarmacia, cascadas de prescripción y cambios fisiológicos',
          'En personas mayores convergen menor masa muscular, disminución progresiva de la filtración glomerular, mayor proporción de grasa corporal (prolonga t½ de fármacos lipofílicos), menor reserva barorreceptora (riesgo de hipotensión ortostática y caídas) y mayor sensibilidad central a sedantes y anticolinérgicos.',
          'Una cascada de prescripción ocurre cuando un efecto adverso de un fármaco se confunde con una nueva enfermedad y se prescribe un segundo fármaco para tratarlo (ej. AINE → alza de presión → antihipertensivo; calcioantagonista → edema → diurético).',
        ],
      ],
      table: {
        caption: 'Riesgos frecuentes en farmacoterapia geriátrica',
        rows: [
          ['Riesgo', 'Ejemplo típico', 'Medida preventiva'],
          ['Carga anticolinérgica', 'Antihistamínico sedante + antiespasmódico', 'Detectar suma y alertar al QF'],
          ['Hipotensión ortostática y caídas', 'Sedantes + antihipertensivos nocturnos', 'Educar sobre incorporarse lentamente y revisar recetas'],
          ['Cascada de prescripción', 'Edema por fármaco tratado con diurético', 'Preguntar siempre si el síntoma coincide con un inicio reciente'],
        ],
      },
      examples: [['Reconocimiento de posible cascada de prescripción', ['Un adulto mayor inicia amlodipino y a las 3 semanas le indican furosemida por tobillos hinchados.', 'El edema puede ser efecto adverso del calcioantagonista.', 'Se registra la cronología para que el médico/QF evalúe si requiere ajuste del primer fármaco.']]],
      applicationCase: { title: 'Dificultad de visión y apertura de blísteres', context: 'Una persona mayor comenta que a veces mezcla sus cajas parecidas porque no lee bien la letra pequeña.', analysis: 'Los problemas funcionales (vista, destreza manual, memoria) son causas frecuentes de errores de administración en domicilio.', decision: 'Apoyar con organización clara según receta, letra legible y derivar al químico farmacéutico para estrategias de adherencia.' },
      commonErrors: [['Asumir que la edad cronológica por sí sola determina una dosis rígida', 'Importa la fragilidad, función renal, comorbilidades y objetivos individuales.'], ['No preguntar por medicamentos de venta libre o duplicidades de marcas', 'La polifarmacia suele ocultarse cuando se consultan varios especialistas.']],
      practice: [['¿Qué es una cascada de prescripción?', 'Tratar el efecto adverso de un medicamento con un segundo medicamento nuevo al confundirlo con una enfermedad distinta.'], ['¿Por qué los fármacos lipofílicos pueden prolongar su efecto en personas mayores?', 'Porque suele aumentar el porcentaje de tejido adiposo, ampliando su volumen de distribución.']],
      unitSummary: 'En personas mayores la seguridad integra detección de polifarmacia, cascadas de prescripción, carga anticolinérgica y barreras prácticas de administración.',
      sources: [['WHO · Medication Safety in Polypharmacy', 'https://www.who.int/publications/i/item/WHO-UHC-SDS-2019.11']],
    },
    'Formas de liberación modificada': {
      sections: [
        [
          'Diseño tecnológico y riesgo de «dose dumping»',
          'Las presentaciones de liberación prolongada (LP, XR, ER, SR, Retard), retardada/gastrorresistente o entérica controlan el tiempo o el sitio de liberación del fármaco mediante recubrimientos, matrices poliméricas o sistemas osmóticos. Triturar, masticar o abrir estas formas destruye la barrera tecnológica: en liberación prolongada puede liberar la dosis total de golpe (dose dumping) causando toxicidad aguda; en cubiertas entéricas expone el fármaco al ácido gástrico o irrita la mucosa.',
        ],
      ],
      table: {
        caption: 'Riesgos al manipular formas farmacéuticas especiales',
        rows: [
          ['Tipo de forma', 'Ejemplo de sigla', 'Consecuencia de triturar o abrir'],
          ['Liberación prolongada', 'XR, ER, LP, Retard, OROS', 'Liberación masiva inmediata (toxicidad) y pérdida de cobertura'],
          ['Cubierta entérica', 'EC, gastrorresistente', 'Degradación por ácido gástrico o irritación estomacal'],
          ['Sublingual / bucodispersable', 'SL / ODT', 'Deglutirla sin absorber localmente pierde eficacia o retrasa inicio'],
        ],
      },
      examples: [['Consulta sobre paciente con sonda nasogástrica', ['Se solicita triturar comprimidos de nifedipino de liberación prolongada para administrar por sonda.', 'Destruir el mecanismo provoca caída brusca grave de presión arterial.', 'Se detiene la manipulación y se deriva al químico farmacéutico y médico para alternativa líquida o liberación inmediata autorizada.']]],
      applicationCase: { title: 'Aparición de cubierta vacía en las deposiciones', context: 'Un usuario alarmado refiere haber visto la carcasa intacta de su tableta osmótica en el baño.', analysis: 'Algunos sistemas osmóticos (ej. OROS) liberan todo el fármaco a través de un microorificio y eliminan intacta la matriz externa inerte («fantasma»).', decision: 'Verificar en el folleto oficial del producto específico y tranquilizar al usuario si corresponde a dicho diseño.' },
      commonErrors: [['Aplicar una regla general («si tiene ranura, siempre se puede partir»)', 'La ranura puede ser decorativa o tecnológica; consulta siempre el folleto oficial exacto.'], ['Triturar formas de liberación prolongada para niños o adultos con disfagia', 'Puede ocasionar sobredosis aguda peligrosa.']],
      practice: [['¿Qué es el fenómeno de «dose dumping» al triturar una tableta de liberación prolongada?', 'La liberación súbita y masiva de la dosis diseñada para varias horas, generando picos tóxicos.'], ['¿Qué se debe verificar antes de partir o triturar cualquier medicamento?', 'Las instrucciones específicas de la ficha o folleto oficial autorizado de esa presentación exacta.']],
      unitSummary: 'Nunca tritures, partas ni abras una forma de liberación modificada o entérica sin confirmar en su ficha oficial específica; deriva a alternativas seguras ante disfagia o sondas.',
      sources: [['MedlinePlus · Cómo tomar tabletas y cápsulas correctamente', 'https://medlineplus.gov/spanish/druginformation.html'], ['ISP Chile · Registro de Especialidades', 'https://registrosanitario.ispch.gob.cl/']],
    },
  },
};
