import type { Meta, StoryObj } from "storybook-react-rsbuild";
import type { ComponentProps, ReactElement } from "react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { useId, useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, MoreHorizontalIcon, MoveHorizontalIcon } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "../../Dialog";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
} from "../../DropdownMenu";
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
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableColumn,
  TableColumnGroup,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../../Table";
import { Button } from "../../Button";
import { DirectionProvider } from "../../DirectionProvider";
import { Checkbox } from "../../Checkbox";
import { Input } from "../../Input";
import { Field, FieldGroup, FieldLabel } from "../../Field";
import { OptionSelect } from "../../OptionSelect";
import { TableSortButton } from "../../TableSortButton";
import { fixture_invoices } from "../fixtures";
import { chooseOption } from "../helpers";

const meta: Meta<typeof Table> = {
  title: "@alexgorbatchev/shadcn/components/data-display/Table",
  component: Table,
  tags: ["autodocs", "test"],
  render: (args) => (
    <Table {...args}>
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
    </Table>
  ),
};
export default meta;
export const AlignedColumns: StoryObj<typeof Table> = {
  render: () => (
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
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(getComputedStyle(canvas.getByRole("columnheader", { name: "BPM" })).textAlign).toBe("end");
    await expect(getComputedStyle(canvas.getByRole("cell", { name: "123" })).textAlign).toBe("end");
    await expect(getComputedStyle(canvas.getByRole("cell", { name: "5:00" })).textAlign).toBe("center");
    await expect(getComputedStyle(canvas.getByRole("cell", { name: "First light" })).textAlign).toBe("start");
  },
};
type Story = StoryObj<typeof Table>;
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const table = within(within(canvasElement).getByRole("table", { name: "Invoices" }));
    await expect(table.getByRole("columnheader", { name: "Invoice" })).toHaveAttribute("scope", "col");
    await expect(table.getByRole("cell", { name: "INV-001" })).toBeVisible();
    await expect(table.getByRole("row", { name: "Total $250.00" })).toBeVisible();
  },
};
export const Compact: Story = {
  ...Default,
  args: { density: "compact" },
  play: async (context) => {
    await Default.play?.(context);
    const cell = within(context.canvasElement).getByRole("cell", { name: "INV-001" });
    // Compact rows are one 16-pixel line, so dense lists stay a whole number of pixels tall.
    await expect(getComputedStyle(cell).lineHeight).toBe("16px");
  },
};
export const ComfortableLines: Story = {
  ...Default,
  globals: { density: "comfortable" },
  play: async (context) => {
    await Default.play?.(context);
    const cell = within(context.canvasElement).getByRole("cell", { name: "INV-001" });
    await expect(Number.parseFloat(getComputedStyle(cell).lineHeight)).toBeCloseTo(12 * (1.25 / 0.875), 1);
  },
};

export const RightToLeft: Story = {
  args: { dir: "rtl" },
  play: async (context) => {
    await Default.play?.(context);
    const canvas = within(context.canvasElement);
    const table = canvas.getByRole("table", { name: "Invoices" });
    const header = within(table).getByRole("columnheader", { name: "Invoice" });
    const amount = within(table).getByRole("columnheader", { name: "Amount" });
    const range = header.ownerDocument.createRange();
    range.selectNodeContents(header);
    await expect(header.getBoundingClientRect().left).toBeGreaterThan(amount.getBoundingClientRect().left);
    await expect(range.getBoundingClientRect().right).toBeCloseTo(
      header.getBoundingClientRect().right - Number.parseFloat(getComputedStyle(header).paddingInlineStart),
      1,
    );
    await expect(getComputedStyle(table.parentElement!).direction).toBe("rtl");
  },
};

