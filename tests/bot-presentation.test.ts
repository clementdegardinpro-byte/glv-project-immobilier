import assert from "node:assert/strict";
import test from "node:test";
import {describeBotMove} from "../lib/bots/presentation.ts";

const base={active:1,actionsTaken:0,projects:[{id:"p1",title:"Projet B"}],players:[{id:"human",name:"Emma"},{id:"bot",name:"Lucas"}]} as never;
test("l’aperçu d’une progression reprend la vraie carte et le vrai projet",()=>{const card={uid:"o1",title:"Coup d’accélérateur",type:"opportunity",value:3,description:"Avancez"} as never;const view=describeBotMove(base,{card,projectId:"p1"});assert.equal(view.card,card);assert.equal(view.targetLabel,"Projet B");assert.equal(view.effectText,"Lucas ajoute +3 à « Projet B ».")});
test("l’aperçu d’un Imprévu reprend le joueur ciblé et la perte",()=>{const card={uid:"i1",title:"Retard fournisseur",type:"setback",value:-1,description:"Ralentissez"} as never;const view=describeBotMove(base,{card,projectId:"p1",targetId:"human"});assert.equal(view.targetLabel,"Emma");assert.equal(view.effectText,"Lucas fait perdre 1 point à Emma sur « Projet B ».")});
test("l’aperçu d’un Imprévu renvoyé ne montre aucune perte chez la cible protégée",()=>{const protectedState={...base,players:base.players.map(p=>p.id==="human"?{...p,shield:true}:p)} as never,card={uid:"i2",title:"Retard fournisseur",type:"setback",value:-1,description:"Ralentissez"} as never;const view=describeBotMove(protectedState,{card,projectId:"p1",targetId:"human"});assert.match(view.effectText,/renvoie/);assert.match(view.resultText||"",/Lucas/)});
test("l’aperçu d’un Atout traduit son effet avec le joueur",()=>{const card={uid:"a1",title:"Assurance",type:"asset",description:"Le prochain Imprévu est renvoyé."} as never;assert.equal(describeBotMove(base,{card}).effectText,"Lucas : le prochain Imprévu est renvoyé.")});
test("la seconde carte est identifiée comme action 2",()=>{const card={uid:"a2",title:"Réseau",type:"asset",description:"Piochez."} as never;assert.equal(describeBotMove({...base,actionsTaken:1} as never,{card}).actionNumber,2)});
