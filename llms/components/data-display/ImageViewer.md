# ImageViewer

Import from `@alexgorbatchev/shadcn/image-viewer`. ImageViewer fills the container it is given, such as a `DialogContent size="fullscreen"` body, and shows one framed image in a native scroll viewport. `fit` scales the image down proportionally to fit both dimensions, centered and without scrollbars, and never upscales it; `fit-width` fills the width and scrolls vertically; a number is a scale from the fitted one up to 4 (400%), so `1` shows natural size. Without `zoom` or `defaultZoom` it opens at `fit`, or at `fit-width` for an image much taller than the stage, and never narrower than `openingWidth`. Zooming keeps the viewed center. The stage, named "<alt>, <percent>", owns its gestures: a drag pans, two fingers pinch-zoom and Mod+wheel zooms around the pointer, so a touch never reaches overlay content unless it handles the pointer itself, such as `ImageRegionSelect`; while focused it takes + or = (zoom in), − (zoom out), 0 (fit), 1 (100%) and arrows (pan while larger than the stage), and `onStageKeyDown` runs first to add or replace keys. `showZoomControl` shows the zoom bar (Fit, Fit width, −, percent, +) in a toolbar row, and `toolbar` adds further controls to that row, which wraps onto further rows when its controls do not fit. `overlay` renders content sized and positioned exactly over the rendered image at every zoom, `imageRef` and `overlayRef` expose the rendered image box, and `getNormalizedImagePoint(event, box)` maps pointer coordinates to 0–1 image coordinates. `ImageRegionSelect` is a region tool for the overlay: a drag draws a region, a click places a half-size region centred on it and a second click makes the two clicks opposite corners; it reports each region through `onRegionChange` and draws the placed `region` with its text form (`formatImageRegion`, "Region 60% × 50% at 25%, 25%") as its accessible name. For keyboard placement, `placeImageRegion()` gives the half-size region in the middle and `applyImageRegionKey(region, key, shiftKey)` moves it by 5% with arrows or resizes it with Shift+arrows from `onStageKeyDown`; `ImageRegionFields` shows Left, Top, Width and Height as percent fields that take typed values.

Story: @alexgorbatchev/shadcn/components/data-display/ImageViewer
Source: src/components/stories/data-display/ImageViewer.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/ImageViewer.stories.tsx)

## Public imports

```tsx
import { ImageRegionFields, ImageRegionSelect, applyImageRegionKey, formatImageRegion, placeImageRegion, ImageViewer, ImageZoomToggle, getNormalizedImagePoint, type IImageRect, type IImageViewerProps, type INormalizedImagePoint, type ImageZoom } from "@alexgorbatchev/shadcn/image-viewer";
import { Button, Toggle, Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { Maximize2Icon, MessageSquarePlusIcon, SquareDashedMousePointerIcon } from "lucide-react";
import { useState, type ReactElement } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  alt: string;
  src: string;
  // CORS mode for the image request.
  crossOrigin?: "anonymous" | "use-credentials";
  // Initial zoom when uncontrolled. Defaults to the opening zoom: `fit`, or `fit-width` for an image taller than the
  // viewport, and never narrower than `openingWidth`.
  defaultZoom?: ImageZoom;
  density?: Density;
  // The rendered `<img>`, whose bounding box is the rendered image box.
  imageRef?: Ref<HTMLImageElement>;
  // Accessible name of the stage, followed by the zoom percent. Defaults to `alt`.
  label?: string;
  onError?: ((event: SyntheticEvent<HTMLImageElement>) => void);
  onLoad?: ((event: SyntheticEvent<HTMLImageElement>) => void);
  // Runs for keys pressed while the stage has focus, before its own zoom and pan keys; call `preventDefault()` to
  // replace one. Declare the keys it handles in `stageKeyShortcuts`.
  onStageKeyDown?: ((event: KeyboardEvent<HTMLDivElement>) => void);
  onZoomChange?: ((zoom: ImageZoom) => void);
  // Width in CSS pixels the image had where it was opened from, such as a page thumbnail. Without a controlled or
  // default zoom, the viewer opens no narrower than this.
  openingWidth?: number;
  // Content sized and positioned exactly over the rendered image at every zoom level, such as region selections or
  // markers. Position children in percentages, and normalize pointer positions with `getNormalizedImagePoint`.
  overlay?: ReactNode;
  // The overlay box, rendered only when `overlay` is provided.
  overlayRef?: Ref<HTMLDivElement>;
  // Shows the zoom bar (Fit, Fit width, zoom out, percent, zoom in) in a toolbar row above the image. Place
  // `ImageZoomToggle` yourself instead to put a simpler control in a header.
  showZoomControl?: boolean;
  // Further `aria-keyshortcuts` of the stage, such as "R".
  stageKeyShortcuts?: string;
  // The focusable stage that scrolls the image.
  stageRef?: Ref<HTMLDivElement>;
  // Further controls in the toolbar row after the zoom bar, such as comment actions. Renders the row on its own too.
  // Controls that do not fit wrap onto further rows, so every control stays visible on narrow screens.
  toolbar?: ReactNode;
  // Controlled zoom.
  zoom?: ImageZoom;
}
```

## Default component

```tsx
ImageViewer
```

## Story controls

```tsx
{
    defaultZoom: { control: "inline-radio", options: ["fit", "fit-width", 1, 2] },
    showZoomControl: { control: "boolean" },
    density: { control: "select", options: ["compact", "comfortable"] },
}
```

## Default args

```tsx
{ src: fixture_largeScreenshot, alt: "Dashboard screenshot", onZoomChange: fn() }
```

## Default render

```tsx
(args) => (<div className="h-80 w-full border border-border">
      <ImageViewer {...args}/>
    </div>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### FitToScreen

```tsx
{
    args: { defaultZoom: "fit" }
}
```

### OriginalSize

```tsx
{
    args: { defaultZoom: 1 }
}
```

### OpensTallImagesAtFitWidth

```tsx
{
    args: { src: fixture_tallScreenshot, alt: "Tall page", openingWidth: 400 }
}
```

### SmallImage

```tsx
{
    args: { src: fixture_smallScreenshot, alt: "Toolbar screenshot" }
}
```

### ZoomBar

```tsx
{
    args: { showZoomControl: true, defaultZoom: "fit" }
}
```

### RestoresViewedCenter

```tsx
{
    args: { showZoomControl: true, defaultZoom: 1 }
}
```

### NarrowToolbar

```tsx
{
    args: { defaultZoom: "fit", showZoomControl: true },
    render: (args) => (
    // A 320 px column in a wide window, where the zoom bar keeps its full padding. macOS lays out fractional glyph
    // widths, which need a few pixels more than Linux.
    <div className="flex h-96 w-80 flex-col border border-border">
      <ImageViewer {...args} toolbar={<>
            <Toggle variant="outline" size="sm">
              <SquareDashedMousePointerIcon aria-hidden="true" data-icon="inline-start"/>
              Comment on a region
            </Toggle>
            <Button variant="outline" size="sm">
              <MessageSquarePlusIcon aria-hidden="true" data-icon="inline-start"/>
              Comment on image
            </Button>
          </>}/>
    </div>)
}
```

### RegionTool

```tsx
{
    args: { defaultZoom: "fit" },
    render: (args) => <RegionToolExample {...args}/>
}
```

### OverlayCoordinates

```tsx
{
    render: (args) => <OverlayExample {...args}/>
}
```

### FullscreenDialog

```tsx
{
    render: (args) => <FullscreenExample {...args}/>
}
```

### LoadError

```tsx
{
    args: { src: fixture_brokenImage, alt: "Missing screenshot" }
}
```
