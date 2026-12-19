import {test} from 'node:test';
import assert from 'node:assert/strict';
import {STUDY_COURSES} from './index';
import {LESSONS} from './lessons';
import {DEEP_STUDY} from './deepStudy';
import {ADVANCED_MODULES} from './advancedModules';

test('cada capítulo ampliado corresponde al orden de su índice', () => {
  let count = 0;
  for (const course of STUDY_COURSES.filter(c => c.semester > 1)) {
    const rows = DEEP_STUDY[course.id];
    assert.equal(rows?.length, course.chapters.length, course.id);
    assert.deepEqual(Object.keys(LESSONS[course.id] ?? {}), course.chapters.map(c => c.title), course.id);
    course.chapters.forEach((chapter, i) => {
      const lesson = LESSONS[course.id]?.[chapter.title];
      assert.ok(lesson?.sections.some(([heading]) => heading === rows[i][0] + ' · Desarrollo'), chapter.title);
      assert.ok(lesson?.practice.some(([question, answer]) => question === rows[i][4] && answer === rows[i][5]));
      count++;
    });
  }
  assert.equal(count, 94);
});

test('los módulos avanzados tienen desarrollo y casos adicionales', () => {
  assert.equal(ADVANCED_MODULES.length, 3);
  for (const module of ADVANCED_MODULES) for (const lesson of module.lessons) {
    assert.ok(lesson.sections.some(([heading]) => heading.endsWith(' · Análisis')));
    assert.ok(lesson.examples.length >= 3 && lesson.practice.length >= 4);
  }
});
