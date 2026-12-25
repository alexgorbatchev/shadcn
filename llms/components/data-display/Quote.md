# Quote

Quote marks text quoted from elsewhere, such as the passage a comment targets or the message a reply answers, with a start rule that follows the reading direction. `size` is `default` for panels and composers and `compact` for message footers, bubbles and rows; `clamp` stops a long quote after two lines.

Story: @alexgorbatchev/shadcn/components/data-display/Quote
Source: src/components/stories/data-display/Quote.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/data-display/Quote.stories.tsx)

## Public imports

```tsx
import { Quote } from "@alexgorbatchev/shadcn";
```

## React example

```tsx
import { Quote } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <Quote aria-label="Replying to">
      Keep the sidebar compact and the toolbar visible.
    </Quote>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  clamp?: boolean | null;
  density?: Density;
  size?: "default" | "compact" | null;
}
```

## Default component

```tsx
Quote
```

## Story controls

```tsx
{
    size: { control: "select", options: ["default", "compact"] },
    clamp: { control: "boolean" },
}
```

## Default args

```tsx
{ children: "Keep the sidebar compact and the toolbar visible." }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: { "aria-label": "Replying to" }
}
```

### Compact

```tsx
{
    render: () => (<>
      <Quote aria-label="Default quote">Default size</Quote>
      <Quote aria-label="Compact quote" size="compact">
        Compact size
      </Quote>
    </>)
}
```

### Clamped

```tsx
{
    args: {
        clamp: true,
        "aria-label": "Clamped quote",
        children: "A long passage quoted from the page that goes on well past two lines in a narrow column, so the quote stops after two lines instead of pushing the comment it belongs to far down the panel.",
    },
    decorators: [
        (Story) => (<div className="w-56">
        <Story />
      </div>),
    ]
}
```

### RightToLeft

```tsx
{
    args: { "aria-label": "RTL quote" },
    decorators: [
        (Story) => (<div dir="rtl">
        <Story />
      </div>),
    ]
}
```
