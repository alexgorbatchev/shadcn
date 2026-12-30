import { Columns3Icon } from "lucide-react";
import type { Meta, ReactRenderer } from "storybook-react-rsbuild";
import type { StoryAnnotations } from "storybook/internal/types";
import { expect, within } from "storybook/test";
import { createColumnHelper, useTable } from "@tanstack/react-table";
import {
  DataGrid,
  DataGridColumnHeader,
  DataGridFilter,
  DataGridSelectHeader,
  DataGridSelectCell,
  dataGridFeatures,
} from "../../data-grid";
import { Button } from "../../Button";
import { chooseOption } from "../helpers";
type Person = {
  id: string;
  name: string;
  email: string;
};
const people: Person[] = [
  { id: "1", name: "Zoe", email: "zoe@example.com" },
  { id: "2", name: "Alex", email: "alex@example.com" },
  { id: "3", name: "Kai", email: "kai@example.com" },
];
const helper = createColumnHelper<typeof dataGridFeatures, Person>();
const columns = helper.columns([
  helper.display({
    id: "select",
    header: ({ table }) => <DataGridSelectHeader table={table} />,
    cell: ({ row, table }) => <DataGridSelectCell table={table} row={row} label={`Select ${row.original.name}`} />,
  }),
  helper.accessor("name", {
    header: ({ column }) => <DataGridColumnHeader column={column}>Name</DataGridColumnHeader>,
    sortFn: "alphanumeric",
    filterFn: "includesString",
  }),
  helper.accessor("email", { header: "Email", enableSorting: false }),
]);
function Example({
  loading = false,
  pagination = true,
  restricted = false,
}: {
  loading?: boolean;
  pagination?: boolean;
  restricted?: boolean;
}) {
  const table = useTable({
    features: dataGridFeatures,
    columns,
    data: people,
    getRowId: (row) => row.id,
    enableRowSelection: (row) => !restricted || row.original.name !== "Alex",
    initialState: { pagination: { pageIndex: 0, pageSize: 2 } },
  });
  return (
    <DataGrid
      table={table}
      label="People"
      loading={loading}
      pagination={pagination}
      toolbar={
        <div className="flex min-w-0 flex-wrap gap-2">
          <DataGridFilter table={table} columnId="name" label="Filter names" />
          <Button onClick={() => table.getColumn("email")?.toggleVisibility()}>
            <Columns3Icon aria-hidden="true" data-icon="inline-start" />
            Toggle email
          </Button>
        </div>
      }
    />
  );
}
const combinedColumns = helper.columns([
  helper.accessor("name", {
    header: ({ column, table }) => {
      const email = table.getColumn("email");
      return (
        <>
          <DataGridColumnHeader compact column={column}>
            Name
          </DataGridColumnHeader>
          {" / "}
          {email && (
            <DataGridColumnHeader compact column={email}>
              Email
            </DataGridColumnHeader>
          )}
        </>
      );
    },
    sortFn: "alphanumeric",
    meta: { label: "Name", sortColumnIds: ["email"] },
  }),
  helper.accessor("email", { header: "Email", sortFn: "alphanumeric" }),
]);
function CombinedSortExample() {
  const table = useTable({
    features: dataGridFeatures,
    columns: combinedColumns,
    data: people,
    getRowId: (row) => row.id,
    initialState: { columnVisibility: { email: false } },
  });
  return <DataGrid table={table} label="People" pagination={false} />;
}
type StoryArgs = Record<string, never>;
const meta: Meta<StoryArgs> = {
  title: "@alexgorbatchev/shadcn/components/data-display/DataGrid",
  tags: ["autodocs", "test"],
  render: () => <Example />,
};
export default meta;
type Story = StoryAnnotations<ReactRenderer, StoryArgs>;
export const Default: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("button", { name: "Name" }));
    await expect(c.getByRole("columnheader", { name: "Name" })).toHaveAttribute("aria-sort", "ascending");
    await expect(c.getAllByRole("row")[1]).toHaveTextContent("Alex");
    await userEvent.click(c.getByRole("checkbox", { name: "Select Alex" }));
    await expect(c.getByRole("status")).toHaveTextContent("1 selected");
    await userEvent.click(c.getByRole("button", { name: "Next" }));
    await expect(c.getByRole("status")).toHaveTextContent("Page 2 of 2");
    await expect(c.getByRole("table")).toHaveTextContent("Zoe");
    await userEvent.click(c.getByRole("button", { name: "Previous" }));
    await userEvent.click(c.getByRole("button", { name: "Name" }));
    await expect(c.getByRole("columnheader", { name: "Name" })).toHaveAttribute("aria-sort", "descending");
    await userEvent.type(c.getByRole("textbox", { name: "Filter names" }), "Kai");
    await expect(c.getByRole("table")).toHaveTextContent("Kai");
    await expect(c.getByRole("table")).not.toHaveTextContent("Zoe");
    await userEvent.click(c.getByRole("button", { name: "Toggle email" }));
    await expect(c.queryByRole("columnheader", { name: "Email" })).not.toBeInTheDocument();
    await chooseOption(c.getByRole("combobox", { name: "Rows per page" }), "10 rows");
    await userEvent.clear(c.getByRole("textbox"));
    await expect(c.getByRole("status")).toHaveTextContent("Page 1 of 1");
    await userEvent.type(c.getByRole("textbox"), "absent");
    await expect(c.getByRole("table")).toHaveTextContent("No results.");
    await expect(c.getByText(/1 selected outside this filter/)).toBeVisible();
    await userEvent.clear(c.getByRole("textbox"));
    await expect(c.getByRole("status")).not.toHaveTextContent("outside this filter");
    await userEvent.type(c.getByRole("textbox"), "absent");
  },
};
export const NarrowPagination: Story = {
  render: () => (
    <div className="w-full max-w-[240px]">
      <Example />
    </div>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const next = canvas.getByRole("button", { name: "Next" });
    const previous = canvas.getByRole("button", { name: "Previous" });
    const grid = canvas.getByRole("table").closest('[data-scroll="none"]')!;
    await expect(grid.scrollWidth).toBeLessThanOrEqual(grid.clientWidth);
    await expect(next.getBoundingClientRect().right).toBeLessThanOrEqual(grid.getBoundingClientRect().right + 1);
    await expect(next.getBoundingClientRect().top).toBeCloseTo(previous.getBoundingClientRect().top, 0);
    await userEvent.click(next);
    await expect(canvas.getByRole("status")).toHaveTextContent("Page 2 of 2");
    await userEvent.click(previous);
    await expect(canvas.getByRole("status")).toHaveTextContent("Page 1 of 2");
  },
};

