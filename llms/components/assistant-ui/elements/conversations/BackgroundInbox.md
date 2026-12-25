# BackgroundInbox

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/BackgroundInbox
Source: src/components/stories/assistant-ui/elements/conversations/BackgroundInbox.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/conversations/BackgroundInbox.stories.tsx)

## Public imports

```tsx
import { BackgroundInbox } from "@alexgorbatchev/shadcn/assistant-ui/background-inbox";
```

## React example

```tsx
import { BackgroundInbox } from "@alexgorbatchev/shadcn/assistant-ui/background-inbox";

export function Example() {
  return (
    <BackgroundInbox
      runs={[
        {
          id: "ready",
          title: "Review",
          state: "ready",
          elapsed: "12s",
          summary: "Three findings",
        },
        { id: "running", title: "Build", state: "running", elapsed: "5s" },
        {
          id: "failed",
          title: "Deploy",
          state: "failed",
          elapsed: "2s",
          summary: "Connection refused",
        },
      ]}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  runs: readonly IBackgroundRun[];
  onCollect?: ((id: string) => void);
}
```

## Default component

```tsx
BackgroundInbox
```

## Default args

```tsx
{
    runs: [
        { id: "ready", title: "Review", state: "ready", elapsed: "12s", summary: "Three findings" },
        { id: "running", title: "Build", state: "running", elapsed: "5s" },
        { id: "failed", title: "Deploy", state: "failed", elapsed: "2s", summary: "Connection refused" },
    ],
    onCollect: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Collect

```tsx
{}
```

### ReadOnly

```tsx
{
    args: { onCollect: undefined }
}
```

### Empty

```tsx
{
    args: { runs: [] }
}
```
