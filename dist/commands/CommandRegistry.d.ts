import type { CommandDefinition, CommandId, CommandRegistryListener, CommandState } from "./types";
export declare class CommandRegistry<TContext> {
    private readonly commands;
    private readonly listeners;
    private readonly running;
    private revision;
    register(definition: CommandDefinition<TContext>): () => void;
    get(id: CommandId): CommandDefinition<TContext> | undefined;
    list(): readonly CommandDefinition<TContext>[];
    getState(id: CommandId, context: TContext): CommandState;
    execute(id: CommandId, context: TContext): Promise<boolean>;
    subscribe(listener: CommandRegistryListener): () => void;
    getRevision(): number;
    private notify;
}
