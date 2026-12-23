# ModelSelectorTrigger

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/models/ModelSelectorTrigger
Source: src/components/stories/assistant-ui/elements/models/ModelSelectorTrigger.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/models/ModelSelectorTrigger.stories.tsx)

## Public imports

```tsx
import { ModelSelectorTrigger } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
ModelSelectorTrigger
```

## Default args

```tsx
{ "aria-label": "Choose model" }
```

## Default render

```tsx
(args) => (<ModelSelectorFixture placement="trigger">
      <ModelSelectorTrigger {...args}/>
    </ModelSelectorFixture>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Outline

```tsx
{}
```

### GhostSmall

```tsx
{
    args: { variant: "ghost", size: "sm" }
}
```

### MutedLarge

```tsx
{
    args: { variant: "muted", size: "lg" }
}
```

### Disabled

```tsx
{
    args: { disabled: true }
}
```
