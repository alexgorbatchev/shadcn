# ResearchReport

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/sources-research/ResearchReport
Source: src/components/stories/assistant-ui/elements/sources-research/ResearchReport.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/sources-research/ResearchReport.stories.tsx)

## Public imports

```tsx
import { ResearchReport } from "@alexgorbatchev/shadcn/assistant-ui/research-report";
```

## React example

```tsx
import { ResearchReport } from "@alexgorbatchev/shadcn/assistant-ui/research-report";

export function Example() {
  return (
    <ResearchReport
      title="Workspace analysis"
      sections={[
        {
          id: "one",
          heading: "Dependencies",
          state: "done",
          sources: 2,
          preview: "All dependencies are pinned.",
        },
      ]}
      sourcesRead={2}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  sections: readonly IReportSection[];
  sourcesRead: number;
  title: string;
}
```

## Default component

```tsx
ResearchReport
```

## Default render

```tsx
(args) => <ResearchReport {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        title: "Workspace analysis",
        sections: [
            { id: "one", heading: "Dependencies", state: "done", sources: 2, preview: "All dependencies are pinned." },
        ],
        sourcesRead: 2,
    }
}
```

### LightTheme

```tsx
{
    args: {
        title: "Workspace analysis",
        sections: [
            { id: "one", heading: "Dependencies", state: "done", sources: 2, preview: "All dependencies are pinned." },
        ],
        sourcesRead: 2,
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        title: "Workspace analysis",
        sections: [
            { id: "one", heading: "Dependencies", state: "done", sources: 2, preview: "All dependencies are pinned." },
        ],
        sourcesRead: 2,
    },
    globals: { theme: "dark" }
}
```
