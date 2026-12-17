import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  TOP_NAV_ITEMS,
  VALID_TABS,
  isTopNavItemActive,
  parseHashToTab,
} from './navigation';

describe('navigation — Rutas históricas y menú principal aprobado', () => {
  it('define los 7 ítems exactos del menú superior en orden aprobado', () => {
    assert.deepEqual(
      TOP_NAV_ITEMS.map((item) => item.label),
      ['Inicio', 'Academia', 'Biblioteca', 'Herramientas', 'Simuladores', 'Comunidad', 'Perfil']
    );
  });

  it('conserva todos los enlaces históricos más #biblioteca', () => {
    const expected = [
      'inicio',
      'estudiantes',
      'lecciones',
      'evaluaciones',
      'biblioteca',
      'herramientas',
      'casos',
      'comunidad',
      'encuesta',
      'perfil',
    ];
    for (const tab of expected) {
      assert.ok(VALID_TABS.includes(tab as (typeof VALID_TABS)[number]), `Falta la ruta ${tab}`);
      assert.equal(parseHashToTab(`#${tab}`), tab);
      assert.equal(parseHashToTab(`  #${tab.toUpperCase()}  `), tab);
    }
  });

  it('resuelve a inicio ante hashes vacíos o desconocidos', () => {
    assert.equal(parseHashToTab(''), 'inicio');
    assert.equal(parseHashToTab('#desconocido'), 'inicio');
  });

  it('marca Academia como activa en estudiantes, lecciones y evaluaciones', () => {
    const academiaItem = TOP_NAV_ITEMS.find((item) => item.id === 'academia');
    assert.ok(academiaItem);
    assert.equal(isTopNavItemActive(academiaItem, 'estudiantes'), true);
    assert.equal(isTopNavItemActive(academiaItem, 'lecciones'), true);
    assert.equal(isTopNavItemActive(academiaItem, 'evaluaciones'), true);
    assert.equal(isTopNavItemActive(academiaItem, 'biblioteca'), false);
  });

  it('marca Comunidad como activa en comunidad y encuesta', () => {
    const comunidadItem = TOP_NAV_ITEMS.find((item) => item.id === 'comunidad');
    assert.ok(comunidadItem);
    assert.equal(isTopNavItemActive(comunidadItem, 'comunidad'), true);
    assert.equal(isTopNavItemActive(comunidadItem, 'encuesta'), true);
    assert.equal(isTopNavItemActive(comunidadItem, 'perfil'), false);
  });
});
