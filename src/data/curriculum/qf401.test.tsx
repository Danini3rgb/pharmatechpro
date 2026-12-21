import { test } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { UNIVERSITY_SEMESTERS } from './quimicaFarmaciaTrack';
import { QF401_UNITS, QF401_FINAL_EXAM } from './qf401QuimicaOrganicaII';
import {
  AMINE_BASICITY,
  CARBONYL_SERIES,
  EAS_SUBSTITUENTS,
  HUCKEL_SPECIES,
  IR_SPECTRA,
  NMR_SPECTRA,
} from './organicChemVisuals';
import { StudyLesson } from '../../components/StudyLesson';
import { UniversityPharmacyTrack } from '../../components/UniversityPharmacyTrack';

test('QF-401 y las 13 previas permanecen desarrolladas', () => {
  const all = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects);
  assert.equal(all.length, 41);

  const developedCodes = new Set(
    all.filter(s => s.status === 'desarrollado').map(s => s.code),
  );
  const required = [
    'QF-101',
    'QF-102',
    'QF-103',
    'QF-104',
    'QF-201',
    'QF-202',
    'QF-203',
    'QF-204',
    'QF-301',
    'QF-302',
    'QF-303',
    'QF-304',
    'QF-401',
    'QF-801',
  ];
  for (const code of required) {
    assert.ok(developedCodes.has(code), `Falta asignatura desarrollada: ${code}`);
  }

  const indexOnly = all.filter(s => s.status === 'indice');
  assert.equal(developedCodes.size + indexOnly.length, 41);
});

test('QF-401 cubre 16 semanas en 4 unidades, 8 capítulos completos, 6 visuales interactivos y renderiza sin errores', () => {
  const qf401 = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects).find(s => s.code === 'QF-401');
  assert.ok(qf401, 'QF-401 debe existir');
  assert.equal(qf401.title, 'Química Orgánica II');
  assert.equal(qf401.area, 'Química Orgánica');
  assert.equal(qf401.status, 'desarrollado');
  assert.equal(qf401.units?.length, 4);
  assert.equal(qf401.finalExam?.length, 12);

  const expectedWeeks = ['Semanas 1–4', 'Semanas 5–8', 'Semanas 9–12', 'Semanas 13–16'];
  const expectedVisuals: Record<string, string> = {
    '1-0': 'huckel_aromaticity',
    '1-1': 'eas_substituent_map',
    '2-0': 'carbonyl_reactivity',
    '3-0': 'stereochemistry_chirality',
    '4-0': 'ir_spectrum_sim',
    '4-1': 'nmr_spectrum_sim',
  };
  const summaries = new Set<string>();
  const caseTitles = new Set<string>();
  let totalChapters = 0;

  for (let i = 0; i < QF401_UNITS.length; i++) {
    const u = QF401_UNITS[i];
    assert.equal(u.unitNumber, i + 1);
    assert.equal(u.weeks, expectedWeeks[i]);
    assert.equal(u.chapters.length, 2);

    for (let c = 0; c < u.chapters.length; c++) {
      const ch = u.chapters[c];
      const l = ch.lesson;
      assert.ok(l.goal.length >= 40, ch.title);
      assert.ok(l.sections.length >= 2, ch.title);
      assert.ok(l.table && l.table.rows.length >= 3, `Tabla en ${ch.title}`);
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
        <StudyLesson lesson={l} prefix={`qf401-u${u.unitNumber}-c${totalChapters}-`} />,
      );
      assert.ok(
        html.includes('Caso de aplicación') &&
          html.includes('Errores frecuentes y cómo reconocerlos') &&
          html.includes('Resumen de aprendizaje'),
        `Secciones obligatorias renderizadas en ${ch.title}`,
      );

      const key = `${u.unitNumber}-${c}`;
      if (expectedVisuals[key]) {
        assert.equal(l.organicVisual, expectedVisuals[key], `Visual esperado en ${key}`);
        assert.ok(html.includes('Esquema interactivo'), `Debe incluir etiqueta de esquema en ${key}`);
      }
      totalChapters += 1;
    }

    assert.equal(u.evaluation.length, 5, `Unidad ${u.unitNumber} debe tener 5 preguntas`);
    for (const q of u.evaluation) {
      assert.ok(q.id.startsWith(`qf401-u${u.unitNumber}-`));
      assert.ok(q.domain);
      assert.equal(q.options.length, 4);
      assert.ok(q.correct >= 0 && q.correct < 4);
      assert.ok(q.explanation.length > 25);
    }
  }

  assert.equal(totalChapters, 8);
});

