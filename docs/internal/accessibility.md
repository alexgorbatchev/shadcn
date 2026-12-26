---
created_on: 2026-10-09 11:00
last_modified: 2026-12-26 04:37
status: current
---

# Storybook contrast tests

The contrast suite runs axe-core's `color-contrast` rule against rendered browser content. Violations fail the sweep and appear in Storybook's Accessibility panel. The rule checks WCAG 2.2 AA text contrast of at least 4.5:1 for ordinary text and 3:1 for large text. See [Deque's rule documentation](https://dequeuniversity.com/rules/axe/4.14/color-contrast).

## Weekly checks

`just test` runs the full sweep after Storybook interactions when there is no previous success or at least seven days have elapsed. Both stages use the same preview build. Between sweeps the command prints the next due time. Nothing runs in the background.

The ignored file `.state/contrast-last-success` in the primary checkout stores the UTC completion time. Linked worktrees share it. Separate clones have their own schedules. A missing, invalid, or future timestamp makes the next run due. Only a successful full sweep updates the file. If a weekly sweep fails, the next `just test` retries it.

`just test-stories`, coverage, reduced motion, and visual regression runs skip the per-story axe scan. The Accessibility panel and the focused accessibility checks in native and preview tests remain available independently.

## Run the catalog on demand

Run a full sweep immediately and restart the weekly interval on success.

```sh
just test-contrast
```

The command uses headless Chromium through `@alexgorbatchev/storybook-test-runner-bun`, with native reduced-motion preference to measure settled content. It runs all stories tagged `test` in light and dark themes, each at comfortable and compact density with the `default` preset, and at comfortable density with the `shadcn` preset. The remaining presets change color variables alone, so the comfortable `default` visit switches through them on the rendered page. When a story pins its own theme, density, or preset, identical settings can occur more than once. Each play still runs. The sweep reuses successful measurements only within that story for settings already covered.

Full runs use an unminified development-mode static preview. A file filter starts a Storybook dev server with a per-suite dependency cache. Workers reuse one page each and reset state between components. InputGroup and Table run serially because they use Chromium's shared clipboard. Set `STORYBOOK_WORKERS` to override the contrast worker count, which defaults to two thirds of available CPUs, with a minimum of two and a maximum of twenty.

File and name filters leave the weekly timestamp unchanged.

```sh
just test-contrast src/components/stories/actions/Button.stories.tsx
just test-contrast src/components/stories/overlays/Drawer.stories.tsx --testNamePattern Open
```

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
