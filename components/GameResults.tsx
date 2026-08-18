"use client";
import {useEffect,useState} from "react";
import type {CSSProperties} from "react";
import type {Player} from "../lib/game-engine";

const cash=(value:number)=>value.toLocaleString("fr-FR")+" €";

function AnimatedCash({value,delay=0}:{value:number;delay?:number}){
 const [shown,setShown]=useState(0);
 useEffect(()=>{let frame=0,start=0,timer=window.setTimeout(()=>{const tick=(time:number)=>{if(!start)start=time;const progress=Math.min(1,(time-start)/1800),eased=1-Math.pow(1-progress,3);setShown(Math.round(value*eased));if(progress<1)frame=requestAnimationFrame(tick)};frame=requestAnimationFrame(tick)},delay);return()=>{clearTimeout(timer);cancelAnimationFrame(frame)}},[value,delay]);
 return <>{cash(shown)}</>;
}

export default function GameResults({ranking,online=false,onLeave}:{ranking:Player[];online?:boolean;onLeave:()=>void|Promise<void>}){
 const winner=ranking[0];
 return <main className="results celebration"><div className="confetti" aria-hidden>{Array.from({length:24},(_,i)=><i key={i} style={{"--i":i} as CSSProperties}/>)}</div><p className="eyebrow">{online?"PARTIE EN LIGNE TERMINÉE":"PARTIE TERMINÉE"}</p><div className="winner-crown">★</div><h1>{winner.name==="Vous"?"Vous remportez":`${winner.name} remporte`} le marché immobilier.</h1><p className="winner-total"><AnimatedCash value={winner.money}/><small>de chiffre d’affaires remporté</small></p><section>{ranking.map((player,index)=><div className={`rank ${index===0?"champion":""}`} style={{"--rank-color":player.color} as CSSProperties} key={player.id}><b>{index+1}</b><span style={{background:player.color}}/><strong>{player.name}</strong><em>{player.won} projet{player.won>1?"s":""}</em><big><AnimatedCash value={player.money} delay={180+index*100}/></big><div className="revenue-track"><i style={{width:`${winner.money?player.money/winner.money*100:0}%`}}/></div></div>)}</section><button className="primary" onClick={onLeave}>{online?"Retour au lobby":"Rejouer"}</button></main>;
}
