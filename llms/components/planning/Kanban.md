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
import { ArrowUpIcon, PlusIcon, XIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  columns: readonly KanbanColumn[];
  items: readonly T[];
  label: string;
  canMove?: ((item: T, columnId: string) => boolean);
  density?: Density;
  // Extra words for a card's accessible description, such as the exact times behind the ages it shows. Return nothing
  // for a card that needs none.
  describeItem?: ((item: T) => ReactNode);
  disabled?: boolean;
  // Shown in a column without cards.
  emptyLabel?: ReactNode;
  // Fill the container's height and scroll inside it, both ways, keeping each column's heading and count in view while
  // its cards scroll under it. Side by side, every column reaches the board's end, so a short column keeps its heading
  // in view too. The container must bound the board's height, for example as a flex child with `min-h-0`. Without it
  // the board grows with its cards and the page scrolls.
  fill?: boolean;
  // Cards that just arrived, such as one the person added or one that another person moved: each plays one highlight,
  // a fade from the primary tint back to the card's own fill, when its id enters the list, and plays again only after
  // leaving the list and entering it anew. Under reduced motion the tint holds, then clears at once. The highlight is
  // visual only: announce the arrival yourself. Every card element carries its item's id as `data-kanban-card`, so a
  // card the person just added can be found and focused, which also makes it the board's Tab stop.
  flashItemIds?: readonly string[];
  // Why a card cannot go to a place, in words for the person, or nothing when it can. A drag over a refused place shows
  // the reason under that column's heading and drops nothing there; a refused key move shows it the same way. Applies
  // together with `canMove`. Only without `moveControls`.
  getMoveRefusal?: ((item: T, target: KanbanMoveTarget) => string | undefined);
  // A read-only card's whole text, shown in a tooltip while the card cuts any of its text short (a `Text` with `lines` or
  // `truncate`). It opens on pointer hover, on keyboard focus, and on a touch long-press, which then does not activate
  // the card. Repeat the same text in the card's accessible name or `describeItem`: a tooltip is not announced.
  itemTooltip?: ((item: T) => ReactNode);
  // With `onItemsChange`, false leaves out each card's Move to select and up and down buttons. The board then keeps the
  // read-only board's layout, Tab stop, arrow keys, Enter, `describeItem` and `itemTooltip`, and cards move by dragging
  // and by keys on the focused card: Mod+Shift+Left and Right to the neighbouring column, Alt+Up and Down within its
  // column. Focus stays on the moved card. The board speaks nothing: announce each move and refusal yourself. Give
  // people a pointer way to move that is not dragging, such as Move to… in a card menu.
  moveControls?: boolean;
  // Receives the reordered items after a move, and the move itself. Omit it for a read-only board: cards cannot be
  // dragged and show no move controls, the board is one Tab stop, arrow keys move between cards and Enter activates the
  // card's first link or button. Its columns end after their last card, except with `fill`, and stacked columns show
  // their heading over their cards without a panel.
  onItemsChange?: ((items: T[], move: KanbanMove<T>) => void);
  // Called with the reason when a key move is refused, or a drag ends over a refused place, so the consumer can
  // announce it once. The board shows the reason but does not speak it. Only without `moveControls`.
  onMoveRefused?: ((item: T, reason: string) => void);
  renderItem?: ((item: T) => ReactNode);
}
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
    decorators: [
        (Story) => (<ScrollableExample label="Wide board preview" hint="Scroll to see all three columns">
        <Story />
      </ScrollableExample>),
    ],
    render: () => <ReadOnlyExample width={wideBoardWidth}/>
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
    decorators: [
        (Story) => (<ScrollableExample label="Wide board preview" hint="Scroll to see all three columns">
        <Story />
      </ScrollableExample>),
    ],
    render: () => (<div style={{ width: wideBoardWidth }}>
      <Example />
    </div>)
}
```

### ReadOnlyFill

```tsx
{
    decorators: [
        (Story) => (<ScrollableExample label="Wide board preview" hint="Scroll to see all three columns">
        <Story />
      </ScrollableExample>),
    ],
    render: () => <FillExample width={wideBoardWidth}/>
}
```

### ReadOnlyFillShort

```tsx
{
    decorators: [
        (Story) => (<ScrollableExample label="Wide board preview" hint="Scroll to see all three columns">
        <Story />
      </ScrollableExample>),
    ],
    render: () => <FillExample width={wideBoardWidth} items={readOnlyItems}/>
}
```

### FillShort

```tsx
{
    render: () => <FillExample width={1000} items={readOnlyItems} isEditable responsive/>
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
    decorators: [
        (Story) => (<ScrollableExample label="Wide board preview" hint="Scroll to see all three columns">
        <Story />
      </ScrollableExample>),
    ],
    render: () => <FillExample width={wideBoardWidth} isEditable/>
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
    render: () => <MovableRefusalExample />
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
    decorators: [
        (Story) => (<ScrollableExample label="Wide board preview" hint="Scroll to see all three columns">
        <Story />
      </ScrollableExample>),
    ],
    render: () => <MovableExample width={wideBoardWidth}/>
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
