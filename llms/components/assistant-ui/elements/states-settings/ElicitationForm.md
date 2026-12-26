# ElicitationForm

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/states-settings/ElicitationForm
Source: src/components/stories/assistant-ui/elements/states-settings/ElicitationForm.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/states-settings/ElicitationForm.stories.tsx)

## Public imports

```tsx
import { ElicitationForm } from "@alexgorbatchev/shadcn/assistant-ui/elicitation-form";
```

## Supporting imports

```tsx
import { useState } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  fields: readonly IElicitationField[];
  message: string;
  server: string;
  state: ElicitationState;
  onAccept?: (() => void);
  onDecline?: (() => void);
  onFieldChange?: ((name: string, value: string) => void);
}
```

## Default component

```tsx
ElicitationForm
```

## Default args

```tsx
{
    server: "Deployment service",
    message: "Choose deployment settings",
    state: "request",
    fields: [
        { name: "name", label: "Deployment name", kind: "text", value: "", required: true },
        {
            name: "environment",
            label: "Environment",
            kind: "choice",
            value: "Staging",
            options: ["Staging", "Production"],
            required: true,
        },
        { name: "remember", label: "Remember settings", kind: "toggle", value: "false" },
    ],
    onFieldChange: fn(),
    onAccept: fn(),
    onDecline: fn(),
}
```

## Default render

```tsx
function Interactive(args) {
    const [fields, setFields] = useState(args.fields);
    const [state, setState] = useState(args.state);
    return (<ElicitationForm {...args} fields={fields} state={state} onFieldChange={(name, value) => {
            args.onFieldChange?.(name, value);
            setFields((current) => current.map((field) => (field.name === name ? { ...field, value } : field)));
        }} onAccept={() => {
            args.onAccept?.();
            setState("accepted");
        }} onDecline={() => {
            args.onDecline?.();
            setState("declined");
        }}/>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Submit

```tsx
{}
```

### Decline

```tsx
{}
```

### ReadOnly

```tsx
{
    args: { onFieldChange: undefined, onAccept: undefined, onDecline: undefined },
    render: (args) => <ElicitationForm {...args}/>
}
```

### Accepted

```tsx
{
    args: {
        state: "accepted",
        fields: meta.args?.fields?.map((field) => (field.name === "name" ? { ...field, value: "Release" } : field)),
    }
}
```
