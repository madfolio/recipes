import { useEffect, useState } from "react";
import type { Plan } from "../utils/shopping";
const KEY="our-kitchen:saturday-session:v1";
type Draft={plan:Plan;extras:string;checked:Record<string,string>};
const blank=():Draft=>({plan:{},extras:"",checked:{}});
function restore():Draft {
  try {const raw=sessionStorage.getItem(KEY);if(!raw)return blank();const saved=JSON.parse(raw);return {...blank(),...saved};}catch{return blank();}
}
export function useMealPlanner() {
  const [draft,setDraft]=useState<Draft>(restore);
  useEffect(()=>{try{sessionStorage.setItem(KEY,JSON.stringify(draft));}catch{/* The in-memory session still works. */}},[draft]);
  return {draft,setDraft,reset:()=>setDraft(blank())};
}
