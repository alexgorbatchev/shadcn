# SourceGlyph

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/sources-research/SourceGlyph
Source: src/components/stories/assistant-ui/elements/sources-research/SourceGlyph.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/sources-research/SourceGlyph.stories.tsx)

## Public imports

```tsx
import { SourceGlyph } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
SourceGlyph
```

## Default render

```tsx
(args) => <SourceGlyph {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: { domain: "example.com" }
}
```

### LightTheme

```tsx
{
    args: { domain: "example.com" },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: { domain: "example.com" },
    globals: { theme: "dark" }
}
```
