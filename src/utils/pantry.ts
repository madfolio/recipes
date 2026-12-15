import type { Recipe } from "../types/recipe";

export function normalise(value: string) {
  return value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}
function words(value: string) {
  return normalise(value).split(" ").filter(Boolean).map(word =>
    word.length > 3 && word.endsWith("ies") ? word.slice(0, -3) + "y" :
    word.length > 3 && word.endsWith("s") && !word.endsWith("ss") ? word.slice(0, -1) : word
  );
}
export function pantryTerms(input: string) {
  return [...new Set(input.split(/[,;\n]+/).map(value => value.trim()).filter(Boolean))];
}
export function pantryMatch(recipe: Recipe, terms: string[]) {
  const matched = terms.filter(term => {
    const query = words(term);
    return query.length > 0 && recipe.ingredients.some(ingredient => {
      const tokens = words(ingredient.name);
      return query.every(word => tokens.includes(word));
    });
  });
  return { matched, unmatched: terms.filter(term => !matched.includes(term)) };
}
export function displayAmount(amount: number | string | null, factor = 1) {
  if (amount == null || amount === "") return "";
  if (typeof amount !== "number" || !Number.isFinite(amount)) return String(amount);
  return new Intl.NumberFormat("en-GB", { maximumFractionDigits: 2 }).format(amount * factor);
}
