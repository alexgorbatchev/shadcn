# ModelSelectorSeparator

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/models/ModelSelectorSeparator
Source: src/components/stories/assistant-ui/elements/models/ModelSelectorSeparator.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/models/ModelSelectorSeparator.stories.tsx)

## Public imports

```tsx
import { ModelSelectorSeparator } from "@alexgorbatchev/shadcn/assistant-ui/model-selector-separator";
import { ModelSelectorList } from "@alexgorbatchev/shadcn/assistant-ui/model-selector-list";
import { ModelSelectorItem } from "@alexgorbatchev/shadcn/assistant-ui/model-selector-item";
```

## Default component

```tsx
ModelSelectorSeparator
```

## Default render

```tsx
(args) => (<ModelSelectorFixture>
      <ModelSelectorList>
        <ModelSelectorItem model={{ id: "fast", name: "Fast" }}/>
        <ModelSelectorSeparator {...args}/>
        <ModelSelectorItem model={{ id: "reasoning", name: "Reasoning" }}/>
      </ModelSelectorList>
    </ModelSelectorFixture>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### ModelSelectorSeparator

```tsx
{}
```
