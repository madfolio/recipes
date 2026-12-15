export interface Ingredient {
  name: string;
  amount: number | string | null;
  unit: string;
}
export interface Recipe {
  id: string;
  title: string;
  description: string;
  context?: string;
  image?: string;
  prepTime: number | null;
  cookTime: number | null;
  servings: number | null;
  ingredients: Ingredient[];
  steps: string[];
  tags: string[];
  sourceUrl?: string;
  sourceReference?: string;
  notes?: string[];
}
