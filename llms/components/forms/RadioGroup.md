# RadioGroup

Story: @alexgorbatchev/shadcn/components/forms/RadioGroup
Source: src/components/stories/forms/RadioGroup.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/forms/RadioGroup.stories.tsx)

## Public imports

```tsx
import { RadioGroup, RadioGroupItem, Field, FieldContent, FieldLabel, FieldSet, FieldLegend, FieldDescription, FieldError, Button, DirectionProvider } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { SaveIcon, RotateCcwIcon } from "lucide-react";
import { useId, useState } from "react";
import type { ComponentProps, ReactElement } from "react";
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
RadioGroup
```

## Default args

```tsx
{ defaultValue: "daily", onValueChange: fn() }
```

## Default render

```tsx
(args) => {
    return (<FieldSet>
        <FieldLegend>Update frequency</FieldLegend>
        <RadioGroup aria-label="Update frequency" {...args}>
          <FrequencyOptions disabled={args.disabled}/>
        </RadioGroup>
      </FieldSet>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Weekly

```tsx
{
    args: { defaultValue: "weekly" }
}
```

### Unselected

```tsx
{
    args: { defaultValue: undefined }
}
```

### SelectedWithSpace

```tsx
{
    args: { defaultValue: undefined }
}
```

### Disabled

```tsx
{
    args: { disabled: true }
}
```

### ReadOnly

```tsx
{
    args: { readOnly: true }
}
```

### DisabledItem

```tsx
{
    render: function Render(args) {
        const id = useId();
        return (<FieldSet>
        <FieldLegend>Update frequency</FieldLegend>
        <RadioGroup {...args} aria-label="Update frequency">
          <Field orientation="horizontal">
            <RadioGroupItem value="daily" id={id + "-daily"}/>
            <FieldLabel htmlFor={id + "-daily"}>Daily</FieldLabel>
          </Field>
          <Field data-disabled orientation="horizontal">
            <RadioGroupItem value="weekly" id={id + "-weekly"} disabled/>
            <FieldLabel htmlFor={id + "-weekly"}>Weekly</FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <RadioGroupItem value="monthly" id={id + "-monthly"}/>
            <FieldLabel htmlFor={id + "-monthly"}>Monthly</FieldLabel>
          </Field>
        </RadioGroup>
      </FieldSet>);
    }
}
```

### Controlled

```tsx
{
    render: function Render(args) {
        const [value, setValue] = useState("daily");
        return (<FieldSet>
        <FieldLegend>Controlled frequency</FieldLegend>
        <RadioGroup {...args} aria-label="Controlled frequency" value={value} onValueChange={setValue}>
          <FrequencyOptions />
        </RadioGroup>
        <output aria-label="Frequency preference">{value}</output>
      </FieldSet>);
    }
}
```

### NativeGroupCallback

```tsx
{
    args: { disabled: true, className: (state) => (state.disabled ? "gap-6" : "gap-2") }
}
```

### NativeItemCallback

```tsx
{
    render: (args) => (<FieldSet>
      <FieldLegend>Update frequency</FieldLegend>
      <RadioGroup {...args} aria-label="Update frequency">
        <FrequencyOptions className={(state) => (state.checked ? "size-8" : "size-6")}/>
      </RadioGroup>
    </FieldSet>)
}
```

### NativeStyleCallback

```tsx
{
    render: (args) => (<FieldSet>
      <FieldLegend>Update frequency</FieldLegend>
      <RadioGroup {...args} aria-label="Update frequency">
        <FrequencyOptions style={(state) => ({ height: state.checked ? 32 : 24 })}/>
      </RadioGroup>
    </FieldSet>)
}
```

### CancelledChange

```tsx
{
    args: { onValueChange: (_value, details) => details.cancel() }
}
```

### NativeButton

```tsx
{
    render: (args) => (<FieldSet>
      <FieldLegend>Update frequency</FieldLegend>
      <RadioGroup {...args} aria-label="Update frequency">
        <FrequencyOptions nativeButton render={<button type="button"/>}/>
      </RadioGroup>
    </FieldSet>)
}
```

### RightToLeft

```tsx
{
    render: (args) => (<DirectionProvider direction="rtl">
      <FieldSet dir="rtl">
        <FieldLegend>Update frequency</FieldLegend>
        <RadioGroup {...args} aria-label="Update frequency">
          <FrequencyOptions />
        </RadioGroup>
      </FieldSet>
    </DirectionProvider>)
}
```

### RequiredForm

```tsx
{
    args: { defaultValue: undefined, required: true, name: "frequency" },
    render: function Render(args) {
        const [result, setResult] = useState("");
        const [value, setValue] = useState<string | null>(null);
        return (<form aria-label="Frequency form" onReset={() => {
                setValue(null);
                setResult("");
            }} onSubmit={(event) => {
                event.preventDefault();
                setResult(JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))));
            }}>
        <FieldSet>
          <FieldLegend>Update frequency</FieldLegend>
          <RadioGroup {...args} aria-label="Update frequency" value={value} onValueChange={setValue}>
            <FrequencyOptions />
          </RadioGroup>
          <div className="flex flex-wrap gap-2">
            <Button type="submit">
              <SaveIcon aria-hidden="true" data-icon="inline-start"/>
              Save frequency
            </Button>
            <Button type="reset" variant="outline">
              <RotateCcwIcon aria-hidden="true" data-icon="inline-start"/>
              Reset frequency
            </Button>
          </div>
          <SubmissionResult label="Saved frequency" value={result}/>
        </FieldSet>
      </form>);
    }
}
```

### ExternalFormAndRefs

```tsx
{
    args: { inputRef: fn(), ref: fn() },
    render: function Render(args) {
        const formId = useId();
        const [result, setResult] = useState("");
        return (<FieldSet>
        <FieldLegend>Update frequency</FieldLegend>
        <RadioGroup {...args} name="frequency" form={formId} aria-label="Update frequency">
          <FrequencyOptions />
        </RadioGroup>
        <form id={formId} className="flex flex-col items-start gap-3" aria-label="External frequency form" onSubmit={(event) => {
                event.preventDefault();
                setResult(JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))));
            }}>
          <Button type="submit">
            <SaveIcon aria-hidden="true" data-icon="inline-start"/>
            Save external frequency
          </Button>
          <SubmissionResult label="Saved external frequency" value={result}/>
        </form>
      </FieldSet>);
    }
}
```

### WithDescription

```tsx
{
    args: { defaultValue: "email" },
    render: function Render(args) {
        const id = useId();
        const isInvalid = Boolean(args["aria-invalid"]);
        return (<FieldSet className="w-80" aria-describedby={id + "-help"}>
        <FieldLegend id={id + "-legend"} variant="label">
          Notification delivery
        </FieldLegend>
        <FieldDescription id={id + "-help"}>Choose how to receive project updates.</FieldDescription>
        <RadioGroup {...args} aria-labelledby={id + "-legend"} aria-describedby={id + "-help"}>
          <Field orientation="horizontal" data-invalid={isInvalid}>
            <RadioGroupItem id={id + "-email"} value="email" aria-invalid={isInvalid} aria-describedby={id + "-email-help"} aria-errormessage={isInvalid ? id + "-error" : undefined}/>
            <FieldContent>
              <FieldLabel htmlFor={id + "-email"}>Email</FieldLabel>
              <FieldDescription id={id + "-email-help"}>Receive email updates.</FieldDescription>
            </FieldContent>
          </Field>
          <Field orientation="horizontal" data-invalid={isInvalid}>
            <RadioGroupItem id={id + "-sms"} value="sms" aria-invalid={isInvalid} aria-describedby={id + "-sms-help"} aria-errormessage={isInvalid ? id + "-error" : undefined}/>
            <FieldContent>
              <FieldLabel htmlFor={id + "-sms"}>Text message</FieldLabel>
              <FieldDescription id={id + "-sms-help"}>Receive mobile updates.</FieldDescription>
            </FieldContent>
          </Field>
        </RadioGroup>
        {isInvalid && <FieldError id={id + "-error"}>Choose an available delivery method.</FieldError>}
      </FieldSet>);
    }
}
```

### RightToLeftDescription

```tsx
{
    args: { defaultValue: "email" },
    render: function Render(args) {
        const id = useId();
        const isInvalid = Boolean(args["aria-invalid"]);
        return (<FieldSet className="w-80" aria-describedby={id + "-help"}>
        <FieldLegend id={id + "-legend"} variant="label">
          Notification delivery
        </FieldLegend>
        <FieldDescription id={id + "-help"}>Choose how to receive project updates.</FieldDescription>
        <RadioGroup {...args} aria-labelledby={id + "-legend"} aria-describedby={id + "-help"}>
          <Field orientation="horizontal" data-invalid={isInvalid}>
            <RadioGroupItem id={id + "-email"} value="email" aria-invalid={isInvalid} aria-describedby={id + "-email-help"} aria-errormessage={isInvalid ? id + "-error" : undefined}/>
            <FieldContent>
              <FieldLabel htmlFor={id + "-email"}>Email</FieldLabel>
              <FieldDescription id={id + "-email-help"}>Receive email updates.</FieldDescription>
            </FieldContent>
          </Field>
          <Field orientation="horizontal" data-invalid={isInvalid}>
            <RadioGroupItem id={id + "-sms"} value="sms" aria-invalid={isInvalid} aria-describedby={id + "-sms-help"} aria-errormessage={isInvalid ? id + "-error" : undefined}/>
            <FieldContent>
              <FieldLabel htmlFor={id + "-sms"}>Text message</FieldLabel>
              <FieldDescription id={id + "-sms-help"}>Receive mobile updates.</FieldDescription>
            </FieldContent>
          </Field>
        </RadioGroup>
        {isInvalid && <FieldError id={id + "-error"}>Choose an available delivery method.</FieldError>}
      </FieldSet>);
    },
    decorators: [
        (Story) => (<DirectionProvider direction="rtl">
        <div dir="rtl">
          <Story />
        </div>
      </DirectionProvider>),
    ]
}
```

### Invalid

```tsx
{
    args: { defaultValue: "email", "aria-invalid": true },
    render: function Render(args) {
        const id = useId();
        const isInvalid = Boolean(args["aria-invalid"]);
        return (<FieldSet className="w-80" aria-describedby={id + "-help"}>
        <FieldLegend id={id + "-legend"} variant="label">
          Notification delivery
        </FieldLegend>
        <FieldDescription id={id + "-help"}>Choose how to receive project updates.</FieldDescription>
        <RadioGroup {...args} aria-labelledby={id + "-legend"} aria-describedby={id + "-help"}>
          <Field orientation="horizontal" data-invalid={isInvalid}>
            <RadioGroupItem id={id + "-email"} value="email" aria-invalid={isInvalid} aria-describedby={id + "-email-help"} aria-errormessage={isInvalid ? id + "-error" : undefined}/>
            <FieldContent>
              <FieldLabel htmlFor={id + "-email"}>Email</FieldLabel>
              <FieldDescription id={id + "-email-help"}>Receive email updates.</FieldDescription>
            </FieldContent>
          </Field>
          <Field orientation="horizontal" data-invalid={isInvalid}>
            <RadioGroupItem id={id + "-sms"} value="sms" aria-invalid={isInvalid} aria-describedby={id + "-sms-help"} aria-errormessage={isInvalid ? id + "-error" : undefined}/>
            <FieldContent>
              <FieldLabel htmlFor={id + "-sms"}>Text message</FieldLabel>
              <FieldDescription id={id + "-sms-help"}>Receive mobile updates.</FieldDescription>
            </FieldContent>
          </Field>
        </RadioGroup>
        {isInvalid && <FieldError id={id + "-error"}>Choose an available delivery method.</FieldError>}
      </FieldSet>);
    }
}
```

### RightToLeftInvalid

```tsx
{
    args: { defaultValue: "email", "aria-invalid": true },
    render: function Render(args) {
        const id = useId();
        const isInvalid = Boolean(args["aria-invalid"]);
        return (<FieldSet className="w-80" aria-describedby={id + "-help"}>
        <FieldLegend id={id + "-legend"} variant="label">
          Notification delivery
        </FieldLegend>
        <FieldDescription id={id + "-help"}>Choose how to receive project updates.</FieldDescription>
        <RadioGroup {...args} aria-labelledby={id + "-legend"} aria-describedby={id + "-help"}>
          <Field orientation="horizontal" data-invalid={isInvalid}>
            <RadioGroupItem id={id + "-email"} value="email" aria-invalid={isInvalid} aria-describedby={id + "-email-help"} aria-errormessage={isInvalid ? id + "-error" : undefined}/>
            <FieldContent>
              <FieldLabel htmlFor={id + "-email"}>Email</FieldLabel>
              <FieldDescription id={id + "-email-help"}>Receive email updates.</FieldDescription>
            </FieldContent>
          </Field>
          <Field orientation="horizontal" data-invalid={isInvalid}>
            <RadioGroupItem id={id + "-sms"} value="sms" aria-invalid={isInvalid} aria-describedby={id + "-sms-help"} aria-errormessage={isInvalid ? id + "-error" : undefined}/>
            <FieldContent>
              <FieldLabel htmlFor={id + "-sms"}>Text message</FieldLabel>
              <FieldDescription id={id + "-sms-help"}>Receive mobile updates.</FieldDescription>
            </FieldContent>
          </Field>
        </RadioGroup>
        {isInvalid && <FieldError id={id + "-error"}>Choose an available delivery method.</FieldError>}
      </FieldSet>);
    },
    decorators: RightToLeftDescription.decorators
}
```
