import { test } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { UNIVERSITY_SEMESTERS } from './quimicaFarmaciaTrack';
import { QF503_UNITS, QF503_FINAL_EXAM } from './qf503FarmacologiaGeneral';
import {
  PK_SCENARIOS,
  computeAccumulationModel,
  computeAntagonismCurve,
  computeBatemanModel,
  computeHillEffect,
  computeOneCompartmentIV,
  computePEC50,
  evaluatePkScenario,
} from './pharmacologyVisuals';
import { StudyLesson } from '../../components/StudyLesson';
import { UniversityPharmacyTrack } from '../../components/UniversityPharmacyTrack';

test('QF-503 se preserva desarrollado junto con las 19 asignaturas previas dentro de las 41 del plan', () => {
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
    'QF-503',
    'QF-801',
  ]) {
    assert.ok(developedCodes.has(code), `${code} debe permanecer desarrollada`);
  }

  const indexOnly = all.filter(s => s.status === 'indice');
  assert.equal(developedCodes.size + indexOnly.length, 41);
  assert.ok(developedCodes.size >= 20);
});

test('QF-503 cubre 16 semanas en 4 unidades, 8 capítulos completos, 6 simuladores interactivos y renderiza sin errores', () => {
  const qf503 = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects).find(s => s.code === 'QF-503');
  assert.ok(qf503, 'QF-503 debe existir');
  assert.equal(qf503.title, 'Farmacología General');
  assert.equal(qf503.area, 'Farmacología y Toxicología');
  assert.equal(qf503.status, 'desarrollado');
  assert.equal(qf503.units?.length, 4);
  assert.equal(qf503.finalExam?.length, 12);

  const expectedWeeks = ['Semanas 1–4', 'Semanas 5–8', 'Semanas 9–12', 'Semanas 13–16'];
  const expectedVisuals: Record<string, string> = {
    '1-0': 'bioavailability_auc',
    '1-1': 'pk_one_compartment',
    '2-0': 'accumulation_steady_state',
    '2-1': 'concentration_response_ec50',
    '3-0': 'pk_variability_interactions',
    '4-1': 'agonism_antagonism_compare',
  };
  const summaries = new Set<string>();
  const caseTitles = new Set<string>();
  let totalChapters = 0;

  for (let i = 0; i < QF503_UNITS.length; i++) {
    const u = QF503_UNITS[i];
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
        <StudyLesson lesson={l} prefix={`qf503-u${u.unitNumber}-c${totalChapters}-`} />,
      );
      assert.ok(
        html.includes('Caso de aplicación') &&
          html.includes('Errores frecuentes y cómo reconocerlos') &&
          html.includes('Resumen de aprendizaje'),
        `Secciones obligatorias renderizadas en ${ch.title}`,
      );

      const key = `${u.unitNumber}-${c}`;
      if (expectedVisuals[key]) {
        assert.equal(l.pharmacologyVisual, expectedVisuals[key], `Visual esperado en ${key}`);
        assert.ok(
          html.includes('Simulador interactivo · Farmacología general (datos simulados)'),
          `Debe renderizar simulador en ${key}`,
        );
        assert.ok(
          html.includes('Gráfico interactivo'),
          `Debe usar etiqueta Gráfico interactivo en ${key}`,
        );
        assert.ok(html.includes('DATOS SIMULADOS EDUCATIVOS'), `Disclaimer en ${key}`);
      }
      totalChapters += 1;
    }

    assert.equal(u.evaluation.length, 5, `Unidad ${u.unitNumber} debe tener 5 preguntas`);
    for (const q of u.evaluation) {
      assert.ok(q.id.startsWith(`qf503-u${u.unitNumber}-`));
      assert.ok(['Conocimiento', 'Cálculo', 'Interpretación', 'Caso aplicado'].includes(q.domain));
      assert.equal(q.options.length, 4);
      assert.ok(q.correct >= 0 && q.correct < 4);
      assert.ok(q.explanation.length > 25);
    }
  }

  assert.equal(totalChapters, 8);
});

