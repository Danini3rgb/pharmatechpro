import type { Lesson } from './lessons';
import { deepenAdvanced } from './advancedDepth';
import { applyEnrichment } from './deepening/types';
import { ADVANCED_ENRICHMENT } from './deepening/advancedEnrichment';

type Module = {code:string; title:string; scope:string; sources:[string,string][]; lessons:Lesson[]};
const oncSources: [string,string][] = [
  ['ISP Chile · Medicamentos peligrosos','https://www.ispch.cl/anamed/medicamentos/medicamentos-peligrosos/'],
  ['BCN · Reglamento REAS, D.S. 6','https://www.bcn.cl/leychile/navegar?idNorma=1008725'],
  ['MINSAL · Modelo de gestión de la red oncológica','https://www.minsal.cl/wp-content/uploads/2026/03/Modelo-de-Gestion-de-la-Red-Oncologica.pdf'],
];
const sterileSources: [string,string][] = [
  ['ISP Chile · Norma técnica 206 de nutrición parenteral','https://www.ispch.cl/wp-content/uploads/2023/08/decreto-exento-39_19_ngt-206-1-3.pdf'],
  ['ISP Chile · Nutrición parenteral como medicamento','https://www.ispch.cl/newsfarmacovigilancia/23/images/parte04.pdf'],
];
const gasSources: [string,string][] = [
  ['MINSAL · Índice de seguridad hospitalaria','https://degreyd.minsal.cl/wp-content/uploads/2019/07/Indice-de-Seguridad-Hospitalaria-Guia-para-Evaluadores-2%C2%B0-edici%C3%B3n.pdf'],
  ['MINSAL · Preparación y respuesta del sector salud','https://degreyd.minsal.cl/wp-content/uploads/2024/10/Indicaciones-en-preparacion-y-respuesta-para-el-sector-salud-ante-amenaza-de-incendios-forestales-2025.pdf'],
];

// Cada ficha reúne una explicación, un caso comentado y preguntas de recuperación.
function lesson(title:string, goal:string, opening:string, sections:Lesson['sections'], examples:Lesson['examples'], practice:Lesson['practice'], takeaway:string, sources:[string,string][]):Lesson {
  return {goal: title + ' · ' + goal, opening, sections, examples, practice, takeaway, feedback:takeaway, sources};
}

