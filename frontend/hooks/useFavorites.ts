import { useEffect, useState } from 'react';
import { useUiStore } from '../store/uiStore';

export const useFavorites = () => {
  const store = useUiStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return {
    favorites: mounted ? store.favorites : [],
    toggleFavorite: store.toggleFavorite,
    isFavorite: (productId: string) => mounted ? store.isFavorite(productId) : false,
    favoriteCount: mounted ? store.favorites.length : 0,
    isMounted: mounted,
  };
};
export default useFavorites;
