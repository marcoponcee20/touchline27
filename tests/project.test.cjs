const {test}=require('node:test'); const assert=require('node:assert/strict'); const fs=require('node:fs'); const vm=require('node:vm');
const html=fs.readFileSync('public/index.html','utf8');
test('Los recursos locales existen',()=>{for(const [,url] of html.matchAll(/(?:src|href)="((?:js|css|assets)\/[^" ]+)"/g)) assert.ok(fs.existsSync('public/'+url),url);});
test('JavaScript válido y orden de carga',()=>{const files=['core','scenes','career','quick-match','app'];let last=-1;for(const f of files){let path='js/'+f+'.js';let i=html.indexOf(path);assert.ok(i>last);last=i;new vm.Script(fs.readFileSync('public/'+path,'utf8'));}new vm.Script(fs.readFileSync('public/js/cloud.js','utf8'));});
test('Proyecto Firebase y portada conservados',()=>{assert.equal(JSON.parse(fs.readFileSync('.firebaserc')).projects.default,'touchline27-e1610');assert.ok(fs.existsSync('public/portada-social.jpg'));assert.match(html,/https:\/\/touchline27-e1610\.web\.app\/portada-social.jpg/);});
