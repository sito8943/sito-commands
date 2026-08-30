'use strict';

var jsxRuntime = require('react/jsx-runtime');
var react = require('react');
var resolveHotkeys = require('../resolveHotkeys-D1R7Ihlt.cjs');

const CommandContext = react.createContext(null);
const CommandProvider = ({ children, registry, }) => (jsxRuntime.jsx(CommandContext.Provider, { value: registry, children: children }));
const useCommandRegistry = () => {
    const registry = react.useContext(CommandContext);
    if (!registry) {
        throw new Error("useCommandRegistry must be used inside CommandProvider");
    }
    return registry;
};

const HotkeyContext = react.createContext(null);
const HotkeyContextProvider = HotkeyContext.Provider;
const useHotkeyContext = () => {
    const context = react.useContext(HotkeyContext);
    if (!context) {
        throw new Error("Hotkey hooks must be used inside HotkeyProvider");
    }
    return context;
};

const HotkeyProvider = ({ children, keymap, config, }) => {
    const keymapRef = react.useRef(keymap);
    const configRef = react.useRef(config);
    const registryRef = react.useRef([]);
    const scopeStackRef = react.useRef([]);
    const nextId = react.useRef(0);
    const nextToken = react.useRef(0);
    react.useEffect(() => {
        keymapRef.current = keymap;
        configRef.current = config;
    }, [config, keymap]);
    const register = react.useCallback((entry) => {
        const id = nextId.current++;
        registryRef.current.push({ ...entry, id });
        return () => {
            const index = registryRef.current.findIndex((candidate) => candidate.id === id);
            if (index !== -1)
                registryRef.current.splice(index, 1);
        };
    }, []);
    const pushScope = react.useCallback((scope) => {
        const token = nextToken.current++;
        scopeStackRef.current.push({ scope, token });
        return () => {
            const index = scopeStackRef.current.findIndex((candidate) => candidate.token === token);
            if (index !== -1)
                scopeStackRef.current.splice(index, 1);
        };
    }, []);
    react.useEffect(() => {
        const handleKeyDown = (event) => {
            const activeScopes = new Set(scopeStackRef.current.map(({ scope }) => scope));
            const ordered = resolveHotkeys.resolveHotkeys(event, registryRef.current, activeScopes, keymapRef.current, configRef.current);
            for (const entry of ordered) {
                if (entry.handler(event) === false)
                    continue;
                event.preventDefault();
                event.stopPropagation();
                return;
            }
        };
        window.addEventListener("keydown", handleKeyDown, true);
        return () => window.removeEventListener("keydown", handleKeyDown, true);
    }, []);
    const value = react.useMemo(() => ({
        globalScope: config.globalScope,
        register: register,
        pushScope: pushScope,
    }), [config.globalScope, pushScope, register]);
    return (jsxRuntime.jsx(HotkeyContextProvider, { value: value, children: children }));
};

const useCommand = (definition, when = true) => {
    const registry = useCommandRegistry();
    const definitionRef = react.useRef(definition);
    react.useLayoutEffect(() => {
        definitionRef.current = definition;
    });
    react.useEffect(() => {
        if (!when)
            return;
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
                ? (context) => definitionRef.current.isVisible?.(context) ?? true
                : undefined,
            isEnabled: definition.isEnabled
                ? (context) => definitionRef.current.isEnabled?.(context) ?? true
                : undefined,
            execute: (context) => definitionRef.current.execute(context),
        });
    }, [definition.id, registry, when]);
};

const useCommandState = (id, context) => {
    const registry = useCommandRegistry();
    react.useSyncExternalStore((listener) => registry.subscribe(listener), () => registry.getRevision(), () => registry.getRevision());
    return registry.getState(id, context);
};

const useHotkey = (binding, handler, options = {}) => {
    const { globalScope, register } = useHotkeyContext();
    const handlerRef = react.useRef(handler);
    react.useLayoutEffect(() => {
        handlerRef.current = handler;
    });
    const { scope = globalScope, priority = 0, allowInInput = false, when = true, } = options;
    const isCommand = typeof binding === "string";
    const command = isCommand ? binding : undefined;
    const hotkey = isCommand ? undefined : binding;
    const hotkeyKey = isCommand ? "" : JSON.stringify(hotkey);
    react.useEffect(() => {
        if (!when)
            return;
        return register({
            command,
            hotkey,
            scope,
            priority,
            allowInInput,
            handler: (event) => handlerRef.current(event),
        });
    }, [
        allowInInput,
        command,
        hotkeyKey,
        priority,
        register,
        scope,
        when,
    ]);
};

const useHotkeys = (specs, options = {}) => {
    const { globalScope, register } = useHotkeyContext();
    const { when = true } = options;
    const specsRef = react.useRef(specs);
    react.useLayoutEffect(() => {
        specsRef.current = specs;
    });
    const key = JSON.stringify(specs.map((spec) => [
        spec.binding,
        spec.scope,
        spec.priority,
        spec.allowInInput,
    ]));
    react.useEffect(() => {
        if (!when)
            return;
        const unregister = specs.map((spec, index) => {
            const binding = spec.binding;
            const isCommand = typeof binding === "string";
            return register({
                command: isCommand ? binding : undefined,
                hotkey: isCommand ? undefined : binding,
                scope: spec.scope ?? globalScope,
                priority: spec.priority ?? 0,
                allowInInput: spec.allowInInput ?? false,
                handler: (event) => specsRef.current[index]?.handler(event),
            });
        });
        return () => unregister.forEach((dispose) => dispose());
    }, [globalScope, key, register, when]);
};

const useHotkeyScope = (scope, active = true) => {
    const { pushScope } = useHotkeyContext();
    react.useEffect(() => {
        if (!active)
            return;
        return pushScope(scope);
    }, [active, pushScope, scope]);
};

exports.CommandProvider = CommandProvider;
exports.HotkeyProvider = HotkeyProvider;
exports.useCommand = useCommand;
exports.useCommandRegistry = useCommandRegistry;
exports.useCommandState = useCommandState;
exports.useHotkey = useHotkey;
exports.useHotkeyScope = useHotkeyScope;
exports.useHotkeys = useHotkeys;
