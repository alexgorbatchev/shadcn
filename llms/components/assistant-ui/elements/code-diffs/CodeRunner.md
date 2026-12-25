# CodeRunner

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/code-diffs/CodeRunner
Source: src/components/stories/assistant-ui/elements/code-diffs/CodeRunner.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/code-diffs/CodeRunner.stories.tsx)

## Public imports

```tsx
import { CodeRunner } from "@alexgorbatchev/shadcn/assistant-ui/code-runner";
```

## React example

```tsx
import { CodeRunner } from "@alexgorbatchev/shadcn/assistant-ui/code-runner";

export function Example() {
  return (
    <CodeRunner
      language="javascript"
      code="console.log(2 + 2)"
      state="idle"
      output={[]}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  code: string;
  language: string;
  output: readonly string[];
  state: RunState;
  durationMs?: number;
  onRun?: (() => void);
}
```

## Default component

```tsx
CodeRunner
```

## Default args

```tsx
{ language: "javascript", code: "console.log(2 + 2)", state: "idle", output: [], onRun: fn() }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Run

```tsx
{}
```

### Running

```tsx
{
    args: { state: "running", output: ["Starting"] }
}
```

### Complete

```tsx
{
    args: { state: "ok", output: ["4"], durationMs: 12 }
}
```

### Error

```tsx
{
    args: { state: "error", output: ["ReferenceError: missing is not defined"] }
}
```

### ReadOnly

```tsx
{
    args: { onRun: undefined }
}
```
