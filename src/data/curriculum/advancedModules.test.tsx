import {test} from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {ADVANCED_MODULES} from './advancedModules';
import {AdvancedStudyModules} from '../../components/AdvancedStudyModules';
import {StudyLesson} from '../../components/StudyLesson';

test('los tres módulos avanzados tienen seis clases accesibles con práctica y fuentes',()=>{
  assert.deepEqual(ADVANCED_MODULES.map(m=>m.code),['ONC-402','FTE-301','HOS-403']);
  const menu=renderToStaticMarkup(<AdvancedStudyModules/>);
  for(const module of ADVANCED_MODULES){
    assert.ok(menu.includes(module.code)); assert.equal(module.lessons.length,6);
    assert.ok(module.sources.every(([,url])=>url.startsWith('https://')));
    for(const lesson of module.lessons){
      assert.ok(lesson.goal && lesson.opening && lesson.sections.length>=2 && lesson.examples.length>=2 && lesson.practice.length>=3 && lesson.takeaway);
      const html=renderToStaticMarkup(<StudyLesson lesson={lesson} prefix={module.code}/>);
      assert.ok(html.includes('Ver respuesta razonada') && html.includes('Ejemplo resuelto'));
    }
  }
});
