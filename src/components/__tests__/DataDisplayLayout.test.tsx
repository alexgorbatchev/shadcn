import type { ReactElement, ReactNode } from "react";
import { afterEach, beforeEach, expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { page, userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import type { Density } from "../../density/types";
import type { ThemePreset } from "../../theme/types";
import { DataTable } from "../assistant-ui/elements/DataTable";
import { Image } from "../assistant-ui/elements/Image";
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "../Avatar";
import { DensityProvider } from "../DensityProvider";
import { Gantt } from "../gantt";
import { ImageViewer } from "../image-viewer";
import { JsonViewer } from "../JsonViewer";
import { FilteredDataGridExample, fixture_gridRecordings } from "../stories/fixtures";
import { ThemeProvider } from "../ThemeProvider";
import "../../../.storybook/preview.css";

const picture = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"><rect width="640" height="360" fill="teal"/></svg>')}`;

interface IStageProps {
  density?: Density;
  preset?: ThemePreset;
  children: ReactNode;
}

function Stage({ density = "comfortable", preset, children }: IStageProps): ReactElement {
  return (
    <ThemeProvider forcedTheme="dark" preset={preset}>
      <DensityProvider density={density}>{children}</DensityProvider>
    </ThemeProvider>
  );
}

function textBox(element: Element): DOMRect {
  const range = document.createRange();
  range.selectNodeContents(element);
  return range.getBoundingClientRect();
}

beforeEach(async () => {
  await page.viewport(1200, 900);
});
afterEach(async () => {
  await page.viewport(1200, 900);
});

const groups = (["default", "shadcn"] as const).flatMap((preset) =>
  (["compact", "comfortable", "touch"] as const).flatMap((density) =>
    (["sm", "default", "lg"] as const).map((size) => ({ preset, density, size })),
  ),
);

test.each(groups)(
  "overlapping $size avatars leave initials uncovered in the $preset preset at $density density",
  async ({ preset, density, size }) => {
    const screen = await render(
      <Stage density={density} preset={preset}>
        <AvatarGroup aria-label="Members">
          {["AG", "JD"].map((initials) => (
            <Avatar key={initials} size={size}>
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
          ))}
          <AvatarGroupCount data-testid="count">+3</AvatarGroupCount>
        </AvatarGroup>
      </Stage>,
    );
    const covers = [
      screen.getByText("JD").element().closest("[data-slot=avatar]"),
      screen.getByTestId("count").element(),
    ];
    for (const [index, initials] of ["AG", "JD"].entries()) {
      const cover = covers[index];
      if (!cover) throw new Error("Expected an overlapping neighbour");
      const ring = Math.max(
        0,
        ...[...getComputedStyle(cover).boxShadow.matchAll(/0px 0px 0px ([\d.]+)px/g)].map((match) => Number(match[1])),
      );
      expect(ring).toBeGreaterThan(0);
      expect(textBox(screen.getByText(initials).element()).right).toBeLessThanOrEqual(
        cover.getBoundingClientRect().left - ring,
      );
    }
  },
);

test.each([
  ["comfortable", 0],
  ["touch", 44],
] as const)(
  "a filter chip's remove button fits its chip and shows its whole focus ring at %s density",
  async (density, target) => {
    const screen = await render(
      <Stage density={density}>
        <div className="w-80">
          <FilteredDataGridExample
            recordings={fixture_gridRecordings}
            initialFilters={[
              { id: "tempo", value: [null, 200] },
              { id: "year", value: [1900, null] },
              { id: "room", value: ["Studio A"] },
            ]}
          />
        </div>
      </Stage>,
    );
    const chips = screen.getByRole("list", { name: "Active filters" }).getByRole("listitem").elements();
    expect(chips.length).toBe(3);
    const targets = chips.map((chip) => {
      const badge = chip.firstElementChild;
      const button = chip.querySelector("button");
      if (!badge || !button) throw new Error("Expected a chip with a remove button");
      const box = button.getBoundingClientRect();
      const frame = badge.getBoundingClientRect();
      expect(box.width).toBeCloseTo(box.height, 0);
      expect(box.height).toBeLessThanOrEqual(frame.height + 0.5);
      expect(frame.right - box.right).toBeLessThanOrEqual(1);
      // Nothing between the button and the grid clips the ring, which is drawn outside the button.
      for (let node = button.parentElement; node && node !== chip.parentElement; node = node.parentElement) {
        expect(getComputedStyle(node).overflowX).toBe("visible");
      }
      const hit = getComputedStyle(button, "::before");
      const middle = box.top + box.height / 2;
      const reach = Number.parseFloat(hit.height) / 2;
      expect(reach * 2).toBeGreaterThanOrEqual(target);
      return { top: middle - reach, bottom: middle + reach, middle };
    });
    const rows = [...new Map(targets.map((entry) => [Math.round(entry.middle), entry])).values()];
    expect(rows.length).toBeGreaterThan(1);
    for (const [index, row] of rows.entries()) {
      const next = rows[index + 1];
      if (next) expect(next.top).toBeGreaterThanOrEqual(row.bottom - 0.5);
    }
  },
);

test("the zoom controls stay inside a narrow viewer at touch density, with the steppers on one line", async () => {
  const screen = await render(
    <Stage density="touch">
      <div data-testid="frame" className="flex h-96 w-72 flex-col">
        <ImageViewer src={picture} alt="Dashboard" showZoomControl />
      </div>
    </Stage>,
  );
  const frame = screen.getByTestId("frame").element().getBoundingClientRect();
  const box = (name: string): DOMRect =>
    screen.getByRole("button", { name, exact: true }).element().getBoundingClientRect();
  for (const name of ["Fit", "Fit width", "Zoom out", "Zoom in"]) {
    expect(box(name).left).toBeGreaterThanOrEqual(frame.left);
    expect(box(name).right).toBeLessThanOrEqual(frame.right);
  }
  expect(box("Zoom out").top).toBeCloseTo(box("Zoom in").top, 0);
});

test.each(["compact", "comfortable", "touch"] as const)(
  "the narrow Gantt grid fills wrapped rows and keeps progress clear of the label at %s density",
  async (density) => {
    await page.viewport(272, 568);
    const start = new Date(2026, 9, 20);
    const screen = await render(
      <Stage density={density}>
        <Gantt
          label="Plan"
          tasks={["Design", "Build"].map((title) => ({
            id: title,
            title,
            start,
            end: new Date(2026, 9, 23),
            progress: 50,
          }))}
          startDate={start}
          days={7}
          onTaskSelect={() => undefined}
        />
      </Stage>,
    );
    const headers = screen.getByRole("columnheader").elements().slice(1);
    const columns = headers.map((header) => header.getBoundingClientRect().left);
    for (const task of screen.getByRole("rowheader").elements()) {
      const row = task.closest("tr")!;
      const bounds = row.getBoundingClientRect();
      const days = Array.from(row.querySelectorAll("[data-date]"), (day) => day.getBoundingClientRect());
      expect(days.map((day) => day.left)).toEqual(columns);
      for (const day of days) {
        expect(day.top).toBeCloseTo(bounds.top, 0);
        expect(Math.abs(day.bottom - bounds.bottom)).toBeLessThanOrEqual(1);
      }
    }
    const bar = screen.getByRole("button", { name: /^Design: / }).element();
    const progress = bar.querySelector('[aria-hidden="true"]')!;
    const label = bar.querySelector('[data-slot="gantt-bar-focus"] > span')!;
    expect(textBox(label).bottom).toBeLessThanOrEqual(progress.getBoundingClientRect().top);
  },
);

test("the open scale menu covers the chart's pinned task column", async () => {
  // A 320px page with panel padding leaves 272px, where the menu actually overlaps the pinned column.
  await page.viewport(272, 800);
  const screen = await render(
    <Stage density="touch">
      <Gantt
        label="Plan"
        tasks={["Research", "Design", "Build", "Release"].map((title) => ({
          id: title,
          title,
          start: new Date(2026, 9, 20),
          end: new Date(2026, 9, 22),
        }))}
        startDate={new Date(2026, 9, 20)}
        days={7}
        onTaskSelect={() => undefined}
      />
    </Stage>,
  );
  const taskColumn = screen.getByRole("columnheader", { name: "Task" }).element();
  const pinned = [taskColumn, ...screen.getByRole("rowheader").elements()];
  await screen.getByRole("combobox", { name: "Timeline zoom" }).click();
  await expect.element(screen.getByRole("option", { name: "Month scale" })).toBeVisible();
  const menu = screen.getByRole("listbox").element();
  await Promise.all(menu.getAnimations({ subtree: true }).map((animation) => animation.finished));
  // Every pinned cell the menu overlaps lies under it.
  const area = menu.closest("[data-slot=select-content]")!.getBoundingClientRect();
  const trigger = screen.getByRole("combobox", { name: "Timeline zoom" }).element().getBoundingClientRect();
  expect(area.width).toBeCloseTo(trigger.width, 0);
  // The trigger is flush with the viewport. Base UI reserves 5px at that edge for the popup.
  expect(area.right).toBeCloseTo(document.documentElement.clientWidth - 5, 0);
  const covered = pinned.flatMap((cell) => {
    const box = cell.getBoundingClientRect();
    const x = (Math.max(box.left, area.left) + Math.min(box.right, area.right)) / 2;
    const y = (Math.max(box.top, area.top) + Math.min(box.bottom, area.bottom)) / 2;
    const isOverlapped = x > area.left && x < box.right && y > Math.max(box.top, area.top) && y < box.bottom;
    return isOverlapped && y < area.bottom ? [document.elementFromPoint(x, y)] : [];
  });
  expect(covered.length).toBeGreaterThan(0);
  for (const element of covered) expect(menu.contains(element)).toBe(true);
});

test("JSON is set in fixed-width type in the shadcn preset", async () => {
  const screen = await render(
    <Stage preset="shadcn">
      <JsonViewer value={{ track: "First light" }} />
    </Stage>,
  );
  const context = document.createElement("canvas").getContext("2d");
  if (!context) throw new Error("Expected a 2D canvas context");
  context.font = getComputedStyle(screen.getByRole("textbox", { name: "JSON" }).element()).font;
  expect(context.measureText("    ").width).toBeCloseTo(context.measureText("WWWW").width, 1);
});

test("a narrow data table shows every label in full and ends a lone value at the card's edge", async () => {
  const screen = await render(
    <Stage density="touch">
      <div className="w-[350px]">
        <DataTable
          rowKey="id"
          columns={[
            { key: "id", label: "Name" },
            { key: "currency", label: "Currency" },
            { key: "percent", label: "Percent" },
            { key: "delta", label: "Delta", format: { kind: "delta" } },
          ]}
          rows={[{ id: "One", currency: "pending invoice", percent: "pending ratio", delta: -4 }]}
        />
      </div>
    </Stage>,
  );
  const card = screen.getByRole("listitem").element();
  const terms = [...card.querySelectorAll("dt")];
  expect(terms.map((term) => term.textContent)).toEqual(["Currency", "Percent", "Delta"]);
  for (const term of terms) {
    expect(term.scrollWidth).toBeLessThanOrEqual(term.clientWidth);
    const label = textBox(term);
    const value = term.nextElementSibling;
    if (!value) throw new Error("Expected a value beside its label");
    const text = textBox(value);
    expect(text.left >= label.right || text.top >= label.bottom - 1).toBe(true);
  }
  const [, percent, delta] = [...card.querySelectorAll("dd")].map((value) => value.getBoundingClientRect());
  expect(delta?.right).toBeCloseTo(percent?.right ?? 0, 0);
  await expect.element(screen.getByRole("listitem").getByRole("img", { name: "Down" })).toBeVisible();
});

test.each([
  [1200, 900],
  [390, 700],
  [1200, 320],
])("Close stays clear of the zoomed picture in a %i by %i window", async (width, height) => {
  await page.viewport(width, height);
  const screen = await render(
    <Stage>
      <Image type="image" image={picture} filename="preview.svg" status={{ type: "complete" }} />
    </Stage>,
  );
  await screen.getByRole("button", { name: "Zoom image" }).click();
  const dialog = screen.getByRole("dialog", { name: "preview.svg" });
  const image = dialog.getByRole("img", { name: "preview.svg" });
  await expect.element(image).toBeVisible();
  const close = dialog.getByRole("button", { name: "Close" }).element().getBoundingClientRect();
  const shown = image.element().getBoundingClientRect();
  expect(shown.top).toBeGreaterThanOrEqual(close.bottom);
  expect(shown.bottom).toBeLessThanOrEqual(dialog.element().getBoundingClientRect().bottom);
  await userEvent.keyboard("{Escape}");
});
