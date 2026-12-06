/**
 * Configuración Centralizada de Redes Sociales y Reels Educativos — PharmaTech Pro
 * 
 * Regla de Integridad:
 * - No inventar identificadores, cuentas ni nombres de usuario no confirmados.
 * - Si `url` es una cadena vacía (""), la interfaz muestra un estado discreto
 *   de "En preparación / Próximamente" y no genera enlaces web rotos.
 * - Para agregar un nuevo Reel o publicación audiovisual, simplemente añade un
 *   nuevo objeto al arreglo `EDUCATIONAL_REELS`.
 */

export interface SocialNetworkAccount {
  id: 'instagram' | 'facebook';
  platformName: string;
  badge: string;
  description: string;
  /** URL oficial verificada. Si está vacía (""), el botón se presenta como 'Próximamente' sin enlace roto */
  url: string;
  /** Nombre público de la cuenta si está disponible; vacío si está pendiente */
  handle?: string;
  statusText: string;
  colorTheme: {
    bgLight: string;
    border: string;
    text: string;
    buttonBg: string;
    buttonHover: string;
  };
}

export interface EducationalReel {
  id: string;
  title: string;
  description: string;
  /** URL original del Reel / publicación en Instagram o Facebook. Vacía si está en producción */
  originalUrl: string;
  /** Tema educativo curricular (BPD, Cadena de Frío, Leyes, Farmacovigilancia, etc.) */
  topic: string;
  /** Fecha de publicación si está disponible (formato DD/MM/AAAA) */
  publishedAt?: string;
  /** Duración aproximada (ej. '60s', '90s') */
  duration?: string;
  /** URL de incrustación compatible (iframe / embed), si está disponible */
  embedUrl?: string;
  /** Estado de la publicación */
  status: 'published' | 'in_production';
}

/**
 * Cuentas oficiales de PharmaTech Pro en Redes Sociales.
 * Las URLs reales se incorporarán aquí una vez aprobadas y publicadas por el titular.
 */
export const OFFICIAL_SOCIAL_NETWORKS: Record<'instagram' | 'facebook', SocialNetworkAccount> = {
  instagram: {
    id: 'instagram',
    platformName: 'Instagram Oficial',
    badge: 'Reels & Cápsulas Clínicas',
    description: 'Cápsulas en video vertical, infografías de Buenas Prácticas de Dispensación y resolución rápida de casos del día para Técnicos en Farmacia.',
    // URL oficial verificada de PharmaTech Pro
    url: 'https://www.instagram.com/pharmatechpro/',
    handle: '@pharmatechpro',
    statusText: 'Canal oficial de PharmaTech Pro',
    colorTheme: {
      bgLight: 'bg-gradient-to-br from-pink-50/60 via-purple-50/40 to-amber-50/50',
      border: 'border-pink-200/80',
      text: 'text-pink-900',
      buttonBg: 'bg-gradient-to-r from-pink-600 via-rose-600 to-purple-600',
      buttonHover: 'hover:from-pink-700 hover:via-rose-700 hover:to-purple-700',
    },
  },
  facebook: {
    id: 'facebook',
    platformName: 'Facebook Oficial',
    badge: 'Comunidad Académica TENS',
    description: 'Comunidad estudiantil, avisos normativos del ISP y MINSAL, talleres y material descargable complementario para técnicos en farmacia.',
    // URL oficial de Facebook provista por el propietario
    url: 'https://www.facebook.com/profile.php?id=61596101935205',
    handle: '',
    statusText: 'Página oficial de Facebook de PharmaTech Pro',
    colorTheme: {
      bgLight: 'bg-blue-50/60',
      border: 'border-blue-200/80',
      text: 'text-blue-900',
      buttonBg: 'bg-blue-600',
      buttonHover: 'hover:bg-blue-700',
    },
  },
};

/**
 * Catálogo inicial de Reels y Cápsulas Educativas PharmaTech.
 * Diseñado para agregar publicaciones manuales con título, descripción, URL original, tema y fecha.
 */
export const EDUCATIONAL_REELS: EducationalReel[] = [
  {
    id: 'reel-bpd-01',
    title: 'Dispensación Responsable: Los 5 Correctos en Farmacia Ambulatoria',
    description: 'Revisión rápida de la verificación obligatoria: paciente, medicamento, dosis, vía y horario conforme a las BPD de la OMS y MINSAL.',
    originalUrl: '',
    topic: 'Buenas Prácticas de Dispensación (BPD)',
    publishedAt: '',
    duration: '60s',
    status: 'in_production',
  },
  {
    id: 'reel-frio-02',
    title: 'Cadena de Frío: ¿Qué hacer ante una excursión térmica?',
    description: 'Manejo del rango de +2 °C a +8 °C para vacunas e insulinas, registro en termohigrómetro y cuarentena inmediata según protocolo institucional.',
    originalUrl: '',
    topic: 'Cadena de Frío & Termosensibles',
    publishedAt: '',
    duration: '75s',
    status: 'in_production',
  },
  {
    id: 'reel-receta-03',
    title: 'Receta Cheque D.S. 405 vs. Receta Retenida D.S. 404',
    description: 'Diferencias clave entre estupefacientes (Lista I) y psicotrópicos (Listas II a IV): foliatura oficial, firma del médico y libro de control.',
    originalUrl: '',
    topic: 'Legislación Farmacéutica (D.S. 404/405)',
    publishedAt: '',
    duration: '90s',
    status: 'in_production',
  },
  {
    id: 'reel-lasa-04',
    title: 'Medicamentos LASA: Técnicas Tall Man Lettering para evitar errores',
    description: 'Cómo diferenciar visualmente pares de alto riesgo como DOPamina / DOBUTamina o Cefazolina / Cefotaxima en el almacenamiento clínico.',
    originalUrl: '',
    topic: 'Seguridad del Paciente & LASA',
    publishedAt: '',
    duration: '60s',
    status: 'in_production',
  },
  {
    id: 'reel-bioeq-05',
    title: 'Franja Amarilla ISP: Todo sobre Bioequivalencia en Chile',
    description: 'Significado sanitario del sello oficial de bioequivalencia, intercambiabilidad aprobada y derechos del paciente en farmacia comunitaria.',
    originalUrl: '',
    topic: 'Bioequivalencia & Calidad ISP',
    publishedAt: '',
    duration: '60s',
    status: 'in_production',
  },
  {
    id: 'reel-fefo-06',
    title: 'Principio FEFO vs. FIFO en Almacenamiento Farmacéutico',
    description: 'Por qué "lo primero que vence es lo primero que sale" salva vidas y previene mermas críticas en farmacias de hospital y consultorio.',
    originalUrl: '',
    topic: 'Gestión de Inventario Asistencial',
    publishedAt: '',
    duration: '45s',
    status: 'in_production',
  },
];

/**
 * Lista de temas educativos disponibles para el filtrado rápido en la interfaz.
 */
export const REEL_TOPICS = [
  'Todos',
  'Buenas Prácticas de Dispensación (BPD)',
  'Cadena de Frío & Termosensibles',
  'Legislación Farmacéutica (D.S. 404/405)',
  'Seguridad del Paciente & LASA',
  'Bioequivalencia & Calidad ISP',
  'Gestión de Inventario Asistencial',
] as const;
