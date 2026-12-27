# TabBar

TabBar holds an app's few main pages at the bottom of the screen, each an icon above its name. The current page takes `active`, a count of waiting items takes `badge`, and a router link goes in `render` instead of `href`. `sticky` keeps the bar at the bottom of the window while the page scrolls. On a wide screen the tabs stay together in the middle. For an app with a sidebar use `AppShell` with `tabs`, which shows this bar on phones only.

Story: @alexgorbatchev/shadcn/components/navigation/TabBar
Source: src/components/stories/navigation/TabBar.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/navigation/TabBar.stories.tsx)

## Public imports

```tsx
import { TabBar, Text } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { HouseIcon, SettingsIcon, ShieldIcon, UsersIcon } from "lucide-react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  items: readonly TabBarItem[];
  // The navigation's accessible name, such as "Main".
  label: string;
  density?: Density;
  // Keep the bar at the bottom of the window while the page scrolls under it.
  sticky?: boolean;
}
```

## Default component

```tsx
TabBar
```

## Default args

```tsx
{
    label: "Main",
    items: [
        { id: "home", label: "Home", icon: <HouseIcon />, href: "#home", active: true },
        { id: "people", label: "People", icon: <UsersIcon />, href: "#people", badge: 3 },
        { id: "admin", label: "Admin", icon: <ShieldIcon />, href: "#admin", badge: 0 },
        { id: "settings", label: "Settings", icon: <SettingsIcon />, render: <a href="#settings" data-router=""/> },
    ],
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Sticky

```tsx
{
    args: { sticky: true },
    render: (args) => (<div className="h-64 overflow-y-auto" tabIndex={0} role="region" aria-label="Page">
      <div className="h-[600px] p-4">
        <Text>A page longer than its window</Text>
      </div>
      <TabBar {...args}/>
    </div>)
}
```
