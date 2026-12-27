# ThemeProvider

The preview decorator owns one document-wide ThemeProvider. These controls change its persisted preference. The theme toolbar can force a palette on any other story.

Story: @alexgorbatchev/shadcn/components/providers/ThemeProvider
Source: src/components/stories/providers/ThemeProvider.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/providers/ThemeProvider.stories.tsx)

## Public imports

```tsx
import { Field, FieldLabel, OptionSelect, ThemeProvider, useTheme, THEME_PRESETS, type ThemeMode, type ThemePreset } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useState } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  children: ReactNode;
  controlledTheme?: Pick<IThemeContextValue, "theme" | "setTheme">;
  defaultTheme?: TernaryDarkMode;
  // How controls show keyboard focus: a thin neutral edge, or with `bold` the preset's coloured ring.
  focusRing?: FocusRing;
  forcedTheme?: ResolvedTheme;
  preset?: "default" | "monokai" | "nord" | "tokyo-night" | "shadcn" | "blueprint" | "bottle" | "aubergine" | "walnut" | "signal";
  storageKey?: string;
}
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

### PresetPicker

```tsx
{
    globals: { preset: "tokyo-night", theme: "dark" },
    render: function Example() {
        const { resolvedTheme } = useTheme();
        const [preset, setPreset] = useState<ThemePreset>("tokyo-night");
        return (<ThemeProvider preset={preset} forcedTheme={resolvedTheme}>
        <Field className="max-w-64 p-4">
          <FieldLabel htmlFor="preset">Theme</FieldLabel>
          <OptionSelect id="preset" width="full" options={THEME_PRESETS} value={preset} onValueChange={(value) => {
                const next = THEME_PRESETS.find((option) => option.value === value);
                if (next)
                    setPreset(next.value);
            }}/>
        </Field>
      </ThemeProvider>);
    }
}
```
