import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { VirtualTable } from "../../virtual-table/VirtualTable.js";
import { TableCell, TableColumn, TableColumnGroup, TableHead, TableRow } from "../../Table.js";
import { Button } from "../../Button.js";
import { fixture_virtualRows } from "../fixtures";
import { expectNoWindowErrors, recordWindowErrors } from "../helpers";

const meta: Meta<typeof VirtualTable<string>> = {
  title: "@alexgorbatchev/shadcn/components/data-display/VirtualTable",
  component: VirtualTable,
  tags: ["autodocs", "test"],
  args: {
    items: fixture_virtualRows,
    getItemKey: (item) => item,
    label: "Items",
    maxHeight: 300,
    header: (
      <TableRow>
        <TableHead scope="col">Name</TableHead>
      </TableRow>
    ),
    renderRow: (item, props) => (
      <TableRow {...props}>
        <TableCell>
          <Button>{item}</Button>
        </TableCell>
      </TableRow>
    ),
  },
};
export default meta;
type Story = StoryObj<typeof VirtualTable<string>>;

export const LargeCollection: Story = {
  async play({ canvasElement }) {
    const canvas = within(canvasElement);
    const errors = recordWindowErrors();
    await expect(await canvas.findByRole("button", { name: "Item 0" })).toBeVisible();
    await expect(canvas.getByRole("table", { name: "Items" })).toHaveAttribute("aria-rowcount", "1001");
    await expect(canvas.getAllByRole("row").length).toBeLessThan(30);
    const viewport = canvas.getByRole("region", { name: "Items" });
    viewport.scrollTo({ top: viewport.scrollHeight });
    await waitFor(() => expect(canvas.getByRole("button", { name: "Item 999" })).toBeVisible());
    await expect(canvas.getAllByRole("row").length).toBeLessThan(30);
    viewport.scrollTo({ top: 0 });
    await waitFor(() => expect(canvas.getByRole("button", { name: "Item 0" })).toBeVisible());
    await userEvent.click(canvas.getByRole("button", { name: "Item 0" }));
    viewport.scrollTo({ top: viewport.scrollHeight });
    await waitFor(() => expect(canvas.getByRole("button", { name: "Item 999" })).toBeVisible());
    await expect(canvas.getByRole("button", { name: "Item 0" })).toHaveFocus();
    await expectNoWindowErrors(errors);
  },
};

export const RetainedRow: Story = {
  args: { retainedKeys: ["Item 500"] },
  async play({ canvasElement }) {
    const canvas = within(canvasElement);
    const errors = recordWindowErrors();
    await expect(await canvas.findByRole("button", { name: "Item 0" })).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Item 500" })).toBeInTheDocument();
    await expect(canvas.getAllByRole("row").length).toBeLessThan(30);
    await expectNoWindowErrors(errors);
  },
};

export const ResponsiveColumns: Story = {
  args: {
    columns: (
      <TableColumnGroup>
        <TableColumn />
        <TableColumn visibleFrom="container-sm" width={80} />
        <TableColumn width={60} />
      </TableColumnGroup>
    ),
    header: (
      <TableRow>
        <TableHead scope="col">Name</TableHead>
        <TableHead scope="col" visibleFrom="container-sm">
          Kind
        </TableHead>
        <TableHead scope="col">Size</TableHead>
      </TableRow>
    ),
    renderRow: (item, props) => (
      <TableRow {...props}>
        <TableCell>{item}</TableCell>
        <TableCell visibleFrom="container-sm">File</TableCell>
        <TableCell>1 KB</TableCell>
      </TableRow>
    ),
  },
  render: (args) => (
    <div style={{ width: 350 }}>
      <VirtualTable {...args} />
    </div>
  ),
  async play({ canvasElement }) {
    const canvas = within(canvasElement);
    const errors = recordWindowErrors();
    const table = await canvas.findByRole("table", { name: "Items" });
    const viewport = canvas.getByRole("region", { name: "Items" });
    viewport.scrollTo({ top: viewport.scrollHeight / 2 });
    // Spacer rows above and below the rendered rows add no columns for the hidden Kind cells to leave empty.
    await waitFor(() => expect(canvas.queryByRole("cell", { name: "Item 0" })).not.toBeInTheDocument());
    await expect(canvas.getByText("Kind", { exact: true })).not.toBeVisible();
    const name = canvas.getByRole("columnheader", { name: "Name" }).getBoundingClientRect().width;
    await expect(name).toBe(table.getBoundingClientRect().width - 60);
    await expectNoWindowErrors(errors);
  },
};

