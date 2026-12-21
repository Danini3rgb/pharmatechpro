import { test } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { QF601_UNITS, QF601_FINAL_EXAM } from './qf601FarmacoquimicaI';
import { UNIVERSITY_SEMESTERS } from './quimicaFarmaciaTrack';
import { ionizedFraction, idealLogD, occupancy, rmse } from './farmacoquimicaVisuals';
import { StudyLesson } from '../../components/StudyLesson';
import { UniversityPharmacyTrack } from '../../components/UniversityPharmacyTrack';

test('QF-601 está conectado y preserva la malla', () => {
  const all = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects);
  assert.equal(all.length, 41);
  assert.equal(all.filter(s => s.status === 'desarrollado').length, 22);
  assert.equal(all.filter(s => s.status === 'indice').length, 19);
  const subject = all.find(s => s.code === 'QF-601');
  assert.equal(subject?.units, QF601_UNITS);
  assert.equal(subject?.finalExam, QF601_FINAL_EXAM);
  assert.equal(all.find(s => s.code === 'QF-602')?.status, 'indice');
  const html = renderToStaticMarkup(<UniversityPharmacyTrack />);
  assert.ok(html.includes('22 asignaturas con clase profunda'));
  assert.ok(html.includes('19 asignaturas en índice estructural'));
});

test('QF-601 incluye ocho capítulos renderizables y evaluaciones balanceadas', () => {
  assert.equal(QF601_UNITS.length, 4);
  const ids = new Set<string>();
  const distribution = [0,0,0,0];
  const finalDistribution = [0,0,0,0];
  for (const unit of QF601_UNITS) {
    assert.equal(unit.chapters.length, 2);
    for (const { lesson } of unit.chapters) {
      assert.ok(lesson.table && lesson.examples.length === 2 && lesson.practice.length === 3);
      assert.equal(lesson.commonErrors?.length, 3);
      assert.ok(lesson.applicationCase && lesson.unitSummary && lesson.sources.length >= 2);
      assert.ok(renderToStaticMarkup(<StudyLesson lesson={lesson} prefix="qf601-" />).includes('Recurso interactivo'));
    }
    assert.equal(unit.evaluation.length, 5);
    for (const q of unit.evaluation) {
      assert.ok(!ids.has(q.id)); ids.add(q.id);
      assert.equal(q.options.length, 4); distribution[q.correct]++;
      assert.ok(q.explanation.length > 20);
    }
  }
  assert.equal(QF601_FINAL_EXAM.length, 12);
  for (const q of QF601_FINAL_EXAM) {
    assert.ok(!ids.has(q.id)); ids.add(q.id);
    assert.equal(q.options.length, 4); finalDistribution[q.correct]++;
  }
  assert.deepEqual(distribution, [5,5,5,5]);
  assert.deepEqual(finalDistribution, [3,3,3,3]);
});

test('modelos educativos verifican valores independientes', () => {
  assert.ok(Math.abs(ionizedFraction(5,4,false) - 10/11) < 1e-10);
  assert.ok(Math.abs(ionizedFraction(7,8,true) - 10/11) < 1e-10);
  assert.ok(Math.abs(idealLogD(2,4,4,false) - (2-Math.log10(2))) < 1e-10);
  assert.equal(occupancy(60,20), 0.75);
  assert.ok(Math.abs(rmse([1,0,-1]) - Math.sqrt(2/3)) < 1e-10);
});
