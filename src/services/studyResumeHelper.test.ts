import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  parseStudyCheckpoint,
  resolveStudyResumeTarget,
} from './studyResumeHelper';

describe('studyResumeHelper — Acción condicional Continuar estudiando', () => {
  it('devuelve null cuando no existe progreso ni punto de estudio guardado', () => {
    const target = resolveStudyResumeTarget({
      checkpointRaw: null,
      simulatorStateRaw: null,
      completedCases: [],
      completedLessons: [],
      completedStudentLessons: [],
    });
    assert.equal(target, null);
  });

  it('prioriza un checkpoint explícito válido con detalle de diapositiva', () => {
    const checkpointRaw = JSON.stringify({
      tab: 'estudiantes',
      sectionLabel: 'Academia · Asignaturas TENS',
      itemId: 'st-lesson-1-ladme',
      itemTitle: 'Farmacocinética Básica: Procesos LADME y Efecto de Primer Paso',
      slideIndex: 2,
      totalSlides: 7,
      updatedAt: '2026-12-17T09:00:00.000Z',
    });

    const target = resolveStudyResumeTarget({
      checkpointRaw,
      simulatorStateRaw: null,
      completedCases: ['case-1'],
      completedLessons: [],
      completedStudentLessons: [],
    });

    assert.ok(target);
    assert.equal(target.tab, 'estudiantes');
    assert.equal(target.buttonLabel, 'Continuar estudiando');
    assert.match(target.detailText, /Diapositiva 3 de 7/);
  });

  it('recurre al estado en curso del simulador si no hay checkpoint', () => {
    const simulatorStateRaw = JSON.stringify({
      questionIndex: 4,
      answersHistory: { q1: true, q2: false, q3: true, q4: true },
    });

    const target = resolveStudyResumeTarget({
      checkpointRaw: null,
      simulatorStateRaw,
      completedCases: [],
      completedLessons: [],
      completedStudentLessons: [],
    });

    assert.ok(target);
    assert.equal(target.tab, 'casos');
    assert.match(target.detailText, /Pregunta 5 de 50 \(4 respondidas\)/);
  });

  it('recurre a progreso parcial en asignaturas, lecciones BPD o casos libres', () => {
    const fromStudent = resolveStudyResumeTarget({
      checkpointRaw: null,
      simulatorStateRaw: null,
      completedCases: [],
      completedLessons: [],
      completedStudentLessons: ['st-lesson-1-ladme'],
      totalStudentLessonsCount: 8,
    });
    assert.equal(fromStudent?.tab, 'estudiantes');

    const fromBpd = resolveStudyResumeTarget({
      checkpointRaw: null,
      simulatorStateRaw: null,
      completedCases: [],
      completedLessons: ['mod-1'],
      completedStudentLessons: [],
      totalLessonsCount: 6,
    });
    assert.equal(fromBpd?.tab, 'lecciones');

    const fromCases = resolveStudyResumeTarget({
      checkpointRaw: null,
      simulatorStateRaw: null,
      completedCases: ['c1', 'c2'],
      completedLessons: [],
      completedStudentLessons: [],
      totalCasesCount: 6,
    });
    assert.equal(fromCases?.tab, 'casos');
  });

  it('ignora JSON corrupto o incompleto sin arrojar errores', () => {
    assert.equal(parseStudyCheckpoint('{bad-json'), null);
    assert.equal(
      parseStudyCheckpoint(JSON.stringify({ tab: 'estudiantes', updatedAt: '2026-12-17T00:00:00Z' })),
      null
    );

    const target = resolveStudyResumeTarget({
      checkpointRaw: '{bad-json',
      simulatorStateRaw: '{bad-sim',
      completedCases: [],
      completedLessons: [],
      completedStudentLessons: [],
    });
    assert.equal(target, null);
  });

  it('devuelve null cuando todos los módulos están completados y no hay checkpoint activo', () => {
    const target = resolveStudyResumeTarget({
      checkpointRaw: null,
      simulatorStateRaw: JSON.stringify({
        questionIndex: 49,
        answersHistory: Object.fromEntries(Array.from({ length: 50 }, (_, idx) => [`q${idx}`, true])),
      }),
      completedCases: ['1', '2', '3', '4', '5', '6'],
      completedLessons: ['1', '2', '3', '4', '5', '6'],
      completedStudentLessons: ['1', '2', '3', '4', '5', '6', '7', '8'],
      totalCasesCount: 6,
      totalLessonsCount: 6,
      totalStudentLessonsCount: 8,
    });
    assert.equal(target, null);
  });
});
