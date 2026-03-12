"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type UIState = {
  currency: string;
  language: string;
  wishlist: string[];
  setCurrency: (currency: string) => void;
  setLanguage: (language: string) => void;
  toggleWishlist: (productId: string) => void;
};

export const useUIStore = create<UIState>()(
  persist(
    (set, get) => ({
      currency: "USD",
      language: "EN",
      wishlist: [],
      setCurrency: (currency) => set({ currency }),
      setLanguage: (language) => set({ language }),
      toggleWishlist: (productId) => {
        const exists = get().wishlist.includes(productId);
        set({
          wishlist: exists
            ? get().wishlist.filter((id) => id !== productId)
            : [...get().wishlist, productId],
        });
      },
    }),
    {
      name: "anisa-ui",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
