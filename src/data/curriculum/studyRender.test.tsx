import { test } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { StudyLesson } from '../../components/StudyLesson';
import { LESSONS } from './lessons';
import { STUDY_COURSES } from './index';

test('cada clase ampliada se puede representar con sus ejemplos, práctica y fuentes', () => {
  let rendered = 0;
  for (const course of STUDY_COURSES) {
    for (const chapter of course.chapters) {
      const lesson = LESSONS[course.id]?.[chapter.title];
      assert.ok(lesson, course.id + ': ' + chapter.title);
      const html = renderToStaticMarkup(<StudyLesson lesson={lesson} prefix={'clase-' + rendered + '-'}/>);
      assert.ok(html.includes('Al terminar podrás') && html.includes('Ejemplo resuelto'), chapter.title);
      assert.ok(html.includes('Ver respuesta razonada') && lesson.sources.every(([,url]) => url.startsWith('https://')), chapter.title);
      rendered++;
    }
  }
  assert.equal(rendered, 134);
});
