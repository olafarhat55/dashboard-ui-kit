"use client";

import { createContext, useContext, useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface UserState {
  name: string;
  avatar: string | null;
}

interface UserContextValue extends UserState {
  setAvatar: (url: string | null) => void;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const UserContext = createContext<UserContextValue>({
  name: "Ola",
  avatar: null,
  setAvatar: () => {},
});

// ─── Provider ─────────────────────────────────────────────────────────────────

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserState>({ name: "Ola", avatar: null });

  const setAvatar = (url: string | null) =>
    setUser((prev) => ({ ...prev, avatar: url }));

  return (
    <UserContext.Provider value={{ ...user, setAvatar }}>
      {children}
    </UserContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useUser() {
  return useContext(UserContext);
}
