import { KEY_GLYPH } from "./constants";
import type { BindingOrList, KeyBinding } from "./types";

export const isMacPlatform = (): boolean =>
  typeof navigator !== "undefined" &&
  navigator.platform.toUpperCase().includes("MAC");

const matchesOne = (event: KeyboardEvent, binding: KeyBinding): boolean => {
  if (binding.ctrl) {
    if (!event.ctrlKey || event.metaKey) return false;
  } else if (!!binding.mod !== (event.metaKey || event.ctrlKey)) {
    return false;
  }
  if (!!binding.shift !== event.shiftKey) return false;
  if (!!binding.alt !== event.altKey) return false;

  return binding.keys.some((key) => {
    if (key.toLowerCase() === event.key.toLowerCase()) return true;
    return (
      /^[0-9]$/.test(key) &&
      (event.code === `Digit${key}` || event.code === `Numpad${key}`)
    );
  });
};

export const matchesBinding = (
  event: KeyboardEvent,
  binding?: BindingOrList,
): boolean => {
  if (!binding) return false;
  if (Array.isArray(binding)) {
    return binding.some((candidate) => matchesOne(event, candidate));
  }
  return matchesOne(event, binding);
};

export const formatBinding = (
  bindingOrList?: BindingOrList,
  isMac = isMacPlatform(),
): string => {
  const binding = Array.isArray(bindingOrList)
    ? bindingOrList[0]
    : bindingOrList;
  if (!binding || binding.keys.length === 0) return "";

  const parts: string[] = [];
  if (binding.ctrl) parts.push(isMac ? "⌃" : "Ctrl");
  if (binding.mod) parts.push(isMac ? "⌘" : "Ctrl");
  if (binding.shift) parts.push(isMac ? "⇧" : "Shift");
  if (binding.alt) parts.push(isMac ? "⌥" : "Alt");

  const key = binding.keys[0];
  parts.push(KEY_GLYPH[key.toLowerCase()] ?? key.toUpperCase());
  return parts.join(isMac ? "" : "+");
};
