# GenerativeUiTheme

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/GenerativeUiTheme
Source: src/components/stories/assistant-ui/elements/data-visualization/GenerativeUiTheme.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/data-visualization/GenerativeUiTheme.stories.tsx)

## Public imports

```tsx
import { GenerativeUi } from "@alexgorbatchev/shadcn/assistant-ui/generative-ui";
import { Button, DensityProvider } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import type { ReactElement } from "react";
import { useState } from "react";
import { Rows3Icon, RulerIcon } from "lucide-react";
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
            {
                $type: "Button",
                label: "",
                buttonStyle: "primary",
                submit: true,
                children: [
                    { $type: "Icon", name: "check" },
                    { $type: "Text", value: "Save plan", size: "sm" },
                ],
            },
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
          <div role="group" aria-label="Compare control density" className="flex flex-wrap items-center gap-2">
            <Button variant="outline" aria-label="Density reference" disabled>
              <RulerIcon aria-hidden="true" data-icon="inline-start"/>
              Native reference
            </Button>
            <Button variant="outline" onClick={() => setIsCompact(true)}>
              <Rows3Icon aria-hidden="true" data-icon="inline-start"/>
              Compact density
            </Button>
          </div>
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
