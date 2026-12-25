# PortalProvider

Story: @alexgorbatchev/shadcn/components/providers/PortalProvider
Source: src/components/stories/providers/PortalProvider.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/providers/PortalProvider.stories.tsx)

## Public imports

```tsx
import { PortalProvider, Popover, PopoverTrigger, PopoverContent, PopoverTitle, Button, Dialog, DialogTrigger, DialogContent, DialogTitle, Sheet, SheetTrigger, SheetContent, SheetTitle, Tooltip, TooltipProvider, TooltipTrigger, TooltipContent, HoverCard, HoverCardTrigger, HoverCardContent, Select, SelectTrigger, SelectValue, SelectContent, SelectItem, DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogTitle, AlertDialogCancel, Drawer, DrawerTrigger, DrawerContent, DrawerTitle, DrawerClose, Combobox, ComboboxInput, ComboboxContent, ComboboxList, ComboboxItem, ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem, NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink, ToastToaster, createToastManager } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { CheckIcon, ExternalLinkIcon, EyeIcon, InfoIcon, PanelLeftOpenIcon, Trash2Icon, XIcon } from "lucide-react";
import type { ReactElement, ReactNode } from "react";
import { useState } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  children: ReactNode;
  container: HTMLElement | ShadowRoot | RefObject<HTMLElement | ShadowRoot | null> | null | undefined;
}
```

## Default component

```tsx
PortalProvider
```

## Default render

```tsx
() => <ScopedPopover />
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### PopoverContainer

```tsx
{}
```

### DialogContainer

```tsx
{
    render: () => (<ScopedOverlay>
      <Dialog>
        <DialogTrigger render={<Button />}>
          <ExternalLinkIcon data-icon="inline-start"/>
          Open dialog
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>Scoped dialog</DialogTitle>
        </DialogContent>
      </Dialog>
    </ScopedOverlay>)
}
```

### SheetContainer

```tsx
{
    render: () => (<ScopedOverlay>
      <Sheet>
        <SheetTrigger render={<Button />}>
          <ExternalLinkIcon data-icon="inline-start"/>
          Open sheet
        </SheetTrigger>
        <SheetContent>
          <SheetTitle>Scoped sheet</SheetTitle>
        </SheetContent>
      </Sheet>
    </ScopedOverlay>)
}
```

### TooltipContainer

```tsx
{
    render: () => (<ScopedOverlay>
      <TooltipProvider delay={0}>
        <Tooltip>
          <TooltipTrigger render={<Button />}>
            <EyeIcon data-icon="inline-start"/>
            Hover tooltip
          </TooltipTrigger>
          <TooltipContent>Scoped tooltip</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </ScopedOverlay>)
}
```

### HoverCardContainer

```tsx
{
    render: () => (<ScopedOverlay>
      <HoverCard>
        <HoverCardTrigger render={<Button />} delay={0}>
          <EyeIcon data-icon="inline-start"/>
          Hover preview
        </HoverCardTrigger>
        <HoverCardContent>Scoped preview</HoverCardContent>
      </HoverCard>
    </ScopedOverlay>)
}
```

### SelectContainer

```tsx
{
    render: () => (<ScopedOverlay>
      <Select items={[
            { value: "codex", label: "Codex" },
            { value: "claude", label: "Claude" },
        ]} defaultValue="codex">
        <SelectTrigger aria-label="Harness">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="codex">Codex</SelectItem>
          <SelectItem value="claude">Claude</SelectItem>
        </SelectContent>
      </Select>
    </ScopedOverlay>)
}
```

### MenuContainer

```tsx
{
    render: () => (<ScopedOverlay>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button />}>
          <PanelLeftOpenIcon data-icon="inline-start"/>
          Open menu
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Inspect context</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </ScopedOverlay>)
}
```

### AlertDialogContainer

```tsx
{
    render: () => (<ScopedOverlay>
      <AlertDialog>
        <AlertDialogTrigger render={<Button />}>
          <Trash2Icon data-icon="inline-start"/>
          Review removal
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogTitle>Remove workspace?</AlertDialogTitle>
          <AlertDialogCancel>
            <XIcon data-icon="inline-start"/>
            Keep workspace
          </AlertDialogCancel>
        </AlertDialogContent>
      </AlertDialog>
    </ScopedOverlay>)
}
```

### DrawerContainer

```tsx
{
    render: () => (<ScopedOverlay>
      <Drawer>
        <DrawerTrigger render={<Button />}>
          <ExternalLinkIcon data-icon="inline-start"/>
          Open workspace drawer
        </DrawerTrigger>
        <DrawerContent>
          <DrawerTitle>Workspace drawer</DrawerTitle>
          <DrawerClose render={<Button />}>
            <XIcon data-icon="inline-start"/>
            Close drawer
          </DrawerClose>
        </DrawerContent>
      </Drawer>
    </ScopedOverlay>)
}
```

### ComboboxContainer

```tsx
{
    render: () => (<ScopedOverlay>
      <Combobox items={["Alpha", "Beta"]}>
        <ComboboxInput aria-label="Workspace model"/>
        <ComboboxContent>
          <ComboboxList>
            {(item: string) => (<ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>)}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </ScopedOverlay>)
}
```

### ContextMenuContainer

```tsx
{
    render: () => (<ScopedOverlay>
      <ContextMenu>
        <ContextMenuTrigger>Workspace context</ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem>Inspect workspace</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    </ScopedOverlay>)
}
```

### NavigationContainer

```tsx
{
    render: () => (<ScopedOverlay>
      <NavigationMenu defaultValue="workspace">
        <NavigationMenuList>
          <NavigationMenuItem value="workspace">
            <NavigationMenuTrigger>Workspace navigation</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="#workspace">Workspace overview</NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </ScopedOverlay>)
}
```

### ToastContainer

```tsx
{
    render: function Render() {
        const [manager] = useState(() => createToastManager());
        return (<ScopedOverlay>
        <ToastToaster toastManager={manager} timeout={0}>
          <Button onClick={() => manager.add({ title: "Workspace saved" })}>
            <CheckIcon data-icon="inline-start"/>
            Save workspace
          </Button>
        </ToastToaster>
      </ScopedOverlay>);
    }
}
```

### NestedSelectInDialogContainer

```tsx
{
    render: () => (<ScopedOverlay>
      <Dialog>
        <DialogTrigger render={<Button />}>
          <ExternalLinkIcon data-icon="inline-start"/>
          Open settings
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>Workspace settings</DialogTitle>
          <Select items={[
            { value: "codex", label: "Codex" },
            { value: "claude", label: "Claude" },
        ]} defaultValue="codex">
            <SelectTrigger aria-label="Harness">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="codex">Codex</SelectItem>
              <SelectItem value="claude">Claude</SelectItem>
            </SelectContent>
          </Select>
        </DialogContent>
      </Dialog>
    </ScopedOverlay>)
}
```
