# ReasoningEffort

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/models/ReasoningEffort
Source: src/components/stories/assistant-ui/elements/models/ReasoningEffort.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/models/ReasoningEffort.stories.tsx)

## Public imports

```tsx
import { ReasoningEffort } from "@alexgorbatchev/shadcn/assistant-ui/reasoning-effort";
```

## React example

```tsx
import { ReasoningEffort } from "@alexgorbatchev/shadcn/assistant-ui/reasoning-effort";

export function Example() {
  return (
    <ReasoningEffort
      levels={[
        { key: "low", label: "Low", budget: 100 },
        { key: "high", label: "High", budget: 1000 },
      ]}
      selectedKey="low"
      spent={25}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  levels: readonly IEffortLevel[];
  selectedKey: string;
  spent: number;
  onSelect?: ((key: string) => void);
}
```

## Default component

```tsx
ReasoningEffort
```

## Default render

```tsx
(args) => <ReasoningEffort {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        levels: [
            { key: "low", label: "Low", budget: 100 },
            { key: "high", label: "High", budget: 1000 },
        ],
        selectedKey: "low",
        spent: 25,
        onSelect: fn(),
    }
}
```

### ReadOnly

```tsx
{
    args: { ...Default.args, onSelect: undefined }
}
```

### LightTheme

```tsx
{
    args: {
        levels: [
            { key: "low", label: "Low", budget: 100 },
            { key: "high", label: "High", budget: 1000 },
        ],
        selectedKey: "low",
        spent: 25,
        onSelect: fn(),
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        levels: [
            { key: "low", label: "Low", budget: 100 },
            { key: "high", label: "High", budget: 1000 },
        ],
        selectedKey: "low",
        spent: 25,
        onSelect: fn(),
    },
    globals: { theme: "dark" }
}
```
