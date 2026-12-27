import type { Meta, ReactRenderer } from "storybook-react-rsbuild";
import type { StoryAnnotations } from "storybook/internal/types";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { FilteredDataGridExample, fixture_gridRecordings } from "../fixtures";

function rowNames(canvasElement: HTMLElement): string[] {
  return within(canvasElement)
    .getAllByRole("row", { hidden: true })
    .slice(1)
    .map((row) => row.querySelector("td")?.textContent ?? "");
}

type StoryArgs = Record<string, never>;
const meta: Meta<StoryArgs> = {
  title: "@alexgorbatchev/shadcn/components/data-display/DataGridFilters",
  tags: ["autodocs", "test"],
  render: () => <FilteredDataGridExample recordings={fixture_gridRecordings} />,
};
export default meta;
type Story = StoryAnnotations<ReactRenderer, StoryArgs>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    await expect(rowNames(canvasElement)).toEqual(["Tide", "Ember", "Drift", "Signal", "Bloom"]);
    await userEvent.click(canvas.getByRole("button", { name: "Filters" }));
    const filters = await page.findByRole("dialog", { name: "Filters" });
    const panel = within(filters);
    await expect(panel.getByRole("button", { name: "Clear filters" })).toBeDisabled();
    await expect(
      panel.getByRole("button", { name: "Clear filters" }).getBoundingClientRect().right -
        panel
          .getByRole("textbox", { name: "Maximum Tempo" })
          .closest("[data-slot=number-field-group]")!
          .getBoundingClientRect().right,
    ).toBeCloseTo(0, 0);
    const minTempo = panel.getByRole("textbox", { name: "Minimum Tempo" });
    await expect(minTempo).toHaveValue("");
    await expect(minTempo).toHaveAccessibleDescription("Available: 122–140");
    await expect(panel.getByRole("textbox", { name: "Maximum Tempo" })).toHaveValue("");
    await expect(panel.getByRole("textbox", { name: "Minimum Year" })).toHaveAccessibleDescription(
      "Available: 1998–2021",
    );

    await userEvent.type(panel.getByRole("textbox", { name: "Minimum Tempo" }), "125");
    await waitFor(() => expect(rowNames(canvasElement)).toEqual(["Ember", "Drift", "Signal"]));
    await expect(canvas.getByRole("button", { name: "Filters 1 active", hidden: true })).toBeVisible();
    // The year range now suggests only the recordings the tempo filter leaves.
    await expect(panel.getByRole("textbox", { name: "Minimum Year" })).toHaveAccessibleDescription(/^Available: 2004/);

    await userEvent.click(panel.getByRole("combobox", { name: "Genre" }));
    await expect((await page.findAllByRole("option")).map((option) => option.textContent)).toEqual([
      "Ambient 0",
      "House 1",
      "Techno 2",
    ]);
    await userEvent.click(page.getByRole("option", { name: "Techno 2" }));
    await waitFor(() => expect(rowNames(canvasElement)).toEqual(["Ember", "Signal"]));
    await expect(panel.getByRole("button", { name: "Remove Techno" })).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(page.queryByRole("option", { name: "Techno 2" })).not.toBeInTheDocument());
    await expect(page.getByRole("dialog", { name: "Filters" })).toBeVisible();

    await userEvent.click(panel.getByRole("combobox", { name: "Recorded in" }));
    await expect((await page.findAllByRole("option")).map((option) => option.textContent)).toEqual([
      "Studio A 1",
      "Studio B 1",
    ]);
    await userEvent.click(page.getByRole("option", { name: "Studio B 1" }));
    await waitFor(() => expect(rowNames(canvasElement)).toEqual(["Ember"]));
    await expect(panel.getByRole("combobox", { name: "Recorded in" })).toHaveValue("Studio B");
    await expect(canvas.getByRole("button", { name: "Filters 3 active", hidden: true })).toBeVisible();

    await userEvent.click(panel.getByRole("button", { name: "Clear filters" }));
    await waitFor(() => expect(rowNames(canvasElement)).toEqual(["Tide", "Ember", "Drift", "Signal", "Bloom"]));
    await expect(panel.getByRole("textbox", { name: "Minimum Tempo" })).toHaveValue("");
    await expect(panel.getByRole("button", { name: "Clear filters" })).toBeDisabled();

    // An upper bound alone leaves the range open below; rows without a value never match a range.
    await userEvent.type(panel.getByRole("textbox", { name: "Maximum Tempo" }), "125");
    await waitFor(() => expect(rowNames(canvasElement)).toEqual(["Tide"]));
    await userEvent.clear(panel.getByRole("textbox", { name: "Maximum Tempo" }));
    await waitFor(() => expect(rowNames(canvasElement)).toEqual(["Tide", "Ember", "Drift", "Signal", "Bloom"]));
    await expect(canvas.getByRole("button", { name: "Filters", hidden: true })).toBeVisible();
  },
};

