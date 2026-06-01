import { useEffect, useState } from 'react';
import { useCartStore } from '../store/cartStore';

export const useCart = () => {
  const store = useCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return {
    items: mounted ? store.items : [],
    coupon: mounted ? store.coupon : null,
    addItem: store.addItem,
    removeItem: store.removeItem,
    updateQty: store.updateQty,
    clear: store.clear,
    applyCoupon: store.applyCoupon,
    removeCoupon: store.removeCoupon,
    getTotals: store.getTotals,
    itemCount: mounted ? store.items.reduce((sum, item) => sum + item.quantity, 0) : 0,
    isMounted: mounted,
  };
};
export default useCart;
