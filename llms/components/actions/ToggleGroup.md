# ToggleGroup

Story: @alexgorbatchev/shadcn/components/actions/ToggleGroup
Source: src/components/stories/actions/ToggleGroup.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/actions/ToggleGroup.stories.tsx)

## Public imports

```tsx
import { ToggleGroup, ToggleGroupItem, DirectionProvider, Field, FieldLabel, FieldDescription, Button } from "@alexgorbatchev/shadcn";
import { AnalyticsProvider } from "@alexgorbatchev/shadcn/analytics";
```

## Supporting imports

```tsx
import { useState } from "react";
import { CheckIcon } from "lucide-react";
```

## React example

```tsx
import { ToggleGroup, ToggleGroupItem } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <ToggleGroup aria-label="Text formatting" defaultValue={["bold"]}>
      <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
      <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
      <ToggleGroupItem value="underline" disabled>
        Underline
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  analytics?: false | IAnalyticsOptions;
  // The pressed state of the toggle group represented by an array of
  // the values of all pressed toggle buttons.
  // This is the uncontrolled counterpart of `value`.
  defaultValue?: readonly string[] | [string];
  density?: Density;
  // The inline padding of each item. Use `tight` for short labels in a narrow parent that the usual padding overflows.
  itemPadding?: "default" | "tight";
  // Fill the parent width and distribute horizontal items equally. An item with a longer label takes the width it needs.
  layout?: "content" | "fill";
  // When `false` only one item in the group can be pressed. If any item in
  // the group becomes pressed, the others will become unpressed.
  // When `true` multiple items can be pressed.
  multiple?: boolean;
  // Keep one toggle pressed. Supply exactly one initial value.
  required?: boolean;
  size?: "default" | "sm" | "lg" | "icon" | "icon-sm" | null;
  spacing?: number;
  // The pressed state of the toggle group represented by an array of
  // the values of all pressed toggle buttons.
  // This is the controlled counterpart of `defaultValue`.
  value?: readonly string[] | [string];
  variant?: "default" | "outline" | null;
}
```

## Default component

```tsx
ToggleGroup
```

## Story controls

```tsx
{
    variant: { control: "select", options: ["default", "outline"] },
    orientation: { control: "select", options: ["horizontal", "vertical"] },
    spacing: { control: "number" },
    layout: { control: "select", options: ["content", "fill"] },
    itemPadding: { control: "select", options: ["default", "tight"] },
}
```

## Default args

```tsx
{ "aria-label": "Text formatting", defaultValue: ["bold"], onValueChange: fn() }
```

## Default render

