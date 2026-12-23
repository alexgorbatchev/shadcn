# ModelSelectorRoot

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/models/ModelSelectorRoot
Source: src/components/stories/assistant-ui/elements/models/ModelSelectorRoot.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/models/ModelSelectorRoot.stories.tsx)

## Public imports

```tsx
import { ModelSelectorRoot, ModelSelectorTrigger, ModelSelectorContent } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
ModelSelectorRoot
```

## Default args

```tsx
{
    models: [
        { id: "fast", name: "Fast", description: "Quick responses" },
        { id: "reasoning", name: "Reasoning", description: "Detailed work", efforts: true },
        { id: "unavailable", name: "Unavailable", disabled: true },
    ],
    defaultValue: "fast",
    onValueChange: fn(),
    onEffortChange: fn(),
}
```

## Default render

```tsx
(args) => (<ModelSelectorRoot {...args}>
      <ModelSelectorTrigger aria-label="Choose model"/>
      <ModelSelectorContent searchable/>
    </ModelSelectorRoot>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Select

```tsx
{}
```

### DisabledModel

```tsx
{}
```

### Compact

```tsx
{}
```

### Effort

```tsx
{
    args: { defaultValue: "reasoning", defaultEffort: "low" }
}
```
