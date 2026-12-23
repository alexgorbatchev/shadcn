# ContextDisplayContent

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/context/ContextDisplayContent
Source: src/components/stories/assistant-ui/elements/context/ContextDisplayContent.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/context/ContextDisplayContent.stories.tsx)

## Public imports

```tsx
import { ContextDisplayContent, ContextDisplayRoot, ContextDisplayTrigger } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
ContextDisplayContent
```

## Default render

```tsx
(args) => (<ContextDisplayRoot modelContextWindow={10000} usage={{ totalTokens: 0 }}>
      <ContextDisplayTrigger aria-label="Context usage">Usage</ContextDisplayTrigger>
      <ContextDisplayContent {...args}/>
    </ContextDisplayRoot>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.
