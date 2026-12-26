# MobileComposer

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/composer/MobileComposer
Source: src/components/stories/assistant-ui/elements/composer/MobileComposer.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/composer/MobileComposer.stories.tsx)

## Public imports

```tsx
import { MobileComposer } from "@alexgorbatchev/shadcn/assistant-ui/mobile-composer";
```

## Supporting imports

```tsx
import { useState } from "react";
```

## React example

```tsx
import { MobileComposer } from "@alexgorbatchev/shadcn/assistant-ui/mobile-composer";

export function Example() {
  return (
    <div className="w-full max-w-[272px]">
      <MobileComposer
        value=""
        keyboardOpen={false}
        running={false}
        actions={["Explain", "Summarize", "Suggest a title", "Translate"]}
      />
    </div>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  actions: readonly string[];
  keyboardOpen: boolean;
  running: boolean;
  value: string;
  onAction?: ((action: string) => void);
  onAttach?: (() => void);
  onFocus?: (() => void);
  onSend?: (() => void);
  onStop?: (() => void);
  onValueChange?: ((value: string) => void);
}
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
    args: { keyboardOpen: false },
    render: function Render(args) {
        const [value, setValue] = useState(args.value);
        const [keyboardOpen, setKeyboardOpen] = useState(args.keyboardOpen);
        return (<MobileComposer {...args} value={value} keyboardOpen={keyboardOpen} onFocus={() => {
                setKeyboardOpen(true);
                args.onFocus?.();
            }} onValueChange={(next) => {
                setValue(next);
                args.onValueChange?.(next);
            }}/>);
    }
}
```

### OverflowActions

```tsx
{
    args: { actions: ["Explain", "Summarize", "Suggest a title", "Translate"] },
    render: (args) => (<div className="w-full max-w-[272px]">
      <MobileComposer {...args}/>
    </div>)
}
```

### Running

```tsx
{
    args: { value: "Continue", running: true, keyboardOpen: true }
}
```

### RunningWithoutDraft

```tsx
{
    args: { value: "", running: true, keyboardOpen: true }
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
