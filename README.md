# `@sito/commands`

> **Alpha.** API may change between `0.1.0-alpha.*` tags. Install from git by tag:
> `"@sito/commands": "github:sito8943/sito-commands#v0.1.0-alpha.1"`.
> `dist/` is committed so consumers need no build step; run `pnpm build` and commit it with every change.

Headless commands and scoped hotkeys shared by Sito desktop applications.

The package deliberately contains no menus, icons, filesystem operations, Tauri calls or
application command IDs.

```ts
import { CommandRegistry } from "@sito/commands";

const commands = new CommandRegistry<AppCommandContext>();

const unregister = commands.register({
  id: "editor.save",
  title: () => "Save",
  isEnabled: ({ document }) => document.dirty,
  execute: ({ document }) => document.save(),
});
```

React providers and hooks are exported from `@sito/commands/react`.
