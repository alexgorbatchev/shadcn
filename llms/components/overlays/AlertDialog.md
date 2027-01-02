# AlertDialog

Story: @alexgorbatchev/shadcn/components/overlays/AlertDialog
Source: src/components/stories/overlays/AlertDialog.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/overlays/AlertDialog.stories.tsx)

## Public imports

```tsx
import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction, AlertDialogMedia, AlertDialogPortal, AlertDialogOverlay, Button, buttonVariants, DensityProvider, DirectionProvider } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useRef, useState } from "react";
import type { ComponentProps, ReactElement } from "react";
import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import type { AlertDialogRootChangeEventDetails } from "@base-ui/react/alert-dialog";
import {
  ArrowLeftIcon,
  BanIcon,
  BellIcon,
  CheckIcon,
  ExternalLinkIcon,
  EyeIcon,
  FocusIcon,
  InfoIcon,
  PlayIcon,
  Rows3Icon,
  ShieldCheckIcon,
  UserIcon,
  UserMinusIcon,
  XIcon,
} from "lucide-react";
```

## React example

```tsx
import {
  AlertDialog,
  AlertDialogTrigger,
  Button,
  AlertDialogContent,
  AlertDialogTitle,
  AlertDialogCancel,
} from "@alexgorbatchev/shadcn";
import { CheckIcon, XIcon } from "lucide-react";

export function Example() {
  return (
    <AlertDialog>
      <AlertDialogTrigger disabled render={<Button />}>
        <CheckIcon data-icon="inline-start" />
        Unavailable confirmation
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>Unavailable confirmation</AlertDialogTitle>
        <AlertDialogCancel>
          <XIcon data-icon="inline-start" />
          Cancel
        </AlertDialogCancel>
      </AlertDialogContent>
    </AlertDialog>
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
AlertDialog
```

## Default args

```tsx
{ onOpenChange: fn() }
```

## Default render

