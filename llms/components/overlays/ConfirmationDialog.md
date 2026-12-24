# ConfirmationDialog

Story: @alexgorbatchev/shadcn/components/overlays/ConfirmationDialog
Source: src/components/stories/overlays/ConfirmationDialog.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/overlays/ConfirmationDialog.stories.tsx)

## Public imports

```tsx
import { ConfirmationDialog, Button } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useState, type ReactElement } from "react";
import { Trash2Icon } from "lucide-react";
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
