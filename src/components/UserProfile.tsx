import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { auth } from '../firebase/config';
import { TrophyShowcaseSection } from './trophies/TrophyShowcaseSection';
import { SubjectMedalShowcaseSection } from './trophies/SubjectMedalShowcaseSection';
import { GoogleIcon } from './GoogleLoginModal';
import {
  User,
  Clock,
  Award,
  ShieldCheck,
  CheckCircle2,
  Lock,
  Edit3,
  Save,
  Flame,
  TrendingUp,
  BarChart3,
  ThermometerSnowflake,
  Calculator,
  AlertTriangle,
  BookCheck,
  Eye,
  RotateCcw,
  BookOpen,
  Stethoscope,
  ChevronRight,
  Sparkles,
  GraduationCap,
  Smartphone,
  Download,
  Crown,
  Building2,
  Check,
  Radio,
  ExternalLink,
  MessageCircle,
  Brain,
  Scale,
  FileCheck,
  Layers,
  MessageSquareHeart,
  Target,
  HeartPulse,
  LockKeyhole,
  ShieldAlert,
  FileDown,
  Search,
  Trophy,
  Copy,
  Share2,
} from 'lucide-react';
import { ALL_BADGES } from '../data/badgesData';
import { BadgeItem, BadgeRarity, ActivityLogItem } from '../types/pharmacy';
import { MedalDetailModal } from './profile/MedalDetailModal';
import { MedalMedallionBadge } from './profile/MedalMedallionBadge';
import { SuggestionsSurveyModal } from './SuggestionsSurveyModal';
import { WeeklyPerformanceSummary } from './WeeklyPerformanceSummary';
import { useSubscription, MASTER_ADMIN_EMAIL } from '../context/SubscriptionContext';
import {
  TrafficStats,
  getLocalTrafficStats,
  subscribeToFounderTrafficStats,
} from '../services/visitTracker';

interface UserProfileProps {
  completedCases: string[];
  completedLessons: string[];
  caseScores: { [caseId: string]: number };
  studyMinutes: number;
  completedStudentLessons?: string[];
  studentExamScore?: number;
  onNavigateToCases: () => void;
  onNavigateToLessons: () => void;
  onNavigateToStudents?: () => void;
  onOpenInstallModal?: () => void;
  onOpenVisitsCounter?: () => void;
  onOpenDataProtection?: () => void;
}

