# Sonner

Story: @alexgorbatchev/shadcn/components/feedback/Sonner
Source: src/components/stories/feedback/Sonner.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/feedback/Sonner.stories.tsx)

## Public imports

```tsx
import { Button, DirectionProvider, Item, ItemContent, ItemTitle, ItemDescription, ItemActions } from "@alexgorbatchev/shadcn";
import { Sonner, toast } from "@alexgorbatchev/shadcn/sonner";
```

## Supporting imports

```tsx
import {
  ArchiveIcon,
  CheckIcon,
  DownloadIcon,
  ExternalLinkIcon,
  PlusIcon,
  Trash2Icon,
  UploadIcon,
  XIcon,
} from "lucide-react";
import { useState } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  analytics?: false | IAnalyticsOptions;
  density?: Density;
  // Render the notifications section as a polite live region. Defaults to true. Pass false when the
  // application announces each toast through its own live region, so screen readers hear it once.
  live?: boolean;
}
```

## Default component

```tsx
Sonner
```

## Default args

```tsx
{ id: "sonner-story", closeButton: true, duration: Infinity }
```

## Default render

```tsx
function Render(args) {
    const [isUndone, setUndone] = useState(false);
    return (<>
        <Sonner {...args}/>
        <Button onClick={() => toast.success("Saved", {
            toasterId: args.id,
            description: "Your changes are saved.",
            action: { label: "Undo", onClick: () => setUndone(true) },
        })}>
          <CheckIcon data-icon="inline-start"/>
          Save changes
        </Button>
        <output aria-label="Result">{isUndone ? "Undone" : "Saved"}</output>
      </>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Compact

```tsx
{
    args: { density: "compact" }
}
```

### Variants

```tsx
{
    render: (args) => (<>
      <Sonner {...args}/>
      <Button onClick={() => {
            toast.info("Information", { toasterId: args.id });
            toast.warning("Warning", { toasterId: args.id });
            toast.error("Error", { toasterId: args.id });
        }}>
        <PlusIcon data-icon="inline-start"/>
        Create notifications
      </Button>
      <Button onClick={() => toast.dismiss()}>
        <XIcon data-icon="inline-start"/>
        Dismiss notifications
      </Button>
    </>)
}
```

### PromiseSuccess

```tsx
{
    render: function Render(args) {
        const [upload] = useState(() => Promise.withResolvers<string>());
        return (<>
        <Sonner {...args}/>
        <Button onClick={() => toast.promise(upload.promise, {
                toasterId: args.id,
                loading: "Uploading",
                success: (name) => `Uploaded ${name}`,
                error: "Upload failed",
            })}>
          <UploadIcon data-icon="inline-start"/>
          Start upload
        </Button>
        <Button onClick={() => upload.resolve("report.csv")}>
          <CheckIcon data-icon="inline-start"/>
          Complete upload
        </Button>
        <Button onClick={() => upload.reject(new Error("Upload failed"))}>
          <XIcon data-icon="inline-start"/>
          Fail upload
        </Button>
      </>);
    }
}
```

### PromiseError

```tsx
{
    render: function Render(args) {
        const [upload] = useState(() => Promise.withResolvers<string>());
        return (<>
        <Sonner {...args}/>
        <Button onClick={() => toast.promise(upload.promise, {
                toasterId: args.id,
                loading: "Uploading",
                success: (name) => `Uploaded ${name}`,
                error: "Upload failed",
            })}>
          <UploadIcon data-icon="inline-start"/>
          Start upload
        </Button>
        <Button onClick={() => upload.resolve("report.csv")}>
          <CheckIcon data-icon="inline-start"/>
          Complete upload
        </Button>
        <Button onClick={() => upload.reject(new Error("Upload failed"))}>
          <XIcon data-icon="inline-start"/>
          Fail upload
        </Button>
      </>);
    }
}
```

### Cancel

```tsx
{
    render: function Render(args) {
        const [isCancelled, setCancelled] = useState(false);
        return (<>
        <Sonner {...args}/>
        <Button onClick={() => toast("Delete report?", {
                toasterId: args.id,
                cancel: { label: "Keep report", onClick: () => setCancelled(true) },
            })}>
          <Trash2Icon data-icon="inline-start"/>
          Request deletion
        </Button>
        <output aria-label="Deletion result">{isCancelled ? "Report kept" : "Awaiting decision"}</output>
      </>);
    }
}
```

### UpdateInPlace

```tsx
{
    render: function Render(args) {
        const [uploadId, setUploadId] = useState<string | number>();
        return (<>
        <Sonner {...args}/>
        <Button onClick={() => setUploadId(toast.loading("Uploading report", { toasterId: args.id }))}>
          <UploadIcon data-icon="inline-start"/>
          Start upload
        </Button>
        <Button disabled={uploadId === undefined} onClick={() => toast.success("Uploaded report.csv", {
                id: uploadId,
                toasterId: args.id,
            })}>
          <CheckIcon data-icon="inline-start"/>
          Complete upload
        </Button>
      </>);
    }
}
```

### RightToLeft

```tsx
{
    args: { dir: "rtl", toastOptions: { classNames: { title: "font-semibold" } } }
}
```

### InheritedDirection

```tsx
{
    args: { dir: undefined },
    decorators: [
        (StoryComponent) => (<DirectionProvider direction="rtl">
        <StoryComponent />
      </DirectionProvider>),
    ]
}
```

### CollapsedStack

```tsx
{
    args: { expand: false },
    render: (args) => (<>
      <Sonner {...args}/>
      <Button onClick={() => {
            toast("First notification", { toasterId: args.id });
            toast("Second notification", { toasterId: args.id });
            toast("Latest notification", { toasterId: args.id });
        }}>
        <PlusIcon data-icon="inline-start"/>
        Create stack
      </Button>
      <Button onClick={() => toast.dismiss()}>
        <XIcon data-icon="inline-start"/>
        Dismiss stack
      </Button>
    </>)
}
```

### AutoDismiss

```tsx
{
    args: { duration: 1000 },
    render: function Render(args) {
        const [autoClosedId, setAutoClosedId] = useState<string | number>();
        const [dismissedId, setDismissedId] = useState<string | number>();
        return (<>
        <Sonner {...args}/>
        <Button onClick={() => toast("Callback notification", {
                id: "callback-notification",
                toasterId: args.id,
                onAutoClose: (notification) => setAutoClosedId(notification.id),
                onDismiss: (notification) => setDismissedId(notification.id),
            })}>
          <PlusIcon data-icon="inline-start"/>
          Create notification
        </Button>
        <output aria-label="Automatic close result">{autoClosedId ?? "Not closed automatically"}</output>
        <output aria-label="Dismiss result">{dismissedId ?? "Not dismissed"}</output>
      </>);
    }
}
```

### ManualDismiss

```tsx
{
    args: { duration: Infinity },
    render: function Render(args) {
        const [autoClosedId, setAutoClosedId] = useState<string | number>();
        const [dismissedId, setDismissedId] = useState<string | number>();
        return (<>
        <Sonner {...args}/>
        <Button onClick={() => toast("Callback notification", {
                id: "callback-notification",
                toasterId: args.id,
                onAutoClose: (notification) => setAutoClosedId(notification.id),
                onDismiss: (notification) => setDismissedId(notification.id),
            })}>
          <PlusIcon data-icon="inline-start"/>
          Create notification
        </Button>
        <output aria-label="Automatic close result">{autoClosedId ?? "Not closed automatically"}</output>
        <output aria-label="Dismiss result">{dismissedId ?? "Not dismissed"}</output>
      </>);
    }
}
```

### CustomContent

```tsx
{
    render: function Render(args) {
        const [isReportOpen, setReportOpen] = useState(false);
        return (<>
        <Sonner {...args}/>
        <Button onClick={() => toast.custom((id) => (<Item size="xs">
                  <ItemContent>
                    <ItemTitle>Export ready</ItemTitle>
                    <ItemDescription>report.csv</ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <Button variant="outline" size="sm" onClick={() => {
                    setReportOpen(true);
                    toast.dismiss(id);
                }}>
                      <ExternalLinkIcon data-icon="inline-start"/>
                      Open report
                    </Button>
                  </ItemActions>
                </Item>), { toasterId: args.id })}>
          <DownloadIcon data-icon="inline-start"/>
          Export report
        </Button>
        <output aria-label="Report result">{isReportOpen ? "Report opened" : "Report closed"}</output>
      </>);
    }
}
```

### PauseOnHover

```tsx
{
    render: function Render(args) {
        const [isUploadClosed, setUploadClosed] = useState(false);
        const [isBackgroundClosed, setBackgroundClosed] = useState(false);
        const uploadHost = `${args.id}-uploads`;
        const backgroundHost = `${args.id}-background`;
        return (<>
        <Sonner {...args} id={uploadHost} position="bottom-right" containerAriaLabel="Upload notifications"/>
        <Sonner {...args} id={backgroundHost} position="top-left" containerAriaLabel="Background notifications"/>
        <Button onClick={() => {
                toast("Upload saved", { toasterId: uploadHost, duration: 500, onAutoClose: () => setUploadClosed(true) });
                toast("Background job complete", {
                    toasterId: backgroundHost,
                    duration: 1000,
                    onAutoClose: () => setBackgroundClosed(true),
                });
            }}>
          <PlusIcon data-icon="inline-start"/>
          Create notifications
        </Button>
        <output aria-label="Upload close result">{isUploadClosed ? "Upload closed" : "Upload open"}</output>
        <output aria-label="Background close result">
          {isBackgroundClosed ? "Background closed" : "Background open"}
        </output>
      </>);
    }
}
```

### AnnouncedByApplication

```tsx
{
    args: { live: false },
    render: function Render(args) {
        const [announcement, setAnnouncement] = useState("");
        return (<>
        <Sonner {...args}/>
        <div aria-live="polite" data-testid="application-announcer">
          {announcement}
        </div>
        <Button onClick={() => {
                toast("Archived Pricing", { toasterId: args.id, action: { label: "Undo", onClick() { } } });
                setAnnouncement("Archived Pricing. Undo is in Notifications.");
            }}>
          <ArchiveIcon data-icon="inline-start"/>
          Archive page
        </Button>
      </>);
    }
}
```
