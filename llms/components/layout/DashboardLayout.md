# DashboardLayout

Story: @alexgorbatchev/shadcn/components/layout/DashboardLayout
Source: src/components/stories/layout/DashboardLayout.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/layout/DashboardLayout.stories.tsx)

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
  actions?: ReactNode;
  density?: Density;
  description?: ReactNode;
  filters?: ReactNode;
  footer?: ReactNode;
  header?: ReactNode;
  sidebar?: ReactNode;
  stats?: readonly DashboardStat[];
  title?: string;
  variant?: "default" | "split";
}
```

## Default component

```tsx
DashboardLayout
```

## Story controls

```tsx
{
    actions: { control: false },
    children: { control: false },
    footer: { control: false },
    header: { control: false },
    sidebar: { control: false },
}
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
        {
            id: "revenue",
            label: "Revenue",
            value: formatRevenue(FEBRUARY_REVENUE),
            change: "+12%",
            changeIntent: "positive",
        },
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
            { month: "Jan", value: 22000 },
            { month: "Feb", value: FEBRUARY_REVENUE },
        ]} index="month" series={[{ key: "value", label: "Revenue", type: "area" }]} valueFormatter={formatRevenue}/>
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

### Split

```tsx
{
    args: {
        variant: "split",
        title: "Import records",
        actions: undefined,
        description: "Choose a file to import.",
        stats: [],
        children: (<section aria-label="Import options" className="border-y border-border py-panel">
        <h2>Import options</h2>
        <p>Review the file before saving its records.</p>
      </section>),
        sidebar: (<aside aria-label="Import activity" className="border-y border-border py-panel">
        <h2>Import activity</h2>
        <p>No imports yet.</p>
      </aside>),
    }
}
```

### SplitMobile

```tsx
{
    args: {
        variant: "split",
        title: "Import records",
        actions: undefined,
        description: "Choose a file to import.",
        stats: [],
        children: (<section aria-label="Import options" className="border-y border-border py-panel">
        <h2>Import options</h2>
        <p>Review the file before saving its records.</p>
      </section>),
        sidebar: (<aside aria-label="Import activity" className="border-y border-border py-panel">
        <h2>Import activity</h2>
        <p>No imports yet.</p>
      </aside>),
    },
    globals: { viewport: { value: "phone", isRotated: false } }
}
```
