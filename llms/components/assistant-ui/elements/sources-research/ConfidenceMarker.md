# ConfidenceMarker

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/sources-research/ConfidenceMarker
Source: src/components/stories/assistant-ui/elements/sources-research/ConfidenceMarker.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/sources-research/ConfidenceMarker.stories.tsx)

## Public imports

```tsx
import { ConfidenceMarker } from "@alexgorbatchev/shadcn/assistant-ui/confidence-marker";
```

## Supporting imports

```tsx
import { useState } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  claims: readonly IConfidenceClaim[];
  hoveredId: string;
  onHover?: ((id: string) => void);
}
```

## Default component

```tsx
ConfidenceMarker
```

## Default args

```tsx
{
    hoveredId: "",
    onHover: fn(),
    claims: [
        { id: "claim", text: "The component is accessible.", confidence: "grounded", basis: "Browser interaction tests" },
    ],
}
```

## Default render

```tsx
function Interactive(args) {
    const [hoveredId, setHoveredId] = useState(args.hoveredId);
    return (<ConfidenceMarker {...args} hoveredId={hoveredId} onHover={(id) => {
            args.onHover?.(id);
            setHoveredId(id);
        }}/>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Grounded

```tsx
{}
```

### Inferred

```tsx
{
    args: {
        claims: [
            {
                id: "claim",
                text: "The service may be restarting.",
                confidence: "inferred",
                basis: "Connection was interrupted",
            },
        ],
        hoveredId: "claim",
    }
}
```

### Uncertain

```tsx
{
    args: {
        claims: [
            {
                id: "claim",
                text: "The release includes this feature.",
                confidence: "uncertain",
                basis: "No release notes available",
            },
        ],
        hoveredId: "claim",
    }
}
```
