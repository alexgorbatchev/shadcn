# WorkspaceSwitcher

Story: @alexgorbatchev/shadcn/components/navigation/WorkspaceSwitcher
Source: src/components/stories/navigation/WorkspaceSwitcher.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/navigation/WorkspaceSwitcher.stories.tsx)

## Public imports

```tsx
import { WorkspaceSwitcher } from "@alexgorbatchev/shadcn";
```

## React example

```tsx
import { WorkspaceSwitcher } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <WorkspaceSwitcher
      workspaces={[
        { value: "personal", label: "Personal" },
        { value: "team", label: "Team" },
      ]}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  workspaces: readonly ILabelValue[];
  defaultValue?: string;
  density?: Density;
  disabled?: boolean;
  label?: string;
  onValueChange?: ((value: string) => void);
  value?: string;
}
```

## Default component

```tsx
WorkspaceSwitcher
```

## Default args

```tsx
{
    workspaces: [
        { value: "personal", label: "Personal" },
        { value: "team", label: "Team" },
    ],
    onValueChange: fn(),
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
    args: { disabled: true }
}
```
