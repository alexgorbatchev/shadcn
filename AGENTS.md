# @alexgorbatchev/shadcn

Standalone Bun/TypeScript React component package with a local Storybook preview. This repository owns its design tokens; devhost is a design reference, not a runtime dependency.

## Reference routing

Load the owning guide before modifying or operating the affected subsystem:

- Components, hooks, theme CSS, public entry points, or stories under `src/`: read [src/AGENTS.md](./src/AGENTS.md).
- Storybook configuration, Vite/Vitest configs, preview plugins, Docs theming, or `devhost.toml` preview routing: read [.storybook/AGENTS.md](./.storybook/AGENTS.md).
- `shadcn-prototype` CLI (`cli/`), workspace template (`templates/prototype/`), or `skills/shadcn-prototype/`: read [cli/AGENTS.md](./cli/AGENTS.md).
- Oxlint plugin under `lint/` or the exported browser checks under `src/testing/`: read [packaging and build contracts](./docs/internal/packaging-and-build.md) and [validation and testing contracts](./docs/internal/validation-and-testing.md).
- Build, LLM docs, validation/test runners, site builder, or snapshot gallery under `scripts/`: read [scripts/AGENTS.md](./scripts/AGENTS.md).
- Component visuals, layout, scrolling, portals, themes, presets, density, focus, contrast, or pointer effects: read [design contracts](./docs/internal/design-contracts.md).
- Public exports, peer/patched dependencies, `tsconfig.json`, bundling, toolchain (`tsc`/`tsc6`/`ts-unused`), or LLM docs generation: read [packaging and build contracts](./docs/internal/packaging-and-build.md).
- Test suites, browser prerequisites, coverage gates, regression workflow, packed-archive consumer checks, or `.tmp/` runner cleanup: read [validation and testing contracts](./docs/internal/validation-and-testing.md).
- Catalog compositions and source adoption groups: read [component catalog](./docs/internal/component-catalog.md) and [upstream test reuse](./docs/internal/upstream-test-reuse.md); preserve attribution in [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md).
- Optional `assistant-ui` families and runtime adapters: read [assistant-ui reference](./docs/internal/assistant-ui.md).
- Contrast sweeps and manual-review limits: read [accessibility](./docs/internal/accessibility.md).
- Visual regression baselines and CI: read [visual regression](./docs/internal/visual-regression.md).
- Release qualification, archive inspection, `package` branch commits, or npm publication: read [npm releases](./docs/internal/npm-releases.md).
- Static Storybook/site deployment or workflow retries: read [Pages setup](./docs/internal/storybook-pages.md) and [Storybook toolchain and bundle budgets](./docs/internal/storybook-warnings.md).
- Snapshot gallery and its `snapshots` devhost service: read [snapshot gallery](./docs/internal/snapshot-gallery.md).
- Consumer setup, customization, and routed preview prerequisites: see [README.md](./README.md).

## Commands

