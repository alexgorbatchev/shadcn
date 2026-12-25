import { createColumnHelper, useTable } from "@tanstack/react-table";
import type { ReactElement } from "react";
import { expect, onTestFinished, test } from "vitest";
import { render } from "vitest-browser-react";
import { commands, userEvent } from "vitest/browser";
import { THEME_PRESETS } from "../../theme/constants";
import { contrast, minimumBoundaryContrast, paint, surfaceBehind } from "../../../.storybook/controlBoundary";
import type { Density } from "../../density/types";
import type { ThemePreset } from "../../theme/types";
import { Button } from "../Button";
import { ChoiceTable } from "../ChoiceTable";
import { DataGrid, DataGridSelectCell, DataGridSelectHeader, dataGridFeatures } from "../data-grid";
import { DensityProvider } from "../DensityProvider";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../Table";
import { TableSortButton } from "../TableSortButton";
import { ThemeProvider } from "../ThemeProvider";
import { VirtualDataGridExample, fixture_gridFiles } from "../stories/fixtures";
import "../../../.storybook/preview.css";

const rowNames = ["Plain", "Selected", "Checked", "Striped"] as const;

interface IFocusableRowsProps {
  theme?: "light" | "dark";
  preset?: ThemePreset;
  density?: Density;
}

function FocusableRows({ theme = "light", preset, density = "comfortable" }: IFocusableRowsProps): ReactElement {
  return (
    <ThemeProvider forcedTheme={theme} preset={preset}>
      <DensityProvider density={density}>
        <div className="bg-background text-foreground">
          <Button>Before</Button>
          <div className="w-64">
            <Table aria-label="Deployments" className="transition-none [&_tr]:transition-none">
              <TableBody>
                <TableRow tabIndex={0}>
                  <TableCell>Plain</TableCell>
                </TableRow>
                <TableRow tabIndex={0} aria-selected>
                  <TableCell>Selected</TableCell>
                </TableRow>
                <TableRow tabIndex={0} data-state="selected">
                  <TableCell>Checked</TableCell>
                </TableRow>
                <TableRow tabIndex={0} stripe="rgb(0, 144, 255)">
                  <TableCell>Striped</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </div>
      </DensityProvider>
    </ThemeProvider>
  );
}

function focusedRow(): HTMLTableRowElement {
  const row = document.activeElement;
  if (!(row instanceof HTMLTableRowElement)) throw new Error("Expected a focused table row");
  return row;
}

/** How far the ring reaches outside the row; a scroll container clips anything above zero. */
function ringOutset(row: HTMLElement): number {
  const { outlineOffset, outlineWidth } = getComputedStyle(row);
  return Number.parseFloat(outlineOffset) + Number.parseFloat(outlineWidth);
}

const presets = THEME_PRESETS.map(({ value }) => value);
const themes = ["light", "dark"] as const;
const densities = ["compact", "comfortable", "desktop", "touch"] as const;
const appearances = presets.flatMap((preset) =>
  themes.flatMap((theme) => densities.map((density) => ({ preset, theme, density }))),
);

test.each(appearances)(
  "Tab draws a 3:1 focus ring inside each row in the $preset preset, $theme theme and $density density",
  async ({ preset, theme, density }) => {
    const screen = await render(<FocusableRows preset={preset} theme={theme} density={density} />);
    screen.getByRole("button", { name: "Before" }).element().focus();
    for (const name of rowNames) {
      await userEvent.keyboard("{Tab}");
      const row = focusedRow();
      expect(row).toHaveTextContent(name);
      const style = getComputedStyle(row);
      expect(style.outlineStyle).toBe("solid");
      expect(Number.parseFloat(style.outlineWidth)).toBeGreaterThanOrEqual(2);
      expect(ringOutset(row)).toBeLessThanOrEqual(0);
      const surface = paint(style.backgroundColor, surfaceBehind(row));
      expect(contrast(paint(style.outlineColor, surface), surface)).toBeGreaterThanOrEqual(minimumBoundaryContrast);
    }
  },
);

test("a pointer focuses a row without drawing the ring", async () => {
  const screen = await render(<FocusableRows />);
  await userEvent.click(screen.getByRole("cell", { name: "Plain" }));
  const row = focusedRow();
  expect(row).toHaveTextContent("Plain");
  expect(getComputedStyle(row).outlineStyle).toBe("none");
  await userEvent.keyboard("{Tab}");
  expect(focusedRow()).toHaveTextContent("Selected");
  expect(getComputedStyle(focusedRow()).outlineStyle).toBe("solid");
});

