# DocumentReference

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/sources-research/DocumentReference
Source: src/components/stories/assistant-ui/elements/sources-research/DocumentReference.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/sources-research/DocumentReference.stories.tsx)

## Public imports

```tsx
import { DocumentReference } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
DocumentReference
```

## Default args

```tsx
{
    title: "Architecture",
    pages: 12,
    anchors: [
        { page: 3, quote: "Service boundary" },
        { page: 7, quote: "Deployment procedure" },
        { page: 7, quote: "Rollback procedure" },
    ],
    activePage: 7,
    onJump: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Jump

```tsx
{}
```

### ReadOnly

```tsx
{
    args: { onJump: undefined }
}
```

### Empty

```tsx
{
    args: { anchors: [] }
}
```
