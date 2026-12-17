// Assessment-only cases. Each tuple contains question, correct answer, two distractors and feedback.
export const ASSESSMENT_CASES: Record<string, [string, string, string, string, string][]> = {
  quimica: [
    ['Una solución de 0,4 mol/L ocupa 200 mL. ¿Cuántos moles contiene?', '0,08 mol', '0,8 mol', '2 mol', '0,4 × 0,200 = 0,08 mol.'],
    ['Un amortiguador recibe una cantidad de ácido que supera su capacidad. ¿Qué ocurre?', 'El pH puede cambiar considerablemente', 'El pH permanece fijo siempre', 'Desaparece todo el soluto', 'La capacidad de amortiguación es limitada.'],
  ],
  matematica: [
    ['Una preparación ficticia contiene 3 g en 150 g. ¿Qué porcentaje m/m representa?', '2 %', '20 %', '0,2 %', '3/150 × 100 = 2 %.'],
    ['Dos grupos tienen igual media. Uno presenta valores muy dispersos. ¿Qué comparación falta?', 'Una medida de dispersión', 'Solo el número de la página', 'La unidad de masa siempre', 'La media no describe la variabilidad.'],
  ],
  anatomia: [
    ['Una señal viaja desde ventrículo derecho hacia pulmones. ¿Qué circuito describe?', 'Pulmonar', 'Sistémico arterial', 'Digestivo', 'El circuito pulmonar conecta corazón y pulmones.'],
    ['Una hormona aumenta y reduce la señal que estimula su liberación. ¿Qué mecanismo ilustra?', 'Retroalimentación negativa', 'Retroalimentación positiva', 'Ausencia de regulación', 'La respuesta reduce el estímulo inicial.'],
  ],
  fisiopatologia: [
    ['Un síntoma aparece en varias enfermedades. ¿Qué conclusión permite por sí solo?', 'Requiere evaluación de contexto', 'Confirma una causa única', 'Define una pauta', 'Los síntomas aislados tienen especificidad limitada.'],
    ['Un alvéolo recibe aire y muy poca sangre. ¿Qué proceso limita el intercambio?', 'Perfusión insuficiente', 'Falta de ventilación exclusivamente', 'Secreción renal', 'El intercambio depende de ventilación y perfusión.'],
  ],
  salud: [
    ['Un hospital envía indicaciones al centro de atención primaria. ¿Qué facilita?', 'Continuidad mediante contrarreferencia', 'Eliminación del seguimiento', 'Acreditación automática', 'La contrarreferencia comunica información al nivel que continúa la atención.'],
    ['Una garantía GES se consulta para un caso. ¿Qué se verifica?', 'Condiciones y normativa oficial vigentes', 'Solo un listado antiguo', 'La marca del medicamento', 'La garantía depende de condiciones definidas.'],
  ],
  comunicacion: [
    ['El receptor repite una concentración distinta a la comunicada. ¿Qué corresponde?', 'Aclarar y confirmar el dato', 'Dar el mensaje por entendido', 'Omitir la unidad', 'La confirmación permite detectar discrepancias.'],
    ['Un equipo discrepa sobre un registro. ¿Qué facilita resolverlo?', 'Separar hechos de hipótesis', 'Atribuir culpa sin evidencia', 'Eliminar el registro', 'La evidencia compartida permite revisar las versiones.'],
  ],
  ingles: [
    ['¿Qué significa keep refrigerated?', 'Mantener refrigerado', 'Congelar siempre', 'Desechar inmediatamente', 'Refrigerated indica conservación refrigerada.'],
    ['¿Qué significa the batch number is missing?', 'Falta el número de lote', 'El producto está vencido', 'La dosis es incorrecta', 'Batch number identifica el lote.'],
  ],
  etica: [
    ['Un tercero solicita información clínica sin autorización. ¿Qué corresponde?', 'Verificar autorización antes de compartir', 'Compartir si conoce el nombre', 'Publicar el registro', 'La confidencialidad limita la divulgación.'],
    ['Una comisión personal influye en una compra. ¿Qué riesgo se reconoce?', 'Conflicto de interés', 'Calidad garantizada', 'Equivalencia terapéutica', 'El interés personal puede interferir con el juicio.'],
  ],
  tic: [
    ['Una planilla suma 20 entradas y resta 7 salidas desde saldo 30. ¿Saldo?', '43', '57', '37', '30 + 20 - 7 = 43.'],
    ['Un archivo incluye datos sensibles y llega al destinatario equivocado. ¿Qué procede?', 'Activar el canal institucional de incidentes', 'Difundirlo para preguntar', 'Borrar el historial de cambios', 'El incidente debe comunicarse por el canal autorizado.'],
  ],
  calidad: [
    ['Hay 5 incidentes en 250 entregas. ¿Qué tasa representan?', '2 %', '5 %', '20 %', '5/250 × 100 = 2 %.'],
    ['Dos envases son similares. ¿Qué barrera resulta pertinente?', 'Cotejar principio activo y presentación con la orden', 'Elegir por color', 'Omitir la revisión', 'La identificación completa reduce confusiones.'],
  ],
  iaas: [
    ['Tras retirar guantes, ¿qué medida sigue siendo pertinente según protocolo?', 'Higiene de manos', 'Reutilizar guantes', 'Omitir higiene siempre', 'El retiro puede contaminar las manos.'],
    ['Una superficie tiene materia orgánica. ¿Qué proceso prepara la desinfección?', 'Limpieza según procedimiento', 'Solo registrar el color', 'Aumentar concentración sin indicación', 'La materia orgánica puede interferir con la desinfección.'],
  ],
  auxilios: [
    ['Una escena presenta un peligro no controlado. ¿Qué prioridad corresponde?', 'Solicitar ayuda desde un lugar seguro', 'Entrar sin evaluar', 'Esperar sin avisar', 'La seguridad de la escena condiciona la respuesta.'],
    ['Se desconoce la hora de inicio de un evento. ¿Qué se comunica?', 'La hora de hallazgo y la incertidumbre', 'Una hora inventada', 'Solo una hipótesis', 'La cronología conocida ayuda al equipo.'],
  ],
  dispensacion: [
    ['Una receta omite la unidad de una cantidad. ¿Qué corresponde?', 'Solicitar aclaración autorizada', 'Inferir la unidad habitual', 'Elegir el envase más vendido', 'Sin unidad no se interpreta la cantidad.'],
    ['Dos marcas contienen el mismo principio activo. ¿Qué debe revisarse?', 'Una posible duplicación', 'Solo el precio', 'Una equivalencia automática', 'La conciliación permite detectar duplicaciones.'],
  ],
  formulario: [
    ['Dos productos comparten ATC. ¿Qué demuestra ese dato?', 'Una clasificación compartida', 'Intercambiabilidad automática', 'Igual presentación', 'El código clasifica y no acredita equivalencia.'],
    ['Un folleto extranjero difiere del local. ¿Qué referencia se consulta para Chile?', 'El registro autorizado local', 'Solo la publicidad', 'La marca de otro país', 'Las autorizaciones pueden diferir entre países.'],
  ],
  legislacion: [
    ['Un procedimiento cita un decreto antiguo. ¿Qué se verifica?', 'Texto vigente y ámbito aplicable', 'Solo la fecha del procedimiento', 'El precio del producto', 'La vigencia y el ámbito orientan la aplicación.'],
    ['Una comisión induce a privilegiar una marca. ¿Qué disposición merece consulta?', 'Artículo 100 del Código Sanitario', 'Solo el registro de inventario', 'Ninguna norma', 'El artículo aborda incentivos económicos.'],
  ],
  logistica: [
    ['A vence antes que B, pero A está retenido. ¿Qué corresponde?', 'Mantener A retenido para evaluación', 'Despachar A siempre', 'Cambiar vencimiento', 'FEFO se aplica a unidades aptas.'],
    ['Consumo de 8 unidades/día, plazo de 3 días y reserva de 6. ¿Punto de pedido?', '30 unidades', '17 unidades', '24 unidades', '8 × 3 + 6 = 30.'],
  ],
  magistral: [
    ['Una fórmula académica contiene 4 g en 100 g. ¿Cuánto corresponde a 50 g?', '2 g', '4 g', '25 g', 'La razón de escala es 50/100.'],
    ['Falta el lote de una materia prima. ¿Qué permite completar el registro?', 'Documentación verificable', 'Un lote supuesto', 'Solo el color', 'La trazabilidad requiere evidencia del lote.'],
  ],
  insumos: [
    ['Un empaque estéril está abierto. ¿Qué indica?', 'Posible pérdida de la barrera', 'Esterilidad garantizada', 'Daño de todo el inventario', 'La integridad forma parte de la protección.'],
    ['Una alerta identifica un modelo y lote. ¿Qué se coteja?', 'Modelo y lote del inventario', 'Solo la marca', 'Solo el precio', 'La alerta tiene un alcance específico.'],
  ],
  administracion: [
    ['Un pedido de 50 unidades recibe 47. ¿Qué diferencia se registra?', '3 unidades', '97 unidades', '47 unidades', '50 menos 47 son 3.'],
    ['Un costo total de 2400 corresponde a 8 unidades. ¿Costo unitario?', '300', '19200', '240', '2400/8 = 300.'],
  ],
  proyectos: [
    ['Hay 9 discrepancias en 60 recepciones. ¿Qué proporción representan?', '15 %', '9 %', '60 %', '9/60 × 100 = 15 %.'],
    ['Tras una intervención baja una tasa. ¿Qué debe revisarse antes de atribuir causalidad?', 'Cambios de contexto y medición', 'Solo el título del proyecto', 'La ausencia de denominador', 'Otros cambios pueden explicar parte del resultado.'],
  ],
  integracion: [
    ['Una entrega coincide en cantidad y difiere en concentración. ¿Qué se registra?', 'La discrepancia de presentación', 'Recepción conforme total', 'Solo el precio', 'La concentración forma parte de la identificación.'],
    ['Una excursión térmica termina. ¿Qué sigue sin demostrarse?', 'La calidad del lote afectado', 'La temperatura actual', 'La existencia de la alarma', 'La estabilidad requiere evaluación específica.'],
  ],
  farmacoterapia: [
    ['Una persona usa warfarina y un AINE. ¿Qué alerta se revisa?', 'Posible aumento de sangrado', 'Sangrado confirmado', 'Ausencia de interacción', 'La combinación requiere valoración profesional.'],
    ['Una formulación modificada se quiere triturar. ¿Qué se consulta?', 'Instrucciones específicas del producto', 'Solo su marca', 'Una regla universal', 'La manipulación puede alterar la liberación.'],
  ],
};

