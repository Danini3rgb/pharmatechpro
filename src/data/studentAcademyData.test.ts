import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  FLASHCARDS_DATA,
  STUDENT_EXAM_QUESTIONS,
  STUDENT_LESSONS,
} from './studentAcademyData';

describe('studentAcademyData — Catálogo de asignaturas y 51 diapositivas', () => {
  it('conserva exactamente las 8 asignaturas requeridas con IDs y códigos únicos', () => {
    const expectedCatalog: Array<{ code: string; id: string; title: string }> = [
      {
        code: 'FAR-101',
        id: 'st-lesson-1-ladme',
        title: 'Farmacocinética Básica: Procesos LADME y Efecto de Primer Paso',
      },
      {
        code: 'FTE-202',
        id: 'st-lesson-2-farmacotecnia',
        title: 'Farmacotecnia Básica: Balanzas, Morteros y Fórmulas Magistrales',
      },
      {
        code: 'GES-303',
        id: 'st-lesson-3-fefo-inventario',
        title: 'Gestión de Inventario Asistencial y Principio FEFO / FIFO',
      },
      {
        code: 'POS-204',
        id: 'st-lesson-4-abreviaturas',
        title: 'Abreviaturas Médicas y Cálculos Farmacéuticos Complejos',
      },
      {
        code: 'LEG-405',
        id: 'st-lesson-5-legislacion',
        title: 'Legislación Sanitaria Farmacéutica: D.S. 466, D.S. 404/405 y Ley de Fármacos',
      },
      {
        code: 'SEG-305',
        id: 'st-lesson-6-seguridad-lasa',
        title: 'Seguridad del Paciente, Errores de Medicación y Fármacos LASA',
      },
      {
        code: 'APS-406',
        id: 'st-lesson-7-aps-ges',
        title: 'Farmacia en Atención Primaria de Salud (APS) y Red Asistencial GES/AUGE',
      },
      {
        code: 'TOX-308',
        id: 'st-lesson-8-toxicologia',
        title: 'Reconocimiento de Intoxicaciones y Consulta Oportuna a CITUC',
      },
    ];

    assert.equal(STUDENT_LESSONS.length, 8);
    assert.deepEqual(
      STUDENT_LESSONS.map(({ code, id, title }) => ({ code, id, title })),
      expectedCatalog,
    );

    const uniqueIds = new Set(STUDENT_LESSONS.map((l) => l.id));
    const uniqueCodes = new Set(STUDENT_LESSONS.map((l) => l.code));
    assert.equal(uniqueIds.size, 8);
    assert.equal(uniqueCodes.size, 8);
  });

  it('mantiene 51 diapositivas con IDs únicos, contenido, alerta y exactamente una respuesta correcta en quickCheck', () => {
    const allSlides = STUDENT_LESSONS.flatMap((lesson) => lesson.slides);
    assert.equal(allSlides.length, 51);

    const slideIds = new Set<string>();
    for (const lesson of STUDENT_LESSONS) {
      assert.ok(lesson.summary.trim().length > 0, `Resumen vacío en ${lesson.code}`);
      assert.ok(lesson.keyCompetencies.length > 0, `Sin competencias en ${lesson.code}`);
      for (const comp of lesson.keyCompetencies) {
        assert.ok(comp.trim().length > 0, `Competencia vacía en ${lesson.code}`);
      }

      for (const slide of lesson.slides) {
        assert.ok(!slideIds.has(slide.id), `ID de diapositiva duplicado: ${slide.id}`);
        slideIds.add(slide.id);

        assert.ok(slide.title.trim().length > 0, `Título vacío en ${slide.id}`);
        assert.ok(slide.subtitle.trim().length > 0, `Subtítulo vacío en ${slide.id}`);
        assert.ok(slide.content.length > 0, `Sin contenido en ${slide.id}`);
        for (const paragraph of slide.content) {
          assert.ok(paragraph.trim().length > 0, `Párrafo vacío en ${slide.id}`);
        }
        assert.ok(slide.examPearl.trim().length > 0, `examPearl vacío en ${slide.id}`);
        assert.ok(slide.pitfallAlert.trim().length > 0, `pitfallAlert vacío en ${slide.id}`);

        assert.ok(
          slide.quickCheck.question.trim().length > 0,
          `Pregunta quickCheck vacía en ${slide.id}`,
        );
        assert.ok(
          slide.quickCheck.options.length >= 2,
          `Opciones insuficientes en quickCheck de ${slide.id}`,
        );

        const correctOptions = slide.quickCheck.options.filter((opt) => opt.correct === true);
        assert.equal(
          correctOptions.length,
          1,
          `quickCheck de ${slide.id} debe tener exactamente 1 respuesta correcta`,
        );

        for (const opt of slide.quickCheck.options) {
          assert.ok(opt.text.trim().length > 0, `Texto de opción vacío en ${slide.id}`);
          assert.ok(
            opt.explanation.trim().length > 0,
            `Explicación de opción vacía en ${slide.id}`,
          );
        }
      }
    }
  });
});

