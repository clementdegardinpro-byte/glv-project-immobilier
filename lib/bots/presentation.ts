import {actionsLeft,type GameState} from "../game-engine/index.ts";
import type {BotMove} from "./index";

export function describeBotMove(state:GameState,move:BotMove){
 const actor=state.players[state.active],project=state.projects.find(p=>p.id===move.projectId),target=state.players.find(p=>p.id===move.targetId);
 const amount=Math.abs(move.card.value||0);
 const reflected=move.card.type==="setback"&&!!target&&(!!target.shield||(state.activeEffects||[]).some(effect=>effect.durationType==="untilUse"&&effect.sourcePlayerId===target.id&&((effect.targetType==="project"&&effect.targetId===move.projectId)||(effect.targetType==="player"&&effect.targetId===target.id))));
 const effectText=move.card.type==="opportunity"?`${actor.name} ajoute +${amount} à « ${project?.title} ».`:reflected?`${target?.name} renvoie l’Imprévu à ${actor.name}.`:move.card.type==="setback"?`${actor.name} fait perdre ${amount} point${amount>1?"s":""} à ${target?.name} sur « ${project?.title} ».`:`${actor.name} : ${move.card.description.charAt(0).toLowerCase()+move.card.description.slice(1)}`;
 const affected=reflected?actor:move.card.type==="setback"?target:actor,before=affected?.progress?.[move.projectId||""]||0,after=move.card.type==="setback"?Math.max(0,before-amount):before+amount;
 const resultText=move.card.type==="opportunity"||move.card.type==="setback"?`${affected?.name} · ${project?.title} · ${before} → ${after}`:move.card.effect==="replay"?`Actions restantes après résolution · 3`:move.card.effect==="draw2"?"2 nouvelles cartes piochées":move.card.persistence?"Effet ajouté aux effets actifs":undefined;
 return {actorId:actor.id,actorName:actor.name,card:move.card,projectId:move.projectId,targetId:move.targetId,targetLabel:target?.name||project?.title,effectText,resultText,actionNumber:(state.actionsTaken??0)+1};
}
