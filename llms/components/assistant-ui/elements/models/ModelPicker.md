# ModelPicker

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/models/ModelPicker
Source: src/components/stories/assistant-ui/elements/models/ModelPicker.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/models/ModelPicker.stories.tsx)

## Public imports

```tsx
import { ModelPicker } from "@alexgorbatchev/shadcn/assistant-ui/model-picker";
```

## Supporting imports

```tsx
import { useState } from "react";
```

## React example

```tsx
import { ModelPicker } from "@alexgorbatchev/shadcn/assistant-ui/model-picker";

export function Example() {
  return <ModelPicker models={[]} selectedId="fast" />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  models: readonly IPickableModel[];
  selectedId: string;
  onSelect?: ((id: string) => void);
}
```

## Default component

```tsx
ModelPicker
```

## Default args

```tsx
{
    models: [
        { id: "fast", name: "Fast model", family: "General", context: "32K", price: "$0.10", capabilities: ["Text"] },
        {
            id: "reason",
            name: "Reasoning model",
            family: "General",
            context: "128K",
            price: "$1.00",
            capabilities: ["Text", "Vision"],
        },
        { id: "code", name: "Code model", family: "Specialized", context: "64K", price: "$0.50", capabilities: ["Code"] },
    ],
    selectedId: "fast",
    onSelect: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Select

```tsx
{
    render: function Render(args) {
        const [selectedId, setSelectedId] = useState(args.selectedId);
        return (<ModelPicker {...args} selectedId={selectedId} onSelect={(id) => {
                setSelectedId(id);
                args.onSelect?.(id);
            }}/>);
    }
}
```

### ReadOnly

```tsx
{
    args: { onSelect: undefined }
}
```

### Empty

```tsx
{
    args: { models: [] }
}
```
