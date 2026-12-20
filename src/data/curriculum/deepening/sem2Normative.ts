import type { LessonEnrichment } from './types';

export const SEM2_NORMATIVE_ENRICHMENT: Record<string, Record<string, LessonEnrichment>> = {
  legislacion: {
    'Jerarquía y ámbito': {
      sections: [
        [
          'Pirámide normativa sanitaria en Chile',
          'El ejercicio farmacéutico en Chile se ordena según jerarquía jurídica: la Constitución y los tratados internacionales en la cúspide, seguidos por leyes (como el Código Sanitario, DFL 725, y la Ley 20.724 de Fármacos), decretos supremos reglamentarios (como D.S. 466 sobre farmacias, D.S. 3 sobre control de productos farmacéuticos, D.S. 404 estupefacientes y D.S. 405 psicotrópicos) y finalmente resoluciones, normas técnicas y circulares del MINSAL o el ISP.',
          'Una norma de menor rango no puede contradecir una de mayor rango. Asimismo, los protocolos internos de una cadena o clínica complementan la operación, pero nunca pueden flexibilizar ni reemplazar obligaciones legales vigentes.',
        ],
        [
          'Vigencia y verificación en fuente oficial',
          'La regulación sanitaria evoluciona mediante modificaciones y decretos exentos. Verificar un artículo en resúmenes sin fecha o publicaciones de redes sociales expone a aplicar disposiciones derogadas. La fuente fidedigna en Chile es la Biblioteca del Congreso Nacional (LeyChile) y las publicaciones oficiales del ISP y MINSAL.',
        ],
      ],
      table: {
        caption: 'Instrumentos normativos fundamentales en farmacia chilena',
        rows: [
          ['Norma', 'Tipo jerárquico', 'Ámbito principal'],
          ['DFL 725 (Código Sanitario)', 'Decreto con fuerza de ley', 'Marco sanitario general, ejercicio, farmacias y prohibiciones'],
          ['D.S. 466 / D.S. 3', 'Decretos supremos', 'Reglamento de farmacias/droguerías y control de productos farmacéuticos'],
          ['D.S. 404 y D.S. 405', 'Decretos supremos', 'Estupefacientes y psicotrópicos sujetos a control legal'],
        ],
      },
      examples: [
        [
          'Contraste entre política interna y reglamento sanitario',
          [
            'Una circular interna sugiere extender una receta retenida por 60 días para no perder ventas.',
            'En la jerarquía normativa, un instructivo interno no puede pasar por encima de un decreto supremo vigente.',
            'Se informa la discrepancia al químico farmacéutico director técnico y se cumple la norma oficial verificada en LeyChile.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Duda sobre modificación reciente de una norma técnica',
        context: 'Durante un turno surge discusión sobre si un cambio reciente mencionado en prensa ya es exigible en el establecimiento.',
        analysis: 'Las noticias periodísticas o proyectos de ley no constituyen obligación vigente hasta su publicación oficial y entrada en vigencia según texto refundido.',
        decision: 'Consultar el texto actualizado en BCN/LeyChile y las resoluciones oficiales del ISP/MINSAL, y escalar la interpretación operativa al químico farmacéutico responsable.',
      },
      commonErrors: [
        ['Aplicar resúmenes de estudio antiguos sin verificar fecha de actualización', 'Contrasta siempre la fecha de última versión del cuerpo legal en LeyChile.'],
        ['Considerar una práctica habitual del local como si fuera norma legal', 'La costumbre o la presión comercial no derogan un requisito sanitario.'],
      ],
      practice: [
        ['¿Qué prevalece si un protocolo interno de tienda contradice al D.S. 466?', 'Prevalece el D.S. 466 por su rango legal superior; un instructivo interno no puede vulnerar el reglamento sanitario.'],
        ['¿Cuál es la fuente oficial en Chile para comprobar el texto vigente de una ley o decreto?', 'La Biblioteca del Congreso Nacional (LeyChile / bcn.cl), junto con los actos administrativos oficiales de MINSAL e ISP.'],
      ],
      unitSummary: 'Comprendiste la jerarquía normativa chilena y la obligación de contrastar cada exigencia en fuentes oficiales vigentes por sobre costumbres locales o resúmenes informales.',
      sources: [
        ['BCN · Código Sanitario (DFL 725)', 'https://www.bcn.cl/leychile/navegar?idNorma=5595'],
        ['BCN · D.S. 3 Reglamento del Sistema Nacional de Control', 'https://www.bcn.cl/leychile/navegar?idNorma=1026879'],
      ],
    },
    'Recetas y responsabilidades': {
      sections: [
        [
          'Régimen de control según tipo de receta',
          'Las exigencias de custodia, archivo, registro de saldo y verificación de identidad dependen de la condición de venta asignada en el registro ISP: venta directa, receta simple, receta retenida (con o sin control de saldo) y receta cheque para estupefacientes o psicotrópicos de listas específicas.',
          'El incumplimiento de los libros o registros de control legal puede derivar en sumarios sanitarios, sanciones económicas y suspensión de funcionamiento, además del riesgo para la salud pública por desvío o uso indebido.',
        ],
        [
          'Distribución de responsabilidades en el establecimiento',
          'La dirección técnica corresponde al químico farmacéutico, quien responde sanitariamente por la supervisión del local, la conservación de registros de controlados y la validación de situaciones complejas. El personal técnico colabora en la verificación preliminar, preparación y registro ordenado bajo su supervisión.',
        ],
      ],
      table: {
        caption: 'Resumen operativo de condiciones de venta en Chile',
        rows: [
          ['Condición de venta', 'Requisito documental', 'Resguardo y trazabilidad'],
          ['Venta directa', 'Sin receta médica', 'Orientación sobre uso seguro y lectura de envase'],
          ['Receta simple / retenida', 'Prescripción válida con datos y firma', 'La retenida se archiva por el plazo legal vigente'],
          ['Receta cheque', 'Formulario oficial autorizado (estupefacientes/psicotrópicos)', 'Verificación estricta de identidad, registro en libro y archivo'],
        ],
      },
      examples: [
        [
          'Detección de receta de psicotrópico sin firma legible ni timbre',
          [
            'Se presenta una receta retenida de un psicotrópico con el campo de firma en blanco.',
            'Sin firma ni identificación verificable del profesional habilitado, el documento carece de validez legal para dispensar.',
            'Se retiene la atención de despacho, se comunica al químico farmacéutico y se explica respetuosamente al usuario que debe regularizar el documento con su médico.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Retiro de medicamento sujeto a control por un tercero',
        context: 'Un vecino acude a retirar una receta retenida con control legal a nombre de otra persona, portando solo una fotografía de la cédula en el teléfono.',
        analysis: 'Las normas sobre retiro de medicamentos controlados exigen verificación documental específica de quien retira y del respaldo correspondiente; una imagen informal no cumple la validación física.',
        decision: 'Consultar de inmediato al químico farmacéutico director técnico y aplicar estrictamente el procedimiento legal vigente antes de entregar cualquier unidad controlada.',
      },
      commonErrors: [
        ['Archivar recetas retenidas sin anotar lote ni fecha de despacho cuando corresponde', 'La trazabilidad exige vincular la receta con el movimiento exacto registrado en el sistema o libro.'],
        ['Despachar con fotocopia o foto sin verificar si es receta electrónica con firma digital válida', 'Verifica autenticidad (código de validación/firma electrónica avanzada) según normativa vigente; una foto de papel no equivale a receta electrónica.'],
      ],
      practice: [
        ['¿Qué diferencia una receta retenida electrónica válida de una fotografía de receta en papel?', 'La receta electrónica válida posee firma electrónica y mecanismo verificable conforme al reglamento; una fotografía simple no impide reutilización ni acredita autenticidad.'],
        ['¿Quién ejerce la dirección técnica y responsabilidad sanitaria de una farmacia en Chile?', 'El químico farmacéutico director técnico.'],
      ],
      unitSummary: 'Consolidaste las diferencias documentales entre condiciones de venta y la importancia de respetar la verificación de identidad, firma, archivo y supervisión del director técnico.',
      sources: [
        ['BCN · D.S. 404 Estupefacientes', 'https://www.bcn.cl/leychile/navegar?idNorma=13587'],
        ['BCN · D.S. 405 Psicotrópicos', 'https://www.bcn.cl/leychile/navegar?idNorma=13588'],
      ],
    },
    'Incentivos y acceso': {
      sections: [
        [
          'Prohibición legal de incentivos económicos en farmacia',
          'El artículo 100 del Código Sanitario prohíbe los incentivos económicos de cualquier índole que induzcan a privilegiar el uso o venta de determinados productos farmacéuticos por sobre otros en desmedro del criterio sanitario y de la libre elección informada del paciente. Esta disposición protege tanto la prescripción independiente como la dispensación ética.',
          'El acceso equitativo requiere que la persona conozca las alternativas bioequivalentes disponibles y su precio, sin presiones comerciales ocultas en el mesón de atención.',
        ],
        [
          'Conflictos de interés y transparencia profesional',
          'Un conflicto de interés surge cuando un beneficio financiero, meta comercial o relación personal puede influir en una decisión sanitaria. Reconocerlo y actuar bajo estándares éticos y legales salvaguarda la confianza pública en el equipo farmacéutico.',
        ],
      ],
      table: {
        caption: 'Prácticas permitidas versus prácticas prohibidas respecto a incentivos',
        rows: [
          ['Situación', 'Evaluación normativa', 'Criterio protector'],
          ['Informar disponibilidad de bioequivalentes y precios', 'Permitido y exigible', 'Favorece transparencia y acceso equitativo'],
          ['Ofrecer comisión económica por impulsar una marca específica', 'Prohibido (Art. 100 Código Sanitario)', 'Evita inducir el consumo por interés comercial'],
          ['Promocionar publicidad engañosa de medicamentos con receta', 'Prohibido', 'La promoción de productos con receta está restringida'],
        ],
      },
      examples: [
        [
          'Análisis de meta comercial en el turno',
          [
            'Un superior solicita ofrecer una marca específica porque paga un bono adicional por caja vendida.',
            'El incentivo económico busca privilegiar un producto determinado por encima de la necesidad e información imparcial al usuario.',
            'Corresponde documentar el hecho y elevar la situación al químico farmacéutico director técnico o canales de cumplimiento ético y sanitario.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Usuario consulta por opción más económica con receta por DCI',
        context: 'Una persona presenta una receta emitida por denominación común internacional y pregunta cuál alternativa tiene menor costo.',
        analysis: 'La normativa chilena promueve informar con transparencia las alternativas equivalentes terapéuticas (bioequivalentes certificadas) disponibles sin ocultar opciones económicas.',
        decision: 'Exhibir todas las presentaciones autorizadas que correspondan al principio activo, dosis y forma farmacéutica prescrita, destacando cuáles cuentan con bioequivalencia vigente para que el usuario decida libremente.',
      },
      commonErrors: [
        ['Creer que la prohibición del Art. 100 solo aplica a laboratorios fabricantes', 'La norma alcanza los incentivos económicos que induzcan a privilegiar productos en la cadena de prescripción y expendio.'],
        ['Omitir la opción de menor precio al mostrar alternativas al paciente', 'La información debe ser completa, veraz e imparcial.'],
      ],
      practice: [
        ['¿Qué tipo de incentivos prohíbe específicamente el artículo 100 del Código Sanitario en este contexto?', 'Los incentivos económicos de cualquier índole que induzcan a privilegiar el uso o venta de determinados medicamentos.'],
        ['¿Qué obligación informativa favorece el acceso en recetas emitidas por DCI?', 'Informar de manera transparente las alternativas registradas y bioequivalentes disponibles junto a sus precios.'],
      ],
      unitSummary: 'El artículo 100 del Código Sanitario resguarda la independencia sanitaria prohibiendo incentivos económicos que distorsionen la dispensación, garantizando acceso transparente a alternativas.',
      sources: [
        ['BCN · Código Sanitario (Art. 100)', 'https://www.bcn.cl/leychile/navegar?idNorma=5595'],
        ['BCN · Ley 20.724', 'https://www.bcn.cl/leychile/navegar?idNorma=1058373'],
      ],
    },
    'Receta y trazabilidad normativa': {
      sections: [
        [
          'Cadena de custodia documental desde el ingreso hasta el archivo',
          'Cada movimiento de un medicamento sometido a control legal debe poder reconstruirse en orden cronológico: ingreso desde droguería (factura/guía con lote), almacenamiento controlado, dispensación respaldada por receta válida y registro actualizado en el libro o sistema autorizado. La suma física más las salidas justificadas debe coincidir exactamente con el saldo teórico.',
          'Una discrepancia de saldo (sobrante o faltante) nunca se corrige «cuadrando» cifras de forma artificial; se investiga, se documenta en acta y se notifica conforme a normativa al químico farmacéutico y a la autoridad sanitaria si corresponde.',
        ],
        [
          'Correcciones auditables',
          'En registros físicos y electrónicos, los errores de digitación se corrigen dejando visible el dato original, la modificación, la fecha, el motivo y la identificación de quien corrige (principios ALCOA+: atribuible, legible, contemporáneo, original y exacto).',
        ],
      ],
      table: {
        caption: 'Principios de integridad de registros normativos',
        rows: [
          ['Principio', 'Qué significa en farmacia', 'Error que evita'],
          ['Atribuible y contemporáneo', 'Registrado al momento por quien realizó la acción', 'Reconstrucciones tardías de memoria'],
          ['Trazabilidad de lote', 'Vincular movimiento físico a lote y vencimiento', 'Dificultad ante alertas o retiros ISP'],
          ['Corrección transparente', 'Sin corrector líquido ni borrado definitivo', 'Pérdida de evidencia en auditoría sanitaria'],
        ],
      },
      examples: [
        [
          'Cierre de balance con diferencia de una caja',
          [
            'El saldo teórico de un psicotrópico indica 14 cajas, pero el conteo físico encuentra 13.',
            'Se revisan recetas archivadas del día, mermas registradas y facturas de recepción antes de asumir extravío.',
            'Al no hallarse el respaldo, se levanta registro de discrepancia y se notifica de inmediato al director técnico sin alterar el libro.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Corrección de fecha errónea en libro de controlados',
        context: 'Al transcribir una dispensación, un técnico anota el mes anterior por error en una línea del libro oficial.',
        analysis: 'Arrancar hojas o usar corrector líquido destruye la integridad del registro y puede interpretarse como adulteración en una fiscalización.',
        decision: 'Trazar una sola línea legible sobre el dato erróneo sin ocultarlo, anotar el valor correcto al margen con iniciales, fecha y motivo, y solicitar visto bueno del químico farmacéutico.',
      },
      commonErrors: [
        ['Utilizar corrector líquido o arrancar folios de libros oficiales', 'Invalida la auditoría; usa siempre corrección trazable y fechada.'],
        ['Registrar todas las recetas juntas al final de la semana', 'Los retrasos favorecen omisiones y dificultan cuadrar el stock diario.'],
      ],
      practice: [
        ['¿Qué implica corregir un registro con trazabilidad?', 'Conservar visible el dato original, indicar el cambio, fecha, motivo e identificación del responsable.'],
        ['¿Qué debe hacerse ante un faltante real de un medicamento controlado?', 'Documentar el hecho, verificar movimientos y notificar inmediatamente al director técnico para la gestión sanitaria correspondiente.'],
      ],
      unitSummary: 'La trazabilidad normativa sostiene la integridad del sistema sanitario mediante registros contemporáneos, verificables, vinculados a lote y con correcciones transparentes.',
      sources: [
        ['ISP Chile · Fiscalización y Control de Productos', 'https://www.ispch.cl/anamed/'],
        ['BCN · D.S. 404 y 405', 'https://www.bcn.cl/leychile/navegar?idNorma=13588'],
      ],
    },
    'Responsabilidades en farmacia': {
      sections: [
        [
          'Marco de competencias entre químico farmacéutico y TENS',
          'En un establecimiento farmacéutico, cada integrante tiene responsabilidades delimitadas por ley y por el manual de funciones interno. El químico farmacéutico ejerce la dirección técnica, valida situaciones clínicas o legales complejas, supervisa farmacovigilancia, libera preparaciones y responde ante la autoridad sanitaria. El técnico en farmacia apoya en recepción, almacenamiento, control de stock, cadena de frío, preparación técnica supervisada, dispensación conforme a protocolo y educación básica de uso.',
          'Trabajar en equipo no significa difuminar responsabilidades: escalar oportunamente una duda al profesional competente es una práctica de seguridad, no una debilidad.',
        ],
        [
          'Confidencialidad y protección de datos personales en salud',
          'El historial farmacoterapéutico y los datos de salud son información sensible protegida legalmente en Chile (Ley 20.584 y normativa de datos personales). No corresponde comentar diagnósticos en voz alta ante terceros ni fotografiar recetas en teléfonos personales.',
        ],
      ],
      table: {
        caption: 'Delimitación de roles y deber de escalamiento',
        rows: [
          ['Actividad', 'Participación del TENS', 'Supervisión / Decisión exclusiva QF'],
          ['Cadena de frío y stock', 'Registro diario, alerta de excursiones y rotación FEFO', 'Evaluación de aptitud tras excursión térmica'],
          ['Dispensación con receta', 'Verificación preliminar y preparación de unidad exacta', 'Validación ante receta ambigua, interacción grave o control complejo'],
          ['Confidencialidad', 'Resguardo físico y digital de datos en el turno', 'Gestión de acceso formal, rectificación y reclamos sanitarios'],
        ],
      },
      examples: [
        [
          'Protección de privacidad en mesón concurrido',
          [
            'Un usuario acude a retirar tratamiento antirretroviral mientras otra persona espera muy cerca.',
            'Pronunciar el nombre del medicamento o el diagnóstico en voz alta vulnera su privacidad.',
            'Se mantiene tono bajo, se resguarda la visibilidad de la receta y se deriva a un espacio privado si requiere orientación extendida.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Fotografía de receta en teléfono personal',
        context: 'Un colega sugiere tomar foto a una receta compleja con su celular personal para revisarla después por mensajería.',
        analysis: 'Almacenar imágenes con nombre, RUT y diagnóstico en dispositivos personales expone datos sensibles de salud a filtraciones no autorizadas.',
        decision: 'Rechazar la práctica y utilizar exclusivamente los canales y sistemas institucionales autorizados para consultar o escalar la receta.',
      },
      commonErrors: [
        ['Resolver en solitario dudas clínicas que exceden el rol técnico', 'Si dudas sobre interacción, ajuste de dosis o validez legal, escala al químico farmacéutico.'],
        ['Comentar casos clínicos identificables en pasillos o redes sociales', 'La privacidad rige incluso si no dices el nombre completo cuando otros datos permiten identificar al paciente.'],
      ],
      practice: [
        ['¿Qué ley chilena consagra derechos y deberes de los pacientes, incluida la confidencialidad?', 'La Ley 20.584 sobre derechos y deberes que tienen las personas en relación con acciones vinculadas a su atención en salud.'],
        ['¿Por qué fotografiar recetas en un celular personal representa un riesgo legal?', 'Porque expone datos sensibles de salud fuera de los controles de seguridad institucionales.'],
      ],
      unitSummary: 'El trabajo farmacéutico seguro integra delimitación clara de roles, escalamiento oportuno al químico farmacéutico y protección estricta de la confidencialidad de los datos de salud.',
      sources: [
        ['BCN · Ley 20.584 Derechos y Deberes de Pacientes', 'https://www.bcn.cl/leychile/navegar?idNorma=1039348'],
        ['BCN · D.S. 466', 'https://www.bcn.cl/leychile/navegar?idNorma=13613'],
      ],
    },
  },
  iaas: {
    'Microorganismos y muestras': {
      sections: [
        [
          'Diferencia entre colonización, contaminación e infección',
          'Encontrar un microorganismo en un informe de laboratorio no equivale automáticamente a infección clínica. Puede reflejar flora normal (colonización), introducción accidental durante la toma o traslado (contaminación preanalítica) o verdadera invasión tisular con respuesta del huésped (infección).',
          'La fase preanalítica —identificación correcta, recipiente estéril apropiado, volumen suficiente, temperatura y tiempo de transporte— determina la confiabilidad de todo cultivo.',
        ],
        [
          'Normas de vigilancia y bioseguridad en IAAS',
          'En Chile, el Programa de Control de Infecciones Asociadas a la Atención en Salud (PCI/IAAS) del MINSAL estandariza la vigilancia, prevención y respuesta ante brotes hospitalarios y ambulatorios, integrando el rol de microbiología y uso prudente de antimicrobianos.',
        ],
      ],
      table: {
        caption: 'Interpretación básica de un hallazgo microbiológico',
        rows: [
          ['Escenario', 'Significado habitual', 'Implicancia práctica'],
          ['Colonización', 'Presencia de microorganismo sin daño tisular ni respuesta inflamatoria', 'No siempre requiere antimicrobiano'],
          ['Contaminación', 'Microbio externo introducido en la toma o manejo de muestra', 'Exige repetir muestra según criterio clínico'],
          ['Infección', 'Proliferación con daño y signos clínicos compatibles', 'Evaluación médica para manejo dirigido'],
        ],
      },
      examples: [
        [
          'Muestra de orina sin identificación ni hora',
          [
            'Llega un frasco con muestra biológica pero sin etiqueta de paciente ni registro de hora de obtención.',
            'La falta de trazabilidad impide vincular el resultado con la persona y evaluar si el tiempo de espera alteró el recuento bacteriano.',
            'Se rechaza según criterio preanalítico documentado y se solicita nueva toma conforme a protocolo.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Urocultivo mantenido a temperatura ambiente por horas',
        context: 'Una muestra de orina permaneció tres horas sobre un mesón antes de llegar al laboratorio.',
        analysis: 'La multiplicación bacteriana a temperatura ambiente puede elevar falsamente las unidades formadoras de colonias (UFC), induciendo tratamientos innecesarios.',
        decision: 'Notificar el tiempo transcurrido al equipo encargado para decidir si se procesa con observación o se solicita nueva muestra según el protocolo institucional.',
      },
      commonErrors: [
        ['Asumir que todo resultado positivo exige antibiótico inmediato', 'El clínico integra síntomas, calidad de muestra y recuento antes de definir terapia.'],
        ['Subestimar errores de rotulación en envases estériles', 'Etiquetar el frasco (no solo la tapa) en presencia del paciente evita confusiones graves.'],
      ],
      practice: [
        ['¿Qué distingue colonización de infección?', 'En la colonización el microorganismo está presente sin causar enfermedad ni respuesta inflamatoria clínica; en la infección existe daño o respuesta del huésped.'],
        ['¿Por qué es importante el tiempo entre la toma y el cultivo?', 'Porque las bacterias contaminantes pueden multiplicarse fuera de refrigeración y distorsionar el recuento.'],
      ],
      unitSummary: 'Un hallazgo microbiológico solo es útil cuando se acompaña de calidad preanalítica rigurosa y se interpreta distinguiendo colonización, contaminación e infección.',
      sources: [
        ['MINSAL · Programa Control de IAAS', 'https://www.minsal.cl/infecciones-asociadas-a-la-atencion-de-salud-iaas/'],
        ['OMS · Core Components for IPC Programmes', 'https://www.who.int/teams/integrated-health-services/infection-prevention-control'],
      ],
    },
    'Cadena de transmisión': {
      sections: [
        [
          'Los seis eslabones de la cadena infecciosa',
          'La transmisión de un agente infeccioso requiere la continuidad de seis eslabones: agente causal, reservorio, puerta de salida, mecanismo de transmisión (contacto directo/indirecto, gotitas, aerosoles, vehículo común o vector), puerta de entrada y huésped susceptible. Romper un solo eslabón impide la propagación.',
          'En farmacia y establecimientos de salud, las manos contaminadas, las superficies de contacto frecuente y los dispositivos mal reprocesados actúan como vectores clave de transmisión por contacto indirecto.',
        ],
        [
          'Diferencia entre gotitas y aerosoles',
          'Las gotitas respiratorias grandes tienden a sedimentar en distancias cortas y justifican precauciones de gotitas junto a protección facial cercana. Los aerosoles finos pueden permanecer suspendidos más tiempo y desplazarse con corrientes de aire, requiriendo medidas respiratorias específicas y ventilación adecuada.',
        ],
      ],
      table: {
        caption: 'Eslabón y barrera de interrupción más eficaz',
        rows: [
          ['Eslabón', 'Ejemplo en área de farmacia', 'Barrera de interrupción'],
          ['Reservorio / agente', 'Superficie contaminada cerca de preparación', 'Limpieza y desinfección validada'],
          ['Mecanismo de transmisión', 'Manos entre paciente y envases', 'Higiene de manos en momentos oportunos'],
          ['Puerta de entrada', 'Mucosa respiratoria o conjuntiva', 'EPP adecuado y no tocarse la cara'],
        ],
      },
      examples: [
        [
          'Interrupción en un mesón de alto flujo',
          [
            'Una persona con cuadro respiratorio agudo tose sobre el mesón donde luego se apoyan otras recetas.',
            'El mesón funciona como fómite (transmisión indirecta por contacto).',
            'Aplicar limpieza y desinfección de superficies frecuentes e higiene de manos interrumpe la cadena antes del siguiente usuario.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Uso incorrecto de guantes sin higiene de manos previa',
        context: 'Un integrante usa el mismo par de guantes durante una hora para atender usuarios, manipular dinero y tomar frascos de estantería.',
        analysis: 'Los guantes no reemplazan el lavado de manos; contaminan superficies y otorgan una falsa sensación de seguridad al trasladar microorganismos de un objeto a otro.',
        decision: 'Reforzar el criterio de cambio de guantes por tarea/paciente e higiene de manos antes de colocarlos y después de retirarlos.',
      },
      commonErrors: [
        ['Creer que los guantes sustituyen la higiene de manos', 'La higiene de manos se exige tanto antes de calzar guantes como inmediatamente al retirarlos.'],
        ['Confundir limpieza ambiental con eliminación de aerosoles', 'Para patógenos aéreos se requiere además ventilación/recambio de aire y protección respiratoria indicada.'],
      ],
      practice: [
        ['¿Cuál es el objetivo operativo de identificar los seis eslabones de transmisión?', 'Detectar en qué punto es más efectivo aplicar una barrera para interrumpir la propagación.'],
        ['¿Qué diferencia práctica existe entre gotitas y aerosoles?', 'Las gotitas son más grandes y caen rápido en corta distancia; los aerosoles pueden permanecer suspendidos en el aire por más tiempo.'],
      ],
      unitSummary: 'Interrumpir cualquiera de los seis eslabones —especialmente mediante higiene de manos, desinfección de superficies y ventilación adecuada— corta la cadena de transmisión.',
      sources: [
        ['WHO · Guidelines on Hand Hygiene in Health Care', 'https://www.who.int/publications/i/item/9789241597906'],
        ['MINSAL · Prevención y Control de IAAS', 'https://www.minsal.cl/infecciones-asociadas-a-la-atencion-de-salud-iaas/'],
      ],
    },
    'Asepsia y antisepsia': {
      sections: [
        [
          'Distinción precisa de conceptos críticos',
          'En control de infecciones no deben confundirse cuatro términos: asepsia (conjunto de procedimientos para mantener un área u objeto libre de microorganismos patógenos), antisepsia (aplicación de agentes seguros sobre tejidos vivos como piel o mucosas para reducir flora), desinfección (eliminación de la mayoría de patógenos en superficies u objetos inanimados, habitualmente sin esporas) y esterilización (destrucción total de toda forma de vida microbiana, incluidas esporas bacterianas).',
          'Aplicar un desinfectante de superficies sobre piel viva puede provocar quemaduras químicas o absorción tóxica; usar un antiséptico de bajo nivel para material crítico compromete la seguridad microbiológica.',
        ],
        [
          'Tiempo de contacto y compatibilidad de materiales',
          'Todo agente antiséptico o desinfectante exige respetar su dilución autorizada y tiempo de contacto húmedo. Secar prematuramente un alcohol o una solución de hipoclorito reduce drásticamente su eficacia germicida.',
        ],
      ],
      table: {
        caption: 'Clasificación operativa según sustrato y nivel de eliminación',
        rows: [
          ['Proceso', 'Superficie / sustrato', 'Alcance microbiano'],
          ['Antisepsia', 'Tejidos vivos (piel íntegra, mucosas específicas)', 'Reduce microorganismos sin dañar el tejido'],
          ['Desinfección', 'Objetos inanimados y mesones', 'Elimina formas vegetativas (no siempre esporas)'],
          ['Esterilización', 'Instrumental/material crítico reutilizable o estéril', 'Elimina toda vida microbiana, incluidas esporas'],
        ],
      },
      examples: [
        [
          'Selección incorrecta de producto en herida superficial',
          [
            'Se pretende limpiar una erosión cutánea usando hipoclorito de sodio destinado a superficies.',
            'El hipoclorito concentrado es irritante y corrosivo para tejido vivo.',
            'Se detiene su uso y se selecciona solo un antiséptico o solución apropiada según indicación institucional.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Desinfección de superficie sin respeto del tiempo de contacto',
        context: 'Se rocía una solución desinfectante sobre un mesón de trabajo y se seca de inmediato con toalla de papel en menos de cinco segundos.',
        analysis: 'La acción biocida depende de mantener la superficie húmeda durante el tiempo indicado por el fabricante (habitualmente entre 30 segundos y varios minutos).',
        decision: 'Revisar la ficha técnica del producto institucional, limpiar primero suciedad visible y luego aplicar el desinfectante respetando concentración y tiempo de contacto.',
      },
      commonErrors: [
        ['Tratar antisepsia y desinfección como sinónimos', 'Los antisépticos son para tejidos vivos; los desinfectantes son para objetos inanimados.'],
        ['Mezclar desinfectantes distintos (p. ej., cloro y amonio/ácidos)', 'Puede inactivar el efecto o liberar gases altamente tóxicos como cloro gaseoso o cloraminas.'],
      ],
      practice: [
        ['¿Qué proceso elimina incluso esporas bacterianas?', 'La esterilización validada.'],
        ['¿Por qué jamás debe mezclarse hipoclorito de sodio con otros limpiadores ácidos o amoniacales?', 'Porque puede generar vapores tóxicos peligrosos y anular la eficacia desinfectante.'],
      ],
      unitSummary: 'Seleccionar el agente exacto para tejido vivo o superficie inanimada, respetar dilución y tiempo de contacto, y jamás mezclar productos químicos asegura eficacia y bioseguridad.',
      sources: [
        ['MINSAL · Norma General Técnica de Esterilización y Desinfección', 'https://www.minsal.cl/'],
        ['WHO · Decontamination and Reprocessing', 'https://www.who.int/publications/i/item/9789241549851'],
      ],
    },
    'Precauciones estándar': {
      sections: [
        [
          'Componentes universales aplicables a toda atención',
          'Las precauciones estándar se aplican a todas las personas en el entorno sanitario, independientemente de su diagnóstico conocido o presunto. Comprenden: higiene de manos, uso racional de equipo de protección personal (EPP) según riesgo de salpicadura o contacto, higiene respiratoria/etiqueta de tos, prevención de accidentes cortopunzantes, manejo seguro de ropa y residuos, y limpieza ambiental.',
          'La secuencia de colocación y retiro del EPP es crítica: al retirarlo, la parte externa puede estar contaminada, por lo que debe manipularse evitando tocar piel o ropa y cerrando siempre con higiene de manos.',
        ],
        [
          'Prevención de accidentes cortopunzantes',
          'Nunca debe reencapsularse una aguja usada ni doblarse con las manos. Los elementos cortopunzantes se descartan de inmediato en contenedores rígidos resistentes a perforación, sin sobrepasar el límite de llenado (habitualmente tres cuartos de su capacidad).',
        ],
      ],
      table: {
        caption: 'Medidas esenciales de las precauciones estándar',
        rows: [
          ['Componente', 'Criterio de aplicación', 'Riesgo que mitiga'],
          ['Higiene de manos', 'Agua y jabón si están visiblemente sucias; alcohol gel si no lo están', 'Transmisión cruzada por contacto'],
          ['EPP según riesgo', 'Guantes, pechera, mascarilla o protección ocular según exposición prevista', 'Salpicaduras y contaminación de mucosas'],
          ['Cortopunzantes', 'Contenedor rígido hasta línea de llenado, sin reencapsular', 'Lesiones percutáneas y exposición sanguínea'],
        ],
      },
      examples: [
        [
          'Secuencia correcta al retirar guantes contaminados',
          [
            'Se pellizca el borde externo del primer guante cerca de la muñeca y se voltea al revés sujetándolo con la mano aún enguantada.',
            'Con los dedos desnudos se desliza por el interior del segundo guante volteándolo sobre el primero.',
            'Se desechan en el contenedor correspondiente y se realiza higiene de manos de inmediato.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Contenedor de cortopunzantes sobrepasando la línea máxima',
        context: 'En un área de administración de vacunas el contenedor amarillo está lleno hasta el borde.',
        analysis: 'Forzar el ingreso de una nueva jeringa en un contenedor sobresaturado aumenta el riesgo de punción accidental del personal y de terceros durante el retiro.',
        decision: 'Bloquear/cerrar definitivamente la tapa del contenedor según protocolo, reemplazarlo por uno nuevo y notificar al encargado de REAS para su retiro seguro.',
      },
      commonErrors: [
        ['Reencapsular agujas antes de desecharlas', 'Es una de las principales causas de punciones laborales; desecha directamente en caja rígida.'],
        ['Usar alcohol gel sobre manos con suciedad visible o materia orgánica', 'En esos casos se requiere lavado mecánico con agua y jabón.'],
      ],
      practice: [
        ['¿A quiénes se aplican las precauciones estándar?', 'A todas las personas atendidas y en toda interacción con riesgo potencial, sin depender del diagnóstico conocido.'],
        ['¿Cuándo es obligatorio lavar con agua y jabón en lugar de usar solución hidroalcohólica?', 'Cuando las manos presentan suciedad visible, materia orgánica o tras contacto con patógenos formadores de esporas como Clostridioides difficile.'],
      ],
      unitSummary: 'Las precauciones estándar se aplican universalmente y combinan higiene de manos, EPP ajustado al riesgo, etiqueta respiratoria y manejo seguro de cortopunzantes.',
      sources: [
        ['WHO · Standard Precautions for Infection Prevention', 'https://www.who.int/teams/integrated-health-services/infection-prevention-control'],
        ['BCN · Reglamento REAS D.S. 6', 'https://www.bcn.cl/leychile/navegar?idNorma=1008725'],
      ],
    },
    'Limpieza y desinfección': {
      sections: [
        [
          'Principio fundamental: limpiar siempre antes de desinfectar',
          'La materia orgánica (polvo, grasa, sangre o residuos de jarabes) protege a los microorganismos e inactiva numerosos desinfectantes. Por eso el orden obligatorio es: primero limpieza mecánica con agua y detergente para remover suciedad, luego enjuague o secado según corresponda, y finalmente desinfección con producto aprobado respetando dilución y tiempo de contacto.',
          'La técnica de arrastre se realiza desde las zonas más limpias hacia las más sucias y de arriba hacia abajo, evitando movimientos circulares repetidos que redispersan partículas.',
        ],
        [
          'Registro y trazabilidad del aseo en áreas farmacéuticas',
          'En farmacias, bodegas y áreas de fraccionamiento o preparación, las bitácoras de limpieza y desinfección documentan fecha, hora, área intervenida, producto y dilución usada, número de lote/vencimiento del desinfectante y firma del responsable.',
        ],
      ],
      table: {
        caption: 'Secuencia operativa de limpieza y desinfección ambiental',
        rows: [
          ['Etapa', 'Objetivo', 'Indicador de calidad'],
          ['1. Limpieza', 'Remover suciedad y carga orgánica visible', 'Superficie libre de residuos antes de aplicar biocida'],
          ['2. Desinfección', 'Reducir carga microbiana residual', 'Dilución correcta y tiempo de contacto completo'],
          ['3. Registro', 'Dejar evidencia auditable', 'Fecha, hora, área, producto y firma verificables'],
        ],
      },
      examples: [
        [
          'Preparación segura de dilución de desinfectante',
          [
            'Se necesita preparar 1 L de solución de uso a partir de un concentrado siguiendo exactamente la tabla del fabricante.',
            'Se mide el volumen con recipiente graduado, se vierte en agua según orden de seguridad y se rotula el envase secundario con producto, dilución, fecha de preparación y vencimiento.',
            'Nunca se reenvasan químicos en botellas de bebidas ni se dejan sin etiqueta.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Envase pulverizador sin etiqueta sobre un mesón',
        context: 'Durante una revisión se encuentra una botella con líquido transparente sin rótulo junto a insumos de limpieza.',
        analysis: 'Un producto químico no identificado conlleva riesgo grave de confusión, exposición accidental, inhalación de vapores o ineficacia por vencimiento.',
        decision: 'Retirar el envase de circulación, no reutilizarlo por suposición ni olerlo para adivinar su contenido, y reportar al responsable para su disposición conforme a protocolo.',
      },
      commonErrors: [
        ['Aplicar desinfectante directamente sobre residuos pegajosos sin limpiar antes', 'La suciedad reduce drásticamente la actividad del desinfectante.'],
        ['Reenvasar soluciones químicas en botellas de agua o bebidas', 'Genera un alto riesgo de ingestión accidental tóxica; usa siempre envases rotulados.'],
      ],
      practice: [
        ['¿Por qué la limpieza debe preceder siempre a la desinfección?', 'Porque la suciedad y materia orgánica protegen a los microbios e inactivan muchos agentes desinfectantes.'],
        ['¿Qué dirección de arrastre se utiliza al limpiar superficies?', 'Desde las zonas más limpias hacia las más sucias, y de arriba hacia abajo.'],
      ],
      unitSummary: 'Una higiene ambiental efectiva exige limpiar antes de desinfectar, avanzar de lo limpio a lo sucio, respetar diluciones/tiempos de contacto y rotular y registrar cada procedimiento.',
      sources: [
        ['CDC/WHO · Environmental Cleaning Procedures', 'https://www.cdc.gov/healthcare-associated-infections/hcp/cleaning-global/'],
        ['MINSAL · Orientaciones de Limpieza y Desinfección', 'https://www.minsal.cl/'],
      ],
    },
  },
  auxilios: {
    'Seguridad y activación': {
      sections: [
        [
          'Evaluación de la escena antes de acercarse',
          'En toda emergencia prehospitalaria se aplica el principio de autoprotección: evaluar peligros eléctricos, tránsito vehicular, humo, gases tóxicos, violencia o derrames químicos antes de ingresar. Una víctima adicional dificulta el rescate y pone en riesgo a más personas.',
          'Una vez verificada la seguridad de la escena, se comprueba respuesta de la persona y respiración normal, activando de inmediato el número de urgencias médicas correspondiente (en Chile: SAMU 131, Bomberos 132, Carabineros 133).',
        ],
        [
          'Activación temprana de la cadena de supervivencia',
          'El tiempo entre el reconocimiento de un evento grave (por ejemplo, paro cardiorrespiratorio o sospecha de ACV) y la llegada de soporte avanzado condiciona el pronóstico. Pedir ayuda temprana con instrucciones claras —delegando a una persona específica llamar al 131 y traer un desfibrilador externo automático (DEA) si está disponible— evita dilaciones.',
        ],
      ],
      table: {
        caption: 'Números de emergencia y función principal en Chile',
        rows: [
          ['Servicio', 'Número', 'Cuándo activar prioritariamente'],
          ['SAMU', '131', 'Emergencias médicas vitales (inconsciencia, dolor torácico, disnea severa, trauma grave)'],
          ['Bomberos', '132', 'Incendio, fuga de gas, derrame químico o rescate atrapado'],
          ['Carabineros', '133', 'Riesgo de seguridad pública, accidentes viales o violencia'],
        ],
      },
      examples: [
        [
          'Delegación concreta en una urgencia dentro de una farmacia',
          [
            'Una persona cae súbitamente en el pasillo. Se verifica que no haya cables sueltos ni vidrios rotos.',
            'En lugar de gritar «que alguien llame», se señala a un colega: «Por favor llama al 131, di nuestra dirección exacta y vuelve a confirmarme».',
            'Simultáneamente se verifica conciencia y respiración según entrenamiento básico vigente.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Olor intenso a gas junto a persona inconsciente',
        context: 'Se observa a un trabajador tendido en una bodega cerrada donde se percibe fuerte olor químico.',
        analysis: 'Ingresar sin equipo de respiración autónoma puede causar intoxicación rápida del auxiliador. La escena no es segura.',
        decision: 'No entrar al recinto cerrado, evacuar el área adyacente, activar Bomberos (132) y SAMU (131) desde un lugar seguro y comunicar el riesgo químico percibido.',
      },
      commonErrors: [
        ['Ingresar a una escena peligrosa por impulso sin evaluar el entorno', 'Asegurar la escena siempre es el paso cero; un segundo afectado agrava la emergencia.'],
        ['Dar órdenes genéricas («alguien llame») sin asignar responsable', 'El efecto espectador retrasa la llamada; asigna a una persona concreta y pide confirmación.'],
      ],
      practice: [
        ['¿Cuál es el primer paso antes de tocar a una víctima en vía pública o bodega?', 'Evaluar la seguridad de la escena para descartar peligros activos para quien asiste.'],
        ['¿Qué número en Chile corresponde a emergencias médicas prehospitalarias?', 'SAMU 131.'],
      ],
      unitSummary: 'La atención inicial responsable comienza asegurando la escena, reconociendo signos vitales de alarma y activando ayuda especializada de forma temprana y dirigida.',
      sources: [
        ['MINSAL · SAMU Chile', 'https://www.minsal.cl/'],
        ['WHO · Basic Emergency Care', 'https://www.who.int/publications/i/item/basic-emergency-care-approach-to-the-acutely-ill-and-injured'],
      ],
    },
    'Entrega de información': {
      sections: [
        [
          'Comunicación clara en situaciones de alta presión',
          'Cuando el equipo de urgencia recibe una llamada o llega al lugar, necesita hechos concisos, ordenados y verificables: ubicación exacta y punto de referencia, número y edad aproximada de afectados, estado de conciencia y respiración, hora observada de inicio o hallazgo, riesgos presentes y maniobras ya realizadas.',
          'Separar hechos observables («la persona no responde al llamado y presenta respiración agónica») de suposiciones diagnósticas («creo que tuvo un infarto») evita sesgos y acelera el triaje correcto.',
        ],
        [
          'Confirmación cerrada de datos críticos',
          'No colgar la llamada de emergencia hasta que el operador lo indique. Repetir direcciones, pisos o accesos de entrada reduce retrasos de llegada de la ambulancia.',
        ],
      ],
      table: {
        caption: 'Información esencial al reportar una emergencia al 131',
        rows: [
          ['Bloque', 'Dato verificable a comunicar', 'Ejemplo claro'],
          ['Ubicación', 'Calle, número, comuna, piso y acceso', 'Av. Ejemplo 1234, local interior, entrada por portón lateral'],
          ['Estado vital', 'Conciencia, respiración y sangrado visible', 'Adulto mayor inconsciente, no responde, respira normal'],
          ['Cronología', 'Hora aproximada y hechos previos vistos', 'Colapsó hace unos 5 minutos mientras esperaba atención'],
        ],
      },
      examples: [
        [
          'Reformulando un reporte confuso en un mensaje útil',
          [
            'Versión débil: «Parece que le dio un ataque o algo grave, venga rápido».',
            'Versión factual: «En calle X #450 hay un hombre de ~60 años, consciente, con dolor en pecho y sudoración desde hace 15 minutos; tiene envase de nitroglicerina en su bolsillo».',
            'La segunda versión permite priorizar adecuadamente la ambulancia y preparar al equipo.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Ausencia de información sobre antecedente médico',
        context: 'La persona desmayada está sola y no porta identificación ni familiares presentes.',
        analysis: 'Inventar antecedentes o suponer diagnósticos puede desviar el manejo de urgencia.',
        decision: 'Reportar únicamente lo observado en la escena, la hora de hallazgo y señalar explícitamente que se desconocen antecedentes médicos o alergias.',
      },
      commonErrors: [
        ['Colgar apenas se dice «mande una ambulancia»', 'Permanece en línea para responder preguntas de triaje y recibir instrucciones guiadas del operador.'],
        ['Adornar el reporte con diagnósticos supuestos', 'Describe signos observables y cronología; el diagnóstico corresponde al equipo clínico.'],
      ],
      practice: [
        ['¿Qué cuatro datos no deben faltar en una llamada al SAMU?', 'Ubicación exacta, estado de conciencia/respiración, cronología de hechos observados y peligros o maniobras en curso.'],
        ['¿Por qué se evita colgar antes de que el operador lo indique?', 'Porque puede requerir precisar accesos o guiar primeros auxilios telefónicos críticos.'],
      ],
      unitSummary: 'Una entrega breve, factual y cronológica evita sesgos, reduce tiempos de respuesta y facilita la continuidad asistencial en emergencias.',
      sources: [
        ['MINSAL · Orientaciones de Atención Prehospitalaria', 'https://www.minsal.cl/'],
        ['MedlinePlus · Primeros auxilios', 'https://medlineplus.gov/spanish/firstaid.html'],
      ],
    },
    'Reconocimiento de urgencia': {
      sections: [
        [
          'Señales de riesgo vital inmediato',
          'Reconocer oportunamente los cuadros tiempo-dependientes salva vidas: sospecha de accidente cerebrovascular (asimetría facial, debilidad de un brazo, dificultad del habla), dolor torácico opresivo, dificultad respiratoria grave o estridor, hemorragia externa activa abundante, alteración súbita de conciencia y anafilaxia (reacción alérgica rápida con compromiso respiratorio o circulatorio).',
          'Cualquier retraso buscando soluciones caseras o intentando trasladar por medios propios a una persona inestable puede resultar peligroso.',
        ],
        [
          'Limitaciones del rol no médico',
          'El objetivo en farmacia o comunidad no es diagnosticar la causa exacta, sino detectar señales de gravedad, proteger a la persona en un lugar seguro y activar inmediatamente el soporte médico de emergencia.',
        ],
      ],
      table: {
        caption: 'Cuadros tiempo-dependientes y señales orientadoras',
        rows: [
          ['Sospecha clínica', 'Señales observables clave', 'Prioridad'],
          ['Posible ACV', 'Asimetría facial, pérdida de fuerza en brazo, habla arrastrada o confusa', 'Activar 131 y registrar hora exacta de inicio'],
          ['Posible anafilaxia', 'Ronchas/edema facial + disnea, sibilancias o mareo intenso', 'Emergencia inmediata; activar 131'],
          ['Posible síndrome coronario', 'Dolor opresivo en pecho, irradiación, sudoración fría o náuseas', 'Reposo absoluto y activación inmediata 131'],
        ],
      },
      examples: [
        [
          'Identificación rápida de señales de alerta neurológica',
          [
            'Un cliente se apoya en el mesón y empieza a arrastrar las palabras con leve caída de la comisura labial.',
            'Se registra de inmediato la hora exacta en que se observó normal por última vez.',
            'No se administran líquidos ni medicamentos por vía oral por riesgo de aspiración y se llama al 131.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Oferta de «esperar un rato» ante dolor torácico',
        context: 'Un adulto mayor con dolor torácico refiere que prefiere tomar un analgésico e irse caminando a su casa.',
        analysis: 'Subestimar síntomas de alarma retrasa la atención en cuadros donde cada minuto incide en la supervivencia y daño miocárdico.',
        decision: 'Explicar con calma la importancia de evaluación inmediata, invitarlo a sentarse en reposo y activar urgencias médicas según el protocolo local.',
      },
      commonErrors: [
        ['Dar agua o fármacos orales a una persona somnolienta o con dificultad del habla', 'Puede causar atragantamiento y aspiración pulmonar.'],
        ['No anotar la hora exacta de inicio de los síntomas', 'En cuadros como el ACV, la hora de última normalidad es determinante para las decisiones médicas.'],
      ],
      practice: [
        ['¿Qué tres signos orientan a sospechar un accidente cerebrovascular?', 'Asimetría facial, debilidad o caída de un brazo y alteración repentina del habla.'],
        ['¿Por qué es vital anotar la hora de inicio de síntomas neurológicos?', 'Porque las terapias de reperfusión en urgencias tienen ventanas de tiempo estrictas.'],
      ],
      unitSummary: 'Reconocer rápido signos vitales de alarma, evitar vías orales inseguras y registrar la hora exacta permite una activación oportuna de soporte médico.',
      sources: [
        ['MINSAL · Campaña de Reconocimiento ACV', 'https://www.minsal.cl/'],
        ['WHO · Basic Emergency Care', 'https://www.who.int/publications/i/item/basic-emergency-care-approach-to-the-acutely-ill-and-injured'],
      ],
    },
    'Traspaso y confirmación de información': {
      sections: [
        [
          'Continuidad segura mediante estructura SBAR',
          'El método SBAR (Situación, Antecedentes, Evaluación/Observaciones y Requerimiento) organiza la comunicación entre quien asiste inicialmente y el equipo profesional que asume el cuidado. Reduce omisiones de datos críticos cuando el entorno está agitado.',
          'La confirmación de recepción (read-back) asegura que información sensible como hora de inicio de síntomas, nombre del producto sospechoso o ubicación exacta fue comprendida sin errores.',
        ],
        [
          'Cierre administrativo y resguardo de registros',
          'Tras entregar a la persona al equipo de emergencia, se completa el registro interno del evento conforme al protocolo del establecimiento, manteniendo reserva de datos personales y revisando luego qué aprendizajes organizativos pueden reforzar la preparación del equipo.',
        ],
      ],
      table: {
        caption: 'Esquema SBAR adaptado a un traspaso inicial en farmacia',
        rows: [
          ['Elemento', 'Qué incluye', 'Ejemplo concreto'],
          ['S · Situación', 'Qué ocurre ahora mismo', 'Mujer adulta con reacción alérgica súbita y dificultad para respirar'],
          ['B · Antecedentes', 'Solo hechos conocidos', 'Refiere haber iniciado antibiótico oral hace 40 minutos; sin otros datos'],
          ['A / R · Observación y acción', 'Estado observado y qué se realizó', 'Consciente, sentada; se llamó al 131 a las 10:12 h y se mantiene despejado el acceso'],
        ],
      },
      examples: [
        [
          'Verificación cruzada de hora crítica',
          [
            'Al llegar la ambulancia se entrega el resumen verbal SBAR incluyendo la hora anotada en papel.',
            'El paramédico repite la hora y pregunta si se administró algo durante la espera.',
            'Se confirma «no se administró nada oral» y se entrega el envase encontrado si aplica.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Registro interno posterior al traslado de emergencia',
        context: 'Finalizado el traslado, se solicita documentar el evento en la bitácora del establecimiento.',
        analysis: 'Un registro hecho horas después o lleno de opiniones subjetivas pierde valor técnico y puede generar problemas legales.',
        decision: 'Redactar de inmediato los hechos cronológicos objetivos, horas de llamada y llegada de urgencias, y mantener los datos personales bajo acceso restringido.',
      },
      commonErrors: [
        ['Confiar la hora de inicio únicamente a la memoria', 'Bajo estrés se distorsiona la percepción del tiempo; anótalo o revisa la hora de llamada.'],
        ['No confirmar si el equipo receptor comprendió qué medicamento estaba implicado', 'Muestra el envase original o repite nombre y concentración exactos.'],
      ],
      practice: [
        ['¿Qué significan las siglas SBAR en comunicación sanitaria?', 'Situación, Antecedentes (Background), Evaluación/Observación (Assessment) y Recomendación/Requerimiento (Recommendation).'],
        ['¿Por qué ayuda anotar inmediatamente la hora de un evento crítico?', 'Porque la percepción del tiempo suele alterarse bajo estrés y los datos exactos son esenciales para el equipo médico.'],
      ],
      unitSummary: 'Estructurar el traspaso con SBAR y confirmar los datos clave asegura una transición sin pérdidas de información entre la escena inicial y el equipo de emergencias.',
      sources: [
        ['WHO · Communication During Patient Hand-Overs', 'https://www.who.int/teams/integrated-health-services/patient-safety'],
        ['MINSAL · Calidad y Seguridad en Atención', 'https://www.minsal.cl/'],
      ],
    },
  },
  calidad: {
    'Barreras de seguridad': {
      sections: [
        [
          'Modelo del queso suizo y defensa en profundidad',
          'En sistemas sanitarios complejos, los errores casi nunca ocurren por una única falla individual; suelen producirse cuando coinciden simultáneamente agujeros en distintas barreras defensivas (modelo de James Reason). Por eso, la seguridad del paciente no depende únicamente de «prestar más atención», sino de diseñar capas independientes: estandarización, doble chequeo en medicamentos de alto riesgo, alertas tecnológicas, etiquetado claro y verificación con el paciente.',
          'Los medicamentos de alto riesgo (como insulinas, anticoagulantes, electrolitos concentrados, citotóxicos y opioides) tienen mayor probabilidad de causar daño grave si ocurre un error, por lo que requieren barreras reforzadas.',
        ],
        [
          'Cultura justa frente a cultura punitiva',
          'Una cultura punitiva oculta los errores por temor a sanción e impide corregir las fallas del sistema. Una cultura justa distingue entre errores humanos involuntarios, conductas de riesgo y transgresiones deliberadas, promoviendo el reporte temprano de cuasi-errores para fortalecer las barreras antes de que exista daño.',
        ],
      ],
      table: {
        caption: 'Jerarquía de eficacia de las barreras de seguridad (de mayor a menor)',
        rows: [
          ['Tipo de barrera', 'Ejemplo en farmacia', 'Solidez relativa'],
          ['Diseño y restricción física', 'Separación física de electrolitos concentrados o bloqueos de sistema', 'Alta; no depende solo de la memoria'],
          ['Doble chequeo independiente', 'Dos personas verifican por separado cálculo y producto de alto riesgo', 'Media-alta si se hace realmente independiente'],
          ['Recordatorio / capacitación', 'Afiche o charla aislada de «tener cuidado»', 'Baja si se usa como única medida'],
        ],
      },
      examples: [
        [
          'Doble chequeo verdaderamente independiente',
          [
            'Un técnico prepara una fórmula de alto riesgo y pide a un colega revisarla.',
            'En lugar de decir «¿está bien esto de 5 mL?», entrega la receta original sin revelar su resultado para que el segundo recalcule y verifique de forma independiente.',
            'Este método evita el sesgo de confirmación.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Cuasi-error detectado antes de entregar al usuario',
        context: 'Durante el control final antes de dispensar, se advierte que se había tomado una caja de 20 mg en lugar de 10 mg del estante contiguo.',
        analysis: 'Que el error no llegara al paciente demuestra que la barrera de revisión final funcionó, pero también revela que el almacenamiento contiguo o la apariencia similar elevan la probabilidad de recurrencia.',
        decision: 'Corregir el producto, registrar el cuasi-error de manera no punitiva describiendo el hecho y la barrera que lo detectó, y proponer separar o señalizar mejor ambas presentaciones.',
      },
      commonErrors: [
        ['Confiar solo en pedir «más cuidado» tras un incidente', 'La atención humana fluctúa bajo fatiga; diseña barreras físicas o de proceso.'],
        ['Realizar un «doble chequeo» diciendo primero la respuesta esperada', 'Induce sesgo de confirmación y resta independencia a la verificación.'],
      ],
      practice: [
        ['¿Qué explica el modelo del queso suizo en seguridad del paciente?', 'Que un incidente ocurre cuando fallan o se alinean simultáneamente brechas en múltiples barreras defensivas.'],
        ['¿Por qué es valioso reportar los cuasi-errores sin daño?', 'Porque permiten detectar debilidades latentes del sistema y reforzar barreras antes de que afecten a un paciente.'],
      ],
      unitSummary: 'La seguridad efectiva construye capas redundantes de protección —privilegiando controles de diseño y doble chequeo independiente— dentro de una cultura justa que aprende de los cuasi-errores.',
      sources: [
        ['OMS · Global Patient Safety Action Plan', 'https://www.who.int/teams/integrated-health-services/patient-safety/policy/global-patient-safety-action-plan'],
        ['ISP Chile · Seguridad de Medicamentos', 'https://www.ispch.cl/anamed/'],
      ],
    },
    'Nombres y envases similares': {
      sections: [
        [
          'Riesgo de medicamentos LASA (Look-Alike, Sound-Alike)',
          'Los medicamentos con nombres que suenan parecido o se ven similares (LASA, por sus siglas en inglés) y aquellos con empaques casi idénticos de un mismo laboratorio son causas frecuentes de error de selección en bodega y dispensación. La similitud aumenta el riesgo bajo poca iluminación, interrupciones o escritura manuscrita ambigua.',
          'Estrategias reconocidas incluyen separación física de estantería, etiquetas de advertencia, uso de letras mayúsculas diferenciadoras (Tall Man lettering) en sistemas electrónicos y confirmación obligatoria de concentración, forma farmacéutica y código de barras.',
        ],
        [
          'Factores humanos que amplifican la confusión',
          'La prisa, la multitarea y las interrupciones frecuentes favorecen la lectura predictiva (el cerebro completa la palabra familiar en lugar de leer cada letra y número). Minimizar interrupciones durante la selección y control final reduce errores de forma medible.',
        ],
      ],
      table: {
        caption: 'Controles recomendados para reducir errores LASA',
        rows: [
          ['Nivel de control', 'Medida concreta', 'Beneficio principal'],
          ['Almacenamiento', 'No ubicar dos potencias o nombres similares lado a lado', 'Disminuye selección automática por vecindad'],
          ['Rotulación y sistema', 'Resaltar diferencias (p. ej., Tall Man) y leer código de barras', 'Rompe la lectura visual predictiva'],
          ['Verificación', 'Cotejar principio activo, dosis y forma con la receta original', 'Confirma identidad exacta antes de entregar'],
        ],
      },
      examples: [
        [
          'Auditoría rápida de estante con dos potencias parecidas',
          [
            'Un laboratorio comercializa dos concentraciones del mismo fármaco en cajas del mismo color y tipografía.',
            'Durante el reordenamiento se ubican separadas con divisor físico y alerta visual de «DIFERENTES CONCENTRACIONES».',
            'Se añade verificación por escaneo de código de barras en la dispensación.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Interrupción durante selección de comprimidos de distinta potencia',
        context: 'Mientras toma un envase de la estantería, un colega consulta una duda y se responde en paralelo sin soltar la caja.',
        analysis: 'Las interrupciones en tareas de selección y verificación son uno de los factores contribuyentes más documentados en errores de medicación.',
        decision: 'Establecer una breve pausa segura: terminar de verificar producto y receta antes de atender consultas no urgentes, o reiniciar la lectura completa al retomar la tarea.',
      },
      commonErrors: [
        ['Guiarse solo por el color de la caja para elegir un medicamento', 'Un fabricante puede usar igual diseño gráfico para varias concentraciones o incluso distintas moléculas.'],
        ['Ordenar alfabéticamente sin considerar alertas LASA', 'El orden alfabético suele poner juntos nombres muy parecidos; sepáralos o señálalos adecuadamente.'],
      ],
      practice: [
        ['¿Qué significa el acrónimo LASA en seguridad farmacéutica?', 'Look-Alike, Sound-Alike: medicamentos que se ven similares o suenan parecidos.'],
        ['¿Qué utilidad tiene el uso de mayúsculas diferenciadoras (Tall Man lettering)?', 'Ayuda a resaltar visualmente las sílabas distintas entre nombres similares para evitar lectura predictiva.'],
      ],
      unitSummary: 'Los errores por medicamentos LASA se previenen combinando separación física, señalización clara, escaneo de códigos, reducción de interrupciones y verificación completa de nombre, dosis y forma.',
      sources: [
        ['WHO · Look-Alike, Sound-Alike Medicines', 'https://www.who.int/publications/i/item/9789240058897'],
        ['ISP Chile · Recomendaciones para Prevenir Errores de Medicación', 'https://www.ispch.cl/anamed/'],
      ],
    },
    'Análisis de incidentes': {
      sections: [
        [
          'Diferencia entre hecho, factor contribuyente y causa raíz',
          'Cuando ocurre un incidente o evento adverso, el análisis sistemático evita buscar un culpable y examina por qué fallaron las barreras del sistema. Se diferencia entre: el hecho observable (qué sucedió y si alcanzó al paciente), los factores contribuyentes (carga de trabajo, iluminación, empaque similar, interrupciones, falta de protocolo) y las acciones de mejora verificables (qué cambio medible reducirá la recurrencia).',
          'Un buen informe describe secuencia cronológica, productos exactos, personas/áreas notificadas y medidas inmediatas adoptadas para proteger al paciente.',
        ],
        [
          'Seguimiento de acciones correctivas y preventivas (CAPA)',
          'Identificar un problema no basta si no se asigna responsable, plazo y criterio de verificación de efectividad. Una acción correctiva sólida se revisa semanas después para comprobar que realmente sigue aplicándose y que redujo la tasa de errores.',
        ],
      ],
      table: {
        caption: 'Estructura básica para documentar y analizar un incidente',
        rows: [
          ['Sección', 'Contenido esperado', 'Error frecuente a evitar'],
          ['Descripción factual', 'Qué ocurrió, cuándo, dónde y si llegó al paciente', 'Emitir juicios o acusaciones personales'],
          ['Factores contribuyentes', 'Condiciones de entorno, proceso, rotulación o comunicación', 'Quedarse en «error humano por distracción»'],
          ['Plan de mejora', 'Acción específica, responsable, fecha y cómo se medirá', 'Proponer medidas vagas sin seguimiento'],
        ],
      },
      examples: [
        [
          'Transformación de una conclusión débil en análisis útil',
          [
            'Conclusión débil: «El técnico se distrajo y se equivocó de dosis».',
            'Análisis sistémico: «El incidente ocurrió durante cambio de turno con dos cajas LASA contiguas y sin lectura obligatoria de código de barras».',
            'Acción verificable: separar cajas, rotular alerta y habilitar escaneo obligatorio, con auditoría al mes siguiente.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Cálculo de tasa de incidentes para evaluar una mejora',
        context: 'Antes de instalar un lector de código de barras se registraron 4 discrepancias en 100 entregas; después, 1 en 100 entregas.',
        analysis: 'Comparar tasas (4 % frente a 1 %) permite observar una disminución, aunque debe considerarse si el volumen, la complejidad de recetas o la cultura de reporte cambiaron en el mismo período.',
        decision: 'Reportar ambos numeradores y denominadores con transparencia, continuar monitoreando varios meses y no declarar causalidad definitiva sin analizar factores externos.',
      },
      commonErrors: [
        ['Detener el análisis al encontrar a quien cometió el error', 'El individuo suele ser el último eslabón; si la causa sistémica persiste, otro trabajador repetirá el error.'],
        ['No medir si la mejora propuesta realmente funcionó', 'Toda acción correctiva requiere seguimiento con fecha e indicador claro.'],
      ],
      practice: [
        ['¿Qué diferencia a un hecho observable de una causa supuesta en un reporte de incidente?', 'El hecho describe qué pasó con evidencia verificable; la causa supuesta es una hipótesis que requiere análisis sistemático posterior.'],
        ['¿Qué tres elementos hacen verificable a una acción de mejora?', 'Responsable designado, plazo definido y criterio o indicador para comprobar su efectividad.'],
      ],
      unitSummary: 'El análisis de incidentes riguroso separa hechos de juicios, busca factores contribuyentes del sistema y define acciones de mejora con responsable, plazo y seguimiento medible.',
      sources: [
        ['WHO · Minimal Information Model for Patient Safety Incident Reporting', 'https://www.who.int/teams/integrated-health-services/patient-safety'],
        ['MINSAL · Guía de Análisis de Eventos Adversos', 'https://www.minsal.cl/'],
      ],
    },
  },
};
