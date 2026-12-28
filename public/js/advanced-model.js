'use strict';
const AdvancedModel={
 offer(p,fee,wage,years){return Number.isSafeInteger(fee)&&Number.isSafeInteger(wage)&&Number.isInteger(years)&&years>=1&&years<=5&&fee>=Math.ceil(p.price*.85)&&wage>=p.wage;},
 renewal(p,years,wage){return Number.isInteger(years)&&years>=1&&years<=5&&Number.isSafeInteger(wage)&&wage>=Math.ceil(p.wage*1.05);},
 bracket(names,own){return [own,...names.filter(n=>n!==own)].slice(0,8)},
 round(teams,strength,own,rng=Math.random){const games=[], winners=[];for(let i=0;i<teams.length;i+=2){const a=teams[i],b=teams[i+1];let x=Math.floor(rng()*3+(a===own?strength:1)),y=Math.floor(rng()*3+(b===own?strength:1));const winner=x===y?(rng()<.5?a:b):x>y?a:b;games.push({a,b,x,y,winner});winners.push(winner)}return {games,winners};}
};
if(typeof module!=='undefined')module.exports=AdvancedModel;
