import { test } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { UNIVERSITY_SEMESTERS } from './quimicaFarmaciaTrack';
import { QF403_UNITS, QF403_FINAL_EXAM } from './qf403FisicoquimicaI';
import {
  FARADAY,
  R_GAS,
  computeArrhenius,
  computeClausiusPressure,
  computeFickProfile,
  computeGibbsExtent,
  computeNernst,
  computePhaseLever,
  computeRaoultMixture,
} from './physicalChemVisuals';
import { StudyLesson } from '../../components/StudyLesson';
import { UniversityPharmacyTrack } from '../../components/UniversityPharmacyTrack';

test('QF-403 se mantiene desarrollado junto a las asignaturas previas y la malla suma 41', () => {
  const all = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects);
  assert.equal(all.length, 41);

  const developedCodes = new Set(all.filter(s => s.status === 'desarrollado').map(s => s.code));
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
    'QF-801',
  ]) {
    assert.ok(developedCodes.has(code), `Falta asignatura desarrollada: ${code}`);
  }

  const indexOnly = all.filter(s => s.status === 'indice');
  assert.equal(developedCodes.size + indexOnly.length, 41);
});

test('QF-403 cubre 16 semanas en 4 unidades, 8 capítulos completos, 6 gráficos interactivos y renderiza sin errores', () => {
  const qf403 = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects).find(s => s.code === 'QF-403');
  assert.ok(qf403, 'QF-403 debe existir');
  assert.equal(qf403.title, 'Fisicoquímica I');
  assert.equal(qf403.area, 'Fisicoquímica');
  assert.equal(qf403.status, 'desarrollado');
  assert.equal(qf403.units?.length, 4);
  assert.equal(qf403.finalExam?.length, 12);

  const expectedWeeks = ['Semanas 1–4', 'Semanas 5–8', 'Semanas 9–12', 'Semanas 13–16'];
  const expectedVisuals: Record<string, string> = {
    '1-1': 'gibbs_equilibrium_composition',
    '2-0': 'raoult_vapor_pressure',
    '2-1': 'phase_lever_rule',
    '3-1': 'nernst_cell_potential',
    '4-0': 'arrhenius_plot',
    '4-1': 'fick_diffusion_profile',
  };
  const summaries = new Set<string>();
  const caseTitles = new Set<string>();
  let totalChapters = 0;

  for (let i = 0; i < QF403_UNITS.length; i++) {
    const u = QF403_UNITS[i];
    assert.equal(u.unitNumber, i + 1);
    assert.equal(u.weeks, expectedWeeks[i]);
    assert.equal(u.chapters.length, 2);

    for (let c = 0; c < u.chapters.length; c++) {
      const ch = u.chapters[c];
      const l = ch.lesson;
      assert.ok(l.goal.length >= 40, ch.title);
      assert.ok(l.sections.length >= 2, ch.title);
      assert.ok(l.table && l.table.rows.length >= 3, `Tabla en ${ch.title}`);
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
        <StudyLesson lesson={l} prefix={`qf403-u${u.unitNumber}-c${totalChapters}-`} />,
      );
      assert.ok(
        html.includes('Caso de aplicación') &&
          html.includes('Errores frecuentes y cómo reconocerlos') &&
          html.includes('Resumen de aprendizaje'),
        `Secciones obligatorias renderizadas en ${ch.title}`,
      );

      const key = `${u.unitNumber}-${c}`;
      if (expectedVisuals[key]) {
        assert.equal(l.physChemVisual, expectedVisuals[key], `Visual esperado en ${key}`);
        assert.ok(html.includes('Visualización interactiva de fisicoquímica'), `Debe renderizar gráfico en ${key}`);
      }
      totalChapters += 1;
    }

    assert.equal(u.evaluation.length, 5, `Unidad ${u.unitNumber} debe tener 5 preguntas`);
    for (const q of u.evaluation) {
      assert.ok(q.id.startsWith(`qf403-u${u.unitNumber}-`));
      assert.ok(q.domain);
      assert.equal(q.options.length, 4);
      assert.ok(q.correct >= 0 && q.correct < 4);
      assert.ok(q.explanation.length > 25);
    }
  }

  assert.equal(totalChapters, 8);
});