test("forced colors keep the whole ring inside the row", async () => {
  await commands.emulateForcedColors("active");
  onTestFinished(() => commands.emulateForcedColors(null));
  const screen = await render(<FocusableRows />);
  screen.getByRole("button", { name: "Before" }).element().focus();
  for (const name of rowNames) {
    await userEvent.keyboard("{Tab}");
    const row = focusedRow();
    expect(row).toHaveTextContent(name);
    const style = getComputedStyle(row);
    expect(style.outlineStyle).toBe("solid");
    expect(style.outlineWidth).toBe("2px");
    expect(ringOutset(row)).toBeLessThanOrEqual(0);
    const highlight = document.createElement("span");
    highlight.style.color = "Highlight";
    row.ownerDocument.body.append(highlight);
    expect(style.outlineColor).toBe(getComputedStyle(highlight).color);
    highlight.remove();
  }
});

test("Tab into a scrolled data grid shows the cursor row's whole ring below the sticky header", async () => {
  const screen = await render(
    <ThemeProvider forcedTheme="light">
      <VirtualDataGridExample files={fixture_gridFiles} width={720} cursor={{}} />
    </ThemeProvider>,
  );
  await userEvent.click(screen.getByText("File 3", { exact: true }));
  await userEvent.click(screen.getByRole("button", { name: "After grid" }));
  await commands.nativeWheel('[role="region"][aria-label="Files"]', 2000);
  const viewport = screen.getByRole("region", { name: "Files" }).element();
  await expect.poll(() => viewport.scrollTop).toBeGreaterThan(500);
  await userEvent.keyboard("{Shift>}{Tab}{/Shift}");
  const row = focusedRow();
  expect(row).toMatchTextContent(/^File 3(?!\d)/);
  expect(getComputedStyle(row).outlineStyle).toBe("solid");
  const header = viewport.querySelector("thead");
  if (!header) throw new Error("Expected a sticky header");
  await expect
    .poll(() => row.getBoundingClientRect().top - header.getBoundingClientRect().bottom)
    .toBeGreaterThanOrEqual(-0.5);
  expect(row.getBoundingClientRect().bottom).toBeLessThanOrEqual(viewport.getBoundingClientRect().bottom);
});

/** How far an element's visible inset shadows reach; the sign names the side the marks are drawn on. */
function edgeReach(element: Element): number {
  const offsets = [...getComputedStyle(element).boxShadow.matchAll(/(-?[1-9]\d*)px 0px 0px 0px inset/g)].map(
    ([, offset]) => Number(offset),
  );
  const reach = Math.max(...offsets.map((offset) => Math.abs(offset)));
  if (!Number.isFinite(reach)) throw new Error("Expected an inset shadow");
  return reach * Math.sign(offsets[0] ?? 0);
}

interface IMarkedRowsProps {
  dir: "ltr" | "rtl";
  density?: Density;
}

function MarkedRows({ dir, density = "comfortable" }: IMarkedRowsProps): ReactElement {
  return (
    <DensityProvider density={density}>
      <Table aria-label="Deployments" dir={dir} className="[&_tr]:transition-none">
        <TableHeader>
          <TableRow stripe={undefined}>
            <TableHead>Name</TableHead>
            <TableHead>State</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow stripe={undefined}>
            <TableCell>Plain</TableCell>
            <TableCell>Ready</TableCell>
          </TableRow>
          <TableRow aria-selected stripe={undefined}>
            <TableCell>Selected</TableCell>
            <TableCell>Ready</TableCell>
          </TableRow>
          <TableRow stripe="rgb(0, 144, 255)">
            <TableCell>Striped</TableCell>
            <TableCell>Ready</TableCell>
          </TableRow>
          <TableRow aria-selected stripe="rgb(0, 144, 255)">
            <TableCell>Both</TableCell>
            <TableCell>Ready</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </DensityProvider>
  );
}

test.each([
  ["ltr", 1],
  ["rtl", -1],
] as const)(
  "the selection edge and the stripe are drawn at the leading edge in %s on an English page",
  async (dir, side) => {
    document.documentElement.lang = "en";
    onTestFinished(() => document.documentElement.removeAttribute("lang"));
    const screen = await render(<MarkedRows dir={dir} />);
    expect(edgeReach(screen.getByRole("row", { name: "Selected Ready" }).element())).toBe(3 * side);
    expect(edgeReach(screen.getByRole("cell", { name: "Striped" }).element())).toBe(4 * side);
    expect(edgeReach(screen.getByRole("row", { name: "Both Ready" }).element())).toBe(3 * side);
    expect(edgeReach(screen.getByRole("cell", { name: "Both" }).element())).toBe(7 * side);
  },
);

