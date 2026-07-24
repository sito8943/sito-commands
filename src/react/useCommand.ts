import { useEffect, useLayoutEffect, useRef } from "react";

import type { CommandDefinition } from "../commands";
import { useCommandRegistry } from "./CommandContext";

export const useCommand = <TContext,>(
  definition: CommandDefinition<TContext>,
  when = true,
): void => {
  const registry = useCommandRegistry<TContext>();
  const definitionRef = useRef(definition);

  useLayoutEffect(() => {
    definitionRef.current = definition;
  });

  useEffect(() => {
    if (!when) return;

    return registry.register({
      id: definition.id,
      title: () => definitionRef.current.title(),
      category: definition.category
        ? () => definitionRef.current.category?.() ?? ""
        : undefined,
      keywords: definition.keywords
        ? () => definitionRef.current.keywords?.() ?? []
        : undefined,
      isVisible: definition.isVisible
        ? (context) =>
            definitionRef.current.isVisible?.(context) ?? true
        : undefined,
      isEnabled: definition.isEnabled
        ? (context) =>
            definitionRef.current.isEnabled?.(context) ?? true
        : undefined,
      execute: (context) => definitionRef.current.execute(context),
    });
  }, [definition.id, registry, when]);
};
