# Textarea

Story: @alexgorbatchev/shadcn/components/forms/Textarea
Source: src/components/stories/forms/Textarea.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/forms/Textarea.stories.tsx)

## Public imports

```tsx
import { Textarea, Field, FieldGroup, FieldLabel, FieldDescription, FieldError, Button, Input } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useId, useState } from "react";
```

## React example

```tsx
import { Input, Textarea } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <div className="flex w-80 flex-col gap-2">
      <Input aria-label="Reference input" />
      <Textarea aria-label="Note" startHeight="line" placeholder="Notes…" />
    </div>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  analytics?: false | IAnalyticsOptions;
  // Grow with the content up to 18rem, then scroll, so controls after a long text stay in view.
  bounded?: boolean;
  density?: Density;
  // How tall the field starts: `default` leaves room for a few lines; `line` starts one line tall, as tall as an
  // input, and grows as text is typed, for short answers that may run long, such as a note.
  startHeight?: "default" | "line";
}
```

## Default component

```tsx
Textarea
```

## Default args

```tsx
{ placeholder: "Describe your project", onChange: fn() }
```

## Default render

```tsx
(args) => {
    const storyId = useId();
    return (<Field data-invalid={args["aria-invalid"]} data-disabled={args.disabled}>
        <FieldLabel htmlFor={`${storyId}-textarea-demo`}>Description</FieldLabel>
        <Textarea id={`${storyId}-textarea-demo`} aria-describedby={`${storyId}-textarea-help`} aria-errormessage={args["aria-invalid"] ? `${storyId}-textarea-error` : undefined} {...args}/>
        <FieldDescription id={`${storyId}-textarea-help`}>Optional notes for your team.</FieldDescription>
        {args["aria-invalid"] && <FieldError id={`${storyId}-textarea-error`}>Check this value.</FieldError>}
      </Field>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Filled

```tsx
{
    args: { defaultValue: "Build a shared design system." }
}
```

### Disabled

```tsx
{
    args: { disabled: true }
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
    args: { readOnly: true, defaultValue: "Read only value" }
}
```

### MultipleRows

```tsx
{
    args: { rows: 5, defaultValue: "First line\nSecond line\nThird line" }
}
```

### Controlled

```tsx
{
    render: function Render(args) {
        const [value, setValue] = useState("");
        return (<Field>
        <Textarea {...args} aria-label="Controlled description" value={value} onChange={(event) => setValue(event.currentTarget.value)}/>
        <output aria-label="Current description">{value}</output>
      </Field>);
    }
}
```

### AutoSize

```tsx
{}
```

### NativeRef

```tsx
{
    args: { ref: fn() }
}
```

### MaxLength

```tsx
{
    args: { maxLength: 5 }
}
```

### RightToLeft

```tsx
{
    decorators: [
        (Story) => (<div dir="rtl">
        <Story />
      </div>),
    ]
}
```

### WithSubmitButton

```tsx
{
    render: function Render(args) {
        const id = useId();
        const [message, setMessage] = useState("");
        return (<form aria-label="Message form" className="w-80" onSubmit={(event) => {
                event.preventDefault();
                setMessage(String(new FormData(event.currentTarget).get("message")));
            }}>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor={`${id}-message`}>Message</FieldLabel>
            <Textarea {...args} id={`${id}-message`} name="message" required aria-describedby={`${id}-help`}/>
            <FieldDescription id={`${id}-help`}>Share an update with your team.</FieldDescription>
          </Field>
          <Button type="submit">Send message</Button>
          <output aria-label="Sent message">{message}</output>
        </FieldGroup>
      </form>);
    }
}
```

### RightToLeftSubmitButton

```tsx
{
    render: function Render(args) {
        const id = useId();
        const [message, setMessage] = useState("");
        return (<form aria-label="Message form" className="w-80" onSubmit={(event) => {
                event.preventDefault();
                setMessage(String(new FormData(event.currentTarget).get("message")));
            }}>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor={`${id}-message`}>Message</FieldLabel>
            <Textarea {...args} id={`${id}-message`} name="message" required aria-describedby={`${id}-help`}/>
            <FieldDescription id={`${id}-help`}>Share an update with your team.</FieldDescription>
          </Field>
          <Button type="submit">Send message</Button>
          <output aria-label="Sent message">{message}</output>
        </FieldGroup>
      </form>);
    },
    decorators: [
        (Story) => (<div dir="rtl">
        <Story />
      </div>),
    ]
}
```

### FormSubmissionAndReset

```tsx
{
    render: function Render(args) {
        const [result, setResult] = useState("");
        return (<form aria-label="Notes form" onSubmit={(event) => {
                event.preventDefault();
                setResult(JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))));
            }}>
        <Field>
          <Textarea {...args} name="notes" aria-label="Project notes" defaultValue="Initial notes" required/>
          <Textarea name="omitted" aria-label="Disabled notes" disabled defaultValue="hidden"/>
          <Button type="submit">Save notes</Button>
          <Button type="reset">Reset notes</Button>
        </Field>
        <output aria-label="Saved notes">{result}</output>
      </form>);
    }
}
```

### Bounded

```tsx
{
    args: { bounded: true, defaultValue: Array.from({ length: 60 }, (_, line) => `Line ${line + 1}`).join("\n") }
}
```

### Unbounded

```tsx
{
    args: { defaultValue: Array.from({ length: 60 }, (_, line) => `Line ${line + 1}`).join("\n") }
}
```

### StartsOneLine

```tsx
{
    render: () => (<div className="flex w-80 flex-col gap-2">
      <Input aria-label="Reference input"/>
      <Textarea aria-label="Note" startHeight="line" placeholder="Notes…"/>
    </div>)
}
```
