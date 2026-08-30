import type { HotkeyEntry } from "../hotkeys";
export type HotkeyContextValue = {
    globalScope: string;
    register: (entry: Omit<HotkeyEntry, "id">) => () => void;
    pushScope: (scope: string) => () => void;
};
export declare const HotkeyContextProvider: import("react").Provider<HotkeyContextValue | null>;
export declare const useHotkeyContext: () => HotkeyContextValue;
