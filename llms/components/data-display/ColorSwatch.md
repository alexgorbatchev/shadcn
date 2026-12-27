# ColorSwatch

ColorSwatch shows a color that comes from data, such as one a person chose. `square` reads as a sample of a color and `circle` marks the person or thing that owns it. Its edge keeps a color close to the page visible. It is hidden from assistive technology, so name what it stands for beside it; `Text` and `IconText` take it as their `startEnhancer`.

Story: @alexgorbatchev/shadcn/components/data-display/ColorSwatch
Source: src/components/stories/data-display/ColorSwatch.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/ColorSwatch.stories.tsx)

## Public imports

```tsx
import { ColorSwatch, Text } from "@alexgorbatchev/shadcn";
```

## React example

```tsx
import { ColorSwatch } from "@alexgorbatchev/shadcn";

export function Example() {
  return <ColorSwatch color="#7c3aed" />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // Any CSS color, such as one a person chose or a category owns.
  color: string;
  // `square` (the default) reads as a sample of a color; `circle` marks the person or thing that owns it.
  shape?: "circle" | "square";
}
```

## Default component

```tsx
ColorSwatch
```

## Story controls

```tsx
{ shape: { control: "select", options: ["square", "circle"] } }
```

## Default args

```tsx
{ color: "#7c3aed" }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Square

```tsx
{}
```

### BesideAName

```tsx
{
    render: () => (<Text startEnhancer={<ColorSwatch shape="circle" color="rgb(13 148 136)" data-testid="swatch"/>}>Robin</Text>)
}
```

### CloseToThePage

```tsx
{
    render: () => (<div className="flex gap-2">
      <ColorSwatch color="var(--background)"/>
      <ColorSwatch color="white"/>
      <ColorSwatch color="black"/>
    </div>)
}
```
