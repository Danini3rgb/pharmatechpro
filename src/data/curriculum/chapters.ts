export type Chapter = {
  title: string;
  objectives: string[];
  sections: { heading: string; text: string }[];
  workedExample: string;
  exercise: { question: string; options: [string, string, string]; correct: number; feedback: string };
};

export type Course = { id: string; title: string; semester: number; chapters: Chapter[]; sources: { title: string; url: string }[] };
type Row = [string, string, string, string, string, string, string, string, string, string, string];
export function buildCourse(id: string, title: string, semester: number, sources: Course['sources'], rows: Row[]): Course {
  return { id, title, semester, sources, chapters: rows.map(([title, objective, h1, t1, h2, t2, workedExample, question, answer, wrong1, wrong2]) => ({
    title, objectives: [objective], sections: [{ heading: h1, text: t1 }, { heading: h2, text: t2 }],
    workedExample, exercise: { question, options: [wrong1, answer, wrong2], correct: 1, feedback: answer + '. Revisa la relación explicada en el capítulo y compárala con las otras opciones.' },
  })) };
}

export const SOURCES = {
  pharmacokinetics: { title: 'NCBI · Pharmacokinetics', url: 'https://www.ncbi.nlm.nih.gov/books/NBK557744/' },
  pharmacodynamics: { title: 'NCBI · Pharmacodynamics', url: 'https://www.ncbi.nlm.nih.gov/books/NBK507791/' },
  quality: { title: 'OMS · Control de calidad farmacéutica', url: 'https://www.who.int/publications/m/item/who-good-practices-for-pharmaceutical-quality-control-laboratories' },
  chemistry: { title: 'OpenStax · Chemistry 2e', url: 'https://openstax.org/books/chemistry-2e/pages/preface' },
  anatomy: { title: 'OpenStax · Anatomy and Physiology 2e', url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/preface' },
  pharmacy: { title: 'OMS/FIP · Buenas prácticas de farmacia', url: 'https://www.who.int/docs/default-source/medicines/norms-and-standards/guidelines/distribution/trs961-annex8-fipwhoguidelinesgoodpharmacypractice.pdf' },
  isp: { title: 'ISP Chile · Guías técnicas', url: 'https://www.ispch.gob.cl/anamed/guias-tecnicas-e-instructivos/' },
  law: { title: 'BCN · Código Sanitario', url: 'https://www.bcn.cl/leychile/navegar?idNorma=5595' },
  regulation: { title: 'BCN · D.S. 466', url: 'https://www.bcn.cl/leychile/navegar?idNorma=13613' },
  storage: { title: 'OMS · Almacenamiento y distribución', url: 'https://www.who.int/publications/m/item/trs-1025-annex-7/' },
  safety: { title: 'OMS · Seguridad de la medicación', url: 'https://www.who.int/publications-detail-redirect/WHO-UHC-SDS-2019.10' },
  infection: { title: 'MINSAL · IAAS', url: 'https://www.minsal.cl/infecciones-asociadas-a-la-atencion-en-salud-iaas/' },
  cenco: { title: 'CFT CENCO · Referencia de áreas del Plan Regular', url: 'https://admision.cftcenco.cl/tecnico-de-nivel-superior-en-farmacia/' },
};
