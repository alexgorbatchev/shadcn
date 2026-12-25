# QuoteReply

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/QuoteReply
Source: src/components/stories/assistant-ui/elements/conversations/QuoteReply.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/conversations/QuoteReply.stories.tsx)

## Public imports

```tsx
import { QuoteReply } from "@alexgorbatchev/shadcn/assistant-ui/quote-reply";
```

## React example

```tsx
import { QuoteReply } from "@alexgorbatchev/shadcn/assistant-ui/quote-reply";

export function Example() {
  return (
    <QuoteReply
      before="The "
      selection="request"
      after=" is ready."
      actions={[{ key: "explain", label: "Explain", icon: "explain" }]}
      toolbarVisible
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  actions: readonly IQuoteAction[];
  after: string;
  before: string;
  selection: string;
  toolbarVisible: boolean;
  onAction?: ((key: string) => void);
  quoted?: string;
}
```

## Default component

```tsx
QuoteReply
```

## Default render

```tsx
(args) => <QuoteReply {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        before: "The ",
        selection: "request",
        after: " is ready.",
        actions: [{ key: "explain", label: "Explain", icon: "explain" }],
        toolbarVisible: true,
        onAction: fn(),
    }
}
```

### QuotedReply

```tsx
{
    args: { ...Default.args, toolbarVisible: false, quoted: "The selected request" }
}
```

### LightTheme

```tsx
{
    args: {
        before: "The ",
        selection: "request",
        after: " is ready.",
        actions: [{ key: "explain", label: "Explain", icon: "explain" }],
        toolbarVisible: true,
        onAction: fn(),
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        before: "The ",
        selection: "request",
        after: " is ready.",
        actions: [{ key: "explain", label: "Explain", icon: "explain" }],
        toolbarVisible: true,
        onAction: fn(),
    },
    globals: { theme: "dark" }
}
```
