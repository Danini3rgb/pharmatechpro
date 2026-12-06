import React, { useState, useEffect, useMemo } from 'react';
import {
  RotateCcw,
  CheckCircle2,
  XCircle,
  Sparkles,
  Award,
  Layers,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  Scale,
  ShieldCheck,
  AlertCircle,
  HelpCircle,
  Check,
} from 'lucide-react';

export interface DS466Flashcard {
  id: string;
  category: 'D.S. 466 Farmacias' | 'Ley de Fármacos' | 'Recetas y Despacho' | 'Cadena de Frío & BPD' | 'Responsabilidad Sanitaria';
  legalRef: string;
  front: string;
  back: string;
  clinicalNote: string;
  importance: 'Crítico' | 'Alto' | 'Esencial';
}

export const DS466_FLASHCARDS_DATA: DS466Flashcard[] = [
  {
    id: 'ds-1',
    category: 'Recetas y Despacho',
    legalRef: 'D.S. 404 Art. 26 & D.S. 405 Art. 23',
    front: '¿Cuál es el plazo máximo de validez legal para el despacho de una Receta Retenida o Receta Cheque regulada por los D.S. 404 y D.S. 405?',
    back: '30 días contados desde la fecha en que la receta sea extendida (estupefacientes bajo D.S. 404 y psicotrópicos bajo D.S. 405).',
    clinicalNote: 'Este plazo perentorio de 30 días rige para las recetas comprendidas en los D.S. 404 y 405. En recetas simples o de antibióticos antiguas, se debe recomendar evaluación clínica y consultar al Químico Farmacéutico.',
    importance: 'Crítico',
  },
  {
    id: 'ds-2',
    category: 'Ley de Fármacos',
    legalRef: 'Ley N° 20.724 Art. 100',
    front: '¿Qué dispone la Ley de Fármacos respecto a la comisión o incentivo por venta de marcas específicas ("la canela")?',
    back: 'Prohíbe terminantemente cualquier incentivo económico, premio, comisión o remuneración condicionada a privilegiar una marca o producto sobre otro.',
    clinicalNote: 'La recomendación de mostrador debe basarse exclusivamente en criterios sanitarios objetivos y en el menor costo para el paciente, nunca en metas comerciales.',
    importance: 'Crítico',
  },
  {
    id: 'ds-3',
    category: 'Ley de Fármacos',
    legalRef: 'Ley N° 20.724 & D.S. 3',
    front: '¿Qué es la Bioequivalencia, qué distintivo gráfico exige en el envase y cuál es el deber del dispensador?',
    back: 'Es la certificación ISP de misma eficacia y seguridad que el innovador. Exige franja amarilla en el tercio inferior del envase. El personal debe ofrecer siempre la opción bioequivalente.',
    clinicalNote: 'Si la receta indica marca comercial con bioequivalente disponible, el técnico debe informar al usuario sobre la existencia del producto bioequivalente de menor precio.',
    importance: 'Esencial',
  },
  {
    id: 'ds-4',
    category: 'D.S. 466 Farmacias',
    legalRef: 'D.S. 466 Art. 8 al 12',
    front: '¿Puede una farmacia comunitaria abrir y atender al público en ausencia del Químico Farmacéutico (Director Técnico)?',
    back: 'NO. Las farmacias solo pueden funcionar bajo la dirección técnica presencial y permanente de un Químico Farmacéutico habilitado durante todo el horario de atención.',
    clinicalNote: 'Si el Director Técnico debe ausentarse y no cuenta con un Q.F. sustituto acreditado ante la SEREMI de Salud, el establecimiento debe suspender de inmediato la atención al público.',
    importance: 'Crítico',
  },
  {
    id: 'ds-5',
    category: 'D.S. 466 Farmacias',
    legalRef: 'D.S. 466 Art. 36',
    front: '¿Qué es el "Petitorio Mínimo Farmacéutico" y qué sanción arriesga la farmacia si carece de un medicamento del listado?',
    back: 'Es el inventario obligatorio fijado por el MINSAL de fármacos esenciales que toda farmacia DEBE tener en stock continuo. La falta injustificada amerita sumario sanitario y multas SEREMI.',
    clinicalNote: 'La farmacia no puede excusarse en falta de abastecimiento salvo que cuente con constancia formal de quiebre de stock emitido por los laboratorios o droguerías proveedoras.',
    importance: 'Alto',
  },
  {
    id: 'ds-6',
    category: 'Recetas y Despacho',
    legalRef: 'D.S. 404 & D.S. 466',
    front: '¿Qué medicamentos exigen obligatoriamente Receta Cheque y qué procedimiento de verificación debe realizar el TENS?',
    back: 'Estupefacientes (Lista I del D.S. 404: Morfina, Fentanilo, Metadona, etc.). Exige talonario oficial SEREMI, verificar RUT del comprador y registro en el Libro Oficial de Estupefacientes.',
    clinicalNote: 'El original queda retenido en custodia bajo llave del Director Técnico. Los datos del adquiriente (nombre, cédula y domicilio) deben coincidir rigurosamente con su documento de identidad vigente.',
    importance: 'Crítico',
  },
  {
    id: 'ds-7',
    category: 'Recetas y Despacho',
    legalRef: 'D.S. N° 466 Art. 21 y Registro ISP',
    front: '¿Bajo qué condición de venta y archivo reglamentario se expenden los antibióticos sistémicos en Chile?',
    back: 'Bajo Receta Médica Retenida sin control de saldo. Debe archivarse correlativamente y custodiarse en la farmacia durante al menos 1 año completo.',
    clinicalNote: 'Normativa sanitaria clave dictada para frenar la resistencia bacteriana. Queda estrictamente prohibida la venta libre de amoxicilina, azitromicina, ciprofloxacino, etc.',
    importance: 'Alto',
  },
  {
    id: 'ds-8',
    category: 'Cadena de Frío & BPD',
    legalRef: 'Norma Técnica N° 147 ISP',
    front: '¿Cuáles son los límites de temperatura exigidos para medicamentos estándar y para productos de cadena de frío?',
    back: 'Ambiente: 15°C a 25°C (máx. 30°C según rótulo). Cadena de Frío: +2.0°C a +8.0°C ininterrumpidos en refrigerador exclusivo, con registro bidiario (mañana y tarde).',
    clinicalNote: 'Jamás congelar insulinas, vacunas o biológicos. La congelación rompe la estructura terciaria de las proteínas y anula su efecto biológico irreversiblemente.',
    importance: 'Crítico',
  },
  {
    id: 'ds-9',
    category: 'Cadena de Frío & BPD',
    legalRef: 'D.S. 466 & D.S. 3',
    front: '¿Qué establece la regla sanitaria FEFO / FIFO en la estantería y droguería farmacéutica?',
    back: 'FEFO (First Expire, First Out): lo primero en vencer es lo primero en salir. Es la regla sanitaria obligatoria para ordenar y dispensar medicamentos.',
    clinicalNote: 'Los medicamentos con vencimiento menor a 30 días deben retirarse del estante de venta al público y trasladarse a la zona señalizada de cuarentena/bajas.',
    importance: 'Esencial',
  },
  {
    id: 'ds-10',
    category: 'Ley de Fármacos',
    legalRef: 'Ley N° 20.724 Art. 100',
    front: '¿En qué consiste el "Fraccionamiento de Medicamentos" en farmacias y qué garantías mínimas exige la ley?',
    back: 'Es la entrega de la cantidad exacta prescrita por el médico, realizada en un área limpia y acondicionada bajo supervisión del Q.F., conservando número de lote y fecha de caducidad.',
    clinicalNote: 'El fraccionamiento protege la economía del paciente, evita la acumulación de fármacos peligrosos en el botiquín del hogar y disminuye los riesgos de automedicación tóxica.',
    importance: 'Alto',
  },
  {
    id: 'ds-11',
    category: 'D.S. 466 Farmacias',
    legalRef: 'D.S. 466 Art. 27 y 28',
    front: '¿Cómo se determinan los Turnos de Farmacia de 24 horas y qué obligaciones acarrean para el personal?',
    back: 'Son fijados por resolución de la SEREMI de Salud. La farmacia de turno debe atender ininterrumpidamente con Director Técnico y exhibir aviso luminoso exterior visible.',
    clinicalNote: 'El incumplimiento injustificado de un turno obligatorio es causal de clausura inmediata del local y cuantiosas sanciones pecuniarias según el Código Sanitario.',
    importance: 'Alto',
  },
  {
    id: 'ds-12',
    category: 'Responsabilidad Sanitaria',
    legalRef: 'D.S. 466 Art. 65',
    front: '¿Es legal hacer publicidad masiva (radio, TV, redes sociales) de medicamentos de venta bajo receta médica?',
    back: 'NO. Está estrictamente prohibida la publicidad masiva al público general de medicamentos con receta (R, RR, RCH). Solo se autoriza promoción técnica a profesionales.',
    clinicalNote: 'Únicamente los medicamentos de Venta Directa (VD) pueden emitir publicidad comercial, previa autorización y visación sanitaria del ISP.',
    importance: 'Esencial',
  },
  {
    id: 'ds-13',
    category: 'Responsabilidad Sanitaria',
    legalRef: 'Norma Técnica N° 140 ISP',
    front: '¿Cuál es el plazo reglamentario para reportar una sospecha de Reacción Adversa a Medicamentos (RAM) grave al ISP?',
    back: 'Dentro de un plazo máximo de 72 horas para eventos graves, inesperados o fatales, a través del sistema oficial RED-RAM del Instituto de Salud Pública de Chile.',
    clinicalNote: 'No se requiere esperar la confirmación de causalidad absoluta: ante la sospecha clínica fundada generada en mostrador o sala de atención, debe notificarse al Q.F. para su subida al ISP.',
    importance: 'Crítico',
  },
  {
    id: 'ds-14',
    category: 'D.S. 466 Farmacias',
    legalRef: 'D.S. 79 & D.S. 466 Art. 45',
    front: '¿Qué condiciones mínimas debe cumplir una farmacia para elaborar y dispensar preparados magistrales?',
    back: 'Autorización sanitaria específica de la SEREMI para Recetario Magistral, libro foliado timbrado, materias primas con certificado ISP y elaboración bajo supervisión del Q.F.',
    clinicalNote: 'Queda terminantemente prohibido elaborar preparados magistrales en serie o sin una receta médica previa individualizada para un paciente en particular.',
    importance: 'Alto',
  },
];

