# Tree

Story: @alexgorbatchev/shadcn/components/navigation/Tree
Source: src/components/stories/navigation/Tree.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/navigation/Tree.stories.tsx)

## Public imports

```tsx
import { Tree, TreeItem, TreeItemAction, TreeItemDot, TreeItemStatusIcon, useTree, syncDataLoaderFeature, hotkeysCoreFeature, selectionFeature, type ItemInstance, type TreeItemStatus } from "@alexgorbatchev/shadcn/tree";
import { Button, ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuGroup, ContextMenuItem, DropdownMenu, DropdownMenuContent, IconText, InlineEdit, type MenuPoint } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { EllipsisIcon, InfoIcon, PencilIcon, ScanSearchIcon } from "lucide-react";
import { useRef, useState } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  label: string;
  tree: TreeInstance<T>;
  analytics?: false | IAnalyticsOptions;
  density?: Density;
  // Take remaining vertical space inside a flex parent while keeping rows packed from the top.
  grow?: boolean;
  renderIcon?: ((item: ItemInstance<T>) => ReactNode);
  renderItem?: ((item: ItemInstance<T>) => ReactNode);
  renderLabel?: ((item: ItemInstance<T>) => ReactNode);
  // Mounts only the rows of the caller's scroll window, such as a virtualizer's, while navigation, selection and
  // drag and drop still cover every item. Rows sit absolutely at `start` inside a container `height` tall, and
  // `measure` receives each mounted row with its `data-index`. Give the tree's `scrollToItem` the window's own
  // scroll, so arrow keys reach rows outside the window.
  rowWindow?: ITreeRowWindow;
  // Whether a pointer drag draws the insertion line; turn it off where rows draw their own drop feedback.
  showDropIndicator?: boolean;
  variant?: "default" | "sidebar";
}
```

## Default render

```tsx
() => <Example />
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### LinkRows

```tsx
{
    render: () => <LinkExample />
}
```

### ControlledDropHint

```tsx
{
    render: () => <LinkExample />
}
```

### ConstrainedRows

```tsx
{
    render: () => (<div className="w-[260px]">
      <Example isComposed isConstrained/>
    </div>)
}
```

### Default

```tsx
{}
```

### ComposedRows

```tsx
{
    render: () => <Example isComposed/>
}
```

### EditableRows

```tsx
{
    render: () => <EditableExample />
}
```

### DimmedRows

```tsx
{
    render: () => <DimmedExample />
}
```

### NewActivity

```tsx
{
    render: () => <NewActivityExample />
}
```

### StatusRows

```tsx
{
    render: () => <StatusRowsExample />
}
```
