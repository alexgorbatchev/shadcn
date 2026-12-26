# Slider

Story: @alexgorbatchev/shadcn/components/forms/Slider
Source: src/components/stories/forms/Slider.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/forms/Slider.stories.tsx)

## Public imports

```tsx
import { Slider, DensityProvider, DirectionProvider, Button, Field, FieldGroup, FieldTitle } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useState } from "react";
import { BanIcon, RotateCcwIcon, SaveIcon } from "lucide-react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  analytics?: false | IAnalyticsOptions;
  density?: Density;
  // Visually distinguishes an unset/unanswered slider from one explicitly set to its minimum.
  indeterminate?: boolean;
}
```

## Default component

```tsx
Slider
```

## Default args

```tsx
{
    defaultValue: 50,
    min: 0,
    max: 100,
    step: 1,
    getAriaLabel: () => "Volume",
    onValueChange: fn(),
    onValueCommitted: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Densities

```tsx
{
    render: (args) => (<div className="grid gap-4">
      {(["compact", "comfortable", "desktop", "touch"] as const).map((density) => (<DensityProvider key={density} density={density}>
          <span className="capitalize">{density}</span>
          <Slider {...args} getAriaLabel={() => density}/>
        </DensityProvider>))}
    </div>)
}
```

### Range

```tsx
{
    args: { defaultValue: [25, 75], getAriaLabel: (index) => (index === 0 ? "Minimum volume" : "Maximum volume") }
}
```

### Disabled

```tsx
{
    args: { disabled: true }
}
```

### Stepped

```tsx
{
    args: { step: 10, largeStep: 20 }
}
```

### Vertical

```tsx
{
    args: { orientation: "vertical", className: "h-48 w-fit", density: "touch" }
}
```

### NativeCallbacks

```tsx
{
    args: { className: (state) => (state.disabled ? "h-12" : "h-8") },
    render: function Render(args) {
        const [isDisabled, setIsDisabled] = useState(false);
        return (<Field>
        <Slider {...args} disabled={isDisabled}/>
        <Button onClick={() => setIsDisabled(true)}>
          <BanIcon data-icon="inline-start"/>
          Disable slider
        </Button>
      </Field>);
    }
}
```

### Controlled

```tsx
{
    render: function Render(args) {
        const [value, setValue] = useState(30);
        return (<Field>
        <Slider<number> {...args} defaultValue={undefined} value={value} onValueChange={setValue}/>
        <output aria-label="Current volume">{value}</output>
      </Field>);
    }
}
```

### ControlledRange

```tsx
{
    render: function Render(args) {
        const [value, setValue] = useState<number[]>([20, 80]);
        return (<Field>
        <Slider<number[]> {...args} defaultValue={undefined} value={value} onValueChange={setValue} getAriaLabel={(index) => (index === 0 ? "Low" : "High")}/>
        <output aria-label="Current range">{value.join(", ")}</output>
      </Field>);
    }
}
```

### CancelledChange

```tsx
{
    args: { onValueChange: fn((_value, eventDetails) => eventDetails.cancel()) }
}
```

### MinimumGap

```tsx
{
    args: { ...Range.args, minStepsBetweenValues: 5, thumbCollisionBehavior: "none" }
}
```

### DecimalValues

```tsx
{
    args: { defaultValue: 0.5, min: 0, max: 1, step: 0.1, getAriaValueText: (_formatted, value) => value + " units" }
}
```

### MultipleThumbs

```tsx
{
    args: { defaultValue: [20, 50, 80], getAriaLabel: (index) => ["Low", "Mid", "High"][index] ?? "Volume" }
}
```

### RTL

```tsx
{
    render: (args) => (<DirectionProvider direction="rtl">
      <div dir="rtl">
        <Slider {...args}/>
      </div>
    </DirectionProvider>)
}
```

### NativeRenderAndRef

```tsx
{
    args: { render: <section aria-label="Native slider"/>, ref: fn() }
}
```

### DefaultMinimum

```tsx
{
    args: { defaultValue: undefined, min: 10, max: 30 }
}
```

### FormSubmissionAndReset

```tsx
{
    render: function Render() {
        const [volume, setVolume] = useState(30);
        const [range, setRange] = useState<number[]>([20, 80]);
        const [result, setResult] = useState("");
        return (<form aria-label="Slider form" onReset={() => {
                setVolume(30);
                setRange([20, 80]);
            }} onSubmit={(event) => {
                event.preventDefault();
                const data = new FormData(event.currentTarget);
                setResult(JSON.stringify({ volume: data.get("volume"), range: data.getAll("range"), omitted: data.get("omitted") }));
            }}>
        <FieldGroup>
          <Field>
            <FieldTitle>Volume</FieldTitle>
            <Slider<number> name="volume" value={volume} onValueChange={setVolume} getAriaLabel={() => "Volume"}/>
          </Field>
          <Field>
            <FieldTitle>Volume range</FieldTitle>
            <Slider<number[]> name="range" value={range} onValueChange={setRange} getAriaLabel={(index) => (index === 0 ? "Volume range minimum" : "Volume range maximum")}/>
          </Field>
          <Field data-disabled>
            <FieldTitle>Disabled volume</FieldTitle>
            <Slider name="omitted" disabled defaultValue={99} getAriaLabel={() => "Disabled volume"}/>
          </Field>
          <div className="flex flex-wrap gap-2">
            <Button type="submit">
              <SaveIcon data-icon="inline-start"/>
              Save sliders
            </Button>
            <Button type="reset" variant="outline">
              <RotateCcwIcon data-icon="inline-start"/>
              Reset sliders
            </Button>
          </div>
          <output className="wrap-anywhere font-mono text-sm" aria-label="Saved sliders">
            {result}
          </output>
        </FieldGroup>
      </form>);
    }
}
```

### FormattedValues

```tsx
{
    args: { defaultValue: 0.5, min: 0, max: 1, step: 0.1, locale: "en-US", format: { style: "percent" } }
}
```

### ReadonlyArrayValue

```tsx
{
    render: function Render() {
        const [value, setValue] = useState<readonly number[]>([20, 80]);
        return (<Field>
        <Slider<readonly number[]> value={value} onValueChange={setValue} getAriaLabel={(index) => (index === 0 ? "Readonly low" : "Readonly high")}/>
        <output aria-label="Readonly range">{value.join(", ")}</output>
      </Field>);
    }
}
```

### Indeterminate

```tsx
{
    args: { indeterminate: true, defaultValue: 0, getAriaValueText: () => "Not answered" }
}
```
