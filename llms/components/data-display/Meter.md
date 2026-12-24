# Meter

Story: @alexgorbatchev/shadcn/components/data-display/Meter
Source: src/components/stories/data-display/Meter.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/Meter.stories.tsx)

## Public imports

```tsx
import { Meter, MeterLabel, MeterValue, MeterTrack, MeterIndicator, Button } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { PlusIcon } from "lucide-react";
import { useState, type ReactElement } from "react";
```

## Default component

```tsx
Meter
```

## Default args

```tsx
{ value: 25 }
```

## Default render

```tsx
() => <StorageExample />
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Formatted

```tsx
{
    render: (args) => (<Meter {...args} min={0} max={1000} value={500} locale="en-US" format={{ style: "unit", unit: "gigabyte" }}>
      <MeterLabel>Disk capacity</MeterLabel>
      <MeterValue />
      <MeterTrack>
        <MeterIndicator />
      </MeterTrack>
    </Meter>)
}
```

### NativeStateCallbacks

```tsx
{
    render: () => (<Meter value={30} className={() => "font-medium"} style={() => ({ opacity: 0.9 })}>
      <MeterLabel className={() => "font-medium"}>Queue capacity</MeterLabel>
      <MeterValue className={() => "font-medium"}/>
      <MeterTrack className={() => "h-2"}>
        <MeterIndicator className={() => "bg-primary"}/>
      </MeterTrack>
    </Meter>)
}
```

### Destructive

```tsx
{
    args: { value: 100, tone: "destructive" },
    render: (args) => (<Meter {...args}>
      <MeterLabel>Destination has insufficient space</MeterLabel>
      <MeterValue />
      <MeterTrack>
        <MeterIndicator />
      </MeterTrack>
    </Meter>)
}
```
