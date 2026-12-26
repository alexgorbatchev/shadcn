# Frac

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/text-formatting/Frac
Source: src/components/stories/assistant-ui/elements/text-formatting/Frac.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/text-formatting/Frac.stories.tsx)

## Public imports

```tsx
import { Frac } from "@alexgorbatchev/shadcn/assistant-ui/frac";
```

## React example

```tsx
import { Frac } from "@alexgorbatchev/shadcn/assistant-ui/frac";

export function Example() {
  return <Frac over="numerator" under="denominator" />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  over: ReactNode;
  under: ReactNode;
  // Use the smaller math fraction when it sits within a line of text.
  inline?: boolean;
}
```

## Default component

```tsx
Frac
```

## Default args

```tsx
{ over: "numerator", under: "denominator" }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Frac

```tsx
{}
```
