# GuardrailNotice

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/tools-approvals/GuardrailNotice
Source: src/components/stories/assistant-ui/elements/tools-approvals/GuardrailNotice.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/tools-approvals/GuardrailNotice.stories.tsx)

## Public imports

```tsx
import { GuardrailNotice } from "@alexgorbatchev/shadcn/assistant-ui/guardrail-notice";
```

## React example

```tsx
import { GuardrailNotice } from "@alexgorbatchev/shadcn/assistant-ui/guardrail-notice";

export function Example() {
  return (
    <GuardrailNotice
      title="Protected branch"
      explanation="Changes require a review before merging."
      policy="Review policy"
      alternatives={["Create a review branch"]}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  alternatives: readonly string[];
  explanation: string;
  policy: string;
  title: string;
  onPick?: ((alternative: string) => void);
}
```

## Default component

```tsx
GuardrailNotice
```

## Default args

```tsx
{
    title: "Protected branch",
    explanation: "Changes require a review before merging.",
    policy: "Review policy",
    alternatives: ["Create a review branch"],
    onPick: fn(),
}
```

## Default render

```tsx
(args) => <GuardrailNotice {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Alternatives

```tsx
{}
```

### ReadOnly

```tsx
{
    args: { onPick: undefined }
}
```

### NoAlternatives

```tsx
{
    args: { alternatives: [] }
}
```

### LightTheme

```tsx
{
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    globals: { theme: "dark" }
}
```
