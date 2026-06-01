import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '../types';

interface AuthState {
  user: User | null;
  token: string | null;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  logout: () => void;
  isAuthenticated: () => boolean;
}

const mockUser: User = {
  id: 'user-1',
  firstName: 'Исо',
  lastName: 'Деваев',
  phone: '+992 20 568 68 84',
  email: 'iso.dev09@gmail.com',
  birthDate: '1998-05-15',
  city: 'Душанбе',
  address: 'кӯчаи Бухоро 22, ноҳияи Сино',
  gender: 'Мард',
  bonuses: 250,
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      setUser: (user) => set({ user }),
      setToken: (token) => set({ token }),
      logout: () => set({ user: null, token: null }),
      isAuthenticated: () => !!get().token && !!get().user,
    }),
    {
      name: 'ecomarket-auth',
    }
  )
);
