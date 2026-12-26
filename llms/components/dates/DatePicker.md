# DatePicker

Story: @alexgorbatchev/shadcn/components/dates/DatePicker
Source: src/components/stories/dates/DatePicker.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/dates/DatePicker.stories.tsx)

## Public imports

```tsx
import { DatePicker, DateRangePicker } from "@alexgorbatchev/shadcn/calendar";
import { Button } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { XIcon } from "lucide-react";
import { fr } from "@daypicker/react/locale/fr";
import { useState, type ReactElement } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  label: string;
  calendarProps?: PickerCalendarProps;
  defaultValue?: Date;
  density?: Density;
  disabled?: boolean;
  locale?: Partial<DayPickerLocale>;
  name?: string;
  onValueChange?: ((value: Date | undefined) => void);
  placeholder?: string;
  value?: Date;
}
```

## Default component

```tsx
DatePicker
```

## Default args

```tsx
{
    label: "Appointment date",
    calendarProps: { defaultMonth: new Date(2026, 9), today: new Date(2026, 9, 8) },
    onValueChange: fn(),
}
```

## Default render

```tsx
(args) => <DatePicker {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Disabled

```tsx
{
    args: { disabled: true }
}
```

### Controlled

```tsx
{
    render: () => <ControlledExample />
}
```

### Range

```tsx
{
    render: () => (<DateRangePicker label="Reporting period" startName="start" endName="end" calendarProps={{ defaultMonth: new Date(2026, 9), today: new Date(2026, 9, 8) }}/>)
}
```

### FormValues

```tsx
{
    render: () => (<form aria-label="Dates" className="flex flex-wrap items-center gap-control-gap">
      <DatePicker label="Appointment" name="appointment" defaultValue={new Date(2026, 9, 9)}/>
      <DateRangePicker label="Period" startName="start" endName="end" defaultValue={{ from: new Date(2026, 9, 9), to: new Date(2026, 9, 12) }}/>
      <DatePicker label="Unavailable date" name="disabled-date" defaultValue={new Date(2026, 9, 9)} disabled/>
      <DateRangePicker label="Unavailable period" startName="disabled-start" endName="disabled-end" defaultValue={{ from: new Date(2026, 9, 9) }} disabled/>
    </form>)
}
```

### Localized

```tsx
{
    render: () => <DatePicker label="Date française" locale={fr} defaultValue={new Date(2026, 9, 9)}/>
}
```
