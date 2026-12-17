// Additional study explanations and worked reasoning, keyed by chapter title.
export const PHARMACOLOGY_NOTES: Record<string, { detail: string; reasoning: string }> = {
  'De la formulación a la circulación': {
    detail: 'La desintegración de un comprimido y la disolución del principio activo son procesos distintos. Una formulación puede liberar lentamente su contenido aun cuando el fármaco sea permeable. La absorción oral también depende del tránsito, la solubilidad y el metabolismo presistémico. La biodisponibilidad absoluta compara la exposición sistémica con una referencia intravenosa, ajustando por dosis.',
    reasoning: 'Si A y B tienen igual cantidad declarada, eso no prueba igual exposición. Para comparar biodisponibilidad se necesitan datos de concentración a lo largo del tiempo y las dosis administradas. La fracción 60/100 del ejemplo representa un modelo simplificado.',
  },
  'Distribución y unión a proteínas': {
    detail: 'El volumen aparente de distribución relaciona cantidad en el organismo y concentración plasmática. Es un parámetro de modelo, no un volumen anatómico. La unión reversible a albúmina puede cambiar con concentraciones de proteínas y otros factores. La fracción libre y la eliminación interactúan, por lo que una variación de concentración total exige interpretación cuidadosa.',
    reasoning: 'Si hay 2 unidades libres de 10 totales, 2/10 = 0,2. Si el total cambia, no se puede asumir que la fracción siga igual. Para interpretar un resultado se necesita el producto, el método y el contexto.',
  },
  'Metabolismo y eliminación': {
    detail: 'Las reacciones de fase I incluyen oxidación, reducción e hidrólisis. Las de fase II suelen incorporar grupos conjugados. No todos los compuestos recorren ambas fases en ese orden. La inducción o inhibición enzimática puede modificar exposición y formación de metabolitos; el efecto depende del sustrato.',
    reasoning: 'En una cadena fármaco → metabolito → orina, la primera flecha representa transformación y la segunda excreción. Un profármaco puede necesitar transformación para generar actividad, por lo que inhibir una enzima no siempre aumenta el efecto.',
  },
  'Vida media y acumulación': {
    detail: 'En un modelo de primer orden, la velocidad de eliminación es proporcional a la cantidad presente. La vida media depende del aclaramiento y del volumen aparente de distribución. En administración repetida, el intervalo y la vida media influyen en la fluctuación. El estado estacionario describe equilibrio promedio entre entrada y eliminación.',
    reasoning: 'Con 80 unidades iniciales y tres vidas medias, se divide sucesivamente por dos: 80 → 40 → 20 → 10. El modelo supone condiciones constantes y ausencia de nuevas entradas. Una situación clínica puede incumplir esos supuestos.',
  },
  'Receptores y respuesta': {
    detail: 'Un agonista parcial puede producir una respuesta máxima menor que un agonista pleno en el mismo sistema. Un antagonista competitivo reversible puede desplazar la curva del agonista hacia concentraciones mayores. El comportamiento depende del receptor, tejido y condiciones del ensayo.',
    reasoning: 'Si dos sustancias alcanzan igual máximo y una necesita menor concentración para un efecto dado, esa sustancia es más potente en ese modelo. La potencia por sí sola no establece seguridad ni superioridad clínica.',
  },
  'Interacciones y seguridad': {
    detail: 'Una interacción puede cambiar la concentración o modificar la respuesta a una concentración similar. La inhibición de una vía metabólica puede elevar la exposición a un sustrato; la inducción puede reducirla. La dirección y relevancia dependen del fármaco, sus metabolitos y las condiciones de uso.',
    reasoning: 'En el ejemplo la concentración de A no cambia, pero la sedación aumenta al añadir B. El dato apunta a una interacción sobre el efecto. Para una evaluación real se necesitan productos concretos, dosis, tiempos y antecedentes.',
  },
  'Curvas de concentración': {
    detail: 'La AUC aproxima la exposición total durante un intervalo. Cmax describe el máximo observado y Tmax su momento. La forma de la curva depende de absorción y eliminación. Comparar productos exige considerar dosis, diseño del estudio y variabilidad.',
    reasoning: 'A puede alcanzar un máximo más alto que B y aun así tener un área similar si su curva desciende antes. Para estimar el área se necesitan varios puntos de concentración y tiempo.',
  },
  'Receptores y potencia': {
    detail: 'La concentración efectiva media se usa para describir potencia en un ensayo. La eficacia se relaciona con el efecto máximo que puede producirse en ese sistema. Una curva puede desplazarse sin que cambie su máximo. Las comparaciones requieren el mismo efecto y condiciones experimentales.',
    reasoning: 'Si A logra un efecto de referencia con 2 unidades y B con 8, la razón de concentraciones es 8/2 = 4. A es más potente para ese efecto en el ensayo; el dato no determina dosis clínicas.',
  },
  'Sistema nervioso central': {
    detail: 'Los receptores y circuitos del sistema nervioso participan en alerta, dolor y movimiento. Los sedantes pueden disminuir la actividad del sistema nervioso; algunos analgésicos también producen depresión respiratoria. La combinación de depresores aumenta riesgos y exige evaluación profesional.',
    reasoning: 'Una persona hipotética tiene dos tratamientos sedantes registrados. La revisión comienza identificando ambos principios activos y el contexto. La ausencia de síntomas en un momento no descarta riesgo posterior.',
  },
  'Sistema digestivo': {
    detail: 'La secreción ácida depende de señales y de la bomba de protones de las células parietales. Los inhibidores de esa bomba reducen la secreción. Otros grupos modifican motilidad o neutralizan ácido ya presente. Sus objetivos y condiciones de uso son distintos.',
    reasoning: 'Un modelo compara reducir producción de ácido y neutralizar ácido presente. Las acciones ocurren en etapas diferentes. No se puede inferir intercambiabilidad a partir de que ambos se relacionen con síntomas similares.',
  },
  'Antibacterianos y resistencia': {
    detail: 'La resistencia puede surgir por cambios en blancos, inactivación del fármaco o menor concentración intracelular. Las pruebas de susceptibilidad aplican criterios definidos para un microorganismo y un agente. El resultado requiere interpretación junto con el sitio y contexto de infección.',
    reasoning: 'Un informe ficticio muestra susceptibilidad para A y resistencia para B. El resultado corresponde al aislamiento estudiado. No permite elegir tratamiento sin valoración clínica y criterios vigentes.',
  },
  'Dolor y analgesia': {
    detail: 'Los AINE disminuyen la síntesis de prostaglandinas mediante inhibición de ciclooxigenasas. Las prostaglandinas participan también en funciones gastrointestinales y renales. El riesgo depende de exposición, antecedentes y tratamientos concomitantes. Deben revisarse duplicaciones de principio activo.',
    reasoning: 'Dos productos de marcas diferentes contienen el mismo principio activo. Sumar ambos sin identificar la duplicación puede aumentar exposición. Se revisan etiquetas y se consulta al profesional responsable.',
  },
  'Farmacología renal': {
    detail: 'La filtración glomerular actúa sobre la fracción filtrable; secreción y reabsorción tubular también modifican la eliminación. El aclaramiento es un volumen aparente depurado por unidad de tiempo. Las estimaciones de función renal tienen supuestos y no son equivalentes en todas las situaciones.',
    reasoning: 'Si disminuye la eliminación de un fármaco que depende del riñón, su exposición puede aumentar. Para decidir un ajuste se necesitan datos específicos del producto, función renal y evaluación profesional.',
  },
  'Farmacología endocrina': {
    detail: 'La insulina facilita utilización y almacenamiento de nutrientes. Las formulaciones se distinguen por perfil temporal, concentración y dispositivo. Los cambios de presentación requieren verificar las instrucciones autorizadas. El almacenamiento en uso puede variar entre productos.',
    reasoning: 'Dos plumas indican el mismo principio activo y distintas concentraciones. Se identifican las presentaciones y sus instrucciones antes de cualquier sustitución. El nombre compartido no demuestra equivalencia de uso.',
  },
  'Interacciones cardiovasculares': {
    detail: 'Un AINE puede afectar la regulación de perfusión renal mediada por prostaglandinas. Un IECA modifica la respuesta del sistema renina-angiotensina y un diurético influye en el volumen. La combinación puede aumentar el riesgo de lesión renal aguda, especialmente según condiciones individuales.',
    reasoning: 'En un caso ficticio aparecen los tres grupos. Se identifica la alerta y se comunica al profesional. El riesgo no equivale a un diagnóstico ni autoriza suspender o modificar por cuenta propia.',
  },
  'Farmacocinética pediátrica': {
    detail: 'La maduración modifica composición corporal, función renal y metabolismo. Una expresión en mg/kg/día indica total diario por peso; mg/kg/toma indica cantidad por administración. La concentración de la presentación permite convertir masa a volumen. Los límites por edad y producto requieren verificación independiente.',
    reasoning: 'En el ejercicio matemático, 12 mg/kg/día × 10 kg = 120 mg/día. Si el enunciado establece tres tomas iguales, 120/3 = 40 mg por toma. La operación no valida la pauta para una persona.',
  },
  'Farmacogenética': {
    detail: 'Variantes en enzimas y transportadores pueden modificar exposición. Variantes en blancos pueden influir en respuesta. La interpretación depende de la evidencia para cada par gen-fármaco, otros tratamientos y condiciones individuales.',
    reasoning: 'Dos personas con el mismo genotipo reciben tratamientos concomitantes distintos. Sus exposiciones pueden diferir. Una variante no establece por sí sola una recomendación de dosis.',
  },
  'Lectura crítica de evidencia': {
    detail: 'El riesgo absoluto es la proporción de personas con un evento en un período. La diferencia absoluta resta riesgos entre grupos. La reducción relativa divide esa diferencia por el riesgo inicial. Deben considerarse incertidumbre, población, seguimiento y efectos adversos.',
    reasoning: 'En 100 personas por grupo, 10 eventos frente a 8 equivalen a una diferencia de 2 puntos porcentuales. La reducción relativa es 2/10 = 20 %. Ambas medidas describen el mismo ejemplo ficticio.',
  },
  'Sistema nervioso autónomo': {
    detail: 'Los receptores muscarínicos responden a acetilcolina en órganos efectores. Los beta1 participan en la regulación cardiaca y los beta2 en la relajación de músculo liso bronquial. La selectividad de un fármaco es relativa y puede variar con la exposición.',
    reasoning: 'Si un modelo activa beta1 en el corazón, se espera un cambio en la señal cardiaca. Para predecir efectos en bronquios se necesitan datos sobre beta2 y sobre la exposición al agente.',
  },
  'Sistema cardiovascular': {
    detail: 'Los diuréticos modifican la excreción de sodio y agua. Los inhibidores de la enzima convertidora de angiotensina modifican la formación de angiotensina II. Los bloqueadores de canales de calcio tienen efectos que dependen del tipo de agente y del tejido.',
    reasoning: 'Una reducción de presión puede resultar de cambios en volumen o resistencia. Para distinguirlos se revisan el mecanismo del producto, el contexto y las mediciones pertinentes.',
  },
  'Inflamación y analgésicos': {
    detail: 'Las prostaglandinas participan en sensibilización al dolor, protección de mucosa y regulación renal. Los AINE inhiben ciclooxigenasas en distinto grado. La exposición, edad, antecedentes y medicamentos concomitantes influyen en el riesgo.',
    reasoning: 'En un caso con antecedente de sangrado digestivo, una alerta sobre AINE requiere revisión profesional. El mecanismo explica el riesgo potencial; no establece que el evento vaya a ocurrir.',
  },
  'Antimicrobianos y resistencia': {
    detail: 'Los antibacterianos pueden interferir con la pared, los ribosomas o la síntesis de ácidos nucleicos bacterianos. La resistencia pertenece al microorganismo. La exposición puede seleccionar variantes resistentes presentes en una población.',
    reasoning: 'Un resultado de susceptibilidad se refiere al aislamiento y al agente evaluados. La elección clínica necesita además el sitio de infección, la exposición alcanzable y la guía vigente.',
  },
  'Regulación endocrina': {
    detail: 'La insulina es una señal hormonal que facilita la utilización de glucosa en ciertos tejidos y reduce la producción hepática de glucosa. Las formulaciones presentan perfiles temporales diferentes. La concentración y el dispositivo forman parte de la identificación del producto.',
    reasoning: 'Dos plumas pueden compartir principio activo y diferir en concentración. Se cotejan etiqueta, dispositivo y folleto autorizado antes de una revisión profesional del cambio.',
  },
  'Respiratorio y vías': {
    detail: 'Los agonistas beta2 pueden relajar músculo liso bronquial. Los corticosteroides inhalados reducen señales inflamatorias mediante regulación de expresión génica. La fracción que llega a las vías aéreas depende del dispositivo y de la técnica.',
    reasoning: 'Un cambio de inhalador exige revisar sus instrucciones específicas. El nombre del principio activo por sí solo no demuestra que la técnica o el depósito sean iguales.',
  },
  'Farmacovigilancia': {
    detail: 'Una sospecha de reacción adversa se describe con cronología, producto, manifestaciones y tratamientos concomitantes. La asociación temporal es una señal para evaluar. El canal de notificación y los datos requeridos se consultan en el sistema oficial vigente.',
    reasoning: 'Si una manifestación aparece después de iniciar un producto, se registra el tiempo y se consideran otras causas. La notificación permite estudiar señales y no demuestra causalidad individual.',
  },
};
