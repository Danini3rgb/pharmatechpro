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
import { SocialCommunitySection } from './components/SocialCommunitySection';
import { ShieldCheck, Share2 } from 'lucide-react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SubscriptionProvider, useSubscription } from './context/SubscriptionContext';
import { syncUserProfileToFirestore, saveEvaluationToFirestore } from './services/firebaseSync';
import { recordVisit } from './services/visitTracker';
import { getShareableAppUrl, getNamedAppUrl, getShareableTextWithTitle, APP_FULL_TITLE } from './utils/urlHelper';

const VALID_TABS = ['inicio', 'casos', 'lecciones', 'estudiantes', 'evaluaciones', 'herramientas', 'encuesta', 'perfil', 'comunidad'] as const;
type TabType = typeof VALID_TABS[number];

const parseHashTab = (): TabType => {
  try {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.replace('#', '').toLowerCase() as TabType;
      if (VALID_TABS.includes(hash)) {
        return hash;
      }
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
      if (typeof window !== 'undefined' && window.location.hash.replace('#', '') !== tab) {
        window.history.pushState(null, '', `#${tab}`);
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
      inicio: 'Portada Principal — PharmaTech Pro Chile · ISP & D.S. 466',
      casos: 'Simulador Clínico TENS — PharmaTech Pro Chile',
      lecciones: 'Lecciones BPD Farmacia — PharmaTech Pro Chile',
      estudiantes: 'Zona Estudiantes TENS (Gratuito) — PharmaTech Pro Chile',
      evaluaciones: 'Evaluaciones Formativas (Simulacros) — PharmaTech Pro',
      herramientas: 'Herramientas Clínicas & Glosario ISP — PharmaTech Pro',
      encuesta: 'Encuesta y sugerencias de PharmaTech — Opinión y Mejora Continua',
      perfil: 'Mi Perfil y Logros Internos — PharmaTech Pro',
      comunidad: 'Comunidad Oficial, Redes Sociales y Reels TENS — PharmaTech Pro',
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
      herramientas: 'Herramientas Clínicas & ISP',
      encuesta: 'Encuesta y Sugerencias',
      perfil: 'Mi Perfil TENS',
      comunidad: 'Comunidad Oficial & Redes Sociales',
    };
    recordVisit(sectionNames[activeTab] || 'Portada Principal Web');
  }, [activeTab]);

  // Desktop Web Keyboard Shortcuts: Esc to close modals, Alt+1 to Alt+8 to change sections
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
        closeLoginModal();
        closeSubscriptionModal();
      }
      if (e.altKey && !isNaN(Number(e.key))) {
        const num = Number(e.key);
        const tabMap: Record<number, TabType> = {
          1: 'inicio',
          2: 'casos',
          3: 'lecciones',
          4: 'estudiantes',
          5: 'evaluaciones',
          6: 'herramientas',
          7: 'encuesta',
          8: 'perfil',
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

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 w-full max-w-full">
      <div className="w-full bg-slate-100 border-b border-slate-200 py-1.5 px-4 text-center text-[11px] text-slate-600 font-medium">
        PharmaTech es un proyecto gratuito y en constante mejora. Gracias por tu paciencia mientras formalizamos nuestra plataforma.
      </div>
      {/* Strict Header with Portada, 6 sections, Google Login, and direct legal modals */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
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

      {/* Desktop Web Quick Navigation & Shortcuts Strip (Hidden on print) */}
      <div className="no-print bg-slate-100/70 border-b border-slate-200/80 py-1.5 px-4 text-[11px] text-slate-500 hidden sm:block w-full">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 min-w-0">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <span className="text-slate-400 shrink-0 hidden md:inline">Página Web:</span>
            <span className="font-mono text-teal-800 bg-white px-2 py-0.5 rounded border border-slate-200 font-semibold shrink-0">
              #{activeTab}
            </span>
            <span className="text-slate-300 shrink-0">|</span>
            <span className="text-slate-700 font-medium truncate">
              {activeTab === 'inicio' && 'Portada Principal: Panorama General y Módulos de PharmaTech Pro'}
              {activeTab === 'casos' && 'Simulador de Dispensación y Casos Clínicos TENS'}
              {activeTab === 'lecciones' && 'Módulos BPD y Legislación Farmacéutica Chilena'}
              {activeTab === 'estudiantes' && 'Zona Estudiantes TENS (100% Gratuito y Libre)'}
              {activeTab === 'evaluaciones' && 'Simulacros y Evaluaciones Formativas'}
              {activeTab === 'herramientas' && 'Glosario D.S. 466, Fichas Técnicas ISP y Cálculos'}
              {activeTab === 'encuesta' && 'Encuesta y sugerencias de PharmaTech'}
              {activeTab === 'perfil' && 'Perfil de Estudio, Logros Internos y Sesión'}
              {activeTab === 'comunidad' && 'Comunidad Oficial: Redes Sociales y Reels Educativos TENS'}
            </span>
          </div>

          <div className="flex items-center gap-2.5 text-slate-400 font-mono text-[10px] shrink-0">
            <span className="hidden lg:inline">Atajos: <kbd className="bg-white px-1 py-0.5 rounded border border-slate-300 text-slate-600 font-sans">Alt+1..8</kbd></span>
            <span className="lg:hidden"><kbd className="bg-white px-1 py-0.5 rounded border border-slate-300 text-slate-600 font-sans">Alt+1..8</kbd></span>
            <span><kbd className="bg-white px-1 py-0.5 rounded border border-slate-300 text-slate-600 font-sans">Esc</kbd></span>
          </div>
        </div>
      </div>

      <main className="flex-1">
        {/* 1. Portada Principal para la Web */}
        {activeTab === 'inicio' && (
          <MainWebCover
            onNavigateTab={setActiveTab}
            onOpenAIPrecautions={() => setIsAIPrecautionsOpen(true)}
            onOpenChileanStandards={() => setIsChileanStandardsOpen(true)}
            onOpenPreceptor={() => setIsPreceptorOpen(true)}
            onOpenPrescriptionAuditor={() => setIsPrescriptionAuditorOpen(true)}
            onOpenInteractions={() => setIsInteractionsOpen(true)}
            onOpenDataProtection={() => setIsDataProtectionOpen(true)}
            onOpenInstallModal={() => setIsInstallModalOpen(true)}
            completedCasesCount={completedCases.length}
          />
        )}

        {/* 2. Sección: Simulador Clínico con su propia Portada de Sección */}
        {activeTab === 'casos' && (
          <div>
            <SectionHeroCover
              section="casos"
              onOpenAIPrecautions={() => setIsAIPrecautionsOpen(true)}
              onOpenChileanStandards={() => setIsChileanStandardsOpen(true)}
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

        {/* 3. Sección: Lecciones BPD con su propia Portada de Sección */}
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

        {/* 4. Sección: Zona Estudiantes con su propia Portada de Sección */}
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

        {/* 5. Sección: Evaluaciones con su propia Portada de Sección */}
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

        {/* 6. Sección: Herramientas Clínicas con su propia Portada de Sección */}
        {activeTab === 'herramientas' && (
          <div>
            <SectionHeroCover
              section="herramientas"
              onOpenAIPrecautions={() => setIsAIPrecautionsOpen(true)}
              onOpenChileanStandards={() => setIsChileanStandardsOpen(true)}
            />
            <ClinicalToolkit
              onOpenInteractions={() => setIsInteractionsOpen(true)}
              onOpenPrescriptionAuditor={() => setIsPrescriptionAuditorOpen(true)}
              onAskPreceptor={(_drugName) => setIsPreceptorOpen(true)}
              onOpenAIPrecautions={() => setIsAIPrecautionsOpen(true)}
              onOpenChileanStandards={() => setIsChileanStandardsOpen(true)}
            />
          </div>
        )}

        {/* 7. Sección: Encuesta y Sugerencias de PharmaTech */}
        {activeTab === 'encuesta' && (
          <div>
            <SurveySuggestionsSection />
          </div>
        )}

        {/* 8. Sección: Mi Perfil con su propia Portada de Sección */}
        {activeTab === 'perfil' && (
          <div>
            <SectionHeroCover
              section="perfil"
              onOpenAIPrecautions={() => setIsAIPrecautionsOpen(true)}
              onOpenChileanStandards={() => setIsChileanStandardsOpen(true)}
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
              onOpenInstallModal={() => setIsInstallModalOpen(true)}
              onOpenVisitsCounter={() => setIsVisitsCounterOpen(true)}
              onOpenDataProtection={() => setIsDataProtectionOpen(true)}
            />
          </div>
        )}

        {/* 9. Sección: Comunidad Oficial, Redes Sociales y Reels Educativos */}
        {activeTab === 'comunidad' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <SocialCommunitySection onOpenInstallModal={() => setIsInstallModalOpen(true)} />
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

      {/* AI Preceptor Modal */}
      <AIPreceptorModal
        isOpen={isPreceptorOpen}
        onClose={() => setIsPreceptorOpen(false)}
        onOpenAIPrecautions={() => setIsAIPrecautionsOpen(true)}
      />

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

      {/* Non-intrusive Install Prompt Floating Banner */}
      <InstallBanner onOpenModal={() => setIsInstallModalOpen(true)} />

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

      {/* Editorial Clean Footer */}
      <footer className="border-t border-slate-200 bg-white py-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <span className="font-semibold text-slate-800">PharmaTech Pro Chile</span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span>Herramienta educativa y práctica interactiva en Farmacia (no reemplaza formación oficial ni al Q.F.)</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span>D.S. N° 466</span>
            <span aria-hidden="true">·</span>
            <span>D.S. 404 / 405</span>
            <span aria-hidden="true">·</span>
            <span>Bioequivalencia ISP</span>
            <span aria-hidden="true">·</span>
            <button
              onClick={() => setActiveTab('comunidad')}
              className="inline-flex items-center gap-1 text-slate-600 hover:text-teal-700 font-medium transition-colors cursor-pointer"
              title="Instagram, Facebook y Reels Educativos TENS"
            >
              <Share2 className="w-3.5 h-3.5 text-teal-600" />
              <span>Comunidad & Reels</span>
            </button>
            <span aria-hidden="true">·</span>
            <button
              onClick={() => setIsDataProtectionOpen(true)}
              className="inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-900 font-semibold underline cursor-pointer"
              title="Información sobre almacenamiento local, Firestore y privacidad"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Privacidad y manejo de datos</span>
            </button>
            {isMasterAdmin && (
              <>
                <span aria-hidden="true">·</span>
                <button
                  onClick={() => setIsInstallModalOpen(true)}
                  className="text-amber-700 hover:text-amber-900 font-bold underline cursor-pointer"
                >
                  App Móvil / PWA (Fundador)
                </button>
              </>
            )}
          </div>
        </div>
      </footer>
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
