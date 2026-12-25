# ToolError

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/tools-approvals/ToolError
Source: src/components/stories/assistant-ui/elements/tools-approvals/ToolError.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/tools-approvals/ToolError.stories.tsx)

## Public imports

```tsx
import { ToolError } from "@alexgorbatchev/shadcn/assistant-ui/tool-error";
```

## React example

```tsx
import { ToolError } from "@alexgorbatchev/shadcn/assistant-ui/tool-error";

export function Example() {
  return (
    <ToolError
      name="read_file"
      target="package.json"
      message="Access denied"
      attempt={1}
      maxAttempts={3}
      retrying={false}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  attempt: number;
  maxAttempts: number;
  message: string;
  name: string;
  retrying: boolean;
  target: string;
  onRetry?: (() => void);
  onSkip?: (() => void);
}
```

## Default component

```tsx
ToolError
```

## Default render

```tsx
(args) => <ToolError {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        name: "read_file",
        target: "package.json",
        message: "Access denied",
        attempt: 1,
        maxAttempts: 3,
        retrying: false,
        onRetry: fn(),
        onSkip: fn(),
    }
}
```

### Retrying

```tsx
{
    args: { ...Default.args, retrying: true }
}
```

### LightTheme

```tsx
{
    args: {
        name: "read_file",
        target: "package.json",
        message: "Access denied",
        attempt: 1,
        maxAttempts: 3,
        retrying: false,
        onRetry: fn(),
        onSkip: fn(),
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        name: "read_file",
        target: "package.json",
        message: "Access denied",
        attempt: 1,
        maxAttempts: 3,
        retrying: false,
        onRetry: fn(),
        onSkip: fn(),
    },
    globals: { theme: "dark" }
}
```
