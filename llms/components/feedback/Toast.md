# Toast

Story: @alexgorbatchev/shadcn/components/feedback/Toast
Source: src/components/stories/feedback/Toast.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/feedback/Toast.stories.tsx)

## Public imports

```tsx
import { Button, DirectionProvider, Toast, ToastContent, ToastFooter, ToastTitle, ToastDescription, ToastAction, ToastClose, ToastPortal, ToastProvider, ToastToaster, ToastViewport, createToastManager, toast, useToastManager } from "@alexgorbatchev/shadcn";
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
  Undo2Icon,
  UploadIcon,
  XIcon,
} from "lucide-react";
import type { ComponentProps } from "react";
import { useRef, useState } from "react";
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
    render: function Render() {
        const [manager] = useState(() => createToastManager());
        return (<DirectionProvider direction="rtl">
        <ToastToaster toastManager={manager} timeout={0}>
          <ToastButton />
        </ToastToaster>
      </DirectionProvider>);
    }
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
        <div className="flex flex-wrap gap-control-gap">
          <Button onClick={() => setId(manager.add({ id: "export-progress", title: "Preparing export", type: "loading" }))}>
            <DownloadIcon data-icon="inline-start"/>
            Start export
          </Button>
          <Button variant="outline" disabled={!id} onClick={() => id &&
                manager.update(id, (previous) => ({
                    title: "Export ready",
                    description: `${previous.title}: report.csv`,
                    type: "success",
                }))}>
            <CheckIcon data-icon="inline-start"/>
            Complete export
          </Button>
          <Button variant="outline" disabled={!id} onClick={() => manager.add({ id, title: "Export downloaded", description: "report.csv", type: "info" })}>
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
        const attempt = useRef(0);
        return (<ToastToaster toastManager={manager}>
        <div className="flex flex-col items-start gap-control-gap">
          <Button onClick={() => {
                const currentAttempt = ++attempt.current;
                const record = (event: string) => {
                    if (attempt.current === currentAttempt)
                        setEvents((previous) => [...previous, event]);
                };
                setEvents([]);
                manager.add({
                    title: "Temporary notification",
                    timeout: 800,
                    onClose: () => record("Closed"),
                    onRemove: () => record("Removed"),
                });
            }}>
            <PlusIcon data-icon="inline-start"/>
            Create temporary notification
          </Button>
          <output aria-label="Lifecycle events" className="text-sm text-muted-foreground">
            Lifecycle events: {events.join(", ") || "Waiting"}
          </output>
        </div>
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
        const [result, setResult] = useState<string>();
        return (<ToastToaster toastManager={manager} timeout={0}>
        <div className="flex flex-col items-start gap-control-gap">
          <Button onClick={() => {
                setResult("Deleted");
                const id = manager.add({
                    title: "File deleted",
                    type: "warning",
                    actionProps: {
                        children: (<>
                      <Undo2Icon aria-hidden="true" data-icon="inline-start"/>
                      <span>Undo</span>
                    </>),
                        onClick: () => {
                            setResult("Restored");
                            manager.close(id);
                        },
                    },
                });
            }}>
            <Trash2Icon data-icon="inline-start"/>
            Delete file
          </Button>
          <output aria-label="Result" className="text-sm text-muted-foreground empty:hidden">
            {result}
          </output>
        </div>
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

### Imperative

```tsx
{
    render: function Render() {
        const [status, setStatus] = useState("");
        return (<ToastToaster timeout={0}>
        <div className="flex flex-wrap gap-control-gap">
          <Button onClick={() => {
                const id = toast.loading("Syncing", { description: "Checking remote changes." });
                setStatus(id);
            }}>
            <LoaderIcon data-icon="inline-start"/>
            Start sync
          </Button>
          <Button variant="outline" onClick={() => {
                if (status) {
                    toast.update(status, { title: "Synced", description: "All items are up to date.", type: "success" });
                }
            }}>
            <CheckIcon data-icon="inline-start"/>
            Finish sync
          </Button>
          <Button variant="outline" onClick={() => {
                toast.info("Notice", { description: "Background job queued." });
                toast.warning("Disk space low");
                toast.error("Sync failed", { description: "Check network connection." });
            }}>
            <InfoIcon data-icon="inline-start"/>
            Show statuses
          </Button>
          <Button variant="outline" onClick={() => toast.dismiss()}>
            <XIcon data-icon="inline-start"/>
            Dismiss all
          </Button>
        </div>
      </ToastToaster>);
    }
}
```

### FooterActions

```tsx
{
    render: function Render() {
        const [outcome, setOutcome] = useState("");
        return (<ToastToaster position="bottom-left" closeButton={false} limit={3} timeout={0}>
        <div className="flex flex-wrap gap-control-gap">
          <Button onClick={() => {
                toast("Archived Cross-box project selection · deleted permanently on Jan 26, 2027", {
                    action: {
                        label: (<>
                      <Undo2Icon data-icon="inline-start" aria-hidden="true"/>
                      Undo
                    </>),
                        onClick: () => setOutcome("Undone"),
                    },
                });
                toast.success("Project archived", {
                    description: "It will be permanently deleted in 30 days unless you restore it.",
                    closeButton: true,
                    cancel: {
                        label: "View archive",
                        onClick: () => setOutcome("Viewed"),
                    },
                    action: {
                        label: (<>
                      <Undo2Icon data-icon="inline-start" aria-hidden="true"/>
                      Restore
                    </>),
                        onClick: () => setOutcome("Restored"),
                    },
                });
            }}>
            <Trash2Icon data-icon="inline-start"/>
            Archive pages
          </Button>
          <output aria-label="Action outcome" className="text-sm text-muted-foreground empty:hidden">
            {outcome}
          </output>
        </div>
      </ToastToaster>);
    }
}
```

### SilentRegion

```tsx
{
    render: function Render() {
        const [manager] = useState(() => createToastManager());
        return (<ToastToaster toastManager={manager} live={false} label="Notifications" position="top-left" offset={{ left: 24, top: 24 }} mobileOffset={16} timeout={0}>
        <Button onClick={() => manager.add({ title: "Silent update" })}>
          <BellIcon data-icon="inline-start"/>
          Show silent toast
        </Button>
      </ToastToaster>);
    }
}
```
