# Timeline

Timeline renders events as an ordered list. Each event has an `id`, a `title`, and optional `time`, `detail`, `meta` (such as badges), `actions` (such as a menu button), and `connector`, an annotation for the segment to the next visible event, such as travel time. `when` marks past, now (announced as the current step), or future progress; omit it for neutral entries. `visibleCount` reveals only the leading events and defaults to all of them. `fullWidth` spans the container instead of the compact card width. On a phone the time sits above the title. The time column is omitted when no visible event has a time.

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/Timeline
Source: src/components/stories/assistant-ui/elements/data-visualization/Timeline.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/data-visualization/Timeline.stories.tsx)

## Public imports

```tsx
import { Badge, Button } from "@alexgorbatchev/shadcn";
import { Timeline } from "@alexgorbatchev/shadcn/assistant-ui/timeline";
```

## Supporting imports

```tsx
import { Trash2Icon } from "lucide-react";
```

## React example

```tsx
import { Timeline } from "@alexgorbatchev/shadcn/assistant-ui/timeline";

export function Example() {
  return (
    <Timeline
      events={[
        { id: "one", when: "past", time: "09:00", title: "Analysis started" },
        {
          id: "two",
          when: "now",
          time: "09:01",
          title: "Reviewing results",
          detail: "Three files changed",
        },
        { id: "three", when: "future", time: "09:05", title: "Publish report" },
      ]}
      visibleCount={2}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  events: readonly ITimelineEvent[];
  // Span the container's width instead of the compact card width.
  fullWidth?: boolean;
  // Number of leading events to show; defaults to all of them.
  visibleCount?: number;
}
```

## Default component

```tsx
Timeline
```

## Default render

```tsx
(args) => <Timeline {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        events: [
            { id: "one", when: "past", time: "09:00", title: "Analysis started" },
            { id: "two", when: "now", time: "09:01", title: "Reviewing results", detail: "Three files changed" },
            { id: "three", when: "future", time: "09:05", title: "Publish report" },
        ],
        visibleCount: 2,
    }
}
```

### AllEventsByDefault

```tsx
{
    args: { ...Default.args, visibleCount: undefined }
}
```

### Itinerary

```tsx
{
    args: {
        fullWidth: true,
        "aria-label": "Itinerary",
        events: [
            {
                id: "coffee",
                time: "10:00",
                title: "Coffee at the corner café",
                detail: "45 min · about $12",
                meta: <Badge variant="secondary">Locked</Badge>,
                actions: (<Button variant="ghost" size="sm" onClick={() => removeStop("coffee")}>
            <Trash2Icon aria-hidden="true" data-icon="inline-start"/>
            Remove
          </Button>),
                connector: "12 min walk · 0.8 km",
            },
            {
                id: "museum",
                time: "11:00",
                title: "Modern art museum",
                detail: "2 h",
                connector: "Unused after the last event",
            },
        ],
    },
    decorators: [
        (Story) => (<div className="w-[600px]">
        <Story />
      </div>),
    ]
}
```

### AlignedTimes

```tsx
{
    args: {
        events: [
            { id: "early", time: "9:00 AM", title: "Breakfast" },
            { id: "late", time: "10:30 PM", title: "Late show" },
        ],
    }
}
```

### Phone

```tsx
{
    args: {
        fullWidth: true,
        events: [
            { id: "start", title: "Start", connector: "23 min drive" },
            { id: "early", time: "9:45 – 11:00 AM", title: "Slow breakfast", detail: "A longtime local diner" },
            { id: "late", time: "11:15 AM – 12:45 PM", title: "Vintage treasure hunt" },
        ],
    },
    globals: { viewport: { value: "phone", isRotated: false } }
}
```

### WithoutTimes

```tsx
{
    args: {
        events: [
            { id: "idea", title: "Picnic in the park" },
            { id: "other", title: "Board game café" },
        ],
    }
}
```

### LightTheme

```tsx
{
    args: {
        events: [
            { id: "one", when: "past", time: "09:00", title: "Analysis started" },
            { id: "two", when: "now", time: "09:01", title: "Reviewing results", detail: "Three files changed" },
            { id: "three", when: "future", time: "09:05", title: "Publish report" },
        ],
        visibleCount: 2,
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        events: [
            { id: "one", when: "past", time: "09:00", title: "Analysis started" },
            { id: "two", when: "now", time: "09:01", title: "Reviewing results", detail: "Three files changed" },
            { id: "three", when: "future", time: "09:05", title: "Publish report" },
        ],
        visibleCount: 2,
    },
    globals: { theme: "dark" }
}
```
