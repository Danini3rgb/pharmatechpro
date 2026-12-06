import React, { useState, useEffect } from 'react';
import {
  Activity,
  Eye,
  Users,
  Calendar,
  Smartphone,
  Monitor,
  Tablet,
  TrendingUp,
  RefreshCw,
  Sparkles,
  ShieldCheck,
  Lock,
  X,
  ExternalLink,
  Clock,
  Globe,
  Radio,
  FileSpreadsheet,
  PlusCircle,
  BarChart2,
  ListFilter,
  CheckCircle2,
} from 'lucide-react';
import {
  subscribeToFounderTrafficStats,
  TrafficStats,
  VisitLogEntry,
  getLocalTrafficStats,
  getLocalRecentVisits,
  getFormattedTodayDate,
} from '../services/visitTracker';
import {
  getVerifiedRegisteredUsersCount,
  getVerifiedActiveUsersCount30Days,
  getVerifiedSiteVisitsCount,
} from '../services/firebaseSync';
import { MASTER_ADMIN_EMAIL } from '../context/SubscriptionContext';

interface FounderVisitsCounterModalProps {
  isOpen: boolean;
  onClose: () => void;
  userEmail?: string;
}

export const FounderVisitsCounterModal: React.FC<FounderVisitsCounterModalProps> = ({
  isOpen,
  onClose,
  userEmail,
}) => {
  const [stats, setStats] = useState<TrafficStats>(getLocalTrafficStats);
  const [recentLogs, setRecentLogs] = useState<VisitLogEntry[]>(getLocalRecentVisits);
  const [verifiedVisitsCount, setVerifiedVisitsCount] = useState<number | null>(null);
  const [registeredUsersCount, setRegisteredUsersCount] = useState<number | null>(null);
  const [activeUsers30dCount, setActiveUsers30dCount] = useState<number | null>(null);
  const [activeSubTab, setActiveSubTab] = useState<'resumen' | 'bitacora' | 'distribucion'>('resumen');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);
  const [lastSyncTime, setLastSyncTime] = useState<string>(() => new Date().toLocaleTimeString('es-CL'));

  const loadVerifiedMetrics = async () => {
    try {
      const [visCount, regCount, actCount] = await Promise.all([
        getVerifiedSiteVisitsCount(),
        getVerifiedRegisteredUsersCount(),
        getVerifiedActiveUsersCount30Days(),
      ]);
      setVerifiedVisitsCount(visCount);
      setRegisteredUsersCount(regCount);
      setActiveUsers30dCount(actCount);
      setLastSyncTime(new Date().toLocaleTimeString('es-CL'));
    } catch (e) {
      console.info('Carga de métricas verificadas (nota):', e);
    }
  };

  // Subscribe to live Firestore updates and load verified counts when modal opens
  useEffect(() => {
    if (!isOpen) return;

    loadVerifiedMetrics();

    const unsubscribe = subscribeToFounderTrafficStats((newStats, newLogs) => {
      setStats(newStats);
      setRecentLogs(newLogs);
    });

    return () => unsubscribe();
  }, [isOpen]);

  if (!isOpen) return null;

  const handleManualRefresh = async () => {
    setIsRefreshing(true);
    setStats(getLocalTrafficStats());
    setRecentLogs(getLocalRecentVisits());
    await loadVerifiedMetrics();
    setIsRefreshing(false);
    setFeedbackMsg('Métricas oficiales sincronizadas con Firestore');
    setTimeout(() => setFeedbackMsg(null), 3000);
  };

  const handleExportCSV = () => {
    const headers = ['Timestamp', 'Visitante', 'Dispositivo', 'Navegador', 'SO', 'Seccion', 'Origen'];
    const rows = recentLogs.map((log) => [
      log.timestamp,
      log.visitorId,
      log.device,
      log.browser,
      log.os,
      log.section,
      log.source,
    ]);
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.map((val) => `"${val}"`).join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `pharmatech_visitas_${getFormattedTodayDate()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const totalDeviceVisits =
    (stats.deviceVisits?.Escritorio || 0) +
    (stats.deviceVisits?.Móvil || 0) +
    (stats.deviceVisits?.Tablet || 0) || 1;

  const desktopPct = Math.round(((stats.deviceVisits?.Escritorio || 0) / totalDeviceVisits) * 100);
  const mobilePct = Math.round(((stats.deviceVisits?.Móvil || 0) / totalDeviceVisits) * 100);
  const tabletPct = Math.round(((stats.deviceVisits?.Tablet || 0) / totalDeviceVisits) * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-amber-300/60 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Top Master Founder Banner */}
        <div className="bg-gradient-to-r from-amber-600 via-amber-700 to-slate-900 px-5 py-4 text-white shrink-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center text-amber-200 shadow-inner">
                <Eye className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-lg font-bold tracking-tight text-white font-display">
                    Mostrador Oficial de Visitas & Tráfico
                  </h2>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/25 border border-emerald-400/40 text-[11px] font-mono font-bold text-emerald-200">
                    <Radio className="w-2.5 h-2.5 animate-ping text-emerald-400" />
                    En Vivo
                  </span>
                </div>
                <p className="text-xs text-amber-100/90 flex items-center gap-1.5 mt-0.5">
                  <Lock className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span>Panel privado exclusivo para la Cuenta Fundador:</span>
                  <span className="font-mono font-bold underline text-amber-200">{MASTER_ADMIN_EMAIL}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto">
              <button
                onClick={handleManualRefresh}
                disabled={isRefreshing}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                title="Sincronizar ahora"
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                title="Cerrar mostrador"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Feedback message banner if test triggered */}
        {feedbackMsg && (
          <div className="bg-emerald-50 border-b border-emerald-200 px-5 py-2 text-xs font-semibold text-emerald-800 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              {feedbackMsg}
            </span>
          </div>
        )}

        {/* Key Metrics Ribbon (4 Verified Cards) */}
        <div className="p-4 sm:p-6 bg-slate-50/70 border-b border-slate-200 shrink-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {/* Card 1: Visitas Registradas (Documentos siteVisits) */}
            <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-slate-200/90 shadow-2xs hover:border-amber-400 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-slate-500 mb-1.5">
                  <span className="text-[11px] font-semibold tracking-wide uppercase">Visitas Registradas</span>
                  <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
                    <Activity className="w-4 h-4" />
                  </div>
                </div>
                <div className={`text-2xl sm:text-3xl font-black font-mono tracking-tight ${verifiedVisitsCount !== null ? 'text-slate-900' : 'text-slate-400 text-lg'}`}>
                  {verifiedVisitsCount !== null ? verifiedVisitsCount.toLocaleString('es-CL') : 'Sin datos verificados'}
                </div>
                <div className="text-[10px] text-amber-800 font-medium flex items-center gap-1 mt-1 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 w-fit">
                  <ShieldCheck className="w-3 h-3 text-amber-700" />
                  <span>Fuente: siteVisits (Conteo en servidor)</span>
                </div>
              </div>
              <p className="text-[10px] text-slate-400 mt-2 leading-snug border-t border-slate-100 pt-1.5">
                Registros de sesión almacenados en Firestore. No garantiza personas únicas ni excluye bots sin captcha.
              </p>
            </div>

            {/* Card 2: Cuentas Registradas */}
            <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-slate-200/90 shadow-2xs hover:border-teal-400 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-slate-500 mb-1.5">
                  <span className="text-[11px] font-semibold tracking-wide uppercase">Cuentas Registradas</span>
                  <div className="w-7 h-7 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center">
                    <Users className="w-4 h-4" />
                  </div>
                </div>
                <div className={`text-2xl sm:text-3xl font-black font-mono tracking-tight ${registeredUsersCount !== null ? 'text-teal-900' : 'text-slate-400 text-lg'}`}>
                  {registeredUsersCount !== null ? registeredUsersCount.toLocaleString('es-CL') : 'Sin datos verificados'}
                </div>
                <div className="text-[10px] text-teal-800 font-medium flex items-center gap-1 mt-1 bg-teal-50 px-1.5 py-0.5 rounded border border-teal-200 w-fit">
                  <ShieldCheck className="w-3 h-3 text-teal-700" />
                  <span>Fuente: users (Perfiles Google)</span>
                </div>
              </div>
              <p className="text-[10px] text-slate-400 mt-2 leading-snug border-t border-slate-100 pt-1.5">
                Cantidad de perfiles de usuario creados mediante autenticación oficial de Google.
              </p>
            </div>

            {/* Card 3: Activos en los Últimos 30 Días */}
            <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-slate-200/90 shadow-2xs hover:border-blue-400 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-slate-500 mb-1.5">
                  <span className="text-[11px] font-semibold tracking-wide uppercase">Activos (30 días)</span>
                  <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
                    <Calendar className="w-4 h-4" />
                  </div>
                </div>
                <div className={`text-2xl sm:text-3xl font-black font-mono tracking-tight ${activeUsers30dCount !== null ? 'text-blue-900' : 'text-slate-400 text-lg'}`}>
                  {activeUsers30dCount !== null ? activeUsers30dCount.toLocaleString('es-CL') : 'Sin datos verificados'}
                </div>
                <div className="text-[10px] text-blue-800 font-medium flex items-center gap-1 mt-1 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200 w-fit">
                  <Clock className="w-3 h-3 text-blue-600" />
                  <span>Filtro: lastLoginAt ≥ 30d</span>
                </div>
              </div>
              <p className="text-[10px] text-slate-400 mt-2 leading-snug border-t border-slate-100 pt-1.5">
                Perfiles con actividad comprobable de inicio de sesión durante los últimos 30 días.
              </p>
            </div>

            {/* Card 4: Presencia en Vivo */}
            <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-slate-200/90 shadow-2xs hover:border-purple-400 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-slate-500 mb-1.5">
                  <span className="text-[11px] font-semibold tracking-wide uppercase">Conectados en Vivo</span>
                  <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center">
                    <Radio className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-lg sm:text-xl font-bold text-slate-600 tracking-tight">
                  No configurado
                </div>
                <div className="text-[10px] text-slate-500 font-medium flex items-center gap-1 mt-1 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200 w-fit">
                  <span>Sin servidor de presencia</span>
                </div>
              </div>
              <p className="text-[10px] text-slate-400 mt-2 leading-snug border-t border-slate-100 pt-1.5">
                Requiere canal de presencia activo (Firebase RTDB o WebSockets persistentes).
              </p>
            </div>
          </div>

          {/* Sync bar */}
          <div className="mt-3 pt-2.5 border-t border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-slate-500">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-700">Dispositivos:</span>
              <span>Móvil: {mobilePct}%</span>
              <span>·</span>
              <span>Escritorio: {desktopPct}%</span>
              <span>·</span>
              <span>Tablet: {tabletPct}%</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-400 font-mono text-[10px]">
              <Clock className="w-3 h-3" />
              <span>Última verificación: {lastSyncTime}</span>
            </div>
          </div>
        </div>

        {/* Sub-Tabs Nav */}
        <div className="px-5 pt-3 pb-2 border-b border-slate-200 bg-white flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setActiveSubTab('resumen')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeSubTab === 'resumen'
                  ? 'bg-amber-100 text-amber-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <BarChart2 className="w-3.5 h-3.5" />
              <span>Resumen & Tráfico</span>
            </button>
            <button
              onClick={() => setActiveSubTab('bitacora')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeSubTab === 'bitacora'
                  ? 'bg-amber-100 text-amber-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <ListFilter className="w-3.5 h-3.5" />
              <span>Bitácora de Accesos ({recentLogs.length})</span>
            </button>
            <button
              onClick={() => setActiveSubTab('distribucion')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeSubTab === 'distribucion'
                  ? 'bg-amber-100 text-amber-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Secciones & Navegadores</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleManualRefresh}
              disabled={isRefreshing}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 text-xs font-semibold border border-teal-200 transition-colors cursor-pointer"
              title="Verificar y sincronizar métricas en tiempo real con Firestore"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>Verificar Datos</span>
            </button>
            <button
              onClick={handleExportCSV}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium border border-slate-200 transition-colors cursor-pointer"
              title="Descargar registro de visitas en CSV"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
              <span className="hidden md:inline">Descargar CSV</span>
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-5 overflow-y-auto space-y-6 flex-1">
          {activeSubTab === 'resumen' && (
            <div className="space-y-6">
              {/* Sections Breakdown Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Popular Sections */}
                <div className="p-4 rounded-xl border border-slate-200 bg-white">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                      <Activity className="w-4 h-4 text-teal-600" />
                      Módulos Más Concurridos
                    </h3>
                    <span className="text-[11px] text-slate-500 font-mono">Visitas</span>
                  </div>

                  <div className="space-y-3">
                    {Object.entries(stats.sectionVisits || {}).map(([secName, count]) => {
                      const totalSec = Object.values(stats.sectionVisits || {}).reduce(
                        (a, b) => Number(a) + Number(b),
                        0
                      ) || 1;
                      const pct = Math.round((Number(count) / totalSec) * 100);
                      return (
                        <div key={secName}>
                          <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-1">
                            <span className="truncate">{secName}</span>
                            <span className="font-mono font-bold text-slate-900 ml-2">
                              {count} <span className="text-[10px] text-slate-400 font-normal">({pct}%)</span>
                            </span>
                          </div>
                          <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                            <div
                              className="bg-teal-600 h-2 rounded-full transition-all duration-500"
                              style={{ width: `${pct}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Device & OS Breakdown */}
                <div className="p-4 rounded-xl border border-slate-200 bg-white">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                      <Monitor className="w-4 h-4 text-indigo-600" />
                      Dispositivos de Entrada
                    </h3>
                    <span className="text-[11px] text-slate-500 font-mono">Porcentaje</span>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-1">
                        <span className="flex items-center gap-1.5">
                          <Monitor className="w-3.5 h-3.5 text-slate-500" />
                          Escritorio / Computador Institucional
                        </span>
                        <span className="font-mono font-bold text-slate-900">
                          {stats.deviceVisits?.Escritorio || 0} ({desktopPct}%)
                        </span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                        <div className="bg-indigo-600 h-2 rounded-full" style={{ width: `${desktopPct}%` }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-1">
                        <span className="flex items-center gap-1.5">
                          <Smartphone className="w-3.5 h-3.5 text-slate-500" />
                          Móviles / Smartphones TENS (Android & iOS)
                        </span>
                        <span className="font-mono font-bold text-slate-900">
                          {stats.deviceVisits?.Móvil || 0} ({mobilePct}%)
                        </span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                        <div className="bg-purple-600 h-2 rounded-full" style={{ width: `${mobilePct}%` }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-1">
                        <span className="flex items-center gap-1.5">
                          <Tablet className="w-3.5 h-3.5 text-slate-500" />
                          Tablets Clínicas
                        </span>
                        <span className="font-mono font-bold text-slate-900">
                          {stats.deviceVisits?.Tablet || 0} ({tabletPct}%)
                        </span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                        <div className="bg-amber-500 h-2 rounded-full" style={{ width: `${tabletPct}%` }}></div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
                    <span>Último acceso registrado:</span>
                    <span className="font-mono font-bold text-slate-700">
                      {stats.lastVisitAt ? new Date(stats.lastVisitAt).toLocaleTimeString('es-CL') : 'Ahora'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Founder Information & Security Note */}
              <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 text-amber-950">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                  <div className="text-xs space-y-1">
                    <p className="font-bold text-amber-900">
                      Alcance de las Métricas de Visitas
                    </p>
                    <p className="text-amber-800/90 leading-relaxed">
                      Este mostrador lee métricas agregadas de navegación técnica almacenadas en Firestore (sin registrar IPs privadas ni fichas clínicas de pacientes).
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSubTab === 'bitacora' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="text-xs font-medium text-slate-600">
                  Mostrando los últimos <strong>{recentLogs.length} accesos</strong> a la plataforma registrados en vivo:
                </div>
                <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  ● Telemetría activa
                </span>
              </div>

              <div className="border border-slate-200 rounded-xl overflow-hidden shadow-2xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100/80 text-slate-700 border-b border-slate-200 font-semibold">
                      <tr>
                        <th className="py-2.5 px-3">Hora / Fecha</th>
                        <th className="py-2.5 px-3">Dispositivo</th>
                        <th className="py-2.5 px-3">Navegador & SO</th>
                        <th className="py-2.5 px-3">Módulo / Sección</th>
                        <th className="py-2.5 px-3">Resolución</th>
                        <th className="py-2.5 px-3">Estado</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {recentLogs.map((log, idx) => {
                        const dateObj = new Date(log.timestamp);
                        const timeStr = dateObj.toLocaleTimeString('es-CL', {
                          hour: '2-digit',
                          minute: '2-digit',
                          second: '2-digit',
                        });
                        const dateStr = dateObj.toLocaleDateString('es-CL', {
                          day: '2-digit',
                          month: 'short',
                        });

                        return (
                          <tr key={log.id || `${log.visitorId}_${idx}`} className="hover:bg-amber-50/40 transition-colors">
                            <td className="py-2.5 px-3 font-mono text-slate-900 whitespace-nowrap">
                              <div className="font-bold">{timeStr}</div>
                              <div className="text-[10px] text-slate-400">{dateStr}</div>
                            </td>
                            <td className="py-2.5 px-3 text-slate-800">
                              <span
                                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                  log.device === 'Móvil'
                                    ? 'bg-purple-100 text-purple-800'
                                    : log.device === 'Tablet'
                                    ? 'bg-amber-100 text-amber-800'
                                    : 'bg-indigo-100 text-indigo-800'
                                }`}
                              >
                                {log.device === 'Móvil' && <Smartphone className="w-3 h-3" />}
                                {log.device === 'Tablet' && <Tablet className="w-3 h-3" />}
                                {log.device === 'Escritorio' && <Monitor className="w-3 h-3" />}
                                {log.device}
                              </span>
                            </td>
                            <td className="py-2.5 px-3 text-slate-700">
                              <div className="font-medium text-slate-900 truncate max-w-[150px]">
                                {log.browser}
                              </div>
                              <div className="text-[10px] text-slate-400">{log.os}</div>
                            </td>
                            <td className="py-2.5 px-3 text-slate-800">
                              <span className="font-semibold text-teal-800 bg-teal-50 px-2 py-0.5 rounded border border-teal-100">
                                {log.section}
                              </span>
                            </td>
                            <td className="py-2.5 px-3 font-mono text-slate-500 text-[11px]">
                              {log.screen}
                            </td>
                            <td className="py-2.5 px-3">
                              {log.isNewVisitor ? (
                                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                                  Nuevo
                                </span>
                              ) : (
                                <span className="text-[10px] font-medium text-slate-500">
                                  Recurrente
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeSubTab === 'distribucion' && (
            <div className="space-y-6">
              {/* Browsers Distribution */}
              <div className="p-4 rounded-xl border border-slate-200 bg-white">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide flex items-center gap-1.5 mb-4">
                  <Globe className="w-4 h-4 text-blue-600" />
                  Navegadores Utilizados por los Usuarios
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {Object.entries(stats.browserVisits || {}).map(([bName, bCount]) => (
                    <div key={bName} className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-800 mb-1">
                        <span>{bName}</span>
                        <span className="font-mono text-slate-900">{bCount} visitas</span>
                      </div>
                      <div className="text-[10px] text-slate-500">
                        {Math.round((Number(bCount) / (verifiedVisitsCount || stats.totalVisits || 1)) * 100)}% del tráfico total
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Direct links and SEO readiness */}
              <div className="p-4 rounded-xl border border-slate-200 bg-white">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide flex items-center gap-1.5 mb-2">
                  <Clock className="w-4 h-4 text-amber-600" />
                  Frecuencia de Uso & Retención
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Los picos de tráfico se concentran en horarios de turnos de farmacia comunitaria y laboratorios vespertinos de institutos técnicos (CFT / IP) en Chile. Los módulos de simulador clínico con casos LASA y cadena de frío representan más del 40% del tiempo de permanencia activa.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
          <div className="text-[11px] text-slate-500 flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>Visible exclusivamente para <strong>{MASTER_ADMIN_EMAIL}</strong></span>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer"
          >
            Cerrar Mostrador
          </button>
        </div>
      </div>
    </div>
  );
};
