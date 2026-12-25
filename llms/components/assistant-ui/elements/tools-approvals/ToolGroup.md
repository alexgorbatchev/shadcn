# ToolGroup

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/tools-approvals/ToolGroup
Source: src/components/stories/assistant-ui/elements/tools-approvals/ToolGroup.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/tools-approvals/ToolGroup.stories.tsx)

## Public imports

```tsx
import { ToolGroup } from "@alexgorbatchev/shadcn/assistant-ui/tool-group";
```

## React example

```tsx
import { ToolGroup } from "@alexgorbatchev/shadcn/assistant-ui/tool-group";

export function Example() {
  return (
    <ToolGroup
      label="Workspace inspection"
      tools={[
        {
          id: "one",
          name: "read_file",
          target: "package.json",
          state: "done",
          durationMs: 100,
        },
      ]}
      open={false}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  label: string;
  open: boolean;
  tools: readonly IGroupedTool[];
  onOpenChange?: ((open: boolean) => void);
}
```

## Default component

```tsx
ToolGroup
```

## Default render

```tsx
(args) => <ToolGroup {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        label: "Workspace inspection",
        tools: [{ id: "one", name: "read_file", target: "package.json", state: "done", durationMs: 100 }],
        open: false,
        onOpenChange: fn(),
    }
}
```

### LightTheme

```tsx
{
    args: {
        label: "Workspace inspection",
        tools: [{ id: "one", name: "read_file", target: "package.json", state: "done", durationMs: 100 }],
        open: false,
        onOpenChange: fn(),
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        label: "Workspace inspection",
        tools: [{ id: "one", name: "read_file", target: "package.json", state: "done", durationMs: 100 }],
        open: false,
        onOpenChange: fn(),
    },
    globals: { theme: "dark" }
}
```

### RunningTools

```tsx
{
    args: {
        label: "Workspace inspection",
        open: true,
        tools: [
            { id: "read", name: "read_file", target: "package.json", state: "done", durationMs: 100 },
            { id: "test", name: "test", target: "Browser checks", state: "running" },
            { id: "lint", name: "lint", target: "Source checks", state: "failed" },
        ],
    }
}
```

### FailedTools

```tsx
{
    args: { ...RunningTools.args, tools: [{ id: "lint", name: "lint", target: "Source checks", state: "failed" }] }
}
```

### CompletedTools

```tsx
{
    args: { ...RunningTools.args, tools: [{ id: "read", name: "read_file", target: "package.json", state: "done" }] }
}
```
