import { test } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { UNIVERSITY_SEMESTERS } from './quimicaFarmaciaTrack';
import { QF501_UNITS, QF501_FINAL_EXAM } from './qf501Bioquimica';
import {
  AMINO_ACIDS,
  ATP_BALANCE_MODELS,
  METABOLIC_STATES,
  PATHWAY_NODES,
  computeAminoAcidPI,
  computeInhibition,
  computeMichaelisMenten,
  computeNetChargeAtPH,
} from './biochemistryVisuals';
import { StudyLesson } from '../../components/StudyLesson';
import { UniversityPharmacyTrack } from '../../components/UniversityPharmacyTrack';

test('QF-501 se preserva desarrollado junto con las 17 asignaturas previas dentro de las 41 del plan', () => {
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
    'QF-801',
  ]) {
    assert.ok(developedCodes.has(code), `${code} debe permanecer desarrollada`);
  }

  const indexOnly = all.filter(s => s.status === 'indice');
  assert.equal(developedCodes.size + indexOnly.length, 41);
  assert.ok(developedCodes.size >= 18);
});

test('QF-501 cubre 16 semanas en 4 unidades, 8 capítulos completos, 6 diagramas interactivos y renderiza sin errores', () => {
  const qf501 = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects).find(s => s.code === 'QF-501');
  assert.ok(qf501, 'QF-501 debe existir');
  assert.equal(qf501.title, 'Bioquímica');
  assert.equal(qf501.area, 'Bioquímica y Ciencias Biológicas');
  assert.equal(qf501.status, 'desarrollado');
  assert.equal(qf501.units?.length, 4);
  assert.equal(qf501.finalExam?.length, 12);

  const expectedWeeks = ['Semanas 1–4', 'Semanas 5–8', 'Semanas 9–12', 'Semanas 13–16'];
  const expectedVisuals: Record<string, string> = {
    '1-0': 'amino_acid_titration',
    '2-0': 'michaelis_menten_kinetics',
    '2-1': 'enzyme_inhibition_compare',
    '3-0': 'glycolysis_cac_integration',
    '3-1': 'metabolic_atp_balance',
    '4-1': 'fed_fasting_integration',
  };
  const summaries = new Set<string>();
  const caseTitles = new Set<string>();
  let totalChapters = 0;

  for (let i = 0; i < QF501_UNITS.length; i++) {
    const u = QF501_UNITS[i];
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
        <StudyLesson lesson={l} prefix={`qf501-u${u.unitNumber}-c${totalChapters}-`} />,
      );
      assert.ok(
        html.includes('Caso de aplicación') &&
          html.includes('Errores frecuentes y cómo reconocerlos') &&
          html.includes('Resumen de aprendizaje'),
        `Secciones obligatorias renderizadas en ${ch.title}`,
      );

      const key = `${u.unitNumber}-${c}`;
      if (expectedVisuals[key]) {
        assert.equal(l.biochemVisual, expectedVisuals[key], `Visual esperado en ${key}`);
        assert.ok(
          html.includes('Diagrama interactivo de bioquímica'),
          `Debe renderizar diagrama en ${key}`,
        );
        assert.ok(html.includes('Esquema interactivo'), `Debe usar etiqueta Esquema interactivo en ${key}`);
      }
      totalChapters += 1;
    }

    assert.equal(u.evaluation.length, 5, `Unidad ${u.unitNumber} debe tener 5 preguntas`);
    for (const q of u.evaluation) {
      assert.ok(q.id.startsWith(`qf501-u${u.unitNumber}-`));
      assert.ok(['Conocimiento', 'Cálculo', 'Interpretación', 'Caso aplicado'].includes(q.domain));
      assert.equal(q.options.length, 4);
      assert.ok(q.correct >= 0 && q.correct < 4);
      assert.ok(q.explanation.length > 25);
    }
  }

  assert.equal(totalChapters, 8);
});

test('QF-501 verifica cálculos de pI, carga neta, Michaelis-Menten, inhibición y balances de ATP', () => {
  // Titulación y pI (carga neta = 0 exactamente en pI)
  for (const aa of AMINO_ACIDS) {
    const pI = computeAminoAcidPI(aa);
    const charge = computeNetChargeAtPH(aa, pI);
    assert.ok(Math.abs(charge) < 0.01, `Carga en pI debe ser ~0 para ${aa.name}: ${charge}`);
  }
  const gly = AMINO_ACIDS.find(a => a.id === 'glycine')!;
  const glu = AMINO_ACIDS.find(a => a.id === 'glutamate')!;
  const lys = AMINO_ACIDS.find(a => a.id === 'lysine')!;
  assert.ok(Math.abs(computeAminoAcidPI(gly) - 5.97) < 0.01);
  assert.ok(Math.abs(computeAminoAcidPI(glu) - 3.22) < 0.01);
  assert.ok(Math.abs(computeAminoAcidPI(lys) - 9.74) < 0.01);

  // Michaelis-Menten
  const mmHalf = computeMichaelisMenten(100, 8, 8, 0.5);
  assert.equal(mmHalf.v0, 50);
  assert.equal(mmHalf.kCatMin, 200);
  assert.equal(mmHalf.effMmMin, 25);
  const mmHigh = computeMichaelisMenten(100, 8, 32, 0.5);
  assert.ok(Math.abs(mmHigh.v0 - 80) < 1e-6);

  // Inhibición reversible
  const comp = computeInhibition('competitive', 100, 8, 3, 1);
  assert.equal(comp.vMaxApp, 100);
  assert.equal(comp.kMApp, 24);
  const noncomp = computeInhibition('noncompetitive', 100, 8, 2, 2);
  assert.equal(noncomp.vMaxApp, 50);
  assert.equal(noncomp.kMApp, 8);
  const uncomp = computeInhibition('uncompetitive', 100, 8, 1, 2);
  assert.equal(uncomp.vMaxApp, 50);
  assert.equal(uncomp.kMApp, 4);
  const mixed = computeInhibition('mixed', 100, 8, 3, 2);
  assert.equal(mixed.vMaxApp, 50);
  assert.equal(mixed.kMApp, 12);

  // Balances de ATP y nodos
  const byId = Object.fromEntries(ATP_BALANCE_MODELS.map(m => [m.id, m.totalAtp]));
  assert.equal(byId.anaerobic, 2);
  assert.equal(byId.glucose_g3p, 30);
  assert.equal(byId.glucose_malate, 32);
  assert.equal(byId.palmitate, 106);
  assert.equal(PATHWAY_NODES.length, 6);
  assert.equal(METABOLIC_STATES.length, 4);
});

test('las evaluaciones de unidad (20) y el examen semestral (12) están balanceados y actualizan contadores visibles', () => {
  const unitDist = [0, 0, 0, 0];
  for (const u of QF501_UNITS) {
    for (const q of u.evaluation) unitDist[q.correct] += 1;
  }
  assert.deepEqual(unitDist, [5, 5, 5, 5]);

  assert.equal(QF501_FINAL_EXAM.length, 12);
  const ids = new Set<string>();
  const finalDist = [0, 0, 0, 0];
  for (const q of QF501_FINAL_EXAM) {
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
