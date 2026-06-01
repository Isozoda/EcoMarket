import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UiState {
  favorites: string[];
  sidebarOpen: boolean;
  cartDrawerOpen: boolean;
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  setSidebarOpen: (open: boolean) => void;
  setCartDrawerOpen: (open: boolean) => void;
}

export const useUiStore = create<UiState>()(
  persist(
    (set, get) => ({
      favorites: [],
      sidebarOpen: false,
      cartDrawerOpen: false,

      toggleFavorite: (productId) => {
        const { favorites } = get();
        const exists = favorites.includes(productId);
        if (exists) {
          set({ favorites: favorites.filter((id) => id !== productId) });
        } else {
          set({ favorites: [...favorites, productId] });
        }
      },

      isFavorite: (productId) => {
        return get().favorites.includes(productId);
      },

      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      setCartDrawerOpen: (open) => set({ cartDrawerOpen: open }),
    }),
    {
      name: 'ecomarket-ui',
    }
  )
);
