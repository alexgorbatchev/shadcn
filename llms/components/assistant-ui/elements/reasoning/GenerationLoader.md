# GenerationLoader

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/reasoning/GenerationLoader
Source: src/components/stories/assistant-ui/elements/reasoning/GenerationLoader.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/reasoning/GenerationLoader.stories.tsx)

## Public imports

```tsx
import { GenerationLoader } from "@alexgorbatchev/shadcn/assistant-ui/generation-loader";
```

## React example

```tsx
import { GenerationLoader } from "@alexgorbatchev/shadcn/assistant-ui/generation-loader";

export function Example() {
  return <GenerationLoader label="Generating response" tick={0} />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  label: string;
  tick: number;
  variant?: GenerationLoaderVariant;
}
```

## Default component

```tsx
GenerationLoader
```

## Default args

```tsx
{ label: "Generating response", tick: 0 }
```

## Default render

```tsx
(args) => <GenerationLoader {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Dots

```tsx
{}
```

### Squares

```tsx
{
    args: { variant: "squares" }
}
```

### Rounded

```tsx
{
    args: { variant: "rounded" }
}
```

### AdvancedFrame

```tsx
{
    args: { tick: 9 }
}
```

### ProgressingFrames

```tsx
{
    render: () => <GenerationLoaderFixture />
}
```

### LightTheme

```tsx
{
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    globals: { theme: "dark" }
}
```
