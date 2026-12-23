# StarRating

Story: @alexgorbatchev/shadcn/components/forms/StarRating
Source: src/components/stories/forms/StarRating.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/forms/StarRating.stories.tsx)

## Public imports

```tsx
import { StarRating } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useState, type ReactElement } from "react";
```

## Default component

```tsx
StarRating
```

## Default args

```tsx
{ label: "Track rating", value: 2, onValueChange: fn() }
```

## Default render

```tsx
function Example(args): ReactElement {
    const [value, setValue] = useState(args.value);
    return (<StarRating {...args} value={value} onValueChange={(next) => {
            setValue(next);
            args.onValueChange(next);
        }}/>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Compact

```tsx
{
    args: { density: "compact" }
}
```

### OutsideTabOrder

```tsx
{
    args: { focusable: false },
    render: function Example(args): ReactElement {
        const [value, setValue] = useState(args.value);
        return (<div className="flex items-center gap-2">
        <button type="button">Before</button>
        <StarRating {...args} value={value} onValueChange={setValue}/>
        <button type="button">After</button>
      </div>);
    }
}
```

### Disabled

```tsx
{
    args: { disabled: true }
}
```

### ConfirmOnCommit

```tsx
{
    args: { commit: "confirm", clearable: false, onReselect: fn() }
}
```

### ConfirmOnLeave

```tsx
{
    args: { commit: "confirm", busy: true },
    render: function Example(args): ReactElement {
        const [value, setValue] = useState(args.value);
        return (<div className="flex items-center gap-2">
        <StarRating {...args} value={value} onValueChange={(next) => {
                setValue(next);
                args.onValueChange(next);
            }}/>
        <button type="button">After</button>
      </div>);
    }
}
```

### ConfirmInRow

```tsx
{
    args: { commit: "confirm", focusable: false, onReselect: fn() }
}
```

### ConfirmInRowDisabled

```tsx
{
    args: { commit: "confirm", focusable: false, disabled: true }
}
```

### ReadOnly

```tsx
{
    args: { readOnly: true }
}
```

### ReadOnlyOutsideTabOrder

```tsx
{
    args: { readOnly: true, focusable: false, commit: "confirm" }
}
```
