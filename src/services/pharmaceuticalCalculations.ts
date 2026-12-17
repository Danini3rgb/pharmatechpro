export type PediatricDosingMode = 'mg_kg_day' | 'mg_kg_dose';

export type NumericInputValue = number | '' | null | undefined;

export interface FieldValidationIssue {
  field: string;
  kind: 'missing' | 'invalid';
  message: string;
}

export interface PediatricDosingInput {
  mode: PediatricDosingMode;
  weightKg: NumericInputValue;
  doseMgPerKg: NumericInputValue;
  dosesPerDay: NumericInputValue;
  syrupMgPer5Ml: NumericInputValue;
  bottleTotalMl: NumericInputValue;
}

export interface PediatricDosingResult {
  mode: PediatricDosingMode;
  weightKg: number;
  doseMgPerKg: number;
  dosesPerDay: number;
  syrupMgPer5Ml: number;
  bottleTotalMl: number;
  concentrationMgPerMl: number;
  rawTotalDailyMg: number;
  totalDailyMg: number;
  isTotalDailyMgRounded: boolean;
  rawMgPerDose: number;
  mgPerDose: number;
  isMgPerDoseRounded: boolean;
  rawMlPerDose: number;
  mlPerDose: number;
  isMlPerDoseRounded: boolean;
  rawDailyTotalMl: number;
  dailyTotalMl: number;
  isDailyTotalMlRounded: boolean;
  rawBottleDurationDays: number;
  bottleDurationDays: number;
  isBottleDurationRounded: boolean;
}

export interface CalculationOutcome<T> {
  status: 'incomplete' | 'invalid' | 'valid';
  result: T | null;
  issues: FieldValidationIssue[];
  missingFields: string[];
  invalidMessages: string[];
  fieldErrors: Record<string, string>;
}

export interface InfusionRateInput {
  volumeMl: NumericInputValue;
  hours: NumericInputValue;
  dropFactorGttPerMl: NumericInputValue;
}

export interface InfusionRateResult {
  volumeMl: number;
  hours: number;
  dropFactorGttPerMl: number;
  rawMlPerHour: number;
  mlPerHour: number;
  isMlPerHourRounded: boolean;
  rawDropsPerMinute: number;
  dropsPerMinute: number;
  isDropsPerMinuteRounded: boolean;
  roundingNote: string;
}

export type CockcroftGaultFactor = 1.0 | 0.85;

export interface CockcroftGaultInput {
  ageYears: NumericInputValue;
  weightKg: NumericInputValue;
  serumCreatinineMgDl: NumericInputValue;
  classicalFactor: CockcroftGaultFactor | '' | null | undefined;
}

export interface CockcroftGaultLimitation {
  id: 'unstable_creatinine' | 'extreme_body_composition' | 'not_standardized_egfr';
  title: string;
  description: string;
}

export interface CockcroftGaultResult {
  ageYears: number;
  weightKg: number;
  serumCreatinineMgDl: number;
  classicalFactor: CockcroftGaultFactor;
  rawClearanceMlMin: number;
  clearanceMlMin: number;
  isRounded: boolean;
  unit: 'mL/min';
  autoConvertsToDose: false;
  limitations: CockcroftGaultLimitation[];
}

export const COCKCROFT_GAULT_LIMITATIONS: readonly CockcroftGaultLimitation[] = [
  {
    id: 'unstable_creatinine',
    title: 'Creatinina sérica inestable (LRA / estado no estacionario)',
    description:
      'La ecuación de Cockcroft-Gault asume función renal y creatinina sérica estables. En lesión renal aguda (LRA/AKI), sepsis o cambios rápidos de la filtración glomerular, la creatinina sérica presenta retraso diagnóstico y el resultado en mL/min no es fiable.',
  },
  {
    id: 'extreme_body_composition',
    title: 'Composición corporal extrema (obesidad, sarcopenia, edema o ascitis)',
    description:
      'En personas con obesidad marcada, desnutrición, sarcopenia severa, caquexia, amputaciones o sobrecarga hídrica (edema/ascitis), el peso corporal real y la creatinina sérica pueden sobreestimar o distorsionar de forma relevante la depuración estimada.',
  },
  {
    id: 'not_standardized_egfr',
    title: 'Sin conversión automática a dosis ni equivalencia con TFGe',
    description:
      'El resultado expresado en mL/min no se convierte automáticamente en una dosis farmacológica ni reemplaza la TFGe estandarizada (mL/min/1,73 m²). Cualquier ajuste posológico requiere validación clínica independiente y revisión de la ficha técnica oficial.',
  },
];

