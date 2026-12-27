# Gantt

Story: @alexgorbatchev/shadcn/components/planning/Gantt
Source: src/components/stories/planning/Gantt.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/planning/Gantt.stories.tsx)

## Public imports

```tsx
import { Gantt, type GanttTask } from "@alexgorbatchev/shadcn/gantt";
```

## Supporting imports

```tsx
import { useState } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  label: string;
  onTaskSelect: (task: T) => void;
  startDate: Date;
  tasks: readonly T[];
  days?: number;
  density?: Density;
  onTaskChange?: ((task: T) => void);
  timeZone?: string;
}
```

## Default render

```tsx
() => <Example />
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### LongNames

```tsx
{
    render: () => (<Gantt label="Delivery plan" tasks={[
            {
                id: "survey",
                title: "Survey every depot and record the condition of its loading ramps",
                start: new Date("2026-10-20T00:00:00Z"),
                end: new Date("2026-10-23T00:00:00Z"),
            },
        ]} startDate={new Date("2026-10-20T00:00:00Z")} days={14} timeZone="UTC" onTaskSelect={select}/>)
}
```

### ReadOnly

```tsx
{
    render: () => <Example readOnly/>
}
```

### KeyboardTimeline

```tsx
{
    render: () => <Example readOnly/>
}
```

### Empty

```tsx
{
    render: () => (<Gantt label="Empty plan" tasks={[]} startDate={new Date(2026, 9, 20)} days={7} onTaskSelect={select}/>)
}
```

### DaylightSaving

```tsx
{
    render: () => {
        const [value, setValue] = useState([
            { id: "dst", title: "DST task", start: new Date("2026-03-07T17:00:00Z"), end: new Date("2026-03-08T16:00:00Z") },
        ]);
        return (<div className="flex flex-col gap-4">
        <Gantt label="DST plan" tasks={value} startDate={new Date("2026-03-06T08:00:00Z")} days={7} timeZone="America/Los_Angeles" onTaskSelect={select} onTaskChange={(task) => setValue([task])}/>
        <output aria-label="Start instant">{value[0]?.start.toISOString()}</output>
      </div>);
    }
}
```
