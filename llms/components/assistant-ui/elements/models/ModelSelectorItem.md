# ModelSelectorItem

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/models/ModelSelectorItem
Source: src/components/stories/assistant-ui/elements/models/ModelSelectorItem.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/models/ModelSelectorItem.stories.tsx)

## Public imports

```tsx
import { ModelSelectorItem, ModelSelectorList } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
ModelSelectorItem
```

## Default args

```tsx
{ model: { id: "reasoning", name: "Reasoning", description: "Detailed work" }, onSelect: fn() }
```

## Default render

```tsx
(args) => (<ModelSelectorFixture>
      <ModelSelectorList>
        <ModelSelectorItem {...args}/>
      </ModelSelectorList>
    </ModelSelectorFixture>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.
