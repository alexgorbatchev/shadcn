# GenerativeUiTheme

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/GenerativeUiTheme
Source: src/components/stories/assistant-ui/elements/data-visualization/GenerativeUiTheme.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/data-visualization/GenerativeUiTheme.stories.tsx)

## Public imports

```tsx
import { GenerativeUi } from "@alexgorbatchev/shadcn/assistant-ui/generative-ui";
import { Button, DensityProvider } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import type { ReactElement } from "react";
import { useState } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  node: unknown;
  context?: GenerativeUIRenderContext;
}
```

## Default component

```tsx
GenerativeUi
```

## Default args

```tsx
{
    node: {
        $type: "Form",
        $action: { type: "save" },
        children: [
            { $type: "Input", label: "Workspace", name: "workspace" },
            { $type: "Button", label: "Save plan", buttonStyle: "primary", submit: true },
        ],
    },
    context: { status: "done", dispatch: fn() },
}
```

## Default render

```tsx
function Render(args): ReactElement {
    const [isCompact, setIsCompact] = useState(false);
    return (<DensityProvider density={isCompact ? "compact" : "comfortable"}>
        <div className="flex flex-col gap-4">
          <GenerativeUi {...args}/>
          <Button aria-label="Density reference">Native reference</Button>
          <Button onClick={() => setIsCompact(true)}>Compact density</Button>
        </div>
      </DensityProvider>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### NativeFormDensity

```tsx
{}
```
