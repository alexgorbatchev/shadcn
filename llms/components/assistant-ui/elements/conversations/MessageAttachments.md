# MessageAttachments

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/MessageAttachments
Source: src/components/stories/assistant-ui/elements/conversations/MessageAttachments.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/conversations/MessageAttachments.stories.tsx)

## Public imports

```tsx
import { MessageAttachments } from "@alexgorbatchev/shadcn/assistant-ui/message-attachments";
```

## React example

```tsx
import { MessageAttachments } from "@alexgorbatchev/shadcn/assistant-ui/message-attachments";

export function Example() {
  return <MessageAttachments attachments={[]} />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  attachments: readonly IMessageAttachmentItem[];
  onOpen?: ((id: string) => void);
}
```

## Default component

```tsx
MessageAttachments
```

## Default args

```tsx
{
    attachments: [
        { id: "image", name: "Preview", size: "1 KB", kind: "image", image },
        { id: "document", name: "Report.pdf", size: "12 KB", kind: "document", pages: 3 },
        { id: "file", name: "Archive.zip", size: "4 KB", kind: "file" },
    ],
    onOpen: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Open

```tsx
{}
```

### ReadOnly

```tsx
{
    args: { onOpen: undefined }
}
```

### Empty

```tsx
{
    args: { attachments: [] }
}
```
