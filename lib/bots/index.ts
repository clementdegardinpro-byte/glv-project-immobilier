/* eslint-disable prefer-const */
import type {GameState} from "../game-engine";
export type BotMove={card:GameState["deck"][number];projectId?:string;targetId?:string};

export function chooseBotMove(s:GameState,random:()=>number=Math.random):BotMove|null{
 const bot=s.players[s.active];if(!bot?.isBot||!bot.hand.length||!s.projects.length)return null;
 const rivals=s.players.filter(p=>p.id!==bot.id&&p.active!==false);
 const attacks=rivals.flatMap(rival=>s.projects.filter(project=>(rival.progress[project.id]||0)>0).map(project=>({rival,project,progress:rival.progress[project.id]||0}))).sort((a,b)=>(b.rival.money-a.rival.money)||(b.progress-a.progress));
 const attack=attacks[0];
 const project=[...s.projects].sort((a,b)=>{if(bot.personality==="ambitious")return b.value-a.value;return (a.target-(bot.progress[a.id]||0))-(b.target-(bot.progress[b.id]||0))})[0];
 const opp=project?bot.hand.find(c=>c.type==="opportunity"):undefined;
 const setback=attack?bot.hand.find(c=>c.type==="setback"):undefined;
 const asset=bot.hand.find(c=>c.type==="asset"&&(c.effect!=="copy"||!!s.lastOpportunity));
 const passRate=bot.personality==="prudent"?.08:bot.personality==="ambitious"?.06:.04;
 if((s.actionsTaken??0)>0&&random()<passRate)return null;
 if(bot.personality==="aggressive"&&setback&&attack)return {card:setback,projectId:attack.project.id,targetId:attack.rival.id};
 if(opp&&project)return {card:opp,projectId:project.id};
 if(setback&&attack)return {card:setback,projectId:attack.project.id,targetId:attack.rival.id};
 if(asset)return {card:asset,projectId:project?.id};
 return null;
}
