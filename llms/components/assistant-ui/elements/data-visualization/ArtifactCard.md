# ArtifactCard

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/ArtifactCard
Source: src/components/stories/assistant-ui/elements/data-visualization/ArtifactCard.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/data-visualization/ArtifactCard.stories.tsx)

## Public imports

```tsx
import { ArtifactCard } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
ArtifactCard
```

## Default args

```tsx
{ title: "Review report", meta: "Markdown · 4 KB", onClick: fn() }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Open

```tsx
{}
```

### Generating

```tsx
{
    args: { generating: true, words: 58 }
}
```

### ReadOnly

```tsx
{
    args: { onClick: undefined }
}
```
