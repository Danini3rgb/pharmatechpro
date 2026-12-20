import type { LessonEnrichment } from './types';

export const SEM3_PHARMACOLOGY_ENRICHMENT: Record<string, Record<string, LessonEnrichment>> = {
  'farmacologia-profunda': {
    'Sistema nervioso autónomo': {
      sections: [
        [
          'Equilibrio simpático y parasimpático en receptores periféricos',
          'El sistema nervioso autónomo (SNA) coordina funciones involuntarias mediante dos divisiones antagónicas pero complementarias: simpática (noradrenalina/adrenalina sobre receptores adrenérgicos alfa y beta) y parasimpática (acetilcolina sobre receptores muscarínicos M1–M5 y nicotínicos en ganglios).',
          'Comprender qué receptor predomina en cada órgano explica tanto el efecto terapéutico como la mayoría de los efectos adversos: por ejemplo, un betabloqueador no selectivo (beta-1 y beta-2) reduce la frecuencia cardíaca pero puede inducir broncoespasmo en personas con asma; un anticolinérgico muscarínico reduce espasmos pero puede causar boca seca, visión borrosa, retención urinaria y estreñimiento.',
        ],
      ],
      table: {
        caption: 'Principales receptores autonómicos y efectos fisiológicos orientadores',
        rows: [
          ['Receptor', 'Respuesta predominante', 'Ejemplo de clase farmacológica'],
          ['Beta-1 (corazón)', 'Aumento de frecuencia y contractilidad cardíaca', 'Betabloqueadores cardioselectivos (ej. bisoprolol)'],
          ['Beta-2 (bronquios)', 'Broncodilatación y relajación muscular lisa', 'Agonistas beta-2 (ej. salbutamol)'],
          ['Muscarínico M3 (vejiga/glándulas)', 'Contracción vesical y secreciones exocrinas', 'Antimuscarínicos (ej. oxibutinina, ipratropio)'],
        ],
      },
      examples: [
        ['Explicación de efecto adverso por carga anticolinérgica', ['Un adulto mayor recibe un antihistamínico de primera generación junto a un antiespasmódico.', 'Ambos bloquean receptores muscarínicos periféricos y centrales.', 'Los efectos se suman aumentando riesgo de confusión, caídas, sequedad bucal y retención urinaria.']],
      ],
      applicationCase: {
        title: 'Uso de betabloqueador no selectivo en usuario con asma',
        context: 'Una persona asmática presenta prescripción nueva de un betabloqueador no selectivo (incluso en gotas oftálmicas).',
        analysis: 'La absorción sistémica parcial de betabloqueadores no selectivos puede bloquear receptores beta-2 bronquiales y precipitar broncoespasmo.',
        decision: 'Alertar al químico farmacéutico para confirmar antecedentes y verificar si el prescriptor consideró dicha condición respiratoria.',
      },
      commonErrors: [
        ['Subestimar la absorción sistémica de gotas oftálmicas autonómicas', 'El drenaje nasolagrimal permite paso a circulación sistémica evitando el primer paso hepático.'],
        ['Tratar todos los betabloqueadores como idénticos', 'La cardioselectividad beta-1 es relativa y varía según dosis y molécula.'],
      ],
      practice: [
        ['¿Qué efectos adversos típicos produce el bloqueo muscarínico sistémico?', 'Sequedad bucal, estreñimiento, visión borrosa, taquicardia, retención urinaria y en adultos mayores posible confusión.'],
        ['¿Por qué un agonista beta-2 se prefiere por vía inhalatoria en el asma?', 'Porque maximiza acción bronquial local reduciendo estimulación beta sistémica (temblor, palpitaciones).'],
      ],
      unitSummary: 'Mapear los receptores alfa, beta y muscarínicos permite anticipar tanto la acción terapéutica como los efectos adversos e interacciones aditivas del SNA.',
      sources: [['NCBI Bookshelf · Autonomic Nervous System Pharmacology', 'https://www.ncbi.nlm.nih.gov/books/NBK539845/']],
    },
    'Sistema cardiovascular': {
      sections: [
        [
          'Familias antihipertensivas y dianas complementarias',
          'El control farmacológico de la hipertensión y la insuficiencia cardíaca actúa sobre distintos determinantes hemodinámicos: volumen circulante (diuréticos tiazídicos y de asa), resistencia arteriolar (calcioantagonistas dihidropiridínicos), eje renina-angiotensina-aldosterona (IECA y ARA-II) y gasto cardíaco/activación adrenérgica (betabloqueadores).',
          'Cada familia conlleva vigilancia específica: los IECA pueden inducir tos seca por acumulación de bradicinina e hiperkalemia; los diuréticos tiazídicos y de asa modifican electrolitos (sodio, potasio); los calcioantagonistas dihidropiridínicos (amlodipino) pueden ocasionar edema maleolar dosis-dependiente.',
        ],
      ],
      table: {
        caption: 'Vigilancia básica de clases cardiovasculares frecuentes',
        rows: [
          ['Clase', 'Mecanismo central', 'Señal de seguridad destacada'],
          ['IECA / ARA-II', 'Modulación del eje renina-angiotensina', 'Hiperkalemia, función renal y (rara vez) angioedema'],
          ['Diuréticos de asa / tiazidas', 'Mayor excreción renal de sodio y agua', 'Hipokalemia, hiponatremia e hipotensión ortostática'],
          ['Bloqueadores de canales de Ca2+', 'Vasodilatación periférica arterial', 'Edema periférico, cefalea o rubor facial'],
        ],
      },
      examples: [
        ['Diferencia entre edema por amlodipino e insuficiencia cardíaca', ['Un paciente refiere hinchazón simétrica leve en tobillos tras subir la dosis de amlodipino.', 'El mecanismo suele ser vasodilatación arteriolar precapilar, no necesariamente sobrecarga líquida.', 'No debe agregarse diurético por cuenta propia ni suspender el fármaco; corresponde evaluación médica.']],
      ],
      applicationCase: {
        title: 'Combinación no recomendada de IECA con ARA-II',
        context: 'Se detectan simultáneamente enalapril y losartán en la receta de un paciente hipertenso.',
        analysis: 'El bloqueo dual del eje renina-angiotensina aumenta el riesgo de hiperkalemia, hipotensión y lesión renal aguda sin beneficio adicional demostrado en la mayoría de los escenarios.',
        decision: 'Retener la validación y derivar de inmediato al químico farmacéutico para consultar al prescriptor.',
      },
      commonErrors: [
        ['Asociar «edema» siempre con falta de diurético', 'En calcioantagonistas responde a redistribución capilar, no a retención renal de sodio.'],
        ['Ignorar que IECA y ARA-II elevan potasio sérico', 'La combinación con suplementos de potasio o diuréticos ahorradores aumenta el riesgo de hiperkalemia.'],
      ],
      practice: [
        ['¿Por qué los IECA pueden causar tos seca persistente?', 'Porque inhiben la degradación de bradicinina en las vías respiratorias.'],
        ['¿Qué riesgo aumenta al combinar simultáneamente un IECA y un ARA-II?', 'Hiperkalemia, hipotensión y deterioro de la función renal.'],
      ],
      unitSummary: 'Cada clase cardiovascular actúa en un eje hemodinámico distinto y exige vigilancia específica de electrolitos, presión arterial y función renal.',
      sources: [['NCBI Bookshelf · Antihypertensive Medications', 'https://www.ncbi.nlm.nih.gov/books/NBK554579/']],
    },
    'Inflamación y analgésicos': {
      sections: [
        [
          'Vía de la ciclooxigenasa (COX-1 y COX-2)',
          'Los AINE inhiben la enzima ciclooxigenasa (COX), reduciendo la síntesis de prostaglandinas responsables de dolor, fiebre e inflamación. Sin embargo, las prostaglandinas fisiológicas (principalmente dependientes de COX-1) también protegen la mucosa gástrica y mantienen el flujo sanguíneo renal aferente.',
          'Por ello, el perfil de riesgo de los AINE incluye irritación/sangrado gastrointestinal, elevación de presión arterial, retención hidrosalina, mayor riesgo renal y riesgo cardiovascular (variable según agente y dosis). El paracetamol actúa fundamentalmente a nivel central con escaso efecto antiinflamatorio periférico, pero su sobredosis puede causar hepatotoxicidad grave.',
        ],
      ],
      table: {
        caption: 'Comparación práctica entre paracetamol y AINE',
        rows: [
          ['Aspecto', 'Paracetamol', 'AINE (ej. ibuprofeno, naproxeno)'],
          ['Acción principal', 'Analgésico y antipirético central', 'Analgésico, antipirético y antiinflamatorio'],
          ['Riesgo principal de sobredosis/uso crónico', 'Hepatotoxicidad por metabolito NAPQI', 'Lesión gástrica, renal y riesgo cardiovascular'],
          ['Precaución clave', 'Revisar dosis total diaria en antigripales combinados', 'Cautela en gastritis, anticoagulantes, IECA y ERC'],
        ],
      },
      examples: [
        ['Suma oculta de paracetamol', ['Una persona toma 500 mg cada 6 h (2 g/día) y añade un antigripal con 500 mg en cada sobre (4 sobres/día = 2 g).', 'La suma diaria alcanza 4 g/día.', 'Reconciliar productos combinados evita exceder los límites seguros individuales (especialmente en bajo peso o daño hepático).']],
      ],
      applicationCase: {
        title: 'Solicitud de AINE en usuario anticoagulado',
        context: 'Una persona en tratamiento con warfarina solicita ibuprofeno de venta libre por dolor de rodilla.',
        analysis: 'Los AINE alteran la agregación plaquetaria y dañan la mucosa gastrointestinal, incrementando significativamente el riesgo de hemorragia grave.',
        decision: 'Explicar el riesgo y no recomendar el AINE; derivar al químico farmacéutico o médico tratante para alternativa segura.',
      },
      commonErrors: [
        ['Asumir que «de venta libre» equivale a «sin riesgo»', 'Los AINE son una causa frecuente de hospitalización por sangrado y daño renal evitables.'],
        ['No sumar los mg de paracetamol presentes en productos combinados', 'Facilita sobredosificación hepatotóxica involuntaria.'],
      ],
      practice: [
        ['¿Por qué los AINE pueden precipitar daño gástrico y renal?', 'Porque inhiben prostaglandinas protectoras de la mucosa gástrica y vasodilatadoras de la arteriola aferente renal.'],
        ['¿Cuál es el principal órgano en riesgo en una sobredosis aguda de paracetamol?', 'El hígado (hepatotoxicidad).'],
      ],
      unitSummary: 'Diferenciar mecanismo central del paracetamol e inhibición COX de los AINE permite anticipar riesgos hepáticos, gástricos, renales y hemorrágicos.',
      sources: [['NCBI Bookshelf · NSAIDs', 'https://www.ncbi.nlm.nih.gov/books/NBK547742/']],
    },
    'Antimicrobianos y resistencia': {
      sections: [
        [
          'Presión selectiva y mecanismos de resistencia',
          'La resistencia antimicrobiana (RAM) ocurre cuando bacterias, virus, hongos o parásitos adquieren cambios que les permiten sobrevivir frente a fármacos previamente eficaces. El uso innecesario (por ejemplo, antibióticos para infecciones virales) o inadecuado acelera la selección de cepas resistentes.',
          'Entre los principales mecanismos bacterianos destacan: producción de enzimas inactivadoras (como beta-lactamasas), alteración del sitio diana, bombas de eflujo activo y disminución de permeabilidad de la membrana externa.',
        ],
      ],
      table: {
        caption: 'Clasificación de grupos antibacterianos y sitio de acción',
        rows: [
          ['Familia', 'Diana principal', 'Ejemplo'],
          ['Betalactámicos', 'Síntesis de pared celular bacteriana', 'Amoxicilina, cefalosporinas'],
          ['Macrólidos', 'Subunidad ribosómica 50S (síntesis proteica)', 'Azitromicina, claritromicina'],
          ['Fluoroquinolonas', 'ADN girasa / topoisomerasa IV', 'Ciprofloxacino, levofloxacino'],
        ],
      },
      examples: [
        ['Por qué no compartir antibióticos sobrantes', ['Un paciente guarda tres tabletas de una infección anterior para un resfrío nuevo.', 'El agente actual puede ser viral o requerir distinto espectro, dosis y duración.', 'El uso parcial expone a la flora normal a presión selectiva y retrasa el diagnóstico correcto.']],
      ],
      applicationCase: {
        title: 'Educación frente a resfrío común sin receta',
        context: 'Un usuario pide amoxicilina para «cortar rápido» un cuadro de congestión nasal y estornudos de dos días.',
        analysis: 'La mayoría de los cuadros respiratorios altos son virales; los antibióticos no tienen actividad sobre virus y solo aportan efectos adversos y resistencia.',
        decision: 'Informar con claridad que requiere evaluación médica y receta retenida vigente en Chile, reforzando el uso racional.',
      },
      commonErrors: [
        ['Creer que los antibióticos sirven para resfríos o gripe', 'Son cuadros virales donde el antibiótico no aporta beneficio.'],
        ['Suspender o compartir sobrantes sin indicación', 'Debe seguirse exactamente el esquema indicado por el prescriptor.'],
      ],
      practice: [
        ['¿Qué cuatro mecanismos bacterianos frecuentes confieren resistencia?', 'Enzimas inactivadoras, modificación del blanco molecular, bombas de eflujo y menor permeabilidad.'],
        ['¿Por qué Chile exige receta retenida para antibacterianos?', 'Para reducir la automedicación y contener el avance de la resistencia antimicrobiana.'],
      ],
      unitSummary: 'El uso racional de antimicrobianos protege la eficacia futura de terapias vitales frente a la selección acelerada de cepas resistentes.',
      sources: [['WHO · Antimicrobial Resistance', 'https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance']],
    },
    'Regulación endocrina': {
      sections: [
        [
          'Ejes de retroalimentación negativa',
          'El sistema endocrino opera mediante ejes jerárquicos (hipotálamo → hipófisis → glándula periférica) autorregulados por retroalimentación negativa. Así, un exceso de hormona tiroidea (T4/T3) suprime la liberación de TSH; a la inversa, un déficit periférico eleva la TSH compensatoriamente.',
          'En farmacología endocrina (tiroides, corticoides, insulina/antidiabéticos, hormonas sexuales), los tiempos de estabilización varían enormemente: una insulina actúa en minutos u horas, mientras la levotiroxina requiere varias semanas para reflejar un nuevo estado estacionario en la TSH.',
        ],
      ],
      table: {
        caption: 'Consideraciones de tiempo y administración en fármacos endocrinos',
        rows: [
          ['Fármaco', 'Latencia de ajuste / evaluación', 'Factor clave de seguridad'],
          ['Levotiroxina', 'Semanas (TSH tras ~6–8 semanas)', 'Separación de alimentos, calcio y hierro'],
          ['Insulina rápida / basal', 'Minutos a horas', 'Rotación de sitios y prevención de hipoglucemia'],
          ['Corticoides sistémicos', 'Según duración/dosis', 'Evaluación médica antes de suspender uso prolongado'],
        ],
      },
      examples: [
        ['Supresión del eje hipotálamo-hipófisis-adrenal', ['Una persona utiliza prednisona oral a dosis altas durante varios meses.', 'La hormona exógena suprime la producción endógena de cortisol.', 'Una suspensión brusca puede desencadenar insuficiencia suprarrenal; la reducción requiere indicación médica gradual.']],
      ],
      applicationCase: {
        title: 'Inicio de suplemento mineral junto a levotiroxina',
        context: 'Una usuaria con hipotiroidismo comienza a tomar hierro y calcio en el desayuno junto con su tableta de levotiroxina.',
        analysis: 'Los cationes divalentes y trivalentes quelan la levotiroxina en el tubo digestivo y disminuyen su absorción, elevando la TSH.',
        decision: 'Explicar la importancia de verificar la separación horaria en el folleto autorizado y derivar al químico farmacéutico o médico.',
      },
      commonErrors: [
        ['Esperar que la TSH cambie al día siguiente de ajustar levotiroxina', 'Su vida media larga y equilibrio de eje exigen varias semanas para evaluación.'],
        ['Suspender abruptamente corticoides prolongados por cuenta propia', 'Riesgo de insuficiencia suprarrenal aguda.'],
      ],
      practice: [
        ['¿Por qué una TSH elevada suele sugerir hipotiroidismo primario?', 'Porque al bajar T3/T4 disminuye la retroalimentación negativa y la hipófisis secreta más TSH.'],
        ['¿Qué suplementos frecuentes interfieren con la absorción de levotiroxina?', 'Hierro, calcio, magnesio, antiácidos con aluminio y algunos productos con fibra o soya.'],
      ],
      unitSummary: 'La farmacología endocrina se apoya en ejes de retroalimentación y ventanas de evaluación distintas; jamás se suspenden corticoides prolongados sin control médico.',
      sources: [['MedlinePlus · Enfermedades de la tiroides', 'https://medlineplus.gov/spanish/thyroiddiseases.html']],
    },
    'Respiratorio y vías': {
      sections: [
        [
          'Terapia de rescate frente a terapia de control',
          'En asma y EPOC se distinguen fármacos de rescate (broncodilatadores de acción rápida para alivio agudo de síntomas) y fármacos de mantenimiento/control (corticoides inhalados, agonistas beta-2 de acción prolongada, antimuscarínicos de acción prolongada) destinados a reducir inflamación basal y exacerbaciones.',
          'La técnica inhalatoria y el uso de aerocámara (cuando aplica a inhaladores de dosis medida presurizados) determinan qué fracción del fármaco alcanza realmente las vías respiratorias distales en vez de depositarse en la orofaringe.',
        ],
      ],
      table: {
        caption: 'Principales familias inhalatorias y precaución práctica',
        rows: [
          ['Familia', 'Rol principal', 'Educación clave'],
          ['SABA (ej. salbutamol)', 'Rescate rápido en síntomas agudos', 'Su uso creciente alerta mal control'],
          ['Corticoide inhalado (CI)', 'Control antiinflamatorio crónico', 'Enjuagar boca tras usar para prevenir candidiasis'],
          ['LAMA (ej. tiotropio)', 'Broncodilatación prolongada (EPOC/asma)', 'Uso diario regular, no como rescate agudo'],
        ],
      },
      examples: [
        ['Prevención de disfonía y candidiasis oral', ['Un paciente usa budesonida inhalada dos veces al día.', 'Parte del aerosol queda en la mucosa oral y faríngea.', 'Enjuagar la boca y escupir el agua después de cada dosis reduce significativamente estos efectos locales.']],
      ],
      applicationCase: {
        title: 'Uso erróneo de dispositivo de mantenimiento como rescate',
        context: 'Un usuario relata que ante falta de aire intensa inhala repetidamente su corticoide solo de mantenimiento.',
        analysis: 'Los corticoides inhalados solos no producen broncodilatación inmediata para crisis agudas.',
        decision: 'Derivar para revisión médica del plan de acción escrito y repasar la diferencia entre rescate y mantenimiento junto al químico farmacéutico.',
      },
      commonErrors: [
        ['No enjuagar la boca después de usar corticoide inhalado', 'Favorece candidiasis orofaríngea y disfonía.'],
        ['No agitar los inhaladores presurizados en suspensión ni usar aerocámara', 'Disminuye la entrega pulmonar efectiva.'],
      ],
      practice: [
        ['¿Qué precaución reduce la candidiasis oral con corticoides inhalados?', 'Enjuagar la boca con agua y escupir inmediatamente después de inhalar.'],
        ['¿Qué indica la necesidad frecuente de un inhalador de rescate?', 'Control insuficiente de la enfermedad y mayor riesgo de exacerbación que requiere valoración médica.'],
      ],
      unitSummary: 'El éxito de la terapia respiratoria depende tanto de elegir entre rescate y mantenimiento como de ejecutar una técnica inhalatoria verificada.',
      sources: [['GINA · Global Initiative for Asthma', 'https://ginasthma.org/']],
    },
    Farmacovigilancia: {
      sections: [
        [
          'Detección y reporte de reacciones adversas a medicamentos (RAM)',
          'Los ensayos clínicos previos al registro incluyen poblaciones limitadas y acotadas en el tiempo; las reacciones raras, tardías o propias de polimedicados se detectan principalmente tras la comercialización mediante farmacovigilancia. En Chile, el Centro Nacional de Farmacovigilancia depende del ISP.',
          'Una notificación de sospecha de RAM no exige certeza causal absoluta: basta una sospecha razonable. Se distinguen reacciones graves (mortal, amenaza vital, hospitalización, incapacidad, anomalía congénita o evento médicamente relevante) que exigen notificación prioritaria.',
        ],
      ],
      table: {
        caption: 'Cuatro datos mínimos para una notificación válida de sospecha de RAM',
        rows: [
          ['Campo mínimo', 'Qué incluye', 'Por qué importa'],
          ['1. Paciente identificable', 'Iniciales, edad o sexo (confidencial)', 'Evita duplicados y contextualiza el caso'],
          ['2. Producto sospechoso', 'Nombre/DCI, dosis, vía y lote si está disponible', 'Permite vincular con defectos de calidad'],
          ['3. Reacción y 4. Notificador', 'Descripción temporal del evento + contacto', 'Facilita seguimiento clínico por el ISP'],
        ],
      },
      examples: [
        ['Identificación de relación temporal en sospecha de RAM', ['Dos días después de iniciar un nuevo antibiótico aparece exantema generalizado.', 'Anotar fechas de inicio del fármaco y de aparición del signo permite evaluar plausibilidad temporal.', 'Se canaliza al químico farmacéutico para valoración y reporte oficial.']],
      ],
      applicationCase: {
        title: 'Duda entre efecto conocido y deber de notificar',
        context: 'Un colega sugiere no notificar una reacción grave porque «ya aparece en el folleto».',
        analysis: 'La farmacovigilancia también monitorea frecuencia, gravedad y calidad de lote en reacciones ya conocidas, no solo eventos inéditos.',
        decision: 'Escalar al responsable de farmacovigilancia del establecimiento para su evaluación y envío al ISP según normativa vigente.',
      },
      commonErrors: [
        ['Esperar confirmación definitiva antes de reportar una sospecha', 'La notificación busca generar señales tempranas; se reportan sospechas fundadas.'],
        ['Omitir lote y fecha de inicio del medicamento', 'Reduce el valor técnico del análisis de causalidad.'],
      ],
      practice: [
        ['¿Cuáles son los cuatro elementos mínimos de un reporte de RAM?', 'Paciente identificable (anonimizado), medicamento sospechoso, evento adverso descrito y notificador.'],
        ['¿Qué organismo centraliza la farmacovigilancia en Chile?', 'El Centro Nacional de Farmacovigilancia del Instituto de Salud Pública (ISP).'],
      ],
      unitSummary: 'La farmacovigilancia convierte la observación clínica cotidiana en señales regulatorias que protegen a toda la población.',
      sources: [['ISP Chile · Farmacovigilancia', 'https://www.ispch.cl/anamed/farmacovigilancia/']],
    },
    'Sistema nervioso central': {
      sections: [
        [
          'Barrera hematoencefálica y psicofármacos',
          'Para actuar sobre el SNC, un fármaco debe atravesar la barrera hematoencefálica (generalmente por alta lipofilia o transportadores específicos). Las familias principales modulan neurotransmisores como serotonina, noradrenalina, dopamina, GABA y glutamato.',
          'Muchos fármacos del SNC producen sedación, mareos o alteración de la coordinación, efectos que se potencian peligrosamente con alcohol u otros depresores centrales y aumentan el riesgo de caídas en personas mayores.',
        ],
      ],
      table: {
        caption: 'Familias del SNC y precauciones principales',
        rows: [
          ['Clase', 'Sistema implicado', 'Riesgo relevante'],
          ['Benzodiacepinas', 'Potenciación GABA-A', 'Sedación, dependencia, caídas y depresión respiratoria con opioides'],
          ['ISRS', 'Serotonina', 'Latencia de semanas y posible síndrome serotoninérgico con interacciones'],
          ['Antipsicóticos', 'Dopamina / otros receptores', 'Síntomas extrapiramidales y efectos metabólicos/sedación'],
        ],
      },
      examples: [
        ['Riesgo de combinación de depresores del SNC', ['Un usuario toma una benzodiacepina nocturna y le prescriben un opioide tras cirugía.', 'Ambos deprimen el centro respiratorio de forma sinérgica.', 'Se alerta al químico farmacéutico y se orienta a evitar alcohol y consultar cualquier somnolencia excesiva.']],
      ],
      applicationCase: {
        title: 'Suspensión abrupta de antidepresivo al sentirse mejor',
        context: 'Un usuario pregunta si puede dejar de tomar su ISRS hoy porque lleva tres semanas sin síntomas.',
        analysis: 'Los antidepresivos requieren continuidad según indicación y su interrupción brusca puede ocasionar síndrome de discontinuación y recaída.',
        decision: 'Explicar la importancia de no suspender por cuenta propia y derivar al médico tratante para planificar cualquier ajuste.',
      },
      commonErrors: [
        ['Combinar sedantes con alcohol u opioides sin advertencia', 'Potencia depresión del SNC y riesgo de paro respiratorio.'],
        ['Esperar efecto antidepresivo pleno a las 24 horas', 'La respuesta terapéutica suele requerir varias semanas de uso continuo.'],
      ],
      practice: [
        ['¿Qué riesgo grave surge al combinar opioides y benzodiacepinas?', 'Sedación profunda y depresión respiratoria potencialmente mortal.'],
        ['¿Por qué los psicofármacos suelen requerir ajuste gradual al suspenderse?', 'Para evitar síntomas de discontinuación, rebote o recaída clínica.'],
      ],
      unitSummary: 'Los fármacos del SNC exigen vigilancia estricta de sedación, interacciones depresoras, adherencia sostenida y retiro supervisado.',
      sources: [['NCBI Bookshelf · Central Nervous System Pharmacology', 'https://www.ncbi.nlm.nih.gov/books/']],
    },
    'Sistema digestivo': {
      sections: [
        [
          'Control ácido y motilidad gastrointestinal',
          'La acidez gástrica se regula mediante antiácidos (neutralización química rápida), antagonistas H2 (reducción moderada) e inhibidores de bomba de protones —IBP— como omeprazol (supresión prolongada de la H+/K+-ATPasa parietal).',
          'Los IBP suelen requerir administración antes de la comida para coincidir con la activación de bombas de protones. A largo plazo sin indicación clara se asocian con riesgos como hipomagnesemia, menor absorción de vitamina B12 o ciertas infecciones entéricas.',
        ],
      ],
      table: {
        caption: 'Opciones en manejo de acidez y sus diferencias',
        rows: [
          ['Clase', 'Inicio / duración', 'Consideración práctica'],
          ['Antiácidos', 'Minutos / corta duración', 'Pueden reducir absorción de otros fármacos si se toman juntos'],
          ['Antagonistas H2', 'Intermedio', 'Útiles para síntomas ocasionales'],
          ['IBP (ej. omeprazol)', 'Gradual (máx. en días) / prolongado', 'Suele indicarse antes de alimento; revisar duración'],
        ],
      },
      examples: [
        ['Interacción física por quelación con antiácido', ['Un paciente toma un antibiótico tipo fluoroquinolona y un antiácido con magnesio/aluminio al mismo tiempo.', 'Los cationes se unen al antibiótico impidiendo su absorción.', 'Debe separarse la toma según ficha autorizada para no perder eficacia antibacteriana.']],
      ],
      applicationCase: {
        title: 'Uso crónico de IBP sin revisión médica',
        context: 'Una persona compra omeprazol de forma continua hace tres años sin haber reevaluado su indicación.',
        analysis: 'La automedicación prolongada puede enmascarar síntomas de alarma digestiva (baja de peso, sangrado, disfagia) y exponer a efectos adversos acumulativos.',
        decision: 'Orientar a valoración médica para revisar indicación vigente y advertir señales de alarma digestiva.',
      },
      commonErrors: [
        ['Usar un IBP solo «en el instante» esperando alivio inmediato tipo antiácido', 'Los IBP requieren bloqueo progresivo de bombas activas y uso regular según pauta.'],
        ['Mezclar antiácidos con antibióticos o levotiroxina sin separación', 'Reduce significativamente la biodisponibilidad.'],
      ],
      practice: [
        ['¿Qué diferencia el mecanismo de un antiácido del de un IBP?', 'El antiácido neutraliza químicamente el ácido ya secretado; el IBP inhibe la enzima H+/K+-ATPasa que lo produce.'],
        ['¿Qué señal digestiva obliga a derivar a médico en lugar de sugerir un antiácido?', 'Heces negras/sangrado, baja de peso involuntaria, dificultad para tragar o dolor intenso persistente.'],
      ],
      unitSummary: 'Seleccionar entre antiácidos, H2 e IBP implica atender inicio de acción, momento de toma, interacciones por quelación y detección de banderas rojas digestivas.',
      sources: [['MedlinePlus · Inhibidores de bomba de protones', 'https://medlineplus.gov/spanish/ency/patientinstructions/000381.htm']],
    },
    'Antibacterianos y resistencia': {
      sections: [
        [
          'Relación farmacocinética/farmacodinámica (PK/PD)',
          'La eficacia antibacteriana depende de cómo la exposición del fármaco se compara con la concentración mínima inhibitoria (CMI) del microorganismo: algunos son tiempo-dependientes (betalactámicos: importa el tiempo sobre la CMI) y otros concentración-dependientes (aminoglucósidos: importa la relación pico/CMI).',
          'Esta diferencia explica por qué unos antibióticos requieren intervalos regulares constantes y otros permiten pautas más espaciadas según indicación clínica.',
        ],
      ],
      table: {
        caption: 'Índices PK/PD básicos en antibacterianos',
        rows: [
          ['Patrón', 'Parámetro crítico', 'Ejemplos'],
          ['Tiempo-dependiente', 'fT > CMI (tiempo libre sobre la CMI)', 'Penicilinas, cefalosporinas'],
          ['Concentración-dependiente', 'Cmax / CMI', 'Aminoglucósidos'],
          ['Exposición total', 'AUC / CMI', 'Fluoroquinolonas, vancomicina'],
        ],
      },
      examples: [
        ['Impacto de saltarse tomas en un betalactámico', ['Al espaciar en exceso amoxicilina cada 8 h, la concentración cae bajo la CMI.', 'Las bacterias sobrevivientes vuelven a multiplicarse.', 'Respetar el intervalo prescrito mantiene cobertura antibacteriana adecuada.']],
      ],
      applicationCase: {
        title: 'Sospecha de alergia real a penicilina',
        context: 'Un usuario refiere haber tenido urticaria extensa y edema facial con amoxicilina hace años y trae receta de otra penicilina.',
        analysis: 'Las reacciones inmediatas graves contraindican el grupo hasta evaluación especializada por riesgo de anafilaxia.',
        decision: 'No dispensar sin verificación inmediata del químico farmacéutico y comunicación urgente con el prescriptor.',
      },
      commonErrors: [
        ['Confundir intolerancia digestiva leve con alergia grave IgE', 'Es clave registrar exactamente el tipo de reacción previa para informar al médico.'],
        ['Duplicar la dosis siguiente cuando se olvida una toma', 'Solo se siguen instrucciones autorizadas del prescriptor o folleto.'],
      ],
      practice: [
        ['¿Qué mide la CMI (concentración mínima inhibitoria)?', 'La concentración más baja de antibacteriano que inhibe el crecimiento visible de un microorganismo en laboratorio.'],
        ['¿Qué familia depende principalmente del tiempo sobre la CMI?', 'Los betalactámicos (penicilinas, cefalosporinas).'],
      ],
      unitSummary: 'Integrar los patrones PK/PD y el tamizaje riguroso de alergias mejora tanto la eficacia antibacteriana como la seguridad del paciente.',
      sources: [['NCBI Bookshelf · Antimicrobial PK/PD', 'https://www.ncbi.nlm.nih.gov/books/']],
    },
    'Dolor y analgesia': {
      sections: [
        [
          'Escalera analgésica y dolor nociceptivo frente a neuropático',
          'No todo dolor responde a los mismos fármacos. El dolor nociceptivo (lesión tisular/inflamatoria) suele responder a analgésicos no opioides (paracetamol, AINE) y opioides en cuadros severos; el dolor neuropático (daño o disfunción nerviosa: ardor, corriente eléctrica, hormigueo) suele requerir coadyuvantes específicos bajo manejo médico.',
          'El uso de opioides exige prevención de estreñimiento, vigilancia de sedación/depresión respiratoria y estricto control legal conforme al D.S. 404 cuando corresponda.',
        ],
      ],
      table: {
        caption: 'Tipos de dolor y enfoque farmacológico general',
        rows: [
          ['Tipo de dolor', 'Descriptores habituales', 'Grupos frecuentemente usados (bajo indicación)'],
          ['Nociceptivo somático', 'Localizado, pulsátil o inflamatorio', 'Paracetamol, AINE, opioides según severidad'],
          ['Neuropático', 'Ardor, calambres, descarga eléctrica', 'Coadyuvantes (gabapentinoides, ciertos antidepresivos)'],
          ['Mixto', 'Combina daño tisular y neural', 'Abordaje multimodal supervisado'],
        ],
      },
      examples: [
        ['Rotulación y resguardo de opioides en el hogar', ['Un adulto mayor recibe prescripción de tramadol en gotas.', 'El conteo incorrecto de gotas o confusión con otro frasco eleva riesgo de sobredosis.', 'Se orienta a usar solo el gotero original, no mezclar con alcohol ni conducir si causa somnolencia.']],
      ],
      applicationCase: {
        title: 'Solicitar rescate opioide repetido por dolor crónico no evaluado',
        context: 'Una persona pide aumentar la frecuencia de su analgésico opioide por empeoramiento súbito del dolor.',
        analysis: 'Un dolor nuevo o progresivo puede señalar complicación médica aguda, tolerancia o interacción; nunca corresponde autoajustar opioides.',
        decision: 'Derivar a reevaluación médica y recordar que la receta controlada exige indicación vigente.',
      },
      commonErrors: [
        ['Tratar cualquier dolor intenso duplicando AINE distintos', 'Duplicar AINE suma toxicidad gástrica y renal sin mayor techo analgésico.'],
        ['No orientar sobre prevención de somnolencia y constipación con opioides', 'Son efectos muy frecuentes que afectan seguridad y adherencia.'],
      ],
      practice: [
        ['¿Por qué combinar ibuprofeno y naproxeno juntos es una mala práctica?', 'Ambos son AINE; suman riesgo gastrointestinal, renal y cardiovascular sin beneficio clínico claro.'],
        ['¿Qué diferencia descriptiva sugiere dolor neuropático?', 'Sensación de ardor, hormigueo o descargas eléctricas en territorio nervioso.'],
      ],
      unitSummary: 'Diferenciar dolor nociceptivo y neuropático y evitar duplicación de AINE o autoajuste de opioides resguarda eficacia analgésica y seguridad.',
      sources: [['WHO · Guidelines for Pain Management', 'https://www.who.int/publications/']],
    },
    'Farmacología renal': {
      sections: [
        [
          'Eliminación renal y riesgo de acumulación',
          'Cuando un medicamento o su metabolito activo se elimina principalmente por vía renal, la disminución de la tasa de filtración glomerular prolonga su vida media y eleva su concentración plasmática si se mantiene la dosis estándar de adultos sanos.',
          'Fármacos como metformina, gabapentina, enoxaparina, aminoglucósidos y diversos antibióticos exigen verificación de función renal por el equipo prescriptor; además, los fármacos nefrotóxicos (AINE, aminoglucósidos, contraste yodado) requieren especial vigilancia.',
        ],
      ],
      table: {
        caption: 'Ajustes conceptuales en insuficiencia renal',
        rows: [
          ['Estrategia', 'En qué consiste', 'Quién la determina'],
          ['Reducir dosis unitaria', 'Mantener intervalo disminuyendo cantidad por toma', 'Médico prescriptor / QF clínico'],
          ['Alargar intervalo', 'Mantener dosis espaciando las tomas', 'Médico prescriptor / QF clínico'],
          ['Sustituir alternativa', 'Elegir molécula con metabolismo no renal', 'Médico prescriptor'],
        ],
      },
      examples: [
        ['Acumulación por vida media duplicada', ['Un fármaco eliminado 100 % por riñón pasa de t½ = 6 h a 12 h en falla renal.', 'Si no se ajusta pauta, la exposición media prácticamente se duplica en estado estacionario.', 'Requiere alerta al equipo clínico para valoración de pauta.']],
      ],
      applicationCase: {
        title: 'Metformina en paciente con deterioro renal agudo',
        context: 'Un usuario con enfermedad renal pregunta si debe seguir tomando su metformina habitual durante un episodio de vómitos y deshidratación severa.',
        analysis: 'La deshidratación y el deterioro agudo del filtrado aumentan el riesgo de acumulación de metformina y acidosis láctica.',
        decision: 'Derivar de inmediato a evaluación médica para valorar hidratación y eventual suspensión transitoria.',
      },
      commonErrors: [
        ['Usar creatinina aislada sin considerar edad ni peso corporal', 'Puede enmascarar deterioro renal relevante en personas mayores.'],
        ['Ajustar dosis por cuenta propia en mostrador', 'Todo cambio posológico corresponde exclusivamente al prescriptor.'],
      ],
      practice: [
        ['¿Qué dos estrategias generales permiten ajustar exposición en eliminación renal disminuida?', 'Reducir la dosis unitaria o alargar el intervalo entre dosis (según perfil PK/PD).'],
        ['¿Por qué una infección deshidratante aumenta riesgos en usuarios de fármacos renales?', 'Porque la hipovolemia puede desencadenar lesión renal aguda transitoria y acumulación farmacológica.'],
      ],
      unitSummary: 'Vigilar la vía de eliminación renal y reconocer fármacos nefrotóxicos o acumulables protege contra toxicidades prevenibles.',
      sources: [['MINSAL · Guía ERC', 'https://diprece.minsal.cl/']],
    },
    'Farmacología endocrina': {
      sections: [
        [
          'Familias antidiabéticas modernas y riesgo de hipoglucemia',
          'Los fármacos para diabetes tipo 2 difieren ampliamente en su probabilidad de producir hipoglucemia: los secretagogos (sulfonilureas) y las insulinas presentan riesgo significativo; en cambio, metformina, inhibidores SGLT2, inhibidores DPP-4 y agonistas GLP-1 tienen menor riesgo intrínseco cuando se usan sin sulfonilurea ni insulina.',
          'Los inhibidores SGLT2 (empagliflozina, dapagliflozina) requieren hidratación adecuada y atención a infecciones micóticas genitales o síntomas de cetoacidosis euglucémica en contextos de enfermedad aguda.',
        ],
      ],
      table: {
        caption: 'Perfiles de riesgo de hipoglucemia por clase',
        rows: [
          ['Clase', 'Riesgo intrínseco de hipoglucemia', 'Alerta destacada'],
          ['Insulinas / Sulfonilureas', 'Alto', 'Sincronizar con ingesta y vigilar signos neuroglucopénicos'],
          ['Metformina', 'Bajo', 'Cautela en insuficiencia renal aguda o deshidratación'],
          ['iSGLT2', 'Bajo (en monoterapia)', 'Vigilar hidratación e infecciones genitales'],
        ],
      },
      examples: [
        ['Diferencia de seguridad en ayuno prolongado', ['Un usuario en tratamiento con glibenclamida retrasa su almuerzo por trámites.', 'La sulfonilurea continúa estimulando secreción de insulina pese a bajar la glucemia.', 'Existe mayor riesgo de hipoglucemia sintomática que requiere consulta y planificación con su equipo.']],
      ],
      applicationCase: {
        title: 'Conservación de pluma de insulina abierta',
        context: 'Una persona guarda en el congelador una pluma de insulina nueva para «que dure más».',
        analysis: 'La congelación desnaturaliza la proteína de la insulina e invalida su potencia de forma irreversible.',
        decision: 'Indicar que las insulinas cerradas van refrigeradas entre 2 °C y 8 °C (nunca congeladas), descartar la unidad congelada según revisión y verificar indicaciones de la pluma en uso en su folleto.',
      },
      commonErrors: [
        ['Congelar la insulina para conservarla mejor', 'Destruye su estructura proteica y potencia terapéutica.'],
        ['Asumir que todo antidiabético oral causa hipoglucemia por igual', 'El riesgo difiere sustancialmente entre sulfonilureas y metformina o iSGLT2.'],
      ],
      practice: [
        ['¿Qué grupos de antidiabéticos conllevan mayor riesgo intrínseco de hipoglucemia?', 'Insulinas y sulfonilureas (secretagogos).'],
        ['¿Qué ocurre con una insulina si se congela?', 'Se degrada de forma irreversible y pierde su actividad esperada; no debe utilizarse.'],
      ],
      unitSummary: 'Conocer el mecanismo y riesgo de hipoglucemia de cada familia antidiabética, junto con la correcta conservación de insulinas, previene emergencias metabólicas.',
      sources: [['MedlinePlus · Medicamentos para la diabetes', 'https://medlineplus.gov/spanish/diabetesmedicines.html']],
    },
    'Interacciones cardiovasculares': {
      sections: [
        [
          'Interacciones farmacocinéticas y farmacodinámicas clave',
          'En cardiología abundan interacciones de alto impacto clínico: warfarina con antibióticos, antifúngicos azólicos o AINE (aumento de sangrado); estatinas metabolizadas por CYP3A4 (simvastatina, atorvastatina) con inhibidores potentes (claritromicina, ciertos antifúngicos) con riesgo de miopatía; amiodarona o macrólidos con otros prolongadores del intervalo QT.',
          'Diferenciar la relevancia real de una interacción evita tanto omitir riesgos graves como generar alarmas innecesarias por alertas teóricas menores.',
        ],
      ],
      table: {
        caption: 'Pares de interacción cardiovascular de alta vigilancia',
        rows: [
          ['Combinación', 'Consecuencia potencial', 'Conducta preventiva'],
          ['Simvastatina + claritromicina', 'Mayor exposición a estatina y riesgo de rabdomiólisis', 'Derivar a QF / prescriptor para valorar pausa o alternativa'],
          ['Warfarina + azoles / AINE', 'Elevación de INR y riesgo hemorrágico', 'Escalar para control y revisión médica'],
          ['IECA + espironolactona + K+', 'Hiperkalemia potencialmente arritmogénica', 'Advertir al QF y chequear indicación clínica'],
        ],
      },
      examples: [
        ['Análisis de mialgia tras añadir antibiótico', ['Un paciente estable con simvastatina inicia claritromicina y refiere dolor muscular intenso y orina oscura.', 'La inhibición de CYP3A4 eleva las concentraciones plasmáticas de la estatina.', 'Derivación médica urgente para descartar rabdomiólisis.']],
      ],
      applicationCase: {
        title: 'Consumo frecuente de jugo de pomelo con estatinas',
        context: 'Un usuario toma jugo de pomelo cada mañana junto con su estatina.',
        analysis: 'Las furanocumarinas del pomelo inhiben el CYP3A4 intestinal y pueden aumentar significativamente la biodisponibilidad de simvastatina o ciertos calcioantagonistas.',
        decision: 'Verificar la estatina exacta en su folleto oficial y derivar al químico farmacéutico para orientar sobre la interacción alimentaria.',
      },
      commonErrors: [
        ['Omitir interacciones con alimentos o fitoterapéuticos', 'El pomelo o la hierba de San Juan alteran sustancialmente fármacos cardiovasculares.'],
        ['Tratar todas las estatinas como idénticas respecto a CYP3A4', 'Rosuvastatina y pravastatina tienen menor dependencia de CYP3A4 que simvastatina.'],
      ],
      practice: [
        ['¿Qué enzima intestinal inhibe el jugo de pomelo afectando a simvastatina?', 'CYP3A4.'],
        ['¿Qué signo sugiere posible miopatía/rabdomiólisis grave en un usuario de estatinas?', 'Dolor o debilidad muscular intensa inexplicada asociada a orina oscura (color té).'],
      ],
      unitSummary: 'Identificar interacciones relevantes en CYP3A4, sangrado, potasio y QT permite derivar oportunamente antes de que ocurra daño grave.',
      sources: [['NCBI Bookshelf · Cytochrome P450 Interactions', 'https://www.ncbi.nlm.nih.gov/books/']],
    },
    'Farmacocinética pediátrica': {
      sections: [
        [
          'El niño no es un «adulto pequeño»',
          'Los procesos LADME maduran progresivamente desde el neonato hasta la adolescencia: mayor proporción de agua corporal total en lactantes (afecta volumen de distribución de fármacos hidrofílicos), menor unión a proteínas plasmáticas en neonatos, inmadurez transitoria de enzimas hepáticas (como glucuronidación) y filtración glomerular reducida en las primeras semanas de vida.',
          'Por ello, escalar linealmente una dosis adulta solo por regla de tres según peso puede producir sobredosificaciones tóxicas o concentraciones ineficaces.',
        ],
      ],
      table: {
        caption: 'Cambios madurativos que afectan la farmacocinética pediátrica',
        rows: [
          ['Parámetro', 'Tendencia en neonatos/lactantes', 'Consecuencia farmacológica'],
          ['Agua corporal total', 'Mayor proporción respecto al adulto', 'Aumenta Vd de fármacos hidrofílicos'],
          ['Metabolismo hepático', 'Inmadurez enzimática variable', 'Eliminación más lenta de algunos fármacos'],
          ['Filtración glomerular', 'Menor al nacer, madura en meses', 'Excreción renal prolongada en neonatos'],
        ],
      },
      examples: [
        ['Prevención de error entre concentración mg/5 mL y mg/mL', ['Se indica dosis de 150 mg y el frasco expresa 250 mg / 5 mL.', 'Primero se obtiene la concentración: 250 / 5 = 50 mg/mL.', 'Volumen = 150 mg / (50 mg/mL) = 3 mL. Confundir 250 con mg/mL provocaría error de 5 veces.']],
      ],
      applicationCase: {
        title: 'Dosificación con gotero ajeno al frasco original',
        context: 'Un cuidador perdió el gotero de unas gotas orales y usa un gotero guardado de otro medicamento.',
        analysis: 'Los goteros difieren en diámetro de salida y viscosidad del líquido; 1 mL no siempre equivale al mismo número de gotas entre marcas.',
        decision: 'Explicar el riesgo y orientar a emplear exclusivamente el dispositivo dosificador original o jeringa graduada en mL cuando la receta así lo permita.',
      },
      commonErrors: [
        ['Calcular dosis pediátrica con regla de tres desde una dosis adulta', 'Ignora maduración orgánica; se requieren guías pediátricas específicas.'],
        ['Mezclar mg/kg/día con mg/kg/toma', 'Provoca errores graves por dividir o multiplicar erróneamente según el número de tomas.'],
      ],
      practice: [
        ['Si un frasco indica 100 mg/5 mL, ¿cuál es su concentración en mg/mL?', '20 mg/mL.'],
        ['¿Por qué el peso solo no siempre predice la farmacocinética neonatal?', 'Por la maduración progresiva de agua corporal, unión proteica, enzimas hepáticas y filtración renal.'],
      ],
      unitSummary: 'La seguridad pediátrica exige respetar la maduración fisiológica, separar mg/kg/día de mg/kg/toma y usar dispositivos medidores exactos en mL.',
      sources: [['WHO · Paediatric Medicines', 'https://www.who.int/teams/health-product-policy-and-standards']],
    },
    Farmacogenética: {
      sections: [
        [
          'Variantes genéticas y respuesta individual',
          'La farmacogenética estudia cómo las diferencias hereditarias en enzimas metabolizadoras (como CYP2D6, CYP2C19, TPMT), transportadores o dianas terapéuticas modifican la eficacia y el riesgo de toxicidad de un fármaco.',
          'Según la actividad enzimática predicha se clasifican fenotipos: metabolizador lento (riesgo de acumulación de fármaco activo o falta de activación de un profármaco como codeína o clopidogrel), intermedio, normal/extensivo y ultrarrápido (riesgo de toxicidad por exceso de metabolito activo).',
        ],
      ],
      table: {
        caption: 'Fenotipos metabólicos y efecto opuesto en fármaco activo vs profármaco',
        rows: [
          ['Fenotipo', 'Fármaco ya activo', 'Profármaco (requiere activación)'],
          ['Metabolizador lento', 'Aumenta exposición → mayor toxicidad', 'Menor activación → menor eficacia'],
          ['Metabolizador normal', 'Respuesta estándar esperada', 'Activación estándar esperada'],
          ['Metabolizador ultrarrápido', 'Eliminación rápida → posible falla', 'Exceso rápido de activo → riesgo tóxico'],
        ],
      },
      examples: [
        ['Activación de profármaco en metabolizador ultrarrápido', ['La codeína es un profármaco convertido a morfina por CYP2D6.', 'En un metabolizador ultrarrápido se produce excesiva morfina rápidamente.', 'Por ello existe mayor riesgo de toxicidad respiratoria grave, especialmente en niños.']],
      ],
      applicationCase: {
        title: 'Interpretación de informe genético aislado',
        context: 'Un usuario trae una prueba genética comercial solicitando cambiar su dosis actual en el mesón.',
        analysis: 'Un resultado farmacogenético debe integrarse con función orgánica, interacciones simultáneas, adherencia y validación clínica.',
        decision: 'Derivar al médico tratante y químico farmacéutico; nunca modificar prescripciones basándose en un test comercial aislado.',
      },
      commonErrors: [
        ['Suponer que metabolizador lento siempre equivale a «falta de efecto»', 'En profármacos ocurre menor efecto, pero en fármacos activos ocurre acumulación y toxicidad.'],
        ['Ignorar que la genética no es el único factor de variabilidad', 'Edad, dieta, función renal y otros fármacos pueden imitar un fenotipo lento (fenoconversión).'],
      ],
      practice: [
        ['¿Qué sucede con un profármaco en un metabolizador lento?', 'Se activa de forma insuficiente y puede perder eficacia clínica.'],
        ['¿Qué significa fenoconversión?', 'Cuando un fármaco inhibidor o enfermedad altera la actividad enzimática haciendo que el paciente se comporte como un fenotipo distinto al genético.'],
      ],
      unitSummary: 'La farmacogenética aporta contexto sobre variabilidad de eficacia y toxicidad, especialmente en enzimas CYP y profármacos, pero siempre se interpreta en conjunto con la clínica.',
      sources: [['NCBI Bookshelf · Pharmacogenetics Overview', 'https://www.ncbi.nlm.nih.gov/books/NBK61999/']],
    },
    'Lectura crítica de evidencia': {
      sections: [
        [
          'Jerarquía de la evidencia y lectura prudente',
          'En ciencias de la salud, la fuerza de la evidencia aumenta desde opiniones de expertos y reportes de casos, pasando por estudios observacionales (cohortes, casos y controles), ensayos clínicos aleatorizados (ECA) hasta revisiones sistemáticas y metaanálisis rigurosos. No obstante, un metaanálisis de estudios de mala calidad sigue siendo poco confiable.',
          'Diferenciar significación estadística (valor p pequeño) de relevancia clínica (magnitud real del beneficio frente al riesgo y costo) evita sobreestimar hallazgos mínimos.',
        ],
      ],
      table: {
        caption: 'Conceptos clave para evaluar un estudio clínico',
        rows: [
          ['Elemento', 'Qué pregunta responde', 'Alerta metodológica'],
          ['Aleatorización y cegamiento', '¿Se redujo el sesgo de selección y evaluación?', 'Estudios sin grupo control sobreestiman efecto'],
          ['Asociación vs causalidad', '¿El cambio se debe al fármaco o a otro factor?', 'Correlación observacional no prueba causa'],
          ['Riesgo absoluto vs relativo', '¿Cuánto cambia realmente la probabilidad para el paciente?', 'Un «50 % menos» puede ser pasar de 2 % a 1 %'],
        ],
      },
      examples: [
        ['Traducción de reducción relativa a absoluta', ['Un titular anuncia «50 % menos de riesgo» al bajar un evento de 2 % a 1 %.', 'La reducción absoluta es solo 1 punto porcentual (NNT = 100 pacientes tratados para evitar 1 evento).', 'Leer ambas métricas da una perspectiva realista del beneficio.']],
      ],
      applicationCase: {
        title: 'Publicación viral sobre supuesto «estudio definitivo»',
        context: 'Un usuario comparte una noticia que promueve un suplemento basándose en un estudio in vitro en laboratorio.',
        analysis: 'Un resultado en cultivo celular no demuestra seguridad ni eficacia clínica en seres humanos.',
        decision: 'Explicar amablemente las etapas de la evidencia científica y contrastar con fuentes oficiales (ISP, OMS, guías clínicas).',
      },
      commonErrors: [
        ['Confundir «estadísticamente significativo» con «clínicamente importante»', 'Una muestra gigante puede volver significativo un cambio trivial sin impacto real en la vida del paciente.'],
        ['Extrapolación directa de estudios en animales o in vitro a pacientes', 'La mayoría de los compuestos promisorios en laboratorio no superan ensayos clínicos humanos.'],
      ],
      practice: [
        ['¿Cuál es el NNT si la reducción absoluta del riesgo es de 2 % (0,02)?', 'NNT = 1 / 0,02 = 50 personas.'],
        ['¿Por qué un estudio observacional no basta por sí solo para probar causalidad?', 'Porque pueden existir variables confusoras no controladas que expliquen la asociación.'],
      ],
      unitSummary: 'La lectura crítica examina diseño, sesgos, causalidad, diferencia entre riesgo absoluto y relativo y relevancia clínica real antes de adoptar cualquier afirmación.',
      sources: [['NCBI · Evidence-Based Medicine Basics', 'https://www.ncbi.nlm.nih.gov/books/']],
    },
  },
};
