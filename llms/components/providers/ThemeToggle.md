# ThemeToggle

Story: @alexgorbatchev/shadcn/components/providers/ThemeToggle
Source: src/components/stories/providers/ThemeToggle.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/providers/ThemeToggle.stories.tsx)

## Public imports

```tsx
import { ThemeToggle, Text, useTheme } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import type { ReactElement } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  analytics?: false | IAnalyticsOptions;
  // The group's accessible name.
  "aria-label"?: string;
  "data-testid"?: string;
  density?: Density;
  // Show each choice as an icon named for assistive technology (the default), or as its visible label.
  display?: "icon" | "label";
  // Fill the parent width and distribute horizontal items equally. An item with a longer label takes the width it needs.
  layout?: "content" | "fill";
  size?: "default" | "sm" | "lg" | "icon" | "icon-sm" | null;
  spacing?: number;
}
```

## Default component

```tsx
ThemeToggle
```

## Default render

```tsx
function Example(args): ReactElement {
    return (<div className="flex w-80 flex-col gap-3">
        <ThemeToggle {...args}/>
        <ThemeStatus />
      </div>);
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
