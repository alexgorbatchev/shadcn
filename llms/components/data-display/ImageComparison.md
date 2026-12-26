# ImageComparison

Import `ImageComparison` from `@alexgorbatchev/shadcn/image-viewer` and set a height on its container. Pass `before` and `after` images with `src`, `alt` and optional `crossOrigin`.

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

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  after: IImageComparisonSource;
  before: IImageComparisonSource;
  // Defaults to "After".
  afterLabel?: string;
  // Content positioned over the after image (after pane in side-by-side, stage in toggle and swipe).
  afterOverlay?: ReactNode;
  // Defaults to "Before".
  beforeLabel?: string;
  // Content positioned over the before image (before pane in side-by-side, stage in toggle and swipe).
  beforeOverlay?: ReactNode;
  // Initial mode when uncontrolled. Defaults to `toggle`.
  defaultMode?: ImageComparisonMode;
  // Initial side-by-side arrangement when uncontrolled. Omit to choose automatically from the stage shape.
  defaultOrientation?: StackDirection;
  // Initial difference highlighting when uncontrolled. Defaults to false.
  defaultShowDifferences?: boolean;
  // Initial image shown in `toggle` mode when uncontrolled. Defaults to `after`.
  defaultSide?: ImageComparisonSide;
  // Initial zoom when uncontrolled. Defaults to `fit`.
  defaultZoom?: ImageZoom;
  density?: Density;
  // Accessible name of the comparison. Defaults to "Image comparison".
  label?: string;
  // Controlled presentation mode.
  mode?: ImageComparisonMode;
  // Renders a Comment button on each highlighted changed region and calls this when activated.
  onCommentDifference?: ((region: IImageDiffRegion, index: number, diff: IImageDiff) => void);
  onModeChange?: ((mode: ImageComparisonMode) => void);
  onOrientationChange?: ((orientation: ImageComparisonOrientation) => void);
  onShowDifferencesChange?: ((showDifferences: boolean) => void);
  onSideChange?: ((side: ImageComparisonSide) => void);
  // Runs before the stage keys while a comparison viewport has focus; call `preventDefault()` to replace a key.
  onStageKeyDown?: ((event: KeyboardEvent<HTMLDivElement>, side: ImageComparisonSide) => void);
  // Receives swipe divider position updates (0–100, percent showing the before image).
  onSwipePositionChange?: ((position: number) => void);
  onZoomChange?: ((zoom: ImageZoom) => void);
  // Controlled side-by-side arrangement. Omit to choose from the stage shape (vertical when taller than wide).
  orientation?: StackDirection;
  // Controlled difference highlighting.
  showDifferences?: boolean;
  // Shows the comparison controls. Defaults to true.
  showToolbar?: boolean;
  // Uses the incremental zoom control (Fit, Fit width, −, %, +) instead of the two-way Fit/Original toggle.
  showZoomControl?: boolean;
  // Controlled image shown in `toggle` mode.
  side?: ImageComparisonSide;
  // Further `aria-keyshortcuts` handled through `onStageKeyDown`, such as "R Enter".
  stageKeyShortcuts?: string;
  // Content positioned above the single stage in toggle and swipe modes, such as an active region tool.
  stageOverlay?: ReactNode;
  // Further controls in the toolbar row after the comparison controls, such as comment actions.
  toolbar?: ReactNode;
  // Controlled zoom shared by every mode.
  zoom?: ImageZoom;
}
```

## Default component

```tsx
ImageComparison
```

## Story controls

```tsx
{
    beforeLabel: { control: "text" },
    afterLabel: { control: "text" },
    before: { control: false, description: `Before image. Example: ${BEFORE_ALT}.` },
    after: { control: false, description: `After image. Example: ${AFTER_ALT}.` },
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
    beforeLabel: "Before",
    afterLabel: "After",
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
{
    render: (args) => (<div className="@container w-full">
      <div className="h-[36rem] w-full border border-border @max-md:h-[min(36rem,calc(4rem+6*var(--ag-control-h)+62.5cqi))]">
        <ImageComparison {...args}/>
      </div>
    </div>)
}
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
