# List

List is a plain bulleted list, or a numbered one with `ordered`, for a few points on an app's own screen. It takes the color and size of the text around it, so it also fits an alert. `gap` sets the space between items (none, sm, md). For rows with their own surface use `ItemGroup`; rendered documents style their lists with `typeset`.

Story: @alexgorbatchev/shadcn/components/data-display/List
Source: src/components/stories/data-display/List.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/List.stories.tsx)

## Public imports

```tsx
import { Alert, AlertDescription, AlertTitle, List } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { TriangleAlertIcon } from "lucide-react";
```

## React example

```tsx
import { List } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <List aria-label="Before you leave">
      <li>Close the windows</li>
      <li>Turn off the heating</li>
      <li>Take the keys</li>
    </List>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
  // The space between items.
  gap?: ListGap;
  // Number the items (`ol`) when their order matters; otherwise they get bullets (`ul`).
  ordered?: boolean;
}
```

## Default component

```tsx
List
```

## Story controls

```tsx
{ gap: { control: "select", options: ["none", "sm", "md"] } }
```

## Default render

```tsx
(args) => (<List {...args} aria-label="Before you leave">
      <li>Close the windows</li>
      <li>Turn off the heating</li>
      <li>Take the keys</li>
    </List>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Bulleted

```tsx
{}
```

### Numbered

```tsx
{
    args: { ordered: true, gap: "md" }
}
```

### InAnAlert

```tsx
{
    render: () => (<Alert variant="warning">
      <TriangleAlertIcon />
      <AlertTitle>Two permissions are missing</AlertTitle>
      <AlertDescription>
        <List aria-label="Missing permissions">
          <li>Read the calendar</li>
          <li>Read the contacts</li>
        </List>
      </AlertDescription>
    </Alert>)
}
```
