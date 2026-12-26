# Sources

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/sources-research/Sources
Source: src/components/stories/assistant-ui/elements/sources-research/Sources.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/sources-research/Sources.stories.tsx)

## Public imports

```tsx
import { Sources } from "@alexgorbatchev/shadcn/assistant-ui/sources";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  onOpenChange: (open: boolean) => void;
  open: boolean;
  sources: readonly ISource[];
  hideTrigger?: boolean;
  layout?: "grid" | "list";
  locale?: string;
}
```

## Default component

```tsx
Sources
```

## Default render

```tsx
(args) => <Sources {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        sources: [
            {
                title: "Official documentation",
                url: "https://example.com/docs",
                author: "Maintainers",
                publishedAt: "2026-01-01",
                snippet: "Reference for the public API",
            },
        ],
        open: true,
        onOpenChange: fn(),
    }
}
```

### List

```tsx
{
    args: { ...Default.args, layout: "list" }
}
```

### WithoutDisclosureTrigger

```tsx
{
    args: { ...Default.args, hideTrigger: true }
}
```

### LightTheme

```tsx
{
    args: {
        sources: [
            {
                title: "Official documentation",
                url: "https://example.com/docs",
                author: "Maintainers",
                publishedAt: "2026-01-01",
                snippet: "Reference for the public API",
            },
        ],
        open: true,
        onOpenChange: fn(),
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        sources: [
            {
                title: "Official documentation",
                url: "https://example.com/docs",
                author: "Maintainers",
                publishedAt: "2026-01-01",
                snippet: "Reference for the public API",
            },
        ],
        open: true,
        onOpenChange: fn(),
    },
    globals: { theme: "dark" }
}
```

### UnlinkedSources

```tsx
{
    args: {
        open: true,
        onOpenChange: fn(),
        sources: [
            { title: "Local notes", snippet: "A local reference", publishedAt: "invalid" },
            { title: "Unsafe link", url: "javascript:alert(1)" },
            { title: "Named archive", domain: "example.com" },
        ],
    }
}
```

### UnlinkedList

```tsx
{
    args: { ...UnlinkedSources.args, layout: "list" }
}
```

### MixedSources

```tsx
{
    args: {
        ...Default.args,
        sources: [...(Default.args?.sources ?? []), { title: "Local notes", snippet: "A local reference" }],
    }
}
```

### MissingDomains

```tsx
{
    args: { ...UnlinkedSources.args, sources: [{ title: "Local notes" }] }
}
```

### InvalidLocale

```tsx
{
    args: {
        ...Default.args,
        locale: "invalid_locale",
        sources: [{ title: "Dated source", author: "Maintainers", publishedAt: "2026-01-15T12:00:00Z" }],
    }
}
```
