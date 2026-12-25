# ComposerModelTrigger

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/composer/ComposerModelTrigger
Source: src/components/stories/assistant-ui/elements/composer/ComposerModelTrigger.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/composer/ComposerModelTrigger.stories.tsx)

## Public imports

```tsx
import { ComposerModelTrigger } from "@alexgorbatchev/shadcn/assistant-ui/composer-model-trigger";
```

## React example

```tsx
import { ComposerModelTrigger } from "@alexgorbatchev/shadcn/assistant-ui/composer-model-trigger";

export function Example() {
  return <ComposerModelTrigger model="Local reviewer" open={false} />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  model: string;
  open: boolean;
}
```

## Default component

```tsx
ComposerModelTrigger
```

## Default args

```tsx
{ model: "Local reviewer", open: false, onClick: fn() }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Closed

```tsx
{}
```

### Open

```tsx
{
    args: { open: true }
}
```
