import { useEffect, useState } from "react";
import { DAYS, type Plan } from "../utils/shopping";
const KEY="our-kitchen:saturday-session:v1";
type Draft={plan:Plan;extras:string;checked:Record<string,string>};
const blank=():Draft=>({plan:{},extras:"",checked:{}});
function restore():Draft {
  try {
    const raw=sessionStorage.getItem(KEY);if(!raw)return blank();
    const saved=JSON.parse(raw);
    if(!saved || typeof saved!=="object")return blank();
    const plan:Plan={};
    for(const day of DAYS){
      const m=saved.plan?.[day];
      if(m&&typeof m.recipeId==="string"&&m.recipeId)plan[day]={recipeId:m.recipeId,servings:typeof m.servings==="number"&&Number.isFinite(m.servings)&&m.servings>0?m.servings:null};
    }
    const checked:Record<string,string>={};
    if(saved.checked&&typeof saved.checked==="object")for(const [key,value] of Object.entries(saved.checked))if(typeof value==="string")checked[key]=value;
    return {plan,checked,extras:typeof saved.extras==="string"?saved.extras:""};
  }catch{return blank();}
}
export function useMealPlanner() {
  const [draft,setDraft]=useState<Draft>(restore);
  useEffect(()=>{try{sessionStorage.setItem(KEY,JSON.stringify(draft));}catch{/* The in-memory session still works. */}},[draft]);
  return {draft,setDraft,reset:()=>setDraft(blank())};
}
