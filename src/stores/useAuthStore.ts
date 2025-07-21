import type { AuthState } from "@/lib/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      access_token: null,
      user_email: null,
      expires_at: null,
      login_msg: null,
      setAuth: (access_token, user_email, expires_at, login_msg) =>
        set({ access_token, user_email, expires_at, login_msg }),
      logout: () =>
        set({
          access_token: null,
          user_email: null,
          expires_at: null,
          login_msg: null,
        }),
    }),
    {
      name: "auth-storage", // localStorage key
    }
  )
);

export default useAuthStore;
