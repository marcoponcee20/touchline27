const {test}=require('node:test');const assert=require('node:assert/strict');const A=require('../public/js/advanced-model.js');
test('Ofertas válidas y límites',()=>{const p={price:1000,wage:100};assert.ok(A.offer(p,850,100,3));assert.ok(!A.offer(p,-1,100,3));assert.ok(!A.offer(p,850,100,6));assert.ok(!A.offer(p,850,99,3));});
test('Renovaciones',()=>{assert.ok(A.renewal({wage:100},3,105));assert.ok(!A.renewal({wage:100},3,104));});
test('Copa de ocho clubes termina en tres rondas',()=>{let teams=A.bracket(['A','B','C','D','E','F','G','H'],'A');assert.equal(new Set(teams).size,8);for(let n of [4,2,1]){const r=A.round(teams,1,'A',()=>.4);assert.equal(r.winners.length,n);teams=r.winners;} });
