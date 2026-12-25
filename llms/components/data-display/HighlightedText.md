# HighlightedText

HighlightedText shows `text` with every match of `terms` marked, such as the words a search found in a result's passage. Terms match regardless of case at word boundaries; a string term matches whole words and `{ text, prefix: true }` also matches words that start with it. Each match is a native `<mark>`, which forced colours draw as highlighted text. Place it inside `Text` or an item title to take their size and tone.

Story: @alexgorbatchev/shadcn/components/data-display/HighlightedText
Source: src/components/stories/data-display/HighlightedText.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/data-display/HighlightedText.stories.tsx)

## Public imports

```tsx
import { HighlightedText } from "@alexgorbatchev/shadcn";
```

## React example

```tsx
import { HighlightedText } from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <HighlightedText
      text="Tomorrow we can look at it tomorrow morning, before the review."
      terms={["tomorrow"]}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // The terms to mark, matched regardless of case at word boundaries.
  terms: readonly HighlightTerm[];
  // The text to show.
  text: string;
}
```

## Default component

```tsx
HighlightedText
```

## Default args

```tsx
{
    text: "Tomorrow we can look at it tomorrow morning, before the review.",
    terms: ["tomorrow"],
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### WholeWords

```tsx
{
    args: { text: "To go to Toronto, tomorrow.", terms: ["to"] }
}
```

### PrefixTerms

```tsx
{
    args: { text: "Plan the planning session; the planet can wait.", terms: [{ text: "plan", prefix: true }] }
}
```

### SeveralTerms

```tsx
{
    args: {
        text: "Call the dentist about the dental plan (urgent?).",
        terms: ["dental plan", "dental", "urgent?", "  "],
    }
}
```

### WrappedMatch

```tsx
{
    args: { text: "Call the dental plan today.", terms: ["dental plan"] },
    decorators: [
        (Story) => (<div style={{ width: "8ch" }}>
        <Story />
      </div>),
    ]
}
```

### NoTerms

```tsx
{
    args: { text: "Nothing is marked without terms.", terms: [] }
}
```

### EmptyText

```tsx
{
    args: { text: "", terms: ["anything"], "aria-label": "Empty passage" }
}
```

### Unicode

```tsx
{
    args: { text: "Café, café au lait and cafés.", terms: ["café"] }
}
```
