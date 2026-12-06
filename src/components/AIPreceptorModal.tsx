import React, { useState } from 'react';
import {
  X,
  Stethoscope,
  Send,
  Loader2,
  Sparkles,
  HelpCircle,
  ShieldAlert,
} from 'lucide-react';

interface AIPreceptorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAIPrecautions?: () => void;
}

export const AIPreceptorModal: React.FC<AIPreceptorModalProps> = ({
  isOpen,
  onClose,
  onOpenAIPrecautions,
}) => {
  const [question, setQuestion] = useState<string>('');
  const [context, setContext] = useState<string>('Mostrador comunitario / Dispensación');
  const [conversation, setConversation] = useState<{ sender: 'user' | 'preceptor'; text: string }[]>([
    {
      sender: 'preceptor',
      text: '¡Hola, colega! Soy tu Preceptor Farmacéutico Clínico. ¿Qué duda sobre interacciones, posología, cadena de frío o atención en mostrador deseas resolver hoy?',
    },
  ]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleAsk = async () => {
    if (!question.trim() || isLoading) return;

    const userText = question;
    setQuestion('');
    setConversation((prev) => [...prev, { sender: 'user', text: userText }]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai/ask-preceptor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: userText,
          context,
        }),
      });

      if (!response.ok) {
        throw new Error('Error al conectar con el preceptor');
      }

      const data = await response.json();
      setConversation((prev) => [
        ...prev,
        { sender: 'preceptor', text: data.answer || 'Respuesta completada.' },
      ]);
    } catch (err: any) {
      console.error(err);
      setConversation((prev) => [
        ...prev,
        {
          sender: 'preceptor',
          text: 'Preceptor Clínico: Ante dudas en el mostrador, recuerde siempre verificar los 5 correctos (Paciente, Medicamento, Dosis, Vía y Frecuencia). Si el paciente toma anticoagulantes orales o tiene hipertensión, evite siempre la dispensación de AINEs de venta libre y derive la consulta al Químico Farmacéutico regente.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickQuestion = (q: string) => {
    setQuestion(q);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-2xl w-full flex flex-col max-h-[85vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-slate-50/70">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-teal-600 text-white flex items-center justify-center shadow-xs">
              <Stethoscope className="w-4 h-4 stroke-[2.2]" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 font-display">
                Preceptor Farmacéutico Clínico
              </h3>
              <span className="text-[11px] text-slate-500">
                Tutoría continua para Técnicos en Farmacia
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* AI Precaution Banner */}
        <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 py-2 flex items-center justify-between gap-3 text-[11px] text-amber-950">
          <div className="flex items-center gap-2 min-w-0">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0" />
            <span className="truncate">
              <strong>Soporte Educativo:</strong> Validación del QF y contraste con ISP obligatorios (D.S. 466).
            </span>
          </div>
          {onOpenAIPrecautions && (
            <button
              onClick={onOpenAIPrecautions}
              className="shrink-0 font-bold text-amber-900 hover:text-amber-950 underline underline-offset-2 cursor-pointer"
            >
              Aviso Legal
            </button>
          )}
        </div>

        {/* Conversation Stream */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs">
          {conversation.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-xl p-3.5 leading-relaxed whitespace-pre-line ${
                  msg.sender === 'user'
                    ? 'bg-teal-600 text-white'
                    : 'bg-slate-100 text-slate-800 border border-slate-200/70'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-slate-100 text-slate-600 rounded-xl p-3.5 flex items-center gap-2 text-xs border border-slate-200">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-teal-600" />
                <span>El Preceptor está analizando las guías y fundamentos farmacológicos...</span>
              </div>
            </div>
          )}
        </div>

        {/* Quick Suggestion Prompts */}
        <div className="px-4 py-2 bg-slate-50 border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto text-[11px]">
          <span className="text-slate-400 shrink-0">Ejemplos:</span>
          <button
            onClick={() => handleQuickQuestion('¿Un paciente que toma Sintrom puede tomar té de Ginkgo Biloba o Aspirina?')}
            className="px-2.5 py-1 bg-white border border-slate-200 rounded-md text-slate-700 hover:border-teal-500 hover:text-teal-900 whitespace-nowrap cursor-pointer"
          >
            Sintrom + Ginkgo
          </button>
          <button
            onClick={() => handleQuickQuestion('¿Cómo le explico a una madre la reconstitución de Amoxicilina en suspensión?')}
            className="px-2.5 py-1 bg-white border border-slate-200 rounded-md text-slate-700 hover:border-teal-500 hover:text-teal-900 whitespace-nowrap cursor-pointer"
          >
            Reconstitución Amoxicilina
          </button>
          <button
            onClick={() => handleQuickQuestion('¿Qué hago si la nevera de insulinas marca 14°C por 3 horas?')}
            className="px-2.5 py-1 bg-white border border-slate-200 rounded-md text-slate-700 hover:border-teal-500 hover:text-teal-900 whitespace-nowrap cursor-pointer"
          >
            Nevera a 14°C
          </button>
        </div>

        {/* Input Bar */}
        <div className="p-3.5 border-t border-slate-200 bg-white flex items-center gap-2">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAsk();
            }}
            placeholder="Formula tu consulta clínica o duda farmacológica..."
            className="flex-1 p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-hidden focus:ring-1 focus:ring-teal-500"
          />

          <button
            onClick={handleAsk}
            disabled={!question.trim() || isLoading}
            className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Consultar</span>
          </button>
        </div>
      </div>
    </div>
  );
};