export const CombinedWithSearch: Story = {
  render: () => (
    <FilteredDataGridExample recordings={fixture_gridRecordings} initialFilters={[{ id: "tags", value: ["Vocal"] }]} />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    await expect(rowNames(canvasElement)).toEqual(["Tide", "Ember", "Bloom"]);
    await userEvent.type(canvas.getByRole("textbox", { name: "Search recordings" }), "e");
    await waitFor(() => expect(rowNames(canvasElement)).toEqual(["Tide", "Ember"]));
    await userEvent.click(canvas.getByRole("button", { name: "Filters 1 active" }));
    const panel = within(await page.findByRole("dialog", { name: "Filters" }));
    // Counts and suggestions follow the search as well as the other filters.
    await expect(panel.getByRole("textbox", { name: "Maximum Tempo" })).toHaveAccessibleDescription(
      /^Available: .*126\.4$/,
    );
    await userEvent.click(panel.getByRole("combobox", { name: "Genre" }));
    await expect((await page.findAllByRole("option")).map((option) => option.textContent)).toEqual([
      "Ambient 0",
      "House 1",
      "Techno 1",
    ]);
  },
};

export const SavedValueWithoutOption: Story = {
  render: () => (
    <FilteredDataGridExample recordings={fixture_gridRecordings} initialFilters={[{ id: "genre", value: ["Polka"] }]} />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    await expect(canvas.getByRole("status")).toHaveTextContent("No results.");
    await userEvent.click(canvas.getByRole("button", { name: "Filters 1 active" }));
    const panel = within(await page.findByRole("dialog", { name: "Filters" }));
    await userEvent.click(panel.getByRole("button", { name: "Remove Polka" }));
    await waitFor(() => expect(rowNames(canvasElement)).toEqual(["Tide", "Ember", "Drift", "Signal", "Bloom"]));
    await expect(canvas.getByRole("button", { name: "Filters", hidden: true })).toBeVisible();
  },
};

export const RuntimeOptions: Story = {
  render: () => (
    <FilteredDataGridExample
      recordings={fixture_gridRecordings}
      options={{
        genre: [
          { label: "Deep house", value: "House" },
          { label: "Peak-time techno", value: "Techno" },
        ],
      }}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", { name: "Filters" }));
    const panel = within(await page.findByRole("dialog", { name: "Filters" }));
    // Given choices replace the column's own, and choices for a column without its own come only from the controls.
    await userEvent.click(panel.getByRole("combobox", { name: "Tags" }));
    await expect((await page.findAllByRole("option")).map((option) => option.textContent)).toEqual([
      "Dub 2",
      "Vocal 3",
    ]);
    await userEvent.keyboard("{Escape}");
    await userEvent.click(panel.getByRole("combobox", { name: "Genre" }));
    await expect((await page.findAllByRole("option")).map((option) => option.textContent)).toEqual([
      "Deep house 2",
      "Peak-time techno 2",
    ]);
    await userEvent.click(page.getByRole("option", { name: "Deep house 2" }));
    await waitFor(() => expect(rowNames(canvasElement)).toEqual(["Tide", "Drift"]));
    await expect(
      within(canvas.getByRole("list", { name: "Active filters", hidden: true })).getByRole("listitem", {
        hidden: true,
      }),
    ).toHaveTextContent("Genre: Deep house");
  },
};

export const PresetsAndDisabledFilters: Story = {
  render: () => (
    <FilteredDataGridExample
      recordings={fixture_gridRecordings}
      disabledReasons={{ genre: "Genres load after the library is read." }}
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const page = within(canvasElement.ownerDocument.body);
    await expect(canvas.getByTestId("FiltersPanelState")).toHaveTextContent("closed");
    await userEvent.click(canvas.getByRole("button", { name: "Filters" }));
    const panel = within(await page.findByRole("dialog", { name: "Filters" }));
    await expect(canvas.getByTestId("FiltersPanelState")).toHaveTextContent("open");
    // A preset sets both bounds and reads pressed while the bounds match it.
    await userEvent.click(panel.getByRole("button", { name: "Up to 125" }));
    await waitFor(() => expect(rowNames(canvasElement)).toEqual(["Tide"]));
    await expect(panel.getByRole("button", { name: "Up to 125" })).toHaveAttribute("aria-pressed", "true");
    await expect(panel.getByRole("textbox", { name: "Maximum Tempo" })).toHaveValue("125");
    await userEvent.click(panel.getByRole("button", { name: "130 and up" }));
    await waitFor(() => expect(rowNames(canvasElement)).toEqual(["Signal"]));
    await expect(panel.getByRole("button", { name: "Up to 125" })).toHaveAttribute("aria-pressed", "false");
    // A disabled filter says why beside its controls.
    const genre = panel.getByRole("combobox", { name: "Genre" });
    await expect(genre).toBeDisabled();
    await expect(genre).toHaveAccessibleDescription("Genres load after the library is read.");
    await expect(panel.getByRole("button", { name: "Show Genre choices" })).toBeDisabled();
    // The choices button opens every option of an enabled multiple filter without typing.
    await userEvent.click(panel.getByRole("button", { name: "Show Tags choices" }));
    await expect((await page.findAllByRole("option")).length).toBeGreaterThan(0);
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(page.queryByRole("option")).not.toBeInTheDocument());
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(canvas.getByTestId("FiltersPanelState")).toHaveTextContent("closed"));
  },
};
