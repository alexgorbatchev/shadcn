# ReasoningFade

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/reasoning/ReasoningFade
Source: src/components/stories/assistant-ui/elements/reasoning/ReasoningFade.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/reasoning/ReasoningFade.stories.tsx)

## Public imports

```tsx
import { ReasoningRoot, ReasoningTrigger, ReasoningContent, ReasoningText, ReasoningFade } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
ReasoningFade
```

## Default render

```tsx
(args) => (<ReasoningRoot defaultOpen>
      <ReasoningTrigger />
      <ReasoningContent>
        <ReasoningText>
          Inspect the package manifest
          <ReasoningFade {...args}/>
        </ReasoningText>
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
