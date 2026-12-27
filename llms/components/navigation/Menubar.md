# Menubar

Story: @alexgorbatchev/shadcn/components/navigation/Menubar
Source: src/components/stories/navigation/Menubar.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/navigation/Menubar.stories.tsx)

## Public imports

```tsx
import { DirectionProvider, Menubar, MenubarCheckboxItem, MenubarContent, MenubarGroup, MenubarItem, MenubarLabel, MenubarMenu, MenubarRadioGroup, MenubarRadioItem, MenubarSeparator, MenubarShortcut, MenubarSub, MenubarSubContent, MenubarSubTrigger, MenubarTrigger } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useState } from "react";
import { FileIcon, SaveIcon, SettingsIcon } from "lucide-react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
}
```

## Default component

```tsx
Menubar
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    render: function Render(args) {
        const [action, setAction] = useState("No action");
        const [checked, setChecked] = useState(false);
        const [zoom, setZoom] = useState("100");
        return (<div className="space-y-3">
        <Menubar {...args} className={stateClassName} aria-label="Editor commands">
          <MenubarMenu>
            <MenubarTrigger className={stateClassName}>File</MenubarTrigger>
            <MenubarContent className={stateClassName}>
              <MenubarGroup>
                <MenubarLabel className={stateClassName}>Document</MenubarLabel>
                <MenubarItem className={itemClassName} onClick={() => setAction("Created")}>
                  New document<MenubarShortcut>Ctrl+N</MenubarShortcut>
                </MenubarItem>
                <MenubarItem disabled>Export</MenubarItem>
              </MenubarGroup>
              <MenubarSeparator className={stateClassName}/>
              <MenubarSub>
                <MenubarSubTrigger className={stateClassName}>Share</MenubarSubTrigger>
                <MenubarSubContent className={stateClassName}>
                  <MenubarGroup aria-label="Sharing">
                    <MenubarItem onClick={() => setAction("Link copied")}>Copy link</MenubarItem>
                  </MenubarGroup>
                </MenubarSubContent>
              </MenubarSub>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>View</MenubarTrigger>
            <MenubarContent>
              <MenubarGroup aria-label="View settings">
                <MenubarCheckboxItem checked={checked} onCheckedChange={setChecked} className={(state) => (state.checked ? "font-bold" : "font-normal")}>
                  Show details
                </MenubarCheckboxItem>
                <MenubarRadioGroup value={zoom} onValueChange={setZoom}>
                  <MenubarRadioItem value="100" className={stateClassName}>
                    100 percent
                  </MenubarRadioItem>
                  <MenubarRadioItem value="200">200 percent</MenubarRadioItem>
                </MenubarRadioGroup>
              </MenubarGroup>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
        <div className="space-y-1">
          <p>
            Last action: <output aria-label="Document action">{action}</output>
          </p>
          <p>
            Details enabled: <output aria-label="Details enabled">{checked ? "Yes" : "No"}</output>
          </p>
          <p>
            Zoom: <output aria-label="Zoom">{zoom}%</output>
          </p>
        </div>
      </div>);
    }
}
```

### Compact

```tsx
{
    render: function Render(args) {
        const [action, setAction] = useState("No action");
        const [checked, setChecked] = useState(false);
        const [zoom, setZoom] = useState("100");
        return (<div className="space-y-3">
        <Menubar {...args} className={stateClassName} aria-label="Editor commands">
          <MenubarMenu>
            <MenubarTrigger className={stateClassName}>File</MenubarTrigger>
            <MenubarContent className={stateClassName}>
              <MenubarGroup>
                <MenubarLabel className={stateClassName}>Document</MenubarLabel>
                <MenubarItem className={itemClassName} onClick={() => setAction("Created")}>
                  New document<MenubarShortcut>Ctrl+N</MenubarShortcut>
                </MenubarItem>
                <MenubarItem disabled>Export</MenubarItem>
              </MenubarGroup>
              <MenubarSeparator className={stateClassName}/>
              <MenubarSub>
                <MenubarSubTrigger className={stateClassName}>Share</MenubarSubTrigger>
                <MenubarSubContent className={stateClassName}>
                  <MenubarGroup aria-label="Sharing">
                    <MenubarItem onClick={() => setAction("Link copied")}>Copy link</MenubarItem>
                  </MenubarGroup>
                </MenubarSubContent>
              </MenubarSub>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>View</MenubarTrigger>
            <MenubarContent>
              <MenubarGroup aria-label="View settings">
                <MenubarCheckboxItem checked={checked} onCheckedChange={setChecked} className={(state) => (state.checked ? "font-bold" : "font-normal")}>
                  Show details
                </MenubarCheckboxItem>
                <MenubarRadioGroup value={zoom} onValueChange={setZoom}>
                  <MenubarRadioItem value="100" className={stateClassName}>
                    100 percent
                  </MenubarRadioItem>
                  <MenubarRadioItem value="200">200 percent</MenubarRadioItem>
                </MenubarRadioGroup>
              </MenubarGroup>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
        <div className="space-y-1">
          <p>
            Last action: <output aria-label="Document action">{action}</output>
          </p>
          <p>
            Details enabled: <output aria-label="Details enabled">{checked ? "Yes" : "No"}</output>
          </p>
          <p>
            Zoom: <output aria-label="Zoom">{zoom}%</output>
          </p>
        </div>
      </div>);
    },
    globals: { density: "compact" }
}
```

