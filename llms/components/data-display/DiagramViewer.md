# DiagramViewer

Import from `@alexgorbatchev/shadcn/image-viewer`. `DiagramViewer` renders a live vector `<svg>` diagram inside the shared pan-and-zoom `ImageViewport` with `ImageZoomControl` (Fit, Fit width, zoom out/in up to 400%, keyboard shortcuts, drag/pinch/Mod+wheel, and `openingWidth` floor). Pair with `DiagramSurface` for inline rendering and `getMermaidThemeConfig` / `useMermaidTheme` to map active theme tokens onto Mermaid diagrams.

Story: @alexgorbatchev/shadcn/components/data-display/DiagramViewer
Source: src/components/stories/data-display/DiagramViewer.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/DiagramViewer.stories.tsx)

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
