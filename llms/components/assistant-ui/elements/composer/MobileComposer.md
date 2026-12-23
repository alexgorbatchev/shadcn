# MobileComposer

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/composer/MobileComposer
Source: src/components/stories/assistant-ui/elements/composer/MobileComposer.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/composer/MobileComposer.stories.tsx)

## Public imports

```tsx
import { MobileComposer } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Supporting imports

```tsx
import { useState } from "react";
```

## Default component

```tsx
MobileComposer
```

## Default args

```tsx
{
    value: "",
    keyboardOpen: false,
    running: false,
    actions: ["Explain", "Summarize"],
    onSend: fn(),
    onStop: fn(),
    onAttach: fn(),
    onAction: fn(),
    onValueChange: fn(),
    onFocus: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Compose

```tsx
{
    render: function Render(args) {
        const [value, setValue] = useState(args.value);
        return (<MobileComposer {...args} value={value} onValueChange={(next) => {
                setValue(next);
                args.onValueChange?.(next);
            }}/>);
    }
}
```

### Running

```tsx
{
    args: { value: "Continue", running: true, keyboardOpen: true }
}
```

### ReadOnly

```tsx
{
    args: {
        value: "Read only message",
        onValueChange: undefined,
        onAttach: undefined,
        onAction: undefined,
        onSend: undefined,
        onStop: undefined,
    }
}
```
