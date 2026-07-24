import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
} from "react";
import type { ReactNode } from "react";

import { resolveHotkeys } from "../hotkeys";
import type {
  HotkeyConfig,
  HotkeyEntry,
  Keymap,
} from "../hotkeys";
import { HotkeyContextProvider } from "./HotkeyContext";

export type HotkeyProviderProps<
  TCommandId extends string,
  TScope extends string,
> = {
  children: ReactNode;
  keymap: Keymap<TCommandId>;
  config: HotkeyConfig<TScope>;
};

export const HotkeyProvider = <
  TCommandId extends string,
  TScope extends string,
>({
  children,
  keymap,
  config,
}: HotkeyProviderProps<TCommandId, TScope>) => {
  const keymapRef = useRef(keymap);
  const configRef = useRef(config);
  const registryRef = useRef<HotkeyEntry<TCommandId, TScope>[]>([]);
  const scopeStackRef = useRef<Array<{ scope: TScope; token: number }>>([]);
  const nextId = useRef(0);
  const nextToken = useRef(0);

  useEffect(() => {
    keymapRef.current = keymap;
    configRef.current = config;
  }, [config, keymap]);

  const register = useCallback(
    (entry: Omit<HotkeyEntry<TCommandId, TScope>, "id">) => {
      const id = nextId.current++;
      registryRef.current.push({ ...entry, id });
      return () => {
        const index = registryRef.current.findIndex(
          (candidate) => candidate.id === id,
        );
        if (index !== -1) registryRef.current.splice(index, 1);
      };
    },
    [],
  );

  const pushScope = useCallback((scope: TScope) => {
    const token = nextToken.current++;
    scopeStackRef.current.push({ scope, token });
    return () => {
      const index = scopeStackRef.current.findIndex(
        (candidate) => candidate.token === token,
      );
      if (index !== -1) scopeStackRef.current.splice(index, 1);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const activeScopes = new Set(
        scopeStackRef.current.map(({ scope }) => scope),
      );
      const ordered = resolveHotkeys(
        event,
        registryRef.current,
        activeScopes,
        keymapRef.current,
        configRef.current,
      );

      for (const entry of ordered) {
        if (entry.handler(event) === false) continue;
        event.preventDefault();
        event.stopPropagation();
        return;
      }
    };

    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, []);

  const value = useMemo(
    () => ({
      globalScope: config.globalScope,
      register: register as (
        entry: Omit<HotkeyEntry, "id">,
      ) => () => void,
      pushScope: pushScope as (scope: string) => () => void,
    }),
    [config.globalScope, pushScope, register],
  );

  return (
    <HotkeyContextProvider value={value}>
      {children}
    </HotkeyContextProvider>
  );
};
