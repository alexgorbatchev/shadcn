import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import { TableCell, TableHead, TableRow } from "../Table";
import { VirtualTable } from "../virtual-table/VirtualTable";
import "../../../.storybook/preview.css";

const ROWS = Array.from({ length: 500 }, (_, index) => index + 1);

function nextFrames(count: number): Promise<void> {
  return new Promise((resolve) => {
    const step = (left: number) => (left === 0 ? resolve() : requestAnimationFrame(() => step(left - 1)));
    step(count);
  });
}

test("rows mounting above the viewport leave the scroll position where scrolling put it", async () => {
  const screen = await render(
    <div className="w-80">
      <VirtualTable
        label="Rows"
        items={ROWS}
        getItemKey={(row) => row}
        maxHeight={200}
        estimateRowHeight={30}
        overscan={2}
        header={
          <TableRow>
            <TableHead>Row</TableHead>
          </TableRow>
        }
        renderRow={(row, rowProps) => (
          <TableRow {...rowProps} style={{ height: 40 }}>
            <TableCell>{`Row ${row}`}</TableCell>
          </TableRow>
        )}
      />
    </div>,
  );
  const viewport = screen.getByRole("region", { name: "Rows" }).element() as HTMLElement;
  viewport.scrollTop = viewport.scrollHeight;
  await nextFrames(10);
  const end = viewport.scrollTop;
  const rowTop = (name: string) =>
    screen.getByRole("cell", { name, exact: true }).element().getBoundingClientRect().top -
    viewport.getBoundingClientRect().top;
  // Rows the estimate called 30 px high mount 40 px high above the viewport as it scrolls up. The table corrects for
  // that itself, so the browser must not move the scroll position for it as well.
  for (const step of [400, 800, 1200]) {
    viewport.scrollTop = end - step;
    await nextFrames(10);
    const visible = [...viewport.querySelectorAll("tr[data-index]")].find(
      (row) => row.getBoundingClientRect().top >= viewport.getBoundingClientRect().top + 40,
    );
    const name = visible?.textContent ?? "";
    const before = rowTop(name);
    const offset = viewport.scrollTop;
    viewport.scrollTop = offset - 100;
    await nextFrames(10);
    expect({ name, moved: Math.round(rowTop(name) - before) }).toEqual({ name, moved: 100 });
  }
});