type InvoiceRecord = (typeof fixture_invoices)[number];
const invoiceFeatures = tableFeatures({
  columnFilteringFeature,
  columnVisibilityFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  filteredRowModel: createFilteredRowModel(),
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  filterFns: { includesString: filterFn_includesString },
  sortFns: { alphanumeric: sortFn_alphanumeric },
});
const invoiceColumnHelper = createColumnHelper<typeof invoiceFeatures, InvoiceRecord>();
function buildInvoiceColumns(isRtl: boolean) {
  return invoiceColumnHelper.columns([
    invoiceColumnHelper.display({
      id: "selection",
      enableHiding: false,
      enableSorting: false,
      header: ({ table }) => (
        <Checkbox
          aria-label={isRtl ? "تحديد فواتير الصفحة" : "Select page"}
          checked={table.getIsAllPageRowsSelected()}
          indeterminate={!table.getIsAllPageRowsSelected() && table.getIsSomePageRowsSelected()}
          onCheckedChange={(checked, details) => table.getToggleAllPageRowsSelectedHandler()(details.event)}
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          aria-label={(isRtl ? "تحديد " : "Select ") + row.original.email}
          checked={row.getIsSelected()}
          disabled={!row.getCanSelect()}
          onCheckedChange={(checked, details) => row.getToggleSelectedHandler()(details.event)}
        />
      ),
    }),
    invoiceColumnHelper.accessor("email", {
      header: ({ column }) => (
        <TableSortButton direction={column.getIsSorted() || undefined} onClick={column.getToggleSortingHandler()}>
          {isRtl ? "البريد الإلكتروني" : "Email"}
        </TableSortButton>
      ),
      cell: (context) => <bdi dir="ltr">{context.getValue()}</bdi>,
      filterFn: "includesString",
      sortFn: "alphanumeric",
    }),
    invoiceColumnHelper.accessor("amount", {
      header: ({ column }) => (
        <TableSortButton direction={column.getIsSorted() || undefined} onClick={column.getToggleSortingHandler()}>
          {isRtl ? "المبلغ" : "Amount"}
        </TableSortButton>
      ),
      cell: (context) => (
        <bdi dir="ltr">
          {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(context.getValue())}
        </bdi>
      ),
      sortDescFirst: false,
    }),
  ]);
}

const invoiceColumns = buildInvoiceColumns(false);
const rtlInvoiceColumns = buildInvoiceColumns(true);

