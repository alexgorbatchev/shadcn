# ComposerContext

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/composer/ComposerContext
Source: src/components/stories/assistant-ui/elements/composer/ComposerContext.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/composer/ComposerContext.stories.tsx)

## Public imports

```tsx
import { ComposerContext } from "@alexgorbatchev/shadcn/assistant-ui/composer-context";
```

## React example

```tsx
import { ComposerContext } from "@alexgorbatchev/shadcn/assistant-ui/composer-context";

export function Example() {
  return <ComposerContext usage={{ system: 4, tools: 2, messages: 54, total: 64 }} />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  usage: IComposerUsage;
}
```

## Default component

```tsx
ComposerContext
```

## Default args

```tsx
{ usage: fixture_composerUsage }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Usage

```tsx
{}
```

### NearCapacity

```tsx
{
    args: { usage: { system: 4, tools: 2, messages: 54, total: 64 } }
}
```

### Empty

```tsx
{
    args: { usage: { system: 0, tools: 0, messages: 0, total: 0 } }
}
```
