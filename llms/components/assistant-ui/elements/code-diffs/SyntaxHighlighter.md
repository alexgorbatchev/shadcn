# SyntaxHighlighter

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/code-diffs/SyntaxHighlighter
Source: src/components/stories/assistant-ui/elements/code-diffs/SyntaxHighlighter.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/code-diffs/SyntaxHighlighter.stories.tsx)

## Public imports

```tsx
import { SyntaxHighlighter } from "@alexgorbatchev/shadcn/assistant-ui/syntax-highlighter";
```

## Default component

```tsx
SyntaxHighlighter
```

## Default render

```tsx
(args) => (<NativeMarkdownFixture text={`\`\`\`${args.language}\n${args.code}\n\`\`\``} components={{ SyntaxHighlighter }}/>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: { code: "const ready = true;", language: "typescript" }
}
```

### LightTheme

```tsx
{
    args: { code: "const ready = true;", language: "typescript" },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: { code: "const ready = true;", language: "typescript" },
    globals: { theme: "dark" }
}
```

### ConsumerPalette

```tsx
{
    args: { code: "const ready = true;", language: "typescript" }
}
```
