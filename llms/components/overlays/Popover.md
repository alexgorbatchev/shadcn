# Popover

Story: @alexgorbatchev/shadcn/components/overlays/Popover
Source: src/components/stories/overlays/Popover.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/overlays/Popover.stories.tsx)

## Public imports

```tsx
import { Popover, PopoverTrigger, PopoverContent, PopoverHeader, PopoverTitle, PopoverDescription, Button, DirectionProvider, DensityProvider, Field, FieldGroup, FieldLabel, Input } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import {
  ArrowLeftIcon,
  CheckIcon,
  ExternalLinkIcon,
  InfoIcon,
  PencilIcon,
  PlayIcon,
  RotateCcwIcon,
  XIcon,
} from "lucide-react";
import type { ComponentProps, ReactElement } from "react";
import { useId, useRef, useState } from "react";
import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
```

## React example

```tsx
import {
  Popover,
  PopoverTrigger,
  Button,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverDescription,
} from "@alexgorbatchev/shadcn";
import { InfoIcon } from "lucide-react";

export function Example() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        <InfoIcon data-icon="inline-start" />
        Project details
      </PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Local workspace</PopoverTitle>
          <PopoverDescription>All services are running.</PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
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
Popover
```

## Default args

```tsx
{ onOpenChange: fn(), onOpenChangeComplete: fn() }
```

## Default render

