import { test } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { STUDY_COURSES } from './index';
import { LESSONS } from './lessons';
import { ADVANCED_MODULES } from './advancedModules';
import {
  SEMESTER_EXAMS,
  ADVANCED_MODULE_EXAMS,
  getUnitAssessment,
  calculateChileanReferenceGrade,
} from './unitSemesterAssessments';
import { UNIVERSITY_SEMESTERS } from './quimicaFarmaciaTrack';
import { UniversityPharmacyTrack } from '../../components/UniversityPharmacyTrack';
import { StudyLesson } from '../../components/StudyLesson';

test('los 94 capítulos de semestres 2 a 4 tienen profundización original, caso, errores frecuentes y resumen', () => {
  const summaries = new Set<string>();
  const caseTitles = new Set<string>();
  let count = 0;

  for (const course of STUDY_COURSES.filter(c => c.semester >= 2)) {
    for (const chapter of course.chapters) {
      const lesson = LESSONS[course.id]?.[chapter.title];
      assert.ok(lesson, `Falta clase: ${course.id} / ${chapter.title}`);
      assert.ok(lesson.table && lesson.table.rows.length >= 3, `Falta tabla comparativa: ${course.id} / ${chapter.title}`);
      assert.ok(lesson.applicationCase?.title, `Falta caso aplicado: ${course.id} / ${chapter.title}`);
      assert.ok((lesson.commonErrors?.length ?? 0) >= 2, `Faltan errores frecuentes: ${course.id} / ${chapter.title}`);
      assert.ok(lesson.unitSummary && lesson.unitSummary.length >= 40, `Falta resumen: ${course.id} / ${chapter.title}`);
      assert.ok(lesson.sources.every(([, url]) => url.startsWith('https://')), `Fuente no HTTPS en ${chapter.title}`);

      // Zero duplicate filler across chapters
      assert.ok(!summaries.has(lesson.unitSummary), `Resumen duplicado: ${chapter.title}`);
      assert.ok(!caseTitles.has(lesson.applicationCase.title), `Caso duplicado: ${chapter.title}`);
      summaries.add(lesson.unitSummary);
      caseTitles.add(lesson.applicationCase.title);

      const html = renderToStaticMarkup(<StudyLesson lesson={lesson} prefix={`exp-${count}-`} />);
      assert.ok(html.includes('Caso de aplicación') && html.includes('Errores frecuentes y cómo reconocerlos') && html.includes('Resumen de aprendizaje'));
      count++;
    }
  }
  assert.equal(count, 94);
});

test('los 3 módulos avanzados (18 clases) tienen errores frecuentes, resumen y evaluación', () => {
  for (const mod of ADVANCED_MODULES) {
    assert.equal(mod.lessons.length, 6);
    for (const lesson of mod.lessons) {
      assert.ok((lesson.commonErrors?.length ?? 0) >= 1, `Faltan errores frecuentes en ${mod.code}`);
      assert.ok(lesson.unitSummary && lesson.unitSummary.length >= 30, `Falta resumen en ${mod.code}`);
    }
    const exam = ADVANCED_MODULE_EXAMS[mod.code];
    assert.ok(exam && exam.length >= 4, `Falta evaluación de ${mod.code}`);
    for (const q of exam) {
      assert.ok(q.correct >= 0 && q.correct < q.options.length);
      assert.ok(q.explanation.length >= 20);
    }
  }
});

test('las evaluaciones por semestre y unidad tienen claves válidas y escala chilena consistente', () => {
  for (const sem of [1, 2, 3, 4]) {
    const exam = SEMESTER_EXAMS[sem];
    assert.ok(exam && exam.questions.length >= 8, `Semestre ${sem}`);
    for (const q of exam.questions) {
      assert.ok(q.correct >= 0 && q.correct < q.options.length, q.id);
      assert.ok(q.explanation.length >= 20, q.id);
      assert.ok(q.options.length === 4, q.id);
    }
  }

  const unitEval = getUnitAssessment('dispensacion', [0, 1, 2]);
  assert.equal(unitEval.length, 3);
  assert.equal(calculateChileanReferenceGrade(0, 10), 1.0);
  assert.equal(calculateChileanReferenceGrade(6, 10), 4.0);
  assert.equal(calculateChileanReferenceGrade(10, 10), 7.0);
});

test('la ruta universitaria Química y Farmacia diferencia asignaturas desarrolladas de índice estructural', () => {
  assert.equal(UNIVERSITY_SEMESTERS.length, 11);
  const all = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects);
  const developed = all.filter(s => s.status === 'desarrollado');
  const indexOnly = all.filter(s => s.status === 'indice');
  assert.ok(developed.length >= 4);
  assert.ok(indexOnly.length > 0);
  for (const s of developed) {
    assert.ok(s.lessons?.[0]?.sources.every(([, url]) => url.startsWith('https://')));
    assert.ok((s.quiz?.length ?? 0) >= 1);
  }
  const html = renderToStaticMarkup(<UniversityPharmacyTrack />);
  assert.ok(html.includes('Química y Farmacia') && html.includes('asignaturas con clase profunda') && html.includes('índice estructural'));
});
