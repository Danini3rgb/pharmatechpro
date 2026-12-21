import { test } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { UNIVERSITY_SEMESTERS } from './quimicaFarmaciaTrack';
import { QF502_UNITS, QF502_FINAL_EXAM } from './qf502EspectroscopiaHeterociclos';
import {
  BASE_PRESETS,
  CHROMOPHORES,
  HETEROCYCLES,
  IR_PROFILES,
  MS_PROFILES,
  NMR_PROFILES,
  computeBeerLambert,
  computeIntegrationRatio,
  computeNitrogenRule,
  computeProtonation,
} from './spectroHeteroVisuals';
import { StudyLesson } from '../../components/StudyLesson';
import { UniversityPharmacyTrack } from '../../components/UniversityPharmacyTrack';

test('QF-502 se preserva desarrollado junto con las 18 asignaturas previas dentro de las 41 del plan', () => {
  const all = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects);
  assert.equal(all.length, 41);

  const developedCodes = new Set(
    all.filter(s => s.status === 'desarrollado').map(s => s.code),
  );
  for (const code of [
    'QF-101',
    'QF-102',
    'QF-103',
    'QF-104',
    'QF-201',
    'QF-202',
    'QF-203',
    'QF-204',
    'QF-301',
    'QF-302',
    'QF-303',
    'QF-304',
    'QF-401',
    'QF-402',
    'QF-403',
    'QF-404',
    'QF-501',
    'QF-502',
    'QF-801',
  ]) {
    assert.ok(developedCodes.has(code), `${code} debe permanecer desarrollada`);
  }

  const indexOnly = all.filter(s => s.status === 'indice');
  assert.equal(developedCodes.size + indexOnly.length, 41);
  assert.ok(developedCodes.size >= 19);
});

test('QF-502 cubre 16 semanas en 4 unidades, 8 capítulos completos, 6 recursos interactivos y renderiza sin errores', () => {
  const qf502 = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects).find(s => s.code === 'QF-502');
  assert.ok(qf502, 'QF-502 debe existir');
  assert.equal(qf502.title, 'Análisis Espectroscópico y Heterociclos');
  assert.equal(qf502.area, 'Química Orgánica');
  assert.equal(qf502.status, 'desarrollado');
  assert.equal(qf502.units?.length, 4);
  assert.equal(qf502.finalExam?.length, 12);

  const expectedWeeks = ['Semanas 1–4', 'Semanas 5–8', 'Semanas 9–12', 'Semanas 13–16'];
  const expectedVisuals: Record<string, string> = {
    '1-0': 'heterocycle_aromaticity',
    '1-1': 'heterocycle_protonation',
    '3-0': 'ir_simulated_bands',
    '3-1': 'ms_isotope_pattern',
    '4-0': 'nmr_simulated_spectrum',
    '4-1': 'uv_vis_beer_lambert',
  };
  const summaries = new Set<string>();
  const caseTitles = new Set<string>();
  let totalChapters = 0;

  for (let i = 0; i < QF502_UNITS.length; i++) {
    const u = QF502_UNITS[i];
    assert.equal(u.unitNumber, i + 1);
    assert.equal(u.weeks, expectedWeeks[i]);
    assert.equal(u.chapters.length, 2);

    for (let c = 0; c < u.chapters.length; c++) {
      const ch = u.chapters[c];
      const l = ch.lesson;
      assert.ok(l.goal.length >= 40, ch.title);
      assert.ok(l.sections.length >= 2, ch.title);
      assert.ok(l.table && l.table.rows.length >= 4, `Tabla en ${ch.title}`);
      assert.ok(l.examples.length >= 2, `Ejemplos en ${ch.title}`);
      assert.ok(l.applicationCase?.title, `Caso en ${ch.title}`);
      assert.ok((l.commonErrors?.length ?? 0) >= 3, `Errores en ${ch.title}`);
      assert.ok(l.practice.length >= 3, `Ejercicios en ${ch.title}`);
      assert.ok((l.unitSummary?.length ?? 0) >= 60, `Resumen en ${ch.title}`);
      assert.ok(l.sources.length >= 2, `Fuentes en ${ch.title}`);
      assert.ok(
        l.sources.every(([, url]) => url.startsWith('https://') && !url.includes('vertexaisearch')),
        `URL verificable directa en ${ch.title}`,
      );

      assert.ok(!summaries.has(l.unitSummary!), `Resumen duplicado en ${ch.title}`);
      assert.ok(!caseTitles.has(l.applicationCase!.title), `Caso duplicado en ${ch.title}`);
      summaries.add(l.unitSummary!);
      caseTitles.add(l.applicationCase!.title);

      const html = renderToStaticMarkup(
        <StudyLesson lesson={l} prefix={`qf502-u${u.unitNumber}-c${totalChapters}-`} />,
      );
      assert.ok(
        html.includes('Caso de aplicación') &&
          html.includes('Errores frecuentes y cómo reconocerlos') &&
          html.includes('Resumen de aprendizaje'),
        `Secciones obligatorias renderizadas en ${ch.title}`,
      );

      const key = `${u.unitNumber}-${c}`;
      if (expectedVisuals[key]) {
        assert.equal(l.spectroVisual, expectedVisuals[key], `Visual esperado en ${key}`);
        assert.ok(
          html.includes('Recurso interactivo · Análisis espectroscópico y heterociclos'),
          `Debe renderizar recurso interactivo en ${key}`,
        );
        assert.ok(html.includes('Esquema interactivo'), `Debe usar etiqueta Esquema interactivo en ${key}`);
      }
      totalChapters += 1;
    }

    assert.equal(u.evaluation.length, 5, `Unidad ${u.unitNumber} debe tener 5 preguntas`);
    for (const q of u.evaluation) {
      assert.ok(q.id.startsWith(`qf502-u${u.unitNumber}-`));
      assert.ok(['Conocimiento', 'Cálculo', 'Interpretación', 'Caso aplicado'].includes(q.domain));
      assert.equal(q.options.length, 4);
      assert.ok(q.correct >= 0 && q.correct < 4);
      assert.ok(q.explanation.length > 25);
    }
  }

  assert.equal(totalChapters, 8);
});