const BASE_MODULES: Module[] = [
  {code:'ONC-402',title:'Farmacoterapia oncológica y residuos citotóxicos',scope:'Seguridad, trazabilidad y coordinación del equipo',sources:oncSources,lessons:[
    lesson('1 · Medicamentos peligrosos','Distinguir actividad terapéutica, peligro y exposición.',
      'En una recepción aparecen dos medicamentos oncológicos y una etiqueta advierte peligro. El nombre del tratamiento por sí solo no describe todas las vías de exposición.',[
      ['Peligro y riesgo','El peligro es una propiedad capaz de causar daño. El riesgo depende de la posibilidad de exposición, su vía y las condiciones de trabajo. Algunos medicamentos no citotóxicos también requieren precauciones específicas.','La identificación debe apoyarse en el producto concreto y las fuentes vigentes del ISP. Una categoría terapéutica amplia puede contener productos con perfiles distintos.'],
      ['Responsabilidad del equipo','La recepción, almacenamiento y eliminación involucran áreas distintas. Los controles se definen mediante evaluación institucional del riesgo y responsabilidades documentadas.','Un envase dañado requiere detener la manipulación y avisar al responsable según el procedimiento local. Registre hechos observables y evite inferir exposición confirmada.']
      ],[['Recepción con etiqueta ilegible',['La identidad del producto no puede confirmarse.','Mantenga la unidad sin liberar según el procedimiento y solicite verificación al responsable.']],['Dos productos con igual indicación',['Consulte la información específica de peligro de cada uno.','Documente las diferencias antes de asignar controles.']]],
      [['¿Peligro y exposición significan lo mismo?','El peligro describe capacidad de daño. La exposición describe el contacto posible o ocurrido.'],['¿Basta saber que es un antineoplásico?','Se requiere verificar el producto y su información de peligro.'],['¿Qué registra ante un envase dañado?','Identificación disponible, daño observado, momento y comunicación al responsable.']],
      'Identifique el producto y la exposición posible antes de decidir controles según el protocolo.',oncSources),
    lesson('2 · Alcance farmacoterapéutico','Explicar por qué la evaluación de un tratamiento oncológico requiere contexto especializado.',
      'Dos tratamientos para un mismo diagnóstico figuran en un registro. La coincidencia de diagnóstico no permite intercambiarlos.',[
      ['Objetivo y respuesta','La selección del tratamiento considera tipo de tumor, características biológicas, extensión y condiciones de la persona. El equipo especializado evalúa beneficios, riesgos y objetivos.','La respuesta observada depende del tiempo y del método de evaluación. Una alteración de laboratorio aislada requiere interpretación profesional.'],
      ['Conciliación','Un registro de tratamiento identifica medicamento, presentación, fecha y responsable. La revisión busca discrepancias e interacciones potenciales con otros tratamientos.','Una discrepancia se comunica al profesional autorizado antes de continuar el circuito correspondiente. Los cambios terapéuticos requieren decisión clínica documentada.']
      ],[['Registro incompleto',['Compare el documento disponible con la fuente autorizada.','Solicite aclaración al equipo antes de validar la información.']],['Nombre comercial distinto',['Verifique principio activo y presentación en las fuentes específicas.','Comunique una posible duplicación sin concluir equivalencia.']]],
      [['¿Un diagnóstico igual implica tratamiento igual?','La elección depende de características del tumor y de la persona.'],['¿Qué datos necesita para aclarar una discrepancia?','Identidad del producto, presentación, documento vigente y responsable.'],['¿Quién decide un ajuste clínico?','El profesional autorizado dentro del equipo tratante.']],
      'La conciliación reúne evidencia y canaliza decisiones al equipo competente.',oncSources),
    lesson('3 · Barreras de seguridad','Reconocer barreras organizativas y ambientales en áreas especializadas.',
      'Un área recibe productos peligrosos y dispone de un procedimiento escrito. La presencia del documento no acredita que cada control esté operativo.',[
      ['Controles por nivel','La prevención combina diseño del área, equipos apropiados, formación y protección personal definida por la evaluación de riesgo. Las barreras pueden fallar de forma independiente.','La selección y certificación del equipamiento corresponde a personal competente. Un equipo con alarma requiere aplicar el procedimiento de suspensión y evaluación.'],
      ['Verificación documental','Los registros de mantenimiento, capacitación y desviaciones permiten comprobar la vigencia de controles. Un registro ausente deja una verificación pendiente.','La actividad de esta unidad consiste en interpretar evidencias. La manipulación real de medicamentos peligrosos requiere instalaciones, autorización y formación específica.']
      ],[['Alarma en un área',['Detenga la actividad afectada según el protocolo.','Avise al responsable y conserve el registro de la alarma.']],['Registro vencido',['Identifique qué control carece de evidencia actual.','Solicite verificación antes de considerar disponible el área.']]],
      [['¿Qué barreras se combinan?','Controles de ingeniería, organización, formación y protección personal.'],['¿Qué indica una alarma?','Una condición que requiere evaluación según el procedimiento autorizado.'],['¿Qué permite reconstruir un mantenimiento?','Equipo, fecha, resultado y responsable del servicio.']],
      'La disponibilidad de un área depende de controles vigentes y verificados.',oncSources),
    lesson('4 · Residuos y clasificación','Relacionar el origen del residuo con su clasificación y trazabilidad.',
      'Un establecimiento identifica material contaminado con un medicamento citotóxico. El origen y la peligrosidad condicionan su gestión.',[
      ['REAS','El reglamento chileno REAS distingue categorías de residuos según riesgo. Los residuos citotóxicos pueden integrar la categoría de peligrosos. La clasificación concreta se verifica con el plan autorizado.','La segregación se realiza conforme al procedimiento institucional y la identificación del residuo. Evite mezclar materiales de clasificación desconocida.'],
      ['Cadena documental','El registro vincula generación, almacenamiento y entrega a gestores autorizados según el plan. Una etiqueta incompleta dificulta rastrear el origen.','Ante una discrepancia, comunique el hallazgo al responsable de residuos. No improvise métodos de eliminación.']
      ],[['Bolsa sin identificación',['No deduzca su contenido por apariencia.','Informe al responsable para clasificación y manejo conforme al plan.']],['Entrega documentada',['Compare identificación y cantidad con el registro.','Conserve el comprobante y registre diferencias.']]],
      [['¿Qué regula REAS?','Condiciones sanitarias y de seguridad del manejo de residuos de establecimientos de atención de salud.'],['¿Por qué importa el origen?','Ayuda a determinar la clasificación y el circuito autorizado.'],['¿Qué hace ante un residuo desconocido?','Evita manipularlo y comunica el hallazgo para evaluación.']],
      'La clasificación y el destino se documentan según el plan institucional y la normativa aplicable.',oncSources),
    lesson('5 · Incidentes y comunicación','Distinguir sospecha de exposición, incidente y evidencia confirmada.',
      'Un trabajador comunica una posible exposición durante el traslado de un envase. Aún se desconoce el alcance del incidente.',[
      ['Respuesta institucional','Los planes de emergencia establecen cómo aislar el área, solicitar ayuda y activar la evaluación ocupacional. La intervención corresponde a personal entrenado.','No se debe improvisar la limpieza ni manipular el material sin autorización. La prioridad es proteger a las personas y activar el canal previsto.'],
      ['Registro útil','Una notificación describe hora, lugar, producto identificado, hechos observados y acciones realizadas. Proteja datos personales y use los canales autorizados.','El análisis posterior diferencia hechos de hipótesis y revisa barreras que pudieron fallar. Una sospecha no demuestra por sí sola una lesión.']
      ],[['Reporte incompleto',['Registre lo conocido y señale lo desconocido.','Notifique por el canal institucional sin demorar la ayuda.']],['Revisión del incidente',['Compare cronología y registros.','Proponga una barrera verificable con responsable de seguimiento.']]],
      [['¿Qué comunica primero?','Los hechos disponibles y la necesidad de activar la respuesta institucional.'],['¿Una sospecha confirma exposición?','Requiere evaluación competente.'],['¿Qué evita un registro neutral?','Atribuir causas o responsabilidades sin evidencia.']],
      'La respuesta y la notificación siguen el plan institucional y la evaluación ocupacional.',oncSources),
    lesson('6 · Caso integrador','Auditar un circuito documental de productos peligrosos.',
      'Un aviso identifica un lote de un medicamento peligroso ya distribuido a dos áreas. El inventario muestra una diferencia de unidades.',[
      ['Alcance del aviso','Compare identificadores del aviso con registros de recepción y salida. Una coincidencia de nombre comercial puede ser insuficiente si difieren presentación o lote.','La segregación y comunicación se realizan según el aviso y el procedimiento autorizado. Conserve las unidades pendientes en el seguimiento.'],
      ['Cierre verificable','Reconcilie cantidades recibidas, distribuidas, localizadas y pendientes con sus documentos. La diferencia orienta la investigación.','Un cierre documentado indica responsable, evidencia y resolución. Si faltan unidades, el seguimiento permanece abierto.']
      ],[['Balance de un lote',['De 20 unidades registradas se localizan 17.','Quedan 3 por localizar; documente la diferencia y avise al responsable.']],['Aviso de otra presentación',['Compruebe presentación y lote antes de incluir unidades.','Registre el alcance confirmado y la duda pendiente.']]],
      [['¿Cuántas faltan de 20 si se localizan 17?','Tres unidades.'],['¿Puede cerrar sin resolver la diferencia?','El seguimiento de las unidades pendientes debe continuar según el procedimiento.'],['¿Qué evidencia sustenta el cierre?','Identificadores, movimientos, localización y resolución autorizada.']],
      'Un cierre requiere trazabilidad del alcance y de cada diferencia pendiente.',oncSources),
  ]},
  {code:'FTE-301',title:'Mezclas intravenosas y nutrición parenteral',scope:'Fundamentos, compatibilidad y control documental',sources:sterileSources,lessons:[
    lesson('1 · Naturaleza de la preparación','Describir la nutrición parenteral y sus límites de interpretación.',
      'Una bolsa prellenada y una preparación individualizada pueden tener condiciones de conservación diferentes. La presentación determina qué documentación consultar.',[
      ['Componentes y finalidad','La nutrición parenteral aporta nutrientes por vía intravenosa cuando existe una indicación clínica. Puede incluir aminoácidos, glucosa, lípidos, electrolitos, vitaminas y elementos traza.','Cada componente contribuye a la composición y puede influir en estabilidad y compatibilidad. La formulación requiere evaluación por profesionales habilitados.'],
      ['Presentaciones','Las preparaciones pueden ser industriales o elaboradas en un recetario autorizado conforme a la regulación aplicable. La etiqueta identifica composición y condiciones específicas.','Las condiciones de una presentación no se trasladan automáticamente a otra. Consulte el documento autorizado y la evaluación farmacéutica.']
      ],[['Dos bolsas distintas',['Compare denominación, composición y presentación.','Revise sus instrucciones específicas antes de interpretar conservación.']],['Etiqueta incompleta',['Identifique el dato ausente.','Solicite verificación al responsable antes de liberar.']]],
      [['¿Qué aporta la etiqueta?','Identidad, composición y condiciones autorizadas de la presentación.'],['¿Son equivalentes todas las bolsas?','La composición y las condiciones pueden diferir.'],['¿Quién evalúa una fórmula individual?','El equipo profesional habilitado según sus responsabilidades.']],
      'La interpretación depende de la preparación específica y su documentación.',sterileSources),
    lesson('2 · Concentración y osmolaridad','Interpretar unidades y diferenciar concentración de osmolaridad.',
      'Un modelo de aula compara dos soluciones con igual masa de soluto y distinto volumen final. La comparación requiere unidades compatibles.',[
      ['Concentración','La concentración relaciona cantidad de soluto y volumen de solución. Si se conserva el soluto y aumenta el volumen final, disminuye la concentración.','En un modelo ideal la osmolaridad estima partículas osmóticamente activas por litro. La disociación y el comportamiento no ideal afectan la estimación.'],
      ['Límites clínicos','La osmolaridad participa en la evaluación de una vía de administración junto con otros factores clínicos y del producto. Un cálculo académico aislado no determina una vía segura.','Una diferencia de unidades puede introducir errores grandes. Registre los supuestos y remita las decisiones al profesional responsable.']
      ],[['Modelo de dilución',['Una solución ficticia contiene 0,04 mol en 0,2 L.','La concentración es 0,04/0,2 = 0,20 mol/L.']],['Unidades incompatibles',['Un registro expresa volumen en mL y otro en L.','Convierta ambos a una unidad común antes de comparar.']]],
      [['¿Qué describe mol/L?','Moles de soluto por litro de solución.'],['¿Qué estima osmolaridad?','Partículas osmóticamente activas por litro en el modelo considerado.'],['¿Un número decide la vía?','La evaluación profesional considera otros datos y condiciones.']],
      'Conserve unidades y supuestos explícitos en todo cálculo educativo.',sterileSources),
    lesson('3 · Compatibilidad y estabilidad','Distinguir compatibilidad física, química y microbiológica.',
      'Dos componentes aparecen juntos en una fórmula. La ausencia de un precipitado visible no demuestra compatibilidad completa.',[
      ['Cambios físicos y químicos','La incompatibilidad puede manifestarse como precipitación, separación de fases o cambios químicos que no siempre son visibles. La composición, concentración y condiciones de conservación influyen.','La compatibilidad entre calcio y fosfato requiere evaluación específica de la formulación. No existe una regla única aplicable a todas las mezclas.'],
      ['Evidencia pertinente','Una referencia debe corresponder a los componentes, concentraciones y condiciones reales. La estabilidad química y la seguridad microbiológica requieren evidencias distintas.','Si falta evidencia aplicable, documente la incertidumbre y solicite evaluación farmacéutica.']
      ],[['Inspección visual',['Una mezcla simulada se ve homogénea.','La apariencia no prueba estabilidad ni esterilidad; revise evidencia específica.']],['Cambio de componente',['Una fórmula modifica un electrolito.','La evidencia anterior puede dejar de aplicar y requiere nueva evaluación.']]],
      [['¿La claridad garantiza compatibilidad?','No permite descartar cambios químicos o contaminación.'],['¿Por qué importan las concentraciones?','Las interacciones y la estabilidad dependen de la formulación.'],['¿Qué hace ante evidencia insuficiente?','Documenta la duda y consulta al responsable farmacéutico.']],
      'La compatibilidad se evalúa para la formulación y condiciones específicas.',sterileSources),
    lesson('4 · Calidad de preparaciones estériles','Reconocer los elementos de aseguramiento de calidad en un área autorizada.',
      'Un expediente de preparación registra el producto y la fecha, pero falta la verificación de una condición crítica. El registro no permite cerrar la revisión.',[
      ['Riesgo microbiológico','La esterilidad requiere un sistema de calidad con instalaciones, personal, controles ambientales y procesos validados. La inspección final por sí sola no demuestra esterilidad.','Las actividades de preparación pertenecen a personal autorizado en instalaciones habilitadas. Este estudio se centra en evidencias y responsabilidades.'],
      ['Desviaciones','La documentación permite rastrear materiales, condiciones y verificaciones. Una desviación debe evaluarse conforme al sistema de calidad y los requisitos aplicables.','El responsable decide la disposición del producto tras revisar la evidencia. No se asigna validez a una preparación por estimación informal.']
      ],[['Registro incompleto',['Identifique la verificación ausente.','Mantenga la decisión pendiente y solicite evaluación documentada.']],['Cambio de condición',['Compare el evento con los criterios autorizados.','Registre impacto potencial y decisión del responsable.']]],
      [['¿Qué demuestra una inspección visual?','Solo los atributos observables en las condiciones de inspección.'],['¿Qué implica un registro incompleto?','Una verificación pendiente que debe resolverse.'],['¿Quién decide la liberación?','El responsable autorizado según el sistema de calidad.']],
      'La calidad se sustenta en procesos validados y registros verificables.',sterileSources),
    lesson('5 · Conservación y traslado','Interpretar registros de conservación de una preparación específica.',
      'Durante un traslado se detecta una interrupción del registro térmico. La falta de datos impide confirmar las condiciones del periodo.',[
      ['Condiciones específicas','El plazo de validez y la conservación dependen del producto, composición y evidencia disponible. Una preparación individualizada requiere condiciones asignadas por el responsable.','La cadena de custodia vincula identidad, periodo y condiciones de transporte. Compare siempre con la documentación vigente.'],
      ['Excursiones y brechas','Una brecha de registro y una excursión confirmada representan situaciones diferentes. Ambas requieren documentar el alcance y solicitar evaluación.','La decisión de uso corresponde al responsable según evidencia de estabilidad y procedimiento.']
      ],[['Brecha de 20 minutos',['Registre el intervalo sin datos.','Solicite evaluación; la ausencia de registro no demuestra una excursión.']],['Etiqueta discordante',['Compare identificadores con el documento de entrega.','Detenga la liberación hasta aclarar la discrepancia.']]],
      [['¿Una brecha confirma calentamiento?','La brecha indica falta de información.'],['¿Cómo verifica condiciones?','Con registros y documentación específica de la preparación.'],['¿Quién decide su disposición?','El responsable autorizado tras evaluar la evidencia.']],
      'Identifique condiciones y periodos antes de concluir que una preparación es apta.',sterileSources),
    lesson('6 · Caso integrador','Relacionar identidad, evidencia de calidad y continuidad documental.',
      'Una bolsa llega con etiqueta legible y un documento de traslado que identifica otra presentación. Se necesita resolver la discrepancia antes de cerrar la recepción.',[
      ['Conciliación','Compare identificador, composición declarada, destinatario autorizado y documento. La coincidencia parcial no resuelve la diferencia de presentación.','Registre qué dato difiere y solicite aclaración al responsable por el canal institucional.'],
      ['Seguimiento','La resolución debe vincular el documento original con la decisión autorizada. Revise si hay otras unidades afectadas por el mismo error.','Conserve el historial de la discrepancia y la fecha de resolución.']
      ],[['Dos identificadores',['El documento dice A y la etiqueta dice B.','No suponga un error tipográfico. Solicite verificación antes de liberar.']],['Cierre de una consulta',['El responsable confirma la identidad con evidencia.','Registre la fuente, fecha y decisión autorizada.']]],
      [['¿Qué comparación inicia la revisión?','Identidad y presentación entre etiqueta y documento.'],['¿Puede corregirse por intuición?','La corrección requiere evidencia y autorización.'],['¿Qué conserva el cierre?','Documento original, evidencia de aclaración y responsable.']],
      'La conciliación documental precede a la decisión autorizada.',sterileSources),
  ]},
  {code:'HOS-403',title:'Gases medicinales y seguridad hospitalaria',scope:'Identificación, almacenamiento y continuidad del servicio',sources:gasSources,lessons:[
    lesson('1 · Identidad del gas medicinal','Reconocer la importancia de identificar el producto y su documentación.',
      'Dos cilindros tienen colores parecidos y etiquetas distintas. La apariencia no basta para establecer su contenido.',[
      ['Identificación','Los gases medicinales requieren identificación inequívoca y trazabilidad. La etiqueta y la documentación autorizada permiten verificar el producto y su proveedor.','Los colores pueden variar según normas y contexto. No deduzca la identidad a partir del color aislado.'],
      ['Recepción','La revisión documental vincula producto, lote o identificador, condición y entrega. Una discrepancia debe registrarse antes de liberar la unidad.','La evaluación de equipos y conexiones corresponde al personal autorizado.']
      ],[['Etiqueta ilegible',['La identidad no se puede confirmar.','Separe la unidad según procedimiento y comunique la duda.']],['Color similar',['Compare etiquetas y documentos de ambas unidades.','No las considere intercambiables sin verificación.']]],
      [['¿Basta el color?','La identificación requiere etiqueta y documentación pertinente.'],['¿Qué registra en recepción?','Producto, identificador disponible, condición y documento.'],['¿Qué hace con una identidad dudosa?','Detiene la liberación y solicita verificación.']],
      'La identidad del gas se verifica mediante evidencia documental y rotulación.',gasSources),
    lesson('2 · Propiedades y riesgos','Explicar los riesgos generales de gases a presión y ambientes enriquecidos en oxígeno.',
      'Un área de almacenamiento tiene un cilindro sin fijación visible. La evaluación considera tanto estabilidad física como condiciones ambientales.',[
      ['Presión y sujeción','Los cilindros almacenan gas a presión. Una caída o daño puede afectar el recipiente y sus accesorios. Las áreas requieren protección y fijación conforme al diseño autorizado.','La inspección visual detecta condiciones observables. Las pruebas y reparaciones corresponden a personal competente.'],
      ['Oxígeno y combustión','El oxígeno favorece la combustión de otros materiales. Una atmósfera enriquecida puede aumentar la intensidad de un incendio.','Las medidas institucionales contemplan separación de fuentes de ignición y control de acceso, ventilación y señalización según el área.']
      ],[['Cilindro sin sujeción',['Identifique la condición observada.','Avise al responsable para corrección según procedimiento.']],['Fuente de calor próxima',['Registre ubicación y condición.','Solicite evaluación de seguridad del área.']]],
      [['¿Qué riesgo añade la presión?','Un recipiente dañado puede liberar energía y gas.'],['¿El oxígeno es combustible?','Favorece la combustión de otros materiales.'],['¿Quién repara un equipo?','Personal autorizado y competente.']],
      'La inspección identifica riesgos y activa controles institucionales.',gasSources),
    lesson('3 · Almacenamiento hospitalario','Interpretar condiciones de un área destinada a gases medicinales.',
      'Un depósito presenta obstrucciones en el acceso y registros de inspección incompletos. Ambas condiciones afectan la evaluación del área.',[
      ['Área y acceso','La evaluación hospitalaria considera ubicación, ventilación, señalización, protección frente a daños y sujeción. La configuración concreta depende del proyecto y normativa aplicable.','El acceso controlado facilita la gestión segura y permite mantener rutas de circulación despejadas.'],
      ['Inspecciones','Los registros de inspección y mantenimiento identifican equipos, hallazgos, fechas y responsables. Una observación pendiente requiere seguimiento.','La disponibilidad de un equipo no se presume solo porque esté presente físicamente.']
      ],[['Acceso obstruido',['Describa el obstáculo y su ubicación.','Comuníquelo al responsable para resolución documentada.']],['Inspección pendiente',['Compruebe la fecha del último registro.','Solicite evaluación antes de declarar el área conforme.']]],
      [['¿Qué revisa en el área?','Acceso, ventilación, señalización y protección según los criterios aplicables.'],['¿Qué aporta una inspección?','Evidencia fechada de condiciones observadas y acciones.'],['¿Un equipo presente está necesariamente apto?','Su aptitud requiere la verificación correspondiente.']],
      'La revisión del área combina observación y documentación vigente.',gasSources),
    lesson('4 · Oxigenoterapia y roles','Distinguir indicación clínica, suministro y gestión del producto.',
      'Una solicitud de oxígeno medicinal llega sin datos suficientes para identificar el destino. La continuidad del servicio exige aclaración por el canal autorizado.',[
      ['Responsabilidades','La indicación y seguimiento de oxigenoterapia corresponden al equipo clínico habilitado. El personal de apoyo participa en tareas delimitadas por su rol y el procedimiento institucional.','El suministro requiere identificación del producto y del punto de entrega. Los parámetros clínicos se verifican con el profesional responsable.'],
      ['Continuidad','La red de gases y las reservas forman parte de la continuidad asistencial. Una interrupción potencial requiere activar el plan institucional y comunicarla al equipo.','El registro conserva hora, unidad afectada y responsable de la respuesta, con datos pertinentes.']
      ],[['Solicitud incompleta',['Identifique el destino ausente.','Solicite aclaración al responsable sin inferir la indicación clínica.']],['Alerta de suministro',['Comunique el estado confirmado al equipo.','Siga el plan institucional de contingencia.']]],
      [['¿Quién define la indicación?','El profesional clínico habilitado.'],['¿Qué hace ante un destino incierto?','Solicita aclaración por el canal autorizado.'],['¿Qué comunica una alerta?','Estado confirmado, área afectada y momento.']],
      'La continuidad del suministro requiere coordinación y responsabilidades claras.',gasSources),
    lesson('5 · Contingencias','Reconocer señales de una falla y los canales de respuesta autorizados.',
      'Durante una revisión se informa una posible fuga en una zona hospitalaria. El hallazgo requiere activar el procedimiento de seguridad.',[
      ['Escalamiento','Una posible fuga requiere avisar de inmediato por el canal institucional y seguir las indicaciones de seguridad. La inspección técnica se reserva al personal competente.','Evite intervenir conexiones o válvulas sin autorización. La respuesta clínica se coordina con el equipo asistencial.'],
      ['Plan de continuidad','El plan identifica responsables, áreas críticas y alternativas autorizadas de suministro. Las decisiones dependen del alcance y estado verificado.','Tras el evento, el registro permite evaluar tiempo de respuesta y medidas pendientes.']
      ],[['Aviso de posible fuga',['Comuníquela con ubicación y hechos observados.','Siga las instrucciones del plan de emergencia.']],['Cierre de la alerta',['El equipo técnico documenta la evaluación.','Registre la resolución y el responsable antes de cerrar.']]],
      [['¿Qué informa?','Ubicación, hora y hechos observados.'],['¿Quién interviene el sistema?','Personal técnico autorizado.'],['¿Qué guía la continuidad?','El plan institucional y la evaluación del alcance.']],
      'La respuesta a una falla se coordina con los equipos autorizados.',gasSources),
    lesson('6 · Caso integrador','Conciliar inventario y registros de seguridad de gases.',
      'Una unidad registra seis cilindros recibidos y cinco ubicados. El registro de salida identifica cuatro movimientos, uno duplicado.',[
      ['Balance','El balance compara entradas, salidas y existencias con identificadores únicos. Un movimiento duplicado altera el saldo calculado.','Revise documentos originales y el periodo antes de proponer una corrección autorizada.'],
      ['Seguimiento','Las diferencias de identidad o ubicación requieren verificación física autorizada y registro de resolución. La disponibilidad clínica debe confirmarse por el equipo responsable.','Conserve el historial de ajustes y las referencias a los documentos que los sustentan.']
      ],[['Movimiento duplicado',['Identifique el documento repetido.','Recalcule el saldo con movimientos únicos y solicite validación.']],['Unidad sin ubicación',['Revise el último movimiento verificado.','Comunique la diferencia y mantenga el seguimiento.']]],
      [['¿Por qué importa el identificador?','Permite detectar duplicados y rastrear movimientos.'],['¿Qué fuente verifica una diferencia?','Documentos originales y conteo autorizado.'],['¿Qué conserva un ajuste?','Motivo, evidencia, fecha y responsable.']],
      'La conciliación conserva trazabilidad y permite resolver diferencias con evidencia.',gasSources),
  ]},
];

export const ADVANCED_MODULES: Module[] = BASE_MODULES.map(module => ({
  ...module,
  lessons: module.lessons.map((lesson, index) =>
    applyEnrichment(deepenAdvanced(module.code, index, lesson), ADVANCED_ENRICHMENT[module.code]?.[index]),
  ),
}));
