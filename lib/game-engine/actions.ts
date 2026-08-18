export const ACTIONS_PER_MONTH=2;

export function completesPlayerTurn(actionsTaken:number|undefined){
 return (actionsTaken??0)+1>=ACTIONS_PER_MONTH;
}
