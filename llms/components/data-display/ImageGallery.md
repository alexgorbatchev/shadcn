# ImageGallery

Import `ImageGallery` and `MediaShell` from `@alexgorbatchev/shadcn/image-viewer`. `MediaShell` is the full-screen shell every image, comparison, gallery and diagram opens in: `title` (one line, truncated) and an optional `description` in the header, an always visible Close, and `children` filling the stage; `onOpenChange` receives Base UI's change details, so Escape can close an inner layer first with `details.cancel()`. `ImageGallery` steps through `items` (`{ key, src, alt, label }`) in one `ImageViewer` at the controlled `index`, keeping the zoom and viewed position between items so the same area of each can be compared. Its toolbar holds the zoom bar, Previous, "n of m" and Next (named by `previousLabel` and `nextLabel`, disabled with a reason at either end), an optional "Compare all" toggle (enabled by `allowCompareAll` or `renderItemFooter`) that shows every item side by side with synchronized scrolling and per-item footers, and then `toolbar`, such as a Choose action; Left and Right step on the focused stage only at Fit, where arrows do not pan, and each step is announced politely as "<label> · n of m". `overlay`, `imageRef`, `stageRef`, `onStageKeyDown` and `stageKeyShortcuts` pass to the viewer. Name the shell after the shown item.

Story: @alexgorbatchev/shadcn/components/data-display/ImageGallery
Source: src/components/stories/data-display/ImageGallery.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/ImageGallery.stories.tsx)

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
