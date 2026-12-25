# GenerativeUi

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/GenerativeUi
Source: src/components/stories/assistant-ui/elements/data-visualization/GenerativeUi.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/data-visualization/GenerativeUi.stories.tsx)

## Public imports

```tsx
import { GenerativeUi } from "@alexgorbatchev/shadcn/assistant-ui/generative-ui";
```

## React example

```tsx
import { GenerativeUi } from "@alexgorbatchev/shadcn/assistant-ui/generative-ui";

export function Example() {
  return (
    <GenerativeUi
      node={{
        _type: "Markdown",
        value:
          "## Release notes\n\n- **Verified** rendering\n- [Guide](https://example.com/guide)",
      }}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  node: unknown;
  context?: GenerativeUIRenderContext;
}
```

## Default component

```tsx
GenerativeUi
```

## Default args

```tsx
{
    node: {
        _type: "Markdown",
        value: "## Release notes\n\n- **Verified** rendering\n- [Guide](https://example.com/guide)",
    },
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Markdown

```tsx
{}
```

### Diagram

```tsx
{
    args: { node: { _type: "Diagram", title: "Build pipeline", code: "graph LR\n A[Read] --> B[Build]" } }
}
```

### Empty

```tsx
{
    args: { node: null }
}
```

### MapRoute

```tsx
{
    args: {
        node: {
            _type: "Map",
            route: true,
            places: [
                { label: "London", lat: 51.5, lng: -0.12, detail: "First stop" },
                { label: "Paris", lat: 48.85, lng: 2.35 },
                null,
                "pending",
                { label: "Missing coordinates" },
                { label: 42, lat: 0, lng: 0 },
                { label: "Invalid latitude", lat: "north", lng: 0 },
                { label: "Invalid longitude", lat: 0, lng: "east" },
            ],
        },
    }
}
```

### MapWithoutRoute

```tsx
{
    args: { node: { _type: "Map", places: [{ label: "Origin", lat: 0, lng: 0, detail: 42 }] } }
}
```

### EmptyMap

```tsx
{
    args: { node: { _type: "Map", route: true } }
}
```

### StreamingMarkdown

```tsx
{
    args: { node: { _type: "Markdown" }, context: { status: "streaming" } }
}
```

### UntitledDiagram

```tsx
{
    args: { node: { _type: "Diagram", code: "graph LR\n A[Read] --> B[Build]" } }
}
```
