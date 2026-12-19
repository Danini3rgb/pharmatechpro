import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STUDY_CURVES, curveValues, type CurvePoint } from './studyCurves';

test('todos los puntos seleccionables de cada gráfica contienen ambas lecturas', () => {
  for (const curve of Object.values(STUDY_CURVES)) {
    const points = curve.paths[0];
    for (let at = 0; at <= points[points.length - 1][0]; at += curve.step) {
      const pair = curveValues(curve, at);
      assert.equal(pair.length, 2);
      assert.ok(pair.every(y => y >= 0 && y <= curve.top));
    }
  }
});

test('en cada salto, el marcador toma el valor posterior a la entrada', () => {
  const expected = [[64,64], [32,96], [16,112], [8,120], [4,124], [2,126]];
  expected.forEach((pair, i) => assert.deepEqual(curveValues(STUDY_CURVES.decay, i * 2), pair));
});

test('las áreas parciales coinciden pese a las diferencias de los máximos', () => {
  const area = (points: CurvePoint[]) => points.slice(1).reduce((sum, [x,y], i) =>
    sum + (x - points[i][0]) * (y + points[i][1]) / 2, 0);
  assert.deepEqual(STUDY_CURVES.exposure.paths.map(area), [19,19]);
  assert.deepEqual(STUDY_CURVES.exposure.paths.map(points => points.reduce((a,b) => a[1] > b[1] ? a : b)), [[2,8],[4,5]]);
});

test('la mitad de la respuesta máxima requiere 2 y 8 unidades en cada curva', () => {
  assert.deepEqual(curveValues(STUDY_CURVES.response, 2), [50,20]);
  assert.deepEqual(curveValues(STUDY_CURVES.response, 8), [80,50]);
});
