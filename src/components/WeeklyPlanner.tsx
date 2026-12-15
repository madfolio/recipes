import { useState } from "react";
import { Link } from "react-router-dom";
import type { Recipe } from "../types/recipe";
import { useMealPlanner, type WeekPlan } from "../hooks/useMealPlanner";
import { getWeekKey, shiftWeekKey, compareWeekKeys } from "../utils/date";
import { usesPlannerApi } from "../utils/api";
import { displayAmount } from "../utils/pantry";

const DAYS: {key:keyof WeekPlan;label:string}[] = [
  {key:"saturday",label:"Saturday"},{key:"sunday",label:"Sunday"},{key:"monday",label:"Monday"},
  {key:"tuesday",label:"Tuesday"},{key:"wednesday",label:"Wednesday"},{key:"thursday",label:"Thursday"},{key:"friday",label:"Friday"}
];
function shoppingList(plan:WeekPlan, recipes:Recipe[]) {
  const totals = new Map<string,{name:string;unit:string;amount:number|string|null}>();
  for (const {key} of DAYS) {
    const recipe = recipes.find(r => r.id === plan[key]);
    if (!recipe) continue;
    for (const i of recipe.ingredients) {
      const name = i.name.trim(), unit = (i.unit ?? "").trim();
      const numeric = typeof i.amount === "number" && Number.isFinite(i.amount);
      const key = name.toLowerCase()+"|"+unit.toLowerCase()+"|"+(numeric ? "number" : String(i.amount));
      const previous = totals.get(key);
      if (previous && typeof previous.amount === "number" && typeof i.amount === "number") previous.amount += i.amount;
      else totals.set(key,{name,unit,amount:i.amount ?? null});
    }
  }
  return [...totals.entries()].sort((a,b) => a[1].name.localeCompare(b[1].name));
}
function WeekEditor({week,current,recipes,changeWeek}:{week:string;current:string;recipes:Recipe[];changeWeek:(week:string)=>void}) {
  const past = compareWeekKeys(week,current)<0;
  const {plan,updateDay,loading,saving,error} = useMealPlanner(week,!past);
  const [checked,setChecked] = useState<string[]>([]);
  const [copyStatus,setCopyStatus] = useState("");
  const items = shoppingList(plan,recipes);
  const missing = DAYS.filter(({key}) => plan[key] && !recipes.some(r=>r.id===plan[key])).length;
  const locked = past || loading || saving || Boolean(error);
  const text = ["Shopping list · Week of "+week,...items.map(([,i])=>"- "+[displayAmount(i.amount),i.unit,i.name].filter(Boolean).join(" "))].join("\n");
  function download(asJson = false) {
    const content = asJson ? JSON.stringify({weekStart:week,range:"Sat–Fri",items:items.map(([,item])=>item)},null,2) : text;
    const url = URL.createObjectURL(new Blob([content],{type:asJson?"application/json":"text/plain;charset=utf-8"}));
    const a = document.createElement("a"); a.href=url; a.download="shopping-list-"+week+(asJson?".json":".txt"); a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  return <>
    <div className="week-nav"><button aria-label="Previous week" disabled={saving} onClick={()=>changeWeek(shiftWeekKey(week,-1))}>←</button><strong>Week of {week}</strong><button aria-label="Next week" disabled={saving} onClick={()=>changeWeek(shiftWeekKey(week,1))}>→</button></div>
    <div className="planner-status"><button className="text-button" disabled={saving || week===current} onClick={()=>changeWeek(current)}>This week</button><span>{past ? "Archived" : saving ? "Saving…" : loading ? "Loading…" : "Sat–Fri"}</span></div>
    {error && <p role="alert" className="notice">{error}</p>}
    <div className="day-list">{DAYS.map(({key,label})=><div key={key} className="day" onDragOver={e=>{if(!locked)e.preventDefault();}} onDrop={e=>{e.preventDefault();const id=e.dataTransfer.getData("text/plain");if(!locked&&recipes.some(r=>r.id===id))void updateDay(key,id);}}>
      <label>{label}<select aria-label={label+" supper"} disabled={locked} value={plan[key]??""} onChange={e=>void updateDay(key,e.target.value||null)}>
        <option value="">No meal planned</option>
        {plan[key] && !recipes.some(r=>r.id===plan[key]) && <option value={plan[key]!}>Unavailable recipe</option>}
        {[...recipes].sort((a,b)=>a.title.localeCompare(b.title)).map(r=><option key={r.id} value={r.id}>{r.title}</option>)}
      </select></label>
      {plan[key]&&recipes.some(r=>r.id===plan[key])&&<Link to={"/recipe/"+plan[key]}>Open recipe →</Link>}
    </div>)}</div>
    <section className="shopping"><h3>Shopping list</h3><p className="muted">Original recipe quantities; matching names and units combined.</p>
      {missing>0&&<p role="alert" className="notice">{missing} planned meal(s) unavailable. List may be incomplete.</p>}
      {!items.length ? <p className="muted">Choose meals to build your list.</p> : <>
        <div className="shopping-actions"><button className="secondary" onClick={async()=>{try{await navigator.clipboard.writeText(text);setCopyStatus("Copied");}catch{setCopyStatus("Copy unavailable; use Download.");}}}>Copy</button><button className="secondary" onClick={()=>download()}>Download</button><button className="secondary" onClick={()=>download(true)}>JSON</button><button className="text-button" onClick={()=>setChecked([])}>Uncheck all</button></div>
        <p role="status" className="muted">{copyStatus}</p>
        <div className="checklist">{items.map(([key,i])=><label key={key} className={checked.includes(key)?"completed":""}><input type="checkbox" checked={checked.includes(key)} onChange={()=>setChecked(v=>v.includes(key)?v.filter(x=>x!==key):[...v,key])}/><span>{[displayAmount(i.amount),i.unit,i.name].filter(Boolean).join(" ")}</span></label>)}</div>
      </>}
    </section>
  </>;
}
export default function WeeklyPlanner({recipes}:{recipes:Recipe[]}) {
  const current = getWeekKey(new Date());
  const [week,setWeek] = useState(current);
  return <div className="panel planner"><div className="eyebrow">PLAN AHEAD</div><h2>Weekly suppers</h2><p className="muted">Choose a recipe for each day or drag one from the collection.</p><p className="muted">{usesPlannerApi?"Saved to the planner server.":"Plans saved on this browser only."}</p><WeekEditor key={week} week={week} current={current} recipes={recipes} changeWeek={setWeek}/></div>;
}
