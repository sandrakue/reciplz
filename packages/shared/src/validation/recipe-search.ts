import { z } from "zod";
import { DietaryTag, Difficulty, MealType, RecipeSortBy } from "../types/enums";

export const RecipeSearchParamsSchema = z.object({
  ingredientIds: z.array(z.number().int().positive()).optional(),
  sort: z.nativeEnum(RecipeSortBy).default(RecipeSortBy.RECOMMENDED),
  dietary: z.array(z.nativeEnum(DietaryTag)).optional(),
  cuisines: z.array(z.string().min(1)).optional(),
  mealType: z.nativeEnum(MealType).optional(),
  maxTime: z.enum(["15", "30", "60", "120", "240", "240+"]).optional(),
  difficulty: z.nativeEnum(Difficulty).optional(),
  servings: z.enum(["1-2", "3-4", "5+"]).optional(),
  temperature: z.enum(["hot", "cold"]).optional(),
  maxMissing: z.number().int().min(0).max(5).default(2),
  page: z.number().int().min(1).default(1),
  pageSize: z.number().int().min(10).max(50).default(20),
});

export type ValidatedRecipeSearchParams = z.infer<
  typeof RecipeSearchParamsSchema
>;
