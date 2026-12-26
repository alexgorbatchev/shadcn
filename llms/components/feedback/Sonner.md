# Sonner

Story: @alexgorbatchev/shadcn/components/feedback/Sonner
Source: src/components/stories/feedback/Sonner.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/feedback/Sonner.stories.tsx)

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
  ShieldCheckIcon,
  Trash2Icon,
  Undo2Icon,
  UploadIcon,
  XIcon,
} from "lucide-react";
import { useRef, useState } from "react";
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
    const [result, setResult] = useState<string>();
    return (<div className="flex flex-col items-start gap-control-gap">
        <Sonner {...args}/>
        <Button onClick={() => {
            setResult("Saved");
            toast.success("Saved", {
                toasterId: args.id,
                description: "Your changes are saved.",
                action: { label: undoLabel, onClick: () => setResult("Undone") },
            });
        }}>
          <CheckIcon data-icon="inline-start"/>
          Save changes
        </Button>
        <output aria-label="Result" className="text-sm text-muted-foreground empty:hidden">
          {result}
        </output>
      </div>);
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
      <div className="flex flex-wrap gap-control-gap">
        <Button onClick={() => {
            toast.info("Information", { toasterId: args.id });
            toast.warning("Warning", { toasterId: args.id });
            toast.error("Error", { toasterId: args.id });
        }}>
          <PlusIcon data-icon="inline-start"/>
          Create notifications
        </Button>
        <Button variant="outline" onClick={() => toast.dismiss()}>
          <XIcon data-icon="inline-start"/>
          Dismiss notifications
        </Button>
      </div>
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
        <div className="flex flex-wrap gap-control-gap">
          <Button onClick={() => toast.promise(upload.promise, {
                toasterId: args.id,
                loading: "Uploading",
                success: (name) => `Uploaded ${name}`,
                error: "Upload failed",
            })}>
            <UploadIcon data-icon="inline-start"/>
            Start upload
          </Button>
          <Button variant="outline" onClick={() => upload.resolve("report.csv")}>
            <CheckIcon data-icon="inline-start"/>
            Complete upload
          </Button>
          <Button variant="outline" onClick={() => upload.reject(new Error("Upload failed"))}>
            <XIcon data-icon="inline-start"/>
            Fail upload
          </Button>
        </div>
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
        <div className="flex flex-wrap gap-control-gap">
          <Button onClick={() => toast.promise(upload.promise, {
                toasterId: args.id,
                loading: "Uploading",
                success: (name) => `Uploaded ${name}`,
                error: "Upload failed",
            })}>
            <UploadIcon data-icon="inline-start"/>
            Start upload
          </Button>
          <Button variant="outline" onClick={() => upload.resolve("report.csv")}>
            <CheckIcon data-icon="inline-start"/>
            Complete upload
          </Button>
          <Button variant="outline" onClick={() => upload.reject(new Error("Upload failed"))}>
            <XIcon data-icon="inline-start"/>
            Fail upload
          </Button>
        </div>
      </>);
    }
}
```

### Cancel

```tsx
{
    render: function Render(args) {
        const [result, setResult] = useState<string>();
        const dismissRequest = () => setResult("Request dismissed. Report kept.");
        return (<div className="flex flex-col items-start gap-control-gap">
        <Sonner {...args}/>
        <Button onClick={() => {
                setResult(undefined);
                toast("Report deletion requested", {
                    toasterId: args.id,
                    description: "Closing this notice keeps the report.",
                    cancel: {
                        label: (<>
                    <ShieldCheckIcon aria-hidden="true" data-icon="inline-start"/>
                    <span>Keep report</span>
                  </>),
                        onClick: () => setResult("Report kept"),
                    },
                    onDismiss: dismissRequest,
                    onAutoClose: dismissRequest,
                });
            }}>
          <Trash2Icon data-icon="inline-start"/>
          Request deletion
        </Button>
        <output aria-label="Deletion result" className="text-sm text-muted-foreground empty:hidden">
          {result}
        </output>
      </div>);
    }
}
```

### UpdateInPlace

```tsx
{
    render: function Render(args) {
        const [uploadId, setUploadId] = useState<string | number>();
        return (<div className="flex flex-wrap gap-control-gap">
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
      </div>);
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
    render: (args) => (<div className="flex flex-wrap gap-control-gap">
      <Sonner {...args}/>
      <Button onClick={() => {
            toast("First notification", { toasterId: args.id });
            toast("Second notification", { toasterId: args.id });
            toast("Latest notification", { toasterId: args.id });
        }}>
        <PlusIcon data-icon="inline-start"/>
        Create stack
      </Button>
      <Button variant="outline" onClick={() => toast.dismiss()}>
        <XIcon data-icon="inline-start"/>
        Dismiss stack
      </Button>
    </div>)
}
```

### AutoDismiss

```tsx
{
    args: { duration: 1000 },
    render: function Render(args) {
        const [autoClosedId, setAutoClosedId] = useState<string | number>();
        const [dismissedId, setDismissedId] = useState<string | number>();
        return (<div className="flex flex-col items-start gap-control-gap">
        <Sonner {...args}/>
        <Button onClick={() => {
                setAutoClosedId(undefined);
                setDismissedId(undefined);
                toast("Callback notification", {
                    id: "callback-notification",
                    toasterId: args.id,
                    onAutoClose: (notification) => setAutoClosedId(notification.id),
                    onDismiss: (notification) => setDismissedId(notification.id),
                });
            }}>
          <PlusIcon data-icon="inline-start"/>
          Create notification
        </Button>
        <div className="flex flex-col gap-1 text-sm wrap-anywhere text-muted-foreground">
          <p>
            Automatic close: <output aria-label="Automatic close result">{autoClosedId ?? "None"}</output>
          </p>
          <p>
            Manual dismissal: <output aria-label="Dismiss result">{dismissedId ?? "None"}</output>
          </p>
        </div>
      </div>);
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
        return (<div className="flex flex-col items-start gap-control-gap">
        <Sonner {...args}/>
        <Button onClick={() => {
                setAutoClosedId(undefined);
                setDismissedId(undefined);
                toast("Callback notification", {
                    id: "callback-notification",
                    toasterId: args.id,
                    onAutoClose: (notification) => setAutoClosedId(notification.id),
                    onDismiss: (notification) => setDismissedId(notification.id),
                });
            }}>
          <PlusIcon data-icon="inline-start"/>
          Create notification
        </Button>
        <div className="flex flex-col gap-1 text-sm wrap-anywhere text-muted-foreground">
          <p>
            Automatic close: <output aria-label="Automatic close result">{autoClosedId ?? "None"}</output>
          </p>
          <p>
            Manual dismissal: <output aria-label="Dismiss result">{dismissedId ?? "None"}</output>
          </p>
        </div>
      </div>);
    }
}
```

### CustomContent

```tsx
{
    render: function Render(args) {
        const [isReportOpen, setReportOpen] = useState(false);
        return (<div className="flex flex-col items-start gap-control-gap">
        <Sonner {...args}/>
        <Button onClick={() => {
                setReportOpen(false);
                toast.custom((id) => (<Item size="xs">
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
                </Item>), { toasterId: args.id });
            }}>
          <DownloadIcon data-icon="inline-start"/>
          Export report
        </Button>
        <output aria-label="Report result" className="text-sm text-muted-foreground">
          {isReportOpen ? "Report opened" : "Report closed"}
        </output>
      </div>);
    }
}
```

### PauseOnHover

```tsx
{
    render: function Render(args) {
        const [isUploadClosed, setUploadClosed] = useState<boolean>();
        const [isBackgroundClosed, setBackgroundClosed] = useState<boolean>();
        const attempt = useRef(0);
        const uploadHost = `${args.id}-uploads`;
        const backgroundHost = `${args.id}-background`;
        return (<div className="flex flex-col items-start gap-control-gap">
        <Sonner {...args} id={uploadHost} position="bottom-right" containerAriaLabel="Upload notifications"/>
        <Sonner {...args} id={backgroundHost} position="top-left" containerAriaLabel="Background notifications"/>
        <Button onClick={() => {
                const currentAttempt = ++attempt.current;
                const closeUpload = () => {
                    if (attempt.current === currentAttempt)
                        setUploadClosed(true);
                };
                const closeBackground = () => {
                    if (attempt.current === currentAttempt)
                        setBackgroundClosed(true);
                };
                setUploadClosed(false);
                setBackgroundClosed(false);
                toast("Upload saved", {
                    toasterId: uploadHost,
                    duration: 500,
                    onAutoClose: closeUpload,
                    onDismiss: closeUpload,
                });
                toast("Background job complete", {
                    toasterId: backgroundHost,
                    duration: 1000,
                    onAutoClose: closeBackground,
                    onDismiss: closeBackground,
                });
            }}>
          <PlusIcon data-icon="inline-start"/>
          Create notifications
        </Button>
        {isUploadClosed !== undefined && (<div className="flex flex-col gap-1 text-sm text-muted-foreground">
            <output aria-label="Upload close result">{isUploadClosed ? "Upload closed" : "Upload open"}</output>
            <output aria-label="Background close result">
              {isBackgroundClosed ? "Background closed" : "Background open"}
            </output>
          </div>)}
      </div>);
    }
}
```

### AnnouncedByApplication

```tsx
{
    args: { live: false },
    render: function Render(args) {
        const [announcement, setAnnouncement] = useState("");
        return (<div className="flex flex-col items-start gap-control-gap">
        <Sonner {...args}/>
        <Button onClick={() => {
                toast("Archived Pricing", {
                    toasterId: args.id,
                    action: { label: undoLabel, onClick: () => setAnnouncement("Restored Pricing.") },
                });
                setAnnouncement("Archived Pricing. Undo is in Notifications.");
            }}>
          <ArchiveIcon data-icon="inline-start"/>
          Archive page
        </Button>
        <div aria-live="polite" data-testid="application-announcer" className="text-sm text-muted-foreground empty:-mt-control-gap">
          {announcement}
        </div>
      </div>);
    }
}
```
