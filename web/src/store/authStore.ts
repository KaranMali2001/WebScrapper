import type { User } from "@/types/auth";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface AuthState {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  isHydrated: boolean;
  setAuth: (token: string, user: User) => void;
  logout: () => void;
  setHydrated: () => void;
}

// Simplified storage implementation
const storage = {
  getItem: (name: string): string | null => {
    if (typeof window === "undefined") return null;
    try {
      return localStorage.getItem(name);
    } catch (e) {
      console.error("Failed to get from localStorage:", e);
      return null;
    }
  },
  setItem: (name: string, value: string): void => {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(name, value);

      // Also set as cookie for server-side access
      const data = JSON.parse(value);
      if (data.state?.token) {
        const isSecure = location.protocol === "https:";
        document.cookie = `auth-token=${data.state.token}; path=/; max-age=2592000; SameSite=Lax${isSecure ? "; Secure" : ""}`;
      }
    } catch (e) {
      console.error("Failed to save to localStorage:", e);
    }
  },
  removeItem: (name: string): void => {
    if (typeof window === "undefined") return;
    try {
      localStorage.removeItem(name);
      document.cookie = "auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT";
    } catch (e) {
      console.error("Failed to remove from localStorage:", e);
    }
  },
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      isAuthenticated: false,
      isHydrated: false,
      setAuth: (token, user) => {
        set({
          token,
          user,
          isAuthenticated: true,
        });
      },
      logout: () => {
        set({
          token: null,
          user: null,
          isAuthenticated: false,
        });
      },
      setHydrated: () => {
        set({ isHydrated: true });
      },
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => storage),
      onRehydrateStorage: () => (state) => {
        if (state) {
          // After rehydration, check if we have a token and set authentication status
          if (state.token && state.user) {
            state.isAuthenticated = true;
          }
          state.setHydrated();
        }
      },
    }
  )
);
