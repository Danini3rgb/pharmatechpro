import type {
  CompetencyBadgeCatalogEntry,
  CompetencyBadgeCatalogProvenance,
} from '../types/competencyBadges.ts';

/**
 * Registro explícito de procedencia del catálogo técnico existente y ausencia de GAM-DOC-07.
 * Conserva las 35 definiciones existentes de `ALL_BADGES` en `src/data/badgesData.ts` sin alterar
 * IDs, títulos, descripciones, categorías, requisitos, rarezas, imágenes ni atributos originales.
 */
export const COMPETENCY_BADGE_CATALOG_PROVENANCE: CompetencyBadgeCatalogProvenance = {
  totalExistingTechnicalBaseCount: 35,
  provenanceStatus: 'technical_base_pending_historical_validation',
  documentaryApprovalStatus: 'not_documentarily_approved',
  documentaryApprovalClaimed: false,
  gamDoc07PresentInRepo: false,
  gamDoc07ProposedCount: 48,
  gamDoc07ActivationState: 'absent_not_activated',
  futureReservesActivated: false,
  customRanksOrRaritiesAssigned: false,
  note:
    'Catálogo de 35 definiciones registrado como base técnica existente con procedencia pendiente de validación histórica (no aprobado documentalmente por esta entrega). Las 48 fichas propuestas en GAM-DOC-07 no están presentes en el proyecto y permanecen sin activar; tampoco se activan reservas futuras ni se asignan nuevos rangos o rarezas.',
};

const PROVENANCE_DEFAULTS = {
  provenanceStatus: 'technical_base_pending_historical_validation' as const,
  documentaryApprovalStatus: 'not_documentarily_approved' as const,
};

/**
 * Catálogo base técnico de 35 insignias alineado literalmente con `ALL_BADGES`
 * (sin importar archivos .jpg para ser seguro tanto en servidor Node como en navegador).
 */
