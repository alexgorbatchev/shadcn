# GridOverlay

GridOverlay draws numbered columns over the whole viewport, to align an interface to. `columns` defaults to 32. It has 16px margins and 8px gutters, takes no pointer input, and is hidden from assistive technology. It opens in the browser's top layer, so it can be rendered anywhere in the tree. Column numbers are left out where a column is narrower than 1rem. Render it only while the grid is wanted: the app owns the switch, such as a menu item or a keyboard shortcut, and any memory of it.

Story: @alexgorbatchev/shadcn/components/layout/GridOverlay
Source: src/components/stories/layout/GridOverlay.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/layout/GridOverlay.stories.tsx)

## Public imports

```tsx
import { Card, CardContent, CardHeader, CardTitle, GridOverlay } from "@alexgorbatchev/shadcn";
```

## React example

```tsx
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  GridOverlay,
} from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Harbor walk</CardTitle>
        </CardHeader>
        <CardContent>Align this card to the columns drawn over it.</CardContent>
      </Card>
      <GridOverlay columns={32} />
    </>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // Number of equal columns drawn across the viewport.
  columns?: number;
}
```

## Default component

```tsx
GridOverlay
```

## Story controls

```tsx
{ columns: { control: { type: "number", min: 1 } } }
```

## Default args

```tsx
{ columns: 32 }
```

## Default render

```tsx
(args) => (<>
      <Card>
        <CardHeader>
          <CardTitle>Harbor walk</CardTitle>
        </CardHeader>
        <CardContent>Align this card to the columns drawn over it.</CardContent>
      </Card>
      <GridOverlay {...args}/>
    </>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### TwelveColumns

```tsx
{
    args: { columns: 12 }
}
```
