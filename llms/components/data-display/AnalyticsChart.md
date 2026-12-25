# AnalyticsChart

Story: @alexgorbatchev/shadcn/components/data-display/AnalyticsChart
Source: src/components/stories/data-display/AnalyticsChart.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/data-display/AnalyticsChart.stories.tsx)

## Public imports

```tsx
import { AnalyticsChart } from "@alexgorbatchev/shadcn/chart";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  data: Record<string, string | number | null>[];
  index: string;
  label: string;
  series: readonly AnalyticsSeries[];
  // Where the value axis starts. `"zero"` (the default) suits bars and totals; `"data"` fits the axis to the values, so a
  // change of a few units in a series far from zero stays visible. A chart with a bar series always starts at zero.
  baseline?: "data" | "zero";
  density?: Density;
  showDots?: boolean;
  valueFormatter?: ((value: number) => string);
}
```

## Default component

```tsx
AnalyticsChart
```

## Default args

```tsx
{
    label: "Revenue and signups",
    index: "month",
    data: [
        { month: "Jan", revenue: 100, signups: 30, total: 130 },
        { month: "Feb", revenue: 200, signups: 50, total: 250 },
        { month: "Mar", revenue: 150, signups: 60, total: 210 },
    ],
    series: [
        { key: "revenue", label: "Revenue", type: "bar" },
        { key: "signups", label: "Signups", type: "area" },
        { key: "total", label: "Total" },
    ],
    valueFormatter: (value) => `$${value}`,
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### MissingMeasurements

```tsx
{
    args: {
        label: "Sleep duration",
        index: "date",
        data: [
            { date: "2026-10-01", duration: 7.5 },
            { date: "2026-10-02", duration: null },
            { date: "2026-10-03", duration: 8 },
        ],
        series: [{ key: "duration", label: "Sleep duration" }],
        showDots: true,
        valueFormatter: (value) => `${value} hours`,
    }
}
```

### SingleMeasurement

```tsx
{
    args: {
        label: "Temperature deviation",
        index: "date",
        data: [{ date: "2026-10-01", temperature: -0.3 }],
        series: [{ key: "temperature", label: "Temperature deviation" }],
        showDots: true,
        valueFormatter: (value) => `${value} °C`,
    }
}
```

### DatedSeries

```tsx
{
    args: {
        label: "Sleep duration",
        index: "date",
        data: nights,
        series: [{ key: "minutes", label: "Sleep duration" }],
        showDots: true,
        baseline: "data",
        valueFormatter: (value) => `${Math.round(value)} min`,
    },
    render: (args) => (<div style={{ width: 448 }}>
      <AnalyticsChart {...args}/>
    </div>)
}
```

### DatedSeriesOnPhone

```tsx
{
    args: {
        label: "Sleep duration",
        index: "date",
        data: nights,
        series: [{ key: "minutes", label: "Sleep duration" }],
        showDots: true,
        baseline: "data",
        valueFormatter: (value) => `${Math.round(value)} min`,
    },
    render: (args) => (<div style={{ width: 310 }}>
      <AnalyticsChart {...args}/>
    </div>)
}
```
