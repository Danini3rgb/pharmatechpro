import { test } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { UNIVERSITY_SEMESTERS } from './quimicaFarmaciaTrack';
import { QF203_UNITS, QF203_FINAL_EXAM } from './qf203FisicaGeneral';
import {
  PHYSICS_CONSTANTS,
  continuityAt,
  coolingAt,
  hydrostaticAt,
  kinematicsAt,
  ohmAt,
} from './physicsCharts';
import { StudyLesson } from '../../components/StudyLesson';
import { UniversityPharmacyTrack } from '../../components/UniversityPharmacyTrack';

test('QF-203 y las demás asignaturas desarrolladas previas se preservan intactas', () => {
  const all = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects);
  assert.equal(all.length, 41);

  const developedCodes = all
    .filter(s => s.status === 'desarrollado')
    .map(s => s.code);
  for (const required of ['QF-101', 'QF-102', 'QF-103', 'QF-104', 'QF-201', 'QF-202', 'QF-203', 'QF-301', 'QF-302', 'QF-801']) {
    assert.ok(developedCodes.includes(required), `Falta asignatura desarrollada ${required}`);
  }
});

test('QF-203 cubre 16 semanas en 4 unidades, 8 capítulos completos, 5 gráficos interactivos y renderiza sin errores', () => {
  const qf203 = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects).find(s => s.code === 'QF-203');
  assert.ok(qf203, 'QF-203 debe existir');
  assert.equal(qf203.title, 'Física General');
  assert.equal(qf203.area, 'Ciencias Básicas');
  assert.equal(qf203.status, 'desarrollado');
  assert.equal(qf203.units?.length, 4);
  assert.equal(qf203.finalExam?.length, 12);

  const expectedWeeks = ['Semanas 1–4', 'Semanas 5–8', 'Semanas 9–12', 'Semanas 13–16'];
  const expectedCharts: Record<string, string> = {
    '1-0': 'kinematics',
    '2-0': 'hydrostatic',
    '2-1': 'continuity',
    '3-0': 'cooling',
    '4-1': 'ohm',
  };
  const summaries = new Set<string>();
  const caseTitles = new Set<string>();
  let totalChapters = 0;

  for (let i = 0; i < QF203_UNITS.length; i++) {
    const u = QF203_UNITS[i];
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
        <StudyLesson lesson={l} prefix={`qf203-u${u.unitNumber}-c${totalChapters}-`} />,
      );
      assert.ok(
        html.includes('Caso de aplicación') &&
          html.includes('Errores frecuentes y cómo reconocerlos') &&
          html.includes('Resumen de aprendizaje'),
        `Secciones obligatorias renderizadas en ${ch.title}`,
      );

      const key = `${u.unitNumber}-${c}`;
      if (expectedCharts[key]) {
        assert.equal(l.physicsChart, expectedCharts[key], `Gráfico interactivo esperado en ${key}`);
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

test('QF-203 verifica conversiones SI, leyes físicas, gráficos interactivos y coherencia matemática', () => {
  const eps = 1e-2;
  const g = PHYSICS_CONSTANTS.g;

  // Conversiones SI
  assert.equal(72 / 3.6, 20);
  assert.equal(1.25 * 1000, 1250);
  assert.ok(Math.abs(150 * 133.322 - 19998.3) < 0.5);

  // Cinemática interactiva
  const kin = kinematicsAt(2, 0.5, 4);
  assert.equal(kin.x, 12);
  assert.equal(kin.v, 4);
  assert.equal(kin.a, 0.5);

  // Leyes de Newton y fricción
  const fk = 0.25 * 12 * g;
  const aBox = (48 - fk) / 12;
  assert.ok(Math.abs(fk - 29.43) < eps);
  assert.ok(Math.abs(aBox - 1.5475) < eps);

  // Trabajo, energía y potencia
  assert.ok(Math.abs(Math.sqrt(2 * g * 5) - 9.905) < eps);
  assert.ok(Math.abs((100 * g * 4) / 8 - 490.5) < eps);

  // Presión hidrostática interactiva
  const hyd = hydrostaticAt(1000, 2);
  assert.ok(Math.abs(hyd.gaugeKpa - 19.62) < eps);
  assert.ok(Math.abs(hyd.absKpa - 120.945) < eps);

  // Continuidad interactiva + Bernoulli
  const c1 = continuityAt(2.0, 40);
  const c2 = continuityAt(2.0, 20);
  assert.ok(Math.abs(c2.velocityMs / c1.velocityMs - 4) < 1e-6);
  const dP = 0.5 * 1000 * (c2.velocityMs ** 2 - c1.velocityMs ** 2);
  assert.ok(Math.abs(dP - 19000) < 5);

  // Poiseuille laminar + Reynolds
  const r = 5e-4, L = 0.05, eta = 1e-3;
  const Qpois = (Math.PI * r ** 4 * 2000) / (8 * eta * L);
  const vPois = Qpois / (Math.PI * r ** 2);
  const Re = (1000 * vPois * 2 * r) / eta;
  assert.ok(Re < 2300, 'Flujo debe ser estrictamente laminar');
  assert.ok(Math.abs(Re - 1250) < 2);

  // Calor, Fourier y enfriamiento de Newton interactivo
  assert.ok(Math.abs(0.5 * 4184 * 60 - 125520) < 1);
  assert.ok(Math.abs((0.8 * 0.02 * 20) / 0.004 - 80) < eps);
  const cool = coolingAt(70, 20, 0.05, 20);
  assert.ok(Math.abs(cool.temp - (20 + 50 * Math.exp(-1))) < eps);
  assert.ok(Math.abs(cool.halfLifeMin - Math.log(2) / 0.05) < eps);

  // Energía fotónica UV 254 nm
  const Eph = (6.626e-34 * 3.0e8) / 254e-9;
  assert.ok(Math.abs(Eph / 1.602e-19 - 4.89) < 0.02);

  // Circuitos eléctricos (ley de Ohm interactiva) y óptica
  const o = ohmAt(12, 24);
  assert.equal(o.currentA, 0.5);
  assert.equal(o.currentMa, 500);
  assert.equal(o.powerW, 6);
  const rPar = (10 * 20) / (10 + 20);
  assert.ok(Math.abs(rPar - 6.6667) < eps);
  assert.ok(Math.abs((Math.asin(Math.sin(Math.PI / 6) / 1.33) * 180) / Math.PI - 22.08) < 0.05);
  assert.ok(Math.abs(10 ** -0.301 - 0.5) < 0.002);
});

test('el examen semestral de QF-203 cubre los 4 dominios, claves válidas y actualiza contadores visibles', () => {
  assert.equal(QF203_FINAL_EXAM.length, 12);
  const domains = new Set(QF203_FINAL_EXAM.map(q => q.domain));
  assert.deepEqual(
    [...domains].sort(),
    ['Caso aplicado', 'Conocimiento', 'Cálculo', 'Interpretación'],
  );

  const ids = new Set<string>();
  for (const q of QF203_FINAL_EXAM) {
    assert.ok(!ids.has(q.id), `ID duplicado ${q.id}`);
    ids.add(q.id);
    assert.equal(q.options.length, 4, q.id);
    assert.ok(q.correct >= 0 && q.correct < q.options.length, q.id);
    assert.ok(q.explanation.length >= 30, q.id);
  }

  const trackHtml = renderToStaticMarkup(<UniversityPharmacyTrack />);
  const all = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects);
  const devCount = all.filter(s => s.status === 'desarrollado').length;
  const idxCount = all.filter(s => s.status === 'indice').length;
  assert.ok(trackHtml.includes(`${devCount} asignaturas con clase profunda`));
  assert.ok(trackHtml.includes(`${idxCount} asignaturas en índice estructural`));
  assert.ok(trackHtml.includes('Sem 2'));
});
