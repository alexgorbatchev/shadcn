import type { Meta, ReactRenderer } from "storybook-react-rsbuild";
import type { StoryAnnotations } from "storybook/internal/types";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { VirtualDataGridExample, fixture_gridFiles } from "../fixtures";

function headerNames(canvasElement: HTMLElement): string[] {
  return within(canvasElement)
    .getAllByRole("columnheader")
    .map((header) => header.textContent ?? "");
}

type StoryArgs = Record<string, never>;
const meta: Meta<StoryArgs> = {
  title: "@alexgorbatchev/shadcn/components/data-display/DataGridColumnOptions",
  tags: ["autodocs", "test"],
  render: () => <VirtualDataGridExample files={fixture_gridFiles} />,
};
export default meta;
type Story = StoryAnnotations<ReactRenderer, StoryArgs>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    await expect(await canvas.findByText("File 0")).toBeVisible();
    await expect(headerNames(canvasElement)).toEqual(["", "Name", "Kind", "Size"]);
    await userEvent.click(canvas.getByRole("button", { name: "Columns" }));
    const list = await page.findByRole("list", { name: "Columns" });
    await expect(
      within(list)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual(["Kind", "Owner", "Size"]);
    await userEvent.click(within(list).getByRole("checkbox", { name: "Owner" }));
    await waitFor(() => expect(headerNames(canvasElement)).toEqual(["", "Name", "Kind", "Owner", "Size"]));
    await userEvent.click(within(list).getByRole("checkbox", { name: "Kind" }));
    await waitFor(() => expect(canvas.queryByRole("columnheader", { name: "Kind" })).not.toBeInTheDocument());
    await expect(within(list).getByRole("checkbox", { name: "Kind" })).not.toBeChecked();
    await expect(within(list).getByRole("button", { name: "Move Kind earlier" })).toBeDisabled();
    await userEvent.click(within(list).getByRole("button", { name: "Move Size earlier" }));
    await userEvent.click(within(list).getByRole("button", { name: "Move Size earlier" }));
    await expect(within(list).getByRole("button", { name: "Move Size earlier" })).toBeDisabled();
    await userEvent.click(within(list).getByRole("checkbox", { name: "Kind" }));
    await waitFor(() => expect(headerNames(canvasElement)).toEqual(["", "Name", "Size", "Kind", "Owner"]));
    await expect(within(list).getByRole("button", { name: "Move Owner later" })).toBeDisabled();
    await userEvent.click(within(list).getByRole("button", { name: "Move Kind later" }));
    await waitFor(() => expect(headerNames(canvasElement)).toEqual(["", "Name", "Size", "Owner", "Kind"]));
    await expect(within(list).getByRole("button", { name: "Move Kind later" })).toBeDisabled();
    const handle = canvas.getByRole("separator", { name: "Resize Kind" });
    handle.focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(handle).toHaveAttribute("aria-valuenow", "116");
    await userEvent.click(page.getByRole("button", { name: "Reset columns" }));
    await waitFor(() => expect(headerNames(canvasElement)).toEqual(["", "Name", "Kind", "Size"]));
    await expect(canvas.getByRole("separator", { name: "Resize Kind" })).toHaveAttribute("aria-valuenow", "100");
  },
};

export const FittedColumns: Story = {
  render: () => (
    <VirtualDataGridExample
      files={fixture_gridFiles}
      width={420}
      responsive
      fitColumns
      preferredFillSize={240}
      showFittedColumnsInPicker
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    const button = canvas.getByRole("button", { name: "Columns" });
    await waitFor(() => expect(button).toHaveAccessibleDescription("1 hidden to fit"));
    // The chip's background surrounds its text instead of being trimmed to the letters.
    const chip = button.lastElementChild!;
    await expect(chip).toHaveTextContent(/^1 hidden$/);
    await expect(chip.getBoundingClientRect().height).toBeGreaterThan(
      Number.parseFloat(getComputedStyle(chip).fontSize),
    );
    await expect(canvas.queryByText("Hidden to fit: Size.")).not.toBeInTheDocument();
    await userEvent.click(button);
    const menu = await page.findByRole("dialog");
    const title = within(menu).getByText("Columns", { exact: true });
    const { left, top, height } = title.getBoundingClientRect();
    const hit = title.ownerDocument.elementFromPoint(left + 4, top + height / 2);
    await expect(menu.contains(hit)).toBe(true);
    const size = within(menu).getByRole("checkbox", { name: "Size" });
    await expect(size).toBeChecked();
    await expect(menu).toHaveAccessibleDescription(
      "Hidden to fit: Size. Widen the table or move a column earlier in this list.",
    );
    await expect(canvas.queryByRole("columnheader", { name: "Size" })).not.toBeInTheDocument();
    const grid = canvas.getByTestId("VirtualDataGrid");
    const container = grid.parentElement;
    if (!container) throw new Error("Grid example needs a width container");
    const originalWidth = container.style.width;
    try {
      container.style.width = "720px";
      await waitFor(() => expect(canvas.getByRole("columnheader", { name: "Size" })).toBeVisible());
      await expect(button).not.toHaveAccessibleDescription();
      await expect(size).toBeChecked();
      container.style.width = "342px";
      await waitFor(() => expect(button).toHaveAccessibleDescription("2 hidden to fit"));
      const right = canvasElement.ownerDocument.documentElement.clientWidth;
      await expect(button.getBoundingClientRect().right).toBeLessThanOrEqual(right);
      await waitFor(() => expect(menu.getBoundingClientRect().right).toBeLessThanOrEqual(right));
      await expect(menu.getBoundingClientRect().left).toBeGreaterThanOrEqual(0);
      const move = within(menu).getByRole("button", { name: "Move Size earlier" });
      await userEvent.click(move);
      await expect(size).toBeChecked();
      await waitFor(() => expect(menu).toBeVisible());
    } finally {
      container.style.width = originalWidth;
    }
  },
};

export const SheetPresentation: Story = {
  render: () => <VirtualDataGridExample files={fixture_gridFiles} columnOptionsPresentation="sheet" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    await expect(await canvas.findByText("File 0")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Columns" }));
    const sheet = await page.findByRole("dialog", { name: "Columns" });
    await expect(sheet).toHaveAttribute("data-slot", "sheet-content");
    const list = within(sheet).getByRole("list", { name: "Columns" });
    await userEvent.click(within(list).getByRole("checkbox", { name: "Kind" }));
    // The modal sheet hides the page from the accessibility tree, so the headers are read from the DOM.
    const headers = (): string[] => [...canvasElement.querySelectorAll("th")].map((header) => header.textContent ?? "");
    await waitFor(() => expect(headers()).toEqual(["", "Name", "Size"]));
    await userEvent.click(within(sheet).getByRole("button", { name: "Reset columns" }));
    await waitFor(() => expect(headers()).toEqual(["", "Name", "Kind", "Size"]));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(page.queryByRole("dialog", { name: "Columns" })).not.toBeInTheDocument());
  },
};
