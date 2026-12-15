import test from "node:test";
import assert from "node:assert/strict";
import { shoppingItems, shoppingLabel } from "../src/utils/shopping.ts";
const recipe=(id,servings,ingredients)=>({id,servings,ingredients});
test("scales portions and merges compatible mass units",()=>{
 const recipes=[recipe("a",4,[{name:"Onion",amount:1,unit:"kg"}]),recipe("b",2,[{name:"onion",amount:200,unit:"g"}])];
 const items=shoppingItems({Saturday:{recipeId:"a",servings:2},Sunday:{recipeId:"b",servings:2}},recipes);
 assert.equal(items.length,1);assert.equal(items[0].amount,700);assert.equal(items[0].unit,"g");
});
test("preserves unspecified quantities and original amounts when servings unknown",()=>{
 const items=shoppingItems({Saturday:{recipeId:"a",servings:null}},[recipe("a",null,[{name:"Salt",amount:null,unit:"pinch"},{name:"Salt",amount:2,unit:"pinch"}])],"Bread\nCoffee");
 const salt=items.find(i=>i.name==="Salt");assert.equal(salt.amount,2);assert.match(shoppingLabel(salt),/quantity not specified/);assert.equal(items.length,3);
});
test("keeps incompatible units separate and counts repeated meals",()=>{
 const items=shoppingItems({Saturday:{recipeId:"a",servings:2},Sunday:{recipeId:"a",servings:2}},[recipe("a",2,[{name:"Milk",amount:1,unit:"l"},{name:"Milk",amount:1,unit:"tbsp"}])]);
 assert.equal(items.length,2);assert.equal(items.find(i=>i.unit==="ml").amount,2000);assert.equal(items.find(i=>i.unit==="tbsp").amount,2);
});