interface FlashcardsRepasoProps {
  onMasteryChange?: (masteredCount: number, totalCount: number) => void;
  compact?: boolean;
}

export const FlashcardsRepaso: React.FC<FlashcardsRepasoProps> = ({
  onMasteryChange,
  compact = false,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);

  // Track mastery state: set of mastered card IDs and review-needed card IDs
  const [masteredIds, setMasteredIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('pharmatech_ds466_mastered_cards');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  const [reviewIds, setReviewIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('pharmatech_ds466_review_cards');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  const [onlyReviewMode, setOnlyReviewMode] = useState<boolean>(false);
  const [shuffleTrigger, setShuffleTrigger] = useState<number>(0);
  const [sessionCompleted, setSessionCompleted] = useState<boolean>(false);

  // Sync to local storage
  useEffect(() => {
    try {
      localStorage.setItem('pharmatech_ds466_mastered_cards', JSON.stringify(Array.from(masteredIds)));
      localStorage.setItem('pharmatech_ds466_review_cards', JSON.stringify(Array.from(reviewIds)));
    } catch (e) {
      console.warn('Storage sync error:', e);
    }
  }, [masteredIds, reviewIds]);

  // Categories list
  const categories = useMemo(() => {
    const set = new Set<string>();
    DS466_FLASHCARDS_DATA.forEach((card) => set.add(card.category));
    return ['Todas', ...Array.from(set)];
  }, []);

  // Filtered and sorted cards list
  const cardsList = useMemo(() => {
    let list = DS466_FLASHCARDS_DATA.filter((card) => {
      if (onlyReviewMode) {
        return reviewIds.has(card.id);
      }
      if (selectedCategory === 'Todas') return true;
      return card.category === selectedCategory;
    });

    if (shuffleTrigger > 0) {
      list = [...list].sort(() => Math.random() - 0.5);
    }

    return list;
  }, [selectedCategory, onlyReviewMode, reviewIds, shuffleTrigger]);

  // Current Card
  const currentCard = cardsList[currentIndex] || cardsList[0];
  const totalCardsInView = cardsList.length;

  // Notify parent of mastery ratio
  useEffect(() => {
    if (onMasteryChange) {
      onMasteryChange(masteredIds.size, DS466_FLASHCARDS_DATA.length);
    }
  }, [masteredIds, onMasteryChange]);

  // Safe navigation
  const handleNext = () => {
    setIsFlipped(false);
    if (currentIndex < totalCardsInView - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setSessionCompleted(true);
    }
  };

  const handlePrev = () => {
    setIsFlipped(false);
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleFlip = () => {
    setIsFlipped((prev) => !prev);
  };

  // Mark as Mastered
  const handleMarkMastered = () => {
    if (!currentCard) return;
    setMasteredIds((prev) => {
      const updated = new Set(prev);
      updated.add(currentCard.id);
      return updated;
    });
    setReviewIds((prev) => {
      const updated = new Set(prev);
      updated.delete(currentCard.id);
      return updated;
    });
    handleNext();
  };

  // Mark as Needs Review
  const handleMarkReview = () => {
    if (!currentCard) return;
    setReviewIds((prev) => {
      const updated = new Set(prev);
      updated.add(currentCard.id);
      return updated;
    });
    setMasteredIds((prev) => {
      const updated = new Set(prev);
      updated.delete(currentCard.id);
      return updated;
    });
    handleNext();
  };

  // Restart session
  const handleRestartSession = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setSessionCompleted(false);
  };

  // Reset all mastery statistics
  const handleResetAllProgress = () => {
    if (window.confirm('¿Deseas reiniciar todo tu historial de aprendizaje y puntuación de estas flashcards?')) {
      setMasteredIds(new Set());
      setReviewIds(new Set());
      setOnlyReviewMode(false);
      setCurrentIndex(0);
      setIsFlipped(false);
      setSessionCompleted(false);
    }
  };

  const handleShuffle = () => {
    setIsFlipped(false);
    setCurrentIndex(0);
    setShuffleTrigger((prev) => prev + 1);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        return;
      }
      if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault();
        handleFlip();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === '1') {
        handleMarkReview();
      } else if (e.key === '2') {
        handleMarkMastered();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, isFlipped, totalCardsInView]);

  // Calculate overall stats
  const totalGlobalCards = DS466_FLASHCARDS_DATA.length;
  const masteredPercentage = Math.round((masteredIds.size / totalGlobalCards) * 100);
  const currentCardIsMastered = currentCard ? masteredIds.has(currentCard.id) : false;
  const currentCardNeedsReview = currentCard ? reviewIds.has(currentCard.id) : false;

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-teal-950 text-white rounded-2xl border border-slate-700/80 p-5 sm:p-7 shadow-xl space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-teal-500/20 text-teal-300 border border-teal-500/30">
              <Scale className="w-3 h-3" />
              Repaso Rápido D.S. 466 & Ley de Fármacos
            </span>
            <span className="text-[11px] font-mono text-slate-400">
              ISP · SEREMI · Código Sanitario
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold font-display text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-teal-400" />
            <span>Flashcards Mnemotécnicas Interactivas</span>
          </h3>
          <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
            Memorización activa con sistema de volteo 3D para afianzar artículos clave, plazos legales de recetas, fraccionamiento y buenas prácticas de dispensación.
          </p>
        </div>

        {/* Global KPI stats pill */}
        <div className="flex items-center gap-2 bg-slate-800/80 p-2.5 rounded-xl border border-slate-700/80 shrink-0">
          <div className="text-center px-2">
            <span className="block text-lg font-black font-mono text-emerald-400 leading-none">
              {masteredIds.size}
            </span>
            <span className="text-[10px] text-slate-400 font-semibold uppercase">Dominadas</span>
          </div>
          <div className="h-7 w-px bg-slate-700"></div>
          <div className="text-center px-2">
            <span className="block text-lg font-black font-mono text-amber-400 leading-none">
              {reviewIds.size}
            </span>
            <span className="text-[10px] text-slate-400 font-semibold uppercase">Por Repasar</span>
          </div>
          <div className="h-7 w-px bg-slate-700"></div>
          <div className="text-center px-2">
            <span className="block text-lg font-black font-mono text-teal-300 leading-none">
              {masteredPercentage}%
            </span>
            <span className="text-[10px] text-slate-400 font-semibold uppercase">Retención</span>
          </div>
        </div>
      </div>

      {/* Interactive Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs text-slate-300 font-mono">
          <span className="flex items-center gap-1.5 font-sans font-semibold">
            <Award className="w-4 h-4 text-teal-400" />
            <span>Progreso de Maestría Legal: {masteredIds.size} de {totalGlobalCards} fichas dominadas</span>
          </span>
          <span className="font-bold text-teal-300">{masteredPercentage}% completado</span>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden p-0.5 border border-slate-700">
          <div
            className="bg-gradient-to-r from-teal-500 via-emerald-400 to-teal-300 h-full rounded-full transition-all duration-500 ease-out"
            style={{ width: `${masteredPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Category filters & Control toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat && !onlyReviewMode;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setOnlyReviewMode(false);
                  setCurrentIndex(0);
                  setIsFlipped(false);
                  setSessionCompleted(false);
                }}
                className={`px-2.5 py-1 text-xs rounded-lg transition-all cursor-pointer font-medium ${
                  isSelected
                    ? 'bg-teal-500 text-slate-950 font-bold shadow-xs'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 border border-slate-700/60'
                }`}
              >
                {cat}
              </button>
            );
          })}

          {reviewIds.size > 0 && (
            <button
              type="button"
              onClick={() => {
                setOnlyReviewMode(!onlyReviewMode);
                setCurrentIndex(0);
                setIsFlipped(false);
                setSessionCompleted(false);
              }}
              className={`px-2.5 py-1 text-xs rounded-lg transition-all cursor-pointer font-bold flex items-center gap-1 border ${
                onlyReviewMode
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-xs'
                  : 'bg-amber-500/20 text-amber-200 border-amber-500/40 hover:bg-amber-500/30'
              }`}
            >
              <AlertCircle className="w-3.5 h-3.5" />
              <span>Solo por Repasar ({reviewIds.size})</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleShuffle}
            title="Barajar tarjetas aleatoriamente"
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors cursor-pointer flex items-center gap-1 text-xs font-semibold"
          >
            <Shuffle className="w-3.5 h-3.5 text-teal-400" />
            <span className="hidden sm:inline">Barajar</span>
          </button>

          <button
            type="button"
            onClick={handleResetAllProgress}
            title="Reiniciar contadores de aciertos"
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-900/40 text-slate-400 hover:text-rose-300 border border-slate-700 transition-colors cursor-pointer text-xs"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Flashcard Deck View / Completion State */}
      {sessionCompleted || totalCardsInView === 0 ? (
        <div className="bg-slate-800/90 rounded-2xl border-2 border-teal-500/40 p-8 text-center space-y-4 max-w-lg mx-auto shadow-2xl">
          <div className="w-16 h-16 rounded-full bg-teal-500/20 border border-teal-400/40 flex items-center justify-center mx-auto text-teal-300">
            <Sparkles className="w-8 h-8" />
          </div>
          <h4 className="text-xl font-bold font-display text-white">
            {totalCardsInView === 0 ? 'Sin tarjetas en este filtro' : '¡Excelente! Has revisado toda la baraja'}
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            {totalCardsInView === 0
              ? 'No tienes tarjetas pendientes de repaso en esta selección. ¡Buen trabajo de estudio!'
              : `Has completado el mazo con ${masteredIds.size} términos dominados de ${totalGlobalCards}. La repetición espaciada ayuda a reforzar tu estudio y práctica en farmacia.`}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleRestartSession}
              className="px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs transition-all shadow-md cursor-pointer flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Volver a Estudiar la Baraja</span>
            </button>
            {reviewIds.size > 0 && !onlyReviewMode && (
              <button
                type="button"
                onClick={() => {
                  setOnlyReviewMode(true);
                  handleRestartSession();
                }}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-all shadow-md cursor-pointer flex items-center gap-1.5"
              >
                <AlertCircle className="w-4 h-4" />
                <span>Repasar las {reviewIds.size} Difíciles</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Card Meta Header */}
          <div className="flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <span className="font-mono text-teal-300 font-bold">
                Tarjeta {currentIndex + 1} de {totalCardsInView}
              </span>
              <span className="text-slate-600">·</span>
              <span className="text-[11px] font-semibold text-slate-300 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                {currentCard.legalRef}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              {currentCardIsMastered && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/30">
                  <Check className="w-3 h-3" /> Dominada
                </span>
              )}
              {currentCardNeedsReview && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold border border-amber-500/30">
                  <AlertCircle className="w-3 h-3" /> Por Repasar
                </span>
              )}
              <span className="text-[10px] text-slate-400 hidden sm:inline">
                (Clic en la tarjeta para girar)
              </span>
            </div>
          </div>

          {/* 3D Animated Flip Card Container */}
          <div
            className="w-full min-h-[320px] sm:min-h-[300px] cursor-pointer select-none"
            style={{ perspective: '1200px' }}
            onClick={handleFlip}
            role="button"
            tabIndex={0}
            aria-label="Girar tarjeta de estudio"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleFlip();
              }
            }}
          >
            <div
              className="relative w-full h-full rounded-2xl transition-transform duration-500 ease-out"
              style={{
                transformStyle: 'preserve-3d',
                transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
              }}
            >
              {/* CARD FRONT (Pregunta / Desafío Legal) */}
              <div
                className="w-full h-full min-h-[320px] sm:min-h-[300px] rounded-2xl p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-br from-slate-800 via-slate-850 to-slate-900 border-2 border-slate-700 hover:border-teal-500/60 shadow-2xl transition-colors"
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                }}
              >
                {/* Front Top Badge */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-700/60">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-teal-500/20 text-teal-300 border border-teal-500/40">
                      {currentCard.category}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      {currentCard.legalRef}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                    {currentCard.importance}
                  </span>
                </div>

                {/* Front Question Content */}
                <div className="py-4 my-auto text-center space-y-3">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-teal-400 block">
                    Pregunta / Situación Legal en Farmacia
                  </span>
                  <p className="text-base sm:text-lg font-bold text-white leading-relaxed max-w-xl mx-auto">
                    {currentCard.front}
                  </p>
                </div>

                {/* Front Bottom Callout */}
                <div className="pt-3 border-t border-slate-700/60 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1.5 text-slate-400 text-[11px]">
                    <HelpCircle className="w-3.5 h-3.5 text-teal-400" />
                    <span>Piensa la respuesta antes de girar</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-bold text-[11px] transition-all shadow-xs">
                    <span>Girar Tarjeta</span>
                    <RotateCcw className="w-3 h-3" />
                  </span>
                </div>
              </div>

              {/* CARD BACK (Respuesta Referencial & Perla Sanitaria) */}
              <div
                className="absolute inset-0 w-full h-full min-h-[320px] sm:min-h-[300px] rounded-2xl p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-br from-slate-900 via-teal-950/40 to-slate-900 border-2 border-teal-500/80 shadow-2xl"
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
              >
                {/* Back Top Badge */}
                <div className="flex items-center justify-between pb-3 border-b border-teal-900/60">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      Respuesta Legal Sanitaria
                    </span>
                    <span className="text-[11px] font-mono text-teal-300 font-semibold">
                      {currentCard.legalRef}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">
                    Chile (ISP/MINSAL)
                  </span>
                </div>

                {/* Back Answer Content */}
                <div className="py-2 my-auto space-y-3">
                  <p className="text-sm sm:text-base font-bold text-white leading-relaxed">
                    {currentCard.back}
                  </p>

                  <div className="p-3 rounded-xl bg-teal-900/30 border border-teal-500/30 text-left">
                    <div className="flex items-center gap-1.5 text-teal-300 font-bold text-[11px] uppercase tracking-wider mb-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
                      <span>Criterio SEREMI / Perla de Examen:</span>
                    </div>
                    <p className="text-xs text-slate-200 leading-relaxed font-sans">
                      {currentCard.clinicalNote}
                    </p>
                  </div>
                </div>

                {/* Back Bottom info */}
                <div className="pt-2 border-t border-teal-900/60 flex items-center justify-between text-xs text-slate-400">
                  <span className="text-[10px] text-slate-400">
                    Evalúa tu respuesta abajo para registrar progreso
                  </span>
                  <span className="text-teal-400 text-[11px] font-semibold flex items-center gap-1">
                    <RotateCcw className="w-3 h-3" /> Voltear de nuevo
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Self-Evaluation & Progress Controls (Active Recall System) */}
          <div className="bg-slate-800/80 rounded-xl p-3 sm:p-4 border border-slate-700/80 flex flex-col sm:flex-row items-center justify-between gap-3">
            {/* Previous & Next navigation buttons */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-start">
              <button
                type="button"
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="px-3 py-2 rounded-lg border border-slate-700 bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-xs font-semibold flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>

              <button
                type="button"
                onClick={handleFlip}
                className="px-3 py-2 rounded-lg bg-slate-700 hover:bg-slate-650 text-white transition-colors text-xs font-semibold flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-teal-400" />
                <span>{isFlipped ? 'Ver Pregunta' : 'Girar'}</span>
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={currentIndex === totalCardsInView - 1}
                className="px-3 py-2 rounded-lg border border-slate-700 bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-xs font-semibold flex items-center gap-1 cursor-pointer"
              >
                <span>Siguiente</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Assessment Feedback Buttons (Active Recall) */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={handleMarkReview}
                className="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-amber-200 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                title="Presiona '1' en el teclado"
              >
                <XCircle className="w-4 h-4 text-amber-400" />
                <span>Necesito Repasar</span>
                <kbd className="hidden md:inline px-1.5 py-0.2 rounded bg-amber-900/60 text-[9px] font-mono border border-amber-600/40">1</kbd>
              </button>

              <button
                type="button"
                onClick={handleMarkMastered}
                className="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                title="Presiona '2' en el teclado"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-200" />
                <span>¡Lo Sé Bien!</span>
                <kbd className="hidden md:inline px-1.5 py-0.2 rounded bg-emerald-800 text-[9px] font-mono border border-emerald-400/40">2</kbd>
              </button>
            </div>
          </div>

          {/* Quick Keyboard shortcuts hint bar */}
          <div className="flex items-center justify-center gap-4 text-[11px] text-slate-400 font-mono pt-1">
            <span className="hidden sm:inline">
              <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">Espacio</kbd> Girar
            </span>
            <span className="hidden sm:inline">
              <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">←</kbd> / <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">→</kbd> Navegar
            </span>
            <span className="hidden md:inline">
              <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">1</kbd> Repasar
            </span>
            <span className="hidden md:inline">
              <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">2</kbd> Dominada
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
