# MathBlock

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/text-formatting/MathBlock
Source: src/components/stories/assistant-ui/elements/text-formatting/MathBlock.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/text-formatting/MathBlock.stories.tsx)

## Public imports

```tsx
import { MathBlock } from "@alexgorbatchev/shadcn/assistant-ui/math-block";
import { Frac } from "@alexgorbatchev/shadcn/assistant-ui/frac";
import { Sup } from "@alexgorbatchev/shadcn/assistant-ui/sup";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  steps: readonly IMathStep[];
  visibleSteps: number;
  label?: string;
}
```

## Default component

```tsx
MathBlock
```

## Default args

```tsx
{
    label: "Derivative",
    steps: [
        {
            expression: (<>
            f(x) = x<Sup>2</Sup>
          </>),
            note: "Start with the square function",
        },
        {
            expression: (<>
            <Frac inline over="df" under="dx"/> = 2x
          </>),
            note: "Apply the power rule",
        },
    ],
    visibleSteps: 2,
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Complete

```tsx
{}
```

### Streaming

```tsx
{
    args: { visibleSteps: 1 }
}
```

### Empty

```tsx
{
    args: { label: undefined, visibleSteps: 0 }
}
```
