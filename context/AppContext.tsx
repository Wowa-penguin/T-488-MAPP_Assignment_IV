"use client";

import { createContext, useContext, useState } from "react";

type AppContextType = {
  songPlaying: number;
  setSongPlaying: (value: number) => void;
};

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [songPlaying, setSongPlaying] = useState(-1);

  return (
    <AppContext.Provider value={{ songPlaying, setSongPlaying }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used inside AppProvider");
  }
  return context;
}
