# Tooltip

Story: @alexgorbatchev/shadcn/components/overlays/Tooltip
Source: src/components/stories/overlays/Tooltip.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/overlays/Tooltip.stories.tsx)

## Public imports

```tsx
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider, Button, DirectionProvider, Kbd } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import type { ComponentProps, ReactElement } from "react";
import { useState } from "react";
import { CheckIcon, EyeIcon, InfoIcon, SaveIcon } from "lucide-react";
```

## React example

```tsx
import { Tooltip, TooltipTrigger, Button, TooltipContent } from "@alexgorbatchev/shadcn";
import { EyeIcon } from "lucide-react";

export function Example() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" />}>
        <EyeIcon data-icon="inline-start" />
        Hover or focus
      </TooltipTrigger>
      <TooltipContent>Save your changes.</TooltipContent>
    </Tooltip>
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
Tooltip
```

## Default render

```tsx
(args) => (<Tooltip {...args}>
      <TooltipTrigger render={<Button variant="outline"/>}>
        <EyeIcon data-icon="inline-start"/>
        Hover or focus
      </TooltipTrigger>
      <TooltipContent>Save your changes.</TooltipContent>
    </Tooltip>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Open

```tsx
{
    args: { defaultOpen: true }
}
```

### Below

```tsx
{
    render: (args) => (<Tooltip {...args}>
      <TooltipTrigger render={<Button variant="outline"/>}>
        <InfoIcon data-icon="inline-start"/>
        Below
      </TooltipTrigger>
      <TooltipContent side="bottom">Additional information.</TooltipContent>
    </Tooltip>)
}
```

### NativeCallback

```tsx
{
    render: (args) => (<Tooltip {...args}>
      <TooltipTrigger render={<Button />}>
        <InfoIcon data-icon="inline-start"/>
        Callback hint
      </TooltipTrigger>
      <TooltipContent className={(state) => (state.open ? "min-w-[min(20rem,calc(100vw-2rem))]" : "min-w-0")}>
        Native callback hint.
      </TooltipContent>
    </Tooltip>)
}
```

### RightToLeft

```tsx
{
    decorators: [
        (Story) => (<DirectionProvider direction="rtl">
        <div dir="rtl">
          <Story />
        </div>
      </DirectionProvider>),
    ],
    render: () => (<div className="py-32 sm:px-32">
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline"/>}>
          <InfoIcon data-icon="inline-start"/>
          RTL hint
        </TooltipTrigger>
        <TooltipContent side="bottom" align="start">
          معلومات إضافية عن المشروع
        </TooltipContent>
      </Tooltip>
    </div>)
}
```

### Payload

```tsx
{
    render: () => (<Tooltip<string>>
      {({ payload }) => (<div className="flex flex-wrap gap-4 py-32 sm:px-32">
          <TooltipTrigger<string> payload="Alpha" render={<Button />}>
            <EyeIcon data-icon="inline-start"/>
            Preview Alpha
          </TooltipTrigger>
          <TooltipTrigger<string> payload="Beta" render={<Button />}>
            <EyeIcon data-icon="inline-start"/>
            Preview Beta
          </TooltipTrigger>
          <TooltipContent>Project: {payload?.toUpperCase()}</TooltipContent>
        </div>)}
    </Tooltip>)
}
```

### Top

```tsx
{
    render: () => <PlacementHint side="top"/>
}
```

### Bottom

```tsx
{
    render: () => <PlacementHint side="bottom"/>
}
```

### Left

```tsx
{
    render: () => <PlacementHint side="left"/>
}
```

### Right

```tsx
{
    render: () => <PlacementHint side="right"/>
}
```

### InlineStart

```tsx
{
    render: () => <PlacementHint side="inline-start"/>
}
```

### InlineEnd

```tsx
{
    render: () => <PlacementHint side="inline-end"/>
}
```

### RightToLeftTop

```tsx
{
    render: () => <PlacementHint side="top"/>,
    decorators: RightToLeft.decorators
}
```

### RightToLeftBottom

```tsx
{
    render: () => <PlacementHint side="bottom"/>,
    decorators: RightToLeft.decorators
}
```

### RightToLeftLeft

```tsx
{
    render: () => <PlacementHint side="left"/>,
    decorators: RightToLeft.decorators
}
```

### RightToLeftRight

```tsx
{
    render: () => <PlacementHint side="right"/>,
    decorators: RightToLeft.decorators
}
```

### RightToLeftInlineStart

```tsx
{
    render: () => <PlacementHint side="inline-start"/>,
    decorators: RightToLeft.decorators
}
```

### RightToLeftInlineEnd

```tsx
{
    render: () => <PlacementHint side="inline-end"/>,
    decorators: RightToLeft.decorators
}
```

### KeyboardShortcut

```tsx
{
    render: function Render() {
        const [count, setCount] = useState(0);
        return (<div className="flex flex-col items-start gap-4 py-32 sm:px-32">
        <Tooltip>
          <TooltipTrigger render={<Button variant="outline" size="icon-sm" aria-label="Save changes" onClick={() => setCount(count + 1)}/>}>
            <SaveIcon aria-hidden="true"/>
          </TooltipTrigger>
          <TooltipContent>
            Save changes <Kbd>S</Kbd>
          </TooltipContent>
        </Tooltip>
        <output aria-label="Save count">{count}</output>
      </div>);
    }
}
```

### RightToLeftKeyboardShortcut

```tsx
{
    render: function Render() {
        const [count, setCount] = useState(0);
        return (<div className="flex flex-col items-start gap-4 py-32 sm:px-32">
        <Tooltip>
          <TooltipTrigger render={<Button variant="outline" size="icon-sm" aria-label="Save changes" onClick={() => setCount(count + 1)}/>}>
            <SaveIcon aria-hidden="true"/>
          </TooltipTrigger>
          <TooltipContent>
            Save changes <Kbd>S</Kbd>
          </TooltipContent>
        </Tooltip>
        <output aria-label="Save count">{count}</output>
      </div>);
    },
    decorators: RightToLeft.decorators
}
```

### DisabledButton

```tsx
{
    render: () => (<div className="py-32 sm:px-32">
      <Tooltip>
        <TooltipTrigger render={<span tabIndex={0} aria-label="Feature availability" className="inline-block w-fit"/>}>
          <Button variant="outline" disabled>
            <CheckIcon data-icon="inline-start"/>
            Unavailable save
          </Button>
        </TooltipTrigger>
        <TooltipContent>This feature is currently unavailable.</TooltipContent>
      </Tooltip>
    </div>)
}
```

### RightToLeftDisabledButton

```tsx
{
    render: () => (<div className="py-32 sm:px-32">
      <Tooltip>
        <TooltipTrigger render={<span tabIndex={0} aria-label="Feature availability" className="inline-block w-fit"/>}>
          <Button variant="outline" disabled>
            <CheckIcon data-icon="inline-start"/>
            Unavailable save
          </Button>
        </TooltipTrigger>
        <TooltipContent>This feature is currently unavailable.</TooltipContent>
      </Tooltip>
    </div>),
    decorators: RightToLeft.decorators
}
```

### CancelledOpening

```tsx
{
    args: { onOpenChange: fn((_isOpen, details) => details.cancel()) }
}
```

### ProviderDelay

```tsx
{
    render: (args) => (<TooltipProvider delay={150}>
      <Tooltip {...args}>
        <TooltipTrigger render={<Button />}>
          <InfoIcon data-icon="inline-start"/>
          Delayed hint
        </TooltipTrigger>
        <TooltipContent>Delay completed.</TooltipContent>
      </Tooltip>
    </TooltipProvider>)
}
```
