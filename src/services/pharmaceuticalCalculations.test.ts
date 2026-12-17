import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCockcroftGault,
  calculateInfusionRate,
  calculatePediatricDosing,
  CockcroftGaultFactor,
  parseNumericInput,
} from './pharmaceuticalCalculations';

describe('pharmaceuticalCalculations — parseNumericInput', () => {
  it('returns empty string for blank inputs and parses valid numbers including comma decimals', () => {
    assert.equal(parseNumericInput(''), '');
    assert.equal(parseNumericInput('   '), '');
    assert.equal(parseNumericInput(null), '');
    assert.equal(parseNumericInput(undefined), '');
    assert.equal(parseNumericInput('14.5'), 14.5);
    assert.equal(parseNumericInput('14,5'), 14.5);
    assert.equal(parseNumericInput(25), 25);
  });

  it('returns NaN for malformed or overflowing numeric strings so non-finite values are rejected', () => {
    assert.ok(Number.isNaN(parseNumericInput('abc')));
    assert.ok(Number.isNaN(parseNumericInput('1e500')));
  });
});

describe('pharmaceuticalCalculations — Pediatric dosing (mg/kg/día y mg/kg/toma)', () => {
  it('calculates mg/kg/día by multiplying weight and dividing by daily doses, converting mg/5 mL to mg/mL', () => {
    const outcome = calculatePediatricDosing({
      mode: 'mg_kg_day',
      weightKg: 15,
      doseMgPerKg: 40,
      dosesPerDay: 3,
      syrupMgPer5Ml: 250,
      bottleTotalMl: 120,
    });

    assert.equal(outcome.status, 'valid');
    assert.ok(outcome.result);
    assert.equal(outcome.result.concentrationMgPerMl, 50);
    assert.equal(outcome.result.totalDailyMg, 600);
    assert.equal(outcome.result.mgPerDose, 200);
    assert.equal(outcome.result.mlPerDose, 4);
    assert.equal(outcome.result.dailyTotalMl, 12);
    assert.equal(outcome.result.bottleDurationDays, 10);
    assert.equal(outcome.result.isMlPerDoseRounded, false);
    assert.equal(outcome.result.isBottleDurationRounded, false);
  });

  it('calculates mg/kg/toma directly per dose without dividing by frequency and scales daily totals', () => {
    const outcome = calculatePediatricDosing({
      mode: 'mg_kg_dose',
      weightKg: 12,
      doseMgPerKg: 15,
      dosesPerDay: 4,
      syrupMgPer5Ml: 120,
      bottleTotalMl: 100,
    });

    assert.equal(outcome.status, 'valid');
    assert.ok(outcome.result);
    // 12 kg * 15 mg/kg/toma = 180 mg/toma; 120 mg / 5 mL = 24 mg/mL => 7.5 mL/toma
    assert.equal(outcome.result.concentrationMgPerMl, 24);
    assert.equal(outcome.result.mgPerDose, 180);
    assert.equal(outcome.result.mlPerDose, 7.5);
    assert.equal(outcome.result.totalDailyMg, 720);
    assert.equal(outcome.result.dailyTotalMl, 30);
    // 100 / 30 = 3.3333... -> rounded 3.3
    assert.equal(outcome.result.bottleDurationDays, 3.3);
    assert.equal(outcome.result.isBottleDurationRounded, true);
  });

  it('does not enforce arbitrary weight bounds (accepts < 3 kg and > 50 kg when finite and positive)', () => {
    const lowWeight = calculatePediatricDosing({
      mode: 'mg_kg_dose',
      weightKg: 2.5,
      doseMgPerKg: 10,
      dosesPerDay: 2,
      syrupMgPer5Ml: 100,
      bottleTotalMl: 60,
    });
    assert.equal(lowWeight.status, 'valid');
    assert.equal(lowWeight.result?.mgPerDose, 25);
    assert.equal(lowWeight.result?.mlPerDose, 1.3);

    const highWeight = calculatePediatricDosing({
      mode: 'mg_kg_day',
      weightKg: 65,
      doseMgPerKg: 20,
      dosesPerDay: 2,
      syrupMgPer5Ml: 500,
      bottleTotalMl: 150,
    });
    assert.equal(highWeight.status, 'valid');
    assert.equal(highWeight.result?.totalDailyMg, 1300);
    assert.equal(highWeight.result?.mgPerDose, 650);
    assert.equal(highWeight.result?.mlPerDose, 6.5);
  });

  it('returns incomplete when explicit required fields are missing without emitting errors', () => {
    const outcome = calculatePediatricDosing({
      mode: 'mg_kg_day',
      weightKg: '',
      doseMgPerKg: '',
      dosesPerDay: '',
      syrupMgPer5Ml: '',
      bottleTotalMl: '',
    });

    assert.equal(outcome.status, 'incomplete');
    assert.equal(outcome.result, null);
    assert.equal(outcome.invalidMessages.length, 0);
    assert.equal(outcome.missingFields.length, 5);
  });

  it('rejects non-finite, non-positive, and non-integer frequency values', () => {
    const decimalFreq = calculatePediatricDosing({
      mode: 'mg_kg_day',
      weightKg: 14,
      doseMgPerKg: 50,
      dosesPerDay: 2.5,
      syrupMgPer5Ml: 250,
      bottleTotalMl: 120,
    });
    assert.equal(decimalFreq.status, 'invalid');
    assert.equal(decimalFreq.result, null);
    assert.ok(decimalFreq.fieldErrors.dosesPerDay);

    const nonPositiveAndNonFinite = calculatePediatricDosing({
      mode: 'mg_kg_dose',
      weightKg: -5,
      doseMgPerKg: Number.NaN,
      dosesPerDay: 0,
      syrupMgPer5Ml: Number.POSITIVE_INFINITY,
      bottleTotalMl: -10,
    });
    assert.equal(nonPositiveAndNonFinite.status, 'invalid');
    assert.equal(nonPositiveAndNonFinite.result, null);
    assert.ok(nonPositiveAndNonFinite.fieldErrors.weightKg);
    assert.ok(nonPositiveAndNonFinite.fieldErrors.doseMgPerKg);
    assert.ok(nonPositiveAndNonFinite.fieldErrors.dosesPerDay);
    assert.ok(nonPositiveAndNonFinite.fieldErrors.syrupMgPer5Ml);
    assert.ok(nonPositiveAndNonFinite.fieldErrors.bottleTotalMl);
  });
});

