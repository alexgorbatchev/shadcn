# LinkPreview

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/sources-research/LinkPreview
Source: src/components/stories/assistant-ui/elements/sources-research/LinkPreview.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/sources-research/LinkPreview.stories.tsx)

## Public imports

```tsx
import { LinkPreview } from "@alexgorbatchev/shadcn/assistant-ui";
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
