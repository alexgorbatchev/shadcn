# FeedbackDialog

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/states-settings/FeedbackDialog
Source: src/components/stories/assistant-ui/elements/states-settings/FeedbackDialog.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/states-settings/FeedbackDialog.stories.tsx)

## Public imports

```tsx
import { FeedbackDialog } from "@alexgorbatchev/shadcn/assistant-ui/feedback-dialog";
```

## Supporting imports

```tsx
import { useState } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  note: string;
  reasons: readonly string[];
  selected: readonly string[];
  sent: boolean;
  onNoteChange?: ((note: string) => void);
  onSubmit?: (() => void);
  onToggleReason?: ((reason: string) => void);
}
```

## Default component

```tsx
FeedbackDialog
```

## Default args

```tsx
{
    reasons: ["Incorrect", "Incomplete", "Unclear"],
    selected: [],
    note: "",
    sent: false,
    onToggleReason: fn(),
    onNoteChange: fn(),
    onSubmit: fn(),
}
```

## Default render

```tsx
function Interactive(args) {
    const [selected, setSelected] = useState([...args.selected]);
    const [note, setNote] = useState(args.note);
    const [sent, setSent] = useState(args.sent);
    return (<FeedbackDialog {...args} selected={selected} note={note} sent={sent} onToggleReason={(reason) => {
            args.onToggleReason?.(reason);
            setSelected((current) => current.includes(reason) ? current.filter((value) => value !== reason) : [...current, reason]);
        }} onNoteChange={(value) => {
            args.onNoteChange?.(value);
            setNote(value);
        }} onSubmit={() => {
            args.onSubmit?.();
            setSent(true);
        }}/>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### SelectAndSend

```tsx
{}
```

### ReadOnly

```tsx
{
    args: { selected: ["Incorrect"], onToggleReason: undefined, onNoteChange: undefined, onSubmit: undefined },
    render: (args) => <FeedbackDialog {...args}/>
}
```

### Sent

```tsx
{
    args: { sent: true }
}
```
