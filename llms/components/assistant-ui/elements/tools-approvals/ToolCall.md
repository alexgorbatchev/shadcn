# ToolCall

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/tools-approvals/ToolCall
Source: src/components/stories/assistant-ui/elements/tools-approvals/ToolCall.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/tools-approvals/ToolCall.stories.tsx)

## Public imports

```tsx
import { ToolCall } from "@alexgorbatchev/shadcn/assistant-ui/tool-call";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  activeLabel: string;
  label: string;
  onOpenChange: (open: boolean) => void;
  open: boolean;
  query: string;
  request: string;
  result: string;
  running: boolean;
}
```

## Default component

```tsx
ToolCall
```

## Default render

```tsx
(args) => <ToolCall {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        label: "Read source",
        activeLabel: "Reading source",
        query: "package.json",
        request: "Read the package manifest",
        result: "3 dependencies",
        running: false,
        open: true,
        onOpenChange: fn(),
    }
}
```

### LightTheme

```tsx
{
    args: {
        label: "Read source",
        activeLabel: "Reading source",
        query: "package.json",
        request: "Read the package manifest",
        result: "3 dependencies",
        running: false,
        open: true,
        onOpenChange: fn(),
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        label: "Read source",
        activeLabel: "Reading source",
        query: "package.json",
        request: "Read the package manifest",
        result: "3 dependencies",
        running: false,
        open: true,
        onOpenChange: fn(),
    },
    globals: { theme: "dark" }
}
```