export const Loading: Story = {
  render: () => <Example loading />,
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText("Loading People…")).toHaveTextContent("Loading People");
  },
};
export const WithoutPagination: Story = {
  render: () => <Example pagination={false} />,
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByRole("button", { name: "Next" })).not.toBeInTheDocument();
  },
};

/** A sortable header reads as a header: the plain header's colour and semibold weight, not the link colour. */
export const SortableHeaderMatchesPlainHeader: Story = {
  render: () => <Example pagination={false} />,
  play: async ({ canvasElement, userEvent }) => {
    const c = within(canvasElement);
    const sortable = c.getByRole("button", { name: "Name" });
    const plain = c.getByRole("columnheader", { name: "Email" });
    const probe = document.createElement("span");
    probe.className = "text-primary";
    plain.append(probe);
    const linkColor = getComputedStyle(probe).color;
    probe.remove();
    const sortableStyle = getComputedStyle(sortable);
    const plainStyle = getComputedStyle(plain);
    await expect(sortableStyle.color).not.toBe(linkColor);
    await expect(sortableStyle.color).toBe(plainStyle.color);
    await expect(sortableStyle.fontWeight).toBe("600");
    await expect(plainStyle.fontWeight).toBe("600");
    await expect(sortableStyle.textDecorationLine).toBe("none");
    await expect(sortableStyle.borderTopWidth).toBe("0px");
    // Sorting still works from the restyled header.
    const checkbox = c.getByRole("checkbox", { name: "Select all filtered rows" });
    checkbox.focus();
    await userEvent.tab();
    await expect(sortable).toHaveFocus();
    await expect(sortableStyle.outlineStyle).toBe("solid");
    const outline = Math.max(
      0,
      Number.parseFloat(sortableStyle.outlineWidth) + Number.parseFloat(sortableStyle.outlineOffset),
    );
    await expect(sortable.getBoundingClientRect().left - outline).toBeGreaterThan(
      checkbox.getBoundingClientRect().right,
    );
    await userEvent.keyboard("{Enter}");
    await expect(c.getByRole("columnheader", { name: "Name" })).toHaveAttribute("aria-sort", "ascending");
  },
};

