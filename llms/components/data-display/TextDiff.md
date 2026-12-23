# TextDiff

Story: @alexgorbatchev/shadcn/components/data-display/TextDiff
Source: src/components/stories/data-display/TextDiff.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/TextDiff.stories.tsx)

## Public imports

```tsx
import { TextDiff } from "@alexgorbatchev/shadcn/text-diff";
```

## Default component

```tsx
TextDiff
```

## Default args

```tsx
{ before: configBefore, after: configAfter, beforeLabel: "Current", afterLabel: "Proposed" }
```

## Default render

```tsx
(args) => (<div className="w-[390px]">
      <TextDiff {...args}/>
    </div>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Stacked

```tsx
{}
```

### FoldedUnchangedLines

```tsx
{}
```

### EveryLine

```tsx
{
    args: { contextLines: Number.POSITIVE_INFINITY }
}
```

### SideBySide

```tsx
{
    render: (args) => (<div className="w-[800px]">
      <TextDiff {...args}/>
    </div>)
}
```

### FixedMode

```tsx
{
    args: { viewMode: "unified" },
    render: SideBySide.render
}
```

### WrappedProse

```tsx
{
    args: {
        before: longLine,
        after: longLine.replace("an ellipsis", "a fade"),
        beforeLabel: undefined,
        afterLabel: undefined,
        showLineNumbers: false,
    }
}
```

### Unchanged

```tsx
{
    args: { after: configBefore }
}
```
