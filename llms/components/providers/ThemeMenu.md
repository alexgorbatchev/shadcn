# ThemeMenu

Story: @alexgorbatchev/shadcn/components/providers/ThemeMenu
Source: src/components/stories/providers/ThemeMenu.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/providers/ThemeMenu.stories.tsx)

## Public imports

```tsx
import { Button, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, Text, ThemeMenu, useTheme } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import type { ReactElement } from "react";
import { PaletteIcon } from "lucide-react";
```

## React example

```tsx
import { ThemeMenu } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <div className="flex flex-col items-start gap-2">
      <ThemeMenu density="compact" aria-label="Compact theme" />
      <ThemeMenu density="comfortable" aria-label="Comfortable theme" />
      <ThemeMenu density="touch" aria-label="Touch theme" />
    </div>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // The trigger's accessible name. Defaults to "Color theme" for the icon, and to the visible content when `children` is set.
  "aria-label"?: string;
  // The trigger's content. Leave it unset for an icon that shows the chosen color mode; pass an icon and a label
  // for a labelled button.
  children?: ReactNode;
  "data-testid"?: string;
  density?: Density;
  // Adds a second group that chooses the design preset from `THEME_PRESETS`.
  presets?: boolean;
  // The element that opens the menu, such as a `Button` or a `SidebarMenuButton`. It receives the menu's
  // trigger props; leave it unset for a ghost icon button.
  trigger?: ReactElement<unknown, string | JSXElementConstructor<any>> | ComponentRenderFn<HTMLProps, MenuTriggerState>;
}
```

## Default component

```tsx
ThemeMenu
```

## Default render

```tsx
function Example(args): ReactElement {
    return (<div className="flex w-80 flex-col items-start gap-3">
        <ThemeMenu {...args}/>
        <ThemeStatus />
      </div>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Mode

```tsx
{}
```

### WithPresets

```tsx
{
    args: { presets: true }
}
```

### LabelledTrigger

```tsx
{
    args: {
        presets: true,
        trigger: <Button variant="outline"/>,
        align: "start",
        children: (<>
        <PaletteIcon data-icon="inline-start"/>
        Appearance
      </>),
    }
}
```

### InSidebar

```tsx
{
    args: {
        trigger: <SidebarMenuButton />,
        side: "right",
        align: "end",
        children: (<>
        <PaletteIcon />
        <span>Appearance</span>
      </>),
    },
    render: function Example(args): ReactElement {
        return (<SidebarProvider className="min-h-0 w-64">
        <SidebarMenu>
          <SidebarMenuItem>
            <ThemeMenu {...args}/>
          </SidebarMenuItem>
        </SidebarMenu>
        <ThemeStatus />
      </SidebarProvider>);
    }
}
```

### Densities

```tsx
{
    render: (args) => (<div className="flex flex-col items-start gap-2">
      <ThemeMenu {...args} density="compact" aria-label="Compact theme"/>
      <ThemeMenu {...args} density="comfortable" aria-label="Comfortable theme"/>
      <ThemeMenu {...args} density="touch" aria-label="Touch theme"/>
    </div>)
}
```