```tsx
(args) => (<Popover {...args}>
      <PopoverTrigger render={<Button variant="outline"/>}>
        <InfoIcon data-icon="inline-start"/>
        Project details
      </PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Local workspace</PopoverTitle>
          <PopoverDescription>All services are running.</PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>)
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

### FilledToTheCorners

```tsx
{
    globals: { preset: "shadcn" },
    render: (args) => (<Popover {...args} defaultOpen>
      <PopoverTrigger render={<Button variant="outline"/>}>
        <InfoIcon data-icon="inline-start"/>
        Workspace colour
      </PopoverTrigger>
      <PopoverContent fit="content" align="start">
        <PopoverTitle className="sr-only">Workspace colour</PopoverTitle>
        <div data-testid="fill" className="h-24 w-40 bg-muted"/>
      </PopoverContent>
    </Popover>)
}
```

### Modal

```tsx
{
    args: { modal: true }
}
```

### NativeCallbacks

```tsx
{
    render: (args) => (<Popover {...args}>
      <PopoverTrigger render={<Button />}>
        <InfoIcon data-icon="inline-start"/>
        Callback popup
      </PopoverTrigger>
      <PopoverContent className={(state) => (state.open ? "min-w-[min(20rem,calc(100vw-2rem))]" : "min-w-0")}>
        <PopoverTitle className={() => "text-lg"}>Callback title</PopoverTitle>
        <PopoverDescription className={() => "italic"}>Callback description</PopoverDescription>
      </PopoverContent>
    </Popover>)
}
```

### MotionPreference

```tsx
{}
```

### RightToLeftStartAligned

```tsx
{
    render: (args) => (<DirectionProvider direction="rtl">
      <div dir="rtl" className="flex justify-center py-32">
        <Popover {...args}>
          <PopoverTrigger render={<Button />}>
            <InfoIcon data-icon="inline-start"/>
            RTL placement
          </PopoverTrigger>
          <PopoverContent align="start">
            <PopoverTitle>RTL details</PopoverTitle>
          </PopoverContent>
        </Popover>
      </div>
    </DirectionProvider>)
}
```

### Payload

```tsx
{
    render: () => (<Popover<string>>
      {({ payload }) => (<>
          <div className="flex flex-wrap items-center gap-control-gap">
            <PopoverTrigger<string> payload="Alex" render={<Button variant="outline"/>}>
              <ExternalLinkIcon data-icon="inline-start"/>
              View Alex
            </PopoverTrigger>
            <PopoverTrigger<string> payload="Blair" render={<Button variant="outline"/>}>
              <ExternalLinkIcon data-icon="inline-start"/>
              View Blair
            </PopoverTrigger>
          </div>
          <PopoverContent>
            <PopoverTitle>Profile: {payload?.toUpperCase()}</PopoverTitle>
          </PopoverContent>
        </>)}
    </Popover>)
}
```

### StartAligned

```tsx
{
    render: (args) => <PlacementExample {...args}/>
}
```

### CenterAligned

```tsx
{
    render: (args) => <PlacementExample {...args} align="center"/>
}
```

### EndAligned

```tsx
{
    render: (args) => <PlacementExample {...args} align="end"/>
}
```

### RightToLeftEndAligned

```tsx
{
    render: (args) => <PlacementExample {...args} align="end" direction="rtl"/>
}
```

### Top

```tsx
{
    render: (args) => <PlacementExample {...args} side="top"/>
}
```

### Left

```tsx
{
    render: (args) => <PlacementExample {...args} side="left"/>
}
```

### Right

```tsx
{
    render: (args) => <PlacementExample {...args} side="right"/>
}
```

### NativeForm

```tsx
{
    render: (args) => <DimensionsFormExample {...args}/>
}
```

### RTLNativeForm

```tsx
{
    render: (args) => <DimensionsFormExample {...args} direction="rtl"/>
}
```

### CancelledOpening

```tsx
{
    args: { onOpenChange: fn((_open, details) => details.cancel()) }
}
```

### CancelledClosing

```tsx
{
    render: (args) => <PlacementExample {...args}/>,
    args: {
        onOpenChange: fn((open, details) => {
            if (!open)
                details.cancel();
        }),
    }
}
```

### CompactPortal

```tsx
{
    render: function Render(args) {
        const id = useId();
        return (<DensityProvider density="compact">
        <Popover {...args}>
          <PopoverTrigger render={<Button />}>
            <InfoIcon data-icon="inline-start"/>
            Placement details
          </PopoverTrigger>
          <PopoverContent>
            <PopoverTitle>Aligned popup</PopoverTitle>
            <Field>
              <FieldLabel htmlFor={id}>Project ID</FieldLabel>
              <Input id={id} readOnly defaultValue="project-42"/>
            </Field>
          </PopoverContent>
        </Popover>
      </DensityProvider>);
    }
}
```

### CustomFocusAndNativeRender

```tsx
{
    render: function Render(args) {
        const inputRef = useRef<HTMLInputElement>(null);
        const finalRef = useRef<HTMLButtonElement>(null);
        const id = useId();
        return (<div className="flex flex-wrap items-center gap-control-gap">
        <Button ref={finalRef} variant="outline">
          <ArrowLeftIcon data-icon="inline-start" className="rtl:rotate-180"/>
          Return destination
        </Button>
        <Popover {...args}>
          <PopoverTrigger render={<Button />}>
            <PencilIcon data-icon="inline-start"/>
            Custom focus popup
          </PopoverTrigger>
          <PopoverContent initialFocus={inputRef} finalFocus={finalRef} ref={popupRef} render={<section />}>
            <PopoverTitle>Custom focus details</PopoverTitle>
            <Field>
              <FieldLabel htmlFor={id}>Project name</FieldLabel>
              <Input id={id} ref={inputRef} defaultValue="Alex"/>
            </Field>
            <PopoverPrimitive.Close render={<Button variant="outline"/>}>
              <CheckIcon data-icon="inline-start"/>
              Done
            </PopoverPrimitive.Close>
          </PopoverContent>
        </Popover>
      </div>);
    }
}
```

### ModalFocusTrap

```tsx
{
    render: (args) => (<Popover {...args} modal>
      <PopoverTrigger render={<Button />}>
        <ExternalLinkIcon data-icon="inline-start"/>
        Open modal popup
      </PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Modal details</PopoverTitle>
        <Button>
          <PlayIcon data-icon="inline-start"/>
          First action
        </Button>
        <PopoverPrimitive.Close render={<Button />}>
          <XIcon data-icon="inline-start"/>
          Close popup
        </PopoverPrimitive.Close>
      </PopoverContent>
    </Popover>)
}
```
