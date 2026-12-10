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
  tradeNamesChile: string[]; // Marcas comerciales heredadas/referenciales; solo se muestran si el producto tiene verificación oficial
  atcCode: string; // Código ATC de referencia (ej. N02BE01)
  pharmacologicalClass: string; // Clase o familia terapéutica
  ispRegistration: string; // Campo heredado de catálogo; no se muestra como comprobado sin fuente oficial y fecha de consulta
  saleCondition: ISPSaleCondition; // Condición de venta heredada; sin fuente verificada por producto se muestra "Por verificar"
  regulatoryLegalBasis: string; // Marco legal referencial; sin verificación del producto no se muestra como dato confirmado
  isBioequivalent: boolean; // Dato heredado de catálogo (no constituye prueba ni verificación oficial por producto)
  isGesAuge: boolean; // Dato heredado de catálogo; sin verificación oficial vigente se muestra "Por verificar"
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
  regulatorySourceName?: string; // Nombre de la fuente oficial directa consultada para este producto
  regulatorySourceUrl?: string; // URL o identificador oficial directo del producto consultado
  regulatoryVerifiedAt?: string; // Fecha de consulta de la fuente oficial (YYYY-MM-DD)
  bioequivalenceStatus?: 'Por verificar' | 'Verificado' | 'No aplica / Referencial';
  clinicalReferenceSources?: ClinicalReferenceSource[]; // Fuentes clínicas o alertas oficiales consultadas para el contenido educativo
}

export interface ClinicalReferenceSource {
  name: string;
  url: string;
  consultedAt: string; // YYYY-MM-DD
}

export interface DrugRegulatoryDisplay {
  isVerified: boolean;
  statusLabel: 'Verificado' | 'Por verificar';
  ispRegistration: string;
  saleCondition: string;
  bioequivalence: string;
  gesCoverage: string;
  tradeNames: string;
  legalBasis: string;
  sourceLabel: string;
  sourceUrl: string | null;
  verifiedAt: string;
}

/**
 * Un registro solo se considera verificado si declara estado `'verificado'`
 * y cuenta además con fuente oficial directa y fecha de consulta documentadas.
 */
export function isProductRegulatoryVerified(
  sheet?: Pick<
    ISPDrugSheet,
    'regulatoryVerificationStatus' | 'regulatorySourceUrl' | 'regulatoryVerifiedAt'
  > | null
): boolean {
  return Boolean(
    sheet &&
      sheet.regulatoryVerificationStatus === 'verificado' &&
      sheet.regulatorySourceUrl?.trim() &&
      sheet.regulatoryVerifiedAt?.trim()
  );
}

/**
 * Normaliza la trazabilidad regulatoria de una ficha del catálogo sin alterar
 * información clínica (posologías, indicaciones, contraindicaciones ni recomendaciones).
 */
export function normalizeDrugSheetRegulatoryTraceability(sheet: ISPDrugSheet): ISPDrugSheet {
  const isVerified = isProductRegulatoryVerified(sheet);
  const sourceName = sheet.regulatorySourceName?.trim() || undefined;
  const sourceUrl = sheet.regulatorySourceUrl?.trim() || undefined;
  const verifiedAt = sheet.regulatoryVerifiedAt?.trim() || undefined;

  return {
    ...sheet,
    isEducationalMaterial: sheet.isEducationalMaterial ?? true,
    regulatoryVerificationStatus: isVerified ? 'verificado' : 'por_verificar',
    regulatorySourceName: isVerified ? sourceName : undefined,
    regulatorySourceUrl: isVerified ? sourceUrl : undefined,
    regulatoryVerifiedAt: isVerified ? verifiedAt : undefined,
    bioequivalenceStatus: isVerified
      ? sheet.isBioequivalent
        ? 'Verificado'
        : 'No aplica / Referencial'
      : 'Por verificar',
  };
}

/**
 * Proyección segura para cualquier vista, texto copiado, vista previa, impresión o PDF.
 * Cuando el producto no cuenta con verificación oficial directa y fecha de consulta,
 * devuelve exclusivamente "Por verificar" sin exponer valores regulatorios sin comprobar.
 */
export function getDrugSheetRegulatoryDisplay(sheet: ISPDrugSheet): DrugRegulatoryDisplay {
  const isVerified = isProductRegulatoryVerified(sheet);
  if (!isVerified) {
    return {
      isVerified: false,
      statusLabel: 'Por verificar',
      ispRegistration: 'Por verificar',
      saleCondition: 'Por verificar',
      bioequivalence: 'Por verificar',
      gesCoverage: 'Por verificar',
      tradeNames: 'Por verificar',
      legalBasis: 'Por verificar',
      sourceLabel: 'Por verificar',
      sourceUrl: null,
      verifiedAt: 'Por verificar',
    };
  }

  const sourceName = sheet.regulatorySourceName?.trim();
  const sourceUrl = sheet.regulatorySourceUrl!.trim();

  return {
    isVerified: true,
    statusLabel: 'Verificado',
    ispRegistration: sheet.ispRegistration,
    saleCondition: sheet.saleCondition,
    bioequivalence: sheet.isBioequivalent ? 'Verificada (Franja Amarilla)' : 'Sin bioequivalencia verificada',
    gesCoverage: sheet.isGesAuge ? 'Cobertura GES / AUGE' : 'Sin cobertura GES registrada',
    tradeNames: sheet.tradeNamesChile.length > 0 ? sheet.tradeNamesChile.join(', ') : 'Por verificar',
    legalBasis: sheet.regulatoryLegalBasis,
    sourceLabel: sourceName ? `${sourceName} (${sourceUrl})` : sourceUrl,
    sourceUrl,
    verifiedAt: sheet.regulatoryVerifiedAt!.trim(),
  };
}
