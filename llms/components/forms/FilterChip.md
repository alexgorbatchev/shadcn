# FilterChip

Story: @alexgorbatchev/shadcn/components/forms/FilterChip
Source: src/components/stories/forms/FilterChip.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/forms/FilterChip.stories.tsx)

## Public imports

```tsx
import { FilterChip } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useState } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // What the active filter shows, such as "Showing 1 of 4 threads on ‘type scale’". It names the chip's group.
  children: ReactNode;
  // Clears the filter: from the clear button, or Escape while focus is inside the chip.
  onClear: () => void;
  // The action that clears the filter.
  clearLabel?: string;
  density?: Density;
}
```

## Default component

```tsx
FilterChip
```

## Default args

```tsx
{ children: "Showing 1 of 4 threads on ‘type scale and palette’", onClear: fn() }
```

## Default render

```tsx
(args) => (<div className="w-96">
      <FilterChip {...args}/>
    </div>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### EscapeClears

```tsx
{}
```

### ConsumerHandlesEscape

```tsx
{
    args: {
        onKeyDown: (event) => {
            if (event.key === "Escape")
                event.preventDefault();
        },
    }
}
```

### CustomClearLabel

```tsx
{
    args: { clearLabel: "Clear filter", children: "Mine · 3 of 12 threads" }
}
```

### FilteredList

```tsx
{
    render: function Render() {
        const items = ["Hero layout", "type scale and palette", "Footer links", "Pricing table"];
        const [filter, setFilter] = useState<string | undefined>("type scale and palette");
        const shown = filter ? items.filter((item) => item === filter) : items;
        return (<div className="flex w-96 flex-col gap-2">
        {filter && (<FilterChip onClear={() => setFilter(undefined)}>
            Showing {shown.length} of {items.length} threads on ‘{filter}’
          </FilterChip>)}
        <ul aria-label="Threads">
          {shown.map((item) => (<li key={item}>{item}</li>))}
        </ul>
      </div>);
    }
}
```

### NarrowSpacing

```tsx
{
    render: () => (<div className="w-[280px]">
      <FilterChip onClear={fn()}>Showing 2 of 2 threads · New</FilterChip>
    </div>)
}
```
