/**
 * Configuración de acceso educativo gratuito - PharmaTech Pro
 * Las pasarelas de pago y suscripciones comerciales se encuentran deshabilitadas.
 */

export interface PlanDefinition {
  id: 'student_free';
  name: string;
  badge: string;
  targetAudience: string;
  priceClp: number;
  priceFormatted: string;
  period: string;
  features: string[];
  ctaLabel: string;
  isFree: boolean;
}

export const PAYMENTS_ENABLED = false;

export const PLATFORM_PLANS: { student: PlanDefinition } = {
  student: {
    id: 'student_free',
    name: 'Acceso Educativo Abierto en Farmacia',
    badge: '100% GRATUITO · SIN COBROS NI TARJETAS',
    targetAudience: 'Estudiantes de farmacia, personal en capacitación y personas interesadas en práctica farmacéutica',
    priceClp: 0,
    priceFormatted: '$0 CLP',
    period: 'Acceso educativo gratuito',
    features: [
      'Acceso completo a la Zona de Estudiantes y práctica en Farmacia',
      'Módulos de Buenas Prácticas de Dispensación (BPD)',
      'Flashcards interactivas de farmacología y normativa referencial',
      'Simulacro formativo con escala referencial (1.0 a 7.0)',
      'Glosario Técnico Sanitario referencial (Código Sanitario, D.S. 466, D.S. 404/405)',
      'Perfil de Estudio y Logros Internos de Aprendizaje',
    ],
    ctaLabel: 'Comenzar a Practicar Gratis',
    isFree: true,
  },
};
