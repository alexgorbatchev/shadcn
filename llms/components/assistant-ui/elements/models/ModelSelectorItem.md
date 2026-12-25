# ModelSelectorItem

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/models/ModelSelectorItem
Source: src/components/stories/assistant-ui/elements/models/ModelSelectorItem.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/models/ModelSelectorItem.stories.tsx)

## Public imports

```tsx
import { ModelSelectorItem } from "@alexgorbatchev/shadcn/assistant-ui/model-selector-item";
import { ModelSelectorList } from "@alexgorbatchev/shadcn/assistant-ui/model-selector-list";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  model: ModelOption;
  analytics?: false | IAnalyticsOptions;
  // Disables the item while keeping it reachable with the arrow keys, and shows why as visible secondary text that
  // the item references through `aria-describedby`.
  disabledReason?: string;
  // Runs instead of `onSelect` when Enter or a click selects an item with a disabled reason, to announce it.
  onDisabledSelect?: (() => void);
  // Gives the item a minimum height of 44px when the primary pointer is coarse.
  touchTarget?: boolean;
}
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

### ModelSelectorItem

```tsx
{}
```
