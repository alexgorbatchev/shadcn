# MermaidDiagram

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/data-visualization/MermaidDiagram
Source: src/components/stories/assistant-ui/native/data-visualization/MermaidDiagram.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/native/data-visualization/MermaidDiagram.stories.tsx)

## Public imports

```tsx
import { MermaidDiagram } from "@alexgorbatchev/shadcn/assistant-ui/native/mermaid-diagram";
```

## Default component

```tsx
MermaidDiagram
```

## Default render

````tsx
() => (<NativeMarkdownFixture text={"```mermaid\ngraph LR\n A[Read] --> B[Verify]\n```"} components={{ SyntaxHighlighter: MermaidDiagram }}/>)
````

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### NativeMarkdownDiagram

```tsx
{}
```
