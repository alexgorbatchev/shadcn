# DraftRestore

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/DraftRestore
Source: src/components/stories/assistant-ui/elements/conversations/DraftRestore.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/conversations/DraftRestore.stories.tsx)

## Public imports

```tsx
import { DraftRestore } from "@alexgorbatchev/shadcn/assistant-ui/draft-restore";
```

## React example

```tsx
import { DraftRestore } from "@alexgorbatchev/shadcn/assistant-ui/draft-restore";

export function Example() {
  return <DraftRestore draft="Review the keyboard interaction" savedAt="09:30" />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  draft: string;
  savedAt: string;
  onDiscard?: (() => void);
  onRestore?: (() => void);
}
```

## Default component

```tsx
DraftRestore
```

## Default args

```tsx
{ draft: "Review the keyboard interaction", savedAt: "09:30", onRestore: fn(), onDiscard: fn() }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Restore

```tsx
{}
```

### Discard

```tsx
{}
```

### ReadOnly

```tsx
{
    args: { onRestore: undefined, onDiscard: undefined }
}
```
