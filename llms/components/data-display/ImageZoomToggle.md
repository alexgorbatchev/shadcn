# ImageZoomToggle

Import from `@alexgorbatchev/shadcn/image-viewer`. A two-option toggle for ImageViewer and ImageComparison zoom that consumers place in a header or toolbar. "Fit to screen" and "Original size" are pressed-state toggles with constant names, so assistive technology announces the active zoom through `aria-pressed`. Original size sets zoom `1`; other numeric zooms, such as 150% from the ImageViewer zoom bar, press neither option. `label` names the group (default "Zoom"); `size`, `orientation`, `layout`, `disabled`, and `density` follow ToggleGroup.

Story: @alexgorbatchev/shadcn/components/data-display/ImageZoomToggle
Source: src/components/stories/data-display/ImageZoomToggle.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/ImageZoomToggle.stories.tsx)

## Public imports

```tsx
import { ImageZoomToggle, type ImageZoom } from "@alexgorbatchev/shadcn/image-viewer";
```

## Supporting imports

```tsx
import { useState } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  onZoomChange: (zoom: ImageZoom) => void;
  zoom: ImageZoom;
  className?: string;
  density?: Density;
  disabled?: boolean;
  // Accessible name of the control group. Defaults to "Zoom".
  label?: string;
  // `fill` stretches the options across the parent width.
  layout?: "content" | "fill";
  orientation?: "horizontal" | "vertical";
  size?: "default" | "sm" | "lg";
}
```

## Default component

```tsx
ImageZoomToggle
```

## Story controls

```tsx
{
    zoom: { control: "inline-radio", options: ["fit", 1, 2] },
    size: { control: "select", options: ["sm", "default", "lg"] },
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    layout: { control: "inline-radio", options: ["content", "fill"] },
    density: { control: "select", options: ["compact", "comfortable"] },
}
```

## Default args

```tsx
{ zoom: "fit", onZoomChange: fn() }
```

## Default render

```tsx
function Render(args) {
    const [zoom, setZoom] = useState<ImageZoom>(args.zoom);
    return (<ImageZoomToggle {...args} zoom={zoom} onZoomChange={(next) => {
            setZoom(next);
            args.onZoomChange(next);
        }}/>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### VerticalFill

```tsx
{
    args: { orientation: "vertical", layout: "fill", label: "Screenshot zoom", zoom: 1 },
    globals: { density: "compact" }
}
```

### Disabled

```tsx
{
    args: { disabled: true }
}
```
