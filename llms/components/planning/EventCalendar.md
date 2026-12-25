# EventCalendar

Story: @alexgorbatchev/shadcn/components/planning/EventCalendar
Source: src/components/stories/planning/EventCalendar.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/planning/EventCalendar.stories.tsx)

## Public imports

```tsx
import { EventCalendar } from "@alexgorbatchev/shadcn/event-calendar";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  label: string;
  analytics?: false | IAnalyticsOptions;
  density?: Density;
  height?: string | number;
  localizer?: DateLocalizer;
}
```

## Default component

```tsx
EventCalendar
```

## Default args

```tsx
{
    label: "Team calendar",
    events,
    defaultDate: new Date(2026, 9, 22),
    defaultView: "month",
    views: ["month", "week", "day", "agenda"],
    onSelectEvent: fn(),
    onView: fn(),
    onNavigate: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### KeyboardSelection

```tsx
{}
```

### CustomMessages

```tsx
{
    args: {
        messages: {
            previous: "Précédent",
            next: "Suivant",
            today: "Aujourd’hui",
            month: "Mois",
            week: "Semaine",
            day: "Jour",
            agenda: "Agenda",
        },
    }
}
```

### FocusInFirstWeek

```tsx
{}
```

### CustomMessagesPhone

```tsx
{
    args: CustomMessages.args,
    globals: { density: "touch" },
    decorators: [
        (Story) => (<div className="w-85">
        <Story />
      </div>),
    ]
}
```
