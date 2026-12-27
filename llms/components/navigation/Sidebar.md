# Sidebar

Story: @alexgorbatchev/shadcn/components/navigation/Sidebar
Source: src/components/stories/navigation/Sidebar.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/navigation/Sidebar.stories.tsx)

## Public imports

```tsx
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupAction, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInput, SidebarInset, SidebarMenu, SidebarMenuAction, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarMenuSkeleton, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem, SidebarProvider, SidebarRail, SidebarSeparator, SidebarTrigger, useSidebar, useMediaQuery, Button, Field, FieldLabel, cn, DensityProvider, DirectionProvider, Collapsible, CollapsibleContent, CollapsibleTrigger, DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import type { Input } from "@base-ui/react/input";
import type { ComponentProps, ReactElement } from "react";
import { useId, useRef, useState } from "react";
import {
  ArrowRightIcon,
  BanIcon,
  CheckIcon,
  FileIcon,
  HomeIcon,
  Maximize2Icon,
  Minimize2Icon,
  PanelLeftOpenIcon,
  PlusIcon,
  SettingsIcon,
} from "lucide-react";
```

## React example

```tsx
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarGroup,
  SidebarMenuSkeleton,
  SidebarInset,
  SidebarTrigger,
} from "@alexgorbatchev/shadcn";
import { HomeIcon } from "lucide-react";

export function Example() {
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" aria-label="Loading projects">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton disabled>
                <HomeIcon aria-hidden />
                <span>Loading projects</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuSkeleton
                  showIcon
                  role="status"
                  aria-label="Loading navigation"
                />
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuSkeleton role="status" aria-label="Loading another item" />
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <SidebarTrigger />
      </SidebarInset>
    </SidebarProvider>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  collapsible?: "icon" | "none" | "offcanvas";
  density?: Density;
  position?: "viewport" | "container";
  side?: "left" | "right";
  style?: SidebarStyle;
  variant?: "sidebar" | "floating" | "inset";
}
```

## Default component

```tsx
Sidebar
```

## Default args

```tsx
{ collapsible: "icon" }
```

## Default render

