import { test } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { UNIVERSITY_SEMESTERS } from './quimicaFarmaciaTrack';
import { QF304_UNITS, QF304_FINAL_EXAM } from './qf304FisiologiaCelular';
import {
  drivingForceMv,
  evaluateAtpCoupling,
  evaluateVolumeResponse,
  ghkPotentialMv,
  nernstMv,
} from './cellPhysiologyVisuals';
import { StudyLesson } from '../../components/StudyLesson';
import { UniversityPharmacyTrack } from '../../components/UniversityPharmacyTrack';

test('QF-304 completa Semestre III; las 12 previas y QF-304 permanecen desarrolladas', () => {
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
    'QF-801',
  ];
  for (const code of required) {
    assert.ok(developedCodes.has(code), `Falta asignatura desarrollada: ${code}`);
  }

  const sem3Pending = UNIVERSITY_SEMESTERS[2].subjects.filter(s => s.status === 'indice');
  assert.equal(sem3Pending.length, 0);

  const indexOnly = all.filter(s => s.status === 'indice');
  assert.equal(developedCodes.size + indexOnly.length, 41);
});

test('QF-304 cubre 16 semanas en 4 unidades, 8 capítulos completos, 6 esquemas interactivos y renderiza sin errores', () => {
  const qf304 = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects).find(s => s.code === 'QF-304');
  assert.ok(qf304, 'QF-304 debe existir');
  assert.equal(qf304.title, 'Fisiología Celular');
  assert.equal(qf304.area, 'Bioquímica y Ciencias Biológicas');
  assert.equal(qf304.status, 'desarrollado');
  assert.equal(qf304.units?.length, 4);
  assert.equal(qf304.finalExam?.length, 12);

  const expectedWeeks = ['Semanas 1–4', 'Semanas 5–8', 'Semanas 9–12', 'Semanas 13–16'];
  const expectedVisuals: Record<string, string> = {
    '1-0': 'volume_homeostasis',
    '1-1': 'electrochemical_gradient',
    '2-0': 'nernst_ghk',
    '2-1': 'action_potential_phases',
    '3-0': 'atp_function_coupling',
    '3-1': 'gpcr_signaling_cascade',
  };
  const summaries = new Set<string>();
  const caseTitles = new Set<string>();
  let totalChapters = 0;

  for (let i = 0; i < QF304_UNITS.length; i++) {
    const u = QF304_UNITS[i];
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
        <StudyLesson lesson={l} prefix={`qf304-u${u.unitNumber}-c${totalChapters}-`} />,
      );
      assert.ok(
        html.includes('Caso de aplicación') &&
          html.includes('Errores frecuentes y cómo reconocerlos') &&
          html.includes('Resumen de aprendizaje'),
        `Secciones obligatorias renderizadas en ${ch.title}`,
      );

      const key = `${u.unitNumber}-${c}`;
      if (expectedVisuals[key]) {
        assert.equal(l.physioVisual, expectedVisuals[key], `Visual esperado en ${key}`);
        assert.ok(html.includes('Esquema fisiológico interactivo'), `Debe renderizar esquema en ${key}`);
      }
      totalChapters += 1;
    }

    assert.equal(u.evaluation.length, 5, `Unidad ${u.unitNumber} debe tener 5 preguntas`);
    for (const q of u.evaluation) {
      assert.ok(q.id.startsWith(`qf304-u${u.unitNumber}-`));
      assert.ok(q.domain);
      assert.equal(q.options.length, 4);
      assert.ok(q.correct >= 0 && q.correct < 4);
      assert.ok(q.explanation.length > 25);
    }
  }

  assert.equal(totalChapters, 8);
});

test('QF-304 verifica coherencia científica exacta de Nernst, GHK, tonicidad y acoplamiento ATP', () => {
  // Nernst a 37 °C
  assert.ok(Math.abs(nernstMv(1, 4, 140) - -95.0) < 0.2);
  assert.ok(Math.abs(nernstMv(1, 145, 12) - 66.6) < 0.2);
  assert.ok(Math.abs(nernstMv(-1, 110, 10) - -64.0) < 0.2);
  assert.ok(Math.abs(nernstMv(2, 1.8, 0.0001) - 130.8) < 0.2);

  // Fuerza impulsora
  assert.ok(drivingForceMv(-70, -95) > 0);
  assert.ok(drivingForceMv(-70, 66.6) < -130);

  // GHK: reposo, hiperpotasemia y pico PA
  const vRest = ghkPotentialMv(0.04, 4.0);
  const vHyperK = ghkPotentialMv(0.04, 8.0);
  const vPeak = ghkPotentialMv(20, 4.0);
  assert.ok(Math.abs(vRest - -69.1) < 0.3);
  assert.ok(vHyperK > vRest);
  assert.ok(vPeak > 40);

  // Volumen / tonicidad
  assert.equal(evaluateVolumeResponse(200).tonicityLabel, 'Hipotónica');
  assert.equal(evaluateVolumeResponse(300).tonicityLabel, 'Isotónica');
  assert.equal(evaluateVolumeResponse(450).tonicityLabel, 'Hipertónica');

  // ATP coupling
  assert.ok(evaluateAtpCoupling(100).pumpPct > evaluateAtpCoupling(30).pumpPct);
  assert.ok(evaluateAtpCoupling(10).swellingRisk.includes('Alto'));
});

test('el examen semestral de QF-304 cubre 12 preguntas válidas y actualiza contadores visibles', () => {
  assert.equal(QF304_FINAL_EXAM.length, 12);
  const ids = new Set<string>();
  for (const q of QF304_FINAL_EXAM) {
    assert.ok(!ids.has(q.id), `ID repetido: ${q.id}`);
    ids.add(q.id);
    assert.ok(q.domain);
    assert.equal(q.options.length, 4);
    assert.ok(q.correct >= 0 && q.correct < 4);
    assert.ok(q.explanation.length > 25);
  }

  const allSubjects = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects);
  const devCount = allSubjects.filter(s => s.status === 'desarrollado').length;
  const idxCount = allSubjects.filter(s => s.status === 'indice').length;
  const trackHtml = renderToStaticMarkup(<UniversityPharmacyTrack />);
  assert.ok(trackHtml.includes(`${devCount} asignaturas con clase profunda`));
  assert.ok(trackHtml.includes(`${idxCount} asignaturas en índice estructural`));
  assert.ok(trackHtml.includes('Sem 3'));
});
