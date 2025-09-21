import { RecipeVersion } from "./types";
import { USE_MOCKS } from "./config";
const fixture = require("../__fixtures__/drafts/turkey_udon.json");

function toVersion(obj: any): RecipeVersion {
  return {
    id: `v_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    card: obj.card,
    ingredients: obj.ingredients ?? [],
    nutrients: obj.nutrients ?? {}
  };
}

export async function generateDraft(input: {
  pantry: string;
  goals: string;
}): Promise<RecipeVersion> {
  if (USE_MOCKS) {
    await new Promise((r) => setTimeout(r, 400));
    return toVersion(fixture);
  }
  await new Promise((r) => setTimeout(r, 400));
  return toVersion(fixture);
}

export async function applyTweak(
  current: RecipeVersion,
  tweak: string
): Promise<RecipeVersion> {
  if (USE_MOCKS) {
    await new Promise((r) => setTimeout(r, 250));
    const next = structuredClone(current);
    next.card = {
      ...next.card,
      title: `${current.card.title} • ${tweak}`,
      time: current.card.time ?? "25 minutes"
    };
    return { ...next, id: `v_${Date.now()}_${Math.random().toString(36).slice(2, 8)}` };
  }
  await new Promise((r) => setTimeout(r, 250));
  return {
    ...current,
    id: `v_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    card: { ...current.card, title: `${current.card.title} • ${tweak}` }
  };
}