export const SmoothScrollToStart: Story = {
  args: {
    estimateRowHeight: 25,
    renderRow: (item, props) => (
      <TableRow {...props}>
        <TableCell className="py-0">
          <div className="flex h-6 items-center">{item}</div>
        </TableCell>
      </TableRow>
    ),
  },
  async play({ canvasElement }) {
    const canvas = within(canvasElement);
    const errors = recordWindowErrors();
    const viewport = canvas.getByRole("region", { name: "Items" });
    await canvas.findByRole("cell", { name: "Item 0" });
    viewport.scrollTo({ top: viewport.scrollHeight / 2 });
    await waitFor(() => expect(canvas.queryByRole("cell", { name: "Item 0" })).not.toBeInTheDocument());
    // Every row after a spacer row measures the same as the rows after other rows, so scrolling never corrects the
    // offset for a row that changed size.
    const heights = new Set(
      [...viewport.querySelectorAll("tr[data-index]")].map((row) => row.getBoundingClientRect().height),
    );
    await expect([...heights]).toEqual([25]);
    // A correction would cancel the smooth scroll partway.
    viewport.scrollTo({ top: 0, behavior: "smooth" });
    await waitFor(() => expect(viewport.scrollTop).toBe(0), { timeout: 5000 });
    await expect(await canvas.findByRole("cell", { name: "Item 0" })).toBeVisible();
    await expectNoWindowErrors(errors);
  },
};

export const HiddenKeepsRowSizes: Story = {
  args: SmoothScrollToStart.args,
  render: (args) => (
    <div data-testid="HiddenKeepsRowSizes">
      <VirtualTable {...args} />
    </div>
  ),
  async play({ canvasElement }) {
    const canvas = within(canvasElement);
    const errors = recordWindowErrors();
    await canvas.findByRole("cell", { name: "Item 0" });
    const viewport = canvas.getByRole("region", { name: "Items" });
    const height = viewport.scrollHeight;
    // A hidden table's rows measure 0. They keep their sizes, so the table neither collapses nor mounts every row.
    const container = canvas.getByTestId("HiddenKeepsRowSizes");
    container.hidden = true;
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    await expect(container.querySelectorAll("tr").length).toBeLessThan(30);
    container.hidden = false;
    // Measuring again can replace the row between finding it and checking it.
    await waitFor(() => expect(canvas.getByRole("cell", { name: "Item 0" })).toBeVisible());
    // The size observer reports the shown table after a frame or more, and only then are the rows mounted again.
    await waitFor(() => expect(viewport.scrollHeight).toBe(height));
    await expect(canvas.getAllByRole("row").length).toBeLessThan(30);
    await expectNoWindowErrors(errors);
  },
};

export const Fill: Story = {
  args: { height: "fill", maxHeight: 100 },
  render: (args) => (
    <div style={{ height: 400 }}>
      <VirtualTable {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const viewport = canvas.getByRole("region", { name: "Items" });
    await expect(viewport.clientHeight).toBe(400);
    await waitFor(() => {
      // The scroll height grows until the table has measured its rows.
      viewport.scrollTo({ top: viewport.scrollHeight });
      expect(canvas.getByRole("button", { name: "Item 999" })).toBeVisible();
    });
    await expect(canvas.getByRole("columnheader", { name: "Name" }).getBoundingClientRect().top).toBeCloseTo(
      viewport.getBoundingClientRect().top,
      0,
    );
  },
};
