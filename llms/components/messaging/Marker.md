# Marker

Story: @alexgorbatchev/shadcn/components/messaging/Marker
Source: src/components/stories/messaging/Marker.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/messaging/Marker.stories.tsx)

## Public imports

```tsx
import { Marker, MarkerContent, MarkerIcon, Button, Spinner } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import type { MouseEvent } from "react";
import { useState } from "react";
import { CheckIcon, GitBranchIcon } from "lucide-react";
```

## React example

```tsx
import { Marker, MarkerIcon, MarkerContent } from "@alexgorbatchev/shadcn";
import { GitBranchIcon } from "lucide-react";

export function Example() {
  return (
    <Marker>
      <MarkerIcon>
        <GitBranchIcon />
      </MarkerIcon>
      <MarkerContent>Switched to a new branch</MarkerContent>
    </Marker>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
  variant?: "default" | "separator" | "border" | null;
}
```

## Default component

```tsx
Marker
```

## Story controls

```tsx
{ variant: { control: "select", options: ["default", "border", "separator"] } }
```

## Default render

```tsx
(args) => (<Marker {...args}>
      <MarkerIcon>
        <GitBranchIcon />
      </MarkerIcon>
      <MarkerContent>Switched to a new branch</MarkerContent>
    </Marker>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Shimmer

```tsx
{
    render: function Render() {
        const [isRunning, setRunning] = useState(true);
        return (<div className="flex flex-col gap-4">
        <Marker role="status">
          <MarkerContent className={isRunning ? "shimmer" : undefined}>
            {isRunning ? "Preparing response…" : "Response ready"}
          </MarkerContent>
        </Marker>
        <Button onClick={() => setRunning(false)}>
          <CheckIcon data-icon="inline-start"/>
          Finish response
        </Button>
      </div>);
    }
}
```

### Default

```tsx
{}
```

### Border

```tsx
{
    args: { variant: "border", "aria-label": "Branch activity" }
}
```

### Separator

```tsx
{
    args: { variant: "separator", "aria-label": "Conversation date" },
    render: (args) => (<Marker {...args}>
      <MarkerContent>Today</MarkerContent>
    </Marker>)
}
```

### SeparatorWithIcon

```tsx
{
    args: { variant: "separator", "aria-label": "File activity", className: "w-80" },
    render: (args) => (<Marker {...args}>
      <MarkerIcon>
        <GitBranchIcon />
      </MarkerIcon>
      <MarkerContent>Explored 4 files</MarkerContent>
    </Marker>)
}
```

### StackedIcon

```tsx
{
    args: { "aria-label": "Completed activity", className: "w-80 flex-col" }
}
```

### LongSeparator

```tsx
{
    args: { variant: "separator", "aria-label": "Synchronization report", className: "w-48" },
    render: (args) => (<Marker {...args}>
      <MarkerIcon>
        <GitBranchIcon />
      </MarkerIcon>
      <MarkerContent>workspaceSynchronizationResultsAndDeploymentValidation.json</MarkerContent>
    </Marker>)
}
```

### WrappingText

```tsx
{
    args: { className: "w-48", "aria-label": "Branch activity" },
    render: (args) => (<Marker {...args}>
      <MarkerIcon>
        <GitBranchIcon />
      </MarkerIcon>
      <MarkerContent>Switched to a new branch and moved the open changes there</MarkerContent>
    </Marker>)
}
```

### RightToLeftSeparatorWithIcon

```tsx
{
    args: { ...SeparatorWithIcon.args, dir: "rtl" },
    render: (args) => (<Marker {...args}>
      <MarkerIcon>
        <GitBranchIcon />
      </MarkerIcon>
      <MarkerContent>Explored 4 files</MarkerContent>
    </Marker>)
}
```

### RightToLeftStackedIcon

```tsx
{
    args: { ...StackedIcon.args, dir: "rtl" }
}
```

### RightToLeftLongSeparator

```tsx
{
    args: { ...LongSeparator.args, dir: "rtl" },
    render: (args) => (<Marker {...args}>
      <MarkerIcon>
        <GitBranchIcon />
      </MarkerIcon>
      <MarkerContent>workspaceSynchronizationResultsAndDeploymentValidation.json</MarkerContent>
    </Marker>)
}
```

### Status

```tsx
{
    render: () => <StatusExample />
}
```

### Link

```tsx
{
    args: { onClick: fn((event: MouseEvent<HTMLDivElement>) => event.preventDefault()), ref: fn() },
    render: (args) => (<Marker {...args} render={<a href="#marker-details"/>}>
      <MarkerContent>View the pull request</MarkerContent>
    </Marker>)
}
```

### Action

```tsx
{
    args: { onClick: fn() },
    render: (args) => (<Marker {...args} render={<button type="button" onClick={renderedAction}/>}>
      <MarkerContent>Revert change</MarkerContent>
    </Marker>)
}
```

### RenderCallback

```tsx
{
    args: { variant: "border", onClick: fn() },
    render: (args) => (<Marker {...args} render={(props, state) => <button {...props} type="button" aria-label={`Review ${state.variant} marker`}/>}>
      <MarkerContent>Review change</MarkerContent>
    </Marker>)
}
```
