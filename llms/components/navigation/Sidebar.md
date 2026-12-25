# Sidebar

Story: @alexgorbatchev/shadcn/components/navigation/Sidebar
Source: src/components/stories/navigation/Sidebar.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/navigation/Sidebar.stories.tsx)

## Public imports

```tsx
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupAction, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInput, SidebarInset, SidebarMenu, SidebarMenuAction, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarMenuSkeleton, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem, SidebarProvider, SidebarRail, SidebarSeparator, SidebarTrigger, useSidebar, Button, DensityProvider, DirectionProvider, Collapsible, CollapsibleContent, CollapsibleTrigger, DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import type { Input } from "@base-ui/react/input";
import type { ComponentProps, ReactElement } from "react";
import { useRef, useState } from "react";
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
(args) => (<SidebarProvider>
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
      <SidebarProvider>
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
        return (<SidebarProvider>
        <Sidebar {...args} collapsible="none" aria-label="Input callback navigation">
          <SidebarHeader>
            <SidebarInput aria-label="State-aware search" disabled={isDisabled} className={inputClassName} ref={inputRef} onValueChange={inputValueChange}/>
          </SidebarHeader>
        </Sidebar>
        <SidebarInset>
          <Button onClick={() => setIsDisabled(!isDisabled)}>
            {isDisabled ? <CheckIcon data-icon="inline-start"/> : <BanIcon data-icon="inline-start"/>}
            {isDisabled ? "Enable search" : "Disable search"}
          </Button>
        </SidebarInset>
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
    render: () => (<div className="flex flex-col gap-4">
      <button type="button">Host control</button>
      <SidebarProvider data-testid="First sidebar" className="min-h-0">
        <SidebarInput aria-label="First search"/>
        <SidebarTrigger aria-label="First toggle"/>
      </SidebarProvider>
      <SidebarProvider data-testid="Second sidebar" className="min-h-0">
        <SidebarInput aria-label="Second search"/>
        <SidebarTrigger aria-label="Second toggle"/>
      </SidebarProvider>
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
