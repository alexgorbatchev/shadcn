# NumberField

Story: @alexgorbatchev/shadcn/components/forms/NumberField
Source: src/components/stories/forms/NumberField.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/forms/NumberField.stories.tsx)

## Public imports

```tsx
import { NumberField, NumberFieldGroup, NumberFieldInput, NumberFieldIncrement, NumberFieldDecrement, NumberFieldScrubArea, NumberFieldScrubAreaCursor, Field, FieldLabel, Button } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { ScalingIcon } from "lucide-react";
import { useState, type ReactElement } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  analytics?: false | IAnalyticsOptions;
  density?: Density;
}
```

## Default component

```tsx
NumberField
```

## Default args

```tsx
{ defaultValue: 2, min: 0, max: 5, onValueChange: fn() }
```

## Default render

```tsx
(args) => (<Field data-disabled={args.disabled || undefined}>
      <FieldLabel htmlFor="quantity">Quantity</FieldLabel>
      <NumberField {...args} id="quantity">
        <NumberFieldGroup>
          <NumberFieldDecrement aria-label="Decrease quantity"/>
          <NumberFieldInput />
          <NumberFieldIncrement aria-label="Increase quantity"/>
        </NumberFieldGroup>
      </NumberField>
    </Field>)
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

### Formatted

```tsx
{
    args: { defaultValue: 2.5, max: 100, step: 0.5, format: { style: "currency", currency: "USD" }, locale: "en-US" }
}
```

### DensityAndScrub

```tsx
{
    render: () => <DensityExample />
}
```

### NativeStateCallbacks

```tsx
{
    render: (args) => (<NumberField {...args} className={() => "gap-2"}>
      <NumberFieldScrubArea className={() => "font-medium"}>Quantity</NumberFieldScrubArea>
      <NumberFieldGroup className={() => "border-input"}>
        <NumberFieldDecrement className={() => "font-medium"} aria-label="Decrease"/>
        <NumberFieldInput className={() => "text-center"} aria-label="Quantity" style={(state) => ({ opacity: state.disabled ? 0.5 : 1 })}/>
        <NumberFieldIncrement className={() => "font-medium"} aria-label="Increase"/>
      </NumberFieldGroup>
    </NumberField>)
}
```
