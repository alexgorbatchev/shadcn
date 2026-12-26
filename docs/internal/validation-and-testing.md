---
created_on: 2026-12-26 05:23
last_modified: 2026-12-26 05:23
status: current
---

# Validation and Testing Contracts

Standing test-runner, browser environment, coverage, regression, package-verification, and scratch-cleanup rules for `@alexgorbatchev/shadcn`. Load this document before modifying test suites, coverage gates, browser setup, or validation scripts.

## Runners and browser prerequisites

- Use `@alexgorbatchev/storybook-test-runner-bun` with Playwright Chromium for Storybook interactions; keep Vitest for native browser tests.
- Enable tested stories with the `test` tag; stories carrying `!test` are excluded.
- Native Drawer checks run both Chromium and Linux WebKit; Linux WebKit does not exercise the iOS-only touch-callout CSS feature.
- Package verification and `just check` require npm and Playwright Chromium; the full native suite also requires WebKit.
- `just setup` and `just install-browsers` install both browser binaries. On a fresh Linux host, install system dependencies with `bun run playwright install-deps chromium webkit`, or install binaries and system dependencies together with `bun run playwright install --with-deps chromium webkit`.
- CI jobs use the matching `mcr.microsoft.com/playwright:v1.66.1-noble` image with preinstalled browsers and system dependencies.
- For release qualification and archive inspection, use the exact npm version through the commands in [npm releases](./npm-releases.md); ambient npm versions can produce different archive contents.

## Suite selection, filtering, and reduced motion

- `just check` verifies compilation, builds, and focused validation (including a browser smoke check of the built standalone preview); run `just test` for the ordinary suites and `just test-coverage` for runtime coverage, and report exclusions and coverage failures.
- Scope Storybook plays with CLI file filters and `--testNamePattern`; unmatched selections fail.
- The Storybook preview measures every icon after each story in every suite and fails when one is more than 1px off the first line of its text. `src/testing/__tests__/` runs the same check over each component that places icons, in every density and with labels that wrap; add a component there when it starts to place an icon beside a text. Test the static rules in `lint/__tests__/` (`just test-lint-rules`).
- Match reduced-motion selector specificity to state-dependent animation rules and validate using native browser preference emulation (`just test-reduced-motion`).

## Coverage and regression discipline

- For runtime behavior changes, update corresponding behavioral stories or tests and require 90% code coverage (statements, branches, functions, lines), excluding `scripts/`. The coverage command measures runtime source, excluding story/test infrastructure and type-only files; a passing build does not establish coverage.
- Reproduce the regression before fixing it, verify the corrected behavior, then temporarily disable only the fix and confirm the regression test fails.
- Test interactions and rendered behavior rather than static class strings, token values, or raw configuration objects.
- Adopt external components with this package's styling and contracts. Reuse suitable public upstream behavioral tests (see [upstream test reuse](./upstream-test-reuse.md)) and write local behavioral stories or native browser tests for uncovered behavior; upstream smoke tests do not establish interaction coverage.

## Packed-archive consumer verification

- Validate package changes in a separate Bun React consumer installed from the packed archive (`just test-package`); repository aliases can hide package export, CSS scanning, and font asset failures.

## Disposable directories and subprocess hygiene

- Prototype, package, and preview validation commands and the static Storybook build own disposable directories under `.tmp/`.
- Use `createTestDirectory` for fixtures and `runTestCommand` for subprocesses so temporary files, Node compile caches, and npm logs stay within the run's scope.
- Disable the Node compile cache at the validation entrypoint so runner imports cannot populate an inherited cache before isolation starts.
- Await subprocess termination before disposing its directory, including on failure, timeout, and cancellation.
- Keep required coverage data until its reporter finishes; preserve shared download caches and unrelated scratch entries.
