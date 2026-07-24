import { useEffect, useLayoutEffect, useRef } from "react";

import type { HotkeySpec, KeyBinding } from "../hotkeys";
import { useHotkeyContext } from "./HotkeyContext";

export const useHotkeys = <
  TCommandId extends string,
  TScope extends string = string,
>(
  specs: HotkeySpec<TCommandId, TScope>[],
  options: { when?: boolean } = {},
): void => {
  const { globalScope, register } = useHotkeyContext();
  const { when = true } = options;
  const specsRef = useRef(specs);

  useLayoutEffect(() => {
    specsRef.current = specs;
  });

  const key = JSON.stringify(
    specs.map((spec) => [
      spec.binding,
      spec.scope,
      spec.priority,
      spec.allowInInput,
    ]),
  );

  useEffect(() => {
    if (!when) return;

    const unregister = specs.map((spec, index) => {
      const binding = spec.binding;
      const isCommand = typeof binding === "string";
      return register({
        command: isCommand ? binding : undefined,
        hotkey: isCommand ? undefined : (binding as KeyBinding),
        scope: spec.scope ?? globalScope,
        priority: spec.priority ?? 0,
        allowInInput: spec.allowInInput ?? false,
        handler: (event) => specsRef.current[index]?.handler(event),
      });
    });

    return () => unregister.forEach((dispose) => dispose());
  }, [globalScope, key, register, when]);
};
