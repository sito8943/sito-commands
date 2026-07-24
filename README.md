# `@sito/commands`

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
