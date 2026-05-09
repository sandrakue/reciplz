import { DietaryTag, Difficulty, MealType, RecipeSortBy } from "./enums";

export interface RecipeIngredient {
  ingredient_id: number;
  ingredient_name: string;
  quantity_amount: string | null;
  quantity_unit: string | null;
  original_text: string;
  is_optional: boolean;
  user_has: boolean;
}

export interface RecipeCard {
  id: string;
  title: string;
  image_url: string | null;
  cuisine: string | null;
  meal_type: MealType | null;
  cook_time_minutes: number | null;
  difficulty: Difficulty | null;
  servings: number | null;
  avg_rating: number | null;
  rating_count: number;
  matched_ingredients: number;
  total_ingredients: number;
  missing_count: number;
  dietary_tags: DietaryTag[];
}

export interface RecipeDetail extends RecipeCard {
  description: string | null;
  source_url: string;
  source_type: string;
  author_name: string | null;
  prep_time_minutes: number | null;
  equipment_required: string[];
  instructions: RecipeInstruction[];
  nutrition: RecipeNutrition | null;
  ingredients: RecipeIngredient[];
  is_hot: boolean;
}

export interface RecipeInstruction {
  step: number;
  text: string;
}

export interface RecipeNutrition {
  calories: number | null;
  protein_g: number | null;
  carbs_g: number | null;
  fat_g: number | null;
  fiber_g: number | null;
}

export interface RecipeSearchParams {
  ingredientIds?: number[];
  sort: RecipeSortBy;
  dietary?: DietaryTag[];
  cuisines?: string[];
  mealType?: MealType;
  maxTime?: "15" | "30" | "60" | "120" | "240" | "240+";
  difficulty?: Difficulty;
  servings?: "1-2" | "3-4" | "5+";
  temperature?: "hot" | "cold";
  maxMissing: number;
  page: number;
  pageSize: number;
}
