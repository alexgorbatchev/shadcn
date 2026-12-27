# Calendar

Story: @alexgorbatchev/shadcn/components/dates/Calendar
Source: src/components/stories/dates/Calendar.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/dates/Calendar.stories.tsx)

## Public imports

```tsx
import { Calendar, CalendarDayButton } from "@alexgorbatchev/shadcn/calendar";
import { DirectionProvider, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Button, Field, FieldGroup, FieldLabel, Input, Popover, PopoverContent, PopoverTitle, PopoverTrigger, ToggleGroup, ToggleGroupItem, cn } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import type { ComponentProps, ReactElement } from "react";
import type { DateRange } from "@daypicker/react";
import { TZDate } from "@daypicker/react";
import { useId, useState } from "react";
import { CalendarIcon } from "lucide-react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  analytics?: false | IAnalyticsOptions;
  buttonVariant?: "plain" | "pad" | "default" | "outline" | "secondary" | "ghost" | "destructive" | "success" | "warning" | "link" | null;
  density?: Density;
  // Days with a meaning of their own, independent of the selection. Color alone does not tell people or assistive
  // technology what a mark means: explain the marks beside the calendar, and name them in `labels.labelDayButton`.
  marks?: Partial<Record<CalendarMark, Matcher | Matcher[]>>;
}
```

## Default component

```tsx
Calendar
```

## Story controls

```tsx
{ density: { control: "select", options: ["compact", "comfortable"] } }
```

## Default args

```tsx
{ defaultMonth: new Date(2026, 9), today: new Date(2026, 9, 8) }
```

## Default render

