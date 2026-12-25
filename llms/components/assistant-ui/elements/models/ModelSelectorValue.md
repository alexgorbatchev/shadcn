# ModelSelectorValue

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/models/ModelSelectorValue
Source: src/components/stories/assistant-ui/elements/models/ModelSelectorValue.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/models/ModelSelectorValue.stories.tsx)

## Public imports

```tsx
import { ModelSelectorValue } from "@alexgorbatchev/shadcn/assistant-ui/model-selector-value";
import { ModelSelectorTrigger } from "@alexgorbatchev/shadcn/assistant-ui/model-selector-trigger";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  placeholder?: ReactNode;
  showEffort?: boolean;
}
```

## Default component

```tsx
ModelSelectorValue
```

## Default render

```tsx
(args) => (<ModelSelectorFixture placement="trigger" defaultValue="reasoning">
      <ModelSelectorTrigger aria-label="Choose model">
        <ModelSelectorValue {...args}/>
      </ModelSelectorTrigger>
    </ModelSelectorFixture>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### ModelSelectorValue

```tsx
{}
```
