import React, { useState } from 'react';
import { ChevronDown, ChevronUp, BookOpen, AlertCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: '¿Qué es el D.S. 466 y cuál es su importancia?',
    answer: 'El Decreto Supremo 466 aprueba el Reglamento de Farmacias, Almacenes Farmacéuticos, Botiquines, Depósitos de Drogas y Droguerías. Es la normativa fundamental que regula el funcionamiento de estos establecimientos en Chile, asegurando la calidad de los productos y la correcta dispensación.',
  },
  {
    question: '¿Qué regula la "Ley de Fármacos"?',
    answer: 'La Ley de Fármacos (Ley 20.724 y sus actualizaciones) busca facilitar el acceso a medicamentos, regular su publicidad, exigir bioequivalencia para ciertos productos y mejorar la información para el paciente, entre otros aspectos críticos para la seguridad farmacoterapéutica.',
  },
  {
    question: '¿Cuáles son los requisitos básicos para la dispensación de medicamentos?',
    answer: 'Según D.S. 466, toda dispensación debe ser realizada por personal calificado (Q.F. o TENS bajo supervisión). Se requiere receta médica para productos sujetos a control de venta (VD, R, RR), verificación de la vigencia de la receta, RUT del prescriptor y del comprador, y una correcta rotulación.',
  },
  {
    question: '¿Qué es la bioequivalencia y por qué es relevante en Chile?',
    answer: 'La bioequivalencia garantiza que un medicamento genérico produce el mismo efecto terapéutico que el producto innovador original. En Chile, es obligatorio para la intercambiabilidad de ciertos grupos terapéuticos de alto impacto, lo cual se identifica con la franja amarilla en el envase.',
  },
];

export const FAQToolkit: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  React.useEffect(() => {
    try {
      localStorage.setItem('pharmatech_faq_visited', 'true');
    } catch {}
  }, []);

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
      <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
        <BookOpen className="w-5 h-5 text-teal-600" />
        <h3 className="text-base font-bold text-slate-900 font-display">Preguntas Frecuentes: D.S. 466 y Ley de Fármacos</h3>
      </div>
      
      <div className="space-y-3">
        {faqData.map((item, index) => (
          <div key={index} className="border border-slate-200 rounded-lg overflow-hidden">
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full flex items-center justify-between p-3 bg-slate-50 text-xs font-semibold text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              {item.question}
              {openIndex === index ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
            </button>
            {openIndex === index && (
              <div className="p-3 text-xs text-slate-600 bg-white border-t border-slate-200 leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
