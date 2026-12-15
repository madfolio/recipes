import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import RecipeCard from "../components/RecipeCard";
import WeeklyPlanner from "../components/WeeklyPlanner";
import { useRecipes } from "../hooks/useRecipes";
import { normalise, pantryMatch, pantryTerms } from "../utils/pantry";

export default function Home() {
  const { recipes, loading, error } = useRecipes();
  const [params, setParams] = useSearchParams();
  const search = params.get("q") ?? "";
  const tag = params.get("tag") ?? "";
  const pantry = params.get("pantry") ?? "";
  const mode = params.get("mode") === "pantry" ? "pantry" : "browse";
  const [sort, setSort] = useState("name");
  const [quick, setQuick] = useState(false);
  const tags = useMemo(() => [...new Set(recipes.flatMap(r => r.tags ?? []))].sort(), [recipes]);
  const terms = pantryTerms(pantry);
  function changeParam(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next, { replace: true });
  }
  const results = recipes.filter(r => {
    const haystack = normalise([r.title, r.description, ...r.tags, ...r.ingredients.map(i => i.name)].join(" "));
    return (!tag || r.tags.includes(tag)) &&
      (!quick || (r.prepTime != null && r.cookTime != null && r.prepTime + r.cookTime <= 30)) &&
      (mode === "pantry" || normalise(search).split(" ").every(term => haystack.includes(term)));
  }).map(recipe => ({recipe, ...pantryMatch(recipe, terms)}))
    .filter(r => mode !== "pantry" || !terms.length || r.matched.length > 0)
    .sort((a, b) => {
      if (mode === "pantry" && terms.length && b.matched.length !== a.matched.length) return b.matched.length - a.matched.length;
      if (sort === "time") {
        const time = (r: typeof a.recipe) => r.prepTime == null || r.cookTime == null ? Infinity : r.prepTime + r.cookTime;
        const diff = time(a.recipe) - time(b.recipe);
        if (diff) return diff;
      }
      return a.recipe.title.localeCompare(b.recipe.title);
    });
  return (
    <main className="page">
      <section className="hero">
        <div className="eyebrow">THE HOUSEHOLD COOKBOOK</div>
        <h1>Saturday kitchen</h1>
        <p>Choose this week's suppers, write them in your book, then take your shopping list to the shops.</p>
        <div className="hero-stats"><span><strong>{recipes.length}</strong> recipes</span><span>Saturday–Friday meal planning</span></div>
      </section>
      <div className="session-guide"><button className="secondary" onClick={()=>document.getElementById("weekly-planner")?.scrollIntoView({behavior:"smooth"})}>1. Plan the week</button><button className="secondary" onClick={()=>document.getElementById("recipe-collection")?.scrollIntoView({behavior:"smooth"})}>2. Browse recipes</button><button className="secondary" onClick={()=>document.getElementById("shopping-list")?.scrollIntoView({behavior:"smooth"})}>3. Shopping list</button></div>
      <div className="workspace saturday-workspace">
        <aside id="weekly-planner"><WeeklyPlanner recipes={recipes} /></aside>
        <section id="recipe-collection" aria-label="Recipe collection">
          <div className="tabs" aria-label="Search mode">
            <button aria-pressed={mode === "browse"} onClick={() => { changeParam("mode", ""); }}>Browse recipes</button>
            <button aria-pressed={mode === "pantry"} onClick={() => { changeParam("mode", "pantry"); }}>Use what I have</button>
          </div>
          <div className="panel filters">
            {mode === "browse" ? <label>Search recipes<input type="search" value={search} onChange={e => changeParam("q", e.target.value)} placeholder="Try lamb, lentils, Thai…" /></label> :
              <label>Ingredients you have<textarea rows={3} value={pantry} onChange={e => { changeParam("pantry", e.target.value); }} placeholder="Pork, beans, celery, peas, onions" /><small>Separate ingredients with commas. Results rank by matched ingredients, not by whether you have everything.</small></label>}
            <div className="filter-row">
              <label>Tag<select value={tag} onChange={e => changeParam("tag", e.target.value)}><option value="">All tags</option>{tags.map(t => <option key={t}>{t}</option>)}</select></label>
              <label>Sort by<select value={sort} onChange={e => setSort(e.target.value)}><option value="name">Name A–Z</option><option value="time">Shortest time</option></select></label>
              <label className="check-inline"><input type="checkbox" checked={quick} onChange={e => setQuick(e.target.checked)} /> 30 min or less</label>
            </div>
            <button className="text-button" onClick={() => { setParams(mode === "pantry" ? {mode:"pantry"} : {}, { replace:true }); setQuick(false); setSort("name"); }}>Clear filters</button>
          </div>
          <div className="results-heading"><h2>{mode === "pantry" ? "Ingredient matches" : "All recipes"}</h2><span aria-live="polite">{loading ? "Loading…" : results.length + " found"}</span></div>
          {error && <p role="alert" className="notice">{error}</p>}
          {!loading && !results.length && <p className="panel">No matching recipes. Try fewer filters or different ingredients.</p>}
          <div className="recipe-grid">{results.map(({recipe, matched}) => <RecipeCard key={recipe.id} recipe={recipe} matched={mode === "pantry" && terms.length ? matched : undefined} pantryCount={terms.length} />)}</div>
        </section>
      </div>
    </main>
  );
}
