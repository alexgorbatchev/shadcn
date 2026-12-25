# Citation

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/sources-research/Citation
Source: src/components/stories/assistant-ui/elements/sources-research/Citation.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/sources-research/Citation.stories.tsx)

## Public imports

```tsx
import { Citation } from "@alexgorbatchev/shadcn/assistant-ui/citation";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  index: number;
  source: ISource;
  onOpenChange?: ((open: boolean, eventDetails: PreviewCardRoot.ChangeEventDetails) => void);
  open?: boolean;
}
```

## Default component

```tsx
Citation
```

## Default args

```tsx
{
    index: 0,
    source: {
        title: "Workspace design",
        snippet: "The source describes the workspace boundary.",
        url: "https://example.com/design",
        publishedAt: "2026-06-12",
    },
    onOpenChange: fn(),
}
```

## Default render

```tsx
(args) => (<CitationFixture>
      <Citation {...args}/>
    </CitationFixture>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### HoverToPreview

```tsx
{}
```

### OpenSource

```tsx
{
    args: { open: true }
}
```

### UnsafeUrl

```tsx
{
    args: {
        open: true,
        source: {
            title: "Untrusted result",
            snippet: "A source without a safe navigation target.",
            url: "javascript:alert(1)",
        },
    }
}
```

### InvalidDate

```tsx
{
    args: {
        open: true,
        source: { title: "Undated result", snippet: "No publication date is available.", publishedAt: "invalid" },
    }
}
```

### LightTheme

```tsx
{
    args: { open: true },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: { open: true },
    globals: { theme: "dark" }
}
```
