# ComposerAttachmentChip

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/composer/ComposerAttachmentChip
Source: src/components/stories/assistant-ui/elements/composer/ComposerAttachmentChip.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/composer/ComposerAttachmentChip.stories.tsx)

## Public imports

```tsx
import { ComposerAttachmentChip } from "@alexgorbatchev/shadcn/assistant-ui/composer-attachment-chip";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  attachment: IComposerAttachment;
  onRemove?: ((name: string) => void);
}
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
