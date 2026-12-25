# StatusDot

StatusDot marks something new or waiting with a small SVG dot in `currentColor`, so forced colors keep it. `tone` is `primary` for new or waiting and `muted` for quieter states; `count` adds a number; `placement="corner"` pins it to the top end corner of a positioned parent such as an icon button. It is hidden from assistive technology, so say what it means in nearby text or the control's name.

Story: @alexgorbatchev/shadcn/components/data-display/StatusDot
Source: src/components/stories/data-display/StatusDot.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/data-display/StatusDot.stories.tsx)

## Public imports

```tsx
import { Button, StatusDot } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { BellIcon } from "lucide-react";
```

## React example

```tsx
import { StatusDot } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <p className="flex items-center gap-2 text-sm">
      <StatusDot />
      Needs your answers
    </p>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // A number beside the dot, such as the new items it rolls up; omitted for a single item.
  count?: number;
  placement?: "inline" | "corner" | null;
  tone?: "muted" | "primary" | null;
}
```

## Default component

```tsx
StatusDot
```

## Story controls

```tsx
{
    tone: { control: "select", options: ["primary", "muted"] },
    placement: { control: "select", options: ["inline", "corner"] },
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Inline

```tsx
{
    render: (args) => (<p className="flex items-center gap-2 text-sm">
      <StatusDot {...args}/>
      Needs your answers
    </p>)
}
```

### Tones

```tsx
{
    render: () => (<div className="flex items-center gap-4 text-sm">
      <StatusDot data-testid="primary"/>
      <StatusDot data-testid="muted" tone="muted"/>
    </div>)
}
```

### WithCount

```tsx
{
    args: { count: 3 }
}
```

### Corner

```tsx
{
    render: () => (<Button variant="outline" size="icon" aria-label="Notifications, unread" className="relative">
      <BellIcon aria-hidden="true"/>
      <StatusDot placement="corner"/>
    </Button>)
}
```
