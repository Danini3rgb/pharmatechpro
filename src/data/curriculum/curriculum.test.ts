import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STUDY_COURSES, getChapterOptions } from './index';
import { getCourseAssessment } from './assessment';
import { PHARMACOLOGY_NOTES } from './pharmacologyNotes';
import { PHARMACOLOGY_APPLICATIONS } from './pharmacologyApplications';
import { PHARMACOLOGY_EXAM } from './pharmacologyExam';
import { PHARMACOLOGY } from './pharmacology';
import { LESSONS } from './lessons';
import { ASSESSMENT_CASES } from './assessmentCases';
import { REMAINING_ASSESSMENTS } from './remainingAssessments';
import { STUDY_SUPPLEMENTS } from './studySupplements';

test('todos los ramos y capítulos tienen clases ampliadas conectadas', () => {
  assert.equal(STUDY_COURSES.length, 25);
  assert.equal(STUDY_COURSES.reduce((n, course) => n + course.chapters.length, 0), 134);
  for (const course of STUDY_COURSES) {
    const lessons = LESSONS[course.id];
    assert.ok(lessons, course.id);
    assert.equal(new Set(course.chapters.map(chapter => chapter.title)).size, course.chapters.length, course.id);
    for (const chapter of course.chapters) assert.ok(lessons[chapter.title], course.id + ': ' + chapter.title);
  }
});

for (const [id, lessons] of Object.entries(LESSONS)) {
  test(id + ' incluye clases, práctica razonada y referencias para todos sus capítulos', () => {
    const course = STUDY_COURSES.find(c => c.id === id);
    assert.ok(course && lessons);
    assert.deepEqual(Object.keys(lessons).sort(), course.chapters.map(c => c.title).sort());
    for (const [title, unit] of Object.entries(lessons)) {
      assert.ok(unit.goal && unit.opening && unit.takeaway && unit.feedback, title);
      assert.ok(unit.examples.length >= 2 && unit.examples.every(([,steps]) => steps.length >= 2), title);
      assert.ok(unit.practice.length >= 3 && unit.practice.every(([q,a]) => q.trim() && a.trim()), title);
      assert.ok(unit.sources.length && unit.sources.every(([,url]) => new URL(url).protocol === 'https:'), title);
      if (unit.table) {
        assert.ok(unit.table.caption && unit.table.rows.length > 1, title);
        assert.ok(unit.table.rows.every(row => row.length === 3 && row.every(cell => cell.trim())), title);
      }
    }
  });
  test(id + ' evalúa cada capítulo con un caso distinto de la práctica', () => {
    const course = STUDY_COURSES.find(c => c.id === id)!;
    const exam = getCourseAssessment(id);
    const practice = course.chapters.flatMap(c => [c.exercise.question, ...lessons![c.title].practice.map(([q]) => q)]);
    if (id.startsWith('farmacologia-')) {
      course.chapters.forEach((chapter, index) => {
        const source = PHARMACOLOGY.chapters.findIndex(c => c.title === chapter.title);
        assert.equal(exam[index].question, PHARMACOLOGY_EXAM[source][0]);
      });
    } else {
      assert.equal((REMAINING_ASSESSMENTS[id] ?? ASSESSMENT_CASES[id]).length, course.chapters.length);
    }
    assert.equal(exam.length, course.chapters.length + 2);
    assert.equal(new Set(exam.map(item => item.question)).size, exam.length);
    assert.ok(exam.every(item => !practice.includes(item.question)));
  });
}

test('los talleres, actividades y ampliaciones pertenecen a capítulos existentes', () => {
  const ids = new Set(STUDY_COURSES.flatMap(c => c.chapters.map((_, i) => c.id + ':' + i)));
  for (const [key, items] of Object.entries(STUDY_SUPPLEMENTS)) {
    assert.ok(ids.has(key), key);
    for (const item of items) {
      assert.ok(item.title && ('task' in item ? item.task && item.solution : item.text && item.application), key);
    }
  }
  for (const c of STUDY_COURSES) {
    const extras = c.chapters.flatMap((_,i) => STUDY_SUPPLEMENTS[c.id + ':' + i] ?? []);
    assert.ok(extras.some(item => 'task' in item), c.title);
  }
});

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