test("a choice table draws its selection edge on the right in a right-to-left table on an English page", async () => {
  document.documentElement.lang = "en";
  onTestFinished(() => document.documentElement.removeAttribute("lang"));
  const screen = await render(
    <div dir="rtl">
      <ChoiceTable
        label="Plans"
        columns={[{ id: "name", header: "Name" }]}
        rows={[{ id: "team", label: "Team", cells: ["Team"] }]}
        value="team"
        onValueChange={() => undefined}
      />
    </div>,
  );
  expect(edgeReach(screen.getByRole("row", { name: "Team" }).element())).toBe(-3);
});

function textBox(element: Element): DOMRect {
  const range = document.createRange();
  range.selectNodeContents(element);
  return range.getBoundingClientRect();
}

test.each(densities)(
  "a stripe and a selection edge leave a gap before the text without moving a column at %s density",
  async (density) => {
    const screen = await render(<MarkedRows dir="ltr" density={density} />);
    const both = screen.getByRole("cell", { name: "Both" }).element();
    expect(textBox(both).left - both.getBoundingClientRect().left - edgeReach(both)).toBeGreaterThanOrEqual(4);
    const starts = ["Name", "Plain", "Selected", "Striped", "Both"].map(
      (text) => textBox(screen.getByText(text, { exact: true }).element()).left,
    );
    for (const start of starts) expect(start).toBeCloseTo(starts[0] ?? 0, 1);
  },
);

test("sortable headers show control boundaries and align with the cells below", async () => {
  const screen = await render(
    <Table aria-label="Files">
      <TableHeader>
        <TableRow>
          <TableHead>
            <TableSortButton>Name</TableSortButton>
          </TableHead>
          <TableHead textAlign="end" aria-sort="descending">
            <TableSortButton direction="desc">Size</TableSortButton>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>README.md</TableCell>
          <TableCell textAlign="end">1,204</TableCell>
        </TableRow>
      </TableBody>
    </Table>,
  );
  const name = screen.getByRole("button", { name: "Name" }).element();
  expect(getComputedStyle(name).borderInlineStartWidth).toBe("1px");
  expect(textBox(name).left).toBeCloseTo(textBox(screen.getByRole("cell", { name: "README.md" }).element()).left, 1);
  const size = screen.getByRole("button", { name: "Size" }).element();
  expect(size.closest("th")?.getAttribute("aria-sort")).toBe("descending");
  // The drawing inside the icon, not the icon's box, is what lines up.
  const strokes = [...size.querySelectorAll("svg path")];
  expect(strokes.length).toBeGreaterThan(0);
  const drawingRight = Math.max(...strokes.map((stroke) => stroke.getBoundingClientRect().right));
  const numberRight = textBox(screen.getByRole("cell", { name: "1,204" }).element()).right;
  expect(Math.abs(drawingRight - numberRight)).toBeLessThanOrEqual(1);
});

interface IPerson {
  id: string;
  name: string;
  email: string;
}

const people: IPerson[] = [
  { id: "alex", name: "Alex", email: "alex@example.com" },
  { id: "zoe", name: "Zoe", email: "zoe@example.com" },
];
const helper = createColumnHelper<typeof dataGridFeatures, IPerson>();
const personColumns = helper.columns([
  helper.display({
    id: "select",
    header: ({ table }) => <DataGridSelectHeader table={table} />,
    cell: ({ row, table }) => <DataGridSelectCell table={table} row={row} label={`Select ${row.original.name}`} />,
  }),
  helper.accessor("name", { header: "Name" }),
  helper.accessor("email", { header: "Email" }),
]);

function PeopleGrid({ data, loading }: { data: IPerson[]; loading: boolean }): ReactElement {
  const table = useTable({ features: dataGridFeatures, columns: personColumns, data, getRowId: (row) => row.id });
  return (
    <div className="w-160">
      <DataGrid table={table} label="People" loading={loading} pagination={false} />
    </div>
  );
}

test("the column after the checkboxes starts at the same place with rows, while loading and with no results", async () => {
  const noPeople: IPerson[] = [];
  const screen = await render(<PeopleGrid data={people} loading={false} />);
  const nameLeft = () => screen.getByRole("columnheader", { name: "Name" }).element().getBoundingClientRect().left;
  const withRows = nameLeft();
  await screen.rerender(<PeopleGrid data={people} loading />);
  await expect.element(screen.getByText("Loading People…")).toBeInTheDocument();
  expect(nameLeft()).toBeCloseTo(withRows, 0);
  await screen.rerender(<PeopleGrid data={noPeople} loading={false} />);
  await expect.element(screen.getByText("No results.")).toBeVisible();
  expect(nameLeft()).toBeCloseTo(withRows, 0);
});