type InvoiceRowActionsProps = { invoice: InvoiceRecord };
function InvoiceRowActions({ invoice }: InvoiceRowActionsProps): ReactElement {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [copyResult, setCopyResult] = useState("");
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          ref={triggerRef}
          render={<Button variant="outline" size="icon-sm" hitArea="large" />}
          aria-label={"Actions for " + invoice.email}
        >
          <MoreHorizontalIcon aria-hidden />
        </DropdownMenuTrigger>
        <DropdownMenuContent aria-label={"Actions for " + invoice.email}>
          <DropdownMenuGroup>
            <DropdownMenuLabel>Invoice actions</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(invoice.id);
                  setCopyResult("Invoice ID copied.");
                } catch {
                  setCopyResult("Clipboard access denied.");
                }
              }}
            >
              Copy invoice ID
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setIsOpen(true)}>View invoice</DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <output aria-label={"Copy result for " + invoice.email}>{copyResult}</output>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent finalFocus={triggerRef}>
          <DialogTitle>{"Invoice " + invoice.id}</DialogTitle>
          <DialogDescription>Read-only invoice details.</DialogDescription>
          <dl>
            <dt>Customer</dt>
            <dd>{invoice.email}</dd>
            <dt>Amount</dt>
            <dd>{new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(invoice.amount)}</dd>
          </dl>
        </DialogContent>
      </Dialog>
    </>
  );
}
const invoiceActionColumns = invoiceColumnHelper.columns([
  ...invoiceColumns,
  invoiceColumnHelper.display({
    id: "actions",
    header: "Actions",
    enableHiding: false,
    enableSorting: false,
    cell: ({ row }) => <InvoiceRowActions invoice={row.original} />,
  }),
]);
type InvoiceTableProps = ComponentProps<typeof Table> & {
  records?: InvoiceRecord[];
  hasRowActions?: boolean;
  isRtl?: boolean;
};
function InvoiceTable({
  records = fixture_invoices,
  hasRowActions = false,
  isRtl = false,
  ...args
}: InvoiceTableProps): ReactElement {
  const id = useId();
  const table = useTable({
    features: invoiceFeatures,
    columns: isRtl ? rtlInvoiceColumns : hasRowActions ? invoiceActionColumns : invoiceColumns,
    data: records,
    getRowId: (record) => record.id,
    initialState: { pagination: { pageIndex: 0, pageSize: 2 } },
  });
  const emailColumn = table.getColumn("email");
  const emailFilter = emailColumn?.getFilterValue();
  const amountColumn = table.getColumn("amount");
  const pageRows = table.getRowModel().rows;
  const pageSelected = pageRows.filter((row) => row.getIsSelected()).length;
  const totalSelected = table.getSelectedRowModel().rows.length;
  const currentPage = table.state.pagination.pageIndex + 1;
  const pageCount = Math.max(table.getPageCount(), 1);
  return (
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor={id + "-filter"}>{isRtl ? "تصفية البريد الإلكتروني" : "Filter emails"}</FieldLabel>
        <Input
          id={id + "-filter"}
          dir="ltr"
          value={typeof emailFilter === "string" ? emailFilter : ""}
          onChange={(event) => emailColumn?.setFilterValue(event.target.value)}
        />
      </Field>
      <Field orientation="horizontal">
        <Checkbox
          id={id + "-visibility"}
          checked={amountColumn?.getIsVisible() ?? false}
          onCheckedChange={(checked) => amountColumn?.toggleVisibility(checked)}
        />
        <FieldLabel htmlFor={id + "-visibility"}>{isRtl ? "إظهار المبلغ" : "Show amount"}</FieldLabel>
      </Field>
      <Table {...args}>
        <TableCaption>{isRtl ? "فواتير العملاء" : "Customer invoices"}</TableCaption>
        <TableHeader>
          {table.getHeaderGroups().map((group) => (
            <TableRow key={group.id}>
              {group.headers.map((header) => {
                const sorted = header.column.getIsSorted();
                return (
                  <TableHead
                    scope="col"
                    key={header.id}
                    aria-sort={
                      header.column.getCanSort()
                        ? sorted === "asc"
                          ? "ascending"
                          : sorted === "desc"
                            ? "descending"
                            : "none"
                        : undefined
                    }
                  >
                    {header.isPlaceholder ? null : <table.FlexRender header={header} />}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.length ? (
            table.getRowModel().rows.map((row) => (
              <TableRow key={row.id} data-state={row.getIsSelected() ? "selected" : undefined}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    <table.FlexRender cell={cell} />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={table.getVisibleLeafColumns().length}>No matching invoices.</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <div className="grid gap-2 text-sm">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-muted-foreground">
          <output aria-label={isRtl ? "صفحة الفواتير" : "Invoice page"}>
            {isRtl ? "صفحة" : "Page"} <bdi>{currentPage}</bdi> {isRtl ? "من" : "of"} <bdi>{pageCount}</bdi>
          </output>
          <output aria-label={isRtl ? "الفواتير المحددة" : "Invoice selection"}>
            {isRtl ? (
              <>
                المحدد في هذه الصفحة <bdi>{pageSelected}</bdi>، في كل الصفحات <bdi>{totalSelected}</bdi>
              </>
            ) : (
              <>
                {pageSelected} selected here, {totalSelected} across all pages
              </>
            )}
          </output>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" disabled={!table.getCanPreviousPage()} onClick={() => table.previousPage()}>
            <ArrowLeftIcon aria-hidden="true" data-icon="inline-start" className="rtl:rotate-180" />
            {isRtl ? "الفواتير السابقة" : "Previous invoices"}
          </Button>
          <Button variant="outline" disabled={!table.getCanNextPage()} onClick={() => table.nextPage()}>
            <ArrowRightIcon aria-hidden="true" data-icon="inline-start" className="rtl:rotate-180" />
            {isRtl ? "الفواتير التالية" : "Next invoices"}
          </Button>
        </div>
      </div>
      <Field>
        <FieldLabel htmlFor={id + "-size"}>{isRtl ? "الفواتير لكل صفحة" : "Invoices per page"}</FieldLabel>
        <OptionSelect
          id={id + "-size"}
          value={String(table.state.pagination.pageSize)}
          onValueChange={(next) => table.setPageSize(Number(next))}
          options={[
            { value: "2", label: "2" },
            { value: "5", label: "5" },
          ]}
        />
      </Field>
    </FieldGroup>
  );
}

export const DataTableSorting: Story = {
  render: (args) => <InvoiceTable {...args} />,
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const table = within(canvas.getByRole("table", { name: "Customer invoices" }));
    await userEvent.click(canvas.getByRole("button", { name: "Amount" }));
    await expect(table.getByRole("columnheader", { name: "Amount" })).toHaveAttribute("aria-sort", "ascending");
    await expect(
      table
        .getAllByRole("row")
        .slice(1)
        .map((row) => row.textContent),
    ).toEqual(["drew@example.com$50.00", "blair@example.com$100.00"]);
    await userEvent.click(canvas.getByRole("button", { name: "Amount" }));
    await expect(table.getByRole("columnheader", { name: "Amount" })).toHaveAttribute("aria-sort", "descending");
    await expect(
      table
        .getAllByRole("row")
        .slice(1)
        .map((row) => row.textContent),
    ).toEqual(["casey@example.com$300.00", "alex@example.com$250.00"]);
    await userEvent.click(canvas.getByRole("button", { name: "Amount" }));
    await expect(table.getByRole("cell", { name: "alex@example.com" })).toBeVisible();
  },
};

export const DataTableFiltering: Story = {
  render: (args) => <InvoiceTable {...args} />,
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const filter = canvas.getByRole("textbox", { name: "Filter emails" });
    await userEvent.click(canvas.getByRole("button", { name: "Next invoices" }));
    await expect(canvas.getByRole("cell", { name: "casey@example.com" })).toBeVisible();
    await userEvent.type(filter, "alex");
    await waitFor(() => expect(canvas.getByRole("cell", { name: "alex@example.com" })).toBeVisible());
    await expect(canvas.getByRole("status", { name: "Invoice page" })).toHaveTextContent("Page 1 of 1");
    await expect(canvas.queryByRole("cell", { name: "casey@example.com" })).not.toBeInTheDocument();
    await userEvent.clear(filter);
    await expect(canvas.getByRole("status", { name: "Invoice page" })).toHaveTextContent("Page 1 of 3");
    await userEvent.type(filter, "nobody");
    await expect(canvas.getByRole("cell", { name: "No matching invoices." })).toHaveAttribute("colspan", "3");
    await expect(canvas.getByRole("button", { name: "Next invoices" })).toBeDisabled();
  },
};

export const DataTablePagination: Story = {
  render: (args) => <InvoiceTable {...args} />,
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", { name: "Previous invoices" })).toBeDisabled();
    await userEvent.click(canvas.getByRole("button", { name: "Next invoices" }));
    await expect(canvas.getByRole("status", { name: "Invoice page" })).toHaveTextContent("Page 2 of 3");
    await userEvent.click(canvas.getByRole("button", { name: "Next invoices" }));
    await expect(canvas.getByRole("cell", { name: "erin@example.com" })).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Next invoices" })).toBeDisabled();
    await userEvent.click(canvas.getByRole("button", { name: "Previous invoices" }));
    await expect(canvas.getByRole("cell", { name: "casey@example.com" })).toBeVisible();
    await chooseOption(canvas.getByRole("combobox", { name: "Invoices per page" }), "5");
    await expect(within(canvas.getByRole("table", { name: "Customer invoices" })).getAllByRole("row")).toHaveLength(6);
    await expect(canvas.getByRole("button", { name: "Next invoices" })).toBeDisabled();
  },
};

export const DataTableSelection: Story = {
  render: (args) => <InvoiceTable {...args} />,
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("checkbox", { name: "Select alex@example.com" }));
    await expect(canvas.getByRole("checkbox", { name: "Select page" })).toHaveAttribute("aria-checked", "mixed");
    await userEvent.click(canvas.getByRole("button", { name: "Next invoices" }));
    await userEvent.keyboard("{Shift>}");
    await userEvent.click(canvas.getByRole("checkbox", { name: "Select drew@example.com" }));
    await userEvent.keyboard("{/Shift}");
    await expect(canvas.getByRole("status", { name: "Invoice selection" })).toHaveTextContent(
      "2 selected here, 4 across all pages",
    );
    await expect(canvas.getByRole("checkbox", { name: "Select page" })).toBeChecked();
    await userEvent.click(canvas.getByRole("button", { name: "Previous invoices" }));
    await expect(canvas.getByRole("checkbox", { name: "Select blair@example.com" })).toBeChecked();
    await userEvent.click(canvas.getByRole("checkbox", { name: "Select page" }));
    await expect(canvas.getByRole("status", { name: "Invoice selection" })).toHaveTextContent(
      "0 selected here, 2 across all pages",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Next invoices" }));
    await expect(canvas.getByRole("status", { name: "Invoice selection" })).toHaveTextContent(
      "2 selected here, 2 across all pages",
    );
    await expect(canvas.getByRole("checkbox", { name: "Select page" })).toBeChecked();
  },
};

export const DataTableVisibility: Story = {
  render: (args) => <InvoiceTable {...args} />,
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("checkbox", { name: "Show amount" }));
    await expect(canvas.queryByRole("columnheader", { name: "Amount" })).not.toBeInTheDocument();
    await expect(canvas.queryByRole("cell", { name: "$250.00" })).not.toBeInTheDocument();
    await expect(canvas.getByRole("cell", { name: "alex@example.com" })).toBeVisible();
    await userEvent.click(canvas.getByRole("checkbox", { name: "Show amount" }));
    await expect(canvas.getByRole("cell", { name: "$250.00" })).toBeVisible();
  },
};

export const DataTableCompact: Story = { ...DataTableSorting, args: { density: "compact" } };

export const DataTableRightToLeft: Story = {
  render: (args) => (
    <DirectionProvider direction="rtl">
      <div dir="rtl" lang="ar">
        <InvoiceTable {...args} isRtl />
      </div>
    </DirectionProvider>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const table = canvas.getByRole("table", { name: "فواتير العملاء" });
    const pageCheckbox = within(table).getByRole("checkbox", { name: "تحديد فواتير الصفحة" });
    const rowCheckbox = within(table).getByRole("checkbox", { name: "تحديد alex@example.com" });
    const header = pageCheckbox.closest("th")!;
    const cell = rowCheckbox.closest("td")!;
    await expect(getComputedStyle(header).paddingInlineEnd).toBe("0px");
    await expect(getComputedStyle(cell).paddingInlineEnd).toBe("0px");
    await expect(Number.parseFloat(getComputedStyle(header).paddingInlineStart)).toBeGreaterThan(0);
    await expect(Number.parseFloat(getComputedStyle(cell).paddingInlineStart)).toBeGreaterThan(0);
    await userEvent.click(rowCheckbox);
    await expect(pageCheckbox).toHaveAttribute("aria-checked", "mixed");
    await expect(canvas.getByRole("status", { name: "الفواتير المحددة" })).toHaveTextContent(
      "المحدد في هذه الصفحة 1، في كل الصفحات 1",
    );
    await userEvent.click(pageCheckbox);
    await expect(canvas.getByRole("status", { name: "الفواتير المحددة" })).toHaveTextContent(
      "المحدد في هذه الصفحة 2، في كل الصفحات 2",
    );
    await expect(rowCheckbox).toBeChecked();
    await userEvent.click(canvas.getByRole("button", { name: "الفواتير التالية" }));
    await expect(within(table).getByRole("cell", { name: "casey@example.com" })).toBeVisible();
  },
};

export const DataTableCompactRightToLeft: Story = { ...DataTableRightToLeft, args: { density: "compact" } };

export const DataTableRowActions: Story = {
  render: (args) => <InvoiceTable {...args} hasRowActions />,
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement),
      body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole("button", { name: "Actions for alex@example.com" });
    await userEvent.click(trigger);
    const menu = await body.findByRole("menu", { name: "Actions for alex@example.com" });
    await userEvent.click(within(menu).getByRole("menuitem", { name: "Copy invoice ID" }));
    await waitFor(() => expect(body.queryByRole("menu")).not.toBeInTheDocument());
    await expect(canvas.getByRole("status", { name: "Copy result for alex@example.com" })).toHaveTextContent(
      "Invoice ID copied.",
    );
    await expect(await navigator.clipboard.readText()).toBe("inv-001");
    await waitFor(() => expect(trigger).toHaveFocus());
    await userEvent.click(trigger);
    const detailsMenu = await body.findByRole("menu", { name: "Actions for alex@example.com" });
    await userEvent.click(within(detailsMenu).getByRole("menuitem", { name: "View invoice" }));
    const dialog = await body.findByRole("dialog", { name: "Invoice inv-001" });
    await waitFor(() => expect(dialog).toBeVisible());
    await expect(within(dialog).getByText("alex@example.com")).toBeVisible();
    await expect(within(dialog).getByText("$250.00")).toBeVisible();
    await userEvent.click(within(dialog).getByRole("button", { name: "Close" }));
    await waitFor(() => expect(dialog).not.toBeInTheDocument());
    await waitFor(() => expect(trigger).toHaveFocus());
    await userEvent.click(canvas.getByRole("button", { name: "Next invoices" }));
    const nextTrigger = canvas.getByRole("button", { name: "Actions for casey@example.com" });
    await userEvent.click(nextTrigger);
    const nextMenu = await body.findByRole("menu", { name: "Actions for casey@example.com" });
    await userEvent.click(within(nextMenu).getByRole("menuitem", { name: "View invoice" }));
    const nextDialog = await body.findByRole("dialog", { name: "Invoice inv-003" });
    await waitFor(() => expect(nextDialog).toBeVisible());
    await expect(within(nextDialog).getByText("$300.00")).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(nextDialog).not.toBeInTheDocument());
    await waitFor(() => expect(nextTrigger).toHaveFocus());
  },
};

export const FixedLayout: Story = {
  render: () => (
    <div style={{ width: 280 }}>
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
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const table = canvas.getByRole("table");
    const cell = canvas.getByRole("cell", { name: "A very long track title that exceeds its column" });
    await expect(table.parentElement!.scrollWidth).toBe(table.parentElement!.clientWidth);
    await expect(cell.scrollWidth).toBeGreaterThan(cell.clientWidth);
    await expect(getComputedStyle(cell).textOverflow).toBe("ellipsis");
    await expect(table.getBoundingClientRect().width).toBe(280);
  },
};

export const ResponsiveColumns: Story = {
  render: function ResponsiveColumns() {
    const [isWide, setWide] = useState(false);
    return (
      <div className="flex flex-col items-start gap-4">
        <Button onClick={() => setWide(!isWide)}>
          <MoveHorizontalIcon aria-hidden="true" data-icon="inline-start" />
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
      </div>
    );
  },
  async play({ canvasElement }) {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("BPM", { exact: true })).not.toBeVisible();
    await expect(canvas.getByText("123", { exact: true })).not.toBeVisible();
    await expect(canvas.getByText("Format", { exact: true })).not.toBeVisible();
    await expect(canvas.getByText("FLAC", { exact: true })).not.toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Resize table" }));
    await expect(canvas.getByRole("columnheader", { name: "BPM" })).toBeVisible();
    await expect(canvas.getByRole("cell", { name: "123" })).toBeVisible();
    await expect(canvas.getByRole("columnheader", { name: "Format" })).toBeVisible();
    await expect(canvas.getByRole("cell", { name: "FLAC" })).toBeVisible();
  },
};

