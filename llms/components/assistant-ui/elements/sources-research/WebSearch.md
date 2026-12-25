# WebSearch

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/sources-research/WebSearch
Source: src/components/stories/assistant-ui/elements/sources-research/WebSearch.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/sources-research/WebSearch.stories.tsx)

## Public imports

```tsx
import { WebSearch } from "@alexgorbatchev/shadcn/assistant-ui/web-search";
```

## React example

```tsx
import { WebSearch } from "@alexgorbatchev/shadcn/assistant-ui/web-search";

export function Example() {
  return (
    <WebSearch
      query="devhost documentation"
      results={[{ title: "Public guide", domain: "example.com" }]}
      visibleResults={1}
      searching={false}
      cycle={0}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  cycle: number;
  query: string;
  results: readonly IWebSearchResult[];
  searching: boolean;
  visibleResults: number;
}
```

## Default component

```tsx
WebSearch
```

## Default render

```tsx
(args) => <WebSearch {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        query: "devhost documentation",
        results: [{ title: "Public guide", domain: "example.com" }],
        visibleResults: 1,
        searching: false,
        cycle: 0,
    }
}
```

### LightTheme

```tsx
{
    args: {
        query: "devhost documentation",
        results: [{ title: "Public guide", domain: "example.com" }],
        visibleResults: 1,
        searching: false,
        cycle: 0,
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        query: "devhost documentation",
        results: [{ title: "Public guide", domain: "example.com" }],
        visibleResults: 1,
        searching: false,
        cycle: 0,
    },
    globals: { theme: "dark" }
}
```
