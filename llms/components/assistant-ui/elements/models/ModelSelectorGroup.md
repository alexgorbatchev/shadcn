# ModelSelectorGroup

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/models/ModelSelectorGroup
Source: src/components/stories/assistant-ui/elements/models/ModelSelectorGroup.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/models/ModelSelectorGroup.stories.tsx)

## Public imports

```tsx
import { ModelSelectorGroup } from "@alexgorbatchev/shadcn/assistant-ui/model-selector-group";
import { ModelSelectorList } from "@alexgorbatchev/shadcn/assistant-ui/model-selector-list";
import { ModelSelectorItem } from "@alexgorbatchev/shadcn/assistant-ui/model-selector-item";
```

## Default component

```tsx
ModelSelectorGroup
```

## Default args

```tsx
{ heading: "Local harness models" }
```

## Default render

```tsx
(args) => (<ModelSelectorFixture>
      <ModelSelectorList>
        <ModelSelectorGroup {...args}>
          <ModelSelectorItem model={{ id: "fast", name: "Fast" }}/>
        </ModelSelectorGroup>
      </ModelSelectorList>
    </ModelSelectorFixture>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### ModelSelectorGroup

```tsx
{}
```
