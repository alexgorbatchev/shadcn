---
created_on: 2026-12-26 05:23
last_modified: 2027-01-02 08:40
status: current
---

# Design System and Component Contracts

Standing UI, accessibility, layout, portal, theme, density, focus, contrast, and motion contracts for `@alexgorbatchev/shadcn` components. Load this document before designing or modifying component visuals, interaction states, scrolling, portals, or theme tokens.

## Primitives and composition

- Use Base UI primitives and official shadcn Base UI compositions. Prefer maintained libraries for behavior; preserve native accessibility and state contracts.
- Build each control on this package's own component when one does the job, such as `Select`, `Command`, `SearchField`, `Progress`, `Meter`, `Spinner`, `Badge`, or `CopyButton`. Extend that component when it falls short instead of rebuilding its behavior or look.
- Draw icons with `lucide-react`, never with unicode characters or emoji.

## Theme, presets, and density

- `ThemeProvider` owns the document palette and design preset. Keep the `default` preset and every opt-in preset independent of light/dark/system mode and density.
- `THEME_PRESETS` in `src/theme/constants.ts` names every preset and drives the `preset` type, the Storybook toolbar, and the preset tests. Adding a new color preset requires an entry in `THEME_PRESETS` plus matching dark and light blocks in `src/theme.css`, and changes colors only.
- Touch density enlarges what a finger or an eye needs (text, controls, 44px tap areas), never the empty space between things: keep its panel, field, section, and chat-turn spacing at or below the `desktop` density's. Space components with the density tokens (`p-panel`, `gap-panel`, `gap-field-gap`, `gap-section`, `gap-turn`), because a fixed `gap-4` or `p-4` stays as wide on a phone as on a desktop.
- `DensityProvider` supplies both React context and CSS variables; portal content must resolve density through context.

## Portals and scrolling

- A `PortalProvider` container applies to the outermost popup. Every portaled component attaches `usePortalNode` to its Base UI portal and provides that node to its content through `PortalProvider`, so nested popups render inside their parent's portal, where Base UI places them without a container and a modal popup counts them as inside it.
- Keep `@base-ui/utils` pinned to the version `@base-ui/react` requires.
- Scrolling must be intentional. Mark non-scrolling cards, panels, dialogs, modals, and floating surfaces with `data-scroll="none"`; put scrolling content in a nested `ScrollArea` or an explicit native scroll viewport.
- Keep every popup with a fixed position above the on-screen keyboard: give its element the `keepAboveKeyboard` ref callback, and write its position and size with `--visible-top`, `--visible-bottom` and `var(--visible-height,100dvh)` instead of `inset-y-0` and `100dvh`. Leave those properties out of its transitions, so it does not trail the keyboard. `KeyboardFit.test.tsx` checks each such popup; add new ones there.
- Preserve the generic development-only `ScrollGuard` checks, including portal discovery, and keep them disabled in consuming production builds.

## Geometry, surfaces, and motion

- Keep the `default` preset's rectangular corners at 4px or less through the `--radius-*` tokens in `src/theme.css`; color presets inherit them, and the `shadcn` preset uses its upstream radius scale.
- Reserve `rounded-full` for circular and pill shapes such as avatars, radio indicators, slider thumbs, and scrollbar thumbs.
- Keep shapes square in the `default` preset: badges, tags, chips, and labels use the small `--radius-*` corners, never pills.
- Preserve framed floating surfaces, semantic palette tokens, and reduced-motion behavior. Avoid hardcoded palette classes and scale/bounce transitions.

## Controls, icons, and layout ergonomics

- Give every text action button a leading icon that names the action, including Cancel, Save, and confirm buttons in dialogs. Choices, filters, and segmented options can use text alone.
- Centre a leading icon on the first line of its text so it stays in place when the text wraps or gains a second line. Use `IconText`, which owns this alignment. In a row or grid with more columns, put the icon in `IconSlot`; in a component that takes its icon among its children, such as `Alert`, use the `icon-first-line` utility. Never position an icon with a margin, an offset, or `items-center` beside a text.
- Centre an icon on the whole block only with `IconText align="center"`. Exempt a picture that merely looks like an icon, such as a coin logo, by name in the lint rule's `media` option, with a comment that gives the reason.
- In lists of records, align each kind of value in a column across rows. Draw an item's title brighter than its description and metadata.
- Keep a header that opens content, such as an accordion trigger, visibly distinct from the content below it.
- Make an action look like a control at rest. An icon that can be pressed, such as unpin, is a button with an accessible name, not a passive marker.
- Read-only fields look read-only and cannot be resized.
- Open a field's popup at the full width of the field by default.
- When a toolbar does not fit, use `Toolbar`, which moves its last controls into an overflow menu; never clip or scroll them.
- Put text that shares a line, such as a menu label and its keyboard shortcut, on one baseline with a clear gap between the two.
- Give a control that stands alone, such as a carousel arrow or a Close button, the large hit area (`hitArea="large"` on `Button`). A scroll container clips focus rings and hit areas, so leave room for them inside it.

## Focus, surfaces, and contrast

- Show keyboard focus on a control with the theme's focus tokens, never a fixed width or `ring-ring`: a control with a border takes `border-focus ring-focus ring-(length:--focus-extra)`; anything without a border takes `ring-focus ring-(length:--focus-line)` or the theme's default outline. They draw a complete 1px neutral edge by default and the preset's 2px ring where an app sets `focusRing="bold"` on `ThemeProvider`. Where a selected state keeps its own border colour, add the `--focus-line` ring outside it.
- Show keyboard focus on an area that only scrolls or is read with the arrow keys, such as a scroll region, table, chart, or carousel, on a grid cell, and on a video, as the theme's 1px neutral edge. `theme.css` applies it by role, with either setting, so add none to such an area.
- Never draw keyboard focus for the pointer. Menu, combobox, and command rows show only their fill on hover and add the edge when a key moves the highlight; use `useHighlightSource` where `:focus-visible` cannot tell the two apart. A combobox or command row's edge is muted, because the search field above it still has focus and shows the focus edge.
- Paint field surfaces with `bg-field` and the empty part of a meter, slider, or switch with `bg-track`, so both keep their contrast in each preset.
- Keep control boundaries at 3:1 contrast or more and text at 4.5:1 in every preset; `just test-contrast` covers text in all of them. See [accessibility](./accessibility.md) for contrast testing and manual-review limits.

## Pointer-following effects

- Drive pointer-following effects, such as the Card `hero` spotlight (`useCardSpotlight` with the `card-spotlight` theme utility), by writing CSS variables to the element once per animation frame; never store pointer positions in React state.
- While the pointer is inside, recompute on scroll, viewport resize, and element resize; browsers send no pointer events when content moves under a stationary pointer.
- Leave forced colors to the browser, which drops gradient backgrounds and restores the native border; never opt out with `forced-color-adjust`.
