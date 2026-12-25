# ModelSelectorRoot

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/models/ModelSelectorRoot
Source: src/components/stories/assistant-ui/elements/models/ModelSelectorRoot.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/models/ModelSelectorRoot.stories.tsx)

## Public imports

```tsx
import { ModelSelectorRoot } from "@alexgorbatchev/shadcn/assistant-ui/model-selector-root";
import { ModelSelectorTrigger } from "@alexgorbatchev/shadcn/assistant-ui/model-selector-trigger";
import { ModelSelectorContent } from "@alexgorbatchev/shadcn/assistant-ui/model-selector-content";
```

## React example

```tsx
import { ModelSelectorRoot } from "@alexgorbatchev/shadcn/assistant-ui/model-selector-root";
import { ModelSelectorTrigger } from "@alexgorbatchev/shadcn/assistant-ui/model-selector-trigger";
import { ModelSelectorContent } from "@alexgorbatchev/shadcn/assistant-ui/model-selector-content";

export function Example() {
  return (
    <ModelSelectorRoot
      models={[
        { id: "fast", name: "Fast", description: "Quick responses" },
        {
          id: "reasoning",
          name: "Reasoning",
          description: "Detailed work",
          efforts: true,
        },
        { id: "unavailable", name: "Unavailable", disabled: true },
      ]}
      defaultValue="fast"
    >
      <ModelSelectorTrigger aria-label="Choose model" />
      <ModelSelectorContent searchable />
    </ModelSelectorRoot>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  children: ReactNode;
  models: readonly ModelOption[];
  defaultEffort?: string;
  defaultOpen?: boolean;
  defaultValue?: string;
  effort?: string;
  onEffortChange?: ((effort: string) => void);
  onOpenChange?: ((open: boolean) => void);
  onValueChange?: ((value: string) => void);
  open?: boolean;
  value?: string;
}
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
