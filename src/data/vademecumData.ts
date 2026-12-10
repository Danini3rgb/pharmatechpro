import { DrugItem, LasaComparisonPair } from '../types/pharmacy';
import { getDrugSheetRegulatoryDisplay } from '../types/ispDrugSheet';
import { ISP_ESSENTIAL_DRUGS } from './ispEssentialDrugs';

/**
 * Vademécum Clínico Educativo para Técnicos en Farmacia (TENS) — Material educativo independiente · No oficial
 * Registros sanitarios, marcas comerciales, condición de venta, cobertura GES y bioequivalencia sin fuente oficial
 * verificada y fecha de consulta se presentan como "Por verificar" (ISP / MINSAL / BCN).
 */
export const VADEMECUM_DRUGS: DrugItem[] = ISP_ESSENTIAL_DRUGS.map((isp) => {
  const regDisplay = getDrugSheetRegulatoryDisplay(isp);

  let condicionVenta: 'Venta Directa (VD)' | 'Receta Médica (R)' | 'Receta Retenida (RR)' | 'Receta Cheque (RCh)' | 'Por verificar' = 'Por verificar';
  if (regDisplay.isVerified) {
    condicionVenta = 'Receta Médica (R)';
    if (isp.saleCondition === 'Venta Directa (VD)') {
      condicionVenta = 'Venta Directa (VD)';
    } else if (isp.saleCondition.includes('Retenida')) {
      condicionVenta = 'Receta Retenida (RR)';
    } else if (isp.saleCondition.includes('Cheque')) {
      condicionVenta = 'Receta Cheque (RCh)';
    }
  }

  let route = 'Oral';
  const posologyLower = isp.posologyAdult.toLowerCase();
  if (posologyLower.includes('inhal')) {
    route = 'Inhalatoria';
  } else if (posologyLower.includes('iv') || posologyLower.includes('im') || posologyLower.includes('subcután')) {
    route = 'Parenteral (IV / IM / SC)';
  } else if (posologyLower.includes('oftálm') || posologyLower.includes('gotas oftálmicas')) {
    route = 'Oftálmica';
  } else if (posologyLower.includes('tópic') || posologyLower.includes('gel')) {
    route = 'Tópica';
  }

  return {
    id: isp.id,
    name: isp.dci,
    commercialName: regDisplay.tradeNames,
    family: isp.pharmacologicalClass,
    therapeuticClass: isp.atcCode,
    standardDose: isp.posologyAdult,
    route,
    dispensingAdvice: isp.tensDispensingRole.join(' '),
    storage: isp.storageConditions.temperature,
    blackBoxWarning: isp.blackBoxWarning,
    majorInteractionsWith: isp.criticalInteractions.map((i) => `${i.drug} (${i.clinicalEffect})`),
    condicionVentaChile: condicionVenta,
    bioequivalenteIsp: regDisplay.isVerified ? isp.isBioequivalent : false,
    bioequivalenteStatus: regDisplay.isVerified && isp.isBioequivalent ? 'Verificado' : 'Por verificar',
    gesStatus: regDisplay.isVerified ? (isp.isGesAuge ? 'Verificado' : 'No aplica') : 'Por verificar',
    regulatoryVerified: regDisplay.isVerified,
    regulatoryVerificationStatus: regDisplay.isVerified ? 'verificado' : 'por_verificar',
    regulatorySourceName: isp.regulatorySourceName,
    regulatorySourceUrl: isp.regulatorySourceUrl,
    regulatoryVerifiedAt: isp.regulatoryVerifiedAt,
    registroIsp: regDisplay.ispRegistration,
  };
});

export const LASA_PAIRS: LasaComparisonPair[] = [
  {
    id: 'lasa-1',
    nameA: 'Hidroxizina',
    tallManA: 'hidrOXIzina',
    indicationA: 'Antihistamínico H1 sedante, prurito y ansiedad leve',
    riskA: 'Sedación y efectos anticolinérgicos',
    nameB: 'Hidralazina',
    tallManB: 'hidralAZINA',
    indicationB: 'Antihipertensivo vasodilatador arteriolar directo',
    riskB: 'Hipotensión severa, taquicardia refleja y síncope',
    confusionMechanism: 'Prefijo y sufijo casi idénticos en receta médica manuscrita o en software de farmacia chilena.',
    preventionTip: 'Separar en gavetas distintas con alerta visual roja en el casillero: "ALERTA LASA: hidrOXIzina vs hidralAZINA".',
  },
  {
    id: 'lasa-2',
    nameA: 'Prednisona',
    tallManA: 'predniSONA',
    indicationA: 'Corticoide oral de acción intermedia (profármaco metabolizado a prednisolona)',
    riskA: 'Potencia relativa 1:1, requiere conversión hepática',
    nameB: 'Prednisolona',
    tallManB: 'prednisoLONA',
    indicationB: 'Corticoide activo de elección en formulaciones líquidas pediátricas',
    riskB: 'Dosis pediátricas líquidas frecuentemente confundidas',
    confusionMechanism: 'Nombres extremadamente similares y misma indicación antiinflamatoria, pero concentraciones comerciales distintas.',
    preventionTip: 'Doble chequeo de la concentración prescrita y la forma farmacéutica.',
  },
  {
    id: 'lasa-3',
    nameA: 'Dopamina',
    tallManA: 'dopAMINA',
    indicationA: 'Inotrópico y vasopresor adrenérgico usado en shock circulatorio',
    riskA: 'Vasoconstricción periférica y arritmias graves si se confunde la velocidad',
    nameB: 'Dobutamina',
    tallManB: 'dobutAMINA',
    indicationB: 'Inotrópico positivo predominantemente beta-1 en insuficiencia cardíaca aguda',
    riskB: 'Vasodilatación relativa y taquiarritmias',
    confusionMechanism: 'Ampollas de vidrio idénticas en carros de paro y stock de UPC hospitalaria chilena.',
    preventionTip: 'Almacenar en gavetas diferenciadas por color en farmacia hospitalaria y usar bomba programada con biblioteca de fármacos.',
  },
  {
    id: 'lasa-4',
    nameA: 'Clorpropamida',
    tallManA: 'clorproPAMIDA',
    indicationA: 'Hipoglucemiante oral (sulfonilurea para diabetes)',
    riskA: 'Hipoglucemia prolongada y grave si se administra por error',
    nameB: 'Clorpromazina',
    tallManB: 'clorproMAZINA',
    indicationB: 'Antipsicótico neuroléptico para psicosis y vómitos rebeldes',
    riskB: 'Sedación profunda, síntomas extrapiramidales y shock hipotensivo',
    confusionMechanism: 'Fácilmente confundible en recetas manuscritas de médicos de atención primaria (CESFAM/SAPU).',
    preventionTip: 'Validar siempre la indicación clínica en el carnet o historial del paciente antes de la entrega.',
  },
];
