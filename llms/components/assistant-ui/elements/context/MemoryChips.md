# MemoryChips

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/context/MemoryChips
Source: src/components/stories/assistant-ui/elements/context/MemoryChips.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/context/MemoryChips.stories.tsx)

## Public imports

```tsx
import { MemoryChips } from "@alexgorbatchev/shadcn/assistant-ui/memory-chips";
```

## React example

```tsx
import { MemoryChips } from "@alexgorbatchev/shadcn/assistant-ui/memory-chips";

export function Example() {
  return (
    <MemoryChips
      chips={[
        { id: "language", text: "Prefers TypeScript", change: "added" },
        { id: "theme", text: "Uses the dark theme", change: "updated" },
        { id: "editor", text: "Uses Neovim", change: "existing" },
      ]}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  chips: readonly IMemoryChip[];
  onForget?: ((id: string) => void);
}
```

## Default component

```tsx
MemoryChips
```

## Default args

```tsx
{
    chips: [
        { id: "language", text: "Prefers TypeScript", change: "added" },
        { id: "theme", text: "Uses the dark theme", change: "updated" },
        { id: "editor", text: "Uses Neovim", change: "existing" },
    ],
    onForget: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Changes

```tsx
{}
```

### Touch

```tsx
{
    globals: { density: "touch" }
}
```

### Existing

```tsx
{
    args: { chips: [{ id: "editor", text: "Uses Neovim", change: "existing" }], onForget: undefined }
}
```

### Empty

```tsx
{
    args: { chips: [] }
}
```
