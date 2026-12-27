import { createColumnHelper, useTable } from "@tanstack/react-table";
import type { ReactElement } from "react";
import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { THEME_PRESETS } from "../../theme/constants";
import { contrast, minimumBoundaryContrast, paint, surfaceBehind } from "../../../.storybook/controlBoundary";
import { ChoiceTable } from "../ChoiceTable";
import { DensityProvider } from "../DensityProvider";
import { Table, TableBody, TableCell, TableRow } from "../Table";
import { ThemeProvider } from "../ThemeProvider";
import { DataGrid, dataGridFeatures } from "../data-grid";
import { VirtualDataGrid } from "../virtual-data-grid";
import "../../../.storybook/preview.css";

interface IRecord {
  id: string;
  name: string;
}

const records: IRecord[] = [
  { id: "plain", name: "Plain" },
  { id: "chosen", name: "Chosen" },
];
const helper = createColumnHelper<typeof dataGridFeatures, IRecord>();
const columns = helper.columns([helper.accessor("name", { header: "Name" })]);

function useSelectedTable() {
  return useTable({
    features: dataGridFeatures,
    columns,
    data: records,
    getRowId: (row) => row.id,
    initialState: { rowSelection: { chosen: true } },
  });
}

const toneClasses = ["text-foreground", "text-muted-foreground", "text-success", "text-destructive", "text-warning"];

function EveryTable(): ReactElement {
  const grid = useSelectedTable();
  const virtualGrid = useSelectedTable();
  return (
    <div className="w-96 bg-background text-foreground [&_*]:transition-none">
      <p>Elsewhere</p>
      <Table aria-label="Table">
        <TableBody>
          <TableRow>
            <TableCell>Plain</TableCell>
          </TableRow>
          <TableRow aria-selected>
            <TableCell>
              {toneClasses.map((tone) => (
                <span key={tone} data-tone={tone} className={tone}>
                  Tone{" "}
                </span>
              ))}
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
      <DataGrid table={grid} label="DataGrid" pagination={false} />
      <VirtualDataGrid table={virtualGrid} label="VirtualDataGrid" maxHeight={200} />
      <ChoiceTable
        label="ChoiceTable"
        columns={[{ id: "name", header: "Name" }]}
        rows={records.map((record) => ({ id: record.id, label: record.name, cells: [record.name] }))}
        value="chosen"
        onValueChange={() => undefined}
      />
    </div>
  );
}

function look(row: Element): { background: string; edge: string } {
  const { backgroundColor, boxShadow } = getComputedStyle(row);
  // A native table row draws its edge on its first cell; every other row draws its own.
  const edge = row.localName === "tr" && row.firstElementChild ? getComputedStyle(row.firstElementChild) : null;
  return { background: backgroundColor, edge: boxShadow === "none" && edge ? edge.boxShadow : boxShadow };
}

const appearances = THEME_PRESETS.flatMap(({ value: preset }) =>
  (["light", "dark"] as const).map((theme) => ({ preset, theme })),
);

test.each(appearances)(
  "a selected row looks the same in every table, apart from hover, in the $preset preset and $theme theme",
  async ({ preset, theme }) => {
    const screen = await render(
      <ThemeProvider forcedTheme={theme} preset={preset}>
        <DensityProvider density="comfortable">
          <EveryTable />
        </DensityProvider>
      </ThemeProvider>,
    );
    // The pointer may rest where the last test left it, on a row of this one.
    await screen.getByText("Elsewhere").hover();
    const table = screen.getByRole("table", { name: "Table", exact: true });
    const selected = table.getByRole("row", { name: /Tone/ }).element();
    const expected = look(selected);
    const others = [
      screen.getByRole("table", { name: "DataGrid", exact: true }).getByRole("row", { name: "Chosen" }),
      screen.getByRole("table", { name: "VirtualDataGrid", exact: true }).getByRole("row", { name: "Chosen" }),
      screen.getByRole("grid", { name: "ChoiceTable" }).getByRole("row", { name: "Chosen" }),
    ];
    for (const row of others) expect(look(row.element())).toEqual(expected);

    // The edge, which a hovered row lacks, stands out from the tint.
    const surface = surfaceBehind(selected);
    const tint = paint(expected.background, surface);
    // The inset shadow follows the empty shadow layers Tailwind lists first.
    const edgeColor = /(\w+\([^)]*\)) 3px 0px 0px 0px inset/.exec(expected.edge)?.[1];
    if (!edgeColor) throw new Error("Expected a selection edge");
    expect(contrast(paint(edgeColor, tint), tint)).toBeGreaterThanOrEqual(minimumBoundaryContrast);
    const plain = table.getByRole("row", { name: "Plain" });
    await plain.hover();
    const hovered = look(plain.element());
    expect(hovered.edge).not.toBe(expected.edge);
    expect(hovered.background).not.toBe(expected.background);

    // Coloured text stays readable on the tint at rest and under the pointer.
    const readable = (): void => {
      const under = paint(getComputedStyle(selected).backgroundColor, surface);
      for (const text of selected.querySelectorAll<HTMLElement>("[data-tone]")) {
        expect(contrast(paint(getComputedStyle(text).color, under), under), text.dataset.tone).toBeGreaterThanOrEqual(
          4.5,
        );
      }
    };
    readable();
    await userEvent.hover(selected);
    readable();
  },
);