test('QF-502 verifica cálculos de protonación, Beer-Lambert, integración RMN, regla del nitrógeno y modelos espectrales', () => {
  // Protonación (Henderson-Hasselbalch)
  const atPka = computeProtonation(5.23, 5.23);
  assert.ok(Math.abs(atPka.pctNeutral - 50) < 1e-6);
  assert.ok(Math.abs(atPka.pctProtonated - 50) < 1e-6);
  const acid = computeProtonation(6.99, 4.99);
  assert.ok(Math.abs(acid.pctProtonated - (100 / 101) * 100) < 1e-4);
  const base = computeProtonation(5.23, 7.23);
  assert.ok(Math.abs(base.pctNeutral - (100 / 101) * 100) < 1e-4);

  // Beer-Lambert
  const bl = computeBeerLambert(2750, 1.0, 0.0002);
  assert.ok(Math.abs(bl.absorbance - 0.55) < 1e-6);
  assert.ok(Math.abs(bl.transmittancePct - Math.pow(10, -0.55) * 100) < 1e-4);
  assert.ok(bl.warning.includes('óptimo'));
  const blHigh = computeBeerLambert(14000, 1.0, 0.0002);
  assert.ok(blHigh.absorbance > 1.2 && blHigh.warning.includes('Fuera del rango'));
  const blLow = computeBeerLambert(2750, 1.0, 0.00001);
  assert.ok(blLow.absorbance < 0.05 && blLow.warning.includes('muy baja'));

  // Integración RMN
  const ratio = computeIntegrationRatio([15.2, 30.4, 45.6]);
  assert.deepEqual(
    ratio.map(v => Number(v.toFixed(2))),
    [1, 2, 3],
  );
  assert.deepEqual(computeIntegrationRatio([0, 0]), [0, 0]);

  // Regla del nitrógeno
  assert.equal(computeNitrogenRule(79), 'impar (N impar)');
  assert.equal(computeNitrogenRule(113), 'impar (N impar)');
  assert.equal(computeNitrogenRule(180), 'par (0 o N par)');

  // Catálogos mínimos y consistencia
  assert.ok(HETEROCYCLES.length >= 6);
  assert.ok(BASE_PRESETS.length >= 4);
  assert.ok(IR_PROFILES.length >= 3);
  assert.ok(CHROMOPHORES.length >= 4);
  assert.ok(MS_PROFILES.length >= 5);
  assert.ok(NMR_PROFILES.length >= 3);

  const cl1 = MS_PROFILES.find(m => m.id === 'chloro_het')!;
  const mPeak = cl1.peaks.find(p => p.mz === 113)!;
  const m2Peak = cl1.peaks.find(p => p.mz === 115)!;
  assert.ok(Math.abs(mPeak.relInt / m2Peak.relInt - 3.08) < 0.15);

  const br1 = MS_PROFILES.find(m => m.id === 'bromo_het')!;
  const brM = br1.peaks.find(p => p.mz === 157)!;
  const brM2 = br1.peaks.find(p => p.mz === 159)!;
  assert.ok(Math.abs(brM.relInt - brM2.relInt) < 5);
});

test('las evaluaciones de unidad (20) y el examen semestral (12) están balanceados y actualizan contadores visibles', () => {
  const unitDist = [0, 0, 0, 0];
  for (const u of QF502_UNITS) {
    for (const q of u.evaluation) unitDist[q.correct] += 1;
  }
  assert.deepEqual(unitDist, [5, 5, 5, 5]);

  assert.equal(QF502_FINAL_EXAM.length, 12);
  const ids = new Set<string>();
  const finalDist = [0, 0, 0, 0];
  for (const q of QF502_FINAL_EXAM) {
    assert.ok(!ids.has(q.id), `ID repetido: ${q.id}`);
    ids.add(q.id);
    assert.ok(['Conocimiento', 'Cálculo', 'Interpretación', 'Caso aplicado'].includes(q.domain));
    assert.equal(q.options.length, 4);
    assert.ok(q.correct >= 0 && q.correct < 4);
    finalDist[q.correct] += 1;
    assert.ok(q.explanation.length > 25);
  }
  assert.deepEqual(finalDist, [3, 3, 3, 3]);

  const all = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects);
  const devCount = all.filter(s => s.status === 'desarrollado').length;
  const idxCount = all.filter(s => s.status === 'indice').length;
  const trackHtml = renderToStaticMarkup(<UniversityPharmacyTrack />);
  assert.ok(trackHtml.includes(`${devCount} asignaturas con clase profunda`));
  assert.ok(trackHtml.includes(`${idxCount} asignaturas en índice estructural`));
  assert.ok(trackHtml.includes('Sem 5'));
});
