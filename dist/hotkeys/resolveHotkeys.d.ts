import type { HotkeyConfig, HotkeyEntry, Keymap } from "./types";
export declare const resolveHotkeys: <TCommandId extends string, TScope extends string>(event: KeyboardEvent, registry: readonly HotkeyEntry<TCommandId, TScope>[], activeScopes: ReadonlySet<TScope>, keymap: Keymap<TCommandId>, config: HotkeyConfig<TScope>) => HotkeyEntry<TCommandId, TScope>[];