describe('pharmaceuticalCalculations — Infusion rate', () => {
  it('calculates exact mL/h and drops/min without rounding flags when exact', () => {
    const outcome = calculateInfusionRate({
      volumeMl: 600,
      hours: 5,
      dropFactorGttPerMl: 20,
    });

    assert.equal(outcome.status, 'valid');
    assert.ok(outcome.result);
    assert.equal(outcome.result.mlPerHour, 120);
    assert.equal(outcome.result.dropsPerMinute, 40);
    assert.equal(outcome.result.isMlPerHourRounded, false);
    assert.equal(outcome.result.isDropsPerMinuteRounded, false);
  });

  it('calculates rounded mL/h and integer-rounded drops/min with explicit rounding disclosure', () => {
    const outcome = calculateInfusionRate({
      volumeMl: 500,
      hours: 6,
      dropFactorGttPerMl: 20,
    });

    assert.equal(outcome.status, 'valid');
    assert.ok(outcome.result);
    // 500 / 6 = 83.3333... -> 83.3 mL/h
    // 83.3333... * 20 / 60 = 27.7777... -> 28 gotas/min
    assert.equal(outcome.result.mlPerHour, 83.3);
    assert.equal(outcome.result.dropsPerMinute, 28);
    assert.equal(outcome.result.isMlPerHourRounded, true);
    assert.equal(outcome.result.isDropsPerMinuteRounded, true);
    assert.match(outcome.result.roundingNote, /redondeado/i);
  });

  it('supports microgotero (60 gtt/mL) and other equipment factors (15 gtt/mL)', () => {
    const micro = calculateInfusionRate({
      volumeMl: 240,
      hours: 4,
      dropFactorGttPerMl: 60,
    });
    assert.equal(micro.status, 'valid');
    assert.equal(micro.result?.mlPerHour, 60);
    assert.equal(micro.result?.dropsPerMinute, 60);

    const set15 = calculateInfusionRate({
      volumeMl: 1000,
      hours: 8,
      dropFactorGttPerMl: 15,
    });
    assert.equal(set15.status, 'valid');
    assert.equal(set15.result?.mlPerHour, 125);
    assert.equal(set15.result?.dropsPerMinute, 31); // 125 * 15 / 60 = 31.25 -> 31
    assert.equal(set15.result?.isDropsPerMinuteRounded, true);
  });

  it('handles incomplete and invalid infusion inputs cleanly', () => {
    const incomplete = calculateInfusionRate({
      volumeMl: 500,
      hours: '',
      dropFactorGttPerMl: '',
    });
    assert.equal(incomplete.status, 'incomplete');
    assert.equal(incomplete.result, null);
    assert.equal(incomplete.missingFields.length, 2);

    const invalid = calculateInfusionRate({
      volumeMl: 0,
      hours: -2,
      dropFactorGttPerMl: Number.NaN,
    });
    assert.equal(invalid.status, 'invalid');
    assert.equal(invalid.result, null);
    assert.ok(invalid.fieldErrors.volumeMl);
    assert.ok(invalid.fieldErrors.hours);
    assert.ok(invalid.fieldErrors.dropFactorGttPerMl);
  });
});

