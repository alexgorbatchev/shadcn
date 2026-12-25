# DiffViewerLine

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/code-diffs/DiffViewerLine
Source: src/components/stories/assistant-ui/elements/code-diffs/DiffViewerLine.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/code-diffs/DiffViewerLine.stories.tsx)

## Public imports

```tsx
import { DiffViewerLine } from "@alexgorbatchev/shadcn/assistant-ui/diff-viewer-line";
```

## React example

```tsx
import { DiffViewerLine } from "@alexgorbatchev/shadcn/assistant-ui/diff-viewer-line";

export function Example() {
  return (
    <DiffViewerLine line={{ type: "add", content: "added call()", newLineNumber: 7 }} />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  line: IParsedDiffLine;
  showLineNumbers?: boolean;
  // Syntax colours of the file's lines.
  tokens?: DiffTokens;
}
```

## Default component

```tsx
DiffViewerLine
```

## Default args

```tsx
{ line: { type: "add", content: "added call()", newLineNumber: 7 } }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### CompactDark

```tsx
{
    globals: { theme: "dark", density: "compact" }
}
```

### ComfortableLight

```tsx
{
    globals: { theme: "light", density: "comfortable" }
}
```
