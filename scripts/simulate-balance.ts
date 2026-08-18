import {endTurn,newGame,passTurn,playCard,resolvePendingForBot} from "../lib/game-engine/index.ts";
import {chooseBotMove} from "../lib/bots/index.ts";

const games=Number(process.argv[2]||500);
const personalities=["prudent","ambitious","aggressive"] as const;
const wins=Object.fromEntries(personalities.map(p=>[p,0])) as Record<(typeof personalities)[number],number>;
let actions=0,passes=0,invalid=0,setbacks=0,totalSpread=0,finished=0;

for(let game=0;game<games;game++){
 let state=newGame("standard",2,["Simulation"],12);
 state={...state,players:state.players.map((player,index)=>({...player,isBot:true,personality:personalities[index%personalities.length]}))};
 let guard=0;
 while(state.phase==="playing"&&guard++<1000){
  const move=chooseBotMove(state);
  if(!move){passes++;state=passTurn(state);continue}
  const played=playCard(state,move.card.uid!,move.projectId,move.targetId);
  if(played===state){invalid++;state=passTurn(state);continue}
  actions++;if(move.card.type==="setback")setbacks++;
  state=resolvePendingForBot(endTurn(played));
 }
 if(state.phase!=="finished")continue;
 finished++;
 const ranking=[...state.players].sort((a,b)=>b.money-a.money||b.won-a.won);
 wins[ranking[0].personality!]++;
 totalSpread+=ranking[0].money-ranking.at(-1)!.money;
}

console.log(JSON.stringify({games,finished,winRates:Object.fromEntries(personalities.map(p=>[p,Number((wins[p]/finished*100).toFixed(1))])),actionsPerGame:Number((actions/finished).toFixed(1)),passesPerGame:Number((passes/finished).toFixed(1)),setbacksPerGame:Number((setbacks/finished).toFixed(1)),invalidMoves:invalid,averageRevenueSpread:Math.round(totalSpread/finished)},null,2));
