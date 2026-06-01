import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product, Coupon } from '../types';

interface CartState {
  items: CartItem[];
  coupon: Coupon | null;
  addItem: (product: Product, qty: number) => void;
  removeItem: (productId: string) => void;
  updateQty: (productId: string, qty: number) => void;
  clear: () => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  getTotals: () => {
    subtotal: number;
    discount: number;
    delivery: number;
    total: number;
  };
}

const AVAILABLE_COUPONS: Coupon[] = [
  {
    code: 'ECOM10',
    discountPercent: 10,
    description: 'Тахфифи 10% барои ҳама маҳсулот',
    expiryDate: '2026-06-30',
  },
  {
    code: 'TOZA',
    discountPercent: 15,
    description: 'Тахфифи 15% барои маҳсулоти тоза',
    expiryDate: '2026-06-30',
  }
];

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      coupon: null,

      addItem: (product, qty) => {
        const { items } = get();
        const existing = items.find((item) => item.product.id === product.id);

        if (existing) {
          const newQty = existing.quantity + qty;
          if (newQty <= 0) {
            set({ items: items.filter((item) => item.product.id !== product.id) });
          } else {
            set({
              items: items.map((item) =>
                item.product.id === product.id ? { ...item, quantity: newQty } : item
              ),
            });
          }
        } else if (qty > 0) {
          set({ items: [...items, { product, quantity: qty }] });
        }
      },

      removeItem: (productId) => {
        set({ items: get().items.filter((item) => item.product.id !== productId) });
      },

      updateQty: (productId, qty) => {
        const { items } = get();
        if (qty <= 0) {
          set({ items: items.filter((item) => item.product.id !== productId) });
        } else {
          set({
            items: items.map((item) =>
              item.product.id === productId ? { ...item, quantity: qty } : item
            ),
          });
        }
      },

      clear: () => set({ items: [], coupon: null }),

      applyCoupon: (code) => {
        const found = AVAILABLE_COUPONS.find(
          (c) => c.code.toUpperCase() === code.toUpperCase()
        );
        if (found) {
          set({ coupon: found });
          return true;
        }
        return false;
      },

      removeCoupon: () => set({ coupon: null }),

      getTotals: () => {
        const { items, coupon } = get();
        const subtotal = items.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0
        );

        const discount = coupon ? subtotal * (coupon.discountPercent / 100) : 0;
        // Free delivery above 300 Somoni, otherwise 15 Somoni. If cart is empty, delivery is 0.
        const delivery = subtotal === 0 ? 0 : (subtotal - discount >= 300 ? 0 : 15);
        const total = subtotal - discount + delivery;

        return {
          subtotal,
          discount,
          delivery,
          total,
        };
      },
    }),
    {
      name: 'ecomarket-cart',
    }
  )
);
