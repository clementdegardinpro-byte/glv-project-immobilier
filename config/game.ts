export const MIN_PARTICIPANTS=2;
export const MAX_PARTICIPANTS=24;
export const DEFAULT_ONLINE_CAPACITY=12;
export const MONTHS_PER_GAME=12;
export const INITIAL_HAND_SIZE=5;
export const BOT_PERSONALITIES=["prudent","ambitious","aggressive"] as const;
export const BOT_FIRST_NAMES=[
 "Lucas","Emma","Hugo","Léa","Nathan","Chloé","Arthur","Camille","Louis","Manon","Jules","Clara","Tom","Jade","Maxime","Sarah","Antoine","Louise","Théo","Alice","Gabriel","Juliette","Paul","Zoé","Martin","Inès","Raphaël","Eva","Victor","Charlotte",
 "Alexandre","Adèle","Baptiste","Agathe","Benjamin","Amandine","Charles","Anaïs","Damien","Angèle","Émile","Aurélie","Félix","Célia","Gaspard","Élodie","Henri","Estelle","Jean","Flora","Léo","Gabrielle","Mathis","Hélène","Nicolas","Iris","Oscar","Jeanne","Pierre","Laura",
 "Quentin","Lucie","Romain","Margaux","Samuel","Marion","Valentin","Mélanie","William","Noémie","Xavier","Océane","Yann","Pauline","Adrien","Romane","Cédric","Sophie","David","Valérie","Étienne","Amélie","François","Caroline","Georges","Diane","Laurent","Élise","Mathieu","Maëlle",
 "Sébastien","Nina","Vincent","Salomé","Alain","Émilie","Bruno","Justine","Christophe","Lola","Dominique","Marie","Eliott","Nora","Fabien","Perrine","Guillaume","Rose","Jérôme","Solène","Kevin","Victoire","Loïc","Yasmine","Marc","Ariane","Olivier","Béatrice","Rémi","Colette"
] as const;

export function botNamesForGame(count:number,usedNames:string[]=[],random:()=>number=Math.random){
 const blocked=new Set(usedNames.map(name=>name.trim().toLocaleLowerCase("fr")));
 const pool=[...BOT_FIRST_NAMES].filter(name=>!blocked.has(name.toLocaleLowerCase("fr")));
 for(let i=pool.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
 return Array.from({length:count},(_,i)=>pool[i%pool.length]??`Joueur ${usedNames.length+i+1}`);
}
