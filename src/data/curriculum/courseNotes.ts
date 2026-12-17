export const COURSE_NOTES: Record<string, { detail: string; exercise: string }> = {
  quimica: {
    detail: 'La concentración molar expresa moles de soluto por litro de solución. Al diluir sin pérdida de soluto, la cantidad de sustancia se conserva. En el modelo ideal C1 × V1 = C2 × V2. La masa molar permite pasar de gramos a moles y depende de la fórmula química.',
    exercise: 'Una solución de 0,50 mol/L ocupa 100 mL. Si el volumen final es 250 mL, contiene 0,050 mol y su concentración es 0,20 mol/L. Se usa el volumen final, expresado en litros.',
  },
  matematica: {
    detail: 'Un resultado numérico necesita unidad y significado. Para comparar tasas se especifican población y período. Un gráfico de barras sirve para categorías; un histograma agrupa intervalos de una variable cuantitativa. La mediana es menos sensible a valores extremos que la media.',
    exercise: 'En cinco tiempos de espera de 2, 3, 4, 5 y 26 minutos, la media es 40/5 = 8 y la mediana es 4. El valor extremo eleva la media. Informe ambas y conserve la unidad.',
  },
  anatomia: {
    detail: 'El sistema nervioso transmite señales rápidas mediante potenciales de acción y sinapsis. El sistema endocrino libera hormonas que circulan y actúan en células con receptores adecuados. Ambos participan en circuitos de regulación de variables internas.',
    exercise: 'En un circuito de retroalimentación, un aumento de una variable activa una respuesta que reduce ese aumento. Identifique variable, sensor, centro integrador y efector. La respuesta actúa sobre la desviación inicial.',
  },
  fisiopatologia: {
    detail: 'Una enfermedad puede alterar el mecanismo que mantiene una variable dentro de ciertos límites. La inflamación puede modificar permeabilidad vascular y reclutar células inmunitarias. Dolor, fiebre y edema tienen causas múltiples; los síntomas aislados no establecen diagnóstico.',
    exercise: 'En un caso ficticio hay edema y aumento de peso. Distinga observaciones de hipótesis. La retención de líquido es una posibilidad que requiere evaluación junto con antecedentes y examen.',
  },
  salud: {
    detail: 'La atención primaria coordina prevención, seguimiento y derivación según necesidad. La referencia comunica una solicitud a otro nivel; la contrarreferencia informa hallazgos y plan de continuidad. En Chile, las garantías GES dependen de condiciones y normativa vigentes.',
    exercise: 'Un centro deriva a una persona y recibe indicaciones de seguimiento. Identifique qué información necesita el equipo receptor: motivo, antecedentes pertinentes, intervenciones realizadas y responsable de continuidad.',
  },
  comunicacion: {
    detail: 'La comunicación de circuito cerrado incluye emitir un mensaje claro, recibir la repetición del destinatario y confirmar su exactitud. En la orientación a usuarios, pedir que expliquen con sus palabras permite detectar errores de comprensión. Se debe resguardar la privacidad.',
    exercise: 'Una persona repite una unidad distinta a la explicada. Reformule con lenguaje sencillo, confirme la unidad y solicite una nueva explicación. Registre la aclaración cuando corresponda.',
  },
  ingles: {
    detail: 'En etiquetas, strength identifica la concentración o potencia declarada, dosage form la forma farmacéutica, batch o lot el lote y expiry date el vencimiento. Keep refrigerated y do not freeze expresan condiciones diferentes. Siempre se lee la instrucción completa.',
    exercise: 'Traduzca batch 12, expiry date 2028 y do not freeze. Corresponden a lote 12, vencimiento 2028 y no congelar. La fecha por sí sola no indica la duración tras apertura.',
  },
  etica: {
    detail: 'La confidencialidad exige limitar la divulgación a lo necesario para una finalidad autorizada. Un conflicto de interés puede existir aunque aún no se haya producido un daño. Declararlo y seguir el procedimiento institucional ayuda a proteger la decisión.',
    exercise: 'Un proveedor ofrece un beneficio personal a quien compara productos. Registre el ofrecimiento y consulte el procedimiento institucional. La decisión de compra debe seguir criterios documentados.',
  },
  dispensacion: {
    detail: 'La revisión de una receta considera identificación, prescriptor, medicamento, concentración, forma, vía, cantidad e instrucciones según normativa. Una discrepancia se comunica al profesional responsable. La entrega incluye orientación comprensible, conservación y señales para consultar.',
    exercise: 'Una receta indica 5 sin unidad y el producto existe en varias concentraciones. Identifique el dato faltante, registre la consulta y espere aclaración autorizada. Elegir una concentración por costumbre puede producir un error.',
  },
  formulario: {
    detail: 'Una monografía permite localizar principio activo, forma, concentración, indicaciones autorizadas, contraindicaciones y condiciones de conservación. El formulario y los registros sanitarios responden a preguntas distintas. La disponibilidad comercial tampoco acredita equivalencia entre presentaciones.',
    exercise: 'Dos envases muestran el mismo principio activo y distintas formas de liberación. Compare registro, forma y folleto autorizado. Una coincidencia de nombre no basta para intercambiarlos.',
  },
  legislacion: {
    detail: 'Para aplicar una norma se identifica su jurisdicción, texto vigente, fecha de consulta y ámbito. El Código Sanitario y el D.S. 466 regulan materias relacionadas con establecimientos y medicamentos. La interpretación de un caso concreto corresponde a la autoridad y responsables competentes.',
    exercise: 'Un procedimiento local cita un artículo modificado. Consulte el texto consolidado de la BCN, revise fecha de vigencia y documente la diferencia antes de actualizar el procedimiento.',
  },
  iaas: {
    detail: 'La cadena de transmisión incluye agente, reservorio, puerta de salida, vía, puerta de entrada y huésped susceptible. Las precauciones estándar se aplican según riesgo de exposición. La higiene de manos y el uso indicado de barreras reducen oportunidades de transmisión.',
    exercise: 'Tras retirar guantes, identifique la necesidad de higiene de manos según la situación. Los guantes pueden contaminarse durante su retiro; el equipo debe seguir las indicaciones vigentes de prevención.',
  },
  auxilios: {
    detail: 'La primera respuesta comienza por seguridad de la escena, reconocimiento de gravedad y activación del sistema de emergencia. El alcance depende de la capacitación y de las instrucciones del personal de emergencia. La cronología y los cambios observados facilitan la entrega al equipo asistencial.',
    exercise: 'Una persona presenta alteración súbita de conciencia en una escena segura. Active ayuda de emergencia y siga las instrucciones del operador. Comunique lo observado y su hora sin atribuir un diagnóstico.',
  },
  logistica: {
    detail: 'FEFO prioriza unidades aptas con vencimiento más próximo. La cuarentena separa productos pendientes de evaluación y evita su despacho. Una excursión de temperatura requiere identificar tiempo, rango, producto y lote, y seguir el procedimiento de evaluación.',
    exercise: 'El lote A vence antes que B, pero está retenido por una excursión térmica. Separe A y consulte su evaluación. B puede considerarse para despacho si cumple los demás requisitos.',
  },
  magistral: {
    detail: 'Una preparación magistral requiere una fórmula autorizada, materias primas identificadas, cálculos revisados, proceso documentado y controles acordes a la preparación. Los registros relacionan lotes, cantidades, responsables y resultados. La estabilidad depende de composición, envase y condiciones.',
    exercise: 'Una fórmula académica indica 2 g de soluto en 100 g de preparación. La concentración es 2 % m/m. Si se escala a 50 g manteniendo proporción, corresponden 1 g de soluto y 49 g de base en el modelo.',
  },
  insumos: {
    detail: 'Los dispositivos se seleccionan por finalidad prevista, compatibilidad, integridad y condiciones de uso. La barrera de un envase estéril puede comprometerse si está abierto o dañado. Las alertas de seguridad deben cotejar modelo, lote y alcance.',
    exercise: 'Un paquete está íntegro pero su indicador de proceso presenta una anomalía. Reténgalo para evaluación según procedimiento. La apariencia externa por sí sola no demuestra esterilidad.',
  },
  administracion: {
    detail: 'La recepción compara orden, guía y unidades reales. Las discrepancias se registran con fecha y responsable. El costo unitario divide costo total por unidades pertinentes y debe indicar si incluye impuestos y otros cargos.',
    exercise: 'Se solicitan 40 unidades y llegan 38. La diferencia es 2. Registre recepción real y discrepancia para conciliación; no cambie la cantidad recibida para hacer coincidir documentos.',
  },
  proyectos: {
    detail: 'Un proyecto de mejora define problema, alcance, indicador, línea base y meta. La medición antes y después puede mostrar cambios, aunque otros factores influyan. Un ciclo de planificar, hacer, estudiar y actuar permite probar cambios a pequeña escala.',
    exercise: 'De 80 recepciones, 12 presentan diferencias. La línea base es 15 %. Tras un cambio, 6 de 75 presentan diferencias, 8 %. Revise comparabilidad y contexto antes de atribuir el cambio a la intervención.',
  },
};
