import type { HotkeyHandler, HotkeyOptions, KeyBinding } from "../hotkeys";
export declare const useHotkey: <TCommandId extends string, TScope extends string = string>(binding: TCommandId | KeyBinding, handler: HotkeyHandler, options?: HotkeyOptions<TScope>) => void;
