# CopyButton

Story: @alexgorbatchev/shadcn/components/actions/CopyButton
Source: src/components/stories/actions/CopyButton.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/actions/CopyButton.stories.tsx)

## Public imports

```tsx
import { CopyButton } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { RotateCcwIcon } from "lucide-react";
```

## Default component

```tsx
CopyButton
```

## Story controls

```tsx
{
    variant: { control: "select", options: ["default", "outline", "secondary", "ghost"] },
    size: { control: "select", options: ["default", "sm", "lg", "icon", "icon-sm"] },
}
```

## Default args

```tsx
{ value: command }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: { onCopy: fn() }
}
```

### Refused

```tsx
{
    args: { label: "Copy command", onCopy: fn() },
    beforeEach: () => {
        const write = spyOn(navigator.clipboard, "writeText").mockRejectedValue(new DOMException("Write permission denied.", "NotAllowedError"));
        return () => write.mockRestore();
    }
}
```

### RefusedWithRetryIcon

```tsx
{
    args: { ...Refused.args, failedIcon: RotateCcwIcon },
    beforeEach: () => {
        const write = spyOn(navigator.clipboard, "writeText").mockRejectedValue(new DOMException("Write permission denied.", "NotAllowedError"));
        return () => write.mockRestore();
    }
}
```

### IconOnly

```tsx
{
    args: { size: "icon-sm", variant: "ghost", label: "Copy command" },
    render: (args) => (<div className="flex items-center gap-2">
      <code className="font-mono text-sm">{command}</code>
      <CopyButton {...args}/>
    </div>)
}
```

### ReadOnPress

```tsx
{
    args: { label: "Copy report", value: fn(() => "Report\n1 failure") }
}
```
