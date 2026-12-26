# VirtualDataGrid

Story: @alexgorbatchev/shadcn/components/data-display/VirtualDataGrid
Source: src/components/stories/data-display/VirtualDataGrid.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/VirtualDataGrid.stories.tsx)

## Public imports

```tsx
import { DataGridCells } from "@alexgorbatchev/shadcn/data-grid";
import { TableRow } from "@alexgorbatchev/shadcn";
import { VirtualDataGrid } from "@alexgorbatchev/shadcn/virtual-data-grid";
```

## Supporting imports

```tsx
import { useState, type ReactElement } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  label: string;
  table: DataGridTable<T, TSelected>;
  estimateRowHeight?: number;
  // Reserve one fill column's native current size and hide optional columns that do not fit, in their chosen order.
  // The fill column may shrink toward `minSize` when only required columns remain. Replaces
  // `meta.visibleFrom` breakpoints; saved visibility and widths are unchanged. Use exactly one fill column, and
  // ensure required columns' minima plus its minimum fit the smallest supported container. Only leaf headers resize.
  // Pair with `fitDataGridColumnSizing` and `constrainDataGridColumnSizing` to preserve preferred widths separately
  // from rendered widths and constrain native pointer resizing.
  fitColumns?: boolean;
  // Fill a bounded parent instead of using maxHeight.
  height?: "fill" | "auto";
  maxHeight?: string | number;
  // Reports usable width; derive the sizing atom with `fitDataGridColumnSizing`, keeping preferences unchanged.
  onFitWidthChange?: ((width: number) => void);
  // Receives the IDs of columns temporarily hidden by fitting, in place of the inline notice.
  onHiddenColumnsChange?: ((ids: readonly string[]) => void);
  overscan?: number;
  // Renders one row. Spread `props` onto the row element and render `DataGridCells` inside it; the default renders a
  // plain `TableRow` marked selected while the row is selected.
  renderRow?: ((row: DataGridRow<T>, props: IVirtualDataGridRowProps) => ReactNode);
  // Row IDs that stay rendered while scrolled out of view, such as rows with an open editor.
  retainedRowIds?: readonly string[];
  // A row cursor from `useDataGridRowCursor`: the grid becomes one tab stop whose cursor row holds focus, rows set
  // `aria-selected`, and clicks select with Finder's Shift and Mod gestures. Controls inside rows should leave the tab
  // order, since each row is its own keyboard target.
  rowCursor?: IDataGridRowCursor;
  // Whether a scroll offset change synchronously refreshes the visible row range. Defaults to true.
  useFlushSync?: boolean;
}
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
    render: () => (<VirtualDataGridExample files={fixture_gridFiles} width={420} responsive fitColumns preferredFillSize={240} showFittedColumnsInPicker/>)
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
      <VirtualDataGridExample files={fixture_gridFiles} height="fill" width={300} responsive fitColumns/>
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
