import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import RecipeImage from "../components/RecipeImage";
import { useRecipes } from "../hooks/useRecipes";
import { assetUrl } from "../utils/api";
import { displayAmount } from "../utils/pantry";
import type { Recipe } from "../types/recipe";
import CookingFeedback from "../components/CookingFeedback";

function CookingView({ recipe }: { recipe: Recipe }) {
  const base = recipe.servings && recipe.servings > 0 ? recipe.servings : null;
  const [servings, setServings] = useState(base ?? 1);
  const [checked, setChecked] = useState<number[]>([]);
  const [done, setDone] = useState<number[]>([]);
  const factor = base ? servings / base : 1;
  const toggle = (list: number[], index: number) => list.includes(index) ? list.filter(i => i !== index) : [...list, index];
  return <article className="page detail">
    <div className="detail-nav"><Link to="/">← All recipes</Link><button className="secondary" onClick={() => window.print()}>Print recipe</button></div>
    <div className="eyebrow">FROM OUR RECIPE BOOK</div>
    <h1>{recipe.title}</h1>
    <div className="recipe-introduction">
      <p className="intro">{recipe.description}</p>
      {recipe.context && <p className="context">{recipe.context}</p>}
      {Boolean(recipe.notes?.length) && <div className="kitchen-notes"><h2>From our kitchen</h2>{recipe.notes?.map((note,index)=><p key={index}>{note}</p>)}</div>}
    </div>
    <div className="tags">{recipe.tags.map(tag => <Link key={tag} to={`/?tag=${encodeURIComponent(tag)}`}>{tag}</Link>)}</div>
    {recipe.image && <RecipeImage src={assetUrl(recipe.image)} alt={recipe.title} className="detail-photo" placeholderClassName="detail-photo photo-placeholder" />}
    <div className="recipe-facts">
      <div><small>Prep</small><strong>{recipe.prepTime == null ? "—" : recipe.prepTime + " min"}</strong></div>
      <div><small>Cook</small><strong>{recipe.cookTime == null ? "—" : recipe.cookTime + " min"}</strong></div>
      <div><small>Servings</small><strong>{base ? servings : "Not recorded"}</strong></div>
    </div>
    <div className="cooking-grid">
      <section className="panel ingredients">
        <h2>Ingredients</h2>
        {base ? <div className="serving-controls"><button disabled={servings <= 1} onClick={() => setServings(s => s - 1)} aria-label="Fewer servings">−</button><span>{servings} servings</span><button disabled={servings >= Math.max(base, 30)} onClick={() => setServings(s => s + 1)} aria-label="More servings">+</button></div> : <p className="muted">Original quantities; serving size not recorded.</p>}
        {factor !== 1 && <p className="muted">Numeric ingredient amounts scaled. Cooking times and written instructions remain unchanged.</p>}
        <div className="checklist">{recipe.ingredients.map((i, idx) => <label key={idx} className={checked.includes(idx) ? "completed" : ""}><input type="checkbox" checked={checked.includes(idx)} onChange={() => setChecked(v => toggle(v,idx))}/><span><strong>{[displayAmount(i.amount,factor),i.unit].filter(Boolean).join(" ")}</strong> {i.name}</span></label>)}</div>
      </section>
      <section className="panel method">
        <h2>Method</h2>
        <p className="muted">{done.length} of {recipe.steps.length} steps complete</p>
        <ol>{recipe.steps.map((step, idx) => <li key={idx} className={done.includes(idx) ? "completed" : ""}><label><input type="checkbox" checked={done.includes(idx)} onChange={() => setDone(v => toggle(v,idx))}/><span><strong>Step {idx + 1}</strong><br/>{step}</span></label></li>)}</ol>
        <button className="text-button" onClick={() => {setChecked([]);setDone([]);}}>Reset cooking checklist</button>
      </section>
    </div>
    <CookingFeedback recipe={recipe}/>
    {recipe.sourceReference && <p className="source">Recipe source: {recipe.sourceReference}</p>}
    {recipe.sourceUrl && /^https?:\/\//i.test(recipe.sourceUrl) && <p className="source">Original source: <a href={recipe.sourceUrl} target="_blank" rel="noreferrer">{recipe.sourceUrl}</a></p>}
  </article>;
}

export default function RecipeDetail() {
  const { id } = useParams();
  const { recipes, loading, error } = useRecipes();
  const recipe = recipes.find(r => r.id === id);
  if (loading) return <main className="page">Loading recipe…</main>;
  if (!recipe) return <main className="page"><h1>Recipe not found</h1><p>{error || "This recipe is not in the collection."}</p><Link to="/">Back to recipes</Link></main>;
  return <CookingView key={recipe.id} recipe={recipe}/>;
}
