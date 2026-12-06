import React, { useState } from 'react';
import {
  Scale,
  BookOpen,
  Calculator,
  Search,
  CheckCircle2,
  AlertTriangle,
  FileText,
  X,
  ExternalLink,
  Layers,
  ThermometerSnowflake,
  Activity,
  Droplet,
  Beaker,
  ShieldCheck,
  ChevronRight,
  Info,
} from 'lucide-react';

interface ChileanMeasurementStandardsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ChileanMeasurementStandardsModal: React.FC<ChileanMeasurementStandardsModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'fuentes' | 'unidades' | 'caseras' | 'dosimetria' | 'reconstitucion' | 'cadena-frio'>('fuentes');
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-800 via-teal-900 to-slate-900 px-6 py-5 text-white flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div className="p-2.5 bg-teal-500/20 rounded-xl border border-teal-400/30 text-teal-300 shrink-0">
              <Scale className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-teal-400/20 text-teal-200 border border-teal-400/40">
                  Fuentes Oficiales y Medidas Sanitarias de Chile
                </span>
                <span className="text-[11px] font-mono text-slate-300">
                  Ley de Pesos y Medidas · D.S. 466 · D.S. 3
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-display text-white">
                Compendio Oficial de Medidas de Uso y Dosimetría según Leyes Chilenas
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 mt-1">
                Normativa técnica obligatoria de unidades del Sistema Métrico Decimal, posología legal y fuentes del ISP / MINSAL.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0 ml-2"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation Strip */}
        <div className="bg-slate-100/90 border-b border-slate-200 px-6 py-2.5 flex items-center gap-1.5 overflow-x-auto text-xs">
          <button
            onClick={() => setActiveTab('fuentes')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'fuentes'
                ? 'bg-teal-700 text-white shadow-xs'
                : 'text-slate-700 hover:bg-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>1. Fuentes Legales Oficiales</span>
          </button>
          <button
            onClick={() => setActiveTab('unidades')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'unidades'
                ? 'bg-teal-700 text-white shadow-xs'
                : 'text-slate-700 hover:bg-white'
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
            <span>2. Sistema Métrico Obligatorio</span>
          </button>
          <button
            onClick={() => setActiveTab('caseras')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'caseras'
                ? 'bg-teal-700 text-white shadow-xs'
                : 'text-slate-700 hover:bg-white'
            }`}
          >
            <Droplet className="w-3.5 h-3.5" />
            <span>3. Medidas Caseras vs Jeringa</span>
          </button>
          <button
            onClick={() => setActiveTab('dosimetria')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'dosimetria'
                ? 'bg-teal-700 text-white shadow-xs'
                : 'text-slate-700 hover:bg-white'
            }`}
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>4. Dosimetría Pediátrica & Goteo</span>
          </button>
          <button
            onClick={() => setActiveTab('reconstitucion')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'reconstitucion'
                ? 'bg-teal-700 text-white shadow-xs'
                : 'text-slate-700 hover:bg-white'
            }`}
          >
            <Beaker className="w-3.5 h-3.5" />
            <span>5. Aforo & Reconstitución ISP</span>
          </button>
          <button
            onClick={() => setActiveTab('cadena-frio')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'cadena-frio'
                ? 'bg-teal-700 text-white shadow-xs'
                : 'text-slate-700 hover:bg-white'
            }`}
          >
            <ThermometerSnowflake className="w-3.5 h-3.5" />
            <span>6. Cadena de Frío (2° a 8°C)</span>
          </button>
        </div>

        {/* Tab Contents */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-700 text-xs sm:text-sm leading-relaxed flex-1">
          {/* TAB 1: FUENTES LEGALES OFICIALES */}
          {activeTab === 'fuentes' && (
            <div className="space-y-5">
              <div className="p-4 bg-teal-50/70 rounded-xl border border-teal-200">
                <h3 className="font-bold text-teal-950 text-sm flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-teal-700" />
                  Jerarquía de Fuentes Oficiales de Información Farmacológica en Chile
                </h3>
                <p className="mt-1 text-xs text-teal-900/90 leading-relaxed">
                  En la República de Chile, toda prescripción médica, rotulado comercial, cálculo de dosis y dispensación farmacéutica está regulado por normas emanadas del Ministerio de Salud (MINSAL), del Instituto de Salud Pública (ISP) y del Poder Legislativo.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                {/* Fuente 1 */}
                <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-sm">DFL Nº 725 / Código Sanitario</span>
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono text-[10px]">Ley República</span>
                  </div>
                  <p className="text-slate-600">
                    <strong>Libro IV</strong> ("De los productos farmacéuticos, alimentos y cosméticos") y <strong>Libro V</strong> ("Del ejercicio de la medicina y profesiones afines"). Define el concepto legal de medicamento, la obligatoriedad del registro sanitario y las competencias del Químico Farmacéutico y del personal auxiliar TENS.
                  </p>
                  <span className="text-[11px] text-teal-700 font-medium block">Artículos clave: Art. 94 al 105 (Control sanitario) y Art. 112 al 129.</span>
                </div>

                {/* Fuente 2 */}
                <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-sm">D.S. Nº 466/1982 MINSAL</span>
                    <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-mono text-[10px]">Reglamento Oficial</span>
                  </div>
                  <p className="text-slate-600">
                    <strong>Reglamento de Farmacias, Droguerías y Almacenes Farmacéuticos</strong>. Establece en sus <strong>Artículos 34 al 41</strong> los requisitos estrictos de la receta médica: posología en unidades del Sistema Métrico Decimal, DCI, duración del tratamiento, RUT y firma. Prohíbe recetas en clave o medidas no estandarizadas.
                  </p>
                  <span className="text-[11px] text-teal-700 font-medium block">Vigencia permanente con modificaciones de Ley de Fármacos.</span>
                </div>

                {/* Fuente 3 */}
                <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-sm">D.S. Nº 3/2010 MINSAL</span>
                    <span className="px-2 py-0.5 rounded bg-teal-100 text-teal-800 font-mono text-[10px]">Reglamento ISP</span>
                  </div>
                  <p className="text-slate-600">
                    <strong>Reglamento del Sistema Nacional de Control de Productos Farmacéuticos de Uso Humano</strong>.
                    <br />
                    • <strong>Artículo 6º:</strong> Reconoce legalmente en Chile las especificaciones de las siguientes <em>Farmacopeas Oficiales</em>: Farmacopea de los EE.UU. (USP), Farmacopea Europea (Ph. Eur.), Farmacopea Británica (BP) y Farmacopea Internacional (OMS).
                    <br />
                    • <strong>Artículo 47:</strong> Regula la rotulación obligatoria de dosis y concentraciones.
                  </p>
                </div>

                {/* Fuente 4 */}
                <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-sm">Ley Nº 20.724 & Ley Nº 21.668</span>
                    <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-mono text-[10px]">Leyes de Fármacos I y II</span>
                  </div>
                  <p className="text-slate-600">
                    Obligatoriedad de prescripción por <strong>Denominación Común Internacional (DCI)</strong>, disponibilidad obligatoria de medicamentos bioequivalentes certificados por el ISP, información transparente de precios y dosis unitarias al usuario.
                  </p>
                  <span className="text-[11px] text-teal-700 font-medium block">Sello Bioequivalente con franja de certificación ISP.</span>
                </div>
              </div>

              {/* Enlaces a portales del estado chileno */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="font-semibold text-slate-800">Enlaces Oficiales de Consulta Pública:</span>
                <div className="flex items-center gap-3">
                  <a
                    href="https://www.ispch.cl"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-700 hover:text-teal-900 font-medium underline flex items-center gap-1"
                  >
                    <span>ISP Chile (ispch.cl)</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href="https://www.minsal.cl"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-700 hover:text-teal-900 font-medium underline flex items-center gap-1"
                  >
                    <span>MINSAL (minsal.cl)</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href="https://www.cenabast.cl"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-700 hover:text-teal-900 font-medium underline flex items-center gap-1"
                  >
                    <span>CENABAST (cenabast.cl)</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: SISTEMA MÉTRICO OBLIGATORIO */}
          {activeTab === 'unidades' && (
            <div className="space-y-4">
              <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-950">
                <strong className="font-bold">Ley de Pesos y Medidas de Chile:</strong> Todo establecimiento de salud, farmacia y droguería tiene la obligación legal de utilizar el <span className="font-semibold underline">Sistema Métrico Decimal</span>. El uso de unidades obsoletas o anglosajonas (onzas líquidas, granos, libras) está prohibido en recetas médicas y rotulación oficial del ISP.
              </div>

              <div className="space-y-3">
                <h4 className="font-bold text-slate-900 text-sm">Tabla de Unidades Oficiales Reconocidas por el ISP (D.S. 3/2010):</h4>

                <div className="border border-slate-200 rounded-xl overflow-hidden shadow-2xs">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                      <tr>
                        <th className="p-3">Magnitud</th>
                        <th className="p-3">Unidad Legal</th>
                        <th className="p-3">Símbolo Oficial</th>
                        <th className="p-3">Equivalencia Estándar</th>
                        <th className="p-3">Regla de Seguridad Sanitaria</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-600">
                      <tr>
                        <td className="p-3 font-medium text-slate-900">Masa (Peso corporal)</td>
                        <td className="p-3">Kilogramo</td>
                        <td className="p-3 font-mono font-bold text-teal-800">kg</td>
                        <td className="p-3">1.000 g</td>
                        <td className="p-3 text-emerald-700">Obligatorio pesar al paciente pediátrico en cada consulta.</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium text-slate-900">Masa (Preparados/Granel)</td>
                        <td className="p-3">Gramo</td>
                        <td className="p-3 font-mono font-bold text-teal-800">g</td>
                        <td className="p-3">1.000 mg</td>
                        <td className="p-3">No abreviar con "gr" (incorrecto), siempre "g".</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium text-slate-900">Masa (Dosis habitual)</td>
                        <td className="p-3">Miligramo</td>
                        <td className="p-3 font-mono font-bold text-teal-800">mg</td>
                        <td className="p-3">0,001 g (1.000 mcg)</td>
                        <td className="p-3">Unidad estándar en comprimidos y cápsulas en Chile.</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium text-slate-900">Masa (Margen estrecho)</td>
                        <td className="p-3">Microgramo</td>
                        <td className="p-3 font-mono font-bold text-teal-800">mcg ó µg</td>
                        <td className="p-3">0,001 mg (10⁻⁶ g)</td>
                        <td className="p-3 text-rose-700 font-semibold">Prohibido escribir "ug" por riesgo de confusión con "mg". Ej: Levotiroxina 100 mcg.</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium text-slate-900">Volumen (Líquidos orales/inyectables)</td>
                        <td className="p-3">Mililitro</td>
                        <td className="p-3 font-mono font-bold text-teal-800">mL (ó ml)</td>
                        <td className="p-3">0,001 L (1 cm³)</td>
                        <td className="p-3 text-amber-700">El ISP desaconseja "cc" en recetas médicas para evitar leer "00".</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium text-slate-900">Actividad Biológica</td>
                        <td className="p-3">Unidad Internacional</td>
                        <td className="p-3 font-mono font-bold text-teal-800">UI</td>
                        <td className="p-3">Definida por OMS</td>
                        <td className="p-3">Insulinas (100 UI/mL estándar), Heparinas, Vitaminas A y D. Prohibido abreviar solo "U".</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-medium text-slate-900">Concentración Líquida</td>
                        <td className="p-3">Porcentaje peso/volumen</td>
                        <td className="p-3 font-mono font-bold text-teal-800">% p/v</td>
                        <td className="p-3">g soluto / 100 mL</td>
                        <td className="p-3">Ejemplo: Suero Fisiológico al 0,9% = 0,9 g de NaCl en 100 mL de agua.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: MEDIDAS CASERAS VS JERINGA */}
          {activeTab === 'caseras' && (
            <div className="space-y-4">
              <div className="p-4 bg-rose-50 rounded-xl border border-rose-200 text-xs text-rose-950">
                <div className="flex items-center gap-2 font-bold text-sm text-rose-900 mb-1">
                  <AlertTriangle className="w-4 h-4 text-rose-600" />
                  <span>Prohibición de Medidas Caseras Ambiguas en Recetas Chilenas (D.S. 466 Art. 38)</span>
                </div>
                <p>
                  En Chile, una cuchara doméstica común puede variar entre 7 y 22 mL dependiendo del fabricante. Por este motivo, el personal TENS <strong className="font-bold underline">debe entregar y educar en el uso de jeringa dosificadora o vasito calibrado</strong> en cada dispensación pediátrica, advirtiendo al paciente sobre el riesgo de sobredosis o ineficacia terapéutica.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                  <span className="text-[11px] font-bold text-slate-500 uppercase">Cucharadita de Té</span>
                  <div className="text-xl font-bold font-mono text-teal-700">5 mL</div>
                  <p className="text-slate-600 text-[11px]">
                    Equivalente estándar para jarabes pediátricos en Chile. Se debe suministrar con jeringa graduada de 5 mL.
                  </p>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                  <span className="text-[11px] font-bold text-slate-500 uppercase">Cucharada Sopera</span>
                  <div className="text-xl font-bold font-mono text-teal-700">15 mL</div>
                  <p className="text-slate-600 text-[11px]">
                    Dosis habitual de adultos para suspensiones antiácidas o mucolíticas. Equivale a 3 cucharaditas de té.
                  </p>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                  <span className="text-[11px] font-bold text-slate-500 uppercase">Cucharadita de Postre</span>
                  <div className="text-xl font-bold font-mono text-teal-700">10 mL</div>
                  <p className="text-slate-600 text-[11px]">
                    Medida intermedia utilizada en niños mayores (escolares). Equivale exactamente a 2 cucharaditas de 5 mL.
                  </p>
                </div>

                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                  <span className="text-[11px] font-bold text-slate-500 uppercase">Vaso de Agua Estándar</span>
                  <div className="text-xl font-bold font-mono text-teal-700">200 - 250 mL</div>
                  <p className="text-slate-600 text-[11px]">
                    Volumen clínico recomendado para la deglución completa de cápsulas y tabletas, previniendo daño esofágico.
                  </p>
                </div>
              </div>

              {/* Goteros normalizados */}
              <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-2 text-xs">
                <h4 className="font-bold text-slate-900 flex items-center gap-2">
                  <Droplet className="w-4 h-4 text-teal-600" />
                  Calibración de Gotas en Farmacopeas Chilenas (USP / Farmacopea Internacional)
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-slate-600">
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <strong className="text-slate-900 block mb-1">Macrogotero Acuoso (Estándar):</strong>
                    <span>1 mL = <strong>20 gotas</strong> (para soluciones con densidad cercana al agua a 20°C).</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <strong className="text-slate-900 block mb-1">Microgotero Pediátrico:</strong>
                    <span>1 mL = <strong>60 microgotas</strong> (bomba de infusión pediátrica o volutrol).</span>
                  </div>
                </div>
                <p className="text-[11px] text-amber-800 bg-amber-50/70 p-2 rounded border border-amber-200/60 mt-2">
                  <strong>Excepción Farmacotécnica:</strong> En soluciones oleosas o suspensiones densas (ej. Paracetamol gotas 100 mg/mL o Tramadol gotas), el fabricante incluye un gotero dosificador calibrado específico en el folleto ISP. El TENS nunca debe reemplazar ese gotero por uno genérico.
                </p>
              </div>
            </div>
          )}

          {/* TAB 4: DOSIMETRÍA PEDIÁTRICA & GOTEO */}
          {activeTab === 'dosimetria' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                {/* Fórmula Pediátrica */}
                <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-3">
                  <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                    <Calculator className="w-4 h-4 text-teal-600" />
                    <span>Fórmula Pediátrica por Peso (mg/kg/día)</span>
                  </div>
                  <p className="text-slate-600">
                    Estándar clínico de las Guías Clínicas GES y Formulario Nacional MINSAL.
                  </p>
                  <div className="p-3 bg-slate-50 rounded-lg font-mono text-[11px] space-y-1 text-slate-800 border border-slate-200">
                    <div>1. Dosis Diaria (mg) = Peso (kg) × Dosis (mg/kg/día)</div>
                    <div>2. Dosis por Toma (mg) = Dosis Diaria ÷ Tomas al día</div>
                    <div>3. Volumen por Toma (mL) = Dosis por Toma (mg) ÷ Concentración (mg/mL)</div>
                  </div>
                  <span className="text-[11px] text-teal-800 block">
                    Ejemplo chileno: Amoxicilina suspensión 250 mg/5 mL (50 mg/mL). Niño de 12 kg a 50 mg/kg/día cada 8 horas (3 tomas):
                    <br />• Total = 12 × 50 = 600 mg/día.
                    <br />• Por toma = 600 ÷ 3 = 200 mg.
                    <br />• Volumen = 200 ÷ 50 = <strong>4 mL cada 8 horas</strong>.
                  </span>
                </div>

                {/* Fórmula Infusión Parenteral */}
                <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-3">
                  <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                    <Layers className="w-4 h-4 text-teal-600" />
                    <span>Fórmula de Infusión y Goteo MINSAL</span>
                  </div>
                  <p className="text-slate-600">
                    Norma técnica de administración parenteral de sueros y electrolitos.
                  </p>
                  <div className="p-3 bg-slate-50 rounded-lg font-mono text-[11px] space-y-1 text-slate-800 border border-slate-200">
                    <div>Gotas/minuto = (Volumen mL × Factor Goteo) ÷ (Horas × 60)</div>
                    <div className="text-slate-500">• Macrogotero: Factor = 20</div>
                    <div className="text-slate-500">• Microgotero: Factor = 60</div>
                    <div>Bomba Volumétrica (mL/h) = Volumen total (mL) ÷ Horas</div>
                  </div>
                  <span className="text-[11px] text-teal-800 block">
                    Ejemplo: Suero Fisiológico 500 mL para pasar en 6 horas con macrogotero:
                    <br />• Gotas/min = (500 × 20) ÷ (6 × 60) = 10.000 ÷ 360 = <strong>27,7 ≈ 28 gotas/minuto</strong>.
                    <br />• Bomba = 500 ÷ 6 = <strong>83,3 mL/hora</strong>.
                  </span>
                </div>
              </div>

              {/* Aclaramiento de creatinina Cockcroft Gault */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2 text-xs">
                <span className="font-bold text-slate-900 block text-sm">
                  Aclaramiento de Creatinina (Fórmula de Cockcroft-Gault según Sociedad Chilena de Nefrología):
                </span>
                <p className="text-slate-600">
                  Utilizada para el ajuste de dosis de antibióticos y fármacos de eliminación renal en adultos (ej. Ciprofloxacino, Enoxaparina, Metformina):
                </p>
                <div className="p-2.5 bg-white rounded border border-slate-200 font-mono text-[11px] text-teal-900">
                  ClCr (mL/min) = [ (140 - Edad en años) × Peso en kg ] ÷ [ 72 × Creatinina Sérica en mg/dL ] (× 0,85 si es mujer)
                </div>
                <span className="text-[11px] text-slate-500 block">
                  Fuente: Formulario Nacional de Medicamentos del MINSAL y Vademécum Clínico Hospitalario.
                </span>
              </div>
            </div>
          )}

          {/* TAB 5: RECONSTITUCIÓN & AFORO ISP */}
          {activeTab === 'reconstitucion' && (
            <div className="space-y-4">
              <div className="p-4 bg-teal-50 rounded-xl border border-teal-200 text-xs text-teal-950">
                <h4 className="font-bold text-sm text-teal-900 mb-1 flex items-center gap-2">
                  <Beaker className="w-4 h-4 text-teal-700" />
                  Procedimiento Normalizado de Reconstitución de Polvos Orales (ISP Chile)
                </h4>
                <p className="leading-relaxed">
                  Para antibióticos pediátricos (Amoxicilina, Cefadroxilo, Claritromicina, Azitromicina), el TENS debe explicar con precisión al usuario el método de aforo para evitar suspensiones sobreconcentradas o subdosificadas:
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-2">
                  <div className="w-6 h-6 rounded-full bg-teal-600 text-white font-bold flex items-center justify-center text-xs">
                    1
                  </div>
                  <strong className="text-slate-900 block">Desprender el Polvo</strong>
                  <p className="text-slate-600">
                    Golpear suavemente la base del frasco cerrado contra la palma de la mano o superficie para soltar el polvo apelmazado del fondo antes de agregar líquido.
                  </p>
                </div>

                <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-2">
                  <div className="w-6 h-6 rounded-full bg-teal-600 text-white font-bold flex items-center justify-center text-xs">
                    2
                  </div>
                  <strong className="text-slate-900 block">Agregar Agua en 2 Fases</strong>
                  <p className="text-slate-600">
                    Usar agua potable hervida y fría (o purificada). Llenar hasta la mitad de la marca de aforo (flecha o raya impresa), tapar y agitar vigorosamente.
                  </p>
                </div>

                <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-2">
                  <div className="w-6 h-6 rounded-full bg-teal-600 text-white font-bold flex items-center justify-center text-xs">
                    3
                  </div>
                  <strong className="text-slate-900 block">Aforar tras Reposo</strong>
                  <p className="text-slate-600">
                    Dejar reposar 1 a 2 minutos hasta que la espuma descienda. Completar con agua exactamente hasta la marca de aforo y volver a agitar. Agitar siempre antes de cada toma.
                  </p>
                </div>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700">
                <span className="font-bold text-slate-900 block mb-1">Duración Oficial de Suspensiones Reconstituidas (ISP):</span>
                <ul className="list-disc list-inside space-y-1 text-slate-600">
                  <li><strong>Amoxicilina y Amoxicilina + Ácido Clavulánico:</strong> Conservar en refrigerador (2°C a 8°C). Desechar remanente a los 7 o 14 días según rotulación del laboratorio.</li>
                  <li><strong>Azitromicina suspensión:</strong> Conservar a temperatura ambiente (15°C a 25°C). No refrigerar (el frío altera su viscosidad y cristaliza el principio activo). Vigencia: 5 a 10 días tras preparación.</li>
                  <li><strong>Cefadroxilo suspensión:</strong> Conservar en refrigeración (2°C a 8°C) por un máximo de 14 días.</li>
                </ul>
              </div>
            </div>
          )}

          {/* TAB 6: CADENA DE FRÍO */}
          {activeTab === 'cadena-frio' && (
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-200 text-xs text-blue-950">
                <h4 className="font-bold text-sm text-blue-900 mb-1 flex items-center gap-2">
                  <ThermometerSnowflake className="w-4 h-4 text-blue-700" />
                  Norma General Técnica Nº 147 y D.S. 466 Art. 16: Conservación y Cadena de Frío
                </h4>
                <p className="leading-relaxed">
                  Los productos termolábiles (Insulinas, Vacunas PNI, Inmunoglobulinas, Eritropoyetina, Derivados hemáticos y ciertas suspensiones) exigen un control térmico continuo e ininterrumpido desde el laboratorio hasta la entrega al paciente.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-2">
                  <div className="flex items-center gap-2 text-blue-700 font-bold">
                    <ThermometerSnowflake className="w-4 h-4" />
                    <span>Refrigeración Estricta</span>
                  </div>
                  <div className="text-2xl font-bold font-mono text-slate-900">
                    +2°C a +8°C
                  </div>
                  <p className="text-slate-600">
                    Rango legal obligatorio. Prohibido congelar. Si la temperatura baja de 0°C, las proteínas se desnaturalizan (ej. Insulinas) y pierden eficacia irreversiblemente.
                  </p>
                </div>

                <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-2">
                  <div className="flex items-center gap-2 text-teal-700 font-bold">
                    <Activity className="w-4 h-4" />
                    <span>Temperatura Ambiente</span>
                  </div>
                  <div className="text-2xl font-bold font-mono text-slate-900">
                    +15°C a +25°C
                  </div>
                  <p className="text-slate-600">
                    Almacenamiento estándar de bodega y estanterías en farmacias comunitarias y hospitalarias de Chile. Humedad relativa máxima del 65% al 70%.
                  </p>
                </div>

                <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-2xs space-y-2">
                  <div className="flex items-center gap-2 text-rose-700 font-bold">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Protocolo de Quiebre de Frío</span>
                  </div>
                  <div className="text-xs font-bold text-rose-900">
                    Registro y Cuarentena
                  </div>
                  <p className="text-slate-600">
                    Ante un corte de energía o alza sobre 8°C: No abrir el refrigerador, registrar temperatura máxima y horas transcurridas, e informar inmediatamente al Químico Farmacéutico para evaluación de descarte.
                  </p>
                </div>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700">
                <span className="font-bold text-slate-900 block mb-1">Obligación del Registro Termométrico Diario:</span>
                <p className="text-slate-600">
                  Conforme a las inspecciones de la SEREMI de Salud y del ISP, el personal de farmacia debe registrar la temperatura del refrigerador <strong className="text-slate-900">dos veces al día (mañana y tarde)</strong> en la planilla oficial de control de temperatura de cadena de frío, archivándose por un mínimo de un año.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Scale className="w-4 h-4 text-teal-600 shrink-0" />
            <span>Conforme a Ley de Pesos y Medidas, DFL Nº 725 y D.S. Nº 466 de Chile</span>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold transition-colors cursor-pointer shadow-xs w-full sm:w-auto"
            >
              <span>Entendido y Cerrar Compendio</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
