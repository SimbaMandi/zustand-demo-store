import { create } from "zustand";

type User = { name: string; email: string };

type UserState = {
  user: User | null;
  login: () => void;
  logout: () => void;
};

export const useUserStore = create<UserState>()((set) => ({
  user: { name: "Simba", email: "simba@example.com" },
  login: () => set({ user: { name: "Helen", email: "helen@gmail.com" } }),
  logout: () => set({ user: null }),
}));