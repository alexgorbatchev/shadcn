# WeatherForecast

WeatherForecast renders several WeatherSummary days as a list named by `label`. Each day takes an `id` plus the WeatherSummary day fields; `unit` and `locale` apply to every day. `variant="strip"` (default) shows compact days side by side and wraps them to the available width; `variant="list"` shows one detailed day per row.

Story: @alexgorbatchev/shadcn/components/data-display/WeatherForecast
Source: src/components/stories/data-display/WeatherForecast.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/data-display/WeatherForecast.stories.tsx)

## Public imports

```tsx
import { WeatherForecast } from "@alexgorbatchev/shadcn";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  days: readonly WeatherForecastDay[];
  // Accessible name of the forecast list.
  label: string;
  density?: Density;
  locale?: string;
  unit?: TemperatureUnit;
  // `strip` shows compact days side by side and wraps them; `list` shows one detailed day per row.
  variant?: "list" | "strip";
}
```

## Default component

```tsx
WeatherForecast
```

## Story controls

```tsx
{ variant: { control: "inline-radio", options: ["strip", "list"] } }
```

## Default args

```tsx
{
    label: "Three-day forecast",
    locale: "en-US",
    days: [
        { id: "fri", label: "Fri", condition: "clear", high: 21, low: 11, precipitationProbability: 0 },
        { id: "sat", label: "Sat", condition: "drizzle", high: 17, low: 10, precipitationProbability: 45 },
        { id: "sun", label: "Sun", condition: "snow", high: 2, low: -4, precipitationProbability: 80 },
    ],
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Strip

```tsx
{
    decorators: [
        (Story) => (<div className="w-96">
        <Story />
      </div>),
    ]
}
```

### List

```tsx
{
    args: { variant: "list", unit: "fahrenheit" }
}
```

### NarrowStripWraps

```tsx
{
    decorators: [
        (Story) => (<div className="w-52">
        <Story />
      </div>),
    ]
}
```