### Keyboard

```tsx
{
    render: function Render(args) {
        const [action, setAction] = useState("No action");
        const [checked, setChecked] = useState(false);
        const [zoom, setZoom] = useState("100");
        return (<div className="space-y-3">
        <Menubar {...args} className={stateClassName} aria-label="Editor commands">
          <MenubarMenu>
            <MenubarTrigger className={stateClassName}>File</MenubarTrigger>
            <MenubarContent className={stateClassName}>
              <MenubarGroup>
                <MenubarLabel className={stateClassName}>Document</MenubarLabel>
                <MenubarItem className={itemClassName} onClick={() => setAction("Created")}>
                  New document<MenubarShortcut>Ctrl+N</MenubarShortcut>
                </MenubarItem>
                <MenubarItem disabled>Export</MenubarItem>
              </MenubarGroup>
              <MenubarSeparator className={stateClassName}/>
              <MenubarSub>
                <MenubarSubTrigger className={stateClassName}>Share</MenubarSubTrigger>
                <MenubarSubContent className={stateClassName}>
                  <MenubarGroup aria-label="Sharing">
                    <MenubarItem onClick={() => setAction("Link copied")}>Copy link</MenubarItem>
                  </MenubarGroup>
                </MenubarSubContent>
              </MenubarSub>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>View</MenubarTrigger>
            <MenubarContent>
              <MenubarGroup aria-label="View settings">
                <MenubarCheckboxItem checked={checked} onCheckedChange={setChecked} className={(state) => (state.checked ? "font-bold" : "font-normal")}>
                  Show details
                </MenubarCheckboxItem>
                <MenubarRadioGroup value={zoom} onValueChange={setZoom}>
                  <MenubarRadioItem value="100" className={stateClassName}>
                    100 percent
                  </MenubarRadioItem>
                  <MenubarRadioItem value="200">200 percent</MenubarRadioItem>
                </MenubarRadioGroup>
              </MenubarGroup>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
        <div className="space-y-1">
          <p>
            Last action: <output aria-label="Document action">{action}</output>
          </p>
          <p>
            Details enabled: <output aria-label="Details enabled">{checked ? "Yes" : "No"}</output>
          </p>
          <p>
            Zoom: <output aria-label="Zoom">{zoom}%</output>
          </p>
        </div>
      </div>);
    }
}
```

### RightToLeft

```tsx
{
    render: function Render(args) {
        const [action, setAction] = useState("No action");
        const [checked, setChecked] = useState(false);
        const [zoom, setZoom] = useState("100");
        return (<div className="space-y-3">
        <Menubar {...args} className={stateClassName} aria-label="Editor commands">
          <MenubarMenu>
            <MenubarTrigger className={stateClassName}>File</MenubarTrigger>
            <MenubarContent className={stateClassName}>
              <MenubarGroup>
                <MenubarLabel className={stateClassName}>Document</MenubarLabel>
                <MenubarItem className={itemClassName} onClick={() => setAction("Created")}>
                  New document<MenubarShortcut>Ctrl+N</MenubarShortcut>
                </MenubarItem>
                <MenubarItem disabled>Export</MenubarItem>
              </MenubarGroup>
              <MenubarSeparator className={stateClassName}/>
              <MenubarSub>
                <MenubarSubTrigger className={stateClassName}>Share</MenubarSubTrigger>
                <MenubarSubContent className={stateClassName}>
                  <MenubarGroup aria-label="Sharing">
                    <MenubarItem onClick={() => setAction("Link copied")}>Copy link</MenubarItem>
                  </MenubarGroup>
                </MenubarSubContent>
              </MenubarSub>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>View</MenubarTrigger>
            <MenubarContent>
              <MenubarGroup aria-label="View settings">
                <MenubarCheckboxItem checked={checked} onCheckedChange={setChecked} className={(state) => (state.checked ? "font-bold" : "font-normal")}>
                  Show details
                </MenubarCheckboxItem>
                <MenubarRadioGroup value={zoom} onValueChange={setZoom}>
                  <MenubarRadioItem value="100" className={stateClassName}>
                    100 percent
                  </MenubarRadioItem>
                  <MenubarRadioItem value="200">200 percent</MenubarRadioItem>
                </MenubarRadioGroup>
              </MenubarGroup>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
        <div className="space-y-1">
          <p>
            Last action: <output aria-label="Document action">{action}</output>
          </p>
          <p>
            Details enabled: <output aria-label="Details enabled">{checked ? "Yes" : "No"}</output>
          </p>
          <p>
            Zoom: <output aria-label="Zoom">{zoom}%</output>
          </p>
        </div>
      </div>);
    },
    decorators: [
        (Story) => (<DirectionProvider direction="rtl">
        <div dir="rtl">
          <Story />
        </div>
      </DirectionProvider>),
    ]
}
```

