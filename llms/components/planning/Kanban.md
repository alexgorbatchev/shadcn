# Kanban

Story: @alexgorbatchev/shadcn/components/planning/Kanban
Source: src/components/stories/planning/Kanban.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/planning/Kanban.stories.tsx)

## Public imports

```tsx
import { Button, Kanban, type KanbanItem, Text } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { PlusIcon, XIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
```

## Default render

```tsx
() => <Example />
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Disabled

```tsx
{
    render: () => <Example disabled/>
}
```

### Described

```tsx
{
    render: () => <Example isDescribed/>
}
```

### Restricted

```tsx
{
    render: () => <Example restricted/>
}
```

### ReadOnly

```tsx
{
    render: () => <ReadOnlyExample />
}
```

### ReadOnlyNarrow

```tsx
{
    render: () => <ReadOnlyExample width={320}/>
}
```

### ReadOnlyWide

```tsx
{
    render: () => <ReadOnlyExample width={1000}/>
}
```

### ReadOnlyDescribed

```tsx
{
    render: () => <ReadOnlyExample isDescribed/>
}
```

### Wide

```tsx
{
    render: () => (<div style={{ width: 1000 }}>
      <Example />
    </div>)
}
```

### ReadOnlyFill

```tsx
{
    render: () => <FillExample width={1000}/>
}
```

### ReadOnlyFillShort

```tsx
{
    render: () => <FillExample width={1000} items={readOnlyItems}/>
}
```

### FillShort

```tsx
{
    render: () => <FillExample width={1000} items={readOnlyItems} isEditable/>
}
```

### ReadOnlyFillNarrow

```tsx
{
    render: () => <FillExample width={320}/>
}
```

### Fill

```tsx
{
    render: () => <FillExample width={1000} isEditable/>
}
```

### ItemTooltip

```tsx
{
    render: () => <TooltipExample />
}
```

### ItemTooltipTouchMoves

```tsx
{
    render: () => <TooltipExample />
}
```

### Movable

```tsx
{
    render: () => <MovableExample width={1000}/>
}
```

### MovableRefusalClearsOnLeave

```tsx
{
    render: () => (<>
      <MovableExample width={1000}/>
      <button type="button">After the board</button>
    </>)
}
```

### MovableDisabled

```tsx
{
    render: () => <MovableExample width={1000} disabled/>
}
```

### MovableNarrow

```tsx
{
    render: () => <MovableExample width={320}/>
}
```

### MovableWide

```tsx
{
    render: () => <MovableExample width={1000}/>
}
```

### ReadOnlyArrival

```tsx
{
    render: () => <ArrivalExample />
}
```

### Flash

```tsx
{
    render: () => <FlashExample />
}
```

### FlashMovable

```tsx
{
    render: () => <FlashExample moveControls={false}/>
}
```

### FlashMoveControls

```tsx
{
    render: () => <FlashExample moveControls/>
}
```
