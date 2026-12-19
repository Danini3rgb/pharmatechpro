import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { MainWebCover } from './components/MainWebCover';
import { SectionHeroCover } from './components/SectionHeroCover';
import { CasesSimulator } from './components/CasesSimulator';
import { LessonsAcademy } from './components/LessonsAcademy';
import { StudentAcademy } from './components/StudentAcademy';
import { AssessmentsHub } from './components/AssessmentsHub';
import { ClinicalToolkit } from './components/ClinicalToolkit';
import { UserProfile } from './components/UserProfile';
import { SurveySuggestionsSection } from './components/SurveySuggestionsSection';
import { AIPreceptorModal } from './components/AIPreceptorModal';
import { AIInteractionsModal } from './components/AIInteractionsModal';
import { AIPrescriptionAuditorModal } from './components/AIPrescriptionAuditorModal';
import { AIPrecautionsModal } from './components/AIPrecautionsModal';
import { ChileanMeasurementStandardsModal } from './components/ChileanMeasurementStandardsModal';
import { DataProtectionModal } from './components/DataProtectionModal';
import { DownloadAPKModal } from './components/DownloadAPKModal';
import { InstallBanner } from './components/InstallBanner';
import { GoogleLoginModal } from './components/GoogleLoginModal';
import { SubscriptionModal } from './components/SubscriptionModal';
import { FounderVisitsCounterModal } from './components/FounderVisitsCounterModal';
import { ISPDrugSheetsLibrary } from './components/ISPDrugSheetsLibrary';
import { SocialCommunitySection } from './components/SocialCommunitySection';
import { ShieldCheck, Share2, GraduationCap, BookOpen, Award, Scale, ShieldAlert, ArrowLeft } from 'lucide-react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SubscriptionProvider, useSubscription } from './context/SubscriptionContext';
import { syncUserProfileToFirestore, saveEvaluationToFirestore } from './services/firebaseSync';
import { recordVisit } from './services/visitTracker';
import { getNamedAppUrl, getShareableTextWithTitle, APP_FULL_TITLE } from './utils/urlHelper';
import { parseHashToTab, type TabType } from './types/navigation';
import { SHOW_PRECEPTOR_IA } from './config/featureFlags';

const parseHashTab = (): TabType => {
  try {
    if (typeof window !== 'undefined') {
      return parseHashToTab(window.location.hash);
    }
  } catch {}
  return 'inicio';
};

