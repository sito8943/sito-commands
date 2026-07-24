import { createContext, useContext } from "react";

import type { HotkeyEntry } from "../hotkeys";

export type HotkeyContextValue = {
  globalScope: string;
  register: (entry: Omit<HotkeyEntry, "id">) => () => void;
  pushScope: (scope: string) => () => void;
};

const HotkeyContext = createContext<HotkeyContextValue | null>(null);

export const HotkeyContextProvider = HotkeyContext.Provider;

export const useHotkeyContext = (): HotkeyContextValue => {
  const context = useContext(HotkeyContext);
  if (!context) {
    throw new Error("Hotkey hooks must be used inside HotkeyProvider");
  }
  return context;
};
