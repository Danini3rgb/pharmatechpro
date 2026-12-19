import React, { useState, useRef } from 'react';
import {
  Share2,
  ExternalLink,
  Film,
  Sparkles,
  Smartphone,
  Play,
  CheckCircle2,
  Clock,
  Filter,
  Search,
  Info,
  Calendar,
  Layers,
  ArrowUpRight,
  ShieldCheck,
  Video,
  MessageSquareHeart,
  MessageSquare,
  Lightbulb,
  ArrowRight,
  ChevronRight,
} from 'lucide-react';
import {
  OFFICIAL_SOCIAL_NETWORKS,
  EDUCATIONAL_REELS,
  REEL_TOPICS,
  EducationalReel,
} from '../data/socialMediaData';
import { SuggestionVideosSection } from './community/SuggestionVideosSection';
import { SuggestionsSurveyModal } from './SuggestionsSurveyModal';

// Custom high-fidelity SVG icons for Instagram and Facebook
const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

const FacebookIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

interface SocialCommunitySectionProps {
  onOpenInstallModal?: () => void;
  onNavigateToSurvey?: () => void;
}

export const SocialCommunitySection: React.FC<SocialCommunitySectionProps> = ({
  onOpenInstallModal,
  onNavigateToSurvey,
}) => {
  const [selectedTopic, setSelectedTopic] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeEmbedReel, setActiveEmbedReel] = useState<EducationalReel | null>(null);
  const [isSuggestionsModalOpen, setIsSuggestionsModalOpen] = useState<boolean>(false);
  const [communityTab, setCommunityTab] = useState<'recientes' | 'sugerencias'>('recientes');
  const reelsRef = useRef<HTMLDivElement | null>(null);
  const networksRef = useRef<HTMLDivElement | null>(null);
  const suggestionVideosRef = useRef<HTMLDivElement | null>(null);

  const instagram = OFFICIAL_SOCIAL_NETWORKS.instagram;
  const facebook = OFFICIAL_SOCIAL_NETWORKS.facebook;

  const filteredReels = EDUCATIONAL_REELS.filter((reel) => {
    const matchesTopic = selectedTopic === 'Todos' || reel.topic === selectedTopic;
    const matchesQuery =
      reel.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reel.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reel.topic.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTopic && matchesQuery;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Mobile Vertical Icon Rows (celular-4.png — Teléfono 1: Comunidad) */}
      <div className="md:hidden bg-white rounded-3xl border border-[#cde6ea] p-4 shadow-2xs divide-y divide-[#cde6ea]/80">
        <button
          type="button"
          onClick={() => reelsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          className="w-full py-3.5 px-2 flex items-center gap-4 text-left hover:bg-[#eef9fb] rounded-xl transition-colors cursor-pointer"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#eef6fa] border border-[#cde6ea] flex items-center justify-center shrink-0">
            <MessageSquare className="w-6 h-6 text-[#08203e]" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="block text-base font-bold text-[#08203e] font-display">Publicaciones</span>
            <span className="block text-xs text-[#355070]">Cápsulas educativas y redes oficiales</span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#0e9aa7] shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => setIsSuggestionsModalOpen(true)}
          className="w-full py-3.5 px-2 flex items-center gap-4 text-left hover:bg-[#eef9fb] rounded-xl transition-colors cursor-pointer"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#eef6fa] border border-[#cde6ea] flex items-center justify-center shrink-0">
            <Lightbulb className="w-6 h-6 text-[#08203e]" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="block text-base font-bold text-[#08203e] font-display">Sugerencias</span>
            <span className="block text-xs text-[#355070]">Propón un tema para la próxima cápsula</span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#0e9aa7] shrink-0" />
        </button>
      </div>

      {/* Canva Desktop & Tablet Comunidad Panel (computador-4.png) */}
      <div className="bg-white rounded-3xl border border-[#cde6ea] p-5 sm:p-7 shadow-2xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#08203e] tracking-tight">
              Comunidad
            </h2>
            <p className="text-xs sm:text-sm text-[#355070]">
              Explora publicaciones y cápsulas educativas, propón un tema en Sugerencias y revisa los canales oficiales.
            </p>
          </div>
          {onNavigateToSurvey && (
            <button
              type="button"
              onClick={onNavigateToSurvey}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#081b33] hover:bg-[#122e52] text-white text-xs font-bold transition-colors cursor-pointer shrink-0 self-start sm:self-auto"
            >
              <span>Ir a Encuesta completa</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#22b8cf]" />
            </button>
          )}
        </div>

        {/* Horizontal Tabs matching computador-4.png */}
        <div className="border-b border-[#cde6ea] flex items-center gap-6 text-xs sm:text-sm font-bold">
          <button
            type="button"
            onClick={() => setCommunityTab('recientes')}
            className={`pb-2.5 border-b-2 transition-colors cursor-pointer ${
              communityTab === 'recientes'
                ? 'border-[#18a8bc] text-[#0e9aa7]'
                : 'border-transparent text-[#64748b] hover:text-[#08203e]'
            }`}
          >
            Publicaciones recientes
          </button>
          <button
            type="button"
            onClick={() => setCommunityTab('sugerencias')}
            className={`pb-2.5 border-b-2 transition-colors cursor-pointer ${
              communityTab === 'sugerencias'
                ? 'border-[#18a8bc] text-[#0e9aa7]'
                : 'border-transparent text-[#64748b] hover:text-[#08203e]'
            }`}
          >
            Sugerencias para ti
          </button>
        </div>

        {/* 4 Stacked Rounded Subcards matching computador-4.png */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {communityTab === 'recientes' ? (
            <>
              <div className="rounded-2xl border border-[#cde6ea] bg-[#f8fbfc] p-4 flex items-start gap-3.5 hover:border-[#7cd0db] transition-colors">
                <div className="w-11 h-11 rounded-full bg-[#d5eff4] flex items-center justify-center shrink-0">
                  <Film className="w-5 h-5 text-[#0e9aa7]" />
                </div>
                <div className="space-y-1 min-w-0">
                  <h3 className="text-sm font-bold text-[#08203e]">Cápsulas educativas</h3>
                  <p className="text-xs text-[#355070] leading-relaxed">
                    Explora los recursos publicados por PharmaTech Pro.
                  </p>
                  <button
                    type="button"
                    onClick={() => reelsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                    className="text-xs font-bold text-[#0e9aa7] hover:text-[#08203e] underline underline-offset-2 cursor-pointer"
                  >
                    Ver cápsulas
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-[#cde6ea] bg-[#f8fbfc] p-4 flex items-start gap-3.5 hover:border-[#7cd0db] transition-colors">
                <div className="w-11 h-11 rounded-full bg-[#d5eff4] flex items-center justify-center shrink-0">
                  <Share2 className="w-5 h-5 text-[#0e9aa7]" />
                </div>
                <div className="space-y-1 min-w-0">
                  <h3 className="text-sm font-bold text-[#08203e]">Redes oficiales</h3>
                  <p className="text-xs text-[#355070] leading-relaxed">
                    Consulta las publicaciones de Instagram y Facebook.
                  </p>
                  <button
                    type="button"
                    onClick={() => networksRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                    className="text-xs font-bold text-[#0e9aa7] hover:text-[#08203e] underline underline-offset-2 cursor-pointer"
                  >
                    Ver redes
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-[#cde6ea] bg-[#f8fbfc] p-4 flex items-start gap-3.5 hover:border-[#7cd0db] transition-colors">
                <div className="w-11 h-11 rounded-full bg-[#d5eff4] flex items-center justify-center shrink-0">
                  <Lightbulb className="w-5 h-5 text-[#0e9aa7]" />
                </div>
                <div className="space-y-1 min-w-0">
                  <h3 className="text-sm font-bold text-[#08203e]">Sugerencias</h3>
                  <p className="text-xs text-[#355070] leading-relaxed">
                    Propón un tema para una próxima cápsula.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsSuggestionsModalOpen(true)}
                    className="text-xs font-bold text-[#0e9aa7] hover:text-[#08203e] underline underline-offset-2 cursor-pointer"
                  >
                    Enviar sugerencia
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-[#cde6ea] bg-[#f8fbfc] p-4 flex items-start gap-3.5 hover:border-[#7cd0db] transition-colors">
                <div className="w-11 h-11 rounded-full bg-[#d5eff4] flex items-center justify-center shrink-0">
                  <Video className="w-5 h-5 text-[#0e9aa7]" />
                </div>
                <div className="space-y-1 min-w-0">
                  <h3 className="text-sm font-bold text-[#08203e]">Videos de la comunidad</h3>
                  <p className="text-xs text-[#355070] leading-relaxed">
                    Explora las cápsulas nacidas de tus sugerencias.
                  </p>
                  <button
                    type="button"
                    onClick={() => suggestionVideosRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                    className="text-xs font-bold text-[#0e9aa7] hover:text-[#08203e] underline underline-offset-2 cursor-pointer"
                  >
                    Ver videos
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="md:col-span-2 rounded-2xl border border-[#7cd0db] bg-[#eef9fb] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="text-base font-bold text-[#08203e] flex items-center gap-2">
                  <MessageSquareHeart className="w-5 h-5 text-[#0e9aa7]" />
                  <span>¿Qué tema farmacéutico te gustaría repasar?</span>
                </h3>
                <p className="text-xs sm:text-sm text-[#355070] max-w-xl">
                  Envía tu propuesta para futuras cápsulas de farmacología, D.S. 466, cadena de frío o atención en mostrador. No ingreses datos de pacientes reales.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsSuggestionsModalOpen(true)}
                className="px-5 py-2.5 rounded-xl bg-[#0e9aa7] hover:bg-[#0b8591] text-white text-xs font-bold cursor-pointer shrink-0"
              >
                Abrir Sugerencias
              </button>
            </div>
          )}
        </div>

        {/* Full-width pale-turquoise CTA matching computador-4.png */}
        <button
          type="button"
          onClick={() => reelsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          className="w-full py-3 rounded-2xl bg-[#e6f6f9] hover:bg-[#d5eff4] text-[#08203e] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
        >
          Ver más publicaciones
        </button>
      </div>

      {/* 2. Tarjetas de Canales Oficiales: Instagram y Facebook */}
      <div ref={networksRef} className="grid grid-cols-1 md:grid-cols-2 gap-5 scroll-mt-20">
        {/* Card Instagram */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 flex items-center justify-center text-white shadow-xs">
                  <InstagramIcon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-display">
                    {instagram.platformName}
                  </h3>
                  <span className="text-xs text-rose-700 font-medium">
                    {instagram.badge}
                  </span>
                </div>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-semibold border border-slate-200">
                Instagram
              </span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {instagram.description}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100">
            {instagram.url ? (
              <a
                href={instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-white text-xs font-bold bg-gradient-to-r from-pink-600 via-rose-600 to-purple-600 hover:from-pink-700 hover:via-rose-700 hover:to-purple-700 transition-all shadow-xs"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>Abrir Instagram Oficial</span>
                <ExternalLink className="w-3.5 h-3.5 ml-1" />
              </a>
            ) : (
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
                <div className="flex items-center gap-2 text-slate-600">
                  <Info className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="text-[11px] font-medium text-slate-600">
                    {instagram.statusText}
                  </span>
                </div>
                <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-200/70 text-slate-700">
                  Próximamente
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Card Facebook */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-xs">
                  <FacebookIcon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-display">
                    {facebook.platformName}
                  </h3>
                  <span className="text-xs text-blue-700 font-medium">
                    {facebook.badge}
                  </span>
                </div>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-semibold border border-slate-200">
                Facebook
              </span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {facebook.description}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100">
            {facebook.url ? (
              <a
                href={facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-white text-xs font-bold bg-blue-600 hover:bg-blue-700 transition-all shadow-xs"
              >
                <FacebookIcon className="w-4 h-4" />
                <span>Visitar Página de Facebook</span>
                <ExternalLink className="w-3.5 h-3.5 ml-1" />
              </a>
            ) : (
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
                <div className="flex items-center gap-2 text-slate-600">
                  <Info className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="text-[11px] font-medium text-slate-600">
                    {facebook.statusText}
                  </span>
                </div>
                <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-200/70 text-slate-700">
                  Próximamente
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 2.5. Nueva Sección: Videos nacidos de tus sugerencias (Comunidad Co-creativa) */}
      <div ref={suggestionVideosRef} className="scroll-mt-20">
        <SuggestionVideosSection />
      </div>

      {/* 3. Panel de Reels Educativos */}
      <div ref={reelsRef} className="bg-white rounded-3xl border border-[#cde6ea] p-6 shadow-2xs space-y-6 scroll-mt-20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <Film className="w-5 h-5 text-teal-600" />
              <h3 className="text-lg font-bold text-slate-900 font-display">
                Catálogo de Reels y Cápsulas Educativas
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Píldoras formativas de corta duración diseñadas para complementar las lecciones y simulaciones clínicas.
            </p>
          </div>

          {/* Buscador de Reels */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Buscar por tema o título..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-1 focus:ring-teal-500"
            />
          </div>
        </div>

        {/* Filtro por Temas Educativos */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none text-xs">
          <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0 ml-1 mr-1" />
          {REEL_TOPICS.map((topic) => (
            <button
              type="button"
              key={topic}
              onClick={() => setSelectedTopic(topic)}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap font-medium text-xs transition-colors cursor-pointer shrink-0 ${
                selectedTopic === topic
                  ? 'bg-[#0b1b32] text-teal-300 font-semibold shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>

        {/* Grid de Reels */}
        {filteredReels.length === 0 ? (
          <div className="p-8 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200 space-y-2">
            <Film className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="text-xs font-semibold text-slate-700">No se encontraron publicaciones con ese filtro</p>
            <p className="text-[11px] text-slate-500">Prueba seleccionando "Todos" o ajustando el término de búsqueda.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredReels.map((reel) => (
              <div
                key={reel.id}
                className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 flex flex-col justify-between space-y-3 hover:border-teal-300 hover:bg-white hover:shadow-xs transition-all"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-teal-50 text-teal-800 border border-teal-200 truncate">
                      {reel.topic}
                    </span>
                    {reel.duration && (
                      <span className="text-[10px] font-mono text-slate-500 flex items-center gap-1 shrink-0">
                        <Clock className="w-3 h-3 text-slate-400" />
                        <span>{reel.duration}</span>
                      </span>
                    )}
                  </div>

                  <h4 className="text-xs font-bold text-slate-900 leading-snug line-clamp-2">
                    {reel.title}
                  </h4>

                  <p className="text-[11px] text-slate-600 leading-relaxed line-clamp-3">
                    {reel.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200/70 space-y-2">
                  {reel.publishedAt && (
                    <div className="flex items-center gap-1 text-[10px] text-slate-400">
                      <Calendar className="w-3 h-3" />
                      <span>Publicado: {reel.publishedAt}</span>
                    </div>
                  )}

                  {/* Acciones del Reel */}
                  {reel.originalUrl ? (
                    <div className="flex items-center gap-2">
                      <a
                        href={reel.originalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-[11px] font-bold transition-colors shadow-2xs"
                      >
                        <Video className="w-3.5 h-3.5" />
                        <span>Ver en Instagram</span>
                        <ExternalLink className="w-3 h-3 ml-0.5" />
                      </a>
                      {reel.embedUrl && (
                        <button
                          onClick={() => setActiveEmbedReel(reel)}
                          className="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 text-[11px] font-semibold transition-colors cursor-pointer"
                          title="Reproducir dentro de PharmaTech"
                        >
                          <Play className="w-3.5 h-3.5 text-teal-600" />
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="flex items-center justify-between p-2 rounded-lg bg-amber-50/60 border border-amber-200/60 text-[11px] text-amber-900">
                      <span className="font-medium flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span>En producción audiovisual</span>
                      </span>
                      <span className="text-[10px] font-mono text-amber-700 font-bold">
                        Próximo estreno
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 4. Banner Informativo de Integración PWA y Navegación Móvil */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-600">
        <div className="flex items-start sm:items-center gap-3">
          <Smartphone className="w-5 h-5 text-teal-600 shrink-0 mt-0.5 sm:mt-0" />
          <div>
            <span className="font-bold text-slate-800 block">
              Integración Nativa con la PWA de PharmaTech:
            </span>
            <span>
              Todos los enlaces externos a Instagram y Facebook se abren en pestañas independientes o en la app oficial de tu teléfono, sin cerrar tu sesión de estudio ni interrumpir los simuladores clínicos.
            </span>
          </div>
        </div>

        {onOpenInstallModal && (
          <button
            onClick={onOpenInstallModal}
            className="shrink-0 px-3.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 font-semibold text-xs transition-colors cursor-pointer shadow-2xs"
          >
            Ver estado de instalación PWA
          </button>
        )}
      </div>

      {/* Modal para incrustación de video cuando esté disponible */}
      {activeEmbedReel && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2 truncate">
                <Video className="w-4 h-4 text-teal-400 shrink-0" />
                <span className="text-xs font-bold truncate">{activeEmbedReel.title}</span>
              </div>
              <button
                onClick={() => setActiveEmbedReel(null)}
                className="text-slate-400 hover:text-white text-xs px-2 py-1 rounded"
              >
                Cerrar
              </button>
            </div>
            <div className="aspect-9/16 max-h-[70vh] bg-black flex items-center justify-center">
              {activeEmbedReel.embedUrl ? (
                <iframe
                  src={activeEmbedReel.embedUrl}
                  title={activeEmbedReel.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="text-center p-6 text-slate-400 space-y-2">
                  <Film className="w-10 h-10 mx-auto text-slate-600" />
                  <p className="text-xs">Incrustación no disponible para esta publicación.</p>
                </div>
              )}
            </div>
            <div className="p-4 bg-slate-50 flex items-center justify-between text-xs">
              <span className="text-slate-500">{activeEmbedReel.topic}</span>
              {activeEmbedReel.originalUrl && (
                <a
                  href={activeEmbedReel.originalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-teal-700 font-bold hover:underline"
                >
                  <span>Abrir en Instagram</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal de Sugerencias y Opinión */}
      <SuggestionsSurveyModal
        isOpen={isSuggestionsModalOpen}
        onClose={() => setIsSuggestionsModalOpen(false)}
      />
    </div>
  );
};
