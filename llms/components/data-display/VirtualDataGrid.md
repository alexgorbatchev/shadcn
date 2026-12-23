# VirtualDataGrid

Story: @alexgorbatchev/shadcn/components/data-display/VirtualDataGrid
Source: src/components/stories/data-display/VirtualDataGrid.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/VirtualDataGrid.stories.tsx)

## Public imports

```tsx
import { DataGridCells } from "@alexgorbatchev/shadcn/data-grid";
import { TableRow } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useState, type ReactElement } from "react";
```

## Default render

```tsx
() => <VirtualDataGridExample files={fixture_gridFiles}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### LargeCollection

```tsx
{}
```

### SelectedRow

```tsx
{}
```

### KeyboardResizing

```tsx
{}
```

### CustomRows

```tsx
{
    render: () => <CustomRowsExample />
}
```

### RetainedRow

```tsx
{
    render: () => <VirtualDataGridExample files={fixture_gridFiles} retainedRowIds={["file-500"]}/>
}
```

### AlignedHeaders

```tsx
{}
```

### NarrowContainer

```tsx
{
    render: () => <VirtualDataGridExample files={fixture_gridFiles} width={360}/>
}
```

### FittedColumns

```tsx
{
    render: () => <VirtualDataGridExample files={fixture_gridFiles} width={420} fitColumns/>
}
```

### PreferredFillWidth

```tsx
{
    render: () => <VirtualDataGridExample files={fixture_gridFiles} width={420} fitColumns preferredFillSize={240}/>
}
```

### FittedColumnGroups

```tsx
{
    render: () => <VirtualDataGridExample files={fixture_gridFiles} width={420} fitColumns grouped/>
}
```

### Fill

```tsx
{
    render: () => (<div style={{ height: 400 }}>
      <VirtualDataGridExample files={fixture_gridFiles} height="fill" width={300} fitColumns/>
    </div>)
}
```

### RowCursorPointer

```tsx
{
    render: () => <VirtualDataGridExample files={fixture_gridFiles} cursor={{}}/>
}
```

### RowCursorKeyboard

```tsx
{
    render: () => <VirtualDataGridExample files={fixture_gridFiles} cursor={{}}/>
}
```

### RowCursorOwnedSelection

```tsx
{
    render: function Example() {
        const [gestures, setGestures] = useState<string[]>([]);
        return (<div className="grid gap-3">
        <p role="status" aria-label="Gestures">
          {gestures.join(" ")}
        </p>
        <VirtualDataGridExample files={fixture_gridFiles} cursor={{
                keyboard: false,
                onSelectionChange: (change) => setGestures((current) => [...current, `${change.gesture}:${change.rowIds.join(",")}`]),
            }}/>
      </div>);
    }
}
```
