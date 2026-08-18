import assert from "node:assert/strict";
import test from "node:test";
import {visibleLeaders} from "../lib/leaderboard.ts";

test("classement vide",()=>assert.deepEqual(visibleLeaders([]),[]));
test("classement réel trié, sans score nul",()=>{const rows=[{user_id:"a",username:"A",season_points:20,games:2,wins:1},{user_id:"b",username:"B",season_points:0,games:0,wins:0},{user_id:"c",username:"C",season_points:80,games:3,wins:2}];assert.deepEqual(visibleLeaders(rows).map(x=>x.user_id),["c","a"])});