export const ResponsiveColumnWidths: Story = {
  render: function ResponsiveColumnWidths() {
    const [isWide, setWide] = useState(false);
    return (
      <div className="flex flex-col items-start gap-4">
        <Button onClick={() => setWide(!isWide)}>
          <MoveHorizontalIcon aria-hidden="true" data-icon="inline-start" />
          Resize table
        </Button>
        {/* The outer width differs from the table container, as when a scroll viewport narrows the table. */}
        <div className={isWide ? "w-[420px]" : "w-[390px]"}>
          <Table layout="fixed">
            <TableColumnGroup>
              <TableColumn />
              <TableColumn visibleFrom="container-sm" width={60} />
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
      </div>
    );
  },
  async play({ canvasElement }) {
    const canvas = within(canvasElement);
    const table = canvas.getByRole("table");
    const title = canvas.getByRole("columnheader", { name: "Title" });
    // Below the breakpoint the column hides with its cells, so the remaining column takes the whole width.
    await expect(canvas.getByText("BPM", { exact: true })).not.toBeVisible();
    await expect(title.getBoundingClientRect().width).toBe(table.getBoundingClientRect().width);
    await userEvent.click(canvas.getByRole("button", { name: "Resize table" }));
    await waitFor(() => expect(canvas.getByRole("columnheader", { name: "BPM" })).toBeVisible());
    await expect(canvas.getByRole("columnheader", { name: "BPM" }).getBoundingClientRect().width).toBe(60);
  },
};
export const RowStripes: Story = {
  render: (): ReactElement => (
    <Table>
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
    </Table>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const shadow = (name: string): string => getComputedStyle(canvas.getByRole("cell", { name })).boxShadow;
    await expect(shadow("Red track")).toContain("rgb(229, 72, 77)");
    // A selected row keeps its selection edge and draws the stripe inside it.
    await expect(shadow("Selected blue track")).toContain("rgb(0, 144, 255)");
    await expect(shadow("Selected blue track").split("inset").length).toBe(3);
    await expect(shadow("Uncolored track")).toBe("none");
  },
};

