# ModelSelectorContent

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/models/ModelSelectorContent
Source: src/components/stories/assistant-ui/elements/models/ModelSelectorContent.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/models/ModelSelectorContent.stories.tsx)

## Public imports

```tsx
import { ModelSelectorContent, ModelSelectorRoot, ModelSelectorTrigger } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
ModelSelectorContent
```

## Default render

```tsx
(args) => (<ModelSelectorRoot models={[{ id: "fast", name: "Fast" }]}>
      <ModelSelectorTrigger aria-label="Choose model"/>
      <ModelSelectorContent {...args}/>
    </ModelSelectorRoot>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Unfiltered

```tsx
{}
```

### Filtered

```tsx
{
    args: { searchable: true }
}
```
