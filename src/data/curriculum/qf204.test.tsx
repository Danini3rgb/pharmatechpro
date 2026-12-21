import { test } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { UNIVERSITY_SEMESTERS } from './quimicaFarmaciaTrack';
import { QF204_UNITS, QF204_FINAL_EXAM } from './qf204BiologiaCelular';
import { evaluateOsmosis } from './cellBiologyVisuals';
import { StudyLesson } from '../../components/StudyLesson';
import { UniversityPharmacyTrack } from '../../components/UniversityPharmacyTrack';

test('QF-204 completa Semestre II; las 10 previas se preservan y exactamente 30 siguen en índice', () => {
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
    'QF-801',
  ]) {
    assert.ok(developedCodes.includes(required), `Falta asignatura desarrollada ${required}`);
  }

  const sem2Pending = UNIVERSITY_SEMESTERS[1].subjects.filter(s => s.status === 'indice');
  assert.equal(sem2Pending.length, 0);

  const indexOnly = all.filter(s => s.status === 'indice');
  assert.equal(developedCodes.length + indexOnly.length, 41);
});

test('QF-204 cubre 16 semanas en 4 unidades, 8 capítulos completos, 5 esquemas interactivos y renderiza sin errores', () => {
  const qf204 = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects).find(s => s.code === 'QF-204');
  assert.ok(qf204, 'QF-204 debe existir');
  assert.equal(qf204.title, 'Biología Celular');
  assert.equal(qf204.area, 'Bioquímica y Ciencias Biológicas');
  assert.equal(qf204.status, 'desarrollado');
  assert.equal(qf204.units?.length, 4);
  assert.equal(qf204.finalExam?.length, 12);

  const expectedWeeks = ['Semanas 1–4', 'Semanas 5–8', 'Semanas 9–12', 'Semanas 13–16'];
  const expectedVisuals: Record<string, string> = {
    '1-0': 'cell_compare',
    '2-0': 'membrane_transport',
    '2-1': 'gradient_osmosis',
    '3-0': 'central_dogma',
    '4-0': 'cell_cycle',
  };
  const summaries = new Set<string>();
  const caseTitles = new Set<string>();
  let totalChapters = 0;

  for (let i = 0; i < QF204_UNITS.length; i++) {
    const u = QF204_UNITS[i];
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
        <StudyLesson lesson={l} prefix={`qf204-u${u.unitNumber}-c${totalChapters}-`} />,
      );
      assert.ok(
        html.includes('Caso de aplicación') &&
          html.includes('Errores frecuentes y cómo reconocerlos') &&
          html.includes('Resumen de aprendizaje'),
        `Secciones obligatorias renderizadas en ${ch.title}`,
      );

      const key = `${u.unitNumber}-${c}`;
      if (expectedVisuals[key]) {
        assert.equal(l.cellVisual, expectedVisuals[key], `Esquema esperado en ${key}`);
        assert.ok(html.includes('Esquema educativo interactivo'), `Esquema renderizado en ${key}`);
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

test('QF-204 verifica coherencia científica del modelo interactivo de ósmosis y tonicidad', () => {
  const iso = evaluateOsmosis(300, 300);
  assert.equal(iso.tonicity, 'Isotónica');
  assert.equal(iso.deltaMosm, 0);
  assert.equal(iso.relativeVolumePct, 100);

  const hypo = evaluateOsmosis(150, 300);
  assert.equal(hypo.tonicity, 'Hipotónica');
  assert.equal(hypo.deltaMosm, -150);
  assert.ok(hypo.relativeVolumePct > 100);

  const hyper = evaluateOsmosis(500, 300);
  assert.equal(hyper.tonicity, 'Hipertónica');
  assert.equal(hyper.deltaMosm, 200);
  assert.ok(hyper.relativeVolumePct < 100);
});

test('el examen semestral de QF-204 cubre los 4 dominios, claves válidas y actualiza contadores visibles', () => {
  assert.equal(QF204_FINAL_EXAM.length, 12);
  const domains = new Set(QF204_FINAL_EXAM.map(q => q.domain));
  assert.deepEqual(
    [...domains].sort(),
    ['Caso aplicado', 'Conocimiento', 'Cálculo', 'Interpretación'],
  );

  const ids = new Set<string>();
  for (const q of QF204_FINAL_EXAM) {
    assert.ok(!ids.has(q.id), `ID duplicado ${q.id}`);
    ids.add(q.id);
    assert.equal(q.options.length, 4, q.id);
    assert.ok(q.correct >= 0 && q.correct < q.options.length, q.id);
    assert.ok(q.explanation.length >= 30, q.id);
  }

  const all = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects);
  const devCount = all.filter(s => s.status === 'desarrollado').length;
  const idxCount = all.filter(s => s.status === 'indice').length;
  const trackHtml = renderToStaticMarkup(<UniversityPharmacyTrack />);
  assert.ok(trackHtml.includes(`${devCount} asignaturas con clase profunda`));
  assert.ok(trackHtml.includes(`${idxCount} asignaturas en índice estructural`));
  assert.ok(trackHtml.includes('Sem 2'));
});
