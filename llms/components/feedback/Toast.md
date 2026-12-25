# Toast

Story: @alexgorbatchev/shadcn/components/feedback/Toast
Source: src/components/stories/feedback/Toast.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/feedback/Toast.stories.tsx)

## Public imports

```tsx
import { Button, DirectionProvider, Toast, ToastContent, ToastTitle, ToastDescription, ToastAction, ToastClose, ToastPortal, ToastProvider, ToastToaster, ToastViewport, createToastManager, useToastManager } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import {
  BellIcon,
  CheckIcon,
  CircleAlertIcon,
  CircleCheckIcon,
  DownloadIcon,
  InfoIcon,
  LoaderIcon,
  PlusIcon,
  Trash2Icon,
  TriangleAlertIcon,
  UploadIcon,
  XIcon,
} from "lucide-react";
import type { ComponentProps } from "react";
import { useState } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
}
```

## Default component

```tsx
Toast
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### InheritedDirection

```tsx
{
    render: () => (<DirectionProvider direction="rtl">
      <ToastToaster timeout={0}>
        <ToastButton />
      </ToastToaster>
    </DirectionProvider>)
}
```

### DirectionOverride

```tsx
{
    render: function Render() {
        const [manager] = useState(() => createToastManager());
        return (<DirectionProvider direction="rtl">
        <ToastProvider toastManager={manager} timeout={0}>
          <Button onClick={() => manager.add({ title: "Explicit direction" })}>
            <PlusIcon data-icon="inline-start"/>
            Create toast
          </Button>
          <ToastPortal>
            <ToastViewport dir="ltr">
              <CallbackList />
            </ToastViewport>
          </ToastPortal>
        </ToastProvider>
      </DirectionProvider>);
    }
}
```

### Default

```tsx
{
    render: () => (<ToastToaster timeout={0}>
      <ToastButton />
    </ToastToaster>)
}
```

### Types

```tsx
{
    render: function Render() {
        const [manager] = useState(() => createToastManager());
        return (<ToastToaster toastManager={manager} timeout={0}>
        <div className="flex flex-wrap gap-control-gap">
          {TOAST_TYPES.map(({ label, Icon }) => (<Button key={label} variant="outline" onClick={() => manager.add({
                    title: `${label} notification`,
                    type: label === "Default" ? undefined : label.toLowerCase(),
                })}>
              <Icon data-icon="inline-start"/>
              {label}
            </Button>))}
        </div>
      </ToastToaster>);
    }
}
```

### UpdateInPlace

```tsx
{
    render: function Render() {
        const [manager] = useState(() => createToastManager());
        const [id, setId] = useState<string>();
        return (<ToastToaster toastManager={manager} timeout={0}>
        <div className="flex gap-control-gap">
          <Button onClick={() => setId(manager.add({ id: "export-progress", title: "Preparing export", type: "loading" }))}>
            <DownloadIcon data-icon="inline-start"/>
            Start export
          </Button>
          <Button disabled={!id} onClick={() => id &&
                manager.update(id, (previous) => ({
                    title: "Export ready",
                    description: `${previous.title}: report.csv`,
                    type: "success",
                }))}>
            <CheckIcon data-icon="inline-start"/>
            Complete export
          </Button>
          <Button disabled={!id} onClick={() => manager.add({ id, title: "Export downloaded", description: "report.csv", type: "info" })}>
            <DownloadIcon data-icon="inline-start"/>
            Download export
          </Button>
        </div>
      </ToastToaster>);
    }
}
```

### Lifecycle

```tsx
{
    render: function Render() {
        const [manager] = useState(() => createToastManager());
        const [events, setEvents] = useState<string[]>([]);
        return (<ToastToaster toastManager={manager}>
        <Button onClick={() => manager.add({
                title: "Temporary notification",
                timeout: 800,
                onClose: () => setEvents((previous) => [...previous, "Closed"]),
                onRemove: () => setEvents((previous) => [...previous, "Removed"]),
            })}>
          <PlusIcon data-icon="inline-start"/>
          Create temporary notification
        </Button>
        <output aria-label="Lifecycle events">{events.join(", ") || "Waiting"}</output>
      </ToastToaster>);
    }
}
```

### Limit

```tsx
{
    render: function Render() {
        const [manager] = useState(() => createToastManager());
        return (<ToastToaster toastManager={manager} timeout={0} limit={2}>
        <Button onClick={() => {
                for (const title of ["First notification", "Second notification", "Latest notification"])
                    manager.add({ title });
            }}>
          <PlusIcon data-icon="inline-start"/>
          Create limited stack
        </Button>
      </ToastToaster>);
    }
}
```

### Action

```tsx
{
    render: function Render() {
        const [manager] = useState(() => createToastManager());
        const [isUndone, setUndone] = useState(false);
        return (<ToastToaster toastManager={manager} timeout={0}>
        <Button onClick={() => {
                const id = manager.add({
                    title: "File deleted",
                    type: "warning",
                    actionProps: {
                        children: "Undo",
                        onClick: () => {
                            setUndone(true);
                            manager.close(id);
                        },
                    },
                });
            }}>
          <Trash2Icon data-icon="inline-start"/>
          Delete file
        </Button>
        <output aria-label="Result">{isUndone ? "Restored" : "Deleted"}</output>
      </ToastToaster>);
    }
}
```

### CompactStack

```tsx
{
    render: function Render() {
        const [manager] = useState(() => createToastManager());
        return (<ToastToaster toastManager={manager} density="compact" timeout={0}>
        <Button onClick={() => {
                manager.add({ title: "First", description: "First notification", type: "info" });
                manager.add({ title: "Second", description: "Second notification", type: "error" });
            }}>
          <PlusIcon data-icon="inline-start"/>
          Create stack
        </Button>
      </ToastToaster>);
    }
}
```

### StateCallbacks

```tsx
{
    args: { className: fn(() => "font-normal") },
    render: function Render(args) {
        const [manager] = useState(() => createToastManager());
        return (<ToastProvider toastManager={manager} timeout={0}>
        <Button onClick={() => manager.add({ title: "Callback toast", type: "info" })}>
          <PlusIcon data-icon="inline-start"/>
          Create toast
        </Button>
        <ToastPortal>
          <ToastViewport>
            <CallbackList className={args.className}/>
          </ToastViewport>
        </ToastPortal>
      </ToastProvider>);
    }
}
```

### PromiseSuccess

```tsx
{
    render: () => <UploadToast />
}
```

### PromiseError

```tsx
{
    render: () => <UploadToast />
}
```
