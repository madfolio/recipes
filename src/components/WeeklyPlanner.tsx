import { useState } from "react";
import { Link } from "react-router-dom";
import type { Recipe } from "../types/recipe";
import { useMealPlanner } from "../hooks/useMealPlanner";
import { DAYS, shoppingItems, shoppingLabel, type Day } from "../utils/shopping";

export default function WeeklyPlanner({recipes}:{recipes:Recipe[]}) {
  const {draft,setDraft,reset}=useMealPlanner();
  const {plan,extras,checked}=draft;
  const [status,setStatus]=useState("");
  const items=shoppingItems(plan,recipes,extras);
  const remaining=items.filter(i=>checked[i.key]!==shoppingLabel(i));
  const menu=DAYS.map(day=>({day,meal:plan[day],recipe:recipes.find(r=>r.id===plan[day]?.recipeId)}));
  const missing=menu.some(({meal,recipe})=>meal&&!recipe);
  const menuText=menu.map(({day,meal,recipe})=>day+": "+(recipe?.title??(meal?"Unavailable recipe":"—"))+(meal?.servings?" ("+meal.servings+" servings)":"")).join("\n");
  const shoppingText=["Shopping list",...Array.from(new Set(remaining.map(i=>i.category))).flatMap(c=>["",""+c,...remaining.filter(i=>i.category===c).map(i=>"- "+shoppingLabel(i))])].join("\n");
  function select(day:Day,id:string) {
    const recipe=recipes.find(r=>r.id===id);
    setDraft(d=>{const plan={...d.plan};if(recipe)plan[day]={recipeId:id,servings:recipe.servings&&recipe.servings>0?recipe.servings:null};else delete plan[day];return {...d,plan};});
  }
  async function copy(text:string) {try{await navigator.clipboard.writeText(text);setStatus("Copied to clipboard.");}catch{setStatus("Clipboard unavailable; use Download or Print.");}}
  function download() {const url=URL.createObjectURL(new Blob([shoppingText],{type:"text/plain;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="shopping-list.txt";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  return <div className="panel planner">
    <div className="eyebrow">YOUR SATURDAY SESSION</div><h2>Weekly suppers</h2>
    <p className="muted">Plan one week at a time. This draft stays in this tab, including refreshes. No account or saved meal history.</p>
    <div className="planner-actions"><button className="secondary" onClick={()=>{if(!Object.keys(plan).length&&!extras||window.confirm("Clear this week's meals and shopping list?")){reset();setStatus("");}}}>Start a new week</button></div>
    <div className="day-list">{menu.map(({day,meal,recipe})=><div key={day} className="day" onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();const id=e.dataTransfer.getData("text/plain");if(recipes.some(r=>r.id===id))select(day,id);}}>
      <label>{day}<select aria-label={day+" supper"} value={meal?.recipeId??""} onChange={e=>select(day,e.target.value)}>
        <option value="">No meal planned</option>
        {meal&&!recipe&&<option value={meal.recipeId}>Unavailable recipe</option>}
        {[...recipes].sort((a,b)=>a.title.localeCompare(b.title)).map(r=><option key={r.id} value={r.id}>{r.title}</option>)}
      </select></label>
      {recipe&&<>{recipe.servings&&recipe.servings>0&&meal?<label className="serves-field">Servings<input type="number" min="1" max="30" value={meal.servings??recipe.servings} onChange={e=>{const n=Number(e.target.value);if(Number.isInteger(n)&&n>=1&&n<=30)setDraft(d=>({...d,plan:{...d.plan,[day]:{...meal,servings:n}}}));}}/></label>:<p className="muted">Original quantities (servings unknown)</p>}<Link to={"/recipe/"+recipe.id}>Open recipe →</Link></>}
    </div>)}</div>
    <section className="menu-summary"><h3>Write in your planning book</h3><ul>{menu.map(({day,recipe,meal})=><li key={day}><strong>{day}</strong><span>{recipe?.title??(meal?"Unavailable recipe":"—")}</span></li>)}</ul><div className="planner-actions"><button className="secondary" onClick={()=>void copy(menuText)}>Copy weekly menu</button><button className="secondary" onClick={()=>window.print()}>Print menu &amp; list</button></div></section>
    <section id="shopping-list" className="shopping">
      <h3>Shopping list</h3><p className="muted">Quantities update automatically. Cross off anything already in the cupboard. Similar names may need combining by hand; categories are suggestions.</p>
      {missing&&<p role="alert" className="notice">Some planned recipes are unavailable. The list may be incomplete.</p>}
      <label className="extras-label">Other things to buy<textarea rows={3} value={extras} onChange={e=>setDraft(d=>({...d,extras:e.target.value}))} placeholder={"Milk\nBread\nCoffee"}/><small className="muted">One item per line.</small></label>
      {!items.length?<p className="muted">Choose meals or add extras to build your list.</p>:<>
        <p className="muted">{remaining.length} of {items.length} items to buy</p>
        <div className="shopping-actions"><button className="primary-action" onClick={()=>void copy(shoppingText)} disabled={!remaining.length}>Copy shopping list</button><button className="secondary" onClick={download} disabled={!remaining.length}>Download</button><button className="text-button" onClick={()=>setDraft(d=>({...d,checked:{}}))}>Uncheck all</button></div>
        {Array.from(new Set(items.map(i=>i.category))).map(c=><div className="shopping-group" key={c}><h4>{c}</h4><div className="checklist">{items.filter(i=>i.category===c).map(i=>{const ticked=checked[i.key]===shoppingLabel(i);return <label key={i.key} className={ticked?"completed":""}><input type="checkbox" checked={ticked} onChange={()=>setDraft(d=>{const checked={...d.checked};if(ticked)delete checked[i.key];else checked[i.key]=shoppingLabel(i);return {...d,checked};})}/><span>{shoppingLabel(i)}</span></label>;})}</div></div>)}
      </>}
      <p role="status" className="muted">{status}</p>
    </section>
  </div>;
}
