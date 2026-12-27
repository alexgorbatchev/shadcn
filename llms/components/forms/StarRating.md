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

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  label: string;
  onValueChange: (value: number) => void;
  value: number;
  analytics?: false | IAnalyticsOptions;
  // A confirmed rating is saving; the stars stay enabled and keep focus, and announce that they are busy.
  busy?: boolean;
  // Whether Unrated is offered; turn it off where clearing a rating is a separate, confirmed action.
  clearable?: boolean;
  // When a rating is written. `change` (the default) reports every move, including arrow keys. `confirm` lets arrow
  // keys move a draft and reports it once, on Enter, Space, a click or leaving the stars, so a rating that saves on
  // change is never written by the first arrow press.
  commit?: "change" | "confirm";
  density?: Density;
  disabled?: boolean;
  // Whether the stars take a tab stop. Turn it off where the rating is a pointer affordance of a larger keyboard
  // target, such as a data-grid row that rates its track with its own keys.
  focusable?: boolean;
  // In `confirm` mode, called when the current rating is chosen again, such as a click on the lit last star.
  onReselect?: ((value: number) => void);
  // Shows the rating without letting it change. Unlike `disabled`, nothing fades.
  readOnly?: boolean;
}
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
        return (<div className="flex flex-wrap items-center gap-2">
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
        return (<div className="flex flex-wrap items-center gap-2">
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

### HoverPreview

```tsx
{
    args: { value: 3 }
}
```

### HoverPreviewInRow

```tsx
{
    args: { value: 3, commit: "confirm", focusable: false }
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
