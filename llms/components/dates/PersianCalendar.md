# PersianCalendar

Story: @alexgorbatchev/shadcn/components/dates/PersianCalendar
Source: src/components/stories/dates/PersianCalendar.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/dates/PersianCalendar.stories.tsx)

## Public imports

```tsx
import { PersianCalendar } from "@alexgorbatchev/shadcn/persian-calendar";
```

## Supporting imports

```tsx
import type { ComponentProps } from "react";
import type { DateRange } from "@daypicker/react";
import { enUS } from "@daypicker/persian";
import { useState } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  analytics?: false | IAnalyticsOptions;
  buttonVariant?: "plain" | "pad" | "default" | "outline" | "secondary" | "ghost" | "destructive" | "success" | "warning" | "link" | null;
  density?: Density;
}
```

## Default component

```tsx
PersianCalendar
```

## Story controls

```tsx
{ density: { control: "select", options: ["compact", "comfortable"] } }
```

## Default args

```tsx
{ defaultMonth: new Date(2026, 9, 8), today: new Date(2026, 9, 8) }
```

## Default render

```tsx
function Render(args) {
    const [date, setDate] = useState<Date | undefined>(new Date(2026, 9, 8));
    return (<div className="flex flex-col items-start gap-4">
        <PersianCalendar {...args} mode="single" selected={date} onSelect={setDate}/>
        <output aria-label="Gregorian selection">{date?.toLocaleDateString("en-CA")}</output>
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

### English

```tsx
{
    args: { locale: enUS, dir: "ltr", numerals: "latn" }
}
```

### Dropdowns

```tsx
{
    args: { captionLayout: "dropdown", startMonth: new Date(2026, 2, 21), endMonth: new Date(2027, 2, 20) }
}
```

### Range

```tsx
{
    render: function Render(args) {
        const [range, setRange] = useState<DateRange | undefined>();
        return (<div className="flex flex-col items-start gap-4">
        <PersianCalendar {...args} mode="range" selected={range} onSelect={setRange}/>
        <output aria-label="Gregorian range">
          {range?.from?.toLocaleDateString("en-CA")} – {range?.to?.toLocaleDateString("en-CA")}
        </output>
      </div>);
    }
}
```

### EnglishDropdowns

```tsx
{
    args: { ...Dropdowns.args, ...English.args }
}
```

### DisabledDates

```tsx
{
    args: { disabled: new Date(2026, 9, 9) }
}
```
