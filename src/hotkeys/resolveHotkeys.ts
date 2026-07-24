import type {
  HotkeyConfig,
  HotkeyEntry,
  Keymap,
} from "./types";
import { matchesBinding } from "./utils";

const isEditableTarget = (target: EventTarget | null): boolean => {
  if (
    typeof HTMLElement === "undefined" ||
    !(target instanceof HTMLElement)
  ) {
    return false;
  }
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || target.isContentEditable;
};

export const resolveHotkeys = <
  TCommandId extends string,
  TScope extends string,
>(
  event: KeyboardEvent,
  registry: readonly HotkeyEntry<TCommandId, TScope>[],
  activeScopes: ReadonlySet<TScope>,
  keymap: Keymap<TCommandId>,
  config: HotkeyConfig<TScope>,
): HotkeyEntry<TCommandId, TScope>[] => {
  const editable = isEditableTarget(event.target);
  const exclusiveScopes = config.exclusiveScopes ?? new Set<TScope>();
  const blockingFloor = Math.max(
    0,
    ...[...activeScopes]
      .filter((scope) => exclusiveScopes.has(scope))
      .map((scope) => config.precedence[scope] ?? 0),
  );

  return registry
    .filter(
      (entry) =>
        entry.scope === config.globalScope || activeScopes.has(entry.scope),
    )
    .filter(
      (entry) =>
        (config.precedence[entry.scope] ?? Number.NEGATIVE_INFINITY) >=
        blockingFloor,
    )
    .filter((entry) => !editable || entry.allowInInput)
    .filter((entry) =>
      entry.command
        ? matchesBinding(event, keymap[entry.command])
        : matchesBinding(event, entry.hotkey),
    )
    .sort(
      (left, right) =>
        (config.precedence[right.scope] ?? 0) -
          (config.precedence[left.scope] ?? 0) ||
        right.priority - left.priority ||
        right.id - left.id,
    );
};
