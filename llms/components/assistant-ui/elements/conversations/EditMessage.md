# EditMessage

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/EditMessage
Source: src/components/stories/assistant-ui/elements/conversations/EditMessage.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/conversations/EditMessage.stories.tsx)

## Public imports

```tsx
import { EditMessage } from "@alexgorbatchev/shadcn/assistant-ui/edit-message";
```

## Supporting imports

```tsx
import { useState } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  discardedReplies: number;
  editing: boolean;
  value: string;
  onCancel?: (() => void);
  onSave?: (() => void);
  onStartEdit?: (() => void);
  onValueChange?: ((value: string) => void);
}
```

## Default component

```tsx
EditMessage
```

## Default args

```tsx
{
    value: "Inspect the service",
    editing: false,
    discardedReplies: 2,
    onValueChange: fn(),
    onSave: fn(),
    onCancel: fn(),
    onStartEdit: fn(),
}
```

## Default render

```tsx
function Interactive(args) {
    const [editing, setEditing] = useState(args.editing);
    const [value, setValue] = useState(args.value);
    return (<EditMessage {...args} value={value} editing={editing} onValueChange={(next) => {
            args.onValueChange?.(next);
            setValue(next);
        }} onStartEdit={() => {
            args.onStartEdit?.();
            setEditing(true);
        }} onSave={() => {
            args.onSave?.();
            setEditing(false);
        }} onCancel={() => {
            args.onCancel?.();
            setValue(args.value);
            setEditing(false);
        }}/>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### EditAndSave

```tsx
{}
```

### Cancel

```tsx
{
    args: { editing: true }
}
```

### ReadOnly

```tsx
{
    args: { editing: true, onValueChange: undefined, onSave: undefined, onCancel: undefined },
    render: (args) => <EditMessage {...args}/>
}
```

### Unavailable

```tsx
{
    args: { onStartEdit: undefined },
    render: (args) => <EditMessage {...args}/>
}
```
