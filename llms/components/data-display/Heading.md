# Heading

Heading renders `h1`–`h6` from the required `level` so the document outline stays correct, while `size` (sm, base, lg, xl, the sizes 2xl and 3xl for a page's own title, and `display` for the one large line of a landing page, which grows with the window) sets the visual size independently. Sizes default by level: 1 xl, 2 lg, 3 base, 4–6 sm. `truncate` keeps one line. An app gives every title its own typeface by setting `--ag-font-heading`. `tone="destructive"` colours a heading whose section needs attention, such as an unanswered required question after a failed submit; give it an accessible description too, because colour alone carries no meaning.

Story: @alexgorbatchev/shadcn/components/data-display/Heading
Source: src/components/stories/data-display/Heading.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/Heading.stories.tsx)

## Public imports

```tsx
import { CardTitle, Heading } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import type { CSSProperties } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // Document outline level; it selects the `h1`–`h6` element.
  level: HeadingLevel;
  density?: Density;
  // Visual size, independent of the outline level. Defaults by level.
  size?: HeadingSize;
  // Text colour. `destructive` marks a heading whose section needs attention, such as an unanswered required question
  // after a failed submit; pair it with an accessible description, because colour alone carries no meaning.
  tone?: HeadingTone;
  truncate?: boolean;
}
```

## Default component

```tsx
Heading
```

## Story controls

```tsx
{
    level: { control: "select", options: [1, 2, 3, 4, 5, 6] },
    size: { control: "select", options: ["sm", "base", "lg", "xl", "2xl", "3xl", "display"] },
    tone: { control: "inline-radio", options: ["default", "destructive"] },
}
```

## Default args

```tsx
{ level: 2, children: "Upcoming" }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Levels

```tsx
{
    render: () => (<>
      <Heading level={1}>Page</Heading>
      <Heading level={2}>Section</Heading>
      <Heading level={3}>Group</Heading>
      <Heading level={4}>Detail</Heading>
    </>)
}
```

### SizeIndependentOfLevel

```tsx
{
    render: () => (<>
      <Heading level={1}>Default page</Heading>
      <Heading level={3} size="xl">
        Large group
      </Heading>
    </>)
}
```

### DisplaySizes

```tsx
{
    render: () => (<>
      <Heading level={1} size="3xl">
        Page title
      </Heading>
      <Heading level={1} size="2xl">
        Smaller page title
      </Heading>
      <Heading level={1}>Default page</Heading>
    </>)
}
```

### DestructiveTone

```tsx
{
    render: () => (<>
      <Heading level={3} tone="destructive" aria-describedby="heading-tone-error">
        Which layout should take precedence?
      </Heading>
      <p id="heading-tone-error" className="text-sm text-destructive">
        Answer this question
      </p>
      <Heading level={3}>Should rows keep their padding?</Heading>
    </>)
}
```

### Truncated

```tsx
{
    args: { truncate: true, children: "A heading far too long to fit within the narrow column" },
    decorators: [
        (Story) => (<div className="w-40">
        <Story />
      </div>),
    ]
}
```

### ProgrammaticFocus

```tsx
{
    render: () => (<div className="flex flex-col gap-4 p-4">
      <Heading level={1} tabIndex={-1}>
        Choose a hero direction
      </Heading>
      <Heading level={2} tabIndex={0}>
        Compare both directions
      </Heading>
    </div>)
}
```

### Display

```tsx
{
    render: () => (<Heading level={1} size="display">
      Make a night <em>of it.</em>
    </Heading>)
}
```

### OwnTypeface

```tsx
{
    render: () => (<>
      <div style={{ "--ag-font-heading": "Georgia, serif" } as CSSProperties}>
        <Heading level={2}>In the heading typeface</Heading>
        <CardTitle>A card title follows</CardTitle>
      </div>
      <div className="font-mono">
        <Heading level={2}>Like the text around it</Heading>
      </div>
    </>)
}
```
