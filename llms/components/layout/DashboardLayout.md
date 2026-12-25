# DashboardLayout

Story: @alexgorbatchev/shadcn/components/layout/DashboardLayout
Source: src/components/stories/layout/DashboardLayout.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/layout/DashboardLayout.stories.tsx)

## Public imports

```tsx
import { DashboardLayout, Card, CardHeader, CardTitle, CardContent, Button, BarList } from "@alexgorbatchev/shadcn";
import { AnalyticsChart } from "@alexgorbatchev/shadcn/chart";
```

## Supporting imports

```tsx
import { DownloadIcon } from "lucide-react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  children: ReactNode;
  stats: readonly DashboardStat[];
  title: string;
  actions?: ReactNode;
  density?: Density;
  description?: ReactNode;
  filters?: ReactNode;
  footer?: ReactNode;
}
```

## Default component

```tsx
DashboardLayout
```

## Default args

```tsx
{
    title: "Overview",
    description: "Your workspace at a glance.",
    actions: (<Button onClick={exportReport}>
        <DownloadIcon data-icon="inline-start"/>
        Export report
      </Button>),
    stats: [
        { id: "revenue", label: "Revenue", value: "$24,580", change: "+12%", changeIntent: "positive" },
        { id: "customers", label: "Customers", value: "1,240", change: "+8%", changeIntent: "positive" },
        { id: "churn", label: "Churn", value: "2.1%", change: "-0.4%", changeIntent: "positive" },
        { id: "uptime", label: "Uptime", value: "99.99%" },
    ],
    children: (<div className="grid min-w-0 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <AnalyticsChart label="Monthly revenue" data={[
            { month: "Jan", value: 10 },
            { month: "Feb", value: 20 },
        ]} index="month" series={[{ key: "value", label: "Revenue", type: "area" }]}/>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Top channels</CardTitle>
          </CardHeader>
          <CardContent>
            <BarList label="Channels" items={[
            { id: "direct", label: "Direct", value: 300 },
            { id: "search", label: "Search", value: 180 },
        ]}/>
          </CardContent>
        </Card>
      </div>),
    footer: <p className="text-sm text-muted-foreground">Updated just now</p>,
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### EmptyStats

```tsx
{
    args: { stats: [], description: undefined, actions: undefined, footer: undefined }
}
```
