export function rankByRevenue<T extends {money:number;won:number}>(players:T[]):T[]{
 return [...players].sort((a,b)=>b.money-a.money||b.won-a.won);
}
