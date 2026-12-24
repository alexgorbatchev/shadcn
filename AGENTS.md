---
created_on: 2026-10-08 06:13
last_modified: 2026-11-17 13:21
status: current
---

# @alexgorbatchev/shadcn

Standalone Bun/TypeScript React component package with a local Storybook preview. This repository owns its design tokens; devhost is a design reference, not a runtime dependency.

## Commands

- Setup: `just setup` (locked dependencies, Chromium and WebKit, devhost check)
- Preview: `just storybook` (loopback port 6006, no automatic browser launch)
- Snapshot gallery: `just snapshots` (saved baselines, grouped by component, with virtual scrolling)
- Devhost preview: `just run [devhost start flags...]` (requires devhost v0.0.14 or newer; loads `.env.local`, then runs `devhost start` with the given flags, such as `--local`)
- Format: `just fix`
- Validate: `just check` (typecheck, lint/format check, prototype coverage, declarations/package build, development/production package rendering, static Storybook build and preview smoke checks, snapshot gallery build)
- Ordinary test suites: `just test` (prototype, Storybook interactions, native browser, package rendering, and built-preview checks; specialized coverage, contrast, reduced-motion, and visual suites remain separate)
- Package verification: `just test-package` (builds and installs the archive in isolated consumers; checks declarations and development/production rendering)
- Browser interactions: `just test-stories` (Storybook stories tagged `test` in headless Chromium; accepts file filters and --testNamePattern)
- Text contrast: `just test-contrast` (all tested stories in Chromium across light/dark themes and comfortable/compact density, plus every other preset at comfortable density; violations fail)
- Visual regression: `just test-visual` (selected stories across themes, densities, desktop and mobile widths); review intentional baseline updates with `just test-visual-update` on Ubuntu 24.04
- Native browser checks: `just test-native` (Chromium checks including Carousel with reduced motion; Drawer also runs in Linux WebKit)
- Reduced-motion interactions: `just test-reduced-motion` (full Storybook catalog with native reduced-motion preference)
- Coverage gate: `just test-coverage` (Storybook and native browser, hook, and utility tests; 90% statements, branches, functions, and lines across runtime source)
- Build package: `just build`
- Generate LLM documentation: `just llm-docs` (writes root `llms.txt`, setup instructions, and Storybook reference pages under `llms/`)
- Inspect a local archive: `just pack` (builds, then npm writes to `.tmp/packs/`)
- Package commit: `just package-commit` (from a clean revision already on `origin/main`; builds, pushes the files npm would publish to the `package` branch, and prints the SHA that the owner's projects install)
- Publish: `just publish` (builds, then invokes `npm publish` directly; accepts npm options, including `--dry-run`; use the release workflow for publication)

## Prototype Runner

- The package bin `shadcn-prototype` is built from `cli/main.ts`; complete consumer recipes ship in `templates/prototype/`. Keep templates independent of Storybook helpers and validate them from an installed npm archive.
- Store the template ignore file as `gitignore` and write it as `.gitignore` when creating a workspace; npm excludes a template named `.gitignore` from the archive.
- Repository template tests resolve the core package and theme to source through TypeScript paths and `prototypeSourceAliases`; they must run before `dist/` exists. Installed-archive consumer tests use the public package exports without those aliases.
- Keep `skills/shadcn-prototype/SKILL.md` synchronized in the same change as any CLI command, argument, option, default, environment, output, or side-effect change.
- Run `just prototype test` for CLI behavior. `just test-prototype` enforces CLI line/function and browser template coverage; `just check` includes it and the installed-package prototype consumer test.

## Development Setup

- Run commands from this standalone repository, not from the sibling devhost checkout. Use Bun 1.4.2 as declared in `package.json`; `just` is required for the validation and packaging recipes.
- Unused-code analysis uses the native ts-unused Node CLI with the default Node heap, validated with Node 24 and 26. Keep the Node runtime; do not force the analyzer through Bun. Package mode and all default rules remain enabled, including native Storybook handling.
- TypeScript 7 (`@typescript/native`) owns the `tsc` command. `typescript` aliases `@typescript/typescript6`, which supplies the TypeScript 6 compiler API for build scripts, Storybook docgen, and ts-unused, and exposes the TypeScript 6 CLI as `tsc6`. Call `node_modules/typescript/bin/tsc6` when a check needs TypeScript 6; `node_modules/typescript/bin/tsc` does not exist.
- Keep the single repository `bun.lock` in sync with manifest changes. Package verification and `just check` require npm and Playwright Chromium; the full native suite also requires WebKit. For release qualification and archive inspection, use the exact npm version through the commands in [the release procedure](./docs/internal/npm-releases.md); ambient npm versions can produce different archive contents. `just setup` installs both browser binaries. On a fresh Linux host, install their system dependencies with `bun run playwright install-deps chromium webkit`, or install binaries and system dependencies together with `bun run playwright install --with-deps chromium webkit`. CI jobs use the matching `mcr.microsoft.com/playwright:v1.65.2-noble` image with preinstalled browsers and system dependencies.
- For routed preview prerequisites and hostname configuration, see [README.md](./README.md#devhost-preview). The direct Storybook preview needs no devhost service.
- `llms.txt`, `dist/`, `llms/`, `storybook-static/`, `.cache/`, and `.tmp/` are generated or transient outputs. Edit their source files and regenerate them; keep those outputs untracked.
- Package and Storybook builds regenerate LLM documentation. The README starts with an agent alert directing consumers to read `node_modules/@alexgorbatchev/shadcn/llms.txt`. Storybook and npm archives expose root `llms.txt` with linked pages under `llms/`; `.cache/llm-docs-public/` stages the index for Storybook's static-directory API. Direct Storybook CLI invocations need `just llm-docs` first; the documented preview commands generate it automatically.
- `just check` is the local validation entrypoint, including a browser smoke check of the built standalone preview. `.github/workflows/storybook-pages.yml` validates and deploys static Storybook when a GitHub Release is published or a published release tag is manually dispatched for retry; read [Pages setup](./docs/internal/storybook-pages.md) before dispatching or retrying it. Pages retries require a tag dispatch ref to satisfy environment protection; use the documented separate CI tag when a workflow repair is newer than the release tag. It does not run on branch pushes or pull requests.

## Contracts

- Bun patches `@base-ui/react@1.9.0` with the maintained [deferred-focus guard](https://github.com/mui/base-ui/pull/6015) in both ESM and CommonJS. Preserve this patch and the native focus regressions when updating dependencies; this fix does not require npm publication. Base UI remains an external peer in package builds, so consumers need the same patch; the repository patch qualifies local development and tests.

- Use Base UI primitives and official shadcn Base UI compositions. Prefer maintained libraries for behavior; preserve native accessibility and state contracts.
- Scrolling must be intentional. Mark non-scrolling cards, panels, dialogs, modals, and floating surfaces with `data-scroll="none"`; put scrolling content in a nested `ScrollArea` or an explicit native scroll viewport. Preserve the generic development-only `ScrollGuard` checks, including portal discovery, and keep them disabled in consuming production builds.
- Add missing reusable consumer capabilities to this package's public components instead of applying consumer-side overrides or styling hacks.
- Never ship a native `<select>`. Every dropdown uses `Select` or `OptionSelect`, including slots of third-party primitives. `NativeSelect` is intentionally absent: do not re-add it from upstream shadcn.
- Keep `/command-core` free of React: its built module graph imports only `@tanstack/hotkeys`, which a package test checks. Put behavior every surface shares there, and React parts in `/shortcuts` and `/command-palette`. Shortcuts, palette, menus and buttons run a command only through the registry, so they refuse it for the same reason.
- Keep shared UI patterns in this package. Drag/drop sources, targets, coordination, and badge previews use the public `DragDropProvider`, `DragSource`, `DropTarget`, and hooks. Native browser drag tests participate in the main coverage project; consumers supply domain validation and keyboard-accessible equivalent actions.
- Keep the core API explicit in `src/index.ts` and optional feature APIs in their `src/components/<feature>/index.ts` entry points. Never re-export optional features, hooks, or dependency-bearing types from the root. Components live in `src/components/`, shared runtime hooks in `src/hooks/` and feature hooks in their feature folder’s `hooks/`, and stories in `src/components/stories/`.
- Define standalone Tailwind v4 tokens in `src/theme.css`. Keep consumers independent of absolute devhost imports, symlinks, and workspace dependencies.
- Keep React and React DOM external peers. Bun builds browser ESM with production JSX (`jsx.development: false`); TypeScript emits declarations separately. Consumers generate utilities from the source lists the build writes to `dist/sources/<entry>.css`, or by scanning `dist`, so package class strings must remain discoverable by Tailwind in the built modules.
- Keep one root `tsconfig.json` for development and typechecking. The package build derives declaration compiler options from it and emits declarations from the public entry points; do not add a separate build tsconfig.
- Build all public JavaScript entry points together with code splitting so shared React contexts retain their identity across imports. Optional feature peers stay external; keep their development copies installed for Storybook and tests.
- A production install of this package must never install third-party packages; consuming repositories install every library themselves. Keep `dependencies` empty. Declare each library that the built package imports as a `peerDependencies` entry marked optional in `peerDependenciesMeta`, so npm never installs it automatically; only React and React DOM stay required. Isolate feature-only peers behind feature entry points so consumers install only what they use, and list core and feature peers in the README. Bundle patched or otherwise private implementations into `dist`; when the declarations reference a patched package's types, also declare it as an optional peer of its entry point and keep it bundled through the build's patched-peer list. Keep a development copy of every peer for Storybook and tests. Consider the transitive install size when adding or upgrading peers; tree shaking does not reduce `node_modules`.
- When upgrading `sonner`, `input-otp`, or `@shadcn/react`, check whether upstream resolves the patched issues. For each resolved package, remove its obsolete patch and bundled-build exception and move it to optional `peerDependencies` with `peerDependenciesMeta`, retaining a development dependency. Verify declarations, shared contexts/stores, and regression tests before removing its bundled implementation.
- Keep optional font imports in `src/fonts.css`. Preserve shadcn source attribution in `THIRD_PARTY_NOTICES.md` when adding components.
- Follow `src/components/Button.tsx` for primitive props, semantic utility classes, variants, and density overrides; follow `src/components/stories/actions/Button.stories.tsx` for typed metadata and interactive controls. Add public exports to the appropriate core or feature entry point and include each component family in the Storybook catalog.
- Group Storybook by relocating story files under functional subdirectories of `src/components/stories/`; derive titles from the package name and story path, omitting `src/` and `stories/`. Keep runtime module locations, flat public exports, optional feature boundaries, and tree shaking independent of sidebar organization.
- ThemeProvider owns the document palette and design preset. Keep the default `devhost` preset and every opt-in preset independent of light/dark/system mode and density. `THEME_PRESETS` in `src/theme/constants.ts` names every preset and drives the `preset` type, the Storybook toolbar and the preset tests; a new color preset needs an entry there and a dark and a light block in `src/theme.css`, and changes colors only. DensityProvider supplies both React context and CSS variables; portal content must resolve density through context.
- A `PortalProvider` container applies to the outermost popup. Every portaled component attaches `usePortalNode` to its Base UI portal and provides that node to its content through `PortalProvider`, so nested popups render inside their parent's portal, where Base UI places them without a container and a modal popup counts them as inside it. Keep `@base-ui/utils` pinned to the version `@base-ui/react` requires.
- Keep the default `devhost` preset's rectangular corners at 4px or less through the `--radius-*` tokens in `src/theme.css`; color presets inherit them, and the `shadcn` preset uses its upstream radius scale. Reserve `rounded-full` for circular and pill shapes such as avatars, radio indicators, slider thumbs, and scrollbar thumbs. Preserve framed floating surfaces, semantic palette tokens, and reduced-motion behavior. Avoid hardcoded palette classes and scale/bounce transitions.
- Keep shapes square in the default preset: badges, tags, chips, and labels use the small `--radius-*` corners, never pills.
- Give every text action button a leading icon that names the action, including Cancel, Save, and confirm buttons in dialogs. Choices, filters, and segmented options can use text alone.
- Centre a leading icon on the first line of its text, so it stays in place when the text wraps or gains a second line. Use `IconText` or an equivalent first-line slot instead of centring on the whole block.
- In lists of records, align each kind of value in a column across rows. Draw an item's title brighter than its description and metadata.
- Keep a header that opens content, such as an accordion trigger, visibly distinct from the content below it.
- Make an action look like a control at rest. An icon that can be pressed, such as unpin, is a button with an accessible name, not a passive marker.
- Read-only fields look read-only and cannot be resized.
- Open a field's popup at the full width of the field by default.
- When a toolbar does not fit, use `Toolbar`, which moves its last controls into an overflow menu; never clip or scroll them.
- Build each control on this package's own component when one does the job, such as `Select`, `Command`, `SearchField`, `Progress`, `Meter`, `Spinner`, `Badge` or `CopyButton`. Extend that component when it falls short instead of rebuilding its behavior or look.
- Draw icons with `lucide-react`, never with unicode characters or emoji.
- Put text that shares a line, such as a menu label and its keyboard shortcut, on one baseline with a clear gap between the two.
- Give a control that stands alone, such as a carousel arrow or a Close button, the large hit area (`hitArea="large"` on `Button`). A scroll container clips focus rings and hit areas, so leave room for them inside it.
- Show keyboard focus as one complete 2px ring everywhere: a control with a border colours it and adds `ring-1`, anything without a border takes `ring-2` or the theme's default outline.
- Paint field surfaces with `bg-field` and the empty part of a meter, slider or switch with `bg-track`, so both keep their contrast in each preset.
- Keep control boundaries at 3:1 contrast or more and text at 4.5:1 in every preset; `just test-contrast` covers text in all of them.
- Drive pointer-following effects, such as the Card `hero` spotlight (`useCardSpotlight` with the `card-spotlight` theme utility), by writing CSS variables to the element once per animation frame; never store pointer positions in React state. While the pointer is inside, recompute on scroll, viewport resize, and element resize; browsers send no pointer events when content moves under a stationary pointer. Leave forced colors to the browser, which drops gradient backgrounds and restores the native border; never opt out with `forced-color-adjust`.

## Storybook and Validation

- Keep private hostnames out of the repository. `devhost.toml` names the Storybook and snapshot gallery services with the bare host labels `shadcn` and `shadcn-snapshots`; devhost's machine configuration supplies the domain (`.localhost` by default, or the relay suffix on a machine enrolled in remote previews), and `--local` keeps local routing. Document each `.env.local` variable in a tracked `.env.example`.
- Share previews as devhost HTTPS URLs on the configured Storybook host, started with `just run`. Never give IP addresses or loopback ports as preview links.
- Preserve automatic port allocation in `devhost.toml`. Its explicit shell expands injected `PORT`; `--exact-port` prevents Storybook from silently choosing a different port.
- Keep shared Caddy listeners in the `[caddy]` table of the devhost `config.toml`, with `bindHost = "0.0.0.0"` (the default) and `http = true` for the external devbox gateway. Never add Caddy settings to this repository's manifest; current devhost rejects them. Storybook and the snapshot gallery remain on IPv4 loopback. Preserve shared proxy settings when changing this repository's services.
- Merge `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS` into both Storybook `core.allowedHosts` and Vite `server.allowedHosts`. Vite configuration alone does not allow the Storybook manager's Host/Origin checks.
- Use typed `Meta` and `StoryObj`, meaningful variants and states, and accessible names for controls.
- Bind new story types to the component, `type Story = StoryObj<typeof Component>`, while keeping `const meta: Meta<typeof Component>`. `StoryObj<typeof meta>` over DOM-element props adds about 85,000 entries per story file to the single TypeScript 6 identity cache that `ts-unused` uses; the catalog is close to its roughly 16.7 million entry cap, and overflowing it crashes `just unused` with `Map maximum size exceeded`.
- Use isolated iframe documentation for default-open overlays; inline examples can interfere through their document-wide portals.
- Scope TypeScript docgen to component source; preview infrastructure and stories are not public component APIs.
- Keep Vite dependency caches and development asset URL prefixes isolated by the actual Storybook port, with a separate production-build cache. Concurrent servers sharing optimized files can mix React instances and fail hooks in Docs; immutable browser caches can retain imports into an older server's cache. After a port changes, reload an already-open preview so it uses the current server's module graph.
- Keep development responses `no-store`. `createPreviewAssetBasePlugin` also prefixes Storybook's root-relative bootstrap scripts; Vite's `base` alone leaves those URLs shared across ports, allowing the external gateway to cache a stale module graph. Reload open Docs after dependency optimization changes as well as port changes; an already-loaded React module can differ from the renderer's new dependency graph.
- Storybook Docs has an independent theme. Keep `ThemedDocsContainer` connected to theme globals and the shared preview preference through Storybook's native Docs theme API; validate Docs backgrounds as well as story canvases.
- Use @alexgorbatchev/storybook-test-runner-bun with Playwright Chromium for Storybook interactions; keep Vitest for native browser tests. Enable new tested stories with `test`; stories carrying `!test` are excluded. Run `just install-browsers` when browser binaries are missing; Linux also needs the system dependencies described under Development Setup. Native Drawer checks run both engines; Linux WebKit does not exercise the iOS-only touch-callout CSS feature. `just check` verifies compilation, builds, and focused validation; run `just test` for the ordinary suites and `just test-coverage` for runtime coverage, and report exclusions and coverage failures.
- Adopt external components with this package's styling and contracts. Reuse suitable public upstream behavioral tests and write local behavioral stories or native browser tests for uncovered behavior; upstream smoke tests do not establish interaction coverage.
- For runtime behavior changes, update corresponding behavioral stories or tests and require 90% code coverage, excluding `scripts/`. The coverage command measures runtime source, excluding story/test infrastructure and type-only files; a passing build does not establish coverage.
- Reproduce the regression before fixing it, verify the corrected behavior, then temporarily disable only the fix and confirm the regression test fails. Test interactions and rendered behavior rather than static class strings, token values, or raw configuration objects.
- Keep browser-test dependency caches separate from previews and static builds. Pre-optimize imported primitives in the Vitest configuration; optimization during execution can reload the test module and invalidate the run.
- Scope Storybook plays with CLI file filters and --testNamePattern; unmatched selections fail. Match reduced-motion selector specificity to state-dependent animation rules and validate using native browser preference emulation.
- Preserve Base UI function-valued `className` and `style` props by evaluating them with native primitive state. Passing those functions to `cn` silently discards the callback.
- Validate package changes in a separate Bun React consumer installed from the packed archive; repository aliases can hide package export, CSS scanning, and font asset failures.
- Prototype, package, and preview validation commands and the static Storybook build own disposable directories under `.tmp/`. Use `createTestDirectory` for fixtures and `runTestCommand` for subprocesses so temporary files, Node compile caches, and npm logs stay within the run's scope. Disable the Node compile cache at the validation entrypoint so runner imports cannot populate an inherited cache before isolation starts. Await subprocess termination before disposing its directory, including failure, timeout, and cancellation. Keep required coverage data until its reporter finishes; preserve shared download caches and unrelated scratch entries.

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
- Always record new standing user instructions here; check with the user before changing conflicting instructions. Keep activity logs, task history, progress, handoffs, and dated amendments out of this file.

## References

- [Consumer setup and customization](./README.md)
- [Catalog compositions and source adoption](./docs/internal/component-catalog.md)
- [Optional assistant-ui catalog and source inventory](./docs/internal/assistant-ui.md)
- [Source and license attribution](./THIRD_PARTY_NOTICES.md)
- [Storybook contrast testing and manual-review limits](./docs/internal/accessibility.md)
- [Visual regression baselines and CI](./docs/internal/visual-regression.md)
- [npm release procedure](./docs/internal/npm-releases.md)
- [Snapshot gallery](./docs/internal/snapshot-gallery.md)