```tsx
(args) => (<SidebarProvider className={args.collapsible === "none" ? "max-md:flex-col" : undefined}>
      <Layout {...args}/>
    </SidebarProvider>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### WorkspaceMenus

```tsx
{
    render: (args) => <WorkspaceLayout {...args}/>
}
```

### NativeRenderContracts

```tsx
{
    render: () => <RenderContracts />
}
```

### IconCollapse

```tsx
{}
```

### Offcanvas

```tsx
{
    args: { collapsible: "offcanvas" }
}
```

### NonCollapsible

```tsx
{
    args: { collapsible: "none" }
}
```

### AlignedRowsCompact

```tsx
{
    args: { collapsible: "none" },
    globals: { density: "compact" }
}
```

### AlignedRowsComfortable

```tsx
{
    args: { collapsible: "none" },
    globals: { density: "comfortable" }
}
```

### AlignedRowsTouch

```tsx
{
    args: { collapsible: "none" },
    globals: { density: "touch" }
}
```

### NestedTheme

```tsx
{
    args: { collapsible: "none" },
    globals: { theme: "dark", preset: "default" },
    render: (args) => (<div data-theme="light" data-testid="Sidebar--nested-theme" className="bg-background text-foreground">
      <SidebarProvider className="max-md:flex-col">
        <Layout {...args}/>
      </SidebarProvider>
    </div>)
}
```

### KeyboardShortcut

```tsx
{}
```

### Controlled

```tsx
{
    render: (args) => <ControlledLayout {...args}/>
}
```

### ObserverCallback

```tsx
{
    render: (args) => (<SidebarProvider onOpenChange={fn()}>
      <Layout {...args}/>
    </SidebarProvider>)
}
```

### IconTooltip

```tsx
{
    render: (args) => (<SidebarProvider defaultOpen={false}>
      <Layout {...args}/>
    </SidebarProvider>)
}
```

### IconRailOverflow

```tsx
{
    render: () => (<SidebarProvider defaultOpen={false} className="relative h-80 min-h-0" data-scroll="none">
      <Sidebar aria-label="Long navigation" collapsible="icon" position="container">
        <SidebarContent>
          {railGroups.map((group) => (<SidebarGroup key={group}>
              <SidebarGroupLabel>{group}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {[1, 2, 3, 4, 5].map((index) => (<SidebarMenuItem key={index}>
                      <SidebarMenuButton tooltip={`${group} ${index}`}>
                        <FileIcon aria-hidden/>
                        <span>{`${group} ${index}`}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>))}
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Settings">
                <SettingsIcon aria-hidden/>
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
          <SidebarTrigger />
        </SidebarFooter>
      </Sidebar>
      <SidebarInset className="p-panel">
        <p>The collapsed rail scrolls when its menu is taller than the sidebar.</p>
      </SidebarInset>
    </SidebarProvider>)
}
```

### Floating

```tsx
{
    args: { variant: "floating", collapsible: "icon" }
}
```

### CompactDensity

```tsx
{
    render: (args) => (<DensityProvider density="compact">
      <SidebarProvider>
        <Layout {...args}/>
      </SidebarProvider>
    </DensityProvider>)
}
```

### ComfortableDensity

```tsx
{
    render: (args) => (<DensityProvider density="comfortable">
      <SidebarProvider>
        <Layout {...args}/>
      </SidebarProvider>
    </DensityProvider>)
}
```

### Inset

```tsx
{
    args: { variant: "inset", collapsible: "icon" }
}
```

### RightSide

```tsx
{
    args: { side: "right" }
}
```

### MobileSheet

```tsx
{
    globals: { preset: "default", viewport: { value: "phone", isRotated: false } },
    render: (args) => (<SidebarProvider density="compact">
      <Layout {...args}/>
    </SidebarProvider>)
}
```

### MobileRightRtl

```tsx
{
    globals: { preset: "default", viewport: { value: "phone", isRotated: false } },
    render: (args) => (<SidebarProvider density="compact">
      <Layout {...args}/>
    </SidebarProvider>),
    args: { side: "right", dir: "rtl" }
}
```

### MobileInheritedRtl

```tsx
{
    globals: { preset: "default", viewport: { value: "phone", isRotated: false } },
    render: (args) => (<DirectionProvider direction="rtl">
      <SidebarProvider>
        <Layout {...args}/>
      </SidebarProvider>
    </DirectionProvider>)
}
```

### Loading

```tsx
{
    render: (args) => (<SidebarProvider>
      <Sidebar {...args} aria-label="Loading projects">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton disabled>
                <HomeIcon aria-hidden/>
                <span>Loading projects</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuSkeleton showIcon role="status" aria-label="Loading navigation"/>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuSkeleton role="status" aria-label="Loading another item"/>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <SidebarTrigger />
      </SidebarInset>
    </SidebarProvider>)
}
```

### CollapsibleGroup

```tsx
{
    render: (args) => (<SidebarProvider>
      <Sidebar {...args} aria-label="Collapsible navigation">
        <SidebarContent>
          <Collapsible defaultOpen>
            <SidebarGroup>
              <SidebarGroupLabel render={<CollapsibleTrigger />}>Project folders</SidebarGroupLabel>
              <CollapsibleContent>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton render={<a href="#folder"/>}>
                        <FileIcon aria-hidden/>
                        <span>Folder link</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </CollapsibleContent>
            </SidebarGroup>
          </Collapsible>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <SidebarTrigger />
      </SidebarInset>
    </SidebarProvider>)
}
```

### NativeInputCallback

```tsx
{
    render: (args) => {
        const [isDisabled, setIsDisabled] = useState(false);
        const searchId = useId();
        return (<SidebarProvider className="min-h-0">
        <Sidebar {...args} className="h-auto w-full max-w-sm" collapsible="none" aria-label="Input callback navigation">
          <SidebarHeader>
            <Field>
              <FieldLabel htmlFor={searchId}>State-aware search</FieldLabel>
              <div className="flex items-center gap-control-gap">
                <SidebarInput id={searchId} disabled={isDisabled} className={inputClassName} ref={inputRef} onValueChange={inputValueChange}/>
                <Button variant="outline" className={isDisabled ? "h-12" : "h-8"} onClick={() => setIsDisabled(!isDisabled)}>
                  {isDisabled ? <CheckIcon data-icon="inline-start"/> : <BanIcon data-icon="inline-start"/>}
                  {isDisabled ? "Enable search" : "Disable search"}
                </Button>
              </div>
            </Field>
          </SidebarHeader>
        </Sidebar>
      </SidebarProvider>);
    }
}
```

### TrailingContent

```tsx
{
    render: () => (<SidebarProvider>
      <div style={{ width: 180 }}>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton trailing={123456} onClick={fn()}>
              <FileIcon />
              <span>A very long playlist title that must truncate</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </div>
    </SidebarProvider>)
}
```

### InstanceIsolation

```tsx
{
    render: () => (<div className="flex w-full max-w-sm flex-col items-start gap-4">
      <Button variant="outline">
        <SettingsIcon data-icon="inline-start"/>
        Host control
      </Button>
      <IsolatedSearch name="First"/>
      <IsolatedSearch name="Second"/>
    </div>)
}
```

### OwnerPersistence

```tsx
{}
```

### WorkspaceMenusCompactRight

```tsx
{
    render: (args) => <WorkspaceLayout {...args}/>,
    args: { side: "right" },
    globals: { density: "compact", theme: "light" }
}
```

### RightCompactDensity

```tsx
{
    args: { side: "right" },
    globals: { density: "compact", theme: "light" }
}
```

### RightComfortableDensity

```tsx
{
    args: { side: "right" },
    globals: { density: "comfortable", theme: "light" }
}
```

### RowEndAlignment

```tsx
{
    render: () => (<SidebarProvider>
      <div className="flex w-64 flex-col gap-section">
        {menuRowDensities.map((density) => (<DensityProvider key={density} density={density}>
            <SidebarMenu aria-label={`${density} rows`}>
              {menuRowSizes.map((size) => (<SidebarMenuItem key={size}>
                  <SidebarMenuButton size={size}>
                    <FileIcon aria-hidden/>
                    <span>{`Count, ${size}`}</span>
                  </SidebarMenuButton>
                  <SidebarMenuBadge>3</SidebarMenuBadge>
                </SidebarMenuItem>))}
              {menuRowSizes.map((size) => (<SidebarMenuItem key={size}>
                  <SidebarMenuButton size={size}>
                    <FileIcon aria-hidden/>
                    <span>{`Action, ${size}`}</span>
                  </SidebarMenuButton>
                  <SidebarMenuAction aria-label={`Add to ${size}, ${density}`} onClick={fn()}>
                    <PlusIcon />
                  </SidebarMenuAction>
                </SidebarMenuItem>))}
            </SidebarMenu>
          </DensityProvider>))}
      </div>
    </SidebarProvider>)
}
```
