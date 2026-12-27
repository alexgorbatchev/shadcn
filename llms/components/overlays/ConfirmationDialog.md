# ConfirmationDialog

Story: @alexgorbatchev/shadcn/components/overlays/ConfirmationDialog
Source: src/components/stories/overlays/ConfirmationDialog.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/overlays/ConfirmationDialog.stories.tsx)

## Public imports

```tsx
import { ConfirmationDialog, Button, Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useState, type ReactElement } from "react";
import { ImageIcon, Trash2Icon } from "lucide-react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  confirmLabel: string;
  description: string;
  onConfirm: () => void | Promise<void>;
  onOpenChange: (open: boolean) => void;
  open: boolean;
  title: string;
  // The icon before `confirmLabel`, such as a trash can for a deletion; a check mark by default.
  confirmIcon?: ReactElement<unknown, string | JSXElementConstructor<any>>;
  renderError?: ((error: unknown) => ReactNode);
}
```

## Default component

```tsx
ConfirmationDialog
```

## Default args

```tsx
{
    title: "Remove image?",
    description: "The current image will be removed.",
    confirmLabel: "Remove image",
    confirmIcon: <Trash2Icon aria-hidden="true" data-icon="inline-start"/>,
    onConfirm: fn(),
    open: false,
    onOpenChange: fn(),
}
```

## Default render

```tsx
function Example(args): ReactElement {
    const [open, setOpen] = useState(false);
    return (<>
        <Button onClick={() => setOpen(true)}>
          <Trash2Icon data-icon="inline-start"/>
          Remove
        </Button>
        <ConfirmationDialog {...args} open={open} onOpenChange={setOpen}/>
      </>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Confirm

```tsx
{}
```

### OverFullscreenDialog

```tsx
{
    render: function Example(args): ReactElement {
        const [open, setOpen] = useState(false);
        return (<Dialog>
        <DialogTrigger render={<Button />}>
          <ImageIcon aria-hidden="true" data-icon="inline-start"/>
          Edit image
        </DialogTrigger>
        <DialogContent size="fullscreen">
          <DialogTitle>Edit image</DialogTitle>
          <DialogDescription>Replace or remove the image of this project.</DialogDescription>
          <Button className="self-start" onClick={() => setOpen(true)}>
            <Trash2Icon aria-hidden="true" data-icon="inline-start"/>
            Remove
          </Button>
          <ConfirmationDialog {...args} open={open} onOpenChange={setOpen}/>
        </DialogContent>
      </Dialog>);
    }
}
```

### Cancel

```tsx
{}
```

### Failed

```tsx
{
    args: {
        onConfirm: async () => {
            throw new Error("Private removal diagnostic");
        },
    }
}
```

### AuthoredFailureAndRetry

```tsx
{
    args: {
        onConfirm: fn(),
        renderError: () => "The image is in use. Close the editor and retry.",
    }
}
```

### LongDescription

```tsx
{
    args: { description: "Review this irreversible image removal carefully. ".repeat(300) }
}
```

### Pending

```tsx
{
    beforeEach: () => {
        fixture_confirmation.pending = Promise.withResolvers<void>();
    },
    args: { onConfirm: fn(() => fixture_confirmation.pending.promise) }
}
```
