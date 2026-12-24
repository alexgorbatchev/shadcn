# ImageComparison

Import from `@alexgorbatchev/shadcn/image-viewer`. ImageComparison fills its container and compares `before` and `after` images (`{ src, alt, crossOrigin? }`) labelled by `beforeLabel` and `afterLabel` (default "Before" and "After"). `toggle` (the default) shows one image, chosen by the "Shown image" control or B and A on the focused stage (`side`, default `after`), and the "Hold to show before" (or "after") button shows the other image while a pointer, Space, or Enter is held; the header announces the shown image. `swipe` stacks both images; the divider is a slider (0–100, arrows ±1, Page Up/Page Down ±10, Home/End) whose handle drags with pointer capture. `side-by-side` shows labelled panes left and right (`horizontal`) or top and bottom (`vertical`, chosen automatically when the stage is taller than wide unless controlled) that scroll in sync when zoomed. Every mode starts fitted and offers original size (zoom `1`) with edge-fade scroll hints when content extends out of view; the focused stage also takes the ImageViewer stage keys, Mod+wheel and pinch, and its name ends with the zoom percent. A differently sized before image is drawn inside the after image box, and the toolbar reports the mismatch. "Highlight differences" compares pixels on first use, caches the result per image pair, outlines changed regions, and offers a "Change n of m" stepper (`N` / `Shift+N` on the stage, centering each change in every shown pane, and jumping to the first change at original size); it is disabled with a reason when pixels cannot be read. `toolbar`, `beforeOverlay`, `afterOverlay`, `stageOverlay`, and `onCommentDifference` let consumers host region comments in every mode. Controls sit above the stage so images use the full width: on one line when it is wide, on two below that, and on a phone each group of controls fills its own line.

Story: @alexgorbatchev/shadcn/components/data-display/ImageComparison
Source: src/components/stories/data-display/ImageComparison.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/ImageComparison.stories.tsx)

## Public imports

```tsx
import { ImageComparison, type IImageComparisonProps, type ImageComparisonMode, type ImageComparisonOrientation, type ImageZoom } from "@alexgorbatchev/shadcn/image-viewer";
import { Button, Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { Maximize2Icon } from "lucide-react";
import { useState, type ReactElement } from "react";
```

## Default component

```tsx
ImageComparison
```

## Story controls

```tsx
{
    defaultMode: { control: "inline-radio", options: ["toggle", "swipe", "side-by-side"] },
    defaultOrientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    defaultZoom: { control: "inline-radio", options: ["fit", 1, 2] },
    defaultShowDifferences: { control: "boolean" },
    showToolbar: { control: "boolean" },
    density: { control: "select", options: ["compact", "comfortable"] },
}
```

## Default args

```tsx
{
    before: { src: fixture_beforeScreenshot, alt: BEFORE_ALT },
    after: { src: fixture_afterScreenshot, alt: AFTER_ALT },
    onModeChange: fn(),
    onSideChange: fn(),
    onOrientationChange: fn(),
    onZoomChange: fn(),
    onShowDifferencesChange: fn(),
}
```

## Default render

```tsx
(args) => (<div className="h-[36rem] w-full border border-border">
      <ImageComparison {...args}/>
    </div>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Toggle

```tsx
{}
```

### ShownSide

```tsx
{
    args: { defaultSide: "before" }
}
```

### PhoneToolbar

```tsx
{
    globals: { density: "touch" },
    decorators: [
        (Story) => (<div className="h-150 w-85">
        <Story />
      </div>),
    ]
}
```

### SmallestPhoneToolbar

```tsx
{
    globals: { density: "touch" },
    decorators: [
        (Story) => (<div className="h-150 w-72">
        <Story />
      </div>),
    ]
}
```

### Swipe

```tsx
{
    args: { defaultMode: "swipe" }
}
```

### SideBySide

```tsx
{
    args: { defaultMode: "side-by-side" }
}
```

### HighlightDifferences

```tsx
{}
```

### NoDifferences

```tsx
{
    args: {
        before: { src: fixture_afterScreenshot, alt: BEFORE_ALT },
        defaultShowDifferences: true,
        defaultMode: "swipe",
    }
}
```

### SizeMismatch

```tsx
{
    args: { before: { src: fixture_widerBeforeScreenshot, alt: BEFORE_ALT }, defaultMode: "side-by-side" }
}
```

### UnreadablePixels

```tsx
{
    args: { before: { src: fixture_brokenImage, alt: BEFORE_ALT } }
}
```

### ModeChangesKeepViewedCenter

```tsx
{
    args: { defaultZoom: 1 }
}
```

### Controlled

```tsx
{
    render: (args) => <ControlledComparison {...args}/>
}
```

### WithoutToolbar

```tsx
{
    args: { showToolbar: false, defaultMode: "swipe", beforeLabel: "Baseline", afterLabel: "Candidate" }
}
```

### StepThroughChanges

```tsx
{
    args: {
        before: { src: fixture_widerBeforeScreenshot, alt: BEFORE_ALT },
        defaultMode: "side-by-side",
        defaultShowDifferences: true,
        onCommentDifference: fn(),
    }
}
```

### FullscreenDialog

```tsx
{
    render: (args) => <FullscreenComparison {...args}/>
}
```
