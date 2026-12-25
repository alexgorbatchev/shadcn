# ConversationMapAui

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/conversations/ConversationMapAui
Source: src/components/stories/assistant-ui/native/conversations/ConversationMapAui.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/native/conversations/ConversationMapAui.stories.tsx)

## Public imports

```tsx
import { ConversationMapAui } from "@alexgorbatchev/shadcn/assistant-ui/native/conversation-map-aui";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  className?: string;
  side?: "left" | "right";
}
```

## Default component

```tsx
ConversationMapAui
```

## Default render

```tsx
(args) => <ConversationMapFixture {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### ScrollConversation

```tsx
{}
```

### RightSide

```tsx
{
    args: { side: "right" }
}
```

### Empty

```tsx
{
    render: () => <ConversationMapFixture isEmpty/>
}
```
