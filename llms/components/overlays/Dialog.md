# Dialog

Story: @alexgorbatchev/shadcn/components/overlays/Dialog
Source: src/components/stories/overlays/Dialog.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/overlays/Dialog.stories.tsx)

## Public imports

```tsx
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose, DialogPortal, DialogOverlay, Button, buttonVariants, Field, FieldLabel, FieldGroup, Input, DensityProvider, DirectionProvider, ScrollArea } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useId, useRef, useState } from "react";
import {
  ArrowLeftIcon,
  CheckIcon,
  ExternalLinkIcon,
  EyeIcon,
  FocusIcon,
  Maximize2Icon,
  PencilIcon,
  PlayIcon,
  PlusIcon,
  RotateCcwIcon,
  Share2Icon,
  UserIcon,
  XIcon,
} from "lucide-react";
import type { ComponentProps, ReactElement } from "react";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import type { DialogRootChangeEventDetails } from "@base-ui/react/dialog";
```

## React example

```tsx
import {
  Dialog,
  DialogTrigger,
  Button,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@alexgorbatchev/shadcn";
import { Maximize2Icon } from "lucide-react";

export function Example() {
  return (
    <Dialog>
      <DialogTrigger render={<Button />}>
        <Maximize2Icon data-icon="inline-start" />
        Expand diagram
      </DialogTrigger>
      <DialogContent size="fullscreen">
        <DialogTitle>Diagram canvas</DialogTitle>
        <DialogDescription>Explore the diagram in the full viewport.</DialogDescription>
      </DialogContent>
    </Dialog>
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
Dialog
```

## Default args

```tsx
{ onOpenChange: fn(), onOpenChangeComplete: fn() }
```

## Default render

