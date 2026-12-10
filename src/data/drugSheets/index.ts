import { ISPDrugSheet, normalizeDrugSheetRegulatoryTraceability } from '../../types/ispDrugSheet';
import { ANALGESICS_AINES_SHEETS } from './analgesicsAines';
import { ANTIMICROBIALS_SHEETS } from './antimicrobials';
import { CARDIOVASCULAR_SHEETS } from './cardiovascular';
import { GASTRO_RESPIRATORY_ALLERGY_SHEETS } from './gastroRespiratoryAllergy';
import { METABOLIC_ENDOCRINE_SHEETS } from './metabolicEndocrine';
import { PSYCHOTROPICS_MENTAL_SHEETS } from './psychotropicsMental';
import { CRITICAL_HOSPITAL_HIGH_RISK_SHEETS } from './criticalHospitalHighRisk';

const RAW_MODULAR_DRUG_SHEETS: ISPDrugSheet[] = [
  ...ANALGESICS_AINES_SHEETS,
  ...ANTIMICROBIALS_SHEETS,
  ...CARDIOVASCULAR_SHEETS,
  ...GASTRO_RESPIRATORY_ALLERGY_SHEETS,
  ...METABOLIC_ENDOCRINE_SHEETS,
  ...PSYCHOTROPICS_MENTAL_SHEETS,
  ...CRITICAL_HOSPITAL_HIGH_RISK_SHEETS,
];

export const ALL_MODULAR_DRUG_SHEETS: ISPDrugSheet[] = RAW_MODULAR_DRUG_SHEETS.map(
  normalizeDrugSheetRegulatoryTraceability
);
