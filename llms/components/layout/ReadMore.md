# ReadMore

ReadMore folds long content to `maxHeight` with a More button that unfolds it for good: no Less button follows. Content that fits shows in full without a button.

Story: @alexgorbatchev/shadcn/components/layout/ReadMore
Source: src/components/stories/layout/ReadMore.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/layout/ReadMore.stories.tsx)

## Public imports

```tsx
import { ReadMore } from "@alexgorbatchev/shadcn";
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
