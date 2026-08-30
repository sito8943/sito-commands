import type { ReactNode } from "react";
import type { HotkeyConfig, Keymap } from "../hotkeys";
export type HotkeyProviderProps<TCommandId extends string, TScope extends string> = {
    children: ReactNode;
    keymap: Keymap<TCommandId>;
    config: HotkeyConfig<TScope>;
};
export declare const HotkeyProvider: <TCommandId extends string, TScope extends string>({ children, keymap, config, }: HotkeyProviderProps<TCommandId, TScope>) => import("react").JSX.Element;
