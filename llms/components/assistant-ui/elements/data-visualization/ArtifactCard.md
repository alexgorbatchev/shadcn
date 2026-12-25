# ArtifactCard

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/ArtifactCard
Source: src/components/stories/assistant-ui/elements/data-visualization/ArtifactCard.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/data-visualization/ArtifactCard.stories.tsx)

## Public imports

```tsx
import { ArtifactCard } from "@alexgorbatchev/shadcn/assistant-ui/artifact-card";
```

## React example

```tsx
import { ArtifactCard } from "@alexgorbatchev/shadcn/assistant-ui/artifact-card";

export function Example() {
  return <ArtifactCard title="Review report" meta="Markdown · 4 KB" />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  meta: string;
  title: string;
  generating?: boolean;
  words?: number;
}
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
