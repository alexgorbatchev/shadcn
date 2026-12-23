# ComposerAttachmentChip

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/composer/ComposerAttachmentChip
Source: src/components/stories/assistant-ui/elements/composer/ComposerAttachmentChip.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/composer/ComposerAttachmentChip.stories.tsx)

## Public imports

```tsx
import { ComposerAttachmentChip } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
ComposerAttachmentChip
```

## Default args

```tsx
{ attachment: fixture_composerAttachment, onRemove: fn() }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Ready

```tsx
{}
```

### Uploading

```tsx
{
    args: { attachment: { ...fixture_composerAttachment, state: "uploading", progress: 45 } }
}
```

### Failed

```tsx
{
    args: { attachment: { ...fixture_composerAttachment, state: "error", meta: "Upload failed" } }
}
```

### ReadOnly

```tsx
{
    args: { onRemove: undefined }
}
```
