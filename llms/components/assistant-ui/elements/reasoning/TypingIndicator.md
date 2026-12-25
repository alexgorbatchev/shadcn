# TypingIndicator

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/reasoning/TypingIndicator
Source: src/components/stories/assistant-ui/elements/reasoning/TypingIndicator.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/reasoning/TypingIndicator.stories.tsx)

## Public imports

```tsx
import { TypingIndicator } from "@alexgorbatchev/shadcn/assistant-ui/typing-indicator";
```

## React example

```tsx
import { TypingIndicator } from "@alexgorbatchev/shadcn/assistant-ui/typing-indicator";

export function Example() {
  return <TypingIndicator variant="bare" />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  variant?: "bubble" | "bare";
}
```

## Default component

```tsx
TypingIndicator
```

## Default render

```tsx
(args) => <TypingIndicator {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: { variant: "bare" }
}
```

### Bubble

```tsx
{
    args: { ...Default.args, variant: "bubble" }
}
```

### LightTheme

```tsx
{
    args: { variant: "bare" },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: { variant: "bare" },
    globals: { theme: "dark" }
}
```
