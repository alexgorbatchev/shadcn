# ConversationMap

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/ConversationMap
Source: src/components/stories/assistant-ui/elements/conversations/ConversationMap.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/conversations/ConversationMap.stories.tsx)

## Public imports

```tsx
import { ConversationMap } from "@alexgorbatchev/shadcn/assistant-ui/conversation-map";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  entries: readonly IConversationMapEntry[];
  activeId?: string;
  onSelect?: ((id: string) => void);
  side?: "left" | "right";
  visibleIds?: readonly string[];
}
```

## Default component

```tsx
ConversationMap
```

## Default args

```tsx
{
    entries: [
        { id: "start", title: "Planning", preview: "Gather the requirements." },
        { id: "middle", title: "Implementation", preview: "Build the requested feature." },
        { id: "end", title: "Verification", preview: "Check the result." },
    ],
    activeId: "middle",
    visibleIds: ["start", "middle"],
    onSelect: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Navigate

```tsx
{}
```

### PreviewOnly

```tsx
{
    args: { onSelect: undefined, side: "left" }
}
```

### Empty

```tsx
{
    args: { entries: [], activeId: undefined }
}
```