```tsx
(args) => <DeleteConfirmationExample {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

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

### Open

```tsx
{
    args: { defaultOpen: true }
}
```

### Confirm

```tsx
{}
```

### Small

```tsx
{
    render: (args) => <PermissionConfirmationExample {...args}/>
}
```

### Basic

```tsx
{
    render: (args) => <PermissionConfirmationExample {...args} size="default"/>
}
```

### SmallWithMedia

```tsx
{
    render: (args) => <PermissionConfirmationExample {...args} hasMedia/>
}
```

### RTLSmall

```tsx
{
    render: (args) => <PermissionConfirmationExample {...args} direction="rtl"/>
}
```

### RTLSmallWithMedia

```tsx
{
    render: (args) => <PermissionConfirmationExample {...args} hasMedia direction="rtl"/>
}
```

### RTLMedia

```tsx
{
    render: (args) => <PermissionConfirmationExample {...args} size="default" hasMedia direction="rtl"/>
}
```

### OutsidePressBlocked

```tsx
{}
```

### Keyboard

```tsx
{}
```

### DisabledTrigger

```tsx
{
    render: (args) => (<AlertDialog {...args}>
      <AlertDialogTrigger disabled render={<Button />}>
        <CheckIcon data-icon="inline-start"/>
        Unavailable confirmation
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>Unavailable confirmation</AlertDialogTitle>
        <AlertDialogCancel>
          <XIcon data-icon="inline-start"/>
          Cancel
        </AlertDialogCancel>
      </AlertDialogContent>
    </AlertDialog>)
}
```

### CancelledOpening

```tsx
{
    args: { onOpenChange: fn((_open: boolean, details: AlertDialogRootChangeEventDetails) => details.cancel()) }
}
```

### CancelledClosing

```tsx
{
    args: {
        onOpenChange: fn((open: boolean, details: AlertDialogRootChangeEventDetails) => {
            if (!open)
                details.cancel();
        }),
    }
}
```

### NativeCallbacks

```tsx
{
    render: (args) => (<AlertDialog {...args}>
      <AlertDialogTrigger render={<Button />} className={(state) => (state.open ? "min-w-64" : "min-w-48")}>
        <ShieldCheckIcon data-icon="inline-start"/>
        Callback confirmation
      </AlertDialogTrigger>
      <AlertDialogContent className={(state) => (state.open ? "w-64" : "w-48")}>
        <AlertDialogTitle className={() => "h-12"}>Callback confirmation title</AlertDialogTitle>
        <AlertDialogDescription className={() => "h-10"}>Callback description</AlertDialogDescription>
        <AlertDialogFooter>
          <AlertDialogCancel className={(state) => (state.disabled ? "h-12" : "h-8")}>
            <XIcon data-icon="inline-start"/>
            Cancel
          </AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>)
}
```

### ActionCallback

```tsx
{
    render: function Render(args) {
        const [isDisabled, setIsDisabled] = useState(false);
        const [count, setCount] = useState(0);
        return (<AlertDialog {...args}>
        <AlertDialogTrigger render={<Button />}>
          <PlayIcon data-icon="inline-start"/>
          Action example
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogTitle>Action stays open</AlertDialogTitle>
          <AlertDialogAction disabled={isDisabled} className={(state) => (state.disabled ? "h-12" : "h-8")} onClick={() => setCount(count + 1)}>
            <PlayIcon data-icon="inline-start"/>
            Run action
          </AlertDialogAction>
          <Button onClick={() => setIsDisabled(true)}>
            <BanIcon data-icon="inline-start"/>
            Disable action
          </Button>
          <output aria-label="Action count">{count}</output>
          <AlertDialogCancel>
            <XIcon data-icon="inline-start"/>
            Cancel
          </AlertDialogCancel>
        </AlertDialogContent>
      </AlertDialog>);
    }
}
```

### OverlayCallback

```tsx
{
    render: (args) => (<AlertDialog {...args}>
      <AlertDialogTrigger render={<Button />}>
        <ExternalLinkIcon data-icon="inline-start"/>
        Open backdrop example
      </AlertDialogTrigger>
      <AlertDialogPortal>
        <AlertDialogOverlay data-testid="AlertDialog--overlay" className={(state) => (state.open ? "opacity-50" : "opacity-0")}/>
        <AlertDialogPrimitive.Popup className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-popover p-panel">
          <AlertDialogTitle>Backdrop example</AlertDialogTitle>
          <AlertDialogCancel>
            <XIcon data-icon="inline-start"/>
            Cancel
          </AlertDialogCancel>
        </AlertDialogPrimitive.Popup>
      </AlertDialogPortal>
    </AlertDialog>)
}
```

### CompactPortal

```tsx
{
    render: (args) => (<DensityProvider density="compact">
      <AlertDialog {...args}>
        <AlertDialogTrigger render={<Button />}>
          <Rows3Icon data-icon="inline-start"/>
          Compact confirmation
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogTitle>Compact alert</AlertDialogTitle>
          <AlertDialogDescription>Compact portal content.</AlertDialogDescription>
          <AlertDialogCancel>
            <XIcon data-icon="inline-start"/>
            Cancel
          </AlertDialogCancel>
        </AlertDialogContent>
      </AlertDialog>
    </DensityProvider>)
}
```

### RTL

```tsx
{
    render: (args) => (<DirectionProvider direction="rtl">
      <section dir="rtl">
        <AlertDialog {...args}>
          <AlertDialogTrigger render={<Button />}>
            <InfoIcon data-icon="inline-start"/>
            RTL confirmation
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>RTL alert</AlertDialogTitle>
              <AlertDialogDescription>Direction follows the portal.</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>
                <XIcon data-icon="inline-start"/>
                Cancel
              </AlertDialogCancel>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </section>
    </DirectionProvider>)
}
```

### CustomFocusAndNativeRender

```tsx
{
    render: function Render(args) {
        const cancelRef = useRef<HTMLButtonElement>(null), finalRef = useRef<HTMLButtonElement>(null), popupRef = useRef<HTMLDivElement>(null);
        return (<div className="flex flex-wrap items-center gap-control-gap">
        <Button ref={finalRef} variant="outline">
          <ArrowLeftIcon data-icon="inline-start" className="rtl:rotate-180"/>
          Return target
        </Button>
        <AlertDialog {...args}>
          <AlertDialogTrigger render={<button type="button" className={buttonVariants()}/>}>
            <ShieldCheckIcon aria-hidden="true" data-icon="inline-start"/>
            <span>Custom confirmation</span>
          </AlertDialogTrigger>
          <AlertDialogContent render={<section />} ref={popupRef} initialFocus={cancelRef} finalFocus={finalRef}>
            <AlertDialogTitle>Custom confirmation title</AlertDialogTitle>
            <AlertDialogAction>
              <PlayIcon data-icon="inline-start"/>
              Action
            </AlertDialogAction>
            <AlertDialogCancel ref={cancelRef}>
              <XIcon data-icon="inline-start"/>
              Cancel
            </AlertDialogCancel>
            <Button onClick={() => popupRef.current?.focus()}>
              <FocusIcon data-icon="inline-start"/>
              Focus surface
            </Button>
          </AlertDialogContent>
        </AlertDialog>
      </div>);
    }
}
```

### Payload

```tsx
{
    render: () => (<AlertDialog<string>>
      {({ payload }) => (<>
          <div className="flex flex-wrap items-center gap-control-gap">
            <AlertDialogTrigger<string> payload="Alex" render={<Button variant="destructive"/>}>
              <UserMinusIcon data-icon="inline-start"/>
              Remove Alex
            </AlertDialogTrigger>
            <AlertDialogTrigger<string> payload="Blair" render={<Button variant="destructive"/>}>
              <UserMinusIcon data-icon="inline-start"/>
              Remove Blair
            </AlertDialogTrigger>
          </div>
          <AlertDialogContent>
            <AlertDialogTitle>Remove {payload}?</AlertDialogTitle>
            <AlertDialogCancel>
              <XIcon data-icon="inline-start"/>
              Cancel
            </AlertDialogCancel>
          </AlertDialogContent>
        </>)}
    </AlertDialog>)
}
```

### Controlled

```tsx
{
    render: function Render() {
        const [isOpen, setIsOpen] = useState(false);
        return (<div className="flex flex-col items-start gap-control-gap">
        <Button onClick={() => setIsOpen(true)}>
          <ExternalLinkIcon data-icon="inline-start"/>
          Open controlled confirmation
        </Button>
        <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
          <AlertDialogContent>
            <AlertDialogTitle>Controlled confirmation</AlertDialogTitle>
            <AlertDialogCancel>
              <XIcon data-icon="inline-start"/>
              Cancel
            </AlertDialogCancel>
          </AlertDialogContent>
        </AlertDialog>
        <output className="text-muted-foreground" aria-label="Confirmation state">
          {isOpen ? "Open" : "Closed"}
        </output>
      </div>);
    }
}
```

### Media

```tsx
{
    render: (args) => (<AlertDialog {...args}>
      <AlertDialogTrigger render={<Button />}>
        <EyeIcon data-icon="inline-start"/>
        Review media confirmation
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogMedia data-testid="AlertDialog--media">
            <BellIcon />
          </AlertDialogMedia>
          <AlertDialogTitle>Notification settings</AlertDialogTitle>
          <AlertDialogDescription>Confirm workspace notification settings.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>
            <XIcon data-icon="inline-start"/>
            Cancel
          </AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>)
}
```

### DetachedTriggers

```tsx
{
    render: function Render() {
        const [handle] = useState(() => AlertDialogPrimitive.createHandle<string>());
        return (<>
        <div className="flex flex-wrap items-center gap-control-gap">
          <AlertDialogTrigger handle={handle} payload="Alex" render={<Button variant="outline"/>}>
            <UserIcon data-icon="inline-start"/>
            Detached Alex
          </AlertDialogTrigger>
          <AlertDialogTrigger handle={handle} payload="Blair" render={<Button variant="outline"/>}>
            <UserIcon data-icon="inline-start"/>
            Detached Blair
          </AlertDialogTrigger>
        </div>
        <AlertDialog handle={handle}>
          {({ payload }) => (<AlertDialogContent>
              <AlertDialogTitle>Remove detached {payload}?</AlertDialogTitle>
              <AlertDialogCancel>
                <XIcon data-icon="inline-start"/>
                Cancel
              </AlertDialogCancel>
            </AlertDialogContent>)}
        </AlertDialog>
      </>);
    }
}
```
