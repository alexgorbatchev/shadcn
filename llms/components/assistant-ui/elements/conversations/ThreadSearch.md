# ThreadSearch

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/ThreadSearch
Source: src/components/stories/assistant-ui/elements/conversations/ThreadSearch.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/conversations/ThreadSearch.stories.tsx)

## Public imports

```tsx
import { ThreadSearch } from "@alexgorbatchev/shadcn/assistant-ui/thread-search";
```

## React example

```tsx
import { ThreadSearch } from "@alexgorbatchev/shadcn/assistant-ui/thread-search";

export function Example() {
  return (
    <ThreadSearch
      threads={[
        {
          id: "one",
          title: "Workspace review",
          group: "Today",
          preview: "Source inspection",
          pinned: true,
        },
      ]}
      query=""
      activeId="one"
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  activeId: string;
  query: string;
  threads: readonly ISearchableThread[];
  onActiveChange?: ((id: string) => void) | ((id: string) => void);
  // Called with a thread and the pinned state it should take. Adds a pin button beside every result; without it a pinned
  // result only carries a marker.
  onPinnedChange?: ((id: string, pinned: boolean) => void);
  onQueryChange?: ((query: string) => void);
  onSelect?: ((id: string) => void);
  variant?: "default" | "scrollable";
}
```

## Default component

```tsx
ThreadSearch
```

## Default render

```tsx
(args) => <ThreadSearch {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        threads: [{ id: "one", title: "Workspace review", group: "Today", preview: "Source inspection", pinned: true }],
        query: "",
        activeId: "one",
        onQueryChange: fn(),
        onActiveChange: fn(),
        onSelect: fn(),
    }
}
```

### LightTheme

```tsx
{
    args: {
        threads: [{ id: "one", title: "Workspace review", group: "Today", preview: "Source inspection", pinned: true }],
        query: "",
        activeId: "one",
        onQueryChange: fn(),
        onActiveChange: fn(),
        onSelect: fn(),
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        threads: [{ id: "one", title: "Workspace review", group: "Today", preview: "Source inspection", pinned: true }],
        query: "",
        activeId: "one",
        onQueryChange: fn(),
        onActiveChange: fn(),
        onSelect: fn(),
    },
    globals: { theme: "dark" }
}
```

### KeyboardNavigation

```tsx
{
    args: {
        threads: [
            { id: "one", title: "Workspace review", group: "Today", preview: "Source inspection", pinned: true },
            { id: "two", title: "Release", group: "Yesterday", preview: "Publish package" },
        ],
        query: "",
        activeId: "filtered",
        onActiveChange: fn(),
        onSelect: fn(),
    }
}
```

### PinResults

```tsx
{
    args: { ...KeyboardNavigation.args, activeId: "one", onQueryChange: fn(), onPinnedChange: fn() }
}
```

### SelectActiveWithEnter

```tsx
{
    args: {
        threads: [{ id: "one", title: "Workspace review", group: "Today", preview: "Source inspection", pinned: true }],
        query: "",
        activeId: "one",
        onQueryChange: fn(),
        onActiveChange: fn(),
        onSelect: fn(),
    }
}
```

### NoMatches

```tsx
{
    args: { threads: [], query: "missing", activeId: "", onActiveChange: fn(), onSelect: fn() }
}
```

### ReadOnlyResults

```tsx
{
    args: { ...KeyboardNavigation.args, activeId: "one", onSelect: undefined, onActiveChange: undefined }
}
```

### KeyboardScrollInShadowRoot

```tsx
{
    render: () => <ShadowThreadSearchFixture />
}
```
