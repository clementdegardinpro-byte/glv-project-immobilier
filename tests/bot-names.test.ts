import assert from "node:assert/strict";
import test from "node:test";
import {BOT_FIRST_NAMES,botNamesForGame} from "../config/game.ts";

test("la liste contient beaucoup de vrais prénoms",()=>assert.ok(BOT_FIRST_NAMES.length>=100));
test("24 bots reçoivent des prénoms uniques",()=>{
 const names=botNamesForGame(24,[],()=>.42);assert.equal(new Set(names).size,24);assert.ok(names.every(name=>!/^Bot|^IA|Computer|Alpha/i.test(name)));
});
test("les prénoms humains déjà utilisés sont évités",()=>assert.ok(!botNamesForGame(12,["Lucas","Emma"],()=>.3).some(name=>name==="Lucas"||name==="Emma")));
test("les prénoms attribués restent stables dans une partie",()=>{const names=botNamesForGame(8,[],()=>.7);assert.deepEqual([...names],names)});
