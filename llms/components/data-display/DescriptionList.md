# DescriptionList

Story: @alexgorbatchev/shadcn/components/data-display/DescriptionList
Source: src/components/stories/data-display/DescriptionList.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/data-display/DescriptionList.stories.tsx)

## Public imports

```tsx
import { DescriptionDetails, DescriptionList, DescriptionListItem, DescriptionTerm } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import type { ComponentProps, ReactElement } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
  // `vertical` (the default) stacks each term above its details. `horizontal` puts the term at the start and the
  // details at the end of one row, for short pairs such as a shortcut and its keys; a row too narrow for both wraps.
  // `aligned` puts the terms in one column and the details in the next, for the facts about one thing; the terms'
  // column is as wide as the longest term, up to 40%, and the pairs stack where the list is narrow.
  orientation?: DescriptionListOrientation;
}
```

## Default component

```tsx
DescriptionList
```

## Default args

```tsx
{ "aria-label": "Answers sent" }
```

## Default render

```tsx
renderList
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Stacked

```tsx
{}
```

### Narrow

```tsx
{
    render: (args) => (<div data-testid="narrow" className="w-48">
      {renderList(args)}
    </div>)
}
```

### Horizontal

```tsx
{
    args: { "aria-label": "Shortcuts" },
    render: (args) => (<div className="w-96">
      <DescriptionList {...args} orientation="horizontal">
        {shortcuts.map(({ action, keys }) => (<DescriptionListItem key={action}>
            <DescriptionTerm tone="default">{action}</DescriptionTerm>
            <DescriptionDetails>{keys}</DescriptionDetails>
          </DescriptionListItem>))}
      </DescriptionList>
    </div>)
}
```

### Aligned

```tsx
{
    args: { "aria-label": "Job", orientation: "aligned" },
    render: (args) => <div className="w-96">{renderFacts(args)}</div>
}
```

### AlignedNarrow

```tsx
{
    args: { "aria-label": "Job", orientation: "aligned" },
    render: (args) => <div className="w-64">{renderFacts(args)}</div>
}
```
