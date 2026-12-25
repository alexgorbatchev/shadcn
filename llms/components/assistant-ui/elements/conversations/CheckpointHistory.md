# CheckpointHistory

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/CheckpointHistory
Source: src/components/stories/assistant-ui/elements/conversations/CheckpointHistory.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/conversations/CheckpointHistory.stories.tsx)

## Public imports

```tsx
import { CheckpointHistory } from "@alexgorbatchev/shadcn/assistant-ui/checkpoint-history";
```

## React example

```tsx
import { CheckpointHistory } from "@alexgorbatchev/shadcn/assistant-ui/checkpoint-history";

export function Example() {
  return (
    <CheckpointHistory
      checkpoints={[
        { id: "initial", label: "Before edit", at: "10:00", files: 2 },
        { id: "edited", label: "After edit", at: "10:05", files: 3 },
      ]}
      currentId="edited"
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  checkpoints: readonly ICheckpoint[];
  currentId: string;
  onRestore?: ((id: string) => void);
}
```

## Default component

```tsx
CheckpointHistory
```

## Default args

```tsx
{
    checkpoints: [
        { id: "initial", label: "Before edit", at: "10:00", files: 2 },
        { id: "edited", label: "After edit", at: "10:05", files: 3 },
    ],
    currentId: "edited",
    onRestore: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Restore

```tsx
{}
```

### ReadOnly

```tsx
{
    args: { onRestore: undefined }
}
```

### Empty

```tsx
{
    args: { checkpoints: [] }
}
```