describe('pharmaceuticalCalculations — Cockcroft-Gault (Adults)', () => {
  it('computes mL/min with explicit factor 1.0 and 0.85, exposes limitations, and never converts to dose', () => {
    const male = calculateCockcroftGault({
      ageYears: 68,
      weightKg: 72,
      serumCreatinineMgDl: 1.0,
      classicalFactor: 1.0,
    });
    assert.equal(male.status, 'valid');
    assert.ok(male.result);
    assert.equal(male.result.unit, 'mL/min');
    assert.equal(male.result.clearanceMlMin, 72);
    assert.equal(male.result.classicalFactor, 1.0);
    assert.equal(male.result.autoConvertsToDose, false);
    assert.ok(
      male.result.limitations.some((l) => l.id === 'unstable_creatinine')
    );
    assert.ok(
      male.result.limitations.some((l) => l.id === 'extreme_body_composition')
    );

    const female = calculateCockcroftGault({
      ageYears: 68,
      weightKg: 72,
      serumCreatinineMgDl: 1.0,
      classicalFactor: 0.85,
    });
    assert.equal(female.status, 'valid');
    assert.ok(female.result);
    assert.equal(female.result.clearanceMlMin, 61.2);
    assert.equal(female.result.classicalFactor, 0.85);
    assert.equal(female.result.autoConvertsToDose, false);
  });

  it('rejects missing classical factor, pediatric ages (< 18), non-positive, and non-finite inputs', () => {
    const missingFactor = calculateCockcroftGault({
      ageYears: 50,
      weightKg: 70,
      serumCreatinineMgDl: 1.0,
      classicalFactor: '',
    });
    assert.equal(missingFactor.status, 'incomplete');
    assert.equal(missingFactor.result, null);
    assert.equal(missingFactor.missingFields.length, 1);

    const underage = calculateCockcroftGault({
      ageYears: 16,
      weightKg: 55,
      serumCreatinineMgDl: 0.8,
      classicalFactor: 1.0,
    });
    assert.equal(underage.status, 'invalid');
    assert.ok(underage.fieldErrors.ageYears);

    const invalidInputs = calculateCockcroftGault({
      ageYears: 145,
      weightKg: 0,
      serumCreatinineMgDl: Number.POSITIVE_INFINITY,
      classicalFactor: 0.9 as unknown as CockcroftGaultFactor,
    });
    assert.equal(invalidInputs.status, 'invalid');
    assert.ok(invalidInputs.fieldErrors.ageYears);
    assert.ok(invalidInputs.fieldErrors.weightKg);
    assert.ok(invalidInputs.fieldErrors.serumCreatinineMgDl);
    assert.ok(invalidInputs.fieldErrors.classicalFactor);
  });
});
