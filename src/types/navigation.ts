export const VALID_TABS = [
  'inicio',
  'estudiantes',
  'lecciones',
  'evaluaciones',
  'biblioteca',
  'herramientas',
  'casos',
  'comunidad',
  'encuesta',
  'perfil',
] as const;

export type TabType = (typeof VALID_TABS)[number];

export type TopNavSectionId =
  | 'inicio'
  | 'academia'
  | 'biblioteca'
  | 'herramientas'
  | 'simuladores'
  | 'comunidad'
  | 'perfil';

export interface TopNavItem {
  id: TopNavSectionId;
  label: string;
  targetTab: TabType;
  hash: string;
  activeTabs: readonly TabType[];
}

export const TOP_NAV_ITEMS: readonly TopNavItem[] = [
  {
    id: 'inicio',
    label: 'Inicio',
    targetTab: 'inicio',
    hash: '#inicio',
    activeTabs: ['inicio'],
  },
  {
    id: 'academia',
    label: 'Academia',
    targetTab: 'estudiantes',
    hash: '#estudiantes',
    activeTabs: ['estudiantes', 'lecciones', 'evaluaciones'],
  },
  {
    id: 'biblioteca',
    label: 'Biblioteca',
    targetTab: 'biblioteca',
    hash: '#biblioteca',
    activeTabs: ['biblioteca'],
  },
  {
    id: 'herramientas',
    label: 'Herramientas',
    targetTab: 'herramientas',
    hash: '#herramientas',
    activeTabs: ['herramientas'],
  },
  {
    id: 'simuladores',
    label: 'Simuladores',
    targetTab: 'casos',
    hash: '#casos',
    activeTabs: ['casos'],
  },
  {
    id: 'comunidad',
    label: 'Comunidad',
    targetTab: 'comunidad',
    hash: '#comunidad',
    activeTabs: ['comunidad', 'encuesta'],
  },
  {
    id: 'perfil',
    label: 'Perfil',
    targetTab: 'perfil',
    hash: '#perfil',
    activeTabs: ['perfil'],
  },
] as const;

export function parseHashToTab(hash: string): TabType {
  const normalized = hash.trim().replace(/^#/, '').trim().toLowerCase() as TabType;
  return VALID_TABS.includes(normalized) ? normalized : 'inicio';
}

export function isTopNavItemActive(item: TopNavItem, activeTab: TabType): boolean {
  return item.activeTabs.includes(activeTab);
}
