export type LeaderRow={user_id:string;username:string;season_points:number;games:number;wins:number};
export function visibleLeaders(rows:LeaderRow[],limit=8){return [...rows].filter(row=>row.season_points>0).sort((a,b)=>b.season_points-a.season_points).slice(0,limit)}
