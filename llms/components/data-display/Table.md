# Table

Story: @alexgorbatchev/shadcn/components/data-display/Table
Source: src/components/stories/data-display/Table.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/Table.stories.tsx)

## Public imports

```tsx
import { Dialog, DialogContent, DialogTitle, DialogDescription, DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuGroup, DropdownMenuLabel, DropdownMenuItem, Table, TableBody, TableCaption, TableCell, TableColumn, TableColumnGroup, TableFooter, TableHead, TableHeader, TableRow, Button, DirectionProvider, Checkbox, Input, Field, FieldGroup, FieldLabel, OptionSelect } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import type { ComponentProps, ReactElement } from "react";
import { useId, useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, MoreHorizontalIcon, MoveHorizontalIcon } from "lucide-react";
import {
  columnFilteringFeature,
  columnVisibilityFeature,
  createColumnHelper,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_includesString,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
```

## React example

```tsx
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@alexgorbatchev/shadcn";

export function Example() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead textAlign="start">Track</TableHead>
          <TableHead textAlign="center">Length</TableHead>
          <TableHead textAlign="end">BPM</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell textAlign="start">First light</TableCell>
          <TableCell textAlign="center">5:00</TableCell>
          <TableCell textAlign="end">123</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  density?: Density;
  layout?: "auto" | "fixed";
  scrollContainer?: "self" | "parent";
}
```

## Default component

```tsx
Table
```

## Default render

