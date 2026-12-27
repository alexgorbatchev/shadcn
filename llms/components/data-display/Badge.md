# Badge

Story: @alexgorbatchev/shadcn/components/data-display/Badge
Source: src/components/stories/data-display/Badge.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/Badge.stories.tsx)

## Public imports

```tsx
import { Badge, Spinner, Button } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import type { MouseEvent } from "react";
import { BookmarkIcon, CheckIcon, ClipboardCheckIcon, ClockIcon } from "lucide-react";
```

## React example

```tsx
import { Badge } from "@alexgorbatchev/shadcn";

export function Example() {
  return <Badge>Active</Badge>;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // Any CSS color as the fill, for a category that owns its color, such as a transit line; it replaces the look of
  // `variant`. The text turns black or white, whichever reads better on it. A status takes a `variant` instead.
  color?: string;
  density?: Density;
  // Semantic accent tone for subtle status tags such as `variant="outline"`.
  tone?: "default" | "warning";
  variant?: "default" | "outline" | "secondary" | "ghost" | "destructive" | "success" | "warning" | "link" | null;
  // Allow long labels to wrap onto multiple lines within the available width.
  wrap?: boolean;
}
```

## Default component

```tsx
Badge
```

## Story controls

```tsx
{
    variant: {
        control: "select",
        options: ["default", "secondary", "outline", "destructive", "ghost", "success", "warning", "link"],
    },
    wrap: { control: "boolean" },
    tone: { control: "select", options: ["default", "warning"] },
    color: { control: "color" },
}
```

## Default args

```tsx
{ children: "Active" }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Secondary

```tsx
{
    args: { variant: "secondary" }
}
```

### Outline

```tsx
{
    args: { variant: "outline" }
}
```

### OutlineBesideOutlineButton

```tsx
{
    render: () => (<div className="flex items-center gap-2">
      <Badge variant="outline">Required</Badge>
      <Button variant="outline">
        <ClockIcon aria-hidden="true" data-icon="inline-start"/>
        Later
      </Button>
    </div>)
}
```

### Destructive

```tsx
{
    args: { variant: "destructive" }
}
```

### Ghost

```tsx
{
    args: { variant: "ghost" }
}
```

### Success

```tsx
{
    args: { variant: "success" }
}
```

### Warning

```tsx
{
    args: { variant: "warning" }
}
```

### Link

```tsx
{
    args: { variant: "link" }
}
```

### AsLink

```tsx
{
    args: {
        render: <a href="https://base-ui.com/"/>,
        children: "Base UI",
        variant: "link",
        onClick: fn((event: MouseEvent<HTMLSpanElement>) => event.preventDefault()),
        ref: fn(),
    }
}
```

### NativeAction

```tsx
{
    args: { onClick: fn(), ref: fn() },
    render: (args) => (<Badge {...args} render={<button type="button" ref={renderedRef} onClick={renderedAction}/>}>
      <ClipboardCheckIcon aria-hidden="true" data-icon="inline-start"/>
      Review status
    </Badge>)
}
```

### RenderCallback

```tsx
{
    args: { variant: "success", density: "compact", onClick: fn() },
    render: (args) => (<Badge {...args} render={(props, state) => (<button {...props} type="button" aria-label={`Review ${state.density} ${state.variant} ${state.slot}`}/>)}>
      Verified
    </Badge>)
}
```

### Density

```tsx
{
    render: (args) => (<div className="flex items-center gap-4">
      <Badge {...args} density="compact" aria-label="Compact status">
        Active
      </Badge>
      <Badge {...args} density="comfortable" aria-label="Comfortable status">
        Active
      </Badge>
    </div>)
}
```

### LeadingIcon

```tsx
{
    render: (args) => (<Badge {...args}>
      <CheckIcon data-icon="inline-start" data-testid="Badge--icon"/>
      <span>Verified</span>
    </Badge>)
}
```

### TrailingIcon

```tsx
{
    render: (args) => (<Badge {...args}>
      <span>Bookmark</span>
      <BookmarkIcon data-icon="inline-end" data-testid="Badge--icon"/>
    </Badge>)
}
```

### WithSpinner

```tsx
{
    render: (args) => (<Badge {...args}>
      <Spinner data-icon="inline-start" aria-label="Generating"/>
      <span>Generating</span>
    </Badge>)
}
```

### RightToLeft

```tsx
{
    render: (args) => (<div className="flex flex-wrap gap-4">
      <div dir="ltr" className="flex gap-4">
        <Badge {...args} aria-label="Leading LTR">
          <CheckIcon data-icon="inline-start" data-testid="Badge--icon"/>
          <span>Verified</span>
        </Badge>
        <Badge {...args} aria-label="Trailing LTR">
          <span>Bookmark</span>
          <BookmarkIcon data-icon="inline-end" data-testid="Badge--icon"/>
        </Badge>
      </div>
      <div dir="rtl" className="flex gap-4">
        <Badge {...args} aria-label="Leading RTL">
          <CheckIcon data-icon="inline-start" data-testid="Badge--icon"/>
          <span>Verified</span>
        </Badge>
        <Badge {...args} aria-label="Trailing RTL">
          <span>Bookmark</span>
          <BookmarkIcon data-icon="inline-end" data-testid="Badge--icon"/>
        </Badge>
      </div>
    </div>)
}
```

### Wrap

```tsx
{
    render: () => (<div data-testid="Badge--wrap-container" className="flex w-64 flex-col items-start gap-2">
      <Badge variant="outline">Short</Badge>
      <Badge variant="outline" wrap>
        Reviewed · sent to your agent 10:35 · picked up 10:36 · follow-up in progress
      </Badge>
      <Badge variant="outline" tone="warning" wrap>
        Reviewed · sent to your agent 10:06 · not picked up yet · 35 min
      </Badge>
    </div>)
}
```

### OwnColor

```tsx
{
    render: () => (<div className="flex flex-wrap gap-2">
      <Badge color="#ffe600">Yellow line</Badge>
      <Badge color="#0099cc">Blue line</Badge>
      <Badge color="#4db848">Green line</Badge>
      <Badge color="#8a1538">Wine line</Badge>
      <Badge color="navy">Night line</Badge>
    </div>)
}
```
