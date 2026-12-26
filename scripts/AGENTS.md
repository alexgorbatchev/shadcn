# Build, Validation, and Site Scripts (`scripts/`)

Applies to package build, LLM docs generation, validation/test runners, documentation site builder, and snapshot gallery under `scripts/`.

## Required reading

- Read [packaging and build contracts](../docs/internal/packaging-and-build.md) before changing `scripts/build.ts`, `scripts/writeTailwindSources.ts`, `scripts/buildLlmDocs.ts`, peer/patch bundling, or declaration emission.
- Read [validation and testing contracts](../docs/internal/validation-and-testing.md) before changing test runners, contrast sweeps, coverage gates, or package consumer tests.
- Read [snapshot gallery](../docs/internal/snapshot-gallery.md) before changing `scripts/snapshot-gallery/`.

## Runner and scratch contracts

- Prototype, package, and preview validation commands and the static Storybook build own disposable directories under `.tmp/`.
- Use `createTestDirectory` for fixtures and `runTestCommand` for subprocesses so temporary files, Node compile caches, and npm logs stay within the run's scope.
- Disable the Node compile cache at the validation entrypoint (`NODE_DISABLE_COMPILE_CACHE=1`) so runner imports cannot populate an inherited cache before isolation starts.
- Await subprocess termination before disposing its directory, including on failure, timeout, and cancellation.
- Keep required coverage data until its reporter finishes; preserve shared download caches and unrelated scratch entries.

## Toolchain and coverage boundaries

- `typescript` aliases `@typescript/typescript6`, which supplies the TypeScript 6 compiler API for build scripts, Storybook docgen, and `ts-unused`, and exposes its CLI as `node_modules/typescript/bin/tsc6`. `node_modules/typescript/bin/tsc` does not exist because TypeScript 7 (`@typescript/native`) owns `tsc`.
- Runtime coverage gates exclude `scripts/`; test script behavior with focused unit and package tests under `scripts/__tests__/`.
