# ScrollArea

Story: @alexgorbatchev/shadcn/components/layout/ScrollArea
Source: src/components/stories/layout/ScrollArea.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/layout/ScrollArea.stories.tsx)

## Public imports

```tsx
import { ScrollArea, ScrollAreaContent, ScrollBar, cn, DirectionProvider } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import type { ComponentProps } from "react";
```

## React example

```tsx
import { ScrollArea } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <ScrollArea
      aria-label="Short release history"
      className="h-48 w-64 border border-border"
    >
      <p className="p-panel">Release 1</p>
    </ScrollArea>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
  // Take the remaining space of a parent flex layout, such as a Stack, and scroll within it.
  grow?: boolean;
  scrollbars?: ReactNode;
}
```

## Default component

```tsx
ScrollArea
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### NativeScrollbars

```tsx
{
    render: () => (<div role="region" aria-label="Native release history" tabIndex={0} className="h-48 w-64 overflow-auto border border-border bg-background">
      <ol className="flex w-192 flex-col gap-4 p-panel">
        {Array.from({ length: 30 }, (_, index) => (<li key={index}>Release {index + 1} — native browser scrolling in both directions</li>))}
      </ol>
    </div>)
}
```

### Default

```tsx
{
    render: ({ barClassName, ...args }) => (<ScrollArea {...args} aria-label="Release history" scrollbars={<ScrollBar className={barClassName}/>} className={(state) => cn("h-48 w-64 border border-border", typeof args.className === "function" ? args.className(state) : args.className)}>
      <ol className="flex flex-col gap-4 p-panel">
        {Array.from({ length: 30 }, (_, index) => (<li key={index}>Release {index + 1}</li>))}
      </ol>
    </ScrollArea>)
}
```

### FlexHeight

```tsx
{
    render: () => (<section data-scroll="none" aria-label="Release panel" className="flex max-h-64 w-64 flex-col gap-3 border p-4">
      <h2 className="shrink-0">Release panel</h2>
      <ScrollArea>
        <ol className="flex flex-col gap-3">
          {Array.from({ length: 30 }, (_, index) => (<li key={index}>Release {index + 1}</li>))}
        </ol>
      </ScrollArea>
      <p className="shrink-0">Stationary footer</p>
    </section>)
}
```

### StateCallback

```tsx
{
    render: ({ barClassName, ...args }) => (<ScrollArea {...args} aria-label="Release history" scrollbars={<ScrollBar className={barClassName}/>} className={(state) => cn("h-48 w-64 border border-border", typeof args.className === "function" ? args.className(state) : args.className)}>
      <ol className="flex flex-col gap-4 p-panel">
        {Array.from({ length: 30 }, (_, index) => (<li key={index}>Release {index + 1}</li>))}
      </ol>
    </ScrollArea>),
    args: { className: fn(() => "min-w-64"), barClassName: fn(() => "") }
}
```

### Horizontal

```tsx
{
    render: () => (<ScrollArea aria-label="Horizontal releases" className="h-24 w-64 border border-border" scrollbars={<ScrollBar orientation="horizontal"/>}>
      <ScrollAreaContent>
        <ol className="flex w-max gap-4 p-panel">
          {Array.from({ length: 12 }, (_, index) => (<li key={index} className="w-32 shrink-0">
              Release {index + 1}
            </li>))}
        </ol>
      </ScrollAreaContent>
    </ScrollArea>)
}
```

### RightToLeft

```tsx
{
    render: () => (<ScrollArea aria-label="Horizontal releases" className="h-24 w-64 border border-border" scrollbars={<ScrollBar orientation="horizontal"/>}>
      <ScrollAreaContent>
        <ol className="flex w-max gap-4 p-panel">
          {Array.from({ length: 12 }, (_, index) => (<li key={index} className="w-32 shrink-0">
              Release {index + 1}
            </li>))}
        </ol>
      </ScrollAreaContent>
    </ScrollArea>),
    decorators: [
        (Story) => (<DirectionProvider direction="rtl">
        <div dir="rtl">
          <Story />
        </div>
      </DirectionProvider>),
    ]
}
```

### BothDirections

```tsx
{
    render: () => (<ScrollArea aria-label="Release matrix" className="h-48 w-64 border border-border" scrollbars={<>
          <ScrollBar />
          <ScrollBar orientation="horizontal"/>
        </>}>
      <ol className="grid w-192 grid-cols-3 gap-4 p-panel">
        {Array.from({ length: 90 }, (_, index) => (<li key={index}>Release {index + 1}</li>))}
      </ol>
    </ScrollArea>)
}
```

### NoOverflow

```tsx
{
    render: () => (<ScrollArea aria-label="Short release history" className="h-48 w-64 border border-border">
      <p className="p-panel">Release 1</p>
    </ScrollArea>)
}
```

### KeepMounted

```tsx
{
    render: () => (<ScrollArea aria-label="Persistent track" className="h-48 w-64 border border-border" scrollbars={<ScrollBar keepMounted/>}>
      <p className="p-panel">Release 1</p>
    </ScrollArea>)
}
```

### VerticalRightToLeft

```tsx
{
    render: ({ barClassName, ...args }) => (<ScrollArea {...args} aria-label="Release history" scrollbars={<ScrollBar className={barClassName}/>} className={(state) => cn("h-48 w-64 border border-border", typeof args.className === "function" ? args.className(state) : args.className)}>
      <ol className="flex flex-col gap-4 p-panel">
        {Array.from({ length: 30 }, (_, index) => (<li key={index}>Release {index + 1}</li>))}
      </ol>
    </ScrollArea>),
    decorators: [
        (Story) => (<DirectionProvider direction="rtl">
        <div dir="rtl">
          <Story />
        </div>
      </DirectionProvider>),
    ]
}
```

### HorizontalScrollbarClearsContent

```tsx
{
    render: () => (<ScrollArea aria-label="Release names" className="w-64 border border-border" scrollbars={<ScrollBar orientation="horizontal"/>}>
      <ol className="w-max px-panel pt-panel">
        <li>Release 1 — the first public build with native scrolling</li>
        <li data-testid="last-line">Release 2 — the build that added horizontal scrollbars</li>
      </ol>
    </ScrollArea>)
}
```
