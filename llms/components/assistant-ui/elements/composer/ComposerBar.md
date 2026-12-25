# ComposerBar

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/composer/ComposerBar
Source: src/components/stories/assistant-ui/elements/composer/ComposerBar.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/composer/ComposerBar.stories.tsx)

## Public imports

```tsx
import { ComposerBar } from "@alexgorbatchev/shadcn/assistant-ui/composer-bar";
import { ComposerInput } from "@alexgorbatchev/shadcn/assistant-ui/composer-input";
```

## React example

```tsx
import { ComposerInput } from "@alexgorbatchev/shadcn/assistant-ui/composer-input";
import { ComposerBar } from "@alexgorbatchev/shadcn/assistant-ui/composer-bar";

export function Example() {
  return (
    <ComposerBar>
      <ComposerInput aria-label="Message" />
    </ComposerBar>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  dragActive?: boolean;
}
```

## Default component

```tsx
ComposerBar
```

## Default args

```tsx
{ children: <ComposerInput aria-label="Message"/> }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Dragging

```tsx
{
    args: { dragActive: true }
}
```
