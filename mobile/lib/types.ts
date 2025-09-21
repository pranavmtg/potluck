export type Ingredient = {
  name: string;
  quantity?: number;
  unit?: string;
  notes?: string;
};

export type Card = {
  title: string;
  servings: number;
  time?: string;
  steps: string[];
  notes?: string;
};

export type Nutrients = Record<string, number | undefined>;

export type RecipeVersion = {
  id: string;
  createdAt: string;
  card: Card;
  ingredients: Ingredient[];
  nutrients?: Nutrients;
  forkedFromVersionId?: string | null;
};
