# JsonViewer

Story: @alexgorbatchev/shadcn/components/data-display/JsonViewer
Source: src/components/stories/data-display/JsonViewer.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/data-display/JsonViewer.stories.tsx)

## Public imports

```tsx
import { JsonViewer } from "@alexgorbatchev/shadcn";
```

## React example

```tsx
import { JsonViewer } from "@alexgorbatchev/shadcn";

export function Example() {
  return <JsonViewer value={{ track: "First light", playlists: ["Warm up"] }} />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  value: unknown;
  label?: string;
  rows?: number;
}
```

## Default component

```tsx
JsonViewer
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Object

```tsx
{
    args: { value: { track: "First light", playlists: ["Warm up"] } }
}
```

### Empty

```tsx
{
    args: { value: undefined, label: "Result", rows: 3 }
}
```
