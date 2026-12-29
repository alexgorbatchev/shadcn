# WeatherSummary

WeatherSummary shows the forecast for one day or one hour: a `label` such as a date, a `condition` from the closed set clear, partly-cloudy, cloudy, fog, drizzle, rain, snow, and thunderstorm with its icon, `high` and `low` temperatures in `unit` (celsius by default; leave out `low` for a single hour), and an optional `precipitationProbability` from 0 to 100. Numbers are rounded and formatted with Intl for `locale`. `conditionLabel` localizes the condition name. The icon is decorative; screen readers hear the condition, high, low, and precipitation chance. `variant="compact"` hides the condition name visually. Use `render` to choose the element, such as `<li />`.

Story: @alexgorbatchev/shadcn/components/data-display/WeatherSummary
Source: src/components/stories/data-display/WeatherSummary.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/WeatherSummary.stories.tsx)

## Public imports

```tsx
import { WeatherSummary } from "@alexgorbatchev/shadcn";
```

## React example

```tsx
import { WeatherSummary } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <WeatherSummary
      label="Sat, Nov 1"
      condition="partly-cloudy"
      high={18.4}
      low={9.2}
      precipitationProbability={30}
      locale="en-US"
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  condition: WeatherCondition;
  high: number;
  // Day or period name, such as a formatted date.
  label: ReactNode;
  // Localized condition text; defaults to an English name for `condition`.
  conditionLabel?: string;
  density?: Density;
  // BCP 47 locale for temperatures and percentages; defaults to the runtime locale.
  locale?: string;
  // Leave out for a single moment, such as one hour, so `high` reads as the temperature then.
  low?: number;
  // Chance of precipitation from 0 to 100.
  precipitationProbability?: number;
  unit?: TemperatureUnit;
  // `compact` keeps the condition name for assistive technology only.
  variant?: "default" | "compact";
}
```

## Default component

```tsx
WeatherSummary
```

## Story controls

```tsx
{
    condition: { control: "select", options: CONDITIONS },
    unit: { control: "inline-radio", options: ["celsius", "fahrenheit"] },
    variant: { control: "inline-radio", options: ["default", "compact"] },
}
```

## Default args

```tsx
{
    label: "Sat, Nov 1",
    condition: "partly-cloudy",
    high: 18.4,
    low: 9.2,
    precipitationProbability: 30,
    locale: "en-US",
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
    args: { variant: "compact" }
}
```

### FahrenheitLocalized

```tsx
{
    args: {
        unit: "fahrenheit",
        locale: "de-DE",
        high: 64.6,
        low: 48,
        condition: "rain",
        conditionLabel: "Regen",
        precipitationProbability: 85,
    }
}
```

### WithoutPrecipitation

```tsx
{
    args: { precipitationProbability: undefined, condition: "clear" }
}
```

### ProbabilityClamped

```tsx
{
    args: { precipitationProbability: 140, condition: "thunderstorm" }
}
```

### AllConditions

```tsx
{
    render: (args) => (<div className="flex flex-col gap-panel-sm">
      {CONDITIONS.map((condition) => (<WeatherSummary key={condition} {...args} label={condition} condition={condition}/>))}
    </div>)
}
```

### SingleTemperature

```tsx
{
    args: { label: "5 PM", low: undefined, variant: "compact" }
}
```
