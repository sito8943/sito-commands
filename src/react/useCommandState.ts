import { useSyncExternalStore } from "react";

import type { CommandId, CommandState } from "../commands";
import { useCommandRegistry } from "./CommandContext";

export const useCommandState = <TContext,>(
  id: CommandId,
  context: TContext,
): CommandState => {
  const registry = useCommandRegistry<TContext>();
  useSyncExternalStore(
    (listener) => registry.subscribe(listener),
    () => registry.getRevision(),
    () => registry.getRevision(),
  );
  return registry.getState(id, context);
};
