import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type SubscriptionFrequency = 'daily' | 'weekly' | 'monthly' | null;

export interface CartProduct {
  id: string;
  name: string;
  price: number;
  comparePrice?: number;
  image: string;
  slug: string;
  stock: number;
  isSubscribable: boolean;
  subscriptionDiscount?: number;
}

export interface CartItem {
  product: CartProduct;
  quantity: number;
  isSubscription: boolean;
  subscriptionFrequency: SubscriptionFrequency;
}

interface CartState {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  addItem: (product: CartProduct, quantity?: number, isSubscription?: boolean, frequency?: SubscriptionFrequency) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  toggleSubscription: (productId: string) => void;
  setSubscriptionFrequency: (productId: string, frequency: SubscriptionFrequency) => void;
  clearCart: () => void;
  getItemPrice: (item: CartItem) => number;
}

function computeTotals(items: CartItem[]) {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => {
    const price = item.isSubscription && item.product.subscriptionDiscount
      ? item.product.price * (1 - item.product.subscriptionDiscount / 100)
      : item.product.price;
    return sum + price * item.quantity;
  }, 0);
  return { totalItems, subtotal };
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      totalItems: 0,
      subtotal: 0,

      getItemPrice: (item: CartItem) => {
        if (item.isSubscription && item.product.subscriptionDiscount) {
          return item.product.price * (1 - item.product.subscriptionDiscount / 100);
        }
        return item.product.price;
      },

      addItem: (product, quantity = 1, isSubscription = false, frequency = null) => {
        const items = [...get().items];
        const existingIndex = items.findIndex(
          (i) => i.product.id === product.id && i.isSubscription === isSubscription
        );

        if (existingIndex >= 0) {
          items[existingIndex] = {
            ...items[existingIndex],
            quantity: Math.min(
              items[existingIndex].quantity + quantity,
              product.stock
            ),
            subscriptionFrequency: frequency || items[existingIndex].subscriptionFrequency,
          };
        } else {
          items.push({
            product,
            quantity: Math.min(quantity, product.stock),
            isSubscription,
            subscriptionFrequency: isSubscription ? (frequency || 'monthly') : null,
          });
        }

        set({ items, ...computeTotals(items) });
      },

      removeItem: (productId) => {
        const items = get().items.filter((i) => i.product.id !== productId);
        set({ items, ...computeTotals(items) });
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        const items = get().items.map((i) =>
          i.product.id === productId
            ? { ...i, quantity: Math.min(quantity, i.product.stock) }
            : i
        );
        set({ items, ...computeTotals(items) });
      },

      toggleSubscription: (productId) => {
        const items = get().items.map((i) =>
          i.product.id === productId
            ? {
                ...i,
                isSubscription: !i.isSubscription,
                subscriptionFrequency: !i.isSubscription ? 'monthly' as SubscriptionFrequency : null,
              }
            : i
        );
        set({ items, ...computeTotals(items) });
      },

      setSubscriptionFrequency: (productId, frequency) => {
        const items = get().items.map((i) =>
          i.product.id === productId
            ? { ...i, subscriptionFrequency: frequency }
            : i
        );
        set({ items, ...computeTotals(items) });
      },

      clearCart: () => set({ items: [], totalItems: 0, subtotal: 0 }),
    }),
    {
      name: 'milladhya-cart',
    }
  )
);
