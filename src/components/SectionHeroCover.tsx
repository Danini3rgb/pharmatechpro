import React from 'react';
import { SectionWaveHeader } from './SectionWaveHeader';
import { STUDENT_LESSONS } from '../data/studentAcademyData';
import { LESSON_MODULES } from '../data/lessonsData';
import { ALL_ASSESSMENTS_METRICS } from '../data/assessmentsData';
import { ISP_ESSENTIAL_DRUGS } from '../data/ispEssentialDrugs';
import { CLINICAL_CASES } from '../data/clinicalCasesData';

export type SectionType =
  | 'casos'
  | 'lecciones'
  | 'estudiantes'
  | 'evaluaciones'
  | 'biblioteca'
  | 'herramientas'
  | 'comunidad'
  | 'perfil';

interface SectionHeroCoverProps {
  section: SectionType;
  onOpenAIPrecautions: () => void;
  onOpenChileanStandards: () => void;
  onOpenDataProtection?: () => void;
  onOpenVisitsCounter?: () => void;
  completedCount?: number;
  totalCount?: number;
}

export const SectionHeroCover: React.FC<SectionHeroCoverProps> = ({
  section,
  onOpenAIPrecautions,
  onOpenChileanStandards,
  onOpenDataProtection,
  onOpenVisitsCounter,
  completedCount = 0,
  totalCount = CLINICAL_CASES.length,
}) => {
  const configs: Record<
    SectionType,
    {
      title: string;
      mobileTitle: string;
      subtitle: string;
      disclaimer: string;
    }
  > = {
    casos: {
      title: 'Simuladores',
      mobileTitle: 'Simuladores',
      subtitle: `Casos simulados de dispensación (${completedCount} de ${totalCount} casos libres completados + Modo Carrera).`,
      disclaimer:
        'Práctica educativa con datos ficticios · Marco sanitario: DFL 725 y D.S. 466 · No ingreses datos reales de pacientes.',
    },
    lecciones: {
      title: 'Academia · Lecciones BPD',
      mobileTitle: 'Lecciones BPD',
      subtitle: `${LESSON_MODULES.length} módulos de Buenas Prácticas de Dispensación OMS/MINSAL, cadena de frío NT 147 y D.S. 466.`,
      disclaimer:
        'Academia · Formación complementaria. Los resultados son internos y no reemplazan evaluaciones oficiales.',
    },
    estudiantes: {
      title: 'Academia',
      mobileTitle: 'Academia',
      subtitle: `Estudia por semestre, asignatura y unidad, o repasa las ${STUDENT_LESSONS.length} asignaturas vigentes y evaluaciones formativas.`,
      disclaimer:
        'Academia · Formación complementaria. Los resultados son internos y no reemplazan evaluaciones oficiales.',
    },
    evaluaciones: {
      title: 'Academia · Evaluaciones',
      mobileTitle: 'Evaluaciones',
      subtitle: `Banco de ${ALL_ASSESSMENTS_METRICS.totalQuestions} preguntas de práctica formativa en 4 modalidades con retroalimentación normativa.`,
      disclaimer:
        'Academia · Formación complementaria. Los resultados son internos y no reemplazan evaluaciones oficiales.',
    },
    biblioteca: {
      title: 'Biblioteca',
      mobileTitle: 'Biblioteca',
      subtitle: `Fichas educativas de medicamentos del ISP (${ISP_ESSENTIAL_DRUGS.length} fichas referenciales con descarga PDF y enlace oficial).`,
      disclaimer:
        'Material educativo independiente · Consulta el folleto oficial del medicamento en ispch.cl.',
    },
    herramientas: {
      title: 'Herramientas',
      mobileTitle: 'Herramientas y simuladores',
      subtitle: 'Calculadora farmacéutica educativa, vademécum rápido, entrenador LASA, glosario y normativa D.S. 466.',
      disclaimer:
        'Cálculos educativos, sin prescripción · Marco sanitario: DFL 725 y D.S. 466 · Requiere validación clínica independiente.',
    },
    comunidad: {
      title: 'Comunidad',
      mobileTitle: 'Comunidad',
      subtitle: 'Explora publicaciones, cápsulas educativas, redes oficiales y propón temas en Sugerencias.',
      disclaimer:
        'Contenido educativo complementario de PharmaTech Pro Chile · Sin publicidad externa.',
    },
    perfil: {
      title: 'Mi perfil',
      mobileTitle: 'Perfil',
      subtitle: 'Revisa tu resumen de avance, evaluaciones, logros internos, QR compartible y retoma tu estudio.',
      disclaimer:
        'Las insignias son reconocimientos internos. El QR no acredita identidad, estudios ni competencias.',
    },
  };

  const current = configs[section];

  return (
    <SectionWaveHeader
      title={current.title}
      mobileTitle={current.mobileTitle}
      subtitle={current.subtitle}
      disclaimer={current.disclaimer}
      onOpenAIPrecautions={onOpenAIPrecautions}
      onOpenChileanStandards={onOpenChileanStandards}
      onOpenDataProtection={onOpenDataProtection}
      onOpenVisitsCounter={onOpenVisitsCounter}
      showVisitsButton={section === 'perfil'}
    />
  );
};