export const UserProfile: React.FC<UserProfileProps> = ({
  completedCases,
  completedLessons,
  caseScores,
  studyMinutes,
  completedStudentLessons = [],
  studentExamScore = 0,
  onNavigateToCases,
  onNavigateToLessons,
  onNavigateToStudents,
  onOpenInstallModal,
  onOpenVisitsCounter,
  onOpenDataProtection,
}) => {
  const { user, isGoogleSession, openLoginModal, switchAccount, logout, updateUserProfile } = useAuth();
  const [isSuggestionsOpen, setIsSuggestionsOpen] = useState(false);
  const {
    isMasterAdmin,
    openSubscriptionModal,
  } = useSubscription();

  // User custom info saved in localStorage or active session (neutral defaults, no fake accreditation)
  const [userName, setUserName] = useState<string>(() => {
    return user?.name || localStorage.getItem('pharmatech_user_name') || 'Perfil de Estudio (Local)';
  });
  const [userRole, setUserRole] = useState<string>(() => {
    return user?.role || localStorage.getItem('pharmatech_user_role') || 'Estudiante / Participante (Modo Local)';
  });
  const [userWorkplace, setUserWorkplace] = useState<string>(() => {
    return user?.institution || localStorage.getItem('pharmatech_user_workplace') || 'Sin institución asignada';
  });

  useEffect(() => {
    if (user) {
      setUserName(user.name);
      setUserRole(user.role);
      setUserWorkplace(user.institution);
    } else {
      setUserName(localStorage.getItem('pharmatech_user_name') || 'Perfil de Estudio (Local)');
      setUserRole(localStorage.getItem('pharmatech_user_role') || 'Estudiante / Participante (Modo Local)');
      setUserWorkplace(localStorage.getItem('pharmatech_user_workplace') || 'Sin institución asignada');
    }
  }, [user]);

  // Live founder traffic stats (exclusively for isMasterAdmin account)
  const [founderStats, setFounderStats] = useState<TrafficStats>(getLocalTrafficStats);

  useEffect(() => {
    if (!isMasterAdmin) return;
    const unsub = subscribeToFounderTrafficStats((s) => {
      setFounderStats(s);
    });

    return () => {
      unsub();
    };
  }, [isMasterAdmin]);

  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [badgeFilter, setBadgeFilter] = useState<'all' | 'unlocked' | 'locked'>('all');
  const [badgeCategoryFilter, setBadgeCategoryFilter] = useState<string>('all');
  const [badgeRarityFilter, setBadgeRarityFilter] = useState<'all' | BadgeRarity>('all');
  const [badgeSearchTerm, setBadgeSearchTerm] = useState<string>('');
  const [selectedBadgeModal, setSelectedBadgeModal] = useState<BadgeItem | null>(null);

  const getFirebaseIdToken = useCallback(async () => {
    if (!isGoogleSession || !auth.currentUser) {
      return null;
    }
    return auth.currentUser.getIdToken();
  }, [isGoogleSession]);

  const handleSaveProfile = () => {
    setIsEditing(false);
    localStorage.setItem('pharmatech_user_name', userName);
    localStorage.setItem('pharmatech_user_role', userRole);
    localStorage.setItem('pharmatech_user_workplace', userWorkplace);
    if (user) {
      updateUserProfile({
        name: userName,
        role: userRole,
        institution: userWorkplace,
      });
    }
  };

  // Calculate scores and unlocked badges
  const totalCasesCount = 6;
  const totalLessonsCount = 6;

  const scoresList = Object.values(caseScores);
  const averageScore = scoresList.length > 0
    ? Math.round(scoresList.reduce((a, b) => a + b, 0) / scoresList.length)
    : completedCases.length > 0 ? 88 : 0;

  // Read progressive simulator state and new features from localStorage
  let simProgressive: { questionIndex: number; bestStreak: number; currentStreak?: number; answersHistory?: Record<string, any> } = {
    questionIndex: 0,
    bestStreak: 0,
    answersHistory: {},
  };
  try {
    const savedSim = localStorage.getItem('pharmatech_sim_progressive_state_v2');
    if (savedSim) simProgressive = JSON.parse(savedSim);
  } catch {}

  let masteredCardsCount = 0;
  try {
    const savedCards = localStorage.getItem('pharmatech_ds466_mastered_cards');
    if (savedCards) masteredCardsCount = JSON.parse(savedCards).length;
  } catch {}

  const isFeedbackSent = typeof window !== 'undefined' && localStorage.getItem('pharmatech_user_feedback_sent') === 'true';
  const isRxValidatorUsed = typeof window !== 'undefined' && localStorage.getItem('pharmatech_rx_validator_used') === 'true';
  const isFaqVisited = typeof window !== 'undefined' && localStorage.getItem('pharmatech_faq_visited') === 'true';
  const hasHighJustification = typeof window !== 'undefined' && localStorage.getItem('pharmatech_justification_high') === 'true';
  const isPdfDownloaded = typeof window !== 'undefined' && localStorage.getItem('pharmatech_pdf_downloaded') === 'true';

  const answeredQuestionsCount = Object.keys(simProgressive.answersHistory || {}).length;
  const maxQuestionNumberReached = Math.max(
    simProgressive.questionIndex + 1,
    ...Object.keys(simProgressive.answersHistory || {}).map(Number),
    0
  );

  const firstAttemptCorrectCount = Object.values(simProgressive.answersHistory || {}).filter(
    (a: any) => a && a.wasCorrect && a.attemptCount === 1
  ).length;

  // Determine badge unlocked states and progress percentages dynamically
  const badgesWithStatus: BadgeItem[] = ALL_BADGES.map((b) => {
    let unlocked = false;
    let unlockedAt: string | undefined = undefined;
    let progressPercent = 0;

    // 1. Hitos de Dificultad Progresiva (Simulador Crítico 2.0)
    if (b.id === 'badge-sim-nivel-1') {
      unlocked = maxQuestionNumberReached >= 10;
      progressPercent = Math.min(100, Math.round((Math.min(10, maxQuestionNumberReached) / 10) * 100));
      if (unlocked) unlockedAt = 'Nivel 1 Superado';
    } else if (b.id === 'badge-sim-nivel-2') {
      unlocked = maxQuestionNumberReached >= 20;
      progressPercent = Math.min(100, Math.max(0, Math.round(((Math.min(20, maxQuestionNumberReached) - 10) / 10) * 100)));
      if (unlocked) unlockedAt = 'Nivel 2 Superado';
    } else if (b.id === 'badge-sim-nivel-3') {
      unlocked = maxQuestionNumberReached >= 30;
      progressPercent = Math.min(100, Math.max(0, Math.round(((Math.min(30, maxQuestionNumberReached) - 20) / 10) * 100)));
      if (unlocked) unlockedAt = 'Nivel 3 Superado';
    } else if (b.id === 'badge-sim-nivel-4') {
      unlocked = maxQuestionNumberReached >= 40;
      progressPercent = Math.min(100, Math.max(0, Math.round(((Math.min(40, maxQuestionNumberReached) - 30) / 10) * 100)));
      if (unlocked) unlockedAt = 'Nivel 4 Superado';
    } else if (b.id === 'badge-sim-nivel-5') {
      unlocked = maxQuestionNumberReached >= 50;
      progressPercent = Math.min(100, Math.max(0, Math.round(((Math.min(50, maxQuestionNumberReached) - 40) / 10) * 100)));
      if (unlocked) unlockedAt = 'Maestría 50 Casos';
    } else if (b.id === 'badge-sim-post-50') {
      unlocked = maxQuestionNumberReached > 50;
      progressPercent = maxQuestionNumberReached > 50 ? 100 : Math.min(95, Math.round((maxQuestionNumberReached / 51) * 100));
      if (unlocked) unlockedAt = 'Gran Maestro';
    } else if (b.id === 'badge-racha-clinica') {
      const best = Math.max(simProgressive.bestStreak || 0, simProgressive.currentStreak || 0);
      unlocked = best >= 5;
      progressPercent = Math.min(100, Math.round((best / 5) * 100));
      if (unlocked) unlockedAt = `${best} seguidos`;
    } else if (b.id === 'badge-racha-imparable') {
      const best = Math.max(simProgressive.bestStreak || 0, simProgressive.currentStreak || 0);
      unlocked = best >= 10;
      progressPercent = Math.min(100, Math.round((best / 10) * 100));
      if (unlocked) unlockedAt = `${best} invictos`;
    } else if (b.id === 'badge-criterio-justificado') {
      unlocked = hasHighJustification || maxQuestionNumberReached >= 21;
      progressPercent = unlocked ? 100 : (maxQuestionNumberReached >= 10 ? 60 : 30);
      if (unlocked) unlockedAt = 'Fundamentado';
    } else if (b.id === 'badge-primer-intento-certero') {
      unlocked = firstAttemptCorrectCount >= 5;
      progressPercent = Math.min(100, Math.round((firstAttemptCorrectCount / 5) * 100));
      if (unlocked) unlockedAt = `${firstAttemptCorrectCount} directos`;
    }
    // 2. Normativa Farmacéutica Chilena
    else if (b.id === 'badge-legislacion-chilena') {
      unlocked = completedCases.includes('caso-6-psicotropicos-ds405') || completedLessons.includes('mod-6-legislacion-chilena') || maxQuestionNumberReached >= 15;
      progressPercent = unlocked ? 100 : Math.min(90, maxQuestionNumberReached * 6);
      if (unlocked) unlockedAt = 'Completado';
    } else if (b.id === 'badge-receta-cheque') {
      unlocked = completedCases.includes('caso-6-psicotropicos-ds405') || maxQuestionNumberReached >= 25 || isRxValidatorUsed;
      progressPercent = unlocked ? 100 : (isRxValidatorUsed ? 80 : 40);
      if (unlocked) unlockedAt = 'D.S. 404/405';
    } else if (b.id === 'badge-auditor-recetas') {
      unlocked = isRxValidatorUsed || maxQuestionNumberReached >= 4;
      progressPercent = unlocked ? 100 : 35;
      if (unlocked) unlockedAt = 'Practicado';
    } else if (b.id === 'badge-validador-fea') {
      unlocked = maxQuestionNumberReached >= 34 || isRxValidatorUsed;
      progressPercent = unlocked ? 100 : Math.min(90, Math.round((maxQuestionNumberReached / 34) * 100));
      if (unlocked) unlockedAt = 'Ley 19.799';
    } else if (b.id === 'badge-defensor-anticanela') {
      unlocked = maxQuestionNumberReached >= 10 || completedLessons.includes('mod-6-legislacion-chilena');
      progressPercent = unlocked ? 100 : Math.min(90, maxQuestionNumberReached * 10);
      if (unlocked) unlockedAt = 'Ley 20.724';
    } else if (b.id === 'badge-faq-consultor') {
      unlocked = isFaqVisited || maxQuestionNumberReached >= 8;
      progressPercent = unlocked ? 100 : 30;
      if (unlocked) unlockedAt = 'Consultado';
    } else if (b.id === 'badge-escudo-bioequivalente') {
      unlocked = maxQuestionNumberReached >= 5 || completedCases.length >= 1;
      progressPercent = unlocked ? 100 : 50;
      if (unlocked) unlockedAt = 'Practicado';
    }
    // 3. Seguridad y Farmacovigilancia
    else if (b.id === 'badge-centinela-ram') {
      unlocked = completedCases.includes('caso-5-anticoagulante-fitoterapia') || completedLessons.includes('mod-5-farmacovigilancia') || maxQuestionNumberReached >= 16;
      progressPercent = unlocked ? 100 : 45;
      if (unlocked) unlockedAt = 'RED-RAM ISP';
    } else if (b.id === 'badge-ojo-lasa') {
      unlocked = completedCases.includes('caso-4-lasa-clorpropamida') || completedLessons.includes('mod-2-bpd-seguridad') || maxQuestionNumberReached >= 5;
      progressPercent = unlocked ? 100 : 40;
      if (unlocked) unlockedAt = 'Tall Man Safe';
    } else if (b.id === 'badge-frio-master') {
      unlocked = completedCases.includes('caso-3-cadena-frio-almacen') || completedLessons.includes('mod-4-cadena-frio') || maxQuestionNumberReached >= 3;
      progressPercent = unlocked ? 100 : 30;
      if (unlocked) unlockedAt = '2°C a 8°C NT147';
    } else if (b.id === 'badge-calculo-exacto') {
      unlocked = completedCases.includes('caso-2-pediatria-amoxicilina') || completedLessons.includes('mod-3-calculo-dosificacion') || maxQuestionNumberReached >= 17;
      progressPercent = unlocked ? 100 : 40;
      if (unlocked) unlockedAt = 'Dosimetría';
    } else if (b.id === 'badge-primer-caso') {
      unlocked = completedCases.length >= 1 || answeredQuestionsCount >= 1;
      progressPercent = unlocked ? 100 : 0;
      if (unlocked) unlockedAt = 'Iniciado';
    } else if (b.id === 'badge-polifarmacia-senior') {
      unlocked = maxQuestionNumberReached >= 21 || completedCases.includes('caso-1-interaccion-hta');
      progressPercent = unlocked ? 100 : Math.min(90, Math.round((maxQuestionNumberReached / 21) * 100));
      if (unlocked) unlockedAt = 'Criterios STOPP';
    } else if (b.id === 'badge-bpd-integral') {
      unlocked = completedLessons.length >= 4 || maxQuestionNumberReached >= 12;
      progressPercent = unlocked ? 100 : Math.min(90, Math.round((Math.max(completedLessons.length / 4, maxQuestionNumberReached / 12)) * 100));
      if (unlocked) unlockedAt = 'BPD Completado';
    }
    // 4. Consistencia de Estudio
    else if (b.id === 'badge-primeros-pasos') {
      unlocked = studyMinutes >= 15;
      progressPercent = Math.min(100, Math.round((studyMinutes / 15) * 100));
      if (unlocked) unlockedAt = `${studyMinutes} min`;
    } else if (b.id === 'badge-constancia-estudio') {
      unlocked = studyMinutes >= 30;
      progressPercent = Math.min(100, Math.round((studyMinutes / 30) * 100));
      if (unlocked) unlockedAt = `${studyMinutes} min`;
    } else if (b.id === 'badge-veterano-estudio') {
      unlocked = studyMinutes >= 60;
      progressPercent = Math.min(100, Math.round((studyMinutes / 60) * 100));
      if (unlocked) unlockedAt = `${studyMinutes} min`;
    } else if (b.id === 'badge-erudito-horas') {
      unlocked = studyMinutes >= 120;
      progressPercent = Math.min(100, Math.round((studyMinutes / 120) * 100));
      if (unlocked) unlockedAt = `${studyMinutes} min`;
    } else if (b.id === 'badge-flashcards-master') {
      unlocked = masteredCardsCount >= 5;
      progressPercent = Math.min(100, Math.round((masteredCardsCount / 5) * 100));
      if (unlocked) unlockedAt = `${masteredCardsCount} tarjetas`;
    } else if (b.id === 'badge-flashcards-experto') {
      unlocked = masteredCardsCount >= 10;
      progressPercent = Math.min(100, Math.round((masteredCardsCount / 10) * 100));
      if (unlocked) unlockedAt = `${masteredCardsCount} tarjetas`;
    } else if (b.id === 'badge-explorador-vademecum') {
      unlocked = maxQuestionNumberReached >= 2 || Boolean(localStorage.getItem('pharmatech_isp_custom_sheets'));
      progressPercent = unlocked ? 100 : 50;
      if (unlocked) unlockedAt = 'Exploración';
    } else if (b.id === 'badge-descarga-pdf') {
      unlocked = isPdfDownloaded;
      progressPercent = isPdfDownloaded ? 100 : 25;
      if (unlocked) unlockedAt = 'PDF Descargado';
    } else if (b.id === 'badge-comunidad-activa') {
      unlocked = isFeedbackSent;
      progressPercent = isFeedbackSent ? 100 : 0;
      if (unlocked) unlockedAt = 'Colaborador';
    }
    // 5. Excelencia y Titulación
    else if (b.id === 'badge-estudiante-destacado') {
      unlocked = Boolean((studentExamScore && studentExamScore >= 5.5) || (completedStudentLessons && completedStudentLessons.length >= 2));
      progressPercent = studentExamScore ? Math.min(100, Math.round((studentExamScore / 5.5) * 100)) : (completedStudentLessons.length > 0 ? 60 : 20);
      if (unlocked) unlockedAt = studentExamScore ? `Nota ${studentExamScore.toFixed(1)}` : 'Distinción TENS';
    } else if (b.id === 'badge-certificacion-oro') {
      const assessmentScore = Number(localStorage.getItem('pharmatech_latest_assessment_score') || 0);
      unlocked = (averageScore >= 85 && (completedCases.length >= 3 || answeredQuestionsCount >= 10)) || assessmentScore >= 85;
      progressPercent = Math.min(100, Math.round((Math.max(averageScore || 70, assessmentScore) / 85) * 100));
      if (unlocked) unlockedAt = assessmentScore >= 85 ? `${assessmentScore}% en Evaluación` : `≥ 85% Promedio`;
    }

    return {
      ...b,
      isUnlocked: unlocked,
      unlockedAt,
      progressPercent,
    };
  });

  const unlockedBadgesCount = badgesWithStatus.filter((b) => b.isUnlocked).length;
  const totalBadgesCount = badgesWithStatus.length;
  const unlockedBadgesPercent = Math.round((unlockedBadgesCount / Math.max(1, totalBadgesCount)) * 100);

  // Counts by Rarity Tier
  const diamanteCount = badgesWithStatus.filter((b) => b.rarity === 'Diamante' && b.isUnlocked).length;
  const platinoCount = badgesWithStatus.filter((b) => b.rarity === 'Platino' && b.isUnlocked).length;
  const oroCount = badgesWithStatus.filter((b) => b.rarity === 'Oro' && b.isUnlocked).length;
  const plataCount = badgesWithStatus.filter((b) => b.rarity === 'Plata' && b.isUnlocked).length;
  const bronceCount = badgesWithStatus.filter((b) => b.rarity === 'Bronce' && b.isUnlocked).length;

  const getLearningRank = (count: number) => {
    if (count >= 28) return 'Nivel 5 · Maestría de Práctica (Interno)';
    if (count >= 20) return 'Nivel 4 · Dominio Avanzado (Interno)';
    if (count >= 13) return 'Nivel 3 · Criterio Intermedio-Alto (Interno)';
    if (count >= 6) return 'Nivel 2 · Práctica en Progreso (Interno)';
    return 'Nivel 1 · Inicio de Aprendizaje';
  };

  const filteredBadges = badgesWithStatus.filter((b) => {
    if (badgeFilter === 'unlocked' && !b.isUnlocked) return false;
    if (badgeFilter === 'locked' && b.isUnlocked) return false;
    if (badgeCategoryFilter !== 'all' && b.category !== badgeCategoryFilter) return false;
    if (badgeRarityFilter !== 'all' && b.rarity !== badgeRarityFilter) return false;
    if (badgeSearchTerm.trim()) {
      const q = badgeSearchTerm.toLowerCase().trim();
      const match =
        b.title.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q) ||
        b.requirement.toLowerCase().includes(q) ||
        (b.legalFramework && b.legalFramework.toLowerCase().includes(q)) ||
        (b.learningTip && b.learningTip.toLowerCase().includes(q));
      if (!match) return false;
    }
    return true;
  });

  // Calculate dynamic competency breakdown percentages
  const baseFactor = completedCases.length * 15 + completedLessons.length * 8;
  const compSeguridad = Math.min(100, Math.max(30, 45 + baseFactor + (completedCases.includes('caso-4-lasa-clorpropamida') ? 25 : 0)));
  const compFarmacologia = Math.min(100, Math.max(25, 40 + baseFactor + (completedCases.includes('caso-1-interaccion-hta') ? 25 : 0)));
  const compDispensacion = Math.min(100, Math.max(35, 50 + baseFactor));
  const compCalculo = Math.min(100, Math.max(20, 35 + (completedCases.includes('caso-2-pediatria-amoxicilina') ? 45 : 0) + (completedLessons.includes('mod-3-calculo-dosificacion') ? 20 : 0)));
  const compFarmacovigilancia = Math.min(100, Math.max(20, 35 + (completedCases.includes('caso-5-anticoagulante-fitoterapia') ? 45 : 0) + (completedLessons.includes('mod-5-farmacovigilancia') ? 20 : 0)));
  const compLegislacion = Math.min(100, Math.max(30, 45 + (completedCases.includes('caso-6-psicotropicos-ds405') ? 35 : 0) + (completedLessons.includes('mod-6-legislacion-chilena') ? 20 : 0)));

  // Mock activity entries based on user progress
  const activityLogs: ActivityLogItem[] = [
    ...(completedCases.map((cId, idx) => ({
      id: `act-case-${idx}`,
      title: `Resolución de Caso Clínico (${cId})`,
      type: 'caso' as const,
      timestamp: 'Hoy',
      score: caseScores[cId] || 90,
      detail: 'Completó todas las fases de decisión con fundamentación clínica.',
    }))),
    ...(completedLessons.map((lId, idx) => ({
      id: `act-les-${idx}`,
      title: `Módulo Teórico Finalizado (${lId})`,
      type: 'leccion' as const,
      timestamp: 'Reciente',
      detail: 'Lectura completa de diapositivas y micro-quiz aprobado.',
    }))),
    {
      id: 'act-init',
      title: 'Sesión de Entrenamiento Clínico Iniciada',
      type: 'calculadora',
      timestamp: 'Hoy',
      detail: 'Registro en la plataforma PharmaTech Pro con métricas de BPD activas.',
    },
  ];

  // Helper to render icon by name
  const renderBadgeIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-teal-600" />;
      case 'ThermometerSnowflake': return <ThermometerSnowflake className="w-5 h-5 text-sky-600" />;
      case 'Eye': return <Eye className="w-5 h-5 text-indigo-600" />;
      case 'Calculator': return <Calculator className="w-5 h-5 text-amber-600" />;
      case 'AlertTriangle': return <AlertTriangle className="w-5 h-5 text-rose-600" />;
      case 'Award': return <Award className="w-5 h-5 text-emerald-600" />;
      case 'Clock': return <Clock className="w-5 h-5 text-violet-600" />;
      case 'BookCheck': return <BookCheck className="w-5 h-5 text-teal-600" />;
      case 'GraduationCap': return <GraduationCap className="w-5 h-5 text-blue-600" />;
      case 'Brain': return <Brain className="w-5 h-5 text-indigo-600" />;
      case 'Scale': return <Scale className="w-5 h-5 text-purple-600" />;
      case 'Crown': return <Crown className="w-5 h-5 text-amber-500" />;
      case 'Flame': return <Flame className="w-5 h-5 text-rose-500 fill-rose-400" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-amber-500" />;
      case 'Layers': return <Layers className="w-5 h-5 text-teal-600" />;
      case 'BookOpen': return <BookOpen className="w-5 h-5 text-blue-600" />;
      case 'FileCheck': return <FileCheck className="w-5 h-5 text-emerald-600" />;
      case 'MessageSquareHeart': return <MessageSquareHeart className="w-5 h-5 text-rose-500" />;
      case 'Stethoscope': return <Stethoscope className="w-5 h-5 text-sky-600" />;
      case 'Target': return <Target className="w-5 h-5 text-red-600" />;
      case 'HeartPulse': return <HeartPulse className="w-5 h-5 text-rose-600" />;
      case 'LockKeyhole': return <LockKeyhole className="w-5 h-5 text-indigo-600" />;
      case 'ShieldAlert': return <ShieldAlert className="w-5 h-5 text-amber-600" />;
      case 'FileDown': return <FileDown className="w-5 h-5 text-teal-600" />;
      case 'CheckCircle2': return <CheckCircle2 className="w-5 h-5 text-emerald-600" />;
      default: return <Award className="w-5 h-5 text-teal-600" />;
    }
  };

  const handleResetStats = () => {
    if (window.confirm('¿Deseas reiniciar tus estadísticas de estudio y progreso local?')) {
      localStorage.removeItem('pharmatech_completed_cases');
      localStorage.removeItem('pharmatech_completed_lessons');
      localStorage.removeItem('pharmatech_study_minutes');
      window.location.reload();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Profile Header & Identity Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-slate-100">
          <div className="flex items-start sm:items-center gap-4">
            <div className="relative shrink-0">
              {user?.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt={userName}
                  className="w-14 h-14 rounded-2xl border-2 border-teal-500 object-cover shadow-sm"
                />
              ) : (
                <div className="w-14 h-14 rounded-2xl bg-teal-600 text-white flex items-center justify-center shadow-sm font-display text-xl font-bold">
                  <User className="w-7 h-7" />
                </div>
              )}
              {isGoogleSession && (
                <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-white shadow-xs border border-slate-200 flex items-center justify-center p-0.5" title="Cuenta Google verificada">
                  <GoogleIcon className="w-3.5 h-3.5" />
                </div>
              )}
            </div>

            <div className="space-y-1">
              {isEditing ? (
                <div className="space-y-2">
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="p-1.5 text-base font-bold text-slate-900 border border-slate-300 rounded-md block w-full sm:w-72"
                  />
                  <input
                    type="text"
                    value={userRole}
                    onChange={(e) => setUserRole(e.target.value)}
                    className="p-1.5 text-xs text-slate-600 border border-slate-300 rounded-md block w-full sm:w-72"
                  />
                  <input
                    type="text"
                    value={userWorkplace}
                    onChange={(e) => setUserWorkplace(e.target.value)}
                    className="p-1.5 text-xs text-slate-500 border border-slate-300 rounded-md block w-full sm:w-72"
                  />
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
                      {userName}
                    </h2>
                    {isGoogleSession ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        Cuenta Google Verificada
                      </span>
                    ) : user ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold bg-amber-50 text-amber-800 border border-amber-200 rounded-full">
                        Perfil Local (Demo · Sin Firestore)
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold bg-slate-100 text-slate-600 border border-slate-200 rounded-full">
                        Perfil Local (Invitado)
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-medium text-teal-800">
                    {userRole}
                  </p>
                  <p className="text-xs text-slate-500">
                    {userWorkplace}
                  </p>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {isEditing ? (
              <button
                onClick={handleSaveProfile}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg transition-colors cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                Guardar Perfil
              </button>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                Editar Datos
              </button>
            )}

            <button
              onClick={handleResetStats}
              title="Reiniciar progreso"
              className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Google / Local Account Status Card */}
        <div className="my-4 p-3.5 rounded-xl border border-slate-200/90 bg-linear-to-r from-slate-50 via-teal-50/20 to-blue-50/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 shadow-2xs flex items-center justify-center shrink-0">
              {isGoogleSession ? (
                <GoogleIcon className="w-5 h-5" />
              ) : (
                <User className="w-5 h-5 text-slate-600" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-slate-900">
                  {isGoogleSession
                    ? 'Cuenta Google Verificada y Conectada'
                    : user
                    ? 'Perfil Local de Demostración (No es cuenta Google)'
                    : 'Modo Local (Invitado sin sesión Google)'}
                </span>
                {isGoogleSession ? (
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-100 text-emerald-800 font-mono">
                    Sincronizada con Firestore
                  </span>
                ) : (
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-100 text-amber-800 font-mono">
                    Solo Navegador · Sin Firestore
                  </span>
                )}
              </div>
              <div className="text-slate-600 font-mono text-[11px] mt-0.5">
                {isGoogleSession
                  ? user?.email
                  : user
                  ? `${user.email} — Perfil ficticio de práctica local (sin verificación Google ni respaldo en la nube).`
                  : 'Tus avances se guardan solo en este navegador. Inicia sesión real con Google para sincronizar con Firestore.'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {user ? (
              <>
                <button
                  onClick={switchAccount}
                  className="px-3 py-1.5 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg font-medium text-slate-700 transition-colors cursor-pointer"
                >
                  {isGoogleSession ? 'Cambiar cuenta' : 'Conectar Google o cambiar'}
                </button>
                <button
                  onClick={logout}
                  className="px-2.5 py-1.5 text-red-600 hover:bg-red-50 rounded-lg font-medium transition-colors cursor-pointer"
                >
                  {isGoogleSession ? 'Cerrar sesión' : 'Salir de demo'}
                </button>
              </>
            ) : (
              <button
                onClick={openLoginModal}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-semibold transition-colors cursor-pointer shadow-xs"
              >
                <GoogleIcon className="w-3.5 h-3.5" />
                <span>Acceder con Google</span>
              </button>
            )}
          </div>
        </div>

        {/* Data Storage & Privacy Notice Card (Honest scope, no overclaims) */}
        <div className="my-4 p-4 rounded-xl border border-slate-200 bg-slate-50/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-start sm:items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-teal-700 text-white flex items-center justify-center shrink-0 shadow-2xs">
              <ShieldCheck className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-slate-900">
                  Almacenamiento Local, Firestore y Uso Seguro de Datos
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-teal-100 text-teal-800 border border-teal-200 font-mono">
                  Local vs Cloud Firestore
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-100 text-amber-900 border border-amber-200">
                  Sin datos de pacientes
                </span>
              </div>
              <p className="text-slate-600 text-[11px] mt-1 max-w-2xl leading-relaxed">
                En modo local o demo los datos quedan en tu navegador (<code className="font-mono">localStorage</code>). Solo al iniciar sesión real con Google se sincronizan en Firestore bajo tu UID. <strong>No ingreses datos que identifiquen a pacientes reales.</strong>
              </p>
            </div>
          </div>

          {onOpenDataProtection && (
            <button
              onClick={onOpenDataProtection}
              className="px-3.5 py-1.5 bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 rounded-lg font-semibold transition-colors cursor-pointer shrink-0 shadow-2xs flex items-center gap-1.5 self-start sm:self-auto"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-teal-700" />
              <span>Ver Información de Privacidad</span>
            </button>
          )}
        </div>

        {/* Unboxed metadata strip */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 pt-1">
          <span className="font-semibold text-teal-700">Registro de Estudio Interno</span>
          <span aria-hidden="true">·</span>
          <span>Uso formativo complementario</span>
          <span aria-hidden="true">·</span>
          <span>No constituye credencial ni habilitación oficial</span>
        </div>
      </div>

      {/* 4 Essential Quantitative KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Cases Metric */}
        <div className="p-5 rounded-xl bg-white border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-600">Casos Clínicos</span>
            <Stethoscope className="w-4 h-4 text-teal-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-slate-900 tabular-nums">
            {completedCases.length} <span className="text-sm font-normal text-slate-400">/ {totalCasesCount}</span>
          </div>
          <div className="mt-2 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-teal-600 h-full rounded-full transition-all"
              style={{ width: `${(completedCases.length / totalCasesCount) * 100}%` }}
            />
          </div>
          <div className="text-[11px] text-slate-500 mt-2 flex justify-between">
            <span>Progreso</span>
            <span className="font-mono font-bold tabular-nums">
              {Math.round((completedCases.length / totalCasesCount) * 100)}%
            </span>
          </div>
        </div>

        {/* Lessons Metric */}
        <div className="p-5 rounded-xl bg-white border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-600">Lecciones BPD</span>
            <BookOpen className="w-4 h-4 text-teal-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-slate-900 tabular-nums">
            {completedLessons.length} <span className="text-sm font-normal text-slate-400">/ {totalLessonsCount}</span>
          </div>
          <div className="mt-2 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-teal-600 h-full rounded-full transition-all"
              style={{ width: `${(completedLessons.length / totalLessonsCount) * 100}%` }}
            />
          </div>
          <div className="text-[11px] text-slate-500 mt-2 flex justify-between">
            <span>Progreso</span>
            <span className="font-mono font-bold tabular-nums">
              {Math.round((completedLessons.length / totalLessonsCount) * 100)}%
            </span>
          </div>
        </div>

        {/* Study Time Metric */}
        <div className="p-5 rounded-xl bg-white border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-600">Tiempo Dedicado</span>
            <Clock className="w-4 h-4 text-teal-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-slate-900 tabular-nums">
            {studyMinutes >= 60 ? `${(studyMinutes / 60).toFixed(1)} h` : `${studyMinutes} min`}
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs text-amber-700 font-medium">
            <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            <span>Racha activa de estudio</span>
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            Entrenamiento continuo registrado
          </div>
        </div>

        {/* Badges / Performance Metric */}
        <div className="p-5 rounded-xl bg-white border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-600">Insignias Ganadas</span>
            <Award className="w-4 h-4 text-teal-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-slate-900 tabular-nums">
            {unlockedBadgesCount} <span className="text-sm font-normal text-slate-400">/ {ALL_BADGES.length}</span>
          </div>
          <div className="mt-2 flex items-center gap-1 text-xs text-emerald-700 font-medium">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>{averageScore > 0 ? `${averageScore}% precisión media` : 'En progreso'}</span>
          </div>
          <div className="text-[11px] text-slate-500 mt-1">
            Basado en decisiones clínicas
          </div>
        </div>
      </div>

      {/* Monthly Subscription & Educational Access Status Card */}
      <div className={`p-5 rounded-xl border shadow-xs transition-all ${
        isMasterAdmin
          ? 'bg-gradient-to-r from-amber-500/10 via-amber-50/80 to-teal-50/50 border-amber-300'
          : 'bg-gradient-to-r from-teal-50/80 via-emerald-50/50 to-white border-teal-200'
      }`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 shadow-2xs ${
              isMasterAdmin
                ? 'bg-amber-500 text-white shadow-amber-200'
                : 'bg-teal-600 text-white shadow-teal-200'
            }`}>
              {isMasterAdmin ? (
                <Crown className="w-6 h-6" />
              ) : (
                <GraduationCap className="w-6 h-6" />
              )}
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="text-base font-bold text-slate-900 font-display">
                  {isMasterAdmin
                    ? '👑 Cuenta Máster Fundador con Acceso Total Permanente'
                    : '🎓 Acceso Educativo Abierto (100% Gratuito · Comunidad TENS)'}
                </h4>
                {isMasterAdmin ? (
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-300">
                    VIP Máster Vitalicio
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                    Acceso 100% Gratuito · $0 CLP
                  </span>
                )}
              </div>

              <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
                {isMasterAdmin ? (
                  <>
                    La cuenta <strong className="font-mono text-teal-900">{MASTER_ADMIN_EMAIL}</strong> cuenta con acceso total ilimitado a absolutamente <strong>todas las características y funciones</strong> del sistema sin restricciones.
                  </>
                ) : (
                  <>
                    Todas las herramientas formativas, casos clínicos de simulación, lecciones BPD, auditor de recetas D.S. 466, preceptor clínico con IA y centro de evaluaciones están <strong>100% habilitadas de manera gratuita</strong> para toda la comunidad TENS y estudiantes de la salud, sin cobros ni suscripciones.
                  </>
                )}
              </p>

              {/* Student Free Zone Reassurance Notice */}
              <div className="pt-1 flex items-center gap-1.5 text-[11px] text-teal-800 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                <span>
                  <strong>Garantía Formativa:</strong> Plataforma abierta y sin aranceles mientras se formaliza el marco legal y tributario del proyecto en Chile.
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0 pt-2 lg:pt-0">
            {isMasterAdmin ? (
              <div className="px-3.5 py-2 rounded-lg bg-amber-500/15 border border-amber-400 text-amber-900 text-xs font-bold flex items-center gap-1.5">
                <Check className="w-4 h-4 text-amber-700" />
                <span>Todas las funciones habilitadas</span>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => openSubscriptionModal('Información de Acceso Educativo Gratuito')}
                  className="px-3.5 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition-all shadow-xs hover:shadow cursor-pointer flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5 text-teal-200" />
                  <span>Información de Acceso Libre</span>
                </button>
                {onNavigateToStudents && (
                  <button
                    onClick={onNavigateToStudents}
                    className="px-3 py-2 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-900 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <GraduationCap className="w-3.5 h-3.5 text-blue-700" />
                    <span>Zona Estudiantes</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* EXCLUSIVO CUENTA FUNDADOR: MOSTRADOR DE VISITAS & AUDIENCIA */}
      {isMasterAdmin && (
        <div className="bg-gradient-to-r from-amber-500/10 via-amber-50/80 to-slate-50 rounded-2xl border-2 border-amber-400/80 p-6 shadow-sm relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-amber-200">
            <div className="flex items-start sm:items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-amber-600 text-white flex items-center justify-center shadow-sm shrink-0">
                <Eye className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 font-display">
                    Mostrador Oficial de Visitas de la Plataforma
                  </h3>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-mono font-bold border border-emerald-300">
                    <Radio className="w-2.5 h-2.5 animate-ping text-emerald-600" />
                    En Vivo · Firestore
                  </span>
                </div>
                <p className="text-xs text-amber-900 font-medium mt-0.5 flex items-center gap-1.5 flex-wrap">
                  <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                  <span>Visible únicamente para tu cuenta de fundador:</span>
                  <span className="font-mono font-bold text-amber-950 underline">{MASTER_ADMIN_EMAIL}</span>
                </p>
              </div>
            </div>

            {onOpenVisitsCounter && (
              <button
                onClick={onOpenVisitsCounter}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-all shadow-xs hover:shadow cursor-pointer shrink-0 self-start md:self-auto"
                title="Abrir panel completo de visitas con bitácora en vivo y reportes"
              >
                <Eye className="w-4 h-4" />
                <span>Abrir Mostrador Detallado & Bitácora</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
            <div className="bg-white/95 p-3.5 rounded-xl border border-amber-200/90 shadow-2xs">
              <div className="flex items-center justify-between text-slate-500 mb-1">
                <span className="text-[10px] font-bold uppercase tracking-wider">Visitas Totales</span>
                <span className="text-[10px] text-emerald-700 font-mono font-semibold">● Activo</span>
              </div>
              <div className="text-xl sm:text-2xl font-black text-slate-900 font-mono">
                {founderStats.totalVisits.toLocaleString('es-CL')}
              </div>
              <p className="text-[10px] text-slate-500 mt-1">Impacto global acumulado</p>
            </div>

            <div className="bg-white/95 p-3.5 rounded-xl border border-amber-200/90 shadow-2xs">
              <div className="flex items-center justify-between text-slate-500 mb-1">
                <span className="text-[10px] font-bold uppercase tracking-wider">Visitantes Únicos</span>
                <span className="text-[10px] text-teal-700 font-mono font-semibold">Farmacia</span>
              </div>
              <div className="text-xl sm:text-2xl font-black text-slate-900 font-mono">
                {founderStats.uniqueVisitorsCount.toLocaleString('es-CL')}
              </div>
              <p className="text-[10px] text-slate-500 mt-1">Dispositivos identificados</p>
            </div>

            <div className="bg-white/95 p-3.5 rounded-xl border border-amber-200/90 shadow-2xs">
              <div className="flex items-center justify-between text-slate-500 mb-1">
                <span className="text-[10px] font-bold uppercase tracking-wider">Visitas de Hoy</span>
                <span className="text-[10px] text-blue-700 font-mono font-semibold">Hoy</span>
              </div>
              <div className="text-xl sm:text-2xl font-black text-blue-900 font-mono">
                {founderStats.todayVisits.toLocaleString('es-CL')}
              </div>
              <p className="text-[10px] text-slate-500 mt-1">Sesiones de la jornada</p>
            </div>

            <div className="bg-white/95 p-3.5 rounded-xl border border-amber-200/90 shadow-2xs">
              <div className="flex items-center justify-between text-slate-500 mb-1">
                <span className="text-[10px] font-bold uppercase tracking-wider">Móvil vs PC</span>
                <span className="text-[10px] text-purple-700 font-mono font-semibold">Web / PWA</span>
              </div>
              <div className="text-xl sm:text-2xl font-black text-purple-900 font-mono">
                {Math.round(((founderStats.deviceVisits?.Móvil || 0) / ((founderStats.deviceVisits?.Móvil || 0) + (founderStats.deviceVisits?.Escritorio || 0) || 1)) * 100)}% Móvil
              </div>
              <p className="text-[10px] text-slate-500 mt-1">Uso desde navegador o PWA</p>
            </div>
          </div>
        </div>
      )}

      {/* Student Academic Progress Strip */}
      <SuggestionsSurveyModal isOpen={isSuggestionsOpen} onClose={() => setIsSuggestionsOpen(false)} />
      <div className="p-4 rounded-xl bg-gradient-to-r from-blue-900 to-indigo-950 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-500/30 border border-blue-400/40 flex items-center justify-center text-blue-200 shrink-0">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold font-display text-white">
              Trayectoria de Estudio y Simulacro de Examen de Grado
            </h4>
            <p className="text-xs text-blue-200">
              {studentExamScore > 0
                ? `Simulacro de Examen de Grado rendido con Nota ${studentExamScore.toFixed(1)} ${studentExamScore >= 4.0 ? '(Simulacro aprobado)' : '(Simulacro por reforzar)'}`
                : 'Módulos de estudio, farmacocinética LADME y simulacro de examen de grado disponibles.'}
              {' · '}
              {completedStudentLessons.length} lecciones estudiantiles completadas
            </p>
          </div>
        </div>

        {onNavigateToStudents && (
          <button
            onClick={onNavigateToStudents}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shrink-0 cursor-pointer transition-colors shadow-xs"
          >
            Ir a Zona Estudiantes <ChevronRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Resumen de Rendimiento Semanal con Recharts */}
      <WeeklyPerformanceSummary
        studyMinutes={studyMinutes}
        completedCases={completedCases}
        caseScores={caseScores}
        studentExamScore={studentExamScore}
      />

      {/* Vitrina Oficial de Trofeos por Evaluaciones (aislada de datos locales y medallas) */}
      <TrophyShowcaseSection
        user={user}
        isGoogleSession={isGoogleSession}
        getFirebaseIdToken={getFirebaseIdToken}
        onOpenLoginModal={openLoginModal}
      />

      {/* Medallas de Asignaturas Aprobadas (dominio independiente de trofeos y práctica local) */}
      <SubjectMedalShowcaseSection
        user={user}
        isGoogleSession={isGoogleSession}
        getFirebaseIdToken={getFirebaseIdToken}
        onOpenLoginModal={openLoginModal}
      />

      {/* Main Two-Column Body: Competencies Breakdown & Badges Shelf */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (5 cols): Competencies & Skill Matrix */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-teal-600" />
                <h3 className="text-sm font-bold text-slate-900 font-display">
                  Matriz de Competencias del Técnico
                </h3>
              </div>
              <span className="text-xs font-mono text-slate-400 tabular-nums">BPD Scale</span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed mb-5">
              Nivel de suficiencia calculado a partir del desempeño en casos clínicos reales, lecciones estudiadas y evaluaciones continuas.
            </p>

            <div className="space-y-4 text-xs">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="font-semibold text-slate-700">Seguridad del Paciente & Regla 5 Correctos</span>
                  <span className="font-mono font-bold text-teal-800 tabular-nums">{compSeguridad}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-teal-600 h-full rounded-full transition-all" style={{ width: `${compSeguridad}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="font-semibold text-slate-700">Farmacología & Manejo de PRM</span>
                  <span className="font-mono font-bold text-teal-800 tabular-nums">{compFarmacologia}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-teal-600 h-full rounded-full transition-all" style={{ width: `${compFarmacologia}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="font-semibold text-slate-700">Buenas Prácticas de Dispensación (BPD)</span>
                  <span className="font-mono font-bold text-teal-800 tabular-nums">{compDispensacion}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-teal-600 h-full rounded-full transition-all" style={{ width: `${compDispensacion}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="font-semibold text-slate-700">Cálculo Farmacéutico & Dosimetría</span>
                  <span className="font-mono font-bold text-teal-800 tabular-nums">{compCalculo}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-teal-600 h-full rounded-full transition-all" style={{ width: `${compCalculo}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="font-semibold text-slate-700">Farmacovigilancia & Notificación RAM</span>
                  <span className="font-mono font-bold text-teal-800 tabular-nums">{compFarmacovigilancia}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-teal-600 h-full rounded-full transition-all" style={{ width: `${compFarmacovigilancia}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="font-semibold text-slate-700">Legislación Sanitaria Chilena (D.S. 466, 404/405 & ISP)</span>
                  <span className="font-mono font-bold text-teal-800 tabular-nums">{compLegislacion}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-teal-600 h-full rounded-full transition-all" style={{ width: `${compLegislacion}%` }} />
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 text-xs text-slate-600 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                <span>
                  Para alcanzar el 100% en todas las áreas, completa los casos clínicos de mostrador, módulos de normativa chilena y aprueba el Examen Integral.
                </span>
              </div>
            </div>
          </div>

          {/* Activity Timeline */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 font-display mb-3">
              Registro de Actividad Reciente
            </h3>

            <div className="space-y-3">
              {activityLogs.slice(0, 5).map((log) => (
                <div key={log.id} className="pb-3 border-b border-slate-100 last:border-0 last:pb-0 text-xs">
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <span className="font-semibold text-slate-800">{log.title}</span>
                    <span className="text-[11px] font-mono text-slate-400">{log.timestamp}</span>
                  </div>
                  <p className="text-slate-500 leading-snug">{log.detail}</p>
                  {log.score !== undefined && (
                    <span className="inline-block mt-1 text-[11px] font-mono font-bold text-teal-700">
                      Puntaje: {log.score} / 100
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (7 cols): Insignias Ganadas (Badges Shelf) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
            {/* Badges Shelf Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-4 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-amber-500" />
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 font-display">
                    Vitrina de Logros Internos de Aprendizaje & Medallas
                  </h3>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Logros internos de aprendizaje en PharmaTech Pro (no constituyen certificación, acreditación profesional ni credencial oficial).
                </p>
              </div>

              {/* Status Segmented Control */}
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl text-xs font-medium self-start sm:self-auto shadow-2xs">
                <button
                  onClick={() => setBadgeFilter('all')}
                  className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                    badgeFilter === 'all'
                      ? 'bg-white text-slate-900 shadow-xs font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Todas ({totalBadgesCount})
                </button>
                <button
                  onClick={() => setBadgeFilter('unlocked')}
                  className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                    badgeFilter === 'unlocked'
                      ? 'bg-emerald-600 text-white shadow-xs font-bold'
                      : 'text-slate-600 hover:text-emerald-700'
                  }`}
                >
                  Ganadas ({unlockedBadgesCount})
                </button>
                <button
                  onClick={() => setBadgeFilter('locked')}
                  className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                    badgeFilter === 'locked'
                      ? 'bg-slate-800 text-white shadow-xs font-bold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Por Ganar ({totalBadgesCount - unlockedBadgesCount})
                </button>
              </div>
            </div>

            {/* Professional Rank & Progress Banner */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-950 via-teal-950 to-slate-900 text-white shadow-sm mb-5 border border-teal-900/60 relative overflow-hidden">
              <div className="relative z-10 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded-lg bg-teal-500/20 text-teal-300 border border-teal-400/30">
                      <Crown className="w-4 h-4 text-amber-300" />
                    </span>
                    <div>
                      <span className="text-[10px] uppercase font-mono tracking-wider text-teal-300 block">
                        Rango Interno de Aprendizaje (PharmaTech Pro)
                      </span>
                      <h4 className="text-sm sm:text-base font-bold text-white font-display">
                        {getLearningRank(unlockedBadgesCount)}
                      </h4>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-start sm:self-auto">
                    <span className="text-xs font-mono font-bold text-teal-200 bg-teal-900/60 px-3 py-1 rounded-full border border-teal-700/60">
                      {unlockedBadgesCount} / {totalBadgesCount} Medallas ({unlockedBadgesPercent}%)
                    </span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="space-y-1">
                  <div className="w-full bg-slate-800/90 rounded-full h-2 overflow-hidden border border-teal-800/40">
                    <div
                      className="h-2 rounded-full bg-gradient-to-r from-teal-400 via-emerald-400 to-amber-300 transition-all duration-700"
                      style={{ width: `${unlockedBadgesPercent}%` }}
                    />
                  </div>
                </div>

                {/* Rarity Tier Counter Badges */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1 text-2xs font-semibold">
                  <span className="text-slate-400 mr-1 text-[11px]">Colección por Rareza:</span>
                  <span className="px-2 py-0.5 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-800/60 flex items-center gap-1">
                    <span>💎 Diamante:</span> <span className="font-mono font-bold text-white">{diamanteCount}</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-200 border border-slate-700 flex items-center gap-1">
                    <span>⚪ Platino:</span> <span className="font-mono font-bold text-white">{platinoCount}</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-amber-950/80 text-amber-300 border border-amber-800/60 flex items-center gap-1">
                    <span>🟡 Oro:</span> <span className="font-mono font-bold text-white">{oroCount}</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 flex items-center gap-1">
                    <span>🔘 Plata:</span> <span className="font-mono font-bold text-white">{plataCount}</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-amber-950/60 text-amber-400 border border-amber-900/60 flex items-center gap-1">
                    <span>🟤 Bronce:</span> <span className="font-mono font-bold text-white">{bronceCount}</span>
                  </span>
                </div>
              </div>

              {/* Decorative background blur */}
              <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 w-64 h-64 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />
            </div>

            {/* Showcase ribbon of the flagship 3D medals (Clickable) */}
            <div className="mb-5 p-4 rounded-xl bg-slate-900 text-white shadow-xs">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-bold tracking-wide uppercase text-slate-100 font-display">
                    Medallero Interno de Práctica Clínica & Normativa
                  </span>
                </div>
                <span className="text-[11px] font-mono text-teal-300">
                  Haz clic para inspeccionar
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                {badgesWithStatus.filter((b) => b.imageUrl).map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setSelectedBadgeModal(b)}
                    className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-teal-500/50 flex flex-col items-center text-center group cursor-pointer transition-all duration-200"
                  >
                    <div className="w-16 h-16 rounded-xl overflow-hidden relative mb-2 shadow-sm border border-slate-600/60 group-hover:scale-105 transition-transform">
                      <img
                        src={b.imageUrl}
                        alt={b.title}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover transition-all duration-300 ${
                          b.isUnlocked ? 'contrast-105' : 'grayscale opacity-35'
                        }`}
                      />
                      {!b.isUnlocked && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/50">
                          <Lock className="w-4 h-4 text-white drop-shadow-sm" />
                          {b.progressPercent !== undefined && b.progressPercent > 0 && (
                            <span className="text-[9px] font-mono font-bold text-teal-300">
                              {b.progressPercent}%
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                    <span className="text-[11px] font-semibold text-slate-200 line-clamp-1 group-hover:text-teal-300 transition-colors">
                      {b.title}
                    </span>
                    <span className={`text-[10px] mt-0.5 ${b.isUnlocked ? 'text-teal-400 font-medium' : 'text-slate-500'}`}>
                      {b.isUnlocked ? (b.unlockedAt || 'Desbloqueada') : `${b.progressPercent || 0}%`}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Search and Filters Bar */}
            <div className="space-y-3 mb-5">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                {/* Search Box */}
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={badgeSearchTerm}
                    onChange={(e) => setBadgeSearchTerm(e.target.value)}
                    placeholder="Buscar medalla por nombre, normativa, destreza..."
                    className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600 transition-all bg-white"
                  />
                  {badgeSearchTerm && (
                    <button
                      onClick={() => setBadgeSearchTerm('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs cursor-pointer"
                    >
                      ✕
                    </button>
                  )}
                </div>

                {/* Counter */}
                <div className="text-xs text-slate-500 font-medium self-end sm:self-center">
                  Mostrando {filteredBadges.length} de {totalBadgesCount} medallas
                </div>
              </div>

              {/* Category Filter Chips Bar */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 scrollbar-thin">
                {[
                  { id: 'all', label: 'Todas las Categorías' },
                  { id: 'Simulación Crítica', label: '🎯 Simulación Crítica (Hitos 1 a 5)' },
                  { id: 'Legislación Chilena', label: '⚖️ Legislación Chilena' },
                  { id: 'Seguridad', label: '🛡️ Seguridad del Paciente' },
                  { id: 'Farmacología', label: '💊 Farmacología & RAM' },
                  { id: 'Consistencia de Estudio', label: '⏱️ Consistencia de Estudio' },
                  { id: 'Excelencia', label: '🎓 Excelencia & Grado' },
                  { id: 'Cadena de Frío', label: '❄️ Cadena de Frío' },
                  { id: 'Cálculo', label: '🧮 Cálculos Farmacéuticos' },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setBadgeCategoryFilter(cat.id)}
                    className={`px-3 py-1.5 text-[11px] font-medium rounded-full whitespace-nowrap transition-colors cursor-pointer border ${
                      badgeCategoryFilter === cat.id
                        ? 'bg-teal-700 text-white border-teal-700 font-semibold shadow-2xs'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Rarity Filter Chips Bar */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-2xs scrollbar-thin">
                <span className="text-slate-400 font-medium mr-1">Filtrar por Rareza:</span>
                {[
                  { id: 'all', label: 'Todas las Rarezas' },
                  { id: 'Diamante', label: '💎 Diamante' },
                  { id: 'Platino', label: '⚪ Platino' },
                  { id: 'Oro', label: '🟡 Oro' },
                  { id: 'Plata', label: '🔘 Plata' },
                  { id: 'Bronce', label: '🟤 Bronce' },
                ].map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setBadgeRarityFilter(r.id as any)}
                    className={`px-2.5 py-1 rounded-lg font-medium transition-colors cursor-pointer border ${
                      badgeRarityFilter === r.id
                        ? 'bg-slate-900 text-white border-slate-900 font-bold shadow-2xs'
                        : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Badges Grid (Interactive Collectible Cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {filteredBadges.map((badge) => {
                const rarity = badge.rarity || 'Bronce';
                const rarityBadgeColors = {
                  Diamante: 'bg-cyan-50 text-cyan-800 border-cyan-200',
                  Platino: 'bg-slate-100 text-slate-800 border-slate-200',
                  Oro: 'bg-amber-50 text-amber-800 border-amber-200',
                  Plata: 'bg-slate-50 text-slate-700 border-slate-200',
                  Bronce: 'bg-amber-50 text-amber-900 border-amber-300',
                }[rarity];

                return (
                  <div
                    key={badge.id}
                    onClick={() => setSelectedBadgeModal(badge)}
                    className={`p-4 rounded-2xl border transition-all text-left relative cursor-pointer hover:shadow-md group ${
                      badge.isUnlocked
                        ? 'bg-white border-teal-200 hover:border-teal-400 ring-1 ring-teal-100/60'
                        : 'bg-slate-50/80 border-slate-200 hover:border-slate-300 opacity-85'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <MedalMedallionBadge badge={badge} size="md" />

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span
                              className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${rarityBadgeColors}`}
                            >
                              {rarity}
                            </span>
                            {badge.difficultyMilestone && (
                              <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded-md bg-teal-50 text-teal-700 border border-teal-200">
                                {badge.difficultyMilestone}
                              </span>
                            )}
                          </div>

                          {badge.isUnlocked ? (
                            <span className="text-[10px] font-bold text-emerald-700 flex items-center gap-1 shrink-0">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                              {badge.unlockedAt || 'Desbloqueada'}
                            </span>
                          ) : (
                            <span className="text-[10px] font-mono text-slate-400 shrink-0">
                              {badge.progressPercent || 0}%
                            </span>
                          )}
                        </div>

                        <h4 className="text-xs sm:text-sm font-bold text-slate-900 font-display group-hover:text-teal-700 transition-colors line-clamp-1">
                          {badge.title}
                        </h4>

                        <p className="text-[11px] text-slate-600 leading-snug mb-2 line-clamp-2">
                          {badge.description}
                        </p>

                        {/* Progress bar on locked medals */}
                        {!badge.isUnlocked && (
                          <div className="w-full bg-slate-200 rounded-full h-1.5 mb-2 overflow-hidden">
                            <div
                              className="bg-teal-600 h-1.5 rounded-full transition-all duration-300"
                              style={{ width: `${badge.progressPercent || 0}%` }}
                            />
                          </div>
                        )}

                        <div className="text-[10px] text-slate-500 pt-1.5 border-t border-slate-100 flex items-center justify-between gap-2">
                          <span className="truncate">
                            <strong className="text-slate-700">Requisito:</strong> {badge.requirement}
                          </span>
                          <span className="text-[10px] text-teal-700 font-semibold group-hover:underline shrink-0">
                            Ver Ficha →
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Next Recommended Action Banner */}
            <div className="mt-6 p-4 rounded-xl bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono tracking-wider text-teal-300 uppercase block mb-1">
                  Siguiente Desafío Recomendado
                </span>
                <p className="text-xs text-slate-200">
                  {completedCases.length < totalCasesCount
                    ? 'Resuelve un nuevo caso clínico en el simulador para subir tu índice de seguridad.'
                    : 'Repasa los módulos teóricos para afianzar tus competencias en farmacología.'}
                </p>
              </div>

              <button
                onClick={completedCases.length < totalCasesCount ? onNavigateToCases : onNavigateToLessons}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-lg transition-colors cursor-pointer shrink-0 self-start sm:self-auto"
              >
                <span>{completedCases.length < totalCasesCount ? 'Ir al Simulador' : 'Ver Lecciones'}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Mobile App & Android Banner (Exclusivo Cuenta Fundador) */}
            {isMasterAdmin && onOpenInstallModal && (
              <div className="mt-4 p-4 rounded-xl bg-gradient-to-r from-amber-950 via-slate-900 to-amber-950 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-amber-500/40 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300 shrink-0">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-white">Acceso Móvil WebAPK & Plantilla Android</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/30 text-amber-200 border border-amber-400/30 font-bold">Exclusivo Fundador</span>
                    </div>
                    <p className="text-xs text-amber-100/80 mt-0.5">
                      Instalación WebAPK/PWA desde el navegador, acceso a PWABuilder y plantilla base Capacitor/Android (.zip).
                    </p>
                  </div>
                </div>

                <button
                  onClick={onOpenInstallModal}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors cursor-pointer shrink-0 self-start sm:self-auto shadow-xs"
                >
                  <Download className="w-3.5 h-3.5 text-slate-950" />
                  <span>Abrir Opciones Móviles</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Interactive Collectible Medal Detail Modal */}
      <MedalDetailModal
        badge={selectedBadgeModal}
        isOpen={Boolean(selectedBadgeModal)}
        userName={userName}
        userRole={userRole}
        onClose={() => setSelectedBadgeModal(null)}
      />
    </div>
  );
};
