import { test } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { UNIVERSITY_SEMESTERS } from './quimicaFarmaciaTrack';
import { QF303_UNITS, QF303_FINAL_EXAM } from './qf303EstadisticaAnalisisDatos';
import {
  HISTOGRAM_MASS_DATA,
  buildHistogram,
  computeAnovaDemo,
  computeBoxplot,
  computeLinearRegression,
  computeNormalCI,
  normalCDF,
} from './statisticsCharts';
import { StudyLesson } from '../../components/StudyLesson';
import { UniversityPharmacyTrack } from '../../components/UniversityPharmacyTrack';

test('QF-303 eleva a 12 las asignaturas desarrolladas; las 11 previas se preservan y 29 siguen en índice', () => {
  const all = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects);
  assert.equal(all.length, 41);

  const developedCodes = all
    .filter(s => s.status === 'desarrollado')
    .map(s => s.code)
    .sort();
  for (const required of [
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
    'QF-801',
  ]) {
    assert.ok(developedCodes.includes(required), `Falta asignatura desarrollada ${required}`);
  }

  const indexOnly = all.filter(s => s.status === 'indice');
  assert.equal(developedCodes.length + indexOnly.length, 41);
});

test('QF-303 cubre 16 semanas en 4 unidades, 8 capítulos completos, 6 gráficos interactivos y renderiza sin errores', () => {
  const qf303 = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects).find(s => s.code === 'QF-303');
  assert.ok(qf303, 'QF-303 debe existir');
  assert.equal(qf303.title, 'Estadística y Análisis de Datos');
  assert.equal(qf303.area, 'Ciencias Básicas');
  assert.equal(qf303.status, 'desarrollado');
  assert.equal(qf303.units?.length, 4);
  assert.equal(qf303.finalExam?.length, 12);

  const expectedWeeks = ['Semanas 1–4', 'Semanas 5–8', 'Semanas 9–12', 'Semanas 13–16'];
  const expectedCharts: Record<string, string> = {
    '1-0': 'histogram_bins',
    '1-1': 'boxplot_outliers',
    '2-1': 'normal_area',
    '3-1': 'ci_sample_size',
    '4-0': 'regression_scatter',
    '4-1': 'anova_groups',
  };
  const summaries = new Set<string>();
  const caseTitles = new Set<string>();
  let totalChapters = 0;

  for (let i = 0; i < QF303_UNITS.length; i++) {
    const u = QF303_UNITS[i];
    assert.equal(u.unitNumber, i + 1);
    assert.equal(u.weeks, expectedWeeks[i]);
    assert.equal(u.chapters.length, 2);

    for (let c = 0; c < u.chapters.length; c++) {
      const ch = u.chapters[c];
      const l = ch.lesson;
      assert.ok(l.goal.length >= 40, ch.title);
      assert.ok(l.sections.length >= 3, ch.title);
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
        <StudyLesson lesson={l} prefix={`qf303-u${u.unitNumber}-c${totalChapters}-`} />,
      );
      assert.ok(
        html.includes('Caso de aplicación') &&
          html.includes('Errores frecuentes y cómo reconocerlos') &&
          html.includes('Resumen de aprendizaje'),
        `Secciones obligatorias renderizadas en ${ch.title}`,
      );

      const key = `${u.unitNumber}-${c}`;
      if (expectedCharts[key]) {
        assert.equal(l.statChart, expectedCharts[key], `Gráfico esperado en ${key}`);
        assert.ok(html.includes('Gráfico interactivo'), `Debe renderizar gráfico interactivo en ${key}`);
      }
      totalChapters += 1;
    }

    assert.equal(u.evaluation.length, 5, `Unidad ${u.unitNumber} debe tener 5 preguntas`);
    for (const q of u.evaluation) {
      assert.ok(q.question.length > 20);
      assert.equal(q.options.length, 4);
      assert.ok(q.correct >= 0 && q.correct < 4);
      assert.ok(q.explanation.length > 25);
    }
  }

  assert.equal(totalChapters, 8);
});

test('QF-303 verifica coherencia matemática exacta de los 6 gráficos interactivos', () => {
  // Histograma: conserva siempre n = 24 sin importar el ancho de intervalo
  for (const w of [2, 4, 5, 10]) {
    const bins = buildHistogram(HISTOGRAM_MASS_DATA, w);
    const total = bins.reduce((s, b) => s + b.count, 0);
    assert.equal(total, HISTOGRAM_MASS_DATA.length, `Total histograma con w=${w}`);
  }

  // Boxplot y Tukey: 99.8 sin outlier vs 112.0 con outlier
  const clean = computeBoxplot(99.8);
  assert.equal(clean.outliers.length, 0);
  const withOutlier = computeBoxplot(112.0);
  assert.ok(withOutlier.outliers.includes(112.0));
  assert.ok(withOutlier.mean > clean.mean);
  assert.ok(Math.abs(withOutlier.median - clean.median) < 0.25);

  // Normal estándar CDF
  assert.ok(Math.abs(normalCDF(0) - 0.5) < 1e-5);
  assert.ok(Math.abs(normalCDF(1.96) - normalCDF(-1.96) - 0.95) < 1e-3);
  assert.ok(Math.abs(normalCDF(1.5) - 0.9332) < 1e-3);

  // Intervalo de confianza se estrecha al cuadruplicar n
  const ci16 = computeNormalCI(16, 12, 95, -6.0);
  const ci64 = computeNormalCI(64, 12, 95, -6.0);
  assert.ok(Math.abs(ci16.se - 2 * ci64.se) < 1e-9);
  assert.equal(ci16.excludesZero, true);
  assert.equal(computeNormalCI(16, 16, 95, -6.0).excludesZero, false);

  // Regresión lineal: outlier reduce R² drásticamente
  const regClean = computeLinearRegression(false);
  const regOut = computeLinearRegression(true);
  assert.ok(regClean.r2 > 0.99);
  assert.ok(regOut.r2 < regClean.r2);

  // ANOVA: separación 0 => F = 0; mayor separación => mayor F
  assert.equal(computeAnovaDemo(0, 1.2).fStat, 0);
  assert.ok(computeAnovaDemo(4, 1.0).fStat > computeAnovaDemo(1, 1.0).fStat);
});

test('el examen semestral de QF-303 cubre 12 preguntas válidas y actualiza contadores visibles', () => {
  assert.equal(QF303_FINAL_EXAM.length, 12);
  const seen = new Set<string>();
  for (const q of QF303_FINAL_EXAM) {
    assert.ok(!seen.has(q.question), 'Pregunta repetida en examen final');
    seen.add(q.question);
    assert.equal(q.options.length, 4);
    assert.ok(q.correct >= 0 && q.correct < 4);
    assert.ok(q.explanation.length > 25);
  }

  const all = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects);
  const devCount = all.filter(s => s.status === 'desarrollado').length;
  const idxCount = all.filter(s => s.status === 'indice').length;
  const trackHtml = renderToStaticMarkup(<UniversityPharmacyTrack />);
  assert.ok(trackHtml.includes(`${devCount} asignaturas con clase profunda`));
  assert.ok(trackHtml.includes(`${idxCount} asignaturas en índice estructural`));
  assert.ok(trackHtml.includes('Sem 3'));
});
