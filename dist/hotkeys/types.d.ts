export type KeyBinding = {
    keys: string[];
    mod?: boolean;
    ctrl?: boolean;
    shift?: boolean;
    alt?: boolean;
};
export type BindingOrList = KeyBinding | KeyBinding[];
export type Keymap<TCommandId extends string = string> = Partial<Record<TCommandId, BindingOrList>>;
export type HotkeyHandler = (event: KeyboardEvent) => void | boolean;
export type HotkeyEntry<TCommandId extends string = string, TScope extends string = string> = {
    id: number;
    command?: TCommandId;
    hotkey?: KeyBinding;
    scope: TScope;
    priority: number;
    allowInInput: boolean;
    handler: HotkeyHandler;
};
export type HotkeyOptions<TScope extends string = string> = {
    scope?: TScope;
    priority?: number;
    allowInInput?: boolean;
    when?: boolean;
};
export type HotkeyConfig<TScope extends string = string> = {
    globalScope: TScope;
    precedence: Readonly<Record<TScope, number>>;
    exclusiveScopes?: ReadonlySet<TScope>;
};
export type HotkeySpec<TCommandId extends string = string, TScope extends string = string> = {
    binding: TCommandId | KeyBinding;
    handler: HotkeyHandler;
    scope?: TScope;
    priority?: number;
    allowInInput?: boolean;
};