function AppContent() {
  const [activeTab, setActiveTabState] = useState<TabType>(parseHashTab);
  const [isPreceptorOpen, setIsPreceptorOpen] = useState<boolean>(false);
  const [isInteractionsOpen, setIsInteractionsOpen] = useState<boolean>(false);
  const [isPrescriptionAuditorOpen, setIsPrescriptionAuditorOpen] = useState<boolean>(false);
  const [isAIPrecautionsOpen, setIsAIPrecautionsOpen] = useState<boolean>(false);
  const [isChileanStandardsOpen, setIsChileanStandardsOpen] = useState<boolean>(false);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState<boolean>(false);
  const [isVisitsCounterOpen, setIsVisitsCounterOpen] = useState<boolean>(false);
  const [isDataProtectionOpen, setIsDataProtectionOpen] = useState<boolean>(false);
  const { user, isLoginModalOpen, closeLoginModal } = useAuth();
  const { isSubscriptionModalOpen, closeSubscriptionModal, modalReason, isMasterAdmin } = useSubscription();
  const [copiedLink, setCopiedLink] = useState(false);

  const setActiveTab = (tab: TabType) => {
    setActiveTabState(tab);
    try {
      if (typeof window !== 'undefined') {
        if (window.location.hash.replace('#', '') !== tab) {
          window.history.pushState(null, '', `#${tab}`);
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    } catch (e) {
      console.warn(e);
    }
  };

  // Browser Back / Forward button navigation (hashchange)
  useEffect(() => {
    const handleHashChange = () => {
      const nextTab = parseHashTab();
      setActiveTabState(nextTab);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Sync document.title dynamically with active section for desktop browser tabs
  useEffect(() => {
    const titles: Record<TabType, string> = {
      inicio: 'Inicio — PharmaTech Pro Chile · Formación Complementaria en Farmacia',
      casos: 'Simuladores Clínicos TENS — PharmaTech Pro Chile',
      lecciones: 'Academia · Lecciones BPD Farmacia — PharmaTech Pro Chile',
      estudiantes: 'Academia · Zona Estudiantes TENS — PharmaTech Pro Chile',
      evaluaciones: 'Academia · Evaluaciones Formativas — PharmaTech Pro',
      biblioteca: 'Biblioteca · Fichas educativas de medicamentos — PharmaTech Pro',
      herramientas: 'Herramientas Clínicas & Cálculos Farmacéuticos — PharmaTech Pro',
      encuesta: 'Encuesta y Sugerencias — PharmaTech Pro',
      perfil: 'Mi Perfil y Progreso — PharmaTech Pro',
      comunidad: 'Comunidad Oficial y Cápsulas — PharmaTech Pro',
    };
    document.title = titles[activeTab] || 'PharmaTech Pro — Plataforma Web TENS Farmacia Chile';
  }, [activeTab]);

  // Live traffic tracking for founder telemetry & platform metrics
  useEffect(() => {
    const sectionNames: Record<TabType, string> = {
      inicio: 'Portada Principal Web',
      casos: 'Simulador Clínico',
      lecciones: 'Lecciones & BPD',
      estudiantes: 'Zona Estudiantes TENS',
      evaluaciones: 'Evaluaciones & Test',
      biblioteca: 'Biblioteca Fichas Educativas',
      herramientas: 'Herramientas Clínicas & ISP',
      encuesta: 'Encuesta y Sugerencias',
      perfil: 'Mi Perfil TENS',
      comunidad: 'Comunidad Oficial & Redes Sociales',
    };
    recordVisit(sectionNames[activeTab] || 'Portada Principal Web');
  }, [activeTab]);

  // Desktop Web Keyboard Shortcuts: Esc to close modals, Alt+1 to Alt+9 to change sections
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsPreceptorOpen(false);
        setIsInteractionsOpen(false);
        setIsPrescriptionAuditorOpen(false);
        setIsAIPrecautionsOpen(false);
        setIsChileanStandardsOpen(false);
        setIsInstallModalOpen(false);
        setIsVisitsCounterOpen(false);
        setIsDataProtectionOpen(false);
        closeLoginModal();
        closeSubscriptionModal();
      }
      if (e.altKey && !isNaN(Number(e.key))) {
        const num = Number(e.key);
        const tabMap: Record<number, TabType> = {
          1: 'inicio',
          2: 'estudiantes',
          3: 'biblioteca',
          4: 'herramientas',
          5: 'casos',
          6: 'comunidad',
          7: 'perfil',
          8: 'lecciones',
          9: 'evaluaciones',
        };
        if (tabMap[num]) {
          e.preventDefault();
          setActiveTab(tabMap[num]);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleShareWebLink = () => {
    const namedUrl = getNamedAppUrl();
    const shareText = getShareableTextWithTitle(activeTab);
    if (navigator.share) {
      navigator.share({
        title: APP_FULL_TITLE,
        text: 'Plataforma web de capacitación clínica y simulación para Técnicos en Farmacia conforme a normativa ISP y D.S. 466.',
        url: namedUrl,
      }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(shareText);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  // Persistence of progress
  const [completedCases, setCompletedCases] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('pharmatech_completed_cases');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [caseScores, setCaseScores] = useState<{ [caseId: string]: number }>(() => {
    try {
      const saved = localStorage.getItem('pharmatech_case_scores');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [completedLessons, setCompletedLessons] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('pharmatech_completed_lessons');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [completedStudentLessons, setCompletedStudentLessons] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('pharmatech_completed_student_lessons');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [studentExamScore, setStudentExamScore] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('pharmatech_student_exam_score');
      return saved ? parseFloat(saved) : 0;
    } catch {
      return 0;
    }
  });

  const [studyMinutes, setStudyMinutes] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('pharmatech_study_minutes');
      return saved ? parseInt(saved, 10) : 15; // default 15 min baseline
    } catch {
      return 15;
    }
  });

  // Track active study time timer (every 60s increments by 1 min)
  useEffect(() => {
    const timer = setInterval(() => {
      setStudyMinutes((prev) => {
        const next = prev + 1;
        try {
          localStorage.setItem('pharmatech_study_minutes', next.toString());
        } catch (e) {
          console.warn(e);
        }
        return next;
      });
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('pharmatech_completed_cases', JSON.stringify(completedCases));
    } catch (e) {
      console.warn(e);
    }
  }, [completedCases]);

  useEffect(() => {
    try {
      localStorage.setItem('pharmatech_case_scores', JSON.stringify(caseScores));
    } catch (e) {
      console.warn(e);
    }
  }, [caseScores]);

  useEffect(() => {
    try {
      localStorage.setItem('pharmatech_completed_lessons', JSON.stringify(completedLessons));
    } catch (e) {
      console.warn(e);
    }
  }, [completedLessons]);

  useEffect(() => {
    try {
      localStorage.setItem('pharmatech_completed_student_lessons', JSON.stringify(completedStudentLessons));
    } catch (e) {
      console.warn(e);
    }
  }, [completedStudentLessons]);

  const handleCaseCompleted = (caseId: string, score: number) => {
    let updatedCases = completedCases;
    if (!completedCases.includes(caseId)) {
      updatedCases = [...completedCases, caseId];
      setCompletedCases(updatedCases);
    }
    const updatedScores = {
      ...caseScores,
      [caseId]: score,
    };
    setCaseScores(updatedScores);

    if (user && user.provider === 'google' && user.verified) {
      saveEvaluationToFirestore(
        user.id,
        'case_simulation',
        `Caso Clínico ${caseId}`,
        score,
        score >= 70 ? 'Simulacro superado' : 'Requiere refuerzo',
        `Puntaje obtenido: ${score}% en simulación de dispensación.`
      );
      syncUserProfileToFirestore(user, {
        studyMinutes,
        completedCases: updatedCases,
        completedLessons,
        examScore: studentExamScore,
      });
    }
  };

  const handleLessonCompleted = (moduleId: string) => {
    if (!completedLessons.includes(moduleId)) {
      const updated = [...completedLessons, moduleId];
      setCompletedLessons(updated);
      if (user && user.provider === 'google' && user.verified) {
        syncUserProfileToFirestore(user, {
          studyMinutes,
          completedCases,
          completedLessons: updated,
          examScore: studentExamScore,
        });
      }
    }
  };

  const handleCompleteStudentLesson = (lessonId: string) => {
    if (!completedStudentLessons.includes(lessonId)) {
      setCompletedStudentLessons((prev) => [...prev, lessonId]);
    }
  };

  const handleRecordStudentExamScore = (grade: number) => {
    setStudentExamScore(grade);
    try {
      localStorage.setItem('pharmatech_student_exam_score', grade.toString());
    } catch (e) {
      console.warn(e);
    }

    if (user && user.provider === 'google' && user.verified) {
      saveEvaluationToFirestore(
        user.id,
        'student_exam',
        'Simulacro de Examen de Grado (Práctica)',
        grade,
        grade >= 4.0 ? 'Simulacro superado (≥ 4.0)' : 'Simulacro por reforzar (< 4.0)',
        `Nota referencial obtenida en simulacro: ${grade} (escala 1.0 a 7.0).`
      );
      syncUserProfileToFirestore(user, {
        studyMinutes,
        completedCases,
        completedLessons,
        examScore: grade,
      });
    }
  };

  const isAcademiaActive =
    activeTab === 'estudiantes' || activeTab === 'lecciones' || activeTab === 'evaluaciones';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 w-full max-w-full">
      {/* Header Principal */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        portadaMode={activeTab === 'inicio'}
        onOpenPreceptor={() => setIsPreceptorOpen(true)}
        onOpenInteractions={() => setIsInteractionsOpen(true)}
        onOpenPrescriptionAuditor={() => setIsPrescriptionAuditorOpen(true)}
        onOpenInstallModal={() => setIsInstallModalOpen(true)}
        onShareWeb={handleShareWebLink}
        copiedLink={copiedLink}
        onOpenVisitsCounter={() => setIsVisitsCounterOpen(true)}
        onOpenAIPrecautions={() => setIsAIPrecautionsOpen(true)}
        onOpenChileanStandards={() => setIsChileanStandardsOpen(true)}
        onOpenDataProtection={() => setIsDataProtectionOpen(true)}
      />

      {/* Desktop Breadcrumb & Shortcut Strip (only on secondary views so portada matches computador-1.png) */}
      {activeTab !== 'inicio' && (
        <div className="no-print bg-slate-100/80 border-b border-slate-200/80 py-1.5 px-4 text-[11px] text-slate-600 hidden sm:block w-full">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 min-w-0">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <span className="font-mono text-teal-800 bg-white px-2 py-0.5 rounded border border-slate-200 font-semibold shrink-0">
              #{activeTab}
            </span>
            <span className="text-slate-300 shrink-0">|</span>
            <span className="text-slate-700 font-medium truncate">
              {activeTab === 'estudiantes' && 'Academia · Zona Estudiantes TENS (Asignaturas vigentes)'}
              {activeTab === 'lecciones' && 'Academia · Lecciones BPD y Legislación Farmacéutica Chilena'}
              {activeTab === 'evaluaciones' && 'Academia · Simulacros y Evaluaciones Formativas'}
              {activeTab === 'biblioteca' && 'Biblioteca · Fichas educativas de medicamentos (ISP & PDF)'}
              {activeTab === 'herramientas' && 'Herramientas Clínicas, Calculadora, Glosario y Normativa'}
              {activeTab === 'casos' && 'Simuladores · Práctica educativa con datos ficticios'}
              {activeTab === 'comunidad' && 'Comunidad Oficial, Cápsulas y Sugerencias'}
              {activeTab === 'encuesta' && 'Encuesta y sugerencias de PharmaTech'}
              {activeTab === 'perfil' && 'Mi Perfil de Estudio, QR y Logros Internos'}
            </span>
          </div>

          <div className="flex items-center gap-2 text-slate-500 font-mono text-[10px] shrink-0">
            <span className="hidden lg:inline">
              Atajos: <kbd className="bg-white px-1.5 py-0.5 rounded border border-slate-300 text-slate-700 font-sans">Alt+1..9</kbd>
            </span>
            <span>
              <kbd className="bg-white px-1.5 py-0.5 rounded border border-slate-300 text-slate-700 font-sans">Esc</kbd>
            </span>
          </div>
        </div>
        </div>
      )}

      {/* Subnavegación unificada dentro de Academia: Asignaturas TENS, Lecciones BPD y Evaluaciones */}
      {isAcademiaActive && (
        <div className="no-print bg-[#f8fafc] border-b border-[#cde6ea] text-[#08203e]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0e9aa7] hidden sm:inline">
              Secciones de Academia
            </span>
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setActiveTab('estudiantes')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer border ${
                  activeTab === 'estudiantes'
                    ? 'bg-[#081b33] text-white border-[#081b33] shadow-2xs'
                    : 'bg-white text-[#08203e] border-[#cde6ea] hover:bg-[#eef9fb]'
                }`}
              >
                <GraduationCap className={`w-3.5 h-3.5 shrink-0 ${activeTab === 'estudiantes' ? 'text-[#22b8cf]' : 'text-[#0e9aa7]'}`} />
                <span>Asignaturas y ruta</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('lecciones')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer border ${
                  activeTab === 'lecciones'
                    ? 'bg-[#081b33] text-white border-[#081b33] shadow-2xs'
                    : 'bg-white text-[#08203e] border-[#cde6ea] hover:bg-[#eef9fb]'
                }`}
              >
                <BookOpen className={`w-3.5 h-3.5 shrink-0 ${activeTab === 'lecciones' ? 'text-[#22b8cf]' : 'text-[#0e9aa7]'}`} />
                <span>Lecciones BPD</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('evaluaciones')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer border ${
                  activeTab === 'evaluaciones'
                    ? 'bg-[#081b33] text-white border-[#081b33] shadow-2xs'
                    : 'bg-white text-[#08203e] border-[#cde6ea] hover:bg-[#eef9fb]'
                }`}
              >
                <Award className={`w-3.5 h-3.5 shrink-0 ${activeTab === 'evaluaciones' ? 'text-[#22b8cf]' : 'text-[#0e9aa7]'}`} />
                <span>Evaluaciones</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="flex-1 bg-[#f8fafc]">
        {/* 1. Portada Principal */}
        {activeTab === 'inicio' && (
          <MainWebCover
            onNavigateTab={setActiveTab}
            onOpenAIPrecautions={() => setIsAIPrecautionsOpen(true)}
            onOpenChileanStandards={() => setIsChileanStandardsOpen(true)}
            onOpenPreceptor={SHOW_PRECEPTOR_IA ? () => setIsPreceptorOpen(true) : undefined}
            onOpenPrescriptionAuditor={() => setIsPrescriptionAuditorOpen(true)}
            onOpenInteractions={() => setIsInteractionsOpen(true)}
            onOpenDataProtection={() => setIsDataProtectionOpen(true)}
            onOpenInstallModal={() => setIsInstallModalOpen(true)}
            completedCasesCount={completedCases.length}
          />
        )}

        {/* 2. Biblioteca (#biblioteca): Fichas educativas de medicamentos */}
        {activeTab === 'biblioteca' && (
          <div>
            <SectionHeroCover
              section="biblioteca"
              onOpenAIPrecautions={() => setIsAIPrecautionsOpen(true)}
              onOpenChileanStandards={() => setIsChileanStandardsOpen(true)}
              onOpenDataProtection={() => setIsDataProtectionOpen(true)}
            />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
              <ISPDrugSheetsLibrary onAskPreceptor={SHOW_PRECEPTOR_IA ? (_drugName) => setIsPreceptorOpen(true) : undefined} />
            </div>
          </div>
        )}

        {/* 3. Simuladores (#casos) */}
        {activeTab === 'casos' && (
          <div>
            <SectionHeroCover
              section="casos"
              onOpenAIPrecautions={() => setIsAIPrecautionsOpen(true)}
              onOpenChileanStandards={() => setIsChileanStandardsOpen(true)}
              onOpenDataProtection={() => setIsDataProtectionOpen(true)}
              completedCount={completedCases.length}
              totalCount={6}
            />
            <CasesSimulator
              onCaseCompleted={handleCaseCompleted}
              onNavigateToLessons={() => setActiveTab('lecciones')}
              onNavigateToStudents={() => setActiveTab('estudiantes')}
              onNavigateToTools={() => setActiveTab('herramientas')}
            />
          </div>
        )}

        {/* 4. Academia · Lecciones BPD (#lecciones) */}
        {activeTab === 'lecciones' && (
          <div>
            <SectionHeroCover
              section="lecciones"
              onOpenAIPrecautions={() => setIsAIPrecautionsOpen(true)}
              onOpenChileanStandards={() => setIsChileanStandardsOpen(true)}
            />
            <LessonsAcademy
              onLessonCompleted={handleLessonCompleted}
              completedLessons={completedLessons}
            />
          </div>
        )}

        {/* 5. Academia · Zona Estudiantes (#estudiantes) */}
        {activeTab === 'estudiantes' && (
          <div>
            <SectionHeroCover
              section="estudiantes"
              onOpenAIPrecautions={() => setIsAIPrecautionsOpen(true)}
              onOpenChileanStandards={() => setIsChileanStandardsOpen(true)}
            />
            <StudentAcademy
              completedStudentLessons={completedStudentLessons}
              onCompleteStudentLesson={handleCompleteStudentLesson}
              onRecordStudentExamScore={handleRecordStudentExamScore}
              onOpenInstallModal={() => setIsInstallModalOpen(true)}
            />
          </div>
        )}

        {/* 6. Academia · Evaluaciones (#evaluaciones) */}
        {activeTab === 'evaluaciones' && (
          <div>
            <SectionHeroCover
              section="evaluaciones"
              onOpenAIPrecautions={() => setIsAIPrecautionsOpen(true)}
              onOpenChileanStandards={() => setIsChileanStandardsOpen(true)}
            />
            <AssessmentsHub
              onNavigateToLessons={() => setActiveTab('lecciones')}
              onNavigateToStudents={() => setActiveTab('estudiantes')}
              onNavigateToCases={() => setActiveTab('casos')}
            />
          </div>
        )}

        {/* 7. Herramientas Clínicas (#herramientas) */}
        {activeTab === 'herramientas' && (
          <div>
            <SectionHeroCover
              section="herramientas"
              onOpenAIPrecautions={() => setIsAIPrecautionsOpen(true)}
              onOpenChileanStandards={() => setIsChileanStandardsOpen(true)}
              onOpenDataProtection={() => setIsDataProtectionOpen(true)}
            />
            <ClinicalToolkit
              onOpenInteractions={() => setIsInteractionsOpen(true)}
              onOpenPrescriptionAuditor={() => setIsPrescriptionAuditorOpen(true)}
              onAskPreceptor={SHOW_PRECEPTOR_IA ? (_drugName) => setIsPreceptorOpen(true) : undefined}
              onOpenAIPrecautions={() => setIsAIPrecautionsOpen(true)}
              onOpenChileanStandards={() => setIsChileanStandardsOpen(true)}
              onNavigateToCases={() => setActiveTab('casos')}
            />
          </div>
        )}

        {/* 8. Encuesta y Sugerencias (#encuesta) */}
        {activeTab === 'encuesta' && (
          <div>
            <div className="bg-[#f8fafc] border-b border-[#cde6ea] text-[#08203e]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('comunidad')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0e9aa7] hover:text-[#08203e] cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Volver a Comunidad</span>
                </button>
                <span className="text-[11px] font-mono text-[#355070]">Encuesta Anónima</span>
              </div>
            </div>
            <SurveySuggestionsSection />
          </div>
        )}

        {/* 9. Perfil (#perfil) */}
        {activeTab === 'perfil' && (
          <div>
            <SectionHeroCover
              section="perfil"
              onOpenAIPrecautions={() => setIsAIPrecautionsOpen(true)}
              onOpenChileanStandards={() => setIsChileanStandardsOpen(true)}
              onOpenDataProtection={() => setIsDataProtectionOpen(true)}
              onOpenVisitsCounter={() => setIsVisitsCounterOpen(true)}
            />
            <UserProfile
              completedCases={completedCases}
              completedLessons={completedLessons}
              caseScores={caseScores}
              studyMinutes={studyMinutes}
              completedStudentLessons={completedStudentLessons}
              studentExamScore={studentExamScore}
              onNavigateToCases={() => setActiveTab('casos')}
              onNavigateToLessons={() => setActiveTab('lecciones')}
              onNavigateToStudents={() => setActiveTab('estudiantes')}
              onNavigateToTab={setActiveTab}
              onOpenInstallModal={() => setIsInstallModalOpen(true)}
              onOpenVisitsCounter={() => setIsVisitsCounterOpen(true)}
              onOpenDataProtection={() => setIsDataProtectionOpen(true)}
            />
          </div>
        )}

        {/* 10. Comunidad Oficial (#comunidad) */}
        {activeTab === 'comunidad' && (
          <div>
            <SectionHeroCover
              section="comunidad"
              onOpenAIPrecautions={() => setIsAIPrecautionsOpen(true)}
              onOpenChileanStandards={() => setIsChileanStandardsOpen(true)}
              onOpenDataProtection={() => setIsDataProtectionOpen(true)}
            />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
              <SocialCommunitySection
                onOpenInstallModal={() => setIsInstallModalOpen(true)}
                onNavigateToSurvey={() => setActiveTab('encuesta')}
              />
            </div>
          </div>
        )}
      </main>

      {/* Google Login Modal */}
      <GoogleLoginModal
        isOpen={isLoginModalOpen}
        onClose={closeLoginModal}
      />

      {/* Mostrador Oficial de Visitas (Exclusivo Cuenta Fundador dgonzalezcampos03@gmail.com) */}
      {isMasterAdmin && (
        <FounderVisitsCounterModal
          isOpen={isVisitsCounterOpen}
          onClose={() => setIsVisitsCounterOpen(false)}
          userEmail={user?.email}
        />
      )}

      {/* AI Legal & Clinical Precautions Modal (Requirement 2) */}
      <AIPrecautionsModal
        isOpen={isAIPrecautionsOpen}
        onClose={() => setIsAIPrecautionsOpen(false)}
      />

      {/* Compendio Oficial de Medidas según Leyes Chilenas (Requirement 3) */}
      <ChileanMeasurementStandardsModal
        isOpen={isChileanStandardsOpen}
        onClose={() => setIsChileanStandardsOpen(false)}
      />

      {/* AI Preceptor Modal (reversibly hidden behind SHOW_PRECEPTOR_IA) */}
      {SHOW_PRECEPTOR_IA && (
        <AIPreceptorModal
          isOpen={isPreceptorOpen}
          onClose={() => setIsPreceptorOpen(false)}
          onOpenAIPrecautions={() => setIsAIPrecautionsOpen(true)}
        />
      )}

      {/* AI Clinical Drug Interactions Modal */}
      <AIInteractionsModal
        isOpen={isInteractionsOpen}
        onClose={() => setIsInteractionsOpen(false)}
        onOpenAIPrecautions={() => setIsAIPrecautionsOpen(true)}
      />

      {/* AI Chilean Prescription Auditor Modal */}
      <AIPrescriptionAuditorModal
        isOpen={isPrescriptionAuditorOpen}
        onClose={() => setIsPrescriptionAuditorOpen(false)}
        onOpenAIPrecautions={() => setIsAIPrecautionsOpen(true)}
      />

      {/* Download APK / Install PWA Modal */}
      <DownloadAPKModal
        isOpen={isInstallModalOpen}
        onClose={() => setIsInstallModalOpen(false)}
      />

      {/* Non-intrusive Install Prompt Floating Banner (hidden on portada Inicio so mobile/desktop compositions stay clean) */}
      {activeTab !== 'inicio' && (
        <InstallBanner onOpenModal={() => setIsInstallModalOpen(true)} />
      )}

      {/* Monthly Subscription & Billing Modal */}
      <SubscriptionModal
        isOpen={isSubscriptionModalOpen}
        onClose={closeSubscriptionModal}
        reason={modalReason}
      />

      {/* Data Protection & Privacy Modal (Ley 19.628 Chile & Firestore Security Rules) */}
      <DataProtectionModal
        isOpen={isDataProtectionOpen}
        onClose={() => setIsDataProtectionOpen(false)}
      />

      {/* Unified Navy & Turquoise Footer with Legal Notices & Courtesy Text (secondary views) */}
      {activeTab !== 'inicio' && (
        <footer className="border-t border-slate-800 bg-[#071324] py-8 text-xs text-slate-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="font-semibold text-white">
                PharmaTech Pro Chile · Formación complementaria en Farmacia
              </div>
              <p className="text-[11px] text-slate-400">
                No otorga títulos ni certificados. Tampoco habilita para ejercer. Proyecto educativo gratuito y en constante mejora.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <button
                type="button"
                onClick={() => setIsDataProtectionOpen(true)}
                className="inline-flex items-center gap-1 text-teal-300 hover:text-teal-200 font-semibold underline underline-offset-4 cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
                <span>Privacidad y datos</span>
              </button>
              <button
                type="button"
                onClick={() => setIsChileanStandardsOpen(true)}
                className="inline-flex items-center gap-1 text-slate-200 hover:text-teal-300 font-medium underline underline-offset-4 cursor-pointer"
              >
                <Scale className="w-3.5 h-3.5 text-teal-400" />
                <span>Fuentes oficiales</span>
              </button>
              <button
                type="button"
                onClick={() => setIsAIPrecautionsOpen(true)}
                className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 font-medium underline underline-offset-4 cursor-pointer"
              >
                <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
                <span>Precauciones IA</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('comunidad')}
                className="inline-flex items-center gap-1 text-slate-200 hover:text-teal-300 font-medium transition-colors cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5 text-teal-400" />
                <span>Comunidad</span>
              </button>
              {isMasterAdmin && (
                <button
                  type="button"
                  onClick={() => setIsInstallModalOpen(true)}
                  className="text-amber-300 hover:text-amber-200 font-bold underline cursor-pointer"
                >
                  App Móvil / PWA (Fundador)
                </button>
              )}
            </div>
          </div>
        </div>
        </footer>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <SubscriptionProvider>
        <AppContent />
      </SubscriptionProvider>
    </AuthProvider>
  );
}
