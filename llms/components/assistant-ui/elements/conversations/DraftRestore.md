# DraftRestore

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/DraftRestore
Source: src/components/stories/assistant-ui/elements/conversations/DraftRestore.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/conversations/DraftRestore.stories.tsx)

## Public imports

```tsx
import { DraftRestore } from "@alexgorbatchev/shadcn/assistant-ui";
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
