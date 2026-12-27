# Text

Text renders body copy as a paragraph with semantic `size` (xs, sm, base, lg, and xl, 2xl and 3xl for a figure read at a glance), `tone` (default, muted, faint, primary, success, warning, destructive), `weight`, and `align`. `truncate` keeps one line with an ellipsis, and `lines` (2 to 6) keeps at most that many lines with one; otherwise long words wrap. Either marks the text with `data-clamp`, which a Kanban card checks before offering its whole text in a tooltip. `tabular` aligns digits. `preserveBreaks` keeps the line breaks of text a person typed. Use `render={<span />}` for inline text, or another element such as `<li />` or `<time />`.

Story: @alexgorbatchev/shadcn/components/data-display/Text
Source: src/components/stories/data-display/Text.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/Text.stories.tsx)

## Public imports

```tsx
import { Text } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { CalendarIcon, ChevronRightIcon, InfoIcon } from "lucide-react";
```

## React example

```tsx
import { Text } from "@alexgorbatchev/shadcn";

export function Example() {
  return <Text>Members can continue any shared plan.</Text>;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  align?: TextAlign;
  density?: Density;
  // Trailing icon or visual optically aligned with the text.
  endEnhancer?: ReactNode;
  // Vertical alignment for `startEnhancer` and `endEnhancer`: `"first-line"` (default) centers icons on line 1's
  // cap-height whether the text is single-line or wrapped; `"center"` centers icons on the full trimmed text box.
  iconAlign?: IconTextAlign;
  // The space between an icon and the text, as on `IconText`.
  iconGap?: IconTextGap;
  // The height of a line beside `startEnhancer` or `endEnhancer`: the capitals (`cap`, the default), or the whole line
  // (`text`), which keeps the height the text has without an icon.
  iconLine?: IconSlotLine;
  // Show at most this many lines and end overflowing text with an ellipsis; the whole text stays in the document for
  // assistive technology and copying. Ignored with `truncate`.
  lines?: TextLines;
  // Keep the line breaks and spaces of text a person typed, such as a note or a description.
  preserveBreaks?: boolean;
  size?: TextSize;
  // Leading icon or visual optically aligned with the text.
  startEnhancer?: ReactNode;
  // Use equal-width digits for aligned numbers.
  tabular?: boolean;
  tone?: TextTone;
  // Keep one line and end overflowing text with an ellipsis; otherwise long words wrap.
  truncate?: boolean;
  weight?: TextWeight;
}
```

## Default component

```tsx
Text
```

## Story controls

```tsx
{
    size: { control: "select", options: ["xs", "sm", "base", "lg", "xl", "2xl", "3xl"] },
    tone: { control: "select", options: ["default", "muted", "faint", "primary", "success", "warning", "destructive"] },
    weight: { control: "select", options: ["normal", "medium", "semibold"] },
    align: { control: "select", options: ["start", "center", "end"] },
    lines: { control: "select", options: [undefined, 2, 3, 4, 5, 6] },
}
```

## Default args

```tsx
{ children: "Members can continue any shared plan." }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Paragraph

```tsx
{}
```

### MutedSmall

```tsx
{
    args: { tone: "muted", size: "sm" },
    render: (args) => (<>
      <Text>Reference</Text>
      <Text {...args}/>
    </>)
}
```

### InlineSpan

```tsx
{
    args: { weight: "semibold", children: "Saved" },
    render: (args) => <Text {...args} render={<span />}/>
}
```

### Truncated

```tsx
{
    args: { truncate: true, children: "A remarkably long venue description that cannot fit in the narrow column" },
    decorators: [
        (Story) => (<div className="w-40">
        <Story />
      </div>),
    ]
}
```

### Clamped

```tsx
{
    args: {
        lines: 2,
        children: "Rewrite the onboarding emails so the first three messages explain the decision queue, the board and how to hand work back",
    },
    decorators: [
        (Story) => (<div className="w-40">
        <Story />
      </div>),
    ]
}
```

### ClampedShortText

```tsx
{
    args: { lines: 3, children: "Tidy the deploy logs" }
}
```

### WrappingLongWords

```tsx
{
    args: { children: "https://example.com/a/very/long/path/that/has/no/spaces/at/all" },
    decorators: [
        (Story) => (<div className="w-40">
        <Story />
      </div>),
    ]
}
```

### WithLeadingIcon

```tsx
{
    args: {
        size: "sm",
        tone: "muted",
        startEnhancer: <InfoIcon aria-hidden="true"/>,
        children: "Wrapped paragraph text with a leading icon that stays aligned to the first line's cap-height.",
    },
    decorators: [
        (Story) => (<div className="w-60">
        <Story />
      </div>),
    ]
}
```

### WithLeadingAndTrailingIcons

```tsx
{
    args: {
        size: "xs",
        tabular: true,
        iconAlign: "center",
        startEnhancer: <CalendarIcon aria-hidden="true"/>,
        endEnhancer: <ChevronRightIcon aria-hidden="true"/>,
        children: "18 events",
    }
}
```

### Figure

```tsx
{
    render: () => (<p className="flex items-baseline gap-2">
      <Text render={<span />} size="3xl" weight="semibold" tabular>
        4m
      </Text>
      <Text render={<span />} size="sm" tone="muted">
        10:42
      </Text>
    </p>)
}
```

### TypedLineBreaks

```tsx
{
    args: { preserveBreaks: true, children: "Bring a coat.\nDoors open at 7." }
}
```
