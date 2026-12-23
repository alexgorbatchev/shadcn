# ModelSelector

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/models/ModelSelector
Source: src/components/stories/assistant-ui/native/models/ModelSelector.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/native/models/ModelSelector.stories.tsx)

## Public imports

```tsx
import { ModelSelector, Thread } from "@alexgorbatchev/shadcn/assistant-ui/native";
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
        { id: "reasoning", name: "Reasoning", efforts: true },
    ],
    defaultValue: "fast",
    defaultEffort: "medium",
}
```

## Default render

```tsx
(args) => (<NativeRuntimeFixture adapter={fixture_modelContextAdapter}>
      <ModelSelector {...args}/>
      <Thread />
    </NativeRuntimeFixture>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### ModelContext

```tsx
{}
```
