export type ISPSaleCondition =
  | 'Venta Directa (VD)'
  | 'Receta Médica Simple (R)'
  | 'Receta Médica Retenida (RR)'
  | 'Receta Médica Retenida con Control de Saldo (RR-CS)'
  | 'Receta Cheque (RCh)';

export interface ISPCriticalInteraction {
  drug: string;
  severity: 'Alta' | 'Moderada' | 'Leve';
  clinicalEffect: string;
  recommendation: string;
}

export interface ISPAdverseReaction {
  frequency: 'Muy frecuente (>10%)' | 'Frecuente (1-10%)' | 'Poco frecuente / Rara (<1%)' | 'Alerta Grave RED-RAM';
  description: string;
}

export interface ISPDrugSheet {
  id: string;
  dci: string; // Denominación Común Internacional (ej. Paracetamol, Amoxicilina)
  tradeNamesChile: string[]; // Marcas comerciales referenciales (requiere verificación en fuente oficial ISP)
  atcCode: string; // Código ATC de referencia (ej. N02BE01)
  pharmacologicalClass: string; // Clase o familia terapéutica
  ispRegistration: string; // Referencia educativa de formato de registro (requiere verificación en ISP)
  saleCondition: ISPSaleCondition; // Condición de venta referencial (por verificar por producto en ISP)
  regulatoryLegalBasis: string; // Marco legal chileno referencial (D.S. 466, D.S. 404, D.S. 405, Ley 20.724)
  isBioequivalent: boolean; // Bandera legacy de catálogo; en UI/PDF sin fuente verificada por producto debe mostrarse "Por verificar"
  isGesAuge: boolean; // Referencia educativa GES / AUGE / APS (requiere verificación oficial vigente)
  therapeuticIndications: string[]; // Indicaciones terapéuticas de referencia educativa
  posologyAdult: string; // Dosis y posología de referencia en adultos
  posologyPediatric: string; // Dosis y consideraciones pediátricas de referencia
  contraindications: string[]; // Contraindicaciones absolutas y de seguridad
  pregnancyLactation: {
    fdaCategory: 'A' | 'B' | 'C' | 'D' | 'X' | 'N/A';
    summary: string;
  };
  criticalInteractions: ISPCriticalInteraction[];
  adverseReactionsRAM: ISPAdverseReaction[];
  storageConditions: {
    temperature: string; // ej. "Menos de 25°C" o "2°C a 8°C"
    isColdChain: boolean; // Si requiere cadena de frío (Norma Técnica 147)
    lightProtection: boolean;
    ispStandardNote: string;
  };
  tensDispensingRole: string[]; // Responsabilidades educativas del TENS según D.S. 466 y BPD
  blackBoxWarning?: string; // Advertencia clínica destacada de referencia
  summaryPearl: string; // Perla rápida de mostrador
  generatedByAI?: boolean;
  createdAt?: string;
  isEducationalMaterial?: boolean;
  regulatoryVerificationStatus?: 'por_verificar' | 'verificado';
  bioequivalenceStatus?: 'Por verificar' | 'Verificado' | 'No aplica / Referencial';
}