function FocusableRowsExample(args: ComponentProps<typeof Table>): ReactElement {
  return (
    <Table aria-label="Deployments" {...args}>
      <TableHeader>
        <TableRow>
          <TableHead>Service</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow tabIndex={0}>
          <TableCell>Gateway</TableCell>
          <TableCell>Live</TableCell>
        </TableRow>
        <TableRow tabIndex={0} aria-selected>
          <TableCell>Worker</TableCell>
          <TableCell>Selected</TableCell>
        </TableRow>
        <TableRow tabIndex={0} stripe="rgb(0, 144, 255)" data-state="selected">
          <TableCell>Scheduler</TableCell>
          <TableCell>Striped</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}

/**
 * Tab shows the focus ring on a focusable row, drawn inside the row so the table's scroll container never clips it. The
 * row that loses focus drops it.
 */
export const KeyboardFocus: Story = {
  render: FocusableRowsExample,
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const container = canvasElement.querySelector("[data-slot=table-container]") ?? canvasElement;
    const rows = ["Gateway Live", "Worker Selected", "Scheduler Striped"].map((name) =>
      canvas.getByRole("row", { name }),
    );
    for (const row of rows) await expect(getComputedStyle(row).outlineStyle).toBe("none");
    for (const row of rows) {
      await userEvent.tab();
      await expect(row).toHaveFocus();
      const style = getComputedStyle(row);
      await expect(style.outlineStyle).toBe("solid");
      await expect(Number.parseFloat(style.outlineWidth)).toBe(1);
      // The whole ring lies inside the row, and the row inside its scroll container.
      const outset = Number.parseFloat(style.outlineWidth) + Number.parseFloat(style.outlineOffset);
      const bounds = row.getBoundingClientRect();
      const view = container.getBoundingClientRect();
      await expect(outset).toBeLessThanOrEqual(0);
      await expect(bounds.left).toBeGreaterThanOrEqual(view.left);
      await expect(bounds.right).toBeLessThanOrEqual(view.right);
      await expect(bounds.bottom).toBeLessThanOrEqual(view.bottom);
      for (const other of rows.filter((candidate) => candidate !== row))
        await expect(getComputedStyle(other).outlineStyle).toBe("none");
    }
    await userEvent.tab({ shift: true });
    await expect(rows[1]).toHaveFocus();
    await expect(getComputedStyle(rows[1] ?? canvasElement).outlineStyle).toBe("solid");
  },
};

