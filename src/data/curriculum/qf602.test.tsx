import { test } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { UNIVERSITY_SEMESTERS } from './quimicaFarmaciaTrack';
import { QF602_UNITS, QF602_FINAL_EXAM } from './qf602FarmacologiaSistemasI';
import {
  AUTONOMIC_RECEPTORS,
  COAG_DRUGS,
  CURVE_MODES,
  DIURETIC_SITES,
  HEMODYNAMIC_PRESETS,
  RAAS_STATES,
  computeCurveComparison,
  computeHemodynamics,
  hillResponse,
} from './systemsPharmVisuals';
import { StudyLesson } from '../../components/StudyLesson';
import { UniversityPharmacyTrack } from '../../components/UniversityPharmacyTrack';

test('QF-602 está desarrollada como asignatura 22; las 21 previas se preservan y 19 siguen en índice', () => {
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
    'QF-503',
    'QF-504',
    'QF-602',
    'QF-801',
  ]);

  const sem6 = UNIVERSITY_SEMESTERS[5].subjects;
  assert.equal(sem6.length, 4);
  assert.equal(sem6.find(s => s.code === 'QF-601')?.status, 'indice');
  assert.equal(sem6.find(s => s.code === 'QF-602')?.status, 'desarrollado');
  assert.equal(sem6.find(s => s.code === 'QF-603')?.status, 'indice');
  assert.equal(sem6.find(s => s.code === 'QF-604')?.status, 'indice');

  const indexOnly = all.filter(s => s.status === 'indice');
  assert.equal(indexOnly.length, 19);
});

test('QF-602 cubre 16 semanas, 4 unidades, 8 capítulos completos, 6 recursos interactivos y renderiza sin errores', () => {
  const qf602 = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects).find(s => s.code === 'QF-602');
  assert.ok(qf602, 'QF-602 debe existir');
  assert.equal(qf602.title, 'Farmacología de Sistemas I');
  assert.equal(qf602.area, 'Farmacología y Toxicología');
  assert.equal(qf602.status, 'desarrollado');
  assert.equal(qf602.units?.length, 4);
  assert.equal(qf602.finalExam?.length, 12);

  const expectedWeeks = ['Semanas 1–4', 'Semanas 5–8', 'Semanas 9–12', 'Semanas 13–16'];
  const expectedVisuals: Record<string, { key: string; nav: string }> = {
    '1-0': { key: 'autonomic_receptors_organs', nav: 'Esquema interactivo' },
    '1-1': { key: 'conc_response_curves', nav: 'Gráfico interactivo' },
    '2-0': { key: 'raas_pathway', nav: 'Esquema interactivo' },
    '2-1': { key: 'cardio_hemodynamics', nav: 'Esquema interactivo' },
    '3-0': { key: 'nephron_diuretics', nav: 'Esquema interactivo' },
    '4-0': { key: 'coagulation_cascade', nav: 'Esquema interactivo' },
  };
  const summaries = new Set<string>();
  const caseTitles = new Set<string>();
  let totalChapters = 0;

  for (let i = 0; i < QF602_UNITS.length; i++) {
    const u = QF602_UNITS[i];
    assert.equal(u.unitNumber, i + 1);
    assert.equal(u.weeks, expectedWeeks[i]);
    assert.equal(u.chapters.length, 2);

    for (let c = 0; c < u.chapters.length; c++) {
      const ch = u.chapters[c];
      const l = ch.lesson;
      assert.ok(l.goal.length >= 40, ch.title);
      assert.ok(l.sections.length >= 3, ch.title);
      assert.ok(l.table && l.table.rows.length >= 5, `Tabla en ${ch.title}`);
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
        <StudyLesson lesson={l} prefix={`qf602-u${u.unitNumber}-c${totalChapters}-`} />,
      );
      assert.ok(
        html.includes('Caso de aplicación') &&
          html.includes('Errores frecuentes y cómo reconocerlos') &&
          html.includes('Resumen de aprendizaje'),
        `Secciones obligatorias renderizadas en ${ch.title}`,
      );

      const key = `${u.unitNumber}-${c}`;
      if (expectedVisuals[key]) {
        assert.equal(l.systemsPharmVisual, expectedVisuals[key].key, `Visual esperado en ${key}`);
        assert.ok(html.includes('Simulación educativa ·'), `Debe etiquetar simulación educativa en ${key}`);
        assert.ok(html.includes(expectedVisuals[key].nav), `Etiqueta nav esperada en ${key}`);
      }
      totalChapters += 1;
    }

    assert.equal(u.evaluation.length, 5, `Unidad ${u.unitNumber} debe tener 5 preguntas`);
    for (const q of u.evaluation) {
      assert.ok(q.id.startsWith(`qf602-u${u.unitNumber}-`));
      assert.ok(['Conocimiento', 'Cálculo', 'Interpretación', 'Caso aplicado'].includes(q.domain));
      assert.ok(q.question.length > 15);
      assert.equal(q.options.length, 4);
      assert.ok(q.correct >= 0 && q.correct < 4);
      assert.ok(q.explanation.length > 25);
    }
  }

  assert.equal(totalChapters, 8);
});

