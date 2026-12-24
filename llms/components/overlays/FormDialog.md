# FormDialog

Story: @alexgorbatchev/shadcn/components/overlays/FormDialog
Source: src/components/stories/overlays/FormDialog.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/overlays/FormDialog.stories.tsx)

## Public imports

```tsx
import { Alert, AlertDescription, FormDialog, Input, Button } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useState, type ComponentProps, type ReactElement } from "react";
import { ArrowRightIcon, CheckIcon, CircleAlertIcon, EyeIcon, PencilIcon, PlusIcon, RefreshCwIcon } from "lucide-react";
```

## Default component

```tsx
FormDialog
```

## Default args

```tsx
{
    open: false,
    onOpenChange: fn(),
    title: "Edit project",
    description: "Change the project name.",
    submitLabel: "Save project",
    onSubmit: fn((event) => event.preventDefault()),
    children: <Input aria-label="Project name" defaultValue="Example"/>,
}
```

## Default render

```tsx
function Example(args): ReactElement {
    const [open, setOpen] = useState(false);
    return (<>
        <Button onClick={() => setOpen(true)}>
          <PencilIcon data-icon="inline-start"/>
          Edit project
        </Button>
        <FormDialog {...args} open={open} onOpenChange={(next) => {
            args.onOpenChange(next);
            setOpen(next);
        }}/>
      </>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Submit

```tsx
{}
```

### Busy

```tsx
{
    args: { isBusy: true }
}
```

### ConsentOnly

```tsx
{
    args: {
        onSubmit: undefined,
        submitLabel: undefined,
        primaryAction: (<Button onClick={fixture_formDialogAction}>
        <EyeIcon data-icon="inline-start"/>
        Review changes
      </Button>),
    }
}
```

### DoneOnly

```tsx
{
    args: {
        onSubmit: undefined,
        submitLabel: undefined,
        cancelLabel: "Done",
        cancelIcon: <CheckIcon aria-hidden="true" data-icon="inline-start"/>,
    }
}
```

### SubmitIcon

```tsx
{
    args: {
        title: "Add project",
        submitLabel: "Add project",
        submitIcon: <PlusIcon aria-hidden="true" data-icon="inline-start"/>,
    }
}
```

### LongContent

```tsx
{
    args: {
        children: (<>
        {Array.from({ length: 60 }, (_, index) => (<p key={index}>Project detail {index + 1}</p>))}
        <Input aria-label="Project reference" defaultValue="Example"/>
      </>),
        error: "Save failed. Retry after checking the project.",
    }
}
```

### Fullscreen

```tsx
{
    args: { size: "fullscreen" }
}
```

### ErrorActionLight

```tsx
{
    globals: { theme: "light" },
    render: ErrorDialog
}
```

### ErrorActionDark

```tsx
{
    globals: { theme: "dark" },
    render: ErrorDialog
}
```

### ErrorActionKeyboard

```tsx
{
    args: {
        error: renderErrorLines(1),
        errorAction: (<>
        <Button onClick={onReload}>
          <RefreshCwIcon data-icon="inline-start"/>
          Reload project
        </Button>
        <button type="button" onClick={onReload}>
          Reload settings
        </button>
      </>),
    }
}
```

### ErrorActionNumber

```tsx
{
    args: { error: renderErrorLines(1), errorAction: 0 }
}
```

### ErrorActionWithoutError

```tsx
{
    args: {
        errorAction: (<Button>
        <RefreshCwIcon data-icon="inline-start"/>
        Reload project
      </Button>),
    }
}
```

### ErrorActionInScrollingBody

```tsx
{
    args: {
        children: Array.from({ length: 60 }, (_, index) => <p key={index}>Project detail {index + 1}</p>),
        error: renderErrorLines(2),
        errorAction: (<Button>
        <RefreshCwIcon data-icon="inline-start"/>
        Reload project
      </Button>),
    }
}
```

### ErrorActionRenderingNothing

```tsx
{
    render: (args) => (<FormDialog {...args} open error="The change was not saved." errorAction={<NoAction />}>
      <Alert variant="destructive">
        <CircleAlertIcon aria-hidden="true"/>
        <AlertDescription>The change was not saved.</AlertDescription>
      </Alert>
    </FormDialog>)
}
```
