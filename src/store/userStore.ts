import { create } from 'zustand';

interface UserState {
  user: {
    firstName: string;
    lastName: string;
    email: string;
  } | null;
  login: (firstName: string, lastName: string, email: string) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: null,
  login: (firstName, lastName, email) => set({ user: { firstName, lastName, email } }),
  logout: () => set({ user: null }),
}));
