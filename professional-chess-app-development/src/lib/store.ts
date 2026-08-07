"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UserData {
  id: string;
  username: string;
  email: string;
  displayName?: string | null;
  rating: number;
  bulletRating?: number;
  blitzRating?: number;
  rapidRating?: number;
  classicalRating?: number;
  puzzleRating?: number;
  gamesPlayed?: number;
  gamesWon?: number;
  gamesLost?: number;
  gamesDraw?: number;
  puzzlesSolved?: number;
  avatar?: string | null;
  country?: string | null;
  googleId?: string | null;
  facebookId?: string | null;
}

interface AppState {
  token: string | null;
  user: UserData | null;
  theme: "dark" | "light";
  boardTheme: string;
  pieceSet: string;
  soundEnabled: boolean;
  autoQueen: boolean;
  showCoordinates: boolean;
  showLegalMoves: boolean;
  premoveEnabled: boolean;

  setAuth: (token: string, user: UserData) => void;
  logout: () => void;
  setTheme: (t: "dark" | "light") => void;
  setBoardTheme: (t: string) => void;
  setPieceSet: (p: string) => void;
  toggleSound: () => void;
  toggleAutoQueen: () => void;
  toggleCoordinates: () => void;
  toggleLegalMoves: () => void;
  togglePremove: () => void;
  updateUser: (u: Partial<UserData>) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      theme: "dark",
      boardTheme: "green",
      pieceSet: "classic",
      soundEnabled: true,
      autoQueen: true,
      showCoordinates: true,
      showLegalMoves: true,
      premoveEnabled: true,

      setAuth: (token, user) => set({ token, user }),
      logout: () => set({ token: null, user: null }),
      setTheme: (theme) => set({ theme }),
      setBoardTheme: (boardTheme) => set({ boardTheme }),
      setPieceSet: (pieceSet) => set({ pieceSet }),
      toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),
      toggleAutoQueen: () => set((s) => ({ autoQueen: !s.autoQueen })),
      toggleCoordinates: () => set((s) => ({ showCoordinates: !s.showCoordinates })),
      toggleLegalMoves: () => set((s) => ({ showLegalMoves: !s.showLegalMoves })),
      togglePremove: () => set((s) => ({ premoveEnabled: !s.premoveEnabled })),
      updateUser: (u) => set((s) => ({ user: s.user ? { ...s.user, ...u } : null })),
    }),
    { name: "chess-app-store" }
  )
);