- Setup: `just setup` (locked dependencies, Chromium and WebKit, devhost check)
- Preview: `just storybook` (loopback port 6006, no automatic browser launch)
- Snapshot gallery: `just snapshots` (saved baselines, grouped by component, with virtual scrolling)
- Devhost preview: `just run [devhost start flags...]` (requires devhost v0.0.14 or newer; loads `.env.local`, then runs `devhost start` with the given flags, such as `--local`)
- Format: `just fix`
- Validate: `just check` (typecheck, lint/format/unused check, prototype coverage, declarations/package build, development/production package rendering, static site and Storybook build with preview smoke checks, snapshot gallery build)
- Ordinary test suites: `just test` (prototype, Storybook interactions, native browser, package rendering, and built-preview checks). The first run and the first run seven days after a successful full contrast sweep include that sweep. Coverage, reduced-motion, and visual suites remain separate.
- Package verification: `just test-package` (builds and installs the archive in isolated consumers; checks declarations and development/production rendering)
- Browser interactions: `just test-stories` (Storybook stories tagged `test` in headless Chromium; accepts file filters and `--testNamePattern`)
- Text contrast: `just test-contrast` always runs on demand. A full pass across themes, densities, and presets restarts the seven-day interval for all linked worktrees. Filtered runs leave it unchanged. Violations fail the command.
- Visual regression: `just test-visual` (selected stories across themes, densities, desktop and mobile widths); review intentional baseline updates with `just test-visual-update` on Ubuntu 24.04
- Native browser checks: `just test-native` (Chromium checks including Carousel with reduced motion; Drawer also runs in Linux WebKit)
- Reduced-motion interactions: `just test-reduced-motion` (full Storybook catalog with native reduced-motion preference)
- Coverage gate: `just test-coverage` (Storybook and native browser, hook, and utility tests; 90% statements, branches, functions, and lines across runtime source)
- Build package: `just build`
- Generate LLM documentation: `just llm-docs` (writes root `llms.txt`, setup instructions, and Storybook reference pages under `llms/`)
- Inspect a local archive: `just pack` (builds, then npm writes to `.tmp/packs/`)
- Package commit: `just package-commit` (from a clean revision already on `origin/main`; builds, pushes the files npm would publish to the `package` branch, and prints the SHA that the owner's projects install)
- Publish: `just publish` (builds, then invokes `npm publish` directly; accepts npm options, including `--dry-run`; use the release workflow for publication)

## Development Setup

- Run commands from this standalone repository, not from the sibling devhost checkout. Use Bun 1.4.2 as declared in `package.json`; `just` is required for validation and packaging recipes.
- TypeScript 7 (`@typescript/native`) owns `tsc`; `typescript` aliases `@typescript/typescript6` (CLI `node_modules/typescript/bin/tsc6`; `node_modules/typescript/bin/tsc` does not exist). `ts-unused` runs on native Node 24/26, never through Bun. See [packaging and build contracts](./docs/internal/packaging-and-build.md) for toolchain and dependency rules.
- Keep the single `bun.lock` in sync with manifest changes. `just check` and package verification require npm and Playwright Chromium; the full native suite also requires WebKit. See [validation and testing contracts](./docs/internal/validation-and-testing.md) for Linux browser dependencies, CI image, and exact npm release-qualification requirements.
- For routed preview prerequisites and hostname configuration, see [README.md](./README.md#devhost-preview). Direct Storybook preview needs no devhost service. Share previews as devhost HTTPS URLs started with `just run`; never share IP addresses or loopback ports, and keep private hostnames out of the repository.
- `llms.txt`, `dist/`, `llms/`, `storybook-static/`, `.cache/`, and `.tmp/` are generated or transient outputs. Edit their source files and regenerate them; keep those outputs untracked.
- `just check` is the local validation entrypoint, including a browser smoke check of the built standalone preview. `.github/workflows/storybook-pages.yml` validates and deploys static Storybook only when a GitHub Release is published or a published release tag is manually dispatched for retry (never on branch pushes or pull requests). Read [Pages setup](./docs/internal/storybook-pages.md) before dispatching or retrying it; retries require a tag dispatch ref for environment protection, using the documented separate CI tag when a workflow repair is newer than the release tag.

## Boundaries

- Start every unit of work from the latest revision: `git fetch`, then fast-forward local `main` to `origin/main` in the main checkout (`git merge --ff-only origin/main`). If it cannot fast-forward, `main` holds commits from a failed push; run `git pull --rebase` and `git push` before anything else. Never begin work on a stale `main`.
- Make every change in a linked worktree under `.workspaces/<name>` on a new branch created from that up-to-date `main` (`git worktree add -b <branch> .workspaces/<name> main`). Never edit the main checkout directly; other sessions share it.
- Validate and commit in the worktree, then fast-forward the target branch from the main checkout (`git merge --ff-only <branch>`). Rebase the work branch first if the target moved. Remove the merged worktree and branch afterward. Commits and merges remain local; publish only through an explicit push or workspace synchronization.
- Never install automatic post-commit or post-merge push hooks. Keep commits local; global dotfiles Git hooks enforce secret scanning independently of repository hooks.
- Never amend, rebase, or force-push commits already published upstream; fix mistakes with a follow-up change. Inspect staged changes for private hostnames before committing. A commit or merge does not authorize an automatic push.
- Use `.github/workflows/npm-release.yml` for npm releases; follow [the release procedure](./docs/internal/npm-releases.md). The owner's projects install this package by package commit SHA (`github:alexgorbatchev/shadcn#<sha>`), which needs no npm release; outside consumers use published npm versions. Neither uses vendored archives.
- Always consult applicable skills and verified upstream APIs before implementation.
- Always run `just fix` and `just check` before claiming completion; report remaining failures and warnings.
- Always use repository `.tmp/` for transient validation artifacts and stop owned validation servers and browser sessions.
- Start persistent previews only when requested. Temporary validation previews are allowed; keep their ports, caches, and browser sessions separate from other running projects, and never stop unowned processes or the shared Caddy instance.
- Never suppress lint rules or replace native primitives with surface approximations.
- Never modify the devhost source repository as part of this package's work.
- Pull and push external dependency repositories modified for this app; verify the remote and preserve concurrent changes.
- Always publish packages, releases, tags, and production deployments when the work requires them, without waiting for explicit authorization.
- Always record new standing user instructions in the narrowest applicable `AGENTS.md`; check with the user before changing conflicting instructions. Keep activity logs, task history, progress, handoffs, and dated amendments out of `AGENTS.md`.
