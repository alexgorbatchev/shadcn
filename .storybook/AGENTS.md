# Storybook, Preview, and Test Configuration (`.storybook/`)

Applies to Storybook setup, Bun browser-test configuration, preview plugins, Docs theming, and `devhost.toml` preview routing.

## Required reading

- Read [validation and testing contracts](../docs/internal/validation-and-testing.md) before changing Bun/Playwright runners, browser prerequisites, or coverage configuration.
- Read [Pages setup](../docs/internal/storybook-pages.md) and [Storybook toolchain and bundle budgets](../docs/internal/storybook-warnings.md) before changing static Storybook builds, manager add-on hashing, or deployment workflows.
- See [README.md](../README.md#devhost-preview) for routed devhost preview prerequisites.

## Devhost and Caddy routing

- Keep private hostnames out of the repository. `devhost.toml` names the Storybook and snapshot gallery services with the bare host labels `shadcn` and `shadcn-snapshots`; devhost's machine configuration supplies the domain (`.localhost` by default, or the relay suffix on a machine enrolled in remote previews), and `--local` keeps local routing. Document each `.env.local` variable in a tracked `.env.example`.
- Preserve automatic port allocation in `devhost.toml`. Its explicit shell expands injected `PORT`; `--exact-port` prevents Storybook from silently choosing a different port.
- Keep shared Caddy listeners in the `[caddy]` table of devhost's `config.toml`, with `bindHost = "0.0.0.0"` (the default) and `http = true` for the external devbox gateway. Never add Caddy settings to this repository's `devhost.toml`; current devhost rejects them. Storybook and the snapshot gallery remain on IPv4 loopback. Preserve shared proxy settings when changing this repository's services.
- Merge `STORYBOOK_ALLOWED_HOSTS` into Storybook `core.allowedHosts` so the Storybook manager's Host/Origin checks accept devhost previews.

## Preview isolation, Docs, and docgen

- Keep `bunDev.isolateAssetsByPort` enabled, with `Cache-Control: no-store` on development responses and `bunDev.reloadOnRebuild` disabled. After a port changes, reload an already-open preview so it uses the current server's module graph.
- Storybook Docs has an independent theme. Keep `ThemedDocsContainer` connected to theme globals and the shared preview preference through Storybook's native Docs theme API; validate Docs backgrounds as well as story canvases.
- Scope TypeScript docgen to component source; preview infrastructure and stories are not public component APIs.
- Direct Storybook CLI invocations require `just llm-docs` first because `.cache/llm-docs-public/` stages `llms.txt` for Storybook's static-directory API. Documented preview commands generate it automatically.
- After replacing packages in a checkout whose preview is running (`bun install`, a dependency upgrade, or a merge that changes `bun.lock`), restart that preview and load its root page in a browser. The running server mixes old and new Storybook files, and the manager fails with `No registered service with id "core/review"`, while `devhost stack info` still reports it ready.

## Browser-test isolation

- Keep the Bun browser-test bundle and its coverage output separate from the interactive preview and published static build.