```tsx
function Render(args) {
    const storyId = useId();
    return (<Dialog {...args}>
        <DialogTrigger render={<Button variant="outline"/>}>
          <PencilIcon data-icon="inline-start"/>
          Edit profile
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>Update your display name.</DialogDescription>
          </DialogHeader>
          <Field>
            <FieldLabel htmlFor={storyId}>Name</FieldLabel>
            <Input id={storyId} defaultValue="Alex Gorbatchev"/>
          </Field>
          <DialogFooter>
            <DialogClose render={<Button variant="outline"/>}>
              <XIcon />
              Cancel
            </DialogClose>
            <DialogClose render={<Button />}>
              <CheckIcon />
              Save changes
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Fullscreen

```tsx
{
    render: (args) => (<Dialog {...args}>
      <DialogTrigger render={<Button />}>
        <Maximize2Icon data-icon="inline-start"/>
        Expand diagram
      </DialogTrigger>
      <DialogContent size="fullscreen">
        <DialogTitle>Diagram canvas</DialogTitle>
        <DialogDescription>Explore the diagram in the full viewport.</DialogDescription>
      </DialogContent>
    </Dialog>)
}
```

### LongTitleBesideClose

```tsx
{
    render: (args) => (<Dialog {...args} defaultOpen>
      <DialogContent size="fullscreen">
        <DialogHeader>
          <DialogTitle className="truncate">
            {"Deploy monitor screenshot during the incident on the payments cluster, with every panel expanded. ".repeat(6)}
          </DialogTitle>
          <DialogDescription>A long title truncates before the Close button.</DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>)
}
```

### WrappingTitleBesideClose

```tsx
{
    render: (args) => (<Dialog {...args} defaultOpen>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Move every part of the workshop archive to the new storage building</DialogTitle>
          <DialogDescription>The parts keep their labels.</DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>)
}
```

### WrappingTitleBesideCloseCompact

```tsx
{
    render: (args) => (<Dialog {...args} defaultOpen>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Move every part of the workshop archive to the new storage building</DialogTitle>
          <DialogDescription>The parts keep their labels.</DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>),
    globals: { density: "compact" }
}
```

### WrappingTitleBesideCloseTouch

```tsx
{
    render: (args) => (<Dialog {...args} defaultOpen>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Move every part of the workshop archive to the new storage building</DialogTitle>
          <DialogDescription>The parts keep their labels.</DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>),
    globals: { density: "touch" }
}
```

### Default

```tsx
{}
```

### Phone

```tsx
{
    globals: { viewport: { value: "phone", isRotated: false } }
}
```

### WideForm

```tsx
{
    render: (args) => (<Dialog {...args}>
      <DialogTrigger render={<Button />}>
        <PencilIcon data-icon="inline-start"/>
        Edit metadata
      </DialogTrigger>
      <DialogContent size="wide">
        <DialogHeader>
          <DialogTitle>Metadata</DialogTitle>
          <DialogDescription>Two fields share a row.</DialogDescription>
        </DialogHeader>
        <FieldGroup columns={2}>
          <Field>
            <FieldLabel htmlFor="wide-title">Title</FieldLabel>
            <Input id="wide-title"/>
          </Field>
          <Field>
            <FieldLabel htmlFor="wide-artist">Artist</FieldLabel>
            <Input id="wide-artist"/>
          </Field>
        </FieldGroup>
      </DialogContent>
    </Dialog>)
}
```

### TallContent

```tsx
{
    render: (args) => (<Dialog {...args}>
      <DialogTrigger render={<Button />}>
        <EyeIcon data-icon="inline-start"/>
        Review fields
      </DialogTrigger>
      <DialogContent size="wide">
        <DialogHeader>
          <DialogTitle>Review fields</DialogTitle>
          <DialogDescription>More fields than fit in the viewport.</DialogDescription>
        </DialogHeader>
        <form className="flex min-h-0 flex-col gap-panel" onSubmit={(event) => event.preventDefault()}>
          <ScrollArea className="min-h-0">
            <FieldGroup>
              {Array.from({ length: 40 }, (_, index) => (<Field key={index}>
                  <FieldLabel htmlFor={`tall-field-${index}`}>Field {index + 1}</FieldLabel>
                  <Input id={`tall-field-${index}`}/>
                </Field>))}
            </FieldGroup>
          </ScrollArea>
          <DialogFooter>
            <DialogClose render={<Button variant="outline"/>}>
              <XIcon />
              Cancel
            </DialogClose>
            <Button type="submit">
              <CheckIcon data-icon="inline-start"/>
              Apply
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>)
}
```

### TallContentCompact

```tsx
{
    render: (args) => (<Dialog {...args}>
      <DialogTrigger render={<Button />}>
        <EyeIcon data-icon="inline-start"/>
        Review fields
      </DialogTrigger>
      <DialogContent size="wide">
        <DialogHeader>
          <DialogTitle>Review fields</DialogTitle>
          <DialogDescription>More fields than fit in the viewport.</DialogDescription>
        </DialogHeader>
        <form className="flex min-h-0 flex-col gap-panel" onSubmit={(event) => event.preventDefault()}>
          <ScrollArea className="min-h-0">
            <FieldGroup>
              {Array.from({ length: 40 }, (_, index) => (<Field key={index}>
                  <FieldLabel htmlFor={`tall-field-${index}`}>Field {index + 1}</FieldLabel>
                  <Input id={`tall-field-${index}`}/>
                </Field>))}
            </FieldGroup>
          </ScrollArea>
          <DialogFooter>
            <DialogClose render={<Button variant="outline"/>}>
              <XIcon />
              Cancel
            </DialogClose>
            <Button type="submit">
              <CheckIcon data-icon="inline-start"/>
              Apply
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>),
    globals: { density: "compact" }
}
```

### Open

```tsx
{
    args: { defaultOpen: true }
}
```

### NonModal

```tsx
{
    args: { modal: false },
    render: (args) => (<div className="flex flex-wrap items-center gap-control-gap">
      <Button variant="outline">
        <PlayIcon data-icon="inline-start"/>
        Outside action
      </Button>
      <Dialog {...args}>
        <DialogTrigger render={<Button />}>
          <ExternalLinkIcon data-icon="inline-start"/>
          Open nonmodal
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>Nonmodal profile</DialogTitle>
          <DialogDescription>Outside controls remain available.</DialogDescription>
          <Input aria-label="Name"/>
        </DialogContent>
      </Dialog>
    </div>)
}
```

### KeyboardFocusTrap

```tsx
{}
```

### DisabledTrigger

```tsx
{
    render: (args) => (<Dialog {...args}>
      <DialogTrigger disabled render={<Button />}>
        <PencilIcon data-icon="inline-start"/>
        Unavailable editor
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Unavailable profile</DialogTitle>
      </DialogContent>
    </Dialog>)
}
```

### CancelledOpening

```tsx
{
    args: { onOpenChange: fn((_open: boolean, details: DialogRootChangeEventDetails) => details.cancel()) }
}
```

### CancelledClosing

```tsx
{
    args: {
        onOpenChange: fn((open: boolean, details: DialogRootChangeEventDetails) => {
            if (!open)
                details.cancel();
        }),
    }
}
```

### Controlled

```tsx
{
    render: function Render() {
        const [isOpen, setIsOpen] = useState(false);
        return (<div className="flex flex-col items-start gap-control-gap">
        <Button onClick={() => setIsOpen(true)}>
          <PencilIcon data-icon="inline-start"/>
          Show controlled editor
        </Button>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogContent showCloseButton={false}>
            <DialogTitle>Controlled profile</DialogTitle>
            <DialogFooter showCloseButton/>
          </DialogContent>
        </Dialog>
        <output className="text-muted-foreground" aria-label="Dialog state">
          {isOpen ? "Open" : "Closed"}
        </output>
      </div>);
    }
}
```

### OutsideDismissal

```tsx
{
    render: (args) => (<Dialog {...args}>
      <DialogTrigger render={<Button />}>
        <PencilIcon data-icon="inline-start"/>
        Open dismissible editor
      </DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogTitle>Dismissible profile</DialogTitle>
        <DialogClose render={<Button />}>
          <CheckIcon />
          Done
        </DialogClose>
      </DialogContent>
    </Dialog>)
}
```

### PreventOutsideDismissal

```tsx
{
    args: { disablePointerDismissal: true }
}
```

### NativeCallbacks

```tsx
{
    render: (args) => (<Dialog {...args}>
      <DialogTrigger render={<Button />} className={(state) => (state.open ? "w-64" : "w-48")}>
        <PencilIcon data-icon="inline-start"/>
        Callback editor
      </DialogTrigger>
      <DialogContent className={(state) => (state.open ? "w-64" : "w-48")}>
        <DialogTitle className={() => "h-12"}>Callback profile</DialogTitle>
        <DialogDescription className={() => "h-10"}>Callback description</DialogDescription>
        <DialogClose render={<Button />} className={(state) => (state.disabled ? "h-12" : "h-8")}>
          <CheckIcon data-icon="inline-start"/>
          Done
        </DialogClose>
      </DialogContent>
    </Dialog>)
}
```

### OverlayCallback

```tsx
{
    render: (args) => (<Dialog {...args}>
      <DialogTrigger render={<Button />}>
        <ExternalLinkIcon data-icon="inline-start"/>
        Open backdrop example
      </DialogTrigger>
      <DialogPortal>
        <DialogOverlay data-testid="Dialog--overlay" className={(state) => (state.open ? "opacity-50" : "opacity-0")}/>
        <DialogPrimitive.Popup className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-popover p-panel">
          <DialogTitle>Backdrop example</DialogTitle>
          <DialogClose render={<Button />}>
            <CheckIcon />
            Done
          </DialogClose>
        </DialogPrimitive.Popup>
      </DialogPortal>
    </Dialog>)
}
```

### CompactPortal

```tsx
{
    render: (args) => (<DensityProvider density="compact">
      <Dialog {...args}>
        <DialogTrigger render={<Button />}>
          <PencilIcon data-icon="inline-start"/>
          Open compact editor
        </DialogTrigger>
        <DialogContent showCloseButton={false}>
          <DialogTitle>Compact profile</DialogTitle>
          <DialogDescription>Compact portal content.</DialogDescription>
          <DialogFooter showCloseButton/>
        </DialogContent>
      </Dialog>
    </DensityProvider>)
}
```

### RTL

```tsx
{
    render: (args) => (<DirectionProvider direction="rtl">
      <section dir="rtl">
        <Dialog {...args}>
          <DialogTrigger render={<Button />}>
            <PencilIcon data-icon="inline-start"/>
            Open RTL editor
          </DialogTrigger>
          <DialogContent>
            <DialogTitle>RTL profile</DialogTitle>
            <DialogDescription>Direction follows the portal.</DialogDescription>
          </DialogContent>
        </Dialog>
      </section>
    </DirectionProvider>)
}
```

### CustomFocusAndNativeRender

```tsx
{
    render: function Render(args) {
        const inputRef = useRef<HTMLInputElement>(null);
        const finalRef = useRef<HTMLButtonElement>(null);
        const popupRef = useRef<HTMLDivElement>(null);
        return (<div className="flex flex-wrap items-center gap-control-gap">
        <Button ref={finalRef} variant="outline">
          <ArrowLeftIcon data-icon="inline-start" className="rtl:rotate-180"/>
          Return target
        </Button>
        <Dialog {...args}>
          <DialogTrigger render={<button type="button" className={buttonVariants()}/>}>
            <PencilIcon aria-hidden="true" data-icon="inline-start"/>
            <span>Custom focus editor</span>
          </DialogTrigger>
          <DialogContent render={<section />} ref={popupRef} initialFocus={inputRef} finalFocus={finalRef}>
            <DialogTitle>Custom focus profile</DialogTitle>
            <Input ref={inputRef} aria-label="Preferred field"/>
            <DialogClose render={<Button />}>
              <CheckIcon />
              Done
            </DialogClose>
            <Button onClick={() => popupRef.current?.focus()}>
              <FocusIcon data-icon="inline-start"/>
              Focus surface
            </Button>
          </DialogContent>
        </Dialog>
      </div>);
    }
}
```

### FooterCloseOnly

```tsx
{
    render: (args) => (<Dialog {...args}>
      <DialogTrigger render={<Button />}>
        <ExternalLinkIcon data-icon="inline-start"/>
        Open footer example
      </DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogTitle>Footer example</DialogTitle>
        <DialogFooter showCloseButton/>
      </DialogContent>
    </Dialog>)
}
```

### Nested

```tsx
{
    render: (args) => (<Dialog {...args}>
      <DialogTrigger render={<Button />}>
        <ExternalLinkIcon data-icon="inline-start"/>
        Open parent
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Parent editor</DialogTitle>
        <Dialog>
          <DialogTrigger render={<Button />}>
            <ExternalLinkIcon data-icon="inline-start"/>
            Open child
          </DialogTrigger>
          <DialogContent>
            <DialogTitle>Child editor</DialogTitle>
            <DialogClose render={<Button />}>
              <CheckIcon data-icon="inline-start"/>
              Finish child
            </DialogClose>
          </DialogContent>
        </Dialog>
      </DialogContent>
    </Dialog>)
}
```

### Payload

```tsx
{
    render: () => (<Dialog<string>>
      {({ payload }) => (<>
          <div className="flex flex-wrap items-center gap-control-gap">
            <DialogTrigger<string> payload="Alex" render={<Button variant="outline"/>}>
              <PencilIcon data-icon="inline-start"/>
              Edit Alex
            </DialogTrigger>
            <DialogTrigger<string> payload="Blair" render={<Button variant="outline"/>}>
              <PencilIcon data-icon="inline-start"/>
              Edit Blair
            </DialogTrigger>
          </div>
          <DialogContent>
            <DialogTitle>Edit {payload}</DialogTitle>
            <DialogClose render={<Button />}>
              <CheckIcon />
              Done
            </DialogClose>
          </DialogContent>
        </>)}
    </Dialog>)
}
```

### FocusTrapWithoutScrollLock

```tsx
{
    render: function Render(args) {
        const [count, setCount] = useState(0);
        return (<div className="flex flex-col items-start gap-control-gap">
        <Dialog {...args} modal="trap-focus" disablePointerDismissal>
          <div className="flex flex-wrap gap-control-gap">
            <Button variant="outline" onClick={() => setCount(count + 1)}>
              <PlusIcon data-icon="inline-start"/>
              Outside counter
            </Button>
            <DialogTrigger render={<Button />}>
              <ExternalLinkIcon data-icon="inline-start"/>
              Open focus trap
            </DialogTrigger>
          </div>
          <DialogContent>
            <DialogTitle>Focus trap</DialogTitle>
            <Input aria-label="Trapped field"/>
          </DialogContent>
        </Dialog>
        <output aria-label="Outside count" className="text-muted-foreground">
          Outside count: {count}
        </output>
      </div>);
    }
}
```

### ImperativeClosing

```tsx
{
    render: function Render(args) {
        const actionsRef = useRef<DialogPrimitive.Root.Actions>(null);
        return (<Dialog {...args} actionsRef={actionsRef}>
        <DialogTrigger render={<Button />}>
          <PencilIcon data-icon="inline-start"/>
          Open imperative editor
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>Imperative editor</DialogTitle>
          <Button onClick={() => actionsRef.current?.close()}>
            <CheckIcon data-icon="inline-start"/>
            Finish imperatively
          </Button>
        </DialogContent>
      </Dialog>);
    }
}
```

### NativeForm

```tsx
{
    render: function Render() {
        const [isOpen, setIsOpen] = useState(false), [saved, setSaved] = useState("");
        const id = useId();
        return (<div className="flex flex-col items-start gap-control-gap">
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger render={<Button />}>
            <ExternalLinkIcon data-icon="inline-start"/>
            Open profile form
          </DialogTrigger>
          <DialogContent>
            <DialogTitle>Profile form</DialogTitle>
            <form aria-label="Profile form" onSubmit={(event) => {
                event.preventDefault();
                setSaved(String(new FormData(event.currentTarget).get("name")));
                setIsOpen(false);
            }}>
              <Field>
                <FieldLabel htmlFor={id}>Name</FieldLabel>
                <Input id={id} name="name" required defaultValue="Alex"/>
              </Field>
              <div className="mt-control-gap flex flex-wrap gap-control-gap">
                <Button type="reset" variant="outline">
                  <RotateCcwIcon data-icon="inline-start"/>
                  Reset name
                </Button>
                <Button type="submit">
                  <CheckIcon data-icon="inline-start"/>
                  Save profile
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
        <output aria-label="Saved name" className="text-muted-foreground">
          {saved && `Saved name: ${saved}`}
        </output>
      </div>);
    }
}
```

### DetachedTriggers

```tsx
{
    render: function Render() {
        const [handle] = useState(() => DialogPrimitive.createHandle<string>());
        return (<>
        <div className="flex flex-wrap items-center gap-control-gap">
          <DialogTrigger handle={handle} payload="Alex" render={<Button variant="outline"/>}>
            <UserIcon data-icon="inline-start"/>
            Detached Alex
          </DialogTrigger>
          <DialogTrigger handle={handle} payload="Blair" render={<Button variant="outline"/>}>
            <UserIcon data-icon="inline-start"/>
            Detached Blair
          </DialogTrigger>
        </div>
        <Dialog handle={handle}>
          {({ payload }) => (<DialogContent>
              <DialogTitle>Detached {payload}</DialogTitle>
              <DialogClose render={<Button />}>
                <CheckIcon />
                Done
              </DialogClose>
            </DialogContent>)}
        </Dialog>
      </>);
    }
}
```

### StickyFooter

```tsx
{
    render: (args) => <ScrollableDialogExample {...args} hasFooter/>
}
```

### RTLStickyFooter

```tsx
{
    render: (args) => <ScrollableDialogExample {...args} hasFooter direction="rtl"/>
}
```

### ScrollableContent

```tsx
{
    render: (args) => <ScrollableDialogExample {...args}/>
}
```

### RTLScrollableContent

```tsx
{
    render: (args) => <ScrollableDialogExample {...args} direction="rtl"/>
}
```

### CustomCloseButton

```tsx
{
    render: function Render(args) {
        const id = useId();
        return (<Dialog {...args}>
        <DialogTrigger render={<Button />}>
          <Share2Icon data-icon="inline-start"/>
          Share project
        </DialogTrigger>
        <DialogContent showCloseButton={false}>
          <DialogHeader>
            <DialogTitle>Share link</DialogTitle>
            <DialogDescription>Anyone with this link can view the project.</DialogDescription>
          </DialogHeader>
          <Field>
            <FieldLabel htmlFor={id}>Project link</FieldLabel>
            <Input id={id} readOnly defaultValue="https://example.com/project"/>
          </Field>
          <DialogFooter>
            <DialogClose render={<Button variant="outline"/>}>
              <CheckIcon data-icon="inline-start"/>
              Done sharing
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>);
    }
}
```

### NoCloseButton

```tsx
{
    render: (args) => (<Dialog {...args}>
      <DialogTrigger render={<Button />}>
        <EyeIcon data-icon="inline-start"/>
        Read information
      </DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Information</DialogTitle>
          <DialogDescription>Press Escape to return.</DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>)
}
```
