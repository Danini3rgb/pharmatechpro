import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STUDY_COURSES, getChapterOptions } from './index';
import { getCourseAssessment } from './assessment';
import { PHARMACOLOGY_NOTES } from './pharmacologyNotes';
import { PHARMACOLOGY_APPLICATIONS } from './pharmacologyApplications';
import { PHARMACOLOGY_EXAM } from './pharmacologyExam';
import { PHARMACOLOGY } from './pharmacology';

test('la ruta tiene asignaturas únicas en los cuatro semestres', () => {
  assert.equal(new Set(STUDY_COURSES.map(course => course.id)).size, STUDY_COURSES.length);
  for (const semester of [1, 2, 3, 4]) assert.ok(STUDY_COURSES.some(course => course.semester === semester));
});

test('cada capítulo contiene material, ejemplo y opciones verificables', () => {
  for (const course of STUDY_COURSES) {
    assert.ok(course.sources.length && course.chapters.length, course.id);
    for (const [index, chapter] of course.chapters.entries()) {
      assert.ok(chapter.objectives.length && chapter.sections.length >= 2 && chapter.workedExample.trim(), chapter.title);
      const choices = getChapterOptions(course.id, index)!;
      assert.equal(new Set(choices.options).size, 3, chapter.title);
      assert.equal(choices.options[choices.correct], chapter.exercise.options[chapter.exercise.correct], chapter.title);
    }
  }
});

test('cada ramo tiene evaluación con síntesis y claves válidas', () => {
  for (const course of STUDY_COURSES) {
    const exam = getCourseAssessment(course.id);
    assert.equal(exam.length, course.chapters.length + 2, course.id);
    for (const item of exam) {
      assert.ok(item.correct >= 0 && item.correct < 3 && item.feedback, course.id);
      assert.equal(new Set(item.options).size, 3, course.id);
    }
  }
  assert.deepEqual(getCourseAssessment('desconocido'), []);
});

test('farmacología dispone de desarrollo y razonamiento adicional por capítulo', () => {
  const chapters = STUDY_COURSES.filter(item => item.id.startsWith('farmacologia-')).flatMap(course => course.chapters);
  for (const chapter of chapters) {
    assert.ok(PHARMACOLOGY_NOTES[chapter.title]?.detail && PHARMACOLOGY_NOTES[chapter.title]?.reasoning, chapter.title);
    assert.ok(PHARMACOLOGY_APPLICATIONS[chapter.title], chapter.title);
  }
  assert.equal(PHARMACOLOGY_EXAM.length, PHARMACOLOGY.chapters.length);
});

test('las evaluaciones de farmacología usan preguntas distintas de la práctica', () => {
  for (const course of STUDY_COURSES.filter(item => item.id.startsWith('farmacologia-'))) {
    const questions = getCourseAssessment(course.id).map(item => item.question);
    for (const chapter of course.chapters) assert.ok(!questions.includes(chapter.exercise.question), chapter.title);
  }
});
