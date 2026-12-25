# ImageGeneration

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/media-voice/ImageGeneration
Source: src/components/stories/assistant-ui/elements/media-voice/ImageGeneration.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/media-voice/ImageGeneration.stories.tsx)

## Public imports

```tsx
import { ImageGeneration } from "@alexgorbatchev/shadcn/assistant-ui/image-generation";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  generating: boolean;
  prompt: string;
  image?: string;
  imageAlt?: string;
  onRegenerate?: (() => void);
}
```

## Default component

```tsx
ImageGeneration
```

## Default args

```tsx
{ prompt: "A preview illustration", generating: false, image, onRegenerate: fn() }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Generated

```tsx
{}
```

### Generating

```tsx
{
    args: { generating: true }
}
```

### Empty

```tsx
{
    args: { image: undefined, onRegenerate: undefined }
}
```
