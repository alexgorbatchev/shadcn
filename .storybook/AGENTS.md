# Storybook, Preview, and Test Configuration (`.storybook/`)

Applies to Storybook setup, Vite/Vitest configurations, preview plugins, Docs theming, and `devhost.toml` preview routing.

## Required reading

- Read [validation and testing contracts](../docs/internal/validation-and-testing.md) before changing Vitest/Playwright runners, browser prerequisites, or coverage configuration.
- Read [Pages setup](../docs/internal/storybook-pages.md) and [Storybook toolchain and bundle budgets](../docs/internal/storybook-warnings.md) before changing static Storybook builds, manager add-on hashing, or deployment workflows.
- See [README.md](../README.md#devhost-preview) for routed devhost preview prerequisites.

## Devhost and Caddy routing

- Keep private hostnames out of the repository. `devhost.toml` names the Storybook and snapshot gallery services with the bare host labels `shadcn` and `shadcn-snapshots`; devhost's machine configuration supplies the domain (`.localhost` by default, or the relay suffix on a machine enrolled in remote previews), and `--local` keeps local routing. Document each `.env.local` variable in a tracked `.env.example`.
- Preserve automatic port allocation in `devhost.toml`. Its explicit shell expands injected `PORT`; `--exact-port` prevents Storybook from silently choosing a different port.
- Keep shared Caddy listeners in the `[caddy]` table of devhost's `config.toml`, with `bindHost = "0.0.0.0"` (the default) and `http = true` for the external devbox gateway. Never add Caddy settings to this repository's `devhost.toml`; current devhost rejects them. Storybook and the snapshot gallery remain on IPv4 loopback. Preserve shared proxy settings when changing this repository's services.
- Merge `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS` into both Storybook `core.allowedHosts` and Vite `server.allowedHosts`. Vite configuration alone does not allow the Storybook manager's Host/Origin checks.

## Preview isolation, Docs, and docgen

- Keep Vite dependency caches and development asset URL prefixes isolated by the actual Storybook port, with a separate production-build cache. Concurrent servers sharing optimized files can mix React instances and fail hooks in Docs; immutable browser caches can retain imports into an older server's cache. After a port changes, reload an already-open preview so it uses the current server's module graph.
- Keep development responses `no-store`. `createPreviewAssetBasePlugin` also prefixes Storybook's root-relative bootstrap scripts; Vite's `base` alone leaves those URLs shared across ports, allowing the external gateway to cache a stale module graph. Reload open Docs after dependency optimization changes as well as port changes; an already-loaded React module can differ from the renderer's new dependency graph.
- Storybook Docs has an independent theme. Keep `ThemedDocsContainer` connected to theme globals and the shared preview preference through Storybook's native Docs theme API; validate Docs backgrounds as well as story canvases.
- Scope TypeScript docgen to component source; preview infrastructure and stories are not public component APIs.
- Direct Storybook CLI invocations require `just llm-docs` first because `.cache/llm-docs-public/` stages `llms.txt` for Storybook's static-directory API. Documented preview commands generate it automatically.
- After replacing packages in a checkout whose preview is running (`bun install`, a dependency upgrade, or a merge that changes `bun.lock`), restart that preview and load its root page in a browser. The running server mixes old and new Storybook files, and the manager fails with `No registered service with id "core/review"`, while `devhost stack info` still reports it ready.

## Vitest browser-test isolation

- Keep browser-test dependency caches separate from previews and static builds.
- Pre-optimize imported primitives in the Vitest configuration; optimization during execution can reload the test module and invalidate the run.
