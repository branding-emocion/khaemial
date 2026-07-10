import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      userData: null,
      loading: true,
      error: null,

      setUser: (user) => set({ user, loading: false, error: null }),
      setUserData: (userData) => set({ userData }),
      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error, loading: false }),

      clearAuth: () =>
        set({
          user: null,
          userData: null,
          loading: false,
          error: null,
        }),
    }),
    {
      name: "khemia-admin-auth",
      partialize: (state) => ({ userData: state.userData }),
    }
  )
);
