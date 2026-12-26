# Progress

Story: @alexgorbatchev/shadcn/components/feedback/Progress
Source: src/components/stories/feedback/Progress.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/feedback/Progress.stories.tsx)

## Public imports

```tsx
import { Button, Progress, ProgressLabel, ProgressValue, Slider } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useState } from "react";
import { CircleXIcon } from "lucide-react";
```

## React example

```tsx
import { Progress, ProgressLabel, ProgressValue } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <Progress value={56}>
      <ProgressLabel>Upload progress</ProgressLabel>
      <ProgressValue />
    </Progress>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
  tone?: ProgressTone;
}
```

## Default component

```tsx
Progress
```

## Default args

```tsx
{ value: 56 }
```

## Default render

```tsx
(args) => (<Progress {...args}>
      <ProgressLabel>Upload progress</ProgressLabel>
      <ProgressValue />
    </Progress>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### InProgress

```tsx
{}
```

### Empty

```tsx
{
    args: { value: 0 }
}
```

### Complete

```tsx
{
    args: { value: 100 }
}
```

### Indeterminate

```tsx
{
    args: { value: null }
}
```

### StateCallback

```tsx
{
    args: { className: fn(() => "") }
}
```

### Controlled

```tsx
{
    render: function Render() {
        const [value, setValue] = useState(50);
        return (<div className="flex w-80 flex-col gap-4">
        <Progress value={value}>
          <ProgressLabel>Upload progress</ProgressLabel>
          <ProgressValue />
        </Progress>
        <Slider value={value} onValueChange={setValue} getAriaLabel={() => "Upload percentage"}/>
      </div>);
    }
}
```

### RightToLeft

```tsx
{
    args: { dir: "rtl", className: "w-80" }
}
```

### StatusTone

```tsx
{
    render: function Render() {
        const [isFailed, setIsFailed] = useState(false);
        return (<div className="flex w-full max-w-80 flex-col gap-field-gap">
        <Progress value={40} tone={isFailed ? "destructive" : "success"}>
          <ProgressLabel>{isFailed ? "Upload failed" : "Upload active"}</ProgressLabel>
        </Progress>
        <Button variant="outline" className="self-start" onClick={() => setIsFailed(true)}>
          <CircleXIcon data-icon="inline-start"/>
          Fail upload
        </Button>
      </div>);
    }
}
```

### Partial

```tsx
{
    args: { value: 25, tone: "warning" }
}
```

### OutOfRange

```tsx
{
    args: { value: 150 }
}
```
