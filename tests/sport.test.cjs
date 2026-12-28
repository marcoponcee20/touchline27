const {test}=require('node:test');const assert=require('node:assert/strict');const vm=require('node:vm');const fs=require('node:fs');
const model=vm.runInNewContext(fs.readFileSync('public/js/sport-model.js','utf8')+'\nSportModel');
test('Forma inicial neutral y acotada',()=>{assert.equal(model.form({}),1);assert.ok(model.form({w:30,p:90})<=1.45);});
test('Rival adapta ataque al marcador',()=>{assert.ok(model.rival({},75,2,0).attack>model.rival({},75,0,2).attack);});
test('Resultados reproducibles con azar inyectado',()=>{assert.deepEqual(Array.from(model.otherMatch({}, {},()=>1)),[0,0]);});
test('Modelo y mando cargados y sintácticamente válidos',()=>{const html=fs.readFileSync('public/index.html','utf8');assert.ok(html.indexOf('js/sport-model.js')<html.indexOf('js/core.js'));for(const f of ['sport-model','gamepad'])new vm.Script(fs.readFileSync('public/js/'+f+'.js','utf8'));});
