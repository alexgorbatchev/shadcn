---
created_on: 2026-10-21 16:03
last_modified: 2026-12-26 04:37
status: current
---

# Storybook toolchain and bundle budgets

This reference describes the maintained Storybook configuration and its regression checks. The loader checks target Storybook 11.1.0 with Node 26 and Bun.

## Mobile manager and cached add-ons

Storybook 10.6.1 and 11.1.0 serve different manager add-ons at the same default URLs. Loading the older common add-on with the newer manager can leave `core/review` unregistered. The Storybook patch adds esbuild's content hash to each add-on filename in development and static builds. The manager preloads and imports the same generated file. The preview iframe has its own Bun asset URLs.

On phones, the manager and its error screen fit the visible viewport with the browser controls open. The error panel grows with its content and scrolls internally when details exceed the available space. The standalone preview tests exercise a stale add-on URL, a failed registration, resizing, contrast, expanding details and reloading the catalog.

## React interaction warnings

The native ThreadList's Cancel Rename interaction exercises focused-input teardown. Enter and Escape record the requested operation and blur the input; `onBlur` owns commit/cancel and unmounting. Cancellation preserves the title and restores conversation focus. The ThreadList stories spy on `console.error` without replacing its implementation and assert that no errors occur after each interaction.

Run all rename, search, archive, and delete scenarios:

```sh
just test-stories src/components/stories/assistant-ui/native/conversations/ThreadList.stories.tsx
```

The focused regression is `--testNamePattern 'Cancel Rename'`. Removing the blur-path fix makes that test fail with React's unawaited synchronous `act` warning. This reproduces in a single story; it differs from [Storybook's separate multi-file act-environment issue](https://github.com/storybookjs/storybook/pull/34999).

## Optional event calendar transform

React Big Calendar 1.20.0 publishes classic React.createElement calls. React 19.3 can report an outdated JSX transform advisory when EventCalendar mounts in development. This warning originates in the external optional peer, is not suppressed, and does not affect the package's production JSX build. Recheck the peer's published build before removing this note. Calendar interactions and the companion theme stylesheet remain covered by browser checks.

## Node TypeScript loader

Storybook 11.1.0 registers its TypeScript loader with [`registerHooks`](https://nodejs.org/api/module.html#moduleregisterhooksoptions) on Node 26 and shares the registration promise across concurrent imports. This replaces the local patch for the deprecated asynchronous registration API.

Verify the actual config with deprecations treated as errors:

```sh
node --throw-deprecation --input-type=module -e 'import { importModule } from "storybook/internal/common"; import { pathToFileURL } from "node:url"; await importModule(pathToFileURL(".storybook/main.ts").href);'
```

The command should complete without `DEP0205`. Run `bun test ./.storybook/__tests__/createStorybookBuild.test.ts` to check concurrent imports under Node and Bun.

Storybook resolves its project root through `import.meta.dirname`, which Node and Bun both support. Node does not expose Bun's `import.meta.dir` alias. The regression builds a source import through the real `@` alias and executes the generated module.

## React and Tailwind pipeline

`configureStorybookBuild` configures asset imports, coverage instrumentation, and the production budget for the shared Bun builder. Bun compiles JSX and splits shared modules; the Tailwind plugin scans the preview and component sources.

## Production bundle budgets

Build the static preview with Bun:

```sh
just build-storybook
```

The preview intentionally includes substantial upstream tools and lazily imported grammars. The largest emitted JavaScript module is approximately 1.58 MB raw. The builder uses automatic chunk splitting.

`.storybook/constants.ts` declares the preview's measured size budgets:

| Measurement                         | Limit           |
| ----------------------------------- | --------------- |
| Each JavaScript chunk, uncompressed | 1,600,000 bytes |
| Each entry chunk, gzip              | 384 KiB         |
| Each shared or lazy chunk, gzip     | 512 KiB         |

`storybookBundleBudget` measures each generated JavaScript chunk and fails the build when it exceeds the raw or gzip limit. Each successful build reports its largest measured values.

The regression builds an incompressible exported payload below the raw ceiling and confirms that the transfer budget rejects it. Removing the budget plugin makes that test fail because the oversized build succeeds.

## Build scan and metadata caches

The preview registers `src` and `.storybook` as its explicit Tailwind sources. Storybook 11 generates component metadata under `services/core/docgen/`. The preview tests check the generated source path, scan public assets for local checkout paths, and verify that the Docs table renders the Button component’s `fullWidth` prop.

## Validation

```sh
bun test ./.storybook/__tests__/createStorybookBuild.test.ts
just fix
just check
just test-coverage
```

The toolchain tests exercise concurrent TypeScript config loading under Node and Bun, real alias resolution, coverage mode, and production size enforcement. Each corresponding regression fails when its fix is temporarily removed. `just check` includes these tests in package verification and opens the standalone production preview in Chromium.
