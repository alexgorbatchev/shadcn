# ReasoningText

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/reasoning/ReasoningText
Source: src/components/stories/assistant-ui/elements/reasoning/ReasoningText.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/reasoning/ReasoningText.stories.tsx)

## Public imports

```tsx
import { ReasoningRoot } from "@alexgorbatchev/shadcn/assistant-ui/reasoning-root";
import { ReasoningTrigger } from "@alexgorbatchev/shadcn/assistant-ui/reasoning-trigger";
import { ReasoningContent } from "@alexgorbatchev/shadcn/assistant-ui/reasoning-content";
import { ReasoningText } from "@alexgorbatchev/shadcn/assistant-ui/reasoning-text";
```

## React example

```tsx
import { ReasoningRoot } from "@alexgorbatchev/shadcn/assistant-ui/reasoning-root";
import { ReasoningTrigger } from "@alexgorbatchev/shadcn/assistant-ui/reasoning-trigger";
import { ReasoningContent } from "@alexgorbatchev/shadcn/assistant-ui/reasoning-content";
import { ReasoningText } from "@alexgorbatchev/shadcn/assistant-ui/reasoning-text";

export function Example() {
  return (
    <ReasoningRoot defaultOpen>
      <ReasoningTrigger />
      <ReasoningContent>
        <ReasoningText>Inspect the package manifest</ReasoningText>
      </ReasoningContent>
    </ReasoningRoot>
  );
}
```

## Default component

```tsx
ReasoningText
```

## Default render

```tsx
(args) => (<ReasoningRoot defaultOpen>
      <ReasoningTrigger />
      <ReasoningContent>
        <ReasoningText {...args}>Inspect the package manifest</ReasoningText>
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