```tsx
(args) => (<Table {...args}>
      <TableCaption>Invoices</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Invoice</TableHead>
          <TableHead scope="col">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>INV-001</TableCell>
          <TableCell>$250.00</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell>Total</TableCell>
          <TableCell>$250.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### AlignedColumns

```tsx
{
    render: () => (<Table>
      <TableHeader>
        <TableRow>
          <TableHead textAlign="start">Track</TableHead>
          <TableHead textAlign="center">Length</TableHead>
          <TableHead textAlign="end">BPM</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell textAlign="start">First light</TableCell>
          <TableCell textAlign="center">5:00</TableCell>
          <TableCell textAlign="end">123</TableCell>
        </TableRow>
      </TableBody>
    </Table>)
}
```

### Default

```tsx
{}
```

### Compact

```tsx
{
    args: { density: "compact" }
}
```

### ComfortableLines

```tsx
{
    globals: { density: "comfortable" }
}
```

### RightToLeft

```tsx
{
    args: { dir: "rtl" }
}
```

### DataTableSorting

```tsx
{
    render: (args) => <InvoiceTable {...args}/>
}
```

### DataTableFiltering

```tsx
{
    render: (args) => <InvoiceTable {...args}/>
}
```

### DataTablePagination

```tsx
{
    render: (args) => <InvoiceTable {...args}/>
}
```

### DataTableSelection

```tsx
{
    render: (args) => <InvoiceTable {...args}/>
}
```

### DataTableVisibility

```tsx
{
    render: (args) => <InvoiceTable {...args}/>
}
```

### DataTableCompact

```tsx
{
    render: (args) => <InvoiceTable {...args}/>,
    args: { density: "compact" }
}
```

### DataTableRightToLeft

```tsx
{
    render: (args) => (<DirectionProvider direction="rtl">
      <div dir="rtl" lang="ar">
        <InvoiceTable {...args} isRtl/>
      </div>
    </DirectionProvider>)
}
```

### DataTableCompactRightToLeft

```tsx
{
    render: (args) => (<DirectionProvider direction="rtl">
      <div dir="rtl" lang="ar">
        <InvoiceTable {...args} isRtl/>
      </div>
    </DirectionProvider>),
    args: { density: "compact" }
}
```

### DataTableRowActions

```tsx
{
    render: (args) => <InvoiceTable {...args} hasRowActions/>
}
```

### FixedLayout

```tsx
{
    render: () => (<div style={{ width: 280 }}>
      <Table layout="fixed">
        <TableHeader>
          <TableRow>
            <TableHead truncate>Title</TableHead>
            <TableHead>Album</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell truncate title="A very long track title that exceeds its column">
              A very long track title that exceeds its column
            </TableCell>
            <TableCell truncate>A very long album title that exceeds its column</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>)
}
```

### ResponsiveColumns

```tsx
{
    render: function ResponsiveColumns() {
        const [isWide, setWide] = useState(false);
        return (<div className="flex flex-col items-start gap-4">
        <Button onClick={() => setWide(!isWide)}>
          <MoveHorizontalIcon aria-hidden="true" data-icon="inline-start"/>
          Resize table
        </Button>
        <div className={isWide ? "w-[600px]" : "w-[350px]"}>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead visibleFrom="container-sm">BPM</TableHead>
                <TableHead visibleFrom="container-md">Format</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>First light</TableCell>
                <TableCell visibleFrom="container-sm">123</TableCell>
                <TableCell visibleFrom="container-md">FLAC</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </div>);
    }
}
```

### ResponsiveColumnWidths

```tsx
{
    render: function ResponsiveColumnWidths() {
        const [isWide, setWide] = useState(false);
        return (<div className="flex flex-col items-start gap-4">
        <Button onClick={() => setWide(!isWide)}>
          <MoveHorizontalIcon aria-hidden="true" data-icon="inline-start"/>
          Resize table
        </Button>
        {/* The outer width differs from the table container, as when a scroll viewport narrows the table. */}
        <div className={isWide ? "w-[420px]" : "w-[390px]"}>
          <Table layout="fixed">
            <TableColumnGroup>
              <TableColumn />
              <TableColumn visibleFrom="container-sm" width={60}/>
            </TableColumnGroup>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead visibleFrom="container-sm">BPM</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>First light</TableCell>
                <TableCell visibleFrom="container-sm">123</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </div>);
    }
}
```

### RowStripes

```tsx
{
    render: (): ReactElement => (<Table>
      <TableBody>
        <TableRow stripe="rgb(229, 72, 77)">
          <TableCell>Red track</TableCell>
          <TableCell>Artist</TableCell>
        </TableRow>
        <TableRow stripe="rgb(0, 144, 255)" aria-selected>
          <TableCell>Selected blue track</TableCell>
          <TableCell>Artist</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Uncolored track</TableCell>
          <TableCell>Artist</TableCell>
        </TableRow>
      </TableBody>
    </Table>)
}
```

### KeyboardFocus

```tsx
{
    render: FocusableRowsExample
}
```

### KeyboardFocusCompact

```tsx
{
    render: FocusableRowsExample,
    globals: { density: "compact" }
}
```

### KeyboardFocusTouch

```tsx
{
    render: FocusableRowsExample,
    globals: { density: "touch" }
}
```

### KeyboardFocusRightToLeft

```tsx
{
    render: FocusableRowsExample,
    args: { dir: "rtl" }
}
```

### WrappedColumn

```tsx
{
    render: () => (<div data-testid="narrow" className="w-[300px]">
      <Table aria-label="Weekly change">
        <TableHeader>
          <TableRow>
            <TableHead wrap>Measure</TableHead>
            <TableHead>Change</TableHead>
            <TableHead>Last 7 days</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell wrap>Lowest overnight heart rate</TableCell>
            <TableCell>+2 bpm</TableCell>
            <TableCell>52 bpm</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>)
}
```

### BaselineAlignedRow

```tsx
{
    render: () => (<div className="w-[360px]">
      <Table aria-label="Uploads">
        <TableHeader>
          <TableRow>
            <TableHead verticalAlign="baseline">Size</TableHead>
            <TableHead verticalAlign="baseline">File</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell verticalAlign="baseline">2.3 MB</TableCell>
            <TableCell verticalAlign="baseline" wrap>
              <div>invoice.pdf</div>
              <div>The server was unreachable, so the file was kept for a retry.</div>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>1.1 MB</TableCell>
            <TableCell wrap>
              <div>receipt.pdf</div>
              <div>The server was unreachable, so the file was kept for a retry.</div>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>)
}
```
