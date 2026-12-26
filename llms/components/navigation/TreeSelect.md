# TreeSelect

Story: @alexgorbatchev/shadcn/components/navigation/TreeSelect
Source: src/components/stories/navigation/TreeSelect.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/navigation/TreeSelect.stories.tsx)

## Public imports

```tsx
import { Button } from "@alexgorbatchev/shadcn";
import { TreeSelect, type ITreeSelectNode, type ITreeSelectProps } from "@alexgorbatchev/shadcn/tree";
```

## Supporting imports

```tsx
import { ShieldBanIcon } from "lucide-react";
import { useState, type ReactElement } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // Names the tree, such as "Destination".
  label: string;
  nodes: readonly ITreeSelectNode[];
  // Called with a node chosen by click, Enter or Space; nodes with a `disabledReason` are never chosen.
  onValueChange: (id: string) => void;
  // The chosen node's id, or null while nothing is chosen.
  value: string | null;
  // The node where the item sits now, marked with `currentLabel`.
  currentId?: string;
  // Defaults to "Current location".
  currentLabel?: string;
  // Shown when the filter matches nothing; defaults to "No matches".
  emptyLabel?: string;
  // Names the filter field; defaults to "Filter".
  filterLabel?: string;
  filterPlaceholder?: string;
  // Stretch the destination list to fill remaining vertical space inside a flex parent.
  grow?: boolean;
  isDisabled?: boolean;
}
```

## Default component

```tsx
TreeSelect
```

## Default render

```tsx
() => <Picker />
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Hierarchy

```tsx
{}
```

### GrowingHeight

```tsx
{
    render: () => (<div className="flex h-[500px] w-[360px] flex-col">
      <TreeSelect nodes={destinations.slice(0, 1)} value="homepage" currentId="navigation" label="Destination" filterLabel="Filter places" filterPlaceholder="Filter places" grow onValueChange={choose}/>
    </div>)
}
```

### FilterAndKeys

```tsx
{}
```

### NoMatches

```tsx
{}
```

### SpaceAndDisabled

```tsx
{
    render: () => <Picker />
}
```

### Disabled

```tsx
{
    render: () => <Picker isDisabled/>
}
```

### RefusedChoiceUnselected

```tsx
{
    render: function Render() {
        const [refused, setRefused] = useState(false);
        const dynamicNodes: ITreeSelectNode[] = destinations.map((root) => root.id !== "website"
            ? root
            : {
                ...root,
                children: root.children?.map((child) => child.id === "homepage" && refused ? { ...child, disabledReason: "Can't move here" } : child),
            });
        return (<div className="flex w-[360px] flex-col gap-2">
        <TreeSelect nodes={dynamicNodes} value="homepage" currentId="navigation" label="Destination" onValueChange={choose}/>
        <Button variant="outline" onClick={() => setRefused(true)}>
          <ShieldBanIcon data-icon="inline-start" aria-hidden="true"/>
          Refuse choice
        </Button>
      </div>);
    }
}
```
