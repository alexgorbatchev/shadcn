# SpecSheet

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/SpecSheet
Source: src/components/stories/assistant-ui/elements/data-visualization/SpecSheet.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/data-visualization/SpecSheet.stories.tsx)

## Public imports

```tsx
import { SpecSheet } from "@alexgorbatchev/shadcn/assistant-ui/spec-sheet";
```

## React example

```tsx
import { SpecSheet } from "@alexgorbatchev/shadcn/assistant-ui/spec-sheet";

export function Example() {
  return (
    <SpecSheet
      title="Workspace"
      subtitle="Local environment"
      rows={[{ label: "Runtime", value: "Bun", emphasis: true }]}
      visibleCount={1}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  rows: readonly ISpecRow[];
  title: string;
  visibleCount: number;
  subtitle?: string;
}
```

## Default component

```tsx
SpecSheet
```

## Default render

```tsx
(args) => <SpecSheet {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        title: "Workspace",
        subtitle: "Local environment",
        rows: [{ label: "Runtime", value: "Bun", emphasis: true }],
        visibleCount: 1,
    }
}
```

### LightTheme

```tsx
{
    args: {
        title: "Workspace",
        subtitle: "Local environment",
        rows: [{ label: "Runtime", value: "Bun", emphasis: true }],
        visibleCount: 1,
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        title: "Workspace",
        subtitle: "Local environment",
        rows: [{ label: "Runtime", value: "Bun", emphasis: true }],
        visibleCount: 1,
    },
    globals: { theme: "dark" }
}
```
