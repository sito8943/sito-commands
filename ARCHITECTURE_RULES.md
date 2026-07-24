# Sito Commands Architecture

## Contract

- `CommandRegistry` owns command registration, state, execution and subscriptions.
- Command definitions receive an application-owned context and never import application types.
- Hotkey resolution is a pure function configured with application-owned scope names and
  precedence.
- React bindings adapt the core through providers and hooks; the core does not import React.
- Presentation primitives and menu layouts remain in consumers or `@sito/ui`.
- Security and authorization remain in the application/native boundary.

## Structure

```text
src/
  commands/
  hotkeys/
  react/
  index.ts
```

## Compatibility

- `mod` means Command on macOS and Control elsewhere.
- A handler returning `false` allows the next matching hotkey to run.
- Exclusive scopes suppress lower-precedence scopes.
- Hotkeys ignore editable targets unless `allowInInput` is enabled.