describe('studentAcademyData — Simulacro de 15 preguntas y precisiones normativas', () => {
  it('contiene 15 preguntas válidas con IDs únicos y distribución en las 4 posiciones', () => {
    assert.equal(STUDENT_EXAM_QUESTIONS.length, 15);

    const questionIds = new Set<string>();
    const positionCounts = [0, 0, 0, 0];

    for (const q of STUDENT_EXAM_QUESTIONS) {
      assert.ok(!questionIds.has(q.id), `ID de pregunta duplicado: ${q.id}`);
      questionIds.add(q.id);

      assert.ok(q.question.trim().length > 0, `Enunciado vacío en ${q.id}`);
      assert.ok(q.explanation.trim().length > 0, `Explicación vacía en ${q.id}`);
      assert.equal(q.options.length, 4, `${q.id} debe tener exactamente 4 opciones`);
      for (const opt of q.options) {
        assert.ok(opt.trim().length > 0, `Opción vacía en ${q.id}`);
      }

      assert.ok(
        Number.isInteger(q.correctAnswerIndex) &&
          q.correctAnswerIndex >= 0 &&
          q.correctAnswerIndex <= 3,
        `correctAnswerIndex fuera de rango en ${q.id}`,
      );
      positionCounts[q.correctAnswerIndex] += 1;
    }

    for (let idx = 0; idx < 4; idx += 1) {
      assert.ok(
        positionCounts[idx] >= 3,
        `La posición ${idx} tiene muy pocas claves correctas (${positionCounts[idx]})`,
      );
    }
    assert.equal(
      positionCounts.reduce((acc, n) => acc + n, 0),
      15,
    );
  });

  it('mantiene las precisiones normativas y clínicas clave en simulacro y lección LEG-405', () => {
    const legLesson = STUDENT_LESSONS.find((l) => l.code === 'LEG-405');
    assert.ok(legLesson);
    const legArt100Slide = legLesson.slides.find((s) => s.id === 'leg-s3');
    assert.ok(legArt100Slide);
    assert.match(legArt100Slide.content.join(' '), /incentivos económicos/i);

    const qArt100 = STUDENT_EXAM_QUESTIONS.find((q) => q.id === 'st-exam-8');
    assert.ok(qArt100);
    assert.match(qArt100.question, /Artículo 100 del Código Sanitario/i);
    assert.match(qArt100.options[qArt100.correctAnswerIndex], /incentivos económicos/i);
    assert.match(qArt100.explanation, /incentivos económicos/i);

    const qTripleWhammy = STUDENT_EXAM_QUESTIONS.find((q) => q.id === 'st-exam-9');
    assert.ok(qTripleWhammy);
    assert.match(
      qTripleWhammy.options[qTripleWhammy.correctAnswerIndex],
      /puede aumentar el riesgo de lesión renal aguda/i,
    );
    assert.match(qTripleWhammy.explanation, /puede aumentar el riesgo de lesión renal aguda/i);

    const qNt170 = STUDENT_EXAM_QUESTIONS.find((q) => q.id === 'st-exam-13');
    assert.ok(qNt170);
    assert.match(qNt170.question, /Norma Técnica N° 170 del Ministerio de Salud de Chile/i);
    assert.match(qNt170.explanation, /Ministerio de Salud de Chile/i);
  });
});

describe('studentAcademyData — 15 fichas de repaso (Flashcards)', () => {
  it('mantiene 15 fichas con IDs únicos, anverso, reverso y nota clínica', () => {
    assert.equal(FLASHCARDS_DATA.length, 15);

    const cardIds = new Set<string>();
    for (const card of FLASHCARDS_DATA) {
      assert.ok(!cardIds.has(card.id), `ID de ficha duplicado: ${card.id}`);
      cardIds.add(card.id);

      assert.ok(card.front.trim().length > 0, `Anverso vacío en ${card.id}`);
      assert.ok(card.back.trim().length > 0, `Reverso vacío en ${card.id}`);
      assert.ok(card.clinicalNote.trim().length > 0, `Nota clínica vacía en ${card.id}`);
    }

    const fc15 = FLASHCARDS_DATA.find((c) => c.id === 'fc-15');
    assert.ok(fc15);
    assert.match(fc15.front, /Norma Técnica N° 170 del Ministerio de Salud de Chile/i);
  });
});
