import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      
      // Total items logic
      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      // Subtotal logic
      getSubtotal: () => {
        return get().items.reduce((total, item) => {
          const price = parseFloat(item.price.replace(/[^0-9.-]+/g,"")); // Handle price string like "$450"
          return total + (price * item.quantity);
        }, 0);
      },

      addToCart: (product, size) => set((state) => {
        const existingItem = state.items.find(
          (item) => item.id === product.id && item.size === size
        );

        if (existingItem) {
          // If product with same size exists, increment quantitiy
          return {
            items: state.items.map((item) => 
              item.id === product.id && item.size === size
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
          };
        }

        // Add new item
        return {
          items: [...state.items, { ...product, size, quantity: 1 }]
        };
      }),

      removeFromCart: (productId, size) => set((state) => ({
        items: state.items.filter((item) => !(item.id === productId && item.size === size))
      })),

      updateQuantity: (productId, size, quantity) => set((state) => ({
        items: state.items.map((item) => {
          if (item.id === productId && item.size === size) {
            return { ...item, quantity: Math.max(1, quantity) };
          }
          return item;
        })
      })),

      clearCart: () => set({ items: [] })
    }),
    {
      name: 'aurum-cart-storage', // name of the item in the storage (must be unique)
    }
  )
);
