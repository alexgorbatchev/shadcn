# ModelSelectorContent

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/models/ModelSelectorContent
Source: src/components/stories/assistant-ui/elements/models/ModelSelectorContent.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/models/ModelSelectorContent.stories.tsx)

## Public imports

```tsx
import { ModelSelectorContent } from "@alexgorbatchev/shadcn/assistant-ui/model-selector-content";
import { ModelSelectorRoot } from "@alexgorbatchev/shadcn/assistant-ui/model-selector-root";
import { ModelSelectorTrigger } from "@alexgorbatchev/shadcn/assistant-ui/model-selector-trigger";
```

## React example

```tsx
import { ModelSelectorRoot } from "@alexgorbatchev/shadcn/assistant-ui/model-selector-root";
import { ModelSelectorTrigger } from "@alexgorbatchev/shadcn/assistant-ui/model-selector-trigger";
import { ModelSelectorContent } from "@alexgorbatchev/shadcn/assistant-ui/model-selector-content";

export function Example() {
  return (
    <ModelSelectorRoot models={[{ id: "fast", name: "Fast" }]}>
      <ModelSelectorTrigger aria-label="Choose model" />
      <ModelSelectorContent />
    </ModelSelectorRoot>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
  // `panel` (the default) is a padded panel 18rem wide. `content` takes the size of its content and adds no padding,
  // for content that brings its own, such as a `Calendar`.
  fit?: "content" | "panel";
  // Match the field, or open an 18rem panel for a compact trigger. Both fit the available width.
  popupWidth?: "compact" | "trigger";
  searchable?: boolean;
}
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