```tsx
function Render(args) {
    const [date, setDate] = useState<Date | undefined>(new Date(2026, 9, 8));
    return (<div className="flex flex-col items-start gap-control-gap">
        <Calendar {...args} mode="single" selected={date} onSelect={setDate}/>
        <output aria-label="Selected day" className="text-muted-foreground">
          {date ? `Selected day: ${date.getDate()}` : "No day selected"}
        </output>
      </div>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Compact

```tsx
{
    args: { density: "compact" }
}
```

### Range

```tsx
{
    render: function Render() {
        const [range, setRange] = useState<DateRange | undefined>();
        return (<div className="flex flex-col items-start gap-4">
        <Calendar mode="range" defaultMonth={new Date(2026, 9)} today={new Date(2026, 9, 8)} selected={range} onSelect={setRange} numberOfMonths={2}/>
        <output aria-label="Selected range">
          {range?.from?.getDate()} – {range?.to?.getDate()}
        </output>
      </div>);
    }
}
```

### Dropdowns

```tsx
{
    args: {
        captionLayout: "dropdown",
        showWeekNumber: true,
        startMonth: new Date(2020, 0),
        endMonth: new Date(2030, 11),
    }
}
```

### DisabledDays

```tsx
{
    args: { disabled: { dayOfWeek: [0, 6] } }
}
```

### Multiple

```tsx
{
    render: function Render() {
        const [dates, setDates] = useState<Date[] | undefined>([]);
        return (<div className="flex flex-col items-start gap-4">
        <Calendar mode="multiple" defaultMonth={new Date(2026, 9)} today={new Date(2026, 9, 8)} selected={dates} onSelect={setDates}/>
        <output aria-label="Selected dates">{dates?.map((date) => date.getDate()).join(", ")}</output>
      </div>);
    }
}
```

### RightToLeft

```tsx
{
    args: { dir: "rtl" }
}
```

### CustomCellSize

```tsx
{
    args: { className: "[--cell-size:3rem]", components: { DayButton: PricedCalendarDayButton } }
}
```

### RightToLeftCustomCellSize

```tsx
{
    args: { ...CustomCellSize.args, dir: "rtl" }
}
```

### BookedDates

```tsx
{
    args: {
        disabled: [new Date(2026, 9, 10), new Date(2026, 9, 11)],
        modifiers: { booked: [new Date(2026, 9, 10), new Date(2026, 9, 11)] },
        modifiersClassNames: { booked: "[&>button]:line-through" },
    }
}
```

### RightToLeftBookedDates

```tsx
{
    args: { ...BookedDates.args, dir: "rtl" }
}
```

### MarkedDays

```tsx
{
    args: {
        marks: {
            filled: { from: new Date(2026, 9, 3), to: new Date(2026, 9, 8) },
            tinted: { from: new Date(2026, 9, 14), to: new Date(2026, 9, 19) },
            ringed: new Date(2026, 9, 18),
            outlined: { from: new Date(2026, 9, 28), to: new Date(2026, 9, 31) },
            dotted: [new Date(2026, 9, 5), new Date(2026, 9, 8), new Date(2026, 9, 12), new Date(2026, 9, 18)],
        },
    },
    render: (args) => <Calendar {...args} mode="single"/>
}
```

### TouchMarkedDays

```tsx
{
    args: { ...MarkedDays.args, density: "touch" },
    render: (args) => <Calendar {...args} mode="single"/>
}
```

### WeekNumbers

```tsx
{
    args: { showWeekNumber: true }
}
```

### RightToLeftWeekNumbers

```tsx
{
    args: { showWeekNumber: true, dir: "rtl" }
}
```

### WeekNumbersInNarrowContainer

```tsx
{
    args: { showWeekNumber: true, density: "touch" },
    decorators: [
        (Story) => (<div className="w-80" data-testid="narrow">
        <Story />
      </div>),
    ]
}
```

### TimeZone

```tsx
{
    render: function Render(args) {
        const [date, setDate] = useState<Date | undefined>(new TZDate(2026, 9, 8, "Pacific/Kiritimati"));
        return (<div className="flex flex-col items-start gap-control-gap">
        <Calendar {...args} mode="single" timeZone="Pacific/Kiritimati" defaultMonth={new TZDate(2026, 9, 1, "Pacific/Kiritimati")} today={new TZDate(2026, 9, 8, "Pacific/Kiritimati")} selected={date} onSelect={setDate}/>
        <dl className="grid max-w-full gap-2 text-sm">
          <div>
            <dt className="text-muted-foreground">Pacific/Kiritimati date</dt>
            <dd>
              <output aria-label="Selected zoned date">
                {date
                ? new Intl.DateTimeFormat("en-US", { timeZone: "Pacific/Kiritimati", dateStyle: "long" }).format(date)
                : "No day selected"}
              </output>
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">ISO timestamp</dt>
            <dd className="wrap-anywhere">
              <output dir="ltr" aria-label="Selected instant">
                {date?.toISOString()}
              </output>
            </dd>
          </div>
        </dl>
      </div>);
    }
}
```

### RightToLeftTimeZone

```tsx
{
    render: function Render(args) {
        const [date, setDate] = useState<Date | undefined>(new TZDate(2026, 9, 8, "Pacific/Kiritimati"));
        return (<div className="flex flex-col items-start gap-control-gap">
        <Calendar {...args} mode="single" timeZone="Pacific/Kiritimati" defaultMonth={new TZDate(2026, 9, 1, "Pacific/Kiritimati")} today={new TZDate(2026, 9, 8, "Pacific/Kiritimati")} selected={date} onSelect={setDate}/>
        <dl className="grid max-w-full gap-2 text-sm">
          <div>
            <dt className="text-muted-foreground">Pacific/Kiritimati date</dt>
            <dd>
              <output aria-label="Selected zoned date">
                {date
                ? new Intl.DateTimeFormat("en-US", { timeZone: "Pacific/Kiritimati", dateStyle: "long" }).format(date)
                : "No day selected"}
              </output>
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">ISO timestamp</dt>
            <dd className="wrap-anywhere">
              <output dir="ltr" aria-label="Selected instant">
                {date?.toISOString()}
              </output>
            </dd>
          </div>
        </dl>
      </div>);
    },
    args: { dir: "rtl" }
}
```

### Presets

```tsx
{
    render: function Render(args) {
        const [date, setDate] = useState<Date | undefined>(new Date(2026, 9, 8));
        const [month, setMonth] = useState(new Date(2026, 9, 1));
        return (<Card className="w-fit max-w-full">
        <CardHeader>
          <CardTitle>Schedule a reminder</CardTitle>
          <CardDescription>Choose a date or a preset.</CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center">
          <Calendar {...args} mode="single" month={month} onMonthChange={setMonth} selected={date} onSelect={setDate} fixedWeeks/>
        </CardContent>
        <CardFooter className="flex-col items-start gap-control-gap">
          <ToggleGroup aria-label="Reminder presets" onValueChange={(values) => {
                const offsets: Record<string, number> = { today: 0, tomorrow: 1, fortnight: 14 };
                const offset = offsets[values[0] ?? ""];
                if (offset !== undefined) {
                    const next = new Date(2026, 9, 8 + offset);
                    setDate(next);
                    setMonth(new Date(next.getFullYear(), next.getMonth(), 1));
                }
            }}>
            <ToggleGroupItem value="today">Today</ToggleGroupItem>
            <ToggleGroupItem value="tomorrow">Tomorrow</ToggleGroupItem>
            <ToggleGroupItem value="fortnight">In two weeks</ToggleGroupItem>
          </ToggleGroup>
          <output aria-label="Reminder date">{date && formatDate(date)}</output>
        </CardFooter>
      </Card>);
    }
}
```

### RightToLeftPresets

```tsx
{
    render: function Render(args) {
        const [date, setDate] = useState<Date | undefined>(new Date(2026, 9, 8));
        const [month, setMonth] = useState(new Date(2026, 9, 1));
        return (<Card className="w-fit max-w-full">
        <CardHeader>
          <CardTitle>Schedule a reminder</CardTitle>
          <CardDescription>Choose a date or a preset.</CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center">
          <Calendar {...args} mode="single" month={month} onMonthChange={setMonth} selected={date} onSelect={setDate} fixedWeeks/>
        </CardContent>
        <CardFooter className="flex-col items-start gap-control-gap">
          <ToggleGroup aria-label="Reminder presets" onValueChange={(values) => {
                const offsets: Record<string, number> = { today: 0, tomorrow: 1, fortnight: 14 };
                const offset = offsets[values[0] ?? ""];
                if (offset !== undefined) {
                    const next = new Date(2026, 9, 8 + offset);
                    setDate(next);
                    setMonth(new Date(next.getFullYear(), next.getMonth(), 1));
                }
            }}>
            <ToggleGroupItem value="today">Today</ToggleGroupItem>
            <ToggleGroupItem value="tomorrow">Tomorrow</ToggleGroupItem>
            <ToggleGroupItem value="fortnight">In two weeks</ToggleGroupItem>
          </ToggleGroup>
          <output aria-label="Reminder date">{date && formatDate(date)}</output>
        </CardFooter>
      </Card>);
    },
    args: { dir: "rtl" }
}
```

### TimeInputs

```tsx
{
    render: function Render(args) {
        const id = useId();
        const [date, setDate] = useState<Date | undefined>(new Date(2026, 9, 8));
        const [start, setStart] = useState("10:30:00"), [end, setEnd] = useState("12:30:00");
        return (<Card className="w-fit max-w-full">
        <CardHeader>
          <CardTitle>Book a session</CardTitle>
          <CardDescription>Choose a date and time interval.</CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center">
          <Calendar {...args} mode="single" selected={date} onSelect={setDate}/>
        </CardContent>
        <CardFooter className="flex-col items-start gap-panel">
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor={id + "-start"}>Start time</FieldLabel>
              <Input id={id + "-start"} type="time" step="1" value={start} onChange={(event) => setStart(event.target.value)}/>
            </Field>
            <Field>
              <FieldLabel htmlFor={id + "-end"}>End time</FieldLabel>
              <Input id={id + "-end"} type="time" step="1" value={end} onChange={(event) => setEnd(event.target.value)}/>
            </Field>
          </FieldGroup>
          <output aria-label="Session interval">
            {date && formatDate(date)} {start} – {end}
          </output>
        </CardFooter>
      </Card>);
    }
}
```

### RightToLeftTimeInputs

```tsx
{
    render: function Render(args) {
        const id = useId();
        const [date, setDate] = useState<Date | undefined>(new Date(2026, 9, 8));
        const [start, setStart] = useState("10:30:00"), [end, setEnd] = useState("12:30:00");
        return (<Card className="w-fit max-w-full">
        <CardHeader>
          <CardTitle>Book a session</CardTitle>
          <CardDescription>Choose a date and time interval.</CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center">
          <Calendar {...args} mode="single" selected={date} onSelect={setDate}/>
        </CardContent>
        <CardFooter className="flex-col items-start gap-panel">
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor={id + "-start"}>Start time</FieldLabel>
              <Input id={id + "-start"} type="time" step="1" value={start} onChange={(event) => setStart(event.target.value)}/>
            </Field>
            <Field>
              <FieldLabel htmlFor={id + "-end"}>End time</FieldLabel>
              <Input id={id + "-end"} type="time" step="1" value={end} onChange={(event) => setEnd(event.target.value)}/>
            </Field>
          </FieldGroup>
          <output aria-label="Session interval">
            {date && formatDate(date)} {start} – {end}
          </output>
        </CardFooter>
      </Card>);
    },
    args: { dir: "rtl" }
}
```

### DatePicker

```tsx
{
    render: (args) => <DatePickerComposition {...args}/>
}
```

### DatePickerCompact

```tsx
{
    render: (args) => <DatePickerComposition {...args}/>,
    args: { density: "compact" }
}
```

### DatePickerRtl

```tsx
{
    render: (args) => <DatePickerComposition {...args}/>,
    args: { dir: "rtl" },
    decorators: [
        (Story) => (<DirectionProvider direction="rtl">
        <div dir="rtl">
          <Story />
        </div>
      </DirectionProvider>),
    ]
}
```

### DatePickerPresets

```tsx
{
    render: (args) => <DatePickerComposition {...args} hasPresets/>
}
```

### DatePickerTime

```tsx
{
    render: (args) => <DatePickerComposition {...args} hasTime/>
}
```

### DatePickerRange

```tsx
{
    render: (args) => <RangePicker {...args}/>
}
```

### DatePickerBirthDate

```tsx
{
    render: (args) => <BirthDatePicker {...args}/>
}
```

### DatePickerInput

```tsx
{
    render: (args) => <DateInputPickerExample {...args}/>
}
```

### DatePickerInputCompact

```tsx
{
    render: (args) => <DateInputPickerExample {...args}/>,
    args: { density: "compact" }
}
```

### DatePickerInputRtl

```tsx
{
    render: (args) => <DateInputPickerExample {...args}/>,
    args: { dir: "rtl" },
    decorators: [
        (Story) => (<DirectionProvider direction="rtl">
        <div dir="rtl">
          <Story />
        </div>
      </DirectionProvider>),
    ]
}
```

### DatePickerNaturalLanguage

```tsx
{
    render: (args) => <DateInputPickerExample {...args} isNaturalLanguage/>
}
```

### DatePickerPresetsRtl

```tsx
{
    render: (args) => <DatePickerComposition {...args} hasPresets/>,
    args: { dir: "rtl" },
    decorators: DatePickerRtl.decorators
}
```

### DatePickerTimeRtl

```tsx
{
    render: (args) => <DatePickerComposition {...args} hasTime/>,
    args: { dir: "rtl" },
    decorators: DatePickerRtl.decorators
}
```

### DatePickerRangeRtl

```tsx
{
    render: (args) => <RangePicker {...args}/>,
    args: { dir: "rtl" },
    decorators: DatePickerRtl.decorators
}
```

### DatePickerBirthDateRtl

```tsx
{
    render: (args) => <BirthDatePicker {...args}/>,
    args: { dir: "rtl" },
    decorators: DatePickerRtl.decorators
}
```

### DatePickerNaturalLanguageRtl

```tsx
{
    render: (args) => <DateInputPickerExample {...args} isNaturalLanguage/>,
    args: { dir: "rtl" },
    decorators: DatePickerRtl.decorators
}
```
