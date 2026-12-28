'use strict';
const ClubModel = {
 normalize(p){p.injury??=0;p.ban??=0;p.yellows??=0;p.appearances??=0;p.assists??=0;p.minutes??=0;return p},
 available(p){return !(p.injury>0||p.ban>0)},
 recover(p){p.injury=Math.max(0,(p.injury||0)-1);p.ban=Math.max(0,(p.ban||0)-1)},
 progress(p){if(p.age<25)p.rating=Math.min(p.potential,p.rating+1);else if(p.age>32)p.rating=Math.max(40,p.rating-1)},
 fee(p){return Math.round(p.price*(.85+Math.random()*.3))}
};
if(typeof module!=='undefined')module.exports=ClubModel;
