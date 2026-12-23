# ContextDisplayRoot

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/context/ContextDisplayRoot
Source: src/components/stories/assistant-ui/elements/context/ContextDisplayRoot.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/context/ContextDisplayRoot.stories.tsx)

## Public imports

```tsx
import { ContextDisplayRoot, ContextDisplayTrigger, ContextDisplayContent } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
ContextDisplayRoot
```

## Default args

```tsx
{
    modelContextWindow: 10000,
    usage: { totalTokens: 7500, inputTokens: 6000, cachedInputTokens: 4000, outputTokens: 1500 },
}
```

## Default render

```tsx
(args) => (<ContextDisplayRoot {...args}>
      <ContextDisplayTrigger aria-label="Context usage">Usage</ContextDisplayTrigger>
      <ContextDisplayContent />
    </ContextDisplayRoot>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Usage

```tsx
{}
```

### NoUsage

```tsx
{
    args: { usage: undefined }
}
```
