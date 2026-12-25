# ModelSelectorEffort

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/models/ModelSelectorEffort
Source: src/components/stories/assistant-ui/elements/models/ModelSelectorEffort.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/models/ModelSelectorEffort.stories.tsx)

## Public imports

```tsx
import { ModelSelectorEffort } from "@alexgorbatchev/shadcn/assistant-ui/model-selector-effort";
import { ModelSelectorList } from "@alexgorbatchev/shadcn/assistant-ui/model-selector-list";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  label?: ReactNode;
}
```

## Default component

```tsx
ModelSelectorEffort
```

## Default render

```tsx
(args) => (<ModelSelectorFixture defaultValue="reasoning">
      <ModelSelectorList />
      <ModelSelectorEffort {...args}/>
    </ModelSelectorFixture>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### ModelSelectorEffort

```tsx
{}
```
