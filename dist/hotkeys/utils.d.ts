import type { BindingOrList } from "./types";
export declare const isMacPlatform: () => boolean;
export declare const matchesBinding: (event: KeyboardEvent, binding?: BindingOrList) => boolean;
export declare const formatBinding: (bindingOrList?: BindingOrList, isMac?: boolean) => string;
