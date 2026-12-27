# Chart

Story: @alexgorbatchev/shadcn/components/data-display/Chart
Source: src/components/stories/data-display/Chart.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/Chart.stories.tsx)

## Public imports

```tsx
import { type ChartConfig, ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@alexgorbatchev/shadcn/chart";
import { Button, ToggleGroup, ToggleGroupItem, useTheme, DirectionProvider, Card, CardContent, CardDescription, CardHeader, CardTitle } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useState } from "react";
import { Bar, BarChart, CartesianGrid, LabelList, Pie, PieChart, XAxis } from "recharts";
import { LaptopIcon, MoveHorizontalIcon, PaletteIcon } from "lucide-react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  children: ReactNode;
  config: ChartConfig;
  density?: Density;
  // A fixed height, such as `192` or `"12rem"`; the chart then fills the available width instead of keeping 16:9.
  height?: Property.Height<string | number>;
  initialDimension?: { width: number; height: number; };
}
```

## Default component

```tsx
ChartContainer
```

## Default args

```tsx
{ config, "aria-label": "Monthly visitors", className: "h-64 w-96" }
```

## Default render

```tsx
(args) => (<ChartContainer {...args}>
      <BarChart accessibilityLayer data={data}>
        <CartesianGrid vertical={false} orientation={args.dir === "rtl" ? "right" : "left"}/>
        <XAxis dataKey="month" reversed={args.dir === "rtl"}/>
        <ChartTooltip content={<ChartTooltipContent />} isAnimationActive={false}/>
        <ChartLegend content={<ChartLegendContent />}/>
        <Bar dataKey="desktop" fill="var(--color-desktop)" isAnimationActive={false}/>
        <Bar dataKey="mobile" fill="var(--color-mobile)" isAnimationActive={false}/>
      </BarChart>
    </ChartContainer>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### RightToLeft

```tsx
{
    args: { dir: "rtl" }
}
```

### LineIndicator

```tsx
{
    args: { config: { desktop: { label: "Workstations", color: "var(--primary)" } } },
    render: (args) => (<ChartContainer {...args}>
      <BarChart accessibilityLayer data={data}>
        <XAxis dataKey="month"/>
        <Bar dataKey="desktop" fill="var(--color-desktop)" isAnimationActive={false}/>
        <ChartTooltip content={<ChartTooltipContent indicator="line" labelFormatter={(label) => `Month: ${label}`}/>} isAnimationActive={false}/>
      </BarChart>
    </ChartContainer>)
}
```

### Formatted

```tsx
{
    render: (args) => (<ChartContainer {...args}>
      <BarChart accessibilityLayer data={data}>
        <Bar dataKey="desktop" fill="var(--color-desktop)" isAnimationActive={false}/>
        <ChartTooltip content={<ChartTooltipContent hideLabel hideIndicator formatter={(value, name) => <span>{`${name}: ${value} visitors`}</span>}/>} isAnimationActive={false}/>
      </BarChart>
    </ChartContainer>)
}
```

### Responsive

```tsx
{
    render: function Render(args) {
        const [isWide, setWide] = useState(false);
        return (<div className="flex flex-col items-start gap-4">
        <Button onClick={() => setWide(!isWide)}>
          <MoveHorizontalIcon aria-hidden="true" data-icon="inline-start"/>
          Resize chart
        </Button>
        <div className={isWide ? "w-96" : "w-64"}>
          <ChartContainer {...args} className="h-64 w-full">
            <BarChart accessibilityLayer data={data}>
              <Bar dataKey="desktop" fill="var(--color-desktop)" isAnimationActive={false}/>
            </BarChart>
          </ChartContainer>
        </div>
      </div>);
    }
}
```

### FixedHeight

```tsx
{
    args: { className: undefined, height: 192 },
    render: function Render(args) {
        const [isWide, setWide] = useState(false);
        return (<div className="flex flex-col items-start gap-4">
        <Button onClick={() => setWide(!isWide)}>
          <MoveHorizontalIcon aria-hidden="true" data-icon="inline-start"/>
          Resize chart
        </Button>
        <div className={isWide ? "w-96" : "w-64"}>
          <ChartContainer {...args}>
            <BarChart accessibilityLayer data={data}>
              <Bar dataKey="desktop" fill="var(--color-desktop)" isAnimationActive={false}/>
            </BarChart>
          </ChartContainer>
        </div>
      </div>);
    }
}
```

### ResponsiveGrid

```tsx
{
    render: (args) => (<div className="grid w-64">
      <ChartContainer {...args} className="h-64 w-full">
        <BarChart accessibilityLayer data={data}>
          <Bar dataKey="desktop" fill="var(--color-desktop)" isAnimationActive={false}/>
        </BarChart>
      </ChartContainer>
    </div>)
}
```

### ResponsiveGridRtl

```tsx
{
    render: (args) => (<div className="grid w-64">
      <ChartContainer {...args} className="h-64 w-full">
        <BarChart accessibilityLayer data={data}>
          <Bar dataKey="desktop" fill="var(--color-desktop)" isAnimationActive={false}/>
        </BarChart>
      </ChartContainer>
    </div>),
    args: { dir: "rtl" }
}
```

### ThemeColors

```tsx
{
    globals: { theme: "system" },
    args: {
        id: "visitor:charts",
        config: { desktop: { label: "Desktop", theme: { light: "var(--primary)", dark: "var(--success)" } } },
    },
    render: function Render(args) {
        const { resolvedTheme, setTheme } = useTheme();
        return (<div className="flex flex-col gap-4">
        <Button className="self-start" variant={resolvedTheme === "dark" ? "success" : "default"} onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
          <PaletteIcon aria-hidden="true" data-icon="inline-start"/>
          Switch chart palette
        </Button>
        <ChartContainer {...args}>
          <BarChart accessibilityLayer data={data}>
            <Bar dataKey="desktop" fill={`var(${CSS.escape(`--color-${Object.keys(args.config)[0]}`)})`} isAnimationActive={false}/>
          </BarChart>
        </ChartContainer>
      </div>);
    }
}
```

### EscapedIdentifiers

```tsx
{
    globals: { theme: "system" },
    args: {
        ...ThemeColors.args,
        id: 'visitor: daily[α] "desktop"',
        config: {
            "desk top:α": { label: "Desktop", theme: { light: "var(--primary)", dark: "var(--success)" } },
        },
    },
    render: function Render(args) {
        const { resolvedTheme, setTheme } = useTheme();
        return (<div className="flex flex-col gap-4">
        <Button className="self-start" variant={resolvedTheme === "dark" ? "success" : "default"} onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
          <PaletteIcon aria-hidden="true" data-icon="inline-start"/>
          Switch chart palette
        </Button>
        <ChartContainer {...args}>
          <BarChart accessibilityLayer data={data}>
            <Bar dataKey="desktop" fill={`var(${CSS.escape(`--color-${Object.keys(args.config)[0]}`)})`} isAnimationActive={false}/>
          </BarChart>
        </ChartContainer>
      </div>);
    }
}
```

### InteractiveLegend

```tsx
{
    args: { className: "h-64 w-full max-w-96" },
    render: function Render(args) {
        const [isHidden, setHidden] = useState(false);
        return (<ChartContainer {...args}>
        <BarChart accessibilityLayer data={data}>
          <XAxis dataKey="month" axisLine={false} tickLine={false}/>
          <Bar dataKey="desktop" fill="var(--color-desktop)" isAnimationActive={false} hide={isHidden}/>
          <ChartTooltip content={<ChartTooltipContent />} isAnimationActive={false}/>
          <ChartLegend content={<ChartLegendContent htmlProps={{ "aria-label": "Visible series" }}/>} onClick={() => setHidden(!isHidden)}/>
        </BarChart>
      </ChartContainer>);
    }
}
```

### DashedIndicator

```tsx
{
    args: { config: { desktop: { label: "Workstations", color: "var(--primary)" } } },
    render: (args) => (<ChartContainer {...args}>
      <BarChart accessibilityLayer data={data}>
        <XAxis dataKey="month"/>
        <Bar dataKey="desktop" fill="var(--color-desktop)" isAnimationActive={false}/>
        <ChartTooltip content={<ChartTooltipContent indicator="dashed" labelFormatter={(label) => `Month: ${label}`}/>} isAnimationActive={false}/>
      </BarChart>
    </ChartContainer>)
}
```

### IconLegend

```tsx
{
    args: { config: { desktop: { label: "Desktop", icon: LaptopIcon, color: "var(--primary)" }, mobile: config.mobile } }
}
```

### LabelOnly

```tsx
{
    args: { config: { desktop: { label: "Desktop" } } },
    render: (args) => (<ChartContainer {...args}>
      <BarChart accessibilityLayer data={data}>
        <XAxis dataKey="month"/>
        <Bar dataKey="desktop" fill="var(--primary)" isAnimationActive={false}/>
        <ChartTooltip content={<ChartTooltipContent hideIndicator htmlProps={{ "aria-label": "Visitor details" }}/>} isAnimationActive={false}/>
        <ChartLegend content={<ChartLegendContent hideIcon/>}/>
      </BarChart>
    </ChartContainer>)
}
```

### ValueOrder

```tsx
{
    render: (args) => (<ChartContainer {...args}>
      <BarChart accessibilityLayer data={data}>
        <XAxis dataKey="month"/>
        <Bar dataKey="desktop" fill="var(--color-desktop)" isAnimationActive={false}/>
        <Bar dataKey="mobile" fill="var(--color-mobile)" isAnimationActive={false}/>
        <ChartTooltip itemSorter="value" content={<ChartTooltipContent />} isAnimationActive={false}/>
      </BarChart>
    </ChartContainer>)
}
```

### PortalDensity

```tsx
{
    args: { density: "compact" },
    render: (args) => (<ChartContainer {...args}>
      <BarChart accessibilityLayer data={data}>
        <XAxis dataKey="month"/>
        <Bar dataKey="desktop" fill="var(--color-desktop)" isAnimationActive={false}/>
        <ChartTooltip portal={document.body} content={<ChartTooltipContent htmlProps={{ "aria-label": "Portal visitors" }}/>} isAnimationActive={false}/>
      </BarChart>
    </ChartContainer>)
}
```

### CustomKeys

```tsx
{
    args: {
        config: {
            visitors: { label: "Total Visitors" },
            chrome: { label: "Chrome", color: "var(--primary)" },
            safari: { label: "Safari", color: "var(--success)" },
        },
    },
    render: (args) => (<ChartContainer {...args}>
      <BarChart accessibilityLayer data={fixture_chartBrowsers}>
        <XAxis dataKey="browser" reversed={args.dir === "rtl"}/>
        <Bar dataKey="visitors" isAnimationActive={false}/>
        <ChartTooltip content={<ChartTooltipContent labelKey="visitors" nameKey="browser"/>} isAnimationActive={false}/>
      </BarChart>
    </ChartContainer>)
}
```

### CustomKeysRtl

```tsx
{
    args: { ...CustomKeys.args, dir: "rtl" },
    render: (args) => (<ChartContainer {...args}>
      <BarChart accessibilityLayer data={fixture_chartBrowsers}>
        <XAxis dataKey="browser" reversed={args.dir === "rtl"}/>
        <Bar dataKey="visitors" isAnimationActive={false}/>
        <ChartTooltip content={<ChartTooltipContent labelKey="visitors" nameKey="browser"/>} isAnimationActive={false}/>
      </BarChart>
    </ChartContainer>)
}
```

### CustomLegendKeys

```tsx
{
    args: {
        config: {
            visitors: { label: "Total Visitors" },
            chrome: { label: "Chrome", color: "var(--primary)" },
            safari: { label: "Safari", color: "var(--success)" },
        },
    },
    render: (args) => (<ChartContainer {...args}>
      <PieChart accessibilityLayer>
        <Pie data={fixture_chartBrowsers} dataKey="visitors" nameKey="browser" isAnimationActive={false}/>
        <ChartTooltip content={<ChartTooltipContent labelKey="visitors" nameKey="browser"/>} isAnimationActive={false}/>
        <ChartLegend content={<ChartLegendContent nameKey="browser"/>}/>
      </PieChart>
    </ChartContainer>)
}
```

### CustomLegendKeysRtl

```tsx
{
    args: { ...CustomKeys.args, dir: "rtl" },
    render: (args) => (<ChartContainer {...args}>
      <PieChart accessibilityLayer>
        <Pie data={fixture_chartBrowsers} dataKey="visitors" nameKey="browser" isAnimationActive={false}/>
        <ChartTooltip content={<ChartTooltipContent labelKey="visitors" nameKey="browser"/>} isAnimationActive={false}/>
        <ChartLegend content={<ChartLegendContent nameKey="browser"/>}/>
      </PieChart>
    </ChartContainer>)
}
```

### InteractiveSeries

```tsx
{
    args: { className: "h-64 w-full" },
    render: function Render(args) {
        const [activeSeries, setActiveSeries] = useState<"desktop" | "mobile">("desktop");
        return (<Card dir={args.dir} className="w-96 max-w-full">
        <CardHeader>
          <CardTitle>Visitor overview</CardTitle>
          <CardDescription>Choose a series to inspect monthly visitors.</CardDescription>
          <ToggleGroup aria-label="Series" required variant="outline" value={[activeSeries]} onValueChange={([next]) => setActiveSeries(next === "mobile" ? "mobile" : "desktop")}>
            <ToggleGroupItem value="desktop">
              Desktop {data.reduce((total, item) => total + item.desktop, 0)}
            </ToggleGroupItem>
            <ToggleGroupItem value="mobile">
              Mobile {data.reduce((total, item) => total + item.mobile, 0)}
            </ToggleGroupItem>
          </ToggleGroup>
        </CardHeader>
        <CardContent>
          <ChartContainer {...args}>
            <BarChart accessibilityLayer data={data}>
              <CartesianGrid vertical={false} orientation={args.dir === "rtl" ? "right" : "left"}/>
              <XAxis dataKey="month" reversed={args.dir === "rtl"}/>
              <Bar dataKey={activeSeries} fill={`var(--color-${activeSeries})`} isAnimationActive={false}/>
              <ChartTooltip content={<ChartTooltipContent />} isAnimationActive={false}/>
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>);
    }
}
```

### InteractiveSeriesRtl

```tsx
{
    args: { ...InteractiveSeries.args, dir: "rtl" },
    render: function Render(args) {
        const [activeSeries, setActiveSeries] = useState<"desktop" | "mobile">("desktop");
        return (<Card dir={args.dir} className="w-96 max-w-full">
        <CardHeader>
          <CardTitle>Visitor overview</CardTitle>
          <CardDescription>Choose a series to inspect monthly visitors.</CardDescription>
          <ToggleGroup aria-label="Series" required variant="outline" value={[activeSeries]} onValueChange={([next]) => setActiveSeries(next === "mobile" ? "mobile" : "desktop")}>
            <ToggleGroupItem value="desktop">
              Desktop {data.reduce((total, item) => total + item.desktop, 0)}
            </ToggleGroupItem>
            <ToggleGroupItem value="mobile">
              Mobile {data.reduce((total, item) => total + item.mobile, 0)}
            </ToggleGroupItem>
          </ToggleGroup>
        </CardHeader>
        <CardContent>
          <ChartContainer {...args}>
            <BarChart accessibilityLayer data={data}>
              <CartesianGrid vertical={false} orientation={args.dir === "rtl" ? "right" : "left"}/>
              <XAxis dataKey="month" reversed={args.dir === "rtl"}/>
              <Bar dataKey={activeSeries} fill={`var(--color-${activeSeries})`} isAnimationActive={false}/>
              <ChartTooltip content={<ChartTooltipContent />} isAnimationActive={false}/>
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>);
    }
}
```

### PortalDirection

```tsx
{
    args: { density: "compact", dir: "rtl" },
    render: (args) => (<ChartContainer {...args}>
      <BarChart accessibilityLayer data={data}>
        <XAxis dataKey="month"/>
        <Bar dataKey="desktop" fill="var(--color-desktop)" isAnimationActive={false}/>
        <ChartTooltip portal={document.body} content={<ChartTooltipContent htmlProps={{ "aria-label": "Portal visitors" }}/>} isAnimationActive={false}/>
      </BarChart>
    </ChartContainer>)
}
```

### InheritedPortalDirection

```tsx
{
    args: { density: "compact" },
    render: (args) => (<DirectionProvider direction="rtl">
      <ChartContainer {...args}>
        <BarChart accessibilityLayer data={data}>
          <Bar dataKey="desktop" fill="var(--color-desktop)" isAnimationActive={false}/>
          <ChartTooltip portal={document.body} content={<ChartTooltipContent htmlProps={{ "aria-label": "Portal visitors" }}/>} isAnimationActive={false}/>
        </BarChart>
      </ChartContainer>
    </DirectionProvider>)
}
```

### PortalLegendDirection

```tsx
{
    args: { dir: "rtl", density: "compact" },
    render: function Render(args) {
        const [selected, setSelected] = useState("No series selected");
        const [legendSlot, setLegendSlot] = useState<HTMLDivElement | null>(null);
        return (<div className="flex flex-col gap-4">
        <ChartContainer {...args}>
          <BarChart accessibilityLayer data={data}>
            <Bar dataKey="desktop" fill="var(--color-desktop)" isAnimationActive={false}/>
            {legendSlot && (<ChartLegend portal={legendSlot} content={<ChartLegendContent htmlProps={{ "aria-label": "Portal legend" }}/>} onClick={(item) => setSelected(String(item.dataKey))}/>)}
          </BarChart>
        </ChartContainer>
        <div ref={setLegendSlot}/>
        <output aria-label="Selected series">{selected}</output>
      </div>);
    }
}
```

### TooltipDirectionOverride

```tsx
{
    args: { density: "compact", dir: "rtl" },
    render: (args) => (<ChartContainer {...args}>
      <BarChart accessibilityLayer data={data}>
        <Bar dataKey="desktop" fill="var(--color-desktop)" isAnimationActive={false}/>
        <ChartTooltip portal={document.body} content={<ChartTooltipContent htmlProps={{ dir: "ltr", "aria-label": "LTR details" }}/>} isAnimationActive={false}/>
      </BarChart>
    </ChartContainer>)
}
```

### ValueLabels

```tsx
{
    render: (args) => (<ChartContainer {...args}>
      <BarChart accessibilityLayer data={data} margin={{ top: 20 }}>
        <XAxis dataKey="month" reversed={args.dir === "rtl"}/>
        <Bar dataKey="desktop" fill="var(--color-desktop)" isAnimationActive={false}>
          <LabelList dataKey="desktop" position="top" fill="var(--color-desktop)"/>
        </Bar>
      </BarChart>
    </ChartContainer>)
}
```

### ValueLabelsRtl

```tsx
{
    render: (args) => (<ChartContainer {...args}>
      <BarChart accessibilityLayer data={data} margin={{ top: 20 }}>
        <XAxis dataKey="month" reversed={args.dir === "rtl"}/>
        <Bar dataKey="desktop" fill="var(--color-desktop)" isAnimationActive={false}>
          <LabelList dataKey="desktop" position="top" fill="var(--color-desktop)"/>
        </Bar>
      </BarChart>
    </ChartContainer>),
    args: { dir: "rtl" }
}
```

### HiddenLabel

```tsx
{
    render: (args) => (<ChartContainer {...args}>
      <BarChart accessibilityLayer data={data}>
        <Bar dataKey="desktop" fill="var(--color-desktop)" isAnimationActive={false}/>
        <ChartTooltip content={<ChartTooltipContent hideLabel/>} isAnimationActive={false}/>
      </BarChart>
    </ChartContainer>)
}
```

### InitialTooltip

```tsx
{
    render: (args) => (<ChartContainer {...args}>
      <BarChart accessibilityLayer data={data}>
        <Bar dataKey="desktop" fill="var(--color-desktop)" isAnimationActive={false}/>
        <XAxis dataKey="month"/>
        <ChartTooltip defaultIndex={1} content={<ChartTooltipContent />} isAnimationActive={false}/>
      </BarChart>
    </ChartContainer>)
}
```
