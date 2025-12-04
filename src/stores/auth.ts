import { create } from "zustand";
import { IJwtPayload } from "@/app/types/jwt.type";

interface IUserStore {
  user: IJwtPayload | null;
  setUser: (user: IJwtPayload | null) => void;
  clearUser: () => void;
}

export const useUserStore = create<IUserStore>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  clearUser: () => set({ user: null }),
}));

