# IconText

IconText centers leading and trailing icons on the first line's capitals, even when the text wraps. With `line="text"`, ordinary line spacing is preserved and plain lowercase English labels without ascenders or dotted letters use x-height. Use `align="center"` to center icons on the whole text block.

Story: @alexgorbatchev/shadcn/components/data-display/IconText
Source: src/components/stories/data-display/IconText.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/IconText.stories.tsx)

## Public imports

```tsx
import { IconText } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { CalendarIcon, CheckIcon, ChevronRightIcon, InfoIcon, SparklesIcon, TagIcon } from "lucide-react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // Vertical alignment for enhancers:
  // - `"first-line"` (default): centers icons on the first line's capitals. With `line="text"`, plain English labels
  //   made of lowercase letters without ascenders or dots use x-height instead.
  // - `"center"`: centers icons vertically on the text block, suited for single-line labels and counts.
  align?: IconTextAlign;
  density?: Density;
  // Trailing icon or visual optically aligned with the text.
  endEnhancer?: ReactNode;
  // Horizontal gap between enhancers and text. Defaults to `"default"` (`gap-control-gap`).
  gap?: IconTextGap;
  // Render as `inline-flex` (default) instead of block `flex`.
  inline?: boolean;
  // The height of a line: the capitals of the text (`cap`, the default), which suits a control with its own padding, or
  // the whole line (`text`), which keeps the ordinary spacing to the text above and below.
  line?: IconSlotLine;
  // Leading icon or visual optically aligned with the text. It is as large as the text unless it sets a size.
  startEnhancer?: ReactNode;
  // Keep the text on one line and end overflowing text with an ellipsis; otherwise long words wrap.
  truncate?: boolean;
}
```

## Default component

```tsx
IconText
```

## Story controls

```tsx
{
    align: { control: "select", options: ["first-line", "center"] },
    gap: { control: "select", options: ["xs", "sm", "default", "md"] },
    truncate: { control: "boolean" },
    inline: { control: "boolean" },
}
```

## Default args

```tsx
{
    children: "Scheduled deployment",
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### SingleLine

```tsx
{
    args: {
        startEnhancer: <CheckIcon aria-hidden="true"/>,
        children: "Deployment verified",
    }
}
```

### MultiLineWrapped

```tsx
{
    args: {
        startEnhancer: <InfoIcon aria-hidden="true"/>,
        children: "Multi-line wrapped paragraphs keep the leading icon optically centered on the first line's cap-height rather than dropping to the middle of the paragraph.",
    },
    decorators: [
        (Story) => (<div className="w-64">
        <Story />
      </div>),
    ]
}
```

### LeadingAndTrailingIcons

```tsx
{
    render: () => (<div className="flex w-72 flex-col gap-3">
      <IconText startEnhancer={<TagIcon aria-hidden="true"/>} endEnhancer={<ChevronRightIcon aria-hidden="true"/>} inline={false}>
        Release notes
      </IconText>
      <IconText startEnhancer={<InfoIcon aria-hidden="true"/>} endEnhancer={<ChevronRightIcon aria-hidden="true"/>} inline={false}>
        A longer item label that wraps across two lines while keeping both leading and trailing icons aligned to line 1
      </IconText>
    </div>)
}
```

### FullLineHeight

```tsx
{
    args: {
        line: "text",
        startEnhancer: <InfoIcon aria-hidden="true"/>,
        children: "A note between two paragraphs keeps their line spacing, and its icon stays on the first line.",
    },
    decorators: [
        (Story) => (<div className="w-64 text-sm">
        <Story />
      </div>),
    ]
}
```

### AutomaticAlignment

```tsx
{
    render: () => (<div className="flex w-44 flex-col gap-2">
      {ALIGNMENT_EXAMPLES.map(({ label }) => (<IconText key={label} line="text" startEnhancer={<InfoIcon size={20} aria-hidden="true"/>} endEnhancer={<ChevronRightIcon aria-hidden="true"/>}>
          {label}
        </IconText>))}
    </div>)
}
```

### CenteredAlign

```tsx
{
    render: () => (<div className="flex items-center gap-4">
      <IconText align="center" gap="xs" startEnhancer={<CalendarIcon aria-hidden="true"/>} className="text-xs tabular-nums">
        12
      </IconText>
      <IconText align="center" gap="sm" startEnhancer={<SparklesIcon aria-hidden="true"/>} className="text-sm">
        4 active runs
      </IconText>
    </div>)
}
```

### SizesAndDensities

```tsx
{
    render: () => (<div className="flex flex-col gap-4">
      {(["compact", "comfortable"] as const).map((density) => (<div key={density} data-density={density} className="flex flex-col gap-2">
          {(["text-xs", "text-sm", "text-base", "text-lg"] as const).map((sizeClass) => (<IconText key={`${density}-${sizeClass}`} density={density} startEnhancer={<CheckIcon aria-hidden="true"/>} className={sizeClass}>
              {density} · {sizeClass}
            </IconText>))}
        </div>))}
    </div>)
}
```

### Truncated

```tsx
{
    args: {
        truncate: true,
        inline: false,
        startEnhancer: <TagIcon aria-hidden="true"/>,
        children: "A remarkably long single-line label that truncates with an ellipsis in a narrow column",
    },
    decorators: [
        (Story) => (<div className="w-48">
        <Story />
      </div>),
    ]
}
```