### RightToLeftInset

```tsx
{
    decorators: RightToLeft.decorators,
    render: (args) => (<Menubar {...args} aria-label="Inset editor commands">
      <MenubarMenu>
        <MenubarTrigger>Document</MenubarTrigger>
        <MenubarContent className="min-w-56">
          <MenubarGroup>
            <MenubarLabel inset>Document actions</MenubarLabel>
            <MenubarItem inset>
              New document<MenubarShortcut>Ctrl+N</MenubarShortcut>
            </MenubarItem>
            <MenubarSub>
              <MenubarSubTrigger inset>Share document</MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarGroup>
                  <MenubarItem>Copy document link</MenubarItem>
                </MenubarGroup>
              </MenubarSubContent>
            </MenubarSub>
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>)
}
```

### Payload

```tsx
{
    render: (args) => (<Menubar {...args} aria-label="Project commands">
      <MenubarMenu<string>>
        {({ payload }) => (<>
            <MenubarTrigger<string> payload="Project alpha">Project</MenubarTrigger>
            <MenubarContent>
              <MenubarGroup>
                <MenubarLabel>{payload?.toUpperCase()}</MenubarLabel>
                <MenubarItem>Open project</MenubarItem>
              </MenubarGroup>
            </MenubarContent>
          </>)}
      </MenubarMenu>
    </Menubar>)
}
```

### WithIcons

```tsx
{
    render: function Render(args) {
        const [action, setAction] = useState("No action");
        return (<div className="flex flex-col items-start gap-4">
        <Menubar {...args} aria-label="File commands">
          <MenubarMenu>
            <MenubarTrigger>File</MenubarTrigger>
            <MenubarContent className="min-w-56">
              <MenubarGroup>
                <MenubarLabel>Document</MenubarLabel>
                <MenubarItem onClick={() => setAction("Created")}>
                  <FileIcon aria-hidden="true"/>
                  New file<MenubarShortcut>Ctrl+N</MenubarShortcut>
                </MenubarItem>
                <MenubarSeparator />
                <MenubarItem onClick={() => setAction("Saved")}>
                  <SaveIcon aria-hidden="true"/>
                  Save<MenubarShortcut>Ctrl+S</MenubarShortcut>
                </MenubarItem>
              </MenubarGroup>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>More</MenubarTrigger>
            <MenubarContent>
              <MenubarGroup>
                <MenubarItem onClick={() => setAction("Settings opened")}>
                  <SettingsIcon aria-hidden="true"/>
                  Settings
                </MenubarItem>
              </MenubarGroup>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
        <output aria-label="File command">{action}</output>
      </div>);
    }
}
```

### RightToLeftWithIcons

```tsx
{
    render: function Render(args) {
        const [action, setAction] = useState("No action");
        return (<div className="flex flex-col items-start gap-4">
        <Menubar {...args} aria-label="File commands">
          <MenubarMenu>
            <MenubarTrigger>File</MenubarTrigger>
            <MenubarContent className="min-w-56">
              <MenubarGroup>
                <MenubarLabel>Document</MenubarLabel>
                <MenubarItem onClick={() => setAction("Created")}>
                  <FileIcon aria-hidden="true"/>
                  New file<MenubarShortcut>Ctrl+N</MenubarShortcut>
                </MenubarItem>
                <MenubarSeparator />
                <MenubarItem onClick={() => setAction("Saved")}>
                  <SaveIcon aria-hidden="true"/>
                  Save<MenubarShortcut>Ctrl+S</MenubarShortcut>
                </MenubarItem>
              </MenubarGroup>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>More</MenubarTrigger>
            <MenubarContent>
              <MenubarGroup>
                <MenubarItem onClick={() => setAction("Settings opened")}>
                  <SettingsIcon aria-hidden="true"/>
                  Settings
                </MenubarItem>
              </MenubarGroup>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
        <output aria-label="File command">{action}</output>
      </div>);
    },
    decorators: RightToLeft.decorators
}
```