test('QF-401 verifica coherencia química en los datasets interactivos (Hückel, SEAr, carbonilos, aminas, IR y RMN)', () => {
  const benzene = HUCKEL_SPECIES.find(s => s.id === 'benzene');
  const cot = HUCKEL_SPECIES.find(s => s.id === 'cot');
  const cbd = HUCKEL_SPECIES.find(s => s.id === 'cyclobutadiene');
  assert.equal(benzene?.classification, 'Aromático');
  assert.equal(benzene?.piElectrons, 6);
  assert.equal(cot?.classification, 'No aromático');
  assert.equal(cbd?.classification, 'Anti-aromático');

  const cl = EAS_SUBSTITUENTS.find(s => s.id === 'cl');
  const no2 = EAS_SUBSTITUENTS.find(s => s.id === 'no2');
  assert.equal(cl?.orientation, 'ortho-para');
  assert.ok(cl?.activity.includes('Desactivante'));
  assert.equal(no2?.orientation, 'meta');

  const acylCl = CARBONYL_SERIES.find(c => c.id === 'acyl_cl')!;
  const ester = CARBONYL_SERIES.find(c => c.id === 'ester')!;
  const amide = CARBONYL_SERIES.find(c => c.id === 'amide')!;
  assert.ok(acylCl.reactivityScore > ester.reactivityScore);
  assert.ok(ester.reactivityScore > amide.reactivityScore);

  const ethylamine = AMINE_BASICITY.find(a => a.id === 'ethylamine')!;
  const pyridine = AMINE_BASICITY.find(a => a.id === 'pyridine')!;
  const aniline = AMINE_BASICITY.find(a => a.id === 'aniline')!;
  const pyrrole = AMINE_BASICITY.find(a => a.id === 'pyrrole')!;
  assert.ok(ethylamine.pkaH > pyridine.pkaH);
  assert.ok(pyridine.pkaH > aniline.pkaH);
  assert.ok(aniline.pkaH > pyrrole.pkaH);

  assert.ok(IR_SPECTRA.ester.bands.some(b => b.cm1 >= 1730 && b.cm1 <= 1755));
  assert.ok(IR_SPECTRA.amide.bands.some(b => b.cm1 >= 1640 && b.cm1 <= 1670));
  assert.equal(NMR_SPECTRA.p_methoxybenzaldehyde.peaks.length, 4);
  assert.equal(NMR_SPECTRA.ethanol.peaks.length, 3);
});

test('el examen semestral de QF-401 cubre 12 preguntas balanceadas y actualiza contadores visibles', () => {
  assert.equal(QF401_FINAL_EXAM.length, 12);
  const ids = new Set<string>();
  const dist = [0, 0, 0, 0];
  for (const q of QF401_FINAL_EXAM) {
    assert.ok(!ids.has(q.id), `ID repetido: ${q.id}`);
    ids.add(q.id);
    assert.ok(q.domain);
    assert.equal(q.options.length, 4);
    assert.ok(q.correct >= 0 && q.correct < 4);
    dist[q.correct] += 1;
    assert.ok(q.explanation.length > 25);
  }
  assert.deepEqual(dist, [3, 3, 3, 3]);

  const allSubjects = UNIVERSITY_SEMESTERS.flatMap(s => s.subjects);
  const devCount = allSubjects.filter(s => s.status === 'desarrollado').length;
  const idxCount = allSubjects.filter(s => s.status === 'indice').length;
  const trackHtml = renderToStaticMarkup(<UniversityPharmacyTrack />);
  assert.ok(trackHtml.includes(`${devCount} asignaturas con clase profunda`));
  assert.ok(trackHtml.includes(`${idxCount} asignaturas en índice estructural`));
  assert.ok(trackHtml.includes('Sem 4'));
});
