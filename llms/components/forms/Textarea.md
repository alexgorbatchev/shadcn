# Textarea

Story: @alexgorbatchev/shadcn/components/forms/Textarea
Source: src/components/stories/forms/Textarea.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/forms/Textarea.stories.tsx)

## Public imports

```tsx
import { Textarea, Field, FieldGroup, FieldLabel, FieldDescription, FieldError, Button, Input } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { RotateCcwIcon, SaveIcon, SendIcon } from "lucide-react";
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
        const isRtl = args.dir === "rtl";
        const labels = messageLabels[isRtl ? "rtl" : "ltr"];
        return (<form aria-label={labels.form} dir={isRtl ? "rtl" : "ltr"} lang={isRtl ? "ar" : undefined} className="w-full max-w-80" onSubmit={(event) => {
                event.preventDefault();
                setMessage(String(new FormData(event.currentTarget).get("message")));
            }}>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor={`${id}-message`}>{labels.field}</FieldLabel>
            <Textarea {...args} id={`${id}-message`} name="message" dir="auto" required aria-describedby={`${id}-help`}/>
            <FieldDescription id={`${id}-help`}>{labels.description}</FieldDescription>
          </Field>
          <div>
            <Button type="submit">
              <SendIcon aria-hidden="true" data-icon="inline-start"/>
              {labels.send}
            </Button>
          </div>
          <SubmissionResult label={labels.sent} value={message} format="text"/>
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
        const isRtl = args.dir === "rtl";
        const labels = messageLabels[isRtl ? "rtl" : "ltr"];
        return (<form aria-label={labels.form} dir={isRtl ? "rtl" : "ltr"} lang={isRtl ? "ar" : undefined} className="w-full max-w-80" onSubmit={(event) => {
                event.preventDefault();
                setMessage(String(new FormData(event.currentTarget).get("message")));
            }}>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor={`${id}-message`}>{labels.field}</FieldLabel>
            <Textarea {...args} id={`${id}-message`} name="message" dir="auto" required aria-describedby={`${id}-help`}/>
            <FieldDescription id={`${id}-help`}>{labels.description}</FieldDescription>
          </Field>
          <div>
            <Button type="submit">
              <SendIcon aria-hidden="true" data-icon="inline-start"/>
              {labels.send}
            </Button>
          </div>
          <SubmissionResult label={labels.sent} value={message} format="text"/>
        </FieldGroup>
      </form>);
    },
    args: { dir: "rtl" },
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
        const id = useId();
        return (<form aria-label="Notes form" className="w-full max-w-md" onReset={() => setResult("")} onSubmit={(event) => {
                event.preventDefault();
                setResult(JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))));
            }}>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor={id}>Project notes</FieldLabel>
            <Textarea {...args} id={id} name="notes" defaultValue="Initial notes" required/>
          </Field>
          <Field>
            <FieldLabel htmlFor={id + "-disabled"}>Disabled notes</FieldLabel>
            <Textarea id={id + "-disabled"} name="omitted" disabled defaultValue="hidden"/>
          </Field>
          <div className="flex flex-wrap items-center gap-2">
            <Button type="submit">
              <SaveIcon aria-hidden="true" data-icon="inline-start"/>
              Save notes
            </Button>
            <Button type="reset" variant="outline">
              <RotateCcwIcon aria-hidden="true" data-icon="inline-start"/>
              Reset notes
            </Button>
          </div>
          <SubmissionResult label="Saved notes" value={result}/>
        </FieldGroup>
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
