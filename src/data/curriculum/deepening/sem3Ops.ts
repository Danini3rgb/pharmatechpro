import type { LessonEnrichment } from './types';

export const SEM3_OPS_ENRICHMENT: Record<string, Record<string, LessonEnrichment>> = {
  logistica: {
    'Recepción y trazabilidad': {
      sections: [
        [
          'Control técnico versus control administrativo en recepción',
          'La recepción en farmacia y bodega integra dos verificaciones inseparables: la administrativa (orden de compra, guía de despacho/factura, cantidades y precios pactados) y la técnica (identidad exacta, concentración, forma farmacéutica, número de lote, fecha de vencimiento, integridad física del embalaje, sellos de seguridad y condiciones térmicas durante el transporte).',
          'Si un producto presenta discrepancia documental, daño físico o ausencia de registro térmico en cadena de frío, no debe ingresar al área de stock disponible: pasa a estado de cuarentena debidamente rotulada hasta resolución documentada.',
        ],
        [
          'Trazabilidad ascendente y descendente',
          'La trazabilidad permite reconstruir tanto el origen del medicamento (proveedor, fabricante, lote, guía y fecha de ingreso) como su destino (servicio clínico, paciente o receta cuando aplique). Esta doble cadena es indispensable ante alertas de calidad, retiros voluntarios o fiscalizaciones del ISP.',
        ],
      ],
      table: {
        caption: 'Estados operativos en el área de recepción',
        rows: [
          ['Estado', 'Criterio de asignación', 'Disponibilidad para dispensación'],
          ['Disponible / Liberado', 'Verificación administrativa y técnica conforme', 'Apto para despacho bajo FEFO'],
          ['Cuarentena', 'Daño, discrepancia de lote, vencimiento corto o duda térmica', 'Bloqueado; prohibido despachar hasta evaluación'],
          ['Rechazado', 'No conformidad confirmada (envase abierto, producto erróneo)', 'Separado para devolución o destrucción autorizada'],
        ],
      },
      examples: [
        [
          'Recepción parcial con dos lotes distintos',
          [
            'Llegan 30 cajas de un antihipertensivo: 20 pertenecen al lote A (vence 05/2027) y 10 al lote B (vence 11/2028).',
            'La guía solo declara el lote A.',
            'Se registra exactamente lo recibido por lote, se separa la diferencia en cuarentena y se solicita rectificación formal del proveedor antes de liberar.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Entrega de biológicos sin indicador de temperatura',
        context: 'Llega una caja térmica con vacunas, pero el registrador de datos no viene adjunto ni hay evidencia de temperatura durante el trayecto.',
        analysis: 'La ausencia de registro no confirma que la cadena de frío se haya perdido, pero tampoco permite certificar su integridad.',
        decision: 'Ingresar la partida a cámara refrigerada identificada en cuarentena, registrar hora de llegada y temperatura interna, y no liberar hasta que el proveedor entregue evidencia y el responsable evalúe.',
      },
      commonErrors: [
        ['Firmar conformidad de recepción «de inmediato» sin revisar el interior', 'La firma acredita cantidad y estado aparente; verifica primero al menos lote, vencimiento, sello y temperatura.'],
        ['Mezclar lotes distintos bajo un solo código genérico en el sistema', 'Impide ubicar unidades afectadas durante un retiro sanitario del ISP.'],
      ],
      practice: [
        ['¿Qué diferencia a la cuarentena del rechazo definitivo?', 'La cuarentena retiene temporalmente un producto mientras se evalúa una duda o discrepancia; el rechazo aplica cuando la no conformidad ya fue confirmada.'],
        ['¿Qué datos técnicos mínimos deben capturarse al recibir un lote?', 'Identidad/concentración, número de lote, fecha de vencimiento, integridad física y condiciones de conservación.'],
      ],
      unitSummary: 'Una recepción segura combina control administrativo y técnico, registra lotes separados y usa cuarentena ante cualquier duda para garantizar trazabilidad completa.',
      sources: [
        ['OMS · Good Storage and Distribution Practices', 'https://www.who.int/publications/i/item/9789240014510'],
        ['ISP Chile · Buenas Prácticas de Almacenamiento y Distribución', 'https://www.ispch.cl/anamed/'],
      ],
    },
    'Rotación de inventario': {
      sections: [
        [
          'Criterios FEFO, FIFO y LIFO en farmacia',
          'En productos con fecha de vencimiento, el estándar sanitario prioritario es FEFO (First Expired, First Out: primero en vencer, primero en salir), independientemente de la fecha de ingreso. Un lote recién llegado podría vencer antes que otro antiguo debido a compras diferidas o devoluciones autorizadas.',
          'FIFO (primero en entrar, primero en salir) solo resulta equivalente a FEFO cuando los vencimientos son estrictamente cronológicos según ingreso. Sin embargo, FEFO únicamente se aplica a lotes aptos y liberados: jamás se despacha antes un lote retenido o vencido.',
        ],
        [
          'Gestión preventiva de vencimientos cortos',
          'Los inventarios cíclicos permiten detectar lotes próximos a vencer (por ejemplo, con 3 a 6 meses de anticipación) para gestionar redistribución interna, uso priorizado o devolución conforme a convenio, evitando pérdidas económicas y riesgo de dispensar productos caducados.',
        ],
      ],
      table: {
        caption: 'Comparación de métodos de rotación en bodega farmacéutica',
        rows: [
          ['Método', 'Regla de salida', 'Aplicación en farmacia'],
          ['FEFO', 'Sale primero el lote apto con vencimiento más cercano', 'Estándar principal para medicamentos e insumos estériles'],
          ['FIFO', 'Sale primero el lote ingresado más temprano', 'Útil como respaldo en productos sin caducidad crítica'],
          ['LIFO', 'Sale primero el último ingresado', 'Inadecuado para productos farmacéuticos perecibles'],
        ],
      },
      examples: [
        [
          'Aplicación correcta de FEFO con un lote retenido',
          [
            'Lote X vence en 03/2027 pero está en cuarentena por alerta de calidad; Lote Y vence en 06/2027 y está liberado; Lote Z vence en 12/2027 y está liberado.',
            'El orden FEFO solo considera unidades aptas.',
            'Se despacha primero el Lote Y, manteniendo X bloqueado hasta resolución.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Conteo cíclico revela cajas vencidas al fondo de estantería',
        context: 'Durante un reordenamiento se encuentran tres cajas caducadas detrás de stock nuevo.',
        analysis: 'Indica falla al reponer (se colocó stock nuevo adelante en vez de detrás del stock con vencimiento próximo) y ausencia de revisión periódica de caducidades.',
        decision: 'Retirar de inmediato las cajas caducadas al área de segregación/baja documentada, registrar merma según protocolo y reforzar la reposición FEFO en el turno.',
      },
      commonErrors: [
        ['Despachar el lote que vence antes aun estando bloqueado en cuarentena', 'FEFO nunca se impone sobre el estado de calidad del lote.'],
        ['Reponer colocando cajas nuevas al frente del estante', 'Oculta los vencimientos próximos y eleva mermas e incidentes.'],
      ],
      practice: [
        ['¿Por qué FEFO supera a FIFO en logística farmacéutica?', 'Porque prioriza la fecha real de caducidad y no solo el orden de entrada a bodega.'],
        ['¿Qué debe hacerse si el lote con vencimiento más próximo tiene una alerta de calidad pendiente?', 'Mantenerlo segregado en cuarentena y utilizar el siguiente lote apto y liberado.'],
      ],
      unitSummary: 'FEFO garantiza menor merma y mayor seguridad clínica siempre que se aplique exclusivamente sobre stock liberado y respaldado por conteos cíclicos periódicos.',
      sources: [
        ['OMS · Good Storage Practices', 'https://www.who.int/publications/i/item/9789240014510'],
        ['MINSAL · Norma Técnica de Almacenamiento', 'https://www.minsal.cl/'],
      ],
    },
    'Abastecimiento': {
      sections: [
        [
          'Ciclo de abastecimiento y continuidad asistencial',
          'Un abastecimiento farmacéutico eficaz equilibra dos riesgos opuestos: el quiebre de stock (que interrumpe tratamientos críticos) y el sobreabastecimiento (que inmoviliza presupuesto, satura bodegas y aumenta riesgo de vencimiento). Incluye estimación de demanda, selección/evaluación de proveedores autorizados, emisión de compra, seguimiento de entrega y evaluación posrecepción.',
          'La clasificación ABC–VEN combina impacto económico (A: mayor gasto, B: intermedio, C: menor) con criticidad sanitaria (V: vital, E: esencial, N: no esencial) para priorizar qué ítems requieren mayor frecuencia de seguimiento.',
        ],
        [
          'Variabilidad de consumo y factores estacionales',
          'La demanda farmacéutica no es constante: infecciones respiratorias invernales, campañas sanitarias o cambios de protocolos clínicos desplazan rápidamente el consumo promedio. Analizar series históricas junto con información epidemiológica mejora la planificación.',
        ],
      ],
      table: {
        caption: 'Matriz simplificada ABC–VEN para priorizar compras',
        rows: [
          ['Categoría', 'Ejemplo orientativo', 'Enfoque de gestión'],
          ['Vital (V)', 'Adrenalina, insulina, antídotos críticos', 'Cero tolerancia al quiebre; stock de seguridad robusto'],
          ['Esencial (E)', 'Antihipertensivos y antibióticos de primera línea', 'Monitoreo regular y proveedor alternativo'],
          ['No esencial (N)', 'Suplementos opcionales de baja criticidad', 'Compras ajustadas a rotación real para evitar mermas'],
        ],
      },
      examples: [
        [
          'Priorización frente a presupuesto limitado',
          [
            'Un establecimiento cuenta con presupuesto mensual acotado y debe reponer tanto un fármaco vital de bajo costo como un producto estético de alto margen.',
            'La matriz VEN sitúa la continuidad terapéutica crítica por sobre la demanda discrecional.',
            'Se asegura primero cobertura de ítems vitales y esenciales con proveedores habilitados.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Aviso de quiebre temporal de proveedor principal',
        context: 'El proveedor habitual informa que retrasará tres semanas el despacho de un medicamento esencial para crónicos.',
        analysis: 'Esperar pasivamente hasta agotar stock genera interrupciones de tratamiento y sobrecarga de urgencia.',
        decision: 'Calcular días de cobertura actual, notificar al químico farmacéutico/jefatura, consultar disponibilidad en proveedores alternativos autorizados y alertar al equipo clínico si existe riesgo de desabastecimiento.',
      },
      commonErrors: [
        ['Planificar solo con el promedio del último mes sin considerar estacionalidad', 'Invierno y campañas de salud pueden duplicar el consumo de ciertos grupos terapéuticos.'],
        ['Concentrar compras críticas en un único proveedor sin plan B', 'Aumenta la vulnerabilidad ante quiebres de fabricación o logística.'],
      ],
      practice: [
        ['¿Qué dos variables combina la clasificación ABC–VEN?', 'Impacto presupuestario (ABC) y criticidad sanitaria para el paciente (VEN).'],
        ['¿Por qué el sobreabastecimiento también constituye un riesgo sanitario y financiero?', 'Inmoviliza recursos, satura áreas de almacenamiento (incluida cadena de frío) y aumenta la probabilidad de vencimientos.'],
      ],
      unitSummary: 'El abastecimiento estratégico evita tanto quiebres como excesos apoyándose en demanda ajustada, proveedores autorizados y priorización ABC–VEN.',
      sources: [
        ['OPS/OMS · Gestión del Suministro de Medicamentos', 'https://www.paho.org/es'],
        ['CENABAST · Abastecimiento Público en Chile', 'https://www.cenabast.cl/'],
      ],
    },
    'Punto de reposición': {
      sections: [
        [
          'Modelo matemático de punto de reposición (ROP)',
          'El punto de reposición indica el nivel exacto de inventario que debe gatillar un nuevo pedido para recibir mercadería antes de agotar existencias. Su fórmula básica es: ROP = (Consumo promedio diario × Tiempo de entrega en días) + Stock de seguridad.',
          'El stock de seguridad absorbe variaciones imprevistas en la demanda diaria o retrasos del proveedor durante el plazo de entrega (lead time). Un error frecuente es olvidar incluir el stock de seguridad o mezclar consumo semanal con tiempo de entrega en días.',
        ],
        [
          'Cobertura en días (días de stock)',
          'Para interpretar rápidamente si el inventario actual alcanza, se divide el stock disponible apto por el consumo promedio diario. Así, 120 unidades con consumo de 8 unidades/día representan 15 días de cobertura.',
        ],
      ],
      table: {
        caption: 'Variables del cálculo de punto de reposición y errores de unidad',
        rows: [
          ['Variable', 'Unidad obligatoria', 'Error frecuente'],
          ['Consumo promedio (d)', 'Unidades / día (o mes, si todo está en meses)', 'Mezclar cajas con comprimidos individuales'],
          ['Tiempo de entrega (L)', 'Días corridos o hábiles consistentes', 'Contar días hábiles del proveedor como corridos'],
          ['Stock de seguridad (SS)', 'Unidades (misma unidad que d)', 'Omitirlo y quedar expuesto ante cualquier atraso'],
        ],
      },
      examples: [
        [
          'Cálculo completo de ROP y decisión de compra',
          [
            'Un hospital consume 15 frascos/día, el proveedor demora 6 días en entregar y el stock de seguridad definido es 40 frascos.',
            'Demanda durante la entrega = 15 × 6 = 90 frascos.',
            'ROP = 90 + 40 = 130 frascos. Si hoy existen 125 frascos aptos, corresponde emitir pedido de inmediato (no esperar a cero).',
          ],
        ],
      ],
      applicationCase: {
        title: 'Stock teórico superior al físico al calcular reposición',
        context: 'El sistema muestra 140 unidades, por lo que no emite alerta sobre un ROP de 130. Sin embargo, 25 de esas unidades están en cuarentena.',
        analysis: 'Las unidades retenidas no están disponibles para dispensación. El stock realmente utilizable es 140 − 25 = 115 unidades, por debajo del punto de reposición.',
        decision: 'Restar stock retenido, vencido o dañado antes de calcular cobertura, y gatillar el pedido oportunamente.',
      },
      commonErrors: [
        ['Usar el stock total contable incluyendo unidades en cuarentena', 'Solo el stock liberado y apto protege la continuidad asistencial.'],
        ['Mezclar unidades (consumo en comprimidos vs pedido en cajas de 30)', 'Homologar todas las variables a la misma presentación antes de multiplicar o sumar.'],
      ],
      practice: [
        ['Con consumo de 12 unidades/día, entrega de 5 días y stock de seguridad de 20 unidades, ¿cuál es el ROP?', 'ROP = (12 × 5) + 20 = 60 + 20 = 80 unidades.'],
        ['¿Qué representa un stock actual de 100 unidades si el consumo es 10 unidades/día?', 'Una cobertura estimada de 10 días (si no hay variaciones abruptas ni unidades bloqueadas).'],
      ],
      unitSummary: 'El punto de reposición traduce consumo, plazo de entrega y margen de seguridad en una alerta objetiva que solo funciona usando unidades homogéneas y stock apto real.',
      sources: [
        ['WHO · Managing Supply Chains', 'https://www.who.int/teams/health-product-policy-and-standards'],
        ['CENABAST · Logística Farmacéutica', 'https://www.cenabast.cl/'],
      ],
    },
    'Excursiones de temperatura': {
      sections: [
        [
          'Cadena de frío y rango estándar (2 °C a 8 °C)',
          'Vacunas, insulinas cerradas, biológicos y ciertos reactivos requieren conservación estricta entre 2 °C y 8 °C (salvo indicación distinta en su registro sanitario). Tanto el sobrecalentamiento (> 8 °C) como la congelación (< 2 °C o < 0 °C) pueden degradar proteínas o adyuvantes de manera irreversible, incluso sin cambios visibles en color o turbidez.',
          'En Chile, la Norma Técnica de Cadena de Frío del MINSAL define registro diario mínimo (dos veces al día con termómetro máxima/mínima calibrado o dataloggers continuos), alarma de contingencia y plan de respaldo eléctrico.',
        ],
        [
          'Gestión documentada de una excursión térmica',
          'Una excursión no implica necesariamente descartar todo de inmediato ni tampoco liberar por intuición. Se registra temperatura máxima/mínima, duración total estimada fuera de rango, productos/lotes afectados y causa aparente; el stock se segrega en cuarentena refrigerada y el químico farmacéutico o autoridad correspondiente evalúa estabilidad con datos del fabricante.',
        ],
      ],
      table: {
        caption: 'Diferencia entre brecha de registro y excursión confirmada',
        rows: [
          ['Evento', 'Evidencia disponible', 'Conducta inmediata'],
          ['Excursión confirmada', 'Termómetro o datalogger muestra valor fuera de rango (p. ej., 11 °C o −1 °C)', 'Cuarentena refrigerada, identificar lotes y solicitar evaluación de estabilidad'],
          ['Brecha de registro', 'Faltan lecturas durante un intervalo (corte de batería/omisión)', 'No asumir estabilidad; documentar intervalo sin datos y escalar al responsable'],
          ['Rango correcto', 'Lecturas continuas dentro de especificaciones autorizadas', 'Mantener stock disponible y archivar gráfico'],
        ],
      },
      examples: [
        [
          'Corte de suministro eléctrico nocturno',
          [
            'A las 08:00 h el termómetro de máxima/mínima marca máxima 10,5 °C y actual 4,2 °C.',
            'Aunque la temperatura actual volvió a rango, el registro confirma que existió una excursión por sobre 8 °C durante la noche.',
            'No se reinicia el termómetro sin registrar primero los datos; se segregan los lotes en cuarentena y se notifica al químico farmacéutico con el gráfico del equipo.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Vacunas expuestas brevemente a congelación',
        context: 'Un refrigerador doméstico mal calibrado registra −2 °C en la bandeja superior donde se almacenaban vacunas sensibles a congelación.',
        analysis: 'La congelación puede ser aún más destructiva que el calor moderado para vacunas con adyuvantes de aluminio, y no siempre se detecta a simple vista.',
        decision: 'Bloquear los lotes afectados, no utilizar ni congelar nuevamente, documentar tiempo y ubicación exacta en el equipo, y activar evaluación oficial según Norma Técnica MINSAL.',
      },
      commonErrors: [
        ['Mirar solo la temperatura actual e ignorar la máxima/mínima acumulada', 'Oculta excursiones ocurridas durante la noche o fin de semana.'],
        ['Confiar en que «si no cambió de color, sigue sirviendo»', 'La pérdida de potencia de biológicos y vacunas casi nunca produce cambios visuales.'],
      ],
      practice: [
        ['¿Por qué una excursión hacia temperaturas bajo 2 °C es peligrosa en vacunas y biológicos?', 'Porque puede provocar congelación irreversible y desnaturalización de proteínas o adyuvantes sin alterar la apariencia física.'],
        ['¿Qué debe hacerse antes de resetear un termómetro de máxima/mínima que marcó alerta?', 'Registrar la hora, valores máximo/mínimo/actual, revisar lotes afectados y conservar la evidencia para evaluación técnica.'],
      ],
      unitSummary: 'La integridad de la cadena de frío depende de monitoreo continuo (máxima/mínima o datalogger), cuarentena inmediata ante excursiones y evaluación de estabilidad basada en evidencia.',
      sources: [
        ['MINSAL · Manual de Cadena de Frío', 'https://www.minsal.cl/'],
        ['WHO · Temperature Monitoring of Vaccines', 'https://www.who.int/teams/immunization-vaccines-and-biologicals/essential-programme-on-immunization/supply-chain'],
      ],
    },
  },
  magistral: {
    'Prescripción y documentación': {
      sections: [
        [
          'Marco de preparaciones magistrales y oficinales (D.S. 79)',
          'En Chile, el Decreto Supremo 79 regula los recetarios magistrales y oficinales. Una fórmula magistral se elabora exclusivamente para un paciente individual a partir de una prescripción médica válida; una preparación oficinal responde a formulaciones descritas en farmacopeas oficiales. No son equivalentes a especialidades industriales registradas y exigen trazabilidad rigurosa de cada insumo.',
          'Toda orden debe especificar claramente paciente, prescriptor, composición cuali-cuantitativa completa (principios activos y vehículo o excipientes cuando corresponda), forma farmacéutica, cantidad total, posología, fecha y firma válida.',
        ],
        [
          'Orden de elaboración y hoja de registro maestro',
          'Antes de pesar cualquier materia prima, el recetario genera una hoja o registro de elaboración vinculado a un número interno correlativo que conecta: receta original, ficha técnica y certificados de análisis de cada insumo, lote utilizado, balanza empleada, controles realizados, etiqueta final y responsable químico farmacéutico que libera.',
        ],
      ],
      table: {
        caption: 'Diferencia entre fórmula magistral, preparado oficinal y especialidad industrial',
        rows: [
          ['Tipo', 'Base de elaboración', 'Alcance'],
          ['Fórmula magistral', 'Prescripción médica individualizada', 'Un paciente específico; no se almacena en serie'],
          ['Preparado oficinal', 'Monografía farmacopeica oficial', 'Preparación normalizada autorizada en recetario'],
          ['Especialidad farmacéutica', 'Registro sanitario ISP industrial', 'Producción en lote a gran escala'],
        ],
      },
      examples: [
        [
          'Verificación de orden magistral con dato incompleto',
          [
            'Una receta solicita «crema con hidrocortisona 1 %, 30 g» pero omite si requiere base emoliente, ungüento o crema hidratante específica.',
            'El vehículo modifica absorción cutánea, estabilidad y tolerancia.',
            'Se suspende el ingreso a producción hasta que el químico farmacéutico aclare el vehículo con el prescriptor y documente la respuesta.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Materia prima sin certificado de análisis ni lote legible',
        context: 'Se dispone de un frasco de principio activo en el recetario cuya etiqueta de proveedor se encuentra borrosa.',
        analysis: 'Utilizar una materia prima sin identidad ni calidad verificable compromete la seguridad del paciente y rompe la cadena de trazabilidad legal.',
        decision: 'Separar el frasco en cuarentena, prohibir su uso en preparaciones y notificar al químico farmacéutico responsable para verificar respaldo documental o disponer su baja.',
      },
      commonErrors: [
        ['Elaborar una fórmula magistral de forma anticipada para venderla «de mostrador»', 'La magistral requiere prescripción individualizada; producir stock sin receta infringe el D.S. 79.'],
        ['Omitir el lote de las materias primas en la hoja de elaboración', 'Impide rastrear qué pacientes recibieron un insumo afectado ante una alerta de calidad.'],
      ],
      practice: [
        ['¿Qué decreto supremo chileno regula los recetarios de farmacia y preparaciones magistrales?', 'El Decreto Supremo 79 (D.S. 79) del MINSAL.'],
        ['¿Por qué el vehículo o base de una crema no es un detalle menor?', 'Porque influye directamente en la liberación del activo, penetración cutánea, estabilidad y tolerancia dermatológica.'],
      ],
      unitSummary: 'Una preparación magistral comienza con una receta completa y verificada, apoyada en materias primas trazables y hoja de elaboración auditada conforme al D.S. 79.',
      sources: [
        ['BCN · D.S. 79 Reglamento Aplicable a la Elaboración de Preparados Farmacéuticos', 'https://www.bcn.cl/leychile/navegar?idNorma=1022036'],
        ['ISP Chile · Recetario Magistral', 'https://www.ispch.cl/anamed/'],
      ],
    },
    'Formas y compatibilidad': {
      sections: [
        [
          'Relación entre forma farmacéutica y propiedades fisicoquímicas',
          'Las soluciones requieren solubilidad completa del principio activo en el vehículo; las suspensiones contienen partículas sólidas insolubles dispersas que exigen agente suspensor y agitación previa; las emulsiones (aceite en agua O/W o agua en aceite W/O) combinan fases inmiscibles estabilizadas por tensioactivos; y los ungüentos/geles varían en hidrofilia y oclusividad.',
          'Una incompatibilidad puede ser física (precipitación, separación de fases, licuefacción), química (hidrólisis, oxidación, variación de pH) o terapéutica. No siempre produce un cambio visible inmediato.',
        ],
        [
          'Impacto del pH y orden de mezclado',
          'El pH gobierna el estado de ionización de ácidos y bases débiles, condicionando solubilidad y estabilidad química. Un orden de mezclado inadecuado puede causar precipitaciones locales irreversibles o ruptura de emulsiones.',
        ],
      ],
      table: {
        caption: 'Características comparativas de formas semisólidas y líquidas',
        rows: [
          ['Forma', 'Estructura básica', 'Requisito clave de calidad'],
          ['Solución', 'Soluto totalmente disuelto en fase homogénea', 'Claridad, ausencia de cristales y pH compatible'],
          ['Suspensión', 'Sólido disperso en líquido', 'Redispersión uniforme tras agitación suave'],
          ['Emulsión (O/W o W/O)', 'Fases acuosa y oleosa estabilizadas con emulgente', 'Sin separación de fases (cremado/coalescencia)'],
        ],
      },
      examples: [
        [
          'Evaluación de separación de fases en una crema',
          [
            'Una muestra de emulsión preparada hace dos días exhibe una capa oleosa libre en la superficie.',
            'Indica inestabilidad física (coalescencia / ruptura de emulsión).',
            'No basta agitarla manualmente para homogeneizarla temporalmente; debe evaluarse la fórmula y rechazarse el lote.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Incorporación de un activo sensible a la oxidación',
        context: 'Una fórmula magistral incluye un principio activo que se oscurece rápidamente al exponerse al aire y la luz.',
        analysis: 'Sin protección antioxidante o envase adecuado, la degradación química disminuye la potencia antes del fin del tratamiento.',
        decision: 'Revisar la literatura magistral, usar envase opaco o ámbar hermético conforme al protocolo aprobado y registrar las condiciones de almacenamiento en la etiqueta.',
      },
      commonErrors: [
        ['Suponer que la ausencia de precipitado garantiza estabilidad química', 'La hidrólisis u oxidación pueden degradar gran parte del fármaco sin alterar la transparencia.'],
        ['Mezclar todos los componentes de una vez sin seguir el orden técnico', 'Puede precipitar electrolitos o romper sistemas emulsionados.'],
      ],
      practice: [
        ['¿Qué distingue una emulsión O/W de una W/O?', 'En O/W las gotitas oleosas están dispersas en fase externa acuosa (más lavable); en W/O el agua está dispersa en fase externa oleosa (más oclusiva).'],
        ['¿Qué problema revela una capa oleosa persistente sobre una crema?', 'Separación de fases / inestabilidad física de la emulsión.'],
      ],
      unitSummary: 'Seleccionar forma farmacéutica, pH, envase y orden de mezclado evita incompatibilidades físicas y químicas que comprometen eficacia y seguridad.',
      sources: [
        ['ISP Chile · Guía de Preparaciones Magistrales', 'https://www.ispch.cl/'],
        ['OMS · International Pharmacopoeia', 'https://www.who.int/teams/health-product-policy-and-standards/standards-and-specifications/norms-and-standards/pharmacopoeia'],
      ],
    },
    'Calidad y estabilidad': {
      sections: [
        [
          'Plazo de validez (Beyond-Use Date) versus fecha de vencimiento',
          'Los insumos comerciales tienen una fecha de vencimiento industrial respaldada por estudios de estabilidad del fabricante en envase sellado. En cambio, una preparación magistral recibe un plazo de validez o fecha límite de uso (BUD) mucho más corto, determinado según naturaleza química, contenido acuoso, presencia de preservantes, envase y evidencia compendial.',
          'Las preparaciones acuosas sin preservantes poseen un riesgo microbiológico mucho más alto que las anhidras o sólidas, por lo que requieren conservación estricta y plazos más breves.',
        ],
        [
          'Controles organolépticos y físicos básicos',
          'Al finalizar cada elaboración se verifica apariencia, color, olor característico, homogeneidad, ausencia de partículas extrañas, pH cuando corresponda, peso o volumen final dentro de tolerancia y cierre hermético del envase.',
        ],
      ],
      table: {
        caption: 'Factores que acortan el plazo de validez en preparaciones magistrales',
        rows: [
          ['Factor', 'Riesgo asociado', 'Medida de control'],
          ['Contenido acuoso', 'Hidrólisis química y crecimiento microbiano', 'Preservante autorizado, refrigeración si aplica y plazo breve'],
          ['Exposición lumínica y oxígeno', 'Oxidación o fotodegradación', 'Envase ámbar/opaco bien cerrado'],
          ['Temperatura elevada', 'Acelera degradación y separación de fases', 'Indicar almacenamiento exacto en etiqueta'],
        ],
      },
      examples: [
        [
          'Asignación cautelosa de etiqueta de estabilidad',
          [
            'Un principio activo en polvo vence en 2029, pero se emplea en una suspensión oral acuosa extemporánea.',
            'No se traslada el año 2029 a la botella dispensada: el agua y la manipulación reducen la estabilidad.',
            'Se asigna el plazo de validez autorizado por el recetario conforme a evidencia de estabilidad y nunca superior al vencimiento más próximo de sus insumos.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Variación de peso neto fuera de especificación',
        context: 'El control final de una crema de 50 g marca 44 g en balanza calibrada.',
        analysis: 'Una desviación de −12 % supera la tolerancia aceptable y sugiere error de pesada, pérdida excesiva en trasvasije o falta de calibración.',
        decision: 'No liberar la preparación, revisar el registro de pesadas y estado de calibración de la balanza, e informar al químico farmacéutico para decisión documentada.',
      },
      commonErrors: [
        ['Asignar al preparado magistral la misma fecha de vencimiento del envase de materia prima', 'La manipulación y la matriz química cambian drásticamente la estabilidad.'],
        ['Omitir el control de peso/volumen final antes del etiquetado', 'Impide detectar pérdidas importantes de producto o errores de preparación.'],
      ],
      practice: [
        ['¿Por qué una solución acuosa oral preparada en recetario exige mayor cautela microbiológica que una cápsula seca?', 'Porque el agua favorece el crecimiento de microorganismos y reacciones hidrolíticas.'],
        ['¿Cuál es la regla respecto al plazo de validez frente al insumo más próximo a vencer?', 'El plazo de validez asignado nunca puede superar la fecha de vencimiento de ninguno de sus componentes.'],
      ],
      unitSummary: 'La calidad magistral integra controles finales verificables y un plazo de validez conservador acorde a la matriz, envase y estabilidad real de la formulación.',
      sources: [
        ['BCN · D.S. 79', 'https://www.bcn.cl/leychile/navegar?idNorma=1022036'],
        ['NCBI · Compounding Quality Standards', 'https://www.ncbi.nlm.nih.gov/books/'],
      ],
    },
    'Cálculo de fórmula': {
      sections: [
        [
          'Expresiones porcentuales (% p/p, % p/v y % v/v)',
          'En formulación farmacéutica es indispensable distinguir: % p/p (gramos de soluto por 100 g de preparado total, típico de cremas y ungüentos), % p/v (gramos de soluto por 100 mL de solución total, típico de soluciones líquidas) y % v/v (mL de líquido por 100 mL de solución total). Confundir gramos con mililitros en vehículos cuya densidad no es 1 g/mL introduce errores significativos.',
          'Al preparar una masa total en cremas o polvos, el vehículo se calcula «cantidad suficiente para» (c.s.p.): masa de excipiente = masa total − suma de masas de todos los demás componentes.',
        ],
        [
          'Factor de corrección por pureza o sal',
          'Cuando una materia prima se presenta como sal o hidrato, o posee potencia inferior al 100 % según certificado de análisis, el químico farmacéutico verifica el factor de equivalencia estequiométrica para pesar exactamente la cantidad requerida de base activa.',
        ],
      ],
      table: {
        caption: 'Resumen de concentraciones porcentuales en formulación',
        rows: [
          ['Notación', 'Definición exacta', 'Ejemplo'],
          ['% p/p', 'g de soluto en 100 g de producto final', 'Crema de urea 10 % p/p → 10 g urea + 90 g base = 100 g'],
          ['% p/v', 'g de soluto en 100 mL de solución final', 'NaCl 0,9 % p/v → 0,9 g NaCl c.s.p. 100 mL agua'],
          ['% v/v', 'mL de soluto líquido en 100 mL de solución', 'Alcohol 70 % v/v → 70 mL alcohol absoluto c.s.p. 100 mL'],
        ],
      },
      examples: [
        [
          'Cálculo de una crema al 2 % p/p para 60 g totales',
          [
            'Masa de principio activo = (2 g / 100 g) × 60 g = 1,2 g.',
            'Masa de base c.s.p. 60 g = 60 g − 1,2 g = 58,8 g.',
            'Verificación: 1,2 g + 58,8 g = 60,0 g; proporción = 1,2 / 60 = 0,02 = 2 % p/p.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Doble verificación de decimal en cálculo de fórmula',
        context: 'Una orden pide ácido salicílico 0,5 % p/p en 40 g, pero un borrador anota 2,0 g de activo.',
        analysis: '2,0 g en 40 g equivalen a (2,0 / 40) × 100 = 5 % p/p — diez veces la concentración prescrita.',
        decision: 'Recalcular de forma independiente: (0,5 / 100) × 40 g = 0,2 g de activo y 39,8 g de base. Documentar el doble chequeo antes de pesar.',
      },
      commonErrors: [
        ['Sumar el vehículo completo al activo (ej. 1,2 g + 60 g = 61,2 g)', 'Subestima la concentración real; usa siempre la resta para «c.s.p.».'],
        ['Error de diez veces (factor 10) por coma decimal', 'Verifica el resultado final dividiendo masa de activo entre masa total y multiplicando por 100.'],
      ],
      practice: [
        ['¿Cuántos gramos de principio activo y cuántos de base se requieren para 120 g de ungüento al 3 % p/p?', 'Activo: (3/100) × 120 = 3,6 g. Base c.s.p. 120 g: 120 − 3,6 = 116,4 g.'],
        ['¿Por qué una solución al 5 % p/v contiene 5 g en 100 mL y no necesariamente 5 g + 100 mL?', 'Porque el volumen total final debe ser exactamente 100 mL (c.s.p.), ya que el soluto ocupa volumen.'],
      ],
      unitSummary: 'Dominar % p/p, % p/v, c.s.p. y verificación inversa con doble chequeo independiente previene errores de diez veces y desviaciones de potencia.',
      sources: [
        ['BCN · D.S. 79', 'https://www.bcn.cl/leychile/navegar?idNorma=1022036'],
        ['NCBI · Pharmaceutical Calculations Foundations', 'https://www.ncbi.nlm.nih.gov/books/'],
      ],
    },
    'Control y trazabilidad': {
      sections: [
        [
          'Rotulado reglamentario de preparaciones magistrales',
          'La etiqueta final es la interfaz de seguridad hacia el paciente. Debe contener de manera legible e indeleble: identificación del establecimiento y del paciente, nombre del prescriptor, número correlativo interno, composición cuali-cuantitativa completa, vía de administración y posología, fecha de elaboración y fecha límite de uso (BUD), condiciones de conservación y advertencias especiales (ej. «Uso externo», «Agitar antes de usar», «Mantener refrigerado»).',
          'Ninguna preparación abandona el recetario sin inspección final, verificación de concordancia entre receta, hoja de elaboración y etiqueta, y firma liberadora del químico farmacéutico.',
        ],
        [
          'Muestreo y conclusiones válidas',
          'Evaluar una única muestra o unidad permite afirmar conformidad solo respecto de esa muestra evaluada, no extrapolar automáticamente al lote completo sin un plan de muestreo representativo y validado.',
        ],
      ],
      table: {
        caption: 'Verificaciones de liberación final en recetario magistral',
        rows: [
          ['Control', 'Qué se contrasta', 'Riesgo evitado'],
          ['Identidad y rótulo', 'Paciente, fórmula, concentración y advertencias vs receta original', 'Entrega cruzada o uso por vía incorrecta'],
          ['Trazabilidad', 'Número correlativo, lotes de insumos, firma preparador y liberador', 'Imposibilidad de investigación ante reclamo o RAM'],
          ['Conservación', 'Envase adecuado y condiciones explícitas de temperatura/luz', 'Degradación prematura en domicilio'],
        ],
      },
      examples: [
        [
          'Detección de etiqueta errónea antes de la entrega',
          [
            'Una crema dermatológica de uso externo lleva por error una advertencia de otra preparación oral.',
            'La inspección de liberación confronta el rótulo impreso contra la receta médica y la hoja de trabajo.',
            'Se retiene la entrega, se reimprime la etiqueta correcta, se destruye la errónea y se deja constancia en el registro de control.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Reclamo de paciente por cambio de consistencia',
        context: 'Una persona vuelve tres días después indicando que su preparación se separó en dos fases.',
        analysis: 'Gracias al número correlativo de la etiqueta es posible rastrear en minutos la hoja maestra, lotes de materias primas, fecha de elaboración y otros registros del mismo día.',
        decision: 'Recibir la unidad bajo registro, escalar de inmediato al químico farmacéutico director técnico, revisar trazabilidad de lotes y documentar investigación y respuesta.',
      },
      commonErrors: [
        ['Omitir advertencias de vía en frascos similares (tópico vs oral)', 'Añade siempre etiquetas claras de color o leyenda «USO EXTERNO» cuando corresponda.'],
        ['Concluir conformidad de todo un lote revisando solo una muestra escogida al azar informalmente', 'La inferencia estadística requiere muestreo representativo documentado.'],
      ],
      practice: [
        ['¿Qué función cumple el número correlativo único en la etiqueta de una fórmula magistral?', 'Vincular directamente el envase entregado con la receta original, hoja de elaboración, lotes de insumos y firma de liberación.'],
        ['¿Por qué una muestra conforme no demuestra automáticamente que todo el lote cumpla?', 'Porque sin un plan de muestreo representativo solo puede concluirse sobre la unidad efectivamente evaluada.'],
      ],
      unitSummary: 'La liberación responsable de un preparado magistral descansa en un rótulo completo e inequívoco, revisión contra receta y trazabilidad de principio a fin.',
      sources: [
        ['BCN · D.S. 79', 'https://www.bcn.cl/leychile/navegar?idNorma=1022036'],
        ['ISP Chile · Calidad de Preparaciones Farmacéuticas', 'https://www.ispch.cl/anamed/'],
      ],
    },
  },
  insumos: {
    'Identificación de dispositivos': {
      sections: [
        [
          'Dispositivos médicos frente a medicamentos en Chile',
          'Los dispositivos médicos (jeringas, catéteres, sondas, apósitos, equipos de infusión, test diagnósticos) se diferencian de los medicamentos porque ejercen su acción principal por medios físicos o mecánicos y no farmacológicos, inmunológicos ni metabólicos. En Chile su vigilancia y regulación están a cargo de la Agencia Nacional de Dispositivos Médicos, Innovación y Desarrollo (ANDID) del ISP.',
          'Cada insumo requiere identificación exacta: nombre genérico, marca/modelo, tamaño o calibre (por ejemplo, French, Gauge), número de lote/serie, fecha de vencimiento y condición de estéril o no estéril.',
        ],
        [
          'Calibres, códigos de color y riesgos de confusión',
          'En catéteres venosos periféricos y agujas, la escala Gauge (G) es inversa al diámetro: a mayor número G, menor grosor (una aguja 25G es más fina que una 18G). En sondas, la escala French (Fr o Ch) es directa: a mayor número, mayor diámetro externo.',
        ],
      ],
      table: {
        caption: 'Escalas dimensionales frecuentes en insumos clínicos',
        rows: [
          ['Escala', 'Relación con diámetro', 'Ejemplo habitual'],
          ['Gauge (G)', 'Inversa: número mayor = menor calibre', 'Aguja 25G más delgada que 18G'],
          ['French (Fr / Ch)', 'Directa: número mayor = mayor diámetro externo (1 Fr ≈ 0,33 mm)', 'Sonda 16 Fr más gruesa que 12 Fr'],
          ['Volumen / Factor', 'Graduación en mL o gotas/mL', 'Macrogoteo (20 gtt/mL) vs microgoteo (60 gtt/mL)'],
        ],
      },
      examples: [
        [
          'Distinción de equipo macrogoteo frente a microgoteo',
          [
            'Se solicitan equipos de infusión y ambos empaques parecen similares.',
            'La lectura de ficha y envase muestra factor 20 gotas/mL en uno y 60 gotas/mL en otro.',
            'Intercambiarlos triplicaría o reduciría a un tercio la velocidad de infusión; se almacenan separados y claramente rotulados.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Entrega de catéter con calibre incorrecto',
        context: 'Un servicio solicita catéter venoso periférico 22G y por prisa se prepara 18G.',
        analysis: 'La escala inversa suele generar confusión rápida. Un calibre mayor al indicado puede dificultar la canalización o lesionar el vaso.',
        decision: 'Verificar siempre el número numérico exacto (22G) y descripción del envase antes de despachar, no guiarse solo por el color.',
      },
      commonErrors: [
        ['Suponer que 24G es más grueso que 18G', 'Gauge es una escala inversa: a mayor número, aguja más fina.'],
        ['Despachar insumos solo por descripción verbal genérica («un equipo de suero»)', 'Confirma siempre tipo (macro/micro/bomba), fotosensibilidad y compatibilidad de conexión.'],
      ],
      practice: [
        ['¿Qué aguja tiene mayor diámetro interno: 18G o 25G?', '18G, porque en la escala Gauge un número menor indica mayor calibre.'],
        ['¿Qué organismo del ISP vela por la regulación y tecnovigilancia de dispositivos médicos en Chile?', 'La Agencia Nacional de Dispositivos Médicos, Innovación y Desarrollo (ANDID / ISP).'],
      ],
      unitSummary: 'Identificar correctamente un dispositivo exige verificar modelo, calibre en su escala exacta (Gauge inversa, French directa), lote, vencimiento y condición de uso.',
      sources: [
        ['ISP Chile · Dispositivos Médicos (ANDID)', 'https://www.ispch.cl/andid/'],
        ['WHO · Medical Devices', 'https://www.who.int/health-topics/medical-devices'],
      ],
    },
    'Integridad y esterilidad': {
      sections: [
        [
          'Barrera estéril e inspección visual sistemática',
          'En todo insumo estéril, la esterilidad solo se garantiza mientras el sistema de barrera estéril (empaque primario) permanezca completamente íntegro, seco, sellado y dentro de su fecha de vencimiento. Un empaque perforado, mojado, con manchas de humedad, despegado o aplastado compromete esa barrera incluso si el objeto interior parece limpio.',
          'Además, conviene revisar los indicadores químicos de proceso (cintas o marcas que viran de color), entendiendo que confirman exposición al proceso de esterilización pero no sustituyen los controles biológicos ni la integridad del empaque.',
        ],
        [
          'Dispositivos de un solo uso',
          'Los insumos marcados con el símbolo internacional de un solo uso (un «2» tachado en un círculo) están diseñados y validados para una única utilización. Reprocesarlos informalmente expone a fallas mecánicas, contaminación residual e infecciones.',
        ],
      ],
      table: {
        caption: 'Criterios rápidos de rechazo de un empaque estéril',
        rows: [
          ['Hallazgo', 'Impacto en esterilidad', 'Acción'],
          ['Sello parcialmente abierto o rasgado', 'Pérdida de barrera estéril confirmada', 'Rechazar / retirar de stock disponible'],
          ['Humedad o mancha de líquido', 'Migración capilar de microorganismos', 'Considerar no estéril y segregar'],
          ['Vencimiento caducado', 'No se garantiza vigencia de barrera', 'Retirar para baja documentada'],
        ],
      },
      examples: [
        [
          'Evaluación de un paquete de gasa estéril caído sobre suelo húmedo',
          [
            'El empaque de papel grado médico absorbió humedad superficial aunque no presenta rotura visible.',
            'La humedad permite el paso microbiano a través de los poros del papel.',
            'Se descarta como insumo estéril y se reemplaza por una unidad intacta.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Stock comprimido en caja pequeña',
        context: 'Varios sobres estériles se guardaron apretados y uno presenta el borde del sello despegado.',
        analysis: 'El almacenamiento mecánicamente inadecuado rompe sellos antes del uso y genera mermas prevenibles.',
        decision: 'Separar la unidad dañada, revisar las demás cajas del lote y reorganizar la estantería para evitar compresión o fricción.',
      },
      commonErrors: [
        ['Usar cinta adhesiva para «cerrar» un sobre estéril levemente despegado', 'No restaura la esterilidad; debe descartarse o reprocesarse formalmente si es reutilizable.'],
        ['Almacenar insumos estériles bajo lavamanos o cerca de fuentes de humedad', 'Aumenta el riesgo de deterioro de la barrera de papel.'],
      ],
      practice: [
        ['¿Qué significa el símbolo del número 2 tachado en el envase de un insumo?', 'Dispositivo de un solo uso; no debe reutilizarse.'],
        ['¿Por qué un paquete estéril húmedo sin rasgaduras igual se considera no estéril?', 'Porque la humedad actúa como vehículo que permite el paso de microorganismos a través de la barrera porosa.'],
      ],
      unitSummary: 'La garantía de esterilidad termina si el empaque se abre, humedece o vence; el almacenamiento adecuado y el respeto al símbolo de un solo uso protegen al paciente.',
      sources: [
        ['ISP Chile · ANDID / Control de Dispositivos', 'https://www.ispch.cl/andid/'],
        ['MINSAL · Norma de Esterilización', 'https://www.minsal.cl/'],
      ],
    },
    'Retiro de dispositivos': {
      sections: [
        [
          'Gestión paso a paso de un retiro o alerta sanitaria (recall)',
          'Cuando el ISP o un fabricante emite una alerta de retiro por defecto de calidad, falla funcional o riesgo de seguridad, la respuesta debe ser rápida, precisa y documentada. Primero se verifica exactamente el modelo, código, lote o número de serie alcanzado por la alerta (sin asumir que afecta a toda la marca ni omitir presentaciones incluidas).',
          'Segundo, se ubica físicamente todo el stock en bodega y unidades clínicas, se bloquea electrónicamente para impedir despacho y se segrega en área de cuarentena con rótulo visible de «NO USAR — RETIRO SANITARIO».',
        ],
        [
          'Conciliación y cierre del retiro',
          'El cierre exige cuadrar exactamente: cuántas unidades se recibieron originalmente, cuántas ya se utilizaron o distribuyeron, cuántas se localizaron físicamente y cuántas quedan pendientes por localizar. El seguimiento no se cierra mientras existan unidades sin rastrear.',
        ],
      ],
      table: {
        caption: 'Fases verificables de un retiro de dispositivos',
        rows: [
          ['Fase', 'Actividad central', 'Evidencia documental'],
          ['1. Alcance', 'Cotejar modelo, código, lote/serie y periodo', 'Aviso oficial ISP / fabricante'],
          ['2. Bloqueo y segregación', 'Impedir uso y trasladar a cuarentena rotulada', 'Acta de bloqueo y ubicación'],
          ['3. Balance y cierre', 'Conciliar recibidas, usadas, localizadas y pendientes', 'Informe de cierre firmado'],
        ],
      },
      examples: [
        [
          'Balance cuantitativo de un lote retirado',
          [
            'Se recibieron 50 cajas del lote R-204. El sistema registra 38 entregadas a pabellón y 10 en bodega.',
            'Total localizado/explicado = 48 cajas; quedan 2 cajas pendientes de rastrear.',
            'El informe mantiene estado «abierto» hasta confirmar el paradero de las 2 unidades faltantes.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Lote similar no incluido en la alerta oficial',
        context: 'Una alerta señala falla en el lote 102B; en estantería hay stock de los lotes 102B y 103A.',
        analysis: 'Mezclar lotes podría llevar a retirar stock útil generando desabastecimiento, o peor, dejar en circulación unidades del lote defectuoso.',
        decision: 'Verificar carácter por carácter cada caja, segregar exclusivamente 102B y documentar la revisión de 103A como conforme.',
      },
      commonErrors: [
        ['Guiarse solo por el nombre comercial sin cotejar el número de lote', 'Un retiro puede comprometer un único lote o incluir múltiples referencias; verifica la lista oficial completa.'],
        ['Cerrar el reporte apenas se retira lo que estaba en bodega central', 'Las unidades ya distribuidas a servicios o salas deben ser rastreadas igual.'],
      ],
      practice: [
        ['¿Qué tres estados componen el balance de un retiro sanitario?', 'Unidades ya utilizadas/dispensadas, unidades localizadas y segregadas, y unidades pendientes de ubicación.'],
        ['¿Puede cerrarse un retiro si aún faltan 2 unidades por localizar?', 'No; el seguimiento permanece abierto y documentado según procedimiento hasta agotar la búsqueda o resolución autorizada.'],
      ],
      unitSummary: 'Un retiro eficaz coteja identificadores exactos, bloquea stock de inmediato y mantiene abierto el balance hasta dar cuenta de cada unidad recibida.',
      sources: [
        ['ISP Chile · Alertas y Retiros de Mercado', 'https://www.ispch.cl/alertas/'],
        ['ISP Chile · Tecnovigilancia', 'https://www.ispch.cl/andid/'],
      ],
    },
    'Integridad de dispositivos': {
      sections: [
        [
          'Daños ocultos por transporte y almacenamiento',
          'Los dispositivos plásticos, electrónicos o con sensores delicados pueden sufrir fisuras, deformación por calor, descalibración o pérdida de estanqueidad tras golpes o apilamiento excesivo durante el transporte. La inspección física revisa integridad del embalaje secundario y primario, legibilidad de graduaciones, ausencia de decoloración y estado de conectores o tapas protectoras.',
          'En equipos reutilizables o reutilizables de diagnóstico (como termómetros, tensiómetros o glucómetros), la vigencia de calibración y mantenimiento preventivo es tan crítica como la ausencia de daños físicos.',
        ],
        [
          'Compatibilidad de conectores y prevención de conexiones erróneas',
          'Algunos conectores médicos antiguos permitían acoplamientos accidentales entre vías incompatibles (por ejemplo, vía enteral con vía intravenosa). Reconocer estándares específicos de conexión ayuda a evitar errores graves.',
        ],
      ],
      table: {
        caption: 'Puntos de revisión física antes de liberar insumos',
        rows: [
          ['Aspecto', 'Qué inspeccionar', 'Señal de alerta'],
          ['Graduación y rótulo', 'Escalas visibles en jeringas/goteros y texto íntegro', 'Marcas borrosas que impiden medir volumen exacto'],
          ['Conectores y tapas', 'Ajuste seguro y protección de punta estéril', 'Tapas sueltas o grietas en puerto luer'],
          ['Condición ambiental', 'Ausencia de exposición solar directa o calor extremo', 'Deformación o adherencia del empaque'],
        ],
      },
      examples: [
        [
          'Detección de jeringas con marcas ilegibles',
          [
            'Un lote nuevo de jeringas presenta escala impresa que se borra al rozarla suavemente.',
            'Esto expone a errores graves de dosificación en pediatría y preparaciones críticas.',
            'Se segrega el lote en cuarentena y se reporta al encargado de tecnovigilancia.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Caja con signos de aplastamiento en bodega',
        context: 'Durante el turno nocturno se recibe una caja exterior visiblemente hundida conteniendo frascos y equipos de infusión.',
        analysis: 'Un golpe externo puede microfisurar bolsas o conectores estériles sin que sea evidente desde fuera.',
        decision: 'No dar conformidad automática: fotografiar/registrar el daño externo, colocar en cuarentena e inspeccionar unidad por unidad según protocolo.',
      },
      commonErrors: [
        ['Aceptar cajas golpeadas solo porque no gotean por fuera', 'El daño interno en barreras estériles o sensores puede pasar inadvertido.'],
        ['Despachar insumos con marcas de medición defectuosas', 'Aumenta directamente el riesgo de errores de dosis.'],
      ],
      practice: [
        ['¿Qué riesgo técnico generan las marcas graduadas borrosas en una jeringa oral o parenteral?', 'Impiden medir volúmenes con exactitud y elevan el riesgo de sobredosificación o subdosis.'],
        ['¿Qué debe revisarse en equipos diagnósticos reutilizables además de su limpieza?', 'La vigencia de calibración y el registro de mantenimiento preventivo.'],
      ],
      unitSummary: 'Verificar integridad física, legibilidad de escalas, estado de conectores y vigencia de calibración evita fallas mecánicas y errores de medición.',
      sources: [
        ['ISP Chile · Tecnovigilancia', 'https://www.ispch.cl/andid/'],
        ['WHO · Medical Device Safety', 'https://www.who.int/health-topics/medical-devices'],
      ],
    },
    'Alertas de dispositivos': {
      sections: [
        [
          'Sistema Nacional de Tecnovigilancia',
          'La tecnovigilancia reúne la detección, evaluación y prevención de eventos o incidentes adversos relacionados con el uso de dispositivos médicos. Cualquier falla inesperada —como rotura de catéter, lectura errónea persistente, alarma defectuosa o pérdida de integridad— debe notificarse por los canales oficiales para prevenir que ocurra en otros establecimientos.',
          'Una notificación útil incluye datos objetivos: fabricante, modelo, número de lote/serie, fecha del evento, descripción factual sin omitir si hubo daño o solo riesgo potencial, y si la unidad se conservó para investigación.',
        ],
        [
          'Conservación del insumo involucrado',
          'Cuando ocurre un incidente grave con un dispositivo, no debe desecharse el insumo defectuoso a la basura común si es seguro conservarlo (rotulado y protegido conforme a bioseguridad), ya que el fabricante o el ISP pueden requerirlo para peritaje técnico.',
        ],
      ],
      table: {
        caption: 'Clasificación general de alertas de tecnovigilancia',
        rows: [
          ['Tipo de comunicación', 'Propósito principal', 'Acción en establecimiento'],
          ['Aviso de seguridad de campo', 'Advertir un riesgo o instrucción de uso actualizada', 'Difundir al equipo y actualizar procedimiento'],
          ['Retiro de mercado (recall)', 'Retirar unidades afectadas por defecto comprobado', 'Bloquear, segregar y conciliar stock'],
          ['Reporte de incidente local', 'Comunicar falla observada en atención real', 'Notificar por canal oficial ISP/ANDID'],
        ],
      },
      examples: [
        [
          'Reacción ante una falla repetida en un glucómetro institucional',
          [
            'Dos operadores reportan lecturas erráticas con el mismo lote de tiras reactivas.',
            'Se suspende temporalmente ese lote, se verifica con solución control y se preserva un envase para revisión.',
            'Se notifica al responsable de calidad y tecnovigilancia con modelo y lote exactos.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Confusión entre alerta de un modelo y línea completa',
        context: 'Se recibe un aviso que advierte defecto en un conector específico serie X-200.',
        analysis: 'Aplicar la alerta sin precisión puede dejar sin stock innecesariamente a otra serie segura (X-100) o pasar por alto unidades X-200 almacenadas en otro carro.',
        decision: 'Cruzar código exacto, modelo y serie en todas las áreas del recinto y conservar evidencia firmada de la inspección.',
      },
      commonErrors: [
        ['Botar inmediatamente el dispositivo defectuoso tras el incidente', 'Sin la pieza o su lote/serie se pierde evidencia crucial para la investigación.'],
        ['No difundir las alertas de seguridad a todos los turnos', 'Un turno nocturno podría continuar usando el insumo restringido.'],
      ],
      practice: [
        ['¿Qué diferencia un aviso de seguridad de un retiro de mercado?', 'El aviso advierte un riesgo o medida preventiva de uso; el retiro exige apartar y devolver o destruir las unidades afectadas.'],
        ['¿Qué datos mínimos debe contener un reporte de tecnovigilancia?', 'Identificación exacta del dispositivo (marca, modelo, lote/serie), descripción factual del evento y estado de conservación de la muestra.'],
      ],
      unitSummary: 'La tecnovigilancia efectiva detecta fallas, preserva evidencia, difunde alertas a todos los turnos y ejecuta verificaciones precisas por modelo y lote.',
      sources: [
        ['ISP Chile · Sistema de Tecnovigilancia', 'https://www.ispch.cl/andid/'],
        ['ISP Chile · Alertas Sanitarias', 'https://www.ispch.cl/alertas/'],
      ],
    },
  },
  administracion: {
    'Conciliación documental': {
      sections: [
        [
          'Cruce en tres vías (Three-Way Matching)',
          'En gestión administrativa farmacéutica, toda compra se valida cruzando tres documentos independientes: la orden de compra emitida (qué se pidió y a qué precio), la guía de despacho o acta de recepción física (qué llegó realmente en buen estado) y la factura (qué está cobrando el proveedor).',
          'Si los tres documentos no coinciden en cantidades, unidades o valor unitario, el pago no se autoriza hasta emitir la nota de crédito o rectificación correspondiente.',
        ],
        [
          'Integridad documental y trazabilidad contable',
          'Conservar documentos originales correlativos y vincular cualquier ajuste con su respaldo escrito evita pérdidas silenciosas, duplicidad de pagos y diferencias injustificadas entre inventario físico y contable.',
        ],
      ],
      table: {
        caption: 'Documentos del cruce en tres vías',
        rows: [
          ['Documento', 'Pregunta que responde', 'Discrepancia típica'],
          ['Orden de compra', '¿Qué autorizó comprar el establecimiento y a qué precio?', 'Precio facturado distinto al cotizado'],
          ['Acta / guía de recepción', '¿Cuánto llegó físicamente y conforme?', 'Faltantes o cajas dañadas no descontadas'],
          ['Factura', '¿Qué monto está cobrando el proveedor?', 'Cobro duplicado o de ítem no recibido'],
        ],
      },
      examples: [
        [
          'Detección de diferencia entre pedido y factura',
          [
            'Se pidieron 50 cajas a $4.000 cada una ($200.000 total). Llegaron 47 cajas conformes y la factura cobra 50 cajas.',
            'El cruce en tres vías evidencia un sobrecobro de 3 cajas ($12.000).',
            'Se registra la observación en el acta y se solicita nota de crédito antes de cursar pago.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Ingreso duplicado de una misma guía en inventario',
        context: 'El sistema muestra doble existencia de un lote recién ingresado.',
        analysis: 'Un doble registro distorsiona el costo total, el stock disponible y puede impedir detectar un quiebre real.',
        decision: 'Cruzar el número único de factura/guía con el historial de movimientos y solicitar anulación auditada del registro duplicado conservando trazabilidad.',
      },
      commonErrors: [
        ['Aprobar facturas revisando solo el monto total sin contrastar cantidades recibidas', 'Oculta faltantes y errores de precio unitario.'],
        ['Corregir un error contable borrando el registro original sin dejar respaldo', 'Dificulta auditorías internas y externas.'],
      ],
      practice: [
        ['¿Qué tres documentos se contrastan en una conciliación de compras?', 'Orden de compra, guía/acta de recepción física y factura del proveedor.'],
        ['¿Qué se solicita al proveedor si facturó 40 unidades cuando solo se recibieron 36 conformes?', 'Nota de crédito o refacturación por las 4 unidades faltantes antes de aprobar el pago completo.'],
      ],
      unitSummary: 'El cruce documental en tres vías protege el presupuesto y la exactitud del inventario verificando concordancia entre pedido, recepción física y factura.',
      sources: [
        ['CENABAST · Gestión de Compras Públicas', 'https://www.cenabast.cl/'],
        ['WHO · Good Governance for Medicines', 'https://www.who.int/teams/health-product-policy-and-standards'],
      ],
    },
    'Costos y precios': {
      sections: [
        [
          'Costos directos, indirectos, fijos y variables',
          'En la gestión económica de una farmacia o servicio clínico, distinguir costos fijos (arriendo, sueldos base, energía mínima) de costos variables (compra de medicamentos, insumos de embalaje) permite evaluar sostenibilidad real. Asimismo, diferenciar costo de adquisición, costo total y precio de venta evita errores graves en presupuestos.',
          'En Chile, el precio de los medicamentos en farmacias privadas está sujeto a deberes de transparencia y exhibición clara (etiquetado visible, información por unidad posológica cuando corresponde) conforme a la Ley de Fármacos y normativa del SERNAC/MINSAL.',
        ],
        [
          'Diferencia entre margen sobre venta y recargo sobre costo',
          'Un recargo del 25 % sobre un costo de $1.000 produce un precio de $1.250 (utilidad $250). En cambio, el margen sobre precio de venta es 250 / 1.250 = 20 %, no 25 %. Confundir ambas fórmulas distorsiona las metas financieras.',
        ],
      ],
      table: {
        caption: 'Comparación entre recargo (markup) y margen comercial',
        rows: [
          ['Indicador', 'Fórmula', 'Ejemplo (costo $1.000, venta $1.250)'],
          ['Recargo sobre costo', '(Venta − Costo) / Costo × 100', '250 / 1.000 = 25 %'],
          ['Margen sobre venta', '(Venta − Costo) / Venta × 100', '250 / 1.250 = 20 %'],
          ['Costo unitario', 'Costo total / N° unidades equivalentes', '$12.000 / 30 comp. = $400 / comp.'],
        ],
      },
      examples: [
        [
          'Comparación de presentaciones por costo por dosis',
          [
            'Presentación A: caja de 10 comprimidos a $3.500 → $350/comprimido. Presentación B: caja de 30 comprimidos a $9.000 → $300/comprimido.',
            'Aunque B tiene desembolso inicial mayor, su costo por unidad posológica es menor.',
            'La transparencia en precio por unidad facilita una comparación objetiva para el usuario.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Error de exhibición de precio en estante',
        context: 'Una etiqueta en góndola muestra un precio inferior al registrado en caja.',
        analysis: 'Las discrepancias de precio vulneran deberes de información al consumidor y afectan la confianza en el establecimiento.',
        decision: 'Informar inmediatamente al responsable para corregir la etiqueta y aplicar la normativa vigente de protección al consumidor del establecimiento.',
      },
      commonErrors: [
        ['Confundir recargo sobre costo con margen sobre precio de venta', 'El denominador cambia: costo en recargo, precio de venta en margen.'],
        ['Comparar dos cajas solo por precio total ignorando cantidad de dosis', 'Calcula siempre el costo por comprimido, mL o dosis equivalente.'],
      ],
      practice: [
        ['Si un insumo cuesta $2.000 y se vende a $2.500, ¿cuál es el recargo y cuál el margen?', 'Recargo = 500/2.000 = 25 %. Margen sobre venta = 500/2.500 = 20 %.'],
        ['¿Por qué informar el precio por unidad ayuda al usuario?', 'Permite comparar objetivamente presentaciones de distinto tamaño o número de comprimidos.'],
      ],
      unitSummary: 'Separar costos fijos/variables, recargo/margen y costo por unidad posológica mejora la gestión transparente y sostenible en farmacia.',
      sources: [
        ['BCN · Ley 20.724 Transparencia de Precios', 'https://www.bcn.cl/leychile/navegar?idNorma=1058373'],
        ['SERNAC · Derechos del Consumidor en Farmacias', 'https://www.sernac.cl/'],
      ],
    },
    'Indicadores de gestión': {
      sections: [
        [
          'Construcción correcta de un indicador (KPI)',
          'Un indicador de gestión útil define con precisión: nombre, propósito, numerador, denominador, fuente de datos, período medido, responsable y meta referencial. Sin denominador, una cifra absoluta («tuvimos 8 reclamos») resulta imposible de interpretar (¿sobre 80 atenciones o sobre 8.000?).',
          'En farmacia destacan indicadores de disponibilidad (tasa de quiebre de stock), calidad (exactitud de despacho, porcentaje de recetas con discrepancia), eficiencia (rotación de inventario) y seguridad (mermas por vencimiento).',
        ],
        [
          'Interpretación prudente frente a cambios externos',
          'Un indicador puede variar por causas estacionales, cambios de volumen o mayor honestidad al reportar incidentes. Un aumento en el número de cuasi-errores reportados no siempre significa peor desempeño: a veces refleja mejor cultura de reporte preventivo.',
        ],
      ],
      table: {
        caption: 'Indicadores clave en operación farmacéutica',
        rows: [
          ['Indicador', 'Fórmula general', 'Qué permite vigilar'],
          ['Exactitud de inventario', '(Ítems físicos = sistema / Total ítems auditados) × 100', 'Calidad de registro y mermas ocultas'],
          ['Tasa de quiebre de stock', '(Ítems sin stock / Total ítems críticos) × 100', 'Riesgo de interrupción terapéutica'],
          ['Porcentaje de merma por vencimiento', '(Valor vencido / Valor inventario promedio) × 100', 'Eficacia de rotación FEFO y compras'],
        ],
      },
      examples: [
        [
          'Cálculo de exactitud en una auditoría de bodega',
          [
            'Se cuentan 80 ítems; en 72 el stock físico coincide con el sistema y en 8 existen diferencias.',
            'Exactitud = (72 / 80) × 100 = 90 %.',
            'Si la meta es ≥ 98 %, se investigan las causas de las 8 discrepancias antes del próximo mes.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Meta mal diseñada que incentiva no reportar errores',
        context: 'Se fija un bono si el equipo registra «cero reportes de error» durante el trimestre.',
        analysis: 'Una meta punitiva desincentiva reportar cuasi-errores, ocultando riesgos latentes sin mejorar la seguridad real.',
        decision: 'Separar metas de calidad de incentivos perversos y valorar la transparencia del reporte junto con las mejoras efectivamente implementadas.',
      },
      commonErrors: [
        ['Reportar cifras brutas sin denominador ni período', 'Imposibilita comparar meses o establecimientos con distinto volumen.'],
        ['Asumir causalidad automática cuando coincide un cambio de indicador con una medida', 'Considera estacionalidad, volumen y factores externos antes de concluir.'],
      ],
      practice: [
        ['¿Qué elementos mínimos hacen reproducible a un indicador de gestión?', 'Numerador, denominador, fuente de datos, período medido y criterio de inclusión/exclusión.'],
        ['Si de 120 ítems auditados 6 presentan diferencia, ¿cuál es el porcentaje de exactitud?', '(114 / 120) × 100 = 95 %.'],
      ],
      unitSummary: 'Un indicador riguroso exige numerador, denominador y período definidos, y se interpreta analizando contexto y posibles incentivos no deseados.',
      sources: [
        ['MINSAL · Indicadores de Calidad', 'https://www.minsal.cl/'],
        ['WHO · Indicators for Pharmaceutical Policy', 'https://www.who.int/teams/health-product-policy-and-standards'],
      ],
    },
    'Conciliación de recepción': {
      sections: [
        [
          'Registro oportuno de no conformidades al recibir',
          'Cuando la recepción física difiere de la guía (faltantes, sobrantes, cajas dañadas o producto no solicitado), la diferencia debe dejarse consignada en el mismo acto —antes de que el transportista se retire si corresponde— con fecha, hora, descripción exacta y firma de ambas partes.',
          'Las actas de observación son indispensables para activar devoluciones, notas de crédito o reclamos al seguro de transporte.',
        ],
        [
          'Sobrantes no facturados',
          'Un sobrante tampoco se incorpora silenciosamente al stock para «compensar» faltantes previos: se registra, se segrega y se notifica al proveedor para regularización documental y preservación de trazabilidad de lote.',
        ],
      ],
      table: {
        caption: 'Manejo de diferencias típicas en recepción',
        rows: [
          ['Tipo de diferencia', 'Ejemplo', 'Conducta documental'],
          ['Faltante', 'Guía indica 20, llegan 18', 'Anotar recibido 18 y diferencia −2 en guía; solicitar nota de crédito'],
          ['Sobrante', 'Guía indica 20, llegan 22', 'Aislar 2 unidades en cuarentena y consultar al proveedor'],
          ['Producto cruzado', 'Llega dosis distinta a la solicitada', 'No ingresar como disponible; gestionar devolución'],
        ],
      },
      examples: [
        [
          'Liquidación de diferencia con producto de alto valor',
          [
            'Se piden 10 viales, la guía indica 10, llegan 9 y 1 presenta vidrio fisurado.',
            'Total conforme utilizable = 8 viales. Se registra «8 conformes, 1 dañado rechazado, 1 faltante».',
            'Solo los 8 viales aptos ingresan a stock disponible.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Transportista presiona para firmar guía en blanco rápido',
        context: 'En hora punta, el repartidor pide firmar «conforme» y revisar las cajas después.',
        analysis: 'Firmar sin observación dificulta acreditar posteriormente si una rotura o faltante ocurrió antes o después de la entrega.',
        decision: 'Aplicar la regla «recibido sujeto a revisión técnica» cuando el volumen no permita apertura inmediata, o contar bultos cerrados e inspeccionar dentro del plazo pactado con el proveedor.',
      },
      commonErrors: [
        ['Quedarse con un sobrante sin declararlo porque «ayuda al stock»', 'Rompe la conciliación contable y la trazabilidad sanitaria del lote.'],
        ['No anotar en la guía el daño visible del embalaje exterior', 'Impide respaldar reclamos ante proveedor o transportista.'],
      ],
      practice: [
        ['Si la guía declara 30 cajas, llegan 28 y 2 están abiertas/dañadas, ¿cuántas ingresan a stock disponible?', '26 cajas conformes (28 recibidas menos 2 dañadas); se documentan 2 faltantes y 2 dañadas.'],
        ['¿Qué debe hacerse con un sobrante no facturado?', 'Registrarlo, mantenerlo separado y notificar al proveedor para regularizar documentación.'],
      ],
      unitSummary: 'Una conciliación de recepción precisa deja constancia inmediata de faltantes, sobrantes y daños, evitando ingresar stock no apto o sin respaldo documental.',
      sources: [
        ['OMS · Good Distribution Practices', 'https://www.who.int/publications/i/item/9789240014510'],
        ['CENABAST · Procedimientos de Recepción', 'https://www.cenabast.cl/'],
      ],
    },
    'Costo unitario': {
      sections: [
        [
          'Cálculo exacto y comparación justa entre envases',
          'El costo unitario se obtiene dividiendo el costo total neto (o bruto, manteniendo igual criterio en toda comparación) por el número de unidades equivalentes (comprimidos, ampollas, mL, dosis). En adquisiciones públicas o institucionales también conviene incorporar flete o merma esperada para comparar el costo real puesto en bodega.',
          'Al redondear costos unitarios para análisis, se recomienda conservar al menos dos decimales durante los cálculos intermedios y redondear solo el resultado final para evitar errores acumulados en grandes volúmenes.',
        ],
        [
          'Costo por tratamiento completo',
          'En farmacoeconomía básica, un comprimido más barato no siempre implica un tratamiento más económico si exige cuatro tomas diarias frente a una tableta diaria de otra presentación.',
        ],
      ],
      table: {
        caption: 'Ejemplo de evaluación de costo unitario versus costo de tratamiento',
        rows: [
          ['Opción', 'Costo unitario', 'Costo por 30 días (ejemplo)'],
          ['Envase A (1 comp. cada 8 h)', '$150 / comp.', '$150 × 90 = $13.500'],
          ['Envase B (1 comp. cada 24 h)', '$350 / comp.', '$350 × 30 = $10.500'],
          ['Conclusión económica', 'A es más barato por unidad', 'B resulta más económico por tratamiento completo (si ambos son clínicamente equivalentes)'],
        ],
      },
      examples: [
        [
          'Cálculo de costo por mL en jarabes',
          [
            'Frasco de 120 mL cuesta $4.800; frasco de 200 mL cuesta $7.200.',
            'Costo/mL (120 mL) = $4.800 / 120 = $40/mL. Costo/mL (200 mL) = $7.200 / 200 = $36/mL.',
            'Si la rotación evita vencimientos, el formato de 200 mL tiene menor costo unitario.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Descuento por volumen con vencimiento cercano',
        context: 'Se ofrece un lote de 200 cajas con 30 % de descuento, pero vence en dos meses y el consumo mensual es de 30 cajas.',
        analysis: 'Solo podrán usarse ~60 cajas antes de caducar; el resto se perdería como merma, elevando el costo efectivo por caja utilizada muy por encima del precio regular.',
        decision: 'Evaluar siempre volumen, rotación real y vencimiento antes de aprobar compras promocionales.',
      },
      commonErrors: [
        ['Comparar un precio neto con un precio con IVA incluido', 'Homologa la base tributaria antes de dividir o comparar cotizaciones.'],
        ['Comprar gran volumen solo por descuento ignorando la caducidad', 'El costo de las cajas vencidas anula rápidamente el ahorro aparente.'],
      ],
      practice: [
        ['Una caja de 60 cápsulas cuesta $12.600. ¿Cuál es su costo unitario por cápsula?', '$12.600 / 60 = $210 por cápsula.'],
        ['¿Qué error ocurre al comparar una caja de 100 mL a precio neto con una de 200 mL con IVA?', 'Se distorsiona la comparación por usar bases tributarias distintas.'],
      ],
      unitSummary: 'El análisis riguroso del costo unitario exige unidades y base tributaria homogéneas, consideración de vencimiento real y, cuando corresponda, cálculo del costo por tratamiento completo.',
      sources: [
        ['WHO · Pharmacoeconomics & Access', 'https://www.who.int/teams/health-product-policy-and-standards'],
        ['BCN · Ley 20.724', 'https://www.bcn.cl/leychile/navegar?idNorma=1058373'],
      ],
    },
  },
};
