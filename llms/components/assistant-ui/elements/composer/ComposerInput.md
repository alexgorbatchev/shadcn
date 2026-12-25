# ComposerInput

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/composer/ComposerInput
Source: src/components/stories/assistant-ui/elements/composer/ComposerInput.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/composer/ComposerInput.stories.tsx)

## Public imports

```tsx
import { ComposerInput } from "@alexgorbatchev/shadcn/assistant-ui/composer-input";
```

## Supporting imports

```tsx
import type { KeyboardEvent } from "react";
```

## React example

```tsx
import { ComposerInput } from "@alexgorbatchev/shadcn/assistant-ui/composer-input";

export function Example() {
  return <ComposerInput aria-label="Message" />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  onSubmit?: (() => void);
}
```

## Default component

```tsx
ComposerInput
```

## Default args

```tsx
{ "aria-label": "Message", onSubmit: fn() }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Submit

```tsx
{}
```

### Prevented

```tsx
{
    args: { onKeyDown: fn((event: KeyboardEvent<HTMLInputElement>) => event.preventDefault()) }
}
```

### Disabled

```tsx
{
    args: { disabled: true, defaultValue: "Saved message" }
}
```
