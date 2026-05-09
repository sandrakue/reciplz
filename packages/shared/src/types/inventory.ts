import { IngredientCategory, KitchenSection } from "./enums";

export interface Ingredient {
  id: number;
  canonical_name: string;
  category: IngredientCategory;
  aliases: string[];
}

export interface InventoryItem {
  id: string;
  ingredient_id: number;
  ingredient_name: string;
  section: KitchenSection;
  quantity_amount: string | null;
  quantity_unit: string | null;
  expiration_date: string | null;
  added_at: string;
  updated_at: string;
}

export interface KitchenInventory {
  fridge: InventoryItem[];
  freezer: InventoryItem[];
  pantry: InventoryItem[];
  spices: InventoryItem[];
  other: InventoryItem[];
}
