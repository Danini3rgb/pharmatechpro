import React, { useState } from 'react';
import { MessageCircle, Smile, Frown, Meh, Send, X } from 'lucide-react';
import { db } from '../firebase/config';
import { collection, addDoc } from 'firebase/firestore';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const SuggestionsSurveyModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [suggestion, setSuggestion] = useState('');
  const [surveyScore, setSurveyScore] = useState<number | null>(null);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = async () => {
    if (!suggestion && surveyScore === null) return;
    setStatus('submitting');
    try {
      if (suggestion) {
        await addDoc(collection(db, 'userSuggestions'), {
          suggestion,
          createdAt: new Date().toISOString()
        });
      }
      if (surveyScore !== null) {
        await addDoc(collection(db, 'userSurveyResponses'), {
          answers: { score: surveyScore },
          createdAt: new Date().toISOString()
        });
      }
      try {
        localStorage.setItem('pharmatech_user_feedback_sent', 'true');
      } catch {}
      setStatus('success');
      setTimeout(onClose, 2000);
    } catch (e) {
      console.error(e);
      alert('Error al enviar. Intenta de nuevo.');
      setStatus('idle');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-xl relative">
        <button onClick={onClose} className="absolute right-4 top-4 text-slate-400 hover:text-slate-600">
          <X className="w-5 h-5" />
        </button>
        
        <h3 className="text-lg font-black text-slate-900 mb-4">Ayúdanos a mejorar</h3>
        
        {status === 'success' ? (
          <div className="text-center py-8 text-emerald-600 font-bold">¡Gracias por tu feedback!</div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">¿Cómo calificarías la web?</label>
              <div className="flex gap-4">
                {[1, 2, 3].map((score) => (
                  <button 
                    key={score}
                    onClick={() => setSurveyScore(score)}
                    className={`p-2 rounded-full ${surveyScore === score ? 'bg-amber-100' : 'bg-slate-100'}`}
                  >
                    {score === 1 && <Frown className="w-6 h-6 text-red-500" />}
                    {score === 2 && <Meh className="w-6 h-6 text-amber-500" />}
                    {score === 3 && <Smile className="w-6 h-6 text-emerald-500" />}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Sugerencias (anónimo)</label>
              <textarea 
                value={suggestion}
                onChange={(e) => setSuggestion(e.target.value)}
                className="w-full p-2 border border-slate-200 rounded-lg text-sm"
                rows={3}
                placeholder="Escribe tu sugerencia aquí..."
              />
            </div>
            
            <button 
              onClick={handleSubmit}
              disabled={status === 'submitting'}
              className="w-full py-2.5 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-800 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              {status === 'submitting' ? 'Enviando...' : 'Enviar'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
