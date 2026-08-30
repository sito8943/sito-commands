export type CommandId = string;
export type CommandDefinition<TContext> = {
    id: CommandId;
    title: () => string;
    category?: () => string;
    keywords?: () => readonly string[];
    isVisible?: (context: TContext) => boolean;
    isEnabled?: (context: TContext) => boolean;
    execute: (context: TContext) => void | Promise<void>;
};
export type CommandState = {
    registered: boolean;
    visible: boolean;
    enabled: boolean;
    running: boolean;
};
export type CommandRegistryListener = () => void;
