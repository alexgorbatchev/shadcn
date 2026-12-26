# SplitView

Story: @alexgorbatchev/shadcn/components/layout/SplitView
Source: src/components/stories/layout/SplitView.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/layout/SplitView.stories.tsx)

## Public imports

```tsx
import { SplitView } from "@alexgorbatchev/shadcn/resizable";
import { Button, Field, FieldGroup, FieldLabel, Input, Switch } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import {
  ArrowLeftIcon,
  ExternalLinkIcon,
  EyeIcon,
  EyeOffIcon,
  Maximize2Icon,
  MessageSquareIcon,
  Minimize2Icon,
  PanelLeftOpenIcon,
  Undo2Icon,
  XIcon,
} from "lucide-react";
import { useId, useRef, useState } from "react";
import type { LayoutStorage } from "react-resizable-panels";
```

## React example

```tsx
import { SplitView } from "@alexgorbatchev/shadcn/resizable";

export function Example() {
  return (
    <div style={{ height: 400 }}>
      <SplitView
        sidebarLabel="Navigation"
        contentLabel="Content"
        resizeLabel="Resize navigation"
        storageKey="split-view-story"
        defaultSidebarSize={220}
        layout="fill"
        sidebarPadding="none"
        contentPadding="none"
        sidebar={<div style={{ height: 800 }}>Scrollable navigation</div>}
      >
        <h2>Bounded content</h2>
      </SplitView>
    </div>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  children: ReactNode;
  contentLabel: string;
  resizeLabel: string;
  sidebar: ReactNode;
  sidebarLabel: string;
  storageKey: string;
  contentPadding?: "none" | "panel";
  defaultSidebarSize?: number;
  // Height of the "drawer" narrow layout until `sidebarExpanded` raises it to full height: "tall" (the default) is 85%
  // of the viewport, as a phone's comments; "half" is 50%, so content the drawer refers to, such as a region on an
  // image, stays in view above it.
  drawerHeight?: "tall" | "half";
  // With the "drawer" narrow layout, a CSS length from the viewport's top where the drawer's top edge sits instead of
  // `drawerHeight`, such as "3rem" to start it right under a phone's top bar, so no cut slice of the page shows above it.
  drawerTopInset?: string;
  // Fill a bounded parent; mobile navigation scrolls within at most 35% of its height.
  layout?: "content" | "fill";
  // The sidebar's largest width beside the content: pixels as a number, or a percentage such as "60%".
  maxSidebarSize?: string | number;
  // The largest height of the "strip" narrow layout's strip, as a percentage such as "70%" (the default).
  maxStripSize?: string;
  // The sidebar's smallest width beside the content: pixels as a number, or a percentage such as "20%".
  minSidebarSize?: string | number;
  // Below `wideQuery`: "stack" places the panes one above the other; "takeover" shows an open sidebar in the content's
  // place, with the content hidden but still mounted, as a narrow window's inspector or review does; "strip" places an
  // open sidebar above the content as a strip whose height the divider resizes, so both stay in view and usable, as a
  // persistent tool panel under a player does. "sheet" opens the sidebar as a modal, full-height panel from its own
  // edge, titled `sidebarLabel` with a Close button, as a phone's navigation does; "drawer" opens it as a modal bottom
  // drawer at 85% of the viewport height, full height while `sidebarExpanded`, as a phone's comments do. Both close on
  // Escape, an outside press or a swipe toward their edge, report it through `onSidebarOpenChange`, and leave the
  // content in the document's flow so the page scrolls as one document.
  narrowLayout?: "sheet" | "strip" | "stack" | "takeover" | "drawer";
  // Called when a "sheet" or "drawer" narrow layout asks to open or close the sidebar, such as on Escape or a swipe.
  onSidebarOpenChange?: ((open: boolean) => void);
  // Custom leading header content for `narrowLayout="sheet"`, replacing the visible `DrawerTitle` so a navigation brand
  // row does not stack beneath the sheet's own header. `sidebarLabel` stays the sheet's accessible title.
  sheetHeader?: ReactNode;
  // Widens the sidebar to `maxSidebarSize`, or with the "strip" narrow layout raises the strip to `maxStripSize`;
  // turning it off restores the size it had before. With the "drawer" narrow layout it raises the drawer to the full
  // viewport height.
  sidebarExpanded?: boolean;
  // Where focus goes when a "sheet" or "drawer" narrow layout closes, as Base UI's `finalFocus`: by default the element
  // that had focus before it opened; return `false` from a function to leave focus where the consumer put it.
  sidebarFinalFocus?: boolean | RefObject<HTMLElement | null> | ((closeType: InteractionType) => boolean | HTMLElement | null | void);
  sidebarOpen?: boolean;
  // Panel padding; use none when children supply their own spacing.
  sidebarPadding?: "none" | "panel";
  sidebarPosition?: "start" | "end";
  storage?: LayoutStorage;
  // The media query above which the panes sit side by side.
  wideQuery?: string;
}
```

