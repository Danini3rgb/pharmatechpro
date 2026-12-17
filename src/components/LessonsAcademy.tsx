import React, { useState } from 'react';
import { LessonModule, LessonSlide } from '../types/pharmacy';
import { LESSON_MODULES } from '../data/lessonsData';
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Lightbulb,
  AlertOctagon,
  HelpCircle,
  Award,
  Globe,
  Scale,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  ThermometerSnowflake,
  FileText,
  Clock,
  Sparkles,
} from 'lucide-react';
import coldChainImage from '../assets/images/cold_chain_pharmacy_1791764830974.jpg';
import { saveStudyCheckpoint } from '../services/studyResumeHelper';

interface LessonsAcademyProps {
  onLessonCompleted: (moduleId: string) => void;
  completedLessons: string[];
}

export const LessonsAcademy: React.FC<LessonsAcademyProps> = ({
  onLessonCompleted,
  completedLessons,
}) => {
  const [selectedModule, setSelectedModule] = useState<LessonModule>(LESSON_MODULES[0]);
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [exerciseAnswer, setExerciseAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [isQuickGuideOpen, setIsQuickGuideOpen] = useState<boolean>(false);
  const [activeGuideTab, setActiveGuideTab] = useState<'correctos' | 'recetas' | 'almacenamiento' | 'farmacovigilancia'>('correctos');

  const currentSlide: LessonSlide = selectedModule.slides[currentSlideIndex];
  const isFirstSlide = currentSlideIndex === 0;
  const isLastSlide = currentSlideIndex === selectedModule.slides.length - 1;

  const handleSelectModule = (mod: LessonModule) => {
    setSelectedModule(mod);
    setCurrentSlideIndex(0);
    setExerciseAnswer(null);
    setShowExplanation(false);
    saveStudyCheckpoint({
      tab: 'lecciones',
      sectionLabel: 'Academia · Lecciones BPD',
      itemId: mod.id,
      itemTitle: mod.title,
      slideIndex: 0,
      totalSlides: mod.slides.length,
    });
  };

  const handleNextSlide = () => {
    if (isLastSlide) {
      onLessonCompleted(selectedModule.id);
    } else {
      const nextIdx = currentSlideIndex + 1;
      setCurrentSlideIndex(nextIdx);
      setExerciseAnswer(null);
      setShowExplanation(false);
      saveStudyCheckpoint({
        tab: 'lecciones',
        sectionLabel: 'Academia · Lecciones BPD',
        itemId: selectedModule.id,
        itemTitle: selectedModule.title,
        slideIndex: nextIdx,
        totalSlides: selectedModule.slides.length,
      });
    }
  };

  const handlePrevSlide = () => {
    if (!isFirstSlide) {
      const prevIdx = currentSlideIndex - 1;
      setCurrentSlideIndex(prevIdx);
      setExerciseAnswer(null);
      setShowExplanation(false);
      saveStudyCheckpoint({
        tab: 'lecciones',
        sectionLabel: 'Academia · Lecciones BPD',
        itemId: selectedModule.id,
        itemTitle: selectedModule.title,
        slideIndex: prevIdx,
        totalSlides: selectedModule.slides.length,
      });
    }
  };

  const handleAnswerExercise = (index: number) => {
    setExerciseAnswer(index);
    setShowExplanation(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-teal-100 text-teal-800 border border-teal-200">
              <Globe className="w-3 h-3 text-teal-600" />
              Directrices OMS / FIP de Buenas Prácticas de Farmacia
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-100 text-blue-800 border border-blue-200">
              <Scale className="w-3 h-3 text-blue-600" />
              Marco Legal Sanitario Chile · D.S. 466 & ISP
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
            Academia de Buenas Prácticas de Dispensación (BPD) & Legislación Sanitaria
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Módulos teóricos interactivos, farmacología aplicada, dosimetría y normativa chilena armonizada con estándares OMS.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setIsQuickGuideOpen(!isQuickGuideOpen)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg transition-colors cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-teal-600" />
            <span>Guía Rápida BPD (OMS & Chile)</span>
            {isQuickGuideOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

          <div className="flex items-center gap-2 text-xs text-slate-500 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs">
            <Award className="w-4 h-4 text-teal-600" />
            <span>{completedLessons.length} de {LESSON_MODULES.length} módulos completados</span>
          </div>
        </div>
      </div>

      {/* Collapsible BPD Quick Reference Guide Drawer */}
      {isQuickGuideOpen && (
        <div className="mb-8 bg-white border border-teal-200 rounded-2xl shadow-xs overflow-hidden">
          <div className="bg-navy-hero p-4 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-teal-300" />
              <div>
                <h3 className="text-sm font-bold tracking-tight">
                  Matriz Rápida de Cumplimiento Sanitario: OMS & Requisitos Legales en Chile
                </h3>
                <p className="text-xs text-teal-200">
                  Resumen operativo de consulta rápida para el Técnico en Farmacia en el mostrador.
                </p>
              </div>
            </div>
            {/* Guide Tabs */}
            <div className="flex flex-wrap gap-1">
              <button
                onClick={() => setActiveGuideTab('correctos')}
                className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                  activeGuideTab === 'correctos'
                    ? 'bg-teal-500 text-white font-bold'
                    : 'bg-teal-950/60 text-teal-200 hover:bg-teal-800'
                }`}
              >
                5 Correctos OMS
              </button>
              <button
                onClick={() => setActiveGuideTab('recetas')}
                className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                  activeGuideTab === 'recetas'
                    ? 'bg-teal-500 text-white font-bold'
                    : 'bg-teal-950/60 text-teal-200 hover:bg-teal-800'
                }`}
              >
                Recetas en Chile
              </button>
              <button
                onClick={() => setActiveGuideTab('almacenamiento')}
                className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                  activeGuideTab === 'almacenamiento'
                    ? 'bg-teal-500 text-white font-bold'
                    : 'bg-teal-950/60 text-teal-200 hover:bg-teal-800'
                }`}
              >
                Almacenamiento OMS/ISP
              </button>
              <button
                onClick={() => setActiveGuideTab('farmacovigilancia')}
                className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                  activeGuideTab === 'farmacovigilancia'
                    ? 'bg-teal-500 text-white font-bold'
                    : 'bg-teal-950/60 text-teal-200 hover:bg-teal-800'
                }`}
              >
                RED-RAM & Retiros
              </button>
            </div>
          </div>

          <div className="p-4 sm:p-5 text-xs text-slate-700 leading-relaxed bg-slate-50/50">
            {activeGuideTab === 'correctos' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                  <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-1.5 text-xs">
                    <Globe className="w-3.5 h-3.5 text-teal-600" />
                    Los 5 Correctos de la OMS (GPP/GDP)
                  </h4>
                  <ul className="space-y-1.5 text-slate-600">
                    <li><strong className="text-slate-900">1. Paciente Correcto:</strong> Cotejo con dos identificadores inequívocos (Nombre y RUN).</li>
                    <li><strong className="text-slate-900">2. Medicamento Correcto:</strong> Principio activo (DCI), concentración y forma farmacéutica.</li>
                    <li><strong className="text-slate-900">3. Dosis Correcta:</strong> Dosis posológica acorde a edad, peso corporal y función renal.</li>
                    <li><strong className="text-slate-900">4. Vía de Administración Correcta:</strong> Oral, sublingual, ótica, oftálmica, tópica o parenteral.</li>
                    <li><strong className="text-slate-900">5. Frecuencia y Horario Correcto:</strong> Intervalo horario (c/8h, c/12h, con alimentos).</li>
                  </ul>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                  <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-1.5 text-xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Los 2 Correctos Adicionales de Farmacia Asistencial
                  </h4>
                  <ul className="space-y-1.5 text-slate-600">
                    <li><strong className="text-slate-900">6. Fecha de Caducidad Vigente (FEFO):</strong> El vencimiento debe cubrir la totalidad del tratamiento.</li>
                    <li><strong className="text-slate-900">7. Información y Consejería Entregada:</strong> Instrucción activa al paciente (técnica Teach-Back) sobre conservación y qué hacer si olvida una dosis.</li>
                  </ul>
                  <div className="mt-3 p-2 rounded bg-amber-50 border border-amber-200 text-amber-900 text-[11px]">
                    <strong>Alerta de Seguridad:</strong> Los errores de transcripción o confusión de nombres LASA deben prevenirse mediante rotulación con Tall Man Lettering (técnica desarrollada por el ISMP y respaldada por la OMS) y separación física en estantería.
                  </div>
                </div>
              </div>
            )}

            {activeGuideTab === 'recetas' && (
              <div className="bg-white p-4 rounded-xl border border-slate-200 overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-800 font-bold">
                      <th className="p-2">Condición de Venta</th>
                      <th className="p-2">Normativa Chilena Oficial</th>
                      <th className="p-2">Ejemplos Clínicos</th>
                      <th className="p-2">Requisito Obligatorio en Farmacia</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-600">
                    <tr>
                      <td className="p-2 font-semibold text-slate-900">Venta Directa (VD)</td>
                      <td className="p-2">D.S. Nº 466/1982 Art. 34</td>
                      <td className="p-2">Paracetamol 500mg, antiácidos</td>
                      <td className="p-2">Expendio libre sin prescripción en farmacias y almacenes autorizados.</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-semibold text-slate-900">Receta Simple (R)</td>
                      <td className="p-2">D.S. Nº 466/1982 Art. 36</td>
                      <td className="p-2">Losartán, Metformina, AINEs</td>
                      <td className="p-2">Presentación de receta firmada por prescriptor habilitado. Se devuelve timbrada.</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-semibold text-slate-900">Receta Retenida (RR)</td>
                      <td className="p-2">D.S. Nº 466 (Art. 21 y 32-38) & Condición ISP</td>
                      <td className="p-2">Antibióticos sistémicos, corticoides orales</td>
                      <td className="p-2">Retención física y archivo cronológico durante al menos 1 año (sin control de saldo; no rige automáticamente la caducidad de 30 días de D.S. 404/405).</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-semibold text-slate-900">Receta Retenida c/ Control (RR-CS)</td>
                      <td className="p-2">D.S. Nº 405/1983 (Lista IV)</td>
                      <td className="p-2">Clonazepam, Diazepam, Zolpidem</td>
                      <td className="p-2">Registro de RUN, firma de quien retira, descargo en libro oficial y custodia bajo llave. Vigencia 30 días.</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-semibold text-slate-900">Receta Cheque (RCh)</td>
                      <td className="p-2">D.S. Nº 404/1983 (Lista I) / D.S. Nº 405/1983 (Lista II)</td>
                      <td className="p-2">Morfina, Fentanilo, Metilfenidato</td>
                      <td className="p-2">Formulario oficial intransferible del MINSAL. Custodia bajo llave en caja fuerte. Vigencia 30 días.</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-semibold text-slate-900">Receta Electrónica</td>
                      <td className="p-2">D.S. Nº 29/2021 & Ley Nº 19.799</td>
                      <td className="p-2">Cualquier condición de venta</td>
                      <td className="p-2">Firma Electrónica Avanzada (FEA), prestador habilitado y quema digital en sistema de dispensación.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {activeGuideTab === 'almacenamiento' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                  <h4 className="font-bold text-slate-900 mb-1 flex items-center gap-1.5 text-xs">
                    <ThermometerSnowflake className="w-4 h-4 text-cyan-600" />
                    Cadena de Frío (+2°C a +8°C)
                  </h4>
                  <p className="text-slate-600 text-[11px] mb-2">
                    Norma Técnica Nº 147 ISP & TRS 1025 OMS:
                  </p>
                  <ul className="space-y-1 text-slate-600 text-[11px]">
                    <li>• Rango estricto: +2.0°C a +8.0°C.</li>
                    <li>• <strong>PROHIBIDO congelar (&lt;0°C):</strong> destruye proteínas de insulinas y adyuvantes de vacunas.</li>
                    <li>• Registro bidiario (mañana y tarde) con termohigrómetros y data loggers continuos.</li>
                    <li>• No ubicar en la puerta del refrigerador ni pegados al evaporador.</li>
                  </ul>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                  <h4 className="font-bold text-slate-900 mb-1 flex items-center gap-1.5 text-xs">
                    <Clock className="w-4 h-4 text-teal-600" />
                    Ambiente y Condiciones de Fabricante
                  </h4>
                  <p className="text-slate-600 text-[11px] mb-2">
                    Zona Climática II (Clima Templado) / D.S. Nº 466/1982:
                  </p>
                  <ul className="space-y-1 text-slate-600 text-[11px]">
                    <li>• Temperatura ambiente controlada: 15°C a 25°C (máximo 30°C excursiones cortas).</li>
                    <li>• <strong>Indicaciones del Fabricante:</strong> Prevalecen las especificaciones particulares aprobadas en el registro sanitario ISP (ej. en insulinas en uso, el plazo tras apertura y temperatura límite dependen del producto y presentación —vial o pluma— según su folleto ISP vigente [Por verificar], frente a reservas sin abrir a 2-8°C sin congelar).</li>
                    <li>• Humedad relativa recomendada: &lt; 60-65% RH.</li>
                    <li>• Ventilación forzada y protección de luz solar directa.</li>
                  </ul>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                  <h4 className="font-bold text-slate-900 mb-1 flex items-center gap-1.5 text-xs">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    Gestión FEFO y Cuarentena
                  </h4>
                  <p className="text-slate-600 text-[11px] mb-2">
                    Sistema de Calidad Farmacéutica:
                  </p>
                  <ul className="space-y-1 text-slate-600 text-[11px]">
                    <li>• <strong>FEFO:</strong> Primero en vencer, primero en salir.</li>
                    <li>• <strong>Semáforo:</strong> Rojo (&lt;3 meses), Amarillo (3-6 meses), Verde (&gt;6 meses).</li>
                    <li>• <strong>Cuarentena preventiva:</strong> Lotes en evaluación o caducados rotulados con "NO APTO DISPENSACIÓN".</li>
                    <li>• Disposición vía empresa REAS (D.S. Nº 6/2009).</li>
                  </ul>
                </div>
              </div>
            )}

            {activeGuideTab === 'farmacovigilancia' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                  <h4 className="font-bold text-slate-900 mb-1.5 flex items-center gap-1.5 text-xs">
                    <AlertOctagon className="w-4 h-4 text-rose-600" />
                    Plazos Oficiales RED-RAM ISP (D.S. Nº 3/2010)
                  </h4>
                  <ul className="space-y-1.5 text-slate-600 text-xs">
                    <li><strong className="text-slate-900">RAM Seria / Grave (Asistenciales):</strong> Notificación prioritaria dentro de 72 horas hábiles (máximo 7 días corridos).</li>
                    <li><strong className="text-slate-900">RAM No Seria:</strong> Notificación periódica en plazo máximo de 30 días corridos.</li>
                    <li><strong className="text-slate-900">Titulares de Registro Sanitario:</strong> Máximo 7 días para desenlaces con riesgo vital o muerte; 15 días para otras serias.</li>
                    <li><strong className="text-slate-900">Criterio:</strong> No se requiere certeza diagnóstica absoluta para reportar una sospecha de RAM.</li>
                  </ul>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                  <h4 className="font-bold text-slate-900 mb-1.5 flex items-center gap-1.5 text-xs">
                    <Scale className="w-4 h-4 text-blue-600" />
                    Retiros de Mercado (ANAMED-ISP) & Cultura Justa OMS
                  </h4>
                  <ul className="space-y-1.5 text-slate-600 text-xs">
                    <li><strong className="text-slate-900">Protocolo de Retiro (Recall):</strong> Bloqueo inmediato en ERP de farmacia, retiro físico de baldas y carros, y aislamiento en cuarentena.</li>
                    <li><strong className="text-slate-900">Cultura Justa (OMS):</strong> Enfoque no punitivo en el reporte de cuasiaccidentes (near miss) para subsanar debilidades del sistema.</li>
                    <li><strong className="text-slate-900">Prohibición de "Canela" (Ley 20.724):</strong> El Art. 100 del Código Sanitario prohíbe comisiones comerciales que desvíen la dispensación ética.</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main Grid: Sidebar Syllabus (4 cols) & Interactive Slide Stage (8 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (4 cols): Module Syllabus Navigation */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
              Plan de Estudios Profesional
            </h3>
            <span className="text-[11px] text-teal-700 font-medium">6 Módulos Acreditados</span>
          </div>

          <div className="space-y-2.5">
            {LESSON_MODULES.map((mod) => {
              const isSelected = selectedModule.id === mod.id;
              const isFinished = completedLessons.includes(mod.id);

              return (
                <button
                  key={mod.id}
                  onClick={() => handleSelectModule(mod)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-teal-50/80 border-teal-500 shadow-xs ring-1 ring-teal-500'
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-medium text-teal-700">{mod.category}</span>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span>{mod.duration}</span>
                      {isFinished && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      )}
                    </div>
                  </div>

                  <h4 className="text-sm font-semibold text-slate-900 leading-snug line-clamp-2">
                    {mod.title}
                  </h4>

                  <p className="text-xs text-slate-500 mt-1 line-clamp-1">
                    {mod.description}
                  </p>

                  <div className="mt-2 pt-2 border-t border-slate-100 flex items-center gap-2 text-[10px] text-slate-500">
                    <span className="truncate">Ref: {mod.chileanLawRef?.split(';')[0]?.slice(0, 30)}...</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Reference Image Card for Storage & Cold Chain */}
          <div className="mt-6 bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="h-40 overflow-hidden relative">
              <img
                src={coldChainImage}
                alt="Refrigerador farmacéutico biomédico para control de cadena de frío"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent flex items-end p-3">
                <span className="text-xs font-medium text-white flex items-center gap-1.5">
                  <ThermometerSnowflake className="w-3.5 h-3.5 text-teal-300" />
                  Almacenamiento Biomédico (2°C - 8°C)
                </span>
              </div>
            </div>
            <div className="p-3 text-xs text-slate-600 leading-relaxed">
              La correcta conservación de termolábiles según la Norma Técnica Nº 147 del ISP y directrices OMS garantiza que moléculas biológicas y vacunas conserven su potencia.
            </div>
          </div>
        </div>

        {/* Right Column (8 cols): Interactive Slide Stage */}
        <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
          {/* Slide Navigation Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-100">
            <div>
              <span className="text-xs font-bold text-teal-700 tracking-wide uppercase">
                {selectedModule.title}
              </span>
              <div className="text-xs text-slate-500 mt-0.5">
                Diapositiva {currentSlideIndex + 1} de {selectedModule.slides.length}
              </div>
            </div>

            {/* Slide Dots */}
            <div className="flex items-center gap-1.5">
              {selectedModule.slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setCurrentSlideIndex(idx);
                    setExerciseAnswer(null);
                    setShowExplanation(false);
                  }}
                  className={`w-2.5 h-2.5 rounded-full transition-colors cursor-pointer ${
                    currentSlideIndex === idx
                      ? 'bg-teal-600 ring-2 ring-teal-200'
                      : 'bg-slate-200 hover:bg-slate-300'
                  }`}
                  aria-label={`Ir a diapositiva ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Normative Reference Badges Strip */}
          <div className="mb-5 flex flex-wrap gap-2 text-[11px]">
            {selectedModule.chileanLawRef && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200 font-medium">
                <Scale className="w-3 h-3 text-indigo-600 shrink-0" />
                <span><strong>Chile:</strong> {selectedModule.chileanLawRef}</span>
              </span>
            )}
            {selectedModule.whoNormRef && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-blue-50 text-blue-800 border border-blue-200 font-medium">
                <Globe className="w-3 h-3 text-blue-600 shrink-0" />
                <span><strong>OMS:</strong> {selectedModule.whoNormRef}</span>
              </span>
            )}
          </div>

          {/* Slide Title */}
          <div className="mb-5">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
              {currentSlide.title}
            </h3>
            {currentSlide.subtitle && (
              <p className="text-sm text-slate-600 mt-1 font-medium">
                {currentSlide.subtitle}
              </p>
            )}
          </div>

          {/* Slide Content Paragraphs */}
          <div className="space-y-3.5 mb-6 text-sm text-slate-700 leading-relaxed">
            {currentSlide.content.map((paragraph, pIdx) => (
              <p key={pIdx}>{paragraph}</p>
            ))}
          </div>

          {/* Dedicated WHO / OMS Standard Notice Box */}
          {currentSlide.whoStandardNotice && (
            <div className="mb-5 p-4 rounded-xl bg-blue-50/80 border border-blue-200">
              <div className="flex items-center gap-2 text-blue-900 font-bold text-xs uppercase tracking-wider mb-1.5">
                <Globe className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Directriz OMS / Estándar Internacional FIP-OMS</span>
              </div>
              <p className="text-xs text-blue-950 leading-relaxed">
                {currentSlide.whoStandardNotice}
              </p>
            </div>
          )}

          {/* Clinical Pearl Box */}
          {currentSlide.clinicalPearl && (
            <div className="mb-5 p-4 rounded-xl bg-teal-50/70 border border-teal-200/80">
              <div className="flex items-center gap-2 text-teal-900 font-bold text-xs uppercase tracking-wider mb-1.5">
                <Lightbulb className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Perla de Mostrador para el Técnico</span>
              </div>
              <p className="text-xs text-teal-950 leading-relaxed">
                {currentSlide.clinicalPearl}
              </p>
            </div>
          )}

          {/* Warning Alert Box */}
          {currentSlide.warningAlert && (
            <div className="mb-6 p-4 rounded-xl bg-amber-50/70 border border-amber-200">
              <div className="flex items-center gap-2 text-amber-900 font-bold text-xs uppercase tracking-wider mb-1.5">
                <AlertOctagon className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Alerta de Seguridad Sanitaria</span>
              </div>
              <p className="text-xs text-amber-950 leading-relaxed">
                {currentSlide.warningAlert}
              </p>
            </div>
          )}

          {/* Interactive Check Exercise */}
          {currentSlide.interactiveExercise && (
            <div className="mb-6 p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2 text-slate-800 font-bold text-xs uppercase tracking-wider mb-2">
                <HelpCircle className="w-4 h-4 text-teal-600" />
                <span>Micro-Evaluación de Comprensión</span>
              </div>

              <p className="text-sm font-semibold text-slate-900 mb-3">
                {currentSlide.interactiveExercise.question}
              </p>

              <div className="space-y-2 mb-3">
                {currentSlide.interactiveExercise.options.map((opt, oIdx) => {
                  const isChosen = exerciseAnswer === oIdx;
                  let optStyle = 'bg-white border-slate-200 hover:border-slate-300';

                  if (showExplanation) {
                    if (opt.correct) {
                      optStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900 ring-1 ring-emerald-500';
                    } else if (isChosen && !opt.correct) {
                      optStyle = 'bg-rose-50 border-rose-400 text-rose-900';
                    } else {
                      optStyle = 'bg-white border-slate-200 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={oIdx}
                      onClick={() => handleAnswerExercise(oIdx)}
                      disabled={showExplanation}
                      className={`w-full text-left p-3 rounded-lg border text-xs transition-colors cursor-pointer disabled:cursor-default ${optStyle}`}
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="font-mono font-bold text-slate-500 mt-0.5">{String.fromCharCode(65 + oIdx)}.</span>
                        <div className="flex-1">
                          <span className="leading-snug">{opt.text}</span>
                          {showExplanation && isChosen && (
                            <p className="mt-2 pt-2 border-t border-slate-200 text-slate-700">
                              {opt.explanation}
                            </p>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-5 border-t border-slate-100">
            <button
              onClick={handlePrevSlide}
              disabled={isFirstSlide}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer disabled:opacity-40"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Anterior</span>
            </button>

            <button
              onClick={handleNextSlide}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg transition-colors cursor-pointer shadow-xs"
            >
              <span>{isLastSlide ? 'Completar Módulo' : 'Siguiente Diapositiva'}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