export const KeyboardFocusCompact: Story = { ...KeyboardFocus, globals: { density: "compact" } };

export const KeyboardFocusTouch: Story = { ...KeyboardFocus, globals: { density: "touch" } };

export const KeyboardFocusRightToLeft: Story = { ...KeyboardFocus, args: { dir: "rtl" } };

/** A wrapping column gives up width to its neighbours: its long label breaks between words, so the table fits a phone. */
export const WrappedColumn: Story = {
  render: () => (
    <div data-testid="narrow" className="w-[300px]">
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
    </div>
  ),
  async play({ canvasElement }) {
    const canvas = within(canvasElement);
    const label = canvas.getByRole("cell", { name: "Lowest overnight heart rate" });
    const change = canvas.getByRole("cell", { name: "+2 bpm" });
    const narrow = canvas.getByTestId("narrow");
    const container = narrow.querySelector<HTMLElement>('[data-slot="table-container"]');
    if (!container) throw new Error("The table has no container");
    await expect(getComputedStyle(label).whiteSpace).toBe("normal");
    await expect(getComputedStyle(change).whiteSpace).toBe("nowrap");
    // The label takes several lines instead of widening the table past its 300 px container.
    const range = document.createRange();
    range.selectNodeContents(label);
    const lines = new Set(Array.from(range.getClientRects(), (rect) => Math.round(rect.top)));
    await expect(lines.size).toBeGreaterThan(1);
    await expect(container.scrollWidth).toBeLessThanOrEqual(container.clientWidth);
    await expect(change.getBoundingClientRect().right).toBeLessThanOrEqual(narrow.getBoundingClientRect().right);
  },
};

