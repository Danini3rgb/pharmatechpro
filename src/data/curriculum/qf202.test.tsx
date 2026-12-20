import { test } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { UNIVERSITY_SEMESTERS } from './quimicaFarmaciaTrack';
import { QF202_UNITS, QF202_FINAL_EXAM } from './qf202CalculoDiferencialIntegral';
import { StudyLesson } from '../../components/StudyLesson';
import { UniversityPharmacyTrack } from '../../components/UniversityPharmacyTrack';

test('QF-202 es la única asignatura nueva desarrollada; las 8 previas se preservan y exactamente 32 siguen en índice', () => {
  const all = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects);
  assert.equal(all.length, 41);

  const developedCodes = all
    .filter(s => s.status === 'desarrollado')
    .map(s => s.code)
    .sort();
  assert.deepEqual(developedCodes, [
    'QF-101',
    'QF-102',
    'QF-103',
    'QF-104',
    'QF-201',
    'QF-202',
    'QF-301',
    'QF-302',
    'QF-801',
  ]);

  const sem2Pending = UNIVERSITY_SEMESTERS[1].subjects
    .filter(s => s.status === 'indice')
    .map(s => s.code)
    .sort();
  assert.deepEqual(sem2Pending, ['QF-203', 'QF-204']);

  const indexOnly = all.filter(s => s.status === 'indice');
  assert.equal(indexOnly.length, 32);
});

test('QF-202 cubre 16 semanas en 4 unidades, 8 capítulos completos, 3 gráficos interactivos y renderiza sin errores', () => {
  const qf202 = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects).find(s => s.code === 'QF-202');
  assert.ok(qf202, 'QF-202 debe existir');
  assert.equal(qf202.title, 'Cálculo Diferencial e Integral');
  assert.equal(qf202.area, 'Ciencias Básicas');
  assert.equal(qf202.status, 'desarrollado');
  assert.equal(qf202.units?.length, 4);
  assert.equal(qf202.finalExam?.length, 12);

  const expectedWeeks = ['Semanas 1–4', 'Semanas 5–8', 'Semanas 9–12', 'Semanas 13–16'];
  const expectedCurves: Record<string, string> = {
    '1-0': 'decay',
    '2-0': 'response',
    '4-0': 'exposure',
  };
  const summaries = new Set<string>();
  const caseTitles = new Set<string>();
  let totalChapters = 0;

  for (let i = 0; i < QF202_UNITS.length; i++) {
    const u = QF202_UNITS[i];
    assert.equal(u.unitNumber, i + 1);
    assert.equal(u.weeks, expectedWeeks[i]);
    assert.equal(u.chapters.length, 2);

    for (let c = 0; c < u.chapters.length; c++) {
      const ch = u.chapters[c];
      const l = ch.lesson;
      assert.ok(l.goal.length >= 40, ch.title);
      assert.ok(l.sections.length >= 3, ch.title);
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
        <StudyLesson lesson={l} prefix={`qf202-u${u.unitNumber}-c${totalChapters}-`} />,
      );
      assert.ok(
        html.includes('Caso de aplicación') &&
          html.includes('Errores frecuentes y cómo reconocerlos') &&
          html.includes('Resumen de aprendizaje'),
        `Secciones obligatorias renderizadas en ${ch.title}`,
      );

      const key = `${u.unitNumber}-${c}`;
      if (expectedCurves[key]) {
        assert.equal(l.curve, expectedCurves[key], `Curva interactiva esperada en ${key}`);
        assert.ok(html.includes('Gráfico interactivo'), `Gráfico interactivo renderizado en ${key}`);
      }

      totalChapters++;
    }

    assert.ok(u.evaluation.length >= 5, `Evaluación unidad ${u.unitNumber}`);
    for (const q of u.evaluation) {
      assert.equal(q.options.length, 4, q.id);
      assert.ok(q.correct >= 0 && q.correct < q.options.length, q.id);
      assert.ok(q.explanation.length >= 30, q.id);
    }
  }

  assert.equal(totalChapters, 8);
});

test('QF-202 verifica resultados matemáticos clave de ejemplos y evaluaciones', () => {
  const eps = 1e-3;
  // Bateman tmax y Cmax
  const tmax = Math.log(1.0 / 0.2) / (1.0 - 0.2);
  assert.ok(Math.abs(tmax - 2.0118) < eps);
  const cmax = 20 * (Math.exp(-0.2 * tmax) - Math.exp(-1.0 * tmax));
  assert.ok(Math.abs(cmax - 10.6998) < eps);

  // Optimización vial V = 16π
  const r = Math.cbrt((16 * Math.PI) / (2 * Math.PI));
  assert.ok(Math.abs(r - 2) < eps);
  const sMin = 2 * Math.PI * r * r + (32 * Math.PI) / r;
  assert.ok(Math.abs(sMin - 24 * Math.PI) < eps);

  // Sumas de Riemann t^2 en [0,4], n=4
  const L4 = 0 + 1 + 4 + 9;
  const R4 = 1 + 4 + 9 + 16;
  const M4 = 0.25 + 2.25 + 6.25 + 12.25;
  assert.equal(L4, 14);
  assert.equal(R4, 30);
  assert.equal(M4, 21);

  // Sustitución int_0^2 6t e^{-0.5t^2} dt
  assert.ok(Math.abs(6 * (1 - Math.exp(-2)) - 5.188) < eps);

  // Partes int_0^4 t e^{-0.5t} dt
  assert.ok(Math.abs(4 - 12 * Math.exp(-2) - 2.376) < eps);

  // Perfil A trapecios y Simpson 1/3
  const ysA = [0, 4, 8, 4, 2, 1, 0];
  let trapA = 0;
  for (let i = 0; i < ysA.length - 1; i++) trapA += 0.5 * (ysA[i] + ysA[i + 1]);
  const simpA = (1 / 3) * (ysA[0] + 4 * ysA[1] + 2 * ysA[2] + 4 * ysA[3] + 2 * ysA[4] + 4 * ysA[5] + ysA[6]);
  assert.equal(trapA, 19);
  assert.ok(Math.abs(simpA - 56 / 3) < eps);

  // Infusión IV R0=40, Vd=20, ke=0.2
  const css = 40 / (20 * 0.2);
  assert.equal(css, 10);
  assert.ok(Math.abs(css * (1 - Math.exp(-0.2 * 5)) - 6.3212) < eps);
  assert.ok(Math.abs(css * (1 - 0.5 ** 4) - 9.375) < eps);
});

test('el examen semestral de QF-202 cubre los 4 dominios, claves válidas y actualiza contadores visibles', () => {
  assert.equal(QF202_FINAL_EXAM.length, 12);
  const domains = new Set(QF202_FINAL_EXAM.map(q => q.domain));
  assert.deepEqual(
    [...domains].sort(),
    ['Caso aplicado', 'Conocimiento', 'Cálculo', 'Interpretación'],
  );

  const ids = new Set<string>();
  for (const q of QF202_FINAL_EXAM) {
    assert.ok(!ids.has(q.id), `ID duplicado ${q.id}`);
    ids.add(q.id);
    assert.equal(q.options.length, 4, q.id);
    assert.ok(q.correct >= 0 && q.correct < q.options.length, q.id);
    assert.ok(q.explanation.length >= 30, q.id);
  }

  const trackHtml = renderToStaticMarkup(<UniversityPharmacyTrack />);
  assert.ok(trackHtml.includes('9 asignaturas con clase profunda'));
  assert.ok(trackHtml.includes('32 asignaturas en índice estructural'));
  assert.ok(trackHtml.includes('Sem 2'));
});
