export type GameMode="discovery"|"standard";

export function visibleProjectCount(mode:GameMode){
 return mode==="discovery"?1:3;
}
