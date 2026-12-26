# Attachment

Story: @alexgorbatchev/shadcn/components/messaging/Attachment
Source: src/components/stories/messaging/Attachment.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/messaging/Attachment.stories.tsx)

## Public imports

```tsx
import { Attachment, AttachmentAction, AttachmentActions, AttachmentContent, AttachmentDescription, AttachmentGroup, AttachmentMedia, AttachmentTitle, AttachmentTrigger, Button, Spinner, Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import type { ComponentProps, FormEvent, MouseEvent, ReactElement } from "react";
import type { Button as ButtonPrimitive } from "@base-ui/react/button";
import { useState } from "react";
import { CheckIcon, FileIcon, PlayIcon, RotateCcwIcon, XIcon } from "lucide-react";
```

## React example

```tsx
import {
  Attachment,
  AttachmentMedia,
  Spinner,
  AttachmentContent,
  AttachmentTitle,
  AttachmentDescription,
} from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <Attachment role="group" aria-label="Review attachment" state="processing">
      <AttachmentMedia>
        <Spinner aria-label="Processing attachment" />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>review.pdf</AttachmentTitle>
        <AttachmentDescription>Extracting text…</AttachmentDescription>
      </AttachmentContent>
    </Attachment>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
  orientation?: "horizontal" | "vertical" | null;
  size?: "default" | "xs" | "sm" | null;
  state?: "done" | "error" | "idle" | "uploading" | "processing";
}
```

## Default component

```tsx
Attachment
```

## Story controls

```tsx
{
    state: { control: "select", options: ["idle", "uploading", "processing", "error", "done"] },
    size: { control: "select", options: ["default", "sm", "xs"] },
    orientation: { control: "select", options: ["horizontal", "vertical"] },
}
```

## Default args

```tsx
{ role: "group", "aria-label": "Review attachment" }
```

## Default render

```tsx
(args) => <FileAttachment {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Done

```tsx
{}
```

### Idle

```tsx
{
    args: { state: "idle" }
}
```

### Uploading

```tsx
{
    args: { state: "uploading" }
}
```

### Processing

```tsx
{
    args: { state: "processing" },
    render: (args) => (<Attachment {...args}>
      <AttachmentMedia>
        <Spinner aria-label="Processing attachment"/>
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>review.pdf</AttachmentTitle>
        <AttachmentDescription>Extracting text…</AttachmentDescription>
      </AttachmentContent>
    </Attachment>)
}
```

### Error

```tsx
{
    args: { state: "error" },
    render: (args) => (<Attachment {...args}>
      <AttachmentMedia>
        <FileIcon aria-hidden="true"/>
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>review.pdf</AttachmentTitle>
        <AttachmentDescription role="alert">Upload failed. Try again.</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction size="sm" onClick={retryClick}>
          <RotateCcwIcon data-icon="inline-start"/>
          Retry
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>)
}
```

### Small

```tsx
{
    args: { size: "sm" }
}
```

### ExtraSmall

```tsx
{
    args: { size: "xs" }
}
```

### Vertical

```tsx
{
    args: { orientation: "vertical", size: "xs" },
    render: (args) => (<Attachment {...args}>
      <AttachmentMedia role="img" aria-label="PDF preview">
        <FileIcon aria-hidden="true"/>
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>review.pdf</AttachmentTitle>
        <AttachmentDescription>PDF · 2.4 MB</AttachmentDescription>
      </AttachmentContent>
    </Attachment>)
}
```

### Preview

```tsx
{
    render: () => <PreviewAttachment />
}
```

### NativeButton

```tsx
{
    render: () => (<form onSubmit={formSubmit}>
      <Attachment>
        <AttachmentTrigger aria-label="Open attachment" onClick={triggerClick} ref={triggerRef}/>
        <AttachmentMedia>
          <FileIcon aria-hidden="true"/>
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>review.pdf</AttachmentTitle>
        </AttachmentContent>
      </Attachment>
    </form>)
}
```

### NativeLink

```tsx
{
    render: () => (<Attachment>
      <AttachmentTrigger render={<a href="#review" onClick={nativeLinkClick}/>} aria-label="Download review.pdf"/>
      <AttachmentContent>
        <AttachmentTitle>review.pdf</AttachmentTitle>
      </AttachmentContent>
    </Attachment>)
}
```

### NativeActionCallback

```tsx
{
    render: () => (<Attachment>
      <AttachmentContent>
        <AttachmentTitle>review.pdf</AttachmentTitle>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction aria-label="Remove attachment" className={actionClassName}>
          <XIcon />
        </AttachmentAction>
        <AttachmentAction disabled aria-label="Retry attachment" className={actionClassName}>
          <FileIcon />
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>)
}
```

### ScrollableGroup

```tsx
{
    render: () => (<AttachmentGroup role="group" aria-label="Files" tabIndex={0} className="w-80">
      {["Review", "Notes", "Design", "Summary"].map((name) => (<Attachment key={name}>
          <AttachmentTrigger aria-label={`Open ${name}`}/>
          <AttachmentContent>
            <AttachmentTitle>{name}.pdf</AttachmentTitle>
          </AttachmentContent>
        </Attachment>))}
    </AttachmentGroup>)
}
```

### Image

```tsx
{
    globals: { theme: "dark" },
    args: { orientation: "vertical" },
    render: (args) => (<Attachment {...args}>
      <AttachmentMedia variant="image" aria-label="Image preview">
        <img src={fixture_attachmentImage} alt="Review image"/>
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>review.svg</AttachmentTitle>
        <AttachmentDescription>SVG · Preview</AttachmentDescription>
      </AttachmentContent>
    </Attachment>)
}
```

### ImageLight

```tsx
{
    globals: { theme: "light" },
    args: { orientation: "vertical" },
    render: (args) => (<Attachment {...args}>
      <AttachmentMedia variant="image" aria-label="Image preview">
        <img src={fixture_attachmentImage} alt="Review image"/>
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>review.svg</AttachmentTitle>
        <AttachmentDescription>SVG · Preview</AttachmentDescription>
      </AttachmentContent>
    </Attachment>)
}
```

### ImageCompact

```tsx
{
    globals: { theme: "dark", density: "compact" },
    args: { orientation: "vertical" },
    render: (args) => (<Attachment {...args}>
      <AttachmentMedia variant="image" aria-label="Image preview">
        <img src={fixture_attachmentImage} alt="Review image"/>
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>review.svg</AttachmentTitle>
        <AttachmentDescription>SVG · Preview</AttachmentDescription>
      </AttachmentContent>
    </Attachment>)
}
```

### UploadingImage

```tsx
{
    args: { ...Image.args, state: "uploading" },
    render: Image.render
}
```

### DisabledTrigger

```tsx
{
    render: () => (<Attachment>
      <AttachmentTrigger disabled aria-label="Open pending file" onClick={disabledClick}/>
      <AttachmentContent>
        <AttachmentTitle>pending.pdf</AttachmentTitle>
      </AttachmentContent>
    </Attachment>)
}
```

### RTL

```tsx
{
    render: () => (<div dir="rtl" lang="ar">
      <Attachment orientation="vertical" role="group" aria-label="Review image attachment">
        <AttachmentMedia role="img" aria-label="PDF preview">
          <FileIcon aria-hidden="true"/>
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>review.pdf</AttachmentTitle>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction aria-label="Remove review.pdf">
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
    </div>)
}
```

### Lifecycle

```tsx
{
    render: () => <UploadLifecycle />
}
```
