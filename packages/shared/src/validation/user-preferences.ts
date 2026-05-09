import { z } from "zod";
import {
  DietaryTag,
  KitchenSection,
  MeasurementSystem,
  NotificationFrequency,
  SkillLevel,
} from "../types/enums";

export const UserPreferencesSchema = z.object({
  dietary_restrictions: z.array(z.nativeEnum(DietaryTag)).default([]),
  favorite_cuisines: z.array(z.string().min(1)).default([]),
  max_missing_ingredients: z.number().int().min(1).max(5).default(2),
  default_serving_size: z.number().int().min(1).max(20).default(2),
  skill_level: z.nativeEnum(SkillLevel).default(SkillLevel.INTERMEDIATE),
  measurement_system: z
    .nativeEnum(MeasurementSystem)
    .default(MeasurementSystem.IMPERIAL),
  notifications: z
    .object({
      push_enabled: z.boolean().default(true),
      expiration_sections: z
        .array(z.nativeEnum(KitchenSection))
        .default([KitchenSection.FRIDGE]),
      frequency: z
        .nativeEnum(NotificationFrequency)
        .default(NotificationFrequency.DAILY_DIGEST),
    })
    .default({}),
});

export type ValidatedUserPreferences = z.infer<typeof UserPreferencesSchema>;

export const UserEquipmentSchema = z.object({
  equipment: z.array(z.string().min(1)).default([]),
});

export type ValidatedUserEquipment = z.infer<typeof UserEquipmentSchema>;
