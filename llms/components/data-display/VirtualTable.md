# VirtualTable

Story: @alexgorbatchev/shadcn/components/data-display/VirtualTable
Source: src/components/stories/data-display/VirtualTable.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/VirtualTable.stories.tsx)

## Public imports

```tsx
import { VirtualTable } from "@alexgorbatchev/shadcn/virtual-table";
import { TableCell, TableColumn, TableColumnGroup, TableHead, TableRow, Button } from "@alexgorbatchev/shadcn";
```

## Default component

```tsx
VirtualTable
```

## Default args

```tsx
{
    items: fixture_virtualRows,
    getItemKey: (item) => item,
    label: "Items",
    maxHeight: 300,
    header: (<TableRow>
        <TableHead scope="col">Name</TableHead>
      </TableRow>),
    renderRow: (item, props) => (<TableRow {...props}>
        <TableCell>
          <Button>{item}</Button>
        </TableCell>
      </TableRow>),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### LargeCollection

```tsx
{}
```

### RetainedRow

```tsx
{
    args: { retainedKeys: ["Item 500"] }
}
```

### ResponsiveColumns

```tsx
{
    args: {
        columns: (<TableColumnGroup>
        <TableColumn />
        <TableColumn visibleFrom="container-sm" width={80}/>
        <TableColumn width={60}/>
      </TableColumnGroup>),
        header: (<TableRow>
        <TableHead scope="col">Name</TableHead>
        <TableHead scope="col" visibleFrom="container-sm">
          Kind
        </TableHead>
        <TableHead scope="col">Size</TableHead>
      </TableRow>),
        renderRow: (item, props) => (<TableRow {...props}>
        <TableCell>{item}</TableCell>
        <TableCell visibleFrom="container-sm">File</TableCell>
        <TableCell>1 KB</TableCell>
      </TableRow>),
    },
    render: (args) => (<div style={{ width: 350 }}>
      <VirtualTable {...args}/>
    </div>)
}
```

### SmoothScrollToStart

```tsx
{
    args: {
        estimateRowHeight: 25,
        renderRow: (item, props) => (<TableRow {...props}>
        <TableCell className="py-0">
          <div className="flex h-6 items-center">{item}</div>
        </TableCell>
      </TableRow>),
    }
}
```

### HiddenKeepsRowSizes

```tsx
{
    args: SmoothScrollToStart.args,
    render: (args) => (<div data-testid="HiddenKeepsRowSizes">
      <VirtualTable {...args}/>
    </div>)
}
```

### Fill

```tsx
{
    args: { height: "fill", maxHeight: 100 },
    render: (args) => (<div style={{ height: 400 }}>
      <VirtualTable {...args}/>
    </div>)
}
```
