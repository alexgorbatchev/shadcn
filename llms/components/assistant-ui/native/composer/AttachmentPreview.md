# AttachmentPreview

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/composer/AttachmentPreview
Source: src/components/stories/assistant-ui/native/composer/AttachmentPreview.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/native/composer/AttachmentPreview.stories.tsx)

## Public imports

```tsx
import { UserMessageAttachments } from "@alexgorbatchev/shadcn/assistant-ui/native/attachment-preview";
```

## Default component

```tsx
UserMessageAttachments
```

## Default render

```tsx
() => <MessageAttachmentFixture />
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### ImagePreview

```tsx
{}
```

### Document

```tsx
{
    render: () => <MessageAttachmentFixture isImage={false}/>
}
```

### ComposerRemove

```tsx
{
    render: () => <ComposerAttachmentFixture />
}
```

### UploadError

```tsx
{
    render: () => <ComposerAttachmentFixture hasError/>
}
```