test('QF-503 verifica independientemente cálculos PK (IV, Bateman, SS, escenarios) y PD (Hill, pEC50, antagonismo)', () => {
  // 1. One-compartment IV bolus
  const iv = computeOneCompartmentIV(200, 40, 4);
  assert.equal(iv.c0, 5);
  assert.equal(iv.ke, 0.1);
  assert.ok(Math.abs(iv.tHalf - Math.LN2 / 0.1) < 1e-6);
  assert.equal(iv.aucInf, 50);
  assert.ok(Math.abs(iv.concAt(iv.tHalf) - 2.5) < 1e-6);
  assert.ok(Math.abs(iv.concAt(2 * iv.tHalf) - 1.25) < 1e-6);

  // 2. Bateman & Bioavailability
  const bat = computeBatemanModel({ ivDoseMg: 200, evDoseMg: 400, F: 0.5, ka: 1.2, vdL: 40, clLh: 4 });
  assert.equal(bat.aucIV, 50);
  assert.equal(bat.aucEV, 50);
  assert.ok(Math.abs(bat.fRecovered - 0.5) < 1e-6);
  assert.ok(Math.abs(bat.tMax - Math.log(12) / 1.1) < 1e-6);
  assert.ok(Math.abs(bat.cMax - 3.99) < 0.02);

  // Flip-flop boundary guard (ka === ke)
  const batEq = computeBatemanModel({ ivDoseMg: 200, evDoseMg: 200, F: 1, ka: 0.1, vdL: 40, clLh: 4 });
  assert.ok(Number.isFinite(batEq.tMax) && Math.abs(batEq.tMax - 10) < 1e-3);

  // 3. Multiple-dose accumulation (tau = tHalf -> R_ac = 2)
  const acc = computeAccumulationModel(200, 8, 8, 40);
  assert.ok(Math.abs(acc.rAc - 2.0) < 1e-6);
  assert.ok(Math.abs(acc.cssMax - 10.0) < 1e-6);
  assert.ok(Math.abs(acc.cssMin - 5.0) < 1e-6);
  assert.ok(Math.abs(acc.cssAvg - 7.2135) < 1e-2);
  assert.ok(Math.abs(acc.fractionSSAfterDoses(3) - 0.875) < 1e-6);
  assert.equal(acc.time97SS, 40);

  // 4. Hill equation & pEC50
  assert.equal(computeHillEffect(10, 100, 10, 1), 50);
  assert.equal(computeHillEffect(40, 100, 10, 1), 80);
  assert.ok(Math.abs(computeHillEffect(25, 80, 5, 2) - 50000 / 650) < 1e-6);
  assert.ok(Math.abs(computePEC50(10) - 8.0) < 1e-6);
  assert.ok(Math.abs(computePEC50(100) - 7.0) < 1e-6);

  // 5. Agonism / Antagonism models
  const comp = computeAntagonismCurve({ mode: 'competitive', concNm: 40, inhibitorRatio: 3 });
  assert.equal(comp.eMaxApp, 100);
  assert.equal(comp.ec50App, 40);
  assert.equal(comp.effect, 50);

  const ncomp = computeAntagonismCurve({ mode: 'noncompetitive', concNm: 10, inhibitorRatio: 3 });
  assert.equal(ncomp.eMaxApp, 25);
  assert.equal(ncomp.ec50App, 10);
  assert.equal(ncomp.effect, 12.5);

  const part = computeAntagonismCurve({ mode: 'partial_agonist', concNm: 0, inhibitorRatio: 10 });
  assert.ok(part.effect > 35 && part.effect < 46);

  // 6. Scenarios catalog
  assert.ok(PK_SCENARIOS.length >= 6);
  const inhib = evaluatePkScenario(PK_SCENARIOS.find(s => s.id === 'cyp_inhibition')!);
  assert.ok(Math.abs(inhib.aucRatio - 2.5) < 1e-6);
  const induct = evaluatePkScenario(PK_SCENARIOS.find(s => s.id === 'cyp_induction')!);
  assert.ok(Math.abs(induct.aucRatio - 5 / 9) < 1e-6);
  const highVd = evaluatePkScenario(PK_SCENARIOS.find(s => s.id === 'high_vd')!);
  assert.ok(Math.abs(highVd.aucRatio - 1.0) < 1e-6);
  assert.ok(Math.abs(highVd.tHalf / ((Math.LN2 * 40) / 5) - 1.5) < 1e-6);
});

test('las evaluaciones de unidad (20) y el examen semestral (12) están balanceados y actualizan contadores visibles', () => {
  const unitDist = [0, 0, 0, 0];
  const seenIds = new Set<string>();
  for (const u of QF503_UNITS) {
    for (const q of u.evaluation) {
      assert.ok(!seenIds.has(q.id), `ID repetido: ${q.id}`);
      seenIds.add(q.id);
      unitDist[q.correct] += 1;
    }
  }
  assert.deepEqual(unitDist, [5, 5, 5, 5]);

  assert.equal(QF503_FINAL_EXAM.length, 12);
  const finalDist = [0, 0, 0, 0];
  for (const q of QF503_FINAL_EXAM) {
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

  const all = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects);
  const devCount = all.filter(s => s.status === 'desarrollado').length;
  const idxCount = all.filter(s => s.status === 'indice').length;
  const trackHtml = renderToStaticMarkup(<UniversityPharmacyTrack />);
  assert.ok(trackHtml.includes(`${devCount} asignaturas con clase profunda`));
  assert.ok(trackHtml.includes(`${idxCount} asignaturas en índice estructural`));
  assert.ok(trackHtml.includes('Sem 5'));
});