```tsx
(args) => (<ToggleGroup {...args}>
      <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
      <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
      <ToggleGroupItem value="underline" disabled>
        Underline
      </ToggleGroupItem>
    </ToggleGroup>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Single

```tsx
{}
```

### RequiredSingle

```tsx
{
    args: { required: true, defaultValue: ["bold"], variant: "outline", analytics: { id: "required-format" } },
    beforeEach: () => {
        trackRequiredChange.mockClear();
    },
    decorators: [
        (Story) => (<AnalyticsProvider transport={{ track: trackRequiredChange }}>
        <Story />
      </AnalyticsProvider>),
    ]
}
```

### RequiredControlled

```tsx
{
    args: { variant: "outline" },
    beforeEach: () => {
        submitRequiredForm.mockClear();
    },
    render: function Render(args) {
        const [value, setValue] = useState<[
            string
        ]>(["bold"]);
        return (<form className="flex flex-col items-start gap-3" onSubmit={(event) => {
                event.preventDefault();
                submitRequiredForm(value);
            }}>
        <ToggleGroup {...args} required multiple={false} value={value} defaultValue={undefined} onValueChange={(values, details) => {
                const next = values[0];
                if (next !== undefined)
                    setValue([next]);
                args.onValueChange?.(values, details);
            }}>
          <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
          <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
        </ToggleGroup>
        <Button type="submit">
          <CheckIcon aria-hidden="true" data-icon="inline-start"/>
          Apply formatting
        </Button>
      </form>);
    }
}
```

### Multiple

```tsx
{
    args: { multiple: true }
}
```

### JoinedOutline

```tsx
{
    args: { spacing: 0, variant: "outline", size: "sm" }
}
```

### Fill

```tsx
{
    args: { layout: "fill", spacing: 0, variant: "outline", size: "sm" },
    decorators: [
        (Story) => (<div style={{ width: 360, maxWidth: "100%" }}>
        <Story />
      </div>),
    ]
}
```

### FillFittedParent

```tsx
{
    args: { layout: "fill", variant: "outline", defaultValue: ["all"] },
    render: (args) => (<div className="w-fit">
      <ToggleGroup {...args}>
        <ToggleGroupItem value="all">All</ToggleGroupItem>
        <ToggleGroupItem value="disabled">Disabled accounts</ToggleGroupItem>
      </ToggleGroup>
    </div>)
}
```

### FillLongLabel

```tsx
{
    args: { layout: "fill", variant: "outline", defaultValue: ["all"] },
    render: (args) => (<div className="w-72">
      <ToggleGroup {...args}>
        <ToggleGroupItem value="all">All</ToggleGroupItem>
        <ToggleGroupItem value="active">Active</ToggleGroupItem>
        <ToggleGroupItem value="disabled">Disabled accounts</ToggleGroupItem>
      </ToggleGroup>
    </div>)
}
```

### FillTightPadding

```tsx
{
    args: { layout: "fill", itemPadding: "tight", spacing: 0, variant: "outline", size: "sm", defaultValue: ["4"] },
    render: (args) => (<div style={{ width: 125 }}>
      <ToggleGroup {...args}>
        {["1", "4", "8", "16", "32"].map((step) => (<ToggleGroupItem key={step} value={step}>
            {step}
          </ToggleGroupItem>))}
      </ToggleGroup>
    </div>)
}
```

### FillVertical

```tsx
{
    args: { ...Fill.args, orientation: "vertical" },
    decorators: [
        (Story) => (<div style={{ width: 360, maxWidth: "100%" }}>
        <Story />
      </div>),
    ]
}
```

### Vertical

```tsx
{
    args: { orientation: "vertical", size: "lg" }
}
```

### StateCallback

```tsx
{
    args: { className: fn(() => ""), style: fn(() => ({ gap: "8px" })) }
}
```

### JoinedVertical

```tsx
{
    args: { orientation: "vertical", spacing: 0, variant: "outline" }
}
```

### Spacing

```tsx
{
    args: { spacing: 4, variant: "outline" }
}
```

### Disabled

```tsx
{
    args: { disabled: true }
}
```

### Custom

```tsx
{
    render: function Render() {
        const [weight, setWeight] = useState("normal");
        return (<Field>
        <FieldLabel id="font-weight-label">Font weight</FieldLabel>
        <ToggleGroup aria-labelledby="font-weight-label" value={[weight]} onValueChange={(value) => setWeight(value[0] ?? "normal")} variant="outline" spacing={2} size="lg">
          <ToggleGroupItem value="light" aria-label="Light" className="flex size-16 flex-col">
            <span>Aa</span>
            <span>Light</span>
          </ToggleGroupItem>
          <ToggleGroupItem value="normal" aria-label="Normal" className="flex size-16 flex-col">
            <span>Aa</span>
            <span>Normal</span>
          </ToggleGroupItem>
          <ToggleGroupItem value="bold" aria-label="Bold" className="flex size-16 flex-col">
            <span>Aa</span>
            <span>Bold</span>
          </ToggleGroupItem>
        </ToggleGroup>
        <FieldDescription>Selected weight: {weight}</FieldDescription>
      </Field>);
    }
}
```

### RightToLeft

```tsx
{
    args: { spacing: 0, variant: "outline" },
    render: (args) => (<DirectionProvider direction="rtl">
      <ToggleGroup {...args} dir="rtl">
        <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
        <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
        <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
      </ToggleGroup>
    </DirectionProvider>)
}
```

### WrapsWhenNarrow

```tsx
{
    args: { multiple: true, variant: "outline", spacing: 2, defaultValue: ["email"] },
    render: (args) => (<div data-testid="narrow-toggle-container" className="w-44">
      <ToggleGroup {...args}>
        <ToggleGroupItem value="email">Email</ToggleGroupItem>
        <ToggleGroupItem value="chat">Chat</ToggleGroupItem>
        <ToggleGroupItem value="phone">Phone</ToggleGroupItem>
        <ToggleGroupItem value="forum">Forum</ToggleGroupItem>
      </ToggleGroup>
    </div>)
}
```
