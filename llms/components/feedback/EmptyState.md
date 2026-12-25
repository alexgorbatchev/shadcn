# EmptyState

Story: @alexgorbatchev/shadcn/components/feedback/EmptyState
Source: src/components/stories/feedback/EmptyState.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/feedback/EmptyState.stories.tsx)

## Public imports

```tsx
import { EmptyState, Button } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { PlusIcon } from "lucide-react";
```

## React example

```tsx
import { EmptyState } from "@alexgorbatchev/shadcn";

export function Example() {
  return <EmptyState title="No tracks" description="Add music to begin." />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  description: ReactNode;
  title: ReactNode;
  children?: ReactNode;
}
```

## Default component

```tsx
EmptyState
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: { title: "No tracks", description: "Add music to begin." }
}
```

### WithAction

```tsx
{
    args: {
        ...Default.args,
        children: (<Button>
        <PlusIcon data-icon="inline-start"/>
        Add music
      </Button>),
    }
}
```