function isMissingInput(value: unknown): boolean {
  return value === '' || value === null || value === undefined;
}

function roundToDecimals(value: number, decimals: number): number {
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

function differsAfterRounding(raw: number, rounded: number): boolean {
  return Math.abs(raw - rounded) > 1e-6;
}

function buildOutcome<T>(
  issues: FieldValidationIssue[],
  compute: () => T
): CalculationOutcome<T> {
  const missingFields: string[] = [];
  const invalidMessages: string[] = [];
  const fieldErrors: Record<string, string> = {};

  for (const issue of issues) {
    if (issue.kind === 'missing') {
      missingFields.push(issue.message);
    } else {
      invalidMessages.push(issue.message);
      fieldErrors[issue.field] = issue.message;
    }
  }

  if (invalidMessages.length > 0) {
    return {
      status: 'invalid',
      result: null,
      issues,
      missingFields,
      invalidMessages,
      fieldErrors,
    };
  }

  if (missingFields.length > 0) {
    return {
      status: 'incomplete',
      result: null,
      issues,
      missingFields,
      invalidMessages,
      fieldErrors,
    };
  }

  return {
    status: 'valid',
    result: compute(),
    issues: [],
    missingFields: [],
    invalidMessages: [],
    fieldErrors: {},
  };
}

function validatePositiveFiniteNumber(
  value: NumericInputValue,
  field: string,
  label: string,
  unit: string,
  issues: FieldValidationIssue[],
  options?: { requireInteger?: boolean }
): value is number {
  if (isMissingInput(value)) {
    issues.push({
      field,
      kind: 'missing',
      message: `${label} (${unit})`,
    });
    return false;
  }

  if (typeof value !== 'number' || !Number.isFinite(value)) {
    issues.push({
      field,
      kind: 'invalid',
      message: `${label}: debe ser un número finito válido en ${unit}.`,
    });
    return false;
  }

  if (value <= 0) {
    issues.push({
      field,
      kind: 'invalid',
      message: `${label}: debe ser mayor a 0 ${unit}.`,
    });
    return false;
  }

  if (options?.requireInteger && !Number.isInteger(value)) {
    issues.push({
      field,
      kind: 'invalid',
      message: `${label}: debe ser un número entero positivo en ${unit} (ej. 1, 2, 3, 4).`,
    });
    return false;
  }

  return true;
}

export function calculatePediatricDosing(
  input: PediatricDosingInput
): CalculationOutcome<PediatricDosingResult> {
  const issues: FieldValidationIssue[] = [];

  if (input.mode !== 'mg_kg_day' && input.mode !== 'mg_kg_dose') {
    issues.push({
      field: 'mode',
      kind: 'invalid',
      message: 'Modalidad posológica inválida: seleccione mg/kg/día o mg/kg/toma.',
    });
  }

  const hasWeight = validatePositiveFiniteNumber(
    input.weightKg,
    'weightKg',
    'Peso corporal',
    'kg',
    issues
  );

  const doseLabel =
    input.mode === 'mg_kg_day' ? 'Dosis diaria total' : 'Dosis por toma';
  const doseUnit = input.mode === 'mg_kg_day' ? 'mg/kg/día' : 'mg/kg/toma';
  const hasDose = validatePositiveFiniteNumber(
    input.doseMgPerKg,
    'doseMgPerKg',
    doseLabel,
    doseUnit,
    issues
  );

  const hasFrequency = validatePositiveFiniteNumber(
    input.dosesPerDay,
    'dosesPerDay',
    'Frecuencia diaria',
    'tomas/día',
    issues,
    { requireInteger: true }
  );

  const hasConcentration = validatePositiveFiniteNumber(
    input.syrupMgPer5Ml,
    'syrupMgPer5Ml',
    'Concentración del preparado',
    'mg/5 mL',
    issues
  );

  const hasBottleVolume = validatePositiveFiniteNumber(
    input.bottleTotalMl,
    'bottleTotalMl',
    'Volumen final del frasco',
    'mL',
    issues
  );

  return buildOutcome(issues, () => {
    const weightKg = hasWeight ? (input.weightKg as number) : 0;
    const doseMgPerKg = hasDose ? (input.doseMgPerKg as number) : 0;
    const dosesPerDay = hasFrequency ? (input.dosesPerDay as number) : 1;
    const syrupMgPer5Ml = hasConcentration ? (input.syrupMgPer5Ml as number) : 0;
    const bottleTotalMl = hasBottleVolume ? (input.bottleTotalMl as number) : 0;

    const concentrationMgPerMl = syrupMgPer5Ml / 5;

    let rawTotalDailyMg: number;
    let rawMgPerDose: number;

    if (input.mode === 'mg_kg_day') {
      rawTotalDailyMg = weightKg * doseMgPerKg;
      rawMgPerDose = rawTotalDailyMg / dosesPerDay;
    } else {
      rawMgPerDose = weightKg * doseMgPerKg;
      rawTotalDailyMg = rawMgPerDose * dosesPerDay;
    }

    const rawMlPerDose = rawMgPerDose / concentrationMgPerMl;
    const rawDailyTotalMl = rawTotalDailyMg / concentrationMgPerMl;
    const rawBottleDurationDays = bottleTotalMl / rawDailyTotalMl;

    const totalDailyMg = roundToDecimals(rawTotalDailyMg, 1);
    const mgPerDose = roundToDecimals(rawMgPerDose, 1);
    const mlPerDose = roundToDecimals(rawMlPerDose, 1);
    const dailyTotalMl = roundToDecimals(rawDailyTotalMl, 1);
    const bottleDurationDays = roundToDecimals(rawBottleDurationDays, 1);

    return {
      mode: input.mode,
      weightKg,
      doseMgPerKg,
      dosesPerDay,
      syrupMgPer5Ml,
      bottleTotalMl,
      concentrationMgPerMl,
      rawTotalDailyMg,
      totalDailyMg,
      isTotalDailyMgRounded: differsAfterRounding(rawTotalDailyMg, totalDailyMg),
      rawMgPerDose,
      mgPerDose,
      isMgPerDoseRounded: differsAfterRounding(rawMgPerDose, mgPerDose),
      rawMlPerDose,
      mlPerDose,
      isMlPerDoseRounded: differsAfterRounding(rawMlPerDose, mlPerDose),
      rawDailyTotalMl,
      dailyTotalMl,
      isDailyTotalMlRounded: differsAfterRounding(rawDailyTotalMl, dailyTotalMl),
      rawBottleDurationDays,
      bottleDurationDays,
      isBottleDurationRounded: differsAfterRounding(
        rawBottleDurationDays,
        bottleDurationDays
      ),
    };
  });
}

export function calculateInfusionRate(
  input: InfusionRateInput
): CalculationOutcome<InfusionRateResult> {
  const issues: FieldValidationIssue[] = [];

  const hasVolume = validatePositiveFiniteNumber(
    input.volumeMl,
    'volumeMl',
    'Volumen total',
    'mL',
    issues
  );
  const hasHours = validatePositiveFiniteNumber(
    input.hours,
    'hours',
    'Tiempo de infusión',
    'horas',
    issues
  );
  const hasDropFactor = validatePositiveFiniteNumber(
    input.dropFactorGttPerMl,
    'dropFactorGttPerMl',
    'Factor del equipo',
    'gotas/mL',
    issues
  );

  return buildOutcome(issues, () => {
    const volumeMl = hasVolume ? (input.volumeMl as number) : 0;
    const hours = hasHours ? (input.hours as number) : 1;
    const dropFactorGttPerMl = hasDropFactor
      ? (input.dropFactorGttPerMl as number)
      : 1;

    const rawMlPerHour = volumeMl / hours;
    const rawDropsPerMinute = (rawMlPerHour * dropFactorGttPerMl) / 60;

    const mlPerHour = roundToDecimals(rawMlPerHour, 1);
    const dropsPerMinute = Math.round(rawDropsPerMinute);

    const isMlPerHourRounded = differsAfterRounding(rawMlPerHour, mlPerHour);
    const isDropsPerMinuteRounded = differsAfterRounding(
      rawDropsPerMinute,
      dropsPerMinute
    );

    const roundingParts: string[] = [];
    if (isDropsPerMinuteRounded) {
      roundingParts.push(
        `gotas/min redondeado al entero más cercano (${rawDropsPerMinute.toFixed(2)} → ${dropsPerMinute} gotas/min)`
      );
    } else {
      roundingParts.push(`gotas/min exacto (${dropsPerMinute} gotas/min)`);
    }

    if (isMlPerHourRounded) {
      roundingParts.push(
        `mL/h redondeado a 1 decimal (${rawMlPerHour.toFixed(3)} → ${mlPerHour} mL/h)`
      );
    } else {
      roundingParts.push(`mL/h exacto (${mlPerHour} mL/h)`);
    }

    return {
      volumeMl,
      hours,
      dropFactorGttPerMl,
      rawMlPerHour,
      mlPerHour,
      isMlPerHourRounded,
      rawDropsPerMinute,
      dropsPerMinute,
      isDropsPerMinuteRounded,
      roundingNote: roundingParts.join(' · '),
    };
  });
}

export function calculateCockcroftGault(
  input: CockcroftGaultInput
): CalculationOutcome<CockcroftGaultResult> {
  const issues: FieldValidationIssue[] = [];

  const hasAgeBase = validatePositiveFiniteNumber(
    input.ageYears,
    'ageYears',
    'Edad adulta',
    'años',
    issues
  );
  if (hasAgeBase && (input.ageYears as number) < 18) {
    issues.push({
      field: 'ageYears',
      kind: 'invalid',
      message:
        'Edad adulta: Cockcroft-Gault aplica exclusivamente a personas adultas (≥ 18 años).',
    });
  } else if (hasAgeBase && (input.ageYears as number) >= 140) {
    issues.push({
      field: 'ageYears',
      kind: 'invalid',
      message:
        'Edad adulta: debe ser menor a 140 años para mantener válido el término (140 - edad) de la ecuación clásica.',
    });
  }

  const hasWeight = validatePositiveFiniteNumber(
    input.weightKg,
    'weightKg',
    'Peso corporal',
    'kg',
    issues
  );

  const hasCreatinine = validatePositiveFiniteNumber(
    input.serumCreatinineMgDl,
    'serumCreatinineMgDl',
    'Creatinina sérica',
    'mg/dL',
    issues
  );

  if (isMissingInput(input.classicalFactor)) {
    issues.push({
      field: 'classicalFactor',
      kind: 'missing',
      message: 'Factor de la ecuación clásica (1,0 o 0,85)',
    });
  } else if (input.classicalFactor !== 1.0 && input.classicalFactor !== 0.85) {
    issues.push({
      field: 'classicalFactor',
      kind: 'invalid',
      message:
        'Factor de ecuación clásico inválido: seleccione 1,0 (sexo masculino) o 0,85 (sexo femenino).',
    });
  }

  return buildOutcome(issues, () => {
    const ageYears = input.ageYears as number;
    const weightKg = hasWeight ? (input.weightKg as number) : 0;
    const serumCreatinineMgDl = hasCreatinine
      ? (input.serumCreatinineMgDl as number)
      : 1;
    const classicalFactor = input.classicalFactor as CockcroftGaultFactor;

    const rawClearanceMlMin =
      (((140 - ageYears) * weightKg) / (72 * serumCreatinineMgDl)) *
      classicalFactor;
    const clearanceMlMin = roundToDecimals(rawClearanceMlMin, 1);

    return {
      ageYears,
      weightKg,
      serumCreatinineMgDl,
      classicalFactor,
      rawClearanceMlMin,
      clearanceMlMin,
      isRounded: differsAfterRounding(rawClearanceMlMin, clearanceMlMin),
      unit: 'mL/min',
      autoConvertsToDose: false,
      limitations: [...COCKCROFT_GAULT_LIMITATIONS],
    };
  });
}

export function parseNumericInput(
  raw: string | number | null | undefined
): NumericInputValue {
  if (raw === null || raw === undefined) return '';
  if (typeof raw === 'number') return raw;
  const trimmed = raw.trim();
  if (trimmed === '') return '';
  const normalized = trimmed.replace(',', '.');
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : Number.NaN;
}

export function formatExactDecimal(value: number, maxDecimals = 4): string {
  if (!Number.isFinite(value)) return '—';
  return Number(value.toFixed(maxDecimals)).toString();
}
