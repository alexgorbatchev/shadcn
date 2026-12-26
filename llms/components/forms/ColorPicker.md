# ColorPicker

Story: @alexgorbatchev/shadcn/components/forms/ColorPicker
Source: src/components/stories/forms/ColorPicker.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/forms/ColorPicker.stories.tsx)

## Public imports

```tsx
import { ColorPicker } from "@alexgorbatchev/shadcn/color-picker";
```

## Supporting imports

```tsx
import { useState } from "react";
```

## React example

```tsx
import { ColorPicker } from "@alexgorbatchev/shadcn/color-picker";

export function Example() {
  return <ColorPicker label="Accent" defaultValue="#ff0000" />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  label: string;
  alpha?: boolean;
  analytics?: false | IAnalyticsOptions;
  defaultValue?: string;
  density?: Density;
  disabled?: boolean;
  name?: string;
  onValueChange?: ((color: string) => void);
  value?: string;
}
```

## Default component

```tsx
ColorPicker
```

## Default args

```tsx
{ label: "Accent", defaultValue: "#ff0000", onValueChange: fn() }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Alpha

```tsx
{
    args: { alpha: true, defaultValue: "#ffffff00" }
}
```

### Controlled

```tsx
{
    render: (args) => {
        const [value, setValue] = useState("#00ff00");
        return (<>
        <ColorPicker {...args} value={value} onValueChange={setValue}/>
        <output aria-label="Selected color" className="mt-2 block text-sm text-muted-foreground">
          Selected color: {value}
        </output>
      </>);
    }
}
```

### Disabled

```tsx
{
    args: { disabled: true }
}
```
