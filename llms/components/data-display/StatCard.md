# StatCard

Story: @alexgorbatchev/shadcn/components/data-display/StatCard
Source: src/components/stories/data-display/StatCard.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/StatCard.stories.tsx)

## Public imports

```tsx
import { StatCard, ButtonLink } from "@alexgorbatchev/shadcn";
```

## React example

```tsx
import { ButtonLink, StatCard } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <StatCard
      label="Revenue"
      value="$24,580"
      change="+12%"
      changeIntent="positive"
      description="Compared with the previous month."
    >
      <ButtonLink href="#revenue" size="inline" variant="link" className="underline">
        View revenue report
      </ButtonLink>
    </StatCard>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  label: string;
  value: ReactNode;
  change?: string;
  changeIntent?: "positive" | "negative" | "neutral";
  children?: ReactNode;
  density?: Density;
  description?: ReactNode;
  loading?: boolean;
}
```

## Default component

```tsx
StatCard
```

## Default args

```tsx
{
    label: "Revenue",
    value: "$24,580",
    change: "+12%",
    changeIntent: "positive",
    description: "Compared with the previous month.",
    children: (<ButtonLink href="#revenue" size="inline" variant="link" className="underline">
        View revenue report
      </ButtonLink>),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Decrease

```tsx
{
    args: { change: "-5%", changeIntent: "negative", children: undefined, description: undefined }
}
```

### Neutral

```tsx
{
    args: { change: "No change", changeIntent: "neutral" }
}
```

### Loading

```tsx
{
    args: { loading: true, change: undefined }
}
```

### Row

```tsx
{
    render: () => (<div className="grid grid-cols-3 gap-3">
      <StatCard label="Short" value="1"/>
      <StatCard label="Medium" value="2" description="One line."/>
      <StatCard label="Long" value="3" description="A description that needs several lines in a card this narrow."/>
    </div>)
}
```
