# OptionSelect

Story: @alexgorbatchev/shadcn/components/forms/OptionSelect
Source: src/components/stories/forms/OptionSelect.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/forms/OptionSelect.stories.tsx)

## Public imports

```tsx
import { Button, OptionSelect } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useId, useState } from "react";
```

## Default component

```tsx
OptionSelect
```

## Default args

```tsx
{ options, defaultValue: "bun", "aria-label": "Runtime", onValueChange }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### EmptyStringIsAnOption

```tsx
{
    args: { defaultValue: "" }
}
```

### Placeholder

```tsx
{
    args: { defaultValue: undefined, options: options.slice(1), placeholder: "Pick a runtime" }
}
```

### Invalid

```tsx
{
    args: { "aria-invalid": true }
}
```

### Disabled

```tsx
{
    args: { disabled: true }
}
```

### DescribedTrigger

```tsx
{
    render: function DescribedTrigger(args) {
        const descriptionId = useId();
        return (<>
        <OptionSelect {...args} aria-describedby={descriptionId}/>
        <p id={descriptionId}>Choose the runtime used for this project.</p>
      </>);
    }
}
```

### Controlled

```tsx
{
    render: () => <ControlledExample />
}
```

### SubmitsWithAForm

```tsx
{
    render: (args) => (<form onSubmit={(event) => {
            event.preventDefault();
            onSubmit(new FormData(event.currentTarget).get("runtime"));
        }}>
      <OptionSelect {...args} name="runtime"/>
      <Button type="submit">Save</Button>
    </form>),
    args: { defaultValue: "" }
}
```

### FullWidth

```tsx
{
    args: { width: "full" },
    decorators: [
        (Story) => (<div className="w-96">
        <Story />
      </div>),
    ]
}
```

### LongValue

```tsx
{
    args: { width: "full", options: [{ value: "invite", label: longLabel }], defaultValue: "invite" },
    decorators: [
        (Story) => (<div className="w-60">
        <Story />
      </div>),
    ]
}
```

### LongValueFit

```tsx
{
    args: { ...LongValue.args, width: "fit" },
    decorators: [
        (Story) => (<div className="w-60">
        <Story />
      </div>),
    ]
}
```
