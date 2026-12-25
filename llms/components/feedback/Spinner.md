# Spinner

Story: @alexgorbatchev/shadcn/components/feedback/Spinner
Source: src/components/stories/feedback/Spinner.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/feedback/Spinner.stories.tsx)

## Public imports

```tsx
import { Spinner, Button, Badge, InputGroup, InputGroupAddon, InputGroupInput, Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription, EmptyContent } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { XIcon } from "lucide-react";
```

## React example

```tsx
import { Spinner } from "@alexgorbatchev/shadcn";

export function Example() {
  return <Spinner />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
}
```

## Default component

```tsx
Spinner
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Small

```tsx
{
    args: { className: "size-3" }
}
```

### Large

```tsx
{
    args: { className: "size-8" }
}
```

### CustomLabel

```tsx
{
    args: { "aria-label": "Uploading", ref: fn() }
}
```

### InBadge

```tsx
{
    render: () => (<Badge variant="secondary">
      <Spinner aria-label="Syncing" data-icon="inline-start"/>
      Syncing
    </Badge>)
}
```

### InInputGroup

```tsx
{
    render: () => (<InputGroup>
      <InputGroupInput aria-label="Pending message" disabled/>
      <InputGroupAddon align="inline-end">
        <Spinner aria-label="Validating"/>
      </InputGroupAddon>
    </InputGroup>)
}
```

### InEmpty

```tsx
{
    render: () => (<Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Spinner />
        </EmptyMedia>
        <EmptyTitle>Processing request</EmptyTitle>
        <EmptyDescription>Wait for processing to finish.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" onClick={onCancel}>
          <XIcon data-icon="inline-start"/>
          Cancel
        </Button>
      </EmptyContent>
    </Empty>)
}
```

### RightToLeft

```tsx
{
    render: () => (<Button dir="rtl" loading>
      Saving
    </Button>)
}
```

### InButton

```tsx
{
    render: () => <Button loading>Saving</Button>
}
```
