# Runtime Source and Stories (`src/`)

Applies to components, hooks, theme stylesheets, utilities, public entry points, and stories under `src/`.

## Required reading

- Read [design contracts](../docs/internal/design-contracts.md) before designing or changing component visuals, layout, scrolling, portals, themes, presets, density, focus, contrast, or pointer effects.
- Read [packaging and build contracts](../docs/internal/packaging-and-build.md) before changing public entry points, optional peers, patches, `src/theme.css`, or `src/fonts.css`.
- Read [component catalog](../docs/internal/component-catalog.md) and [assistant-ui reference](../docs/internal/assistant-ui.md) before adopting or modifying catalog compositions or optional assistant-ui families.
- Read [validation and testing contracts](../docs/internal/validation-and-testing.md) before changing coverage scope or writing regression tests.

## Layout and entry points

- Keep the core API explicit in `src/index.ts` and optional feature APIs in `src/components/<feature>/index.ts`. Never re-export optional features, hooks, or dependency-bearing types from the root.
- Place components in `src/components/`, shared runtime hooks in `src/hooks/`, feature hooks in their feature folder's `hooks/`, stories in `src/components/stories/`, standalone Tailwind v4 tokens in `src/theme.css`, and optional font imports in `src/fonts.css`.
- Keep `/command-core` free of React: its built module graph imports only `@tanstack/hotkeys`, which a package test checks. Put behavior every surface shares in `/command-core` and React parts in `/shortcuts` and `/command-palette`. Shortcuts, palette, menus, and buttons run a command only through the registry so they refuse it for the same reason.
- Keep shared UI patterns in this package. Drag/drop sources, targets, coordination, and badge previews use public `DragDropProvider`, `DragSource`, `DropTarget`, and hooks. Native browser drag tests participate in the main coverage project; consumers supply domain validation and keyboard-accessible equivalent actions. To put the items of vertical lists in order, use `Reorder`, `ReorderList`, `ReorderItem` and `ReorderHandle`, which add touch dragging, keys and announcements; `Timeline` supports them itself.

## Component authoring

- Follow `src/components/Button.tsx` for primitive props, semantic utility classes, variants, and density overrides; follow `src/components/stories/actions/Button.stories.tsx` for typed metadata and interactive controls. Add public exports to the appropriate core or feature entry point and include each component family in the Storybook catalog.
- Give enabled click actions a hand cursor. Use the shared theme's defaults for semantic controls and set the cursor on custom click targets. Preserve the text cursor for editing and dedicated cursors for dragging and resizing.
- Add missing reusable consumer capabilities to public components instead of applying consumer-side overrides or styling hacks.
- Never ship a native `<select>`. Every dropdown uses `Select` or `OptionSelect`, including slots of third-party primitives. `NativeSelect` is intentionally absent: do not re-add it from upstream shadcn.
- Preserve Base UI function-valued `className` and `style` props by evaluating them with native primitive state. Passing those functions to `cn` silently discards the callback.
- Base UI 1.10.0 includes the [deferred-focus guard](https://github.com/mui/base-ui/pull/6015) in ESM and CommonJS. Preserve the native focus regressions on dependency upgrades and keep the downloadable patch for existing consumers on 1.9.0.
- Preserve shadcn and upstream source attribution in [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md) when adding components.

## Story authoring (`src/components/stories/`)

- Group Storybook by relocating story files under functional subdirectories of `src/components/stories/`; derive titles from the package name and story path, omitting `src/` and `stories/`. Keep runtime module locations, flat public exports, optional feature boundaries, and tree shaking independent of sidebar organization.
- Use typed `Meta` and `StoryObj`, meaningful variants and states, and accessible names for controls.
- Bind new story types to the component (`type Story = StoryObj<typeof Component>`) while keeping `const meta: Meta<typeof Component>`. `StoryObj<typeof meta>` over DOM-element props adds about 85,000 entries per story file to the single TypeScript 6 identity cache that `ts-unused` uses; the catalog is close to its roughly 16.7 million entry cap, and overflowing it crashes `just unused` with `Map maximum size exceeded`.
- Use isolated iframe documentation for default-open overlays; inline examples can interfere through their document-wide portals.
- Enable tested stories with the `test` tag; stories carrying `!test` are excluded from `just test-stories`.
