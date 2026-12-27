import { createColumnHelper, useTable } from "@tanstack/react-table";
import { useEffect, useState, type ReactElement } from "react";
import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { commands, userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { TableRow } from "../Table";
import { dataGridFeatures } from "../data-grid";
import { VirtualDataGrid, useDataGridRowCursor } from "../virtual-data-grid";
import "../../../.storybook/preview.css";

const records = Array.from({ length: 250 }, (_, i) => ({ name: "Item " + i }));
const reversed = records.toReversed();
const helper = createColumnHelper<typeof dataGridFeatures, { name: string }>();
const columns = helper.columns([helper.accessor("name", { header: "Name" })]);

function SortableGrid(): ReactElement {
  const [order, setOrder] = useState<"original" | "ascending" | "descending">("original");
  // The original order has a 20px gutter. Sorting removes it without changing the row keys.
  const height = order === "original" ? 45 : 25;
  const table = useTable({
    features: dataGridFeatures,
    columns,
    data: order === "descending" ? reversed : records,
    getRowId: (row) => row.name,
  });
  const cursor = useDataGridRowCursor(table);
  const { reveal } = cursor;
  useEffect(() => {
    if (order !== "original") reveal({ focus: false });
  }, [order, reveal]);
  return (
    <>
      <button type="button" onClick={() => setOrder(order === "original" ? "ascending" : "descending")}>
        Sort
      </button>
      <VirtualDataGrid
        table={table}
        label="Items"
        rowCursor={cursor}
        overscan={8}
        estimateRowHeight={height}
        maxHeight={360}
        useFlushSync={false}
        renderRow={(row, props) => (
          <TableRow {...props} style={{ height }}>
            <td>{row.original.name}</td>
          </TableRow>
        )}
      />
    </>
  );
}

async function settleRows(): Promise<void> {
  for (let frame = 0; frame < 10; frame++) await new Promise(requestAnimationFrame);
}

test("sorting keeps the cursor in view while virtual rows shrink without moving focus", async () => {
  const screen = await render(<SortableGrid />);
  const viewport = screen.getByRole("region", { name: "Items" }).element();
  const item = screen.getByRole("row", { name: "Item 1", exact: true });
  // Cache measurements at both ends before moving the cursor row from index 1 to 248.
  await item.click();
  await userEvent.keyboard("{End}");
  await settleRows();
  await userEvent.keyboard("{Home}{ArrowDown}");
  await settleRows();
  await expect.element(item).toHaveFocus();
  const sort = screen.getByRole("button", { name: "Sort" });
  await sort.click();
  await settleRows();
  await sort.click();
  await expect.element(item).toHaveAttribute("data-index", "248");
  await settleRows();
  await expect.element(sort).toHaveFocus();
  const bounds = item.element().getBoundingClientRect();
  expect(bounds.top).toBeGreaterThanOrEqual(viewport.querySelector("thead")!.getBoundingClientRect().bottom);
  expect(bounds.bottom).toBeLessThanOrEqual(viewport.getBoundingClientRect().bottom + 1);

  // Once the new measurements settle, the sort must not pin the row against later scrolls.
  viewport.scrollTop = 0;
  await settleRows();
  expect(item.element().getBoundingClientRect().top).toBeGreaterThan(viewport.getBoundingClientRect().bottom);
});

test("a user can scroll away from the keyboard target without losing row focus", async () => {
  const screen = await render(<SortableGrid />);
  const viewport = screen.getByRole("region", { name: "Items" }).element();
  await screen.getByRole("row", { name: "Item 1", exact: true }).click();
  await userEvent.keyboard("{End}");
  const item = screen.getByRole("row", { name: "Item 249" });
  await expect.element(item).toHaveFocus();
  await settleRows();
  await commands.nativeWheel('[role="region"][aria-label="Items"]', -500);
  await settleRows();
  await expect.element(item).toHaveFocus();
  expect(item.element().getBoundingClientRect().top).toBeGreaterThan(viewport.getBoundingClientRect().bottom);
});
