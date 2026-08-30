import type { CommandId, CommandState } from "../commands";
export declare const useCommandState: <TContext>(id: CommandId, context: TContext) => CommandState;
