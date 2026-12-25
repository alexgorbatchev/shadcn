# DirectionProvider

Story: @alexgorbatchev/shadcn/components/providers/DirectionProvider
Source: src/components/stories/providers/DirectionProvider.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/providers/DirectionProvider.stories.tsx)

## Public imports

```tsx
import { DirectionProvider, ToggleGroup, ToggleGroupItem } from "@alexgorbatchev/shadcn";
```

## React example

```tsx
import { DirectionProvider, ToggleGroup, ToggleGroupItem } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <DirectionProvider direction="rtl">
      <ToggleGroup aria-label="Direction example">
        <ToggleGroupItem value="first">First</ToggleGroupItem>
        <ToggleGroupItem value="second">Second</ToggleGroupItem>
      </ToggleGroup>
    </DirectionProvider>
  );
}
```

## Default component

```tsx
DirectionProvider
```

## Default args

```tsx
{ direction: "rtl" }
```

## Default render

```tsx
(args) => (<DirectionProvider {...args}>
      <ToggleGroup aria-label="Direction example">
        <ToggleGroupItem value="first">First</ToggleGroupItem>
        <ToggleGroupItem value="second">Second</ToggleGroupItem>
      </ToggleGroup>
    </DirectionProvider>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### DirectionProvider

```tsx
{}
```
