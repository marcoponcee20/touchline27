const test=require('node:test'),assert=require('node:assert/strict'),m=require('../public/js/club-model.js');
test('legacy player migration',()=>{let p={rating:70};m.normalize(p);assert.equal(p.rating,70);assert.equal(p.injury,0);assert.ok(m.available(p))});
test('injury and suspension recovery',()=>{let p={injury:2,ban:1};m.recover(p);assert.equal(p.injury,1);assert.equal(p.ban,0);assert.ok(!m.available(p));m.recover(p);assert.ok(m.available(p))});
test('progression respects potential',()=>{let p={age:20,rating:70,potential:70};m.progress(p);assert.equal(p.rating,70)});
