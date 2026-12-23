# ModelSelector

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/models/ModelSelector
Source: src/components/stories/assistant-ui/elements/models/ModelSelector.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/models/ModelSelector.stories.tsx)

## Public imports

```tsx
import { ModelSelector } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
ModelSelector
```

## Default args

```tsx
{
    models: [
        { id: "fast", name: "Fast" },
        { id: "reasoning", name: "Reasoning" },
    ],
    onValueChange: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Keyboard

```tsx
{}
```

### Searchable

```tsx
{
    args: { searchable: true }
}
```