const extraCases: typeof ASSESSMENT_CASES = {
  quimica: [
    ['Un átomo pierde dos electrones y era neutro. ¿Qué carga adquiere?', '+2', '-2', '0', 'Pierde dos cargas negativas.'],
    ['Una solución pasa de pH 6 a 4. ¿Cuánto aumenta la actividad de protones?', '100 veces', '2 veces', '10 veces', 'Dos unidades representan un factor 10².'],
    ['100 mL a 0,5 mol/L se diluyen a 250 mL. ¿Concentración final ideal?', '0,2 mol/L', '1,25 mol/L', '0,5 mol/L', 'Se conservan 0,05 mol en 0,25 L.'],
  ],
  matematica: [
    ['Los datos 1, 3, 7 y 9 tienen mediana', '5', '7', '20', 'Se promedian los dos valores centrales.'],
    ['Hay 6 registros completos de 24. ¿Qué porcentaje representan?', '25 %', '6 %', '40 %', '6/24 × 100 = 25 %.'],
    ['Un registro indica 0,12 g. ¿Cuántos mg son?', '120 mg', '12 mg', '1200 mg', 'Un gramo equivale a 1000 mg.'],
  ],
  anatomia: [
    ['Una sustancia pasa del túbulo renal a sangre. ¿Qué proceso describe?', 'Reabsorción', 'Secreción', 'Ventilación', 'La reabsorción devuelve sustancias a la sangre.'],
    ['Un gas cruza la barrera alveolar. ¿Qué impulsa su difusión?', 'El gradiente de presión parcial', 'Solo la frecuencia cardiaca', 'La gravedad exclusivamente', 'El intercambio sigue gradientes de presión parcial.'],
  ],
  fisiopatologia: [
    ['La creatinina cambia rápidamente. ¿Qué supuesto puede fallar en una estimación renal?', 'La estabilidad de creatinina', 'La existencia de unidades', 'La presencia de plasma', 'Algunas estimaciones suponen estabilidad.'],
    ['Una persona tiene rubor. ¿Qué permite afirmar ese dato aislado?', 'Es una observación con varias causas posibles', 'Confirma una infección', 'Determina un tratamiento', 'El rubor tiene especificidad limitada.'],
  ],
  salud: [
    ['Un centro deriva a una persona a otro nivel. ¿Qué documento facilita continuidad?', 'Referencia con información pertinente', 'Una lista sin motivo', 'Un registro sin destino', 'La referencia comunica la solicitud y contexto.'],
    ['Una atención requiere seguimiento. ¿Qué dato debe comunicarse al equipo receptor?', 'Plan y responsable de continuidad', 'Solo el nombre del edificio', 'Una hipótesis no identificada', 'La continuidad requiere información accionable.'],
  ],
  comunicacion: [
    ['Una persona explica con sus palabras una indicación. ¿Qué permite observar?', 'Su comprensión', 'Su diagnóstico completo', 'Su capacidad económica', 'La explicación permite detectar confusiones.'],
    ['Un mensaje contiene una unidad ambigua. ¿Qué corresponde?', 'Solicitar aclaración y confirmar', 'Adivinar por contexto', 'Omitir la unidad', 'La confirmación reduce errores de comunicación.'],
  ],
  ingles: [
    ['¿Qué significa strength en una etiqueta de medicamento?', 'Potencia o concentración declarada', 'Fecha de vencimiento', 'Número de lote', 'Strength identifica la potencia declarada.'],
    ['¿Qué significa do not freeze?', 'No congelar', 'Mantener congelado', 'Agitar siempre', 'La instrucción prohíbe congelar.'],
  ],
  etica: [
    ['Un registro contiene un error. ¿Cómo se corrige de forma trazable?', 'Conservar constancia y motivo', 'Borrarlo sin rastro', 'Inventar un dato', 'La trazabilidad permite revisar la corrección.'],
    ['Un usuario pregunta por datos clínicos ajenos. ¿Qué se verifica?', 'Autorización y finalidad', 'Solo curiosidad', 'Solo cercanía física', 'La confidencialidad limita la divulgación.'],
  ],
  tic: [
    ['Una cuenta compartida dificulta identificar quién modificó un registro. ¿Qué control ayuda?', 'Cuentas individuales', 'Una clave pública', 'Eliminar auditoría', 'Las cuentas individuales mejoran atribución.'],
    ['Una fórmula omite la última fila. ¿Cómo se detecta?', 'Conciliar una muestra con documentos', 'Cambiar el color de la celda', 'Aceptar el total sin revisar', 'La conciliación comprueba el rango y los datos.'],
  ],
  calidad: [
    ['Hay 4 incidentes en 200 entregas. ¿Tasa?', '2 %', '4 %', '50 %', '4/200 × 100 = 2 %.'],
    ['Un incidente se detecta antes de alcanzar al usuario. ¿Qué conviene registrar?', 'La barrera que lo detectó', 'Daño confirmado', 'Solo la marca', 'Las barreras aportan información para mejorar.'],
  ],
  iaas: [
    ['¿Qué diferencia limpieza de desinfección?', 'La limpieza retira suciedad y materia orgánica', 'Ambas garantizan esterilidad', 'La limpieza siempre esteriliza', 'Son procesos con objetivos diferentes.'],
    ['La selección de barreras depende de', 'La exposición prevista', 'Solo el color del guante', 'Una regla idéntica para toda tarea', 'El riesgo de exposición orienta la selección.'],
  ],
  auxilios: [
    ['Una persona deja de responder. ¿Qué prioridad corresponde?', 'Activar ayuda urgente según el sistema local', 'Esperar a conocer el diagnóstico', 'Dar una pauta improvisada', 'La ayuda no debe demorarse.'],
    ['El equipo de emergencia recibe el caso. ¿Qué dato resulta útil?', 'Acciones realizadas y evolución observada', 'Una causa inventada', 'Solo opiniones', 'La cronología facilita continuidad.'],
  ],
  dispensacion: [
    ['Dos presentaciones tienen diferente liberación. ¿Qué se verifica?', 'Forma y autorización específica', 'Solo la marca', 'Solo la cantidad de cajas', 'La formulación influye en el uso.'],
    ['Una persona confunde mg con mL. ¿Qué facilita orientación?', 'Explicar las unidades y verificar comprensión', 'Omitir unidades', 'Suponer equivalencia', 'Masa y volumen expresan magnitudes diferentes.'],
  ],
  formulario: [
    ['Una monografía corresponde a otra concentración. ¿Qué falta verificar?', 'La presentación concreta', 'Solo el precio', 'Solo el nombre comercial', 'Las instrucciones pueden variar por presentación.'],
    ['Un código ATC tiene varios niveles. ¿Qué describe un grupo amplio?', 'Una categoría de clasificación', 'Una dosis individual', 'Una autorización de sustitución', 'La clasificación organiza sustancias por niveles.'],
  ],
  legislacion: [
    ['Un decreto desarrolla requisitos para farmacias. ¿Qué debe revisarse al aplicarlo?', 'Ámbito y texto vigente', 'Solo el número de páginas', 'Solo la opinión del vendedor', 'El ámbito determina la aplicación.'],
    ['Una receta de producto controlado tiene requisitos específicos. ¿Qué procede?', 'Consultar la norma aplicable a su categoría', 'Aplicar cualquier plazo', 'Usar una regla universal', 'Las categorías tienen reglas específicas.'],
  ],
  logistica: [
    ['A ingresó antes y B vence antes. Ambos están aptos. ¿Qué prioriza FEFO?', 'B', 'A siempre', 'El más caro', 'FEFO prioriza el vencimiento más próximo.'],
    ['Se recibe una cantidad menor a la guía. ¿Qué se registra?', 'Cantidad real y diferencia', 'La cantidad de guía como recibida', 'Solo el precio', 'La recepción debe reflejar el conteo real.'],
  ],
  magistral: [
    ['Una fórmula contiene 2 g en 100 g. ¿Cuánto componente hay en 25 g al mismo porcentaje?', '0,5 g', '2 g', '5 g', '25 × 0,02 = 0,5 g.'],
    ['El aspecto es normal. ¿Qué demuestra sobre estabilidad?', 'Información visual limitada', 'Estabilidad garantizada', 'Esterilidad garantizada', 'La apariencia no sustituye controles.'],
  ],
  insumos: [
    ['Un indicador de proceso es anómalo. ¿Qué corresponde?', 'Retener para evaluación según procedimiento', 'Usar por apariencia', 'Cambiar la etiqueta', 'La anomalía requiere evaluación.'],
    ['Una alerta señala un número de serie. ¿Qué permite delimitarla?', 'Cotejar el número de serie', 'Solo el color', 'Solo el precio', 'La identificación específica delimita el alcance.'],
  ],
  administracion: [
    ['Un pedido de 40 recibe 38. ¿Diferencia?', '2', '78', '38', '40 menos 38 son 2.'],
    ['Un costo de 1500 corresponde a 5 unidades. ¿Costo unitario?', '300', '7500', '150', '1500/5 = 300.'],
  ],
  proyectos: [
    ['Una tasa pasa de 15 % a 8 %. ¿Diferencia absoluta?', '7 puntos porcentuales', '47 puntos porcentuales', '23 puntos porcentuales', '15 menos 8 son 7 puntos.'],
    ['Dos períodos tienen distintos criterios de registro. ¿Qué limita la comparación?', 'La falta de comparabilidad', 'Solo el tamaño del título', 'La presencia de fechas', 'Cambiar criterios puede modificar la tasa observada.'],
  ],
  integracion: [
    ['Una receta omite una unidad. ¿Qué se requiere?', 'Aclaración autorizada', 'Inferencia por costumbre', 'Selección por precio', 'La unidad es necesaria para interpretar.'],
    ['Un incidente se detectó antes de entrega. ¿Qué describe el informe?', 'Hechos, acciones y barreras', 'Daño confirmado sin evidencia', 'Una causa inventada', 'El informe conserva hechos y contexto.'],
    ['Una tasa baja de 15 % a 8 %. ¿Qué diferencia se observa?', '7 puntos porcentuales', '23 puntos porcentuales', '8 unidades', 'La diferencia absoluta es 15 menos 8.'],
  ],
  farmacoterapia: [
    ['Un antihistamínico puede producir somnolencia. ¿Qué se consulta?', 'Advertencias del producto y tratamientos', 'Solo el color', 'Una regla idéntica para todos', 'La sedación varía según agente y contexto.'],
    ['Hierro y levotiroxina aparecen juntos. ¿Qué se reconoce?', 'Posible interferencia de absorción', 'Absorción siempre idéntica', 'Toxicidad confirmada', 'El hierro puede interferir con determinadas formulaciones.'],
    ['Insulina y sulfonilurea figuran en una lista. ¿Qué riesgo se revisa?', 'Hipoglucemia', 'Resistencia bacteriana', 'Ausencia de riesgo', 'Ambos tratamientos pueden contribuir al riesgo.'],
    ['Un glucocorticoide sistémico puede influir en', 'Glucosa y función inmunitaria', 'Solo el color de la orina', 'Solo la síntesis de pared bacteriana', 'Los glucocorticoides modulan múltiples funciones.'],
    ['Un azol sistémico se añade a otros tratamientos. ¿Qué se revisa?', 'Interacciones específicas', 'Solo precio', 'Ausencia de metabolismo', 'Algunos azoles modifican enzimas metabólicas.'],
    ['Un antiepiléptico induce enzimas. ¿Qué puede cambiar?', 'Exposición a otros fármacos', 'Identidad química de todos', 'Solo el envase', 'La inducción puede modificar metabolismo.'],
    ['Una prueba hepática está fuera de rango. ¿Define una dosis por sí sola?', 'No', 'Sí siempre', 'Solo por el nombre', 'La evaluación depende de producto y contexto.'],
    ['Una persona lactante consulta por un producto. ¿Qué se necesita?', 'Valoración específica de beneficio y riesgo', 'Una regla universal', 'Solo la marca', 'La exposición depende de múltiples factores.'],
    ['Una lista de una persona mayor contiene dos marcas del mismo principio activo. ¿Qué se revisa?', 'Posible duplicación', 'Ausencia de riesgo', 'Equivalencia de todas las dosis', 'La conciliación identifica duplicaciones.'],
  ],
};
for (const [id, items] of Object.entries(extraCases)) ASSESSMENT_CASES[id].push(...items);
