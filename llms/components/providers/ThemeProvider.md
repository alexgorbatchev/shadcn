# ThemeProvider

The preview decorator owns one document-wide ThemeProvider. These controls change its persisted preference. The theme toolbar can force a palette on any other story.

Story: @alexgorbatchev/shadcn/components/providers/ThemeProvider
Source: src/components/stories/providers/ThemeProvider.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/providers/ThemeProvider.stories.tsx)

## Public imports

```tsx
import { ThemeProvider, type ThemeMode } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useState } from "react";
```

## Default component

```tsx
ThemeProvider
```

## Default render

```tsx
() => <ThemeControlsExample />
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Interactive

```tsx
{}
```

### ForcedDark

```tsx
{
    globals: { theme: "dark" }
}
```

### Shadcn

```tsx
{
    globals: { preset: "shadcn", theme: "system" }
}
```

### ForcedLight

```tsx
{
    globals: { theme: "light" }
}
```

### Controlled

```tsx
{
    render: function Example() {
        const [theme, setTheme] = useState<ThemeMode>("dark");
        return (<ThemeProvider controlledTheme={{ theme, setTheme }} storageKey="controlled-theme">
        <ThemeControlsExample />
      </ThemeProvider>);
    }
}
```
