import { create } from 'zustand';
import { User } from '../types';
import { apiService } from '../services/api';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (data: { username: string; password: string }) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
  fetchUser: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  loading: false,

  login: async (data) => {
    try {
      await apiService.login(data);
      const user = await apiService.getCurrentUser();
      set({ user, isAuthenticated: true, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  register: async (data) => {
    try {
      await apiService.register(data);
      // 注册后自动登录
      await get().login({ username: data.username, password: data.password });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  logout: () => {
    apiService.logout();
    set({ user: null, isAuthenticated: false, loading: false });
  },

  fetchUser: async () => {
    set({ loading: true });
    try {
      if (apiService.isAuthenticated()) {
        const user = await apiService.getCurrentUser();
        set({ user, isAuthenticated: true });
      }
    } catch (error) {
      set({ user: null, isAuthenticated: false });
    } finally {
      set({ loading: false });
    }
  },
}));