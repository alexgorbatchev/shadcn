# Checkbox

Story: @alexgorbatchev/shadcn/components/forms/Checkbox
Source: src/components/stories/forms/Checkbox.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/forms/Checkbox.stories.tsx)

## Public imports

```tsx
import { Checkbox, Field, FieldContent, FieldLabel, FieldDescription, FieldError, Button, DirectionProvider } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useId, useState } from "react";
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
Checkbox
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
        <Checkbox id={`${storyId}-checkbox-demo`} aria-errormessage={args["aria-invalid"] ? `${storyId}-error` : undefined} {...args}/>
        <FieldContent>
          <FieldLabel htmlFor={`${storyId}-checkbox-demo`}>Enable notifications</FieldLabel>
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

### Indeterminate

```tsx
{
    args: { indeterminate: true }
}
```

### MixedToChecked

```tsx
{
    render: function Render() {
        const [isMixed, setMixed] = useState(true);
        const [isChecked, setChecked] = useState(false);
        return (<Checkbox aria-label="Select visible items" indeterminate={isMixed} checked={isChecked} onCheckedChange={(checked) => {
                setMixed(false);
                setChecked(checked);
            }}/>);
    }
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
        <Checkbox {...args} aria-label="Controlled notifications" checked={isChecked} onCheckedChange={setIsChecked}/>
        <output aria-label="Notification preference">{String(isChecked)}</output>
      </Field>);
    }
}
```

### NativeCallbacks

```tsx
{
    args: { className: (state) => (state.checked ? "size-8" : "size-6") }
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
        const [result, setResult] = useState("");
        const [isChecked, setIsChecked] = useState(true);
        return (<form aria-label="Notification form" onReset={() => setIsChecked(true)} onSubmit={(event) => {
                event.preventDefault();
                setResult(JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))));
            }}>
        <Checkbox {...args} aria-label="Submit notifications" name="notifications" value="enabled" checked={isChecked} onCheckedChange={setIsChecked}/>
        <Checkbox aria-label="Unchecked option" name="omitted"/>
        <Checkbox aria-label="Explicit unchecked value" name="fallback" uncheckedValue="off"/>
        <Button type="submit">Save preferences</Button>
        <Button type="reset">Reset preferences</Button>
        <output aria-label="Submitted preferences">{result}</output>
      </form>);
    }
}
```

### WithDescription

```tsx
{
    render: function Render(args) {
        const id = useId();
        return (<Field orientation="horizontal" className="w-80" data-disabled={args.disabled}>
        <Checkbox {...args} id={id} aria-describedby={id + "-help"}/>
        <FieldContent>
          <FieldLabel htmlFor={id}>Accept project terms</FieldLabel>
          <FieldDescription id={id + "-help"}>Agree to the terms before sharing this project.</FieldDescription>
        </FieldContent>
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
        <Checkbox {...args} id={id} aria-describedby={id + "-help"}/>
        <FieldContent>
          <FieldLabel htmlFor={id}>Accept project terms</FieldLabel>
          <FieldDescription id={id + "-help"}>Agree to the terms before sharing this project.</FieldDescription>
        </FieldContent>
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
