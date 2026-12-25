# ErrorState

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/states-settings/ErrorState
Source: src/components/stories/assistant-ui/elements/states-settings/ErrorState.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/states-settings/ErrorState.stories.tsx)

## Public imports

```tsx
import { ErrorState } from "@alexgorbatchev/shadcn/assistant-ui/error-state";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  detail: string;
  onRetry: () => void;
  retrying: boolean;
  title: string;
}
```

## Default component

```tsx
ErrorState
```

## Default args

```tsx
{
    title: "Request failed",
    detail: "The connection closed before the response arrived.",
    retrying: false,
    onRetry: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Failed

```tsx
{}
```

### Retrying

```tsx
{
    args: { retrying: true }
}
```
