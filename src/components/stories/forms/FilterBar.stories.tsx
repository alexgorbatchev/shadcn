import type { Meta, ReactRenderer } from "storybook-react-rsbuild";
import type { StoryAnnotations } from "storybook/internal/types";
import { expect, within } from "storybook/test";
import { useState } from "react";
import { FilterBar } from "../../FilterBar";
import { chooseOption } from "../helpers";
function Example({ searchPlaceholder }: { searchPlaceholder?: string }) {
  const [search, setSearch] = useState("");
  const [value, setValue] = useState<Record<string, string>>({});
  return (
    <div className="flex flex-col gap-4">
      <FilterBar
        label="Projects"
        search={search}
        searchPlaceholder={searchPlaceholder}
        onSearchChange={setSearch}
        value={value}
        onValueChange={setValue}
        filters={[
          {
            id: "status",
            label: "Status",
            options: [
              { value: "active", label: "Active" },
              { value: "done", label: "Done" },
            ],
          },
          {
            id: "when",
            label: "When",
            allLabel: "Any time",
            options: [{ value: "past", label: "Past" }],
          },
        ]}
      />
      <output aria-label="Filters">
        {search} {value.status}
      </output>
    </div>
  );
}
type StoryArgs = Record<string, never>;
const meta: Meta<StoryArgs> = {
  title: "@alexgorbatchev/shadcn/components/forms/FilterBar",
  tags: ["autodocs", "test"],
  render: () => <Example />,
};
export default meta;
type Story = StoryAnnotations<ReactRenderer, StoryArgs>;
export const Default: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const c = within(canvasElement);
    await expect(c.getByRole("button", { name: "Clear filters" })).toBeDisabled();
    await expect(c.getByRole("searchbox", { name: "Search Projects" })).toHaveAttribute(
      "placeholder",
      "Search projects…",
    );
    await userEvent.type(c.getByRole("searchbox"), "roadmap");
    await chooseOption(c.getByRole("combobox", { name: "Status" }), "Active");
    await expect(c.getByLabelText("Filters")).toHaveTextContent("roadmap active");
    await userEvent.click(await c.findByRole("button", { name: "Clear filters" }));
    await expect(c.getByRole("searchbox")).toHaveValue("");
    await expect(c.getByRole("combobox", { name: "Status" })).toHaveTextContent("All status");
    await expect(c.getByRole("combobox", { name: "When" })).toHaveTextContent("Any time");
  },
};
/** `searchPlaceholder` replaces the hint when the label does not read well after "Search". */
export const SearchHint: Story = {
  render: () => <Example searchPlaceholder="Project or client name" />,
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByPlaceholderText("Project or client name")).toBeVisible();
  },
};
