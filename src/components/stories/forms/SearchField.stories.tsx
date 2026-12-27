import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { useState } from "react";
import { expect, within } from "storybook/test";
import { SearchField } from "../../SearchField";

const meta: Meta<typeof SearchField> = {
  component: SearchField,
  title: "@alexgorbatchev/shadcn/components/forms/SearchField",
  tags: ["autodocs", "test"],
  args: { label: "Search threads", placeholder: "Search threads", value: "", className: "w-72" },
  render: function Render({ value: initialValue, ...args }) {
    const [value, setValue] = useState(initialValue);
    return (
      <div className="flex flex-col items-start gap-4">
        <SearchField {...args} value={value} onValueChange={setValue} />
        <output aria-label="Query">{value}</output>
      </div>
    );
  },
};
export default meta;
type Story = StoryObj<typeof SearchField>;

/** The clear button shows while the field holds text; it empties the field and keeps focus there. */
export const Default: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const field = canvas.getByRole("searchbox", { name: "Search threads" });
    await expect(canvas.queryByRole("button")).toBeNull();
    await userEvent.type(field, "roadmap");
    await expect(canvas.getByLabelText("Query")).toHaveTextContent("roadmap");
    await userEvent.click(canvas.getByRole("button", { name: "Clear search" }));
    await expect(field).toHaveValue("");
    await expect(field).toHaveFocus();
    await expect(canvas.getByLabelText("Query")).toBeEmptyDOMElement();
    await expect(canvas.queryByRole("button")).toBeNull();
  },
};

export const Filled: Story = {
  args: { value: "roadmap", clearLabel: "Clear filter" },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("button", { name: "Clear filter" })).toBeVisible();
  },
};

/** A field that cannot change offers no clear button. */
export const Disabled: Story = {
  args: { value: "roadmap", disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("searchbox")).toBeDisabled();
    await expect(canvas.queryByRole("button")).toBeNull();
  },
};

export const ReadOnly: Story = {
  args: { value: "roadmap", readOnly: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("searchbox")).toHaveAttribute("readonly");
    await expect(canvas.queryByRole("button")).toBeNull();
  },
};
