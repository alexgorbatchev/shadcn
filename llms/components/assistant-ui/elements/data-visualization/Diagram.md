# Diagram

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/Diagram
Source: src/components/stories/assistant-ui/elements/data-visualization/Diagram.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/data-visualization/Diagram.stories.tsx)

## Public imports

```tsx
import { Diagram } from "@alexgorbatchev/shadcn/assistant-ui/diagram";
```

## Supporting imports

```tsx
import { useState } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  children: ReactNode;
  title: string;
  zoom: number;
  onExpand?: (() => void);
  onReset?: (() => void);
  onZoomIn?: (() => void);
  onZoomOut?: (() => void);
}
```

## Default component

```tsx
Diagram
```

## Default args

```tsx
{
    title: "Request lifecycle",
    zoom: 1,
    children: "Request → Service → Response",
    onZoomIn: fn(),
    onZoomOut: fn(),
    onReset: fn(),
    onExpand: fn(),
}
```

## Default render

```tsx
function Interactive(args) {
    const [zoom, setZoom] = useState(args.zoom);
    return (<Diagram {...args} zoom={zoom} onZoomIn={args.onZoomIn &&
            (() => {
                args.onZoomIn?.();
                setZoom((value) => value + 0.25);
            })} onZoomOut={args.onZoomOut &&
            (() => {
                args.onZoomOut?.();
                setZoom((value) => value - 0.25);
            })} onReset={args.onReset &&
            (() => {
                args.onReset?.();
                setZoom(1);
            })}/>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Controls

```tsx
{}
```

### ReadOnly

```tsx
{
    args: { onZoomIn: undefined, onZoomOut: undefined, onReset: undefined, onExpand: undefined }
}
```
