# ActionsMenu

Story: @alexgorbatchev/shadcn/navigation/ActionsMenu
Source: src/components/stories/navigation/ActionsMenu.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/navigation/ActionsMenu.stories.tsx)

## Public imports

```tsx
import { ActionsMenu, ActionsMenuContextTarget, ActionsMenuContextContent, ActionsMenuTrigger, MenuGroup, MenuItem, MenuLinkItem, MenuLabel, MenuSeparator, MenuSub, MenuSubContent, MenuSubTrigger, Button } from "@alexgorbatchev/shadcn";
import { Tree, TreeItem, useTree, syncDataLoaderFeature, hotkeysCoreFeature, selectionFeature } from "@alexgorbatchev/shadcn/tree";
```

## Supporting imports

```tsx
import { EllipsisIcon } from "lucide-react";
import type { ReactElement } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  items: ReactNode;
  label: string;
  children?: ReactNode;
  contextTarget?: ReactElement<unknown, string | JSXElementConstructor<any>> | ComponentRenderFn<HTMLProps, ContextMenuTriggerState>;
  disabled?: boolean;
  size?: "sm" | "icon-xs" | "icon-sm";
  trigger?: ReactElement<unknown, string | JSXElementConstructor<any>> | ComponentRenderFn<HTMLProps, MenuTriggerState>;
  variant?: "plain" | "pad" | "default" | "outline" | "secondary" | "ghost" | "destructive" | "success" | "warning" | "link" | null;
}
```

## Default component

```tsx
ActionsMenu
```

## Default args

```tsx
{
    label: "Track actions",
    items: (<MenuGroup>
        <MenuItem onClick={() => fixture_menuAction("track-42")}>Inspect track</MenuItem>
      </MenuGroup>),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### RegisteredTree

```tsx
{
    render: () => <RegisteredTreeExample />
}
```

### Dropdown

```tsx
{}
```

### BothEntryPoints

```tsx
{
    args: { contextTarget: <section aria-label="Track"/> },
    render: (args) => (<ActionsMenu {...args}>
      <p>Selected track</p>
      <ActionsMenuTrigger />
    </ActionsMenu>)
}
```

### NativeTableRow

```tsx
{
    render: (args) => (<table>
      <tbody>
        <ActionsMenu {...args}>
          <ActionsMenuContextTarget render={<tr ref={fixture_menuTargetRef}/>}>
            <td>Track title</td>
            <td className="ps-3">
              <ActionsMenuTrigger />
              <ActionsMenuContextContent />
            </td>
          </ActionsMenuContextTarget>
        </ActionsMenu>
      </tbody>
    </table>)
}
```

### Disabled

```tsx
{
    args: { disabled: true, contextTarget: <section aria-label="Protected track"/> }
}
```

### Submenu

```tsx
{
    args: {
        trigger: <Button variant="outline"/>,
        contextTarget: <section aria-label="Playlist track"/>,
        items: (<>
        <MenuGroup>
          <MenuLabel>Track</MenuLabel>
          <MenuItem disabled>Unavailable action</MenuItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuGroup>
          <MenuSub>
            <MenuSubTrigger>Playlist</MenuSubTrigger>
            <MenuSubContent>
              <MenuGroup>
                <MenuItem onClick={() => fixture_menuAction("playlist-7", "track-42")}>Add to favorites</MenuItem>
              </MenuGroup>
            </MenuSubContent>
          </MenuSub>
        </MenuGroup>
      </>),
    },
    render: (args) => (<ActionsMenu {...args}>
      <ActionsMenuTrigger>
        <EllipsisIcon data-icon="inline-start"/>
        Track options
      </ActionsMenuTrigger>
    </ActionsMenu>)
}
```

### NativeLink

```tsx
{
    args: {
        size: "sm",
        items: (<MenuGroup>
        <MenuLinkItem href="#details" onClick={(event) => {
                fixture_menuAction(event.currentTarget.hash);
                event.preventDefault();
            }}>
          View details
        </MenuLinkItem>
      </MenuGroup>),
    }
}
```
