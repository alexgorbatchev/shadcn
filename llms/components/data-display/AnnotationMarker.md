# AnnotationMarker

AnnotationMarker marks a passage or an element from a layer above it, without touching the content. `text` tints a commented passage and draws a line under it, `tint` covers a whole element, `line` draws the line alone and `target` is the two-tone mark of a jump target. Place it with `box` in a positioned layer over the content; `color` takes an author's colour. `interactive` lets it take the pointer: it is hidden from assistive technology, so give the same action to a control people reach by keyboard. Use `ImageRegionMarker` for a region of an image.

Story: @alexgorbatchev/shadcn/components/data-display/AnnotationMarker
Source: src/components/stories/data-display/AnnotationMarker.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/AnnotationMarker.stories.tsx)

## Public imports

```tsx
import { AnnotationMarker, Text } from "@alexgorbatchev/shadcn";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // The marked box inside the positioned container.
  box: IAnnotationBox;
  // The colour of the line and the tint, such as an author's. The primary colour by default.
  color?: string;
  // Takes the pointer, such as to open the comment. The marker stays hidden from assistive technology, so offer the
  // same action on a control people reach by keyboard.
  interactive?: boolean;
  variant?: NonNullable<"line" | "text" | "target" | "tint" | null | undefined>;
}
```

## Default component

```tsx
AnnotationMarker
```

## Story controls

```tsx
{
    variant: { control: "select", options: ["text", "tint", "line", "target"] },
    color: { control: "color" },
}
```

## Default args

```tsx
{ box: BOX }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Passage

```tsx
{
    render: (args) => <AnnotationMarker {...args} data-testid="marker"/>
}
```

### Element

```tsx
{
    args: { variant: "tint" }
}
```

### Target

```tsx
{
    args: { variant: "target" }
}
```

### AuthorColor

```tsx
{
    args: { color: "rgb(0, 128, 0)" },
    render: (args) => <AnnotationMarker {...args} data-testid="marker"/>
}
```

### InteractiveLine

```tsx
{
    args: { variant: "line", interactive: true, box: { left: 0, top: 24, width: 200 }, onClick: onOpen },
    render: (args) => <AnnotationMarker {...args} data-testid="marker"/>
}
```
