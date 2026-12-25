# TextDiff

Story: @alexgorbatchev/shadcn/components/data-display/TextDiff
Source: src/components/stories/data-display/TextDiff.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/data-display/TextDiff.stories.tsx)

## Public imports

```tsx
import { TextDiff } from "@alexgorbatchev/shadcn/text-diff";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // The later text.
  after: string;
  // The earlier text.
  before: string;
  // Names the later text, such as "Proposed"; defaults to "After".
  afterLabel?: string;
  // Names the earlier text, such as "Current"; defaults to "Before".
  beforeLabel?: string;
  // Unchanged lines kept around each change; longer unchanged runs fold behind a button. Defaults to 3. `Infinity` keeps
  // every line, so nothing folds and no button shows.
  contextLines?: number;
  showLineNumbers?: boolean;
  // The narrowest own width, in pixels, that shows the versions side by side in `auto` mode; defaults to 560.
  splitMinWidth?: number;
  // `auto` (default) shows the versions side by side from `splitMinWidth` of its own width and stacked below it.
  viewMode?: TextDiffViewMode;
}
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
