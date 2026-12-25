# NumberTicker

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/NumberTicker
Source: src/components/stories/assistant-ui/elements/data-visualization/NumberTicker.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/data-visualization/NumberTicker.stories.tsx)

## Public imports

```tsx
import { NumberTicker } from "@alexgorbatchev/shadcn/assistant-ui/number-ticker";
```

## React example

```tsx
import { NumberTicker } from "@alexgorbatchev/shadcn/assistant-ui/number-ticker";

export function Example() {
  return <NumberTicker value={1234} label="Tokens generated" />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  label: string;
  value: number;
}
```

## Default component

```tsx
NumberTicker
```

## Default render

```tsx
(args) => <NumberTicker {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: { value: 1234, label: "Tokens generated" }
}
```

### LightTheme

```tsx
{
    args: { value: 1234, label: "Tokens generated" },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: { value: 1234, label: "Tokens generated" },
    globals: { theme: "dark" }
}
```

### Zero

```tsx
{
    args: { ...Default.args, value: 0 }
}
```

### Negative

```tsx
{
    args: { ...Default.args, value: -12 }
}
```

### Decimal

```tsx
{
    args: { ...Default.args, value: 1234.5 }
}
```

### Incrementing

```tsx
{
    args: { ...Default.args, value: 999 },
    render: (args) => <NumberTickerFixture key={args.value} value={args.value} label={args.label}/>
}
```
