import { create } from "zustand";
import { RecipeVersion } from "./types";

type AppState = {
  saved: RecipeVersion[];
  addVersion: (v: RecipeVersion) => void;
  clearAll: () => void;
};

export const useApp = create<AppState>((set) => ({
  saved: [],
  addVersion: (v) => set((s) => ({ saved: [v, ...s.saved] })),
  clearAll: () => set({ saved: [] })
}));
