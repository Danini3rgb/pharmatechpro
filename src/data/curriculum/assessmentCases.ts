// Assessment-only cases. Each tuple contains question, correct answer, two distractors and feedback.
export const ASSESSMENT_CASES: Record<string, [string, string, string, string, string][]> = {
  quimica: [
    ['Una solución de 0,4 mol/L ocupa 200 mL. ¿Cuántos moles contiene?', '0,08 mol', '0,8 mol', '2 mol', '0,4 × 0,200 = 0,08 mol.'],
    ['Un amortiguador recibe una cantidad de ácido que supera su capacidad. ¿Qué ocurre?', 'El pH puede cambiar considerablemente', 'El pH permanece fijo siempre', 'Desaparece todo el soluto', 'La capacidad de amortiguación es limitada.'],
  ],
  matematica: [
    ['Hay 8 frascos de 15 mL de un colorante a 5 mg/mL. ¿Qué masa de colorante hay en total?', '0,6 g', '6 g', '0,075 g', 'Ocho frascos suman 120 mL. Por 5 mg/mL se obtienen 600 mg, equivalentes a 0,6 g.'],
    ['Las esperas fueron 12, 3, 4, 5 y 36 minutos. ¿Qué mediana y rango corresponden?', '5 y 33 minutos', '12 y 33 minutos', '4 y 24 minutos', 'Ordena 3, 4, 5, 12, 36. El centro es 5 y los extremos distan 33 minutos. La media de 12 responde a otra pregunta.'],
  ],
  anatomia: [
    ['Al subir la temperatura interna aumenta la sudoración. ¿Qué estructura ejecuta la secreción en este circuito?', 'Glándula sudorípara', 'Receptor térmico cutáneo', 'Centro integrador del hipotálamo', 'La glándula es el efector. El receptor detecta cambios y el hipotálamo coordina respuestas.'],
    ['Hay flujo sanguíneo en los capilares de una región pulmonar y poca entrada de aire en sus alvéolos. ¿Qué proceso está directamente reducido según los datos?', 'Ventilación regional', 'Retorno venoso sistémico', 'Perfusión de todos los pulmones', 'La entrada de aire describe ventilación. El caso solo informa del flujo capilar en esa región.'],
  ],
  fisiopatologia: [
    ['Un síntoma aparece en varias enfermedades. ¿Qué conclusión permite por sí solo?', 'Requiere evaluación de contexto', 'Confirma una causa única', 'Define una pauta', 'Los síntomas aislados tienen especificidad limitada.'],
    ['Un alvéolo recibe aire y muy poca sangre. ¿Qué proceso limita el intercambio?', 'Perfusión insuficiente', 'Falta de ventilación exclusivamente', 'Secreción renal', 'El intercambio depende de ventilación y perfusión.'],
  ],
  salud: [
    ["Una persona presenta una solicitud de especialidad sin fecha de atención y quiere saber cuándo acudir. ¿Qué falta verificar?","La programación de la cita","El día de emisión de la solicitud como fecha de atención","El precio del producto","La solicitud y la hora asignada corresponden a pasos diferentes del recorrido."],
    ["Una ficha GES fija un tiempo máximo para una prestación. ¿Qué garantía se está consultando?","Oportunidad","Calidad","Protección financiera","La oportunidad se refiere al plazo definido para una prestación a partir de un evento específico."],
    ["En una fila se pregunta si un vecino pasó a retirar un producto. ¿Qué corresponde hacer?","Explicar el canal formal sin confirmar datos de terceros","Decir solo si vino","Confirmar el horario de su visita","Incluso un sí o un no puede revelar asistencia. Primero se comprueba la autorización y su alcance."],
  ],
  comunicacion: [
    ["Una usuaria dice «ya está listo». ¿Qué pregunta aclara su necesidad sin anticipar la respuesta?","¿Qué trámite espera completar hoy?","¿Entonces ya tiene su hora?","¿Viene a retirar lo mismo de ayer?","La pregunta abierta evita atribuir a la frase un significado que todavía se desconoce."],
    ["Un colega devuelve «quince unidades» tras escuchar «quince cajas». ¿Cómo cierras el circuito?","Corriges la unidad y compruebas la nueva lectura","Confirmas porque el número coincide","Cambias el registro a unidades sin revisar","El número y su unidad forman un dato inseparable. La corrección se comprueba con otra lectura."],
    ["Un traspaso indica «revisar mañana» sin más datos. ¿Qué acuerdo falta?","Tarea concreta, responsable y momento de revisión","Un promedio estimado de los dos recuentos","La opinión del turno sobre el proveedor","Asignar quién hará qué y cuándo facilita comprobar que la tarea se completó."],
  ],
  ingles: [
    ["En la caja «Each bottle contains 30 mL · LOT 003X», ¿qué pondrías en la columna de lote?","003X como texto","30 mL","3X sin ceros iniciales","El lote identifica una partida. Los ceros iniciales forman parte del código."],
    ["«Do not discard the carton until the check is complete». ¿Cuándo termina la restricción expresada?","Al terminar el control","Al abrir el envase","Al recibir la caja","Until marca el límite temporal de la prohibición de desechar."],
    ["Un registro dice «D 4 mg delayed-release capsules». ¿Qué característica debe conservar la traducción?","Liberación diferida","Liberación inmediata","Ausencia de recubrimiento","Delayed-release aporta información sobre el inicio de la liberación."],
    ["Oyes «sixteen packs» por un teléfono con interferencia. ¿Qué frase comprueba número y unidad?","Sixteen packs, one six, correct?","Six zero, right?","Sixteen bottles, right?","La primera opción repite 16 y conserva packs. Las otras cambian la cifra o la unidad."],
  ],
  etica: [
    ["Un profesor necesita enseñar a ordenar atenciones por hora. ¿Qué material permite hacerlo con menor exposición?","Una agenda simulada creada para la actividad","Una agenda real con los nombres en iniciales","Una captura real enviada a un chat cerrado","La secuencia horaria puede enseñarse con datos inventados. Las otras opciones mantienen información de personas reales."],
    ["Una empresa ofrece puntos al local que más venda de su línea. ¿Qué hecho amerita revisión antes de participar?","El beneficio depende de favorecer sus ventas","El premio tiene un nombre comercial","La propuesta está en formato digital","Vincular una ventaja a privilegiar productos puede sesgar decisiones aunque se premie al grupo."],
    ["Una persona autorizada para retirar un documento de mayo recibe un archivo anual antes de salir del establecimiento. ¿Qué discrepancia existe?","El contenido excede el alcance comprobado","La fecha anual da mayor validez","La identidad debe ser siempre falsa","El documento preparado no coincide con el período incluido en la solicitud. Corresponde activar la revisión prevista."],
    ["Se necesitan 950 unidades en paquetes indivisibles de 200. ¿Qué cantidad se debe cotizar para cubrirlas?","Cinco paquetes","Cuatro paquetes","4,75 paquetes físicos","Cuatro aportan 800. Con cinco se cubre la necesidad y quedan 50 unidades."],
  ],
  tic: [
    ["Una guía incluye dos partidas del mismo artículo. ¿Qué diseño permite rastrear ambas sin perder el documento común?","Una fila por partida con referencia a la guía","Una fila con el promedio de los lotes","Dos filas sin referencia al documento","La partida permanece identificable y la referencia conserva el vínculo con la recepción."],
    ["Un saldo inicial de 16 recibe 8 cajas y registra una salida de 5. Si se cuentan 20, ¿cuál es la diferencia físico menos registro?","+1","−1","+4","El cálculo da 19 y la diferencia es 20 menos 19."],
    ["El sistema vuelve a abrir tras una interrupción. ¿Qué dato ayuda a verificar la integridad del inventario?","La última operación validada y los movimientos pendientes","El color de la pantalla inicial","La cantidad de accesos directos","La comparación permite comprobar que no se perdieron ni duplicaron movimientos."],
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
    ['Un sólido iónico conduce muy poco en estado sólido y mucho al disolverse. ¿Qué explica el cambio?', 'Los iones disueltos pueden desplazarse', 'Los núcleos pierden protones', 'El agua convierte los iones en átomos neutros', 'En el cristal los iones están en posiciones fijas. Al disolverse pueden transportar carga a través del líquido.'],
    ['Dos muestras contienen 4 mg de una enzima. Una genera la mitad de producto por minuto en el mismo ensayo. ¿Qué se puede afirmar?', 'Tiene menor actividad por miligramo', 'Ha perdido la mitad de su masa', 'Ha cambiado necesariamente su secuencia', 'Con igual masa, producir la mitad por minuto equivale a la mitad de actividad por mg. El ensayo no identifica la causa.'],
    ['Para A ⇌ B, K = 3. Se miden 0,10 mol/L de A y 0,60 mol/L de B. ¿Qué cambio neto se espera?', 'Aumenta A y disminuye B', 'Aumenta B y disminuye A', 'No cambia la composición', 'Q = 0,60/0,10 = 6 supera a K. El proceso inverso reduce la razón hasta llegar a 3.'],
  ],
  matematica: [
    ['Se detectan diferencias en 5 de 25 pedidos y en 4 de otros 75. ¿Qué porcentaje del conjunto está afectado?', '9 %', '12,67 %', '20 %', 'En total son 9 de 100 pedidos. Promediar los dos porcentajes sin ponderar da demasiado peso al primer grupo.'],
    ['Una mezcla al 4 % m/m tiene densidad de 1,2 g/mL. ¿Qué masa de soluto contienen 50 mL?', '2,4 g', '2 g', '4,8 g', 'Los 50 mL de mezcla pesan 60 g. El 4 % de 60 g es 2,4 g.'],
    ['Un intervalo simétrico va de 14 % a 22 %. ¿Cómo se expresa su estimación y margen?', '18 % con margen de 4 puntos', '18 % con margen de 8 puntos', '14 % con margen de 4 puntos', 'El centro es (14 + 22) / 2 = 18. La amplitud es 8 puntos y el margen es la mitad.'],
  ],
  anatomia: [
    ['En una hora se filtran 80 unidades de X, se reabsorben 55 y se secretan 7. Sin transformación de X, ¿cuántas se excretan?', '32', '18', '25', 'Filtración menos reabsorción más secreción da 80 − 55 + 7 = 32 unidades en esa hora.'],
    ['El impulso llega al extremo de un axón. ¿Qué paso vincula esa llegada con la fusión de vesículas en una sinapsis química típica?', 'Entrada de calcio en la terminal', 'Salida de sodio de las dendritas', 'Entrada de neurotransmisor a la mielina', 'La despolarización abre canales de calcio en la terminal. El calcio que entra favorece la fusión de vesículas.'],
    ['En un eje tiroideo intacto disminuye la señal de retorno de T3 y T4. Si lo demás se mantiene constante, ¿qué tendencia se espera en la hipófisis?', 'Mayor liberación de TSH', 'Menor liberación de TSH', 'Liberación de glucagón', 'Al disminuir la inhibición por retroalimentación, la hipófisis tiende a liberar más TSH. El glucagón procede del páncreas.'],
  ],
  fisiopatologia: [
    ['La creatinina cambia rápidamente. ¿Qué supuesto puede fallar en una estimación renal?', 'La estabilidad de creatinina', 'La existencia de unidades', 'La presencia de plasma', 'Algunas estimaciones suponen estabilidad.'],
    ['Una persona tiene rubor. ¿Qué permite afirmar ese dato aislado?', 'Es una observación con varias causas posibles', 'Confirma una infección', 'Determina un tratamiento', 'El rubor tiene especificidad limitada.'],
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
