# TerminalBlock

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/code-diffs/TerminalBlock
Source: src/components/stories/assistant-ui/elements/code-diffs/TerminalBlock.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/code-diffs/TerminalBlock.stories.tsx)

## Public imports

```tsx
import { TerminalBlock } from "@alexgorbatchev/shadcn/assistant-ui/terminal-block";
```

## Supporting imports

```tsx
import Color from "colorjs.io";
```

## React example

```tsx
import { TerminalBlock } from "@alexgorbatchev/shadcn/assistant-ui/terminal-block";

export function Example() {
  return (
    <TerminalBlock
      command="bun test"
      lines={["First test passed", "Second test passed"]}
      visibleCount={2}
      done
      maxCollapsedLines={1}
      durationMs={2000}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  command: string;
  done: boolean;
  lines: readonly string[];
  visibleCount: number;
  cwd?: string;
  durationMs?: number;
  exitCode?: number;
  maxCollapsedLines?: number;
  stderr?: readonly string[];
  truncated?: boolean;
  variant?: "paper" | "ink";
}
```

## Default component

```tsx
TerminalBlock
```

## Default render

```tsx
(args) => <TerminalBlock {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        command: "bun test",
        lines: ["First test passed", "Second test passed"],
        visibleCount: 2,
        done: true,
        maxCollapsedLines: 1,
        durationMs: 2000,
    }
}
```

### Failed

```tsx
{
    args: {
        ...Default.args,
        lines: ["Compilation failed"],
        visibleCount: 2,
        exitCode: 1,
        stderr: ["Invalid source"],
        maxCollapsedLines: undefined,
    }
}
```

### ExitCodeAndDuration

```tsx
{
    args: { ...Default.args, maxCollapsedLines: undefined }
}
```

### Running

```tsx
{
    args: { ...Default.args, done: false, maxCollapsedLines: undefined }
}
```

### Ink

```tsx
{
    args: {
        ...Default.args,
        variant: "ink",
        lines: ["ANSI \u001b[31mred\u001b[0m output"],
        maxCollapsedLines: undefined,
    }
}
```

### LightAnsi

```tsx
{
    args: {
        ...Default.args,
        variant: "ink",
        lines: ["ANSI \u001b[31mred\u001b[0m output"],
        maxCollapsedLines: undefined,
    },
    globals: { theme: "light" }
}
```

### LightTheme

```tsx
{
    args: {
        command: "bun test",
        lines: ["First test passed", "Second test passed"],
        visibleCount: 2,
        done: true,
        maxCollapsedLines: 1,
        durationMs: 2000,
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        command: "bun test",
        lines: ["First test passed", "Second test passed"],
        visibleCount: 2,
        done: true,
        maxCollapsedLines: 1,
        durationMs: 2000,
    },
    globals: { theme: "dark" }
}
```
