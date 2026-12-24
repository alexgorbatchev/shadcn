# DiffViewerHeader

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/code-diffs/DiffViewerHeader
Source: src/components/stories/assistant-ui/elements/code-diffs/DiffViewerHeader.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/code-diffs/DiffViewerHeader.stories.tsx)

## Public imports

```tsx
import { DiffViewerHeader } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
DiffViewerHeader
```

## Default args

```tsx
{
    oldName: "before.ts",
    newName: "after.ts",
    additions: 1,
    deletions: 2,
    showIcon: true,
    copyText: "changed lines",
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### ShadcnPreset

```tsx
{
    globals: { preset: "shadcn" }
}
```

### ExtraContent

```tsx
{
    args: { children: <span>2 kept</span> }
}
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

### OriginalNameOnly

```tsx
{
    render: () => <DiffViewerHeader oldName="removed.ts" deletions={4}/>
}
```

### NewNameOnly

```tsx
{
    render: () => <DiffViewerHeader newName="new.ts"/>
}
```

### NoFilename

```tsx
{
    render: () => <DiffViewerHeader />
}
```
