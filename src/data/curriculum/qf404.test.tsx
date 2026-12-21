import { test } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { UNIVERSITY_SEMESTERS } from './quimicaFarmaciaTrack';
import { QF404_UNITS, QF404_FINAL_EXAM } from './qf404FisiologiaSistemas';
import {
  ENDOCRINE_STATES,
  RAAS_SCENARIOS,
  computeGlucoseCurve,
  computeHemodynamics,
  computeRenalBalance,
  computeVentilation,
} from './systemsPhysiologyVisuals';
import { StudyLesson } from '../../components/StudyLesson';
import { UniversityPharmacyTrack } from '../../components/UniversityPharmacyTrack';

test('QF-404 se mantiene desarrollado junto a las asignaturas previas y la malla suma 41', () => {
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
    'QF-404',
    'QF-801',
  ]) {
    assert.ok(developedCodes.has(code), `Falta asignatura desarrollada: ${code}`);
  }

  const sem4Pending = UNIVERSITY_SEMESTERS[3].subjects.filter(s => s.status === 'indice');
  assert.equal(sem4Pending.length, 0, 'Semestre IV debe seguir completamente desarrollado (4/4)');

  const indexOnly = all.filter(s => s.status === 'indice');
  assert.equal(developedCodes.size + indexOnly.length, 41);
});

test('QF-404 cubre 16 semanas en 4 unidades, 8 capítulos completos, 6 diagramas interactivos y renderiza sin errores', () => {
  const qf404 = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects).find(s => s.code === 'QF-404');
  assert.ok(qf404, 'QF-404 debe existir');
  assert.equal(qf404.title, 'Fisiología de Sistemas');
  assert.equal(qf404.area, 'Bioquímica y Ciencias Biológicas');
  assert.equal(qf404.status, 'desarrollado');
  assert.equal(qf404.units?.length, 4);
  assert.equal(qf404.finalExam?.length, 12);

  const expectedWeeks = ['Semanas 1–4', 'Semanas 5–8', 'Semanas 9–12', 'Semanas 13–16'];
  const expectedVisuals: Record<string, string> = {
    '1-0': 'cardiac_output_hemodynamics',
    '1-1': 'pulmonary_ventilation_vq',
    '2-0': 'renal_gfr_clearance',
    '2-1': 'raas_feedback_axis',
    '3-1': 'endocrine_feedback_loop',
    '4-1': 'glucose_insulin_curve',
  };
  const summaries = new Set<string>();
  const caseTitles = new Set<string>();
  let totalChapters = 0;

  for (let i = 0; i < QF404_UNITS.length; i++) {
    const u = QF404_UNITS[i];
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
        <StudyLesson lesson={l} prefix={`qf404-u${u.unitNumber}-c${totalChapters}-`} />,
      );
      assert.ok(
        html.includes('Caso de aplicación') &&
          html.includes('Errores frecuentes y cómo reconocerlos') &&
          html.includes('Resumen de aprendizaje'),
        `Secciones obligatorias renderizadas en ${ch.title}`,
      );

      const key = `${u.unitNumber}-${c}`;
      if (expectedVisuals[key]) {
        assert.equal(l.systemsPhysioVisual, expectedVisuals[key], `Visual esperado en ${key}`);
        assert.ok(
          html.includes('Diagrama interactivo de fisiología de sistemas'),
          `Debe renderizar diagrama en ${key}`,
        );
        assert.ok(html.includes('Esquema interactivo'), `Debe usar etiqueta Esquema interactivo en ${key}`);
      }
      totalChapters += 1;
    }

    assert.equal(u.evaluation.length, 5, `Unidad ${u.unitNumber} debe tener 5 preguntas`);
    for (const q of u.evaluation) {
      assert.ok(q.id.startsWith(`qf404-u${u.unitNumber}-`));
      assert.ok(q.domain);
      assert.equal(q.options.length, 4);
      assert.ok(q.correct >= 0 && q.correct < 4);
      assert.ok(q.explanation.length > 25);
    }
  }

  assert.equal(totalChapters, 8);
});

