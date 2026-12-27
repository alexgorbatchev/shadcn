---
created_on: 2026-12-26 05:23
last_modified: 2026-12-26 05:23
status: current
---

# Packaging, Dependencies, and Build Contracts

Standing architecture rules for `@alexgorbatchev/shadcn` exports, dependency isolation, patched peers, build outputs, toolchain runtimes, and LLM documentation. Load this document before changing `package.json`, `tsconfig.json`, `scripts/build.ts`, peer/patched dependencies, CSS entry points, or LLM docs generation.

## Package build and declarations

- Keep React and React DOM external peers. Bun builds browser ESM with production JSX (`jsx.development: false`); TypeScript emits declarations separately.
- Keep one root `tsconfig.json` for development and typechecking. The package build derives declaration compiler options from it and emits declarations from the public entry points; do not add a separate build tsconfig.
- Build all public JavaScript entry points together with code splitting so shared React contexts retain their identity across imports. Optional feature peers stay external; keep their development copies installed for Storybook and tests.
- Define standalone Tailwind v4 tokens in `src/theme.css`. Keep consumers independent of absolute devhost imports, symlinks, and workspace dependencies. Consumers generate utilities from the source lists the build writes to `dist/sources/<entry>.css`, or by scanning `dist`, so package class strings must remain discoverable by Tailwind in the built modules.
- Build the lint plugin (`lint/`, exported as `./oxlint`) on its own for Node, with declarations that name no oxlint package, so a consumer installs nothing for it. Import its modules with `.ts` extensions: oxlint loads the source through Node.
- Lint this repository with `bun lint`, configured under `[lint]` in `bunfig.toml`. Keep `oxlint` as a development dependency for its rule tester and types, and to prove that the packed plugin runs in both linters.
- Format with `bun fmt`, configured in `.oxfmtrc.json`, and type check with `bun check`. Keep `@typescript/native` for the tests that compile consumer projects with `tsc`.
- Keep `/testing` free of React and test-runner imports, so an application can use it from Vitest, Playwright, or Storybook.
- Keep optional font imports in `src/fonts.css`.

## Zero-dependency peer model

- A production install of this package must never install third-party packages; consuming repositories install every library themselves. Keep `dependencies` empty.
- Declare each library that the built package imports as a `peerDependencies` entry marked optional in `peerDependenciesMeta`, so npm never installs it automatically; only React and React DOM stay required.
- Isolate feature-only peers behind feature entry points (`src/components/<feature>/index.ts`) so consumers install only what they use, and list core and feature peers in [README.md](../../README.md).
- Keep a development copy of every peer installed for Storybook and tests.
- Consider the transitive install size when adding or upgrading peers; tree shaking does not reduce `node_modules`.

## Patched and bundled dependencies

- Bundle patched or otherwise private implementations into `dist`. When declarations reference a patched package's types, also declare it as an optional peer of its entry point and keep it bundled through the build's patched-peer list.
- When upgrading `sonner`, `input-otp`, or `@shadcn/react`, check whether upstream resolves the patched issues. For each resolved package, remove its obsolete patch and bundled-build exception and move it to optional `peerDependencies` with `peerDependenciesMeta`, retaining a development dependency. Verify declarations, shared contexts/stores, and regression tests before removing its bundled implementation.
- Base UI 1.10.0 includes the [deferred-focus guard](https://github.com/mui/base-ui/pull/6015) in ESM and CommonJS. Preserve native focus regressions on upgrades and keep the downloadable patch for existing consumers on 1.9.0.

## Toolchain runtimes

- Unused-code analysis uses the native `ts-unused` Node CLI with the default Node heap, validated with Node 24 and 26. Keep the Node runtime; do not force the analyzer through Bun. Package mode and all default rules remain enabled, including native Storybook handling.
- TypeScript 7 (`@typescript/native`) owns the `tsc` command. `typescript` aliases `@typescript/typescript6`, which supplies the TypeScript 6 compiler API for build scripts, Storybook docgen, and `ts-unused`, and exposes the TypeScript 6 CLI as `tsc6`. Call `node_modules/typescript/bin/tsc6` when a check needs TypeScript 6; `node_modules/typescript/bin/tsc` does not exist.

## LLM documentation artifacts

- Package and Storybook builds regenerate LLM documentation (`llms.txt` and linked pages under `llms/`).
- [README.md](../../README.md) starts with an agent alert directing consumers to read `node_modules/@alexgorbatchev/shadcn/llms.txt`.
- Storybook and npm archives expose root `llms.txt` with linked pages under `llms/`; `.cache/llm-docs-public/` stages the index for Storybook's static-directory API. Direct Storybook CLI invocations need `just llm-docs` first; the documented preview commands generate it automatically.
