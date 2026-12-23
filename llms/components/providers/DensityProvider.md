# DensityProvider

Story: @alexgorbatchev/shadcn/components/providers/DensityProvider
Source: src/components/stories/providers/DensityProvider.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/providers/DensityProvider.stories.tsx)

## Public imports

```tsx
import { DensityProvider, Badge, Button, Field, FieldLabel, Input, Popover, PopoverTrigger, PopoverContent, PopoverTitle, type Density } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useId, useState } from "react";
```

## Default component

```tsx
DensityProvider
```

## Default args

```tsx
{ density: "comfortable" }
```

## Default render

```tsx
(args) => {
    const storyId = useId();
    return (<DensityProvider {...args}>
        <DensityValueExample />
        <Field>
          <FieldLabel htmlFor={storyId}>Name</FieldLabel>
          <Input id={storyId} placeholder="Your name"/>
        </Field>
        <div className="mt-4 flex gap-2">
          <Button>Save</Button>
          <Popover>
            <PopoverTrigger render={<Button variant="outline"/>}>Details</PopoverTrigger>
            <PopoverContent>
              <PopoverTitle>Density follows the provider through portals.</PopoverTitle>
              <DensityValueExample />
              <Button>Continue</Button>
            </PopoverContent>
          </Popover>
        </div>
      </DensityProvider>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Comfortable

```tsx
{}
```

### Compact

```tsx
{
    args: { density: "compact" }
}
```

### Desktop

```tsx
{
    args: { density: "desktop" }
}
```

### Touch

```tsx
{
    args: { density: "touch" }
}
```

### DefaultDensity

```tsx
{
    args: { density: undefined }
}
```

### Mixed

```tsx
{
    render: () => (<DensityProvider density="comfortable">
      <div className="flex flex-col gap-4">
        <Button>Comfortable provider</Button>
        <Button density="compact">Compact override</Button>
        <DensityProvider density="compact">
          <Button>Nested compact provider</Button>
          <DensityValueExample />
          <DensityValueExample density="comfortable" label="Explicit density"/>
        </DensityProvider>
        <Button>After nested provider</Button>
      </div>
    </DensityProvider>)
}
```

### Dynamic

```tsx
{
    render: () => {
        const [density, setDensity] = useState<Density>("comfortable");
        return (<DensityProvider density={density}>
        <DensityValueExample />
        <Input aria-label="Persistent name"/>
        <Popover>
          <PopoverTrigger render={<Button />}>Density details</PopoverTrigger>
          <PopoverContent>
            <PopoverTitle>Live density</PopoverTitle>
            <DensityValueExample />
            <Button onClick={() => setDensity("compact")}>Use compact</Button>
            <Button onClick={() => setDensity("comfortable")}>Use comfortable</Button>
          </PopoverContent>
        </Popover>
      </DensityProvider>);
    }
}
```

### PortalOverride

```tsx
{
    render: () => (<DensityProvider density="compact">
      <Button>Compact control</Button>
      <Popover>
        <PopoverTrigger render={<Button />}>Override details</PopoverTrigger>
        <PopoverContent density="comfortable">
          <PopoverTitle>Explicit portal density</PopoverTitle>
          <Button>Comfortable control</Button>
        </PopoverContent>
      </Popover>
    </DensityProvider>)
}
```

### AncestorTokens

```tsx
{
    render: () => (<div className="flex flex-col gap-4">
      <DensityProvider density="compact">
        <Button>Reference control</Button>
        <Badge>Reference tag</Badge>
      </DensityProvider>
      <div className="[--ag-control-text:30px] [--ag-text-xs:30px]">
        <DensityProvider density="compact">
          <Button>Isolated control</Button>
          <Badge>Isolated tag</Badge>
        </DensityProvider>
      </div>
    </div>)
}
```

### RenderedElement

```tsx
{
    render: () => (<DensityProvider density="compact" render={<section aria-label="Compact toolbar" className="flex gap-2"/>}>
      <Button>Rendered control</Button>
      <Button>Second control</Button>
    </DensityProvider>)
}
```
