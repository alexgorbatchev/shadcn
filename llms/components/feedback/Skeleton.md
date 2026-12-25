# Skeleton

Story: @alexgorbatchev/shadcn/components/feedback/Skeleton
Source: src/components/stories/feedback/Skeleton.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/feedback/Skeleton.stories.tsx)

## Public imports

```tsx
import { Button, Skeleton, Card, CardContent, CardHeader } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { CheckIcon } from "lucide-react";
import { useState } from "react";
```

## React example

```tsx
import { Skeleton } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <div role="status" aria-label="Loading content" className="flex flex-col gap-3">
      <Skeleton className="h-5 w-48" />
      <Skeleton className="h-4 w-64" />
      <Skeleton className="h-4 w-40" />
    </div>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
  // Fills the parent's width at a standard height: `line` for a line of text, `xs` to `md` for a control or row, `lg`
  // to `2xl` for a card, chart or panel. Without it, `className` supplies both dimensions.
  size?: NonNullable<"xs" | "sm" | "lg" | "line" | "md" | "xl" | "2xl" | null | undefined>;
}
```

## Default component

```tsx
Skeleton
```

## Default render

```tsx
(args) => (<div role="status" aria-label="Loading content" className="flex flex-col gap-3">
      <Skeleton {...args} className="h-5 w-48"/>
      <Skeleton className="h-4 w-64"/>
      <Skeleton className="h-4 w-40"/>
    </div>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Text

```tsx
{}
```

### CardPlaceholder

```tsx
{
    render: () => (<div role="status" aria-label="Loading card" className="flex flex-col gap-4">
      <Skeleton data-testid="Skeleton" className="h-36 w-full"/>
      <Skeleton className="h-5 w-48"/>
      <Skeleton className="h-4 w-full"/>
    </div>)
}
```

### LoadingTransition

```tsx
{
    render: (args) => {
        const [isLoading, setIsLoading] = useState(true);
        return (<div className="flex flex-col gap-4">
        <section aria-label="Project summary" aria-busy={isLoading}>
          {isLoading ? (<div role="status" aria-label="Loading project">
              <Skeleton {...args} className="h-5 w-48" aria-hidden="true"/>
            </div>) : (<p>Project ready</p>)}
        </section>
        <Button onClick={() => setIsLoading(false)} disabled={!isLoading}>
          <CheckIcon data-icon="inline-start"/>
          Finish loading
        </Button>
      </div>);
    }
}
```

### AvatarPlaceholder

```tsx
{
    render: (args) => (<div role="status" aria-label="Loading profile" className="flex w-fit items-center gap-4">
      <Skeleton {...args} data-testid="Skeleton" aria-hidden="true" className="size-10 shrink-0 rounded-full"/>
      <div className="grid gap-2" aria-hidden="true">
        <Skeleton aria-hidden="true" className="h-4 w-40"/>
        <Skeleton aria-hidden="true" className="h-4 w-24"/>
      </div>
    </div>)
}
```

### RightToLeft

```tsx
{
    render: (args) => (<div role="status" aria-label="Loading profile" className="flex w-fit items-center gap-4">
      <Skeleton {...args} data-testid="Skeleton" aria-hidden="true" className="size-10 shrink-0 rounded-full"/>
      <div className="grid gap-2" aria-hidden="true">
        <Skeleton aria-hidden="true" className="h-4 w-40"/>
        <Skeleton aria-hidden="true" className="h-4 w-24"/>
      </div>
    </div>),
    decorators: [
        (Story) => (<div dir="rtl">
        <Story />
      </div>),
    ]
}
```

### InCard

```tsx
{
    render: () => (<Card role="status" aria-label="Loading card sections" className="w-80">
      <CardHeader>
        <Skeleton aria-hidden="true" className="h-4 w-2/3"/>
        <Skeleton aria-hidden="true" className="h-4 w-1/2"/>
      </CardHeader>
      <CardContent>
        <Skeleton aria-hidden="true" data-testid="Skeleton" className="aspect-video w-full"/>
      </CardContent>
    </Card>)
}
```

### FormPlaceholder

```tsx
{
    render: () => (<div role="status" aria-label="Loading form" className="flex w-80 flex-col gap-7">
      <div className="flex flex-col gap-3">
        <Skeleton aria-hidden="true" className="h-4 w-20"/>
        <Skeleton aria-hidden="true" className="h-8 w-full"/>
      </div>
      <div className="flex flex-col gap-3">
        <Skeleton aria-hidden="true" className="h-4 w-24"/>
        <Skeleton aria-hidden="true" className="h-8 w-full"/>
      </div>
      <Skeleton aria-hidden="true" className="h-8 w-24"/>
    </div>)
}
```

### TablePlaceholder

```tsx
{
    render: () => (<div role="status" aria-label="Loading table" className="flex w-80 flex-col gap-2">
      {Array.from({ length: 5 }, (_, index) => (<div key={index} className="flex gap-4">
          <Skeleton aria-hidden="true" className="h-4 flex-1"/>
          <Skeleton aria-hidden="true" className="h-4 w-24"/>
          <Skeleton aria-hidden="true" className="h-4 w-20"/>
        </div>))}
    </div>)
}
```

### Sizes

```tsx
{
    render: () => (<div className="flex w-80 flex-col gap-3">
      <Skeleton size="line" aria-label="Loading projects"/>
      <Skeleton size="xs" data-testid="Skeleton--xs"/>
      <Skeleton size="sm" data-testid="Skeleton--sm"/>
      <Skeleton size="md" data-testid="Skeleton--md"/>
      <Skeleton size="lg" data-testid="Skeleton--lg"/>
      <Skeleton size="xl" data-testid="Skeleton--xl"/>
      <Skeleton size="2xl" data-testid="Skeleton--2xl"/>
    </div>)
}
```
