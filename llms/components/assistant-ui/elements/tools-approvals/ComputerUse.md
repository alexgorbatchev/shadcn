# ComputerUse

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/tools-approvals/ComputerUse
Source: src/components/stories/assistant-ui/elements/tools-approvals/ComputerUse.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/tools-approvals/ComputerUse.stories.tsx)

## Public imports

```tsx
import { ComputerUse } from "@alexgorbatchev/shadcn/assistant-ui/computer-use";
```

## React example

```tsx
import { ComputerUse } from "@alexgorbatchev/shadcn/assistant-ui/computer-use";

export function Example() {
  return (
    <ComputerUse
      url="https://example.com"
      steps={[
        { id: "open", action: "Click", target: "Open settings", x: 20, y: 30 },
        { id: "save", action: "Click", target: "Save settings", x: 70, y: 60 },
      ]}
      activeIndex={1}
    >
      <p>Application preview</p>
    </ComputerUse>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  activeIndex: number;
  children: ReactNode;
  steps: readonly IComputerStep[];
  url: string;
}
```

## Default component

```tsx
ComputerUse
```

## Default args

```tsx
{
    url: "https://example.com",
    steps: [
        { id: "open", action: "Click", target: "Open settings", x: 20, y: 30 },
        { id: "save", action: "Click", target: "Save settings", x: 70, y: 60 },
    ],
    activeIndex: 1,
    children: <p>Application preview</p>,
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### ActiveStep

```tsx
{}
```

### OutOfBounds

```tsx
{
    args: { activeIndex: 100 }
}
```

### Empty

```tsx
{
    args: { steps: [] }
}
```
