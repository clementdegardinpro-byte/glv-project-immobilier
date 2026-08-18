import assert from "node:assert/strict";
import test from "node:test";
import {ACTIONS_PER_MONTH,completesPlayerTurn} from "../lib/game-engine/actions.ts";

test("deux actions sont accordées à chaque joueur par mois",()=>{
 assert.equal(ACTIONS_PER_MONTH,2);
 assert.equal(completesPlayerTurn(0),false);
 assert.equal(completesPlayerTurn(1),true);
});