test('QF-602 verifica catálogos interactivos y modelos cuantitativos simulados', () => {
  assert.equal(AUTONOMIC_RECEPTORS.length, 10);
  assert.equal(CURVE_MODES.length, 4);
  assert.equal(RAAS_STATES.length, 6);
  assert.equal(HEMODYNAMIC_PRESETS.length, 6);
  assert.equal(DIURETIC_SITES.length, 5);
  assert.equal(COAG_DRUGS.length, 9);

  // Hill response at EC50 is Emax / 2
  assert.ok(Math.abs(hillResponse(10, 100, 10, 1) - 50) < 1e-6);

  // Competitive antagonism shifts EC50 by (1 + [I]/Ki) without altering Emax
  const comp = computeCurveComparison({
    mode: 'competitive_antagonist',
    potencyFactor: 4,
    partialAlpha: 0.5,
    hillN: 1,
  });
  assert.equal(comp.modEMax, 100);
  assert.equal(comp.modEC50, 50);
  assert.equal(comp.shiftRatio, 5);

  // Non-competitive lowers Emax
  const nonComp = computeCurveComparison({
    mode: 'noncompetitive_antagonist',
    potencyFactor: 4,
    partialAlpha: 0.5,
    hillN: 1,
  });
  assert.equal(nonComp.modEMax, 50);
  assert.equal(nonComp.modEC50, 10);

  // Hemodynamics: beta blocker lowers O2 demand vs basal
  const basal = computeHemodynamics(HEMODYNAMIC_PRESETS.find(p => p.id === 'basal')!.inputs);
  const bb = computeHemodynamics(HEMODYNAMIC_PRESETS.find(p => p.id === 'bb')!.inputs);
  assert.ok(basal.mapMmHg > 88 && basal.mapMmHg < 98);
  assert.ok(bb.o2DemandIndex < basal.o2DemandIndex * 0.8);
});

test('QF-602 evalúa 20 preguntas de unidad + 12 de examen final balanceadas y actualiza contadores 22/19', () => {
  const unitDist = [0, 0, 0, 0];
  const seenIds = new Set<string>();
  for (const u of QF602_UNITS) {
    for (const q of u.evaluation) {
      assert.ok(!seenIds.has(q.id), `ID repetido: ${q.id}`);
      seenIds.add(q.id);
      unitDist[q.correct] += 1;
    }
  }
  assert.deepEqual(unitDist, [5, 5, 5, 5]);

  assert.equal(QF602_FINAL_EXAM.length, 12);
  const finalDist = [0, 0, 0, 0];
  for (const q of QF602_FINAL_EXAM) {
    assert.ok(!seenIds.has(q.id), `ID repetido: ${q.id}`);
    seenIds.add(q.id);
    assert.ok(['Conocimiento', 'Cálculo', 'Interpretación', 'Caso aplicado'].includes(q.domain));
    assert.ok(q.question.length > 15);
    assert.equal(q.options.length, 4);
    assert.ok(q.correct >= 0 && q.correct < 4);
    finalDist[q.correct] += 1;
    assert.ok(q.explanation.length > 25);
  }
  assert.deepEqual(finalDist, [3, 3, 3, 3]);

  const trackHtml = renderToStaticMarkup(<UniversityPharmacyTrack />);
  assert.ok(trackHtml.includes('22 asignaturas con clase profunda'));
  assert.ok(trackHtml.includes('19 asignaturas en índice estructural'));
  assert.ok(trackHtml.includes('Sem 6'));
});
