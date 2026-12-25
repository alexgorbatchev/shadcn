# MermaidDiagram

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/MermaidDiagram
Source: src/components/stories/assistant-ui/elements/data-visualization/MermaidDiagram.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/data-visualization/MermaidDiagram.stories.tsx)

## Public imports

```tsx
import { MermaidDiagram } from "@alexgorbatchev/shadcn/assistant-ui/mermaid-diagram";
import { PortalProvider } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useState } from "react";
```

## React example

```tsx
import { MermaidDiagram } from "@alexgorbatchev/shadcn/assistant-ui/mermaid-diagram";

export function Example() {
  return <MermaidDiagram code={"graph LR\n A -->"} streaming />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  code: string;
  streaming?: boolean;
}
```

## Default component

```tsx
MermaidDiagram
```

## Default args

```tsx
{ code: "graph LR\n  A[Read] --> B[Build]\n  B --> C[Verify]" }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### ExpandAndZoom

```tsx
{
    render: function Render(args) {
        const [container, setContainer] = useState<HTMLElement | null>(null);
        return (<section aria-label="Diagram portal" ref={setContainer}>
        <PortalProvider container={container}>
          <MermaidDiagram {...args}/>
        </PortalProvider>
      </section>);
    }
}
```

### Streaming

```tsx
{
    args: { streaming: true, code: "graph LR\n A -->" }
}
```

### Invalid

```tsx
{
    args: { code: "graph LR\n A -->" }
}
```
