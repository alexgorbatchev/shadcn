---
name: shadcn-prototype
description: Use when creating, running, editing, or building local React prototype workspaces with the shadcn-prototype command from @alexgorbatchev/shadcn.
author: alexgorbatchev
metadata:
  created_on: 2026-10-27 07:10
  last_modified: 2026-12-16 05:06
  status: current
---

# Local React prototypes

Run `bunx --bun --package @alexgorbatchev/shadcn shadcn-prototype <args>` with Bun 1.4.2, or `bun node_modules/.bin/shadcn-prototype` from an installed consumer.

## Workflow

1. `shadcn-prototype workspace create ./mockups` writes a complete workspace (host, three recipes, styles, config, `AGENTS.md`, package manifest) without installing anything or using the network.
2. Run `bun install` inside it; commit the lockfile with the prototype source when saving a project.
3. Read the workspace `AGENTS.md` and `node_modules/@alexgorbatchev/shadcn/llms.txt`.
4. `shadcn-prototype workspace start .`. To add a screen, copy a recipe directory under `src/prototypes/` (the folder name is its URL identifier) and edit its `prototype.ts` title, description and component. Keep imports local or from the public package APIs.
5. Build the requested interactions. The shared `ScenarioContent` provides populated, empty, loading and error states; specialize them when the design needs it. Data resets on canvas reload or Reset data.
6. Check the screen in a browser: primary interaction, all scenarios, light/dark, compact/comfortable density, and mobile width.
7. Run `just check` in the workspace (typecheck and build). Report the preview location, editable files, observed behavior and unverified requirements, and stop servers you started.

## Commands

- `workspace` `create` `<directory>`: the destination (relative to the current directory) must not exist, even as an empty directory or symlink; missing parents are created. A failed copy removes only what it created.
- `workspace` `start` `[directory]` (default `.`): the workspace's Vite preview on IPv4 loopback with live updates and strict port selection. `-p, --port <number>` 0–65535, default 5173; 0 picks a free port. If the port is taken, stop your own server or pick another.
- `workspace` `build` `[directory]` (default `.`): Vite production build to `dist/`, without typechecking.
- `skill`: prints the Skills CLI install command and this skill's URL. `help [command]`, `-h, --help`, `-V, --version` as usual.

`AGENT=1` (`true`, `yes`) selects compact output and help. Errors go to stderr. Argument errors and local failures exit 1; `start` and `build` propagate their child's exit status.

## Preview URL parameters

`prototype` (default `dashboard`; unknown shows an error), `scenario` (`populated`, `empty`, `loading`, `error`), `theme` (`light`, `dark`), `density` (`comfortable`, `compact`), and `canvas=1` for the screen without workbench controls. Unknown scenario, theme or density values fall back to populated, dark, comfortable. Vite honors `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS` for a trusted reverse proxy.

The workspace uses sample data only; real APIs and persistence need explicit implementation.

## Contributing fixes

When you verify a bug in this tool or a mismatch between this skill and the tool, fix it in
<https://github.com/alexgorbatchev/shadcn> with a regression test that fails without the fix, and open a
pull request. Use a minimal sanitized reproduction; keep raw logs, transcripts, credentials, private
endpoints and caller data out of the pull request.
