# ModelSelectorTrigger

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/models/ModelSelectorTrigger
Source: src/components/stories/assistant-ui/elements/models/ModelSelectorTrigger.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/models/ModelSelectorTrigger.stories.tsx)

## Public imports

```tsx
import { ModelSelectorTrigger } from "@alexgorbatchev/shadcn/assistant-ui/model-selector-trigger";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  size?: "default" | "sm" | "lg";
  variant?: "outline" | "ghost" | "muted";
}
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
