import { test } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { UNIVERSITY_SEMESTERS } from './quimicaFarmaciaTrack';
import { QF504_UNITS, QF504_FINAL_EXAM } from './qf504BotanicaFarmacognosia';
import {
  AUDIT_CRITERIA,
  BATCH_DATASETS,
  DOSSIER_PRESETS,
  METABOLITE_FAMILIES,
  PLANT_ORGANS,
  PLANT_TISSUES,
  REF_CHROM_PEAKS,
  SAMPLE_CHROM_PROFILES,
  computeBatchStats,
  evaluateChromAt,
  scoreAuditCriteria,
} from './botanyVisuals';
import { StudyLesson } from '../../components/StudyLesson';
import { UniversityPharmacyTrack } from '../../components/UniversityPharmacyTrack';

test('QF-504 completa Semestre V (4/4) y preserva las 20 asignaturas previas en la malla de 41 ramos', () => {
  const all = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects);
  assert.equal(all.length, 41);

  const developedCodes = all
    .filter(s => s.status === 'desarrollado')
    .map(s => s.code);
  for (const required of [
    'QF-101', 'QF-102', 'QF-103', 'QF-104',
    'QF-201', 'QF-202', 'QF-203', 'QF-204',
    'QF-301', 'QF-302', 'QF-303', 'QF-304',
    'QF-401', 'QF-402', 'QF-403', 'QF-404',
    'QF-501', 'QF-502', 'QF-503', 'QF-504',
    'QF-801',
  ]) {
    assert.ok(developedCodes.includes(required), `Debe preservar ${required}`);
  }
  assert.ok(developedCodes.length >= 21);

  const sem5 = UNIVERSITY_SEMESTERS[4].subjects;
  assert.equal(sem5.length, 4);
  assert.ok(sem5.every(s => s.status === 'desarrollado'), 'Semestre V debe estar completo 4/4');

  const indexOnly = all.filter(s => s.status === 'indice');
  assert.equal(indexOnly.length, 41 - developedCodes.length);
});

test('QF-504 cubre 16 semanas en 4 unidades, 8 capítulos completos, 6 recursos SVG interactivos y renderiza sin errores', () => {
  const qf504 = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects).find(s => s.code === 'QF-504');
  assert.ok(qf504, 'QF-504 debe existir');
  assert.equal(qf504.title, 'Botánica y Farmacognosia');
  assert.equal(qf504.area, 'Bioquímica y Ciencias Biológicas');
  assert.equal(qf504.status, 'desarrollado');
  assert.equal(qf504.units?.length, 4);
  assert.equal(qf504.finalExam?.length, 12);

  const expectedWeeks = ['Semanas 1–4', 'Semanas 5–8', 'Semanas 9–12', 'Semanas 13–16'];
  const expectedVisuals: Record<string, string> = {
    '1-0': 'plant_organs_compare',
    '1-1': 'plant_tissues_micro',
    '2-1': 'metabolite_families',
    '3-0': 'marker_batch_variability',
    '3-1': 'chromatogram_compare',
    '4-1': 'evidence_traceability_panel',
  };
  const summaries = new Set<string>();
  const caseTitles = new Set<string>();
  let totalChapters = 0;

  for (let i = 0; i < QF504_UNITS.length; i++) {
    const u = QF504_UNITS[i];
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
        <StudyLesson lesson={l} prefix={`qf504-u${u.unitNumber}-c${totalChapters}-`} />,
      );
      assert.ok(
        html.includes('Caso de aplicación') &&
          html.includes('Errores frecuentes y cómo reconocerlos') &&
          html.includes('Resumen de aprendizaje'),
        `Secciones obligatorias renderizadas en ${ch.title}`,
      );

      const key = `${u.unitNumber}-${c}`;
      if (expectedVisuals[key]) {
        assert.equal(l.botanyVisual, expectedVisuals[key], `Visual esperado en ${key}`);
        assert.ok(
          html.includes('Recurso interactivo · Botánica y farmacognosia (datos simulados)'),
          `Debe renderizar recurso en ${key}`,
        );
        assert.ok(
          html.includes('Esquema interactivo'),
          `Debe usar etiqueta Esquema interactivo en ${key}`,
        );
      }
      totalChapters += 1;
    }

    assert.equal(u.evaluation.length, 5, `Unidad ${u.unitNumber} debe tener 5 preguntas`);
    for (const q of u.evaluation) {
      assert.ok(q.id.startsWith(`qf504-u${u.unitNumber}-`));
      assert.ok(['Conocimiento', 'Cálculo', 'Interpretación', 'Caso aplicado'].includes(q.domain));
      assert.ok(q.question.length > 15);
      assert.equal(q.options.length, 4);
      assert.ok(q.correct >= 0 && q.correct < 4);
      assert.ok(q.explanation.length > 25);
    }
  }

  assert.equal(totalChapters, 8);
});