test('QF-403 verifica ecuaciones de Gibbs, potencial químico, Raoult, palanca, Clausius-Clapeyron, ΔG°–K, Nernst, Arrhenius y Fick', () => {
  // Gibbs & equilibrio A <-> B
  const g0 = computeGibbsExtent(0, 298.15);
  assert.ok(Math.abs(g0.K - 1.0) < 1e-6);
  assert.ok(Math.abs(g0.xiEq - 0.5) < 1e-6);
  const gFav = computeGibbsExtent(-3.0, 298.15);
  assert.ok(Math.abs(gFav.xiEq - 0.770) < 0.005);
  assert.ok(gFav.gEqKj < Math.min(gFav.curve[0].gKj, gFav.curve[gFav.curve.length - 1].gKj));

  // ΔG° = -RT ln K (K = 100 a 298.15 K)
  const dG0 = -(R_GAS * 298.15 * Math.log(100)) / 1000;
  assert.ok(Math.abs(dG0 - -11.42) < 0.02);

  // Raoult ideal y desviaciones positiva/negativa
  const rIdeal = computeRaoultMixture(0.4, 85, 32, 0);
  assert.ok(Math.abs(rIdeal.pTotReal - 53.2) < 0.05);
  assert.ok(Math.abs(rIdeal.yAReal - 0.639) < 0.002);
  const rPos = computeRaoultMixture(0.5, 80, 40, 0.8);
  const rNeg = computeRaoultMixture(0.5, 80, 40, -0.8);
  assert.ok(rPos.pTotReal > rPos.pTotIdeal);
  assert.ok(rNeg.pTotReal < rNeg.pTotIdeal);

  // Clausius-Clapeyron (agua 100°C -> 80°C)
  const p80 = computeClausiusPressure(101.3, 373.15, 353.15, 40.7);
  assert.ok(Math.abs(p80 - 48.2) < 0.2);

  // Regla de la palanca
  const lvMid = computePhaseLever(80, 0.5);
  assert.ok(Math.abs(lvMid.fracL + lvMid.fracV - 1.0) < 1e-9);
  const lvSub = computePhaseLever(80, 0.05);
  assert.equal(lvSub.fracL, 1);

  // Nernst (Daniell E°=1.10, n=2, Q=0.01)
  const nr = computeNernst(1.10, 2, 298.15, -2);
  assert.ok(Math.abs(nr.eV - 1.159) < 0.002);
  assert.ok(Math.abs(nr.deltaGKj - (-2 * FARADAY * nr.eV) / 1000) < 0.05);
  assert.ok(Math.abs(nr.log10K - 37.2) < 0.2);
  const nrEq = computeNernst(1.10, 2, 298.15, nr.log10K);
  assert.ok(Math.abs(nrEq.eV) < 1e-4);

  // Arrhenius (Ea=70 kJ/mol, 25°C -> 40°C)
  const a25 = computeArrhenius(70, 20, 25);
  const a40 = computeArrhenius(70, 20, 40);
  assert.ok(Math.abs(a40.k / a25.k - 3.87) < 0.03);
  assert.ok(a40.t90Hours < a25.t90Hours);

  // Ley de Fick: flujo estacionario y escalado √(2Dt)
  const f100 = computeFickProfile(2.0, 100, 5.0, 0.2);
  const f400 = computeFickProfile(2.0, 400, 5.0, 0.2);
  assert.ok(Math.abs(f100.steadyFlux - 5.0e-6) < 1e-10);
  assert.ok(Math.abs(f100.diffLengthMm - 0.2) < 1e-4);
  assert.ok(Math.abs(f400.diffLengthMm / f100.diffLengthMm - 2.0) < 1e-6);
  assert.ok(f100.samples[0].c > f100.samples[f100.samples.length - 1].c);
});

test('el examen semestral de QF-403 cubre 12 preguntas balanceadas y actualiza contadores visibles', () => {
  assert.equal(QF403_FINAL_EXAM.length, 12);
  const ids = new Set<string>();
  const dist = [0, 0, 0, 0];
  for (const q of QF403_FINAL_EXAM) {
    assert.ok(!ids.has(q.id), `ID repetido: ${q.id}`);
    ids.add(q.id);
    assert.ok(q.domain);
    assert.equal(q.options.length, 4);
    assert.ok(q.correct >= 0 && q.correct < 4);
    dist[q.correct] += 1;
    assert.ok(q.explanation.length > 25);
  }
  assert.deepEqual(dist, [3, 3, 3, 3]);

  const all = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects);
  const devCount = all.filter(s => s.status === 'desarrollado').length;
  const idxCount = all.filter(s => s.status === 'indice').length;
  const trackHtml = renderToStaticMarkup(<UniversityPharmacyTrack />);
  assert.ok(trackHtml.includes(`${devCount} asignaturas con clase profunda`));
  assert.ok(trackHtml.includes(`${idxCount} asignaturas en índice estructural`));
  assert.ok(trackHtml.includes('Sem 4'));
});
