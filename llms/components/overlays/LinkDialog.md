# LinkDialog

Story: @alexgorbatchev/shadcn/components/overlays/LinkDialog
Source: src/components/stories/overlays/LinkDialog.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/overlays/LinkDialog.stories.tsx)

## Public imports

```tsx
import { Button, LinkDialog } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { UserPlusIcon } from "lucide-react";
import { useState, type ReactElement } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  onOpenChange: (open: boolean) => void;
  open: boolean;
  // Names the dialog and what is shared, such as "Invitation link".
  title: string;
  url: string;
  density?: Density;
  description?: ReactNode;
  // What the reader must know before closing, such as when the link expires or that it is shown only once.
  note?: ReactNode;
}
```

## Default component

```tsx
LinkDialog
```

## Default args

```tsx
{
    open: false,
    onOpenChange: fn(),
    title: "Invitation link",
    description: "Send this link to the person you are inviting.",
    url,
    note: "Works once and expires on 30 December. Copy it now: it cannot be shown again.",
}
```

## Default render

```tsx
function Example(args): ReactElement {
    const [open, setOpen] = useState(false);
    return (<>
        <Button onClick={() => setOpen(true)}>
          <UserPlusIcon data-icon="inline-start"/>
          Invite
        </Button>
        <LinkDialog {...args} open={open} onOpenChange={(next) => {
            args.onOpenChange(next);
            setOpen(next);
        }}/>
      </>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### CopyRefused

```tsx
{
    beforeEach: () => {
        const write = spyOn(navigator.clipboard, "writeText").mockRejectedValue(new DOMException("Write permission denied.", "NotAllowedError"));
        return () => write.mockRestore();
    }
}
```

### Shareable

```tsx
{
    globals: { viewport: { value: "mobile1", isRotated: false } },
    beforeEach: () => withShareSheet(() => Promise.resolve())
}
```

### ShareCancelled

```tsx
{
    beforeEach: () => withShareSheet(() => Promise.reject(new DOMException("Share canceled", "AbortError")))
}
```

### ShareFailed

```tsx
{
    beforeEach: () => withShareSheet(() => Promise.reject(new DOMException("Denied", "NotAllowedError")))
}
```
