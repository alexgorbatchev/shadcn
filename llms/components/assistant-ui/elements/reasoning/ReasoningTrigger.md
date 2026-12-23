# ReasoningTrigger

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/reasoning/ReasoningTrigger
Source: src/components/stories/assistant-ui/elements/reasoning/ReasoningTrigger.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/reasoning/ReasoningTrigger.stories.tsx)

## Public imports

```tsx
import { ReasoningRoot, ReasoningTrigger, ReasoningContent, ReasoningText } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
ReasoningTrigger
```

## Default render

```tsx
(args) => (<ReasoningRoot defaultOpen>
      <ReasoningTrigger {...args}/>
      <ReasoningContent>
        <ReasoningText>Inspect the package manifest</ReasoningText>
      </ReasoningContent>
    </ReasoningRoot>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {}
}
```

### LightTheme

```tsx
{
    args: {},
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {},
    globals: { theme: "dark" }
}
```
