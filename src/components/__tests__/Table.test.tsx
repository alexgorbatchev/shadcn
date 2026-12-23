import type { ReactElement } from "react";
import { expect, onTestFinished, test } from "vitest";
import { render } from "vitest-browser-react";
import { commands, userEvent } from "vitest/browser";
import { contrast, minimumBoundaryContrast, paint, surfaceBehind } from "../../../.storybook/controlBoundary";
import type { Density } from "../../density/types";
import type { ThemePreset } from "../../theme/types";
import { Button } from "../Button";
import { DensityProvider } from "../DensityProvider";
import { Table, TableBody, TableCell, TableRow } from "../Table";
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

const presets = ["devhost", "shadcn"] as const;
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
  expect(row).toHaveTextContent("File 3");
  expect(getComputedStyle(row).outlineStyle).toBe("solid");
  const header = viewport.querySelector("thead");
  if (!header) throw new Error("Expected a sticky header");
  await expect
    .poll(() => row.getBoundingClientRect().top - header.getBoundingClientRect().bottom)
    .toBeGreaterThanOrEqual(-0.5);
  expect(row.getBoundingClientRect().bottom).toBeLessThanOrEqual(viewport.getBoundingClientRect().bottom);
});

/** The horizontal offset of an element's first visible inset shadow; its sign names the side the edge is drawn on. */
function edgeOffset(element: Element): number {
  const offset = /(-?[1-9]\d*)px 0px 0px 0px inset/.exec(getComputedStyle(element).boxShadow)?.[1];
  if (offset === undefined) throw new Error("Expected an inset shadow");
  return Number(offset);
}

test.each([
  ["ltr", 1],
  ["rtl", -1],
] as const)("the selection edge and the stripe are drawn at the leading edge in %s", async (dir, side) => {
  const screen = await render(
    <Table aria-label="Deployments" dir={dir} className="[&_tr]:transition-none">
      <TableBody>
        <TableRow aria-selected>
          <TableCell>Selected</TableCell>
        </TableRow>
        <TableRow stripe="rgb(0, 144, 255)">
          <TableCell>Striped</TableCell>
        </TableRow>
      </TableBody>
    </Table>,
  );
  expect(edgeOffset(screen.getByRole("row", { name: "Selected" }).element())).toBe(3 * side);
  expect(edgeOffset(screen.getByRole("cell", { name: "Striped" }).element())).toBe(4 * side);
});
