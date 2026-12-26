# MessageBranches

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/MessageBranches
Source: src/components/stories/assistant-ui/elements/conversations/MessageBranches.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/conversations/MessageBranches.stories.tsx)

## Public imports

```tsx
import { MessageBranches } from "@alexgorbatchev/shadcn/assistant-ui/message-branches";
```

## Supporting imports

```tsx
import { useState } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  index: number;
  onIndexChange: (index: number) => void;
  variants: readonly string[];
}
```

## Default component

```tsx
MessageBranches
```

## Default args

```tsx
{ variants: ["First response", "Second response"], index: 0, onIndexChange: fn() }
```

## Default render

```tsx
function Interactive(args) {
    const [index, setIndex] = useState(args.index);
    return (<MessageBranches {...args} index={index} onIndexChange={(nextIndex) => {
            args.onIndexChange(nextIndex);
            setIndex(nextIndex);
        }}/>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Navigation

```tsx
{}
```

### RightToLeft

```tsx
{
    args: { dir: "rtl", variants: ["الرد الأول.", "الرد الثاني."] }
}
```

### Single

```tsx
{
    args: { variants: ["Only response"] }
}
```

### Empty

```tsx
{
    args: { variants: [] }
}
```

### OutOfRange

```tsx
{
    args: { index: 99 }
}
```
