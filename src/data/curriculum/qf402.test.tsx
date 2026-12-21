import { test } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { UNIVERSITY_SEMESTERS } from './quimicaFarmaciaTrack';
import { QF402_UNITS, QF402_FINAL_EXAM } from './qf402QuimicaAnaliticaII';
import {
  ICH_PROFILES,
  computeBeerLambert,
  computeBlankEffect,
  computeCalibrationModel,
  computeChromatogram,
  computeUncertaintyModel,
} from './analyticalChemVisuals';
import { StudyLesson } from '../../components/StudyLesson';
import { UniversityPharmacyTrack } from '../../components/UniversityPharmacyTrack';

test('QF-402 y las 14 previas permanecen desarrolladas', () => {
  const all = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects);
  assert.equal(all.length, 41);

  const developedCodes = new Set(
    all.filter(s => s.status === 'desarrollado').map(s => s.code),
  );
  const required = [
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
    'QF-801',
  ];
  for (const code of required) {
    assert.ok(developedCodes.has(code), `Falta asignatura desarrollada: ${code}`);
  }

  const indexOnly = all.filter(s => s.status === 'indice');
  assert.equal(developedCodes.size + indexOnly.length, 41);
});

test('QF-402 cubre 16 semanas en 4 unidades, 8 capítulos completos, 6 gráficos interactivos y renderiza sin errores', () => {
  const qf402 = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects).find(s => s.code === 'QF-402');
  assert.ok(qf402, 'QF-402 debe existir');
  assert.equal(qf402.title, 'Química Analítica II');
  assert.equal(qf402.area, 'Química Analítica');
  assert.equal(qf402.status, 'desarrollado');
  assert.equal(qf402.units?.length, 4);
  assert.equal(qf402.finalExam?.length, 12);

  const expectedWeeks = ['Semanas 1–4', 'Semanas 5–8', 'Semanas 9–12', 'Semanas 13–16'];
  const expectedVisuals: Record<string, string> = {
    '1-0': 'calibration_residuals',
    '1-1': 'precision_bias_uncertainty',
    '2-0': 'blank_signal_effect',
    '2-1': 'beer_lambert_limits',
    '3-0': 'chromatogram_resolution',
    '4-0': 'validation_ich_checker',
  };
  const summaries = new Set<string>();
  const caseTitles = new Set<string>();
  let totalChapters = 0;

  for (let i = 0; i < QF402_UNITS.length; i++) {
    const u = QF402_UNITS[i];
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
        <StudyLesson lesson={l} prefix={`qf402-u${u.unitNumber}-c${totalChapters}-`} />,
      );
      assert.ok(
        html.includes('Caso de aplicación') &&
          html.includes('Errores frecuentes y cómo reconocerlos') &&
          html.includes('Resumen de aprendizaje'),
        `Secciones obligatorias renderizadas en ${ch.title}`,
      );

      const key = `${u.unitNumber}-${c}`;
      if (expectedVisuals[key]) {
        assert.equal(l.analyticalVisual, expectedVisuals[key], `Visual esperado en ${key}`);
        assert.ok(html.includes('Simulador interactivo de química analítica'), `Debe renderizar simulador en ${key}`);
      }
      totalChapters += 1;
    }

    assert.equal(u.evaluation.length, 5, `Unidad ${u.unitNumber} debe tener 5 preguntas`);
    for (const q of u.evaluation) {
      assert.ok(q.id.startsWith(`qf402-u${u.unitNumber}-`));
      assert.ok(q.domain);
      assert.equal(q.options.length, 4);
      assert.ok(q.correct >= 0 && q.correct < 4);
      assert.ok(q.explanation.length > 25);
    }
  }

  assert.equal(totalChapters, 8);
});

test('QF-402 verifica coherencia numérica exacta en calibración, incertidumbre, blanco, Beer-Lambert, cromatografía e ICH', () => {
  // Calibración OLS limpia vs curvada
  const calClean = computeCalibrationModel(0, 0);
  const calCurv = computeCalibrationModel(0, 80);
  assert.ok(Math.abs(calClean.slope - 0.025) < 1e-4);
  assert.ok(calClean.r2 > 0.9999);
  assert.ok(calCurv.r2 < calClean.r2);
  assert.ok(calCurv.patternHint.includes('curvo'));

  // Incertidumbre: 4x réplicas reduce sem a la mitad
  const u3 = computeUncertaintyModel(0.5, 1.2, 3, 2);
  const u12 = computeUncertaintyModel(0.5, 1.2, 12, 2);
  assert.ok(Math.abs(u3.sem / u12.sem - 2.0) < 1e-6);
  assert.ok(Math.abs(u12.expandedU - 2 * u12.sem) < 1e-6);

  // Efecto del blanco: más grave en conc baja
  const blkLow = computeBlankEffect(2.0, 0.04, 0.025);
  const blkHigh = computeBlankEffect(40.0, 0.04, 0.025);
  assert.ok(Math.abs(blkLow.relBiasPct - 80.0) < 0.05);
  assert.ok(blkLow.relBiasPct > blkHigh.relBiasPct);

  // Beer-Lambert con luz parásita 1% a A=2.0
  const bl = computeBeerLambert(2.0 / 15000, 15000, 1.0, 1.0);
  assert.ok(Math.abs(bl.aIdeal - 2.0) < 1e-4);
  assert.ok(Math.abs(bl.aApparent - 1.703) < 0.005);
  assert.ok(bl.deviationPct < -14);

  // Cromatografía: aumentar N o α aumenta Rs
  const chrLow = computeChromatogram(1600, 1.08, 2.5);
  const chrHigh = computeChromatogram(6400, 1.15, 2.5);
  assert.ok(chrHigh.rs > chrLow.rs);
  assert.ok(chrHigh.rs >= 1.5);

  // Perfiles ICH
  assert.equal(ICH_PROFILES.length, 3);
  assert.ok(ICH_PROFILES.every(p => p.recoveryMin < p.recoveryMax && p.maxRsdPct > 0));
});

test('el examen semestral de QF-402 cubre 12 preguntas balanceadas y actualiza contadores visibles', () => {
  assert.equal(QF402_FINAL_EXAM.length, 12);
  const ids = new Set<string>();
  const dist = [0, 0, 0, 0];
  for (const q of QF402_FINAL_EXAM) {
    assert.ok(!ids.has(q.id), `ID repetido: ${q.id}`);
    ids.add(q.id);
    assert.ok(q.domain);
    assert.equal(q.options.length, 4);
    assert.ok(q.correct >= 0 && q.correct < 4);
    dist[q.correct] += 1;
    assert.ok(q.explanation.length > 25);
  }
  assert.deepEqual(dist, [3, 3, 3, 3]);

  const allSubjects = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects);
  const devCount = allSubjects.filter(s => s.status === 'desarrollado').length;
  const idxCount = allSubjects.filter(s => s.status === 'indice').length;
  const trackHtml = renderToStaticMarkup(<UniversityPharmacyTrack />);
  assert.ok(trackHtml.includes(`${devCount} asignaturas con clase profunda`));
  assert.ok(trackHtml.includes(`${idxCount} asignaturas en índice estructural`));
  assert.ok(trackHtml.includes('Sem 4'));
});