test('QF-504 verifica estadísticas de lotes, cromatogramas simulados, auditoría documental y catálogos', () => {
  assert.equal(PLANT_ORGANS.length, 5);
  assert.equal(PLANT_TISSUES.length, 7);
  assert.equal(METABOLITE_FAMILIES.length, 6);
  assert.equal(BATCH_DATASETS.length, 3);
  assert.equal(SAMPLE_CHROM_PROFILES.length, 4);
  assert.equal(AUDIT_CRITERIA.length, 6);

  // Batch stats
  const stable = computeBatchStats(BATCH_DATASETS[0].values, 1.8, 2.4);
  assert.ok(Math.abs(stable.mean - 2.11) < 1e-6);
  assert.equal(stable.passCount, 6);
  assert.equal(stable.failCount, 0);
  assert.ok(stable.rsdPct < 5);

  const seasonal = computeBatchStats(BATCH_DATASETS[1].values, 1.8, 2.4);
  assert.equal(seasonal.passCount, 3);
  assert.equal(seasonal.failCount, 3);
  assert.ok(seasonal.rsdPct > 18);

  const storage = computeBatchStats(BATCH_DATASETS[2].values, 1.8, 2.4);
  assert.equal(storage.passCount, 3);
  assert.equal(storage.failCount, 3);

  // Chromatogram evaluation
  const refAtP2 = evaluateChromAt(REF_CHROM_PEAKS, 6.5);
  assert.ok(refAtP2 > 85 && refAtP2 <= 100);
  const adulAtAnomaly = evaluateChromAt(SAMPLE_CHROM_PROFILES.find(p => p.id === 'adulterated')!.peaks, 8.7);
  const refAtAnomaly = evaluateChromAt(REF_CHROM_PEAKS, 8.7);
  assert.ok(adulAtAnomaly > 70 && refAtAnomaly < 2);

  // Audit presets
  const mht = scoreAuditCriteria(DOSSIER_PRESETS.find(d => d.id === 'mht_compliant')!.checkedIds);
  assert.equal(mht.score, 100);
  assert.equal(mht.missing.length, 0);
  const partial = scoreAuditCriteria(DOSSIER_PRESETS.find(d => d.id === 'phyto_partial')!.checkedIds);
  assert.equal(partial.score, 50);
  assert.equal(partial.missing.length, 3);
  const informal = scoreAuditCriteria(DOSSIER_PRESETS.find(d => d.id === 'informal_risk')!.checkedIds);
  assert.equal(informal.score, 15);
  assert.equal(informal.missing.length, 5);
});

test('las evaluaciones de unidad (20) y el examen semestral (12) están balanceados y actualizan contadores 21/20', () => {
  const unitDist = [0, 0, 0, 0];
  const seenIds = new Set<string>();
  for (const u of QF504_UNITS) {
    for (const q of u.evaluation) {
      assert.ok(!seenIds.has(q.id), `ID repetido: ${q.id}`);
      seenIds.add(q.id);
      unitDist[q.correct] += 1;
    }
  }
  assert.deepEqual(unitDist, [5, 5, 5, 5]);

  assert.equal(QF504_FINAL_EXAM.length, 12);
  const finalDist = [0, 0, 0, 0];
  for (const q of QF504_FINAL_EXAM) {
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
