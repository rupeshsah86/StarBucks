// src/store/cartStore.ts
import { create } from 'zustand';
import { Product } from '@/lib/data';

export type CartItem = {
  id: string; // unique cart item id
  product: Product;
  size: string;
  quantity: number;
  customizations: {
    milk?: string;
    syrup?: string;
  };
  itemTotal: number;
};

interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'id'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getSubtotal: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  
  addItem: (item) => {
    set((state) => {
      // Check if exact same item exists to bump quantity instead of new row
      const existingIdx = state.items.findIndex(
        i => i.product.id === item.product.id && 
             i.size === item.size &&
             i.customizations.milk === item.customizations.milk &&
             i.customizations.syrup === item.customizations.syrup
      );

      if (existingIdx >= 0) {
        const newItems = [...state.items];
        newItems[existingIdx].quantity += item.quantity;
        newItems[existingIdx].itemTotal = newItems[existingIdx].quantity * item.itemTotal;
        return { items: newItems };
      }

      return {
        items: [...state.items, { ...item, id: crypto.randomUUID() }]
      };
    });
  },

  removeItem: (id) => {
    set((state) => ({
      items: state.items.filter((item) => item.id !== id)
    }));
  },

  updateQuantity: (id, quantity) => {
    if (quantity <= 0) {
      get().removeItem(id);
      return;
    }
    
    set((state) => ({
      items: state.items.map((item) => 
        item.id === id 
          ? { ...item, quantity, itemTotal: (item.itemTotal / item.quantity) * quantity } 
          : item
      )
    }));
  },

  clearCart: () => set({ items: [] }),

  getSubtotal: () => {
    return get().items.reduce((total, item) => total + item.itemTotal, 0);
  }
}));
