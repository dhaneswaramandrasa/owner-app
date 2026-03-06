import { create } from 'zustand';
import { storage } from '@/utils/storage';

interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
  isLoading: boolean;
  login: (token: string) => Promise<void>;
  logout: () => Promise<void>;
  initialize: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  token: null,
  isLoading: true,

  initialize: async () => {
    const token = await storage.getToken();
    set({ isAuthenticated: !!token, token, isLoading: false });
  },

  login: async (token: string) => {
    await storage.setToken(token);
    set({ isAuthenticated: true, token });
  },

  logout: async () => {
    await storage.clearAll();
    set({ isAuthenticated: false, token: null });
  },
}));
