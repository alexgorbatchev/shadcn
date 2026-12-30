# ThinkingIndicator

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/reasoning/ThinkingIndicator
Source: src/components/stories/assistant-ui/elements/reasoning/ThinkingIndicator.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/reasoning/ThinkingIndicator.stories.tsx)

## Public imports

```tsx
import { ThinkingIndicator } from "@alexgorbatchev/shadcn/assistant-ui/thinking-indicator";
```

## React example

```tsx
import { ThinkingIndicator } from "@alexgorbatchev/shadcn/assistant-ui/thinking-indicator";

export function Example() {
  return <ThinkingIndicator label="Reviewing source" elapsed="2 seconds" />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  label: string;
  elapsed?: string;
}
```

## Default component

```tsx
ThinkingIndicator
```

## Default render

```tsx
(args) => <ThinkingIndicator {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: { label: "Reviewing source", elapsed: "2 seconds" }
}
```

### WrappingLabel

```tsx
{
    args: { label: "Searching places for a kitchen that still serves dinner after eleven at night" },
    render: (args) => (<div className="w-60">
      <ThinkingIndicator {...args}/>
    </div>)
}
```

### LightTheme

```tsx
{
    args: { label: "Reviewing source", elapsed: "2 seconds" },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: { label: "Reviewing source", elapsed: "2 seconds" },
    globals: { theme: "dark" }
}
```
