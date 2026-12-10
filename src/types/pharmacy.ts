export type CaseCategory =
  | 'Interacciones'
  | 'Pediatría y Dosificación'
  | 'Almacenamiento y Cadena de Frío'
  | 'Seguridad y LASA'
  | 'Farmacovigilancia';

export type CaseDifficulty = 'Básico' | 'Intermedio' | 'Avanzado';

export interface CaseOption {
  id: string;
  text: string;
  isCorrect: boolean;
  feedback: string;
  points: number; // 0 to 25
  competency: 'Seguridad' | 'Farmacología' | 'Dispensación' | 'Comunicación';
}

export interface CaseStage {
  stageNumber: number;
  title: string;
  prompt: string;
  clinicalContext?: string;
  options: CaseOption[];
}

export interface PatientProfile {
  name: string;
  rut?: string;
  age: number | string;
  weight?: string;
  diagnosis: string;
  currentMedications: string[];
  allergies?: string[];
  notes: string;
}

export interface ClinicalCase {
  id: string;
  title: string;
  category: CaseCategory;
  difficulty: CaseDifficulty;
  environment: 'Mostrador Comunitario' | 'Farmacia Hospitalaria' | 'Almacén y Recepción';
  estimatedMinutes: number;
  patient: PatientProfile;
  prescriptionText: string;
  scenario: string;
  criticalRisk: string;
  stages: CaseStage[];
  learningPoints: string[];
  protocolReference: string;
  chileanRegulation?: string;
}

export type SimulatorLevelNumber = 1 | 2 | 3 | 4 | 5;

export interface ProgressiveOption {
  id: 'A' | 'B' | 'C' | 'D';
  text: string;
  isCorrect: boolean;
  risksIfChosen?: string;
}

export interface ProgressiveExplanation {
  clinical: string;
  technical: string;
  chileanNormative: string;
  risksSummary: string;
  safeConduct: string;
  reasoningTip: string;
}

export interface CriticalReasoningItem {
  prompt: string;
  expectedKeywords: string[];
  scoringCriteria: {
    riskIdentification: string;
    professionalLimits: string;
    normativeApplication: string;
  };
  sampleGoodAnswer: string;
}

export type SimulatorEnvironment =
  | 'Mostrador Comunitario'
  | 'Farmacia Hospitalaria'
  | 'Atención Primaria (CESFAM)'
  | 'Almacén y Droguería'
  | 'Farmacia Hospitalaria / CESFAM'
  | 'Farmacia Hospitalaria / Urgencia'
  | 'Almacén y Droguería / Mostrador'
  | 'Mostrador Comunitario / APS'
  | 'Farmacia Hospitalaria / Ambulatoria';

export interface ProgressiveCaseQuestion {
  questionNumber: number;
  level: SimulatorLevelNumber;
  levelName: string;
  competencyTested: string;
  category: string;
  environment: SimulatorEnvironment;
  patient: {
    idCode: string;
    name: string;
    age: number | string;
    motive: string;
    diagnosis: string;
    currentMedications: string[];
    allergies: string[];
    riskFactors?: string;
    additionalClinicalInfo?: string;
  };
  prescriptionText: string;
  scenario: string;
  criticalRisk: string;
  chileanRegulation: string;
  questionText: string;
  options: [ProgressiveOption, ProgressiveOption, ProgressiveOption, ProgressiveOption];
  hint: string;
  explanation: ProgressiveExplanation;
  criticalReasoning?: CriticalReasoningItem;
}

export interface BlockEvaluationReport {
  blockNumber: number;
  level: SimulatorLevelNumber;
  levelName: string;
  questionsRange: string;
  totalAnswered: number;
  firstAttemptAccuracy: number;
  secondAttemptAccuracy: number;
  totalScoreEarned: number;
  maxScorePossible: number;
  competencyBreakdown: {
    seguridad: number;
    farmacologia: number;
    normativa: number;
    dispensacion: number;
  };
  recommendations: string[];
}

export interface LessonSlide {
  id: string;
  title: string;
  subtitle?: string;
  content: string[];
  clinicalPearl?: string;
  warningAlert?: string;
  whoStandardNotice?: string;
  interactiveExercise?: {
    question: string;
    options: { text: string; correct: boolean; explanation: string }[];
  };
}

export interface LessonModule {
  id: string;
  title: string;
  category: string;
  duration: string;
  level: string;
  description: string;
  chileanLawRef?: string;
  whoNormRef?: string;
  slides: LessonSlide[];
}

export interface ExamQuestion {
  id: string;
  category: string;
  vignette?: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface DrugItem {
  id: string;
  name: string;
  commercialName: string;
  family: string;
  therapeuticClass: string;
  standardDose: string;
  route: string;
  dispensingAdvice: string;
  storage: string;
  blackBoxWarning?: string;
  majorInteractionsWith: string[];
  condicionVentaChile: 'Venta Directa (VD)' | 'Receta Médica (R)' | 'Receta Retenida (RR)' | 'Receta Cheque (RCh)' | 'Por verificar';
  bioequivalenteIsp: boolean;
  bioequivalenteStatus?: 'Por verificar' | 'Verificado';
  gesStatus?: 'Por verificar' | 'Verificado' | 'No aplica';
  regulatoryVerified?: boolean;
  regulatoryVerificationStatus?: 'por_verificar' | 'verificado';
  regulatorySourceName?: string;
  regulatorySourceUrl?: string;
  regulatoryVerifiedAt?: string;
  registroIsp?: string;
}

export interface LasaComparisonPair {
  id: string;
  nameA: string;
  tallManA: string;
  indicationA: string;
  riskA: string;
  nameB: string;
  tallManB: string;
  indicationB: string;
  riskB: string;
  confusionMechanism: string;
  preventionTip: string;
}

export type BadgeRarity = 'Bronce' | 'Plata' | 'Oro' | 'Platino' | 'Diamante';

export interface BadgeItem {
  id: string;
  title: string;
  description: string;
  category:
    | 'Seguridad'
    | 'Farmacología'
    | 'Cadena de Frío'
    | 'Cálculo'
    | 'Excelencia'
    | 'Legislación Chilena'
    | 'Simulación Crítica'
    | 'Consistencia de Estudio';
  requirement: string;
  iconName: string;
  imageUrl?: string;
  isUnlocked: boolean;
  unlockedAt?: string;
  rarity?: BadgeRarity;
  difficultyMilestone?: 'Básico' | 'Intermedio' | 'Avanzado' | 'Experto' | 'Maestría' | 'Post-50';
  progressPercent?: number;
  learningTip?: string;
  legalFramework?: string;
}

export interface ActivityLogItem {
  id: string;
  title: string;
  type: 'caso' | 'leccion' | 'evaluacion' | 'calculadora';
  timestamp: string;
  score?: number;
  detail: string;
}

export interface UserStats {
  name: string;
  role: string;
  workplace: string;
  totalStudyMinutes: number;
  streakDays: number;
  lastActiveDate: string;
  completedCasesCount: number;
  completedLessonsCount: number;
  averageScore: number;
  evaluationsPassed: number;
  competencyBreakdown: {
    seguridad: number;
    farmacologia: number;
    dispensacion: number;
    calculo: number;
    farmacovigilancia: number;
  };
}
