# QuotaBanner

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/states-settings/QuotaBanner
Source: src/components/stories/assistant-ui/elements/states-settings/QuotaBanner.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/states-settings/QuotaBanner.stories.tsx)

## Public imports

```tsx
import { QuotaBanner } from "@alexgorbatchev/shadcn/assistant-ui/quota-banner";
```

## React example

```tsx
import { QuotaBanner } from "@alexgorbatchev/shadcn/assistant-ui/quota-banner";

export function Example() {
  return (
    <QuotaBanner
      used={98}
      limit={100}
      unit="requests"
      resetsIn="2 hours"
      upgradeLabel="Increase quota"
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  limit: number;
  resetsIn: string;
  unit: string;
  upgradeLabel: string;
  used: number;
  onUpgrade?: (() => void);
}
```

## Default component

```tsx
QuotaBanner
```

## Default render

```tsx
(args) => <QuotaBanner {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        used: 98,
        limit: 100,
        unit: "requests",
        resetsIn: "2 hours",
        upgradeLabel: "Increase quota",
        onUpgrade: fn(),
    }
}
```

### Exhausted

```tsx
{
    args: { ...Default.args, used: 100 }
}
```

### Available

```tsx
{
    args: { ...Default.args, used: 20 }
}
```

### LightTheme

```tsx
{
    args: {
        used: 98,
        limit: 100,
        unit: "requests",
        resetsIn: "2 hours",
        upgradeLabel: "Increase quota",
        onUpgrade: fn(),
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        used: 98,
        limit: 100,
        unit: "requests",
        resetsIn: "2 hours",
        upgradeLabel: "Increase quota",
        onUpgrade: fn(),
    },
    globals: { theme: "dark" }
}
```
