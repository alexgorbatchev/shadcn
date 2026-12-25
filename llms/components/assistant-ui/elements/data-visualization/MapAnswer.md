# MapAnswer

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/MapAnswer
Source: src/components/stories/assistant-ui/elements/data-visualization/MapAnswer.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/data-visualization/MapAnswer.stories.tsx)

## Public imports

```tsx
import { MapAnswer } from "@alexgorbatchev/shadcn/assistant-ui/map-answer";
```

## React example

```tsx
import { MapAnswer } from "@alexgorbatchev/shadcn/assistant-ui/map-answer";

export function Example() {
  return (
    <MapAnswer
      pins={[
        { id: "first", label: "Station", detail: "Start", x: 20, y: 30 },
        { id: "last", label: "Office", detail: "Destination", x: 80, y: 70 },
      ]}
      activeId="first"
      route
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  activeId: string;
  pins: readonly IMapPin[];
  onSelect?: ((id: string) => void);
  route?: boolean;
}
```

## Default component

```tsx
MapAnswer
```

## Default args

```tsx
{
    pins: [
        { id: "first", label: "Station", detail: "Start", x: 20, y: 30 },
        { id: "last", label: "Office", detail: "Destination", x: 80, y: 70 },
    ],
    activeId: "first",
    route: true,
    onSelect: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### SelectPin

```tsx
{}
```

### ReadOnly

```tsx
{
    args: { onSelect: undefined }
}
```

### Empty

```tsx
{
    args: { pins: [] }
}
```
