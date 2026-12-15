import type { Recipe } from "../types/recipe";

export const DAYS = ["Saturday","Sunday","Monday","Tuesday","Wednesday","Thursday","Friday"] as const;
export type Day = typeof DAYS[number];
export type Meal = { recipeId: string; servings: number | null };
export type Plan = Partial<Record<Day, Meal>>;
export type ShoppingItem = {key:string;name:string;amount:number|null;unit:string;notes:string[];category:string};
const groups = ["Fruit & vegetables","Meat & fish","Dairy & eggs","Bakery","Cupboard & tins","Other"];
export function category(name:string) {
  const n=name.toLowerCase();
  if (/\b(tinned|canned|dried|frozen|powder|paste|purée|puree|stock|sauce|juice|oil|vinegar|flour|rice|pasta|noodles|lentils|beans|spice|sugar|salt|peppercorn|pepper|cumin|cinnamon|paprika|oats|chocolate|nuts)\b/.test(n) && !/\b(bell pepper|red pepper|green pepper|black pepper|white pepper)\b/.test(n)) return groups[4];
  if (/\b(chicken|pork|beef|lamb|mutton|bacon|ham|salmon|cod|fish|prawn|shrimp|sausage|mince)\b/.test(n)) return groups[1];
  if (/\b(milk|cream|butter|cheese|eggs?|yogurt|yoghurt|buttermilk)\b/.test(n)) return groups[2];
  if (/\b(bread|buns?|rolls?|pita|naan)\b/.test(n)) return groups[3];
  if (/\b(onions?|garlic|leeks?|carrots?|celery|potatoes?|tomatoes?|lemons?|limes?|apples?|aubergines?|courgettes?|kale|spinach|cabbage|broccoli|peas|mushrooms?|chillies|chilli|ginger|beetroot|bananas?|pears?|cucumber|coriander|parsley)\b/.test(n)) return groups[0];
  return groups[5];
}
function normalizedUnit(unit:string) {
  const u=unit.trim().toLowerCase();
  const conversions:Record<string,[string,number]>={kg:["g",1000],g:["g",1],gram:["g",1],grams:["g",1],l:["ml",1000],litre:["ml",1000],litres:["ml",1000],ml:["ml",1],dl:["ml",100],tsp:["tsp",1],tbsp:["tbsp",1],pcs:["pcs",1]};
  return conversions[u] ?? [u,1];
}
export function shoppingItems(plan:Plan,recipes:Recipe[],extras=""):ShoppingItem[] {
  const totals = new Map<string,ShoppingItem>();
  for(const day of DAYS) {
    const meal=plan[day]; if(!meal)continue;
    const recipe=recipes.find(r=>r.id===meal.recipeId); if(!recipe)continue;
    const factor=meal.servings && recipe.servings && recipe.servings>0 ? meal.servings/recipe.servings : 1;
    for(const i of recipe.ingredients) {
      const name=i.name.trim();if(!name)continue;
      const [unit,multiplier]=normalizedUnit(i.unit??"");
      const key=name.toLowerCase().replace(/\s+/g," ")+"|"+unit;
      const item=totals.get(key)??{key,name,amount:null,unit,notes:[],category:category(name)};
      if(typeof i.amount==="number"&&Number.isFinite(i.amount))item.amount=(item.amount??0)+i.amount*factor*multiplier;
      else item.notes.push((i.amount==null||i.amount===""?"quantity not specified":String(i.amount))+" ("+day+")");
      totals.set(key,item);
    }
  }
  for(const [index,line] of extras.split("\n").map(s=>s.trim()).filter(Boolean).entries()) {
    const key="extra:"+index+":"+line;totals.set(key,{key,name:line,unit:"",amount:null,notes:[],category:"Other"});
  }
  return [...totals.values()].sort((a,b)=>groups.indexOf(a.category)-groups.indexOf(b.category)||a.name.localeCompare(b.name));
}
export function shoppingLabel(i:ShoppingItem) {
  const amount=i.amount==null?"":new Intl.NumberFormat("en-GB",{maximumFractionDigits:2}).format(i.amount);
  return [amount,i.unit,i.name].filter(Boolean).join(" ")+(i.notes.length?" — "+i.notes.join("; "):"");
}
