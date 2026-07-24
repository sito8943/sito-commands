# Sito Commands - Agent Instructions

- Start with `git status --short` and ask before touching existing changes.
- Do not execute scripts, builds, tests, formatters or installers unless explicitly authorized.
- Keep the package headless: no icons, menus, filesystem, Tauri or product-specific command IDs.
- Keep the core React-free; React bindings live under `src/react`.
- Preserve the single-listener scoped-hotkey architecture extracted from Sito File Browser.
- Report static inspection separately from developer-executed verification.
