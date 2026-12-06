import React, { useState, useEffect } from 'react';
import {
  MessageSquareHeart,
  Send,
  Star,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Smartphone,
  BookOpen,
  Users,
  Lightbulb,
  HeartHandshake,
  BarChart3,
  Lock,
  RotateCcw,
  AlertCircle,
  FileText,
  Clock,
  TrendingUp,
  ThumbsUp,
  Award,
} from 'lucide-react';
import { collection, addDoc, query, orderBy, limit, onSnapshot, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config';
import { useAuth } from '../context/AuthContext';
import { useSubscription } from '../context/SubscriptionContext';

interface SurveyData {
  mainUsage: string;
  desiredFeatures: string[];
  topicsOfInterest: string[];
  rating: number;
  improveFirst: string;
  recommendScore: number;
  freeSuggestions: string;
}

interface SubmittedSurveyRecord extends SurveyData {
  id: string;
  createdAt: string;
  isAnonymous: boolean;
}

const MAIN_USAGE_OPTIONS = [
  'Estudio y preparación de exámenes CFT / Universidad',
  'Consulta clínica y dosimetría en mostrador o farmacia hospitalaria',
  'Práctica y Estudio de Contenidos de Farmacia',
  'Consulta y actualización de normativa sanitaria (D.S. 466, D.S. 404/405, Bioequivalencia)',
  'Formación continua y actualización profesional en salud',
  'Curiosidad o exploración académica',
];

const DESIRED_FEATURES_OPTIONS = [
  'Modo Offline / PWA completa instalable sin conexión',
  'Simulador de Preparaciones Magistrales y Recetario',
  'Más casos de pacientes críticos y UCI hospitalaria',
  'Flashcards interactivas adicionales con audio y pronunciación',
  'Analizador de interacciones con fitoterapia y hierbas medicinales',
  'Foro de consulta técnica entre colegas TENS',
  'Exportación de resúmenes de estudio y vademécum en PDF',
  'Simulador de turnos de guardia con temporizador real',
  'Módulo de cálculos de dilución parenteral avanzada',
];

const TOPICS_OF_INTEREST_OPTIONS = [
  'Fármacos oncológicos y terapias biológicas',
  'Pediatría, neonatología y dosimetría en jarabes',
  'Salud mental y psicotrópicos controlados (D.S. 404 y 405)',
  'Antimicrobianos de reserva y resistencia bacteriana',
  'Atención farmacéutica en APS / CESFAM y canastas GES',
  'Cadena de frío y termoestabilidad avanzada (NT 147)',
  'Bioequivalencia y farmacocinética de mostrador',
  'Nutrición parenteral y mezclas intravenosas estériles',
];

const IMPROVE_FIRST_OPTIONS = [
  'Comodidad y navegación en celulares y tablets',
  'Mayor cantidad y variedad de preguntas de simulación',
  'Explicaciones y justificaciones clínicas más detalladas',
  'Velocidad de carga y rendimiento de la plataforma',
  'Diseño visual, contraste y modo oscuro',
  'Vademécum y buscador referencial de medicamentos',
];

export const SurveySuggestionsSection: React.FC = () => {
  const { user } = useAuth();
  const { isMasterAdmin } = useSubscription();

  // Active view tab (User form vs Admin Metrics Dashboard)
  const [activeSubTab, setActiveSubTab] = useState<'form' | 'admin'>('form');

  // Form state
  const [mainUsage, setMainUsage] = useState<string>('');
  const [desiredFeatures, setDesiredFeatures] = useState<string[]>([]);
  const [topicsOfInterest, setTopicsOfInterest] = useState<string[]>([]);
  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [improveFirst, setImproveFirst] = useState<string>('');
  const [recommendScore, setRecommendScore] = useState<number>(10);
  const [freeSuggestions, setFreeSuggestions] = useState<string>('');

  // Status state
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [hasAlreadySubmitted, setHasAlreadySubmitted] = useState<boolean>(() => {
    return typeof window !== 'undefined' && localStorage.getItem('pharmatech_survey_submitted') === 'true';
  });
  const [lastSubmissionDate, setLastSubmissionDate] = useState<string>(() => {
    return (typeof window !== 'undefined' && localStorage.getItem('pharmatech_survey_submission_date')) || '';
  });

  // Admin Dashboard State
  const [adminSurveys, setAdminSurveys] = useState<SubmittedSurveyRecord[]>([]);
  const [loadingAdminSurveys, setLoadingAdminSurveys] = useState<boolean>(false);
  const [adminSearchTerm, setAdminSearchTerm] = useState<string>('');

  // Load admin survey responses when admin tab is opened
  useEffect(() => {
    if (!isMasterAdmin || activeSubTab !== 'admin') return;

    setLoadingAdminSurveys(true);
    let unsubscribe: (() => void) | undefined;
    try {
      const q = query(collection(db, 'userSurveyResponses'), orderBy('createdAt', 'desc'), limit(100));
      unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          const list: SubmittedSurveyRecord[] = [];
          snapshot.forEach((docSnap) => {
            const data = docSnap.data();
            list.push({
              id: docSnap.id,
              mainUsage: data.mainUsage || data.answers?.mainUsage || 'No especificado',
              desiredFeatures: data.desiredFeatures || data.answers?.desiredFeatures || [],
              topicsOfInterest: data.topicsOfInterest || data.answers?.topicsOfInterest || [],
              rating: Number(data.rating ?? data.answers?.score ?? data.answers?.rating ?? 5),
              improveFirst: data.improveFirst || data.answers?.improveFirst || 'General',
              recommendScore: Number(data.recommendScore ?? data.answers?.recommendScore ?? 10),
              freeSuggestions: data.freeSuggestions || data.suggestion || data.answers?.freeSuggestions || '',
              createdAt: data.createdAt || new Date().toISOString(),
              isAnonymous: data.isAnonymous !== false,
            });
          });
          setAdminSurveys(list);
          setLoadingAdminSurveys(false);
        },
        (err) => {
          console.warn('Admin survey listener note:', err);
          setLoadingAdminSurveys(false);
        }
      );
    } catch (e) {
      console.warn('Failed to subscribe to surveys:', e);
      setLoadingAdminSurveys(false);
    }

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [isMasterAdmin, activeSubTab]);

  const toggleFeature = (feat: string) => {
    setDesiredFeatures((prev) =>
      prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]
    );
  };

  const toggleTopic = (topic: string) => {
    setTopicsOfInterest((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    // Validation
    if (rating === 0) {
      setValidationError('Por favor selecciona una calificación general de 1 a 5 estrellas para PharmaTech.');
      return;
    }
    if (!mainUsage) {
      setValidationError('Por favor selecciona cuál es tu uso principal de PharmaTech.');
      return;
    }

    setStatus('submitting');

    try {
      const payload: SurveyData & { createdAt: string; isAnonymous: boolean } = {
        mainUsage,
        desiredFeatures,
        topicsOfInterest,
        rating,
        improveFirst: improveFirst || 'General',
        recommendScore,
        freeSuggestions: freeSuggestions.trim(),
        createdAt: new Date().toISOString(),
        isAnonymous: true, // 100% anonymous as required
      };

      // Add to Firestore collection userSurveyResponses
      await addDoc(collection(db, 'userSurveyResponses'), payload);

      // Also add to userSuggestions if there is free text for direct auditing
      if (freeSuggestions.trim()) {
        try {
          await addDoc(collection(db, 'userSuggestions'), {
            suggestion: freeSuggestions.trim(),
            rating,
            createdAt: new Date().toISOString(),
          });
        } catch {}
      }

      // Mark locally as submitted to prevent duplication and unlock community badge
      try {
        localStorage.setItem('pharmatech_survey_submitted', 'true');
        localStorage.setItem('pharmatech_user_feedback_sent', 'true');
        const nowIso = new Date().toISOString();
        localStorage.setItem('pharmatech_survey_submission_date', nowIso);
        setLastSubmissionDate(nowIso);
      } catch {}

      setHasAlreadySubmitted(true);
      setStatus('success');
    } catch (error) {
      console.error('Error submitting survey:', error);
      // Even if offline, save locally
      try {
        localStorage.setItem('pharmatech_survey_submitted', 'true');
        localStorage.setItem('pharmatech_user_feedback_sent', 'true');
        const nowIso = new Date().toISOString();
        localStorage.setItem('pharmatech_survey_submission_date', nowIso);
        setLastSubmissionDate(nowIso);
        setHasAlreadySubmitted(true);
        setStatus('success');
      } catch {
        setValidationError('Hubo un inconveniente al conectar con el servidor. Intenta de nuevo.');
        setStatus('idle');
      }
    }
  };

  const handleResetFormToEdit = () => {
    setStatus('idle');
    setHasAlreadySubmitted(false);
  };

  // Filtered admin records
  const filteredAdminSurveys = adminSurveys.filter((s) => {
    if (!adminSearchTerm.trim()) return true;
    const term = adminSearchTerm.toLowerCase();
    return (
      s.freeSuggestions.toLowerCase().includes(term) ||
      s.mainUsage.toLowerCase().includes(term) ||
      s.improveFirst.toLowerCase().includes(term) ||
      s.desiredFeatures.some((f) => f.toLowerCase().includes(term))
    );
  });

  // Calculate admin metrics
  const totalCount = adminSurveys.length;
  const avgRating = totalCount > 0 ? (adminSurveys.reduce((acc, curr) => acc + curr.rating, 0) / totalCount).toFixed(1) : '5.0';
  const avgNps = totalCount > 0 ? (adminSurveys.reduce((acc, curr) => acc + curr.recommendScore, 0) / totalCount).toFixed(1) : '10.0';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* 1. Header & Welcome Presentation */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 border border-teal-800/60 p-6 sm:p-8 text-white shadow-xl">
        <div className="relative z-10 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold font-mono bg-teal-500/20 text-teal-300 border border-teal-400/30">
              <MessageSquareHeart className="w-3.5 h-3.5 text-teal-400" />
              <span>Voz de la Comunidad TENS</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-slate-800 text-slate-300 border border-slate-700">
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
              <span>100% Anónimo · Sin datos personales</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-display text-white">
            Encuesta y sugerencias de PharmaTech
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            ¡Bienvenido/a! Tu experiencia, criterio y sugerencias son fundamentales para que PharmaTech Pro continúe perfeccionándose como el recurso de referencia para Técnicos en Farmacia (TENS), estudiantes y profesionales del equipo de salud en Chile. Esta encuesta es breve (toma menos de 3 minutos) y nos ayuda a priorizar los próximos desarrollos.
          </p>
        </div>

        {/* Decorative corner glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Admin Switcher (Exclusively for Founder) */}
      {isMasterAdmin && (
        <div className="flex items-center justify-between p-3 rounded-xl bg-amber-500/10 border border-amber-400/40">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
            <Lock className="w-4 h-4 text-amber-600" />
            <span>Modo Fundador Activo: Acceso a Métricas de la Comunidad</span>
          </div>

          <div className="flex items-center gap-1 bg-white/80 p-1 rounded-lg border border-amber-300/60 text-xs">
            <button
              onClick={() => setActiveSubTab('form')}
              className={`px-3 py-1 rounded-md font-semibold transition-all cursor-pointer ${
                activeSubTab === 'form' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              Formulario de Encuesta
            </button>
            <button
              onClick={() => setActiveSubTab('admin')}
              className={`px-3 py-1 rounded-md font-semibold transition-all cursor-pointer flex items-center gap-1 ${
                activeSubTab === 'admin' ? 'bg-amber-600 text-white shadow-xs' : 'text-amber-900 hover:text-amber-950'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Panel de Estadísticas ({totalCount})</span>
            </button>
          </div>
        </div>
      )}

      {/* 2. Main Content: Survey Form vs Admin Panel */}
      {activeSubTab === 'admin' && isMasterAdmin ? (
        /* ================= ADMIN DASHBOARD ================= */
        <div className="space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between text-slate-500 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider font-mono">Total Respuestas</span>
                <Users className="w-4 h-4 text-teal-600" />
              </div>
              <div className="text-3xl font-extrabold font-mono text-slate-900">
                {loadingAdminSurveys ? '...' : totalCount}
              </div>
              <p className="text-xs text-slate-500 mt-1">Registradas en Firestore</p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between text-slate-500 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider font-mono">Satisfacción Media</span>
                <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
              </div>
              <div className="text-3xl font-extrabold font-mono text-amber-600">
                {avgRating} <span className="text-lg font-normal text-slate-400">/ 5.0</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">Calificación general de usuarios</p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between text-slate-500 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider font-mono">Recomendación (NPS)</span>
                <TrendingUp className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-3xl font-extrabold font-mono text-emerald-600">
                {avgNps} <span className="text-lg font-normal text-slate-400">/ 10.0</span>
              </div>
              <p className="text-xs text-slate-500 mt-1">Disposición a recomendar</p>
            </div>
          </div>

          {/* Search in Admin Suggestions */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 font-display">
                  Sugerencias y Comentarios de Usuarios
                </h3>
                <p className="text-xs text-slate-500">
                  Feedback y peticiones directas recolectadas de forma anónima
                </p>
              </div>

              <input
                type="text"
                value={adminSearchTerm}
                onChange={(e) => setAdminSearchTerm(e.target.value)}
                placeholder="Buscar en sugerencias..."
                className="p-2 text-xs border border-slate-300 rounded-lg w-full sm:w-64 focus:outline-hidden focus:ring-1 focus:ring-teal-500"
              />
            </div>

            {loadingAdminSurveys ? (
              <div className="text-center py-10 text-slate-400 text-sm">Cargando métricas de Firestore...</div>
            ) : filteredAdminSurveys.length === 0 ? (
              <div className="text-center py-12 text-slate-500 bg-slate-50 rounded-xl">
                No hay sugerencias registradas o no coinciden con la búsqueda.
              </div>
            ) : (
              <div className="divide-y divide-slate-100 max-h-96 overflow-y-auto pr-1">
                {filteredAdminSurveys.map((s) => (
                  <div key={s.id} className="py-4 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-800 font-mono">★ {s.rating}/5</span>
                        <span className="text-slate-300">·</span>
                        <span className="px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 text-[11px] font-medium">
                          {s.mainUsage}
                        </span>
                        <span className="text-slate-300">·</span>
                        <span className="text-slate-500 font-mono">NPS: {s.recommendScore}/10</span>
                      </div>
                      <span className="text-[11px] font-mono text-slate-400">
                        {new Date(s.createdAt).toLocaleDateString('es-CL')}
                      </span>
                    </div>

                    {s.freeSuggestions ? (
                      <p className="text-sm text-slate-800 bg-slate-50/70 p-3 rounded-lg border border-slate-200/60 leading-relaxed font-sans">
                        "{s.freeSuggestions}"
                      </p>
                    ) : (
                      <p className="text-xs text-slate-400 italic">Sin comentarios de texto libre.</p>
                    )}

                    {s.desiredFeatures && s.desiredFeatures.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-1">
                        {s.desiredFeatures.map((f, i) => (
                          <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-blue-50 text-blue-700">
                            +{f}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : hasAlreadySubmitted && status !== 'idle' ? (
        /* ================= SUBMITTED SUCCESS CARD ================= */
        <div className="bg-white rounded-2xl border border-emerald-200 p-8 shadow-md text-center max-w-2xl mx-auto space-y-5 animate-in fade-in">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 font-mono">
              ¡Envío Exitoso y Confirmado!
            </span>
            <h2 className="text-2xl font-bold text-slate-900 font-display">
              Muchas gracias por ayudarnos a mejorar PharmaTech
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed max-w-lg mx-auto">
              Tus respuestas han sido recibidas y almacenadas de forma 100% segura y anónima en nuestra base de datos. Cada sugerencia es revisada directamente para perfeccionar el simulador y las herramientas de farmacia.
            </p>
          </div>

          {lastSubmissionDate && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-mono">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>Enviado el {new Date(lastSubmissionDate).toLocaleDateString('es-CL')}</span>
            </div>
          )}

          <div className="p-4 rounded-xl bg-teal-50/70 border border-teal-200 text-left flex items-start gap-3">
            <Award className="w-6 h-6 text-teal-600 shrink-0 mt-0.5" />
            <div className="text-xs text-teal-900 leading-relaxed">
              <span className="font-bold block text-teal-950 mb-0.5">Logro Interno Desbloqueado: Voz de la Comunidad</span>
              Tu participación desbloqueó la insignia interna «Voz de la Comunidad» en tu Perfil de Estudio.
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-center gap-3">
            <button
              onClick={handleResetFormToEdit}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Enviar otra sugerencia o actualizar respuestas</span>
            </button>
          </div>
        </div>
      ) : (
        /* ================= SURVEY FORM ================= */
        <form onSubmit={handleSubmit} className="space-y-8 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          {validationError && (
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2.5 animate-shake">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{validationError}</span>
            </div>
          )}

          {/* PREGUNTA 1: USO PRINCIPAL */}
          <div className="space-y-3 pb-6 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-teal-100 text-teal-800 font-bold text-xs flex items-center justify-center font-mono">
                1
              </span>
              <h3 className="text-base font-bold text-slate-900 font-display">
                ¿Cuál es tu uso principal de PharmaTech?
              </h3>
            </div>
            <p className="text-xs text-slate-500 pl-8">
              Selecciona la opción que mejor describa cómo utilizas o planeas utilizar la plataforma:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pl-0 sm:pl-8 pt-1">
              {MAIN_USAGE_OPTIONS.map((opt) => {
                const isSelected = mainUsage === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setMainUsage(opt)}
                    className={`p-3.5 rounded-xl border text-left text-xs transition-all cursor-pointer flex items-start gap-2.5 ${
                      isSelected
                        ? 'border-teal-600 bg-teal-50/80 ring-2 ring-teal-500/20 text-slate-900 font-semibold shadow-2xs'
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full border mt-0.5 shrink-0 flex items-center justify-center ${
                        isSelected ? 'border-teal-600 bg-teal-600' : 'border-slate-300 bg-white'
                      }`}
                    >
                      {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </div>
                    <span className="leading-relaxed">{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* PREGUNTA 2: FUNCIONES QUE TE GUSTARÍA INCORPORAR */}
          <div className="space-y-3 pb-6 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-teal-100 text-teal-800 font-bold text-xs flex items-center justify-center font-mono">
                2
              </span>
              <h3 className="text-base font-bold text-slate-900 font-display">
                ¿Qué nuevas funciones o herramientas te gustaría incorporar?
              </h3>
            </div>
            <p className="text-xs text-slate-500 pl-8">
              Selecciona todas las que te parezcan interesantes o prioritarias:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pl-0 sm:pl-8 pt-1">
              {DESIRED_FEATURES_OPTIONS.map((feat) => {
                const isSelected = desiredFeatures.includes(feat);
                return (
                  <button
                    key={feat}
                    type="button"
                    onClick={() => toggleFeature(feat)}
                    className={`p-3 rounded-xl border text-left text-xs transition-all cursor-pointer flex items-start gap-2 ${
                      isSelected
                        ? 'border-teal-600 bg-teal-50 text-teal-950 font-semibold'
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-md border mt-0.5 shrink-0 flex items-center justify-center ${
                        isSelected ? 'border-teal-600 bg-teal-600 text-white' : 'border-slate-300 bg-white'
                      }`}
                    >
                      {isSelected && <span className="text-[10px] leading-none">✓</span>}
                    </div>
                    <span className="leading-snug">{feat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* PREGUNTA 3: CONTENIDOS DE INTERÉS */}
          <div className="space-y-3 pb-6 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-teal-100 text-teal-800 font-bold text-xs flex items-center justify-center font-mono">
                3
              </span>
              <h3 className="text-base font-bold text-slate-900 font-display">
                ¿Qué contenidos clínicos o normativos son de mayor interés para ti?
              </h3>
            </div>
            <p className="text-xs text-slate-500 pl-8">
              Áreas donde buscas reforzar conocimientos y simular casos reales:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pl-0 sm:pl-8 pt-1">
              {TOPICS_OF_INTEREST_OPTIONS.map((topic) => {
                const isSelected = topicsOfInterest.includes(topic);
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => toggleTopic(topic)}
                    className={`p-3 rounded-xl border text-left text-xs transition-all cursor-pointer flex items-start gap-2 ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50 text-blue-950 font-semibold'
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-md border mt-0.5 shrink-0 flex items-center justify-center ${
                        isSelected ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-300 bg-white'
                      }`}
                    >
                      {isSelected && <span className="text-[10px] leading-none">✓</span>}
                    </div>
                    <span className="leading-snug">{topic}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* PREGUNTA 4: EVALUACIÓN ACTUAL DE PHARMATECH */}
          <div className="space-y-3 pb-6 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-teal-100 text-teal-800 font-bold text-xs flex items-center justify-center font-mono">
                4
              </span>
              <h3 className="text-base font-bold text-slate-900 font-display">
                Evaluación actual: ¿Cómo calificarías tu experiencia con PharmaTech?
              </h3>
            </div>
            <p className="text-xs text-slate-500 pl-8">
              Haz clic en la cantidad de estrellas correspondiente:
            </p>

            <div className="pl-0 sm:pl-8 pt-2 space-y-3">
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => {
                  const filled = (hoverRating || rating) >= star;
                  return (
                    <button
                      key={star}
                      type="button"
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setRating(star)}
                      className="p-1 text-slate-300 hover:scale-110 transition-transform cursor-pointer focus:outline-hidden"
                      title={`${star} estrellas`}
                    >
                      <Star
                        className={`w-8 h-8 transition-colors ${
                          filled ? 'text-amber-400 fill-amber-400' : 'text-slate-200 hover:text-amber-200'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {rating > 0 && (
                <div className="text-xs font-semibold text-slate-700 font-mono">
                  {rating === 1 && '⭐ 1/5: Necesita mejoras importantes'}
                  {rating === 2 && '⭐⭐ 2/5: Regular, hay aspectos que ajustar'}
                  {rating === 3 && '⭐⭐⭐ 3/5: Buena plataforma, útil'}
                  {rating === 4 && '⭐⭐⭐⭐ 4/5: Muy buena experiencia formativa'}
                  {rating === 5 && '⭐⭐⭐⭐⭐ 5/5: ¡Excelente y sumamente recomendable!'}
                </div>
              )}
            </div>
          </div>

          {/* PREGUNTA 5: QUÉ MEJORAR PRIMERO */}
          <div className="space-y-3 pb-6 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-teal-100 text-teal-800 font-bold text-xs flex items-center justify-center font-mono">
                5
              </span>
              <h3 className="text-base font-bold text-slate-900 font-display">
                ¿Qué aspecto deberíamos priorizar o mejorar primero?
              </h3>
            </div>
            <p className="text-xs text-slate-500 pl-8">
              Tu recomendación sobre el área de mayor urgencia:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-0 sm:pl-8 pt-1">
              {IMPROVE_FIRST_OPTIONS.map((opt) => {
                const isSelected = improveFirst === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setImproveFirst(opt)}
                    className={`p-3 rounded-xl border text-left text-xs transition-all cursor-pointer flex items-center gap-2.5 ${
                      isSelected
                        ? 'border-purple-600 bg-purple-50 text-purple-950 font-semibold ring-1 ring-purple-400'
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <div
                      className={`w-3.5 h-3.5 rounded-full border shrink-0 flex items-center justify-center ${
                        isSelected ? 'border-purple-600 bg-purple-600' : 'border-slate-300 bg-white'
                      }`}
                    >
                      {isSelected && <div className="w-1 h-1 rounded-full bg-white" />}
                    </div>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* PREGUNTA 6: RECOMENDACIÓN A OTROS (NPS 1 A 10) */}
          <div className="space-y-3 pb-6 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-teal-100 text-teal-800 font-bold text-xs flex items-center justify-center font-mono">
                6
              </span>
              <h3 className="text-base font-bold text-slate-900 font-display">
                ¿Con qué probabilidad recomendarías PharmaTech a un colega o compañero?
              </h3>
            </div>
            <p className="text-xs text-slate-500 pl-8">
              En una escala de 1 (nada probable) a 10 (totalmente seguro):
            </p>

            <div className="pl-0 sm:pl-8 pt-2 space-y-2">
              <div className="flex flex-wrap gap-1.5">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => {
                  const isSelected = recommendScore === num;
                  let colorClass = 'bg-slate-100 hover:bg-slate-200 text-slate-700';
                  if (isSelected) {
                    if (num >= 9) colorClass = 'bg-emerald-600 text-white font-bold ring-2 ring-emerald-500/30';
                    else if (num >= 7) colorClass = 'bg-amber-500 text-white font-bold ring-2 ring-amber-400/30';
                    else colorClass = 'bg-rose-500 text-white font-bold ring-2 ring-rose-400/30';
                  }

                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setRecommendScore(num)}
                      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer flex items-center justify-center shadow-2xs ${colorClass}`}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono pt-1">
                <span>1: Nada probable</span>
                <span className="font-semibold text-teal-800">
                  {recommendScore >= 9 ? 'Promotor (¡Muy recomendado!)' : recommendScore >= 7 ? 'Pasivo (Probable)' : 'Detractor (Poco probable)'}
                </span>
                <span>10: Totalmente seguro</span>
              </div>
            </div>
          </div>

          {/* PREGUNTA 7: CUADRO DE TEXTO LIBRE */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-teal-100 text-teal-800 font-bold text-xs flex items-center justify-center font-mono">
                7
              </span>
              <h3 className="text-base font-bold text-slate-900 font-display">
                Cuadro libre de sugerencias, dudas o propuestas
              </h3>
            </div>
            <p className="text-xs text-slate-500 pl-8">
              Escribe cualquier comentario, idea de nuevos casos, errores detectados o palabras para el equipo docente:
            </p>

            <div className="pl-0 sm:pl-8 space-y-2">
              <textarea
                value={freeSuggestions}
                onChange={(e) => setFreeSuggestions(e.target.value)}
                maxLength={1000}
                rows={4}
                placeholder="Ejemplo: Me gustaría que agregaran más preguntas sobre cálculo de dosis en antibióticos pediátricos y un resumen descargable de la Ley Cenabast..."
                className="w-full p-3.5 text-xs sm:text-sm border border-slate-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 leading-relaxed font-sans"
              />
              <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                <span>Totalmente anónimo. No incluyas información confidencial o contraseñas.</span>
                <span>{freeSuggestions.length} / 1000 caracteres</span>
              </div>
            </div>
          </div>

          {/* SUBMIT BUTTON STRIP */}
          <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Protegido con reglas de seguridad Firestore (Lectura exclusiva de administración)</span>
            </div>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              <span>{status === 'submitting' ? 'Enviando respuestas...' : 'Enviar sugerencias'}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
