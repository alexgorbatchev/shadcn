# ComposerSend

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/composer/ComposerSend
Source: src/components/stories/assistant-ui/elements/composer/ComposerSend.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/composer/ComposerSend.stories.tsx)

## Public imports

```tsx
import { ComposerSend } from "@alexgorbatchev/shadcn/assistant-ui/composer-send";
```

## React example

```tsx
import { ComposerSend } from "@alexgorbatchev/shadcn/assistant-ui/composer-send";

export function Example() {
  return <ComposerSend streaming={false} idle={false} />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  idle: boolean;
  streaming: boolean;
}
```

## Default component

```tsx
ComposerSend
```

## Default args

```tsx
{ streaming: false, idle: false, onClick: fn() }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Ready

```tsx
{}
```

### Idle

```tsx
{
    args: { idle: true }
}
```

### Streaming

```tsx
{
    args: { streaming: true, idle: true }
}
```

### Disabled

```tsx
{
    args: { disabled: true, streaming: true }
}
```
