import assert from "node:assert/strict";
import test from "node:test";
import {chooseBotMove} from "../lib/bots/index.ts";

const card=(id:string,type:"opportunity"|"setback"|"asset",effect?:string)=>({id,title:id,description:id,type,effect,uid:id,value:type==="opportunity"?1:type==="setback"?-1:undefined});
function state(hand= [card("o1","opportunity"),card("o2","opportunity")],actionsTaken=0,progressedProjects:string[]=[]){return {mode:"standard",durationMonths:12,active:1,month:0,actionsTaken,progressedProjects,projects:[{id:"p1",title:"P1",target:5,value:10},{id:"p2",title:"P2",target:5,value:10}],projectDeck:[],deck:[],discard:[],history:[],totalWon:0,phase:"playing",extraTurn:false,players:[{id:"h",name:"Vous",isBot:false,active:true,color:"#fff",hand:[],money:0,won:0,progress:{p1:0,p2:0},shield:false},{id:"b",name:"Lucas",isBot:true,active:true,personality:"prudent",color:"#000",hand,money:0,won:0,progress:{p1:0,p2:0},shield:false}]} as never}

test("un bot peut jouer une première puis une deuxième action légale",()=>{
 assert.equal(chooseBotMove(state(),()=>.9)?.projectId,"p1");
 assert.equal(chooseBotMove(state([card("o2","opportunity")],1,["p1"]),()=>.9)?.projectId,"p1");
});
test("un bot prudent peut passer après une action",()=>assert.equal(chooseBotMove(state(undefined,1),()=>.05),null));
test("un bot sans action valide passe directement",()=>assert.equal(chooseBotMove(state([],0),()=>.9),null));
test("un bot peut progresser deux fois sur le même projet",()=>assert.equal(chooseBotMove(state(undefined,1,["p1"]),()=>.9)?.projectId,"p1"));
test("un bot ne gaspille pas un Imprévu sur une progression nulle",()=>assert.equal(chooseBotMove(state([card("s1","setback")]),()=>.9),null));
test("un bot cible une progression existante avec un Imprévu",()=>{const s=state([card("s1","setback")]);s.players[0].progress.p2=2;const move=chooseBotMove(s,()=>.9);assert.equal(move?.targetId,"h");assert.equal(move?.projectId,"p2")});
