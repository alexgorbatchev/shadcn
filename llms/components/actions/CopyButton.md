# CopyButton

Story: @alexgorbatchev/shadcn/components/actions/CopyButton
Source: src/components/stories/actions/CopyButton.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/actions/CopyButton.stories.tsx)

## Public imports

```tsx
import { CopyButton } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { RotateCcwIcon } from "lucide-react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // The text to copy, or a function that reads it when the button is pressed.
  value: string | (() => string);
  align?: "start" | "center" | "end" | null;
  analytics?: false | IAnalyticsOptions;
  copiedLabel?: string;
  density?: Density;
  // Disables activation while keeping the button focusable and explaining why on focus or hover.
  disabledReason?: string;
  // The icon beside `failedLabel`: a warning sign by default, `RotateCcwIcon` for a label that offers another try.
  failedIcon?: LucideIcon;
  failedLabel?: string;
  fullWidth?: boolean | null;
  // How far around the button a press still counts. `control` (default) follows the density: the painted button, and
  // at least 44px at touch density. `large` takes at least 44px at every density, for a small button that stands alone
  // over other content, such as a carousel arrow. Leave it out where other controls sit within a few pixels.
  hitArea?: "control" | "large";
  // Names the action. An icon button shows it as a tooltip.
  label?: string;
  // Shows a spinner in place of the leading icon and blocks activation while the action it started runs. The button
  // keeps its accessible name and keyboard focus, and reports `aria-busy`.
  loading?: boolean;
  // Called after each attempt with whether the browser accepted the text.
  onCopy?: (((event: BaseUIEvent<ClipboardEvent<HTMLButtonElement>>) => void) & ((isCopied: boolean) => void));
  size?: "default" | "content" | "inline" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg" | null;
  variant?: "plain" | "pad" | "default" | "outline" | "secondary" | "ghost" | "destructive" | "success" | "warning" | "link" | null;
}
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