export const PHARMATECH_COMPETENCY_BADGE_CATALOG: readonly CompetencyBadgeCatalogEntry[] = [
  // 1. HITOS DE DIFICULTAD PROGRESIVA (SIMULADOR CRÍTICO 2.0)
  {
    badgeId: 'badge-sim-nivel-1',
    title: 'Centinela Básico de Farmacia',
    description:
      'Superó exitosamente el Bloque 1 (Preguntas 1 a 10) dominando los 5 correctos de dispensación, lectura de recetas y funciones del TENS.',
    category: 'Simulación Crítica',
    requirement: 'Completar las 10 preguntas del Nivel 1 (Básico) en el Simulador Crítico 2.0.',
    iconName: 'ShieldCheck',
    hasImageAsset: false,
    rarity: 'Bronce',
    difficultyMilestone: 'Básico',
    legalFramework: 'D.S. N° 466 (Art. 36) y BPD MINSAL',
    learningTip:
      'Recuerda siempre verificar los 5 correctos antes de entregar: paciente, fármaco, dosis, vía y horario.',
    competencyDomain: 'dispensacion_segura_y_5_correctos',
    conditionId: 'cond-sim-nivel-1',
    conditionVersion: 'v1.0',
    criterionStatus: 'verifiable_contract_pending_server_source',
    acceptedEvidenceKinds: ['progressive_competency_assessment', 'clinical_case_rubric'],
    pendingCriterionReason:
      'Requiere evaluación verificada en servidor del bloque 1 de simulación; contadores en localStorage no acreditan competencia.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-sim-nivel-2',
    title: 'Nivel 2 · Razonamiento Clínico Intermedio',
    description:
      'Completó el Bloque 2 (Preguntas 11 a 20) practicando interacciones frecuentes (Triple Whammy: AINE + IECA + Diurético), quelación por cationes y banderas rojas de derivación oportuna.',
    category: 'Simulación Crítica',
    requirement: 'Completar las preguntas 11 a 20 del Nivel 2 (Intermedio) en el Simulador 2.0.',
    iconName: 'Stethoscope',
    hasImageAsset: false,
    rarity: 'Plata',
    difficultyMilestone: 'Intermedio',
    legalFramework: 'D.S. N° 466 y Guías Clínicas APS MINSAL',
    learningTip:
      'Los antibióticos como fluoroquinolonas y tetraciclinas se quelan con antiácidos y lácteos; espaciar siempre 2 a 3 horas.',
    competencyDomain: 'interacciones_y_banderas_rojas',
    conditionId: 'cond-sim-nivel-2',
    conditionVersion: 'v1.0',
    criterionStatus: 'verifiable_contract_pending_server_source',
    acceptedEvidenceKinds: ['progressive_competency_assessment', 'clinical_case_rubric'],
    pendingCriterionReason:
      'Requiere evaluación verificada en servidor del bloque 2 de razonamiento clínico intermedio.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-sim-nivel-3',
    title: 'Especialista en Razonamiento Clínico',
    description:
      'Superó el Bloque 3 (Preguntas 21 a 30) priorizando riesgos en polifarmacia geriátrica (criterios STOPP/START), alergia cruzada entre betalactámicos y anticoagulación oral.',
    category: 'Simulación Crítica',
    requirement: 'Completar las preguntas 21 a 30 del Nivel 3 (Avanzado) en el Simulador 2.0.',
    iconName: 'Brain',
    hasImageAsset: false,
    rarity: 'Oro',
    difficultyMilestone: 'Avanzado',
    legalFramework: 'Criterios STOPP/START MINSAL y Guía TAO',
    learningTip:
      'En adultos mayores con más de 5 fármacos, cualquier nuevo síntoma digestivo o confusional debe sospecharse como una RAM hasta que se demuestre lo contrario.',
    competencyDomain: 'polifarmacia_geriatrica_y_anticoagulacion',
    conditionId: 'cond-sim-nivel-3',
    conditionVersion: 'v1.0',
    criterionStatus: 'verifiable_contract_pending_server_source',
    acceptedEvidenceKinds: ['progressive_competency_assessment', 'clinical_case_rubric'],
    pendingCriterionReason:
      'Requiere evaluación verificada en servidor del bloque 3 de razonamiento clínico avanzado.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-sim-nivel-4',
    title: 'Guardián de la Normativa Farmacéutica',
    description:
      'Superó el Bloque 4 (Preguntas 31 a 40) integrando el juicio clínico con la fiscalización de D.S. 404, D.S. 405, Firma Electrónica Avanzada (Ley 19.799) y notificación RED-RAM ISP.',
    category: 'Simulación Crítica',
    requirement: 'Completar las preguntas 31 a 40 del Nivel 4 (Experto) en el Simulador 2.0.',
    iconName: 'Scale',
    hasImageAsset: false,
    rarity: 'Platino',
    difficultyMilestone: 'Experto',
    legalFramework: 'D.S. 404, D.S. 405 y Ley N° 19.799',
    learningTip:
      'La validez de una receta cheque o retenida comprendida en los D.S. 404 y 405 es de 30 días desde su emisión; la receta cheque oficial no admite borrones ni enmendaduras.',
    competencyDomain: 'fiscalizacion_normativa_integrada',
    conditionId: 'cond-sim-nivel-4',
    conditionVersion: 'v1.0',
    criterionStatus: 'verifiable_contract_pending_server_source',
    acceptedEvidenceKinds: ['progressive_competency_assessment', 'regulatory_audit_evaluation'],
    pendingCriterionReason:
      'Requiere evaluación verificada en servidor del bloque 4 de normativa farmacéutica.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-sim-nivel-5',
    title: 'Maestro de la Práctica Farmacéutica',
    description:
      'Alcanzó la cúspide profesional completando los 50 casos del Simulador Crítico 2.0 con excelencia en decisiones de alto impacto y salvaguarda integral del paciente.',
    category: 'Simulación Crítica',
    requirement: 'Resolver los 50 casos progresivos del Simulador Crítico 2.0.',
    iconName: 'Crown',
    hasImageAsset: false,
    rarity: 'Diamante',
    difficultyMilestone: 'Maestría',
    legalFramework: 'Código Sanitario Chileno (DFL 725) y D.S. 466',
    learningTip:
      'El criterio técnico y la ética del TENS son el último y más decisivo filtro de seguridad antes de que el fármaco llegue a manos del paciente.',
    competencyDomain: 'decision_clinica_integral_50',
    conditionId: 'cond-sim-nivel-5',
    conditionVersion: 'v1.0',
    criterionStatus: 'verifiable_contract_pending_server_source',
    acceptedEvidenceKinds: ['progressive_competency_assessment'],
    pendingCriterionReason:
      'Requiere evaluación verificada en servidor de los 50 casos progresivos.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-sim-post-50',
    title: 'Gran Maestro de Bloques Infinitos',
    description:
      'Superó el umbral de los 50 casos y continuó entrenando en los bloques avanzados de maestría continua sin límites.',
    category: 'Simulación Crítica',
    requirement: 'Avanzar más allá de la pregunta 50 en el Simulador Crítico 2.0.',
    iconName: 'Sparkles',
    hasImageAsset: false,
    rarity: 'Diamante',
    difficultyMilestone: 'Post-50',
    legalFramework: 'Educación Continua de Profesionales y Técnicos de la Salud',
    learningTip:
      'La excelencia asistencial se forja con entrenamiento constante y actualización técnica permanente.',
    competencyDomain: 'educacion_continua_avanzada',
    conditionId: 'cond-sim-post-50',
    conditionVersion: 'v1.0',
    criterionStatus: 'pending_objective_criterion',
    acceptedEvidenceKinds: ['progressive_competency_assessment'],
    pendingCriterionReason:
      'Avanzar de pregunta en navegador es un contador de recorrido local; carece de rúbrica competencial calibrada.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-racha-clinica',
    title: 'Racha Clínica de Acero (5 Aciertos)',
    description:
      'Demostró agudeza técnica ininterrumpida logrando una racha de 5 o más aciertos consecutivos en el Simulador Crítico 2.0.',
    category: 'Excelencia',
    requirement: 'Alcanzar una racha continua de 5 o más respuestas correctas.',
    iconName: 'Flame',
    hasImageAsset: false,
    rarity: 'Plata',
    learningTip:
      'Mantén la concentración sistemática caso a caso, leyendo antecedentes, alergias y recetas completas.',
    competencyDomain: 'consistencia_resolucion_clinica',
    conditionId: 'cond-racha-clinica-5',
    conditionVersion: 'v1.0',
    criterionStatus: 'verifiable_contract_pending_server_source',
    acceptedEvidenceKinds: ['progressive_competency_assessment'],
    pendingCriterionReason:
      'Requiere registro de secuencia verificada en servidor; rachas en localStorage no son confiables.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-racha-imparable',
    title: 'Racha Invicta Imparable (10 Aciertos)',
    description:
      'Alcanzó una racha perfecta de 10 aciertos consecutivos sin una sola equivocación en el Simulador 2.0.',
    category: 'Excelencia',
    requirement: 'Alcanzar una racha continua de 10 respuestas correctas seguidas.',
    iconName: 'Flame',
    hasImageAsset: false,
    rarity: 'Oro',
    learningTip: 'La precisión sin vacilaciones es la marca de un profesional riguroso en farmacia.',
    competencyDomain: 'precision_clinica_sostenida',
    conditionId: 'cond-racha-imparable-10',
    conditionVersion: 'v1.0',
    criterionStatus: 'verifiable_contract_pending_server_source',
    acceptedEvidenceKinds: ['progressive_competency_assessment'],
    pendingCriterionReason:
      'Requiere secuencia continua verificada en servidor.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-criterio-justificado',
    title: 'Preceptor del Criterio Farmacéutico',
    description:
      'Redactó y fundamentó técnicamente su juicio clínico en el Modo de Razonamiento Crítico, obteniendo puntuación sobresaliente.',
    category: 'Excelencia',
    requirement: 'Obtener ≥ 40 puntos en la justificación clínica evaluada en el Simulador 2.0.',
    iconName: 'Sparkles',
    hasImageAsset: false,
    rarity: 'Oro',
    learningTip:
      'Toda decisión farmacéutica debe estar respaldada en tres pilares: seguridad del paciente, farmacología y normativa legal.',
    competencyDomain: 'fundamentacion_criterio_clinico',
    conditionId: 'cond-criterio-justificado',
    conditionVersion: 'v1.0',
    criterionStatus: 'verifiable_contract_pending_server_source',
    acceptedEvidenceKinds: ['clinical_justification_rubric'],
    pendingCriterionReason:
      'Requiere rúbrica de justificación evaluada y verificada en servidor.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-primer-intento-certero',
    title: 'Tirador Clínico Certero (5 Directas)',
    description:
      'Acertó 5 o más preguntas consecutivas en su primer intento, sin recurrir a la pista del segundo intento.',
    category: 'Excelencia',
    requirement: 'Responder correctamente 5 preguntas seguidas en el primer intento.',
    iconName: 'Target',
    hasImageAsset: false,
    rarity: 'Platino',
    learningTip:
      'El primer análisis es el que cuenta en mostrador cuando el paciente espera su medicación.',
    competencyDomain: 'resolucion_clinica_primer_intento',
    conditionId: 'cond-primer-intento-certero',
    conditionVersion: 'v1.0',
    criterionStatus: 'verifiable_contract_pending_server_source',
    acceptedEvidenceKinds: ['progressive_competency_assessment'],
    pendingCriterionReason:
      'Requiere registro de primer intento verificado en servidor.',
    ...PROVENANCE_DEFAULTS,
  },

  // 2. PRECISIÓN EN NORMATIVA FARMACÉUTICA CHILENA
  {
    badgeId: 'badge-legislacion-chilena',
    title: 'Normativa Sanitaria en Simulación',
    description:
      'Practicó en simulación el Código Sanitario (DFL 725), D.S. 466, bioequivalencia ISP y prohibición legal de la "canela".',
    category: 'Legislación Chilena',
    requirement:
      'Completar el Módulo de Legislación Chilena o resolver el caso de Psicotrópicos (D.S. 405).',
    iconName: 'ShieldCheck',
    hasImageAsset: true,
    rarity: 'Oro',
    legalFramework: 'DFL N° 725 y D.S. N° 466',
    learningTip:
      'El D.S. 466 regula desde la infraestructura de la farmacia hasta el petitorio mínimo y los turnos de urgencia.',
    competencyDomain: 'legislacion_sanitaria_chilena',
    conditionId: 'cond-legislacion-chilena',
    conditionVersion: 'v1.0',
    criterionStatus: 'verifiable_contract_pending_server_source',
    acceptedEvidenceKinds: ['regulatory_audit_evaluation', 'clinical_case_rubric'],
    pendingCriterionReason:
      'Requiere evaluación competencial verificada en servidor; marcar lección completada no acredita competencia.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-receta-cheque',
    title: 'Custodio de Recetas Retenidas y Cheque',
    description:
      'Aprobó con precisión el control de validez legal (30 días corridos), registro de RUT del adquirente y libros oficiales (D.S. 404 y 405).',
    category: 'Legislación Chilena',
    requirement: 'Aprobar el caso de Psicotrópicos D.S. 405 y evaluación regulatoria chilena.',
    iconName: 'Award',
    hasImageAsset: true,
    rarity: 'Oro',
    legalFramework: 'D.S. N° 404 y D.S. N° 405',
    learningTip:
      'Las recetas cheque deben retenerse y anotarse de inmediato en el Libro Oficial de Estupefacientes con número de serie y cédula de identidad.',
    competencyDomain: 'control_estupefacientes_psicotropicos_ds404_405',
    conditionId: 'cond-receta-cheque',
    conditionVersion: 'v1.0',
    criterionStatus: 'verifiable_contract_pending_server_source',
    acceptedEvidenceKinds: ['regulatory_audit_evaluation', 'clinical_case_rubric'],
    pendingCriterionReason:
      'Requiere resolución aprobada y verificada de control D.S. 404/405 en servidor.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-auditor-recetas',
    title: 'Auditor de Recetas Médicas Chilenas',
    description:
      'Verificó y auditó recetas médicas (Retenidas de Psicotrópicos D.S. 405, Recetas Cheques D.S. 404 y Antibióticos) en el validador regulatorio.',
    category: 'Legislación Chilena',
    requirement: 'Utilizar el Validador de Recetas Médicas del Toolkit Clínico.',
    iconName: 'FileCheck',
    hasImageAsset: false,
    rarity: 'Plata',
    legalFramework: 'Art. 32 a 39 del D.S. N° 466',
    learningTip:
      'Toda receta médica válida debe contener: nombre y RUT del médico prescriptor, firma manuscrita o FEA, fecha de emisión, nombre del paciente y posología clara.',
    competencyDomain: 'auditoria_prescripcion_medica',
    conditionId: 'cond-auditor-recetas',
    conditionVersion: 'v1.0',
    criterionStatus: 'pending_objective_criterion',
    acceptedEvidenceKinds: ['regulatory_audit_evaluation'],
    pendingCriterionReason:
      'El requisito actual solo comprueba haber usado el validador (señal de uso local); falta rúbrica objetiva de auditoría de recetas.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-validador-fea',
    title: 'Fiscalizador de Receta Digital (FEA)',
    description:
      'Demostró competencia validando recetas médicas electrónicas con Firma Electrónica Avanzada conforme a la Ley 19.799.',
    category: 'Legislación Chilena',
    requirement:
      'Superar preguntas sobre validez de recetas electrónicas o validarlas en el simulador normativo.',
    iconName: 'LockKeyhole',
    hasImageAsset: false,
    rarity: 'Platino',
    legalFramework: 'Ley N° 19.799 sobre Documentos y Firma Electrónica',
    learningTip:
      'Una simple foto o imagen digital de una receta manuscrita NO constituye receta médica electrónica válida en Chile.',
    competencyDomain: 'validacion_receta_electronica_fea',
    conditionId: 'cond-validador-fea',
    conditionVersion: 'v1.0',
    criterionStatus: 'verifiable_contract_pending_server_source',
    acceptedEvidenceKinds: ['regulatory_audit_evaluation'],
    pendingCriterionReason:
      'Requiere evaluación verificada específica sobre validez de FEA Ley 19.799.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-defensor-anticanela',
    title: 'Defensor de la Ética Farmacéutica',
    description:
      'Rechazó la sustitución económica interesada y defendió la prohibición de incentivos comerciales ilegales ("canela") establecida en la Ley 20.724.',
    category: 'Legislación Chilena',
    requirement:
      'Resolver con criterio ético los casos de dispensación de medicamentos bioequivalentes y genéricos.',
    iconName: 'ShieldAlert',
    hasImageAsset: false,
    rarity: 'Oro',
    legalFramework: 'Ley N° 20.724 (Ley de Fármacos I)',
    learningTip:
      'El Art. 100 del Código Sanitario prohíbe cualquier incentivo económico que premie la venta de un medicamento por sobre otro.',
    competencyDomain: 'etica_dispensacion_ley_farmacos',
    conditionId: 'cond-defensor-anticanela',
    conditionVersion: 'v1.0',
    criterionStatus: 'verifiable_contract_pending_server_source',
    acceptedEvidenceKinds: ['regulatory_audit_evaluation', 'clinical_case_rubric'],
    pendingCriterionReason:
      'Requiere resolución verificada de casos de ética y prohibición de incentivos.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-faq-consultor',
    title: 'Consultor Jurídico Sanitario',
    description:
      'Estudió en profundidad las Preguntas Frecuentes (FAQ) sobre el D.S. 466, petitorio mínimo, libros oficiales y Ley 20.724 en el módulo clínico.',
    category: 'Legislación Chilena',
    requirement: 'Consultar y revisar la sección de Preguntas Frecuentes normativas.',
    iconName: 'BookOpen',
    hasImageAsset: false,
    rarity: 'Bronce',
    legalFramework: 'Normas Sanitarias de Farmacia MINSAL',
    learningTip:
      'Consulta regularmente las circulares aclaratorias del ISP y SEREMI de Salud para estar al día.',
    competencyDomain: 'consulta_normativa_sanitaria',
    conditionId: 'cond-faq-consultor',
    conditionVersion: 'v1.0',
    criterionStatus: 'pending_objective_criterion',
    acceptedEvidenceKinds: ['regulatory_audit_evaluation'],
    pendingCriterionReason:
      'Visitar la pantalla de Preguntas Frecuentes no acredita competencia; requiere definición de criterio evaluable objetivo.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-escudo-bioequivalente',
    title: 'Embajador de la Bioequivalencia ISP',
    description:
      'Promovió activamente la sustitución terapéutica legal con medicamentos que cuentan con franja amarilla y equivalencia terapéutica demostrada ante el ISP.',
    category: 'Legislación Chilena',
    requirement: 'Revisar e identificar medicamentos bioequivalentes en el Vademécum y simulador.',
    iconName: 'CheckCircle2',
    hasImageAsset: false,
    rarity: 'Plata',
    legalFramework: 'Decreto N° 3/2010 MINSAL (Reglamento de Bioequivalencia)',
    learningTip:
      'La bioequivalencia asegura que el genérico tiene la misma velocidad y cantidad de absorción que el innovador.',
    competencyDomain: 'intercambiabilidad_y_bioequivalencia',
    conditionId: 'cond-escudo-bioequivalente',
    conditionVersion: 'v1.0',
    criterionStatus: 'pending_objective_criterion',
    acceptedEvidenceKinds: ['regulatory_audit_evaluation', 'clinical_case_rubric'],
    pendingCriterionReason:
      'Solo revisar fichas en Vademécum no acredita competencia de intercambiabilidad; falta evaluación objetiva específica.',
    ...PROVENANCE_DEFAULTS,
  },

  // 3. SEGURIDAD DEL PACIENTE Y FARMACOVIGILANCIA
  {
    badgeId: 'badge-centinela-ram',
    title: 'Práctica en Farmacovigilancia RED-RAM',
    description:
      'Practicó la detección de interacciones críticas de anticoagulación oral, RAMs graves y el flujo de notificación al Subdepartamento de Farmacovigilancia del ISP.',
    category: 'Farmacología',
    requirement:
      'Resolver el caso de farmacovigilancia o identificar reacciones adversas en el simulador.',
    iconName: 'AlertTriangle',
    hasImageAsset: true,
    rarity: 'Oro',
    legalFramework: 'Norma Técnica N° 140 ISP de Buenas Prácticas de Farmacovigilancia',
    learningTip:
      'Cualquier sospecha de RAM grave (que cause hospitalización o riesgo vital) debe notificarse al ISP en menos de 72 horas.',
    competencyDomain: 'farmacovigilancia_red_ram',
    conditionId: 'cond-centinela-ram',
    conditionVersion: 'v1.0',
    criterionStatus: 'verifiable_contract_pending_server_source',
    acceptedEvidenceKinds: ['pharmacovigilance_notification_sim', 'clinical_case_rubric'],
    pendingCriterionReason:
      'Requiere evidencia verificada en servidor de detección y flujo de notificación RAM.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-ojo-lasa',
    title: 'Campeón de Seguridad LASA',
    description:
      'Identificó y previno errores de selección entre medicamentos de apariencia o fonética confusa aplicando Tall Man Lettering.',
    category: 'Seguridad',
    requirement: 'Resolver el caso LASA o practicar con el entrenador de pares confusos LASA.',
    iconName: 'Eye',
    hasImageAsset: true,
    rarity: 'Plata',
    legalFramework: 'Recomendaciones de Seguridad del Paciente OMS / MINSAL',
    learningTip:
      'El uso de mayúsculas resaltadas (ej. hidrOXIzina vs hidralAZINA) previene hasta el 80% de los errores de dispensación en gaveta.',
    competencyDomain: 'prevencion_errores_lasa',
    conditionId: 'cond-ojo-lasa',
    conditionVersion: 'v1.0',
    criterionStatus: 'verifiable_contract_pending_server_source',
    acceptedEvidenceKinds: ['clinical_case_rubric', 'progressive_competency_assessment'],
    pendingCriterionReason:
      'Requiere evidencia verificada en servidor de prevención de errores LASA.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-frio-master',
    title: 'Guardián de la Cadena de Frío',
    description:
      'Demostró dominio del protocolo de recepción de termolábiles (2°C - 8°C), registro bidiario de temperatura y gestión de cuarentena técnica.',
    category: 'Cadena de Frío',
    requirement: 'Completar el caso de almacén hospitalario o el módulo de frío.',
    iconName: 'ThermometerSnowflake',
    hasImageAsset: true,
    rarity: 'Plata',
    legalFramework: 'Norma Técnica N° 147 ISP de Almacenamiento y Conservación',
    learningTip:
      'Los medicamentos biológicos como insulinas y vacunas se destruyen irremediablemente si se congelan; nunca pegarlos a las paredes del refrigerador.',
    competencyDomain: 'cadena_de_frio_nt147',
    conditionId: 'cond-frio-master',
    conditionVersion: 'v1.0',
    criterionStatus: 'verifiable_contract_pending_server_source',
    acceptedEvidenceKinds: ['cold_chain_protocol_check', 'clinical_case_rubric'],
    pendingCriterionReason:
      'Requiere evidencia verificada en servidor de aplicación de protocolo 2°C-8°C y cuarentena.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-calculo-exacto',
    title: 'Maestro de Cálculos Farmacéuticos',
    description:
      'Dominio exacto en dosimetría pediátrica (mg/kg/día), conversión de jarabes a mL, gotas infantiles y velocidad de infusión.',
    category: 'Cálculo',
    requirement: 'Completar el caso de dosificación pediátrica o el módulo de cálculos.',
    iconName: 'Calculator',
    hasImageAsset: true,
    rarity: 'Plata',
    legalFramework: 'Buenas Prácticas de Dispensación y Farmacotecnia MINSAL',
    learningTip:
      'Siempre calcula el volumen en mL según la concentración del frasco y verifica que la dosis diaria dividida no supere el tope tóxico.',
    competencyDomain: 'calculo_dosimetria_farmaceutica',
    conditionId: 'cond-calculo-exacto',
    conditionVersion: 'v1.0',
    criterionStatus: 'verifiable_contract_pending_server_source',
    acceptedEvidenceKinds: ['dosage_calculation_exam', 'clinical_case_rubric'],
    pendingCriterionReason:
      'Requiere evaluación verificada en servidor de ejercicios de cálculo farmacéutico.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-primer-caso',
    title: 'Primer Filtro Asistencial',
    description: 'Completó con éxito su primera resolución de caso clínico simulado en mostrador.',
    category: 'Seguridad',
    requirement: 'Resolver al menos 1 caso clínico completo.',
    iconName: 'ShieldCheck',
    hasImageAsset: false,
    rarity: 'Bronce',
    learningTip:
      'El primer paso para ser un gran TENS es escuchar atentamente el motivo de consulta del paciente.',
    competencyDomain: 'atencion_inicial_mostrador',
    conditionId: 'cond-primer-caso',
    conditionVersion: 'v1.0',
    criterionStatus: 'pending_objective_criterion',
    acceptedEvidenceKinds: ['clinical_case_rubric'],
    pendingCriterionReason:
      'Completar un primer caso local sin umbral mínimo ni rúbrica específica queda pendiente de criterio competencial calibrado.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-polifarmacia-senior',
    title: 'Protector Geriátrico (Criterios Beers)',
    description:
      'Demostró maestría protegiendo al adulto mayor de interacciones farmacológicas severas y fármacos potencialmente inapropiados.',
    category: 'Farmacología',
    requirement: 'Superar preguntas complejas de polifarmacia en adultos mayores en el Simulador 2.0.',
    iconName: 'HeartPulse',
    hasImageAsset: false,
    rarity: 'Oro',
    legalFramework: 'Guías de Salud del Adulto Mayor MINSAL',
    learningTip:
      'Evita benzodiacepinas de vida media larga y antihistamínicos de primera generación en adultos mayores por alto riesgo de caídas y fracturas.',
    competencyDomain: 'seguridad_polifarmacia_adulto_mayor',
    conditionId: 'cond-polifarmacia-senior',
    conditionVersion: 'v1.0',
    criterionStatus: 'verifiable_contract_pending_server_source',
    acceptedEvidenceKinds: ['progressive_competency_assessment', 'clinical_case_rubric'],
    pendingCriterionReason:
      'Requiere evidencia verificada en servidor en escenarios de polifarmacia geriátrica.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-bpd-integral',
    title: 'Maestría en BPD & Almacenamiento',
    description:
      'Completó todos los módulos teóricos de Buenas Prácticas de Dispensación y Almacenamiento Farmacéutico.',
    category: 'Seguridad',
    requirement: 'Completar los módulos de lecciones interactivas.',
    iconName: 'BookCheck',
    hasImageAsset: false,
    rarity: 'Oro',
    legalFramework: 'D.S. N° 466 y Norma Técnica N° 147 ISP',
    learningTip:
      'Aplica rigurosamente la regla FEFO: First Expired, First Out (primero en vencer, primero en salir) para evitar mermas por caducidad.',
    competencyDomain: 'buenas_practicas_dispensacion_almacenamiento',
    conditionId: 'cond-bpd-integral',
    conditionVersion: 'v1.0',
    criterionStatus: 'pending_objective_criterion',
    acceptedEvidenceKinds: ['regulatory_audit_evaluation', 'clinical_case_rubric'],
    pendingCriterionReason:
      'Completar lecciones teóricas por sí solo no acredita competencia práctica; requiere evaluación objetiva de BPD y almacenamiento.',
    ...PROVENANCE_DEFAULTS,
  },

  // 4. CONSISTENCIA DE ESTUDIO Y HÁBITOS PROFESIONALES
  {
    badgeId: 'badge-primeros-pasos',
    title: 'Primeros Pasos en el Entrenamiento',
    description:
      'Inició con éxito su ruta de formación técnica acumulando al menos 15 minutos de estudio activo.',
    category: 'Consistencia de Estudio',
    requirement: 'Acumular al menos 15 minutos de estudio activo en la plataforma.',
    iconName: 'Clock',
    hasImageAsset: false,
    rarity: 'Bronce',
    learningTip:
      'Estudiar 15 minutos diarios es más efectivo para la memoria a largo plazo que sesiones maratónicas de una sola vez.',
    competencyDomain: 'habito_estudio_inicial',
    conditionId: 'cond-estudio-15m',
    conditionVersion: 'v1.0',
    criterionStatus: 'pending_objective_criterion',
    acceptedEvidenceKinds: [],
    pendingCriterionReason:
      'Un contador local de minutos de estudio no constituye evidencia objetiva de competencia.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-constancia-estudio',
    title: 'Dedicación Profesional Continua (30 min)',
    description: 'Acumuló más de 30 minutos de entrenamiento activo en la plataforma.',
    category: 'Consistencia de Estudio',
    requirement: 'Completar al menos 30 minutos de tiempo de estudio activo.',
    iconName: 'Clock',
    hasImageAsset: false,
    rarity: 'Plata',
    learningTip:
      'La constancia transforma el conocimiento teórico en reflejos clínicos automáticos y seguros.',
    competencyDomain: 'habito_estudio_continuo',
    conditionId: 'cond-estudio-30m',
    conditionVersion: 'v1.0',
    criterionStatus: 'pending_objective_criterion',
    acceptedEvidenceKinds: [],
    pendingCriterionReason:
      'Acumular tiempo en reloj local no acredita desempeño competencial.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-veterano-estudio',
    title: 'Veterano de la Capacitación (60 min)',
    description: 'Superó 1 hora completa de estudio y simulación clínica en PharmaTech Pro.',
    category: 'Consistencia de Estudio',
    requirement: 'Acumular al menos 60 minutos de estudio activo.',
    iconName: 'Clock',
    hasImageAsset: false,
    rarity: 'Oro',
    learningTip:
      'Un profesional bien entrenado toma decisiones con serenidad, fundamento y rapidez.',
    competencyDomain: 'habito_estudio_sostenido',
    conditionId: 'cond-estudio-60m',
    conditionVersion: 'v1.0',
    criterionStatus: 'pending_objective_criterion',
    acceptedEvidenceKinds: [],
    pendingCriterionReason:
      'Contador de minutos locales insuficiente para acreditar competencia.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-erudito-horas',
    title: 'Erudito Farmacéutico de Élite (120 min)',
    description:
      'Alcanzó más de 2 horas (120 minutos) de entrenamiento intensivo en casos, vademécum y simulador normativo.',
    category: 'Consistencia de Estudio',
    requirement: 'Completar más de 120 minutos de estudio activo en la plataforma.',
    iconName: 'GraduationCap',
    hasImageAsset: false,
    rarity: 'Diamante',
    learningTip:
      'El estudio continuo no es una obligación, es el compromiso ético con la salud de las personas.',
    competencyDomain: 'habito_estudio_prolongado',
    conditionId: 'cond-estudio-120m',
    conditionVersion: 'v1.0',
    criterionStatus: 'pending_objective_criterion',
    acceptedEvidenceKinds: [],
    pendingCriterionReason:
      'Tiempo acumulado en navegador es métrica de actividad, no evidencia verificable de competencia.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-flashcards-master',
    title: 'Maestro del Repaso Activo D.S. 466',
    description:
      'Dominó los conceptos esenciales del Decreto Supremo 466 y la Ley de Fármacos mediante el sistema interactivo de flashcards con repetición espaciada.',
    category: 'Consistencia de Estudio',
    requirement:
      'Marcar como dominadas al menos 5 flashcards de normativa en el módulo de Flashcards.',
    iconName: 'Layers',
    hasImageAsset: false,
    rarity: 'Bronce',
    legalFramework: 'D.S. N° 466',
    learningTip:
      'La repetición espaciada consolida la memoria de plazos legales, temperaturas y artículos regulatorios.',
    competencyDomain: 'repaso_normativa_ds466',
    conditionId: 'cond-flashcards-5',
    conditionVersion: 'v1.0',
    criterionStatus: 'pending_objective_criterion',
    acceptedEvidenceKinds: ['regulatory_audit_evaluation'],
    pendingCriterionReason:
      'Auto-marcar tarjetas como dominadas en localStorage no constituye evaluación objetiva de competencia.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-flashcards-experto',
    title: 'Memorizador Clínico Implacable (10 Tarjetas)',
    description:
      'Dominó más de 10 tarjetas técnicas de farmacología y legislación en el sistema de repetición espaciada.',
    category: 'Consistencia de Estudio',
    requirement: 'Marcar como dominadas 10 o más flashcards.',
    iconName: 'Layers',
    hasImageAsset: false,
    rarity: 'Plata',
    learningTip:
      'Revisar periódicamente tus tarjetas dominadas mantiene tus conocimientos frescos y listos para cualquier turno.',
    competencyDomain: 'repaso_espaciado_avanzado',
    conditionId: 'cond-flashcards-10',
    conditionVersion: 'v1.0',
    criterionStatus: 'pending_objective_criterion',
    acceptedEvidenceKinds: ['regulatory_audit_evaluation'],
    pendingCriterionReason:
      'Tarjetas marcadas localmente sin verificación objetiva no acreditan competencia.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-explorador-vademecum',
    title: 'Investigador de Fichas Sanitarias ISP',
    description:
      'Consultó e inspeccionó fichas técnicas educativas de referencia en la biblioteca de medicamentos esenciales.',
    category: 'Consistencia de Estudio',
    requirement: 'Explorar fichas técnicas de medicamentos en la biblioteca o Vademécum.',
    iconName: 'BookOpen',
    hasImageAsset: false,
    rarity: 'Bronce',
    legalFramework: 'Material educativo referencial · Contraste con ISP',
    learningTip:
      'Antes de dispensar un fármaco poco habitual, contrasta siempre el material educativo con el registro y folleto oficial vigente del ISP.',
    competencyDomain: 'consulta_fichas_tecnicas',
    conditionId: 'cond-explorador-vademecum',
    conditionVersion: 'v1.0',
    criterionStatus: 'pending_objective_criterion',
    acceptedEvidenceKinds: [],
    pendingCriterionReason:
      'Abrir o explorar una ficha técnica no acredita una competencia clínica o normativa.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-descarga-pdf',
    title: 'Lector de Fichas de Estudio',
    description:
      'Generó y descargó fichas educativas referenciales en formato PDF o imprimió resúmenes de estudio.',
    category: 'Consistencia de Estudio',
    requirement:
      'Descargar o imprimir al menos 1 ficha técnica educativa en PDF desde la plataforma.',
    iconName: 'FileDown',
    hasImageAsset: false,
    rarity: 'Bronce',
    learningTip:
      'Las fichas de estudio deben contrastarse siempre con la fuente oficial del ISP vigente antes del ejercicio asistencial.',
    competencyDomain: 'descarga_material_estudio',
    conditionId: 'cond-descarga-pdf',
    conditionVersion: 'v1.0',
    criterionStatus: 'pending_objective_criterion',
    acceptedEvidenceKinds: [],
    pendingCriterionReason:
      'Descargar un PDF es una acción de interfaz, no evidencia de competencia.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-comunidad-activa',
    title: 'Voz de la Comunidad PharmaTech',
    description:
      'Contribuyó activamente a la excelencia del proyecto enviando sugerencias o respondiendo la encuesta de satisfacción para la mejora continua.',
    category: 'Excelencia',
    requirement: 'Enviar una sugerencia o completar la encuesta de satisfacción técnica.',
    iconName: 'MessageSquareHeart',
    hasImageAsset: false,
    rarity: 'Bronce',
    learningTip:
      'La retroalimentación entre pares de salud es el motor principal de la calidad asistencial.',
    competencyDomain: 'participacion_comunitaria',
    conditionId: 'cond-comunidad-activa',
    conditionVersion: 'v1.0',
    criterionStatus: 'pending_objective_criterion',
    acceptedEvidenceKinds: [],
    pendingCriterionReason:
      'Enviar una sugerencia o encuesta es participación comunitaria, no evidencia de competencia técnica.',
    ...PROVENANCE_DEFAULTS,
  },

  // 5. DISTINCIONES ACADÉMICAS Y DE EXCELENCIA TENS
  {
    badgeId: 'badge-estudiante-destacado',
    title: 'Destacado en Simulacro de Grado',
    description:
      'Obtuvo una nota referencial ≥ 5.5 (escala 1.0 a 7.0) en el Simulacro de Examen de Grado dentro de PharmaTech Pro (logro interno de estudio, no constituye titulación).',
    category: 'Excelencia',
    requirement:
      'Obtener nota referencial ≥ 5.5 en el Simulacro de Examen de Grado de la Zona Estudiantes.',
    iconName: 'GraduationCap',
    hasImageAsset: true,
    rarity: 'Diamante',
    learningTip:
      'Este logro interno refleja tu constancia practicando casos de estudio y debe complementarse siempre con tu formación académica formal.',
    competencyDomain: 'desempeno_simulacro_grado',
    conditionId: 'cond-estudiante-destacado',
    conditionVersion: 'v1.0',
    criterionStatus: 'pending_objective_criterion',
    acceptedEvidenceKinds: [],
    pendingCriterionReason:
      'Una nota global o completar 2 lecciones por sí solas no acreditan una competencia específica; pendiente de desglose competencial.',
    ...PROVENANCE_DEFAULTS,
  },
  {
    badgeId: 'badge-certificacion-oro',
    title: 'Desempeño Alto en Simulacros',
    description:
      'Alcanzó un 85% o superior en la Evaluación Integral formativa de PharmaTech Pro (logro interno de aprendizaje, sin valor habilitante).',
    category: 'Excelencia',
    requirement: 'Obtener ≥ 85% en el Simulacro de Evaluación Integral dentro de la plataforma.',
    iconName: 'Award',
    hasImageAsset: false,
    rarity: 'Platino',
    learningTip:
      'Un puntaje alto en simulacros ayuda a identificar fortalezas de estudio y temas para reforzar con bibliografía oficial.',
    competencyDomain: 'desempeno_simulacro_integral',
    conditionId: 'cond-certificacion-oro',
    conditionVersion: 'v1.0',
    criterionStatus: 'pending_objective_criterion',
    acceptedEvidenceKinds: [],
    pendingCriterionReason:
      'Un porcentaje global de evaluación integral sin desglose competencial verificado no acredita una competencia individual.',
    ...PROVENANCE_DEFAULTS,
  },
];

