# ComposerModelItem

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/composer/ComposerModelItem
Source: src/components/stories/assistant-ui/elements/composer/ComposerModelItem.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/composer/ComposerModelItem.stories.tsx)

## Public imports

```tsx
import { ComposerModelItem } from "@alexgorbatchev/shadcn/assistant-ui/composer-model-item";
```

## React example

```tsx
import { ComposerModelItem } from "@alexgorbatchev/shadcn/assistant-ui/composer-model-item";

export function Example() {
  return (
    <ComposerModelItem
      entry={{ name: "Local reviewer", meta: "Fast" }}
      selected={false}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  entry: IComposerModel;
  selected: boolean;
}
```

## Default component

```tsx
ComposerModelItem
```

## Default args

```tsx
{ entry: { name: "Local reviewer", meta: "Fast" }, selected: false, onClick: fn() }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Available

```tsx
{}
```

### Selected

```tsx
{
    args: { selected: true }
}
```
