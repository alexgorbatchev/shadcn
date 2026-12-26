# ModelSelector

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/models/ModelSelector
Source: src/components/stories/assistant-ui/native/models/ModelSelector.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/native/models/ModelSelector.stories.tsx)

## Public imports

```tsx
import { ModelSelector } from "@alexgorbatchev/shadcn/assistant-ui/native/model-selector";
import { Thread } from "@alexgorbatchev/shadcn/assistant-ui/native/thread";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  models: readonly ModelOption[];
  defaultEffort?: string;
  defaultOpen?: boolean;
  defaultValue?: string;
  effort?: string;
  onEffortChange?: ((effort: string) => void);
  onOpenChange?: ((open: boolean) => void);
  onValueChange?: ((value: string) => void);
  open?: boolean;
  // Match the field, or open an 18rem panel for a compact trigger. Both fit the available width.
  popupWidth?: "compact" | "trigger";
  searchable?: boolean;
  size?: "default" | "sm" | "lg";
  value?: string;
  variant?: "outline" | "ghost" | "muted";
}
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
      <Thread autoFocus={false}/>
    </NativeRuntimeFixture>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### ModelContext

```tsx
{}
```
