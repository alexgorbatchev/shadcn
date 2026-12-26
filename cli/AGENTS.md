# Prototype Runner (`cli/`, `templates/prototype/`, `skills/shadcn-prototype/`)

Applies to the `shadcn-prototype` CLI, shipped consumer workspace templates, and the prototype skill. Note that `templates/prototype/AGENTS.md` is shipped inside the npm package as the guide for generated consumer workspaces; keep repository-maintainer rules here rather than in `templates/prototype/AGENTS.md`.

## Contracts

- The package bin `shadcn-prototype` is built from `cli/main.ts`; complete consumer recipes ship in `templates/prototype/`. Keep templates independent of Storybook helpers and validate them from an installed npm archive.
- Store the template ignore file as `gitignore` and write it as `.gitignore` when creating a workspace; npm excludes a template named `.gitignore` from the archive.
- Repository template tests resolve the core package and theme to source through TypeScript paths and `prototypeSourceAliases`; they must run before `dist/` exists. Installed-archive consumer tests use the public package exports without those aliases.
- Keep `skills/shadcn-prototype/SKILL.md` synchronized in the same change as any CLI command, argument, option, default, environment, output, or side-effect change.

## Validation

- Run `just prototype test` for CLI behavior.
- Run `just test-prototype` to enforce CLI line/function coverage and browser template coverage.
- `just check` includes `just test-prototype` and the installed-package prototype consumer test.
