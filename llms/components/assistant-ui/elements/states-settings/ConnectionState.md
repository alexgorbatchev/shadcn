# ConnectionState

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/states-settings/ConnectionState
Source: src/components/stories/assistant-ui/elements/states-settings/ConnectionState.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/states-settings/ConnectionState.stories.tsx)

## Public imports

```tsx
import { ConnectionState } from "@alexgorbatchev/shadcn/assistant-ui";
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
