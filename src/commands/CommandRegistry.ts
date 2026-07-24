import type {
  CommandDefinition,
  CommandId,
  CommandRegistryListener,
  CommandState,
} from "./types";

const UNAVAILABLE_COMMAND_STATE: CommandState = {
  registered: false,
  visible: false,
  enabled: false,
  running: false,
};

export class CommandRegistry<TContext> {
  private readonly commands = new Map<
    CommandId,
    CommandDefinition<TContext>
  >();
  private readonly listeners = new Set<CommandRegistryListener>();
  private readonly running = new Set<CommandId>();
  private revision = 0;

  register(definition: CommandDefinition<TContext>): () => void {
    if (this.commands.has(definition.id)) {
      throw new Error(`Command "${definition.id}" is already registered`);
    }

    this.commands.set(definition.id, definition);
    this.notify();

    return () => {
      if (this.commands.get(definition.id) !== definition) return;
      this.commands.delete(definition.id);
      this.running.delete(definition.id);
      this.notify();
    };
  }

  get(id: CommandId): CommandDefinition<TContext> | undefined {
    return this.commands.get(id);
  }

  list(): readonly CommandDefinition<TContext>[] {
    return [...this.commands.values()];
  }

  getState(id: CommandId, context: TContext): CommandState {
    const command = this.commands.get(id);
    if (!command) return UNAVAILABLE_COMMAND_STATE;

    const visible = command.isVisible?.(context) ?? true;
    return {
      registered: true,
      visible,
      enabled:
        visible &&
        !this.running.has(id) &&
        (command.isEnabled?.(context) ?? true),
      running: this.running.has(id),
    };
  }

  async execute(id: CommandId, context: TContext): Promise<boolean> {
    const command = this.commands.get(id);
    const state = this.getState(id, context);
    if (!command || !state.enabled) return false;

    this.running.add(id);
    this.notify();
    try {
      await command.execute(context);
      return true;
    } finally {
      this.running.delete(id);
      this.notify();
    }
  }

  subscribe(listener: CommandRegistryListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  getRevision(): number {
    return this.revision;
  }

  private notify(): void {
    this.revision += 1;
    this.listeners.forEach((listener) => listener());
  }
}
