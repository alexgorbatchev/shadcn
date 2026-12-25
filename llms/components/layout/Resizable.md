# Resizable

Story: @alexgorbatchev/shadcn/components/layout/Resizable
Source: src/components/stories/layout/Resizable.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/layout/Resizable.stories.tsx)

## Public imports

```tsx
import { Button, DirectionProvider } from "@alexgorbatchev/shadcn";
import { Resizable, ResizableHandle, ResizablePanel } from "@alexgorbatchev/shadcn/resizable";
```

## Supporting imports

```tsx
import { Maximize2Icon, Minimize2Icon, MoveHorizontalIcon } from "lucide-react";
import { useState } from "react";
import { usePanelRef } from "react-resizable-panels";
```

## React example

```tsx
import {
  Resizable,
  ResizablePanel,
  ResizableHandle,
} from "@alexgorbatchev/shadcn/resizable";

export function Example() {
  return (
    <div className="h-64 w-96 border border-border">
      <Resizable orientation="horizontal">
        <ResizablePanel id="primary" defaultSize="50%" minSize="20%" maxSize="80%">
          <div className="flex size-full items-center justify-center">Primary</div>
        </ResizablePanel>
        <ResizableHandle withHandle aria-label="Resize panels" />
        <ResizablePanel id="secondary" defaultSize="50%" minSize="20%">
          <div className="flex size-full items-center justify-center">Secondary</div>
        </ResizablePanel>
      </Resizable>
    </div>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  analytics?: false | IAnalyticsOptions;
}
```

## Default component

```tsx
Resizable
```

## Story controls

```tsx
{ orientation: { control: "select", options: ["horizontal", "vertical"] } }
```

## Default args

```tsx
{ orientation: "horizontal", onLayoutChanged: fn() }
```

## Default render

