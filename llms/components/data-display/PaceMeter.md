# PaceMeter

Story: @alexgorbatchev/shadcn/components/data-display/PaceMeter
Source: src/components/stories/data-display/PaceMeter.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/PaceMeter.stories.tsx)

## Public imports

```tsx
import { PaceMeter } from "@alexgorbatchev/shadcn";
```

## React example

```tsx
import { PaceMeter } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <PaceMeter
      label="Used"
      value={78}
      target={67}
      valueLabel="78%"
      paceLabel="11% ahead of pace"
      refill={{ label: "At reset", value: "+78% in 2d 7h" }}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  label: string;
  paceLabel: string;
  target: number;
  // Percent used and the percent even consumption would have reached, both from 0 to 100.
  value: number;
  valueLabel: string;
  density?: Density;
  refill?: { label: string; value: string; };
}
```

## Default component

```tsx
PaceMeter
```

## Default args

```tsx
{ label: "Used", value: 78, target: 67, valueLabel: "78%", paceLabel: "11% ahead of pace" }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### WithRefill

```tsx
{
    args: { refill: { label: "At reset", value: "+78% in 2d 7h" } }
}
```

### WithoutRefill

```tsx
{
    args: { value: 30, target: 98, valueLabel: "30%", paceLabel: "68% under pace" }
}
```