/** Baseline cells line their first lines up, so a short value stays level with the first line of a neighbour that wraps. */
export const BaselineAlignedRow: Story = {
  render: () => (
    <div className="w-[360px]">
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
    </div>
  ),
  async play({ canvasElement }) {
    const canvas = within(canvasElement);
    const firstLineTop = (element: HTMLElement): number => {
      const range = document.createRange();
      range.selectNodeContents(element);
      return Math.min(...Array.from(range.getClientRects(), (rect) => rect.top));
    };
    const alignedSize = canvas.getByRole("cell", { name: "2.3 MB" });
    const alignedName = canvas.getByText("invoice.pdf");
    const centredSize = canvas.getByRole("cell", { name: "1.1 MB" });
    const centredName = canvas.getByText("receipt.pdf");
    await expect(getComputedStyle(alignedSize).verticalAlign).toBe("baseline");
    await expect(getComputedStyle(canvas.getByRole("columnheader", { name: "Size" })).verticalAlign).toBe("baseline");
    await expect(getComputedStyle(centredSize).verticalAlign).toBe("middle");
    await expect(Math.abs(firstLineTop(alignedSize) - firstLineTop(alignedName))).toBeLessThanOrEqual(1);
    // The default centres the size against the whole wrapped cell, below its first line.
    await expect(firstLineTop(centredSize) - firstLineTop(centredName)).toBeGreaterThan(4);
  },
};
