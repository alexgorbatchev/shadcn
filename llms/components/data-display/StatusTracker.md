# StatusTracker

Story: @alexgorbatchev/shadcn/components/data-display/StatusTracker
Source: src/components/stories/data-display/StatusTracker.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/data-display/StatusTracker.stories.tsx)

## Public imports

```tsx
import { StatusTracker } from "@alexgorbatchev/shadcn";
```

## React example

```tsx
import { StatusTracker } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <StatusTracker
      label="API uptime"
      items={[
        {
          id: "1",
          label: "Monday",
          status: "success",
          description: "All systems operational",
        },
        { id: "2", label: "Tuesday", status: "warning" },
        {
          id: "3",
          label: "Wednesday",
          status: "error",
          description: "Incident resolved",
        },
        { id: "4", label: "Thursday", status: "unknown" },
      ]}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  items: readonly StatusTrackerItem[];
  label: string;
  density?: Density;
  onItemSelect?: ((item: StatusTrackerItem) => void);
}
```

## Default component

```tsx
StatusTracker
```

## Default args

```tsx
{
    label: "API uptime",
    items: [
        { id: "1", label: "Monday", status: "success", description: "All systems operational" },
        { id: "2", label: "Tuesday", status: "warning" },
        { id: "3", label: "Wednesday", status: "error", description: "Incident resolved" },
        { id: "4", label: "Thursday", status: "unknown" },
    ],
    onItemSelect: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### ReadOnly

```tsx
{
    args: { onItemSelect: undefined }
}
```
