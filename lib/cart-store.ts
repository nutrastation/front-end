import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { calculateCartTotals, PricingResult } from './pricing';
import { trackAddToCart } from './meta-pixel';

export interface CartItem {
  id: string; // Product id
  slug: string;
  name: string;
  subtitle?: string;
  variantId: string;
  variantLabel: string;
  unitPrice: number;
  qty: number;
  imageUrl: string;
  isCombo: boolean;
}

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  discountCode: string;
  discountValue: number;
  discountType: 'fixed' | 'percent';

  // Drawer controls
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;

  // Cart operations
  addItem: (item: Omit<CartItem, 'qty'>, qty?: number) => void;
  removeItem: (variantId: string) => void;
  updateQty: (variantId: string, qty: number) => void;
  clearCart: () => void;

  // Discounts
  applyDiscountCode: (code: string, value: number, type?: 'fixed' | 'percent') => void;
  removeDiscountCode: () => void;

  // Computed totals helper
  getTotals: () => PricingResult;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      discountCode: '',
      discountValue: 0,
      discountType: 'fixed',

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

      addItem: (item, qty = 1) => {
        set((state) => {
          const existingIndex = state.items.findIndex(
            (i) => i.variantId === item.variantId
          );

          let newItems: CartItem[];
          if (existingIndex > -1) {
            newItems = [...state.items];
            newItems[existingIndex] = {
              ...newItems[existingIndex],
              qty: newItems[existingIndex].qty + qty,
            };
          } else {
            newItems = [...state.items, { ...item, qty }];
          }

          return { items: newItems, isOpen: true };
        });

        trackAddToCart({
          id: item.id,
          name: item.name,
          variantLabel: item.variantLabel,
          price: item.unitPrice,
          qty,
        });
      },

      removeItem: (variantId) => {
        set((state) => ({
          items: state.items.filter((i) => i.variantId !== variantId),
        }));
      },

      updateQty: (variantId, qty) => {
        if (qty <= 0) {
          get().removeItem(variantId);
          return;
        }

        set((state) => ({
          items: state.items.map((i) =>
            i.variantId === variantId ? { ...i, qty } : i
          ),
        }));
      },

      clearCart: () => {
        set({ items: [], discountCode: '', discountValue: 0 });
      },

      applyDiscountCode: (code, value, type = 'fixed') => {
        set({ discountCode: code, discountValue: value, discountType: type });
      },

      removeDiscountCode: () => {
        set({ discountCode: '', discountValue: 0 });
      },

      getTotals: () => {
        const state = get();
        const pricingInputs = state.items.map((item) => ({
          unitPrice: item.unitPrice,
          qty: item.qty,
          isCombo: item.isCombo,
        }));

        return calculateCartTotals(
          pricingInputs,
          state.discountValue,
          state.discountType
        );
      },
    }),
    {
      name: 'ns-cart',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        items: state.items,
        discountCode: state.discountCode,
        discountValue: state.discountValue,
        discountType: state.discountType,
      }),
    }
  )
);
