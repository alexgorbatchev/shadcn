# ApprovalCard

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/tools-approvals/ApprovalCard
Source: src/components/stories/assistant-ui/elements/tools-approvals/ApprovalCard.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/tools-approvals/ApprovalCard.stories.tsx)

## Public imports

```tsx
import { ApprovalCard } from "@alexgorbatchev/shadcn/assistant-ui/approval-card";
```

## React example

```tsx
import { ApprovalCard } from "@alexgorbatchev/shadcn/assistant-ui/approval-card";

export function Example() {
  return (
    <ApprovalCard
      state="request"
      title="Update the selected component"
      subtitle="Codex requests permission"
      command="Apply the layout change"
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  state: ApprovalState;
  // Context for an active permission request. After a decision, the receipt describes the outcome.
  subtitle: string;
  title: string;
  allowForSessionLabel?: string;
  allowOnceLabel?: string;
  alwaysAllowLabel?: string;
  command?: string;
  denyLabel?: string;
  description?: string;
  details?: readonly ILabelValue[];
  icon?: ReactNode;
  onAllowForSession?: (() => void);
  onAllowOnce?: (() => void);
  onAlwaysAllow?: (() => void);
  onDeny?: (() => void);
  statusLabel?: string;
  variant?: "default" | "destructive";
}
```

## Default component

```tsx
ApprovalCard
```

## Default args

```tsx
{
    state: "request",
    title: "Update the selected component",
    subtitle: "Codex requests permission",
    command: "Apply the layout change",
    onAllowOnce: fn(),
    onAlwaysAllow: fn(),
    onDeny: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Request

```tsx
{}
```

### Destructive

```tsx
{
    args: {
        variant: "destructive",
        title: "Remove the selected element",
        description: "Remove the selected element from the page layout.",
        command: undefined,
        allowOnceLabel: "Remove element",
        alwaysAllowLabel: "Always allow removal",
    }
}
```

### AllowForSession

```tsx
{
    args: { onAllowForSession: fn(), onAlwaysAllow: undefined }
}
```

### Running

```tsx
{
    args: { state: "running" }
}
```

### Done

```tsx
{
    args: {
        state: "done",
        title: "Updated the selected component",
        command: undefined,
        details: [{ label: "File", value: "src/Layout.tsx" }],
    }
}
```

### Denied

```tsx
{
    args: { state: "denied", statusLabel: "Change declined" }
}
```

### LightTheme

```tsx
{
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    globals: { theme: "dark" }
}
```
