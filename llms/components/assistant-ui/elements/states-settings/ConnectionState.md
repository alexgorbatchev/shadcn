# ConnectionState

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/states-settings/ConnectionState
Source: src/components/stories/assistant-ui/elements/states-settings/ConnectionState.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/states-settings/ConnectionState.stories.tsx)

## Public imports

```tsx
import { ConnectionState } from "@alexgorbatchev/shadcn/assistant-ui/connection-state";
```

## React example

```tsx
import { ConnectionState } from "@alexgorbatchev/shadcn/assistant-ui/connection-state";

export function Example() {
  return <ConnectionState phase="dropped" />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  phase: ConnectionPhase;
  attempt?: number;
  onRetry?: (() => void);
  resumedTokens?: number;
}
```

## Default component

```tsx
ConnectionState
```

## Default args

```tsx
{ phase: "dropped", onRetry: fn() }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Dropped

```tsx
{}
```

### Reconnecting

```tsx
{
    args: { phase: "reconnecting", attempt: 3 }
}
```

### Resumed

```tsx
{
    args: { phase: "resumed", resumedTokens: 128 }
}
```

### Online

```tsx
{
    args: { phase: "online" }
}
```
