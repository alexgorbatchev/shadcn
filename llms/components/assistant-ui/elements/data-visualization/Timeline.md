# Timeline

Timeline renders events as an ordered list. Each event has an `id`, a `title`, and optional `time`, `detail`, `meta` (such as badges), `actions` (such as a menu button), and `connector`, an annotation for the segment to the next visible event, such as travel time. `when` marks past, now (announced as the current step), or future progress; omit it for neutral entries. `visibleCount` reveals only the leading events and defaults to all of them. `fullWidth` spans the container instead of the compact card width. On a phone the time sits above the title. The time column is omitted when no visible event has a time. With `onSelect`, an event that has a `selectionLabel` is a toggle covering the whole event, while its own controls keep their action. `selectedId` marks the pressed event, `onFocusedEventChange` reports the one under the pointer or keyboard focus, and `reveal` scrolls an event into view. Inside a `ReorderList`, events whose ids are in the `lists` of the `Reorder` around it get a handle and can be dragged into a new order; other events stay fixed.

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/Timeline
Source: src/components/stories/assistant-ui/elements/data-visualization/Timeline.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/data-visualization/Timeline.stories.tsx)

## Public imports

```tsx
import { Badge, Button, Reorder, ReorderList } from "@alexgorbatchev/shadcn";
import { Timeline, type ITimelineReveal } from "@alexgorbatchev/shadcn/assistant-ui/timeline";
```

## Supporting imports

```tsx
import { useState, type ComponentProps, type ReactElement } from "react";
import { MapPinIcon, Trash2Icon } from "lucide-react";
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
  // An event marked more lightly than the selected one, such as the counterpart of a hovered map marker.
  highlightedId?: string | null;
  // Reports the selectable event under the pointer or holding keyboard focus, and `null` once it is left.
  onFocusedEventChange?: ((id: string | null) => void);
  // Makes events that have a `selectionLabel` selectable by click and keyboard; their other controls keep their own action.
  onSelect?: ((id: string) => void);
  // Scrolls an event into view each time a new object arrives, such as after a click on its map marker.
  reveal?: ITimelineReveal | null;
  // The event shown as pressed.
  selectedId?: string | null;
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

### Selectable

```tsx
{
    args: {
        fullWidth: true,
        events: [
            { id: "start", title: "Start", connector: "10 min walk" },
            {
                id: "museum",
                time: "11:00",
                title: "Modern art museum",
                detail: "Ground floor only",
                selectionLabel: "Modern art museum",
                meta: (<>
            <Button variant="outline" size="sm" onClick={() => removeEvent("museum")}>
              <Trash2Icon aria-hidden="true" data-icon="inline-start"/>
              Remove
            </Button>
            <Button variant="outline" size="sm" disabled>
              <MapPinIcon aria-hidden="true" data-icon="inline-start"/>
              Move
            </Button>
          </>),
                connector: "12 min walk",
            },
            { id: "lunch", time: "13:00", title: "Lunch by the river", selectionLabel: "Lunch by the river" },
            { id: "late", time: "22:30", title: "Late show", detail: "Doors at ten", selectionLabel: "Late show" },
        ],
    },
    render: (args) => <SelectableTimeline {...args}/>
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

### Reorderable

```tsx
{
    args: {
        fullWidth: true,
        "aria-label": "Saturday",
        events: [
            { id: "home", title: "Start", detail: "Home", connector: "8 min walk" },
            { id: "coffee", time: "10:00", title: "Coffee at the corner café", connector: "12 min walk · 0.8 km" },
            { id: "museum", time: "11:00", title: "Modern art museum", detail: "2 h" },
        ],
    },
    render: (args) => (<Reorder lists={[
            {
                id: "saturday",
                label: "Saturday",
                items: [
                    { id: "coffee", label: "Coffee at the corner café" },
                    { id: "museum", label: "Modern art museum" },
                ],
            },
        ]} onMove={moveStop}>
      <ReorderList listId="saturday">
        <Timeline {...args}/>
      </ReorderList>
    </Reorder>)
}
```

### SelectableAndReorderable

```tsx
{
    args: {
        ...Reorderable.args,
        selectedId: "coffee",
        onSelect: selectStop,
        events: Reorderable.args?.events?.map((event) => event.id === "home" ? event : { ...event, selectionLabel: `Select ${event.id}` }),
    },
    render: (args) => (<Reorder lists={[
            {
                id: "saturday",
                label: "Saturday",
                items: [
                    { id: "coffee", label: "Coffee at the corner café" },
                    { id: "museum", label: "Modern art museum" },
                ],
            },
        ]} onMove={moveStop}>
      <ReorderList listId="saturday">
        <Timeline {...args}/>
      </ReorderList>
    </Reorder>)
}
```
