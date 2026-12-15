import { useEffect, useState } from "react";
import type { Recipe } from "../types/recipe";
import { assetUrl } from "../utils/api";

export function useRecipes() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      const response = await fetch(assetUrl("recipes/index.json"), { signal: controller.signal });
      if (!response.ok) throw new Error("Could not load the recipe index.");
      const files: string[] = await response.json();
      const results = await Promise.allSettled(files.map(async file => {
        const response = await fetch(assetUrl("recipes/" + file), { signal: controller.signal });
        if (!response.ok) throw new Error(file);
        return await response.json() as Recipe;
      }));
      if (controller.signal.aborted) return;
      const loaded = results.flatMap(result => result.status === "fulfilled" ? [result.value] : []);
      setRecipes(loaded);
      if (loaded.length !== files.length) setError(`${files.length - loaded.length} recipe(s) could not be loaded.`);
    }
    load().catch(() => {
      if (!controller.signal.aborted) setError("Could not load recipes. Try refreshing the page.");
    }).finally(() => {
      if (!controller.signal.aborted) setLoading(false);
    });
    return () => controller.abort();
  }, []);
  return { recipes, loading, error };
}
