import type { LessonEnrichment } from './types';

export const SEM2_CLINICAL_ENRICHMENT: Record<string, Record<string, LessonEnrichment>> = {
  fisiopatologia: {
    'Inflamación y contexto': {
      applicationCase: {
        title: 'Edema local y eritema tras vacunación reciente',
        context: 'Una persona consulta por enrojecimiento, calor leve y aumento de volumen en el deltoides 24 horas después de recibir una vacuna intramuscular. No refiere fiebre alta ni dificultad respiratoria.',
        analysis: 'Los signos cardinales locales reflejan vasodilatación y mayor permeabilidad microvascular mediados por citocinas y prostaglandinas propias de una respuesta inmune esperada. La ausencia de signos sistémicos de alarma o progresión rápida orienta a vigilar evolución y no asumir automáticamente una infección bacteriana.',
        decision: 'Documentar fecha de vacunación, extensión observable y síntomas referidos; indicar señales de alarma (fiebre persistente, compromiso del estado general, disnea o extensión progresiva) y derivar a evaluación clínica si aparecen o si hay dudas.',
      },
      commonErrors: [
        ['Confundir inflamación estéril con infección confirmada', 'Revisa si existen solo signos locales inespecíficos sin evaluación microbiológica ni criterio médico. El rubor o calor por sí solos no confirman presencia bacteriana.'],
        ['Asumir que todo aumento de PCR define el origen del cuadro', 'Comprueba el contexto clínico completo: trauma, cirugía, enfermedades autoinmunes o infecciones elevan reactantes de fase aguda de manera inespecífica.'],
        ['Omitir los antecedentes farmacológicos al interpretar un signo inflamatorio', 'Consulta si la persona usa corticoides, inmunosupresores o AINE, ya que pueden atenuar fiebre o enrojecimiento y enmascarar cuadros relevantes.'],
      ],
      unitSummary: 'En esta unidad integraste la cascada vascular y celular de la inflamación con el rol de mediadores químicos y marcadores de fase aguda. Antes de interpretar cualquier signo inflamatorio se requiere contexto temporal, severidad clínica y evaluación profesional.',
      sources: [
        ['MedlinePlus · Inflamación', 'https://medlineplus.gov/spanish/ency/article/000821.htm'],
      ],
    },
    'Glucosa y regulación': {
      sections: [
        [
          'Eje insulina–glucagón y homeostasis glucémica',
          'La concentración plasmática de glucosa depende del equilibrio dinámico entre aporte (absorción intestinal, glucogenólisis hepática y gluconeogénesis) y utilización (captación tisular mediada por GLUT4 en músculo esquelético y tejido adiposo, además de captación independiente de insulina en cerebro y eritrocitos). Tras una ingesta, las células beta pancreáticas liberan insulina en forma bifásica: una primera fase rápida que frena la producción hepática de glucosa y una segunda fase sostenida que promueve su almacenamiento como glucógeno y triglicéridos.',
          'En el ayuno, el descenso de insulina y el aumento de glucagón secretado por las células alfa estimulan la glucogenólisis hepática y, al agotarse las reservas, la gluconeogénesis a partir de aminoácidos, lactato y glicerol. Las hormonas contrarreguladoras —adrenalina, cortisol y hormona del crecimiento— refuerzan esta respuesta ante el estrés fisiológico o la hipoglucemia aguda.',
        ],
        [
          'Correlación entre biomarcadores temporales',
          'La glucosa capilar o venosa instantánea refleja el estado metabólico del momento de la toma y varía según ayuno, estrés agudo, ejercicio reciente y horario farmacológico. En cambio, la hemoglobina glicosilada (HbA1c) estima la exposición promedio a la glucosa durante los últimos dos a tres meses porque depende de la glicación no enzimática de la hemoglobina dentro del eritrocito.',
          'Por esta razón, un resultado puntual alto no siempre coincide con la HbA1c, y condiciones que alteran la vida media eritrocitaria (anemias hemolíticas, transfusiones recientes o hemoglobinopatías) pueden restar confiabilidad a la HbA1c.',
        ],
      ],
      table: {
        caption: 'Comparación de parámetros usados en la evaluación glucémica',
        rows: [
          ['Parámetro', 'Ventana temporal reflejada', 'Factor que puede distorsionar la lectura'],
          ['Glucemia en ayunas', 'Momento exacto de la toma (8 h sin calorías)', 'Ayuno incompleto, estrés agudo, infección o corticoides'],
          ['Glucosa posprandial', 'Respuesta a la carga reciente (habitualmente 2 h)', 'Velocidad de vaciamiento gástrico y composición de la comida'],
          ['Hemoglobina glicosilada (HbA1c)', 'Promedio aproximado de 8 a 12 semanas', 'Anemia, recambio eritrocitario acelerado o transfusiones recientes'],
        ],
      },
      examples: [
        [
          'Concordancia entre glucemia puntual y HbA1c',
          [
            'Un control educativo muestra glucemia venosa en ayunas de 190 mg/dL durante una infección respiratoria aguda, mientras la HbA1c de la misma semana es 5,9 %.',
            'La discrepancia sugiere un posible fenómeno agudo transitorio (hiperglucemia de estrés o uso de corticoides) sobre un promedio previo cercano al rango normal.',
            'El equipo técnico registra la fecha, condición de ayuno y medicamentos vigentes; la interpretación diagnóstica corresponde siempre al médico tratante.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Registro de síntomas neuroglucopénicos y verificación de dato',
        context: 'Una persona usuaria de insulina acude a farmacia con sudoración fría, temblor y confusión leve tras haber retrasado el almuerzo por cuatro horas.',
        analysis: 'Los síntomas combinan signos adrenérgicos (sudoración, temblor) y posibles signos neuroglucopénicos (confusión). Sin embargo, el cuadro clínico no permite cuantificar la glucemia exacta sin medición, y la demora en la evaluación aumenta el riesgo de deterioro neurológico.',
        decision: 'Priorizar la seguridad: activar evaluación urgente o protocolo local según nivel de conciencia, recopilar tipo de insulina, hora de última dosis e ingesta, y no emitir indicaciones terapéuticas autónomas fuera del plan clínico indicado.',
      },
      commonErrors: [
        ['Usar HbA1c para descartar hipoglucemia aguda', 'La HbA1c es un promedio trimestral; un paciente puede presentar episodios graves de hipoglucemia y aun así exhibir una HbA1c aparentemente aceptable.'],
        ['Confundir unidades mg/dL con mmol/L', 'Verifica siempre el rótulo de la tira o informe de laboratorio: 1 mmol/L de glucosa equivale aproximadamente a 18 mg/dL.'],
      ],
      practice: [
        ['¿Por qué el cortisol o una infección aguda pueden elevar transitoriamente la glucemia?', 'Porque estimulan la glucogenólisis y gluconeogénesis hepática y reducen la sensibilidad periférica a la insulina como respuesta de estrés.'],
        ['¿Qué condición hematológica obliga a interpretar con cautela una HbA1c?', 'Aquellas que alteran la supervivencia del eritrocito, como anemias hemolíticas, pérdida aguda de sangre o transfusiones recientes.'],
      ],
      unitSummary: 'Comprendiste cómo insulina, glucagón y hormonas contrarreguladoras sostienen la glucemia y por qué la glucemia puntual y la HbA1c responden a ventanas temporales distintas que requieren lectura contextual.',
      sources: [
        ['MedlinePlus · Pruebas de azúcar en sangre', 'https://medlineplus.gov/spanish/pruebas-de-laboratorio/prueba-de-glucosa-en-la-sangre/'],
        ['NCBI Bookshelf · Physiology, Glucose', 'https://www.ncbi.nlm.nih.gov/books/NBK545201/'],
      ],
    },
    'Función renal y datos': {
      sections: [
        [
          'Filtración glomerular, secreción y reabsorción',
          'La nefrona regula el medio interno mediante tres procesos acoplados: filtración glomerular en la cápsula de Bowman, reabsorción selectiva desde el lumen tubular hacia los capilares peritubulares y secreción activa de ácidos y bases orgánicas hacia la orina. La tasa de filtración glomerular (TFG) es el mejor indicador global de función excretora renal, aunque en la práctica clínica suele estimarse a partir de marcadores endógenos como la creatinina sérica.',
          'La creatinina procede del metabolismo no enzimático de la fosfocreatina muscular. Por ello, su concentración plasmática depende tanto de la excreción renal como de la masa muscular del individuo: una persona con baja masa muscular puede tener creatinina aparentemente normal pese a presentar deterioro real de la filtración.',
        ],
        [
          'Lesión renal aguda versus enfermedad renal crónica',
          'La diferenciación temporal es crítica al revisar datos de laboratorio. En una lesión renal aguda (LRA), la creatinina cambia con rapidez en horas o días; en esa situación inestable, las ecuaciones basadas en creatinina estacionaria (como Cockcroft-Gault o CKD-EPI) pueden sobreestimar o subestimar la función real. La enfermedad renal crónica (ERC) requiere evidencia persistente por tres meses o más, integrando TFG estimada y marcadores de daño como la relación albúmina/creatinina urinaria.',
        ],
      ],
      table: {
        caption: 'Marcadores básicos en el seguimiento renal',
        rows: [
          ['Indicador', 'Qué aporta principalmente', 'Limitación clave'],
          ['Creatinina sérica', 'Estimación indirecta de la filtración glomerular', 'Influida por masa muscular, dieta proteica y fármacos que compiten por secreción tubular'],
          ['BUN / Urea', 'Relación entre catabolismo proteico y excreción renal', 'Se eleva en deshidratación, hemorragia digestiva o uso de corticoides'],
          ['Albúmina/creatinina urinaria', 'Detección temprana de alteración en la barrera glomerular', 'Puede elevarse transitoriamente por fiebre, ejercicio intenso o infección urinaria'],
        ],
      },
      examples: [
        [
          'Lectura de una variación rápida de creatinina',
          [
            'Un informe muestra creatinina sérica de 0,9 mg/dL el lunes y 1,8 mg/dL el miércoles tras deshidratación severa.',
            'El valor se duplicó en 48 horas: el paciente no se encuentra en estado estacionario.',
            'Calcular una depuración estimada con fórmula clásica para dosificar sin valoración médica podría inducir error; corresponde alertar al equipo clínico sobre la tendencia aguda.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Triple asociación con riesgo de lesión renal aguda',
        context: 'Una persona en tratamiento crónico con un IECA y un diurético solicita un AINE de venta libre por lumbago agudo.',
        analysis: 'Los IECA dilatan la arteriola eferente glomerular, los AINE inhiben prostaglandinas que mantienen vasodilatada la arteriola aferente y los diuréticos pueden reducir el volumen circulante efectivo. La combinación simultánea (conocida como «triple golpe» o triple whammy) puede disminuir la presión de filtración y aumentar el riesgo de lesión renal aguda.',
        decision: 'No sugerir el uso autónomo del AINE; explicar de forma clara que la combinación requiere evaluación médica o del químico farmacéutico y derivar para valorar alternativas acordes al contexto clínico.',
      },
      commonErrors: [
        ['Interpretar creatinina normal como garantía de función renal conservada', 'En adultos mayores frágiles o con sarcopenia, una creatinina de 0,8 mg/dL puede coexistir con TFG reducida; considera edad, peso y evolución.'],
        ['Tratar las ecuaciones de TFG como resultados exactos en pacientes inestables', 'Verifica la estabilidad de la creatinina en los últimos días antes de aceptar una estimación automática del laboratorio.'],
      ],
      practice: [
        ['¿Qué efecto hemodinámico explica el riesgo de combinar AINE, IECA y diurético?', 'Reducción del flujo aferente (AINE), dilatación eferente (IECA) y posible depleción de volumen (diurético), disminuyendo la presión de filtración glomerular y elevando el riesgo de lesión renal aguda.'],
        ['¿Por qué una elevación aislada de urea no confirma daño estructural renal?', 'Porque la urea también aumenta por factores prerrenales como deshidratación, alta ingesta proteica o sangrado digestivo.'],
      ],
      unitSummary: 'Aprendiste a distinguir filtración, reabsorción y secreción tubular, así como la diferencia entre lesión aguda y enfermedad crónica y las limitaciones de estimar función renal sin estado estacionario.',
      sources: [
        ['MINSAL · Guía Clínica Enfermedad Renal Crónica', 'https://diprece.minsal.cl/wp-content/uploads/2018/03/ENFERMEDAD-RENAL-CRONICA.pdf'],
        ['MedlinePlus · Examen de creatinina', 'https://medlineplus.gov/spanish/pruebas-de-laboratorio/prueba-de-creatinina/'],
      ],
    },
    'Alteración respiratoria': {
      sections: [
        [
          'Mecánica ventilatoria e intercambio gaseoso',
          'La oxigenación tisular depende de tres eslabones sucesivos: ventilación alveolar (entrada y salida de aire), difusión a través de la membrana alvéolo-capilar y perfusión capilar pulmonar. El desajuste entre ventilación y perfusión (relación V/Q) es la causa más frecuente de hipoxemia en la práctica clínica.',
          'Una obstrucción bronquial (asma, EPOC) aumenta la resistencia al flujo espiratorio, prolonga el vaciamiento pulmonar y favorece el atrapamiento aéreo. En cambio, un trastorno restrictivo (fibrosis pulmonar, derrame pleural o alteración de caja torácica) reduce la distensibilidad y limita los volúmenes pulmonares totales.',
        ],
        [
          'Oximetría de pulso y sus limitaciones técnicas',
          'El oxímetro de pulso estima la saturación periférica de oxígeno (SpO2) midiendo la absorción diferencial de luz roja e infrarroja por la oxihemoglobina y desoxihemoglobina pulsátil. Es una herramienta de cribado útil pero no reemplaza una gasometría arterial cuando existe duda clínica sobre ventilación o retención de dióxido de carbono (hipercapnia).',
          'La mala perfusión periférica (frío, hipotensión), el movimiento excesivo, el esmalte de uñas oscuro o la carboxihemoglobina (intoxicación por monóxido de carbono) pueden arrojar lecturas engañosas.',
        ],
      ],
      table: {
        caption: 'Contrastes básicos entre patrones obstructivo y restrictivo',
        rows: [
          ['Aspecto', 'Patrón obstructivo', 'Patrón restrictivo'],
          ['Mecanismo principal', 'Aumento de la resistencia en la vía aérea', 'Disminución de la distensibilidad o del volumen pulmonar'],
          ['Ejemplos frecuentes', 'Asma, EPOC', 'Fibrosis pulmonar, derrame pleural'],
          ['Hallazgo orientador en espirometría', 'Relación VEF1/CVF disminuida', 'CVF disminuida con relación VEF1/CVF conservada o elevada'],
        ],
      },
      examples: [
        [
          'Evaluación crítica de una lectura de saturación',
          [
            'Se registra SpO2 de 97 % en una persona expuesta a humo en un recinto cerrado que refiere cefalea y mareo.',
            'Los oxímetros convencionales pueden confundir carboxihemoglobina con oxihemoglobina, generando un valor falsamente tranquilizador.',
            'El criterio de seguridad exige priorizar la historia de exposición y síntomas, y activar evaluación de urgencia sin depender únicamente del oxímetro.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Uso reiterado de broncodilatador de rescate',
        context: 'Una persona con diagnóstico previo de asma acude solicitando un tercer inhalador de rescate en el último mes porque refiere opresión torácica nocturna y disnea al caminar.',
        analysis: 'El aumento del consumo de agonista beta-2 de acción corta suele señalar mal control inflamatorio de la vía aérea y mayor riesgo de exacerbación grave, no simplemente necesidad de más rescate.',
        decision: 'Registrar la frecuencia de uso referida y los síntomas actuales; orientar a no postergar evaluación médica, verificar técnica inhalatoria de forma general y advertir signos de alarma respiratoria que requieren atención inmediata.',
      },
      commonErrors: [
        ['Asumir que una SpO2 normal descarta retención de CO2', 'La oximetría solo estima oxigenación de hemoglobina; no mide PaCO2 ni pH arterial.'],
        ['Confundir tos con necesidad automática de antibiótico', 'La mayoría de las infecciones respiratorias agudas son virales; la prescripción requiere valoración médica específica.'],
      ],
      practice: [
        ['¿Qué relación espirométrica diferencia un patrón obstructivo de uno restrictivo?', 'En el patrón obstructivo disminuye la relación VEF1/CVF, mientras en el restrictivo cae la CVF conservándose o elevándose la relación.'],
        ['¿Por qué la intoxicación por monóxido de carbono puede dar una SpO2 falsamente normal?', 'Porque el oxímetro estándar no distingue adecuadamente la carboxihemoglobina de la oxihemoglobina.'],
      ],
      unitSummary: 'Revisaste ventilación, difusión, perfusión, patrones obstructivo y restrictivo, y las limitaciones reales de la oximetría. Una señal respiratoria de alarma siempre se valora en su contexto clínico completo.',
      sources: [
        ['MINSAL · Guías Clínicas Asma y EPOC', 'https://diprece.minsal.cl/'],
        ['MedlinePlus · Oximetría de pulso', 'https://medlineplus.gov/spanish/pruebas-de-laboratorio/oximetria-de-pulso/'],
      ],
    },
    'Alteración cardiovascular': {
      sections: [
        [
          'Determinantes de la presión arterial y el gasto cardíaco',
          'La presión arterial media (PAM) depende del gasto cardíaco (frecuencia cardíaca multiplicada por volumen sistólico) y de la resistencia vascular periférica total. El sistema nervioso autónomo, el eje renina-angiotensina-aldosterona (SRAA) y los péptidos natriuréticos ajustan estos determinantes de manera continua para sostener la perfusión de órganos vitales.',
          'Una alteración crónica del tono vascular, retención de sodio y agua o remodelado miocárdico puede generar hipertensión sostenida o insuficiencia cardíaca. El daño suele ser progresivo y silencioso antes de manifestarse con síntomas evidentes.',
        ],
        [
          'Técnica correcta de medición y variabilidad',
          'La presión arterial fluctúa según postura, reposo previo, tamaño del manguito, consumo de cafeína, ansiedad y hora del día. Una sola medición elevada tomada apresuradamente no constituye diagnóstico de hipertensión arterial, así como un valor aislado normal no descarta descompensación si hay dolor torácico, síncope o disnea.',
        ],
      ],
      table: {
        caption: 'Errores frecuentes de técnica y su efecto aproximado en la presión arterial',
        rows: [
          ['Factor técnico', 'Condición inadecuada', 'Efecto típico sobre la lectura'],
          ['Tamaño de manguito', 'Manguito demasiado pequeño para la circunferencia braquial', 'Sobreestima la presión arterial'],
          ['Apoyo del brazo', 'Brazo colgando bajo el nivel del corazón', 'Sobreestima la lectura por presión hidrostática'],
          ['Reposo previo', 'Medir inmediatamente después de caminar o subir escaleras', 'Elevación transitoria no representativa del basal'],
        ],
      },
      examples: [
        [
          'Registro reproducible en una consulta comunitaria',
          [
            'Una persona llega caminando rápido y obtiene 152/94 mmHg en el primer intento.',
            'Se indica reposo sentada de 5 minutos, espalda apoyada, pies en el suelo y brazo a la altura del corazón con manguito adecuado.',
            'La segunda lectura resulta 134/82 mmHg. Ambas se documentan con hora y condiciones para evitar decisiones basadas en una cifra artefactada.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Síntomas de alarma cardiovascular frente a cifra aislada',
        context: 'Un adulto mayor refiere dolor opresivo en el pecho que se irradia al brazo izquierdo, náuseas y sudoración. La toma rápida de presión marca 130/80 mmHg.',
        analysis: 'Un valor de presión arterial dentro de rango esperado no descarta síndrome coronario agudo. Los signos clínicos de compromiso isquémico son prioritarios y requieren activación urgente inmediata.',
        decision: 'Activar el sistema de urgencias médicas sin demora, mantener a la persona en reposo y acompañar el registro de hora de inicio de síntomas y medicamentos conocidos para entregar al equipo de emergencia.',
      },
      commonErrors: [
        ['Confiar en una sola toma de presión para rotular hipertensión', 'El diagnóstico requiere múltiples mediciones estandarizadas o monitoreo ambulatorio evaluado por el médico.'],
        ['Desestimar síntomas graves porque la presión está normal', 'Dolor torácico opresivo, disnea súbita o déficit neurológico focal son emergencias clínicas independientemente de la presión medida.'],
      ],
      practice: [
        ['¿Qué dos variables determinan la presión arterial media?', 'El gasto cardíaco y la resistencia vascular periférica total.'],
        ['¿Cómo altera la medición un manguito demasiado estrecho?', 'Comprime menos eficazmente la arteria y tiende a sobreestimar la presión arterial.'],
      ],
      unitSummary: 'Integraste los determinantes hemodinámicos de la presión arterial, el papel del SRAA y la importancia de una técnica de medición estandarizada que jamás debe retrasar la respuesta ante síntomas de alarma.',
      sources: [
        ['MINSAL · Orientación Técnica Hipertensión Arterial', 'https://diprece.minsal.cl/'],
        ['WHO · Hypertension Fact Sheet', 'https://www.who.int/news-room/fact-sheets/detail/hypertension'],
      ],
    },
  },
  dispensacion: {
    'Recepción de una receta': {
      sections: [
        [
          'Verificación sistemática en seis puntos',
          'En Chile, la dispensación segura exige validar los requisitos legales y técnicos de la prescripción conforme al Decreto Supremo 466 y a las normas específicas para productos sujetos a control legal (estupefacientes y psicotrópicos). Antes de preparar cualquier producto se revisan: identificación del paciente, datos y firma del prescriptor, fecha de emisión y vigencia, denominación o principio activo, concentración/forma farmacéutica y cantidad/pauta legible.',
          'Una receta con tachaduras no salvadas, unidades faltantes o ambigüedad entre concentraciones similares constituye un factor de riesgo mayor de error de medicación. Completar por suposición («lo más habitual») vulnera la seguridad del paciente.',
        ],
        [
          'Diferencias operativas según tipo de receta',
          'Las recetas simples, retenidas (con y sin control de saldo) y cheque responden a niveles crecientes de exigencia documental y plazos de validez definidos por la normativa chilena. El personal técnico verifica presencia de campos obligatorios y deriva al químico farmacéutico cualquier inconsistencia, enmendadura o sospecha de falsificación.',
        ],
      ],
      table: {
        caption: 'Checklist comparativo de verificación en recepción de recetas',
        rows: [
          ['Elemento', 'Qué comprobar exactamente', 'Conducta ante ausencia o duda'],
          ['Identidad y vigencia', 'Nombre legible, RUT cuando aplique y fecha dentro del plazo legal', 'No despachar; verificar vigencia y derivar al QF'],
          ['Producto y potencia', 'Principio activo/marca, concentración exacta y forma farmacéutica', 'Confirmar con prescriptor; nunca asumir la dosis habitual'],
          ['Trazabilidad legal', 'Firma, timbre o validación electrónica según tipo de receta', 'Retener consulta y escalar al responsable técnico'],
        ],
      },
      examples: [
        [
          'Receta manuscrita con abreviatura peligrosa',
          [
            'Se recibe una receta que indica «losartán 50 u/día» con trazo ambiguo.',
            'No existe la unidad «u» para losartán en comprimidos; podría aludir a mg o a error de transcripción.',
            'Se detiene la dispensación, se comunica la discrepancia al químico farmacéutico para aclaración documentada con el prescriptor y se registra la incidencia.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Receta de antibiótico con fecha vencida',
        context: 'Una persona presenta una receta de amoxicilina emitida hace 45 días para iniciar un nuevo cuadro de dolor de garganta.',
        analysis: 'Además de comprobar la vigencia legal de la receta retenida en Chile (30 días), usar una prescripción antigua para un cuadro nuevo omite la evaluación clínica actual y favorece uso inapropiado de antimicrobianos.',
        decision: 'Informar con respeto que no corresponde dispensar con receta vencida y explicar la importancia de una nueva evaluación médica para confirmar si requiere antibiótico y cuál sería apropiado.',
      },
      commonErrors: [
        ['Completar datos faltantes de memoria o por frecuencia de venta', 'Si falta concentración o vía, incluso en productos comunes, la prescripción es incompleta y requiere aclaración autorizada.'],
        ['Confundir «receta simple» con ausencia de obligación de revisión', 'Toda receta merece lectura completa para detectar interacciones, duplicaciones o presentaciones erróneas.'],
      ],
      practice: [
        ['¿Qué plazo máximo general rige en Chile para la validez de una receta retenida de antibióticos?', '30 días desde la fecha de emisión según la normativa sanitaria vigente (verificar siempre actualizaciones del ISP/MINSAL).'],
        ['¿Qué debe hacer el técnico ante una enmendadura en la dosis de una receta retenida?', 'Suspender el despacho, informar al químico farmacéutico y solicitar aclaración o nueva prescripción válida.'],
      ],
      unitSummary: 'La recepción rigurosa actúa como primera barrera de seguridad clínica y legal: verifica identidad, vigencia, concentración, forma farmacéutica y trazabilidad sin jamás completar datos por suposición.',
      sources: [
        ['BCN · D.S. 466 Reglamento de Farmacias', 'https://www.bcn.cl/leychile/navegar?idNorma=13613'],
        ['ISP Chile · Receta médica y uso racional', 'https://www.ispch.cl/anamed/'],
      ],
    },
    'Información y comprensión': {
      sections: [
        [
          'Comunicación centrada en la persona y técnica teach-back',
          'Entregar una instrucción verbal rápida no garantiza que el usuario comprenda cómo almacenar, preparar o administrar el producto. La técnica de verificación activa (teach-back o «enseñar de vuelta») invita al usuario a explicar con sus propias palabras los puntos esenciales —no a responder un «¿entendió?» cerrado— para detectar malentendidos sin culpabilizar.',
          'Organizar el mensaje en bloques cortos (identidad/para qué, cómo usar y conservar, qué vigilar y cuándo consultar) reduce la carga cognitiva, especialmente en personas mayores, cuidadores bajo estrés o usuarios con barreras idiomáticas.',
        ],
        [
          'Apoyos visuales y prevención de errores de administración',
          'En formulaciones líquidas pediátricas, inhaladores o dispositivos de inyección, mostrar el elemento medidor (jeringa dosificadora en mL frente a cuchara doméstica) y señalar explícitamente la diferencia entre mg y mL previene sobredosificaciones o subdosis evitables.',
        ],
      ],
      table: {
        caption: 'Estrategias de verificación de comprensión en mostrador',
        rows: [
          ['Enfoque', 'Ejemplo de pregunta', 'Calidad de la evidencia obtenida'],
          ['Pregunta cerrada', '¿Le quedó claro cómo tomarlo?', 'Baja; suele generar respuestas afirmativas por cortesía'],
          ['Verificación activa (teach-back)', 'Para asegurarme de haberme explicado bien, ¿cómo lo preparará esta noche?', 'Alta; revela confusiones de dosis, horario o conservación'],
          ['Apoyo visual', 'Señalar en la jeringa la marca indicada por la receta', 'Alta; reduce errores de unidades y conversión'],
        ],
      },
      examples: [
        [
          'Corrección preventiva en suspensión oral',
          [
            'Un cuidador recibe una suspensión oral y dice: «Le doy una cucharadita de café cada 8 horas».',
            'Las cucharas domésticas tienen volúmenes variables (2 a 7 mL) y no garantizan exactitud.',
            'Se entrega o muestra jeringa graduada en mL, se explica la necesidad de agitar antes de medir y se pide confirmar la marca indicada en la receta.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Cuidador con múltiples medicamentos recién modificados',
        context: 'Una hija retira cuatro medicamentos para su padre recién dado de alta hospitalaria y luce apurada y confundida respecto a cuáles continúan y cuáles reemplazan a los anteriores.',
        analysis: 'Las transiciones asistenciales son momentos críticos de error por duplicación terapéutica. Despachar rápidamente sin ordenar la información aumenta el riesgo de daño.',
        decision: 'Separar los productos visualmente, rotular horarios claros según receta, usar teach-back para dos o tres puntos críticos y derivar al químico farmacéutico para una conciliación completa con el informe de alta.',
      },
      commonErrors: [
        ['Usar jerga técnica sin traducirla al lenguaje cotidiano', 'Si utilizas términos como «posprandial» o «sublingual», verifica que el usuario explique exactamente cuándo y dónde colocar el producto.'],
        ['Dar toda la información al final en un solo monólogo', 'Divide la orientación en puntos breves y confirma comprensión antes de avanzar.'],
      ],
      practice: [
        ['¿Por qué «¿entendió?» es una mala herramienta de verificación?', 'Porque suele obtener un «sí» automático por cortesía o pudor, sin demostrar si la instrucción fue comprendida correctamente.'],
        ['¿Qué ventaja tiene la jeringa dosificadora oral frente a una cuchara doméstica?', 'Entrega volumen exacto y reproducible en mL, reduciendo el riesgo de sobredosificación o infradosificación.'],
      ],
      unitSummary: 'Una dispensación informada requiere lenguaje claro, apoyos visuales cuando corresponda y verificación activa (teach-back) para comprobar la comprensión real del usuario.',
      sources: [
        ['OMS · Medication Safety in Transitions of Care', 'https://www.who.int/publications/i/item/WHO-UHC-SDS-2019.9'],
        ['MedlinePlus · Consejos para tomar medicamentos', 'https://medlineplus.gov/spanish/druginformation.html'],
      ],
    },
    'Sospecha de exposición tóxica': {
      sections: [
        [
          'Prioridad vital y canales oficiales de orientación',
          'Ante una sospecha de ingestión accidental, sobredosis o exposición ocupacional a fármacos o químicos, la prioridad absoluta es la seguridad de la escena y la activación temprana de atención especializada. En Chile, existen centros de información toxicológica de referencia (como CITUC) y redes de urgencia médica disponibles 24/7; no corresponde esperar a que aparezcan síntomas para pedir orientación.',
          'Las prácticas caseras como inducir el vómito, administrar leche o carbón activado sin indicación profesional están contraindicadas porque pueden provocar aspiración, quemaduras secundarias o retrasar la atención definitiva.',
        ],
        [
          'Recolección factual de datos sin demora',
          'Mientras se activa la ayuda, recopilar con calma los datos disponibles agiliza la evaluación toxicológica: edad y peso aproximado de la persona, producto exacto (idealmente conservar el envase original), cantidad máxima posible, vía de exposición, tiempo transcurrido y síntomas actuales. Si un dato es desconocido, se comunica explícitamente como incierto.',
        ],
      ],
      table: {
        caption: 'Conducta inicial frente a sospecha de exposición tóxica',
        rows: [
          ['Aspecto', 'Conducta correcta', 'Conducta a evitar'],
          ['Evaluación inicial', 'Comprobar seguridad y activar urgencia/CITUC de inmediato', 'Esperar aparición de síntomas antes de consultar'],
          ['Envase y dosis', 'Conservar el envase y reportar incertidumbre si falta la cantidad', 'Inventar o minimizar la cantidad ingerida'],
          ['Medidas de rescate', 'Seguir únicamente instrucciones del centro especializado', 'Inducir el vómito o administrar remedios caseros'],
        ],
      },
      examples: [
        [
          'Recolección de información ante ingesta infantil sospechada',
          [
            'Un padre llama indicando que encontró a su hijo junto a un frasco abierto de paracetamol líquido.',
            'Se indica no provocar el vómito, vigilar estado de alerta y comunicarse de inmediato con urgencias o CITUC llevando el frasco.',
            'Se registran solo hechos conocidos (producto, concentración del frasco, volumen máximo faltante posible y hora aproximada en que estuvo sin supervisión).',
          ],
        ],
      ],
      applicationCase: {
        title: 'Exposición dérmica a producto químico de limpieza en farmacia',
        context: 'Durante labores de aseo, un trabajador derrama un desinfectante concentrado sobre su antebrazo sin protección, notando ardor intenso.',
        analysis: 'La descontaminación inmediata depende de la ficha de datos de seguridad (FDS) del producto específico y del protocolo de emergencia laboral. Retrasar la evaluación puede agravar la lesión química.',
        decision: 'Retirar la ropa contaminada evitando nueva exposición, seguir la medida de lavado indicada en la FDS del establecimiento, conservar el envase para el equipo de urgencias y activar el protocolo institucional de accidente laboral.',
      },
      commonErrors: [
        ['Recomendar inducir el vómito como medida general', 'La inducción del vómito aumenta el riesgo de aspiración pulmonar y daño esofágico en cáusticos o hidrocarburos.'],
        ['Demorar la llamada hasta averiguar la cantidad exacta', 'Comunica lo que sabes y señala lo desconocido; la evaluación toxicológica profesional considera siempre el peor escenario probable.'],
      ],
      practice: [
        ['¿Qué seis datos clave ayudan al equipo toxicológico al recibir un caso?', 'Producto exacto (envase), edad/peso aproximado, cantidad máxima estimada, vía de exposición, tiempo transcurrido y estado/síntomas actuales.'],
        ['¿Por qué nunca debe sugerirse carbón activado doméstico ni leche sin indicación médica?', 'Pueden interferir con la evaluación, no sirven para todos los tóxicos y añaden riesgo de aspiración o retraso terapéutico.'],
      ],
      unitSummary: 'En toxicología inicial prevalecen tres reglas: no dañar (prohibido inducir vómito), activar ayuda especializada sin esperar síntomas y recopilar datos factuales declarando con honestidad cualquier incertidumbre.',
      sources: [
        ['MINSAL · Protocolos de Atención de Urgencia', 'https://www.minsal.cl/'],
        ['WHO · Poison Centres and Chemical Safety', 'https://www.who.int/health-topics/chemical-safety'],
      ],
    },
    'Conciliación de medicamentos': {
      sections: [
        [
          'Obtención de la mejor historia posible de medicación',
          'La conciliación de medicamentos es el proceso formal de comparar el listado completo de productos que utiliza una persona (incluidos fármacos prescritos, de venta libre, fitoterapéuticos y suplementos) con las nuevas indicaciones recibidas en una consulta, ingreso o alta. Su objetivo es detectar omisiones, duplicaciones, errores de dosis o interacciones relevantes.',
          'Diferenciar entre principio activo y marca comercial evita duplicaciones frecuentes, como consumir dos antigripales o analgésicos con distintas marcas que comparten paracetamol o un mismo AINE.',
        ],
        [
          'Clasificación de discrepancias',
          'No toda diferencia entre dos listas es un error: algunas son cambios intencionales documentados por el médico (suspensión o ajuste de dosis). El personal técnico apoya reuniendo los envases o recetas disponibles, ordenando principios activos y derivando cualquier discrepancia no explicada al químico farmacéutico o al equipo tratante.',
        ],
      ],
      table: {
        caption: 'Tipos frecuentes de discrepancias en conciliación',
        rows: [
          ['Tipo de discrepancia', 'Ejemplo típico', 'Acción recomendada'],
          ['Duplicación de principio activo', 'Dos marcas comerciales distintas que contienen ibuprofeno', 'Señalar al QF para evitar sobredosis acumulativa'],
          ['Omisión no intencional', 'No aparece un fármaco crónico en la receta de alta', 'Derivar a verificación con el prescriptor'],
          ['Error de presentación o pauta', 'Cambio de liberación prolongada a liberación inmediata sin nota', 'Detener despacho y confirmar intención clínica'],
        ],
      },
      examples: [
        [
          'Detección de duplicación entre receta y producto de venta libre',
          [
            'Una persona trae receta de un analgésico combinado (tramadol/paracetamol) y pide además un antigripal conocido.',
            'Al revisar la composición, el antigripal también contiene paracetamol.',
            'Se informa la coincidencia de principio activo y se deriva al químico farmacéutico para orientar opciones seguras sin exceder la dosis diaria máxima.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Suplemento herbal añadido a tratamiento anticoagulante',
        context: 'Un usuario en tratamiento estable con warfarina comenta que comenzó a tomar cápsulas de Ginkgo biloba recomendadas por un familiar.',
        analysis: 'Muchos suplementos fitoterapéuticos se perciben erróneamente como inocuos pese a presentar interacciones farmacodinámicas o metabólicas capaces de incrementar el riesgo hemorrágico.',
        decision: 'Registrar el producto exacto, dosis referida y fecha de inicio; explicar que incluso los productos naturales pueden interactuar con anticoagulantes y derivar prioritariamente al químico farmacéutico y médico tratante.',
      },
      commonErrors: [
        ['Preguntar solo por «medicamentos recetados»', 'El usuario suele omitir vitaminas, infusiones, analgésicos de venta libre y gotas oftálmicas si no se pregunta por ellos específicamente.'],
        ['Corregir por cuenta propia una omisión aparente', 'Una ausencia en la lista de alta puede ser una suspensión deliberada; siempre se verifica con el prescriptor.'],
      ],
      practice: [
        ['¿Qué diferencia una discrepancia intencional de una no intencional?', 'La intencional responde a una decisión clínica documentada; la no intencional carece de respaldo y requiere aclaración antes de continuar.'],
        ['¿Por qué es indispensable revisar principios activos y no solo marcas?', 'Porque distintas marcas pueden contener el mismo principio activo y causar duplicación accidental.'],
      ],
      unitSummary: 'La conciliación sistemática integra fármacos prescritos, de venta libre y suplementos para detectar duplicaciones, omisiones o interacciones antes de que alcancen al paciente.',
      sources: [
        ['OMS · High 5s Medication Reconciliation', 'https://www.who.int/teams/integrated-health-services/patient-safety'],
        ['ISP Chile · Farmacovigilancia', 'https://www.ispch.cl/anamed/farmacovigilancia/'],
      ],
    },
    'Orientación al usuario': {
      sections: [
        [
          'Límites éticos y legales de la orientación técnica',
          'En la atención comunitaria e institucional, el técnico en farmacia entrega orientación práctica sobre conservación, preparación, lectura de etiquetas, adherencia y derivación oportuna, siempre dentro de su marco competencial y bajo supervisión del químico farmacéutico. Diagnosticar, prescribir, cambiar una receta o suspender tratamientos crónicos excede dicho rol.',
          'Una orientación de calidad valida la preocupación de la persona, evita promesas infundadas de eficacia y reconoce con transparencia cuándo un síntoma requiere valoración médica o intervención farmacéutica.',
        ],
        [
          'Banderas rojas y criterios de derivación oportuna',
          'Identificar señales de alarma —fiebre persistente alta, dificultad respiratoria, dolor torácico, erupción generalizada con edema facial, sangrado anormal, confusión o síntomas en lactantes pequeños— permite orientar a consulta médica inmediata en lugar de prolongar medidas sintomáticas.',
        ],
      ],
      table: {
        caption: 'Delimitación entre orientación técnica y decisión clínica',
        rows: [
          ['Situación', 'Dentro del rol técnico educativo', 'Requiere derivación inmediata'],
          ['Conservación del producto', 'Explicar temperatura indicada en el envase y protección de luz', 'Si hubo corte de frío prolongado y se duda de su aptitud'],
          ['Duda sobre efecto adverso', 'Escuchar hechos y canalizar al QF para farmacovigilancia', 'Síntomas graves (edema facial, disnea, reacción cutánea extensa)'],
          ['Modificación de dosis', 'Aclarar que solo el prescriptor ajusta pautas', 'Cualquier solicitud de reducir, duplicar o suspender un fármaco'],
        ],
      },
      examples: [
        [
          'Respuesta profesional ante solicitud de cambio de antibiótico',
          [
            'Un usuario pide cambiar la azitromicina recetada por otro antibiótico más barato sin receta nueva.',
            'Los antibióticos tienen espectros, indicaciones y dosificaciones distintas; sustituir por criterio propio vulnera normativa y seguridad.',
            'Se explica con empatía la razón técnica y se deriva al químico farmacéutico o al médico prescriptor para evaluar alternativas válidas.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Sospecha de reacción alérgica tras primera dosis',
        context: 'Una persona vuelve a la farmacia dos horas después de iniciar un medicamento nuevo presentando ronchas extensas y ligera sensación de hinchazón en el labio.',
        analysis: 'La urticaria aguda acompañada de angioedema labial puede evolucionar rápidamente a compromiso de vía aérea (anafilaxia).',
        decision: 'Derivar de inmediato a servicio de urgencias o activar asistencia médica, no sugerir esperar ni automedicarse con antihistamínico en reemplazo de evaluación urgente, y registrar el producto sospechoso para posterior notificación.',
      },
      commonErrors: [
        ['Minimizar síntomas de alarma por presión de tiempo en mostrador', 'Ante edema facial, disnea o dolor opresivo, detén el trámite rutinario y prioriza derivación urgente.'],
        ['Dar consejos terapéuticos basados en experiencias personales', 'La recomendación debe sustentarse en el folleto autorizado y en protocolos profesionales, no en anécdotas.'],
      ],
      practice: [
        ['¿Qué tres acciones resumen el rol técnico ante una sospecha de reacción adversa grave?', 'Priorizar derivación urgente, registrar los datos del producto sospechoso y canalizar la información al químico farmacéutico para evaluación y eventual notificación.'],
        ['¿Puede el técnico reemplazar una molécula prescrita por otra del mismo grupo terapéutico?', 'No. Cualquier sustitución terapéutica requiere autorización expresa del prescriptor conforme a la ley.'],
      ],
      unitSummary: 'Orientar bien combina claridad, empatía, verificación de conservación/uso y respeto estricto a las fronteras del rol técnico, derivando oportunamente ante dudas clínicas o banderas rojas.',
      sources: [
        ['BCN · D.S. 466 Reglamento de Farmacias', 'https://www.bcn.cl/leychile/navegar?idNorma=13613'],
        ['ISP Chile · Centro Nacional de Farmacovigilancia', 'https://www.ispch.cl/anamed/farmacovigilancia/'],
      ],
    },
  },
  formulario: {
    'Consulta por producto': {
      sections: [
        [
          'Estructura del registro sanitario en Chile',
          'En Chile, el Instituto de Salud Pública (ISP) mantiene el Sistema de Consulta de Productos Registrados, donde cada especialidad farmacéutica tiene un código único (por ejemplo, prefijo F- para farmacéuticos). Consultar por producto exacto —principio activo, concentración, forma farmacéutica y titular— evita confundir presentaciones que comparten nombre de fantasía pero difieren en potencia o liberación.',
          'Además del registro, el Formulario Nacional de Medicamentos establece la nómina de productos esenciales y su disponibilidad reglamentaria en los distintos tipos de establecimientos farmacéuticos.',
        ],
        [
          'Por qué las fuentes internacionales no sustituyen al registro local',
          'Dos medicamentos con igual marca en países diferentes pueden contener distintos principios activos o concentraciones (marcas homónimas transnacionales). Por eso, la verificación oficial para la práctica en Chile siempre parte del registro autorizado por el ISP.',
        ],
      ],
      table: {
        caption: 'Diferencia entre identificadores al consultar un producto',
        rows: [
          ['Campo de búsqueda', 'Ventaja', 'Riesgo si se usa solo'],
          ['Número de registro ISP', 'Identifica exactamente titular, forma y concentración', 'Error de digitación si no se cruza con nombre'],
          ['DCI / Principio activo', 'Permite agrupar equivalentes moleculares', 'No diferencia sal, concentración ni liberación'],
          ['Nombre comercial', 'Facilita reconocer el envase físico', 'Puede existir homonimia o líneas distintas (p. ej. Forte, Retard)'],
        ],
      },
      examples: [
        [
          'Verificación de presentación de liberación prolongada',
          [
            'Se consultan dos envases con igual nombre comercial: uno indica «500 mg comprimidos» y otro «500 mg comprimidos de liberación prolongada».',
            'Al verificar ambos números de registro en el portal del ISP se constatan perfiles de liberación y pautas distintas.',
            'Se concluye que no son intercambiables sin evaluación profesional y se documenta el registro exacto.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Consulta de turista por medicamento extranjero',
        context: 'Un visitante muestra un envase comprado en otro país y pregunta cuál es su equivalente exacto en Chile.',
        analysis: 'Los nombres comerciales cambian entre jurisdicciones y un sufijo puede alterar la sal o potencia. Confiar solo en la marca expone a errores graves.',
        decision: 'Leer el principio activo (DCI), la sal, la concentración y la forma farmacéutica del envase original; verificar disponibilidad en el registro ISP y derivar al químico farmacéutico o médico local para la evaluación correspondiente.',
      },
      commonErrors: [
        ['Buscar únicamente por marca sin revisar concentración ni forma farmacéutica', 'Dos líneas de una misma marca pueden variar en dosis o vía; cruza siempre los cuatro datos básicos.'],
        ['Citar folletos extranjeros como si rigieran en Chile', 'Comprueba siempre la autorización vigente en el registro oficial del ISP.'],
      ],
      practice: [
        ['¿Qué riesgo existe al asumir equivalencia solo por el nombre comercial entre países?', 'Las marcas homónimas pueden corresponder a principios activos o concentraciones diferentes según cada país.'],
        ['¿Qué datos mínimos debe cotejarse en el buscador oficial del ISP?', 'Principio activo, concentración, forma farmacéutica, condición de venta y estado vigente del registro.'],
      ],
      unitSummary: 'Una búsqueda confiable identifica cada especialidad por su registro ISP, DCI, concentración y forma farmacéutica, priorizando siempre la información oficial vigente en Chile.',
      sources: [
        ['ISP Chile · Consulta de Productos Registrados', 'https://registrosanitario.ispch.gob.cl/'],
        ['BCN · Formulario Nacional de Medicamentos', 'https://www.bcn.cl/leychile/'],
      ],
    },
    'Lectura crítica de fichas': {
      sections: [
        [
          'Folleto para el paciente frente a folleto para el profesional',
          'Los documentos regulatorios suelen publicarse en dos versiones complementarias. El folleto de información al paciente emplea lenguaje accesible para reforzar uso seguro, almacenamiento y señales de alerta. El folleto para el profesional (monografía técnica o ficha técnica) profundiza en farmacocinética, indicaciones aprobadas, ajustes por insuficiencia orgánica, contraindicaciones, interacciones y evidencia clínica.',
          'Al revisar una ficha, conviene distinguir entre advertencias de precaución (requieren vigilancia) y contraindicaciones absolutas (prohíben su uso en esa condición), así como comprobar la fecha de última actualización.',
        ],
        [
          'Excipientes de declaración obligatoria',
          'Las fichas detallan excipientes como lactosa, gluten, alcohol etílico, sulfitos o propilenglicol. Aunque inactivos farmacológicamente en sentido estricto, pueden desencadenar intolerancias, reacciones alérgicas o toxicidad en poblaciones vulnerables como neonatos o personas con alergias documentadas.',
        ],
      ],
      table: {
        caption: 'Secciones clave en la lectura de una ficha técnica oficial',
        rows: [
          ['Sección', 'Pregunta que responde', 'Uso práctico en farmacia'],
          ['Composición cuali-cuantitativa', '¿Qué principio activo, sal y excipientes contiene?', 'Prevenir duplicaciones y reacciones a excipientes'],
          ['Posología y modo de administración', '¿Cómo se prepara y administra la presentación exacta?', 'Confirmar si puede triturarse, diluirse o requiere alimentos'],
          ['Estabilidad y almacenamiento', '¿Qué rango térmico y vida útil tras apertura aplica?', 'Validar conservación correcta antes y después de dispensar'],
        ],
      },
      examples: [
        [
          'Identificación de vida útil tras reconstitución',
          [
            'Un polvo para suspensión oral muestra fecha de vencimiento del envase cerrado en 2028.',
            'La sección de conservación de la ficha técnica aclara que, una vez reconstituido, dura solo 7 días refrigerado entre 2 °C y 8 °C.',
            'Se informa esa diferencia clave al usuario para evitar utilizar una suspensión degradada o contaminada.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Usuario con intolerancia grave pregunta por excipientes',
        context: 'Una persona con alergia documentada a un colorante azoico solicita confirmar si un comprimido recién prescrito lo contiene.',
        analysis: 'La presencia de excipientes puede variar entre distintos fabricantes del mismo principio activo; no se puede generalizar.',
        decision: 'Consultar el folleto oficial exacto del lote/registro ISP correspondiente y verificar la composición cualitativa completa junto al químico farmacéutico antes de dispensar.',
      },
      commonErrors: [
        ['Confundir fecha de vencimiento del envase cerrado con plazo tras apertura', 'Colirios, jarabes y suspensiones reconstituidas suelen acortar drásticamente su estabilidad una vez abiertos.'],
        ['Leer solo el resumen del prospecto omitiendo secciones de poblaciones especiales', 'Embarazo, lactancia, pediatría y falla renal pueden contener restricciones determinantes.'],
      ],
      practice: [
        ['¿Por qué los excipientes deben verificarse en el registro específico de cada laboratorio?', 'Porque dos productos con igual principio activo pueden emplear distintos excipientes capaces de causar intolerancia o alergia.'],
        ['¿Qué diferencia a una contraindicación de una precaución?', 'La contraindicación prohíbe el uso en una condición definida; la precaución exige vigilancia o valoración adicional riesgo-beneficio.'],
      ],
      unitSummary: 'Leer críticamente una ficha técnica implica revisar vigencia, distinguir advertencias de contraindicaciones, chequear excipientes y diferenciar la estabilidad del envase cerrado frente al producto abierto o reconstituido.',
      sources: [
        ['ISP Chile · Folletos de Información al Paciente y Profesional', 'https://registrosanitario.ispch.gob.cl/'],
        ['MedlinePlus · Información sobre medicamentos', 'https://medlineplus.gov/spanish/druginformation.html'],
      ],
    },
    'Equivalencia y sustitución': {
      sections: [
        [
          'Equivalencia farmacéutica frente a bioequivalencia',
          'Dos productos son equivalentes farmacéuticos si contienen la misma cantidad del mismo principio activo en la misma forma farmacéutica y cumplen estándares de calidad compendiales. Sin embargo, para demostrar comportamiento similar en el organismo (velocidad y magnitud de absorción), la autoridad exige estudios de bioequivalencia (intercambiabilidad o equivalencia terapéutica).',
          'En Chile, la Ley de Fármacos (Ley 20.724) y sus modificaciones regulan la obligación de prescripción por DCI y el marco bajo el cual un producto puede ser intercambiado cuando cuenta con certificación de bioequivalencia vigente otorgada por el ISP (sello amarillo con franja roja).',
        ],
        [
          'Fármacos de estrecho margen terapéutico',
          'En medicamentos donde pequeñas variaciones de concentración plasmática pueden originar toxicidad o pérdida de control (como levotiroxina, warfarina, digoxina o ciertos antiepilépticos), cualquier cambio de marca o fabricante debe ser supervisado con extremo cuidado por el equipo clínico, aun en presencia de bioequivalencia, para asegurar seguimiento estable.',
        ],
      ],
      table: {
        caption: 'Niveles de equivalencia farmacológica y regulatoria',
        rows: [
          ['Concepto', 'Qué exige', '¿Autoriza sustitución automática por sí solo?'],
          ['Equivalente farmacéutico', 'Mismo principio activo, dosis y forma farmacéutica', 'No necesariamente; puede variar la liberación in vivo'],
          ['Bioequivalente certificado (ISP)', 'Equivalencia farmacéutica + estudio de biodisponibilidad/bioequivalencia aprobado', 'Sí, sujeto a las reglas de la Ley de Fármacos y voluntad/indicación médica'],
          ['Análogo terapéutico', 'Distinta molécula del mismo grupo farmacológico', 'No; exige nueva prescripción médica'],
        ],
      },
      examples: [
        [
          'Comprobación de bioequivalencia en el registro',
          [
            'Un usuario pregunta si una presentación genérica más económica es bioequivalente a su marca habitual.',
            'Se verifica el estado vigente de certificación de bioequivalencia en el listado oficial del ISP para esa concentración y forma farmacéutica específica.',
            'Si está certificado, se explica el marco normativo; si no, se deriva al químico farmacéutico y no se sugiere sustitución automática.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Cambio recurrente de fabricante en usuario con antiepiléptico',
        context: 'Una persona tratada por epilepsia comenta que en los últimos tres meses ha recibido tres marcas diferentes del mismo antiepiléptico según disponibilidad.',
        analysis: 'Aunque puedan ser bioequivalentes, en medicamentos de estrecho margen terapéutico las variaciones repetidas de fabricante pueden preocupar al paciente o dificultar la trazabilidad ante una eventual descompensación o reacción adversa.',
        decision: 'Derivar al químico farmacéutico para evaluar estabilidad del suministro de la misma especialidad y orientar a comentar cualquier cambio con su neurólogo tratante.',
      },
      commonErrors: [
        ['Usar «genérico» y «bioequivalente» como sinónimos', 'Un genérico sin estudio de bioequivalencia aprobado no cuenta con la misma certificación de intercambiabilidad.'],
        ['Suponer que el sello de bioequivalencia de una dosis cubre todas las demás', 'La bioequivalencia se otorga por registro, concentración y forma farmacéutica específicas.'],
      ],
      practice: [
        ['¿Qué parámetro adicional demuestra la bioequivalencia respecto a la equivalencia farmacéutica?', 'Comportamiento comparable de biodisponibilidad (velocidad y grado de absorción) evaluado según criterios regulatorios oficiales.'],
        ['¿Por qué los fármacos de estrecho margen terapéutico requieren cautela al cambiar de marca?', 'Porque variaciones menores en la exposición plasmática pueden desencadenar toxicidad o pérdida de eficacia clínica.'],
      ],
      unitSummary: 'Comprendiste la diferencia entre equivalencia farmacéutica, bioequivalencia y analogía terapéutica, así como la verificación obligatoria del sello oficial ISP por presentación exacta.',
      sources: [
        ['ISP Chile · Listado de Medicamentos Bioequivalentes', 'https://www.ispch.cl/anamed/medicamentos/bioequivalentes/'],
        ['BCN · Ley 20.724 (Ley de Fármacos)', 'https://www.bcn.cl/leychile/navegar?idNorma=1058373'],
      ],
    },
    'Lectura de monografías': {
      sections: [
        [
          'Estructura de una monografía farmacológica y farmacopeica',
          'Existen dos grandes familias de monografías: las farmacopeicas (centradas en identidad, pureza, ensayos de calidad y valoración del principio activo o forma farmacéutica) y las farmacológicas/clínicas (centradas en mecanismo de acción, farmacocinética, espectro, indicaciones, dosificación y perfil de seguridad).',
          'Identificar cuál tipo de monografía se está leyendo evita errores: una monografía farmacopeica de pureza química no sirve para definir posología clínica, y una monografía resumida puede omitir alertas recientes de farmacovigilancia.',
        ],
        [
          'Evaluación de la vigencia y nivel de evidencia',
          'En farmacoterapia, las monografías deben contrastarse con guías clínicas vigentes, alertas de agencias reguladoras (ISP, FDA, EMA) y revisiones actualizadas. Comprobar si una recomendación corresponde a indicación aprobada o a uso fuera de indicación (off-label) resulta fundamental para la transparencia técnica.',
        ],
      ],
      table: {
        caption: 'Tipos de monografías utilizadas en formación farmacéutica',
        rows: [
          ['Tipo', 'Enfoque central', 'Ejemplo de fuente'],
          ['Monografía clínica / regulatoria', 'Seguridad, farmacocinética, interacciones y uso aprobado', 'Folletos profesionales ISP / MedlinePlus / DailyMed'],
          ['Monografía farmacopeica', 'Especificaciones de identidad, pureza y ensayos físicos/químicos', 'Farmacopea Chilena / USP / Ph. Eur.'],
          ['Revisión académica sintetizada', 'Contexto fisiopatológico y evidencia comparativa', 'NCBI Bookshelf (StatPearls) / OMS'],
        ],
      },
      examples: [
        [
          'Cotejo de parámetro farmacocinético en una monografía',
          [
            'Un estudiante lee en un blog antiguo que un fármaco tiene una sola vida media de 10 horas.',
            'Al contrastar con la monografía clínica actualizada, observa que en insuficiencia renal avanzada la vida media se prolonga a más de 24 horas.',
            'Documentar el contexto poblacional evita extrapolar un valor promedio de adultos sanos a pacientes con deterioro orgánico.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Contradicción entre blog comercial y monografía oficial',
        context: 'Un usuario trae una impresión de internet que asegura que cierto suplemento reemplaza completamente a un medicamento antihipertensivo.',
        analysis: 'Las publicaciones promocionales suelen carecer de revisión por pares, omiten limitaciones metodológicas y no están sujetas a la misma regulación que una monografía oficial.',
        decision: 'Explicar con respeto las diferencias entre evidencia publicitaria y fuentes sanitarias oficiales, advertir el riesgo de suspender antihipertensivos sin supervisión y derivar al médico o químico farmacéutico.',
      },
      commonErrors: [
        ['Tomar datos de una ficha de 10 años atrás sin revisar alertas nuevas', 'Las agencias regulatorias actualizan advertencias de seguridad periódicamente; verifica siempre la fecha.'],
        ['Mezclar parámetros de adultos sanos con poblaciones especiales', 'Comprueba si el dato farmacocinético aplica a pediatría, gestación o falla hepática/renal.'],
      ],
      practice: [
        ['¿Qué diferencia una monografía farmacopeica de una monografía clínica?', 'La farmacopeica define estándares de calidad, identidad y pureza; la clínica resume propiedades farmacológicas, seguridad e indicaciones.'],
        ['¿Por qué es clave revisar la fecha de actualización de una monografía?', 'Porque nuevas señales de farmacovigilancia o cambios de registro pueden modificar contraindicaciones y precauciones.'],
      ],
      unitSummary: 'Una lectura rigurosa de monografías identifica tipo de documento, fuente regulatoria, fecha de vigencia y población de referencia antes de aplicar cualquier dato.',
      sources: [
        ['NCBI Bookshelf · StatPearls', 'https://www.ncbi.nlm.nih.gov/books/NBK430685/'],
        ['OMS · International Pharmacopoeia', 'https://www.who.int/teams/health-product-policy-and-standards/standards-and-specifications/norms-and-standards/pharmacopoeia'],
      ],
    },
    'Clasificación ATC': {
      sections: [
        [
          'Anatomía de los cinco niveles del sistema ATC',
          'La clasificación Anatómica, Terapéutica y Química (ATC), administrada por el Centro Colaborador de la OMS (WHOCC), agrupa principios activos en cinco niveles jerárquicos: órgano o sistema (nivel 1, una letra), subgrupo terapéutico (nivel 2, dos dígitos), subgrupo farmacológico (nivel 3, una letra), subgrupo químico (nivel 4, una letra) y sustancia química específica (nivel 5, dos dígitos).',
          'Un mismo principio activo puede tener más de un código ATC si se comercializa en distintas indicaciones principales o vías de administración (por ejemplo, ácido acetilsalicílico como antitrombótico B01AC06 y como analgésico N02BA01).',
        ],
        [
          'Utilidad epidemiológica y la dosis diaria definida (DDD)',
          'El sistema ATC suele acompañarse de la Dosis Diaria Definida (DDD), una unidad técnica estadística empleada para comparar consumo de medicamentos entre hospitales, regiones o años. La DDD NO constituye una dosis recomendada ni terapéutica para un paciente individual.',
        ],
      ],
      table: {
        caption: 'Ejemplo de desglose de un código ATC (C09AA02 · Enalapril)',
        rows: [
          ['Nivel ATC', 'Código', 'Significado'],
          ['Nivel 1 · Anatómico', 'C', 'Sistema cardiovascular'],
          ['Nivel 2–3 · Terapéutico / Farmacológico', 'C09A', 'Agentes activos sobre el sistema renina-angiotensina · IECA simples'],
          ['Nivel 4–5 · Químico / Sustancia', 'C09AA02', 'IECA simples (derivado peptídico) · Enalapril'],
        ],
      },
      examples: [
        [
          'Comparación rápida de riesgo de duplicación mediante ATC',
          [
            'Un perfil farmacológico registra dos especialidades de distinta marca con códigos C09AA02 y C09AA05.',
            'Ambos comparten el nivel 4 (C09AA): inhibidores de la ECA simples.',
            'Aunque son sustancias distintas (enalapril y ramipril), compartir el subgrupo alerta sobre una probable duplicación de clase que debe revisar el químico farmacéutico.',
          ],
        ],
      ],
      applicationCase: {
        title: 'Uso incorrecto de DDD como pauta posológica',
        context: 'Un informe administrativo muestra la DDD de un fármaco y un practicante piensa en usarla para completar una dosis faltante en una receta.',
        analysis: 'La DDD es una métrica estadística agregada definida para adultos de referencia en estudios de utilización de medicamentos; varía frente a la dosis clínica real y nunca sustituye la prescripción.',
        decision: 'Explicar la diferencia entre indicador estadístico ATC/DDD y dosis clínica individual, y detener el despacho hasta obtener aclaración escrita del prescriptor.',
      },
      commonErrors: [
        ['Creer que cada fármaco tiene un único código ATC en todos los contextos', 'Un mismo principio activo puede tener códigos distintos según vía o uso terapéutico principal (p. ej., corticoides dermatológicos vs sistémicos).'],
        ['Confundir la DDD con una dosis máxima o recomendada', 'La DDD sirve únicamente para estudios comparativos de consumo poblacional.'],
      ],
      practice: [
        ['¿Qué revela compartir los primeros cinco caracteres (nivel 4) de dos códigos ATC?', 'Que ambos fármacos pertenecen al mismo subgrupo químico/farmacológico, alertando sobre posible duplicidad terapéutica.'],
        ['¿Para qué sirve la DDD y qué NO debe hacerse con ella?', 'Sirve para comparar consumo de medicamentos entre períodos o servicios; nunca debe usarse para calcular o prescribir dosis a un paciente individual.'],
      ],
      unitSummary: 'El sistema ATC organiza los fármacos en cinco niveles útiles para farmacoepidemiología y detección de duplicidades, mientras la DDD es solo una unidad estadística que jamás reemplaza la indicación médica.',
      sources: [
        ['WHO · Anatomical Therapeutic Chemical (ATC) Index', 'https://www.who.int/tools/atc-ddd-toolkit/atc-classification'],
        ['WHOCC · ATC/DDD Methodology', 'https://atcddd.fhi.no/atc_ddd_index/'],
      ],
    },
  },
};