test('QF-404 verifica modelos cuantitativos: hemodinámica, ventilación, filtración/aclaramiento, SRAA, endocrino y glucosa', () => {
  // Hemodinámica
  const basal = computeHemodynamics(72, 120, 50, 18);
  assert.equal(basal.svMl, 70);
  assert.ok(Math.abs(basal.efPct - 58.333) < 0.01);
  assert.ok(Math.abs(basal.coLMin - 5.04) < 1e-6);
  assert.ok(Math.abs(basal.mapMmHg - 90.72) < 1e-4);

  const ex = computeHemodynamics(120, 135, 50, 11);
  assert.ok(Math.abs(ex.coLMin - 10.2) < 1e-6);

  // Ventilación y gas alveolar
  const vNorm = computeVentilation(14, 500, 150, 40, 0.21, 0.8);
  const vRapid = computeVentilation(28, 250, 150, 40, 0.21, 0.8);
  assert.ok(Math.abs(vNorm.veLMin - 7.0) < 1e-6);
  assert.ok(Math.abs(vRapid.veLMin - 7.0) < 1e-6);
  assert.ok(Math.abs(vNorm.vaLMin - 4.9) < 1e-6);
  assert.ok(Math.abs(vRapid.vaLMin - 2.8) < 1e-6);
  assert.ok(Math.abs(vNorm.pAO2 - 99.73) < 0.05);

  const vHypo = computeVentilation(8, 450, 150, 60, 0.21, 0.8);
  assert.ok(Math.abs(vHypo.pAO2 - 74.73) < 0.05);

  // Filtración glomerular y aclaramiento
  const renNorm = computeRenalBalance(55, 30, 15, 12.5, 120, 1.0, 1.0);
  assert.equal(renNorm.nfpMmHg, 10);
  assert.equal(renNorm.gfrMlMin, 125);
  assert.equal(renNorm.clearanceMlMin, 120);

  const renSec = computeRenalBalance(55, 30, 15, 12.5, 500, 1.0, 1.0);
  assert.ok(renSec.ratio > 1.15);
  assert.ok(renSec.handling.includes('Secreción'));

  const renReab = computeRenalBalance(55, 30, 15, 12.5, 300, 6.0, 1.0);
  assert.ok(renReab.ratio < 0.85);
  assert.ok(renReab.handling.includes('Reabsorción'));

  // Escenarios SRAA y endocrinos
  assert.deepEqual(
    RAAS_SCENARIOS.map(s => s.id),
    ['normal', 'hypovolemia', 'water_excess', 'ace_block_concept'],
  );
  assert.deepEqual(
    ENDOCRINE_STATES.map(s => s.id),
    ['normal', 'primary_hypo', 'primary_hyper', 'exogenous_excess'],
  );

  // Curva glucosa-insulina
  const gNorm = computeGlucoseCurve('normal', 'mid');
  const gRes = computeGlucoseCurve('resistance', 'mid');
  const gFast = computeGlucoseCurve('fasting', 'mid');
  assert.ok(gRes.peakMgDl > gNorm.peakMgDl);
  assert.ok(gRes.endMgDl > gNorm.endMgDl);
  assert.ok(Math.abs(gFast.peakMgDl - 81.5) < 0.5);
});

test('las evaluaciones de unidad (20) y el examen semestral (12) están balanceados y actualizan contadores visibles', () => {
  const unitDist = [0, 0, 0, 0];
  for (const u of QF404_UNITS) {
    for (const q of u.evaluation) unitDist[q.correct] += 1;
  }
  assert.deepEqual(unitDist, [5, 5, 5, 5]);

  assert.equal(QF404_FINAL_EXAM.length, 12);
  const ids = new Set<string>();
  const finalDist = [0, 0, 0, 0];
  for (const q of QF404_FINAL_EXAM) {
    assert.ok(!ids.has(q.id), `ID repetido: ${q.id}`);
    ids.add(q.id);
    assert.ok(q.domain);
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
  assert.ok(trackHtml.includes('Sem 4'));
});
