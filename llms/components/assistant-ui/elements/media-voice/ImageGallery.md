# ImageGallery

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/media-voice/ImageGallery
Source: src/components/stories/assistant-ui/elements/media-voice/ImageGallery.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/media-voice/ImageGallery.stories.tsx)

## Public imports

```tsx
import { ImageGallery } from "@alexgorbatchev/shadcn/assistant-ui/image-gallery";
```

## React example

```tsx
import { ImageGallery } from "@alexgorbatchev/shadcn/assistant-ui/image-gallery";

export function Example() {
  return (
    <ImageGallery
      images={[
        { id: "bad", src: "data:image/png;base64,broken", alt: "Unavailable preview" },
      ]}
      maxVisible={2}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  images: readonly IGalleryImage[];
  maxVisible?: number;
  onOpen?: ((id: string) => void);
}
```

## Default component

```tsx
ImageGallery
```

## Default args

```tsx
{
    images: [
        {
            id: "first",
            src: image,
            alt: "First preview",
            caption: "First caption",
            source: { label: "Source", url: "https://example.com/image" },
        },
        { id: "second", src: image, alt: "Second preview", source: { label: "Untrusted", url: "javascript:alert(1)" } },
        { id: "third", src: image, alt: "Third preview" },
    ],
    maxVisible: 2,
    onOpen: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Navigation

```tsx
{}
```

### Broken

```tsx
{
    args: { images: [{ id: "bad", src: "data:image/png;base64,broken", alt: "Unavailable preview" }] }
}
```

### Empty

```tsx
{
    args: { images: [] }
}
```
