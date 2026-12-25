# RetrievalChunks

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/sources-research/RetrievalChunks
Source: src/components/stories/assistant-ui/elements/sources-research/RetrievalChunks.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/sources-research/RetrievalChunks.stories.tsx)

## Public imports

```tsx
import { RetrievalChunks } from "@alexgorbatchev/shadcn/assistant-ui/retrieval-chunks";
```

## React example

```tsx
import { RetrievalChunks } from "@alexgorbatchev/shadcn/assistant-ui/retrieval-chunks";

export function Example() {
  return (
    <RetrievalChunks
      query="workspace"
      chunks={[
        {
          id: "one",
          source: "README.md",
          locator: "lines 1–10",
          score: 0.95,
          text: "Workspace setup instructions",
        },
      ]}
      visibleCount={1}
      searching={false}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  chunks: readonly IRetrievalChunk[];
  query: string;
  searching: boolean;
  visibleCount: number;
}
```

## Default component

```tsx
RetrievalChunks
```

## Default render

```tsx
(args) => <RetrievalChunks {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        query: "workspace",
        chunks: [
            { id: "one", source: "README.md", locator: "lines 1–10", score: 0.95, text: "Workspace setup instructions" },
        ],
        visibleCount: 1,
        searching: false,
    }
}
```

### LightTheme

```tsx
{
    args: {
        query: "workspace",
        chunks: [
            { id: "one", source: "README.md", locator: "lines 1–10", score: 0.95, text: "Workspace setup instructions" },
        ],
        visibleCount: 1,
        searching: false,
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        query: "workspace",
        chunks: [
            { id: "one", source: "README.md", locator: "lines 1–10", score: 0.95, text: "Workspace setup instructions" },
        ],
        visibleCount: 1,
        searching: false,
    },
    globals: { theme: "dark" }
}
```
