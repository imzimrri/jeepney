import { create } from 'zustand';

interface State {
  selectedPart: string | null;
  colors: Record<string, string>;
  setSelectedPart: (part: string | null) => void;
  setPartColor: (part: string, color: string) => void;
}

export const useStore = create<State>((set) => ({
  selectedPart: null,
  colors: {},
  setSelectedPart: (part) => set({ selectedPart: part }),
  setPartColor: (part, color) =>
    set((state) => ({
      colors: { ...state.colors, [part]: color },
    })),
}));