## Default component

```tsx
SplitView
```

## Story controls

```tsx
{
    storage: {
        description: "Saves panel sizes to localStorage when available.",
        table: { defaultValue: { summary: "Local storage" } },
    },
}
```

## Default args

```tsx
{
    sidebarLabel: "Navigation",
    contentLabel: "Content",
    resizeLabel: "Resize navigation",
    storageKey: "split-view-story",
    defaultSidebarSize: 220,
}
```

## Default render

```tsx
function Example(args) {
    const [storage] = useState(createLayoutStorage);
    const [isVisible, setVisible] = useState(true);
    return (<div className="flex w-[900px] max-w-full flex-col gap-4">
        <Button className="self-start" onClick={() => setVisible(!isVisible)}>
          {isVisible ? <EyeOffIcon data-icon="inline-start"/> : <EyeIcon data-icon="inline-start"/>}
          {isVisible ? "Hide panels" : "Show panels"}
        </Button>
        {isVisible && (<SplitView {...args} storage={storage} sidebar={<h2>Navigation heading</h2>}>
            <h2>Content heading</h2>
            <p>Resizable content</p>
          </SplitView>)}
      </div>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Persistent

```tsx
{}
```

### ExternalStorage

```tsx
{
    render: function Example(args) {
        const visibilityToggle = useRef<HTMLButtonElement>(null);
        const [isSaved, setSaved] = useState(false);
        const [storage] = useState(() => createLayoutStorage(() => setSaved(true)));
        const [isVisible, setVisible] = useState(true);
        return (<div className="flex w-[900px] max-w-full flex-col gap-4">
        <Button ref={visibilityToggle} className="self-start" onClick={() => setVisible(!isVisible)}>
          {isVisible ? <EyeOffIcon data-icon="inline-start"/> : <EyeIcon data-icon="inline-start"/>}
          {isVisible ? "Hide panels" : "Show panels"}
        </Button>
        {isVisible && (<SplitView {...args} storageKey="external-layout" storage={storage} sidebar={<h2>Navigation</h2>}>
            <h2>Content</h2>
          </SplitView>)}
        <Button className="self-start" disabled={!isSaved || isVisible} onClick={() => {
                setVisible(true);
                visibilityToggle.current?.focus();
            }}>
          <Undo2Icon data-icon="inline-start"/>
          Restore saved panels
        </Button>
        <p role="status">{isSaved ? "Layout saved" : "No saved layout"}</p>
      </div>);
    }
}
```

### Fill

```tsx
{
    args: { layout: "fill", sidebarPadding: "none", contentPadding: "none" },
    render: (args) => (<div style={{ height: 400 }}>
      <SplitView {...args} sidebar={<div style={{ height: 800 }}>Scrollable navigation</div>}>
        <h2>Bounded content</h2>
      </SplitView>
    </div>)
}
```

### TrailingSidebar

```tsx
{
    args: { sidebarPosition: "end" }
}
```

### ToggleTrailingSidebar

```tsx
{
    render: function Example(args) {
        const [open, setOpen] = useState(true);
        return (<div className="h-96 w-[900px] max-w-full">
        <SplitView {...args} sidebarPosition="end" sidebarOpen={open} layout="fill" sidebar={<h2>Discussion</h2>}>
          <div className="flex flex-col items-start gap-2">
            <Button onClick={() => setOpen(!open)}>
              <MessageSquareIcon data-icon="inline-start"/>
              Toggle discussion
            </Button>
            <Input aria-label="Draft answer"/>
          </div>
        </SplitView>
      </div>);
    }
}
```

### StatefulPanels

```tsx
{
    render: function Example(args) {
        const key = useId();
        const [storage] = useState(createLayoutStorage);
        return (<div className="w-[900px] max-w-full">
        <SplitView {...args} storage={storage} sidebar={<FieldGroup>
              <Field>
                <FieldLabel htmlFor={`${key}-filter`}>Filter pages</FieldLabel>
                <Input id={`${key}-filter`}/>
              </Field>
              <Field orientation="horizontal">
                <Switch id={`${key}-archived`}/>
                <FieldLabel htmlFor={`${key}-archived`}>Show archived</FieldLabel>
              </Field>
            </FieldGroup>}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor={`${key}-answer`}>Draft answer</FieldLabel>
              <Input id={`${key}-answer`}/>
            </Field>
            <Field orientation="horizontal">
              <Switch id={`${key}-notify`}/>
              <FieldLabel htmlFor={`${key}-notify`}>Notify me</FieldLabel>
            </Field>
          </FieldGroup>
        </SplitView>
      </div>);
    }
}
```

### Dock

```tsx
{
    render: function Example(args) {
        const [storage] = useState(createLayoutStorage);
        const [open, setOpen] = useState(false);
        const [expanded, setExpanded] = useState(false);
        return (<div className="flex h-96 w-[1000px] max-w-full flex-col gap-2">
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => setOpen(!open)}>
            {open ? <XIcon data-icon="inline-start"/> : <ExternalLinkIcon data-icon="inline-start"/>}
            {open ? "Close dock" : "Open dock"}
          </Button>
          <Button onClick={() => setExpanded(!expanded)}>
            {expanded ? <Undo2Icon data-icon="inline-start"/> : <Maximize2Icon data-icon="inline-start"/>}
            {expanded ? "Restore width" : "Expand"}
          </Button>
        </div>
        <SplitView {...args} storage={storage} sidebarLabel="Dock" resizeLabel="Resize dock" sidebarPosition="end" sidebarOpen={open} sidebarExpanded={expanded} defaultSidebarSize={400} minSidebarSize={320} maxSidebarSize="60%" layout="fill" sidebar={<h2>Review</h2>}>
          <input aria-label="Draft answer" defaultValue=""/>
        </SplitView>
      </div>);
    }
}
```

### NarrowTakeover

```tsx
{
    render: function Example(args) {
        const [open, setOpen] = useState(false);
        return (<div className="flex h-96 w-[600px] max-w-full flex-col gap-2">
        <Button onClick={() => setOpen(!open)}>
          {open ? (<ArrowLeftIcon data-icon="inline-start" className="rtl:rotate-180"/>) : (<ExternalLinkIcon data-icon="inline-start"/>)}
          {open ? "Back to content" : "Open dock"}
        </Button>
        <SplitView {...args} sidebarLabel="Dock" resizeLabel="Resize dock" sidebarPosition="end" sidebarOpen={open} wideQuery="(min-width: 100000px)" narrowLayout="takeover" layout="fill" sidebar={<h2>Review</h2>}>
          <input aria-label="Draft answer" defaultValue=""/>
        </SplitView>
      </div>);
    }
}
```

### NarrowStrip

```tsx
{
    render: function Example(args) {
        const [open, setOpen] = useState(false);
        return (<div className="flex h-96 w-[600px] max-w-full flex-col gap-2">
        <Button onClick={() => setOpen(!open)}>
          {open ? <XIcon data-icon="inline-start"/> : <ExternalLinkIcon data-icon="inline-start"/>}
          {open ? "Close tags" : "Open tags"}
        </Button>
        <SplitView {...args} sidebarLabel="Tags" resizeLabel="Resize tags" sidebarPosition="end" sidebarOpen={open} wideQuery="(min-width: 100000px)" narrowLayout="strip" layout="fill" sidebar={<button type="button">Dark</button>}>
          <input aria-label="Draft answer" defaultValue=""/>
        </SplitView>
      </div>);
    }
}
```

### NarrowStripExpand

```tsx
{
    render: function Example(args) {
        const [storage] = useState(createLayoutStorage);
        const [expanded, setExpanded] = useState(false);
        return (<div className="flex h-96 w-[600px] max-w-full flex-col gap-2">
        <Button onClick={() => setExpanded(!expanded)}>
          {expanded ? <Undo2Icon data-icon="inline-start"/> : <Maximize2Icon data-icon="inline-start"/>}
          {expanded ? "Restore height" : "Expand"}
        </Button>
        <SplitView {...args} storage={storage} sidebarLabel="Tags" resizeLabel="Resize tags" sidebarPosition="end" sidebarExpanded={expanded} wideQuery="(min-width: 100000px)" narrowLayout="strip" maxStripSize="60%" layout="fill" sidebar={<button type="button">Dark</button>}>
          <input aria-label="Draft answer" defaultValue=""/>
        </SplitView>
      </div>);
    }
}
```

### DockOpensAtDefaultWidth

```tsx
{
    render: function Example(args) {
        const [storage] = useState(createLayoutStorage);
        const [open, setOpen] = useState(false);
        const [isWideFrame, setWideFrame] = useState(false);
        return (<div className="flex flex-col gap-2">
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => setWideFrame(true)}>
            <Maximize2Icon data-icon="inline-start"/>
            Widen workspace
          </Button>
          <Button onClick={() => setOpen(!open)}>
            {open ? <XIcon data-icon="inline-start"/> : <ExternalLinkIcon data-icon="inline-start"/>}
            {open ? "Close dock" : "Open dock"}
          </Button>
        </div>
        <div className={isWideFrame ? "h-80 w-[1000px] max-w-full" : "h-80 w-[300px] max-w-full"}>
          <SplitView {...args} storage={storage} sidebarLabel="Dock" resizeLabel="Resize dock" sidebarPosition="end" sidebarOpen={open} defaultSidebarSize={400} minSidebarSize={320} maxSidebarSize="60%" layout="fill" sidebar={<h2>Review</h2>}>
            <p>Workspace</p>
          </SplitView>
        </div>
      </div>);
    }
}
```

### NarrowSheet

```tsx
{
    render: function Example(args) {
        const [open, setOpen] = useState(false);
        return (<div className="flex w-[600px] max-w-full flex-col gap-2">
        <Button className="self-start" onClick={() => setOpen(true)}>
          <PanelLeftOpenIcon data-icon="inline-start"/>
          Pages
        </Button>
        <SplitView {...args} sidebarLabel="Pages" sidebarOpen={open} onSidebarOpenChange={setOpen} wideQuery="(min-width: 100000px)" narrowLayout="sheet" layout="fill" sidebar={<nav aria-label="Projects and pages">
              <button type="button" onClick={() => setOpen(false)}>
                Brand questionnaire
              </button>
            </nav>}>
          <h2>Incident review</h2>
        </SplitView>
      </div>);
    }
}
```

### NarrowDrawer

```tsx
{
    render: function Example(args) {
        const [open, setOpen] = useState(false);
        const [expanded, setExpanded] = useState(false);
        return (<div className="flex w-[600px] max-w-full flex-col gap-2">
        <Button className="self-start" onClick={() => setOpen(true)}>
          <MessageSquareIcon data-icon="inline-start"/>
          Comments
        </Button>
        <SplitView {...args} sidebarLabel="Comments" sidebarPosition="end" sidebarOpen={open} sidebarExpanded={expanded} onSidebarOpenChange={setOpen} wideQuery="(min-width: 100000px)" narrowLayout="drawer" layout="fill" sidebar={<div className="flex flex-wrap gap-2 p-panel">
              <Button variant="outline" onClick={() => setExpanded(!expanded)}>
                {expanded ? <Minimize2Icon data-icon="inline-start"/> : <Maximize2Icon data-icon="inline-start"/>}
                {expanded ? "Collapse" : "Full height"}
              </Button>
              <Button variant="outline" onClick={() => setOpen(false)}>
                <XIcon data-icon="inline-start"/>
                Close comments
              </Button>
            </div>}>
          <h2>Incident review</h2>
        </SplitView>
      </div>);
    }
}
```

### NarrowHalfDrawer

```tsx
{
    render: function Example(args) {
        const [open, setOpen] = useState(false);
        const [expanded, setExpanded] = useState(false);
        return (<div className="flex w-[600px] max-w-full flex-col gap-2">
        <Button className="self-start" onClick={() => setOpen(true)}>
          <MessageSquareIcon data-icon="inline-start"/>
          Comment on region
        </Button>
        <SplitView {...args} sidebarLabel="Comments on this image" sidebarPosition="end" sidebarOpen={open} sidebarExpanded={expanded} drawerHeight="half" onSidebarOpenChange={setOpen} wideQuery="(min-width: 100000px)" narrowLayout="drawer" layout="fill" sidebar={<div className="flex flex-wrap gap-2 p-panel">
              <Button variant="outline" onClick={() => setExpanded(!expanded)}>
                {expanded ? <Minimize2Icon data-icon="inline-start"/> : <Maximize2Icon data-icon="inline-start"/>}
                {expanded ? "Collapse" : "Full height"}
              </Button>
            </div>}>
          <h2>Deploy monitor screenshot</h2>
        </SplitView>
      </div>);
    }
}
```

### NarrowSheetCustomHeader

```tsx
{
    render: function Example(args) {
        const [open, setOpen] = useState(false);
        return (<div className="flex w-[600px] max-w-full flex-col gap-2">
        <Button className="self-start" onClick={() => setOpen(true)}>
          <PanelLeftOpenIcon data-icon="inline-start"/>
          Open navigation
        </Button>
        <SplitView {...args} sidebarLabel="Pages" sheetHeader={<span>Workspace brand</span>} sidebarOpen={open} onSidebarOpenChange={setOpen} wideQuery="(min-width: 100000px)" narrowLayout="sheet" layout="fill" sidebar={<nav aria-label="Projects and pages">
              <button type="button" onClick={() => setOpen(false)}>
                Home
              </button>
            </nav>}>
          <h2>Incident review</h2>
        </SplitView>
      </div>);
    }
}
```