```tsx
(args) => (<div className="h-64 w-96 border border-border">
      <Resizable {...args}>
        <ResizablePanel id="primary" defaultSize="50%" minSize="20%" maxSize="80%">
          <div className="flex size-full items-center justify-center">Primary</div>
        </ResizablePanel>
        <ResizableHandle withHandle aria-label="Resize panels"/>
        <ResizablePanel id="secondary" defaultSize="50%" minSize="20%">
          <div className="flex size-full items-center justify-center">Secondary</div>
        </ResizablePanel>
      </Resizable>
    </div>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Horizontal

```tsx
{}
```

### Vertical

```tsx
{
    args: { orientation: "vertical" }
}
```

### Disabled

```tsx
{
    args: { disabled: true }
}
```

### Nested

```tsx
{
    render: (args) => (<div className="h-64 w-96 border border-border">
      <Resizable {...args} orientation="horizontal">
        <ResizablePanel defaultSize="50%" minSize="20%" role="region" aria-label="Navigation panel">
          <div className="p-panel">Navigation</div>
        </ResizablePanel>
        <ResizableHandle withHandle aria-label="Resize navigation"/>
        <ResizablePanel defaultSize="50%" minSize="20%">
          <Resizable orientation="vertical">
            <ResizablePanel defaultSize="25%" minSize="10%" role="region" aria-label="Editor panel">
              <div className="p-panel">Editor</div>
            </ResizablePanel>
            <ResizableHandle withHandle aria-label="Resize editor"/>
            <ResizablePanel defaultSize="75%" minSize="20%" role="region" aria-label="Preview panel">
              <div className="p-panel">Preview</div>
            </ResizablePanel>
          </Resizable>
        </ResizablePanel>
      </Resizable>
    </div>)
}
```

### RightToLeftNested

```tsx
{
    render: (args) => (<div className="h-64 w-96 border border-border">
      <Resizable {...args} orientation="horizontal">
        <ResizablePanel defaultSize="50%" minSize="20%" role="region" aria-label="Navigation panel">
          <div className="p-panel">Navigation</div>
        </ResizablePanel>
        <ResizableHandle withHandle aria-label="Resize navigation"/>
        <ResizablePanel defaultSize="50%" minSize="20%">
          <Resizable orientation="vertical">
            <ResizablePanel defaultSize="25%" minSize="10%" role="region" aria-label="Editor panel">
              <div className="p-panel">Editor</div>
            </ResizablePanel>
            <ResizableHandle withHandle aria-label="Resize editor"/>
            <ResizablePanel defaultSize="75%" minSize="20%" role="region" aria-label="Preview panel">
              <div className="p-panel">Preview</div>
            </ResizablePanel>
          </Resizable>
        </ResizablePanel>
      </Resizable>
    </div>),
    decorators: [
        (Story) => (<DirectionProvider direction="rtl">
        <div dir="rtl">
          <Story />
        </div>
      </DirectionProvider>),
    ]
}
```

### WithoutGrip

```tsx
{
    render: (args) => (<div className="h-64 w-96 border border-border">
      <Resizable {...args} orientation="horizontal">
        <ResizablePanel defaultSize="50%" minSize="20%" role="region" aria-label="First panel">
          <div className="p-panel">First</div>
        </ResizablePanel>
        <ResizableHandle aria-label="Resize without grip"/>
        <ResizablePanel defaultSize="50%" minSize="20%" role="region" aria-label="Second panel">
          <div className="p-panel">Second</div>
        </ResizablePanel>
      </Resizable>
    </div>)
}
```

### RightToLeftWithoutGrip

```tsx
{
    render: (args) => (<div className="h-64 w-96 border border-border">
      <Resizable {...args} orientation="horizontal">
        <ResizablePanel defaultSize="50%" minSize="20%" role="region" aria-label="First panel">
          <div className="p-panel">First</div>
        </ResizablePanel>
        <ResizableHandle aria-label="Resize without grip"/>
        <ResizablePanel defaultSize="50%" minSize="20%" role="region" aria-label="Second panel">
          <div className="p-panel">Second</div>
        </ResizablePanel>
      </Resizable>
    </div>),
    decorators: RightToLeftNested.decorators
}
```

### Collapsible

```tsx
{
    render: function Render() {
        const panelRef = usePanelRef();
        const [size, setSize] = useState(50);
        return (<div className="flex flex-col items-start gap-panel">
        <div className="flex gap-control-gap">
          <Button onClick={() => panelRef.current?.collapse()}>
            <Minimize2Icon data-icon="inline-start"/>
            Collapse navigation
          </Button>
          <Button onClick={() => panelRef.current?.expand()}>
            <Maximize2Icon data-icon="inline-start"/>
            Expand navigation
          </Button>
          <Button onClick={() => panelRef.current?.resize("60%")}>
            <MoveHorizontalIcon data-icon="inline-start"/>
            Resize to sixty
          </Button>
        </div>
        <div className="h-64 w-96 border border-border">
          <Resizable orientation="horizontal">
            <ResizablePanel panelRef={panelRef} defaultSize="50%" minSize="20%" maxSize="80%" collapsible collapsedSize="0%" onResize={(next) => setSize(next.asPercentage)} role="region" aria-label="Collapsible navigation">
              <div className="p-panel">Navigation</div>
            </ResizablePanel>
            <ResizableHandle withHandle aria-label="Resize collapsible navigation"/>
            <ResizablePanel defaultSize="50%" minSize="20%">
              <div className="p-panel">Editor</div>
            </ResizablePanel>
          </Resizable>
        </div>
        <output aria-label="Navigation size">{Math.round(size)}%</output>
      </div>);
    }
}
```

### RightToLeftCollapsible

```tsx
{
    render: function Render() {
        const panelRef = usePanelRef();
        const [size, setSize] = useState(50);
        return (<div className="flex flex-col items-start gap-panel">
        <div className="flex gap-control-gap">
          <Button onClick={() => panelRef.current?.collapse()}>
            <Minimize2Icon data-icon="inline-start"/>
            Collapse navigation
          </Button>
          <Button onClick={() => panelRef.current?.expand()}>
            <Maximize2Icon data-icon="inline-start"/>
            Expand navigation
          </Button>
          <Button onClick={() => panelRef.current?.resize("60%")}>
            <MoveHorizontalIcon data-icon="inline-start"/>
            Resize to sixty
          </Button>
        </div>
        <div className="h-64 w-96 border border-border">
          <Resizable orientation="horizontal">
            <ResizablePanel panelRef={panelRef} defaultSize="50%" minSize="20%" maxSize="80%" collapsible collapsedSize="0%" onResize={(next) => setSize(next.asPercentage)} role="region" aria-label="Collapsible navigation">
              <div className="p-panel">Navigation</div>
            </ResizablePanel>
            <ResizableHandle withHandle aria-label="Resize collapsible navigation"/>
            <ResizablePanel defaultSize="50%" minSize="20%">
              <div className="p-panel">Editor</div>
            </ResizablePanel>
          </Resizable>
        </div>
        <output aria-label="Navigation size">{Math.round(size)}%</output>
      </div>);
    },
    decorators: RightToLeftNested.decorators
}
```

### KeyboardCollapse

```tsx
{
    render: function Render() {
        const panelRef = usePanelRef();
        const [size, setSize] = useState(50);
        return (<div className="flex flex-col items-start gap-panel">
        <div className="flex gap-control-gap">
          <Button onClick={() => panelRef.current?.collapse()}>
            <Minimize2Icon data-icon="inline-start"/>
            Collapse navigation
          </Button>
          <Button onClick={() => panelRef.current?.expand()}>
            <Maximize2Icon data-icon="inline-start"/>
            Expand navigation
          </Button>
          <Button onClick={() => panelRef.current?.resize("60%")}>
            <MoveHorizontalIcon data-icon="inline-start"/>
            Resize to sixty
          </Button>
        </div>
        <div className="h-64 w-96 border border-border">
          <Resizable orientation="horizontal">
            <ResizablePanel panelRef={panelRef} defaultSize="50%" minSize="20%" maxSize="80%" collapsible collapsedSize="0%" onResize={(next) => setSize(next.asPercentage)} role="region" aria-label="Collapsible navigation">
              <div className="p-panel">Navigation</div>
            </ResizablePanel>
            <ResizableHandle withHandle aria-label="Resize collapsible navigation"/>
            <ResizablePanel defaultSize="50%" minSize="20%">
              <div className="p-panel">Editor</div>
            </ResizablePanel>
          </Resizable>
        </div>
        <output aria-label="Navigation size">{Math.round(size)}%</output>
      </div>);
    }
}
```
