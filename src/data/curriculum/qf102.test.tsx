import { test } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { UNIVERSITY_SEMESTERS } from './quimicaFarmaciaTrack';
import { QF102_UNITS, QF102_FINAL_EXAM } from './qf102AlgebraCalculo';
import { StudyLesson } from '../../components/StudyLesson';
import { UniversityPharmacyTrack } from '../../components/UniversityPharmacyTrack';

test('QF-102 y las demás asignaturas desarrolladas previas se preservan intactas', () => {
  const all = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects);
  assert.equal(all.length, 41);

  const developedCodes = all
    .filter(s => s.status === 'desarrollado')
    .map(s => s.code);
  for (const required of ['QF-101', 'QF-102', 'QF-301', 'QF-302', 'QF-801']) {
    assert.ok(developedCodes.includes(required), `Falta asignatura desarrollada ${required}`);
  }
});

test('QF-102 cubre 16 semanas en 4 unidades, 8 capítulos completos y renderiza sin errores', () => {
  const qf102 = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects).find(s => s.code === 'QF-102');
  assert.ok(qf102, 'QF-102 debe existir');
  assert.equal(qf102.status, 'desarrollado');
  assert.equal(qf102.units?.length, 4);
  assert.equal(qf102.finalExam?.length, 12);

  const expectedWeeks = ['Semanas 1–4', 'Semanas 5–8', 'Semanas 9–12', 'Semanas 13–16'];
  let totalChapters = 0;

  for (let i = 0; i < QF102_UNITS.length; i++) {
    const u = QF102_UNITS[i];
    assert.equal(u.unitNumber, i + 1);
    assert.equal(u.weeks, expectedWeeks[i]);
    assert.equal(u.chapters.length, 2);

    for (const ch of u.chapters) {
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

      const html = renderToStaticMarkup(
        <StudyLesson lesson={l} prefix={`qf102-u${u.unitNumber}-c${totalChapters}-`} />,
      );
      assert.ok(
        html.includes('Caso de aplicación') &&
          html.includes('Errores frecuentes y cómo reconocerlos') &&
          html.includes('Resumen de aprendizaje'),
        `Secciones obligatorias renderizadas en ${ch.title}`,
      );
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

test('la evaluación final semestral de QF-102 cubre los 4 dominios y claves válidas', () => {
  assert.equal(QF102_FINAL_EXAM.length, 12);
  const domains = new Set(QF102_FINAL_EXAM.map(q => q.domain));
  assert.deepEqual(
    [...domains].sort(),
    ['Caso aplicado', 'Conocimiento', 'Cálculo', 'Interpretación'],
  );

  const ids = new Set<string>();
  for (const q of QF102_FINAL_EXAM) {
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
  assert.ok(trackHtml.includes('QF-102'));
  assert.ok(trackHtml.includes('4 unidades (16 sem.)'));
});
