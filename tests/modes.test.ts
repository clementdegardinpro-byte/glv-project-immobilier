import assert from "node:assert/strict";
import test from "node:test";
import {visibleProjectCount} from "../lib/game-engine/modes.ts";

test("le mode Découverte ouvre un seul projet",()=>{
 assert.equal(visibleProjectCount("discovery"),1);
});

test("le mode Standard ouvre trois projets",()=>{
 assert.equal(visibleProjectCount("standard"),3);
});
