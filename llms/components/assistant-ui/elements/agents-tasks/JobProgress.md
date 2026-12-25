# JobProgress

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/agents-tasks/JobProgress
Source: src/components/stories/assistant-ui/elements/agents-tasks/JobProgress.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/agents-tasks/JobProgress.stories.tsx)

## Public imports

```tsx
import { JobProgress } from "@alexgorbatchev/shadcn/assistant-ui/job-progress";
```

## React example

```tsx
import { JobProgress } from "@alexgorbatchev/shadcn/assistant-ui/job-progress";

export function Example() {
  return (
    <JobProgress
      title="Build"
      stages={[
        { name: "Read", weight: 1 },
        { name: "Write", weight: 3, description: "Updating files" },
      ]}
      stageIndex={1}
      stageProgress={0.5}
      eta="30s remaining"
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  eta: string;
  stageIndex: number;
  stageProgress: number;
  stages: readonly IJobStage[];
  title: string;
  elapsedMs?: number;
  onCancel?: (() => void);
  outcome?: IJobOutcome;
}
```

## Default component

```tsx
JobProgress
```

## Default args

```tsx
{
    title: "Build",
    stages: [
        { name: "Read", weight: 1 },
        { name: "Write", weight: 3, description: "Updating files" },
    ],
    stageIndex: 1,
    stageProgress: 0.5,
    eta: "30s remaining",
    onCancel: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Running

```tsx
{}
```

### Success

```tsx
{
    args: { outcome: { status: "success", summary: "Build completed" }, elapsedMs: 125000 }
}
```

### Partial

```tsx
{
    args: { outcome: { status: "partial", summary: "One file skipped" } }
}
```

### Failed

```tsx
{
    args: { outcome: { status: "failed", summary: "Compiler error" } }
}
```

### Cancelled

```tsx
{
    args: { outcome: { status: "cancelled" } }
}
```

### Finished

```tsx
{
    args: { stageIndex: 2 }
}
```
