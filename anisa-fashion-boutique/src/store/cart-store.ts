"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { CartItemInput } from "@/types";

export type CartItem = CartItemInput & {
  name: string;
  image?: string;
  price: number;
  sku: string;
};

type CartState = {
  items: CartItem[];
  couponCode?: string;
  addItem: (item: CartItem) => void;
  updateQty: (productId: string, quantity: number, size?: string, color?: string) => void;
  removeItem: (productId: string, size?: string, color?: string) => void;
  clearCart: () => void;
  applyCoupon: (couponCode: string) => void;
  removeCoupon: () => void;
};

function sameVariant(item: CartItem, productId: string, size?: string, color?: string) {
  return item.productId === productId && item.size === size && item.color === color;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      couponCode: undefined,
      addItem: (item) =>
        set((state) => {
          const existing = state.items.find((i) => sameVariant(i, item.productId, item.size, item.color));
          if (existing) {
            return {
              items: state.items.map((i) =>
                sameVariant(i, item.productId, item.size, item.color)
                  ? { ...i, quantity: Math.min(i.quantity + item.quantity, 20) }
                  : i,
              ),
            };
          }
          return { items: [...state.items, item] };
        }),
      updateQty: (productId, quantity, size, color) =>
        set((state) => ({
          items: state.items.map((i) =>
            sameVariant(i, productId, size, color)
              ? { ...i, quantity: Math.max(1, Math.min(20, quantity)) }
              : i,
          ),
        })),
      removeItem: (productId, size, color) =>
        set((state) => ({
          items: state.items.filter((i) => !sameVariant(i, productId, size, color)),
        })),
      clearCart: () => set({ items: [], couponCode: undefined }),
      applyCoupon: (couponCode) => set({ couponCode }),
      removeCoupon: () => set({ couponCode: undefined }),
    }),
    {
      name: "anisa-cart",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
