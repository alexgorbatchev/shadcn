# ReadMore

ReadMore folds long content to `maxHeight` with a More button that unfolds it for good: no Less button follows. Content that fits shows in full without a button.

Story: @alexgorbatchev/shadcn/components/layout/ReadMore
Source: src/components/stories/layout/ReadMore.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/layout/ReadMore.stories.tsx)

## Public imports

```tsx
import { ReadMore } from "@alexgorbatchev/shadcn";
```

## React example

```tsx
import { ReadMore } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <div className="w-80 text-sm">
      <ReadMore maxHeight="6rem" aria-label="Context">
        <p>Short enough to show in full.</p>
      </ReadMore>
    </div>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // The height the content folds to, as a CSS length such as `12rem`. Shorter content shows in full.
  maxHeight: string;
  density?: Density;
}
```

## Default component

```tsx
ReadMore
```

## Default args

```tsx
{ maxHeight: "6rem", "aria-label": "Context" }
```

## Default render

```tsx
(args) => (<div className="w-80 text-sm">
      <ReadMore {...args}>
        {PARAGRAPHS.map((text) => (<p key={text} className="mb-2">
            {text}
          </p>))}
      </ReadMore>
    </div>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Folded

```tsx
{}
```

### ShortContent

```tsx
{
    render: (args) => (<div className="w-80 text-sm">
      <ReadMore {...args}>
        <p>Short enough to show in full.</p>
      </ReadMore>
    </div>)
}
```
