import {
  DietaryTag,
  KitchenSection,
  MeasurementSystem,
  NotificationFrequency,
  SkillLevel,
} from "./enums";

export interface UserPreferences {
  dietary_restrictions: DietaryTag[];
  favorite_cuisines: string[];
  max_missing_ingredients: number;
  default_serving_size: number;
  skill_level: SkillLevel;
  measurement_system: MeasurementSystem;
  notifications: {
    push_enabled: boolean;
    expiration_sections: KitchenSection[];
    frequency: NotificationFrequency;
  };
}

export interface UserEquipment {
  equipment: string[];
}

export interface UserProfile {
  id: string;
  email: string;
  display_name: string;
  preferences: UserPreferences;
  equipment: UserEquipment;
  created_at: string;
  updated_at: string;
}
