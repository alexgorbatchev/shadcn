# SyntaxHighlighter

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/code-diffs/SyntaxHighlighter
Source: src/components/stories/assistant-ui/native/code-diffs/SyntaxHighlighter.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/native/code-diffs/SyntaxHighlighter.stories.tsx)

## Public imports

```tsx
import { SyntaxHighlighter } from "@alexgorbatchev/shadcn/assistant-ui/native/syntax-highlighter";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  theme?: Theme | Themes;
}
```

## Default component

```tsx
SyntaxHighlighter
```

## Default args

```tsx
{ code: "const ready = true;", language: "typescript" }
```

## Default render

```tsx
(args) => (<NativeMarkdownFixture text={`\`\`\`${args.language}\n${args.code}\n\`\`\``} components={{ SyntaxHighlighter }}/>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### SettledCode

```tsx
{}
```

### UnknownLanguage

```tsx
{
    args: { language: "unregistered-language", code: "plain content" }
}
```
