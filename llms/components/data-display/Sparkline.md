# Sparkline

Story: @alexgorbatchev/shadcn/components/data-display/Sparkline
Source: src/components/stories/data-display/Sparkline.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/data-display/Sparkline.stories.tsx)

## Public imports

```tsx
import { Sparkline } from "@alexgorbatchev/shadcn/chart";
```

## React example

```tsx
import { Sparkline } from "@alexgorbatchev/shadcn/chart";

export function Example() {
  return <Sparkline label="Weekly revenue" values={[4, 6, 3, 8, 10]} />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  label: string;
  values: readonly number[];
  density?: Density;
  type?: "area" | "line" | "bar";
}
```

## Default component

```tsx
Sparkline
```

## Default args

```tsx
{ label: "Weekly revenue", values: [4, 6, 3, 8, 10] }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Line

```tsx
{}
```

### Area

```tsx
{
    args: { type: "area" }
}
```

### Bar

```tsx
{
    args: { type: "bar" }
}
```
