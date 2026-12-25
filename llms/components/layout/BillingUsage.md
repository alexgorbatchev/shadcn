# BillingUsage

Story: @alexgorbatchev/shadcn/components/layout/BillingUsage
Source: src/components/stories/layout/BillingUsage.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/layout/BillingUsage.stories.tsx)

## Public imports

```tsx
import { BillingUsage } from "@alexgorbatchev/shadcn";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  metrics: readonly UsageMetric[];
  onManage: () => void;
  period: string;
  plan: string;
  price: string;
  density?: Density;
  pending?: boolean;
}
```

## Default component

```tsx
BillingUsage
```

## Default args

```tsx
{
    plan: "Team",
    price: "$49",
    period: "per month",
    metrics: [
        { id: "storage", label: "Storage", used: 42, limit: 100, unit: "GB" },
        { id: "seats", label: "Seats", used: 8, limit: 10 },
    ],
    onManage: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Pending

```tsx
{
    args: { pending: true }
}
```
