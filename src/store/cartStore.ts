"use client";

import { create } from "zustand";
import { CartLine } from "@/types";

interface CartState {
  lines: CartLine[];
  addLine: (line: CartLine) => void;
  removeLine: (variantId: string) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  clear: () => void;
  total: () => number;
}

// เก็บ state ตะกร้าในหน่วยความจำฝั่ง client
// สำหรับ production ควร sync กับ backend/localStorage หรือ cookie session ด้วย
export const useCartStore = create<CartState>((set, get) => ({
  lines: [],
  addLine: (line) =>
    set((state) => {
      const existing = state.lines.find((l) => l.variantId === line.variantId);
      if (existing) {
        return {
          lines: state.lines.map((l) =>
            l.variantId === line.variantId
              ? { ...l, quantity: l.quantity + line.quantity }
              : l
          ),
        };
      }
      return { lines: [...state.lines, line] };
    }),
  removeLine: (variantId) =>
    set((state) => ({ lines: state.lines.filter((l) => l.variantId !== variantId) })),
  updateQuantity: (variantId, quantity) =>
    set((state) => ({
      lines: state.lines.map((l) => (l.variantId === variantId ? { ...l, quantity } : l)),
    })),
  clear: () => set({ lines: [] }),
  total: () => get().lines.reduce((sum, l) => sum + l.price * l.quantity, 0),
}));
