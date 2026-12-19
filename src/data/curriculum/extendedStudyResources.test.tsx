import { test } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { STUDY_COURSES } from './index';
import { EXTENDED_STUDY_RESOURCES as resources } from './extendedStudyResources';
import { CourseStudyResources } from '../../components/CourseStudyResources';

test('cada ramo dispone de 16 semanas, estudio ampliado y dos talleres', () => {
  assert.equal(Object.keys(resources).length, STUDY_COURSES.length);
  let weeks=0, sections=0, workshops=0, notebooks=0;
  for (const course of STUDY_COURSES) {
    const r=resources[course.id]; assert.ok(r,course.id);
    assert.equal(r.weeks.length,16,course.id);
    assert.equal(r.workshops.length,2,course.id);
    assert.ok(r.sections.length && r.sources.length,course.id);
    for(const row of [...r.weeks,...r.workshops]) assert.ok(row.length===4 && row.every(v=>v.trim()),course.id);
    for(const n of r.notebooks) assert.ok(n[0] && n[1] && n[2] && n[3].length===n[4].length,course.id);
    const html=renderToStaticMarkup(<CourseStudyResources courseId={course.id} title={course.title}/>);
    assert.ok(html.includes('Material y actividades del ramo') && html.includes('Semana') && html.includes('Consultar pauta orientativa'),course.id);
    weeks+=r.weeks.length; sections+=r.sections.length; workshops+=r.workshops.length; notebooks+=r.notebooks.length;
  }
  assert.equal(weeks,400); assert.equal(sections,75); assert.equal(workshops,50); assert.ok(notebooks>=30);
});
