import type { HotkeySpec } from "../hotkeys";
export declare const useHotkeys: <TCommandId extends string, TScope extends string = string>(specs: HotkeySpec<TCommandId, TScope>[], options?: {
    when?: boolean;
}) => void;