export function isGamDoc07OrReserveBadgeId(badgeId: string): boolean {
  const normalized = badgeId.trim().toLowerCase();
  return (
    normalized.startsWith('gam-doc-07') ||
    normalized.startsWith('gam_doc_07') ||
    normalized.startsWith('gamdoc07') ||
    normalized.startsWith('ficha-') ||
    normalized.startsWith('reserve-') ||
    normalized.startsWith('reserva-')
  );
}

export function buildCompetencyBadgeCatalogMap(
  customEntries?: readonly CompetencyBadgeCatalogEntry[]
): ReadonlyMap<string, CompetencyBadgeCatalogEntry> {
  const entries =
    customEntries && customEntries.length > 0
      ? customEntries
      : PHARMATECH_COMPETENCY_BADGE_CATALOG;

  const map = new Map<string, CompetencyBadgeCatalogEntry>();
  for (const entry of entries) {
    const key = entry.badgeId.trim();
    if (key.length > 0 && !isGamDoc07OrReserveBadgeId(key) && !map.has(key)) {
      map.set(key, entry);
    }
  }
  return map;
}

export function getCompetencyBadgeCatalogEntry(
  badgeId: string,
  customEntries?: readonly CompetencyBadgeCatalogEntry[]
): CompetencyBadgeCatalogEntry | null {
  const map = buildCompetencyBadgeCatalogMap(customEntries);
  return map.get(badgeId.trim()) ?? null;
}
