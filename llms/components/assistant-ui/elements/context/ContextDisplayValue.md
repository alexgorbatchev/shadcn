# ContextDisplayValue

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/context/ContextDisplayValue
Source: src/components/stories/assistant-ui/elements/context/ContextDisplayValue.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/context/ContextDisplayValue.stories.tsx)

## Public imports

```tsx
import { ContextDisplayValue } from "@alexgorbatchev/shadcn/assistant-ui/context-display-value";
import { ContextDisplayRoot } from "@alexgorbatchev/shadcn/assistant-ui/context-display-root";
```

## React example

```tsx
import { ContextDisplayRoot } from "@alexgorbatchev/shadcn/assistant-ui/context-display-root";
import { ContextDisplayValue } from "@alexgorbatchev/shadcn/assistant-ui/context-display-value";

export function Example() {
  return (
    <ContextDisplayRoot modelContextWindow={10000} usage={{ totalTokens: 7500 }}>
      <ContextDisplayValue variant="text" />
    </ContextDisplayRoot>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  variant: "text" | "ring" | "bar";
}
```

## Default component

```tsx
ContextDisplayValue
```

## Default args

```tsx
{ variant: "text" }
```

## Default render

```tsx
(args) => (<ContextDisplayRoot modelContextWindow={10000} usage={{ totalTokens: 7500 }}>
      <ContextDisplayValue {...args}/>
    </ContextDisplayRoot>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Text

```tsx
{}
```

### Ring

```tsx
{
    args: { variant: "ring" }
}
```

### Bar

```tsx
{
    args: { variant: "bar" }
}
```
