# DescriptionList

Story: @alexgorbatchev/shadcn/components/data-display/DescriptionList
Source: src/components/stories/data-display/DescriptionList.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/DescriptionList.stories.tsx)

## Public imports

```tsx
import { DescriptionDetails, DescriptionList, DescriptionListItem, DescriptionTerm } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import type { ComponentProps, ReactElement } from "react";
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
