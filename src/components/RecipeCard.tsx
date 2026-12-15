import { Link } from "react-router-dom";
import type { Recipe } from "../types/recipe";
import { assetUrl } from "../utils/api";
import RecipeImage from "./RecipeImage";

export default function RecipeCard({ recipe, matched, pantryCount }: { recipe: Recipe; matched?: string[]; pantryCount?: number }) {
  const time = recipe.prepTime != null && recipe.cookTime != null ? recipe.prepTime + recipe.cookTime : null;
  return (
    <Link to={`/recipe/${recipe.id}`} draggable onDragStart={e => { e.dataTransfer.setData("text/plain", recipe.id); e.dataTransfer.effectAllowed = "copy"; }} className="recipe-card">
      {recipe.image && <RecipeImage src={assetUrl(recipe.image)} alt={recipe.title} className="card-photo" placeholderClassName="card-photo photo-placeholder" />}
      <div className="card-inner">
        <div className="card-meta">{time == null ? "Time not recorded" : `${time} min`} · {recipe.servings ? `Serves ${recipe.servings}` : "Servings not recorded"}</div>
        <h3>{recipe.title}</h3>
        <p>{recipe.description}</p>
        {matched && <div className="match"><strong>{matched.length}/{pantryCount} of your ingredients</strong><div>{matched.join(", ")}</div></div>}
        <div className="tags">{recipe.tags.slice(0,4).map(tag => <span key={tag}>{tag}</span>)}</div>
        <span className="read-recipe">View recipe →</span>
      </div>
    </Link>
  );
}
