# WebPreview

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/sources-research/WebPreview
Source: src/components/stories/assistant-ui/elements/sources-research/WebPreview.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/sources-research/WebPreview.stories.tsx)

## Public imports

```tsx
import { WebPreview } from "@alexgorbatchev/shadcn/assistant-ui/web-preview";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  children: ReactNode;
  loading: boolean;
  origin: string;
  onOpenExternal?: (() => void);
  onReload?: (() => void);
}
```

## Default component

```tsx
WebPreview
```

## Default render

```tsx
(args) => <WebPreview {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        origin: "https://example.com",
        loading: false,
        children: "Rendered application",
        onReload: fn(),
        onOpenExternal: fn(),
    }
}
```

### Loading

```tsx
{
    args: { ...Default.args, loading: true }
}
```

### LightTheme

```tsx
{
    args: {
        origin: "https://example.com",
        loading: false,
        children: "Rendered application",
        onReload: fn(),
        onOpenExternal: fn(),
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        origin: "https://example.com",
        loading: false,
        children: "Rendered application",
        onReload: fn(),
        onOpenExternal: fn(),
    },
    globals: { theme: "dark" }
}
```
