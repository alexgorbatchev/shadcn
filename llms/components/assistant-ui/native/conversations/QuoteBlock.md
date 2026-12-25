# QuoteBlock

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/conversations/QuoteBlock
Source: src/components/stories/assistant-ui/native/conversations/QuoteBlock.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/native/conversations/QuoteBlock.stories.tsx)

## Public imports

```tsx
import { QuoteBlock } from "@alexgorbatchev/shadcn/assistant-ui/native/quote-block";
```

## React example

```tsx
import { QuoteBlock } from "@alexgorbatchev/shadcn/assistant-ui/native/quote-block";

export function Example() {
  return (
    <QuoteBlock text="Selected content from the previous answer" messageId="previous" />
  );
}
```

## Default component

```tsx
QuoteBlock
```

## Default args

```tsx
{ text: "Selected content from the previous answer", messageId: "previous" }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### QuotedText

```tsx
{}
```
