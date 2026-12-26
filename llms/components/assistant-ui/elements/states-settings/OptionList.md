# OptionList

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/states-settings/OptionList
Source: src/components/stories/assistant-ui/elements/states-settings/OptionList.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/states-settings/OptionList.stories.tsx)

## Public imports

```tsx
import { OptionList } from "@alexgorbatchev/shadcn/assistant-ui/option-list";
```

## Supporting imports

```tsx
import { ArrowRightIcon } from "lucide-react";
```

## React example

```tsx
import { OptionList } from "@alexgorbatchev/shadcn/assistant-ui/option-list";

export function Example() {
  return (
    <OptionList
      aria-label="Layout choice"
      options={[
        { id: "compact", label: "Compact", description: "Keep the page visible" },
        { id: "wide", label: "Wide" },
        { id: "disabled", label: "Unavailable", disabled: true },
      ]}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  options: readonly IOptionListOption[];
  choice?: readonly string[];
  // Leading icon of the confirm button; defaults to a check. Pass one that fits `confirmLabel`, such as an arrow for "Next".
  confirmIcon?: ReactNode;
  confirmLabel?: string;
  defaultValue?: readonly string[];
  maxSelections?: number;
  minSelections?: number;
  onConfirm?: ((ids: string[]) => void | Promise<void>);
  // Label for the multiple-choice confirm action after submission fails.
  retryLabel?: string;
  selectionMode?: "multiple" | "single";
  variant?: "embedded" | "surface";
}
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
