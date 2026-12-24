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
import { useId, useState } from "react";
```

## Default component

```tsx
SplitView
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
    const key = useId();
    const [isVisible, setVisible] = useState(true);
    return (<div className="flex w-[900px] max-w-full flex-col gap-4">
        <Button onClick={() => setVisible(!isVisible)}>
          {isVisible ? <EyeOffIcon data-icon="inline-start"/> : <EyeIcon data-icon="inline-start"/>}
          {isVisible ? "Hide panels" : "Show panels"}
        </Button>
        {isVisible && (<SplitView {...args} storageKey={key} sidebar={<h2>Navigation heading</h2>}>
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
        const [values] = useState(() => new Map<string, string>());
        const [isSaved, setSaved] = useState(false);
        const [storage] = useState(() => ({
            getItem: (key: string) => values.get(key) ?? null,
            setItem: (key: string, value: string) => {
                values.set(key, value);
                setSaved(true);
            },
        }));
        const [isVisible, setVisible] = useState(true);
        return (<div className="flex w-[900px] flex-col gap-4">
        <Button onClick={() => setVisible(!isVisible)}>
          {isVisible ? <EyeOffIcon data-icon="inline-start"/> : <EyeIcon data-icon="inline-start"/>}
          {isVisible ? "Hide panels" : "Show panels"}
        </Button>
        {isVisible && (<SplitView {...args} storageKey="external-layout" storage={storage} sidebar={<h2>Navigation</h2>}>
            <h2>Content</h2>
          </SplitView>)}
        <Button onClick={() => setVisible(values.has("split-view:external-layout:sidebar-px"))}>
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
        return (<div className="h-96 w-[900px]">
        <SplitView {...args} sidebarPosition="end" sidebarOpen={open} layout="fill" sidebar={<h2>Discussion</h2>}>
          <Button onClick={() => setOpen(!open)}>
            <MessageSquareIcon data-icon="inline-start"/>
            Toggle discussion
          </Button>
          <input aria-label="Draft answer" defaultValue=""/>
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
        return (<div className="w-[900px] max-w-full">
        <SplitView {...args} storageKey={key} sidebar={<FieldGroup>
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
        const key = useId();
        const [open, setOpen] = useState(false);
        const [expanded, setExpanded] = useState(false);
        return (<div className="flex h-96 w-[1000px] flex-col gap-2">
        <div className="flex gap-2">
          <Button onClick={() => setOpen(!open)}>
            {open ? <XIcon data-icon="inline-start"/> : <ExternalLinkIcon data-icon="inline-start"/>}
            {open ? "Close dock" : "Open dock"}
          </Button>
          <Button onClick={() => setExpanded(!expanded)}>
            {expanded ? <Undo2Icon data-icon="inline-start"/> : <Maximize2Icon data-icon="inline-start"/>}
            {expanded ? "Restore width" : "Expand"}
          </Button>
        </div>
        <SplitView {...args} storageKey={key} sidebarLabel="Dock" resizeLabel="Resize dock" sidebarPosition="end" sidebarOpen={open} sidebarExpanded={expanded} defaultSidebarSize={400} minSidebarSize={320} maxSidebarSize="60%" layout="fill" sidebar={<h2>Review</h2>}>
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
        return (<div className="flex h-96 w-[600px] flex-col gap-2">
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
        return (<div className="flex h-96 w-[600px] flex-col gap-2">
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
        const key = useId();
        const [expanded, setExpanded] = useState(false);
        return (<div className="flex h-96 w-[600px] flex-col gap-2">
        <Button onClick={() => setExpanded(!expanded)}>
          {expanded ? <Undo2Icon data-icon="inline-start"/> : <Maximize2Icon data-icon="inline-start"/>}
          {expanded ? "Restore height" : "Expand"}
        </Button>
        <SplitView {...args} storageKey={key} sidebarLabel="Tags" resizeLabel="Resize tags" sidebarPosition="end" sidebarExpanded={expanded} wideQuery="(min-width: 100000px)" narrowLayout="strip" maxStripSize="60%" layout="fill" sidebar={<button type="button">Dark</button>}>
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
        const key = useId();
        const [open, setOpen] = useState(false);
        const [isWideFrame, setWideFrame] = useState(false);
        return (<div className="flex flex-col gap-2">
        <div className="flex gap-2">
          <Button onClick={() => setWideFrame(true)}>
            <Maximize2Icon data-icon="inline-start"/>
            Widen workspace
          </Button>
          <Button onClick={() => setOpen(!open)}>
            {open ? <XIcon data-icon="inline-start"/> : <ExternalLinkIcon data-icon="inline-start"/>}
            {open ? "Close dock" : "Open dock"}
          </Button>
        </div>
        <div className={isWideFrame ? "h-80 w-[1000px]" : "h-80 w-[300px]"}>
          <SplitView {...args} storageKey={key} sidebarLabel="Dock" resizeLabel="Resize dock" sidebarPosition="end" sidebarOpen={open} defaultSidebarSize={400} minSidebarSize={320} maxSidebarSize="60%" layout="fill" sidebar={<h2>Review</h2>}>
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
        return (<div className="flex w-[600px] flex-col gap-2">
        <Button onClick={() => setOpen(true)}>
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
        return (<div className="flex w-[600px] flex-col gap-2">
        <Button onClick={() => setOpen(true)}>
          <MessageSquareIcon data-icon="inline-start"/>
          Comments
        </Button>
        <SplitView {...args} sidebarLabel="Comments" sidebarPosition="end" sidebarOpen={open} sidebarExpanded={expanded} onSidebarOpenChange={setOpen} wideQuery="(min-width: 100000px)" narrowLayout="drawer" layout="fill" sidebar={<div className="flex gap-2 p-panel">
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
        return (<div className="flex w-[600px] flex-col gap-2">
        <Button onClick={() => setOpen(true)}>
          <MessageSquareIcon data-icon="inline-start"/>
          Comment on region
        </Button>
        <SplitView {...args} sidebarLabel="Comments on this image" sidebarPosition="end" sidebarOpen={open} sidebarExpanded={expanded} drawerHeight="half" onSidebarOpenChange={setOpen} wideQuery="(min-width: 100000px)" narrowLayout="drawer" layout="fill" sidebar={<div className="flex gap-2 p-panel">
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
        return (<div className="flex w-[600px] flex-col gap-2">
        <Button onClick={() => setOpen(true)}>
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
