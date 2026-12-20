import { test } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { UNIVERSITY_SEMESTERS } from './quimicaFarmaciaTrack';
import { QF104_UNITS, QF104_FINAL_EXAM } from './qf104OrientacionFarmaceutica';
import { StudyLesson } from '../../components/StudyLesson';
import { UniversityPharmacyTrack } from '../../components/UniversityPharmacyTrack';

test('QF-104 completa Semestre I y las asignaturas desarrolladas previas se preservan intactas', () => {
  const all = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects);
  assert.equal(all.length, 41);

  const developedCodes = all
    .filter(s => s.status === 'desarrollado')
    .map(s => s.code);
  for (const required of ['QF-101', 'QF-102', 'QF-103', 'QF-104', 'QF-301', 'QF-302', 'QF-801']) {
    assert.ok(developedCodes.includes(required), `Falta asignatura desarrollada ${required}`);
  }

  const sem1Pending = UNIVERSITY_SEMESTERS[0].subjects.filter(s => s.status === 'indice');
  assert.equal(sem1Pending.length, 0);
});

test('QF-104 cubre 16 semanas en 4 unidades, 8 capítulos completos, sin duplicados y renderiza sin errores', () => {
  const qf104 = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects).find(s => s.code === 'QF-104');
  assert.ok(qf104, 'QF-104 debe existir');
  assert.equal(qf104.title, 'Orientación Farmacéutica');
  assert.equal(qf104.status, 'desarrollado');
  assert.equal(qf104.units?.length, 4);
  assert.equal(qf104.finalExam?.length, 12);

  const expectedWeeks = ['Semanas 1–4', 'Semanas 5–8', 'Semanas 9–12', 'Semanas 13–16'];
  const summaries = new Set<string>();
  const caseTitles = new Set<string>();
  let totalChapters = 0;

  for (let i = 0; i < QF104_UNITS.length; i++) {
    const u = QF104_UNITS[i];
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

      assert.ok(!summaries.has(l.unitSummary!), `Resumen duplicado en ${ch.title}`);
      assert.ok(!caseTitles.has(l.applicationCase!.title), `Caso duplicado en ${ch.title}`);
      summaries.add(l.unitSummary!);
      caseTitles.add(l.applicationCase!.title);

      const html = renderToStaticMarkup(
        <StudyLesson lesson={l} prefix={`qf104-u${u.unitNumber}-c${totalChapters}-`} />,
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

test('el examen semestral de QF-104 cubre los 4 dominios, claves válidas y actualiza contadores visibles', () => {
  assert.equal(QF104_FINAL_EXAM.length, 12);
  const domains = new Set(QF104_FINAL_EXAM.map(q => q.domain));
  assert.deepEqual(
    [...domains].sort(),
    ['Caso aplicado', 'Conocimiento', 'Cálculo', 'Interpretación'],
  );

  const ids = new Set<string>();
  for (const q of QF104_FINAL_EXAM) {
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
  assert.ok(trackHtml.includes('QF-104'));
  assert.ok(trackHtml.includes('Orientación Farmacéutica'));
});
