# ReasoningContent

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/reasoning/ReasoningContent
Source: src/components/stories/assistant-ui/elements/reasoning/ReasoningContent.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/reasoning/ReasoningContent.stories.tsx)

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

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // `section` starts the content at the label of a `section` trigger. `plain` (the default) adds no space.
  variant?: CollapsibleLook;
}
```

## Default component

```tsx
ReasoningContent
```

## Default render

```tsx
(args) => (<ReasoningRoot defaultOpen>
      <ReasoningTrigger />
      <ReasoningContent {...args}>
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
