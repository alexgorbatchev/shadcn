# ImageSwipeDivider

Import from `@alexgorbatchev/shadcn/image-viewer`. ImageSwipeDivider is the draggable line between two images stacked in one box, for an app that loads and places its images itself and holds the position; `ImageComparison` does all of that. Put it last in a positioned box, and clip the before image to its first `value` percent. The arrow keys move it by 1, and Page Up and Page Down by 10.

Story: @alexgorbatchev/shadcn/components/data-display/ImageSwipeDivider
Source: src/components/stories/data-display/ImageSwipeDivider.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/ImageSwipeDivider.stories.tsx)

## Public imports

```tsx
import { ImageSwipeDivider } from "@alexgorbatchev/shadcn/image-viewer";
```

## Supporting imports

```tsx
import { useState } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  afterLabel: string;
  beforeLabel: string;
  onValueChange: (value: number) => void;
  // Percentage of the image width showing the before image, from the left edge.
  value: number;
}
```

## Default component

```tsx
ImageSwipeDivider
```

## Default args

```tsx
{ beforeLabel: "Baseline", afterLabel: "Current" }
```

## Default render

```tsx
function Render(args) {
    const [value, setValue] = useState(30);
    return (<div className="relative h-48 w-80">
        <div className="absolute inset-0 bg-chart-1"/>
        <div data-testid="before" className="absolute inset-0 bg-chart-2" style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}/>
        <ImageSwipeDivider {...args} value={value} onValueChange={setValue}/>
      </div>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Controlled

```tsx
{}
```
