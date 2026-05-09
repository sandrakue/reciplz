export const CUISINES = [
  "American",
  "Chinese",
  "Ethiopian",
  "Filipino",
  "French",
  "Greek",
  "Indian",
  "Italian",
  "Japanese",
  "Korean",
  "Lebanese",
  "Mediterranean",
  "Mexican",
  "Moroccan",
  "Nigerian",
  "Peruvian",
  "Spanish",
  "Thai",
  "Turkish",
  "Vietnamese",
] as const;

export type Cuisine = (typeof CUISINES)[number];
