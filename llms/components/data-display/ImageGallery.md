# ImageGallery

Import `ImageGallery` and `MediaShell` from `@alexgorbatchev/shadcn/image-viewer`. `MediaShell` is the full-screen shell every image, comparison, gallery and diagram opens in: `title` (one line, truncated) and an optional `description` in the header, an always visible Close, and `children` filling the stage; `onOpenChange` receives Base UI's change details, so Escape can close an inner layer first with `details.cancel()`. `ImageGallery` steps through `items` (`{ key, src, alt, label }`) in one `ImageViewer` at the controlled `index`, keeping the zoom and viewed position between items so the same area of each can be compared. Its toolbar holds the zoom bar, Previous, "n of m" and Next (named by `previousLabel` and `nextLabel`, disabled with a reason at either end), an optional "Compare all" toggle (enabled by `allowCompareAll` or `renderItemFooter`) that shows every item side by side with synchronized scrolling and per-item footers, and then `toolbar`, such as a Choose action; Left and Right step on the focused stage only at Fit, where arrows do not pan, and each step is announced politely as "<label> · n of m". `overlay`, `imageRef`, `stageRef`, `onStageKeyDown` and `stageKeyShortcuts` pass to the viewer. Name the shell after the shown item.

Story: @alexgorbatchev/shadcn/components/data-display/ImageGallery
Source: src/components/stories/data-display/ImageGallery.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/data-display/ImageGallery.stories.tsx)

## Public imports

```tsx
import { ImageGallery, MediaShell, type IImageGalleryItem, type IImageGalleryProps } from "@alexgorbatchev/shadcn/image-viewer";
import { Button } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { CheckIcon, Maximize2Icon } from "lucide-react";
import { useState, type ReactElement } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // The shown item's position in `items`.
  index: number;
  items: readonly IImageGalleryItem[];
  onIndexChange: (index: number) => void;
  // Offers the Compare all toggle when there are at least two items. Enabled automatically when `renderItemFooter`, `compareAll`, or `onCompareAllChange` is passed.
  allowCompareAll?: boolean;
  // Controlled side-by-side mode showing every item together with synchronized scrolling.
  compareAll?: boolean;
  // Label of the Compare all toggle button. Defaults to "Compare all".
  compareAllLabel?: string;
  // Initial side-by-side mode when uncontrolled. Defaults to `false`.
  defaultCompareAll?: boolean;
  density?: Density;
  imageRef?: Ref<HTMLImageElement>;
  // Accessible name of the stage, followed by the zoom percent. Defaults to the shown item's label.
  label?: string;
  // Accessible name of the step forward button. Defaults to "Next image".
  nextLabel?: string;
  onCompareAllChange?: ((compareAll: boolean) => void);
  // Runs for keys on the focused stage before the gallery's own; call `preventDefault()` to replace one.
  onStageKeyDown?: ((event: KeyboardEvent<HTMLDivElement>) => void);
  // Width in CSS pixels the first shown image had where it was opened from; see `ImageViewer`.
  openingWidth?: number;
  // Content positioned over the shown image; see `ImageViewer`.
  overlay?: ReactNode;
  // Accessible name of the step back button. Defaults to "Previous image".
  previousLabel?: string;
  // Footer rendered below each item in Compare all mode, such as a per-option Choose button.
  renderItemFooter?: ((item: IImageGalleryItem, index: number) => ReactNode);
  // Further `aria-keyshortcuts` of the stage, such as "R".
  stageKeyShortcuts?: string;
  stageRef?: Ref<HTMLDivElement>;
  // Further controls in the toolbar row after the stepper, such as a Choose action.
  toolbar?: ReactNode;
}
```

## Default component

```tsx
ImageGallery
```

## Default args

```tsx
{ items: ITEMS, index: 0, onIndexChange: fn() }
```

## Default render

```tsx
(args) => <GalleryInShell items={args.items} onIndexChange={args.onIndexChange}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### StepAndChoose

```tsx
{
    render: (args) => <GalleryInShell items={args.items} onIndexChange={args.onIndexChange} onChoose={chooseSpy}/>
}
```

### CompareAll

```tsx
{
    render: (args) => <GalleryInShell items={args.items} onIndexChange={args.onIndexChange} onChoose={chooseSpy}/>
}
```

### Empty

```tsx
{
    args: { items: [] },
    render: (args) => (<div className="h-64">
      <ImageGallery items={args.items} index={0} onIndexChange={args.onIndexChange}/>
    </div>)
}
```
