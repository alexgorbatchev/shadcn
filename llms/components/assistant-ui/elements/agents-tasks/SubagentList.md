# SubagentList

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/agents-tasks/SubagentList
Source: src/components/stories/assistant-ui/elements/agents-tasks/SubagentList.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/agents-tasks/SubagentList.stories.tsx)

## Public imports

```tsx
import { SubagentList } from "@alexgorbatchev/shadcn/assistant-ui/subagent-list";
```

## React example

```tsx
import { SubagentList } from "@alexgorbatchev/shadcn/assistant-ui/subagent-list";

export function Example() {
  return (
    <SubagentList
      agents={[{ name: "Reviewer", model: "Review model" }]}
      completedCount={1}
      progress={[100]}
      showSummary
      summaryAgent={{ name: "Coordinator", model: "Planning model" }}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  agents: readonly ISubagentItem[];
  completedCount: number;
  progress: readonly number[];
  showSummary: boolean;
  summaryAgent: ISubagentItem;
}
```

## Default component

```tsx
SubagentList
```

## Default render

```tsx
(args) => <SubagentList {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        agents: [{ name: "Reviewer", model: "Review model" }],
        completedCount: 1,
        progress: [100],
        showSummary: true,
        summaryAgent: { name: "Coordinator", model: "Planning model" },
    }
}
```

### LightTheme

```tsx
{
    args: {
        agents: [{ name: "Reviewer", model: "Review model" }],
        completedCount: 1,
        progress: [100],
        showSummary: true,
        summaryAgent: { name: "Coordinator", model: "Planning model" },
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        agents: [{ name: "Reviewer", model: "Review model" }],
        completedCount: 1,
        progress: [100],
        showSummary: true,
        summaryAgent: { name: "Coordinator", model: "Planning model" },
    },
    globals: { theme: "dark" }
}
```
