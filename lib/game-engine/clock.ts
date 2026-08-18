export function advanceClock(active:number,playerCount:number,month:number,activeSeats?:boolean[],durationMonths=12){
 const seats=activeSeats?.length===playerCount?activeSeats:Array.from({length:playerCount},()=>true);
 let nextActive=active;
 for(let step=1;step<=playerCount;step++){const candidate=(active+step)%playerCount;if(seats[candidate]){nextActive=candidate;break}}
 const completedTable=nextActive<=active;
 const completedYear=completedTable&&month>=durationMonths-1;
 return {nextActive,nextMonth:completedTable&&!completedYear?month+1:month,completedTable,completedYear};
}
