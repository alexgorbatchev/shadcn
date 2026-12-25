# LinkPreview

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/sources-research/LinkPreview
Source: src/components/stories/assistant-ui/elements/sources-research/LinkPreview.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/sources-research/LinkPreview.stories.tsx)

## Public imports

```tsx
import { LinkPreview } from "@alexgorbatchev/shadcn/assistant-ui/link-preview";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  href: string;
  description?: string;
  favicon?: string;
  image?: string;
  imageAlt?: string;
  layout?: "compact" | "card";
  siteName?: string;
  title?: string;
}
```

## Default component

```tsx
LinkPreview
```

## Default args

```tsx
{
    href: "https://example.com/guide",
    title: "Read the guide",
    description: "A guide to service operations",
    image,
    imageAlt: "Guide illustration",
    favicon: image,
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Card

```tsx
{}
```

### Compact

```tsx
{
    args: { layout: "compact", title: undefined }
}
```

### UnsafeSource

```tsx
{
    args: { href: "javascript:alert(1)", image: undefined, favicon: undefined }
}
```

### BrokenImages

```tsx
{
    args: { image: "data:image/png;base64,broken", favicon: "data:image/png;base64,broken" }
}
```
