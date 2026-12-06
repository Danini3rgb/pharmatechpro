import React, { useState, useMemo } from 'react';
import {
  TECHNICAL_GLOSSARY,
  GlossaryTerm,
} from '../data/technicalGlossaryData';
import {
  Search,
  BookOpen,
  Filter,
  Copy,
  Check,
  ShieldCheck,
  Stethoscope,
  Tag,
  FileText,
  AlertCircle,
  Printer,
  ChevronRight,
  ExternalLink,
  Sparkles,
  Info,
} from 'lucide-react';

import { AIConceptExplainerModal } from './AIConceptExplainerModal';

export const StudentTechnicalGlossary: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [selectedLetter, setSelectedLetter] = useState<string>('Todas');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedTermId, setExpandedTermId] = useState<string | null>(null);
  const [selectedAiTerm, setSelectedAiTerm] = useState<GlossaryTerm | null>(null);

  const categories = [
    'Todas',
    'Farmacología',
    'Farmacotecnia',
    'Legislación Chilena',
    'Almacenamiento y BPD',
    'Seguridad del Paciente',
  ];

  // Extract available initial letters
  const availableLetters = useMemo(() => {
    const letters = new Set<string>();
    TECHNICAL_GLOSSARY.forEach((t) => {
      const firstChar = t.term.charAt(0).toUpperCase();
      if (/[A-Z]/.test(firstChar)) {
        letters.add(firstChar);
      }
    });
    return Array.from(letters).sort();
  }, []);

  // Filtered terms
  const filteredTerms = useMemo(() => {
    return TECHNICAL_GLOSSARY.filter((item) => {
      // Category filter
      if (selectedCategory !== 'Todas' && item.category !== selectedCategory) {
        return false;
      }

      // Letter filter
      if (selectedLetter !== 'Todas') {
        const firstChar = item.term.charAt(0).toUpperCase();
        if (firstChar !== selectedLetter) return false;
      }

      // Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const inTerm = item.term.toLowerCase().includes(q);
        const inShort = item.shortDef.toLowerCase().includes(q);
        const inFull = item.fullDef.toLowerCase().includes(q);
        const inEx = item.clinicalExample.toLowerCase().includes(q);
        const inRole = item.tensRole.toLowerCase().includes(q);
        const inRef = item.regulatoryRef ? item.regulatoryRef.toLowerCase().includes(q) : false;
        const inTags = item.tags.some((tag) => tag.toLowerCase().includes(q));
        return inTerm || inShort || inFull || inEx || inRole || inRef || inTags;
      }

      return true;
    });
  }, [searchQuery, selectedCategory, selectedLetter]);

  const handleCopy = (term: GlossaryTerm) => {
    const textToCopy = `*${term.term}* (${term.category})\nDefinición: ${term.fullDef}\nEjemplo clínico: ${term.clinicalExample}\nRol del TENS: ${term.tensRole}\n${term.regulatoryRef ? `Normativa: ${term.regulatoryRef}` : ''}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(textToCopy);
      setCopiedId(term.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const getCategoryColor = (cat: GlossaryTerm['category']) => {
    switch (cat) {
      case 'Farmacología':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Farmacotecnia':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Legislación Chilena':
        return 'bg-amber-100 text-amber-900 border-amber-200';
      case 'Almacenamiento y BPD':
        return 'bg-cyan-100 text-cyan-800 border-cyan-200';
      case 'Seguridad del Paciente':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Glossary Top Presentation Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-blue-100 text-blue-800 border border-blue-200">
                Glosario TENS
              </span>
              <span className="text-xs text-slate-400">·</span>
              <span className="text-xs text-slate-500 font-medium">
                {TECHNICAL_GLOSSARY.length} Términos Oficiales Estandarizados
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-display text-slate-900 tracking-tight">
              Diccionario Técnico Farmacéutico & Normativo
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
              Conceptos cruciales para estudiantes de Técnico de Nivel Superior en Farmacia: farmacocinética, recetario magistral, Buenas Prácticas de Dispensación y legislación sanitaria chilena (ISP, D.S. 466, D.S. 404/405).
            </p>
          </div>

          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer self-start md:self-auto shrink-0 shadow-2xs"
            title="Imprimir o guardar como PDF para estudiar"
          >
            <Printer className="w-4 h-4 text-slate-500" />
            <span>Ficha de Estudio (Imprimir / PDF)</span>
          </button>
        </div>

        {/* Live Search and Quick Action */}
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por término, acrónimo (ej. LADME, FEFO, LASA), normativa (D.S. 466) o palabra clave..."
            className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 bg-slate-200 hover:bg-slate-300 rounded-full w-5 h-5 flex items-center justify-center cursor-pointer"
            >
              ×
            </button>
          )}
        </div>

        {/* Category Pill Filters */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-xs font-semibold text-slate-500 mr-1 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" />
            <span>Área:</span>
          </span>
          {categories.map((cat) => {
            const count = cat === 'Todas'
              ? TECHNICAL_GLOSSARY.length
              : TECHNICAL_GLOSSARY.filter((t) => t.category === cat).length;
            const isSelected = selectedCategory === cat;

            return (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setSelectedLetter('Todas');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[10px] font-mono px-1 rounded-sm ${
                    isSelected ? 'bg-blue-700 text-blue-100' : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* A-Z Alphabet Filter Jump */}
        <div className="flex flex-wrap items-center gap-1 pt-2 border-t border-slate-100 text-xs">
          <span className="text-slate-400 text-[11px] font-mono mr-1">Índice A-Z:</span>
          <button
            onClick={() => setSelectedLetter('Todas')}
            className={`px-2 py-0.5 rounded text-[11px] font-mono font-semibold transition-colors cursor-pointer ${
              selectedLetter === 'Todas'
                ? 'bg-slate-900 text-white'
                : 'text-slate-500 hover:bg-slate-100'
            }`}
          >
            Todos
          </button>
          {availableLetters.map((l) => (
            <button
              key={l}
              onClick={() => setSelectedLetter(l)}
              className={`w-6 h-6 rounded flex items-center justify-center text-[11px] font-mono font-bold transition-colors cursor-pointer ${
                selectedLetter === l
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-200'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* Results counter and current filters reminder */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <div>
          Mostrando <strong className="text-slate-900">{filteredTerms.length}</strong> términos de {TECHNICAL_GLOSSARY.length}
          {selectedCategory !== 'Todas' && <span> en <em>{selectedCategory}</em></span>}
          {selectedLetter !== 'Todas' && <span> (letra <strong>{selectedLetter}</strong>)</span>}
          {searchQuery && <span> con filtro &ldquo;{searchQuery}&rdquo;</span>}
        </div>

        {(searchQuery || selectedCategory !== 'Todas' || selectedLetter !== 'Todas') && (
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('Todas');
              setSelectedLetter('Todas');
            }}
            className="text-blue-600 hover:text-blue-800 font-semibold underline cursor-pointer"
          >
            Limpiar todos los filtros
          </button>
        )}
      </div>

      {/* Terms Grid */}
      {filteredTerms.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 space-y-3">
          <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
            <Search className="w-6 h-6" />
          </div>
          <h4 className="text-base font-bold text-slate-800">
            No se encontraron términos que coincidan
          </h4>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Intenta con otra palabra clave o selecciona &quot;Todas&quot; en la barra de categorías.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTerms.map((term) => {
            const isCopied = copiedId === term.id;
            const isExpanded = expandedTermId === term.id;

            return (
              <div
                key={term.id}
                className="bg-white rounded-xl border border-slate-200 shadow-2xs hover:shadow-md transition-all p-5 flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-3">
                  {/* Top badges */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border ${getCategoryColor(
                        term.category
                      )}`}
                    >
                      {term.category}
                    </span>

                    {term.regulatoryRef && (
                      <span className="text-[10px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200/60 truncate max-w-[200px]" title={term.regulatoryRef}>
                        {term.regulatoryRef}
                      </span>
                    )}
                  </div>

                  {/* Title & Short Definition */}
                  <div>
                    <h4 className="text-base font-bold text-slate-900 font-display group-hover:text-blue-700 transition-colors">
                      {term.term}
                    </h4>
                    <p className="text-xs text-slate-700 font-medium mt-1 leading-relaxed">
                      {term.shortDef}
                    </p>
                  </div>

                  {/* Full Technical Definition */}
                  <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/70 text-xs text-slate-600 leading-relaxed">
                    <span className="font-semibold text-slate-800 block mb-0.5">
                      Fundamento Teórico:
                    </span>
                    {term.fullDef}
                  </div>

                  {/* Clinical Example in Pharmacy */}
                  <div className="p-3 rounded-lg bg-teal-50/70 border border-teal-200/80 text-xs text-teal-950 leading-relaxed space-y-1">
                    <div className="flex items-center gap-1.5 font-bold text-teal-900">
                      <Stethoscope className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                      <span>Ejemplo en Farmacia / Mostrador:</span>
                    </div>
                    <p className="text-teal-900">{term.clinicalExample}</p>
                  </div>

                  {/* TENS Technician Practical Role */}
                  <div className="p-3 rounded-lg bg-blue-50/70 border border-blue-200/80 text-xs text-blue-950 leading-relaxed space-y-1">
                    <div className="flex items-center gap-1.5 font-bold text-blue-900">
                      <ShieldCheck className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                      <span>Responsabilidad Crucial del TENS:</span>
                    </div>
                    <p className="text-blue-900">{term.tensRole}</p>
                  </div>
                </div>

                {/* Footer of Card: Tags & Copy Action */}
                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-1">
                    {term.tags.map((tag) => (
                      <span
                        key={tag}
                        onClick={() => setSearchQuery(tag)}
                        className="text-[10px] text-slate-500 bg-slate-100 hover:bg-slate-200 px-1.5 py-0.5 rounded cursor-pointer transition-colors"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedAiTerm(term)}
                      className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-teal-700 hover:text-teal-900 bg-teal-50 hover:bg-teal-100 px-2.5 py-1 rounded-md transition-colors cursor-pointer border border-teal-200"
                      title="Profundizar en este término con el Tutor IA Científico"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-teal-600" />
                      <span>Profundizar con IA</span>
                    </button>

                    <button
                      onClick={() => handleCopy(term)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 hover:text-blue-700 p-1.5 rounded-md hover:bg-blue-50 transition-colors cursor-pointer"
                      title="Copiar definición completa"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700">¡Copiado!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-slate-400" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* AI Concept Deep-dive Modal */}
      <AIConceptExplainerModal
        isOpen={!!selectedAiTerm}
        onClose={() => setSelectedAiTerm(null)}
        term={selectedAiTerm?.term || ''}
        category={selectedAiTerm?.category || ''}
      />
    </div>
  );
};
