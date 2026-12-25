# DotMatrix

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/DotMatrix
Source: src/components/stories/assistant-ui/elements/data-visualization/DotMatrix.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/data-visualization/DotMatrix.stories.tsx)

## Public imports

```tsx
import { DotMatrix } from "@alexgorbatchev/shadcn/assistant-ui/dot-matrix";
```

## React example

```tsx
import { DotMatrix } from "@alexgorbatchev/shadcn/assistant-ui/dot-matrix";

export function Example() {
  return <DotMatrix state="loading" label="Agent working" />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  label?: string;
  state?: DotMatrixState;
}
```

## Default component

```tsx
DotMatrix
```

## Default render

```tsx
(args) => <DotMatrix {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Loading

```tsx
{
    args: { state: "loading", label: "Agent working" }
}
```

### Success

```tsx
{
    args: { state: "success" }
}
```

### Thinking

```tsx
{
    args: { state: "thinking" }
}
```

### Streaming

```tsx
{
    args: { state: "streaming" }
}
```

### Searching

```tsx
{
    args: { state: "searching" }
}
```

### Syncing

```tsx
{
    args: { state: "syncing" }
}
```

### Connecting

```tsx
{
    args: { state: "connecting" }
}
```

### Waiting

```tsx
{
    args: { state: "waiting" }
}
```

### Uploading

```tsx
{
    args: { state: "uploading" }
}
```

### Downloading

```tsx
{
    args: { state: "downloading" }
}
```

### Listening

```tsx
{
    args: { state: "listening" }
}
```

### Speaking

```tsx
{
    args: { state: "speaking" }
}
```

### Recording

```tsx
{
    args: { state: "recording" }
}
```

### Error

```tsx
{
    args: { state: "error" }
}
```

### Warning

```tsx
{
    args: { state: "warning" }
}
```

### Idle

```tsx
{
    args: { state: "idle" }
}
```

### Info

```tsx
{
    args: { state: "info" }
}
```

### Paused

```tsx
{
    args: { state: "paused" }
}
```

### Stopped

```tsx
{
    args: { state: "stopped" }
}
```

### Offline

```tsx
{
    args: { state: "offline" }
}
```
