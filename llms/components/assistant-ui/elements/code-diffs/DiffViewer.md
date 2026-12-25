# DiffViewer

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/code-diffs/DiffViewer
Source: src/components/stories/assistant-ui/elements/code-diffs/DiffViewer.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/code-diffs/DiffViewer.stories.tsx)

## Public imports

```tsx
import { DiffViewer } from "@alexgorbatchev/shadcn/assistant-ui/diff-viewer";
import { DensityProvider } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { applyPatch } from "diff";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  className?: string;
  copyable?: boolean;
  maxCollapsedLines?: number;
  newFile?: IDiffViewerInputFile;
  oldFile?: IDiffViewerInputFile;
  patch?: string;
  showIcon?: boolean;
  showLineNumbers?: boolean;
  showStats?: boolean;
  size?: "default" | "sm" | "lg" | null;
  variant?: "default" | "ghost" | "muted" | null;
  viewMode?: "split" | "unified";
}
```

## Default component

```tsx
DiffViewer
```

## Default args

```tsx
{ oldFile: { name: "before.ts", content: previous }, newFile: { name: "after.ts", content: next } }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Unified

```tsx
{}
```

### Split

```tsx
{
    args: { viewMode: "split" }
}
```

### Patch

```tsx
{
    args: { patch }
}
```

### Collapsed

```tsx
{
    args: { maxCollapsedLines: 1 }
}
```

### CopyPatch

```tsx
{}
```

### NoContent

```tsx
{
    args: { oldFile: undefined, newFile: undefined }
}
```

### MalformedPatch

```tsx
{
    args: { ...NoContent.args, patch: "not a unified patch" }
}
```

### Plain

```tsx
{
    args: { showLineNumbers: false, showStats: false, copyable: false }
}
```

### MarkdownIntegration

```tsx
{
    render: () => (<NativeMarkdownFixture text={`\`\`\`diff\n${patch}\`\`\``} components={{ SyntaxHighlighter: DiffViewer }}/>)
}
```

### CompactDark

```tsx
{
    globals: { theme: "dark", density: "compact" },
    args: { size: "sm", showIcon: true }
}
```

### ComfortableLight

```tsx
{
    globals: { theme: "light", density: "comfortable" },
    args: { size: "lg", variant: "muted" }
}
```

### Ghost

```tsx
{
    args: { variant: "ghost" }
}
```

### DensityComparison

```tsx
{
    render: (args) => (<>
      <DensityProvider density="compact">
        <DiffViewer {...args} role="region" aria-label="Compact diff"/>
      </DensityProvider>
      <DensityProvider density="comfortable">
        <DiffViewer {...args} role="region" aria-label="Comfortable diff"/>
      </DensityProvider>
    </>)
}
```
