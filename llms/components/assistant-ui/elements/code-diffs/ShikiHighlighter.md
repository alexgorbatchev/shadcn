# ShikiHighlighter

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/code-diffs/ShikiHighlighter
Source: src/components/stories/assistant-ui/elements/code-diffs/ShikiHighlighter.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/code-diffs/ShikiHighlighter.stories.tsx)

## Public imports

```tsx
import { ShikiHighlighter } from "@alexgorbatchev/shadcn/assistant-ui/shiki-highlighter";
```

## React example

```tsx
import { ShikiHighlighter } from "@alexgorbatchev/shadcn/assistant-ui/shiki-highlighter";

export function Example() {
  return <ShikiHighlighter code="const ready = true;" language="typescript" streaming />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  code: string;
  highlightLines?: readonly number[];
  // Skips tokenization and renders the plain code while `true`.
  streaming?: boolean;
  theme?: Theme | Themes;
}
```

## Default component

```tsx
ShikiHighlighter
```

## Story controls

```tsx
{
    theme: {
        description: "Syntax colors follow the active theme by default.",
        table: { defaultValue: { summary: "Theme tokens" } },
    },
}
```

## Default render

```tsx
(args) => <ShikiHighlighter {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: { code: "const ready = true;", language: "typescript", streaming: true }
}
```

### Highlighted

```tsx
{
    args: { ...Default.args, streaming: false, highlightLines: [1] }
}
```

### LightTheme

```tsx
{
    args: { code: "const ready = true;", language: "typescript", streaming: true },
    globals: { theme: "light" }
}
```

### CompactLightHighlighted

```tsx
{
    args: { ...Default.args, streaming: false, highlightLines: [1] },
    globals: { theme: "light", density: "compact" }
}
```

### DarkTheme

```tsx
{
    args: { code: "const ready = true;", language: "typescript", streaming: true },
    globals: { theme: "dark" }
}
```

### ConsumerPalette

```tsx
{
    args: { code: "const ready = true;", language: "typescript" }
}
```

### AliasedLanguage

```tsx
{
    args: {
        code: "const first = true;\nconst second = false;",
        language: "review-ts",
        langAlias: { "review-ts": "typescript" },
        preloadLanguages: ["javascript"],
        highlightLines: [2],
        theme: { light: "github-light", dark: "github-dark" },
    }
}
```

### CustomGrammar

```tsx
{
    args: {
        code: "READY review",
        language: "review-language",
        preloadLanguages: [fixture_reviewLanguage],
        highlightLines: [1],
    }
}
```

### LazyGrammar

```tsx
{
    args: { ...CustomGrammar.args, preloadLanguages: [fixture_reviewLanguageLoader] }
}
```

### Oniguruma

```tsx
{
    args: { ...Highlighted.args, engine: "oniguruma" }
}
```

### PlainText

```tsx
{
    args: { code: "An unformatted result", language: "text" }
}
```
