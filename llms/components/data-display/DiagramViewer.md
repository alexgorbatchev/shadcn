# DiagramViewer

Import from `@alexgorbatchev/shadcn/image-viewer`. `DiagramViewer` renders a live vector `<svg>` diagram inside the shared pan-and-zoom `ImageViewport` with `ImageZoomControl` (Fit, Fit width, zoom out/in up to 400%, keyboard shortcuts, drag/pinch/Mod+wheel, and `openingWidth` floor). Pair with `DiagramSurface` for inline rendering and `getMermaidThemeConfig` / `useMermaidTheme` to map active theme tokens onto Mermaid diagrams.

Story: @alexgorbatchev/shadcn/components/data-display/DiagramViewer
Source: src/components/stories/data-display/DiagramViewer.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/data-display/DiagramViewer.stories.tsx)

## Public imports

```tsx
import { DiagramSurface, DiagramViewer, MediaShell, useMermaidTheme } from "@alexgorbatchev/shadcn/image-viewer";
import { Button } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { Maximize2Icon } from "lucide-react";
import { useState, type ReactElement } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // Accessible name of both the diagram and the zoom stage (followed by the zoom percent).
  label: string;
  // Rendered SVG markup for the live diagram.
  svg: string;
  // Initial zoom when uncontrolled. Defaults to the opening zoom: `fit`, or `fit-width` for tall diagrams, and never
  // narrower than `openingWidth`.
  defaultZoom?: ImageZoom;
  density?: Density;
  // Optional plain-language description attached to the live SVG via `aria-describedby`.
  description?: string;
  // Natural size of the diagram; inferred from the SVG's `viewBox` when omitted.
  naturalSize?: IImageSize;
  // Runs for keys pressed while the stage has focus, before its own zoom and pan keys.
  onStageKeyDown?: ((event: KeyboardEvent<HTMLDivElement>) => void);
  onZoomChange?: ((zoom: ImageZoom) => void);
  // Width in CSS pixels the diagram had where it was opened from on the page. Without a controlled or default zoom,
  // the viewer opens no narrower than this so labels stay at least as large as inline under browser zoom.
  openingWidth?: number;
  // Shows the zoom bar (Fit, Fit width, zoom out, percent, zoom in) in a toolbar row above the diagram.
  showZoomControl?: boolean;
  // Further `aria-keyshortcuts` of the stage.
  stageKeyShortcuts?: string;
  // The focusable stage that scrolls and pans the diagram.
  stageRef?: Ref<HTMLDivElement>;
  // Further controls in the toolbar row after the zoom bar, such as Comment on diagram.
  toolbar?: ReactNode;
  // Controlled zoom.
  zoom?: ImageZoom;
}
```

## Default component

```tsx
DiagramViewer
```

## Default args

```tsx
{
    svg: buildThemedSequenceSvg({
        background: "#121417",
        actorBkg: "#1c1f24",
        actorBorder: "#6f7783",
        actorTextColor: "#eceff3",
        signalColor: "#a3abb6",
        signalTextColor: "#eceff3",
        fontFamily: "JetBrains Mono Variable, monospace",
    }),
    label: "Payments failure sequence",
    showZoomControl: true,
    onZoomChange: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### ZoomableLiveSvg

```tsx
{
    render: (args) => <ThemedDiagramViewer showZoomControl={args.showZoomControl} onZoomChange={args.onZoomChange}/>
}
```

### FullscreenShell

```tsx
{
    render: () => <FullscreenDiagramExample />
}
```
