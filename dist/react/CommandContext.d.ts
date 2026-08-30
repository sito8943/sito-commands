import type { ReactNode } from "react";
import type { CommandRegistry } from "../commands";
export type CommandProviderProps<TContext> = {
    children: ReactNode;
    registry: CommandRegistry<TContext>;
};
export declare const CommandProvider: <TContext>({ children, registry, }: CommandProviderProps<TContext>) => import("react").JSX.Element;
export declare const useCommandRegistry: <TContext>() => CommandRegistry<TContext>;
