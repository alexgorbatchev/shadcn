# UsageLimitPanel

Story: @alexgorbatchev/shadcn/components/data-display/UsageLimitPanel
Source: src/components/stories/data-display/UsageLimitPanel.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/UsageLimitPanel.stories.tsx)

## Public imports

```tsx
import { PaceMeter, Text, UsageLimitPanel } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { CircleCheckIcon } from "lucide-react";
```

## React example

```tsx
import { UsageLimitPanel } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <UsageLimitPanel
      title="Weekly limit"
      level={2}
      facts={[{ label: "Used", value: "3%" }]}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  title: string;
  density?: Density;
  facts?: readonly { label: string; value: ReactNode; }[];
  level?: HeadingLevel;
  meter?: ReactNode;
  status?: ReactNode;
}
```

## Default component

```tsx
UsageLimitPanel
```

## Default args

```tsx
{ title: "Weekly limit" }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### WithReadings

```tsx
{
    args: {
        status: (<Text tone="success" startEnhancer={<CircleCheckIcon aria-hidden="true"/>}>
        Lasts until reset
      </Text>),
        meter: (<PaceMeter label="Used" value={3} target={10} valueLabel="3%" paceLabel="7% under pace" refill={{ label: "At reset", value: "+3% in 6d 6h" }}/>),
        facts: [
            { label: "Burn rate", value: "0.2%/h" },
            { label: "Sustainable rate", value: "0.6%/h" },
            { label: "Unused at reset", value: "71%" },
            { label: "Resets", value: "Sat, Jan 2, 02:32 PM" },
        ],
    }
}
```

### WithoutMeter

```tsx
{
    args: { level: 2, facts: [{ label: "Used", value: "3%" }] }
}
```

### HeadingOnly

```tsx
{}
```
