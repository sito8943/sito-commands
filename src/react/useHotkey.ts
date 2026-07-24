import { useEffect, useLayoutEffect, useRef } from "react";

import type {
  HotkeyHandler,
  HotkeyOptions,
  KeyBinding,
} from "../hotkeys";
import { useHotkeyContext } from "./HotkeyContext";

export const useHotkey = <
  TCommandId extends string,
  TScope extends string = string,
>(
  binding: TCommandId | KeyBinding,
  handler: HotkeyHandler,
  options: HotkeyOptions<TScope> = {},
): void => {
  const { globalScope, register } = useHotkeyContext();
  const handlerRef = useRef(handler);

  useLayoutEffect(() => {
    handlerRef.current = handler;
  });

  const {
    scope = globalScope as TScope,
    priority = 0,
    allowInInput = false,
    when = true,
  } = options;
  const isCommand = typeof binding === "string";
  const command = isCommand ? binding : undefined;
  const hotkey = isCommand ? undefined : binding;
  const hotkeyKey = isCommand ? "" : JSON.stringify(hotkey);

  useEffect(() => {
    if (!when) return;
    return register({
      command,
      hotkey,
      scope,
      priority,
      allowInInput,
      handler: (event) => handlerRef.current(event),
    });
  }, [
    allowInInput,
    command,
    hotkeyKey,
    priority,
    register,
    scope,
    when,
  ]);
};
