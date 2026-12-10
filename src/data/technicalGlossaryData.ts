export interface GlossaryTerm {
  id: string;
  term: string;
  category: 'Farmacología' | 'Farmacotecnia' | 'Legislación Chilena' | 'Almacenamiento y BPD' | 'Seguridad del Paciente';
  shortDef: string;
  fullDef: string;
  clinicalExample: string;
  regulatoryRef?: string;
  tensRole: string;
  tags: string[];
}

export const TECHNICAL_GLOSSARY: GlossaryTerm[] = [
  // 1. FARMACOLOGÍA & FARMACOCINÉTICA
  {
    id: 'ladme',
    term: 'LADME (Sistema Cinético)',
    category: 'Farmacología',
    shortDef: 'Acrónimo de las 5 etapas del tránsito de un fármaco en el organismo: Liberación, Absorción, Distribución, Metabolismo y Excreción.',
    fullDef: 'Modelo farmacocinético fundamental que describe el ciclo temporal y cuantitativo de un principio activo desde su administración hasta su eliminación total del organismo humano. Determina la concentración plasmática y la duración del efecto terapéutico.',
    clinicalExample: 'Al administrar Paracetamol con alimentos ricos en grasas, la fase de Absorción se enlentece, retrasando el alivio del dolor aunque la biodisponibilidad final no varíe.',
    regulatoryRef: 'Guía de Farmacocinética Clínica ISP',
    tensRole: 'Orientar al paciente si el fármaco debe ingerirse en ayunas o con alimentos para no alterar la Liberación o Absorción.',
    tags: ['farmacocinética', 'absorción', 'metabolismo', 'excreción']
  },
  {
    id: 'biodisponibilidad',
    term: 'Biodisponibilidad (F)',
    category: 'Farmacología',
    shortDef: 'Fracción y velocidad a la que la dosis de fármaco inalterado alcanza la circulación sistémica.',
    fullDef: 'Parámetro farmacocinético clave expresado en porcentaje (o fracción de 0 a 1). La vía intravenosa posee por definición un 100% (F=1.0), mientras que la vía oral suele tener una fracción menor debido a absorción incompleta o efecto de primer paso.',
    clinicalExample: 'La Amoxicilina tiene una biodisponibilidad oral de ~80% que no se altera significativamente con los alimentos, a diferencia de la Ampicilina oral (~40%).',
    regulatoryRef: 'Norma Técnica N° 131 ISP (Estudios de Biodisponibilidad y Bioequivalencia)',
    tensRole: 'Comprender por qué dosis orales y parenterales no siempre son numéricamente idénticas en diferentes fármacos.',
    tags: ['biodisponibilidad', 'fracción', 'circulación sistémica', 'cinética']
  },
  {
    id: 'bioequivalencia',
    term: 'Bioequivalencia (BE)',
    category: 'Legislación Chilena',
    shortDef: 'Demostración científica de que dos formulaciones con el mismo principio activo no difieren en biodisponibilidad.',
    fullDef: 'Condición técnica avalada por el Instituto de Salud Pública (ISP) que certifica que un medicamento genérico o de marca similar alcanza las mismas concentraciones en sangre a la misma velocidad que el innovador de referencia, garantizando igual eficacia y seguridad.',
    clinicalExample: 'Metformina 850 mg Bioequivalente (rotulada con franja amarilla oficial) puede intercambiarse legalmente por Glucophage 850 mg.',
    regulatoryRef: 'Ley N° 20.724 (Ley de Fármacos I) y D.S. N° 3/2010 MINSAL',
    tensRole: 'Informar al paciente sobre las alternativas bioequivalentes disponibles en farmacia con sello amarillo obligatorio.',
    tags: ['bioequivalencia', 'isp', 'intercambiabilidad', 'franja amarilla']
  },
  {
    id: 'vida-media',
    term: 'Vida Media Plasmática (t½)',
    category: 'Farmacología',
    shortDef: 'Tiempo necesario para que la concentración plasmática de un fármaco se reduzca al 50%.',
    fullDef: 'Constante biológica que determina el intervalo de dosificación (posología). Un fármaco tarda aproximadamente entre 4 y 5 vidas medias en eliminarse casi por completo del organismo o en alcanzar el estado de equilibrio estacionario (steady-state).',
    clinicalExample: 'El Diazepam tiene un metabolito con t½ de hasta 100 horas (riesgo de acumulación y caídas en adultos mayores), mientras que el Midazolam tiene un t½ de 2 horas.',
    regulatoryRef: 'Formulario Nacional de Medicamentos',
    tensRole: 'Reforzar el estricto cumplimiento del horario de tomas en antimicrobianos para evitar que la concentración caiga por debajo de la CIM.',
    tags: ['t1/2', 'posología', 'eliminación', 'concentración']
  },
  {
    id: 'ventana-terapeutica',
    term: 'Ventana / Margen Terapéutico',
    category: 'Farmacología',
    shortDef: 'Rango de concentraciones plasmáticas comprendido entre la dosis mínima eficaz y la dosis mínima tóxica.',
    fullDef: 'Espacio de seguridad farmacológica. Fármacos de "estrecho margen terapéutico" (NTI - Narrow Therapeutic Index) requieren monitorización rigurosa de niveles plasmáticos porque pequeñas variaciones de dosis pueden provocar toxicidad severa o ineficacia.',
    clinicalExample: 'Digoxina (margen terapéutico estrecho interpretado según indicación y protocolo clínico), Litio (0.6 a 1.2 mEq/L) y Fenitoína poseen estrecho margen y riesgo de toxicidad mortal ante errores posológicos.',
    regulatoryRef: 'Guía de Medicamentos de Alto Riesgo ISMP / MINSAL',
    tensRole: 'Doble chequeo riguroso en la preparación y dispensación de fármacos NTI; jamás alterar miligramos ni presentaciones.',
    tags: ['toxicidad', 'dosis', 'seguridad', 'monitorización']
  },
  {
    id: 'efecto-primer-paso',
    term: 'Efecto de Primer Paso Hepático',
    category: 'Farmacología',
    shortDef: 'Metabolización previa en hígado y pared intestinal de un fármaco absorbido por vía oral antes de alcanzar la circulación.',
    fullDef: 'Fenómeno biológico en el cual los fármacos administrados por vía enteral son absorbidos por el sistema venoso portal y metabolizados intensamente por enzimas del citocromo P450 en el hígado, reduciendo drásticamente la cantidad de fármaco activo que llega a la circulación sistémica.',
    clinicalExample: 'La Nitroglicerina sufre más del 90% de primer paso oral, por lo que debe administrarse por vía sublingual o transdérmica para actuar en una crisis de angina.',
    regulatoryRef: 'Farmacología Básica y Clínica',
    tensRole: 'Explicar a los usuarios que los comprimidos sublinguales nunca deben tragarse con agua.',
    tags: ['hígado', 'cyp450', 'vía sublingual', 'absorción']
  },
  {
    id: 'sinergismo-antagonismo',
    term: 'Sinergismo y Antagonismo',
    category: 'Farmacología',
    shortDef: 'Interacciones farmacodinámicas donde el efecto combinado se potencia (sinergismo) o se bloquea (antagonismo).',
    fullDef: 'El sinergismo de suma o potenciación ocurre cuando dos fármacos actúan juntos superando el efecto individual (ej. Sulfametoxazol + Trimetoprima). El antagonismo se produce cuando un fármaco atenúa o inhibe la acción de otro sobre su receptor.',
    clinicalExample: 'Sinergismo tóxico depresor: Benzodiazepinas + Alcohol / Opioides (riesgo de paro cardiorrespiratorio). Antagonismo terapéutico: Naloxona revirtiendo intoxicación por Morfina.',
    regulatoryRef: 'Base de Datos de Interacciones Clínicas ISP',
    tensRole: 'Detectar combinaciones contraindicadas en la orden médica antes de despachar medicamentos sedantes o analgésicos centrales.',
    tags: ['interacciones', 'receptores', 'toxicidad', 'potenciación']
  },
  {
    id: 'ram',
    term: 'Reacción Adversa a Medicamentos (RAM)',
    category: 'Seguridad del Paciente',
    shortDef: 'Cualquier respuesta nociva y no intencionada a un medicamento que ocurre a dosis normalmente usadas en el ser humano.',
    fullDef: 'Efecto no deseado asociado al uso farmacológico. Se clasifican según Rawlins y Thompson en Tipo A (predecibles, dependientes de dosis) y Tipo B (inmunoalérgicas, idiosincráticas, impredecibles). Toda sospecha de RAM grave en Chile debe notificarse obligatoriamente.',
    clinicalExample: 'Aparición de tos seca con Enalapril (Tipo A por bradicinina) o Síndrome de Stevens-Johnson por Carbamazepina (Tipo B grave).',
    regulatoryRef: 'Norma Técnica N° 140 de Farmacovigilancia y Portal RED-RAM del ISP',
    tensRole: 'Pesquisar manifestaciones adversas reportadas por pacientes y registrar el reporte interno para el Químico Farmacéutico.',
    tags: ['farmacovigilancia', 'red-ram', 'isp', 'seguridad']
  },

  // 2. FARMACOTECNIA & RECETARIO MAGISTRAL
  {
    id: 'api-excipiente',
    term: 'Principio Activo (IFA / API) vs Excipiente',
    category: 'Farmacotecnia',
    shortDef: 'Sustancia farmacológicamente activa responsable del efecto curativo frente a sustancias inactivas que facilitan su administración.',
    fullDef: 'El IFA (Ingrediente Farmacéutico Activo) produce la respuesta terapéutica. Los excipientes son vehículos o adyuvantes fisiológicamente inertes (aglutinantes, desintegrantes, conservantes, saborizantes) que dan forma, estabilidad, biodisponibilidad y palatabilidad a la forma farmacéutica.',
    clinicalExample: 'En un jarabe infantil de Ibuprofeno: el Ibuprofeno es el API; la glicerina, xantana, benzoato de sodio y saborizante a frutilla son los excipientes.',
    regulatoryRef: 'Decreto Supremo N° 3/2010 Reglamento del Sistema Nacional de Medicamentos',
    tensRole: 'Revisar excipientes con advertencia especial (ej. lactosa en intolerantes, azúcar en diabéticos, colorante tartrazina en alérgicos).',
    tags: ['principio activo', 'excipientes', 'farmacotecnia', 'fórmulas']
  },
  {
    id: 'receta-magistral',
    term: 'Preparado Magistral',
    category: 'Farmacotecnia',
    shortDef: 'Fórmula farmacéutica elaborada en el recetario de farmacia para un paciente individual según prescripción médica.',
    fullDef: 'Medicamento individualizado preparado de manera extemporánea por o bajo la supervisión de un Químico Farmacéutico, destinado a un paciente específico que no dispone de una forma comercial adecuada (por dosificación pediátrica, alergia a excipientes o combinación específica).',
    clinicalExample: 'Cápsulas de Propranolol 2 mg para paciente neonato con hemangioma infantil o pomada dermatológica con Ácido Salicílico 5% en Vaselina.',
    regulatoryRef: 'Decreto Supremo N° 79/2010 (Reglamento de Recetarios de Farmacia) y D.S. N° 466',
    tensRole: 'Asistir en el pesado de precisión con balanza analítica, rotulación y conservación del preparado magistral.',
    tags: ['magistral', 'recetario', 'd.s. 79', 'dosificación individual']
  },
  {
    id: 'suspension-vs-solucion',
    term: 'Suspensión vs Solución Oral',
    category: 'Farmacotecnia',
    shortDef: 'Dispersión homogénea a nivel molecular (solución) versus sistema bifásico heterogéneo con partículas suspendidas (suspensión).',
    fullDef: 'En la solución, el soluto está completamente disuelto en el solvente (líquido transparente, no decanta). En la suspensión, el fármaco insoluble está disperso en un vehículo viscoso; con el tiempo sedimenta y requiere resuspensión mecánica por agitación antes de dosificar.',
    clinicalExample: 'Amoxicilina polvo para suspensión: si no se agita vigorosamente antes de administrar, las primeras dosis estarán subdosificadas y las últimas concentradas de manera tóxica.',
    regulatoryRef: 'Farmacopea Chilena y Farmacopea USP',
    tensRole: 'Educar fundamentalmente al tutor sobre "Agitar vigorosamente antes de cada uso" al entregar suspensiones antibióticas.',
    tags: ['solución', 'suspensión', 'homogeneidad', 'agitación']
  },
  {
    id: 'trituracion-tamizado',
    term: 'Trituración y Tamizado',
    category: 'Farmacotecnia',
    shortDef: 'Operaciones básicas de reducción del tamaño de partícula y selección por malla para garantizar mezcla uniforme.',
    fullDef: 'La trituración mecánica (en mortero o molino) disminuye el diámetro de partículas sólidas. El tamizado separa las partículas por tamaño a través de mallas normalizadas para lograr granulometría homogénea, esencial para que el polvo no se disgregue por densidad al envasar cápsulas.',
    clinicalExample: 'Homogeneización geométrica en mortero de porcelana de óxido de zinc micronizado con almidón para pastas dérmicas.',
    regulatoryRef: 'Manual de Buenas Prácticas de Recetario Magistral ISP',
    tensRole: 'Ejecutar la dilución geométrica de principios activos potentes para evitar variaciones de dosis entre cápsulas magistrales.',
    tags: ['mortero', 'tamiz', 'granulometría', 'recetario']
  },
  {
    id: 'emulsion',
    term: 'Emulsión (O/W y W/O)',
    category: 'Farmacotecnia',
    shortDef: 'Sistema termodinámicamente inestable formado por dos fases líquidas inmiscibles unidas mediante un agente emulgente.',
    fullDef: 'Dispersión de microgotas de una fase (fase interna) dentro de otra (fase continua). Las O/W (óleo en agua) son lavables y no grasas (cremas cosméticas); las W/O (agua en óleo) son emolientes y oclusivas (pomadas hidrófobas y cremas ricas en lípidos).',
    clinicalExample: 'Cremas de Betametasona base O/W para lesiones eccematosas exudativas vs ungüentos W/O para placas psoriasicas queratósicas secas.',
    regulatoryRef: 'Tecnología Farmacéutica',
    tensRole: 'Verificar la ausencia de coalescencia o separación de fases (quiebre de emulsión) antes de dispensar preparados dermatológicos.',
    tags: ['emulsión', 'crema', 'ungüento', 'emulgente']
  },

  // 3. LEGISLACIÓN SANITARIA CHILENA
  {
    id: 'codigo-sanitario-129',
    term: 'Código Sanitario (DFL N° 725 - Art. 129)',
    category: 'Legislación Chilena',
    shortDef: 'Norma que define a las farmacias como centros de salud asistenciales bajo la dirección de un Químico Farmacéutico.',
    fullDef: 'Cuerpo normativo madre del derecho sanitario en Chile. El Artículo 129 consagra que las farmacias son centros de salud encargados de la dispensación responsable, custodia de productos farmacéuticos y farmacovigilancia, debiendo contar permanentemente con un Director Técnico durante su horario de atención.',
    clinicalExample: 'Una farmacia no puede abrir al público si el Director Técnico o su reemplazante legal habilitado no se encuentra presente en el recinto.',
    regulatoryRef: 'DFL N° 725/1967 Libro VI del Código Sanitario',
    tensRole: 'Comprender que la labor técnica está siempre bajo la supervisión directa del Químico Farmacéutico DT.',
    tags: ['código sanitario', 'dfl 725', 'centro de salud', 'director técnico']
  },
  {
    id: 'decreto-466',
    term: 'Decreto Supremo N° 466 (MINSAL)',
    category: 'Legislación Chilena',
    shortDef: 'Reglamento de Farmacias, Droguerías, Almacenes Farmacéuticos, Botiquines y Depósitos Autorizados.',
    fullDef: 'Decreto reglamentario fundamental de 1984 que fija los requisitos de instalación, infraestructura, petitorio mínimo de medicamentos, condiciones higiénicas, fraccionamiento, turnos de urgencia y obligaciones del personal técnico y profesional.',
    clinicalExample: 'Cumplimiento del Petitorio Mínimo Obligatorio exigido por SEREMI/ISP que toda farmacia comunitaria debe mantener en stock.',
    regulatoryRef: 'D.S. N° 466 de 1984 Ministerio de Salud',
    tensRole: 'Conocer las áreas reglamentarias de la farmacia (despacho, almacenamiento, cuarentena, cadena de frío y archivo de recetas).',
    tags: ['d.s. 466', 'minsal', 'reglamento', 'petitorio mínimo']
  },
  {
    id: 'decretos-404-405',
    term: 'D.S. N° 404 y D.S. N° 405 (Estupefacientes y Psicotrópicos)',
    category: 'Legislación Chilena',
    shortDef: 'Reglamentos para el control estricto de estupefacientes (Lista I) y productos psicotrópicos (Listas II, III y IV).',
    fullDef: 'Normativa sanitaria que regula la importación, elaboración, custodia y dispensación de sustancias con potencial adictivo. D.S. 404 rige estupefacientes (ej. Morfina, Metadona, Fentanilo) mediante Receta Cheque Oficial. D.S. 405 rige psicotrópicos (ej. Clonazepam, Metilfenidato) mediante Receta Retenida con control de stock.',
    clinicalExample: 'Custodia obligatoria en mueble con llave y registro exacto por caja/comprimido en el Libro Oficial de Control de Psicotrópicos foliado.',
    regulatoryRef: 'D.S. 404/1983 y D.S. 405/1983 MINSAL',
    tensRole: 'Apoyar el conteo físico de unidades y jamás entregar un psicotrópico o estupefaciente sin la retención legal de la receta autorizada.',
    tags: ['psicotrópicos', 'estupefacientes', 'd.s. 404', 'd.s. 405', 'receta cheque']
  },
  {
    id: 'receta-cheque',
    term: 'Receta Cheque (RCh)',
    category: 'Legislación Chilena',
    shortDef: 'Formulario gráfico oficial impreso por el MINSAL con serie única para la prescripción de estupefacientes y psicotrópicos Lista II.',
    fullDef: 'Documento legal de máximo rigor, foliado con talón intransferible. Válido por 30 días corridos desde su emisión en todo Chile. Requiere RUT del prescriptor, RUT y domicilio del paciente, firma manuscrita y cédula de identidad del adquirente con comprobante de entrega en farmacia.',
    clinicalExample: 'Prescripción de Morfina 30 mg o Metilfenidato 10 mg; si la fecha de emisión supera los 30 días, la receta caduca legalmente.',
    regulatoryRef: 'Art. 23 D.S. N° 404 y Art. 25 D.S. N° 405',
    tensRole: 'Verificar la vigencia de 30 días y exigir la cédula de identidad física del comprador al momento del expendio.',
    tags: ['receta cheque', 'minsal', '30 días', 'control legal']
  },
  {
    id: 'receta-retenida',
    term: 'Receta Retenida (RR)',
    category: 'Legislación Chilena',
    shortDef: 'Prescripción médica que queda archivada físicamente en la farmacia para justificar el expendio y saldos.',
    fullDef: 'Condición de venta en Chile dividida en dos regímenes: (1) Con control de saldo en libro oficial (ej. Benzodiazepinas Lista IV como Alprazolam, Diazepam); (2) Sin control de saldo numérico diario pero con archivo obligatorio por 1 a 2 años (ej. Antibióticos sistémicos y corticoides orales).',
    clinicalExample: 'Dispensación de Ciprofloxacino o Amoxicilina: la farmacia debe retener la receta médica para evitar automedicación y resistencia bacteriana.',
    regulatoryRef: 'D.S. N° 466 (Art. 21, 32 y 34-38) y Condición de Venta ISP para Antimicrobianos',
    tensRole: 'Estampar timbre de despacho (con fecha, nombre de farmacia y cantidad entregada) y archivar correlativamente la receta.',
    tags: ['receta retenida', 'antibióticos', 'control de stock', 'timbre']
  },
  {
    id: 'ley-farmacos-20724',
    term: 'Ley N° 20.724 (Ley de Fármacos I)',
    category: 'Legislación Chilena',
    shortDef: 'Modificación del Código Sanitario que prohibió incentivos por venta ("canela") y ordenó prescripción por DCI.',
    fullDef: 'Hito legal promulgado en 2014 que prohibió tajantemente a cadenas y farmacias otorgar comisiones o incentivos a los auxiliares y técnicos por despachar marcas determinadas ("canela", Art. 100). Impuso además la exhibición obligatoria de listas de precios y la prescripción por Denominación Común Internacional (DCI).',
    clinicalExample: 'Sanción legal grave por sugerir un cambio de marca comercial con base en premios económicos internos del local.',
    regulatoryRef: 'Ley N° 20.724 y Código Sanitario Art. 100',
    tensRole: 'Guiar al usuario con objetividad técnico-sanitaria sin sesgo comercial, respetando su autonomía y economía.',
    tags: ['ley de fármacos', 'canela', 'dci', 'artículo 100']
  },
  {
    id: 'ley-cenabast-21198',
    term: 'Ley N° 21.198 (Ley Cenabast)',
    category: 'Legislación Chilena',
    shortDef: 'Intermediación de medicamentos por Cenabast para farmacias privadas con Precio Máximo de Venta al Público (PVP).',
    fullDef: 'Cuerpo legal que faculta a la Central de Abastecimiento (Cenabast) a intermediar la provisión de medicamentos a farmacias privadas, cadenas e independientes, estableciendo un límite máximo vinculante al precio de venta para el usuario final (PVP Cenabast) y garantizando acceso a menor costo.',
    clinicalExample: 'Dispensación de Eutirox o Losartán bajo convenio Cenabast a una fracción de su precio de mercado habitual.',
    regulatoryRef: 'Ley N° 21.198 y Resoluciones Tarifarias Cenabast / MINSAL',
    tensRole: 'Informar al usuario de la existencia de productos con convenio Cenabast y respetar el precio regulado sin recargos.',
    tags: ['cenabast', 'ley 21.198', 'precio máximo', 'pvp', 'ahorro']
  },
  {
    id: 'receta-electronica-ds29',
    term: 'Receta Médica Electrónica (D.S. N° 29/2021)',
    category: 'Legislación Chilena',
    shortDef: 'Prescripción digital con Firma Electrónica Avanzada (FEA) conforme a la Ley N° 19.799.',
    fullDef: 'Reglamento del Ministerio de Salud que norma la emisión, transmisión y dispensación de recetas médicas generadas en plataformas informáticas acreditadas. Exige Firma Electrónica Avanzada (FEA) para medicamentos controlados (receta retenida y cheque), validación de identidad del prescriptor en el RPI y registro de dispensa en línea para evitar duplicaciones.',
    clinicalExample: 'Validación en mostrador de una receta digital de Clonazepam mediante lectura de código QR y firma FEA en repositorio autorizado.',
    regulatoryRef: 'Decreto Supremo N° 29/2021 MINSAL y Ley N° 19.799',
    tensRole: 'Verificar la validez de la FEA y registrar el consumo de la receta en el sistema para inhabilitar su reutilización.',
    tags: ['receta electrónica', 'fea', 'd.s. 29', 'firma avanzada', 'trazabilidad']
  },
  {
    id: 'almacen-farmaceutico',
    term: 'Almacén Farmacéutico',
    category: 'Legislación Chilena',
    shortDef: 'Establecimiento sanitario rural o comunal a cargo de un Práctico de Farmacia supervisado por un Químico Farmacéutico.',
    fullDef: 'Establecimiento farmacéutico autorizado por la SEREMI de Salud para operar en comunas o localidades rurales que carecen de farmacias formales instaladas. Está facultado para expender medicamentos de venta directa y un petitorio acotado de productos con receta simple; no puede elaborar preparados magistrales ni expender estupefacientes.',
    clinicalExample: 'Dispensación de analgésicos y antibióticos básicos en un almacén farmacéutico de una localidad cordillerana aislada.',
    regulatoryRef: 'D.S. N° 466 Artículos 53 al 62',
    tensRole: 'Diferenciar las atribuciones operativas y el petitorio restringido de un almacén frente a una farmacia comunitaria integral.',
    tags: ['almacén farmacéutico', 'práctico', 'rural', 'petitorio acotado', 'd.s. 466']
  },
  {
    id: 'medicamento-biosimilar',
    term: 'Medicamento Biológico y Biosimilar',
    category: 'Legislación Chilena',
    shortDef: 'Productos biocomparables complejos no intercambiables automáticamente en mostrador sin autorización médica.',
    fullDef: 'Los medicamentos biológicos son macromoléculas sintetizadas por células vivas. Un biosimilar demuestra equivalencia en calidad, eficacia y seguridad con el innovador mediante estudios de biocomparabilidad. En Chile, la normativa del ISP establece que los biosimilares NO gozan de intercambiabilidad automática en el mesón de la farmacia, requiriendo prescripción médica explícita.',
    clinicalExample: 'Insulina Glargina biosimilar: no se puede sustituir la marca prescrita por otra formulación biosimilar sin una nueva receta o autorización expresa del endocrinólogo.',
    regulatoryRef: 'Norma Técnica de Productos Biológicos y Biosimilares del ISP',
    tensRole: 'Respetar rigurosamente la marca prescrita en fármacos biológicos y jamás sustituir sin prescripción médica formal.',
    tags: ['biológico', 'biosimilar', 'biocomparable', 'isp', 'no intercambiable']
  },
  {
    id: 'fraccionamiento',
    term: 'Fraccionamiento de Medicamentos',
    category: 'Legislación Chilena',
    shortDef: 'Procedimiento de entrega de la cantidad exacta prescrita de unidades posológicas a partir de envases clínicos.',
    fullDef: 'Autorización legal para farmacias acondicionadas con módulo de fraccionamiento que permite desempacar envases clínicos hospitalarios y entregar el número exacto de comprimidos recetados en un envase secundario con rotulado obligatorio (lote, vencimiento, DCI, posología).',
    clinicalExample: 'Entregar exactamente 14 comprimidos de Levofloxacino para 7 días de tratamiento sin obligar al paciente a pagar una caja de 20.',
    regulatoryRef: 'Reglamento de Fraccionamiento D.S. N° 1/2010 MINSAL',
    tensRole: 'Realizar el acondicionamiento higiénico del blíster sin alterar el alveolo primario ni cortar las leyendas de lote y vencimiento.',
    tags: ['fraccionamiento', 'envase clínico', 'dosis exacta', 'ahorro']
  },

  // 4. ALMACENAMIENTO, CADENA DE FRÍO & BPD
  {
    id: 'cadena-frio',
    term: 'Cadena de Frío (2°C a 8°C)',
    category: 'Almacenamiento y BPD',
    shortDef: 'Sistema logístico ininterrumpido que mantiene medicamentos termolábiles en rango estricto de refrigeración.',
    fullDef: 'Conjunto de medios operacionales y equipos frigoríficos que aseguran que los productos biológicos, vacunas, insulinas y colirios termolábiles se conserven entre +2.0°C y +8.0°C desde su fabricación hasta su administración, previniendo la desnaturalización de proteínas.',
    clinicalExample: 'Una caja de Insulina Glargina que se congela a -1°C pierde irreversiblemente su estructura cuaternaria y debe desecharse.',
    regulatoryRef: 'Norma Técnica N° 147 del ISP / OMS Technical Report Series',
    tensRole: 'Registrar diariamente (mañana y tarde) la temperatura del termohigrómetro calibrado en la planilla oficial de la farmacia.',
    tags: ['cadena de frío', '2 a 8 grados', 'insulina', 'termohigrómetro']
  },
  {
    id: 'excursion-termica',
    term: 'Excursión Térmica y Cuarentena de Frío',
    category: 'Almacenamiento y BPD',
    shortDef: 'Desviación fuera del rango de +2°C a +8°C que exige cuarentena inmediata y evaluación técnica documentada.',
    fullDef: 'Cualquier desviación no programada de la temperatura de almacenamiento en productos termolábiles. La Norma Técnica N° 147 prohíbe asumir la estabilidad del fármaco. Exige mantener el refrigerador cerrado, verificar el registro del data logger, aislar los productos en cuarentena preventiva ("NO DISPENSAR") y solicitar al titular del registro sanitario / ISP los datos de degradación antes de definir su liberación o descarte.',
    clinicalExample: 'Falla eléctrica de 6 horas donde el refrigerador subió a 14°C: las vacunas e insulinas se aíslan en cuarentena con rótulo de alerta hasta resolución formal del Químico Farmacéutico.',
    regulatoryRef: 'Norma Técnica N° 147 ISP (Buenas Prácticas de Almacenamiento y Distribución)',
    tensRole: 'Activar el plan de contingencia de frío, rotular de inmediato la cuarentena y jamás dispensar sin autorización escrita del DT.',
    tags: ['excursión térmica', 'data logger', 'cuarentena preventiva', 'norma 147', 'biológicos']
  },
  {
    id: 'fefo-fifo',
    term: 'FEFO vs FIFO (Gestión de Stock)',
    category: 'Almacenamiento y BPD',
    shortDef: 'Reglas de rotación de inventario: First Expired, First Out (Primero en vencer, primero en salir).',
    fullDef: 'FEFO prioriza la salida del lote con fecha de caducidad más próxima, independientemente de cuándo ingresó a la bodega. FIFO (First In, First Out) prioriza el lote que llegó primero. En farmacia, la regla mandatoria para productos farmacéuticos es siempre FEFO.',
    clinicalExample: 'Llegó hoy un lote de Paracetamol con vencimiento 12/2026; en estantería hay un lote que vence en 06/2025: debe colocarse al frente el de 06/2025.',
    regulatoryRef: 'Manual de Buenas Prácticas de Almacenamiento y Distribución (BPA/BPD) ISP',
    tensRole: 'Alinear físicamente los medicamentos en estantes con la fecha más próxima visible al frente durante la reposición.',
    tags: ['fefo', 'fifo', 'vencimiento', 'rotación', 'stock']
  },
  {
    id: 'cuarentena',
    term: 'Área de Cuarentena Farmacéutica',
    category: 'Almacenamiento y BPD',
    shortDef: 'Zona física y/o lógica delimitada para aislar productos no aptos para la dispensación mientras se decide su destino.',
    fullDef: 'Sector señalizado e inaccesible al público destinado a resguardar productos farmacéuticos vencidos, deteriorados, con alerta sanitaria de retiro del ISP, o recién recepcionados pendientes de control de calidad o conformidad técnica.',
    clinicalExample: 'Cajas de Jarabe retiradas del mercado por alerta del ISP debido a precipitado anormal: se rotulan "CUARENTENA - NO DISPENSAR".',
    regulatoryRef: 'D.S. N° 466 Art. 19 y Guía de Inspección de Farmacias ISP',
    tensRole: 'Trasladar de inmediato a cuarentena cualquier producto con envase dañado, quebrado o con fecha de vencimiento cumplida.',
    tags: ['cuarentena', 'aislamiento', 'vencidos', 'alerta isp']
  },
  {
    id: 'termohigrometro',
    term: 'Termohigrómetro Calibrado',
    category: 'Almacenamiento y BPD',
    shortDef: 'Instrumento metrológico para medir temperatura ambiente y humedad relativa (HR).',
    fullDef: 'Dispositivo con sensor digital dual certificado y calibrado anualmente por entidad acreditada. En farmacia debe registrar: temperatura ambiente (15°C a 25°C, con tolerancias hasta 30°C según rotulado) y humedad relativa (< 65-70% HR) para evitar apelmazamiento de comprimidos.',
    clinicalExample: 'Si la humedad supera el 75%, los blísteres de cápsulas de gelatina blanda pueden ablandarse y aumentar la degradación por hidrólisis.',
    regulatoryRef: 'Norma Técnica N° 147 ISP',
    tensRole: 'Comprobar visualmente los valores máximos y mínimos diarios y alertar desviaciones térmicas al Director Técnico.',
    tags: ['termohigrómetro', 'humedad', 'temperatura ambiente', 'bpa']
  },

  // 5. SEGURIDAD DEL PACIENTE & CALIDAD
  {
    id: 'medicamentos-lasa',
    term: 'Medicamentos LASA (Look-Alike, Sound-Alike)',
    category: 'Seguridad del Paciente',
    shortDef: 'Fármacos que tienen similitud visual en envases (isoapariencia) o fonética semejante en su nombre.',
    fullDef: 'Categoría crítica de riesgo de error de medicación tipificada por la OMS y el ISMP. Medicamentos con nombres o empaques parecidos pueden ser confundidos al almacenar, preparar o despachar, con consecuencias clínicas graves.',
    clinicalExample: 'Confusión entre HIDROXIZINA (antihistamínico) e HIDRALAZINA (antihipertensivo vasodilatador potente); o envases iguales de Ciprofloxacino y Cefotaxima.',
    regulatoryRef: 'Estrategia de Seguridad del Paciente OMS / Circular C37 MINSAL',
    tensRole: 'Separar físicamente en estantes los pares LASA identificados y aplicar rotulación con alertas visuales fluorescentes.',
    tags: ['lasa', 'similitud', 'confusión', 'ismp', 'seguridad']
  },
  {
    id: 'tall-man-lettering',
    term: 'Tall Man Lettering (Tipografía de Seguridad)',
    category: 'Seguridad del Paciente',
    shortDef: 'Uso de letras mayúsculas resaltadas en las sílabas disímiles de medicamentos con nombres similares.',
    fullDef: 'Estrategia de seguridad visual recomendada por la FDA y el ISMP para romper la monotonía de nombres análogos y alertar al ojo clínico del operador sobre la diferencia crítica entre dos fármacos LASA.',
    clinicalExample: 'Rotular en estantería: clorproMAZINA versus clomiPRAMINA; o predniSONA versus prednisoLONA.',
    regulatoryRef: 'ISMP List of Look-Alike Drug Names / MINSAL',
    tensRole: 'Escribir y reconocer las etiquetas con Tall Man en el casillero de almacenamiento de dosis unitaria.',
    tags: ['tall man', 'tipografía', 'prevención', 'error de medicación']
  },
  {
    id: 'cinco-correctos',
    term: 'Los 5 Correctos de la Dispensación',
    category: 'Seguridad del Paciente',
    shortDef: 'Regla de oro de verificación: Paciente, Medicamento, Dosis, Vía y Momento / Horario correcto.',
    fullDef: 'Protocolo de chequeo activo estandarizado que todo técnico debe aplicar de forma sistemática antes de entregar un producto farmacéutico: (1) Paciente correcto, (2) Medicamento correcto, (3) Dosis y concentración correcta, (4) Vía de administración correcta, (5) Momento/Pauta correcta.',
    clinicalExample: 'Verificar si la receta dice Propanolol 40 mg o 10 mg antes de entregar la caja para evitar una bradicardia severa.',
    regulatoryRef: 'Manual de Acreditación de Calidad Hospitalaria MINSAL',
    tensRole: 'Detener el despacho si cualquiera de los 5 correctos presenta ambigüedad, enmiendas o letra ilegible.',
    tags: ['5 correctos', 'verificación', 'protocolo', 'seguridad']
  },
  {
    id: 'medicamento-alto-riesgo',
    term: 'Medicamento de Alto Riesgo (MAR)',
    category: 'Seguridad del Paciente',
    shortDef: 'Fármacos que presentan una probabilidad elevada de causar daños graves o mortales cuando se produce un error en su uso.',
    fullDef: 'Medicamentos tipificados por el ISMP que, si bien su tasa de error no es mayor a la de otros fármacos, las consecuencias de una falla son catastróficas. Incluyen: electrolitos concentrados (KCl), anticoagulantes (Warfarina, Heparina), insulinas, citostáticos y opioides.',
    clinicalExample: 'Inyección inadvertida de Cloruro de Potasio (KCl) al 10% sin diluir causa paro cardíaco irreversible inmediato.',
    regulatoryRef: 'Directrices ISMP de Medicamentos de Alto Riesgo',
    tensRole: 'Almacenar en casilleros diferenciados con cinta roja y exigir doble chequeo independiente antes de la entrega.',
    tags: ['alto riesgo', 'kcl', 'insulina', 'anticoagulantes', 'doble chequeo']
  },
  {
    id: 'evento-centinela',
    term: 'Evento Centinela y Cuasifalla (Near-Miss)',
    category: 'Seguridad del Paciente',
    shortDef: 'Evento adverso inesperado que causa la muerte o daño físico grave frente a un incidente detectado a tiempo.',
    fullDef: 'Un evento centinela es un incidente de seguridad no relacionado con el curso natural de la enfermedad que genera daño irreversible o muerte. Una cuasifalla es un error que se originó pero fue interceptado por el equipo de salud antes de alcanzar al paciente.',
    clinicalExample: 'Cuasifalla: el técnico nota que el médico recetó Digoxina 2.5 mg (en vez de 0.25 mg) y avisa al Químico Farmacéutico antes de dispensar.',
    regulatoryRef: 'Ley N° 20.584 de Derechos y Deberes de los Pacientes',
    tensRole: 'Reportar activamente las cuasifallas en el sistema de calidad para corregir fallas de proceso sin temor punitivo.',
    tags: ['evento centinela', 'cuasifalla', 'near-miss', 'calidad']
  }
];
