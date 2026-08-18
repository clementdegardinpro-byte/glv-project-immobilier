export type AnimationSpeed="normal"|"fast";

export const GAMEPLAY_ANIMATION={
 normal:{cardEnter:250,cardDisplay:2500,cardExit:250,betweenActions:300},
 fast:{cardEnter:120,cardDisplay:650,cardExit:120,betweenActions:100},
} as const;

export function animationDuration(speed:AnimationSpeed){const timing=GAMEPLAY_ANIMATION[speed];return timing.cardEnter+timing.cardDisplay+timing.cardExit+timing.betweenActions}
