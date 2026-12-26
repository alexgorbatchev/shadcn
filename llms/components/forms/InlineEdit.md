# InlineEdit

Story: @alexgorbatchev/shadcn/components/forms/InlineEdit
Source: src/components/stories/forms/InlineEdit.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/forms/InlineEdit.stories.tsx)

## Public imports

```tsx
import { InlineEdit, Button } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useState, type ComponentProps, type ReactElement } from "react";
import { PencilIcon } from "lucide-react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  label: string;
  onCancel: () => void;
  onCommit: (value: string) => void | Promise<void>;
  onValueChange: (value: string) => void;
  value: string;
  analytics?: false | IAnalyticsOptions;
  density?: Density;
  hasChanges?: boolean;
  isDisabled?: boolean;
  renderError?: ((error: unknown) => ReactNode);
  shouldSelectOnMount?: boolean;
}
```

## Default component

```tsx
InlineEdit
```

## Default args

```tsx
{ label: "Playlist title", value: "New playlist", onValueChange: fn(), onCommit: fn(), onCancel: fn() }
```

## Default render

```tsx
function Example(args, { id, viewMode }): ReactElement {
    const [value, setValue] = useState(args.value);
    if (viewMode === "docs")
        return <PlaylistTitle key={args.value} {...args}/>;
    return <InlineEdit key={id} {...args} value={value} onValueChange={setValue}/>;
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Cancel

```tsx
{}
```

### FailedSave

```tsx
{
    args: {
        onCommit: async () => {
            throw new Error("Private storage diagnostic");
        },
    }
}
```

### DismissedValidation

```tsx
{
    args: {
        onCommit: async () => {
            throw new Error("Private storage diagnostic");
        },
    }
}
```

### UnchangedEnter

```tsx
{
    args: { hasChanges: false }
}
```

### UnchangedBlur

```tsx
{
    args: { hasChanges: false }
}
```

### UnchangedCreate

```tsx
{}
```

### AuthoredValidationAndRetry

```tsx
{
    args: {
        onCommit: fn(),
        renderError: () => "A title is required.",
    }
}
```

### StableRowLayout

```tsx
{
    render: function Example(args): ReactElement {
        const [isEditing, setEditing] = useState(false);
        const [title, setTitle] = useState("Playlist title");
        return (<div className="w-64 text-sm leading-5">
        <div data-testid="editable-row" className="grid">
          {isEditing ? (<InlineEdit {...args} value={title} onValueChange={setTitle} onCancel={() => setEditing(false)} onCommit={async (value) => {
                    await args.onCommit(value);
                    setEditing(false);
                }}/>) : (<Button size="inline" variant="link" align="start" onClick={() => setEditing(true)}>
              <span className="leading-5">{title}</span>
            </Button>)}
        </div>
        <p>Next row</p>
      </div>);
    }
}
```
