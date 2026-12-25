# StoppedRun

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/agents-tasks/StoppedRun
Source: src/components/stories/assistant-ui/elements/agents-tasks/StoppedRun.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/agents-tasks/StoppedRun.stories.tsx)

## Public imports

```tsx
import { StoppedRun } from "@alexgorbatchev/shadcn/assistant-ui/stopped-run";
```

## React example

```tsx
import { StoppedRun } from "@alexgorbatchev/shadcn/assistant-ui/stopped-run";

export function Example() {
  return (
    <StoppedRun words={["Inspecting", "the", "workspace"]} reason="Stopped by user" />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  reason: string;
  words: readonly string[];
  onContinue?: (() => void);
  onDiscard?: (() => void);
}
```

## Default component

```tsx
StoppedRun
```

## Default render

```tsx
(args) => <StoppedRun {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: { words: ["Inspecting", "the", "workspace"], reason: "Stopped by user", onContinue: fn(), onDiscard: fn() }
}
```

### LightTheme

```tsx
{
    args: { words: ["Inspecting", "the", "workspace"], reason: "Stopped by user", onContinue: fn(), onDiscard: fn() },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: { words: ["Inspecting", "the", "workspace"], reason: "Stopped by user", onContinue: fn(), onDiscard: fn() },
    globals: { theme: "dark" }
}
```

### NarrowActions

```tsx
{
    args: { words: ["Inspecting", "the", "workspace"], reason: "Stopped by user", onContinue: fn(), onDiscard: fn() },
    render: (args) => (<div className="w-72">
      <StoppedRun {...args}/>
    </div>)
}
```
