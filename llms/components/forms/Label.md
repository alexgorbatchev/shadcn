# Label

Story: @alexgorbatchev/shadcn/components/forms/Label
Source: src/components/stories/forms/Label.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/forms/Label.stories.tsx)

## Public imports

```tsx
import { Label, Input, Checkbox, Field, FieldDescription, FieldGroup, FieldLabel, Button } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { ArrowRightIcon } from "lucide-react";
import { useId } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
}
```

## Default component

```tsx
Label
```

## Default args

```tsx
{ children: "Email address", ref: fn(), onClick: fn() }
```

## Default render

```tsx
(args) => {
    const storyId = useId();
    return (<FieldGroup>
        <Field>
          <Label htmlFor={`${storyId}-label-email`} {...args}/>
          <Input id={`${storyId}-label-email`} type="email" placeholder="alex@example.com"/>
        </Field>
      </FieldGroup>);
}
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
    render: () => {
        const storyId = useId();
        return (<FieldGroup>
        <Field data-disabled="true" className="group">
          <Label htmlFor={`${storyId}-label-disabled`}>Email address</Label>
          <Input id={`${storyId}-label-disabled`} disabled/>
        </Field>
      </FieldGroup>);
    }
}
```

### ImplicitAssociation

```tsx
{
    render: (args) => (<FieldGroup>
      <Field>
        <Label {...args}>
          <span>Email address</span>
          <Input type="email"/>
        </Label>
      </Field>
    </FieldGroup>)
}
```

### CheckboxAssociation

```tsx
{
    render: (args) => {
        const storyId = useId();
        return (<FieldGroup>
        <Field orientation="horizontal">
          <Checkbox id={`${storyId}-updates`}/>
          <Label {...args} htmlFor={`${storyId}-updates`}>
            Send project updates
          </Label>
        </Field>
      </FieldGroup>);
    }
}
```

### DisabledPeer

```tsx
{
    render: (args) => {
        const storyId = useId();
        return (<FieldGroup>
        <Field>
          <Input id={`${storyId}-peer`} className="peer" disabled/>
          <Label {...args} htmlFor={`${storyId}-peer`}>
            Email address
          </Label>
          <Button className="self-start" variant="outline">
            <ArrowRightIcon aria-hidden="true" data-icon="inline-start"/>
            Next field
          </Button>
        </Field>
      </FieldGroup>);
    }
}
```

### Compact

```tsx
{
    args: { density: "compact" }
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

### InField

```tsx
{
    render: function Render() {
        const id = useId();
        return (<FieldGroup className="w-80">
        <Field>
          <FieldLabel htmlFor={`${id}-email`}>Contact email</FieldLabel>
          <Input id={`${id}-email`} type="email" aria-describedby={`${id}-help`}/>
          <FieldDescription id={`${id}-help`}>For project updates.</FieldDescription>
        </Field>
      </FieldGroup>);
    }
}
```

### RightToLeftField

```tsx
{
    render: function Render() {
        const id = useId();
        return (<FieldGroup className="w-80">
        <Field>
          <FieldLabel htmlFor={`${id}-email`}>Contact email</FieldLabel>
          <Input id={`${id}-email`} type="email" aria-describedby={`${id}-help`}/>
          <FieldDescription id={`${id}-help`}>For project updates.</FieldDescription>
        </Field>
      </FieldGroup>);
    },
    decorators: [
        (Story) => (<div dir="rtl">
        <Story />
      </div>),
    ]
}
```

### NarrowWrap

```tsx
{
    render: () => {
        const id = useId();
        return (<div className="flex w-48 flex-col gap-2" data-testid="narrow-label-box">
        <Label htmlFor={id}>Choose a rollout plan for very-long-unbroken-service-identifier-in-narrow-layout</Label>
        <Input id={id}/>
      </div>);
    }
}
```
