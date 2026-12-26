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
import { ArrowRightIcon, CheckIcon, InfoIcon, Rows3Icon } from "lucide-react";
import { useId, useState } from "react";
```

## React example

```tsx
import {
  DensityProvider,
  Button,
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverTitle,
} from "@alexgorbatchev/shadcn";
import { Rows3Icon, InfoIcon } from "lucide-react";

export function Example() {
  return (
    <DensityProvider density="compact">
      <div className="flex flex-wrap gap-3">
        <Button>
          <Rows3Icon data-icon="inline-start" />
          Compact control
        </Button>
        <Popover>
          <PopoverTrigger render={<Button />}>
            <InfoIcon data-icon="inline-start" />
            Override details
          </PopoverTrigger>
          <PopoverContent density="comfortable">
            <PopoverTitle>Explicit portal density</PopoverTitle>
            <Button>
              <Rows3Icon data-icon="inline-start" />
              Comfortable control
            </Button>
          </PopoverContent>
        </Popover>
      </div>
    </DensityProvider>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
  touchOnMobile?: boolean;
}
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
          <Button>
            <CheckIcon data-icon="inline-start"/>
            Save
          </Button>
          <Popover>
            <PopoverTrigger render={<Button variant="outline"/>}>
              <InfoIcon data-icon="inline-start"/>
              Details
            </PopoverTrigger>
            <PopoverContent>
              <PopoverTitle>Density follows the provider through portals.</PopoverTitle>
              <DensityValueExample />
              <Button>
                <ArrowRightIcon data-icon="inline-start" className="rtl:rotate-180"/>
                Continue
              </Button>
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
        <Button>
          <Rows3Icon data-icon="inline-start"/>
          Comfortable provider
        </Button>
        <Button density="compact">
          <Rows3Icon data-icon="inline-start"/>
          Compact override
        </Button>
        <DensityProvider density="compact">
          <div className="flex flex-col gap-control-gap">
            <Button>
              <Rows3Icon data-icon="inline-start"/>
              Nested compact provider
            </Button>
            <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
              <dt className="text-muted-foreground">Provider density</dt>
              <dd>
                <DensityValueExample label="Provider density"/>
              </dd>
              <dt className="text-muted-foreground">Explicit density</dt>
              <dd>
                <DensityValueExample density="comfortable" label="Explicit density"/>
              </dd>
            </dl>
          </div>
        </DensityProvider>
        <Button>
          <Rows3Icon data-icon="inline-start"/>
          After nested provider
        </Button>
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
          <PopoverTrigger render={<Button />}>
            <InfoIcon data-icon="inline-start"/>
            Density details
          </PopoverTrigger>
          <PopoverContent>
            <PopoverTitle>Live density</PopoverTitle>
            <DensityValueExample />
            <Button onClick={() => setDensity("compact")}>
              <Rows3Icon data-icon="inline-start"/>
              Use compact
            </Button>
            <Button onClick={() => setDensity("comfortable")}>
              <Rows3Icon data-icon="inline-start"/>
              Use comfortable
            </Button>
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
      <div className="flex flex-wrap gap-3">
        <Button>
          <Rows3Icon data-icon="inline-start"/>
          Compact control
        </Button>
        <Popover>
          <PopoverTrigger render={<Button />}>
            <InfoIcon data-icon="inline-start"/>
            Override details
          </PopoverTrigger>
          <PopoverContent density="comfortable">
            <PopoverTitle>Explicit portal density</PopoverTitle>
            <Button>
              <Rows3Icon data-icon="inline-start"/>
              Comfortable control
            </Button>
          </PopoverContent>
        </Popover>
      </div>
    </DensityProvider>)
}
```

### AncestorTokens

```tsx
{
    render: () => (<div className="flex flex-col gap-4">
      <DensityProvider density="compact">
        <Button>
          <Rows3Icon data-icon="inline-start"/>
          Reference control
        </Button>
        <Badge>Reference tag</Badge>
      </DensityProvider>
      <div className="[--ag-control-text:30px] [--ag-text-xs:30px]">
        <DensityProvider density="compact">
          <Button>
            <Rows3Icon data-icon="inline-start"/>
            Isolated control
          </Button>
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
      <Button>
        <Rows3Icon data-icon="inline-start"/>
        Rendered control
      </Button>
      <Button>
        <Rows3Icon data-icon="inline-start"/>
        Second control
      </Button>
    </DensityProvider>)
}
```
