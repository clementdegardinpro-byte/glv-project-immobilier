import assert from "node:assert/strict";
import test from "node:test";
import {cards} from "../data/cards.ts";
import {projects} from "../data/projects.ts";

const forbidden=/(location|locatif|locataire|loyer|syndic|copropri|assemblée générale|bail|gestion)/i;

test("le catalogue reste exclusivement orienté transaction",()=>{
 const content=[
  ...projects.flatMap(project=>[project.title,project.flavor]),
  ...cards.flatMap(card=>[card.title,card.description,card.flavor]),
 ].join("\n");
 assert.equal(forbidden.test(content),false);
});

test("les mandats et les cartes conservent leur diversité",()=>{
 assert.equal(projects.length,30);
 assert.equal(new Set(projects.map(project=>project.title)).size,projects.length);
 assert.equal(cards.length,70);
 assert.equal(new Set(cards.map(card=>card.title)).size,cards.length);
 assert.deepEqual(
  Object.fromEntries(["opportunity","setback","asset"].map(type=>[type,cards.filter(card=>card.type===type).length])),
  {opportunity:30,setback:20,asset:20},
 );
});
