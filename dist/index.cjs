'use strict';

var resolveHotkeys = require('./resolveHotkeys-D1R7Ihlt.cjs');

const UNAVAILABLE_COMMAND_STATE = {
    registered: false,
    visible: false,
    enabled: false,
    running: false,
};
class CommandRegistry {
    constructor() {
        this.commands = new Map();
        this.listeners = new Set();
        this.running = new Set();
        this.revision = 0;
    }
    register(definition) {
        if (this.commands.has(definition.id)) {
            throw new Error(`Command "${definition.id}" is already registered`);
        }
        this.commands.set(definition.id, definition);
        this.notify();
        return () => {
            if (this.commands.get(definition.id) !== definition)
                return;
            this.commands.delete(definition.id);
            this.running.delete(definition.id);
            this.notify();
        };
    }
    get(id) {
        return this.commands.get(id);
    }
    list() {
        return [...this.commands.values()];
    }
    getState(id, context) {
        const command = this.commands.get(id);
        if (!command)
            return UNAVAILABLE_COMMAND_STATE;
        const visible = command.isVisible?.(context) ?? true;
        return {
            registered: true,
            visible,
            enabled: visible &&
                !this.running.has(id) &&
                (command.isEnabled?.(context) ?? true),
            running: this.running.has(id),
        };
    }
    async execute(id, context) {
        const command = this.commands.get(id);
        const state = this.getState(id, context);
        if (!command || !state.enabled)
            return false;
        this.running.add(id);
        this.notify();
        try {
            await command.execute(context);
            return true;
        }
        finally {
            this.running.delete(id);
            this.notify();
        }
    }
    subscribe(listener) {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
    }
    getRevision() {
        return this.revision;
    }
    notify() {
        this.revision += 1;
        this.listeners.forEach((listener) => listener());
    }
}

exports.formatBinding = resolveHotkeys.formatBinding;
exports.isMacPlatform = resolveHotkeys.isMacPlatform;
exports.matchesBinding = resolveHotkeys.matchesBinding;
exports.resolveHotkeys = resolveHotkeys.resolveHotkeys;
exports.CommandRegistry = CommandRegistry;
