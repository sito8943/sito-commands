import { createContext, useContext } from "react";
import type { ReactNode } from "react";

import type { CommandRegistry } from "../commands";

const CommandContext = createContext<CommandRegistry<unknown> | null>(null);

export type CommandProviderProps<TContext> = {
  children: ReactNode;
  registry: CommandRegistry<TContext>;
};

export const CommandProvider = <TContext,>({
  children,
  registry,
}: CommandProviderProps<TContext>) => (
  <CommandContext.Provider
    value={registry as unknown as CommandRegistry<unknown>}
  >
    {children}
  </CommandContext.Provider>
);

export const useCommandRegistry = <TContext,>(): CommandRegistry<TContext> => {
  const registry = useContext(CommandContext);
  if (!registry) {
    throw new Error("useCommandRegistry must be used inside CommandProvider");
  }
  return registry as unknown as CommandRegistry<TContext>;
};
