# ThemeToggle

Story: @alexgorbatchev/shadcn/components/providers/ThemeToggle
Source: src/components/stories/providers/ThemeToggle.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/providers/ThemeToggle.stories.tsx)

## Public imports

```tsx
import { ThemeProvider, ThemeToggle, Text, useTheme, type ThemeMode } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useState, type ReactElement } from "react";
```

## Default component

```tsx
ThemeToggle
```

## Default render

```tsx
function Example(args): ReactElement {
    const [theme, setTheme] = useState<ThemeMode>("dark");
    return (<ThemeProvider controlledTheme={{ theme, setTheme }}>
        <div className="flex w-80 flex-col gap-3">
          <ThemeToggle {...args}/>
          <ThemeStatus />
        </div>
      </ThemeProvider>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Icons

```tsx
{}
```

### Labels

```tsx
{
    args: { display: "label", layout: "fill", spacing: 0, "aria-label": "Theme" }
}
```
