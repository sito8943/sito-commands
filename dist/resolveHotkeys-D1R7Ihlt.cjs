'use strict';

const KEY_GLYPH = {
    arrowleft: "←",
    arrowright: "→",
    arrowup: "↑",
    arrowdown: "↓",
    escape: "Esc",
    enter: "↵",
    backspace: "⌫",
    delete: "Del",
    " ": "Space",
};

const isMacPlatform = () => typeof navigator !== "undefined" &&
    navigator.platform.toUpperCase().includes("MAC");
const matchesOne = (event, binding) => {
    if (binding.ctrl) {
        if (!event.ctrlKey || event.metaKey)
            return false;
    }
    else if (!!binding.mod !== (event.metaKey || event.ctrlKey)) {
        return false;
    }
    if (!!binding.shift !== event.shiftKey)
        return false;
    if (!!binding.alt !== event.altKey)
        return false;
    return binding.keys.some((key) => {
        if (key.toLowerCase() === event.key.toLowerCase())
            return true;
        return (/^[0-9]$/.test(key) &&
            (event.code === `Digit${key}` || event.code === `Numpad${key}`));
    });
};
const matchesBinding = (event, binding) => {
    if (!binding)
        return false;
    if (Array.isArray(binding)) {
        return binding.some((candidate) => matchesOne(event, candidate));
    }
    return matchesOne(event, binding);
};
const formatBinding = (bindingOrList, isMac = isMacPlatform()) => {
    const binding = Array.isArray(bindingOrList)
        ? bindingOrList[0]
        : bindingOrList;
    if (!binding || binding.keys.length === 0)
        return "";
    const parts = [];
    if (binding.ctrl)
        parts.push(isMac ? "⌃" : "Ctrl");
    if (binding.mod)
        parts.push(isMac ? "⌘" : "Ctrl");
    if (binding.shift)
        parts.push(isMac ? "⇧" : "Shift");
    if (binding.alt)
        parts.push(isMac ? "⌥" : "Alt");
    const key = binding.keys[0];
    parts.push(KEY_GLYPH[key.toLowerCase()] ?? key.toUpperCase());
    return parts.join(isMac ? "" : "+");
};

const isEditableTarget = (target) => {
    if (typeof HTMLElement === "undefined" ||
        !(target instanceof HTMLElement)) {
        return false;
    }
    const tag = target.tagName;
    return tag === "INPUT" || tag === "TEXTAREA" || target.isContentEditable;
};
const resolveHotkeys = (event, registry, activeScopes, keymap, config) => {
    const editable = isEditableTarget(event.target);
    const exclusiveScopes = config.exclusiveScopes ?? new Set();
    const blockingFloor = Math.max(0, ...[...activeScopes]
        .filter((scope) => exclusiveScopes.has(scope))
        .map((scope) => config.precedence[scope] ?? 0));
    return registry
        .filter((entry) => entry.scope === config.globalScope || activeScopes.has(entry.scope))
        .filter((entry) => (config.precedence[entry.scope] ?? Number.NEGATIVE_INFINITY) >=
        blockingFloor)
        .filter((entry) => !editable || entry.allowInInput)
        .filter((entry) => entry.command
        ? matchesBinding(event, keymap[entry.command])
        : matchesBinding(event, entry.hotkey))
        .sort((left, right) => (config.precedence[right.scope] ?? 0) -
        (config.precedence[left.scope] ?? 0) ||
        right.priority - left.priority ||
        right.id - left.id);
};

exports.formatBinding = formatBinding;
exports.isMacPlatform = isMacPlatform;
exports.matchesBinding = matchesBinding;
exports.resolveHotkeys = resolveHotkeys;
