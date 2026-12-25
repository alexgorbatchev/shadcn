---
created_on: 2026-10-09 11:00
last_modified: 2026-12-24 11:10
status: current
---

# Storybook contrast tests

For contributors checking the component catalog, Storybook runs axe-core's `color-contrast` rule against rendered browser content. Violations fail story tests and appear in the Accessibility panel. The rule checks WCAG 2.2 AA text contrast: at least 4.5:1 for ordinary text and 3:1 for large text. See [Deque's rule documentation](https://dequeuniversity.com/rules/axe/4.14/color-contrast).

## Run the catalog

```sh
just test-contrast
```

The command uses headless Chromium through `@alexgorbatchev/storybook-test-runner-bun`, with native reduced-motion preference to measure settled content. It runs all stories tagged `test` in light and dark themes, each at comfortable and compact density with the default `devhost` preset, and at comfortable density with the `shadcn` preset. The remaining presets change color variables alone, so the comfortable `devhost` visit to each story switches through them and repeats the scan for each instead of rendering the story again. Story-specific globals and component density overrides still apply. The command builds an unminified development-mode static test preview for full-catalog runs (or starts a Storybook dev server with a per-suite dependency cache for filtered runs). Each configuration runs parallel workers that reuse one page per worker with state reset between components, while keeping InputGroup and Table in one serial suite because they use Chromium's shared native clipboard. The regular and reduced-motion interaction suites retain their existing browser preferences. Axe runs after each play and fails the command on contrast violations; the Accessibility panel retains its own audit.

For a focused run:

```sh
just test-contrast src/components/stories/actions/Button.stories.tsx
just test-contrast src/components/stories/overlays/Drawer.stories.tsx --testNamePattern Open
```

The regular `just test-stories` suite, included in `just test`, also checks contrast using the preview's default globals. `just check` checks types, formatting, package rendering, and the static Storybook build; run `just test-contrast` separately for the complete contrast matrix.

## Inspect results in Storybook

Open a story and select the Accessibility panel. Use the Theme and Density toolbars to inspect a specific palette and density. The preview sets `a11y.test` to `error`; the automated runner also checks axe results directly because the panel's report alone does not fail an external runner. See [Storybook's accessibility testing guide](https://storybook.js.org/docs/writing-tests/accessibility-testing).

The scan includes the story document's body, including portal content. It runs after the story's `play` function. An overlay closed by `play` is absent from that scan; stories that finish with visible popup content cover the open state. Drawer and Sheet include dedicated `Open` stories for this purpose.

## Scope and limitations

- The automatic rule checks text contrast. Other accessibility rules are outside this suite's scope.
- Axe's incomplete results require manual review and appear in the Accessibility panel. The CLI can pass when only incomplete results remain; that does not establish sufficient contrast for those elements.
- Hidden content and inactive controls are outside the text-contrast requirement. A passing disabled-control story does not establish its visual contrast.
- Icons, control boundaries, focus indicators, and meaningful chart graphics need review under [WCAG non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). This text rule does not certify them.
- Only rendered states are scanned. A passing catalog run does not establish accessibility for every possible consumer composition or every intermediate interaction state.

The browser tests in `.storybook/__tests__/preview.test.tsx` exercise the configured scan with readable Button text and intentionally insufficient portal text. Run them with:

```sh
just test-native .storybook/__tests__/preview.test.tsx
```
