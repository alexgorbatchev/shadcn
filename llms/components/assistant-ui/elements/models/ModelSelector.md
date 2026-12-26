# ModelSelector

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/models/ModelSelector
Source: src/components/stories/assistant-ui/elements/models/ModelSelector.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/models/ModelSelector.stories.tsx)

## Public imports

```tsx
import { ModelSelector } from "@alexgorbatchev/shadcn/assistant-ui/model-selector";
```

## React example

```tsx
import { ModelSelector } from "@alexgorbatchev/shadcn/assistant-ui/model-selector";

export function Example() {
  return (
    <ModelSelector
      models={[
        { id: "fast", name: "Fast" },
        { id: "reasoning", name: "Reasoning" },
      ]}
    />
  );
}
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
    args: { searchable: true, popupWidth: "compact" }
}
```
