import assert from "node:assert/strict";
import test from "node:test";
import {advanceClock} from "../lib/game-engine/clock.ts";
import {rankByRevenue} from "../lib/game-engine/ranking.ts";

for(const count of [2,3,4,8,24])test(`${count} joueurs : le mois avance après le tour complet`,()=>{
 for(let active=0;active<count-1;active++)assert.deepEqual(advanceClock(active,count,0),{nextActive:active+1,nextMonth:0,completedTable:false,completedYear:false});
 assert.deepEqual(advanceClock(count-1,count,0),{nextActive:0,nextMonth:1,completedTable:true,completedYear:false});
});
test("novembre passe à décembre après le dernier joueur",()=>assert.equal(advanceClock(2,3,10).nextMonth,11));
test("la fin de décembre clôture la partie",()=>assert.deepEqual(advanceClock(3,4,11),{nextActive:0,nextMonth:11,completedTable:true,completedYear:true}));
test("le format 24 mois continue après le premier décembre",()=>{
 assert.deepEqual(advanceClock(3,4,11,undefined,24),{nextActive:0,nextMonth:12,completedTable:true,completedYear:false});
 assert.deepEqual(advanceClock(3,4,23,undefined,24),{nextActive:0,nextMonth:23,completedTable:true,completedYear:true});
});
test("24 joueurs disposent chacun de 12 tours mensuels, sans treizième mois",()=>{
 let active=0,month=0,actions=0,finished=false;
 while(!finished){const next=advanceClock(active,24,month);active=next.nextActive;month=next.nextMonth;finished=next.completedYear;actions++}
 assert.equal(actions,24*12);assert.equal(actions*2,24*24);assert.equal(month,11);
});
test("un participant retiré est sauté sans bloquer le mois",()=>{
 const seats=[true,true,false,true];
 assert.deepEqual(advanceClock(1,4,4,seats),{nextActive:3,nextMonth:4,completedTable:false,completedYear:false});
 assert.deepEqual(advanceClock(3,4,4,seats),{nextActive:0,nextMonth:5,completedTable:true,completedYear:false});
});
test("passer ne change de mois qu'après le dernier participant",()=>{
 assert.deepEqual(advanceClock(0,3,3),{nextActive:1,nextMonth:3,completedTable:false,completedYear:false});
 assert.deepEqual(advanceClock(1,3,3),{nextActive:2,nextMonth:3,completedTable:false,completedYear:false});
 assert.deepEqual(advanceClock(2,3,3),{nextActive:0,nextMonth:4,completedTable:true,completedYear:false});
});
test("le chiffre d’affaires prime sur le nombre de contrats",()=>{
 const winner={money:120000,won:2},collector={money:90000,won:7};
 assert.equal(rankByRevenue([collector,winner])[0],winner);
});
