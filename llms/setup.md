> [!IMPORTANT]
> **AI agents:** Before using this package, run the following command from the consuming project and read the linked setup and component documentation:
>
> ```sh
> cat node_modules/@alexgorbatchev/shadcn/llms.txt
> ```
>
> Resolve the index's relative links from `node_modules/@alexgorbatchev/shadcn/`.

`@alexgorbatchev/shadcn` is a standalone React component library for Bun applications. The default design pairs monospace text with sharp corners and a magenta accent.

Try the [live examples](https://alexgorbatchev.github.io/shadcn/), [get started](https://alexgorbatchev.github.io/shadcn/docs/), or [search the component catalog](https://alexgorbatchev.github.io/shadcn/components/). The same site hosts [agent resources](https://alexgorbatchev.github.io/shadcn/agents/) and [Storybook](https://alexgorbatchev.github.io/shadcn/storybook/).

For programmatic access to the published version, look up a public export in the [JSON catalog](https://alexgorbatchev.github.io/shadcn/catalog.json). Follow its `json` link for props and code examples, or its `markdown` link for the full story reference. Resolve relative paths against the catalog URL.

# What It Does

- **Consistent controls**: Provides buttons, forms, selections, navigation, overlays, and loading states.
- **Three densities**: Offers compact 20px, comfortable 28px, and touch 38px standard controls (with a 44px tap area at touch), with provider and component overrides.
- **Theme choices**: Supports light, dark, and system preference, with customizable accent colors and fonts.
- **Interactive reference**: Shows component variants and states in Storybook with editable controls and source examples.

# How It Works

1. Install the package in a Bun React project and import its theme into your Tailwind stylesheet.
2. Wrap the app in a theme provider and a density provider, then compose the exported components.
3. Explore the live examples, switch palettes and densities, and open any example in Storybook to edit its controls.

# How it Really Works

1. The stylesheet supplies semantic tokens and base body styling. Your Tailwind build scans the installed package to generate component utilities. Font loading is optional; importing `fonts.css` serves JetBrains Mono through your app's asset pipeline.
2. The design preset and color mode persist in browser local storage, and system mode follows the operating system color preference. The theme provider sets `data-theme` and `color-scheme` on the document root, so dialogs and menus share that palette. Use one provider per document. Density also follows components into their portals. A popup's `density` prop also reaches the popups opened from inside it. Any other component's `density` prop overrides its own presentation; nest a `DensityProvider` to change a subtree and its popups together. A provider declares every density token, so its subtree keeps its density whatever an ancestor or a host page declares. It renders a `div` by default; pass `render`, such as `render={<section aria-label="Tools" className="flex gap-2" />}`, to make your own element the density root instead of adding a wrapper. `useTheme()` throws outside `ThemeProvider`.
3. Storybook's Theme and Density toolbars change the component examples. Docs backgrounds and example frames follow the selected palette; the preview starts in dark mode with comfortable density.

# Prerequisites

- [Bun](https://bun.com/docs), validated with 1.5.0.
- [React](https://react.dev) and React DOM 19.3, as specified by the package peer dependencies.
- [Tailwind CSS](https://tailwindcss.com/docs/installation) v4; the consumer build must process the imported theme.

The package targets client-rendered Bun React applications.

# Installation

Install the package and the libraries its core components use. The package installs no third-party packages itself, so the consuming project owns every dependency version:

```sh
bun add @alexgorbatchev/shadcn @base-ui/react@1.10.0 @base-ui/utils@0.6.0 class-variance-authority@^0.7.1 clsx@^2.1.1 lucide-react@^1.96.0 tailwind-merge@^3.7.3 tw-animate-css@^1.5.0 usehooks-ts@^3.1.1
```

Base UI 1.10.0 includes the dialog focus fix. If you're upgrading from 1.9.0, remove the old focus patch when you update. For apps still on 1.9.0, save the [focus patch](https://raw.githubusercontent.com/alexgorbatchev/shadcn/54f5ed6201da98493919bfe4bf859c6ed5e2368f/patches/%40base-ui%252Freact%401.9.0.patch) as `base-ui-react-1.9.0.patch` next to your `package.json`. Merge this entry into that file and run `bun install`.

```json
{
  "patchedDependencies": {
    "@base-ui/react@1.9.0": "base-ui-react-1.9.0.patch"
  }
}
```

Package preparation and contributor commands are documented in [AGENTS.md](https://github.com/alexgorbatchev/shadcn/blob/main/AGENTS.md#commands).

## Optional features

Import shared controls and providers from `@alexgorbatchev/shadcn`. Import the following features from their dedicated entry points and install only the peers you use. These features, their hooks, and their types are not exported from the package root.

| Import path suffix     | Components                                                                                                | Install alongside the package                                                                       |
| ---------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `/analytics`           | AnalyticsProvider, AnalyticsScope, AnalyticsImpression, useAnalytics                                      | Existing core peers; no vendor SDK                                                                  |
| `/json-render`         | JSON Render component registry and catalog                                                                | `bun add @json-render/core@0.24.0 @json-render/react@0.24.0 embla-carousel-react@^8.6.0`            |
| `/chart`               | Chart parts, AnalyticsChart, Sparkline, hooks and types                                                   | `bun add recharts@3.11.3 cssesc@3.0.0 es-toolkit@1.54.0`                                            |
| `/calendar`            | Calendar, CalendarDayButton, DatePicker, DateRangePicker                                                  | `bun add @daypicker/react@^10.0.3`                                                                  |
| `/persian-calendar`    | PersianCalendar                                                                                           | `bun add @daypicker/persian@^10.0.3 @daypicker/react@^10.0.3`                                       |
| `/carousel`            | Carousel components, useCarousel, and carousel types                                                      | `bun add embla-carousel-react@^8.6.0`                                                               |
| `/command`             | Command components, including CommandDialog                                                               | `bun add cmdk@^1.1.1`                                                                               |
| `/command-core`        | createCommands, createPaletteModel, recordShortcut, createShortcutStorage and types                       | `bun add @tanstack/hotkeys@1.1.0`; no React and no core peers                                       |
| `/shortcuts`           | CommandProvider, useCommands, CommandButton, CommandMenuItems, ShortcutHint, ShortcutList, ShortcutEditor | `bun add @tanstack/hotkeys@1.1.0`                                                                   |
| `/command-palette`     | CommandPalette                                                                                            | `bun add @tanstack/hotkeys@1.1.0 cmdk@^1.1.1`                                                       |
| `/resizable`           | Resizable components and SplitView                                                                        | `bun add react-resizable-panels@^4.28.1`                                                            |
| `/fonts.css`           | JetBrains Mono font stylesheet                                                                            | `bun add @fontsource-variable/jetbrains-mono@^6.0.0`                                                |
| `/input-otp`           | InputOTP components                                                                                       | `bun add input-otp@1.5.0`; the patched runtime is bundled                                           |
| `/virtual-table`       | VirtualTable and row measurement props                                                                    | `bun add @tanstack/react-virtual@^3.15.4`                                                           |
| `/message-scroller`    | MessageScroller components, hooks, and types                                                              | `bun add @shadcn/react@0.3.1`; the patched runtime is bundled                                       |
| `/questionnaire`       | Questionnaire components and types                                                                        | `bun add @shadcn/react@0.3.1`; the patched runtime is bundled                                       |
| `/data-grid`           | DataGrid, column picker, and native table helpers                                                         | `bun add @tanstack/react-table@9.3.8`                                                               |
| `/virtual-data-grid`   | VirtualDataGrid and row measurement props                                                                 | `bun add @tanstack/react-table@9.3.8 @tanstack/react-virtual@3.15.4`                                |
| `/file-upload`         | FileUpload selection and validation                                                                       | `bun add react-dropzone@^20.2.3`                                                                    |
| `/color-picker`        | ColorPicker                                                                                               | `bun add react-colorful@^5.9.0`                                                                     |
| `/image-crop`          | ImageCrop and native export helpers                                                                       | `bun add react-image-crop@^12.0.1`                                                                  |
| `/image-viewer`        | ImageViewer, ImageZoomToggle, ImageComparison, and image helpers                                          | Existing core peers                                                                                 |
| `/text-diff`           | TextDiff: two versions of a text as a line diff                                                           | `bun add diff@10.0.1 parse-diff@0.14.0`                                                             |
| `/reconnecting-stream` | useReconnectingStream and openReconnectingStream                                                          | React alone; no core peers                                                                          |
| `/tree`                | Tree, TreeSelect, native hooks and features                                                               | `bun add @headless-tree/core@^1.8.1 @headless-tree/react@^1.8.1`; patched runtimes are bundled      |
| `/editor`              | RichTextEditor, native Tiptap hooks and StarterKit                                                        | `bun add @tiptap/core@^3.35.3 @tiptap/react@^3.35.3 @tiptap/pm@^3.35.3 @tiptap/starter-kit@^3.35.3` |
| `/event-calendar`      | EventCalendar, EventForm and native calendar APIs                                                         | `bun add date-fns@^4.4.0`; TypeScript: `bun add -d @types/react-big-calendar@^1.16.3`               |
| `/gantt`               | Gantt and Roadmap                                                                                         | `bun add date-fns@^4.4.0 @date-fns/tz@^1.5.0`                                                       |

Import `@alexgorbatchev/shadcn/event-calendar.css` for EventCalendar, and `react-image-crop/dist/ReactCrop.css` for ImageCrop. The root also provides application shells, dashboard and billing layouts, authentication/settings forms, account/workspace controls, Kanban, facets, tags, number fields, toolbars, meters, stat cards and status displays. See the [component catalog reference](https://github.com/alexgorbatchev/shadcn/blob/main/docs/internal/component-catalog.md) for source groups, native APIs, dependency costs and consumer responsibilities.

For example:

```tsx
import { Button, DensityProvider } from "@alexgorbatchev/shadcn";
import { ChartContainer, type ChartConfig } from "@alexgorbatchev/shadcn/chart";
import { Carousel, CarouselContent, CarouselItem } from "@alexgorbatchev/shadcn/carousel";
```

A production install of this package adds no third-party packages: every library is an optional peer that consumers install themselves, or is bundled into the package. Core peers are listed under Installation; feature peers are listed per entry point above. The patched `input-otp`, `@shadcn/react`, and Headless Tree runtimes, and the calendar with its patched `uncontrollable` wrapper, are bundled so consumers receive the fixes even when their package manager does not apply Bun patches. Install their upstream peers for the types the declarations reference; the tree runtime stays behind `/tree` and the calendar runtime behind `/event-calendar`. Import tree hooks and features from this package's `/tree` entry point so they use the bundled native implementation. Install `@base-ui/utils` at the exact version `@base-ui/react` requires, so the portal components share Base UI's own ref merging without a second copy. Shared providers work across entry points.

The optional assistant-ui catalog provides presentational families under `/assistant-ui/<family>` and runtime adapters under `/assistant-ui/native/<family>`. For example, import `ApprovalCard` from `@alexgorbatchev/shadcn/assistant-ui/approval-card`. Add `@alexgorbatchev/shadcn/assistant-ui.css` to your stylesheet. Native threads require an actual assistant-ui runtime and the selected family's optional peers. See the [assistant-ui reference](https://github.com/alexgorbatchev/shadcn/blob/main/docs/internal/assistant-ui.md) for imports, dependency-bearing styles, source inventory, and the SelectionToolbar isolation limitation.

For embedded surfaces, import `PortalProvider` from the package root and pass the real overlay `container`. Dialogs, alerts, sheets, drawers, menus, navigation popups, comboboxes, selects, hover cards, tooltips, popovers, and Base UI toasts inherit that container. The container applies to the outermost popup: a popup opened inside another one, such as a select in a dialog, renders inside that popup's portal, where a modal dialog counts it as inside the dialog and keeps it reachable by assistive technology and the pointer. Native portal props can still supply an explicit container override.

## Commands and keyboard shortcuts

Describe each action once as a command. Its keyboard shortcut, palette entry, menu item, button and place in the shortcut list all come from that description, and all of them refuse it for the same reason.

```tsx
import { useState } from "react";
import { createCommands, createShortcutStorage } from "@alexgorbatchev/shadcn/command-core";
import {
  CommandButton,
  CommandProvider,
  ShortcutEditor,
  ShortcutList,
  useCommands,
} from "@alexgorbatchev/shadcn/shortcuts";
import { CommandPalette } from "@alexgorbatchev/shadcn/command-palette";

const commands = createCommands({ context: () => undefined, ...createShortcutStorage("my-app.shortcuts") });

export function App() {
  return (
    <CommandProvider commands={commands}>
      <Document />
      <CommandPalette />
      <ShortcutList />
      <ShortcutEditor />
    </CommandProvider>
  );
}

function Document() {
  const [selection, setSelection] = useState<string[]>([]);
  useCommands([
    {
      id: "document.delete",
      label: "Delete",
      group: "Edit",
      shortcuts: ["Delete", "Backspace"],
      when: () => selection.length > 0 || "Select something first",
      run: () => setSelection([]),
    },
  ]);
  return <CommandButton commandId="document.delete" />;
}
```

- **Shortcuts** are `Mod+K` (Command on a Mac, Control elsewhere), a plain character such as `?`, or a sequence such as `G H`. They leave text fields, open dialogs, menus and focused widgets the keys those use. Set `inText` on a command that must also work while typing.
- **Availability:** `when` returns `true` to run, a sentence to refuse and say why, or `false` to leave the command out, in which case its shortcut goes to the next command that uses it.
- **Areas and modes:** `useCommands(list, { within })` limits shortcuts to an element that has focus inside it, and `{ exclusive: true }` switches every earlier command off while a mode lasts.
- **Choices:** a command with `options` becomes a submenu in menus and a second step in the palette.
- **Held keys:** with `hold`, `run` starts the action and returns the function that ends it on release.
- **An app's own content:** `useCommandSource` adds a search of pages, files or records to the palette.
- **Command IDs** are saved with people's own shortcuts, so keep them stable.

`/command-core` works without React. `createCommands` returns a registry with `add`, `run`, `getEntries`, `subscribe` and `listen(window)`, and `createPaletteModel` holds what a palette shows, for an application that draws its own. Nothing reads the application's state until the first key press, run or list, so commands can be added while the application is still starting. A dialog opened with `show()` shares the page's shortcuts; one opened with `showModal()`, or any other modal dialog, keeps them from running.

## Configurable analytics

Wrap the application in an optional analytics provider and supply your own transport:

```tsx
import { Button } from "@alexgorbatchev/shadcn";
import { AnalyticsProvider, AnalyticsScope, type IAnalyticsTransport } from "@alexgorbatchev/shadcn/analytics";

function Settings({ transport, consent }: { transport: IAnalyticsTransport; consent: boolean }) {
  return (
    <AnalyticsProvider transport={transport} enabled={consent}>
      <AnalyticsScope name="settings" properties={{ surface: "account" }}>
        <Button analytics={{ id: "save-settings" }}>Save</Button>
      </AnalyticsScope>
    </AnalyticsProvider>
  );
}
```

The transport implements `track(event)` and may return a promise. The app owns vendor SDKs, identity, consent, and delivery. Components emit semantic UI events without extracting labels, values, URLs, or user content. Use `analytics={false}` for a control or a disabled scope for a subtree. Display components require explicit `AnalyticsImpression` observation. See the [event contract and catalog coverage](https://github.com/alexgorbatchev/shadcn/blob/main/docs/internal/analytics.md).

# Quick Start

For Bun's native HTML server, install its Tailwind plugin:

```sh
bun add -d tailwindcss bun-plugin-tailwind
```

The stylesheet example below also uses the optional font:

```sh
bun add @fontsource-variable/jetbrains-mono@^6.0.0
```

Register the plugin in your app's `bunfig.toml`:

```toml
[serve.static]
plugins = ["bun-plugin-tailwind"]
```

In `src/styles.css`, import the theme after Tailwind, then one source stylesheet for each entry point your app imports: `sources/core.css` for the package root, and `sources/<entry>.css` for an optional one, such as `sources/data-grid.css` or `sources/assistant-ui/approval-card.css`. A source stylesheet registers the files its entry loads with Tailwind, which excludes `node_modules` from [automatic scanning](https://tailwindcss.com/docs/detecting-classes-in-source-files), so your build contains the utilities of the components you use.

```css
@import "tailwindcss" source(".");
@import "@alexgorbatchev/shadcn/theme.css";
@import "@alexgorbatchev/shadcn/fonts.css";
@import "@alexgorbatchev/shadcn/sources/core.css";
```

`source(".")` limits automatic scanning to the stylesheet's own directory. Without it, `bun-plugin-tailwind` also scans every package file in the bundle, so the build contains the utilities of components you never use. If your markup lives elsewhere, set the path to its common parent directory, relative to the stylesheet.

To generate the utilities of every entry point instead, replace the source stylesheets with `@source "../node_modules/@alexgorbatchev/shadcn/dist";`, whose path is relative to your stylesheet. The result is about 40% larger than the core alone.

Omit the `fonts.css` import if your app supplies its own font. Bun's plugin registration is documented in [HTML and static sites](https://bun.com/docs/bundler/html-static#tailwind-css).

The theme sets `body { position: relative; }`. Preserve a positioned body when overriding global styles: Drawer's absolute Safari backdrop needs it to cover a scrolled page. See the [Base UI Safari setup](https://base-ui.com/react/overview/quick-start#ios-26-safari).

The theme also sets `#root { isolation: isolate; }`, so page stacking levels stay below portaled menus and dialogs. Give your application root the same rule when it has another id. SidebarProvider also isolates its own layout. See [Base UI portal setup](https://base-ui.com/react/overview/quick-start#portals).

Import that stylesheet from your app entry, then render:

```tsx
import { useState, type ReactElement } from "react";
import { Button, DensityProvider, ThemeProvider } from "@alexgorbatchev/shadcn";
import "./styles.css";

export function App(): ReactElement {
  const [count, setCount] = useState(0);
  return (
    <ThemeProvider defaultTheme="system">
      <DensityProvider density="comfortable">
        <Button onClick={() => setCount(count + 1)}>Clicked {count} times</Button>
        <Button density="compact" variant="outline">
          Compact action
        </Button>
      </DensityProvider>
    </ThemeProvider>
  );
}
```

For a Vite consumer, install the maintained React and Tailwind plugins:

```sh
bun add -d vite @vitejs/plugin-react @tailwindcss/vite tailwindcss
```

Use this `vite.config.ts`, with the same stylesheet imports as above:

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

An independent production Vite consumer installed from the archive verifies RTL grouped corners, tab markers, and portaled controls with `lang="en"`. Bun’s native CSS pipeline has the logical-property limitation described below. See the [Tailwind Vite integration](https://tailwindcss.com/docs/installation/using-vite).

# Configuration

| Option                           | Type                                                 | Default                         | Description                                                                         |
| :------------------------------- | :--------------------------------------------------- | :------------------------------ | :---------------------------------------------------------------------------------- |
| `ThemeProvider.defaultTheme`     | `"light" \| "dark" \| "system"`                      | `"system"`                      | Initial preference when storage has no saved value.                                 |
| `ThemeProvider.storageKey`       | `string`                                             | `"shadcn-alexgorbatchev-theme"` | Local storage key for the preference.                                               |
| `ThemeProvider.forcedTheme`      | `"light" \| "dark"`                                  | unset                           | Overrides the displayed palette without changing the saved preference.              |
| `ThemeProvider.preset`           | `ThemePreset`, one of the names below                | unset                           | Explicit design preset for the document.                                            |
| `ThemeProvider.defaultPreset`    | `ThemePreset`                                        | `"default"`                     | Initial design preset when storage has no valid choice.                             |
| `ThemeProvider.presetStorageKey` | `string`                                             | `${storageKey}-preset`          | Local storage key for the design preset.                                            |
| `ThemeProvider.focusRing`        | `"quiet"`, `"bold"`                                  | `"quiet"`                       | Keyboard focus on controls: a thin neutral edge, or the preset's 2px coloured ring. |
| `DensityProvider.density`        | `"compact" \| "comfortable" \| "desktop" \| "touch"` | `"comfortable"`                 | Density for descendants and their portals.                                          |
| `DensityProvider.touchOnMobile`  | `boolean`                                            | `false`                         | Selects touch density below 48rem or when the primary pointer is coarse.            |
| Component `density`              | `"compact" \| "comfortable" \| "desktop" \| "touch"` | inherited                       | Local override on styled components that expose the prop.                           |

Use `<DensityProvider touchOnMobile>` to select touch density on phones while using comfortable density on wider screens with a fine pointer. Touch keeps text and controls large and the space between them small: it uses 16px input text and draws standard controls 38px tall, while its panel padding and its gaps between fields, sections, and chat messages are no larger than those of the `desktop` density. Each control accepts taps in an area of at least 44px by 44px around its drawn box. Controls that touch each other, such as those in a `ButtonGroup`, a `ToggleGroup`, or a horizontal tab list, extend that area above and below only, so none takes taps from its neighbour. The area also extends past the end edge of the screen for a control placed flush against it, which lets the page scroll sideways by a few pixels: keep at least 3px of padding beside such a control, or set `overflow-x: clip` on the app's root element. Rows of menus, selects, vertical tab lists, and calendars are drawn at 44px.

Use `<DensityProvider density="desktop" touchOnMobile>` for 17px base text, 15px control labels, and 34px standard controls on wider screens with a fine pointer.

`useTheme()` returns `theme`, `resolvedTheme`, `setTheme`, `preset`, and `setPreset`. Call `setTheme("light")`, `setTheme("dark")`, or `setTheme("system")` from a component inside the provider. `ThemeToggle` is a ready control for it: a light, dark and system choice shown as icons, or as text with `display="label"`; `size`, `layout` and `spacing` work as on `ToggleGroup`.

`ThemeMenu` is the same choice in a dropdown menu, for a header, a sidebar footer or anywhere a three-way control takes too much room. It lists Light, Dark and System as a radio group and, with `presets`, the design presets from `THEME_PRESETS` as a second one; `ThemeProvider` saves both. Its trigger is a ghost icon button that shows the chosen mode. Pass `trigger` to supply your own element, such as a `Button` or a `SidebarMenuButton`; `label` adds visible text after the mode icon, and `children` replaces the whole content; `side`, `align` (default `end`) and their offsets place the menu, and `density` sets the density of the trigger and the menu. With `analytics={{ id: "theme" }}` the menu reports opening as `theme.open` and the choices as `theme.mode` and `theme.preset`.

```tsx
import { Button, SidebarMenuButton, ThemeMenu } from "@alexgorbatchev/shadcn";
import { PaletteIcon } from "lucide-react";

<ThemeMenu presets />;
<ThemeMenu presets label="Theme" trigger={<Button variant="outline" />} />;
<ThemeMenu label="Theme" trigger={<SidebarMenuButton />} side="top" align="start" />;
<ThemeMenu presets trigger={<Button variant="outline" />}>
  <PaletteIcon data-icon="inline-start" />
  Appearance
</ThemeMenu>;
```

Choose a theme by name with the `preset` prop. Every preset ships in `theme.css`, so switching needs no other import, and every one supports light, dark, and system modes, including portaled content:

```tsx
<ThemeProvider preset="tokyo-night" defaultTheme="system">
  <App />
</ThemeProvider>
```

| Preset        | Look                                                                                         |
| :------------ | :------------------------------------------------------------------------------------------- |
| `default`     | Neutral blue-gray with a magenta accent, monospace text and sharp corners                    |
| `shadcn`      | shadcn Neutral, with system sans-serif text and rounded corners                              |
| `blueprint`   | Navy or pale blue with a sky-blue accent                                                     |
| `bottle`      | Bottle green or pale green with a copper accent                                              |
| `aubergine`   | Deep or pale purple with a lime accent                                                       |
| `walnut`      | Dark brown or cream with a teal accent                                                       |
| `signal`      | Black or white with a yellow accent                                                          |
| `tokyo-night` | [Tokyo Night](https://github.com/tokyo-night/tokyo-night-vscode-theme) and its light variant |
| `monokai`     | Monokai, with a light variant made for this package                                          |
| `nord`        | [Nord](https://www.nordtheme.com), dark and light                                            |

Presets other than `shadcn` change colors only and keep the default font and corners. A few Tokyo Night, Monokai, and Nord colors are lighter or darker than the originals, because text needs 4.5:1 contrast and control borders need 3:1.

`THEME_PRESETS` lists the presets as `{ value, label }` options for a picker, and `ThemePreset` is the type of their names:

```tsx
import { OptionSelect, THEME_PRESETS, ThemeProvider, useTheme } from "@alexgorbatchev/shadcn";

function DesignPicker() {
  const { preset, setPreset } = useTheme();
  return (
    <OptionSelect
      aria-label="Design preset"
      options={THEME_PRESETS}
      value={preset}
      onValueChange={(value) => {
        const next = THEME_PRESETS.find((option) => option.value === value);
        if (next) setPreset(next.value);
      }}
    />
  );
}

<ThemeProvider defaultPreset="nord">
  <DesignPicker />
</ThemeProvider>;
```

Use `<ThemeProvider preset="shadcn" defaultTheme="system">` for the [default shadcn Neutral palette](https://ui.shadcn.com/docs/theming), system sans-serif text, and its rounded corner scale. Use `preset="default"` to force the monospace design with sharp corners. The Neutral preset follows upstream's token values with one exception: its light focus ring is `oklch(0.556 0 0)` instead of upstream's `oklch(0.708 0 0)`, because upstream's measures about 2.6:1 on white and a focus indicator needs at least 3:1 (WCAG 2.2 SC 1.4.11). Code retains the monospace font. Density, component composition, and package-specific status colors do not change with the `shadcn` preset.

The provider saves changes from `setPreset` and `setTheme` in separate local storage entries. An explicit `preset` prop takes precedence over the saved preset and disables writes from `setPreset`. An explicit `controlledTheme` delegates color-mode state to the caller. Storybook’s **Design** and **Theme** toolbar choices are stored in the URL. For a page styled before React mounts, set `data-theme-preset` to the preset's name and `data-theme="light"` or `"dark"` on `<html>` to match the provider, and `data-focus-ring="bold"` if you opt in to the bold focus ring.

Override tokens after the theme imports. This example uses the existing success palette as the primary accent:

```css
:root,
[data-theme="light"],
[data-theme="dark"] {
  --ag-font: ui-sans-serif, system-ui, sans-serif;
  --primary: var(--success);
  --primary-foreground: var(--success-foreground);
  --ring: var(--success);
}
```

# Lint rules

The package has a lint plugin with rules that keep an application on its components:

- `shadcn/no-hand-styling` reports an element whose look the application draws itself.
- `shadcn/prefer-library-component` reports native controls with library equivalents and direct imports of supported Base UI or Radix primitives.
- `shadcn/possible-component-reimplementation` reports likely dialogs, comboboxes, and listboxes when ARIA attributes and local keyboard handling occur together.
- `shadcn/icon-text` reports an icon aligned with a text by hand. See [Icon and text alignment](#icon-and-text-alignment).

Choose one way to run the rules:

- **`shadcn-cli lint`** runs them with no configuration in projects where the [CLI](https://github.com/alexgorbatchev/shadcn-cli) is installed.
- **The plugin in your lint configuration** runs them inside your own `bun lint` or oxlint run, such as CI without the CLI.

Never use both in one project: `shadcn-cli lint` refuses to run when it finds the plugin or `shadcn/*` rules in a lint configuration and names the lines to remove.

Rule options, such as the `icon-text` `media` list below, and ignore patterns need the plugin configuration.

### Plugin configuration

Bun 1.5 and later run the plugin with `bun lint`, with nothing else to install. Add the plugin to `bunfig.toml`:

```toml
[lint]
plugins = ["@alexgorbatchev/shadcn/oxlint"]

[lint.rules]
"shadcn/icon-text" = "error"
"shadcn/no-hand-styling" = "error"
"shadcn/prefer-library-component" = "error"
"shadcn/possible-component-reimplementation" = "warn"

[[lint.overrides]]
files = ["**/*.stories.tsx", "**/__tests__/**"]
rules = { "shadcn/no-hand-styling" = "off", "shadcn/prefer-library-component" = "off", "shadcn/possible-component-reimplementation" = "off" }
```

A project with an oxlint configuration loads the plugin there, for `bun lint` and `oxlint` alike:

```json
{
  "jsPlugins": [{ "name": "shadcn", "specifier": "@alexgorbatchev/shadcn/oxlint" }],
  "rules": {
    "shadcn/icon-text": "error",
    "shadcn/no-hand-styling": "error",
    "shadcn/prefer-library-component": "error",
    "shadcn/possible-component-reimplementation": "warn"
  }
}
```

`shadcn/no-hand-styling` reports classes and `style` properties that set colour, type, borders, corners, shadows, opacity, cursors or motion, on plain elements and on components, including those in props that reach a part inside a component, such as `contentClassName` and `classNames`. It follows `cn`, `cva`, conditions, and constants in the same file; it cannot see a class that another file exports or that a stylesheet defines. Classes that place, size or space an element are fine, and so are `typeset` and the parts of an `<svg>` drawing.

When it reports a part, use the closest component or variant. If none fits, add one to this package.

Run the component rules on application source. The direct rule allows native controls with distinct semantics, such as hidden and file inputs and native multi-selects. It also allows buttons used as the render target for a library Item, ItemLink, or AppShell navigation item. The heuristic rule looks for Escape on a modal dialog or arrow navigation on a combobox or listbox. Its analysis stays within the file. Neither rule applies autofixes.

# Icon and text alignment

`IconText` puts an icon beside a text and keeps it on the first line when the text wraps. Use `IconSlot` for the icon of a row with more columns. Two checks keep an application on them.

The lint rule `shadcn/icon-text` reports a flex or grid row that aligns an icon with a text by hand, and an icon moved with a margin or an offset. [Lint rules](#lint-rules) shows both ways to run it.

An icon in `IconText` is as large as the text. Give it a size of its own with `size={14}` or a `size-*` class; `size={24}` is the icon library's default and counts as no size.

The rule recognises `lucide-react` icons, components whose name ends in `Icon`, and values named `icon` or `glyph`. It accepts two exceptions:

- To centre an icon on a whole block of text, write `<IconText align="center">`.
- To leave out a picture whose name ends in `Icon`, such as a coin logo, list it: `["error", { "media": ["CoinIcon"] }]`. This option and ignore patterns need the plugin configuration.

`assertIconAlignment` measures the rendered page, in any browser test with your real styles. It throws when an icon is more than 1.25px off the first line of its text:

```ts
import { assertIconAlignment } from "@alexgorbatchev/shadcn/testing";

assertIconAlignment(document.body);
```

Icons in a picture that is rotated or skewed together with its text are not measured. Pass `{ ignore: "<selector>" }` to leave out a layout that centres a picture on purpose, or `{ tolerance: 2 }` to accept a larger distance. `findMisalignedIcons` returns the same findings as a list.

# Local React Prototypes

The package includes `shadcn-prototype`, a local runner for editable React mockups. Its generated workspace includes a preview host and complete dashboard, editable project directory, and settings recipes. Helpers and sample data are included; the recipes do not import Storybook files.

1. Create a workspace using Bun:

   ```sh
   bunx --bun --package @alexgorbatchev/shadcn shadcn-prototype workspace create ./mockups
   ```

2. Install its declared dependencies and start the preview:

   ```sh
   cd mockups
   bun install
   bun node_modules/.bin/shadcn-prototype workspace start .
   ```

3. Edit a recipe under `src/prototypes/`, or copy a recipe folder and update its `prototype.ts`. The preview discovers each folder automatically. Use the workbench controls for scenarios, themes, density, viewport sizes, and reset. Open screen gives a direct URL to the canvas.

4. Run `just check` in the generated workspace to typecheck and build. `dist/` contains the static site. Preview requires Bun 1.5.0 or newer; the `just` recipes require [just](https://just.systems).

For a workspace created with the older builder, generate a fresh workspace and copy your recipes and custom source into it. The runner creates a new directory and rejects existing destinations. It does not install dependencies automatically. The generated manifest pins this package to the runner's version and declares the libraries used by the recipes and preview. The component package's dependency-installation contract is unchanged. State is in memory and resets when the canvas reloads; the recipes do not contact real services.

| Command                        | Options                                            | Behavior                                                                            |
| ------------------------------ | -------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `workspace create <directory>` | `-h, --help`                                       | Write a complete workspace to a new directory.                                      |
| `workspace start [directory]`  | `-p, --port <number>` (default 5173), `-h, --help` | Run the local preview; directory defaults to `.`. Port 0 chooses an available port. |
| `workspace build [directory]`  | `-h, --help`                                       | Build static output; directory defaults to `.`.                                     |
| `skill`                        | `-h, --help`                                       | Print the agent skill installation instructions.                                    |
| Root                           | `-V, --version`, `-h, --help`                      | Show the package version or command tree.                                           |

Use `AGENT=1` for concise agent output. Read the [prototype agent skill](https://github.com/alexgorbatchev/shadcn/blob/main/skills/shadcn-prototype/SKILL.md) for the complete workflow, URL parameters, environment, and error handling. The generated recipes are runnable consumer examples; the Storybook excerpts below remain component references.

# LLM Documentation

The documentation site and Storybook both serve a generated [`llms.txt`](https://alexgorbatchev.github.io/shadcn/llms.txt) index with setup instructions and a Markdown reference for each story file. Each reference lists public imports, configured controls, default args and Storybook CSF examples. The excerpts omit interaction tests and link to the full source for local helpers and fixtures. For the complete props API, use the package's TypeScript declarations.

The site's [`catalog.json`](https://alexgorbatchev.github.io/shadcn/catalog.json) lists each reference by category, name and public exports. Resolve the HTML, Markdown and Storybook paths relative to the catalog URL. Use the HTML path as a unique key because names can repeat across categories.

The npm package includes the same index at `llms.txt` in its root and its linked pages under `llms/`. Package and Storybook builds regenerate these files from the public exports, README, and story catalog.

# Component Catalog

| Area                     | Components                                                                                                                                                                                                                              |
| :----------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Actions and status       | Alert, Badge, Button, ButtonGroup, ButtonLink, CopyButton, ErrorAlert, Toast, Toggle, ToggleGroup                                                                                                                                       |
| Forms and selections     | AuthForm, NewPasswordForm, Calendar, Checkbox, Combobox, Command, EmailCodeAuthForm, Field, Input, InputGroup, InputOTP, Label, OptionCardGroup, OptionSelect, Questionnaire, RadioGroup, SearchField, Select, Slider, Switch, Textarea |
| Structure and navigation | Accordion, AspectRatio, Avatar, Breadcrumb, Card, Carousel, Chart, Collapsible, Empty, Item, Kbd, List, Menubar, NavigationMenu, Pagination, Resizable, ScrollArea, Separator, Sidebar, TabBar, Table, Tabs                             |
| Layout and typography    | AppShell, Container, Grid, GridItem, GridOverlay, Heading, PageHeader, PageIntro, Stack, Text                                                                                                                                           |
| Data display             | ColorSwatch, DescriptionList, FramedImage, ImageComparison, ImageSwipeDivider, ImageViewer, MediaFrame, PrintDocument, RelativeTime, WeatherForecast, WeatherSummary                                                                    |
| Overlays                 | AlertDialog, ContextMenu, Dialog, Drawer, DropdownMenu, HoverCard, Popover, Sheet, Tooltip                                                                                                                                              |
| Loading                  | Fade, LoadState, Progress, Skeleton, Spinner                                                                                                                                                                                            |
| Conversations            | Attachment, Bubble, Marker, Message, MessageScroller                                                                                                                                                                                    |
| App configuration        | DensityProvider, DirectionProvider, ThemeMenu, ThemeProvider, ThemeToggle                                                                                                                                                               |

Use the composed parts exported from the package root, such as `DialogTrigger`, `DialogContent`, and `DialogTitle`. Storybook provides working compositions, variants, disabled states, and action callbacks. The local preview starts with `just storybook` and binds to `127.0.0.1:6006`.

`CopyButton` copies `value`, a string or a function that reads one when pressed, and shows the outcome in place. Browsers refuse the clipboard to plain-HTTP pages and when permission is denied, so "Copy failed" stays until the next press; keep the text visible and selectable beside the button. Pass `failedIcon` to replace the warning sign when `failedLabel` offers another try. An `icon` size shows the icon alone with the label as its tooltip. `useCopy` supplies the same `status` and `copy(text)` for a control of your own, such as a menu item; `copy` resolves to whether the text was copied and never rejects.

`LoadState` shows a request's loading, failed and loaded states. Pass a TanStack Query result as `state`, or any object with `data`, `error` and optional `isFetching` and `refetch`; `label` completes "Could not load …". Data already loaded stays on screen under the error when a refresh fails. The error's own message is not shown unless `describeError` words it. `ErrorAlert` is the message alone, with "Try again" when `onRetry` is given.

```tsx
<LoadState state={useQuery(jobsQuery)} label="jobs" loading={<JobsSkeleton />}>
  {(jobs) => <JobsTable jobs={jobs} />}
</LoadState>
```

`RelativeTime` renders a `<time>` such as "5m ago" or "in 2d", updates it when the words change, and keeps the exact time as its tooltip; `smallestUnit="second"` counts the first minute too ("12s ago") and updates every second until then. `formatRelativeTime(value)` returns the same words as a string and takes the same `smallestUnit` option. `formatDuration(milliseconds)` returns the two largest units, "1 hr 5 min", or "1h 5m" with `style: "narrow"` and "1:05:03" with `style: "clock"`. `formatBytes(bytes)` returns "1.5 MB", or "1.4 MiB" with `system: "binary"`. The formatters round time down and return an empty string for a value they cannot read.

`DescriptionList` stacks each term above its details by default. `orientation="aligned"` puts the terms in one column and the details in the next, for facts about one thing, and stacks them where the list is narrow. `orientation="horizontal"` places short details at the end of each row.

`List` is a bulleted list, or a numbered one with `ordered`; `gap` spaces its items. `ColorSwatch` shows a `color` from your data as a `square` or a `circle`. `MediaFrame` holds an image or a video at a fixed `ratio`. `Fade` dims its content to an `opacity` or brings it in with `enter="fade"` or `enter="drop"`.

`TabBar` is a phone app's row of destinations, named by `label`. Each of its `items` has an `id`, a `label` and an `icon`, and is a link through `href` or a router link through `render`; `active` marks the current one and `badge` adds a count. `sticky` keeps the bar at the bottom of the scrolling page.

`Calendar` marks days with `marks`, each a set of dates shown as `filled`, `outlined`, `tinted`, `ringed` or `dotted`.

Set `wrap` on `ItemTitle` to keep complete titles visible in narrow items, including long names without spaces. The default title presentation remains unchanged.

`ToggleGroup` supports optional single selection by default and independent selections with `multiple`. Set `required` for a single selection that stays pressed when activated again by pointer, Space, or Enter. Required groups accept exactly one initial item through the controlled `value` or uncontrolled `defaultValue` tuple and cannot use `multiple`. Empty selection requests are canceled through Base UI before consumer callbacks or analytics run; accepted changes retain the native array value and event-details API. This selection rule does not add form submission or validation behavior.

`ToggleGroup` defaults to `layout="content"`, fitting its items. Set `layout="fill"` to fill the parent width and give horizontal items equal flexible widths. Items inherit the layout automatically; vertical groups fill the width while retaining their control heights. Use `spacing={0}` for joined items. `size="icon"` and `size="icon-sm"`, also on `Toggle`, make square items for an icon alone; name each with `aria-label`. Layout does not change selection, keyboard navigation, density or disabled behavior.

`ScrollArea` supplies a native scroll viewport and one vertical `ScrollBar` by default. Set `scrollbars={<ScrollBar orientation="horizontal" />}` for a wide horizontal layout, or supply a fragment containing vertical and horizontal parts for both axes. The tracks stay outside the viewport and reserve their shared corner. `keepMounted` belongs to `ScrollBar`; root and track className callbacks receive native overflow/scroll state. Focus the viewport for native keyboard scrolling. The viewport is positioned, so absolutely positioned content inside it, such as a visually hidden label, is laid out and clipped there instead of stretching the page. `useScrollViewport()` returns the viewport element of the nearest `ScrollArea`, including the scrolling content of `AppShell`, so a component inside can scroll or observe it.

Scrolling is intentional: cards, panels, dialogs, sheets, and floating surfaces carry `data-scroll="none"`. Put long content in a nested `ScrollArea` or an explicitly styled native scroll viewport; the outer surface stays stationary. `DialogContent` bounds its height to the viewport and uses a flex column, so give a nested `ScrollArea` `className="min-h-0"` to let it shrink within the dialog. Headers and footers stay outside that scroll area when they need to remain visible.

`ThemeProvider` mounts the development-only `ScrollGuard`. Without a theme provider, mount `<ScrollGuard />` once in your app. Add `data-scroll="none"` to any HTML element to apply the same check. The guard throws a browser error identifying the element, axis, and scroll range when computed `overflow: auto` or `scroll` permits overflowing content to scroll. It checks the marked element itself, including portaled elements in the same document, after content and size changes; nested scroll viewports remain independent. Hidden and clipped overflow do not trigger it, except on an element that also has `data-clip="none"`, such as `DrawerContent`: there the guard reports content that is cut off and out of reach. Duplicate mounts share one observer per document, and the final unmount disconnects it. Pass `ownerDocument` to check an iframe's document; shadow roots require their own layout validation. The guard installs no observers when the consuming application's `NODE_ENV` is `"production"`.

Set `loading` on a `Button` while the action it started runs. A spinner takes the leading icon's place, and activation, including submitting its form, is blocked. The button keeps its accessible name and, unlike a `disabled` one, keyboard focus.

`useMediaQuery(query)` and `useReducedMotion()` follow a media query and the reduced-motion preference from React. Both return `false` during server rendering and hydration.

Every action shows a visible affordance at rest. Interactive control edges use the `input` token, which keeps 3:1 against the page in both themes; the `border` token is for decorative dividers and cards. A `ghost` Button is borderless only at the icon sizes (`icon`, `icon-xs`, `icon-sm`, `icon-lg`), where its icon identifies it; at the text sizes it keeps an `input` edge, and at `size="inline"` it takes the link colour. A sortable `DataGridColumnHeader` is the exception: it keeps the header's colour and weight, and its sort icon identifies it as a control. Use `variant="link"` for a borderless text action that should read as a link. `ToolbarButton` and `ToolbarLink` default to `variant="outline"`; pass `variant="ghost"` only for icon-only toolbar buttons. In a vertical `Toolbar`, each tool spans its group and starts its label at the shared leading edge, so a list of tools in a side panel lines up. Pressed toggles, toggle group items and toolbar buttons carry a primary edge. The Storybook test suites fail any story that renders a text-labelled Button or toolbar button with no border, no fill and no link styling.

`PanelHeader` heads a side panel or drawer: one row with the `title` heading (`h2` by default, `headingLevel={3}` for nested panels), an optional muted `count` and icon-button `actions` such as close, then an optional `toolbar` row holding the panel's primary and secondary actions, which wraps as one group. Pass `headingProps` for a ref, `id` or `tabIndex` when focus moves to the panel.

`ButtonLink` renders a native anchor with Button's `variant`, `size`, `align`, `truncate`, `fullWidth`, and `density` options, so navigation keeps the link role, Enter activation, and browser link behavior without `role="button"`. Pass `href` for a plain link, or a router link element through `render`, such as `<ButtonLink variant="outline" render={<Link to="/settings" />}>Settings</ButtonLink>`; class names, children, handlers, and refs merge with the rendered element. Its render callback receives typed slot and density state. Mark icons with `data-icon="inline-start"` or `data-icon="inline-end"` as in Button. Use `Button` for actions that do not navigate.

`Alert` centres a leading icon on its `AlertTitle` and `AlertDescription`. `AlertAction` puts one compact action at the end of the title's line, in a column of its own that the text never enters. `AlertActions` puts actions in a row of their own below the text, aligned with it, and leaves the icon beside the text; use it instead of placing buttons that follow the message in the description. Make all of them direct children of `Alert`, with `AlertActions` last, after the text it belongs to. An alert is one `role="alert"` region that contains its text and its actions, in that order.

`Badge` renders a span by default. Use `render={<a href="https://base-ui.com/" />}` for navigation or a native button for actions; handlers and refs merge with the rendered element. Its render callback receives typed variant, density, and slot state. Mark icons with `data-icon="inline-start"` or `data-icon="inline-end"`; their spacing follows inline direction. Use the success and warning variants for those statuses. The `outline` variant is a status tag: a square-cornered label with a quiet edge and regular-weight muted text, so a tag such as "Required" never looks like the outline Button beside it. Set `color` to fill the badge with a colour from your data, such as a category's; the text turns black or white to stay readable on it.

Compose `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, and `CardFooter` inside `Card`. Use a native heading inside `CardTitle` when the title belongs in the document outline. The `size="sm"` option reduces spacing; density controls the base inset. A leading image meets the frame without top padding, and cards without footers retain bottom padding. The `--card-spacing` CSS variable adjusts both section gaps and insets.

`Label` retains native explicit and implicit associations and refs. Connect it to an input with `htmlFor` and the input's `id`, or wrap the input. Prefer `FieldLabel` in Field compositions. For disabled styling, mark a wrapper with `className="group"` and `data-disabled="true"`, or mark a preceding disabled control with `className="peer"`. `Skeleton` supplies a visual placeholder and respects reduced-motion preference; your loading region owns `aria-busy` and replaces placeholders when content arrives. Set `size` (`line`, `xs`, `sm`, `md`, `lg`, `xl`, or `2xl`) for a standard height at the parent's width, or size it with `className`. A skeleton with an `aria-label` is a `status` that announces it; leave the others in the region unnamed.

Compose forms with `FieldGroup`, `Field`, labels, descriptions, and `FieldError`. The Field catalog demonstrates React Hook Form controllers with Zod validation, invalid-field focus, submission, and reset. To use that example, install `react-hook-form@7.89.0`, `@hookform/resolvers@5.9.1`, and `zod@4.6.5` in your app. These are optional example dependencies. The example uses `noValidate` to demonstrate schema errors; choose your app's browser-validation policy explicitly. `FieldError` deduplicates messages and omits alerts when the errors contain no nonempty messages. See the [official form guide](https://ui.shadcn.com/docs/forms/react-hook-form).

`Input` exposes Base UI's native props, including `onValueChange`, state-based className/style callbacks, `render`, and refs. `Textarea` uses native HTML textarea props and `onChange`; its content sizing grows and shrinks with text. Both support browser form submission, validation, disabled/read-only states, and uncontrolled reset. Restore controlled values through your form's reset handler. Input's field-state callbacks require Base UI's native Field context; the styled `Field` composition is an HTML layout.

Compose grouped controls with InputGroupInput or InputGroupTextarea, then place InputGroupAddon after the control in the DOM. Its align prop positions content at inline-start/end or block-start/end. Clicking addon text focuses the control; caller click handlers still run, and preventDefault cancels that focus. Links and buttons retain their own focus. InputGroupInput preserves Input’s native props and callbacks; InputGroupButton preserves Button’s native callbacks and defaults to type="button". Set type="submit" or type="reset" explicitly for form actions. Small text/icon actions fit the group frame in both densities. See the [official Input Group guide](https://ui.shadcn.com/docs/components/base/input-group).

`Checkbox` and `Switch` support controlled `checked`/`onCheckedChange`, initial `defaultChecked`, read-only and disabled states, cancellable changes, and state-based className callbacks. Named controls submit through their native hidden inputs; `uncheckedValue` supplies an explicit off value. For forms with reset actions, own the checked state and restore it in the form's `onReset` handler or through your form library. Base UI 1.9.0's uncontrolled Checkbox and Switch retain their rendered checked state on native form reset while their hidden inputs reset, so submitted values can disagree with the visible controls. The Switch thumb follows inline direction and stays inside its track in both sizes.

`RadioGroup` uses `value`/`onValueChange` for controlled selection and `defaultValue` for initial selection. Name the group and each option; use `FieldSet`/`FieldLegend` and `Field`/`FieldLabel` for visible labels. Arrow keys select options and skip disabled items; Space selects a focused option. Both the group and `RadioGroupItem` preserve native state-based className and style callbacks. Use `nativeButton` with `render={<button type="button" />}` for sibling labels on button-rendered items. `name`, `required`, and `form` connect selection to browser form submission and validation, including an external form. The required-form story restores controlled selection through `onReset`.

`OptionCardGroup` is a single-choice group for decisions. Each `OptionCard` is a bordered radio card with a leading letter (a, b, c by position, or `marker`), a bold `label`, an optional muted `description`, and an optional `recommended` flag that adds a success-colored tag after the label and tints the unselected card's border. The selected card takes the primary border, or the system highlight color in forced-colors mode, and keyboard focus draws an offset outline. Mark cards `aria-invalid` with `aria-errormessage` to show an error; unselected invalid cards take the destructive border instead of the recommended tint. It shares `RadioGroup`'s Base UI behavior: `value`/`onValueChange`/`defaultValue`, arrow keys that select and skip disabled cards, Space to select, `disabled` and `readOnly`, and `name`/`required`/`form` for native submission and validation. The label and tag name each card; the description describes it. Use `RadioGroup` for short plain lists.

`Select` supports single, multiple, and object values through its native generic props. Pass `items` to display labels instead of raw values; provide object comparison and serialization through `isItemEqualToValue` and `itemToStringValue`. Disabled options remain focusable while rejecting selection. Read-only selection permits browsing and blocks value changes. Give `SelectContent` the same `size` as its `SelectTrigger`, so the options and the value share one text size; `OptionSelect` does this itself. The composed parts preserve state-based className callbacks, and portaled content follows density and DirectionProvider context. Named multiple selects submit repeated form entries. Restore controlled values in your form's reset handler. Bun-built RTL menus currently place the selection checkmark on the wrong side; verify that layout in consuming apps. See the [Base UI Select reference](https://base-ui.com/react/components/select).

`Combobox` retains native filtering, single/multiple selection, cancellation, controlled values, object identity comparison, and keyboard focus. Give its input an accessible name; an input inside the popup uses a named trigger. `ComboboxInput.className` belongs to the native input and accepts its state callback; use `frameClassName` for the surrounding InputGroup. Built-in controls use “Open popup” and “Clear selection”; customize them with `triggerLabel` and `clearLabel`. Chips use density metrics, and their removal button is named “Remove item”. Keep `ComboboxEmpty` mounted so its polite live region can announce results. In grouped lists, pass `items={group.items}` to each `ComboboxGroup`. Popup density and direction follow their providers, including through portals; reduced motion disables popup animations. See the [Base UI Combobox reference](https://base-ui.com/react/components/combobox).

`Slider` preserves scalar, mutable-array, and readonly-array value types and callbacks. Use `getAriaLabel` to name each thumb and `getAriaValueText` for custom spoken values. Vertical sliders accept an explicit height; `step`, `largeStep`, `minStepsBetweenValues`, and `format` retain native behavior. Named ranges submit a repeated entry for each thumb. Restore controlled values through your form's reset handler. See the [Base UI Slider reference](https://base-ui.com/react/components/slider).

`Dialog` traps keyboard focus by default, closes on Escape or an outside press, and restores focus when dismissed. Set `disablePointerDismissal` to block outside dismissal. `modal={false}` permits outside interaction and closes when focus leaves; `modal="trap-focus"` preserves Tab cycling while permitting outside pointer interaction. `AlertDialog` blocks outside dismissal; Escape and Cancel request closing. `AlertDialogAction` is a button: your app controls confirmation and closing. Use native `initialFocus` and `finalFocus` refs for custom focus targets. Both compositions preserve typed trigger payloads, state-based className callbacks, native render/ref behavior, density/direction in portals, and reduced-motion preference. Bun-built RTL Dialog close icons currently remain on the right; verify their placement in consuming apps. See the [Dialog](https://base-ui.com/react/components/dialog) and [Alert Dialog](https://base-ui.com/react/components/alert-dialog) references.

`Tabs` supports horizontal and vertical layouts. `TabsList` has three looks: `default` (a muted track whose selected tab takes the page background), `line` (one rule under the whole list, with a thicker mark over the selected tab's part of it) and `outlined` (segments on the page, each outlined in the input border colour, with the selected one outlined in the text colour and filled; every segment boundary meets 3:1 against the page). Its default keyboard behavior moves focus with arrow keys and activates with Enter or Space; `TabsList activateOnFocus` activates as focus moves. Disabled tabs remain focusable and reject activation. `TabsContent keepMounted` preserves panel inputs while hidden. Uncontrolled selection falls back when the active tab is removed or disabled. `Accordion` uses an array of expanded values, with `multiple` for independent panels. Its disabled native button triggers are skipped by Tab, as are disabled Collapsible triggers; enabled Accordion headings remain in the Tab order. `CollapsibleTrigger variant="section"` and `CollapsibleContent variant="section"` draw a single section with the Accordion's full-width header; without them, give the trigger its own look, such as a `Button`. Native className callbacks are preserved throughout both compositions, and AccordionContent applies its className to the native panel. Panel height follows dynamic content and reduced-motion preference. The current Bun consumer renders a vertical RTL line-tab marker on the wrong side; the same story passes under Storybook's Vite pipeline, so inspect RTL marker placement in Bun-built apps.

Compose a date picker from `Popover`, `Button`, and `Calendar`. `fit="content"` on `PopoverContent` makes the popup as wide as the calendar, without padding of its own. The Calendar catalog demonstrates selection with popup dismissal and focus restoration, ranges, birth-date dropdowns, presets, a native time input, and editable date inputs. Input examples use `chrono-node` for strict dates or natural-language phrases such as “tomorrow”; install that dependency in apps using those examples. Invalid or cleared text clears the selected date. ArrowDown opens the calendar, and dismissal restores input focus. Keep the selected date in your app's state. For a plain date or date range field, use the ready-made `DatePicker` and `DateRangePicker` from `/calendar`. See the [official date picker guide](https://ui.shadcn.com/docs/components/base/date-picker).

For rendered HTML or Markdown output, import `@alexgorbatchev/shadcn/typeset.css` after Tailwind and the package theme, then wrap the content in a native element with `className="typeset"`. Text follows its container's font size, document palette, and density leading. Set `--typeset-size`, `--typeset-leading`, and `--typeset-flow` in your own preset to tune reading rhythm. Your layout owns the content width. Add `not-typeset` or `data-not-typeset` to keep embedded UI and nested containers outside the prose styles. Wide tables can use a named, keyboard-focusable `typeset-scroll` wrapper; bare tables retain table semantics and wrap to fit. The Storybook Typeset composition page demonstrates these contracts. See the [official Typeset guide](https://ui.shadcn.com/docs/typeset).

Compose data tables with the exported Table parts and `@tanstack/react-table@9.3.8`, installed directly in your app. `Table dir="rtl"` sets both column direction and the overflow container's reading edge; headers align to the inline start. The Table catalog demonstrates TanStack v9's native `useTable` with sorting, filtering, pagination, column visibility, selection across pages, and row actions that copy invoice IDs or open invoice details. Pass the checkbox's original event to the row-selection handler to retain Shift range selection. There is no separate `DataTable` export. Both the [TanStack v9 quick start](https://tanstack.com/table/latest/docs/framework/react/quick-start) and [shadcn composition guide](https://ui.shadcn.com/docs/components/base/data-table) use the v9 API.

Compose `Sidebar` and `SidebarInset` inside `SidebarProvider`. Use Header, Content, Group, Menu, and Footer parts to organize navigation, and `SidebarTrigger` or `SidebarRail` to toggle it. `useSidebar` exposes desktop and mobile state. Desktop collapse supports `offcanvas`, `icon`, and `none`; the mobile panel uses a titled Sheet with Escape dismissal and focus restoration. Menu buttons accept native custom elements through `render`; use anchors for navigation and keep their accessible text when collapsed. Cmd/Ctrl+B toggles the sidebar while focus is inside its provider. Set `open`/`onOpenChange` for controlled desktop state, or observe changes without supplying `open`. Persist changes in your application through `onOpenChange`, and restore them through `defaultOpen` or controlled `open`. Set widths through the typed `SidebarStyle` variables `--sidebar-width`, `--sidebar-width-mobile`, and `--sidebar-width-icon`. Sidebar colors follow the palette of the subtree they render in; set `--sidebar`, `--sidebar-foreground`, `--sidebar-primary`, `--sidebar-primary-foreground`, `--sidebar-accent`, `--sidebar-accent-foreground`, `--sidebar-border`, or `--sidebar-ring` to give the sidebar its own colors.

`InputOTP` uses one real input for typing, selection, paste, and autofill. Compose its visual slots inside `InputOTPGroup`; supply `maxLength` and an accessible label. Pasted spaces and hyphens are dropped, so a code copied as `123-456` fills every slot; pass `pasteTransformer` to clean up pasted text yourself. Use `defaultValue` to initialize an uncontrolled code, or `value` and `onChange` to control it. Changing `defaultValue` after mounting preserves the current input. Import the OTP parts together from `@alexgorbatchev/shadcn/input-otp`; its bundled implementation owns their context. `EmailCodeAuthForm` from the same entry point is passwordless sign-in in two steps: the email step calls `onRequestCode(email)`, and the code step collects a numeric code of `codeLength` digits (default 6) and calls `onVerifyCode(email, code)` when the code is complete or submitted. It offers Resend code and Use a different email, shows pending state while a handler runs, and shows a rejected handler's message without leaving the current step. `AuthForm` and `NewPasswordForm` follow password manager guidance: `method="post"` forms, `username`, `current-password` and `new-password` autocomplete tokens, and ids and names that stay stable across loads, built from `idPrefix`; give each form on a page its own prefix. `NewPasswordForm` sets or changes the password of a known account, such as from an invite, reset or profile page. It renders a bare form with the account's `username` in a visible read-only Email field, an optional Current password field (`requireCurrentPassword`), and New password and Repeat the password fields. Pass the server's limits as `minLength` and `maxLength` (`passwordMinLength` and `passwordMaxLength` on `AuthForm` sign-up); they set `minlength`, `maxlength` and `passwordrules` so generated passwords pass. `Calendar` supports single, multiple, and range selection. `ResizablePanelGroup` sizes use explicit percentage strings such as `defaultSize="50%"`; numeric sizes are pixels. `CommandDialog` supplies the modal title and description; set `Command`'s `label` to name its search input.

Use the Theme toolbar to select light, dark, or system palettes; Docs and example frames follow that selection. Local and routed previews can run on separate ports with independent dependency caches. Reload an open preview after restarting it on a different port.

`Carousel` supports horizontal, vertical, and right-to-left navigation. Focus its named region to use the arrow keys; arrow keys inside slide inputs retain their input behavior. Supply `opts` and `plugins` for carousel configuration, and `setApi` to receive its API. `CarouselPrevious` and `CarouselNext` sit outside the slides' edges; wrap them in `CarouselControls` to put them in a row below the slides when a card or other container would clip them. Reduced-motion preference disables programmatic slide animation.

Compose `ChartContainer`, `ChartTooltip`, and `ChartLegend` with Recharts components. Import the chart parts from `@alexgorbatchev/shadcn/chart` and install its peers listed above. The container keeps a 16:9 aspect ratio by default; give it `height` (such as `192` or `"12rem"`) to fill the available width at that height instead. `ChartConfig` supplies series labels, icons, and either one color or light/dark colors. Use semantic values such as `var(--primary)` and keep `accessibilityLayer` enabled for keyboard tooltips. Use `labelKey` and `nameKey` for custom tooltip data, and legend content's `nameKey` for custom legend labels. Keep series selection in application state; the tooltip's `defaultIndex` only sets its initial state.

Supply HTML attributes and refs to tooltip or legend content through `htmlProps`; Recharts injects its own chart props into those content components, so those props do not go to the DOM. An `onClick` legend callback renders keyboard-accessible buttons. Omit the tooltip's `portal` prop for native floating positioning; custom portal targets own their positioning through the native `wrapperStyle` API. Tooltip and legend content preserve chart density, direction and configured colors through portals. A container's `dir` overrides DirectionProvider context, and content's `htmlProps.dir` overrides the chart direction. Reverse Recharts' `XAxis` explicitly for RTL data ordering; native keyboard movement follows that axis. See the [Chart guide](https://ui.shadcn.com/docs/components/base/chart).

For notifications, mount `ToastToaster` from the package root and trigger notifications imperatively with `toast("Saved")`, `toast.success(...)`, `toast.error(...)`, `toast.warning(...)`, `toast.info(...)`, `toast.loading(...)`, or `toast.promise(...)`, or pass a scoped manager from `createToastManager()` via `toastManager` and call `useToastManager()` inside its provider. `ToastToaster` supports `position`, `offset`, `mobileOffset`, `limit`, `timeout`, `closeButton`, `live={false}` (when the application announces toasts through its own live region), `label`, and density/direction inheritance. Action and cancel buttons render in `ToastFooter` below the body and dismiss the toast unless the click handler calls `event.preventDefault()`.

To update a notification in place, retain the ID returned by `toast(...)` or `manager.add(...)` and call `toast.update(id, options)` or `manager.update(id, options)`; adding an existing ID updates that notification in place. `onClose` signals dismissal and `onRemove` signals removal after the exit transition. A provider's `limit` keeps older notifications mounted but inactive until space becomes available.

`Bubble` provides seven visual variants, start/end alignment, grouped replies, and overlapping reactions. Compose interactive content with `BubbleContent render={<button type="button" />}` or a native anchor. Reactions take up space in the layout, so replies stay clear of them at any group gap. `Marker` presents conversation notes, statuses, bordered rows, and labeled dividers. Use `role="status"` for updates, and `render` for native links or buttons. Labeled dividers retain their text semantics; their lines are decorative. Icons in `MarkerIcon` are hidden from assistive technology. Separator labels wrap inside narrow columns; use `className="flex-col"` on Marker to stack its icon above the content.

For a Bubble tooltip or popover, keep `BubbleContent` outermost: `render={<TooltipTrigger render={<button type="button" />} />}` or the corresponding `PopoverTrigger`. This preserves the content slot used by Bubble variant styles. Base UI tooltips are visual only; give the trigger an accessible name containing the same information. Put essential error or delivery details in a popover or inline content. See the [native tooltip recommendations](https://base-ui.com/react/components/tooltip#recommendations). `MarkerContent shimmer` animates a pending status and restores static readable text under reduced motion.

Compose `MessageAvatar` and `MessageContent` inside `Message`; the content holds an optional `MessageHeader`, a Bubble or other surface, and an optional `MessageFooter`. Set `align="end"` for an outgoing reply. Headers, surfaces, and footers follow alignment. Avatar placement tracks the rendered footer height and spacing, including live density and content changes. `MessageGroup` stacks consecutive replies; an empty `MessageAvatar` reserves alignment space for earlier replies from the same sender.

`Attachment` displays file metadata and a caller-controlled state: `idle`, `uploading`, `processing`, `error`, or `done`. It provides three sizes, horizontal or vertical layout, and icon or image media. Uploading and processing titles shimmer; reduced-motion preference leaves static readable text. The exported theme includes the required shimmer and scroll-fade utilities. `AttachmentTrigger` fills the card with a native button or an element supplied through `render`, while `AttachmentAction` remains independently clickable. Give triggers and icon actions accessible labels and include the error reason in `AttachmentDescription`. `AttachmentGroup` provides a snapping scroll row; add `tabIndex={0}`, `role="group"`, and an accessible label when the items have no interactive controls.

Place `MessageScroller` inside `MessageScrollerProvider` and a container with a defined height. Wrap every regular transcript row in `MessageScrollerItem` with a stable `messageId`; set `scrollAnchor` for a new turn. The viewport is a named keyboard-scrollable region, and content is a live log for added rows. `defaultScrollPosition` opens at the start, end, or last anchor. Auto-scroll is opt-in; wheel scrolling, scroll keys and pointer interaction release following, and the reader can return with the scroll button. Older rows preserve the current reading position when prepended. The three exported hooks provide commands, available edges, and visible rows/current anchor. Scroll buttons become inert at their target edge and use instant scrolling under reduced-motion preference. Rows use normal layout because the registry's content-visibility optimization makes message jumps and history preservation unstable in the verified browser tests; this package does not claim the upstream optimization's long-transcript performance.

For virtualized history, use `MessageScrollerViewport` as the virtualizer's scroll element. Let the virtualizer own row measurement, positioning and indexed jumps; use block content with its total height instead of wrapping virtual rows in `MessageScrollerItem`. The Storybook `VirtualizedHistory` example uses TanStack Virtual with 1,000 rows and expandable content. The application supplies that optional dependency.

To animate a sent row, the `AnimatedNewTurn` example uses `motion.create(MessageScrollerItem)` from Motion, preserving its ref, stable `messageId` and `scrollAnchor`. Animate transform and opacity with a tween; keep the streamed reply in a regular row. Anchoring uses the row's layout position, so its entrance translation does not change the target. Disable the entrance when the reader prefers reduced motion. Motion is an optional application dependency; the component package does not import it.

Server-rendered transcripts opening at `end` or `last-anchor` remain hidden through `data-pending-scroll` until hydration applies their position. If a transcript mounts inside a hidden panel, it applies the opening position when the panel first has a measurable height. The `start` position stays visible. Keep the same transcript and opening position on the server and client. The [upstream guide](https://ui.shadcn.com/docs/components/base/message-scroller#avoiding-a-flash-on-reload) also describes an optional application-owned inline script for first-paint `end` positioning. That script is outside this package's verified hydration path.

Import the scroller parts and hooks together from `@alexgorbatchev/shadcn/message-scroller`. Its bundled native implementation preserves both caller root refs and the frame's scroll-state attributes; hooks imported directly from a separate `@shadcn/react/message-scroller` module use a different provider context. `scrollToMessage(id)` can queue a permalink before transcript rows mount; a true result means accepted or queued, rather than already visible. After rows mount, an unknown ID returns false. Anchors can mark system events as well as replies. The current-anchor hook retains the most recent anchor that has reached its tracking boundary, even after that row scrolls above the viewport.

Bun 1.4.0's CSS bundler lowers logical positioning to language-based selectors. A plain CSS reproduction confirms that `dir="rtl"` with inherited `lang="en"` positions a logical inline-end marker on the wrong side; production CSS contains the same lowering. This affects Bubble reactions and vertical line-tab markers. Direction changes independent of language remain a Bun consumer limitation. The Storybook/Vite build preserves native logical positioning. See [Bun's CSS lowering documentation](https://bun.com/docs/bundler/css#dir-selector).

Compose `QuestionnaireItem`, `QuestionnaireTitle`, and answer controls inside `Questionnaire`, which renders a native form. `QuestionnaireChoice` supplies native radios or, with `multiple`, checkboxes; label every `QuestionnaireInput`. Read answers with `FormData.get()` or `getAll()`. `QuestionnaireProgress` and the Previous, Skip, Next, and Submit parts follow the active item. Optional steps need an answer or an explicit skip; observe `onStatusChange` to distinguish skipped answers. Letter and number shortcuts select answers without advancing. Use `item`/`onItemChange` for controlled navigation and `invalid` for external validation. Draft defaults and native reset restore initial answers and navigation. These parts accept density overrides and native render/ref props where supported. See the [upstream composition guide](https://ui.shadcn.com/docs/components/base/questionnaire).

# Page layout

Compose screens from layout components instead of utility classes. Each one accepts `render` for a semantic element, such as `render={<section aria-label="Members" />}`, `<ul />`, `<li />`, `<form />`, or `<main />`; props, handlers, and refs merge with the rendered element.

- `Stack` arranges children along one axis. `direction` is `vertical` (default) or `horizontal`, or a breakpoint map such as `{ base: "vertical", md: "horizontal" }`. `gap` and `padding` take the density-aware spacing tokens `none`, `control`, `panel-sm`, `panel`, `field`, and `section`. `align`, `justify`, and `wrap` position children. `grow` takes the remaining space of a parent `Stack` and lets its content shrink; `height` is `auto`, `full`, `viewport`, or `min-viewport`.
- `GridOverlay` draws numbered columns over the viewport to align an interface to: `columns` defaults to 32, with 16px margins and 8px gutters. It takes no pointer input. Render it only while you want it, for example behind your own keyboard shortcut.
- `Grid` lays out equal columns: `columns` is 1–6 or 12, or a breakpoint map such as `{ base: 1, md: 2, xl: 4 }`. `minColumnWidth` (`xs`, `sm`, `md`, `lg`) instead fits as many columns as the grid's own width allows, so card grids adapt inside narrow panes. `GridItem span` widens a cell; `span="full"` always spans every column.
- `Container` centers a column with a maximum `width` (`xs` 20rem, `sm` 24rem, `md` 42rem, `lg` 64rem, `xl` 80rem, or `full`).
- `Text` renders body copy as a paragraph with semantic `size`, `tone`, `weight`, `align`, `truncate`, and `tabular` options; use `render={<span />}` for inline text. `Heading` renders `h1`–`h6` from its required `level`, with a `size` chosen independently of the outline level.
- `ScrollArea grow` scrolls inside the remaining space of a parent `Stack`.

A header row with trailing actions, a two-column form, and a centered sign-in page:

```tsx
import {
  AuthForm,
  Button,
  Container,
  Field,
  FieldLabel,
  Grid,
  GridItem,
  Heading,
  Input,
  Stack,
  Textarea,
} from "@alexgorbatchev/shadcn";

<Stack direction="horizontal" justify="between" align="center" gap="control" wrap render={<header />}>
  <Heading level={2}>Members</Heading>
  <Button>Invite</Button>
</Stack>;

<Grid columns={{ base: 1, md: 2 }} gap="field" render={<form onSubmit={save} />}>
  <Field>
    <FieldLabel htmlFor="first-name">First name</FieldLabel>
    <Input id="first-name" />
  </Field>
  <Field>
    <FieldLabel htmlFor="last-name">Last name</FieldLabel>
    <Input id="last-name" />
  </Field>
  <GridItem span="full">
    <Field>
      <FieldLabel htmlFor="notes">Notes</FieldLabel>
      <Textarea id="notes" />
    </Field>
  </GridItem>
</Grid>;

<Stack height="min-viewport" align="center" justify="center" padding="panel" render={<main />}>
  <Container width="sm">
    <AuthForm onSubmit={signIn} />
  </Container>
</Stack>;
```

`AppShell` navigation items take either `href` or `render`, a router link element such as `{ id: "plans", label: "Plans", render: <Link to="/plans" />, active: true }`; the router element owns its destination and client-side navigation while the item keeps its active state, `aria-current="page"`, and activation analytics. `content="scroll"` (default) places children in a padded scrolling column; `content="fill"` gives them the remaining area without padding or scrolling, for full-height screens that manage their own scroll regions. The scrolling column is at least as tall as the area. `AppShellDock` is a bar a page renders last to dock it on the bottom edge of that area, such as a media player: a short page pushes it down, and a long page scrolls under it while it stays on the edge. Every flex column between the dock and the shell must grow, for example `<Stack grow>`. The area keeps the dock's height clear when it scrolls something into view, and a control the keyboard focuses behind the dock scrolls out from under it. `AppShellStickyColumn` keeps a column in view beside a longer one, such as a list next to its open item in a `<Grid columns={2} align="start">`; taller than the space above the dock, it scrolls on its own.

`AppShellHeader`, rendered anywhere inside the shell, puts a page's own title and actions in the top bar in place of the shell's `header` for as long as it is rendered. Use it on phones, where a second row under the bar takes space from the page: `<AppShellHeader><Text weight="semibold" truncate>Lakeside evening</Text><Button>Plan</Button></AppShellHeader>`. Whatever it replaces, such as an account menu, must stay reachable, for example through `sidebarFooter`.

While the on-screen keyboard is open, an `AppShell` as tall as the window (`height="100dvh"`, the default) shrinks to the space above it, so its header and the focused field both stay in view. `Dialog`, `FormDialog`, `AlertDialog`, `Sheet`, `Drawer` and `CommandPalette` move and shrink into the same space, unless it is less than 280px high, as on a phone held sideways. They set `--visible-height`, `--visible-top` and `--visible-bottom` on the popup meanwhile. When you give a popup, or something inside it, a height of its own, write `var(--visible-height,100dvh)` in place of `100dvh`, as in `className="max-h-[calc(0.8*var(--visible-height,100dvh))]"`. Put the fields of a long form in a `ScrollArea`, which `FormDialog` does for you, so the title and buttons stay in view.

Also add `interactive-widget=resizes-content` to the page's viewport tag, as in `<meta name="viewport" content="width=device-width, initial-scale=1.0, interactive-widget=resizes-content" />`: Android browsers then resize the whole page for the keyboard, which covers pages without a shell. iOS Safari ignores that setting and relies on the components.

`WeatherSummary` shows one day's forecast: a `label`, a `condition` from `clear`, `partly-cloudy`, `cloudy`, `fog`, `drizzle`, `rain`, `snow`, or `thunderstorm` with its icon, `high` and `low` temperatures in `unit` (`celsius` by default), and an optional `precipitationProbability` from 0 to 100. Values are rounded and formatted with `Intl` for `locale`; `conditionLabel` localizes the condition name. `WeatherForecast` renders several days, each with an `id`, as a list named by `label`: `variant="strip"` (default) wraps compact days side by side, and `variant="list"` shows one detailed day per row.

# Inline editing and ratings

`InlineEdit` mounts an edit session with a controlled `value`, `onValueChange`, `onCommit`, and `onCancel`. Mount it in place of the displayed label. Its input focuses and selects its text by default; `shouldSelectOnMount={false}` preserves the initial caret. Enter or blur commits once, Escape cancels without committing, and asynchronous saves disable the input until completion. Set `hasChanges={false}` to cancel an unchanged edit before calling `onCommit`; the caller owns normalization and comparison. It defaults to true, so creation sessions can commit their initial value. Rejected saves display a generic error and allow retry; `renderError` can map the unknown failure to application-authored guidance.

The editor inherits the containing label's font size and line height and occupies that single line. Keep the same text context around display and edit states. Validation appears in an anchored tooltip with an announced alert, so errors do not move neighboring content.

`VirtualTable` renders a bounded, dynamically measured set of native table rows using TanStack Virtual. Supply `items`, stable `getItemKey`, `header`, `label`, and `renderRow`; spread the supplied measurement props onto each native row. Optional `columns` accepts a `TableColumnGroup`; responsive columns keep their widths aligned with cells that share their `visibleFrom`. `maxHeight` defaults to `65vh`, `estimateRowHeight` to 80 pixels, and `overscan` to five rows. `retainedKeys` keeps editing rows mounted; the focused row is retained automatically. Filtering and selection belong to the consumer.

`VirtualDataGrid` renders a TanStack Table instance built with `dataGridFeatures` through `VirtualTable`: every filtered and sorted row, without pagination, in a fixed-layout table. Column `meta` sets `label`, `textAlign`, `truncate`, `visibleFrom`, `fill`, and `sortColumnIds`; a `fill` column takes the width the sized columns leave, and `sortColumnIds` names other columns the header sorts with its own buttons so its `aria-sort` reports them. Other resizable columns get a window-splitter handle that resizes by dragging, by the arrow keys, Home, and End, and resets on double-click. Set `columnResizeMode: "onChange"` so columns follow the pointer while dragging; TanStack's default `"onEnd"` resizes only on release. Widths change through CSS variables, so a `useTable` selector can omit `columnSizing` and `columnResizing` to keep resizing from rendering rows. `renderRow` receives each row and its measurement props; spread the props onto a `TableRow` and render `DataGridCells` inside it to wrap rows in menus or drag sources. `retainedRowIds` keeps rows mounted while they hold editors. `DataGridColumnOptions` shows, hides, and reorders the columns that allow hiding; its reset restores the table's initial visibility, order, and sizes.

`VirtualDataGrid` and `VirtualTable` default to `height="auto"` and their existing `maxHeight` behavior. Set `height="fill"` inside a bounded parent to consume available height, ignoring `maxHeight`; the table viewport owns scrolling and keeps its column headers sticky. A fill grid reserves space for its column-fitting notice before sizing that viewport. Flex ancestors between a bounded container and these components must allow shrinking with `min-height: 0`.

Column `meta.filter` offers a column in `DataGridFilters`, hidden columns included. A `range` filter edits `[min, max]` bounds, `null` for an open end, for `filterFn: "inNumberRange"`; its inputs suggest the range of the rows the other filters leave, formatted through the filter's `Intl.NumberFormatOptions`. An `options` filter chooses among labelled string values, one or several, listed in its `options` or, when they depend on runtime data, in the `options` prop of `DataGridFilters` and `DataGridFilterSummary` keyed by column ID, for `filterFn: "arrHas"` (one value per row), `"arrIncludesSome"` (an array per row), or a custom `filterFn`; each option counts the rows the other filters leave with that value, so a column whose rows hold several values or values in another form supplies them through `getUniqueValues`. Column filters combine with each other and with the global filter. `DataGridFilterSummary` lists the active filters with buttons that remove them, and both controls clear every column filter at once.

Import `DataGridSelectHeader` and `DataGridSelectCell` from `@alexgorbatchev/shadcn/data-grid`. Pass the current `useTable` result as `table` to both controls, and pass `row` and an accessible `label` to each cell. The header selects selectable filtered rows across all pages and preserves selections hidden by filters. It shows a mixed state when some of those rows are selected and disables itself when none are selectable. Its default label is "Select all filtered rows"; provide `label` to name the scope in your application. Cells follow native row selection rules, including disabled rows and partially selected parents. The controls observe selection changes without requiring the parent table selector to include selection state.

For grids that must fit their container, set `VirtualDataGrid fitColumns`. Use exactly one `meta.fill` column with an explicit `minSize` and a preferred `size`; required columns' minima plus that minimum must fit the smallest supported container. The grid reserves the fill column's native current size, including controlled sizing state and its min/max bounds, and temporarily hides optional columns that do not fit, prioritizing their chosen order. When only required columns remain, the fill column can shrink toward its minimum. The grid lists hidden columns and explains how to reveal them. This mode replaces `meta.visibleFrom` breakpoints and offers resize handles on leaf headers only.

Keep preferred widths separate from the table's rendered sizing atom. In `onFitWidthChange`, store the reported width in a ref and write `fitDataGridColumnSizing(table, preferredWidths, width)` into the sizing atom. The helper temporarily shrinks required resizable columns toward their minima when needed and restores their preferred widths when space returns. In `onColumnSizingChange`, obtain new preferences with `constrainDataGridColumnSizing(table, updater, widthRef.current, preferredWidths)`, then derive the sizing atom with `fitDataGridColumnSizing`. Persist only the preferred widths, after the resize settles. Native pointer and keyboard resizing starts at the displayed width, stays within the available space, and leaves other columns' preferences unchanged. Widening a required column can hide optional columns again; widening an optional column preserves its fitted neighbours and the fill column's preferred space. Container changes never overwrite user visibility, order, or width preferences. The `VirtualDataGridExample` fixture demonstrates this controlled integration.

`ActionsMenu` shares one `items` definition between a dropdown action and an optional context menu. Supply an accessible `label`; the default trigger is a ghost icon button. `size="sm"` displays the label, and `variant`, `disabled`, and `trigger` customize the action. Supplying `contextTarget` composes the native context trigger with that element and adds its popup. Compose items with `MenuItem`, `MenuLinkItem`, checkbox/radio parts, groups, labels, separators, shortcuts, and submenu parts; dropdown and context menus share these implementations. `MenuLinkItem` retains its native anchor and menu keyboard semantics.

Menus never scroll. A menu or submenu flips to the side of its trigger with room and, when neither side has room, shifts along it, over its trigger if it must, until it lies wholly inside the viewport. `DropdownMenuContent`, `ContextMenuContent`, and submenu content carry `data-scroll="none"`, so the development `ScrollGuard` reports a menu taller than the viewport; shorten it, for example by grouping items under submenus, instead of letting it scroll. A list longer than a menu should show belongs in a filterable menu: wrap the menu or submenu root in `MenuFilterProvider`, put `MenuInput` at the top of its content, its items in `MenuList`, and an optional `MenuEmpty` message after them. Typing narrows the items while the arrow keys keep moving among them. Pass `filter={null}` with a controlled `value` and `onValueChange` to render the matching items yourself, for example only as many as fit.

One menu instance can serve a whole list: open it through a `DropdownMenu` `handle` with each row's payload, and pass `point={{ clientX: event.clientX, clientY: event.clientY }}` to `DropdownMenuContent` when a right-click opened it, so it opens at the pointer instead of at the row's trigger. At a point the menu's top start corner sits on the pointer; near the viewport's edges it flips to the side with room and then shifts until it lies wholly inside the viewport. Leave `point` unset for keyboard and trigger opens, which anchor to their trigger.

For nested layouts, compose `ActionsMenuTrigger`, `ActionsMenuContextTarget`, and `ActionsMenuContextContent` explicitly inside `ActionsMenu`. The dropdown trigger owns its local native dropdown root and popup; the context target and content share an independent context root. A tree row can use `TreeItem render={<ActionsMenuContextTarget />}` and put the trigger in its action slot. For a table row, render the context target as the actual `tr`, then place the dropdown trigger and context content inside a `td`: native popup portals insert focus guards at their declaration, which must remain valid table children.

`TreeItem linkProps` places the registered tree item, roving focus, and native drag handlers on an anchor. Pass `href` and anchor events directly, or compose a router link through `linkProps.render`. The outer `render` and `ref` remain available for row overlays; disclosure and `endEnhancer` controls remain siblings of the link. Enter and modified clicks retain native link behavior, while tree arrows retain navigation and expansion behavior. Optional `dropHint={{ content, open, side }}` displays caller-controlled drag feedback without adding a focus target. `isDimmed` quiets a settled row, such as completed work: its label turns the muted text colour, its icons fade to 70% opacity, and it exposes `data-dimmed`. Hovering or focusing anything in the row restores both, and the row stays interactive.

Each level indents by 12px unless the tree's config sets `indent`; a tree with drag and drop sets it, so the drop line and reparenting use the same step. A `Tree` is one Tab stop: Tab reaches the focused item while it is visible, else the first selected item, else the first item, and the arrow keys move from there. Disclosure buttons are pointer targets outside the Tab order and the accessibility tree; the item's `aria-expanded` and the arrow keys carry the same state. Put secondary text such as a count in `description`, which the item exposes through `aria-describedby` instead of its name, with `descriptionLabel` when the spoken text differs ("12 tracks" for "12"). Put pointer shortcuts such as a ⋯ menu trigger in `actions`, each rendered as a `TreeItemAction` (including as a menu trigger's `render`): they stay out of the Tab order and the accessibility tree, so give the item a keyboard path to the same commands, such as Shift+F10 and the Menu key. Rows without an `endEnhancer` take their name from their visible label; `endEnhancer` keeps controls that must remain keyboard reachable on their own, and those rows keep the item name as their label.

Embedded actions, links, menus, editable fields, and media controls retain their own keyboard behavior. Registered anchor and button rows still participate in tree navigation; rename and search inputs retain their completion and cancellation shortcuts.

A horizontal `Toolbar` moves the `ToolbarButton` and `ToolbarLink` controls that do not fit into a menu at its end, the last ones first, and brings them back when there is room. They keep their icon, pressed and disabled state, and action; an icon-only control shows its `aria-label` there. `ToolbarInput`, a button that opens a popup, a button with its own `render`, and other elements stay in the toolbar. `overflowLabel` names the menu button ("More actions" by default), and `overflowFinalFocus` returns the element that gets focus after a control is used from the menu, such as an editor. `size="icon"` makes a `ToolbarButton` or `ToolbarLink` a square for a single icon.

`PageHeader` accepts an optional `eyebrow` on a line of its own above its single page title; actions stay level with the title. It accepts any React content without introducing another heading. Breadcrumbs, description, actions, and density remain independent slots; long action content wraps within narrow layouts.

`StarRating` takes a controlled numeric `value` from 0 to 5, `onValueChange`, and an accessible `label`. Its native radio buttons support keyboard selection and an Unrated option to clear the rating. Set `disabled` while saving, and `readOnly` where the rating is shown but cannot change, which keeps its stars at full contrast on a muted fill and leaves out Unrated. `Avatar size="control"` fits an avatar inside a button at every density. `Avatar shape="square"` displays square artwork with matching image, fallback, and border corners.

`DialogContent size="wide"` uses a desktop maximum width of 576px; `size="narrow"` uses 192px, and the default uses 384px. Dialogs remain bounded by the viewport. `FieldGroup columns={2}` arranges fields in two columns on desktop and one on mobile.

`FormDialog` supplies a controlled dialog with a fixed heading and footer around a scrolling body. Supply `open`, `onOpenChange`, `title`, and children; `description`, `size`, and `density` are optional. With `onSubmit`, the body and actions use a native form: the caller handles `preventDefault`, validation, submission, and pending state. `submitLabel` adds the stock submit button, with optional `submitVariant`, `submitDisabled`, and `submitIcon` (a check mark by default); `primaryAction` supplies a custom action instead. Without `onSubmit`, custom actions can request consent without introducing a form. Without a primary action, `cancelLabel="Done"` with a check mark as `cancelIcon` gives a close-only footer. `isBusy` blocks native dismissal and disables the stock actions; callers disable their own inputs and custom actions. Pass already-rendered safe guidance through `error`, and a button that acts on it through `errorAction`, which renders below the message and only with an `error`. With `onSubmit`, that button is inside the form: use `Button`, or a native button with `type="button"`, because a native button without a type submits the form. The error is one `role="alert"` region that contains the message and then the action. It stands between the body and the footer, so it is in view next to the submit button while a long form scrolls.

`LinkDialog` hands over a link, such as an invitation or a password reset. Supply `open`, `onOpenChange`, `title`, and `url`; `description` sits under the title and `note` under the link, for when it expires or that it is shown only once. It copies the link, and offers the device's share sheet where there is one. When the browser refuses the copy, it says so and selects the link.

`ImagePicker` displays a 256px square preview with upload and unset buttons. Supply the existing `src`, a staged `file` (`undefined` for the existing image, `null` for removal), and `onFileChange`/`onClear` callbacks. It accepts PNG, JPEG, and GIF files and releases local preview URLs when they change or unmount. The consumer owns saving and removal confirmation.

`ConfirmationDialog` uses an alert dialog with Cancel and a destructive confirmation button. Supply `open`, `onOpenChange`, `title`, `description`, `confirmLabel`, and `onConfirm`; `confirmIcon` replaces the check mark before the label, such as with a trash can for a deletion. It waits for asynchronous work, keeps the dialog open on failure, and prevents cancellation while that work is pending. Its body scrolls within the viewport while the heading and actions stay visible. Failures display generic guidance by default; `renderError` maps unknown failures to application-authored messages.

# Split views

`SplitView` pairs a `sidebar` with its `children` in equally padded, borderless panels. Provide `sidebarLabel`, `contentLabel`, and `resizeLabel` for accessibility and a unique `storageKey` to remember the resized layout in localStorage. The desktop sidebar defaults to 325px (`defaultSidebarSize`), with a 200px minimum and a 50% maximum. Its 2px divider supports mouse, touch, and keyboard resizing. Below 1024px, the panels stack vertically while preserving the desktop preference. The sidebar and content stay mounted when the viewport crosses 1024px: they render into slots that move between the stacked and resizable layouts, so form values, component state, focus, and scroll positions survive resizing and rotation. A focused field still receives `blur` and then `focus` during the move. Server rendering places the panels in the stacked layout; after hydration they move into their slots and mount once more. Storage failures leave the layout usable.

`SplitView` defaults to `layout="content"` and `sidebarPadding="panel"` / `contentPadding="panel"`. Choose `"none"` padding for children that own their spacing. With a bounded parent, `layout="fill"` fills the available height, scrolls overflowing navigation independently, and leaves the content panel available for a scrolling child. On narrow screens the stacked navigation uses at most 35% of the split height.

`ResizableHandle thickness="strong"` and `Separator thickness="strong"` use 2px dividers; their default thickness is 1px.

`TableHead` and `TableCell` accept `textAlign="start"`, `"center"`, or `"end"` to align labels and numeric columns consistently in either text direction.

# Image viewing and comparison

Import `ImageViewer`, `ImageZoomToggle`, and `ImageComparison` from `@alexgorbatchev/shadcn/image-viewer`. Both viewers fill the container they are given, such as a `DialogContent size="fullscreen"` body, and use only the core peers.

```tsx
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@alexgorbatchev/shadcn";
import {
  ImageViewer,
  ImageZoomToggle,
  getNormalizedImagePoint,
  type INormalizedImagePoint,
  type ImageZoom,
} from "@alexgorbatchev/shadcn/image-viewer";

function Screenshot({ src, onPick }: { src: string; onPick: (point: INormalizedImagePoint) => void }) {
  const [zoom, setZoom] = useState<ImageZoom>("fit");
  return (
    <Dialog defaultOpen>
      <DialogContent size="fullscreen">
        <DialogHeader>
          <DialogTitle>Checkout page</DialogTitle>
          <ImageZoomToggle zoom={zoom} onZoomChange={setZoom} />
        </DialogHeader>
        <ImageViewer
          src={src}
          alt="Checkout page"
          zoom={zoom}
          onZoomChange={setZoom}
          overlay={
            <div
              className="absolute inset-0 cursor-crosshair"
              onPointerDown={(event) =>
                onPick(getNormalizedImagePoint(event, event.currentTarget.getBoundingClientRect()))
              }
            />
          }
        />
      </DialogContent>
    </Dialog>
  );
}
```

`ImageViewer` zoom is `"fit"` or `"original"`, controlled with `zoom` and `onZoomChange` or uncontrolled with `defaultZoom` (default `"fit"`). Fit scales the image down proportionally to fit both viewport dimensions, centered and without scrollbars, and never upscales it. Original shows the natural size in CSS pixels, centered on any axis where it is smaller than the viewport and scrolling on any axis where it is larger; switching zoom keeps the viewed center. The viewport is a focusable native scroll region named by `label` (default `alt`) for keyboard scrolling. Place `ImageZoomToggle` in a header or toolbar, or set `showZoomControl` for a built-in toggle above the image; its "Fit to screen" and "Original size" options report their state with `aria-pressed`.

`overlay` renders inside a box sized and positioned exactly over the rendered image at every zoom level, so children positioned in percentages stay aligned with the image. `imageRef` and `overlayRef` expose the rendered image box; `getNormalizedImagePoint(point, box)` maps viewport coordinates, such as a pointer event, to 0–1 image coordinates within that box and clamps points outside it. Multiply by the image's `naturalWidth` and `naturalHeight` for pixel coordinates. A failed load shows "Image could not be loaded." and sets `data-status="error"` on the viewer root.

`ImageComparison` compares `before` and `after` sources (`{ src, alt, crossOrigin? }`) labelled by `beforeLabel` and `afterLabel` (default "Before" and "After"). `mode` is `"toggle"` (default), `"swipe"`, or `"side-by-side"`; `orientation` is `"horizontal"` (panes left and right, default) or `"vertical"` (top and bottom); `zoom` is shared by every mode; `showDifferences` defaults to false. Each is controlled with its value and `on*Change` callback or uncontrolled with its `default*` prop. Toggle shows the after image while "Hold to show before" shows the before image as long as a pointer, Space, or Enter is held, returning on release, pointer leave, cancel, or blur. Swipe stacks both images behind a divider that is a native slider (0–100; arrows ±1, Page Up/Page Down ±10, Home/End) whose handle drags with pointer capture; the rest of the image keeps native panning. Side-by-side panes scroll in sync at original size. When the image sizes differ, the before image is drawn inside the after image box with `contain` scaling, and the toolbar reports both sizes.

"Highlight differences" draws both images at the after image's natural size and compares premultiplied channels against a threshold. Changed pixels are aggregated into 16px cells and connected regions, outlined with the warning token over the after image (toggle and swipe) or both panes (side-by-side), and summarized as "3 changed regions" or "No visible differences". The comparison runs in time-boxed slices that yield to the browser and is cached per image pair for the component's lifetime. When pixels cannot be read, such as a cross-origin image served without CORS or an image that failed to decode, the switch is disabled and the reason is shown. Pass `crossOrigin: "anonymous"` only when the image server sends CORS headers. `computeImageDiff(before, after, options)` exposes the same pure comparison for equally sized `ImageData`.

`TreeSelect` (`@alexgorbatchev/shadcn/tree`) chooses one place in a hierarchy, such as a destination folder. Pass `nodes` (`{ id, label, children?, disabledReason? }`), the chosen `value` and `onValueChange`, and `label` to name the tree. A filter (named by `filterLabel`, default "Filter") keeps every node whose name matches, with its ancestors; `emptyLabel` (default "No matches") shows when nothing does. ↓ in the filter enters the tree, which is one Tab stop: arrows move and expand, and Enter, Space or a click chooses. `currentId` marks where the item sits now with `currentLabel` (default "Current location") as the row description; a node with `disabledReason`, such as "Archived", stays listed, faded and `aria-disabled` with its reason as the description, and is never chosen. `isDisabled` disables the filter and choosing, and fades every row.

`TextDiff` (`@alexgorbatchev/shadcn/text-diff`) shows two versions of a text, `before` and `after`, as a line diff labelled by `beforeLabel` and `afterLabel` (default "Before" and "After"). Removed lines carry "-" and added lines "+" in a sign gutter as well as colour, and use `del` and `ins`; long lines wrap, so the diff never scrolls sideways. Unchanged runs further than `contextLines` (default 3) from a change fold behind a "Show N unchanged lines" button that toggles them with `aria-expanded`. `viewMode` is `"auto"` (default), `"unified"`, or `"split"`; auto shows the versions side by side once the diff's own width reaches `splitMinWidth` (default 560 px) and stacked below it, and stacked before the first measurement. A missing final newline is not shown as a change. `showLineNumbers` defaults to true.

The toolbar holds the mode, orientation (enabled for side-by-side), zoom, hold-to-show-before (enabled for toggle), and highlight controls with the legend and status. It sits beside a comparison at least 48rem wide and wraps below narrower ones; `showToolbar={false}` hides it, leaving consumers to control the props themselves.

# Live updates

`useReconnectingStream` keeps a stream of server updates open while a component is mounted, and `ConnectionStatus` shows its state:

```tsx
import { ConnectionStatus } from "@alexgorbatchev/shadcn";
import { useReconnectingStream } from "@alexgorbatchev/shadcn/reconnecting-stream";

function PlanUpdates({ planId, onPlan, refetch }: IPlanUpdatesProps) {
  const { state, retry } = useReconnectingStream({
    url: `/api/plans/${planId}/events`,
    events: { plan: (event) => onPlan(JSON.parse(String(event.data))) },
    onOpen: ({ isReconnect }) => {
      if (isReconnect) refetch();
    },
  });
  return <ConnectionStatus state={state} labels={{ open: "Live" }} onRetry={retry} />;
}
```

- It opens server-sent events by default. For a WebSocket, pass `connect: (url) => new WebSocket(url)`; its messages arrive as the `message` event. `connect` is also where to use another constructor or set `withCredentials`.
- A stream does not replay what was sent while it was down. Refetch in `onOpen` when `isReconnect` is true.
- The first retry waits 1 second, and the wait doubles up to 30 seconds. `retryDelay` replaces that schedule. The browser retries a dropped `EventSource` by itself, at the interval the server sets; the schedule applies once the browser gives up, such as after an error response.
- A WebSocket the server closes with code 1000 is `ended` and stays closed until `retry()`.
- `url: null` keeps the stream closed, such as before sign-in.

`openReconnectingStream` is the same stream without React. The entry point needs only React, so an app can use it without installing the core peers.

# Audio

`AudioClipButton` plays a short clip from a row or a list, and `AudioPlayer` plays a recording with a seek bar. Both come from the package root. One plays at a time on the page; an audio element of your own joins in by calling `claimAudioPlayback(event.currentTarget)` from its `onPlay`.

```tsx
<AudioClipButton
  label="clip of Voice 2"
  src={() => api.getVoiceClip(voiceId)}
  durationMs={4200}
  showDuration
  captions={captionsUrl}
/>
```

`src` is a URL or a function that returns a URL or a `Blob`. Nothing is requested before the first press, and what the function returned is kept while the button is mounted. A clip that cannot be loaded and playback the browser blocked each show a message, and pressing again retries.

# Drag and drop

Wrap draggable sources and drop targets in `DragDropProvider`. `DragSource` and `DropTarget` accept Base UI's `render` composition, so a button, table row, or sidebar item keeps its native element. For compositions that already manage rendering, use `useDragSource` and `useDropTarget` and spread their `props` onto the existing element.

```tsx
import { useState, type ReactElement } from "react";
import { Button, DragDropProvider, DragSource, DropTarget } from "@alexgorbatchev/shadcn";

export function MoveExample(): ReactElement {
  const [result, setResult] = useState("Waiting");
  return (
    <DragDropProvider>
      <DragSource
        type="application/x-music"
        data={{ title: "First light" }}
        labels={["First light"]}
        render={<Button />}
      >
        Drag track
      </DragSource>
      <DropTarget
        accept={["application/x-music"]}
        onDrop={(item) => setResult(JSON.stringify(item.data))}
        render={<Button variant="outline" />}
      >
        Drop here
      </DropTarget>
      <Button onClick={() => setResult("Moved First light")}>Move without dragging</Button>
      <output>{result}</output>
    </DragDropProvider>
  );
}
```

Supply JSON-serializable `data` and display-only `labels`. Native drags preserve the custom MIME payload, plain-text labels, and keyboard modifiers. `canDrop` rejects unavailable destinations; `getDropEffect` chooses `move`, `copy`, or `link`. Drop callbacks receive the item and native drag event. Validate external payloads before applying application changes.

The preview shows compact individual badges, up to five labels followed by `+N more…`. Set `maxPreviewItems` on the provider to change the limit, or use `DragDropPreview` directly. `useDropTarget` exposes the hovered MIME `type`, `isOver`, `isAlt`, and `effect` for hints and highlighting. The provider clears drag state after drops and cancellation. Native drag gestures need an equivalent keyboard-accessible action, such as the move button above or a context-menu command.

`useDropTarget().feedback` retains the last accepted MIME type, Alt modifier, and drop effect after leaving or dropping. Use this snapshot for hint content that remains visible during an exit animation; use `isOver` to control visibility and active highlighting. New accepted drag events update feedback immediately, including modifier changes. The live `type`, `isAlt`, and `effect` fields still describe the current hover.

`EmptyState` composes a title, description, and optional child actions. `DataViewer` presents JSON-compatible data for people: records become labelled terms, lists of plain values read on one line, separated by commas, lists of records are numbered, booleans read Yes or No, and missing or empty values read None or Empty. Keys become sentence-case labels with common acronyms (`track_id` reads "Track ID"); pass `formatLabel` to name domain keys, falling back to the exported `formatDataLabel`. `JsonViewer` displays a read-only formatted JSON value with configurable `label` and `rows` for people who need the JSON text itself.

# Documentation preview

Run `just preview-site` in this repository to build and serve the complete documentation site. `just build-site` writes the static site to `.tmp/site/`, including Storybook under `storybook/`. Run `just test-site` after the build to check the site under a project subpath. For component development, `just storybook` starts the standalone development server. Storybook opens on **Kitchen Sink**, where you can compare controls, charts, tables and alerts across presets, color modes and densities. **Reset** restores the examples and keeps your toolbar settings.

# Devhost Preview

The routed preview serves Storybook at `shadcn.localhost` through devhost v0.0.33 or newer. The manifest names its services with the bare host labels `shadcn` and `shadcn-snapshots`, and devhost's machine configuration supplies the domain: a custom `domainSuffix` changes the hostname, and a machine enrolled in [remote previews](https://alexgorbatchev.github.io/devhost/stacks/remote-previews/) serves the preview through its relay.

From this repository, start the configured Storybook service:

```sh
just run
```

`just run` starts the preview in the background and passes its arguments to `devhost start --detach`; `just run --local` keeps local routing on a machine enrolled in remote previews.

Open the hostname printed by devhost over HTTPS. The manifest allocates a port automatically and serves Storybook through the shared devhost HTTPS proxy. For local routing, the hostname must resolve to the machine running devhost; `.localhost` names need no DNS setup. The managed Caddy instance must be running (`devhost caddy start`).

After reinstalling dependencies or upgrading Storybook, restart a running preview with `devhost stack restart`, then reload its open tabs. The Storybook server does not pick up replaced packages while it runs.

Storybook binds to IPv4 loopback and allows the configured hostname in both Storybook and Vite. Caddy listens on all interfaces and serves HTTP as well as HTTPS, so the external devbox gateway can reach it. The direct `just storybook` preview remains available on `127.0.0.1:6006`.

# Troubleshooting

- **Components render without styling**: Check that your app imports the stylesheet, processes it with Tailwind v4, and imports the source stylesheet of each entry point it uses, such as `@alexgorbatchev/shadcn/sources/core.css`. If it registers the package's `dist` directory with `@source` instead, check that the path is relative to your stylesheet.
- **A feature dependency cannot be resolved**: Install the peers listed for that feature under [Optional features](#optional-features). Importing a feature does not install its peers.
- **An export is missing from the package root**: Import feature components, hooks, and types from their dedicated entry point, such as `@alexgorbatchev/shadcn/chart` or `@alexgorbatchev/shadcn/resizable` for `SplitView`.
- **The custom font does not appear**: Install `@fontsource-variable/jetbrains-mono` and import `@alexgorbatchev/shadcn/fonts.css`, or override `--ag-font` with your app's font stack.
- **Theme controls throw a provider error**: Render components that call `useTheme()` inside the document's `ThemeProvider`.
- **Docs use an unexpected palette**: Select the desired Theme toolbar option. System uses the saved preview preference when one exists, otherwise the operating system preference. Reload an open preview after its server restarts on a different port.
- **Storybook reports `No registered service with id "core/review" exists in this environment`**: The server was started before its packages were replaced, so it serves files from two Storybook versions. Restart the preview (`devhost stack restart`, or stop and rerun `just storybook`) and reload the page.
- **The routed preview is blank with a 502, while `curl` succeeds**: devhost releases before v0.0.33 can fail on browser page loads of Storybook. Upgrade to v0.0.33 or newer, then run `devhost restart`, because stacks keep running on the previous version until then. This restarts every devhost stack on the machine.

# License

[MIT](https://github.com/alexgorbatchev/shadcn/blob/main/LICENSE). See [third-party notices](https://github.com/alexgorbatchev/shadcn/blob/main/THIRD_PARTY_NOTICES.md) for component and font attribution.