export const FilteredSelection: Story = {
  render: () => <Example restricted />,
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const all = canvas.getByRole("checkbox", { name: "Select all filtered rows" });
    await expect(all).not.toBeChecked();
    const disabled = canvas.getByRole("checkbox", { name: "Select Alex" });
    await expect(disabled).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(disabled);
    await expect(canvas.getByRole("status")).toHaveTextContent("0 selected");
    await userEvent.click(canvas.getByRole("checkbox", { name: "Select Zoe" }));
    await expect(all).toBePartiallyChecked();
    const filter = canvas.getByRole("textbox", { name: "Filter names" });
    await userEvent.type(filter, "Kai");
    await expect(all).not.toBeChecked();
    await expect(all).not.toBePartiallyChecked();
    await userEvent.click(all);
    await expect(canvas.getByRole("checkbox", { name: "Select Kai" })).toBeChecked();
    await expect(canvas.getByRole("status")).toHaveTextContent("2 selected");
    await userEvent.click(all);
    await expect(canvas.getByRole("status")).toHaveTextContent("1 selected");
    await userEvent.clear(filter);
    await expect(canvas.getByRole("checkbox", { name: "Select Zoe" })).toBeChecked();
    await expect(all).toBePartiallyChecked();
    await userEvent.click(all);
    await expect(all).toBeChecked();
    await expect(all).not.toBePartiallyChecked();
    await userEvent.click(canvas.getByRole("button", { name: "Next" }));
    await expect(canvas.getByRole("checkbox", { name: "Select Kai" })).toBeChecked();
    all.focus();
    await userEvent.keyboard(" ");
    await expect(canvas.getByRole("status")).toHaveTextContent("0 selected");
    await userEvent.type(filter, "absent");
    await expect(all).toHaveAttribute("aria-disabled", "true");
    await userEvent.clear(filter);
    await userEvent.type(filter, "Alex");
    await expect(all).toHaveAttribute("aria-disabled", "true");
  },
};

export const CombinedSortHeader: Story = {
  render: () => <CombinedSortExample />,
  play: async ({ canvasElement, userEvent }) => {
    const c = within(canvasElement);
    const header = c.getByRole("columnheader", { name: "Name / Email" });
    const name = within(header).getByRole("button", { name: "Name" });
    const email = within(header).getByRole("button", { name: "Email" });
    await expect(header).toHaveAttribute("aria-sort", "none");
    await expect(name).toHaveAccessibleDescription("Not sorted");
    await expect(name.querySelector("svg")).toBeNull();
    await expect(email).toHaveAccessibleDescription("Not sorted");
    await expect(email.querySelector("svg")).toBeNull();
    await userEvent.click(email);
    await expect(header).toHaveAttribute("aria-sort", "ascending");
    await expect(header).toHaveAccessibleDescription("Sorted by Email, ascending");
    await userEvent.click(email);
    await expect(header).toHaveAttribute("aria-sort", "descending");
    await userEvent.keyboard("{Shift>}");
    await userEvent.click(name);
    await userEvent.keyboard("{/Shift}");
    await expect(header).toHaveAccessibleDescription("Sorted by Email, descending");
    await expect(email).toHaveAccessibleDescription("Sorted descending, priority 1 of 2");
    await expect(name).toHaveAccessibleDescription("Sorted ascending, priority 2 of 2");
    await expect(name.querySelector("svg")).toBeVisible();
    await userEvent.click(name);
    await expect(header).toHaveAccessibleDescription("Sorted by Name, descending");
  },
};
