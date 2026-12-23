# OptionList

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/states-settings/OptionList
Source: src/components/stories/assistant-ui/elements/states-settings/OptionList.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/states-settings/OptionList.stories.tsx)

## Public imports

```tsx
import { OptionList } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Supporting imports

```tsx
import { ArrowRightIcon } from "lucide-react";
```

## Default component

```tsx
OptionList
```

## Default args

```tsx
{
    "aria-label": "Layout choice",
    options: [
        { id: "compact", label: "Compact", description: "Keep the page visible" },
        { id: "wide", label: "Wide" },
        { id: "disabled", label: "Unavailable", disabled: true },
    ],
    onConfirm: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Single

```tsx
{}
```

### Multiple

```tsx
{
    args: { selectionMode: "multiple", minSelections: 1, maxSelections: 1 }
}
```

### CustomConfirmIcon

```tsx
{
    args: {
        selectionMode: "multiple",
        confirmLabel: "Next",
        confirmIcon: <ArrowRightIcon aria-hidden="true" data-icon="inline-start" className="rtl:rotate-180"/>,
    }
}
```

### FailedSubmission

```tsx
{
    args: { onConfirm: fn(() => Promise.reject(new Error("Harness disconnected"))) }
}
```

### ReadOnly

```tsx
{
    args: { onConfirm: undefined }
}
```

### EmptyReceipt

```tsx
{
    args: { choice: [] }
}
```
