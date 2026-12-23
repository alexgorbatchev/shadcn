# RetrievalChunks

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/sources-research/RetrievalChunks
Source: src/components/stories/assistant-ui/elements/sources-research/RetrievalChunks.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/sources-research/RetrievalChunks.stories.tsx)

## Public imports

```tsx
import { RetrievalChunks } from "@alexgorbatchev/shadcn/assistant-ui";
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
