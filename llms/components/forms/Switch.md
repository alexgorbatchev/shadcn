# Switch

Story: @alexgorbatchev/shadcn/components/forms/Switch
Source: src/components/stories/forms/Switch.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/forms/Switch.stories.tsx)

## Public imports

```tsx
import { Switch, Field, FieldContent, FieldLabel, FieldDescription, FieldError, FieldGroup, Button, DirectionProvider } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { RotateCcwIcon, SaveIcon } from "lucide-react";
import { useId, useState } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  analytics?: false | IAnalyticsOptions;
  density?: Density;
  // Visually distinguishes an unset/unanswered switch from an explicit Off choice.
  indeterminate?: boolean;
  size?: "default" | "sm";
}
```

## Default component

```tsx
Switch
```

## Default args

```tsx
{ onCheckedChange: fn() }
```

## Default render

```tsx
(args) => {
    const storyId = useId();
    return (<Field orientation="horizontal" data-disabled={args.disabled} data-invalid={args["aria-invalid"]}>
        <Switch id={`${storyId}-switch-demo`} aria-errormessage={args["aria-invalid"] ? `${storyId}-error` : undefined} {...args}/>
        <FieldContent>
          <FieldLabel htmlFor={`${storyId}-switch-demo`}>Enable notifications</FieldLabel>
          {args["aria-invalid"] && <FieldError id={`${storyId}-error`}>Choose a notification preference.</FieldError>}
        </FieldContent>
      </Field>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Unchecked

```tsx
{}
```

### Checked

```tsx
{
    args: { defaultChecked: true }
}
```

### Disabled

```tsx
{
    args: { disabled: true }
}
```

### DisabledChecked

```tsx
{
    args: { disabled: true, defaultChecked: true }
}
```

### Invalid

```tsx
{
    args: { "aria-invalid": true }
}
```

### ReadOnly

```tsx
{
    args: { readOnly: true, defaultChecked: true }
}
```

### Controlled

```tsx
{
    render: function Render(args) {
        const [isChecked, setIsChecked] = useState(false);
        return (<Field orientation="horizontal">
        <Switch {...args} aria-label="Controlled notifications" checked={isChecked} onCheckedChange={setIsChecked}/>
        <output aria-label="Notification preference">{String(isChecked)}</output>
      </Field>);
    }
}
```

### NativeCallbacks

```tsx
{
    args: { className: (state) => (state.checked ? "min-w-12" : "min-w-10") }
}
```

### CancelledChange

```tsx
{
    args: { onCheckedChange: (_checked, details) => details.cancel() }
}
```

### NativeButton

```tsx
{
    args: { nativeButton: true, render: <button type="button"/> }
}
```

### FormSubmission

```tsx
{
    render: function Render(args) {
        const id = useId();
        const [result, setResult] = useState("");
        const [isChecked, setIsChecked] = useState(true);
        return (<form aria-label="Notification form" className="flex w-full max-w-md flex-col gap-4" onReset={() => {
                setIsChecked(true);
                setResult("");
            }} onSubmit={(event) => {
                event.preventDefault();
                setResult(JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))));
            }}>
        <FieldGroup>
          <Field orientation="horizontal">
            <Switch {...args} id={id + "-notifications"} name="notifications" value="enabled" checked={isChecked} onCheckedChange={setIsChecked}/>
            <FieldLabel htmlFor={id + "-notifications"}>Enable notifications</FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <Switch id={id + "-digest"} name="omitted"/>
            <FieldLabel htmlFor={id + "-digest"}>Weekly digest</FieldLabel>
          </Field>
          <Field orientation="horizontal">
            <Switch id={id + "-reminders"} name="fallback" uncheckedValue="off"/>
            <FieldLabel htmlFor={id + "-reminders"}>Event reminders</FieldLabel>
          </Field>
        </FieldGroup>
        <div className="flex flex-wrap items-center gap-2">
          <Button type="submit">
            <SaveIcon aria-hidden="true" data-icon="inline-start"/>
            Save preferences
          </Button>
          <Button type="reset" variant="outline">
            <RotateCcwIcon aria-hidden="true" data-icon="inline-start"/>
            Reset preferences
          </Button>
        </div>
        <SubmissionResult label="Submitted preferences" value={result}/>
      </form>);
    }
}
```

### Small

```tsx
{
    args: { size: "sm" }
}
```

### RightToLeft

```tsx
{
    args: { dir: "rtl" }
}
```

### WithDescription

```tsx
{
    render: function Render(args) {
        const id = useId();
        return (<Field orientation="horizontal" className="w-80" data-disabled={args.disabled}>
        <FieldContent>
          <FieldLabel htmlFor={id}>Share across devices</FieldLabel>
          <FieldDescription id={id + "-help"}>Keep project settings synchronized across your devices.</FieldDescription>
        </FieldContent>
        <Switch {...args} id={id} aria-describedby={id + "-help"}/>
      </Field>);
    }
}
```

### RightToLeftDescription

```tsx
{
    render: function Render(args) {
        const id = useId();
        return (<Field orientation="horizontal" className="w-80" data-disabled={args.disabled}>
        <FieldContent>
          <FieldLabel htmlFor={id}>Share across devices</FieldLabel>
          <FieldDescription id={id + "-help"}>Keep project settings synchronized across your devices.</FieldDescription>
        </FieldContent>
        <Switch {...args} id={id} aria-describedby={id + "-help"}/>
      </Field>);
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

### Sizes

```tsx
{
    render: function Render() {
        const id = useId();
        return (<FieldGroup className="w-80">
        <Field orientation="horizontal">
          <Switch id={id + "-default"}/>
          <FieldLabel htmlFor={id + "-default"}>Default switch</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <Switch id={id + "-small"} size="sm"/>
          <FieldLabel htmlFor={id + "-small"}>Small switch</FieldLabel>
        </Field>
      </FieldGroup>);
    }
}
```

### SmallRightToLeft

```tsx
{
    args: { size: "sm", dir: "rtl" }
}
```

### Indeterminate

```tsx
{
    args: { indeterminate: true }
}
```

### CompactSizes

```tsx
{
    render: function Render() {
        const id = useId();
        return (<FieldGroup className="w-80">
        <Field orientation="horizontal">
          <Switch id={id + "-default"}/>
          <FieldLabel htmlFor={id + "-default"}>Default switch</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <Switch id={id + "-small"} size="sm"/>
          <FieldLabel htmlFor={id + "-small"}>Small switch</FieldLabel>
        </Field>
      </FieldGroup>);
    },
    globals: { density: "compact" }
}
```
